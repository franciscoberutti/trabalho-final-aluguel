const agentes = require('../services/agente-service');
const { iniciarSessao, renovarSessao, respostaSessao } = require('../middlewares/sessao');

async function cadastrar(req, res) {
  if (req.session.perfil) return res.status(409).json({ mensagem: 'Saia da sua conta para criar outro cadastro.' });
  const agente = await agentes.cadastrar(req.body);
  await iniciarSessao(req, agente);
  res.status(201).json(respostaSessao(req, agente));
}

async function editar(req, res) {
  const agente = await agentes.editar(req.usuario.id, req.body);
  if (!agente) {
    await renovarSessao(req);
    return res.status(401).json({ mensagem: 'Entre na sua conta para continuar.' });
  }
  res.json(respostaSessao(req, agente));
}

async function excluir(req, res) {
  await agentes.excluir(req.usuario);
  await renovarSessao(req);
  res.json(respostaSessao(req));
}

module.exports = { cadastrar, editar, excluir };
