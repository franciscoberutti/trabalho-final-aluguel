const { randomBytes, scrypt, timingSafeEqual } = require('node:crypto');
const { promisify } = require('node:util');
const { DadosInvalidos, texto } = require('./dados');

const derivarChave = promisify(scrypt);

async function gerarHash(senha) {
  if (typeof senha !== 'string' || senha.length < 8 || Buffer.byteLength(senha) > 128) {
    throw new DadosInvalidos('Use uma senha com pelo menos 8 caracteres e no máximo 128 bytes.');
  }
  const sal = randomBytes(16).toString('hex');
  const chave = await derivarChave(senha, sal, 64);
  return sal + ':' + chave.toString('hex');
}

async function autenticar(Modelo, email, senha, filtro = {}) {
  if (typeof senha !== 'string' || !senha || Buffer.byteLength(senha) > 128) return null;
  const usuario = await Modelo.findOne({ ...filtro, email: texto(email).toLowerCase() }).select('+senhaHash');
  const [sal, hash] = usuario?.senhaHash.split(':') ?? ['0'.repeat(32), '0'.repeat(128)];
  const chave = await derivarChave(senha, sal, 64);
  return timingSafeEqual(chave, Buffer.from(hash, 'hex')) ? usuario : null;
}

module.exports = { gerarHash, autenticar };
