const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

// open main page
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// POST request to receive name
app.post('/greet', (req, res) => {

    const userName = req.body.username;   // store name in variable

    res.redirect('/greeting?name=' + userName);  // redirect with GET
});

// open greeting page
app.get('/greeting', (req, res) => {
    res.sendFile(__dirname + '/greeting.html');
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});