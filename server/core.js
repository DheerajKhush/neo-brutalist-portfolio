const { SYSTEM_PROMPT } = require('./prompt');

const MAX_INPUT_CHARS = 12000;
const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const DEFAULT_MODEL = 'openai/gpt-4o-mini';

/**
 * Fixed-window in-memory rate limiter. Best effort on serverless: state is
 * per warm instance. For hard limits put a shared store (e.g. Upstash) behind it.
 */
function createRateLimiter({ windowMs = WINDOW_MS, max = MAX_REQUESTS_PER_WINDOW, now = Date.now } = {}) {
  const hits = new Map();
  return function check(key) {
    const t = now();
    const entry = hits.get(key);
    if (!entry || t - entry.start >= windowMs) {
      hits.set(key, { start: t, count: 1 });
      return max >= 1 ? { allowed: true, retryAfterSec: 0 } : { allowed: false, retryAfterSec: Math.ceil(windowMs / 1000) };
    }
    entry.count += 1;
    if (entry.count > max) {
      return { allowed: false, retryAfterSec: Math.ceil((entry.start + windowMs - t) / 1000) };
    }
    return { allowed: true, retryAfterSec: 0 };
  };
}

function validateInput(body) {
  const text = body && typeof body.portfolioData === 'string' ? body.portfolioData.trim() : '';
  if (!text) return { ok: false, status: 400, error: 'portfolioData is required' };
  if (text.length > MAX_INPUT_CHARS) {
    return { ok: false, status: 413, error: `portfolioData exceeds ${MAX_INPUT_CHARS} characters` };
  }
  return { ok: true, text };
}

function buildOpenRouterPayload(text, model = DEFAULT_MODEL) {
  return {
    model,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: text },
    ],
    response_format: { type: 'json_object' },
  };
}

/** Shape check so the client renderer never receives malformed JSON. */
function parsePortfolio(content) {
  const parsed = JSON.parse(content);
  if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.sections)) {
    throw new Error('LLM response missing sections[]');
  }
  return parsed;
}

module.exports = {
  MAX_INPUT_CHARS,
  createRateLimiter,
  validateInput,
  buildOpenRouterPayload,
  parsePortfolio,
};
