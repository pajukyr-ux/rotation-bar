'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');

const port = Number(process.env.PORT) || 8080;
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

const STATIC_ALLOWLIST = {
  '/': { file: 'index.html', type: 'text/html; charset=utf-8', cache: 'no-cache' },
  '/index.html': { file: 'index.html', type: 'text/html; charset=utf-8', cache: 'no-cache' },
  '/rotation-bar-quiet.html': { file: 'index.html', type: 'text/html; charset=utf-8', cache: 'no-cache' },
  '/pdf.min.mjs': { file: 'pdf.min.mjs', type: 'application/javascript; charset=utf-8', cache: 'public, max-age=86400' },
  '/pdf.worker.min.mjs': { file: 'pdf.worker.min.mjs', type: 'application/javascript; charset=utf-8', cache: 'public, max-age=86400' },
  '/sw.js': { file: 'sw.js', type: 'application/javascript; charset=utf-8', cache: 'no-cache' },
  '/manifest.webmanifest': { file: 'manifest.webmanifest', type: 'application/manifest+json; charset=utf-8', cache: 'no-cache' },
  '/icone.png': { file: 'icone.png', type: 'image/png', cache: 'public, max-age=86400' },
  '/icone-192.png': { file: 'icone-192.png', type: 'image/png', cache: 'public, max-age=86400' },
  '/icone-512.png': { file: 'icone-512.png', type: 'image/png', cache: 'public, max-age=86400' }
};

const fileCache = new Map();
for (const [route, meta] of Object.entries(STATIC_ALLOWLIST)) {
  if (!fileCache.has(meta.file)) {
    const fullPath = path.join(__dirname, meta.file);
    if (fs.existsSync(fullPath)) {
      fileCache.set(meta.file, fs.readFileSync(fullPath));
    }
  }
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (urlPath === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(req.method === 'HEAD' ? undefined : 'ok');
    return;
  }

  if (req.method === 'GET' || req.method === 'HEAD') {
    const entry = STATIC_ALLOWLIST[urlPath];
    if (entry && fileCache.has(entry.file)) {
      res.writeHead(200, {
        'Content-Type': entry.type,
        'Cache-Control': entry.cache
      });
      res.end(req.method === 'HEAD' ? undefined : fileCache.get(entry.file));
      return;
    }
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not found');
});

server.listen(port, host, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
