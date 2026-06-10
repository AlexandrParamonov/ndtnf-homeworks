import { injectable } from 'inversify';

export interface Book {
  id?: string;
  title?: string;
  description?: string;
  authors?: string;
  favorite?: boolean;
  fileCover?: string;
  fileName?: string;
}

@injectable()
export class BooksRepository {
  async getBooks(): Promise<Book[]> {
    return [];
  }

  async getBook(id: string): Promise<Book> {
    return { id };
  }

  async createBook(book: Book): Promise<Book> {
    return book;
  }

  async updateBook(id: string, book: Book): Promise<Book> {
    return { id, ...book };
  }

  async deleteBook(id: string): Promise<{ id: string }> {
    return { id };
  }
}