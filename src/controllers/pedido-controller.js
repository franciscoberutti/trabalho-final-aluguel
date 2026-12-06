const pedidos = require('../services/pedido-service');

async function listar(req, res) {
  res.json(await pedidos.listar(req.usuario));
}

async function consultar(req, res) {
  res.json(await pedidos.consultar(req.usuario, req.params.id));
}

async function cadastrar(req, res) {
  res.status(201).json(await pedidos.cadastrar(req.usuario, req.body));
}

function alterar(acao, mensagem) {
  return async (req, res) => {
    await acao(req.usuario, req.params.id, req.body);
    res.json({ mensagem });
  };
}

module.exports = {
  listar, consultar, cadastrar,
  editar: alterar(pedidos.editar, 'Pedido atualizado.'),
  cancelar: alterar(pedidos.cancelar, 'Pedido cancelado.'),
  avaliar: alterar(pedidos.avaliar, 'Avaliação registrada.'),
  executar: alterar(pedidos.executar, 'Contrato em execução.'),
  salvarCredito: alterar(pedidos.salvarCredito, 'Crédito salvo.'),
  removerCredito: alterar(pedidos.removerCredito, 'Crédito removido.')
};
