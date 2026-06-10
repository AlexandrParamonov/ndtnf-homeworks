import { Router } from 'express';
import type { Request, Response, NextFunction } from 'express';
import container from '../container.js';
import { BooksRepository, Book } from '../repositories/BooksRepository.js';

const router = Router();

router.get('/', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const repo = container.get(BooksRepository);

    const books = await repo.getBooks();

    res.json(books);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req: Request<{id:string}>, res: Response, next: NextFunction) => {
  try {
    const repo = container.get(BooksRepository);
    const book = await repo.getBook(req.params.id);

    if (!book) {
      res.status(404).send('Not found');
      return;
    }
    res.json(book);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const repo = container.get<BooksRepository>(BooksRepository);

    const book = await repo.createBook(req.body);

    res.status(201).json(book);
  } catch (error) {
    next(error);
  }
});

export default router;