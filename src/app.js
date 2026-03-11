const express = require('express');
const app = express();

const port = 7777;

app.use("/test",(req, res) => {
  res.send('Hello from the server! bro');
});

app.use("/hello",(req, res) => {
  res.send('Hello World! Sampad is here!');
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});