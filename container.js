require('reflect-metadata');

const { Container, decorate, injectable } = require('inversify');
const BooksRepository = require('./repositories/BooksRepository');

decorate(injectable(), BooksRepository);

const container = new Container();

container.bind(BooksRepository).toSelf();

module.exports = container;