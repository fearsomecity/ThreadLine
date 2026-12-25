import request from 'supertest';
import app from '../src/app.js';

describe('GET /api/health', () => {
  it('should return 200 OK with minimal status and database state without leaking internals', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('status', 'ok');
    expect(res.body).toHaveProperty('service', 'threadline-api');
    expect(res.body).toHaveProperty('database');
    expect(res.body.database).not.toHaveProperty('host');
    expect(res.body.database).not.toHaveProperty('name');
    expect(res.body).not.toHaveProperty('memory');
  });

  it('should return 404 for unknown endpoints', async () => {
    const res = await request(app).get('/api/non-existent-endpoint');
    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('success', false);
  });
});
