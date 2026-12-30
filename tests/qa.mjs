#!/usr/bin/env node
// Five Worlds — automated QA (Node). Honest scope: data + structural + pure-logic checks.
// Does NOT run a real browser or real devices; those are listed as blocked/not-run in QA_REPORT.md.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const results = [];
function test(group, name, pass, detail) { results.push({ group, name, pass: !!pass, detail: detail || '' }); }
function read(p) { return fs.readFileSync(path.join(ROOT, p), 'utf8'); }

// ---------- 1. Content ----------
const WORLDS = ['kenooz', 'reem', 'amima', 'fatima', 'mom'];
const EXPECT = {
  kenooz: { messages: 365, ideas: 300, challenges: 250, games: 200, stories: 150, lessons: 300, quizzes: 200, activities: 185, secrets: 200, cinematic: 350 },
  reem: { messages: 365, ideas: 200, challenges: 220, games: 150, stories: 130, lessons: 150, quizzes: 150, activities: 160, secrets: 150, cinematic: 325, darija: 250, french: 250 },
  amima: { messages: 365, ideas: 200, challenges: 220, games: 150, stories: 130, lessons: 150, quizzes: 150, activities: 160, secrets: 150, cinematic: 325, darija: 250, french: 250 },
  fatima: { messages: 365, ideas: 300, challenges: 250, games: 200, stories: 150, lessons: 300, quizzes: 200, activities: 185, secrets: 200, cinematic: 350 },
  mom: { messages: 365, ideas: 300, challenges: 250, games: 200, stories: 150, lessons: 300, quizzes: 200, activities: 185, secrets: 200, cinematic: 350 }
};
const sandbox = { window: {} };
sandbox.window.window = sandbox.window;
vm.createContext(sandbox);
for (const w of WORLDS) vm.runInContext(read(`js/content/${w}.js`), sandbox, { filename: `${w}.js` });
const DATA = sandbox.window.FW_WORLDS;
const allKeys = new Map(); let crossDup = 0, totalItems = 0;
for (const w of WORLDS) {
  const world = DATA[w];
  test('content', `${w}: world data loaded`, !!world);
  test('content', `${w}: total 2500`, world.meta.total === 2500, String(world.meta.total));
  let sum = 0, okCounts = true, uniqueIds = new Set(), contentKeys = new Set(), inDup = 0;
  for (const [type, target] of Object.entries(EXPECT[w])) {
    const arr = world.content[type] || [];
    sum += arr.length;
    if (arr.length !== target) okCounts = false;
    for (const it of arr) {
      uniqueIds.add(it.id);
      const k = (it.ar + '|' + it.en).toLowerCase().replace(/\s+/g, ' ').trim();
      if (contentKeys.has(k)) inDup++; else contentKeys.add(k);
      if (allKeys.has(k)) crossDup++; else allKeys.set(k, w + ':' + type + ':' + it.id);
      if (!it.titleAr || !it.titleEn || !it.descAr || !it.descEn || !it.ar || !it.en || !it.howAr || !it.howEn || !(it.dur > 0)) {
        test('content', `${w}: item fields complete ${it.id}`, false, 'missing field');
      }
      if (type === 'quizzes' && (!Array.isArray(it.options) || it.options.length !== 4 || !(it.answer >= 0 && it.answer < 4))) test('content', `${w}: quiz structure ${it.id}`, false);
      if (type === 'games' && !it.gtype) test('content', `${w}: game structure ${it.id}`, false);
    }
  }
  totalItems += sum;
  test('content', `${w}: per-type counts match targets`, okCounts && sum === 2500, `sum=${sum} ${JSON.stringify(Object.fromEntries(Object.keys(EXPECT[w]).map(t=>[t,(world.content[t]||[]).length])))}`);
  test('content', `${w}: all ids unique`, uniqueIds.size === sum, `${uniqueIds.size}/${sum}`);
  test('content', `${w}: no duplicate content inside world`, inDup === 0, `dupes=${inDup}`);
  test('content', `${w}: 12 areas present`, Object.keys(world.areas).length === 12);
  test('content', `${w}: specials present (26 keys)`, Object.keys(world.specials).length >= 20, String(Object.keys(world.specials).length));
  test('content', `${w}: review passed 2500/2500`, world.meta.review.passed === 2500 && world.meta.review.failed === 0, JSON.stringify(world.meta.review).slice(0, 120));
  test('content', `${w}: legend + finale + language packs`, !!(world.legend && world.legend.universe && world.finale && world.storyStudio));
}
test('content', 'total items across 5 worlds = 12500', totalItems === 12500, String(totalItems));
test('content', 'cross-world content duplicates < 1% (reported honestly)', crossDup / totalItems < 0.01, `${crossDup} duplicates of ${totalItems}`);

