import request from 'supertest';
import app from '../src/app.js';
import { sanitizeRequest } from '../src/middleware/security.js';
import { requireRole } from '../src/routes/auth.js';

describe('API security boundaries', () => {
  it('sets baseline security headers including CSP on API responses', async () => {
    const response = await request(app).get('/api/health');
    expect(response.headers['content-security-policy']).toContain("default-src 'none'");
    expect(response.headers['x-content-type-options']).toBe('nosniff');
    expect(response.headers['x-frame-options']).toBe('DENY');
    expect(response.headers['cross-origin-resource-policy']).toBe('same-site');
  });

  it('protects AI, project, profile, and logout endpoints from unauthenticated callers', async () => {
    const checks = [
      request(app).post('/api/ai/teach').send({ question: 'Design a chat system', nodes: [], edges: [] }),
      request(app).get('/api/projects'),
      request(app).post('/api/projects').send({ name: 'Test' }),
      request(app).get('/api/auth/me'),
      request(app).post('/api/auth/logout'),
    ];

    const responses = await Promise.all(checks);
    for (const response of responses) {
      expect(response.status).toBe(401);
      expect(response.body).toMatchObject({ success: false, error: 'Unauthorized' });
    }
  });

  it('rejects forged or malformed Bearer JWTs', async () => {
    const response = await request(app)
      .get('/api/projects')
      .set('Authorization', 'Bearer not.a.valid.jwt');

    expect(response.status).toBe(401);
    expect(response.body).toMatchObject({ success: false, error: 'Unauthorized' });
  });

  it('enforces role-based access control via requireRole middleware', () => {
    const middleware = requireRole('admin');
    const res = {
      statusCode: 200,
      payload: null,
      status(code) {
        this.statusCode = code;
        return this;
      },
      json(body) {
        this.payload = body;
        return this;
      },
    };

    const next = () => {
      res.calledNext = true;
    };

    middleware({ user: { id: 'u1', role: 'user' } }, res, next);
    expect(res.statusCode).toBe(403);
    expect(res.payload).toMatchObject({ success: false, error: 'Forbidden' });
    expect(res.calledNext).toBeUndefined();

    res.statusCode = 200;
    res.payload = null;
    middleware({ user: { id: 'a1', role: 'admin' } }, res, next);
    expect(res.calledNext).toBe(true);
  });

  it('strips NoSQL operator keys and prototype pollution keys from requests', () => {
    const maliciousBody = JSON.parse(
      '{"email":"user@example.com","$gt":"","nested":{"$ne":1,"dotted.key":"x"},"__proto__":{"polluted":true}}'
    );
    const req = {
      body: maliciousBody,
      query: { '$where': '1==1', safe: 'ok' },
      params: { id: '123' },
    };

    let nextCalled = false;
    sanitizeRequest(req, {}, () => {
      nextCalled = true;
    });

    expect(nextCalled).toBe(true);
    expect(req.body).toEqual({ email: 'user@example.com', nested: {} });
    expect(req.query).toEqual({ safe: 'ok' });
    expect(({}).polluted).toBeUndefined();
  });

  it('rejects an invalid OAuth handoff before any database lookup', async () => {
    const response = await request(app).post('/api/auth/oauth/exchange').send({ code: 'invalid' });

    expect(response.status).toBe(400);
    expect(response.body).toMatchObject({ success: false, error: 'BadRequest' });
  });
});
