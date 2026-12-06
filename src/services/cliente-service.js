const Cliente = require('../models/cliente');
const Automovel = require('../models/automovel');
const { Pedido } = require('../models/pedido');
const { pedidoAtivo } = require('./automovel-service');
const credenciais = require('./credenciais');
const { DadosInvalidos, texto, centavos } = require('./dados');

const campos = {
  nome: 'Nome',
  cpf: 'CPF',
  rg: 'RG',
  endereco: 'Endereço',
  profissao: 'Profissão',
  email: 'E-mail'
};

function dadosDoFormulario(body = {}) {
  const camposPreenchidos = Object.fromEntries(
    Object.keys(campos).map((campo) => [campo, texto(body[campo])])
  );
  if (body.vinculos !== undefined && !Array.isArray(body.vinculos)) {
    throw new DadosInvalidos('Informe os vínculos empregatícios em uma lista.');
  }
  const vinculos = (body.vinculos ?? []).map((vinculo) => ({
    entidadeEmpregadora: texto(vinculo?.entidadeEmpregadora),
    rendimento: texto(vinculo?.rendimento)
  }));
  return { ...camposPreenchidos, vinculos };
}

function dadosParaSalvar(dados) {
  const vinculos = dados.vinculos.filter((vinculo) => vinculo.entidadeEmpregadora || vinculo.rendimento);
  if (vinculos.length > 3) throw new DadosInvalidos('Informe até três vínculos empregatícios.');

  return {
    ...dados,
    cpf: dados.cpf.replace(/[.\-\s]/g, ''),
    email: dados.email.toLowerCase(),
    vinculos: vinculos.map(({ entidadeEmpregadora, rendimento }) => {
      const rendimentoCentavos = centavos(rendimento);
      if (!entidadeEmpregadora || rendimentoCentavos === null) {
        throw new DadosInvalidos('Em cada vínculo, informe a entidade e um rendimento igual ou superior a zero, com até duas casas decimais.');
      }
      return { entidadeEmpregadora, rendimentoCentavos };
    })
  };
}

async function cadastrar(dados, senha) {
  const cadastro = dadosParaSalvar(dados);
  return Cliente.create({ ...cadastro, senhaHash: await credenciais.gerarHash(senha) });
}

function autenticar(email, senha) {
  return credenciais.autenticar(Cliente, email, senha);
}

function consultar(id) {
  return Cliente.findById(id);
}

function editar(id, dados) {
  return Cliente.findByIdAndUpdate(id, { $set: dadosParaSalvar(dados) }, {
    runValidators: true,
    new: true
  });
}

async function excluir(id) {
  const [veiculo, pedido] = await Promise.all([
    Automovel.exists({ proprietarioId: id, tipoProprietario: 'CLIENTE', ativo: true }),
    Pedido.exists({ cliente: id, status: { $in: pedidoAtivo } })
  ]);
  if (veiculo || pedido) throw new DadosInvalidos('Remova seus veículos ativos e resolva os pedidos ativos antes de excluir a conta.', 409);
  return Cliente.deleteOne({ _id: id });
}

function erroDeCadastro(erro) {
  if (erro instanceof DadosInvalidos) return erro;
  if (erro.code === 11000) {
    const rotulos = { cpf: 'CPF', email: 'e-mail', cnpj: 'CNPJ', placa: 'número de placa', matricula: 'identificador de veículo' };
    const campo = rotulos[Object.keys(erro.keyPattern ?? {})[0]] ?? 'valor';
    return new DadosInvalidos('Já existe um cadastro com este ' + campo + '.', 409);
  }
  if (erro.name === 'ValidationError') {
    const mensagens = Object.values(erro.errors).map(({ path, kind }) => {
      if (path === 'cpf' && kind !== 'required') return 'Informe um CPF válido.';
      if (path === 'email' && kind === 'regexp') return 'Informe um e-mail válido.';
      const rotulo = campos[path] ?? ({ cnpj: 'CNPJ', tipo: 'Tipo de agente', ano: 'Ano', placa: 'Placa', marca: 'Marca', modelo: 'Modelo', matricula: 'Identificador do veículo' })[path] ?? 'Vínculos empregatícios';
      return rotulo + (kind === 'required' ? ' é obrigatório.' : ' tem um valor inválido.');
    });
    return new DadosInvalidos(mensagens.join(' '));
  }
  return null;
}

module.exports = { dadosDoFormulario, cadastrar, autenticar, consultar, editar, excluir, erroDeCadastro };