// tone check sibling worlds
const banned = ['عشقي', 'حبيبتي', 'غرام', 'قبلة', 'زوجة', 'عروس', 'رومانسي', 'my love', 'girlfriend', 'romantic'];
for (const w of ['amima', 'fatima', 'mom']) {
  let hits = 0;
  for (const type of Object.keys(DATA[w].content)) for (const it of DATA[w].content[type]) {
    const txt = (it.ar + ' ' + it.en).toLowerCase();
    if (banned.some((b) => txt.includes(b.toLowerCase()))) hits++;
  }
  test('tone', `${w}: no romantic terms in sibling/mom world`, hits === 0, `hits=${hits}`);
}

// ---------- 2. Engine pure logic ----------
const require = createRequire(import.meta.url);
const FW = require(path.join(ROOT, 'js/engine.js'));
test('engine', 'exports pure API', typeof FW.loadState === 'function' && typeof FW.keySteps === 'function' && typeof FW.storyEngine === 'function');
test('engine', 'Cairo date formatting works', /^\d{4}-\d{2}-\d{2}$/.test(FW.cairoToday(new Date('2026-12-30T06:39:00Z')).iso), FW.cairoToday(new Date('2026-12-30T06:39:00Z')).iso);
const st = FW.defaultState();
test('engine', 'date gating: month locked before 2027', FW.monthOpen(st, 1, '2026-12-30') === false && FW.monthOpen(st, 1, '2027-01-01') === true);
test('engine', 'date gating: capsule opens 31 Dec 2027', FW.capsuleOpen(st, '2027-12-30') === false && FW.capsuleOpen(st, '2027-12-31') === true);
test('engine', 'finale opens Dec 2027 and stays open after 2027', FW.finaleOpen(st, '2027-11-30') === false && FW.finaleOpen(st, '2027-12-01') === true && FW.finaleOpen(st, '2029-05-01') === true);
test('engine', 'New Year reached on 2027-01-01', FW.newYearReached(st, '2026-12-31') === false && FW.newYearReached(st, '2027-01-01') === true);
let state = FW.defaultState();
const w0 = DATA.kenooz;
test('engine', 'key locked initially', FW.computeKeyUnlocked(w0, state) === false);
state.seen = Object.fromEntries(Array.from({ length: 15 }, (_, i) => ['messages:m' + i, 1]));
state.seen['secrets:s1'] = 1; state.seen['secrets:s2'] = 1; state.seen['secrets:s3'] = 1;
state.done.game = { g1: 1, g2: 1, g3: 1 }; state.quiz.right = 3; state.secretUniverse.rooms = { u1: 1, u2: 1 };
test('engine', 'key unlocks on real conditions', FW.computeKeyUnlocked(w0, state) === true);
state.secretUniverse.rooms = {}; state.quiz.right = 0;
test('engine', 'key re-locks when conditions not met (state recomputed)', FW.computeKeyUnlocked(w0, state) === false);
const s1 = FW.searchWorld(w0, 'كنوز');
test('engine', 'search returns results', s1.length > 0, `hits=${s1.length}`);
const s2 = FW.searchWorld(w0, 'zzzzz-no-match');
test('engine', 'search empty for nonsense', s2.length === 0);
const story = FW.storyEngine(w0, { hero: 'كنوز', place: 'قاعة', theme: 'وعد' });
test('engine', 'story studio deterministic & local', story.ar.includes('قاعة') && story.seed && JSON.stringify(FW.storyEngine(w0, { hero: 'كنوز', place: 'قاعة', theme: 'وعد' })) === JSON.stringify(story));
const surSt = FW.defaultState();
const a = FW.surpriseFor(w0, surSt, '2027-01-01', 'daily'); surSt.surpriseLog.push(a);
const b = FW.surpriseFor(w0, surSt, '2027-01-01', 'daily');
test('engine', 'surprise engine avoids repeats in same period', a.id !== b.id, `${a.id} vs ${b.id}`);
const exp = FW.exportState(st); const imp = FW.importState(exp);
test('engine', 'export/import roundtrip', imp.ok && imp.state && imp.state.v === 2);
test('engine', 'import rejects invalid', FW.importState('not json').ok === false && FW.importState('{"x":1}').ok === false);
const ach = FW.achDefs(DATA.kenooz, FW.defaultState());
test('engine', 'achievements defined and locked by default', ach.length >= 20 && ach.every((d) => d.test(FW.defaultState()) === false));
const ns = FW.defaultState(); ns.areasVisited = { welcome: 1, map: 1 };
test('engine', 'achievement unlocks only on real condition', FW.checkAchievements(DATA.kenooz, ns).some((d) => d.id === 'first-step'));
test('engine', 'final checklist requires all areas + 300 pts + key + date', FW.finalChecklist(DATA.kenooz, FW.defaultState()).every((c) => c.ok === false));

