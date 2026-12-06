const Automovel = require('../models/automovel');
const { Pedido } = require('../models/pedido');
const { DadosInvalidos, identificador, inteiro, texto } = require('./dados');

const pedidoAtivo = ['EM_ANALISE', 'APROVADO', 'CONTRATO_EM_EXECUCAO'];

function dono(usuario) {
  return { proprietarioId: usuario.id, tipoProprietario: usuario.tipo ?? 'CLIENTE' };
}

function dadosDoVeiculo(body = {}) {
  const ano = inteiro(body.ano);
  if (!Number.isInteger(ano) || ano < 1886 || ano > new Date().getFullYear() + 1) {
    throw new DadosInvalidos('Informe um ano de fabricação válido.');
  }
  return {
    marca: texto(body.marca),
    modelo: texto(body.modelo),
    ano,
    placa: texto(body.placa).replace(/[\s-]/g, '').toUpperCase(),
    matricula: texto(body.matricula).toUpperCase()
  };
}

function apresentar(veiculo, usuario) {
  const proprio = String(veiculo.proprietarioId) === usuario.id && veiculo.tipoProprietario === dono(usuario).tipoProprietario;
  return {
    id: veiculo.id,
    marca: veiculo.marca,
    modelo: veiculo.modelo,
    ano: veiculo.ano,
    placa: veiculo.placa,
    tipoProprietario: veiculo.tipoProprietario,
    proprio,
    ...(proprio ? { matricula: veiculo.matricula } : {})
  };
}

async function listar(usuario) {
  const filtro = usuario.perfil === 'AGENTE' ? dono(usuario) : {};
  const veiculos = await Automovel.find({ ...filtro, ativo: true }).sort({ marca: 1, modelo: 1, placa: 1 });
  return veiculos.map((veiculo) => apresentar(veiculo, usuario));
}

async function cadastrar(usuario, body) {
  const veiculo = await Automovel.create({ ...dadosDoVeiculo(body), ...dono(usuario) });
  return apresentar(veiculo, usuario);
}

function filtroDoProprietario(usuario, id) {
  return { _id: identificador(id, 'Veículo não encontrado.'), ...dono(usuario), ativo: true };
}

async function editar(usuario, id, body) {
  const filtro = filtroDoProprietario(usuario, id);
  const veiculo = await Automovel.findOneAndUpdate(filtro, dadosDoVeiculo(body), { new: true, runValidators: true });
  if (!veiculo) throw new DadosInvalidos('Veículo não encontrado.', 404);
  return apresentar(veiculo, usuario);
}

async function excluir(usuario, id) {
  const filtro = filtroDoProprietario(usuario, id);
  if (!await Automovel.exists(filtro)) throw new DadosInvalidos('Veículo não encontrado.', 404);
  if (await Pedido.exists({ automovel: id, status: { $in: pedidoAtivo } })) {
    throw new DadosInvalidos('O veículo está vinculado a um pedido ativo.', 409);
  }
  const resultado = await Automovel.updateOne(filtro, { ativo: false });
  if (!resultado.matchedCount) throw new DadosInvalidos('Veículo não encontrado.', 404);
}

module.exports = { listar, cadastrar, editar, excluir, pedidoAtivo };
