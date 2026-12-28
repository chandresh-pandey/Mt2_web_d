const express = require('express');
const fs = require('fs');

const app = express();

app.get('/', (req, res) => {
    fs.readFile('./pages/welcome.html', 'utf-8', (err, data) => {
        res.send(data);
    });
});

app.get('/services', (req, res) => {
    fs.readFile('./pages/services.html', 'utf-8', (err, data) => {
        res.send(data);
    });
});

app.get('/gallery', (req, res) => {
    fs.readFile('./pages/gallery.html', 'utf-8', (err, data) => {
        res.send(data);
    });
});

app.listen(8000, () => {
    console.log("Server is running at port 8000");
});