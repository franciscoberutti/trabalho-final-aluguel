const { Router } = require('express');
const auth = require('../controllers/auth-controller');
const cliente = require('../controllers/cliente-controller');
const agente = require('../controllers/agente-controller');
const automovel = require('../controllers/automovel-controller');
const pedido = require('../controllers/pedido-controller');
const { exigirUsuario, validarFormulario } = require('../middlewares/sessao');
const { erroDeCadastro } = require('../services/cliente-service');

const rotas = Router();
const autenticado = exigirUsuario();
const clienteAutenticado = exigirUsuario('CLIENTE');
const agenteAutenticado = exigirUsuario('AGENTE');
const bancoAutenticado = exigirUsuario('AGENTE', 'BANCO');

rotas.get('/sessao', auth.consultarSessao);
rotas.post('/entrar', validarFormulario, auth.entrar);
rotas.post('/sair', autenticado, validarFormulario, auth.sair);
rotas.post('/clientes', validarFormulario, cliente.cadastrar);
rotas.put('/clientes/me', clienteAutenticado, validarFormulario, cliente.editar);
rotas.delete('/clientes/me', clienteAutenticado, validarFormulario, cliente.excluir);
rotas.post('/agentes', validarFormulario, agente.cadastrar);
rotas.put('/agentes/me', agenteAutenticado, validarFormulario, agente.editar);
rotas.delete('/agentes/me', agenteAutenticado, validarFormulario, agente.excluir);

rotas.get('/automoveis', autenticado, automovel.listar);
rotas.post('/automoveis', autenticado, validarFormulario, automovel.cadastrar);
rotas.put('/automoveis/:id', autenticado, validarFormulario, automovel.editar);
rotas.delete('/automoveis/:id', autenticado, validarFormulario, automovel.excluir);

rotas.get('/pedidos', autenticado, pedido.listar);
rotas.get('/pedidos/:id', autenticado, pedido.consultar);
rotas.post('/pedidos', clienteAutenticado, validarFormulario, pedido.cadastrar);
rotas.put('/pedidos/:id', clienteAutenticado, validarFormulario, pedido.editar);
rotas.post('/pedidos/:id/cancelar', clienteAutenticado, validarFormulario, pedido.cancelar);
rotas.post('/pedidos/:id/avaliar', agenteAutenticado, validarFormulario, pedido.avaliar);
rotas.post('/pedidos/:id/executar', agenteAutenticado, validarFormulario, pedido.executar);
rotas.put('/pedidos/:id/credito', bancoAutenticado, validarFormulario, pedido.salvarCredito);
rotas.delete('/pedidos/:id/credito', bancoAutenticado, validarFormulario, pedido.removerCredito);

rotas.use((erro, req, res, next) => {
  const cadastro = erroDeCadastro(erro);
  if (!cadastro) return next(erro);
  res.status(cadastro.status).json({ mensagem: cadastro.message });
});

module.exports = rotas;
