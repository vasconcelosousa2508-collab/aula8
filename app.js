var express = require('express');
var cookieParser = require('cookie-parser');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use(function(req, res, next) {
  console.log(`[${new Date().toLocaleString()}] Acesso à rota: ${req.method} ${req.url}`);
  next();
});

app.use('/', indexRouter);
app.use('/users', usersRouter);

app.use(function(req, res) {
  res.status(404).send(`
    <h1>Erro 404 - Página não encontrada</h1>
    <p>A rota solicitada não existe.</p>
    <a href="/">Voltar para a Página Inicial</a>
  `);
});

module.exports = app;