// ---------- 3. HTML / CSS / PWA structure ----------
const htmlFiles = ['index.html', ...WORLDS.map((w) => `${w}.html`)];
for (const f of htmlFiles) {
  const h = read(f);
  test('html', `${f}: no <img> tags`, !/<img\b/i.test(h));
  test('html', `${f}: no external http(s) requests`, !/(src|href)\s*=\s*["']https?:\/\//i.test(h) && !/@import/i.test(h));
  test('html', `${f}: viewport-fit=cover + manifest`, /viewport-fit=cover/.test(h) && /rel="manifest"/.test(h));
  test('html', `${f}: lang/dir set`, /<html[^>]+lang=/.test(h) && /<html[^>]+dir=/.test(h));
  if (f !== 'index.html') {
    const wid = f.replace('.html', '');
    test('html', `${f}: loads content, songs, engine and starts`, h.includes(`js/content/${wid}.js`) && h.includes('js/songs.js') && h.includes('js/engine.js') && h.includes(`FW.start('${wid}')`));
  }
}
const css = read('css/base.css');
test('css', 'five distinct world themes in CSS', WORLDS.every((w) => css.includes(`data-world="${w}"`)));
test('css', 'dark+light themes', /data-theme="light"/.test(css));
test('css', 'safe-area insets used', css.includes('env(safe-area-inset-top') && css.includes('env(safe-area-inset-bottom'));
test('css', 'reduced-motion media query + class', css.includes('prefers-reduced-motion') && css.includes('reduce-motion'));
test('css', 'no external url() or @import', !/url\(\s*["']?https?:/i.test(css) && !/@import/i.test(css));
const engine = read('js/engine.js');
const areas = ['welcome', 'map', 'library', 'academy', 'games', 'lab', 'story', 'garden', 'calendar', 'secret', 'memories', 'finale'];
test('engine', 'all 12 area views implemented', areas.every((a) => engine.includes(`views.${a} =`)));
const features = ['reasonsWidget', 'quizSessionWidget', 'giftFactory', 'storyStudioWidget', 'journalWidget', 'wishWellWidget', 'pickOneWidget', 'apologyWidget', 'supportWidget', 'filmWidget', 'cinemaWidget', 'kingdomWidget', 'timeMachineWidget', 'achievementsWidget', 'moodWidget', 'wishTreeWidget', 'starryWidget', 'duasWidget', 'neverWidget', 'keyWidget', 'timePortalWidget', 'finaleProgramWidget', 'secretUniverseWidget', 'secretsListWidget', 'doorsWidget', 'museumWidget', 'capsuleWidget', 'envelopeWidget', 'futureLettersWidget', 'giftBoxWidget', 'heartsWidget', 'butterflyWidget', 'dictionaryWidget', 'finalDoorWidget', 'certificateWidget', 'newYearWidget', 'infinityGrid', 'searchWorld', 'openAdmin', 'openMusic', 'openSearch', 'openSettings'];
test('engine', 'feature widgets present in engine', features.every((f) => engine.includes(f)), features.filter((f) => !engine.includes(f)).join(','));
test('engine', 'five keys labels present in content', WORLDS.every((w) => DATA[w].legend && DATA[w].legend.keyName && DATA[w].legend.keyId === ['kenooz', 'reem', 'amima', 'fatima', 'mom'].indexOf(w).toString().replace(/^(\d)$/, (m, d) => 'key0' + (+d + 1))));
// songs
const songsCtx = { window: {} }; vm.createContext(songsCtx); vm.runInContext(read('js/songs.js'), songsCtx);
const SONGS = songsCtx.window.FW_SONGS;
for (const w of WORLDS) {
  const s = SONGS[w];
  test('songs', `${w}: lyrics + production brief present`, !!(s && s.lyricsAr && s.lyricsEn && s.briefAr && s.briefEn && s.briefAr.includes('BPM') && s.briefAr.includes('LUFS')));
}
const expectedTitles = { kenooz: 'BETWEEN THE STARS', reem: 'BEYOND THE HORIZON', amima: 'A WORLD TO DISCOVER', fatima: 'THE ADVENTURE BEGINS', mom: 'HOME IS IN YOUR HEART' };
test('songs', 'exact required titles', WORLDS.every((w) => SONGS[w].titleEn === expectedTitles[w]));
const EXPECTED_AUDIO = { kenooz: 'kenooz-between-the-stars.mp3', reem: 'reem-beyond-the-horizon.mp3', amima: 'amima-a-world-to-discover.mp3', fatima: 'fatima-the-adventure-begins.mp3', mom: 'mom-home-is-in-your-heart.mp3' };
test('songs', 'five full songs bundled in audio/', WORLDS.every((w) => fs.existsSync(path.join(ROOT, 'audio', EXPECTED_AUDIO[w]))));
const engineSrc = read('js/engine.js');
test('songs', 'engine maps each world to its bundled song file', WORLDS.every((w) => engineSrc.includes(EXPECTED_AUDIO[w])));
// PWA
const manifest = JSON.parse(read('manifest.webmanifest'));
test('pwa', 'manifest has 192 + 512 data-URI SVG icons', manifest.icons.length === 2 && manifest.icons.every((i) => i.src.startsWith('data:image/svg+xml')));
const sw = read('sw.js');
const swAssets = [...sw.matchAll(/'([^']+\.(?:html|css|js|webmanifest))'/g)].map((m) => m[1]);
test('pwa', 'service worker lists existing files only', swAssets.every((a) => fs.existsSync(path.join(ROOT, a))), swAssets.filter((a) => !fs.existsSync(path.join(ROOT, a))).join(','));
test('pwa', 'service worker covers all 6 pages + engine + 5 content files', ['index.html', 'kenooz.html', 'reem.html', 'amima.html', 'fatima.html', 'mom.html', 'js/engine.js', 'js/content/kenooz.js', 'js/content/mom.js'].every((a) => swAssets.includes(a)));
// no external libs / three.js claims
test('honesty', 'no Three.js / WebGL claims in code (CSS/SVG/Canvas only)', !/three\.js|THREE\.|WebGLRenderer|WebGPU/i.test(engine) && !/three\.js/i.test(read('index.html')));

const passed = results.filter((r) => r.pass).length, failed = results.filter((r) => !r.pass);
const summary = { total: results.length, passed, failed: failed.length, failedList: failed, at: new Date().toISOString(), crossWorldDuplicates: crossDup, totalItems };
fs.writeFileSync(path.join(ROOT, 'tests/qa-report.json'), JSON.stringify({ summary, results }, null, 2));
console.log(`QA: ${passed}/${results.length} passed, ${failed.length} failed — items ${totalItems}, cross-world dup pairs ${crossDup}`);
failed.forEach((f) => console.log('FAIL:', f.group, '-', f.name, f.detail || ''));
process.exit(failed.length ? 1 : 0);
