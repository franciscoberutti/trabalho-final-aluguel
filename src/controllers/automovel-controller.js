const automoveis = require('../services/automovel-service');

async function listar(req, res) {
  res.json(await automoveis.listar(req.usuario));
}

async function cadastrar(req, res) {
  res.status(201).json(await automoveis.cadastrar(req.usuario, req.body));
}

async function editar(req, res) {
  res.json(await automoveis.editar(req.usuario, req.params.id, req.body));
}

async function excluir(req, res) {
  await automoveis.excluir(req.usuario, req.params.id);
  res.json({ mensagem: 'Veículo removido.' });
}

module.exports = { listar, cadastrar, editar, excluir };
