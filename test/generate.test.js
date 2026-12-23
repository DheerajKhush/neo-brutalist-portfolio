const test = require('node:test');
const assert = require('node:assert');
const handler = require('../api/generate');
const { createRateLimiter, validateInput, buildOpenRouterPayload, parsePortfolio } = require('../server/core');

function mockRes() {
  const res = { headers: {}, statusCode: 200, body: undefined };
  res.setHeader = (k, v) => { res.headers[k] = v; };
  res.status = (c) => { res.statusCode = c; return res; };
  res.json = (b) => { res.body = b; return res; };
  res.end = () => res;
  return res;
}
const req = (body, method = 'POST') => ({ method, body, headers: { 'x-forwarded-for': '1.2.3.4' } });

test('validateInput rejects empty and oversized input', () => {
  assert.strictEqual(validateInput({}).status, 400);
  assert.strictEqual(validateInput({ portfolioData: '   ' }).status, 400);
  assert.strictEqual(validateInput({ portfolioData: 'x'.repeat(12001) }).status, 413);
  assert.strictEqual(validateInput({ portfolioData: ' hi ' }).text, 'hi');
});

test('rate limiter blocks after max and resets after window', () => {
  let t = 0;
  const check = createRateLimiter({ windowMs: 1000, max: 2, now: () => t });
  assert.ok(check('a').allowed);
  assert.ok(check('a').allowed);
  assert.strictEqual(check('a').allowed, false);
  assert.ok(check('b').allowed);
  t = 1000;
  assert.ok(check('a').allowed);
});

test('payload keeps system prompt server-side', () => {
  const p = buildOpenRouterPayload('resume');
  assert.strictEqual(p.messages[0].role, 'system');
  assert.strictEqual(p.messages[1].content, 'resume');
});

test('parsePortfolio requires sections[]', () => {
  assert.throws(() => parsePortfolio('{"name":"x"}'));
  assert.ok(parsePortfolio('{"sections":[]}'));
});

test('handler returns 500 without server key', async () => {
  delete process.env.OPENROUTER_API_KEY;
  const res = mockRes();
  await handler(req({ portfolioData: 'x' }), res);
  assert.strictEqual(res.statusCode, 500);
});

test('handler proxies to OpenRouter with server key, never leaks it', async () => {
  process.env.OPENROUTER_API_KEY = 'test-key';
  let seenAuth;
  const fakeFetch = async (_url, opts) => {
    seenAuth = opts.headers.Authorization;
    return { ok: true, json: async () => ({ choices: [{ message: { content: '{"name":"A","sections":[]}' } }] }) };
  };
  const res = mockRes();
  await handler(req({ portfolioData: 'my resume' }), res, { fetch: fakeFetch, limiter: createRateLimiter() });
  assert.strictEqual(res.statusCode, 200);
  assert.strictEqual(res.body.name, 'A');
  assert.strictEqual(seenAuth, 'Bearer test-key');
  assert.ok(!JSON.stringify(res.body).includes('test-key'));
});

test('handler returns 429 when limited and 405 on GET', async () => {
  process.env.OPENROUTER_API_KEY = 'test-key';
  const limiter = createRateLimiter({ max: 0 });
  const res = mockRes();
  await handler(req({ portfolioData: 'x' }), res, { limiter });
  assert.strictEqual(res.statusCode, 429);
  assert.ok(res.headers['Retry-After']);
  const res2 = mockRes();
  await handler(req({}, 'GET'), res2);
  assert.strictEqual(res2.statusCode, 405);
});

test('handler maps upstream failure to 502', async () => {
  process.env.OPENROUTER_API_KEY = 'test-key';
  const res = mockRes();
  await handler(req({ portfolioData: 'x' }), res, {
    fetch: async () => ({ ok: false }),
    limiter: createRateLimiter(),
  });
  assert.strictEqual(res.statusCode, 502);
});
