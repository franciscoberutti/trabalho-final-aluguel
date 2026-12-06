const Agente = require('../models/agente');
const Automovel = require('../models/automovel');
const { Pedido } = require('../models/pedido');
const credenciais = require('./credenciais');
const { DadosInvalidos, texto } = require('./dados');

function dadosDoAgente(body = {}) {
  return { nome: texto(body.nome), endereco: texto(body.endereco), email: texto(body.email).toLowerCase() };
}

async function cadastrar(body = {}) {
  return Agente.create({
    ...dadosDoAgente(body),
    cnpj: texto(body.cnpj).replace(/[./\-\s]/g, ''),
    tipo: texto(body.tipo),
    senhaHash: await credenciais.gerarHash(body.senha)
  });
}

function autenticar(email, senha) {
  return credenciais.autenticar(Agente, email, senha, { ativo: true });
}

function consultar(id) {
  return Agente.findOne({ _id: id, ativo: true });
}

function editar(id, body) {
  return Agente.findOneAndUpdate({ _id: id, ativo: true }, dadosDoAgente(body), { new: true, runValidators: true });
}

async function excluir(agente) {
  const [veiculo, pedido] = await Promise.all([
    Automovel.exists({ proprietarioId: agente.id, tipoProprietario: agente.tipo, ativo: true }),
    Pedido.exists({
      status: { $in: ['APROVADO', 'CONTRATO_EM_EXECUCAO'] },
      $or: [{ 'avaliacao.agente': agente.id }, { 'credito.banco': agente.id }]
    })
  ]);
  if (veiculo || pedido) throw new DadosInvalidos('A conta tem veículos ativos ou está vinculada a um pedido aprovado ou em execução.', 409);
  await Agente.updateOne({ _id: agente.id }, { ativo: false });
}

module.exports = { cadastrar, autenticar, consultar, editar, excluir };
