const path = require('node:path');
const express = require('express');
const session = require('express-session');
const rotas = require('./routes');
const { cookie } = require('./middlewares/sessao');

const dist = path.join(__dirname, '../frontend/dist');

function criarApp({ sessionStore, sessionSecret, producao, confiarProxy }) {
  const app = express();
  if (confiarProxy) app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use('/api', (req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
  });
  app.use('/api', express.json({ limit: '16kb' }));
  app.use('/api', session({
    name: cookie,
    secret: sessionSecret,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: 'lax', secure: producao, maxAge: 8 * 60 * 60 * 1000 }
  }));
  app.use('/api', rotas);
  app.use('/api', (req, res) => res.status(404).json({ mensagem: 'Rota da API não encontrada.' }));
  app.use('/assets', express.static(path.join(dist, 'assets'), { immutable: true, maxAge: '1y' }));
  app.use('/assets', (req, res) => res.sendStatus(404));
  app.get('/{*caminho}', (req, res, next) => {
    res.set('Cache-Control', 'no-cache');
    res.sendFile(path.join(dist, 'index.html'), (erro) => {
      if (erro?.status === 404) {
        return res.status(503).send('Gere o front-end com npm run build ou use npm run dev.');
      }
      if (erro) next(erro);
    });
  });
  app.use((erro, req, res, next) => {
    if (res.headersSent) return next(erro);
    if (erro.status === 413) {
      return res.status(413).json({ mensagem: 'O formulário excede o tamanho permitido.' });
    }
    if (erro.status === 400) return res.status(400).json({ mensagem: 'O conteúdo enviado é inválido.' });
    console.error('Erro ao processar a requisição:', erro.name);
    res.status(500).json({ mensagem: 'Não foi possível concluir a operação. Tente novamente.' });
  });

  return app;
}

module.exports = criarApp;
