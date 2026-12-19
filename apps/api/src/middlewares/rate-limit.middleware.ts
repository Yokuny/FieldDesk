import type { Request } from 'express';
import { ipKeyGenerator, rateLimit } from 'express-rate-limit';
import { CustomError } from './error-handler.middleware.js';

// Who connected to Railway, which replaces any value the caller sends (AD-406). Without it (development), the socket.
const connectionIp = (req: Request): string => ipKeyGenerator(req.get('x-real-ip') ?? req.ip ?? 'unknown');

// The visitor: through the site and the app, the connection is Vercel's and the visitor comes in its own header. A
// direct call can forge that header, so a public route that sends e-mail also has `publicMailRateLimit`.
const visitorIp = (req: Request): string => {
  const behindVercel = req.get('x-vercel-forwarded-for');
  return behindVercel ? ipKeyGenerator(behindVercel) : connectionIp(req);
};

// Key by normalized e-mail + IP (synchronous — our version does not need the
// reference's async keyGenerator, which checked the clinic subscription).
const emailAndIpKeyGenerator = (req: Request): string => {
  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : 'sem-email';
  return `${email}:${visitorIp(req)}`;
};

// The client always gets the same key (`too_many_attempts`); `scope` only
// identifies the limiter in the errorHandler log.
const rejectWithTooManyRequests = (
  scope: string,
  keyGenerator = emailAndIpKeyGenerator,
  limit = 5,
  { windowMs = 15 * 60 * 1000, skipFailedRequests = false } = {},
) => {
  return rateLimit({
    windowMs,
    limit,
    skipFailedRequests,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    keyGenerator,
    handler: (_req, _res, next) => {
      next(new CustomError('too_many_attempts', 429, scope));
    },
  });
};

// FND-14: protects access (AD-155) and invite; both by normalized e-mail + IP.
export const accessKeyRateLimit = rejectWithTooManyRequests('access_key');
// The key goes to any e-mail typed, so one visitor also has a limit over all of them (an office shares the IP).
export const accessKeyVisitorRateLimit = rejectWithTooManyRequests('access_key_visitor', visitorIp, 20);
// Every public route that sends e-mail, by connection: room for the visitors that share a Vercel address, and the
// ceiling of who calls the API directly with a forged visitor.
export const publicMailRateLimit = rejectWithTooManyRequests('public_mail', connectionIp, 100);
// Checking the key and creating the office: a body with the link has no e-mail, so the key is
// mostly the IP — more room than asking for keys. The code itself dies after 5 wrong tries.
export const accessVerifyRateLimit = rejectWithTooManyRequests('access_verify', emailAndIpKeyGenerator, 20);
// APA-02/03: passkey ceremonies have no e-mail in the body — the key is the IP.
export const passkeyRateLimit = rejectWithTooManyRequests('passkey', emailAndIpKeyGenerator, 30);
export const inviteRateLimit = rejectWithTooManyRequests('invite');

// Contact page (AD-249): public, the e-mail of the form is the visitor's to change — the key is the IP alone.
export const contactRateLimit = rejectWithTooManyRequests('contact', visitorIp);

// Feedback (AD-354): 10 per person each hour, after `validToken`. A send that failed does not count, so trying
// again never spends the limit.
const feedbackKeyGenerator = (req: Request): string => `feedback:${req.tenantUser?.user ?? 'sem-usuario'}`;
export const feedbackRateLimit = rejectWithTooManyRequests('feedback', feedbackKeyGenerator, 10, {
  windowMs: 60 * 60 * 1000,
  skipFailedRequests: true,
});

// iCal feed (PRZ-03): public route queried by Google/Outlook/Apple servers, which
// share an IP among thousands of subscribers — the key is the link token itself.
// 60 reads per 15 min leave room for any calendar refresh interval.
const feedTokenKeyGenerator = (req: Request): string => `feed:${String(req.params.token ?? 'sem-token')}`;
export const calendarFeedRateLimit = rejectWithTooManyRequests('calendar_feed', feedTokenKeyGenerator, 60);
