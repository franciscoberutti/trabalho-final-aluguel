const clientes = require('../services/cliente-service');
const { iniciarSessao, renovarSessao, respostaSessao } = require('../middlewares/sessao');

async function cadastrar(req, res) {
  if (req.session.perfil) {
    return res.status(409).json({ mensagem: 'Saia da sua conta para criar outro cadastro.' });
  }

  const dados = clientes.dadosDoFormulario(req.body);
  const cliente = await clientes.cadastrar(dados, req.body?.senha);
  await iniciarSessao(req, cliente);
  res.status(201).json(respostaSessao(req, cliente));
}

async function editar(req, res) {
  const dados = clientes.dadosDoFormulario(req.body);
  const atualizado = await clientes.editar(req.usuario.id, dados);
  if (!atualizado) {
    await renovarSessao(req);
    return res.status(401).json({ mensagem: 'Entre na sua conta para continuar.' });
  }
  res.json(respostaSessao(req, atualizado));
}

async function excluir(req, res) {
  await clientes.excluir(req.usuario.id);
  await renovarSessao(req);
  res.json(respostaSessao(req));
}

module.exports = { cadastrar, editar, excluir };
