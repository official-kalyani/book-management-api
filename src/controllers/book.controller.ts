import { Request, Response } from 'express';
import { BookService } from '../services/book.service';
import { parseCSV } from '../utils/csvParser';

export const BookController = {
  getAll: (_: Request, res: Response) =>
    res.json(BookService.getAll()),

  getById: (req: Request, res: Response) => {
    const book = BookService.getById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Not found' });
    res.json(book);
  },

  create: (req: Request, res: Response) =>
    res.status(201).json(BookService.create(req.body)),

  update: (req: Request, res: Response) => {
    const book = BookService.update(req.params.id, req.body);
    if (!book) return res.status(404).json({ message: 'Not found' });
    res.json(book);
  },

  delete: (req: Request, res: Response) =>
    res.json({ success: BookService.delete(req.params.id) }),

  importCSV: (req: Request, res: Response) => {
    const result = parseCSV(req.file!.buffer.toString());
    result.valid.forEach(b => BookService.create(b));
    res.json({
      added: result.valid.length,
      errors: result.errors
    });
  }
};
