// Checks what the live website is serving. Run it after putting a new build on Netlify:
//   npm run live
// The website needs deploy/site (index.html, icon.png and _headers). With wordfall.html in its place the game still
// loads, but sign-in, scores, online and chat are off and phones get a tiny desktop page.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from './build.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const url = process.argv[2] || SITE;
const bad = [];
let res, page;
try {
  res = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(30000) });
  page = await res.text();
} catch (e) {
  console.error(`Couldn't reach ${url} (${(e.cause && e.cause.code) || e.message}). Check your connection, then try again.`);
  process.exit(1);
}
if (!res.ok) { console.error(`${url} answered ${res.status}`); process.exit(1); }
if (!/^<!doctype html>/i.test(page) || !page.slice(0, 1000).includes('name="viewport"')) bad.push('phones get the desktop page shrunk down (no doctype or viewport tag)');
if (page.includes("const WF_SUPABASE = { url: '', key: '' };")) bad.push('sign-in, scores, online and chat are off (no Supabase settings)');
if (page.includes('ARTIFACT-ONLY')) bad.push('the claude.ai-only extras are showing (Test samples)');
if (!res.headers.get('content-security-policy')) bad.push('the security headers are missing (_headers)');

if (bad.length) {
  console.error(`Something is wrong with ${url}:\n${bad.map(b => `  - ${b}`).join('\n')}\nRun npm run build:site, then drag the whole deploy/site folder onto Netlify (not wordfall.html).`);
  process.exit(1);
}
// Netlify adds its badge at the end, so compare up to the length of the local build's game.
const local = path.join(ROOT, 'deploy', 'site', 'index.html');
const mine = fs.existsSync(local) ? fs.readFileSync(local, 'utf8').replace(/\s*<\/body><\/html>\s*$/, '') : '';
console.log(`${url} is serving a website build.${!mine ? '' : page.startsWith(mine) ? ' It matches deploy/site here.' : ' It is not the one in deploy/site here.'}`);
