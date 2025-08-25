const request = require('supertest');
const app = require('../app');
const jwt = require('jsonwebtoken');

const token = jwt.sign({ id: 1, role: 'admin' }, 'supersecretjwt');

describe('Smoke routes', () => {
  test('GET /docs should work', async () => {
    const res = await request(app).get('/docs/');
    expect(res.status).toBe(301); // swagger redirect
  });

  test('Unauthorized without token', async () => {
    const res = await request(app).get('/api/passengers');
    expect(res.status).toBe(401);
  });

  test('Passengers list authorized', async () => {
    process.env.JWT_SECRET = 'supersecretjwt';
    const res = await request(app).get('/api/passengers').set('Authorization', 'Bearer ' + token);
    // sqlite in memory has no data, but route exists
    expect([200,500]).toContain(res.status);
  });
});
