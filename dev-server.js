// Tiny local server exposing the same handler as Vercel: `npm run proxy`.
// Reads OPENROUTER_API_KEY from the shell environment or a local .env.local file.
const fs = require('fs');
const http = require('http');
const path = require('path');

const envFile = path.join(__dirname, '.env.local');
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}
const handler = require('./api/generate');

http
  .createServer((req, res) => {
    if (!req.url.startsWith('/api/generate')) {
      res.statusCode = 404;
      return res.end();
    }
    let raw = '';
    req.on('data', (c) => (raw += c));
    req.on('end', () => {
      try { req.body = raw ? JSON.parse(raw) : {}; } catch { req.body = {}; }
      res.status = (c) => { res.statusCode = c; return res; };
      res.json = (b) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(b)); return res; };
      handler(req, res);
    });
  })
  .listen(process.env.PORT || 3000, () => console.log('proxy on :' + (process.env.PORT || 3000)));
