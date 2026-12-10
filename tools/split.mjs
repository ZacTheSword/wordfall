// One-off migration tool: cuts the single-file wordfall.html into src/.
//   node tools/split.mjs [path/to/wordfall.html]
// It cuts only at the section headers already in the file, so it can be run again on a newer
// wordfall.html (from main) to bring the branch up to date. tools/build.mjs joins src/ back, and
// `node tools/build.mjs --check` proves the join gives back the input byte for byte.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC_FILE = path.resolve(process.argv[2] || path.join(ROOT, 'wordfall.html'));
const OUT = path.join(ROOT, 'src');
const text = fs.readFileSync(SRC_FILE, 'utf8');
if (text.includes('\r')) throw new Error('Expected LF line endings');
const lines = text.split('\n');           // the last element is '' when the file ends in \n

const fail = m => { console.error('split: ' + m); process.exit(1); };
const findLine = (re, from = 0) => { for (let i = from; i < lines.length; i++) if (re.test(lines[i])) return i; return -1; };

// ---- the page skeleton ----
const iStyle = findLine(/^<style>$/);
const iStyleEnd = findLine(/^<\/style>$/, iStyle);
const iWords = findLine(/^<script>window\.WF_WORDS="/, iStyleEnd);
const iScript = iWords + 1, iOpen = iWords + 2;
if (lines[iScript] !== '<script>' || lines[iOpen] !== '(() => {') fail('game script does not open as expected');
let iClose = -1;
for (let i = lines.length - 1; i > iOpen; i--) if (lines[i] === '})();' && lines[i + 1] === '</script>') { iClose = i; break; }
if ([iStyle, iStyleEnd, iWords, iClose].some(i => i < 0)) fail('could not find the page skeleton');

// Clearer names for a few headers that read oddly on their own.
const RENAME = { claude: 'friends-claude-ai-backend', website: 'friends-supabase-backend', actions: 'friends-actions',
  drawing: 'friends-drawing', start: 'setup', 'home-a': 'home-layout', 'amnesia-s-jelly': 'amnesia-jelly-art' };
const slug0 = s => s.split(/[:(,.;]| - /)[0].trim().split(/\s+/).slice(0, 5).join(' ').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'part';

// Cut lines[a..b) into pieces. rule(line, state) returns a name when a new piece starts on that line.
function cut(a, b, rule) {
  const pieces = [{ name: 'start', dir: '', lines: [] }];
  const st = { dir: '' };
  for (let i = a; i < b; i++) {
    const r = rule(lines[i], st, i);
    if (r && (pieces.at(-1).lines.length || r.dir !== pieces.at(-1).dir)) pieces.push({ name: r.name, dir: st.dir, lines: [] });
    else if (r) { pieces.at(-1).name = r.name; pieces.at(-1).dir = st.dir; }
    pieces.at(-1).lines.push(lines[i]);
  }
  return pieces.filter(p => p.lines.length);
}

// ---- styles ----
const cssRule = (ln, st) => {
  let m;
  if (st.menu && (m = /^\/\* (Profile icons|Leaderboard|History|Player profiles|Shop|Online|Ranked|Settings|Guide)\b/.exec(ln))) return { name: 'menu-' + m[1] };
  if (/^\/\* =+ end px-home =+ \*\/$/.test(ln)) return null;
  if ((m = /^\/\* =+ (.+?) =+ \*\/$/.exec(ln))) { st.menu = /menu screens/i.test(m[1]); return { name: m[1] }; }
  if (/^\/\* <px-home-css> \*\/$/.test(ln)) { st.menu = false; return { name: 'pixel-menu-themes' }; }
  if (/^\/\* Themes \(unlockable\)/.test(ln)) return { name: 'themes' };
  if ((m = /^\/\* ([A-Z][A-Z-]{3,}):/.exec(ln))) return { name: m[1] };
  if (/^\/\* Title screen:/.test(ln)) return { name: 'title-and-home' };
  if (/^\/\* Tutorials \*\/$/.test(ln)) return { name: 'tutorials' };
  return null;
};
const cssPieces = cut(iStyle + 1, iStyleEnd, cssRule);

// ---- game script ----
const jsRule = (ln, st) => {
  let m;
  if (/^\/\* <px-scenes>/.test(ln)) { st.dir = 'pixel-art'; st.pxs = true; return { name: 'core', dir: 'pixel-art' }; }
  if (st.pxs) {
    if (st.closePxs) { st.pxs = false; st.closePxs = false; st.dir = ''; return { name: 'paint-scenes', dir: '' }; }
    if (/^\/\* <\/px-scenes> \*\/$/.test(ln)) { st.closePxs = true; return null; }
    if ((m = /^([a-z]+): \(\) => \{$/.exec(ln))) return { name: m[1], dir: 'pixel-art' };
    if (/^\/\* <boss-traders> \*\/$/.test(ln)) return { name: 'boss-traders', dir: 'pixel-art' };
    if (/^\/\* <\/boss-traders> \*\/$/.test(ln)) return null;
    return null;
  }
  if (/^\/\* <px-home>/.test(ln)) return { name: 'pixel-menu-themes' };
  if ((m = /^\/\* =+ (.+?) =+/.exec(ln))) return { name: m[1] };
  if ((m = /^\/\* -{5,} (.+?) -{5,} \*\/$/.exec(ln))) return { name: m[1] };
  return null;
};
// The px-scenes close marker and the few lines after the last trader stay with the pixel art: a piece
// ends on the line after `/* </px-scenes> */`.
const jsRuleWrapped = (() => { let pending = false; return (ln, st, i) => {
  if (pending) { pending = false; st.pxs = false; st.dir = ''; return { name: 'paint-scenes', dir: '' }; }
  if (st.pxs && /^\/\* <\/px-scenes> \*\/$/.test(ln)) { pending = true; return null; }
  if (st.pxs && /^\/\* <\/boss-traders> \*\/$/.test(ln)) return null;
  const r = jsRule(ln, st);
  if (r && r.name === 'paint-scenes') return null;
  return r;
}; })();
const jsPieces = cut(iOpen + 1, iClose, jsRuleWrapped);

// ---- write ----
fs.rmSync(OUT, { recursive: true, force: true });
const write = (rel, body) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, body); };
const slug = s => { const k = slug0(s); return RENAME[k] || k; };
const emit = (base, ext, pieces) => {
  const used = new Map(); let top = 0; const sub = new Map(); const dirNum = new Map();
  for (const p of pieces) {
    let s = slug(p.name);
    const key = p.dir + '/' + s; const n = (used.get(key) || 0) + 1; used.set(key, n); if (n > 1) s += '-' + n;
    let rel;
    if (p.dir) {
      if (!dirNum.has(p.dir)) dirNum.set(p.dir, String(top++).padStart(3, '0') + '-' + p.dir);
      const k = (sub.get(p.dir) || 0); sub.set(p.dir, k + 1);
      rel = `${base}/${dirNum.get(p.dir)}/${String(k).padStart(3, '0')}-${s}.${ext}`;
    } else rel = `${base}/${String(top++).padStart(3, '0')}-${s}.${ext}`;
    write(rel, p.lines.join('\n') + '\n');
  }
};
emit('styles', 'css', cssPieces);
emit('game', 'js', jsPieces);
write('words.txt', lines[iWords].replace(/^<script>window\.WF_WORDS="/, '').replace(/";<\/script>$/, '') + '\n');

const tpl = [
  ...lines.slice(0, iStyle + 1), '<!-- @include styles -->', ...lines.slice(iStyleEnd, iWords),
  '<!-- @include words -->', lines[iScript], lines[iOpen], '<!-- @include game -->', ...lines.slice(iClose),
];
write('index.html', tpl.join('\n'));
console.log(`split: ${cssPieces.length} style files, ${jsPieces.length} script files -> src/`);
