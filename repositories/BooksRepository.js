class BooksRepository {
  async getBooks() {
    return [];
  }

  async getBook(id) {
    return { id };
  }

  async createBook(book) {
    return book;
  }

  async updateBook(id, book) {
    return { id, ...book };
  }

  async deleteBook(id) {
    return { id };
  }
}

module.exports = BooksRepository;