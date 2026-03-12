const express = require('express');
const app = express();
const { authMiddleware } = require('./middlewares/auth');

const port = 7777;

app.use('/admin', authMiddleware);

app.use('/admin/getAllData', (req, res, next) => {
  // logic of fatchibng data from database
  res.send('All data from database');
  
});

app.use('/admin/deleteUser', (req, res, next) => {
  // logic of deleting user from database
  res.send('delete user from database');
});


app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});