const express = require('express');
const app = express();

const port = 7777;

app.get('/user', (req, res) => {
  res.send('Hello World!');
});

app.post('/user', (req, res) => {
  res.send('Got a POST request');
});

app.delete('/user', (req, res) => {
  res.send('Got a DELETE request');
});

app.use("/test",(req, res) => {
  res.send('Hello from the server! bro');
});



app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});