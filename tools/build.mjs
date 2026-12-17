// Builds Wordfall from src/.
//   node tools/build.mjs           writes wordfall.html, the single-file game (the claude.ai artifact)
//   node tools/build.mjs --check   builds in memory and fails if wordfall.html differs from src/
//   node tools/build.mjs --site    also writes deploy/site/ for Netlify (see buildSite below)
//
// src/index.html is the page with three include lines. Each is replaced by:
//   styles  every src/styles/**/*.css, in path order
//   words   src/words.txt as <script>window.WF_WORDS="...";</script>
//   game    every src/game/**/*.js, in path order (all inside the one closure the template opens)
// Files are joined exactly as they are, so the order of their numbered names is the order of the page.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src');
const OUT = path.join(ROOT, 'wordfall.html');

const walk = (dir, ext) => fs.readdirSync(dir, { withFileTypes: true })
  .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0))
  .flatMap(e => e.isDirectory() ? walk(path.join(dir, e.name), ext) : e.name.endsWith(ext) ? [path.join(dir, e.name)] : []);
const read = f => fs.readFileSync(f, 'utf8');

export function buildPage() {
  const parts = {
    styles: () => walk(path.join(SRC, 'styles'), '.css').map(read).join(''),
    words: () => `<script>window.WF_WORDS="${read(path.join(SRC, 'words.txt')).trim()}";</script>\n`,
    game: () => walk(path.join(SRC, 'game'), '.js').map(read).join(''),
  };
  const seen = new Set();
  const page = read(path.join(SRC, 'index.html')).replace(/^<!-- @include (\w+) -->\n/gm, (_, k) => {
    if (!parts[k]) throw new Error(`src/index.html includes unknown part "${k}"`);
    if (seen.has(k)) throw new Error(`src/index.html includes "${k}" twice`);
    seen.add(k);
    return parts[k]();
  });
  for (const k of Object.keys(parts)) if (!seen.has(k)) throw new Error(`src/index.html is missing <!-- @include ${k} -->`);
  return page;
}

// The self-hosted copy for Netlify: deploy/site/index.html and deploy/site/_headers.
//  - adds the doctype, charset and viewport tags that claude.ai adds for the artifact
//  - fills in the Supabase project URL and publishable key from deploy/config.json so Online works off claude.ai
//  - leaves out the claude.ai-only extras between ARTIFACT-ONLY markers
// What a search result or a shared link says about the game, and the browser tab's icon: a gold W tile.
const DESCRIPTION = 'A falling-letter word game. Spell across to bank points, then spell down through them to cash in. A new board every day, bots to battle and friends to race.';
const FAVICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="1" y="1" width="30" height="30" rx="7" fill="#b88a1c"/><rect x="1" y="1" width="30" height="26" rx="7" fill="#f1cf74"/>'
  + '<text x="16" y="22.5" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="22" fill="#1b1930">W</text></svg>';

export function buildSite(src) {
  const cfgFile = path.join(ROOT, 'deploy', 'config.json');
  const cfg = { url: '', key: '' };
  if (fs.existsSync(cfgFile)) Object.assign(cfg, JSON.parse(read(cfgFile)));
  else console.log('No deploy/config.json: building without Online (bots and solo still work).');
  const url = String(cfg.url || '').trim().replace(/\/+$/, ''), key = String(cfg.key || '').trim();
  if (url && !/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)) throw new Error(`config.json url should look like https://abcd1234.supabase.co, got ${JSON.stringify(url)}`);
  if (url && !key) throw new Error('config.json has a url but no key');

  const PLACE = "const WF_SUPABASE = { url: '', key: '' };";
  if (src.split(PLACE).length !== 2) throw new Error("Couldn't find the WF_SUPABASE line");
  src = src.replace(PLACE, () => `const WF_SUPABASE = { url: ${JSON.stringify(url)}, key: ${JSON.stringify(key)} };`);

  let n = 0;
  src = src.replace(/[ \t]*<!-- ARTIFACT-ONLY -->[\s\S]*?<!-- \/ARTIFACT-ONLY -->[ \t]*\n?/g, () => (n++, ''));
  src = src.replace(/\/\* ARTIFACT-ONLY \*\/[\s\S]*?\/\* \/ARTIFACT-ONLY \*\/\n?/g, () => (n++, ''));
  if (src.includes('ARTIFACT-ONLY')) throw new Error("An ARTIFACT-ONLY block isn't closed");

  const head = '<!doctype html><html lang="en"><head><meta charset="utf-8">'
    + '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
    + `<meta name="description" content="${DESCRIPTION}"><meta name="theme-color" content="#14122a">`
    + `<meta property="og:type" content="website"><meta property="og:title" content="Wordfall"><meta property="og:description" content="${DESCRIPTION}">`
    + `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(FAVICON)}">`
    + '</head><body>\n';
  const dir = path.join(ROOT, 'deploy', 'site');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), head + src + '\n</body></html>\n');
  // Security headers. Netlify reads _headers from the published folder, drag-and-drop deploys included.
  //   object-src / base-uri: no plugins, and an injected <base> tag can't redirect the page's links and scripts.
  //   form-action: forms only post back to this site.  frame-ancestors: other sites can't frame the game.
  // script-src isn't locked down yet: Netlify's badge runs inline scripts inside an iframe that would inherit it.
  const CSP = "object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'";
  fs.writeFileSync(path.join(dir, '_headers'), '/*\n'
    + `  Content-Security-Policy: ${CSP}\n`
    + '  X-Content-Type-Options: nosniff\n'
    + '  Referrer-Policy: strict-origin-when-cross-origin\n'
    + '  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()\n'
    + '  Cache-Control: public, max-age=0, must-revalidate\n');
  console.log(`Wrote deploy/site/index.html | Online: ${url ? 'Supabase' : 'off'} | left out ${n} artifact-only blocks`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = new Set(process.argv.slice(2));
  const page = buildPage();
  if (args.has('--check')) {
    const cur = fs.existsSync(OUT) ? read(OUT) : '';
    if (cur !== page) {
      let i = 0; while (i < cur.length && cur[i] === page[i]) i++;
      const line = cur.slice(0, i).split('\n').length;
      console.error(`wordfall.html is out of date with src/ (first difference at line ${line}). Run: node tools/build.mjs`);
      process.exit(1);
    }
    console.log('wordfall.html matches src/');
  } else {
    fs.writeFileSync(OUT, page);
    console.log(`Wrote wordfall.html (${(page.length / 1e6).toFixed(2)} MB)`);
  }
  if (args.has('--site')) buildSite(page);
}
