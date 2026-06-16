import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { Book, BookDocument } from './schemas/book.schema';

@Injectable()
export class BooksService {
  constructor(
    @InjectModel(Book.name)
    private readonly bookModel: Model<Book>,
  ) {}

  async findAll(): Promise<BookDocument[]> {
    return this.bookModel.find().exec();
  }

  async create(createBookDto: CreateBookDto): Promise<BookDocument> {
    const createdBook = new this.bookModel(createBookDto);

    return createdBook.save();
  }

  async update(
    id: string,
    updateBookDto: UpdateBookDto,
  ): Promise<BookDocument> {
    const updatedBook = await this.bookModel
      .findByIdAndUpdate(id, updateBookDto, {
        new: true,
        runValidators: true,
      })
      .exec();

    if (!updatedBook) {
      throw new NotFoundException(`Книга с id ${id} не найдена`);
    }

    return updatedBook;
  }

  async remove(id: string): Promise<BookDocument> {
    const deletedBook = await this.bookModel.findByIdAndDelete(id).exec();

    if (!deletedBook) {
      throw new NotFoundException(`Книга с id ${id} не найдена`);
    }

    return deletedBook;
  }
}
