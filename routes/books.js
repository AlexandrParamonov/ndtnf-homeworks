const express = require('express');

const router = express.Router();

const container = require('../container');
const BooksRepository = require('../repositories/BooksRepository');

router.get('/', async (req, res, next) => {
  try {
    const repo = container.get(BooksRepository);

    const books = await repo.getBooks();

    res.json(books);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const repo = container.get(BooksRepository);

    const book = await repo.getBook(req.params.id);

    res.json(book);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const repo = container.get(BooksRepository);

    const book = await repo.createBook(req.body);

    res.status(201).json(book);
  } catch (error) {
    next(error);
  }
});

module.exports = router;