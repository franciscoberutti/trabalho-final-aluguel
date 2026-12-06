const { isObjectIdOrHexString } = require('mongoose');

class DadosInvalidos extends Error {
  constructor(mensagem, status = 422) {
    super(mensagem);
    this.status = status;
  }
}

function texto(valor) {
  return typeof valor === 'string' ? valor.trim() : '';
}

function centavos(valor) {
  const renda = texto(valor);
  if (!/^\d{1,12}([.,]\d{1,2})?$/.test(renda)) return null;
  const [reais, fracao = ''] = renda.split(/[.,]/);
  return Number(reais) * 100 + Number(fracao.padEnd(2, '0'));
}

function inteiro(valor) {
  if (typeof valor === 'number') return valor;
  return /^\d+$/.test(texto(valor)) ? Number(valor) : NaN;
}

function identificador(valor, mensagem) {
  if (!isObjectIdOrHexString(valor)) throw new DadosInvalidos(mensagem, 404);
  return valor;
}

module.exports = { DadosInvalidos, texto, centavos, inteiro, identificador };
