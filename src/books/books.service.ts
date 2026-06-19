import { Injectable } from '@nestjs/common';
import type { Book } from './entities/book.entity';

@Injectable()
export class BooksService {
  private readonly books: Book[] = [
    {
      id: 1,
      title: 'War and Peace',
      description: 'Novel',
      authors: 'Leo Tolstoy',
    },
    {
      id: 2,
      title: 'Crime and Punishment',
      description: 'Novel',
      authors: 'Fyodor Dostoevsky',
    },
  ];

  findAll(): Book[] {
    return this.books;
  }

  findOne(id: number): Book | undefined {
    return this.books.find((book) => book.id === id);
  }
}
