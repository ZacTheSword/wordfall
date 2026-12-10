// Local play: builds wordfall.html, serves it at http://127.0.0.1:8765/ and rebuilds whenever src/ changes
// (reload the page to see the change). The test hook window.__wordfall is on, as on any localhost.
//   npm run dev
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildPage } from './build.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'wordfall.html');
const PORT = +process.env.PORT || 8765;

function rebuild() {
  try { fs.writeFileSync(OUT, buildPage()); console.log(new Date().toLocaleTimeString(), 'built wordfall.html'); }
  catch (e) { console.error('build failed:', e.message); }
}
rebuild();
let t = null;
fs.watch(path.join(ROOT, 'src'), { recursive: true }, () => { clearTimeout(t); t = setTimeout(rebuild, 150); });

http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const f = path.join(ROOT, p === '/' ? 'wordfall.html' : p);
  if (!f.startsWith(ROOT + path.sep) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404).end('Not found'); return; }
  res.writeHead(200, { 'content-type': f.endsWith('.html') ? 'text/html; charset=utf-8' : 'application/octet-stream', 'cache-control': 'no-store' });
  fs.createReadStream(f).pipe(res);
}).listen(PORT, '127.0.0.1', () => console.log(`Wordfall at http://127.0.0.1:${PORT}/`));
