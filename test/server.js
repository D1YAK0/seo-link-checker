// Test server for link-checker. Serves the project root on port 8123.
// Routes: /test/redirect -> 301 to /test/page-a.html, /test/real.png -> 1x1 PNG.
// Everything else is served from disk; missing files are real 404s.
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.xml': 'application/xml; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8'
};

const PNG_1X1 = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAwMCAO+ip1sAAAAASUVORK5CYII=',
  'base64'
);

// Concurrency tracking for /test/delayed
let inflight = 0;
let maxInflight = 0;

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const p = url.pathname;

  if (p === '/test/redirect') {
    res.writeHead(301, { Location: '/test/page-a.html' });
    return res.end();
  }
  // Redirect chain: r1 -> r2 -> r3 -> page-a.html
  if (p === '/test/r1') { res.writeHead(301, { Location: '/test/r2' }); return res.end(); }
  if (p === '/test/r2') { res.writeHead(302, { Location: '/test/r3' }); return res.end(); }
  if (p === '/test/r3') { res.writeHead(301, { Location: '/test/page-a.html' }); return res.end(); }
  // Redirect to a 404
  if (p === '/test/r404') { res.writeHead(301, { Location: '/test/missing.html' }); return res.end(); }
  // Server error
  if (p === '/test/error') {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('internal server error');
  }
  // Slow responses (real time, not virtual time)
  if (p === '/test/slow') {
    return setTimeout(() => { res.writeHead(200, { 'Content-Type': 'text/plain' }); res.end('slow but ok'); }, 2000);
  }
  if (p === '/test/slow18') {
    return setTimeout(() => { res.writeHead(200, { 'Content-Type': 'text/plain' }); res.end('very slow'); }, 18000);
  }
  // Rejects HEAD (405), accepts GET (200) — tests the HEAD -> GET fallback
  if (p === '/test/nohead') {
    if (req.method === 'HEAD') { res.writeHead(405, { 'Content-Type': 'text/plain' }); return res.end(); }
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    return res.end('get works');
  }
  // Delayed response with concurrency tracking (for the concurrency-limit test)
  if (p === '/test/delayed') {
    const ms = Math.min(5000, parseInt(url.searchParams.get('ms') || '400', 10) || 400);
    inflight++; if (inflight > maxInflight) maxInflight = inflight;
    return setTimeout(() => {
      inflight--;
      res.writeHead(200, { 'Content-Type': 'text/plain' });
      res.end('delayed ok');
    }, ms);
  }
  if (p === '/test/concurrency') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ max: maxInflight, inflight }));
  }
  if (p === '/test/concurrency-reset') {
    inflight = 0; maxInflight = 0;
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ reset: true }));
  }
  if (p === '/test/real.png') {
    res.writeHead(200, { 'Content-Type': 'image/png', 'Content-Length': PNG_1X1.length });
    return res.end(PNG_1X1);
  }

  let file = path.join(root, decodeURIComponent(p));
  if (p === '/') file = path.join(root, 'index.html');
  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('not found');
    }
    res.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream' });
    // Node omits the body automatically for HEAD requests.
    res.end(data);
  });
});

server.listen(8123, () => console.log('link-checker test server on http://localhost:8123'));
