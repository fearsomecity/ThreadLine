import request from 'supertest';
import app from '../src/app.js';

describe('API security boundaries', () => {
  it('sets baseline security headers on API responses', async () => {
    const response = await request(app).get('/api/health');
    expect(response.headers['x-content-type-options']).toBe('nosniff');
    expect(response.headers['x-frame-options']).toBe('DENY');
  });

  it('does not expose the AI provider endpoint to unauthenticated callers', async () => {
    const response = await request(app)
      .post('/api/ai/teach')
      .send({ question: 'Design a chat system', nodes: [], edges: [] });

    expect(response.status).toBe(401);
    expect(response.body).toMatchObject({ success: false, error: 'Unauthorized' });
  });

  it('rejects an invalid OAuth handoff before any database lookup', async () => {
    const response = await request(app).post('/api/auth/oauth/exchange').send({ code: 'invalid' });

    expect(response.status).toBe(400);
    expect(response.body).toMatchObject({ success: false, error: 'BadRequest' });
  });
});
