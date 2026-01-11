import request from 'supertest';
import app from '../src/app';

describe('Books API', () => {
  it('should create a book', async () => {
    const res = await request(app).post('/books').send({
      title: 'Test Book',
      author: 'John',
      publishedYear: 2024
    });
    expect(res.status).toBe(201);
  });
});
