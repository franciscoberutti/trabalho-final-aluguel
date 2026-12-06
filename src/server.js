const mongoose = require('mongoose');
const MongoStore = require('connect-mongo');
const Cliente = require('./models/cliente');
const Agente = require('./models/agente');
const Automovel = require('./models/automovel');
const { Pedido } = require('./models/pedido');
const criarApp = require('./app');

async function iniciar() {
  const { MONGODB_URI, SESSION_SECRET, PORT = '3000', NODE_ENV, TRUST_PROXY } = process.env;
  if (!MONGODB_URI || !SESSION_SECRET || Buffer.byteLength(SESSION_SECRET) < 32) {
    throw new Error('Configure MONGODB_URI e SESSION_SECRET (mínimo de 32 bytes).');
  }

  await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  await Promise.all([Cliente.init(), Agente.init(), Automovel.init(), Pedido.init()]);
  const sessionStore = MongoStore.create({
    client: mongoose.connection.getClient(),
    dbName: mongoose.connection.name,
    collectionName: 'sessoes'
  });
  await sessionStore.collectionP;
  const app = criarApp({
    sessionStore,
    sessionSecret: SESSION_SECRET,
    producao: NODE_ENV === 'production',
    confiarProxy: TRUST_PROXY === '1'
  });
  const servidor = app.listen(Number(PORT), () => {
    console.log('Aplicação disponível na porta ' + servidor.address().port + '.');
  });
  servidor.on('error', (erro) => {
    console.error('Não foi possível abrir a porta da aplicação:', erro.code ?? erro.name);
    process.exit(1);
  });
}

iniciar().catch((erro) => {
  const configuracao = erro.message.startsWith('Configure ');
  console.error(configuracao ? erro.message : 'Falha ao iniciar o MongoDB ou preparar os índices: ' + erro.name);
  process.exit(1);
});
