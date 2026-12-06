const { autenticar } = require('../services/cliente-service');
const agentes = require('../services/agente-service');
const { consultarUsuarioDaSessao, iniciarSessao, renovarSessao, respostaSessao } = require('../middlewares/sessao');

async function consultarSessao(req, res) {
  const usuario = await consultarUsuarioDaSessao(req);
  res.json(respostaSessao(req, usuario));
}

async function entrar(req, res) {
  const { email, senha, perfil = 'CLIENTE' } = req.body ?? {};
  const usuario = perfil === 'AGENTE' ? await agentes.autenticar(email, senha)
    : perfil === 'CLIENTE' ? await autenticar(email, senha) : null;
  if (!usuario) return res.status(401).json({ mensagem: 'Perfil, e-mail ou senha inválidos.' });

  await iniciarSessao(req, usuario);
  res.json(respostaSessao(req, usuario));
}

async function sair(req, res) {
  await renovarSessao(req);
  res.json(respostaSessao(req));
}

module.exports = { consultarSessao, entrar, sair };
