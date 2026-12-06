const { Schema, model } = require('mongoose');

const automovel = new Schema({
  marca: { type: String, required: true, maxlength: 80 },
  modelo: { type: String, required: true, maxlength: 80 },
  ano: { type: Number, required: true, min: 1886, validate: Number.isInteger },
  placa: { type: String, required: true, match: /^[A-Z]{3}\d[A-Z0-9]\d{2}$/ },
  matricula: { type: String, required: true, maxlength: 50 },
  proprietarioId: { type: Schema.Types.ObjectId, required: true, immutable: true },
  tipoProprietario: { type: String, required: true, immutable: true, enum: ['CLIENTE', 'EMPRESA', 'BANCO'] },
  ativo: { type: Boolean, default: true }
}, { timestamps: true, collection: 'automoveis' });

automovel.index({ placa: 1 }, { unique: true, partialFilterExpression: { ativo: true } });
automovel.index({ matricula: 1 }, { unique: true, partialFilterExpression: { ativo: true } });
automovel.index({ proprietarioId: 1, tipoProprietario: 1, ativo: 1 });

module.exports = model('Automovel', automovel);
