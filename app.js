const express = require('express');
const app = express();
app.use(express.urlencoded({ extended: true }));

app.get('/',
    function (req, res) {
        res.send('Terve terve terva perC');
    }
);

app.post('/',
    function (req, res) {
        response.send(req.body);
        console.log(req.body);
    }
);

app.listen(3000, function () {
    console.log('Server is running on port 3000');
});