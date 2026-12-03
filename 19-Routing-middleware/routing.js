
const express = require('express');
const app = express();

// POST-pyynnön tietojen lukeminen
app.use(express.urlencoded({ extended: true }));

// Middleware
app.use(function (req, res, next) {
    console.log('Method:', req.method);
    console.log('URL:', req.url);
    next();
});

// GET-metodi
app.get('/', function (req, res) {
    res.send('Terve terve terva perC');
});

// GET-metodi yhdellä parametrilla
app.get('/terve/:nimi', function (req, res) {
    res.send('Terve ' + req.params.nimi);
});

// GET-metodi kahdella parametrilla
app.get('/henkilo/:etunimi/:sukunimi', function (req, res) {
    res.send('Terve ' + req.params.etunimi + ' ' + req.params.sukunimi);
});

// POST-metodi
app.post('/', function (req, res) {
    console.log(req.body);
    res.send(req.body);
});


app.listen(3000, function () {
    console.log('Server is running on port 3000');
});
