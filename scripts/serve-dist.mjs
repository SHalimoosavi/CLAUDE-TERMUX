import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, join, extname } from 'node:path';
import { gzipSync } from 'node:zlib';
import { basePath } from '../src/config/site.mjs';

const root = resolve('dist');
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.png': 'image/png',
  '.svg': 'image/svg+xml', '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.webmanifest': 'application/manifest+json'
};

createServer(async (req, res) => {
  try {
    const pathname = new URL(req.url, 'http://localhost').pathname;
    if (!pathname.startsWith(basePath)) throw new Error('outside base path');
    const relative = decodeURIComponent(pathname.slice(basePath.length)).replace(/^\\//, '');
    let target = resolve(root, relative);
    if (!target.startsWith(root)) throw new Error('invalid path');
    let info;
    try { info = await stat(target); } catch {}
    if (info?.isDirectory()) target = join(target, 'index.html');
    else if (!info && !extname(target)) target = join(target, 'index.html');

    let body = await readFile(target);
    const contentType = types[extname(target)] || 'application/octet-stream';
    const compressible = /^(text\\/|application\\/(javascript|xml|json|manifest\\+json))/.test(contentType);
    const acceptsGzip = String(req.headers['accept-encoding'] || '').includes('gzip');
    const headers = { 'content-type': contentType, 'vary': 'Accept-Encoding' };
    if (compressible && acceptsGzip) {
      body = gzipSync(body);
      headers['content-encoding'] = 'gzip';
      headers['content-length'] = String(body.length);
    }
    res.writeHead(200, headers);
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end('Not found');
  }
}).listen(4173, '127.0.0.1', () => {
  console.log('Gzip-enabled static test server ready at ' + basePath);
});
