import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import booksRouter from './routes/books.js';

const app = express();

app.use(express.json());

app.use('/books', booksRouter);

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Ошибка сервера' });
});

app.listen(3000, () => {
  console.log('Server started on port 3000');
});