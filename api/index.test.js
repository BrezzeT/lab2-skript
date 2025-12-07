const request = require('supertest');

// Встановлюємо NODE_ENV=test, щоб dotenv не завантажував .env файл
process.env.NODE_ENV = 'test';

// Очищаємо кеш модуля
jest.resetModules();

// Видаляємо RESPONSE_TEXT, щоб використалось дефолтне значення 'Hello World'
delete process.env.RESPONSE_TEXT;

const app = require('./index');

describe('GET /', () => {
  it('should return Hello World', async () => {
    const response = await request(app)
      .get('/')
      .expect(200);
    
    expect(response.text).toBe('Hello World');
  });
});

