const { randomBytes, timingSafeEqual } = require('node:crypto');
const { consultar } = require('../services/cliente-service');
const agentes = require('../services/agente-service');

const cookie = 'aluguel.sid';

function respostaSessao(req, usuario = null) {
  req.session.csrf ??= randomBytes(32).toString('hex');
  const cliente = usuario?.perfil === 'CLIENTE' ? usuario : null;
  const agente = usuario?.perfil === 'AGENTE' ? usuario : null;
  return {
    csrf: req.session.csrf,
    agente: agente && {
      nome: agente.nome, cnpj: agente.cnpj, email: agente.email, endereco: agente.endereco, tipo: agente.tipo
    },
    cliente: cliente && {
      nome: cliente.nome,
      cpf: cliente.cpf,
      rg: cliente.rg,
      endereco: cliente.endereco,
      profissao: cliente.profissao,
      email: cliente.email,
      vinculos: cliente.vinculos.map(({ entidadeEmpregadora, rendimentoCentavos }) => ({
        entidadeEmpregadora,
        rendimentoCentavos
      }))
    }
  };
}

function validarFormulario(req, res, next) {
  const token = req.get('X-CSRF-Token');
  const esperado = req.session.csrf;
  if (!esperado || typeof token !== 'string' || !/^[a-f0-9]{64}$/.test(token) ||
      !timingSafeEqual(Buffer.from(token), Buffer.from(esperado))) {
    return res.status(403).json({ mensagem: 'O formulário expirou. Tente enviar novamente.' });
  }
  next();
}

async function consultarUsuarioDaSessao(req) {
  const { perfil, usuarioId, clienteId } = req.session;
  const id = usuarioId ?? clienteId;
  if (!id || !['CLIENTE', 'AGENTE'].includes(perfil)) return null;
  const usuario = await (perfil === 'CLIENTE' ? consultar(id) : agentes.consultar(id));
  if (usuario?.perfil === perfil) return usuario;
  await renovarSessao(req);
  return null;
}

function exigirUsuario(perfil, tipo) {
  return async (req, res, next) => {
    req.usuario = await consultarUsuarioDaSessao(req);
    if (!req.usuario) return res.status(401).json({ mensagem: 'Entre na sua conta para continuar.' });
    if ((perfil && req.usuario.perfil !== perfil) || (tipo && req.usuario.tipo !== tipo)) {
      return res.status(403).json({ mensagem: 'Seu perfil não tem permissão para esta ação.' });
    }
    next();
  };
}

function renovarSessao(req) {
  return new Promise((resolve, reject) => {
    req.session.regenerate((erro) => erro ? reject(erro) : resolve());
  });
}

async function iniciarSessao(req, usuario) {
  await renovarSessao(req);
  req.session.usuarioId = usuario.id;
  req.session.perfil = usuario.perfil;
}

module.exports = { cookie, respostaSessao, validarFormulario, consultarUsuarioDaSessao, exigirUsuario, iniciarSessao, renovarSessao };
