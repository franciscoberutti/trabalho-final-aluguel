const { Schema, model } = require('mongoose');

const status = ['EM_ANALISE', 'APROVADO', 'REPROVADO', 'CANCELADO', 'CONTRATO_EM_EXECUCAO'];
const situacoesCredito = ['SOLICITADO', 'CONCEDIDO', 'QUITADO', 'CANCELADO'];
const objectId = Schema.Types.ObjectId;
const historico = new Schema({
  status: { type: String, required: true, enum: status },
  data: { type: Date, required: true }
}, { _id: false });

const avaliacao = new Schema({
  agente: { type: objectId, ref: 'Agente', required: true },
  data: { type: Date, required: true },
  parecer: { type: String, required: true, enum: ['APROVADO', 'REPROVADO'] },
  observacao: { type: String, required: true, maxlength: 1000 }
}, { _id: false });

const credito = new Schema({
  banco: { type: objectId, ref: 'Agente', required: true },
  valorCentavos: { type: Number, required: true, min: 1, validate: Number.isSafeInteger },
  prazoMeses: { type: Number, required: true, min: 1, validate: Number.isSafeInteger },
  situacao: { type: String, required: true, enum: situacoesCredito }
}, { _id: false });

const pedido = new Schema({
  cliente: { type: objectId, ref: 'Cliente', required: true, immutable: true },
  automovel: { type: objectId, ref: 'Automovel', required: true },
  dataInicio: { type: String, required: true },
  dataFim: { type: String, required: true },
  status: { type: String, required: true, enum: status, default: 'EM_ANALISE' },
  avaliacao,
  credito,
  historico: { type: [historico], required: true }
}, { timestamps: true, collection: 'pedidos' });

pedido.index({ cliente: 1, createdAt: -1 });
pedido.index({ status: 1, createdAt: -1 });
pedido.index({ automovel: 1, status: 1 });

module.exports = { Pedido: model('Pedido', pedido), situacoesCredito };
