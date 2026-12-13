var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
  res.send('<h1>Página Inicial (/)</h1>');
});

router.get('/about', function(req, res) {
  res.send('<h1>Página About (/about)</h1>');
});

router.post('/data', function(req, res) {
  res.send('<h1>Página Data (/data) via POST</h1>');
});

module.exports = router;