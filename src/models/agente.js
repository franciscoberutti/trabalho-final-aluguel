const { Schema, model } = require('mongoose');

function cnpjValido(cnpj) {
  if (!/^\d{14}$/.test(cnpj) || /^(\d)\1{13}$/.test(cnpj)) return false;
  return [12, 13].every((tamanho) => {
    const soma = [...cnpj.slice(0, tamanho)].reduce((total, digito, indice) =>
      total + Number(digito) * ((tamanho - 1 - indice) % 8 + 2), 0);
    const resto = soma % 11;
    return Number(cnpj[tamanho]) === (resto < 2 ? 0 : 11 - resto);
  });
}

const agente = new Schema({
  nome: { type: String, required: true, maxlength: 120 },
  cnpj: { type: String, required: true, unique: true, immutable: true, validate: cnpjValido },
  endereco: { type: String, required: true, maxlength: 240 },
  tipo: { type: String, required: true, immutable: true, enum: ['EMPRESA', 'BANCO'] },
  email: { type: String, required: true, unique: true, maxlength: 254, match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  senhaHash: { type: String, required: true, select: false },
  perfil: { type: String, required: true, default: 'AGENTE', enum: ['AGENTE'], immutable: true },
  ativo: { type: Boolean, default: true }
}, { timestamps: true, collection: 'agentes' });

module.exports = model('Agente', agente);
