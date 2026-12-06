const Automovel = require('../models/automovel');
const { Pedido, situacoesCredito } = require('../models/pedido');
const { DadosInvalidos, centavos, identificador, inteiro, texto } = require('./dados');

const fuso = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Sao_Paulo', dateStyle: 'short' });

function dataValida(valor) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) return false;
  const data = new Date(valor + 'T00:00:00Z');
  return !Number.isNaN(data.valueOf()) && data.toISOString().slice(0, 10) === valor;
}

async function dadosDoPeriodo(body = {}) {
  const dataInicio = texto(body.dataInicio);
  const dataFim = texto(body.dataFim);
  if (!dataValida(dataInicio) || !dataValida(dataFim) || dataInicio < fuso.format(new Date()) || dataInicio >= dataFim) {
    throw new DadosInvalidos('Informe um início a partir de hoje e uma data final posterior.');
  }
  const automovel = identificador(body.automovel, 'Veículo não encontrado.');
  if (!await Automovel.exists({ _id: automovel, ativo: true })) throw new DadosInvalidos('Veículo não encontrado.', 404);
  return { automovel, dataInicio, dataFim };
}

function pedidosVisiveis(usuario) {
  if (usuario.perfil === 'CLIENTE') return { cliente: usuario.id };
  const casos = [{ status: 'EM_ANALISE' }, { 'avaliacao.agente': usuario.id }];
  if (usuario.tipo === 'BANCO') {
    casos.push({ 'credito.banco': usuario.id }, { status: 'APROVADO', credito: { $exists: false } });
  }
  return { $or: casos };
}

function popular(query) {
  return query.populate([
    { path: 'automovel', select: 'marca modelo placa ano' },
    { path: 'cliente', select: 'nome vinculos' },
    { path: 'avaliacao.agente', select: 'nome' },
    { path: 'credito.banco', select: 'nome' }
  ]);
}

function apresentar(pedido, usuario) {
  const cliente = usuario.perfil === 'CLIENTE';
  const banco = usuario.tipo === 'BANCO';
  const responsavel = pedido.avaliacao?.agente?.id === usuario.id && !cliente;
  const financiador = banco && pedido.credito?.banco?.id === usuario.id;
  const pendente = pedido.status === 'EM_ANALISE';
  const aprovado = pedido.status === 'APROVADO';
  const emExecucao = pedido.status === 'CONTRATO_EM_EXECUCAO';
  const veiculo = pedido.automovel;
  return {
    id: pedido.id,
    versao: pedido.__v,
    status: pedido.status,
    criadoEm: pedido.createdAt,
    dataInicio: pedido.dataInicio,
    dataFim: pedido.dataFim,
    automovel: veiculo && { id: veiculo.id, marca: veiculo.marca, modelo: veiculo.modelo, placa: veiculo.placa, ano: veiculo.ano },
    cliente: pedido.cliente?.nome ?? 'Cadastro excluído',
    ...(pendente && !cliente ? { vinculos: pedido.cliente?.vinculos ?? [] } : {}),
    historico: pedido.historico,
    avaliacao: pedido.avaliacao && {
      agente: pedido.avaliacao.agente?.nome ?? 'Agente excluído',
      data: pedido.avaliacao.data,
      parecer: pedido.avaliacao.parecer,
      ...(cliente || responsavel ? { observacao: pedido.avaliacao.observacao } : {})
    },
    credito: (cliente || financiador || responsavel) && pedido.credito ? {
      banco: pedido.credito.banco?.nome ?? 'Banco excluído',
      valorCentavos: pedido.credito.valorCentavos,
      prazoMeses: pedido.credito.prazoMeses,
      situacao: pedido.credito.situacao
    } : null,
    acoes: {
      editar: cliente && pendente,
      cancelar: cliente && (pendente || aprovado),
      avaliar: !cliente && pendente,
      executar: responsavel && aprovado,
      salvarCredito: banco && ((aprovado && !pedido.credito) || (financiador && (aprovado || emExecucao))),
      removerCredito: financiador && aprovado
    }
  };
}

async function listar(usuario) {
  const pedidos = await popular(Pedido.find(pedidosVisiveis(usuario)).sort({ createdAt: -1 }));
  return pedidos.map((pedido) => apresentar(pedido, usuario));
}

