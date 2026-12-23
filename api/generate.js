// Vercel serverless function: POST /api/generate
// The OpenRouter key exists ONLY in this function's environment (OPENROUTER_API_KEY).
const {
  createRateLimiter,
  validateInput,
  buildOpenRouterPayload,
  parsePortfolio,
} = require('../server/core');

const limiter = createRateLimiter();

function clientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  return (typeof fwd === 'string' ? fwd.split(',')[0].trim() : null) || req.socket?.remoteAddress || 'unknown';
}

module.exports = async function handler(req, res, deps = {}) {
  const fetchFn = deps.fetch || fetch;
  const rate = deps.limiter || limiter;

  res.setHeader('Access-Control-Allow-Origin', process.env.ALLOWED_ORIGIN || '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'Server is not configured' });

  const limit = rate(clientIp(req));
  if (!limit.allowed) {
    res.setHeader('Retry-After', String(limit.retryAfterSec));
    return res.status(429).json({ error: 'Too many requests' });
  }

  const input = validateInput(req.body);
  if (!input.ok) return res.status(input.status).json({ error: input.error });

  try {
    const upstream = await fetchFn('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
        'X-Title': 'Neo-Brutalist Portfolio',
      },
      body: JSON.stringify(buildOpenRouterPayload(input.text, process.env.OPENROUTER_MODEL || undefined)),
    });
    if (!upstream.ok) return res.status(502).json({ error: 'Upstream LLM error' });
    const json = await upstream.json();
    const content = json?.choices?.[0]?.message?.content;
    if (!content) return res.status(502).json({ error: 'Empty LLM response' });
    return res.status(200).json(parsePortfolio(content));
  } catch (e) {
    return res.status(502).json({ error: 'Could not parse LLM response' });
  }
};
