var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
  res.send('<h1>Página Users (/users)</h1>');
});

router.get('/signup', function(req, res) {
  res.send('<h1>Página de Cadastro (/users/signup)</h1>');
});

router.get('/signin', function(req, res) {
  res.redirect('/users/signup');
});

router.get('/signin/:userid', function(req, res) {
  var userid = req.params.userid;
  res.send(`<h1>Bem-vindo, utilizador ${userid}!</h1>`);
});

router.get('/:userid', function(req, res) {
  var userid = req.params.userid;
  res.send(`<h1>Bem-vindo à página do utilizador: ${userid}!</h1>`);
});

module.exports = router;