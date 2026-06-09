const express = require('express');

const booksRouter = require('./routes/books');

const app = express();

app.use(express.json());

app.use('/books', booksRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Ошибка сервера' });
});

app.listen(3000, () => {
  console.log('Server started on port 3000');
});