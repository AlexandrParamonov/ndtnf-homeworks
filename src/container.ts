import'reflect-metadata';
import { Container } from 'inversify';
import { BooksRepository } from './repositories/BooksRepository.js';

//decorate(injectable(), BooksRepository);

const container = new Container();

container.bind(BooksRepository).toSelf();

export default container;