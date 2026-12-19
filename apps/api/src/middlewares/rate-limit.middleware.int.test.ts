import express from 'express';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { errorHandler } from './error-handler.middleware.js';
import {
  accessKeyRateLimit,
  accessKeyVisitorRateLimit,
  inviteRateLimit,
  publicMailRateLimit,
} from './rate-limit.middleware.js';

const LIMIT = 5;

type MinimalResponse = { status: number; body: { success: boolean; message?: string } };

describe('accessKeyRateLimit (FND-14)', () => {
  it('responds 429 with a readable pt-BR message once the same e-mail exceeds the limit within the window', async () => {
    const app = express();
    app.use(express.json());
    app.post('/access-key', accessKeyRateLimit, (_req, res) => {
      res.json({ success: true });
    });
    app.use(errorHandler);

    let last: MinimalResponse | undefined;
    for (let i = 0; i < LIMIT + 1; i++) {
      last = await request(app).post('/access-key').send({ email: 'user@example.com' });
    }

    expect(last?.status).toBe(429);
    expect(last?.body).toEqual({ success: false, message: 'too_many_attempts' });
  });
});

describe('inviteRateLimit (FND-14)', () => {
  it('responds 429 with a readable pt-BR message once the same e-mail exceeds the limit within the window', async () => {
    const app = express();
    app.use(express.json());
    app.post('/invite', inviteRateLimit, (_req, res) => {
      res.json({ success: true });
    });
    app.use(errorHandler);

    let last: MinimalResponse | undefined;
    for (let i = 0; i < LIMIT + 1; i++) {
      last = await request(app).post('/invite').send({ email: 'convidado@example.com', role: 'operator' });
    }

    expect(last?.status).toBe(429);
    expect(last?.body).toEqual({ success: false, message: 'too_many_attempts' });
  });
});

// AD-406: Railway says who connected (X-Real-IP); through Vercel, the visitor comes in X-Vercel-Forwarded-For.
describe('limits by visitor and by connection (AD-406)', () => {
  const buildApp = (limiter: typeof accessKeyRateLimit) => {
    const app = express();
    app.use(express.json());
    app.post('/access-key', limiter, (_req, res) => {
      res.json({ success: true });
    });
    app.use(errorHandler);
    return (visitor: string, email: string, connection = '203.0.113.9') =>
      request(app)
        .post('/access-key')
        .set('X-Real-IP', connection)
        .set('X-Vercel-Forwarded-For', visitor)
        .send({ email });
  };

  it('one visitor behind Vercel does not spend the limit of another', async () => {
    const ask = buildApp(accessKeyRateLimit);
    for (let i = 0; i < LIMIT; i++) await ask('198.51.100.1', 'same@example.com');
    expect((await ask('198.51.100.1', 'same@example.com')).status).toBe(429);
    expect((await ask('198.51.100.2', 'same@example.com')).status).toBe(200);
  });

  it('one visitor asks keys for at most 20 e-mails', async () => {
    const ask = buildApp(accessKeyVisitorRateLimit);
    for (let i = 0; i < 20; i++) expect((await ask('198.51.100.3', `v${i}@example.com`)).status).toBe(200);
    expect((await ask('198.51.100.3', 'v20@example.com')).status).toBe(429);
  });

  it('forging a new visitor on each call stops at 100 by connection', async () => {
    const ask = buildApp(publicMailRateLimit);
    for (let i = 0; i < 100; i++) await ask(`192.0.2.${i}`, `v${i}@example.com`, '203.0.113.10');
    expect((await ask('192.0.2.200', 'v@example.com', '203.0.113.10')).status).toBe(429);
    expect((await ask('192.0.2.200', 'v@example.com', '203.0.113.11')).status).toBe(200);
  });
});
