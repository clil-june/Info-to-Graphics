/* Build the owner's Animal and People reference banks into index.html.

   Reads assets/animals (manifest.json, constructor.json, the 72 base SVGs, the alternative modules and patterns,
   and app-presets.json for the app's own species such as the capybara) and assets/people (manifest.json and the
   poses and professions), compacts every drawing (drops titles and path ids, rounds coordinates to 0.1, removes
   whitespace between tags) and writes `const CREATURE_BANK = {...};` between the markers
   /*CREATURE_BANK:START*​/ and /*CREATURE_BANK:END*​/ in index.html.

   Run from the repository root (Node only, no packages):
       node tools/build_creature_banks.js
   Re-run after changing either bank; never hand-edit the CREATURE_BANK line. */
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const A = path.join(ROOT, 'assets', 'animals'), P = path.join(ROOT, 'assets', 'people');
const INDEX = path.join(ROOT, 'index.html');
const START = '/*CREATURE_BANK:START*/', END = '/*CREATURE_BANK:END*/';

const round = s => s.replace(/-?\d+\.\d+/g, m => { const v = Math.round(parseFloat(m) * 10) / 10; return String(v); });
function compact(svgText){
  const vb = (svgText.match(/<svg[^>]*\sviewBox="([^"]+)"/) || [])[1];
  let inner = svgText.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  inner = inner.replace(/<title>[\s\S]*?<\/title>/g, '').replace(/<desc>[\s\S]*?<\/desc>/g, '')
    .replace(/<path\b([^>]*?)\sid="[^"]*"/g, '<path$1')                // path ids are not used
    .replace(/\s(d|points|transform)="([^"]*)"/g, (m, k, v) => ` ${k}="${round(v)}"`)
    .replace(/\s(data-pivot-x|data-pivot-y|cx|cy|rx|ry|r|x|y|width|height)="(-?\d+\.\d+)"/g, (m, k, v) => ` ${k}="${round(v)}"`)
    .replace(/>\s+</g, '><').trim();
  return {vb: vb ? vb.trim().split(/[\s,]+/).map(Number) : null, svg: inner};
}
const read = f => fs.readFileSync(f, 'utf8');

// ---------- animals ----------
const am = JSON.parse(read(path.join(A, 'manifest.json')));
const ac = JSON.parse(read(path.join(A, 'constructor.json')));
const appPresetsFile = path.join(A, 'app-presets.json');
const appPresets = fs.existsSync(appPresetsFile) ? JSON.parse(read(appPresetsFile)) : {};
const bases = {}, missing = [];
for (const a of am.assets){
  if (!fs.existsSync(path.join(A, a.file))){ missing.push(a.file); continue; } // listed in the manifest but not delivered
  const c = compact(read(path.join(A, a.file)));
  bases[a.id] = {svg: c.svg, vb: c.vb || a.viewBox, animal: a.animal, pose: a.pose, cat: a.category, type: a.body_type, related: a.related_animals || [], note: a.note || ''};
}
const alts = {};
for (const [id, alt] of Object.entries(ac.alternativeParts)) alts[id] = {svg: compact(read(path.join(A, alt.file))).svg, bounds: alt.bounds};
const patterns = {};
for (const [id, p] of Object.entries(ac.patterns)) patterns[id] = {svg: compact(read(path.join(A, p.file))).svg};
const profiles = {};
for (const [id, p] of Object.entries(ac.baseProfiles)){
  if (!bases[id]) continue;
  const {file, ...rest} = p; profiles[id] = rest;
}
const presets = Object.fromEntries(Object.entries({...ac.presets, ...appPresets}).filter(([, p]) => bases[p.baseId]));
const aliases = Object.fromEntries(Object.entries(am.aliases || {}).map(([k, ids]) => [k, ids.filter(id => bases[id])]).filter(([, ids]) => ids.length));
const animals = {bases, alts, patterns, profiles, presets, aliases};
if (missing.length) console.warn('Missing in assets/animals (skipped):', missing.join(', '));

// ---------- people ----------
const pm = JSON.parse(read(path.join(P, 'manifest.json')));
const people = {};
for (const [id, it] of Object.entries(pm.illustrations)){
  const c = compact(read(path.join(P, it.file)));
  people[id] = {svg: c.svg, vb: c.vb || it.viewBox, kind: it.file.startsWith('professions/') ? 'profession' : 'pose'};
}

const bank = {animals, people};
const line = START + 'const CREATURE_BANK = ' + JSON.stringify(bank) + ';' + END;
let html = read(INDEX);
const i = html.indexOf(START), j = html.indexOf(END);
if (i < 0 || j < 0) throw new Error('CREATURE_BANK markers not found in index.html');
html = html.slice(0, i) + line + html.slice(j + END.length);
fs.writeFileSync(INDEX, html);
console.log('CREATURE_BANK:', Object.keys(bases).length, 'animal poses,', Object.keys(alts).length, 'modules,', Object.keys(presets).length, 'presets,',
  Object.keys(people).length, 'people;', Math.round(line.length / 1024), 'KB');
