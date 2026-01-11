import { Book } from '../models/book.model';
import { randomUUID } from 'crypto';

const books: Book[] = [];

export const BookService = {
  getAll: (): Book[] => books,

  getById: (id: string): Book | undefined =>
    books.find(b => b.id === id),

  create: (data: Omit<Book, 'id'>): Book => {
    const book: Book = {
      id: randomUUID(),
      ...data
    };
    books.push(book);
    return book;
  },

  update: (id: string, data: Partial<Book>): Book | null => {
    const book = books.find(b => b.id === id);
    if (!book) return null;
    Object.assign(book, data);
    return book;
  },

  delete: (id: string): boolean => {
    const index = books.findIndex(b => b.id === id);
    if (index === -1) return false;
    books.splice(index, 1);
    return true;
  }
};