async function consultar(usuario, id) {
  const pedido = await popular(Pedido.findOne({ _id: identificador(id, 'Pedido não encontrado.'), ...pedidosVisiveis(usuario) }));
  if (!pedido) throw new DadosInvalidos('Pedido não encontrado.', 404);
  return apresentar(pedido, usuario);
}

async function cadastrar(usuario, body) {
  const dados = await dadosDoPeriodo(body);
  const pedido = await Pedido.create({
    ...dados, cliente: usuario.id, historico: [{ status: 'EM_ANALISE', data: new Date() }]
  });
  return consultar(usuario, pedido.id);
}

async function atualizar(usuario, id, body, condicoes, alteracao) {
  const _id = identificador(id, 'Pedido não encontrado.');
  const versao = inteiro(body?.versao);
  if (!Number.isSafeInteger(versao) || versao < 0) throw new DadosInvalidos('Atualize a página antes de alterar o pedido.');
  const resultado = await Pedido.updateOne(
    { _id, __v: versao, $and: [pedidosVisiveis(usuario), condicoes] },
    { ...alteracao, $inc: { __v: 1 } },
    { runValidators: true }
  );
  if (resultado.matchedCount) return;
  if (!await Pedido.exists({ _id, ...pedidosVisiveis(usuario) })) throw new DadosInvalidos('Pedido não encontrado.', 404);
  throw new DadosInvalidos('O pedido foi alterado ou a ação está indisponível para o status atual. Atualize a página.', 409);
}

function transicao(status, dados = {}) {
  return { $set: { ...dados, status }, $push: { historico: { status, data: new Date() } } };
}

async function editar(usuario, id, body) {
  const dados = await dadosDoPeriodo(body);
  return atualizar(usuario, id, body, { status: 'EM_ANALISE' }, { $set: dados });
}

async function cancelar(usuario, id, body) {
  const pedido = await consultar(usuario, id);
  if (pedido.versao !== inteiro(body?.versao)) {
    throw new DadosInvalidos('O pedido foi alterado. Atualize a página antes de cancelar.', 409);
  }
  const dados = pedido.credito ? { 'credito.situacao': 'CANCELADO' } : {};
  return atualizar(usuario, id, body, { status: { $in: ['EM_ANALISE', 'APROVADO'] } }, transicao('CANCELADO', dados));
}

async function avaliar(usuario, id, body = {}) {
  const parecer = texto(body.parecer);
  const observacao = texto(body.observacao);
  if (!['APROVADO', 'REPROVADO'].includes(parecer) || !observacao || observacao.length > 1000) {
    throw new DadosInvalidos('Informe o parecer e uma justificativa de até mil caracteres.');
  }
  const avaliacao = { agente: usuario.id, data: new Date(), parecer, observacao };
  return atualizar(usuario, id, body, { status: 'EM_ANALISE' }, transicao(parecer, { avaliacao }));
}

function executar(usuario, id, body) {
  return atualizar(usuario, id, body, { status: 'APROVADO', 'avaliacao.agente': usuario.id }, transicao('CONTRATO_EM_EXECUCAO'));
}

function salvarCredito(usuario, id, body = {}) {
  const valorCentavos = centavos(body.valor);
  const prazoMeses = inteiro(body.prazoMeses);
  const situacao = texto(body.situacao);
  if (!valorCentavos || !Number.isSafeInteger(prazoMeses) || prazoMeses < 1 || !situacoesCredito.includes(situacao)) {
    throw new DadosInvalidos('Informe um valor positivo, um prazo em meses e uma situação de crédito válida.');
  }
  const condicoes = { $or: [
    { status: 'APROVADO', credito: { $exists: false } },
    { status: { $in: ['APROVADO', 'CONTRATO_EM_EXECUCAO'] }, 'credito.banco': usuario.id }
  ] };
  return atualizar(usuario, id, body, condicoes, { $set: { credito: { banco: usuario.id, valorCentavos, prazoMeses, situacao } } });
}

function removerCredito(usuario, id, body) {
  return atualizar(usuario, id, body, { status: 'APROVADO', 'credito.banco': usuario.id }, { $unset: { credito: 1 } });
}

module.exports = { listar, consultar, cadastrar, editar, cancelar, avaliar, executar, salvarCredito, removerCredito };
