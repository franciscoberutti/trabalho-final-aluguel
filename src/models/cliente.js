const { Schema, model } = require('mongoose');

function cpfValido(cpf) {
  if (!/^\d{11}$/.test(cpf) || /^(\d)\1{10}$/.test(cpf)) return false;

  for (const tamanho of [9, 10]) {
    const soma = [...cpf.slice(0, tamanho)].reduce(
      (total, digito, indice) => total + Number(digito) * (tamanho + 1 - indice),
      0
    );
    if ((soma * 10) % 11 % 10 !== Number(cpf[tamanho])) return false;
  }
  return true;
}

const vinculo = new Schema({
  entidadeEmpregadora: { type: String, trim: true, required: true, maxlength: 120 },
  rendimentoCentavos: {
    type: Number,
    required: true,
    min: 0,
    validate: { validator: Number.isSafeInteger, message: 'Informe um rendimento válido.' }
  }
}, { _id: false });

const cliente = new Schema({
  nome: { type: String, trim: true, required: true, maxlength: 120 },
  cpf: {
    type: String,
    required: true,
    unique: true,
    validate: { validator: cpfValido, message: 'Informe um CPF válido.' }
  },
  rg: { type: String, trim: true, required: true, maxlength: 30 },
  endereco: { type: String, trim: true, required: true, maxlength: 240 },
  profissao: { type: String, trim: true, required: true, maxlength: 120 },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    required: true,
    unique: true,
    maxlength: 254,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  },
  senhaHash: { type: String, required: true, select: false },
  perfil: { type: String, required: true, enum: ['CLIENTE'], default: 'CLIENTE', immutable: true },
  vinculos: {
    type: [vinculo],
    validate: { validator: (lista) => lista.length <= 3, message: 'Informe até três vínculos.' }
  }
}, { timestamps: true, collection: 'clientes' });

module.exports = model('Cliente', cliente);
