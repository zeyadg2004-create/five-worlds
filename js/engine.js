/* Five Worlds — shared engine (vanilla JS, no external libs, works offline).
   All content lives in window.FW_WORLDS[worldId]; songs in window.FW_SONGS. */
(function (global) {
  'use strict';
  var VERSION = '1.0.0';
  var AREAS = ['welcome', 'map', 'library', 'academy', 'games', 'lab', 'story', 'garden', 'calendar', 'secret', 'memories', 'finale'];
  var TYPE_LABELS = {
    messages: ['رسائل', 'Messages'], ideas: ['أفكار', 'Ideas'], challenges: ['تحديات', 'Challenges'], games: ['ألعاب', 'Games'],
    stories: ['حكايات', 'Stories'], lessons: ['دروس', 'Lessons'], quizzes: ['أسئلة', 'Quizzes'], activities: ['أنشطة', 'Activities'],
    secrets: ['أسرار', 'Secrets'], cinematic: ['سينمائية', 'Cinematic'], darija: ['دارجة مغربية', 'Darija'], french: ['فرنسية', 'French']
  };
  var MONTHS = [
    [1, 'البداية', 'The Beginning'], [2, 'الجذور والدفء', 'Roots & Warmth'], [3, 'الفضول', 'Curiosity'], [4, 'الإزهار', 'Bloom'],
    [5, 'الشجاعة', 'Courage'], [6, 'الضوء والضحك', 'Light & Laughter'], [7, 'المغامرة', 'Adventure'], [8, 'السكينة', 'Stillness'],
    [9, 'الاكتشاف', 'Discovery'], [10, 'الامتنان', 'Gratitude'], [11, 'الذاكرة', 'Memory'], [12, 'الختام الكبير', 'The Grand Finale']
  ];
  var WORLDS = ['kenooz', 'reem', 'amima', 'fatima', 'mom'];
  // Supplied audio files use their own titles; the player accepts these first, then audio/<world>-<track>.mp3.
  var AUDIO_FILES = {
    kenooz: 'audio/kenooz-between-the-stars.mp3',
    reem: 'audio/reem-beyond-the-horizon.mp3',
    amima: 'audio/amima-a-world-to-discover.mp3',
    fatima: 'audio/fatima-the-adventure-begins.mp3',
    mom: 'audio/mom-home-is-in-your-heart.mp3'
  };

  // ---------- pure helpers ----------
  function pad(n, w) { return String(n).padStart(w || 2, '0'); }
  function norm(s) {
    return String(s || '').toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  }
  function hashStr(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16); }
  function cairoToday(now) {
    try {
      var fmt = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
      var parts = {}; fmt.formatToParts(now || new Date()).forEach(function (p) { parts[p.type] = p.value; });
      return { y: +parts.year, m: +parts.month, d: +parts.day, hh: +(parts.hour === '24' ? 0 : parts.hour), mm: +parts.minute, iso: parts.year + '-' + parts.month + '-' + parts.day };
    } catch (e) {
      var d = now || new Date(); return { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate(), hh: d.getHours(), mm: d.getMinutes(), iso: d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) };
    }
  }
  function cmpDate(a, b) { return a < b ? -1 : a > b ? 1 : 0; }
  function isValidDateStr(s) { return /^\d{4}-\d{2}-\d{2}$/.test(String(s || '')); }
  function daysBetween(aIso, bIso) { var a = Date.parse(aIso + 'T00:00:00Z'), b = Date.parse(bIso + 'T00:00:00Z'); return Math.round((b - a) / 86400000); }
  function todayIso(state, now) {
    if (state && state.dateOverride && isValidDateStr(state.dateOverride)) return state.dateOverride;
    return cairoToday(now).iso;
  }
  function nowMs(state, now) {
    if (state && state.dateOverride && isValidDateStr(state.dateOverride)) return Date.parse(state.dateOverride + 'T12:00:00+02:00');
    return (now || new Date()).getTime();
  }
  function monthOpen(state, m, today) { return cmpDate(today || todayIso(state), '2027-' + pad(m) + '-01') >= 0; }
  function capsuleOpen(state, today) { return cmpDate(today || todayIso(state), '2027-12-31') >= 0; }
  function newYearReached(state, today) { return cmpDate(today || todayIso(state), '2027-01-01') >= 0; }
  function finaleOpen(state, today) { return cmpDate(today || todayIso(state), '2027-12-01') >= 0; }
  function defaultState() {
    return {
      v: 2, lang: 'ar', theme: 'dark', fontScale: 1, reducedMotion: false,
      audioOn: false, audioVolume: 0.5, musicVolume: 0.6, ambienceVolume: 0.3, effectsVolume: 0.5, musicTrack: 'vocal',
      points: 0, firstVisit: Date.now(),
      areasVisited: {}, seen: {}, fav: {}, done: { challenge: {}, activity: {}, lesson: {}, game: {}, secret: {}, scene: {}, story: {}, idea: {}, message: {} },
      quiz: { right: 0, wrong: 0, answered: {} }, ach: {}, secretUnlocked: false, codes: {}, surpriseLog: [], mysteryOpened: {},
      secretUniverse: { rooms: {}, challenges: {}, rare: false, ending: false }, keys: { steps: {}, unlocked: false, endingSeen: false },
      wishes: [], treeWishes: [], moodLog: [], starsSeen: {}, hearts: {}, numbers: {}, huntFound: [], wheelSpins: 0, sevenDay: {},
      envelopes: [], capsule: { text: '', sealedAt: null, opened: false }, futureMemories: [], realMemories: [],
      gifts: [], storiesSaved: [], journal: '', apology: '', appreciate: '', notes: {}, dictionaryFav: {},
      missionDone: {}, passport: {}, storyChapter: null, finaleStages: {}, legend: {},
      custom: {}, dateOverride: null, adminUnlocked: false, passUnlocked: {}, musicPrefs: {}, lastSurprise: null
    };
  }
  function mergeDefaults(base, saved) {
    if (!saved || typeof saved !== 'object') return base;
    Object.keys(saved).forEach(function (k) { if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k]) && saved[k] && typeof saved[k] === 'object' && !Array.isArray(saved[k])) base[k] = mergeDefaults(base[k], saved[k]); else if (saved[k] !== undefined) base[k] = saved[k]; });
    return base;
  }
  function loadState(worldId, storage) {
    try { var raw = (storage || global.localStorage).getItem('fw2:' + worldId); return raw ? mergeDefaults(defaultState(), JSON.parse(raw)) : defaultState(); } catch (e) { return defaultState(); }
  }
  function saveState(worldId, state, storage) { try { (storage || global.localStorage).setItem('fw2:' + worldId, JSON.stringify(state)); return true; } catch (e) { return false; } }
  function exportState(state) { return JSON.stringify({ app: 'FiveWorlds', v: 2, exportedAt: new Date().toISOString(), state: state }, null, 2); }
  function importState(text) {
    try { var o = JSON.parse(text); var st = o && o.state ? o.state : o; if (!st || typeof st !== 'object' || !st.v) return { ok: false, error: 'invalid' }; return { ok: true, state: mergeDefaults(defaultState(), st) }; } catch (e) { return { ok: false, error: 'json' }; }
  }
  function achDefs(world, state) {
    var count = function (type) { return Object.keys(state.done[type] || {}).length; };
    var seenAll = Object.keys(state.seen || {}).length;
    var secretSeen = Object.keys(state.seen || {}).filter(function (k) { return k.indexOf('secrets:') === 0; }).length;
    var stars = Object.keys(state.starsSeen || {}).length;
    return [
      { id: 'first-step', ar: 'أول خطوة', en: 'First Step', descAr: 'زُر منطقتين مختلفتين', descEn: 'Visit two different areas', test: function (s) { return Object.keys(s.areasVisited).length >= 2; } },
      { id: 'explorer', ar: 'مستكشف', en: 'Explorer', descAr: 'زُر كل المناطق الاثنتي عشرة', descEn: 'Visit all twelve areas', test: function (s) { return AREAS.every(function (a) { return s.areasVisited[a]; }); } },
      { id: 'reader10', ar: 'قارئ نشيط', en: 'Curious Reader', descAr: 'افتح ١٠ عناصر', descEn: 'Open 10 items', test: function () { return seenAll >= 10; } },
      { id: 'reader50', ar: 'قارئ مثابر', en: 'Steady Reader', descAr: 'افتح ٥٠ عنصرًا', descEn: 'Open 50 items', test: function () { return seenAll >= 50; } },
      { id: 'reader200', ar: 'أمين المكتبة', en: 'Librarian', descAr: 'افتح ٢٠٠ عنصر', descEn: 'Open 200 items', test: function () { return seenAll >= 200; } },
      { id: 'fav10', ar: 'جامع المفضلة', en: 'Collector', descAr: 'أضف ١٠ عناصر للمفضلة', descEn: 'Save 10 favourites', test: function (s) { return Object.keys(s.fav).length >= 10; } },
      { id: 'quiz10', ar: 'عبقري الاختبارات', en: 'Quiz Whiz', descAr: 'أجب ١٠ إجابات صحيحة', descEn: 'Answer 10 questions correctly', test: function (s) { return s.quiz.right >= 10; } },
      { id: 'game10', ar: 'لاعب ماهر', en: 'Skilled Player', descAr: 'أكمل ١٠ ألعاب', descEn: 'Complete 10 games', test: function () { return count('game') >= 10; } },
      { id: 'challenge10', ar: 'متحدٍّ', en: 'Challenger', descAr: 'أنجز ١٠ تحديات', descEn: 'Complete 10 challenges', test: function () { return count('challenge') >= 10; } },
      { id: 'secret5', ar: 'كاشف الأسرار', en: 'Secret Keeper', descAr: 'افتح ٥ أسرار', descEn: 'Open 5 secrets', test: function () { return secretSeen >= 5; } },
      { id: 'secret20', ar: 'حارس الأبواب', en: 'Door Guardian', descAr: 'افتح ٢٠ سرًّا', descEn: 'Open 20 secrets', test: function () { return secretSeen >= 20; } },
      { id: 'door5', ar: 'كاسر الشفرات', en: 'Code Breaker', descAr: 'افتح ٥ أبواب سرية', descEn: 'Open 5 secret doors', test: function (s) { return Object.keys(s.codes).length >= 5; } },
      { id: 'star10', ar: 'مراقب النجوم', en: 'Stargazer', descAr: 'اضغط ١٠ نجوم', descEn: 'Tap 10 stars', test: function () { return stars >= 10; } },
      { id: 'wish5', ar: 'صاحب الأمنيات', en: 'Wish Maker', descAr: 'أضف ٥ أمنيات لشجرة الأمنيات', descEn: 'Add 5 wishes to the wish tree', test: function (s) { return s.treeWishes.length >= 5; } },
      { id: 'capsule', ar: 'حافظ الزمن', en: 'Time Keeper', descAr: 'اختم كبسولة الزمن', descEn: 'Seal the time capsule', test: function (s) { return !!s.capsule.sealedAt; } },
      { id: 'key', ar: 'حامل المفتاح', en: 'Key Bearer', descAr: 'استلم مفتاح هذا العالم', descEn: 'Claim this world’s key', test: function (s) { return s.keys.unlocked; } },
      { id: 'secret-universe', ar: 'الكون السري', en: 'Secret Universe', descAr: 'اكتشف كل غرف الكون السري', descEn: 'Discover every room in the Secret Universe', test: function (s) { return ['u1', 'u2', 'u3'].every(function (r) { return s.secretUniverse.rooms[r]; }); } },
      { id: 'finale', ar: 'الختام', en: 'Finale', descAr: 'افتح الباب الأخير', descEn: 'Open the final door', test: function (s) { return !!s.finaleOpened; } },
      { id: 'storymaker', ar: 'حكواتي', en: 'Storyteller', descAr: 'أنشئ حكاية في محرك الحكايات', descEn: 'Create a story in the Story Studio', test: function (s) { return s.storiesSaved.length >= 1; } },
      { id: 'giftmaker', ar: 'صانع الهدايا', en: 'Gift Maker', descAr: 'اصنع هدية رقمية', descEn: 'Create a digital gift', test: function (s) { return s.gifts.length >= 1; } },
      { id: 'memory', ar: 'ذاكرة حقيقية', en: 'Real Memory', descAr: 'أضف ذكرى حقيقية إلى آلة الزمن', descEn: 'Add a real memory to the Time Machine', test: function (s) { return s.realMemories.length >= 1; } },
      { id: 'newyear', ar: 'عام ٢٠٢٧', en: 'Year 2027', descAr: 'افتح احتفال رأس السنة ٢٠٢٧', descEn: 'Open the New Year 2027 celebration', test: function (s) { return !!s.newyearSeen; } },
      { id: 'all-done', ar: 'الجامع الكبير', en: 'Grand Collector', descAr: 'أنجز ١٠٠ عنصر على الأقل', descEn: 'Complete 100 items', test: function (s) { return seenAll >= 100; } },
      { id: 'mood7', ar: 'بستاني المزاج', en: 'Mood Gardener', descAr: 'سجّل مزاجك ٧ أيام', descEn: 'Log your mood on 7 days', test: function (s) { return s.moodLog.length >= 7; } }
    ];
  }
  function checkAchievements(world, state) {
    var newly = []; var defs = achDefs(world, state);
    defs.forEach(function (d) { if (!state.ach[d.id] && d.test(state)) { state.ach[d.id] = Date.now(); newly.push(d); } });
    return newly;
  }
  function searchWorld(world, query, filterType) {
    var q = norm(query); if (!q) return [];
    var out = [];
    Object.keys(world.content).forEach(function (type) {
      if (filterType && filterType !== 'all' && filterType !== type) return;
      world.content[type].forEach(function (it) {
        var hay = norm([it.titleAr, it.titleEn, it.ar, it.en, it.catAr, it.catEn].join(' '));
        if (hay.indexOf(q) !== -1) out.push({ type: type, item: it });
      });
    });
    return out;
  }
  function storyEngine(world, opts) {
    // Local rules-based story builder. No AI model, no network.
    var seed = hashStr(JSON.stringify(opts) + world.meta.id);
    var num = parseInt(seed.slice(0, 6), 16);
    var atoms = world.content.lessons || world.content.messages;
    var pick = function (arr, off) { return arr[(num + off) % arr.length]; };
    var hero = opts.hero || world.meta.toEn; var place = opts.place || ''; var theme = opts.theme || '';
    var a1 = pick(atoms, 3), a2 = pick(atoms, 17), a3 = pick(atoms, 29);
    var ar = [
      'في ' + place + '، بدأت حكاية ' + hero + ' مع ' + theme + '.',
      'أول ما لُوحظ كان ' + a1.titleAr + ': ' + a1.ar,
      'ثم ظهرت ' + a2.titleAr + ' لتغيّر اتجاه اليوم: ' + a2.ar,
      'وفي النهاية، تعلّم الجميع من ' + a3.titleAr + ' أن ' + a3.ar
    ].join('\n\n');
    var en = [
      'In ' + (opts.placeEn || place) + ', ' + (opts.heroEn || hero) + '’s story began with ' + (opts.themeEn || theme) + '.',
      'The first thing noticed was ' + a1.titleEn + ': ' + a1.en,
      'Then ' + a2.titleEn + ' appeared and turned the day: ' + a2.en,
      'In the end, everyone learned from ' + a3.titleEn + ' that ' + a3.en
    ].join('\n\n');
    return { titleAr: 'حكاية: ' + theme, titleEn: 'A story: ' + (opts.themeEn || theme), ar: ar, en: en, seed: seed };
  }
  function surpriseFor(world, state, today, period) {
    var pool = [];
    (world.specials.wheel || []).forEach(function (x) { pool.push({ id: 'w' + x.id, ar: x.ar, en: x.en, titleAr: x.labelAr, titleEn: x.labelEn }); });
    (world.specials.gifts || []).forEach(function (x) { pool.push({ id: 'g' + x.id, ar: x.ar, en: x.en, titleAr: x.titleAr, titleEn: x.titleEn }); });
    (world.content.messages || []).slice(0, 60).forEach(function (x) { pool.push({ id: 'm' + x.id, ar: x.ar, en: x.en, titleAr: x.titleAr, titleEn: x.titleEn }); });
    var log = state.surpriseLog || [];
    var usedIds = {}; log.filter(function (l) { return l.period === period; }).forEach(function (l) { usedIds[l.id] = 1; });
    var startIdx = parseInt(hashStr(world.meta.id + today + period).slice(0, 6), 16) % pool.length;
    var chosen = pool[startIdx];
    for (var k = 0; k < pool.length; k++) { var cand = pool[(startIdx + k) % pool.length]; if (!usedIds[cand.id]) { chosen = cand; break; } }
    return { period: period, date: today, id: chosen.id, ar: chosen.ar, en: chosen.en, titleAr: chosen.titleAr, titleEn: chosen.titleEn };
  }
  function finalChecklist(world, state) {
    return [
      { id: 'areas', ok: AREAS.every(function (a) { return state.areasVisited[a]; }), ar: 'زيارة كل المناطق الاثنتي عشرة', en: 'Visit all twelve areas' },
      { id: 'points', ok: (state.points || 0) >= 300, ar: 'جمع ٣٠٠ نقطة', en: 'Earn 300 points' },
      { id: 'key', ok: !!state.keys.unlocked, ar: 'استلام مفتاح العالم', en: 'Claim the world key' },
      { id: 'finale-date', ok: finaleOpen(state), ar: 'حلول ديسمبر ٢٠٢٧ (متاح بعد ذلك دائمًا)', en: 'December 2027 reached (stays open after)' }
    ];
  }
  function keySteps(world, state) {
    var countType = function (t) { return Object.keys(state.done[t] || {}).length; };
    return [
      { id: 'read', textAr: 'افتح ١٥ عنصرًا من المكتبة', textEn: 'Open 15 items in the library', test: function () { return Object.keys(state.seen).length >= 15; } },
      { id: 'game', textAr: 'أكمل ٣ ألعاب', textEn: 'Complete 3 games', test: function () { return countType('game') >= 3; } },
      { id: 'secret', textAr: 'افتح ٣ أسرار من الغرفة السرية', textEn: 'Open 3 secrets in the Secret Room', test: function () { return Object.keys(state.seen).filter(function (k) { return k.indexOf('secrets:') === 0; }).length >= 3; } },
      { id: 'quiz', textAr: 'أجب ٣ أسئلة صحيحة', textEn: 'Answer 3 quiz questions correctly', test: function () { return state.quiz.right >= 3; } },
      { id: 'rooms', textAr: 'اكتشف غرفتين من الكون السري', textEn: 'Discover two Secret Universe rooms', test: function () { return Object.keys(state.secretUniverse.rooms).length >= 2; } }
    ];
  }
  function computeKeyUnlocked(world, state) {
    var steps = keySteps(world, state);
    steps.forEach(function (s) { if (s.test()) state.keys.steps[s.id] = true; });
    state.keys.unlocked = steps.every(function (s) { return s.test(); });
    return state.keys.unlocked;
  }
  function progressPct(world, state) {
    var total = world.meta.total; var seen = Object.keys(state.seen).length;
    return Math.min(100, Math.round((seen / total) * 1000) / 10);
  }
  var FW = {
    VERSION: VERSION, AREAS: AREAS, TYPE_LABELS: TYPE_LABELS, MONTHS: MONTHS, WORLDS: WORLDS,
    norm: norm, hashStr: hashStr, cairoToday: cairoToday, todayIso: todayIso, nowMs: nowMs, monthOpen: monthOpen, capsuleOpen: capsuleOpen, newYearReached: newYearReached, finaleOpen: finaleOpen, daysBetween: daysBetween, isValidDateStr: isValidDateStr,
    defaultState: defaultState, mergeDefaults: mergeDefaults, loadState: loadState, saveState: saveState, exportState: exportState, importState: importState,
    achDefs: achDefs, checkAchievements: checkAchievements, searchWorld: searchWorld, storyEngine: storyEngine, surpriseFor: surpriseFor, finalChecklist: finalChecklist, keySteps: keySteps, computeKeyUnlocked: computeKeyUnlocked, progressPct: progressPct
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = FW;
  if (!global.document) { global.FW = FW; return; }

  // ================= DOM application =================
  var W = null, S = null, SONG = null, audioEl = null;
  var currentArea = 'welcome';
  function t(ar, en) { return S.lang === 'en' ? en : ar; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function h(tag, attrs) {
    var el = document.createElement(tag); attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      var v = attrs[k]; if (v == null) return;
      if (k === 'class') el.className = v; else if (k === 'text') el.textContent = v; else if (k === 'html') el.innerHTML = v;
      else if (k.indexOf('on') === 0) el.addEventListener(k.slice(2), v); else if (k === 'style') el.setAttribute('style', v);
      else if (k === 'value') el.value = v; else el.setAttribute(k, v);
    });
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  function append(el, c) {
    if (c == null) return; if (Array.isArray(c)) { c.forEach(function (x) { append(el, x); }); return; }
    if (typeof c === 'string' || typeof c === 'number') { el.appendChild(document.createTextNode(String(c))); return; }
    el.appendChild(c);
  }
  function save() { if (S) saveState(W.meta.id, S); }
  function award(n, why) { S.points = (S.points || 0) + n; var nw = checkAchievements(W, S); save(); if (nw.length) toast(t('إنجاز جديد: ', 'New achievement: ') + t(nw[0].ar, nw[0].en)); if (S.audioOn) chime(); }
  function toast(msg) {
    var box = document.getElementById('toasts'); if (!box) return;
    var d = h('div', { class: 'toast', role: 'status' }, msg); box.appendChild(d);
    setTimeout(function () { d.classList.add('out'); setTimeout(function () { d.remove(); }, 400); }, 2600);
  }
  var audioCtx = null;
  function chime() { try { if (!S.audioOn) return; var AC = global.AudioContext || global.webkitAudioContext; if (!AC) return; audioCtx = audioCtx || new AC(); var o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.type = 'sine'; o.frequency.value = 660; g.gain.value = Math.max(0, Math.min(0.2, S.effectsVolume * 0.15)); o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + 0.18); } catch (e) { /* silence is fine */ } }
  function applyPrefs() {
    var html = document.documentElement;
    html.setAttribute('lang', S.lang === 'en' ? 'en' : 'ar'); html.setAttribute('dir', S.lang === 'en' ? 'ltr' : 'rtl');
    html.setAttribute('data-theme', S.theme); html.setAttribute('data-font', String(S.fontScale));
    html.classList.toggle('reduce-motion', !!S.reducedMotion);
    document.body.setAttribute('data-world', W.meta.id);
    document.title = (S.lang === 'en' ? W.meta.nameEn : W.meta.nameAr) + ' — ' + W.meta.sig;
  }
  function L2(obj) { return S.lang === 'en' ? obj.en : obj.ar; }
  function contentFor(type) {
    var arr = (W.content[type] || []).slice();
    Object.keys(S.custom || {}).forEach(function (k) { if (k.indexOf(type + ':') === 0 && S.custom[k]) { var id = k.slice(type.length + 1); arr.forEach(function (it) { if (it.id === id) { it = Object.assign(it, S.custom[k]); } }); } });
    return arr;
  }
  function getItem(type, id) { var a = W.content[type] || []; for (var i = 0; i < a.length; i++) if (a[i].id === id) { var o = Object.assign({}, a[i]); var c = S.custom[type + ':' + id]; if (c) Object.assign(o, c); return o; } return null; }
  function markSeen(type, id) { var k = type + ':' + id; if (!S.seen[k]) { S.seen[k] = Date.now(); S.points += 1; var nw = checkAchievements(W, S); if (nw.length) toast(t('إنجاز جديد: ', 'New achievement: ') + t(nw[0].ar, nw[0].en)); save(); return true; } return false; }
  function isFav(type, id) { return !!S.fav[type + ':' + id]; }
  function toggleFav(type, id) { var k = type + ':' + id; if (S.fav[k]) delete S.fav[k]; else S.fav[k] = 1; save(); return !!S.fav[k]; }

  // ---------- modal ----------
  function openModal(title, bodyEl, opts) {
    closeModal();
    var overlay = h('div', { class: 'modal-overlay', id: 'modal-overlay', onclick: function (e) { if (e.target === overlay) closeModal(); } });
    var close = h('button', { class: 'icon-btn', 'aria-label': t('إغلاق', 'Close'), onclick: closeModal }, '✕');
    var card = h('div', { class: 'modal-card' + (opts && opts.wide ? ' wide' : ''), role: 'dialog', 'aria-modal': 'true', 'aria-label': title || 'dialog' },
      h('div', { class: 'modal-head' }, h('h2', { class: 'modal-title' }, title || ''), close), h('div', { class: 'modal-body' }, bodyEl));
    overlay.appendChild(card); document.body.appendChild(overlay);
    var f = card.querySelector('button, [tabindex="0"], input, textarea, select, a[href]'); if (f) try { f.focus(); } catch (e) {}
    return { overlay: overlay, card: card, close: close };
  }
  function closeModal() { var m = document.getElementById('modal-overlay'); if (m) m.remove(); }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  function itemViewer(type, id) {
    var it = getItem(type, id); if (!it) return;
    markSeen(type, id);
    var body = h('div', { class: 'item-view' });
    body.appendChild(h('div', { class: 'item-meta' }, h('span', { class: 'badge' }, L2(TYPE_LABELS[type] || { ar: type, en: type })), it.catAr ? h('span', { class: 'badge soft' }, t(it.catAr, it.catEn)) : null, h('span', { class: 'badge soft' }, t('صعوبة ', 'Level ') + (it.diff || 1)), h('span', { class: 'badge soft' }, '⏱ ' + (it.dur || 2) + t(' د', ' min'))));
    body.appendChild(h('h3', {}, t(it.titleAr, it.titleEn)));
    if (it.descAr) body.appendChild(h('p', { class: 'muted' }, t(it.descAr, it.descEn)));
    if (type === 'quizzes') {
      body.appendChild(h('p', { class: 'content big' }, t(it.qAr, it.qEn)));
      var fb = h('p', { class: 'feedback', role: 'status' });
      var opts = h('div', { class: 'options' });
      it.options.forEach(function (o, idx) {
        opts.appendChild(h('button', { class: 'opt', onclick: function (e) {
          if (opts.dataset.done) return; opts.dataset.done = '1';
          var ok = idx === it.answer; if (ok) { S.quiz.right++; S.points += 5; } else { S.quiz.wrong++; }
          S.quiz.answered[it.id] = ok; e.currentTarget.classList.add(ok ? 'good' : 'bad');
          opts.querySelectorAll('.opt')[it.answer].classList.add('good');
          fb.textContent = (ok ? t('إجابة صحيحة! ', 'Correct! ') : t('الإجابة الصحيحة: ', 'Correct answer: ')) + t(it.explainAr, it.explainEn);
          var nw = checkAchievements(W, S); if (nw.length) toast(t('إنجاز جديد: ', 'New achievement: ') + t(nw[0].ar, nw[0].en)); save();
        } }, t(o.ar, o.en)));
      });
      body.appendChild(opts); body.appendChild(fb);
    } else {
      body.appendChild(h('div', { class: 'content', style: 'white-space:pre-line' }, t(it.ar, it.en)));
    }
    if (it.tipAr) body.appendChild(h('div', { class: 'tip-box' }, h('strong', {}, t('الخطوة العملية: ', 'Practical step: ')), t(it.tipAr, it.tipEn)));
    if (it.howAr) body.appendChild(h('p', { class: 'muted small' }, t('طريقة الاستخدام: ', 'How to use: ') + t(it.howAr, it.howEn)));
    var actions = h('div', { class: 'row wrap' });
    actions.appendChild(h('button', { class: 'btn ghost', onclick: function (e) { var on = toggleFav(type, id); e.currentTarget.textContent = on ? t('★ في المفضلة', '★ Saved') : t('☆ حفظ', '☆ Save'); } }, isFav(type, id) ? t('★ في المفضلة', '★ Saved') : t('☆ حفظ', '☆ Save')));
    actions.appendChild(h('button', { class: 'btn ghost', onclick: function () { copyText(t(it.ar, it.en)); } }, t('نسخ', 'Copy')));
    body.appendChild(actions);
    openModal(t(it.titleAr, it.titleEn), body, { wide: true });
  }
  function copyText(txt) {
    try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(txt).then(function () { toast(t('تم النسخ', 'Copied')); }, function () { toast(t('تعذّر النسخ', 'Copy failed')); }); return; } } catch (e) {}
    var ta = h('textarea', { value: txt, style: 'position:fixed;opacity:0' }); document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); toast(t('تم النسخ', 'Copied')); } catch (e) { toast(t('تعذّر النسخ', 'Copy failed')); } ta.remove();
  }

  // ---------- header / nav ----------
  function renderShell() {
    var app = document.getElementById('app'); app.innerHTML = '';
    app.appendChild(h('a', { class: 'skip-link', href: '#main' }, t('تخطَّ إلى المحتوى', 'Skip to content')));
    var header = h('header', { class: 'topbar' },
      h('div', { class: 'brand' },
        h('a', { class: 'brand-mark', href: 'index.html', 'aria-label': t('العوالم الخمسة', 'Five Worlds hub') }, '✦'),
        h('div', {}, h('div', { class: 'brand-title' }, t(W.meta.nameAr, W.meta.nameEn)), h('div', { class: 'brand-sub' }, W.meta.sig))),
      h('div', { class: 'top-actions' },
        h('span', { id: 'offline-badge', class: 'badge soft', title: t('يعمل دون إنترنت', 'Works offline') }, '●'),
        h('button', { class: 'icon-btn', 'aria-label': t('بحث', 'Search'), onclick: openSearch }, '🔍'),
        h('button', { class: 'icon-btn', 'aria-label': t('الموسيقى', 'Music'), onclick: openMusic }, '♫'),
        h('button', { class: 'icon-btn', 'aria-label': t('اللغة', 'Language'), onclick: function () { S.lang = S.lang === 'ar' ? 'en' : 'ar'; save(); applyPrefs(); renderShell(); renderArea(currentArea); } }, t('EN', 'ع')),
        h('button', { class: 'icon-btn', 'aria-label': t('الوضع', 'Theme'), onclick: function () { S.theme = S.theme === 'dark' ? 'light' : 'dark'; save(); applyPrefs(); } }, '◐'),
        h('button', { class: 'icon-btn', 'aria-label': t('الإعدادات', 'Settings'), onclick: openSettings }, '⚙')));
    app.appendChild(header);
    var nav = h('nav', { class: 'area-nav', 'aria-label': t('مناطق العالم', 'World areas') });
    AREAS.forEach(function (a) {
      var meta = W.areas[a] || { ar: a, en: a };
      nav.appendChild(h('button', { class: 'nav-chip' + (a === currentArea ? ' active' : ''), 'aria-current': a === currentArea ? 'page' : null, onclick: function () { currentArea = a; S.areasVisited[a] = true; save(); renderShell(); renderArea(a); window.scrollTo(0, 0); } }, t(meta.ar, meta.en)));
    });
    app.appendChild(nav);
    var main = h('main', { id: 'main', class: 'main', tabindex: '-1' }); app.appendChild(main);
    app.appendChild(h('footer', { class: 'footer' }, h('span', {}, 'Made with love by Zeyad.'), h('span', { class: 'muted' }, W.meta.sig)));
    var tp = document.getElementById('toasts') || document.body.appendChild(h('div', { id: 'toasts', 'aria-live': 'polite' })); tp.innerHTML = '';
    updateOfflineBadge();
  }
  function updateOfflineBadge() { var b = document.getElementById('offline-badge'); if (!b) return; var on = navigator.onLine !== false; b.textContent = on ? t('متصل · يعمل دون إنترنت', 'Online · works offline') : t('غير متصل — يعمل من الذاكرة', 'Offline — running from cache'); }
  window.addEventListener('online', updateOfflineBadge); window.addEventListener('offline', updateOfflineBadge);

  function section(id, title, body) { var s = h('section', { class: 'panel', id: id }); if (title) s.appendChild(h('h2', { class: 'panel-title' }, title)); append(s, body); return s; }
  function statsGrid() {
    var counts = W.meta.catalog || [];
    var seen = Object.keys(S.seen).length;
    return h('div', { class: 'stats-grid' },
      stat(t('النقاط', 'Points'), S.points), stat(t('عناصر فُتحت', 'Items opened'), seen + ' / ' + W.meta.total),
      stat(t('المناطق', 'Areas'), Object.keys(S.areasVisited).length + ' / 12'), stat(t('الأوسمة', 'Achievements'), Object.keys(S.ach).length + ' / ' + achDefs(W, S).length),
      stat(t('المفضلة', 'Favourites'), Object.keys(S.fav).length), stat(t('التقدّم', 'Progress'), progressPct(W, S) + '%'));
  }
  function stat(label, val) { return h('div', { class: 'stat' }, h('div', { class: 'stat-val' }, String(val)), h('div', { class: 'stat-label' }, label)); }

  // ---------- AREA VIEWS ----------
  var views = {};
  views.welcome = function (main) {
    var portal = h('div', { class: 'portal ' + (S.reducedMotion ? 'static' : 'live') },
      h('div', { class: 'portal-3d', 'aria-hidden': 'true' }, h('div', { class: 'p-layer l1' }), h('div', { class: 'p-layer l2' }), h('div', { class: 'p-layer l3' }), h('div', { class: 'p-orb' })),
      h('div', { class: 'portal-text' }, h('div', { class: 'sig' }, W.meta.sig), h('h1', {}, t(W.meta.nameAr, W.meta.nameEn)), h('p', { class: 'tagline' }, t(W.meta.taglineAr, W.meta.taglineEn)), h('p', { class: 'intro' }, t(W.meta.introAr, W.meta.introEn)),
        h('p', { class: 'muted small' }, t('الشخصية الرقمية: ', 'Digital personality: ') + t(W.personality.ar, W.personality.en))));
    main.appendChild(portal);
    main.appendChild(h('div', { class: 'row wrap' }, h('button', { class: 'btn primary', onclick: function () { currentArea = 'map'; S.areasVisited.map = true; save(); renderShell(); renderArea('map'); } }, t('ابدأ الرحلة', 'Start the journey')), h('button', { class: 'btn ghost', onclick: function () { currentArea = 'library'; S.areasVisited.library = true; save(); renderShell(); renderArea('library'); } }, t('افتح المكتبة', 'Open the library'))));
    main.appendChild(section('dashboard', t('لوحة التقدّم', 'Progress dashboard'), statsGrid()));

    // daily mission & fortune
    var today = todayIso(S);
    var dailyIdx = parseInt(hashStr(W.meta.id + today).slice(0, 6), 16);
    var dailyIdea = (W.content.ideas || [])[dailyIdx % (W.content.ideas || []).length];
    var dailyChal = (W.content.challenges || [])[dailyIdx % (W.content.challenges || []).length];
    var fortunePool = W.specials.support || W.specials.wishes || [];
    var fortune = fortunePool[dailyIdx % fortunePool.length];
    var mKey = 'd:' + today;
    var mission = h('div', { class: 'mission' });
    if (dailyChal) {
      mission.appendChild(h('h3', {}, t('مهمة اليوم', 'Today’s mission')));
      mission.appendChild(h('p', {}, t(dailyChal.titleAr, dailyChal.titleEn)));
      mission.appendChild(h('p', { class: 'content' }, t(dailyChal.ar, dailyChal.en)));
      mission.appendChild(h('button', { class: 'btn' + (S.missionDone[mKey] ? '' : ' primary'), disabled: S.missionDone[mKey] ? 'disabled' : null, onclick: function () { if (S.missionDone[mKey]) return; S.missionDone[mKey] = 1; S.done.challenge[dailyChal.id] = 1; award(10); renderArea('welcome'); } }, S.missionDone[mKey] ? t('تم ✓', 'Done ✓') : t('أنجزت المهمة', 'Mark done')));
    }
    if (dailyIdea) { var ideaBox = h('div', { class: 'mission' }); ideaBox.appendChild(h('h3', {}, t('فكرة اليوم', 'Idea of the day'))); ideaBox.appendChild(h('p', {}, t(dailyIdea.titleAr, dailyIdea.titleEn))); ideaBox.appendChild(h('p', { class: 'content' }, t(dailyIdea.ar, dailyIdea.en))); ideaBox.appendChild(h('button', { class: 'btn ghost', onclick: function () { itemViewer('ideas', dailyIdea.id); } }, t('افتح الفكرة', 'Open idea'))); mission.appendChild(ideaBox); }
    if (fortune) mission.appendChild(h('div', { class: 'fortune' }, h('h3', {}, t('حظ اليوم', 'Daily fortune')), h('p', {}, L2(fortune))));
    main.appendChild(section('daily', t('اكتشاف اليوم', 'Today’s discovery'), mission));

    // New Year
    main.appendChild(section('newyear', t('رأس السنة ٢٠٢٧', 'New Year 2027'), newYearWidget()));
    // season finale teaser
    var fin = W.finale || {};
    if (fin.nameAr) main.appendChild(section('finale-teaser', t('نهاية ديسمبر ٢٠٢٧', 'December 2027 finale'), h('div', {}, h('h3', {}, t(fin.nameAr, fin.nameEn)), h('p', { class: 'muted' }, t('يُفتح في ١ ديسمبر ٢٠٢٧ ويبقى متاحًا بعد ذلك دائمًا.', 'Opens on 1 December 2027 and stays available forever after.')), h('button', { class: 'btn ghost', onclick: function () { currentArea = 'finale'; S.areasVisited.finale = true; save(); renderShell(); renderArea('finale'); } }, t('عرض البرنامج', 'View programme')))));
    // Infinity items quick grid
    main.appendChild(section('infinity', t('تجربة اللانهاية', 'Infinity Experience'), infinityGrid()));
  };

  function newYearWidget() {
    var today = todayIso(S); var reached = newYearReached(S, today);
    var box = h('div', { class: 'ny-box' });
    if (!reached) {
      var days = daysBetween(today, '2027-01-01');
      box.appendChild(h('p', {}, t('عدّاد رأس السنة ٢٠٢٧ (بتوقيت القاهرة): ', 'Countdown to New Year 2027 (Cairo time): ') + days + t(' يومًا', ' days')));
      box.appendChild(h('p', { class: 'muted small' }, t('يمكن معاينة الاحتفال من لوحة الجودة (كلمة السر: admin2027).', 'The celebration can be previewed from the Quality Command Center (passcode: admin2027).')));
    } else {
      if (!S.newyearSeen) { S.newyearSeen = Date.now(); save(); }
      box.appendChild(h('div', { class: 'fireworks', 'aria-hidden': 'true' }, h('span', {}, '✦'), h('span', {}, '✧'), h('span', {}, '✦')));
      box.appendChild(h('h3', {}, t('كل عام وأنتِ بخير — ٢٠٢٧', 'Happy New Year — 2027')));
      box.appendChild(h('p', {}, t(W.specials.newyear.ar, W.specials.newyear.en)));
      box.appendChild(h('p', { class: 'muted' }, t('رحلة ١٢ شهرًا: ', 'A twelve-month journey: ') + MONTHS.map(function (m) { return t(m[1], m[2]); }).join(' · ')));
    }
    box.appendChild(h('button', { class: 'btn ghost', onclick: function () { currentArea = 'calendar'; S.areasVisited.calendar = true; save(); renderShell(); renderArea('calendar'); } }, t('افتح بوابة الزمن 2027', 'Open the Time Portal 2027')));
    return box;
  }

  function infinityGrid() {
    var items = [
      ['mirror', 'المرآة', 'The Mirror', 'اعرض تقدّمك في مرآة صادقة'], ['crystal', 'الكريستالة', 'The Crystal', 'كريستالة تتلوّن بإنجازاتك'],
      ['doors100', 'المئة باب', 'The 100 Doors', 'افتح بابًا من مئة'], ['capsule', 'كبسولة الزمن', 'Time Capsule', 'تُفتح ٣١ ديسمبر ٢٠٢٧'],
      ['tree', 'شجرة اللانهاية', 'Infinity Tree', 'تنمو بأمنياتك'], ['letters', 'رسائل من المستقبل', 'Letters from the Future', 'رسائل مؤرخة'],
      ['bridge', 'الجسر السري', 'Secret Bridge', 'جسر إلى الغرفة السرية'], ['chest', 'الصندوق الأسطوري', 'Legendary Chest', 'صندوق نادر'],
      ['observatory', 'مرصد الأحلام', 'Dream Observatory', 'نجوم أمنياتك'], ['celebration', 'الاحتفال الأبدي', 'Eternal Celebration', 'احتفال remains بعد 2027']
    ];
    var g = h('div', { class: 'card-grid' });
    items.forEach(function (it) {
      var done = !!S.legend[it[0]];
      g.appendChild(h('button', { class: 'mini-card' + (done ? ' done' : ''), onclick: function () { openInfinity(it[0]); } }, h('span', { class: 'mini-icon' }, done ? '✦' : '✧'), h('strong', {}, t(it[1], it[2])), h('span', { class: 'muted small' }, t(it[3], t(it[3], it[3])))));
    });
    return g;
  }
  function openInfinity(id) {
    var body = h('div', {});
    var content = {
      mirror: function () { body.appendChild(h('p', {}, t('يا ', 'Dear ') + W.meta.toAr + ': ' + t('نقاطك ', 'points ') + S.points + ' · ' + t('عناصر فُتحت ', 'items opened ') + Object.keys(S.seen).length + ' · ' + t('أوسمة ', 'achievements ') + Object.keys(S.ach).length)); body.appendChild(h('p', { class: 'muted' }, t('هذه المرآة تعرض أرقامك الحقيقية فقط.', 'This mirror shows your real numbers only.'))); },
      crystal: function () { body.appendChild(h('p', {}, t('لون الكريستالة اليوم: ', 'Crystal colour today: ') + (progressPct(W, S) > 50 ? t('مضيء', 'glowing') : t('هادئ', 'calm')) + ' — ' + progressPct(W, S) + '%')); },
      doors100: function () { var n = Object.keys(S.done.game || {}).length + Object.keys(S.codes).length; body.appendChild(h('p', {}, t('أبواب فُتحت: ', 'Doors opened: ') + Math.min(100, n) + ' / 100')); body.appendChild(h('div', { class: 'doors-grid', 'aria-hidden': 'true' }, Array.from({ length: 100 }, function (_, i) { return h('span', { class: 'door-dot' + (i < n ? ' open' : '') }); }))); },
      capsule: function () { body.appendChild(h('p', {}, capsuleOpen(S) ? t('الكبسولة مفتوحة الآن — اذهب إلى الذكريات.', 'The capsule is open now — go to Memories.') : t('تُفتح في 31 ديسمبر 2027 (بتوقيت القاهرة).', 'Opens on 31 December 2027 (Cairo time).'))); },
      tree: function () { body.appendChild(h('p', {}, t('أوراق شجرة اللانهاية: ', 'Infinity Tree leaves: ') + S.treeWishes.length)); },
      letters: function () { body.appendChild(h('p', {}, t('رسائل من المستقبل: ', 'Letters from the future: ') + '12 — ' + t('افتحها من الذكريات.', 'open them in Memories.'))); },
      bridge: function () { body.appendChild(h('p', {}, t('الجسر يقود إلى الغرفة السرية (تحتاج كلمة السر).', 'The bridge leads to the Secret Room (passcode needed).'))); },
      chest: function () { var ok = S.keys.unlocked; body.appendChild(h('p', {}, ok ? t('الصندوق انفتح: ', 'The chest opened: ') + L2(W.specials.duas[0]) : t('الصندوق مغلق: يتطلب مفتاح العالم.', 'Chest locked: requires the world key.'))); },
      observatory: function () { body.appendChild(h('p', {}, t('أمنياتك المسجلة: ', 'Your recorded wishes: ') + S.wishes.length + ' · ' + t('نجومك: ', 'stars: ') + Object.keys(S.starsSeen).length)); },
      celebration: function () { body.appendChild(h('p', {}, t('احتفال ديسمبر ٢٠٢٧ يبقى متاحًا بعد ٢٠٢٧.', 'The December 2027 celebration stays accessible after 2027.'))); }
    };
    (content[id] || function () {})(); S.legend[id] = true; save();
    openModal(t('تجربة اللانهاية', 'Infinity Experience'), body);
  }

  views.map = function (main) {
    main.appendChild(section('map-main', t('خريطة العالم — ١٢ محطة', 'World map — 12 stops'), function () {
      var g = h('div', { class: 'map-grid' });
      AREAS.forEach(function (a, i) {
        var meta = W.areas[a]; var vis = !!S.areasVisited[a];
        g.appendChild(h('button', { class: 'map-node' + (vis ? ' visited' : ''), onclick: function () { currentArea = a; S.areasVisited[a] = true; save(); renderShell(); renderArea(a); } }, h('span', { class: 'node-star', 'aria-hidden': 'true' }, vis ? '★' : '☆'), h('strong', {}, t(meta.ar, meta.en)), h('span', { class: 'muted small' }, t(meta.da, meta.de))));
      });
      return g;
    }()));
    // constellation map: stars = destinations / content items
    main.appendChild(section('constellation', t('خريطة الكوكبة', 'Constellation map'), function () {
      var stars = []; var c = W.content;
      (c.stories || []).slice(0, 10).forEach(function (x) { stars.push({ label: x.titleAr, labelEn: x.titleEn, type: 'stories', id: x.id }); });
      (c.challenges || []).slice(0, 10).forEach(function (x) { stars.push({ label: x.titleAr, labelEn: x.titleEn, type: 'challenges', id: x.id }); });
      (c.games || []).slice(0, 10).forEach(function (x) { stars.push({ label: x.titleAr, labelEn: x.titleEn, type: 'games', id: x.id }); });
      var svg = h('div', { class: 'constellation', role: 'group', 'aria-label': t('كوكبة الوجهات', 'Constellation of destinations') });
      stars.forEach(function (st, i) {
        var seen = !!S.seen[st.type + ':' + st.id];
        svg.appendChild(h('button', { class: 'cstar' + (seen ? ' seen' : ''), style: 'left:' + ((i * 37) % 92) + '%;top:' + ((i * 53) % 80 + 8) + '%;', title: t(st.label, st.labelEn), 'aria-label': t(st.label, st.labelEn), onclick: function () { if (st.type === 'games') openGame(st.id); else if (st.type === 'challenges') openTextItem('challenges', st.id); else itemViewer(st.type, st.id); } }, '✦'));
      });
      return svg;
    }()));
    // treasure map + hunt
    main.appendChild(section('hunt', t('البحث عن الهدايا المخفية', 'Hidden-gift hunt'), function () {
      var wrap = h('div', {});
      wrap.appendChild(h('p', { class: 'muted' }, t('اضغط على البقع المضيئة لتجد ١٢ هدية. وجدت: ', 'Tap the glowing spots to find 12 gifts. Found: ') + S.huntFound.length + ' / 12'));
      var scene = h('div', { class: 'hunt-scene' });
      (W.specials.hunt || []).forEach(function (gft, i) {
        var found = S.huntFound.indexOf(gft.id) !== -1;
        scene.appendChild(h('button', { class: 'hunt-spot' + (found ? ' found' : ''), style: 'left:' + ((i * 29 + 7) % 86) + '%;top:' + ((i * 41 + 11) % 76) + '%;', 'aria-label': t('هدية مخفية ', 'Hidden gift ') + (i + 1), onclick: function () {
          if (S.huntFound.indexOf(gft.id) === -1) { S.huntFound.push(gft.id); S.points += 4; save(); toast(t('وجدت هدية!', 'Found a gift!')); }
          openModal(t(gft.titleAr, gft.titleEn), h('div', {}, h('p', { class: 'content' }, t(gft.ar, gft.en)), h('p', { class: 'muted small' }, t(gft.hintAr, gft.hintEn))));
          renderArea('map');
        } }, found ? '✦' : '✧'));
      });
      wrap.appendChild(scene); return wrap;
    }()));
  };

  views.library = function (main) {
    var libTypes = ['messages', 'ideas', 'stories', 'cinematic'].filter(function (x) { return W.content[x]; });
    var state = { type: libTypes[0], q: '', cat: 'all', diff: 'all', favOnly: false, page: 1, per: 24 };
    var holder = h('div', {});
    function draw() {
      holder.innerHTML = '';
      var tabs = h('div', { class: 'tabs', role: 'tablist' });
      libTypes.forEach(function (type) { tabs.appendChild(h('button', { class: 'tab' + (state.type === type ? ' active' : ''), role: 'tab', 'aria-selected': state.type === type, onclick: function () { state.type = type; state.page = 1; state.cat = 'all'; draw(); } }, t(TYPE_LABELS[type][0], TYPE_LABELS[type][1]) + ' (' + (W.content[type] || []).length + ')')); });
      holder.appendChild(tabs);
      var all = contentFor(state.type);
      var cats = []; all.forEach(function (it) { var k = it.catAr || ''; if (k && cats.indexOf(k) === -1) cats.push(k); });
      var controls = h('div', { class: 'row wrap controls' });
      var search = h('input', { type: 'search', class: 'input', placeholder: t('ابحث في ' + TYPE_LABELS[state.type][0] + '…', 'Search ' + TYPE_LABELS[state.type][1] + '…'), value: state.q, 'aria-label': t('بحث', 'Search'), oninput: function (e) { state.q = e.target.value; state.page = 1; drawList(); } });
      controls.appendChild(search);
      var catSel = h('select', { class: 'input small', 'aria-label': t('التصنيف', 'Category'), onchange: function (e) { state.cat = e.target.value; state.page = 1; drawList(); } }, h('option', { value: 'all' }, t('كل التصنيفات', 'All categories')));
      cats.forEach(function (c) { var o = h('option', { value: c }, c); if (state.cat === c) o.selected = true; catSel.appendChild(o); });
      controls.appendChild(catSel);
      var diffSel = h('select', { class: 'input small', 'aria-label': t('الصعوبة', 'Difficulty'), onchange: function (e) { state.diff = e.target.value; state.page = 1; drawList(); } }, h('option', { value: 'all' }, t('كل المستويات', 'All levels')), h('option', { value: '1' }, t('سهل', 'Easy')), h('option', { value: '2' }, t('متوسط', 'Medium')), h('option', { value: '3' }, t('متقدم', 'Advanced')));
      controls.appendChild(diffSel);
      controls.appendChild(h('button', { class: 'btn small' + (state.favOnly ? ' primary' : ' ghost'), onclick: function () { state.favOnly = !state.favOnly; state.page = 1; draw(); } }, t('★ المفضلة', '★ Favourites')));
      controls.appendChild(h('button', { class: 'btn small ghost', onclick: function () { var arr = contentFor(state.type); var r = arr[Math.floor(Math.random() * arr.length)]; if (r) itemViewer(state.type, r.id); } }, t('عشوائي', 'Random')));
      controls.appendChild(h('button', { class: 'btn small ghost', onclick: recommend }, t('اقترح لي', 'Recommend')));
      holder.appendChild(controls);
      var listBox = h('div', { id: 'lib-list' }); holder.appendChild(listBox);
      var readBar = h('div', { class: 'read-progress' });
      holder.appendChild(readBar);
      function drawList() {
        var q = norm(state.q);
        var arr = all.filter(function (it) {
          if (state.cat !== 'all' && it.catAr !== state.cat) return false;
          if (state.diff !== 'all' && String(it.diff || 1) !== state.diff) return false;
          if (state.favOnly && !isFav(state.type, it.id)) return false;
          if (q && norm([it.titleAr, it.titleEn, it.ar, it.en].join(' ')).indexOf(q) === -1) return false;
          return true;
        });
        var seenCount = all.filter(function (it) { return S.seen[state.type + ':' + it.id]; }).length;
        readBar.textContent = t('قرأت ', 'Read ') + seenCount + ' / ' + all.length + ' · ' + t('النتائج: ', 'Results: ') + arr.length;
        listBox.innerHTML = '';
        var start = (state.page - 1) * state.per; var slice = arr.slice(start, start + state.per);
        if (!slice.length) { listBox.appendChild(h('p', { class: 'muted' }, t('لا نتائج مطابقة.', 'No matching results.'))); return; }
        var grid = h('div', { class: 'item-grid' });
        slice.forEach(function (it) {
          var seen = !!S.seen[state.type + ':' + it.id];
          grid.appendChild(h('article', { class: 'item-card' + (seen ? ' seen' : '') },
            h('div', { class: 'item-top' }, h('span', { class: 'badge soft' }, (it.catAr ? t(it.catAr, it.catEn) : (TYPE_LABELS[state.type] ? t(TYPE_LABELS[state.type][0], TYPE_LABELS[state.type][1]) : state.type))), h('span', { class: 'badge soft' }, '⏱ ' + (it.dur || 2)), h('button', { class: 'heart-btn', 'aria-label': t('مفضلة', 'Favourite'), onclick: function (e) { e.stopPropagation(); toggleFav(state.type, it.id); drawList(); } }, isFav(state.type, it.id) ? '★' : '☆')),
            h('h3', {}, t(it.titleAr, it.titleEn)), h('p', { class: 'muted small' }, t(it.descAr, it.descEn).slice(0, 110)),
            h('button', { class: 'btn small', onclick: function () { itemViewer(state.type, it.id); drawList(); } }, t('افتح', 'Open'))));
        });
        listBox.appendChild(grid);
        if (arr.length > state.per) {
          var pages = Math.ceil(arr.length / state.per);
          listBox.appendChild(h('div', { class: 'pager' },
            h('button', { class: 'btn small ghost', disabled: state.page <= 1 ? 'disabled' : null, onclick: function () { state.page--; drawList(); } }, '‹ ' + t('السابق', 'Prev')),
            h('span', { class: 'muted' }, state.page + ' / ' + pages),
            h('button', { class: 'btn small ghost', disabled: state.page >= pages ? 'disabled' : null, onclick: function () { state.page++; drawList(); } }, t('التالي', 'Next') + ' ›')));
        }
      }
      function recommend() {
        var unseen = all.filter(function (it) { return !S.seen[state.type + ':' + it.id]; });
        var pick = (unseen.length ? unseen : all)[Math.floor(Math.random() * (unseen.length ? unseen.length : all.length))];
        if (pick) itemViewer(state.type, pick.id);
      }
      drawList();
    }
    draw();
    main.appendChild(section('library-main', t(W.areas.library.ar, W.areas.library.en), holder));
    // reasons + never said + dictionary quick
    main.appendChild(section('reasons', t('مكتبة الأسباب', 'Library of reasons'), reasonsWidget()));
  };

  function reasonsWidget() {
    var wrap = h('div', {});
    var reasons = W.specials.reasons || [];
    var q = '';
    var out = h('div', { class: 'reasons-list' });
    function draw() {
      var arr = reasons.filter(function (r) { return !q || norm(r.ar + r.en).indexOf(norm(q)) !== -1; });
      out.innerHTML = '';
      arr.slice(0, 30).forEach(function (r) { out.appendChild(h('div', { class: 'reason' }, h('span', {}, '✦ '), t(r.ar, r.en))); });
      if (arr.length > 30) out.appendChild(h('p', { class: 'muted small' }, t('تظهر أول ٣٠ سببًا؛ استخدم البحث للوصول للبقية (' + arr.length + ' نتيجة).', 'Showing first 30; use search for the rest (' + arr.length + ' results).')));
    }
    wrap.appendChild(h('div', { class: 'row wrap' }, h('input', { class: 'input', placeholder: t('ابحث في الأسباب (١٠٠)', 'Search reasons (100)'), oninput: function (e) { q = e.target.value; draw(); } }), h('button', { class: 'btn small ghost', onclick: function () { var r = reasons[Math.floor(Math.random() * reasons.length)]; openModal(t('سبب جميل', 'A lovely reason'), h('p', { class: 'content' }, L2(r))); } }, t('سبب عشوائي', 'Random reason'))));
    wrap.appendChild(out); draw();
    return wrap;
  }

  views.academy = function (main) {
    var types = ['lessons', 'quizzes', 'darija', 'french'].filter(function (x) { return W.content[x]; });
    var st = { tab: types[0], page: 1, q: '' };
    var holder = h('div', {});
    function draw() {
      holder.innerHTML = '';
      var tabs = h('div', { class: 'tabs', role: 'tablist' });
      types.forEach(function (type) { tabs.appendChild(h('button', { class: 'tab' + (st.tab === type ? ' active' : ''), role: 'tab', 'aria-selected': st.tab === type, onclick: function () { st.tab = type; st.page = 1; draw(); } }, t(TYPE_LABELS[type][0], TYPE_LABELS[type][1]) + ' (' + W.content[type].length + ')')); });
      holder.appendChild(tabs);
      var all = contentFor(st.tab);
      holder.appendChild(h('div', { class: 'row wrap controls' }, h('input', { class: 'input', type: 'search', placeholder: t('ابحث…', 'Search…'), oninput: function (e) { st.q = e.target.value; st.page = 1; drawList(); } }), h('button', { class: 'btn small ghost', onclick: function () { var unseen = all.filter(function (it) { return !S.seen[st.tab + ':' + it.id]; }); var it = (unseen.length ? unseen : all)[Math.floor(Math.random() * (unseen.length || all.length))]; if (it) itemViewer(st.tab, it.id); } }, t('عنصر غير مقروء', 'Unseen item'))));
      var list = h('div', {}); holder.appendChild(list);
      function drawList() {
        var q = norm(st.q); var arr = all.filter(function (it) { return !q || norm(it.titleAr + it.titleEn + it.ar + it.en).indexOf(q) !== -1; });
        var pages = Math.max(1, Math.ceil(arr.length / 24)); st.page = Math.min(st.page, pages);
        list.innerHTML = '';
        var g = h('div', { class: 'item-grid' });
        arr.slice((st.page - 1) * 24, st.page * 24).forEach(function (it) {
          g.appendChild(h('article', { class: 'item-card' + (S.seen[st.tab + ':' + it.id] ? ' seen' : '') }, h('div', { class: 'item-top' }, h('span', { class: 'badge soft' }, t(it.catAr || '', it.catEn || '')), h('span', { class: 'badge soft' }, '⏱ ' + (it.dur || 2))), h('h3', {}, t(it.titleAr, it.titleEn)), h('p', { class: 'muted small' }, t(it.descAr, it.descEn).slice(0, 110)), h('button', { class: 'btn small', onclick: function () { itemViewer(st.tab, it.id); drawList(); } }, t('افتح', 'Open'))));
        });
        list.appendChild(g);
        if (pages > 1) list.appendChild(h('div', { class: 'pager' }, h('button', { class: 'btn small ghost', disabled: st.page <= 1 ? 'disabled' : null, onclick: function () { st.page--; drawList(); } }, '‹'), h('span', { class: 'muted' }, st.page + ' / ' + pages), h('button', { class: 'btn small ghost', disabled: st.page >= pages ? 'disabled' : null, onclick: function () { st.page++; drawList(); } }, '›')));
      }
      drawList();
    }
    draw();
    main.appendChild(section('academy-main', t(W.areas.academy.ar, W.areas.academy.en), holder));
    // Quiz session start
    main.appendChild(section('quiz-session', t('جلسة أسئلة سريعة (١٠)', 'Quick quiz session (10)'), quizSessionWidget()));
    // Signature exclusives
    main.appendChild(section('exclusive', t('تجربة خاصة بهذا العالم', 'This world’s exclusive'), exclusiveWidget()));
    // Certificate
    main.appendChild(section('cert', t('الشهادة', 'Certificate'), certificateWidget()));
  };

  function quizSessionWidget() {
    var wrap = h('div', {}); var idx = 0, score = 0; var quizzes = W.content.quizzes || [];
    var order = []; for (var i = 0; i < 10; i++) order.push((parseInt(hashStr(W.meta.id + 'qs' + i).slice(0, 5), 16) + i * 7) % quizzes.length);
    var box = h('div', {}); wrap.appendChild(box);
    function draw() {
      box.innerHTML = '';
      if (idx >= 10) { box.appendChild(h('p', {}, t('انتهت الجلسة! نتيجتك: ', 'Session over! Your score: ') + score + ' / 10')); box.appendChild(h('button', { class: 'btn', onclick: function () { idx = 0; score = 0; draw(); } }, t('إعادة', 'Again'))); return; }
      var q = quizzes[order[idx]];
      box.appendChild(h('p', { class: 'muted small' }, (idx + 1) + ' / 10'));
      box.appendChild(h('p', { class: 'content' }, t(q.qAr, q.qEn)));
      var opts = h('div', { class: 'options' }); var done = false;
      q.options.forEach(function (o, k) {
        opts.appendChild(h('button', { class: 'opt', onclick: function (e) {
          if (done) return; done = true;
          var ok = k === q.answer; if (ok) { score++; S.quiz.right++; S.points += 3; } else { S.quiz.wrong++; }
          e.currentTarget.classList.add(ok ? 'good' : 'bad'); opts.querySelectorAll('.opt')[q.answer].classList.add('good');
          if (ok) markSeen('quizzes', q.id);
          var nw = checkAchievements(W, S); if (nw.length) toast(t('إنجاز جديد: ', 'New achievement: ') + t(nw[0].ar, nw[0].en)); save();
          setTimeout(function () { idx++; draw(); }, ok ? 500 : 1300);
        } }, t(o.ar, o.en)));
      });
      box.appendChild(opts);
    }
    draw(); return wrap;
  }

  function exclusiveWidget() {
    var id = W.meta.id;
    var box = h('div', {});
    if (id === 'kenooz') {
      box.appendChild(h('h3', {}, t('مفكّك الحب — Love Decoder', 'Love Decoder')));
      box.appendChild(h('p', { class: 'muted small' }, t('اكتب رقمًا من ١ إلى ٣١ ليظهر لك معنى خاص.', 'Type a number 1–31 to reveal a private meaning.')));
      var inp = h('input', { class: 'input small', type: 'number', min: '1', max: '31', placeholder: '1–31' });
      var out = h('div', { class: 'decoder-out' });
      box.appendChild(h('div', { class: 'row wrap' }, inp, h('button', { class: 'btn small primary', onclick: function () {
        var n = Math.max(1, Math.min(31, parseInt(inp.value || '1', 10))); var num = W.specials.numbers[n - 1];
        out.textContent = t('رقم ', 'Number ') + n + ': ' + L2(num); S.numbers[n] = 1; save();
      } }, t('فكّ الرمز', 'Decode'))));
      box.appendChild(out);
      // Love Cinema (chapters, choices, multiple endings)
      box.appendChild(kenoozCinema());
    } else if (id === 'reem') {
      box.appendChild(h('h3', {}, t('جواز السفر العالمي', 'Global Passport')));
      var stamps = [['darija', 'ختم الدارجة', 'Darija stamp', 20], ['french', 'ختم الفرنسية', 'French stamp', 20], ['lessons', 'ختم الأكاديمية', 'Academy stamp', 15], ['quizzes', 'ختم الاختبارات', 'Quiz stamp', 10]];
      var pg = h('div', { class: 'passport' });
      stamps.forEach(function (s) {
        var seenN = Object.keys(S.seen).filter(function (k) { return k.indexOf(s[0] + ':') === 0; }).length;
        var got = seenN >= s[3]; S.passport[s[0]] = got;
        pg.appendChild(h('div', { class: 'stamp' + (got ? ' got' : '') }, h('strong', {}, t(s[1], s[2])), h('span', { class: 'muted small' }, seenN + ' / ' + s[3])));
      });
      box.appendChild(pg);
      box.appendChild(h('h3', {}, t('معركة اللغات — Language Battle', 'Language Battle')));
      box.appendChild(languageBattle());
    } else if (id === 'amima') {
      box.appendChild(h('h3', {}, t('عالم العقل — Mind Universe', 'Mind Universe')));
      box.appendChild(h('p', { class: 'muted small' }, t('أسئلة تفكير نقدي ومنطق قصيرة (قواعد محلية).', 'Short critical-thinking and logic prompts (local rules).')));
      var prompts = ['لماذا نصدّق معلومة فقط لأنها مشهورة؟', 'ما الفرق بين الرأي والحقيقة؟', 'كيف تتحققين من خبر سمعتِه؟', 'لماذا قد يكون السؤال أفضل من الجواب؟', 'ما شيء غيّرتَِ رأيكِ فيه بعد البحث؟', 'كيف تفرّقين بين السبب والنتيجة؟'];
      var pOut = h('div', { class: 'content' });
      box.appendChild(h('button', { class: 'btn small primary', onclick: function () { var q = prompts[Math.floor(Math.random() * prompts.length)]; pOut.textContent = q; S.points += 1; save(); } }, t('سؤال تفكير جديد', 'New thinking prompt')));
      box.appendChild(pOut);
      box.appendChild(h('h3', {}, t('المحقّق المعرفي', 'Knowledge Detective')));
      box.appendChild(h('p', {}, t('حلّي أسئلة قسم الاختبارات واكتشفي: كل إجابة صحيحة تُضيف دليلًا. لديك ', 'Solve quizzes; each correct answer adds a clue. Clues: ') + S.quiz.right));
    } else if (id === 'fatima') {
      box.appendChild(h('h3', {}, t('عالم الهروب — Escape Universe', 'Escape Universe')));
      box.appendChild(h('p', { class: 'muted small' }, t('حجرة هروب قصيرة بثلاث خطوات — كل خطوة تفتح التالية.', 'A short three-step escape room — each step opens the next.')));
      var esc = h('div', {}); var step = S.done.escape || 0;
      function drawEsc() {
        esc.innerHTML = '';
        if (step === 0) { esc.appendChild(h('p', {}, t('أنتِ في غرفة مقفلة. ابحثي عن مفتاح: أي شيء يشبه المفتاح؟', 'You are in a locked room. Look for a key: what looks like a key?'))); esc.appendChild(h('button', { class: 'btn small', onclick: function () { step++; S.done.escape = step; S.points += 5; save(); drawEsc(); } }, t('أفتّش تحت السجادة', 'Search under the rug'))); }
        else if (step === 1) { esc.appendChild(h('p', {}, t('وجدتِ ورقة فيها: «أول حرف من كلمة كنز». ما هو؟', 'You found a note: “the first letter of the word treasure (kanz)”. What is it?'))); var inp = h('input', { class: 'input small', placeholder: t('اكتبي الحرف', 'Type the letter') }); esc.appendChild(h('div', { class: 'row wrap' }, inp, h('button', { class: 'btn small', onclick: function () { var v = norm(inp.value); if (v === 'ك' || v === 'k' || v === 'kaaf' || v === norm('ك')) { step++; S.done.escape = step; S.points += 10; toast(t('صحيح!', 'Correct!')); save(); drawEsc(); } else toast(t('جرّبي مرة أخرى', 'Try again')); } }, t('افتحي', 'Open')))); }
        else { esc.appendChild(h('p', {}, t('خرجتِ! الباب الأخير كان يحتاج شجاعة فقط. مبروك يا بطلة.', 'You escaped! The last door only needed courage. Well done, champion.'))); esc.appendChild(h('button', { class: 'btn small ghost', onclick: function () { step = 0; S.done.escape = 0; save(); drawEsc(); } }, t('إعادة', 'Replay'))); }
      }
      drawEsc(); box.appendChild(esc);
      box.appendChild(h('h3', {}, t('مملكة اللاعبين — Multiplayer Kingdom', 'Multiplayer Kingdom')));
      box.appendChild(h('p', { class: 'muted small' }, t('لاعبان على نفس الجهاز (دور alternately) — ليست لاعبًا جماعيًا عبر الإنترنت.', 'Two players on the same device, turn-based — not online multiplayer.')));
      box.appendChild(twoPlayerGame());
    } else if (id === 'mom') {
      box.appendChild(h('h3', {}, t('حديقة الأمنيات', 'Garden of Wishes')));
      box.appendChild(h('p', {}, t('أمنيات العائلة المسجلة: ', 'Recorded family wishes: ') + S.wishes.length));
      box.appendChild(h('h3', {}, t('إرث العائلة — Family Legacy', 'Family Legacy')));
      box.appendChild(h('p', { class: 'muted small' }, t('اكتب/اكتبي هنا ما تحب أن يبقى في العائلة (يُحفظ محليًا فقط).', 'Write here what you want to remain in the family (saved locally only).')));
      var ta = h('textarea', { class: 'input area', rows: '4', value: S.notes.legacy || '', placeholder: t('كلمة تبقى…', 'A word that stays…') });
      box.appendChild(ta); box.appendChild(h('button', { class: 'btn small', onclick: function () { S.notes.legacy = ta.value; save(); toast(t('تم الحفظ', 'Saved')); } }, t('احفظ', 'Save')));
    }
    return box;
  }
  function kenoozCinema() {
    var wrap = h('div', {}); wrap.appendChild(h('h3', {}, t('سينما الحب — Love Cinema', 'Love Cinema')));
    var chapters = [
      { id: 'ch1', titleAr: 'الفصل الأول: الستارة', ar: 'تفتح الستارة على قاعة هادئة. أمامك طريقان: الضوء أو الصمت.', choices: [{ ar: 'أذهب نحو الضوء', next: 'ch2a' }, { ar: 'أجلس في الصمت', next: 'ch2b' }] },
      { id: 'ch2a', titleAr: 'الفصل الثاني أ: الضوء', ar: 'الضوء يقود إلى رسالة مكتوبة على الكرسي: «كنت هنا».', choices: [{ ar: 'أقرأ الرسالة', next: 'end1' }, { ar: 'أحتفظ بها', next: 'end2' }] },
      { id: 'ch2b', titleAr: 'الفصل الثاني ب: الصمت', ar: 'في الصمت تسمعين همسة تقول: «الحكاية لم تبدأ بعد».', choices: [{ ar: 'أتبع الهمسة', next: 'end2' }, { ar: 'أفتح الستارة', next: 'ch2a' }] },
      { id: 'end1', titleAr: 'النهاية الأولى: الرسالة', ar: 'تقرأين الرسالة فتبتسمين: النهاية أن الحكاية تُروى بصوت منخفض. (نهاية ١ من ٣)', end: true },
      { id: 'end2', titleAr: 'النهاية الثانية: الاحتفاظ', ar: 'تحتفظين بالرسالة في جيبك، فتذكّرينك أن أجمل المشاهد ما لم يُعرض بعد. (نهاية ٢ من ٣)', end: true },
      { id: 'end3', titleAr: 'النهاية الثالثة: الستارة', ar: 'النهاية السرية تُفتح بمفتاح الحب من الغرفة السرية. (نهاية ٣ من ٣)', end: true, secret: true }
    ];
    var cur = S.storyChapter || 'ch1'; var box = h('div', {});
    function draw() {
      box.innerHTML = '';
      var ch = chapters.filter(function (c) { return c.id === cur; })[0] || chapters[0];
      if (ch.secret && !S.keys.unlocked) { box.appendChild(h('p', { class: 'muted' }, t('النهاية الثالثة مقفلة حتى تجمع مفتاح الحب.', 'Ending three is locked until you claim the Love Key.'))); cur = 'ch1'; }
      ch = chapters.filter(function (c) { return c.id === cur; })[0];
      box.appendChild(h('h4', {}, ch.titleAr)); S.storyChapter = cur; save();
      box.appendChild(h('p', { class: 'content' }, ch.ar));
      if (ch.end) { box.appendChild(h('button', { class: 'btn small', onclick: function () { cur = 'ch1'; draw(); } }, t('إعادة من البداية', 'Restart'))); if (ch.id === 'end3') S.legend.cinemaSecret = true; }
      else ch.choices.forEach(function (c) { box.appendChild(h('button', { class: 'btn small ghost block', onclick: function () { cur = c.next; draw(); } }, c.ar)); });
      if (S.keys.unlocked && cur === 'end2') box.appendChild(h('button', { class: 'btn small primary', onclick: function () { cur = 'end3'; draw(); } }, t('افتحي النهاية السرية', 'Open the secret ending')));
      save();
    }
    draw(); wrap.appendChild(box); return wrap;
  }
  function languageBattle() {
    var wrap = h('div', {});
    var pool = (W.content.darija || []).filter(function (x) { return x.angle === 0 || x.angle === 3; }).concat((W.content.french || []).filter(function (x) { return x.angle === 3; }));
    var score = 0; var box = h('div', {});
    var cur = null;
    function next() {
      cur = pool[Math.floor(Math.random() * pool.length)]; box.innerHTML = '';
      if (!cur) { box.appendChild(h('p', {}, t('لا يوجد محتوى لغوي.', 'No language content.'))); return; }
      var q = cur.angle === 3 ? cur.ar.split('\n')[0] : cur.titleAr;
      if (S.lang === 'en') q = cur.angle === 3 ? cur.en.split('\n')[0] : cur.titleEn;
      var correct = cur.term; var opts = [correct]; while (opts.length < 4) { var o = pool[Math.floor(Math.random() * pool.length)].term; if (opts.indexOf(o) === -1) opts.push(o); }
      opts.sort(function () { return Math.random() - 0.5; });
      box.appendChild(h('p', { class: 'content' }, q)); box.appendChild(h('p', { class: 'muted small' }, t('اختر الكلمة الصحيحة', 'Choose the right word')));
      var row = h('div', { class: 'options' });
      opts.forEach(function (o) { row.appendChild(h('button', { class: 'opt', onclick: function (e) { if (row.dataset.done) return; row.dataset.done = '1'; var ok = o === correct; if (ok) { score++; S.points += 3; } e.currentTarget.classList.add(ok ? 'good' : 'bad'); save(); setTimeout(next, ok ? 450 : 1100); } }, o)); });
      box.appendChild(row);
    }
    wrap.appendChild(h('button', { class: 'btn small primary', onclick: next }, t('ابدأ المعركة', 'Start battle'))); wrap.appendChild(box); return wrap;
  }
  function twoPlayerGame() {
    var wrap = h('div', {}); var scores = S.done.fatimaDuel || { p1: 0, p2: 0, turn: 1 }; S.done.fatimaDuel = scores;
    var box = h('div', {});
    function draw() {
      box.innerHTML = '';
      box.appendChild(h('div', { class: 'scoreboard' }, h('span', {}, t('لاعب ١: ', 'Player 1: ') + scores.p1), h('span', {}, t('لاعب ٢: ', 'Player 2: ') + scores.p2), h('span', { class: 'badge' }, t('دور ', 'Turn ') + scores.turn)));
      box.appendChild(h('p', { class: 'muted small' }, t('اسألي لاعبًا سؤالًا من الألغاز، من يجيب صح يأخذ نقطة (بعد ٥ نقاط يفوز).', 'Ask a player a riddle; a correct answer scores (first to 5 wins).')));
      box.appendChild(h('div', { class: 'row wrap' },
        h('button', { class: 'btn small', onclick: function () { if (scores['p' + scores.turn] < 5) { scores['p' + scores.turn]++; } scores.turn = scores.turn === 1 ? 2 : 1; save(); draw(); if (scores.p1 >= 5 || scores.p2 >= 5) toast(t('فاز لاعب!', 'A player won!')); } }, t('إجابة صحيحة — نقطة', 'Correct — score point')),
        h('button', { class: 'btn small ghost', onclick: function () { scores.turn = scores.turn === 1 ? 2 : 1; save(); draw(); } }, t('تبديل الدور', 'Switch turn')),
        h('button', { class: 'btn small ghost', onclick: function () { scores.p1 = 0; scores.p2 = 0; scores.turn = 1; save(); draw(); } }, t('نتيجة جديدة', 'Reset score'))));
      if (scores.p1 >= 5 || scores.p2 >= 5) box.appendChild(h('p', {}, t('الفائز: لاعب ', 'Winner: Player ') + (scores.p1 >= 5 ? 1 : 2)));
    }
    draw(); wrap.appendChild(box); return wrap;
  }
  function certificateWidget() {
    var wrap = h('div', {});
    var nameInput = h('input', { class: 'input small', value: S.notes.certName || W.meta.toAr, 'aria-label': t('الاسم على الشهادة', 'Name on certificate') });
    var cert = h('div', { class: 'certificate' });
    function draw() {
      var name = nameInput.value || W.meta.toAr;
      cert.innerHTML = '';
      cert.appendChild(h('div', { class: 'cert-seal', 'aria-hidden': 'true' }, '✦'));
      cert.appendChild(h('div', { class: 'cert-sig' }, W.meta.sig));
      cert.appendChild(h('h3', {}, t(W.specials.certificate.titleAr, W.specials.certificate.titleEn)));
      cert.appendChild(h('p', {}, t('تُمنح إلى: ', 'Awarded to: ') + name));
      cert.appendChild(h('p', { class: 'content' }, t(W.specials.certificate.ar, W.specials.certificate.en)));
      cert.appendChild(h('p', { class: 'muted small' }, t('النقاط: ', 'Points: ') + S.points + ' · ' + todayIso(S) + ' · Five Worlds'));
    }
    wrap.appendChild(h('div', { class: 'row wrap' }, nameInput, h('button', { class: 'btn small primary', onclick: function () { S.notes.certName = nameInput.value; save(); draw(); } }, t('تحديث الشهادة', 'Update certificate'))));
    draw(); wrap.appendChild(cert);
    wrap.appendChild(h('button', { class: 'btn small ghost', onclick: function () { if (global.print) global.print(); } }, t('طباعة', 'Print')));
    return wrap;
  }

  // ---------- GAMES ----------
  function openTextItem(type, id) {
    var it = getItem(type, id); if (!it) return; markSeen(type, id);
    var body = h('div', {}, h('h3', {}, t(it.titleAr, it.titleEn)), it.descAr ? h('p', { class: 'muted' }, t(it.descAr, it.descEn)) : null, h('div', { class: 'content', style: 'white-space:pre-line' }, t(it.ar, it.en)), h('p', { class: 'muted small' }, t('طريقة الاستخدام: ', 'How to use: ') + t(it.howAr, it.howEn)));
    if (type === 'challenges') {
      var done = !!S.done.challenge[id];
      body.appendChild(h('button', { class: 'btn' + (done ? '' : ' primary'), disabled: done ? 'disabled' : null, onclick: function () { if (S.done.challenge[id]) return; S.done.challenge[id] = 1; award(8); closeModal(); } }, done ? t('تم ✓', 'Done ✓') : t('أنجزت التحدي', 'Mark complete')));
    }
    openModal(t(it.titleAr, it.titleEn), body);
  }
  function openGame(id) {
    var it = getItem('games', id); if (!it) return; markSeen('games', id);
    var body = h('div', {}); var done = false;
    function win() { if (done) return; done = true; if (!S.done.game[id]) { S.done.game[id] = 1; S.points += 5; } var nw = checkAchievements(W, S); if (nw.length) toast(t('إنجاز جديد: ', 'New achievement: ') + t(nw[0].ar, nw[0].en)); save(); }
    body.appendChild(h('p', { class: 'content' }, t(it.descAr, it.descEn)));
    if (it.gtype === 'riddle') {
      body.appendChild(h('p', { class: 'content big' }, t(it.qAr, it.qEn)));
      var inp = h('input', { class: 'input', placeholder: t('اكتب الجواب…', 'Type your answer…'), 'aria-label': t('الجواب', 'Answer') });
      var fb = h('p', { class: 'feedback', role: 'status' });
      body.appendChild(inp); body.appendChild(h('div', { class: 'row wrap' }, h('button', { class: 'btn primary', onclick: function () { var v = norm(inp.value); if ((it.accept || []).indexOf(v) !== -1) { fb.textContent = t('إجابة صحيحة! ', 'Correct! ') + t(it.answerAr, it.answerEn); win(); } else fb.textContent = t('ليست الإجابة، جرّب مرة أخرى أو استخدم التلميح.', 'Not quite; try again or use the hint.'); } }, t('تحقق', 'Check')), h('button', { class: 'btn ghost', onclick: function () { fb.textContent = t('تلميح: ', 'Hint: ') + t(it.hintAr, it.hintEn); } }, t('تلميح', 'Hint')), h('button', { class: 'btn ghost', onclick: function () { fb.textContent = t('الجواب: ', 'Answer: ') + t(it.answerAr, it.answerEn); win(); } }, t('اكشف', 'Reveal'))));
      body.appendChild(fb);
    } else if (it.gtype === 'scramble') {
      body.appendChild(h('p', { class: 'content big', style: 'letter-spacing:.15em' }, it.scrambled));
      body.appendChild(h('p', { class: 'muted' }, t('تلميح: ', 'Hint: ') + t(it.hintAr, it.hintEn)));
      var inp2 = h('input', { class: 'input', placeholder: t('رتّب الحروف…', 'Unscramble…') }); var fb2 = h('p', { class: 'feedback' });
      body.appendChild(inp2); body.appendChild(h('button', { class: 'btn primary', onclick: function () { if (norm(inp2.value) === norm(it.answer)) { fb2.textContent = t('صحيح!', 'Correct!'); win(); } else fb2.textContent = t('جرّب مرة أخرى', 'Try again'); } }, t('تحقق', 'Check'))); body.appendChild(fb2);
    } else if (it.gtype === 'odd') {
      body.appendChild(h('p', { class: 'content big' }, t(it.qAr, it.qEn)));
      var opts = h('div', { class: 'options' }); var fb3 = h('p', { class: 'feedback' });
      it.options.forEach(function (o, k) { opts.appendChild(h('button', { class: 'opt', onclick: function (e) { if (opts.dataset.done) return; opts.dataset.done = '1'; var ok = k === it.answer; e.currentTarget.classList.add(ok ? 'good' : 'bad'); opts.querySelectorAll('.opt')[it.answer].classList.add('good'); fb3.textContent = t(it.explainAr, it.explainEn); if (ok) win(); save(); } }, t(o.ar, o.en))); });
      body.appendChild(opts); body.appendChild(fb3);
    } else if (it.gtype === 'match') {
      body.appendChild(h('p', { class: 'muted' }, t('اضغط عنوانًا ثم العبارة المطابقة.', 'Tap a title then its matching line.')));
      var pairs = it.pairs || []; var sel = null; var matched = 0; var titles = [], lines = [];
      pairs.forEach(function (p, idx) { titles.push({ idx: idx, text: t(p.tAr, p.tEn) }); lines.push({ idx: idx, text: t(p.sAr, p.sEn) }); });
      titles.sort(function (a, b) { return hashStr(a.text) > hashStr(b.text) ? 1 : -1; }); lines.sort(function (a, b) { return hashStr(a.text) < hashStr(b.text) ? 1 : -1; });
      var tcol = h('div', { class: 'match-col' }), lcol = h('div', { class: 'match-col' });
      function render() {
        tcol.innerHTML = ''; lcol.innerHTML = '';
        titles.forEach(function (p) { tcol.appendChild(h('button', { class: 'opt' + (p.done ? ' good' : '') + (sel === p.idx ? ' sel' : ''), disabled: p.done ? 'disabled' : null, onclick: function () { sel = p.idx; render(); } }, p.text)); });
        lines.forEach(function (p) { lcol.appendChild(h('button', { class: 'opt' + (p.done ? ' good' : ''), disabled: p.done ? 'disabled' : null, onclick: function () { if (sel == null) return; if (sel === p.idx) { p.done = true; titles.forEach(function (x) { if (x.idx === p.idx) x.done = true; }); matched++; if (matched === pairs.length) { toast(t('أحسنت!', 'Well done!')); win(); } } else toast(t('غير مطابق', 'Not a match')); sel = null; render(); } }, p.text)); });
      }
      render(); body.appendChild(h('div', { class: 'match-wrap' }, tcol, lcol));
    } else if (it.gtype === 'choice') {
      body.appendChild(h('p', { class: 'content big' }, t(it.qAr, it.qEn)));
      var row = h('div', { class: 'options' }); var out = h('p', { class: 'content' });
      it.options.forEach(function (o, k) { row.appendChild(h('button', { class: 'opt', onclick: function () { out.textContent = t(it.outcomes[k].ar, it.outcomes[k].en); win(); } }, t(o.ar, o.en))); });
      body.appendChild(row); body.appendChild(out);
    }
    body.appendChild(h('p', { class: 'muted small' }, t('طريقة الاستخدام: ', 'How to use: ') + t(it.howAr, it.howEn)));
    openModal(t(it.titleAr, it.titleEn), body, { wide: true });
  }

  views.games = function (main) {
    var st = { tab: 'challenges', page: 1, q: '', gtype: 'all' };
    var holder = h('div', {});
    function draw() {
      holder.innerHTML = '';
      var tabs = h('div', { class: 'tabs', role: 'tablist' });
      [['challenges', t('تحديات', 'Challenges') + ' (' + (W.content.challenges || []).length + ')'], ['games', t('ألعاب', 'Games') + ' (' + (W.content.games || []).length + ')']].forEach(function (x) { tabs.appendChild(h('button', { class: 'tab' + (st.tab === x[0] ? ' active' : ''), role: 'tab', 'aria-selected': st.tab === x[0], onclick: function () { st.tab = x[0]; st.page = 1; draw(); } }, x[1])); });
      holder.appendChild(tabs);
      holder.appendChild(h('div', { class: 'row wrap controls' }, h('input', { class: 'input', type: 'search', placeholder: t('ابحث…', 'Search…'), oninput: function (e) { st.q = e.target.value; st.page = 1; drawList(); } })));
      if (st.tab === 'games') {
        var gsel = h('select', { class: 'input small', 'aria-label': t('نوع اللعبة', 'Game type'), onchange: function (e) { st.gtype = e.target.value; st.page = 1; drawList(); } }, h('option', { value: 'all' }, t('كل الأنواع', 'All types')));
        [['riddle', t('ألغاز', 'Riddles')], ['scramble', t('رتّب الحروف', 'Unscramble')], ['odd', t('الكلمة الغريبة', 'Odd one out')], ['match', t('توصيل', 'Match')], ['choice', t('اختيارات', 'Choices')]].forEach(function (g) { var o = h('option', { value: g[0] }, g[1]); if (st.gtype === g[0]) o.selected = true; gsel.appendChild(o); });
        holder.appendChild(gsel);
      }
      var list = h('div', {}); holder.appendChild(list);
      function drawList() {
        var all = contentFor(st.tab); var q = norm(st.q);
        var arr = all.filter(function (it) { if (st.tab === 'games' && st.gtype !== 'all' && it.gtype !== st.gtype) return false; return !q || norm(it.titleAr + it.titleEn + it.ar + it.en).indexOf(q) !== -1; });
        var pages = Math.max(1, Math.ceil(arr.length / 24)); st.page = Math.min(st.page, pages);
        list.innerHTML = '';
        var g = h('div', { class: 'item-grid' });
        arr.slice((st.page - 1) * 24, st.page * 24).forEach(function (it) {
          var done = st.tab === 'challenges' ? S.done.challenge[it.id] : S.done.game[it.id];
          g.appendChild(h('article', { class: 'item-card' + (done ? ' seen' : '') }, h('div', { class: 'item-top' }, h('span', { class: 'badge soft' }, t(it.catAr, it.catEn)), h('span', { class: 'badge soft' }, '⏱ ' + (it.dur || 2)), done ? h('span', { class: 'badge' }, '✓') : null), h('h3', {}, t(it.titleAr, it.titleEn)), h('p', { class: 'muted small' }, t(it.descAr, it.descEn).slice(0, 100)), h('button', { class: 'btn small', onclick: function () { if (st.tab === 'challenges') openTextItem('challenges', it.id); else openGame(it.id); drawList(); } }, t('العب', 'Play'))));
        });
        list.appendChild(g);
        if (pages > 1) list.appendChild(h('div', { class: 'pager' }, h('button', { class: 'btn small ghost', disabled: st.page <= 1 ? 'disabled' : null, onclick: function () { st.page--; drawList(); } }, '‹'), h('span', { class: 'muted' }, st.page + ' / ' + pages), h('button', { class: 'btn small ghost', disabled: st.page >= pages ? 'disabled' : null, onclick: function () { st.page++; drawList(); } }, '›')));
      }
      drawList();
    }
    draw();
    main.appendChild(section('games-main', t(W.areas.games.ar, W.areas.games.en), holder));
    // Challenge Arena
    main.appendChild(section('arena', t('ساحة التحديات', 'Challenge Arena'), challengeArena()));
    // Luck wheel
    main.appendChild(section('wheel', t('عجلة الحظ', 'Luck Wheel'), wheelWidget()));
    // numbers 1-31
    main.appendChild(section('numbers', t('لعبة الأرقام ١–٣١', 'Numbers game 1–31'), numbersWidget()));
    // 7 day challenge
    main.appendChild(section('sevenday', t('تحدي السبعة أيام', '7-Day Challenge'), sevenDayWidget()));
  };
  function challengeArena() {
    var wrap = h('div', {});
    var today = todayIso(S); var chs = W.content.challenges || [];
    var d = chs[parseInt(hashStr(today + W.meta.id).slice(0, 6), 16) % chs.length];
    var wk = chs[parseInt(hashStr('w' + today.slice(0, 7) + W.meta.id).slice(0, 6), 16) % chs.length];
    [['daily', t('تحدي اليوم', 'Daily challenge'), d], ['weekly', t('تحدي الأسبوع', 'Weekly challenge'), wk]].forEach(function (x) {
      var key = x[0] + ':' + today.slice(0, x[0] === 'daily' ? 10 : 7);
      wrap.appendChild(h('div', { class: 'mission' }, h('h4', {}, x[1]), h('p', { class: 'content' }, t(x[2].titleAr, x[2].titleEn) + ' — ' + t(x[2].ar, x[2].en)), h('button', { class: 'btn small' + (S.missionDone[key] ? '' : ' primary'), disabled: S.missionDone[key] ? 'disabled' : null, onclick: function () { if (S.missionDone[key]) return; S.missionDone[key] = 1; award(10); renderArea('games'); } }, S.missionDone[key] ? t('تم ✓', 'Done ✓') : t('أنجزت', 'Done'))));
    });
    return wrap;
  }
  function wheelWidget() {
    var wrap = h('div', {});
    var out = h('div', { class: 'content' });
    var wheel = h('div', { class: 'wheel' + (S.reducedMotion ? '' : ' spin') , 'aria-hidden': 'true' }, h('span', {}, '✦'));
    wrap.appendChild(wheel); wrap.appendChild(out);
    wrap.appendChild(h('button', { class: 'btn primary', onclick: function () { S.wheelSpins++; var w = W.specials.wheel[S.wheelSpins % W.specials.wheel.length]; out.textContent = t(w.labelAr, w.labelEn) + ' — ' + t(w.ar, w.en); award(2); } }, t('أدر العجلة', 'Spin the wheel')));
    return wrap;
  }
  function numbersWidget() {
    var wrap = h('div', {}); var out = h('div', { class: 'content' });
    var grid = h('div', { class: 'num-grid' });
    for (var n = 1; n <= 31; n++) (function (n) {
      grid.appendChild(h('button', { class: 'num-btn' + (S.numbers[n] ? ' seen' : ''), onclick: function () { S.numbers[n] = 1; out.textContent = t('رقم ', 'Number ') + n + ': ' + L2(W.specials.numbers[n - 1]); save(); } }, String(n)));
    })(n);
    wrap.appendChild(grid); wrap.appendChild(out); return wrap;
  }
  function sevenDayWidget() {
    var wrap = h('div', {});
    (W.specials.sevenDay || []).forEach(function (d) {
      var done = !!S.sevenDay[d.id];
      wrap.appendChild(h('div', { class: 'mission' }, h('h4', {}, t(d.titleAr, d.titleEn)), h('p', {}, t(d.ar, d.en)), h('button', { class: 'btn small' + (done ? '' : ' primary'), disabled: done ? 'disabled' : null, onclick: function () { S.sevenDay[d.id] = 1; award(5); renderArea('games'); } }, done ? t('تم ✓', 'Done ✓') : t('أنجزت', 'Done'))));
    });
    return wrap;
  }

  // ---------- LAB ----------
  views.lab = function (main) {
    // activities
    var st = { period: 'all', page: 1, q: '' };
    var holder = h('div', {});
    function draw() {
      holder.innerHTML = '';
      var tabs = h('div', { class: 'tabs', role: 'tablist' });
      [['all', t('الكل', 'All')], ['weekly', t('أسبوعي', 'Weekly')], ['monthly', t('شهري', 'Monthly')], ['daily', t('يومي', 'Daily')]].forEach(function (x) { tabs.appendChild(h('button', { class: 'tab' + (st.period === x[0] ? ' active' : ''), role: 'tab', 'aria-selected': st.period === x[0], onclick: function () { st.period = x[0]; st.page = 1; draw(); } }, x[1])); });
      holder.appendChild(tabs);
      var all = contentFor('activities'); var q = norm(st.q);
      var arr = all.filter(function (it) { return (st.period === 'all' || it.period === st.period) && (!q || norm(it.titleAr + it.titleEn + it.ar + it.en).indexOf(q) !== -1); });
      holder.appendChild(h('div', { class: 'row wrap controls' }, h('input', { class: 'input', type: 'search', placeholder: t('ابحث في الأنشطة (185)', 'Search activities (185)'), oninput: function (e) { st.q = e.target.value; st.page = 1; drawList(); } })));
      var list = h('div', {}); holder.appendChild(list);
      function drawList() {
        var pages = Math.max(1, Math.ceil(arr.length / 24)); st.page = Math.min(st.page, pages);
        list.innerHTML = '';
        var g = h('div', { class: 'item-grid' });
        arr.slice((st.page - 1) * 24, st.page * 24).forEach(function (it) {
          var done = !!S.done.activity[it.id];
          g.appendChild(h('article', { class: 'item-card' + (done ? ' seen' : '') }, h('div', { class: 'item-top' }, h('span', { class: 'badge soft' }, t(it.catAr, it.catEn)), h('span', { class: 'badge soft' }, it.date || '')), h('h3', {}, t(it.titleAr, it.titleEn)), h('p', { class: 'content small' }, t(it.ar, it.en)), h('button', { class: 'btn small' + (done ? '' : ' primary'), disabled: done ? 'disabled' : null, onclick: function () { if (!S.done.activity[it.id]) { S.done.activity[it.id] = 1; award(4); } drawList(); } }, done ? t('تم ✓', 'Done ✓') : t('أنجزت', 'Mark done'))));
        });
        list.appendChild(g);
        if (pages > 1) list.appendChild(h('div', { class: 'pager' }, h('button', { class: 'btn small ghost', disabled: st.page <= 1 ? 'disabled' : null, onclick: function () { st.page--; drawList(); } }, '‹'), h('span', { class: 'muted' }, st.page + ' / ' + pages), h('button', { class: 'btn small ghost', disabled: st.page >= pages ? 'disabled' : null, onclick: function () { st.page++; drawList(); } }, '›')));
      }
      drawList();
    }
    draw();
    main.appendChild(section('activities', t('الأنشطة الأسبوعية والشهرية', 'Weekly & monthly activities'), holder));
    main.appendChild(section('giftfactory', t('مصنع الهدايا الرقمية', 'Digital Gift Factory'), giftFactory()));
    main.appendChild(section('storystudio', t('محرك الحكايات (قواعد محلية)', 'Story Studio (local rules)'), storyStudioWidget()));
    main.appendChild(section('journal', t('دفتر اليوميات', 'Personal Journal'), journalWidget()));
    main.appendChild(section('wishwell', t('بئر الأمنيات', 'Wish Well'), wishWellWidget()));
    main.appendChild(section('pickone', t('اختر رسالة', 'Pick-one wish'), pickOneWidget()));
    main.appendChild(section('apology', t('مساحة الاعتذار والتقدير', 'Apology & appreciation space'), apologyWidget()));
    main.appendChild(section('support', t('دعم الأيام الصعبة', 'Hard-day support'), supportWidget()));
  };

  function giftFactory() {
    var wrap = h('div', {}); var preview = h('div', { class: 'gift-preview' });
    var typeSel = h('select', { class: 'input small' }, h('option', { value: 'card' }, t('بطاقة', 'Card')), h('option', { value: 'letter' }, t('رسالة', 'Letter')), h('option', { value: 'postcard' }, t('بطاقة بريدية', 'Postcard')), h('option', { value: 'certificate' }, t('شهادة تقدير', 'Certificate')));
    var toInp = h('input', { class: 'input small', placeholder: t('إلى من؟', 'To whom?'), value: W.meta.toAr });
    var msg = h('textarea', { class: 'input area', rows: '3', placeholder: t('اكتب رسالتك…', 'Write your message…'), value: L2(W.specials.gifts[0]) });
    var styleSel = h('select', { class: 'input small' }, h('option', { value: 'gold' }, t('ذهبي', 'Gold')), h('option', { value: 'rose' }, t('وردي', 'Rose')), h('option', { value: 'sage' }, t('أخضر', 'Sage')));
    var current = null;
    function buildSVG() {
      var tVal = typeSel.value || 'card'; var sVal = styleSel.value || 'gold';
      var title = S.lang === 'en' ? ({ card: 'A card for you', letter: 'A letter for you', postcard: 'A postcard', certificate: 'Certificate of appreciation' }[tVal] || 'A card for you') : ({ card: 'بطاقة لك', letter: 'رسالة لك', postcard: 'بطاقة بريدية', certificate: 'شهادة تقدير' }[tVal] || 'بطاقة لك');
      var colors = { gold: ['#2a1d0e', '#d6b36b'], rose: ['#3b1425', '#e8a9b8'], sage: ['#244a3d', '#fff9ef'] }[sVal] || ['#2a1d0e', '#d6b36b'];
      var lines = (msg.value || '').slice(0, 260).match(/.{1,34}(\s|$)/g) || [''];
      var tspans = lines.slice(0, 6).map(function (l, i) { return '<tspan x="210" dy="' + (i ? 26 : 0) + '">' + esc(l.trim()) + '</tspan>'; }).join('');
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" width="420" height="300" role="img" aria-label="' + esc(title) + '">' +
        '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + colors[0] + '"/><stop offset="1" stop-color="' + colors[0] + '" stop-opacity=".75"/></linearGradient></defs>' +
        '<rect width="420" height="300" rx="18" fill="url(#g)"/><rect x="12" y="12" width="396" height="276" rx="12" fill="none" stroke="' + colors[1] + '" stroke-width="2"/>' +
        '<circle cx="210" cy="62" r="26" fill="none" stroke="' + colors[1] + '" stroke-width="2"/><text x="210" y="70" text-anchor="middle" font-size="22" fill="' + colors[1] + '">✦</text>' +
        '<text x="210" y="118" text-anchor="middle" font-size="19" font-family="serif" fill="' + colors[1] + '">' + esc(title) + '</text>' +
        '<text x="210" y="146" text-anchor="middle" font-size="13" fill="' + colors[1] + '" opacity=".85">' + esc(toInp.value) + '</text>' +
        '<text x="210" y="182" text-anchor="middle" font-size="13" font-family="serif" fill="#fff" opacity=".92">' + tspans + '</text>' +
        '<text x="210" y="272" text-anchor="middle" font-size="11" fill="' + colors[1] + '">' + esc(W.meta.sig) + ' · Five Worlds</text></svg>';
      return svg;
    }
    function render() {
      current = { id: 'gift-' + Date.now(), type: typeSel.value, to: toInp.value, msg: msg.value, style: styleSel.value };
      preview.innerHTML = current ? buildSVG() : '';
    }
    [typeSel, toInp, styleSel, msg].forEach(function (el) { el.addEventListener('input', render); el.addEventListener('change', render); });
    var actions = h('div', { class: 'row wrap' });
    actions.appendChild(h('button', { class: 'btn small primary', onclick: function () { render(); if (!S.gifts.some(function (g) { return g.type === current.type && g.msg === current.msg && g.to === current.to; })) { S.gifts.push({ id: current.id, type: current.type, to: current.to, msg: current.msg, style: current.style, at: Date.now() }); S.points += 3; } save(); toast(t('تم حفظ الهدية', 'Gift saved')); } }, t('حفظ في هداياي', 'Save to my gifts')));
    actions.appendChild(h('button', { class: 'btn small ghost', onclick: function () { copyText(preview.textContent || ''); } }, t('نسخ النص', 'Copy text')));
    actions.appendChild(h('button', { class: 'btn small ghost', onclick: function () {
      var svg = buildSVG(); var blob = new Blob([svg], { type: 'image/svg+xml' }); var url = URL.createObjectURL(blob); var a = h('a', { href: url, download: 'fiveworlds-gift.svg' }); document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    } }, t('تنزيل SVG', 'Download SVG')));
    actions.appendChild(h('button', { class: 'btn small ghost', onclick: function () { if (navigator.share) { navigator.share({ title: 'Five Worlds', text: (msg.value || '') + ' — ' + W.meta.sig }).catch(function () {}); } else { copyText((msg.value || '') + ' — ' + W.meta.sig); } } }, t('مشاركة', 'Share')));
    wrap.appendChild(h('div', { class: 'form-grid' }, typeSel, toInp, styleSel));
    wrap.appendChild(msg); wrap.appendChild(actions); wrap.appendChild(preview);
    if (preview) render();
    if (S.gifts.length) {
      var saved = h('div', { class: 'gift-list' });
      S.gifts.slice(-6).reverse().forEach(function (g) { saved.appendChild(h('div', { class: 'mini-card' }, h('strong', {}, g.type + ' → ' + g.to), h('span', { class: 'muted small' }, (g.msg || '').slice(0, 70)))); });
      wrap.appendChild(saved);
    }
    return wrap;
  }
  function storyStudioWidget() {
    var wrap = h('div', {});
    wrap.appendChild(h('p', { class: 'muted small' }, t('محرك حكايات محلي بالقواعد (بدون ذكاء اصطناعي توليدي وبدون إنترنت).', 'A local rules-based story engine (not generative AI, no internet).')));
    var ss = W.storyStudio || {};
    var heroSel = h('select', { class: 'input small' }, (ss.heroes || [[W.meta.toAr, W.meta.toEn]]).map(function (x) { return h('option', { value: x[1], 'data-ar': x[0] }, t(x[0], x[1])); }));
    var placeSel = h('select', { class: 'input small' }, (ss.places || [['مكان هادئ', 'A quiet place']]).map(function (x) { return h('option', { value: x[1], 'data-ar': x[0] }, t(x[0], x[1])); }));
    var themeSel = h('select', { class: 'input small' }, (ss.themes || [['حلم صغير', 'A small dream']]).map(function (x) { return h('option', { value: x[1], 'data-ar': x[0] }, t(x[0], x[1])); }));
    var out = h('div', { class: 'story-out content', style: 'white-space:pre-line' });
    var last = null;
    function gen() {
      var valOf = function (sel, fallback) { return sel.value || (sel.children[0] && (sel.children[0].value || sel.children[0].textContent)) || fallback; };
      var heroVal = valOf(heroSel, W.meta.toEn), placeVal = valOf(placeSel, 'quiet place'), themeVal = valOf(themeSel, 'a small dream');
      var opts = { hero: heroVal, heroEn: heroVal, place: placeVal, placeEn: placeVal, theme: themeVal, themeEn: themeVal };
      last = FW.storyEngine(W, opts); out.textContent = last.titleAr + '\n\n' + t(last.ar, last.en);
    }
    wrap.appendChild(h('div', { class: 'form-grid' }, heroSel, placeSel, themeSel));
    var row = h('div', { class: 'row wrap' }, h('button', { class: 'btn small primary', onclick: gen }, t('أنشئ حكاية', 'Create story')), h('button', { class: 'btn small', onclick: function () { if (!last) gen(); S.storiesSaved.push({ id: 'story-' + Date.now(), titleAr: last.titleAr, titleEn: last.titleEn, ar: last.ar, en: last.en }); award(5); toast(t('حُفظت الحكاية', 'Story saved')); } }, t('احفظ', 'Save')), h('button', { class: 'btn small ghost', onclick: function () { if (last) copyText(t(last.ar, last.en)); } }, t('نسخ', 'Copy')));
    wrap.appendChild(row); wrap.appendChild(out);
    if (S.storiesSaved.length) {
      var list = h('div', { class: 'gift-list' });
      S.storiesSaved.slice(-5).reverse().forEach(function (st) { list.appendChild(h('div', { class: 'mini-card' }, h('strong', {}, t(st.titleAr, st.titleEn)), h('span', { class: 'muted small' }, t(st.ar, st.en).slice(0, 80)))); });
      wrap.appendChild(list);
    }
    return wrap;
  }
  function journalWidget() {
    var wrap = h('div', {});
    var ta = h('textarea', { class: 'input area', rows: '5', value: S.journal || '', placeholder: t('اكتب يومك…', 'Write about your day…') });
    wrap.appendChild(ta);
    wrap.appendChild(h('div', { class: 'row wrap' }, h('button', { class: 'btn small primary', onclick: function () { S.journal = ta.value; S.journalAt = Date.now(); save(); toast(t('تم الحفظ تلقائيًا', 'Autosaved')); } }, t('حفظ', 'Save')), h('span', { class: 'muted small' }, t('يُحفظ محليًا على جهازك فقط.', 'Saved locally on your device only.'))));
    ta.addEventListener('input', function () { clearTimeout(wrap._t); wrap._t = setTimeout(function () { S.journal = ta.value; save(); }, 800); });
    return wrap;
  }
  function wishWellWidget() {
    var wrap = h('div', {});
    var inp = h('input', { class: 'input', placeholder: t('اكتب أمنية جديدة…', 'Write a new wish…'), 'aria-label': t('أمنية جديدة', 'New wish') });
    wrap.appendChild(h('div', { class: 'row wrap' }, inp, h('button', { class: 'btn small primary', onclick: function () { var v = inp.value.trim(); if (!v) return; S.wishes.push({ text: v, at: Date.now(), done: false }); inp.value = ''; award(2); renderArea('lab'); } }, t('ارمِ الأمنية', 'Throw wish'))));
    var pre = W.specials.wishes || [];
    var btn = h('button', { class: 'btn small ghost', onclick: function () { var w = pre[Math.floor(Math.random() * pre.length)]; openModal(t('أمنية من البئر', 'A wish from the well'), h('p', { class: 'content' }, L2(w))); } }, t('أمنية عشوائية من البئر', 'Random wish from the well'));
    wrap.appendChild(btn);
    S.wishes.forEach(function (w, i) { wrap.appendChild(h('div', { class: 'mission' }, h('p', {}, w.text), h('button', { class: 'btn small ghost', onclick: function () { S.wishes[i].done = !S.wishes[i].done; save(); renderArea('lab'); } }, w.done ? t('تحققت ✓', 'Fulfilled ✓') : t('لم تتحقق بعد', 'Not yet')))); });
    return wrap;
  }
  function pickOneWidget() {
    var wrap = h('div', {});
    var p = W.specials.pickOne[Math.floor(Math.random() * W.specials.pickOne.length)]; var out = h('div', { class: 'content' });
    wrap.appendChild(h('p', {}, t(p.qAr, p.qEn)));
    wrap.appendChild(h('div', { class: 'row wrap' }, h('button', { class: 'btn small', onclick: function () { out.textContent = t(p.aAr, p.aEn); } }, t(p.labelA, p.labelAEn)), h('button', { class: 'btn small', onclick: function () { out.textContent = t(p.bAr, p.bEn); } }, t(p.labelB, p.labelBEn))));
    wrap.appendChild(out); return wrap;
  }
  function apologyWidget() {
    var wrap = h('div', {});
    var pre = W.specials.apologies || [];
    wrap.appendChild(h('p', { class: 'muted small' }, t('اقتراحات: ', 'Prompts: ') + pre.slice(0, 3).map(function (a) { return L2(a); }).join(' · ')));
    var ta = h('textarea', { class: 'input area', rows: '3', placeholder: t('رسالة اعتذار أو تقدير…', 'A message of apology or appreciation…'), value: S.apology || '' });
    wrap.appendChild(ta);
    wrap.appendChild(h('button', { class: 'btn small primary', onclick: function () { S.apology = ta.value; save(); toast(t('تم الحفظ', 'Saved')); } }, t('احفظ', 'Save')));
    return wrap;
  }
  function supportWidget() {
    var wrap = h('div', {});
    var out = h('div', { class: 'content' });
    wrap.appendChild(h('button', { class: 'btn primary', onclick: function () { var s = W.specials.support[Math.floor(Math.random() * W.specials.support.length)]; out.textContent = L2(s); } }, t('أنا بحاجة إلى كلمة', 'I need a word')));
    wrap.appendChild(out); return wrap;
  }

  // ---------- STORY ----------
  views.story = function (main) {
    main.appendChild(section('film', t('فيلم قصير متحرك', 'Short animated film'), filmWidget()));
    main.appendChild(section('cinema', t('المشاهد السينمائية', 'Cinematic scenes'), cinemaWidget()));
    main.appendChild(section('kingdom', t(W.meta.id === 'kenooz' ? 'المملكة الرقمية' : 'المملكة الرقمية', 'Digital Kingdom'), kingdomWidget()));
    main.appendChild(section('timemachine', t('آلة الزمن — خط زمني', 'Memory Time Machine — timeline'), timeMachineWidget()));
  };
  function filmWidget() {
    var wrap = h('div', {});
    var film = W.specials.film; var idx = 0; var playing = false; var timer = null;
    var stage = h('div', { class: 'film-stage' + (S.reducedMotion ? ' static' : '') }, h('div', { class: 'film-sun' }), h('div', { class: 'film-hill h1' }), h('div', { class: 'film-hill h2' }), h('div', { class: 'film-cap' }));
    var cap = stage.querySelector('.film-cap');
    function show() { cap.textContent = film.titleAr + ' — ' + t(film.scenes[idx].ar, film.scenes[idx].en); }
    function tick() { if (!playing) return; idx = (idx + 1) % film.scenes.length; show(); }
    show();
    wrap.appendChild(h('h4', {}, t(film.titleAr, film.titleEn))); wrap.appendChild(stage);
    wrap.appendChild(h('div', { class: 'row wrap' }, h('button', { class: 'btn small primary', onclick: function (e) { playing = !playing; e.currentTarget.textContent = playing ? t('إيقاف', 'Pause') : t('تشغيل', 'Play'); if (playing) { timer = setInterval(tick, S.reducedMotion ? 6000 : 3000); } else clearInterval(timer); } }, t('تشغيل', 'Play')), h('button', { class: 'btn small ghost', onclick: function () { playing = false; idx = 0; show(); } }, t('من البداية', 'Restart')), h('span', { class: 'muted small' }, t('حركة SVG/CSS فقط — بلا صور.', 'SVG/CSS motion only — no images.'))));
    return wrap;
  }
  function cinemaWidget() {
    var wrap = h('div', {});
    var all = contentFor('cinematic'); var st = { page: 1, type: 'all', q: '' };
    var holder = h('div', {});
    var ctrl = h('div', { class: 'row wrap controls' });
    ctrl.appendChild(h('select', { class: 'input small', 'aria-label': t('النوع', 'Kind'), onchange: function (e) { st.type = e.target.value; st.page = 1; draw(); } }, h('option', { value: 'all' }, t('الكل', 'All')), h('option', { value: 'scene' }, t('مشاهد', 'Scenes')), h('option', { value: 'interactive' }, t('تفاعلي', 'Interactive')), h('option', { value: 'card' }, t('بطاقات', 'Cards')), h('option', { value: 'monologue' }, t('مناجاة', 'Monologue'))));
    ctrl.appendChild(h('input', { class: 'input', type: 'search', placeholder: t('ابحث…', 'Search…'), oninput: function (e) { st.q = e.target.value; st.page = 1; drawList(); } }));
    var list = h('div', {}); holder.appendChild(ctrl); holder.appendChild(list);
    function draw() { st.page = 1; drawList(); }
    function drawList() {
      var q = norm(st.q); var arr = all.filter(function (it) { return (st.type === 'all' || it.ctype === st.type) && (!q || norm(it.titleAr + it.titleEn + it.ar + it.en).indexOf(q) !== -1); });
      var pages = Math.max(1, Math.ceil(arr.length / 24)); st.page = Math.min(st.page, pages);
      list.innerHTML = '';
      var g = h('div', { class: 'item-grid' });
      arr.slice((st.page - 1) * 24, st.page * 24).forEach(function (it) {
        g.appendChild(h('article', { class: 'item-card' + (S.seen['cinematic:' + it.id] ? ' seen' : '') }, h('div', { class: 'item-top' }, h('span', { class: 'badge soft' }, t(it.catAr, it.catEn)), h('span', { class: 'badge soft' }, '⏱ ' + (it.dur || 3))), h('h3', {}, t(it.titleAr, it.titleEn)), h('p', { class: 'muted small' }, t(it.descAr, it.descEn).slice(0, 90)), h('button', { class: 'btn small', onclick: function () { openCinematic(it.id); drawList(); } }, t('افتح', 'Open'))));
      });
      list.appendChild(g);
      if (pages > 1) list.appendChild(h('div', { class: 'pager' }, h('button', { class: 'btn small ghost', disabled: st.page <= 1 ? 'disabled' : null, onclick: function () { st.page--; drawList(); } }, '‹'), h('span', { class: 'muted' }, st.page + ' / ' + pages), h('button', { class: 'btn small ghost', disabled: st.page >= pages ? 'disabled' : null, onclick: function () { st.page++; drawList(); } }, '›')));
    }
    draw();
    wrap.appendChild(holder); return wrap;
  }
  function openCinematic(id) {
    var it = getItem('cinematic', id); if (!it) return; markSeen('cinematic', id);
    var body = h('div', {});
    if (it.ctype === 'scene' && it.beats) {
      var i = 0; var st = h('div', { class: 'scene-stage' }); var next = h('button', { class: 'btn small primary' }, t('التالي', 'Next'));
      function draw() { st.textContent = t(it.beats[i].ar, it.beats[i].en); next.textContent = i < it.beats.length - 1 ? t('التالي', 'Next') : t('إعادة', 'Replay'); }
      next.addEventListener('click', function () { i = (i + 1) % it.beats.length; draw(); });
      draw(); body.appendChild(st); body.appendChild(next);
    } else if (it.ctype === 'interactive') {
      body.appendChild(h('p', { class: 'content big' }, t(it.qAr, it.qEn)));
      var row = h('div', { class: 'options' }); var out = h('p', { class: 'content' });
      it.options.forEach(function (o, k) { row.appendChild(h('button', { class: 'opt', onclick: function () { out.textContent = t(it.outcomes[k].ar, it.outcomes[k].en); } }, t(o.ar, o.en))); });
      body.appendChild(row); body.appendChild(out);
    } else {
      body.appendChild(h('div', { class: 'content big', style: 'white-space:pre-line' }, t(it.ar, it.en)));
    }
    body.appendChild(h('p', { class: 'muted small' }, t('طريقة الاستخدام: ', 'How to use: ') + t(it.howAr, it.howEn)));
    openModal(t(it.titleAr, it.titleEn), body, { wide: true });
  }
  function kingdomWidget() {
    var wrap = h('div', {});
    var lvl = Math.min(5, Math.floor((S.points || 0) / 100) + (S.areasVisited ? 0 : 0));
    var palace = h('div', { class: 'kingdom lvl' + lvl, 'aria-hidden': 'true' }, h('div', { class: 'k-sky' }), h('div', { class: 'k-tower t1' }), h('div', { class: 'k-tower t2' }), h('div', { class: 'k-tower t3' }), h('div', { class: 'k-base' }));
    wrap.appendChild(palace);
    wrap.appendChild(h('p', {}, t('مملكتك الرقمية تنمو مع نقاطك. المستوى: ', 'Your digital kingdom grows with points. Level: ') + lvl + ' / 5 — ' + S.points + ' ' + t('نقطة', 'points')));
    wrap.appendChild(h('p', { class: 'muted small' }, t('المستوى التالي عند ', 'Next level at ') + ((lvl + 1) * 100) + ' ' + t('نقطة', 'points')));
    // Infinity Tree here too via garden
    return wrap;
  }
  function timeMachineWidget() {
    var wrap = h('div', {});
    wrap.appendChild(h('p', { class: 'muted small' }, t('ذكريات حقيقية تكتبها أنت — لا نختلق أي ذكرى. القصص من المحتوى موسومة بوضوح «قصة/خيال».', 'Real memories you write — we invent none. Content stories are clearly marked “story/fiction”.')));
    var dateInp = h('input', { class: 'input small', type: 'date', 'aria-label': t('تاريخ الذكرى', 'Memory date') });
    var txt = h('input', { class: 'input', placeholder: t('اكتب ذكرى حقيقية…', 'Write a real memory…') });
    wrap.appendChild(h('div', { class: 'row wrap' }, dateInp, txt, h('button', { class: 'btn small primary', onclick: function () {
      if (!txt.value.trim()) return;
      S.realMemories.push({ date: dateInp.value || todayIso(S), text: txt.value.trim(), at: Date.now() }); txt.value = ''; award(3); renderArea('story');
    } }, t('أضف ذكرى حقيقية', 'Add real memory'))));
    var tl = h('div', { class: 'timeline' });
    S.realMemories.slice().sort(function (a, b) { return cmpDate(a.date, b.date); }).forEach(function (m) { tl.appendChild(h('div', { class: 'tl-item real' }, h('span', { class: 'badge' }, m.date), h('p', {}, m.text), h('span', { class: 'muted small' }, t('ذكرى حقيقية (كتبتها أنت)', 'Real memory (written by you)')))); });
    (W.content.stories || []).slice(0, 10).forEach(function (st) { tl.appendChild(h('div', { class: 'tl-item story' }, h('span', { class: 'badge soft' }, t('قصة/خيال', 'Story/fiction')), h('p', {}, t(st.titleAr, st.titleEn)), h('button', { class: 'btn small ghost', onclick: function () { itemViewer('stories', st.id); } }, t('اقرأ', 'Read')))); });
    wrap.appendChild(tl); return wrap;
  }

  // ---------- GARDEN ----------
  views.garden = function (main) {
    main.appendChild(section('ach', t('متحف الأوسمة', 'Achievement Museum'), achievementsWidget()));
    main.appendChild(section('mood', t('حديقة المزاج', 'Mood Garden'), moodWidget()));
    main.appendChild(section('wish-tree', t('شجرة الأمنيات', 'Wish Tree'), wishTreeWidget()));
    main.appendChild(section('sky', t('سماء النجوم', 'Starry Sky'), starryWidget()));
    main.appendChild(section('duas', t('١٢ دعاء/أمنية', '12 Prayers / Wishes'), duasWidget()));
    main.appendChild(section('never', t('أشياء لم تُقَل', 'Things never said'), neverWidget()));
    main.appendChild(section('universe-key', t('مفتاح العالم', 'The World Key'), keyWidget()));
  };
  function achievementsWidget() {
    var wrap = h('div', { class: 'ach-grid' });
    achDefs(W, S).forEach(function (d) { var got = !!S.ach[d.id]; wrap.appendChild(h('div', { class: 'ach-card' + (got ? ' got' : '') }, h('div', { class: 'ach-icon' }, got ? '★' : '☆'), h('strong', {}, t(d.ar, d.en)), h('span', { class: 'muted small' }, t(d.descAr, d.descEn)), got ? h('span', { class: 'badge' }, t('حصلت عليه', 'Earned')) : h('span', { class: 'badge soft' }, t('لم يُفتح', 'Locked')))); });
    return wrap;
  }
  function moodWidget() {
    var wrap = h('div', {});
    var moods = [['😊', 'سعيد', 'Happy'], ['😌', 'هادئ', 'Calm'], ['😔', 'حزين', 'Sad'], ['😴', 'متعب', 'Tired'], ['🤔', 'مفكر', 'Thoughtful']];
    var row = h('div', { class: 'row wrap' });
    moods.forEach(function (m) { row.appendChild(h('button', { class: 'btn small ghost', onclick: function () { S.moodLog.push({ mood: m[1], at: todayIso(S) }); award(2); renderArea('garden'); } }, m[0] + ' ' + t(m[1], m[2]))); });
    wrap.appendChild(row);
    var garden = h('div', { class: 'mood-garden', 'aria-hidden': 'true' });
    S.moodLog.slice(-12).forEach(function (m, i) { garden.appendChild(h('span', { class: 'flower f' + (i % 4) }, '✿')); });
    wrap.appendChild(garden);
    wrap.appendChild(h('p', { class: 'muted small' }, t('سجّلت مزاجك ', 'Mood entries: ') + S.moodLog.length));
    return wrap;
  }
  function wishTreeWidget() {
    var wrap = h('div', {});
    var inp = h('input', { class: 'input', placeholder: t('أضف أمنية إلى الشجرة…', 'Add a wish to the tree…') });
    wrap.appendChild(h('div', { class: 'row wrap' }, inp, h('button', { class: 'btn small primary', onclick: function () { if (!inp.value.trim()) return; S.treeWishes.push({ text: inp.value.trim(), at: Date.now() }); inp.value = ''; award(3); renderArea('garden'); } }, t('علّق الأمنية', 'Hang wish'))));
    var tree = h('div', { class: 'wish-tree', 'aria-hidden': 'true' }, h('div', { class: 'tree-crown' }), h('div', { class: 'tree-trunk' }));
    var crown = tree.querySelector('.tree-crown');
    S.treeWishes.slice(0, 30).forEach(function (w, i) { crown.appendChild(h('span', { class: 'leaf', style: 'left:' + ((i * 23) % 80 + 8) + '%;top:' + ((i * 17) % 60 + 10) + '%;' }, '✦')); });
    wrap.appendChild(tree);
    S.treeWishes.slice().reverse().forEach(function (w, i) { wrap.appendChild(h('p', { class: 'wish-line' }, '✦ ' + w.text)); });
    return wrap;
  }
  function starryWidget() {
    var wrap = h('div', {}); var out = h('div', { class: 'content' });
    var sky = h('div', { class: 'starry-sky', role: 'group', 'aria-label': t('سماء النجوم', 'Starry sky') });
    (W.specials.stars || []).forEach(function (st, i) {
      var seen = !!S.starsSeen[st.id];
      sky.appendChild(h('button', { class: 'sky-star' + (seen ? ' seen' : ''), style: 'left:' + ((i * 37 + 3) % 94) + '%;top:' + ((i * 53 + 5) % 86) + '%;', 'aria-label': t('نجمة: ', 'Star: ') + t(st.nameAr, st.nameEn), title: t(st.nameAr, st.nameEn), onclick: function () { S.starsSeen[st.id] = 1; out.textContent = t(st.nameAr, st.nameEn) + ': ' + L2(st); save(); this.classList.add('seen'); } }, '✦'));
    });
    wrap.appendChild(sky); wrap.appendChild(out);
    wrap.appendChild(h('button', { class: 'btn small ghost', onclick: function () { var st = W.specials.stars[Math.floor(Math.random() * W.specials.stars.length)]; S.starsSeen[st.id] = 1; out.textContent = t(st.nameAr, st.nameEn) + ': ' + L2(st); save(); } }, t('نجمة عشوائية', 'Random star')));
    return wrap;
  }
  function duasWidget() {
    var wrap = h('div', { class: 'card-grid' });
    (W.specials.duas || []).forEach(function (d) { wrap.appendChild(h('button', { class: 'mini-card', onclick: function () { openModal(t(d.titleAr, d.titleEn), h('p', { class: 'content' }, L2(d))); } }, h('span', { class: 'mini-icon' }, '✦'), h('strong', {}, t(d.titleAr, d.titleEn)), h('span', { class: 'muted small' }, L2(d).slice(0, 50) + '…'))); });
    return wrap;
  }
  function neverWidget() {
    var wrap = h('div', { class: 'card-grid' });
    (W.specials.neverSaid || []).forEach(function (n, i) { wrap.appendChild(h('button', { class: 'mini-card', onclick: function () { openModal(t('شيء لم يُقَل', 'Something never said'), h('p', { class: 'content' }, L2(n))); } }, h('span', { class: 'mini-icon' }, '✧'), h('span', { class: 'muted small' }, t('همسة ', 'Whisper ') + (i + 1)))); });
    return wrap;
  }
  function keyWidget() {
    var wrap = h('div', {});
    var lg = W.legend || {}; var keyName = lg.keyName || ['KEY', 'KEY'];
    var unlocked = computeKeyUnlocked(W, S); save();
    wrap.appendChild(h('h3', {}, t(keyName[0], keyName[1])));
    wrap.appendChild(h('p', { class: 'muted' }, L2(lg.keyHint || { ar: '', en: '' })));
    keySteps(W, S).forEach(function (st) { var ok = st.test(); wrap.appendChild(h('div', { class: 'key-step' + (ok ? ' ok' : '') }, h('span', {}, ok ? '✓' : '○'), ' ', t(st.textAr, st.textEn))); });
    if (unlocked) {
      wrap.appendChild(h('p', { class: 'content' }, t('استلمتِ ', 'You claimed ') + t(keyName[0], keyName[1]) + '! ' + L2(lg.keyReward || { ar: '', en: '' })));
      wrap.appendChild(h('button', { class: 'btn small primary', onclick: function () { openModal(t('نهاية المفتاح', 'Key ending'), h('p', { class: 'content' }, L2((lg.universe && lg.universe.ending) ? { ar: lg.universe.ending[2], en: lg.universe.ending[1] } : { ar: '', en: '' }))); S.keys.endingSeen = true; save(); } }, t('افتح نهاية المفتاح', 'Open key ending')));
    } else wrap.appendChild(h('p', { class: 'muted small' }, t('أكمل الخطوات أعلاه لاستلام المفتاح.', 'Complete the steps above to claim the key.')));
    return wrap;
  }

  // ---------- CALENDAR ----------
  views.calendar = function (main) {
    main.appendChild(section('timeportal', t('بوابة الزمن — ١٢ شهرًا من ٢٠٢٧', 'Time Portal — 12 months of 2027'), timePortalWidget()));
    main.appendChild(section('ny2', t('رأس السنة ٢٠٢٧', 'New Year 2027'), newYearWidget()));
    main.appendChild(section('finale-cal', t('نهاية ديسمبر ٢٠٢٧', 'December 2027 finale'), finaleProgramWidget()));
  };
  function timePortalWidget() {
    var wrap = h('div', {}); var today = todayIso(S);
    wrap.appendChild(h('p', { class: 'muted small' }, t('اليوم (القاهرة): ', 'Today (Cairo): ') + today + ' — ' + t('كل شهر يُفتح في أوله ويبقى مفتوحًا بعد ذلك.', 'Each month opens on its first day and stays open after.')));
    var grid = h('div', { class: 'months-grid' });
    MONTHS.forEach(function (m) {
      var open = monthOpen(S, m[0], today);
      var sur = (W.specials.calendarSurprises || []).filter(function (x) { return x.m === m[0]; })[0];
      var card = h('div', { class: 'month-card' + (open ? ' open' : '') }, h('div', { class: 'month-top' }, h('span', { class: 'badge soft' }, '2027 · ' + pad(m[0])), h('strong', {}, t(m[1], m[2]))), h('p', { class: 'muted small' }, open ? t('مفتوح', 'Open') : t('يفتح في ', 'Opens on ') + '2027-' + pad(m[0]) + '-01'));
      if (open && sur) { card.appendChild(h('p', { class: 'content small' }, L2(sur))); }
      else if (sur) card.appendChild(h('p', { class: 'muted small' }, t('مفاجأة الشهر تنتظر.', 'The month’s surprise waits.')));
      grid.appendChild(card);
    });
    wrap.appendChild(grid);
    // activities on calendar
    var acts = contentFor('activities').filter(function (a) { return a.date && a.date.slice(0, 7) === today.slice(0, 7); });
    if (acts.length) {
      var box = h('div', {}); box.appendChild(h('h4', {}, t('أنشطة هذا الشهر', 'This month’s activities')));
      acts.slice(0, 8).forEach(function (a) { box.appendChild(h('div', { class: 'mission' }, h('strong', {}, a.date + ' — ' + t(a.titleAr, a.titleEn)), h('p', { class: 'content small' }, t(a.ar, a.en)))); });
      wrap.appendChild(box);
    }
    return wrap;
  }
  function finaleProgramWidget() {
    var fin = W.finale || {}; var open = finaleOpen(S); var wrap = h('div', {});
    wrap.appendChild(h('h3', {}, t(fin.nameAr || 'الختام', fin.nameEn || 'Finale')));
    wrap.appendChild(h('p', { class: 'muted' }, t('برنامج ديسمبر ٢٠٢٧ الخاص بهذا العالم. يُفتح في ١ ديسمبر ٢٠٢٧ ويبقى متاحًا بعد ٢٠٢٧.', 'This world’s December 2027 programme. Opens 1 December 2027 and stays available after 2027.')));
    (fin.stages || []).forEach(function (st, i) {
      var done = !!S.finaleStages['s' + i];
      wrap.appendChild(h('div', { class: 'mission' + (open ? '' : ' locked-block') }, h('h4', {}, t(st[0], st[1])), h('p', {}, t(st[2], st[2])), open ? h('button', { class: 'btn small' + (done ? '' : ' primary'), disabled: done ? 'disabled' : null, onclick: function () { S.finaleStages['s' + i] = 1; award(10); renderArea('finale'); } }, done ? t('تم ✓', 'Done ✓') : t('شاهد', 'Watch')) : h('span', { class: 'badge soft' }, t('يفتح ١ ديسمبر ٢٠٢٧', 'Opens 1 Dec 2027'))));
    });
    if (!open) wrap.appendChild(h('p', { class: 'muted small' }, t('المعاينة متاحة من لوحة الجودة: كلمة السر admin2027 ثم تعيين التاريخ.', 'Preview via Quality Command Center: passcode admin2027, then set the date.')));
    return wrap;
  }

  // ---------- SECRET ----------
  views.secret = function (main) {
    if (!S.passUnlocked.secret) {
      main.appendChild(section('gate', t('الغرفة السرية', 'Secret Room'), secretGate()));
      return;
    }
    main.appendChild(section('universe', t('الكون السري', 'Secret Universe'), secretUniverseWidget()));
    main.appendChild(section('secrets', t('٢٠٠ سرّ', '200 secrets'), secretsListWidget()));
    main.appendChild(section('doors', t('الأبواب السرية', 'Secret Doors'), doorsWidget()));
  };
  function secretGate() {
    var wrap = h('div', { class: 'gate-box' });
    wrap.appendChild(h('p', {}, t('هذه المنطقة خاصة ومقفلة بكلمة سر. (كلمة السر الافتراضية: ', 'This private area is locked. (Default passcode: ') + W.meta.pass + ')'));
    var inp = h('input', { class: 'input', type: 'password', placeholder: t('كلمة السر', 'Passcode'), 'aria-label': t('كلمة السر', 'Passcode') });
    var fb = h('p', { class: 'feedback' });
    wrap.appendChild(h('div', { class: 'row wrap' }, inp, h('button', { class: 'btn primary', onclick: function () { if (inp.value.trim() === W.meta.pass) { S.passUnlocked.secret = true; save(); renderArea('secret'); } else fb.textContent = t('كلمة السر غير صحيحة.', 'Wrong passcode.'); } }, t('فتح', 'Unlock'))));
    wrap.appendChild(fb); return wrap;
  }
  function secretUniverseWidget() {
    var u = (W.legend && W.legend.universe) || {}; var wrap = h('div', {});
    wrap.appendChild(h('h3', {}, t(u.nameAr || 'الكون السري', u.nameEn || 'Secret Universe')));
    var rooms = u.rooms || [{ id: 'u1', titleAr: 'غرفة', titleEn: 'Room' }, { id: 'u2', titleAr: 'غرفة', titleEn: 'Room' }, { id: 'u3', titleAr: 'غرفة', titleEn: 'Room' }];
    var box = h('div', {});
    function draw() {
      box.innerHTML = '';
      rooms.forEach(function (r, idx) {
        var done = !!S.secretUniverse.rooms[r.id];
        box.appendChild(h('div', { class: 'mission' + (done ? ' done' : '') }, h('h4', {}, (done ? '✓ ' : '○ ') + t(r.titleAr, r.titleEn)), h('p', { class: 'muted small' }, t(r.descAr, r.descEn)), done ? h('p', { class: 'content' }, t('الغرفة مفتوحة ومحفوظة.', 'Room open and saved.')) : h('button', { class: 'btn small primary', onclick: function () { openUniverseRoom(r, idx, draw); } }, t('اكتشف', 'Discover'))));
      });
      var ch = u.challenges || [];
      if (ch.length) { box.appendChild(h('h4', {}, t('تحديات سرية', 'Secret challenges'))); ch.forEach(function (c, i) { var done = !!S.secretUniverse.challenges['c' + i]; box.appendChild(h('div', { class: 'mission' }, h('strong', {}, t(c[0], c[1])), h('p', { class: 'small' }, t(c[2], c[2])), h('button', { class: 'btn small' + (done ? '' : ' ghost'), disabled: done ? 'disabled' : null, onclick: function () { S.secretUniverse.challenges['c' + i] = 1; award(8); draw(); } }, done ? t('تم ✓', 'Done ✓') : t('أنجزت', 'Done')))); }); }
      var allRooms = rooms.every(function (r) { return S.secretUniverse.rooms[r.id]; });
      if (allRooms && !S.secretUniverse.rare) { S.secretUniverse.rare = true; toast(t('ظهرت مفاجأة نادرة!', 'A rare surprise appeared!')); }
      if (S.secretUniverse.rare) box.appendChild(h('div', { class: 'mission rare' }, h('h4', {}, '✦ ' + t(u.rare ? u.rare[0] : 'مفاجأة نادرة', u.rare ? u.rare[1] : 'Rare surprise')), h('p', {}, t(u.rare ? u.rare[2] : '', u.rare ? u.rare[3] : '')), h('button', { class: 'btn small', onclick: function () { S.secretUniverse.ending = true; save(); showSecretEnding(); } }, t('افتح النهاية السرية', 'Open secret ending'))));
    }
    wrap.appendChild(box); draw(); return wrap;
  }
  function showSecretEnding() {
    var u = (W.legend && W.legend.universe) || {};
    openModal(t('النهاية السرية', 'Secret Ending'), h('div', {}, h('h3', {}, t(u.ending ? u.ending[0] : 'نهاية سرية', u.ending ? u.ending[1] : 'Secret ending')), h('p', { class: 'content' }, t(u.ending ? u.ending[2] : '', u.ending ? u.ending[3] : '')), h('p', { class: 'muted small' }, t('هذه النهاية محفوظة وتبقى متاحة دائمًا.', 'This ending is saved and stays available forever.'))));
    award(20);
  }
  function openUniverseRoom(room, idx, redraw) {
    var body = h('div', {});
    // room 1: quiz question; room 2: code from a secret door; room 3: choice
    if (idx === 0) {
      var q = (W.content.quizzes || [])[parseInt(hashStr(W.meta.id + 'room1').slice(0, 4), 16) % W.content.quizzes.length];
      body.appendChild(h('p', { class: 'content' }, t(q.qAr, q.qEn)));
      var opts = h('div', { class: 'options' });
      q.options.forEach(function (o, k) { opts.appendChild(h('button', { class: 'opt', onclick: function () { if (k === q.answer) { S.secretUniverse.rooms[room.id] = 1; S.points += 10; save(); closeModal(); toast(t('الغرفة مفتوحة!', 'Room opened!')); redraw(); var nw = checkAchievements(W, S); if (nw.length) toast(t('إنجاز جديد: ', 'New achievement: ') + t(nw[0].ar, nw[0].en)); } else toast(t('إجابة خاطئة، جرّب مرة أخرى.', 'Wrong, try again.')); } }, t(o.ar, o.en))); });
      body.appendChild(opts);
    } else if (idx === 1) {
      var door = W.content.secrets.filter(function (x) { return x.kind === 'door'; })[1] || W.content.secrets[0];
      body.appendChild(h('p', { class: 'muted' }, t('تلميح الكلمة: ', 'Word hint: ') + t(door.hintAr, door.hintEn)));
      var inp = h('input', { class: 'input', placeholder: t('كلمة السر', 'Passcode') });
      body.appendChild(h('div', { class: 'row wrap' }, inp, h('button', { class: 'btn primary', onclick: function () { if (norm(inp.value) === norm(door.code)) { S.secretUniverse.rooms[room.id] = 1; S.points += 10; save(); closeModal(); toast(t('الغرفة مفتوحة!', 'Room opened!')); redraw(); } else toast(t('كلمة غير صحيحة.', 'Wrong word.')); } }, t('افتح', 'Open'))));
    } else {
      var inter = (W.content.cinematic || []).filter(function (x) { return x.ctype === 'interactive'; })[0];
      if (inter) {
        body.appendChild(h('p', { class: 'content' }, t(inter.qAr, inter.qEn)));
        var row = h('div', { class: 'options' });
        inter.options.forEach(function (o, k) { row.appendChild(h('button', { class: 'opt', onclick: function () { S.secretUniverse.rooms[room.id] = 1; S.points += 10; save(); closeModal(); toast(t('الغرفة مفتوحة! ', 'Room opened! ') + t(inter.outcomes[k].ar, inter.outcomes[k].en)); redraw(); } }, t(o.ar, o.en))); });
        body.appendChild(row);
      } else { S.secretUniverse.rooms[room.id] = 1; save(); closeModal(); redraw(); }
    }
    openModal(t(room.titleAr, room.titleEn), body);
  }
  function secretsListWidget() {
    var wrap = h('div', {}); var st = { kind: 'all', page: 1, q: '' };
    var holder = h('div', {});
    var ctrl = h('div', { class: 'row wrap controls' });
    ctrl.appendChild(h('select', { class: 'input small', onchange: function (e) { st.kind = e.target.value; st.page = 1; drawList(); } }, h('option', { value: 'all' }, t('الكل', 'All')), h('option', { value: 'door' }, t('أبواب', 'Doors')), h('option', { value: 'gift' }, t('هدايا', 'Gifts')), h('option', { value: 'whisper' }, t('همسات', 'Whispers'))));
    ctrl.appendChild(h('input', { class: 'input', type: 'search', placeholder: t('ابحث…', 'Search…'), oninput: function (e) { st.q = e.target.value; st.page = 1; drawList(); } }));
    var list = h('div', {}); holder.appendChild(ctrl); holder.appendChild(list);
    function drawList() {
      var all = contentFor('secrets'); var q = norm(st.q);
      var arr = all.filter(function (it) { return (st.kind === 'all' || it.kind === st.kind) && (!q || norm(it.titleAr + it.titleEn + it.ar + it.en).indexOf(q) !== -1); });
      var pages = Math.max(1, Math.ceil(arr.length / 24)); st.page = Math.min(st.page, pages);
      list.innerHTML = '';
      var g = h('div', { class: 'item-grid' });
      arr.slice((st.page - 1) * 24, st.page * 24).forEach(function (it) {
        var seen = !!S.seen['secrets:' + it.id];
        g.appendChild(h('article', { class: 'item-card' + (seen ? ' seen' : '') }, h('div', { class: 'item-top' }, h('span', { class: 'badge soft' }, t(it.catAr, it.catEn)), h('span', { class: 'badge soft' }, it.kind)), h('h3', {}, t(it.titleAr, it.titleEn)), h('p', { class: 'muted small' }, t(it.descAr, it.descEn)), h('button', { class: 'btn small', onclick: function () { openSecretItem(it); drawList(); } }, t('افتح', 'Open'))));
      });
      list.appendChild(g);
      if (pages > 1) list.appendChild(h('div', { class: 'pager' }, h('button', { class: 'btn small ghost', disabled: st.page <= 1 ? 'disabled' : null, onclick: function () { st.page--; drawList(); } }, '‹'), h('span', { class: 'muted' }, st.page + ' / ' + pages), h('button', { class: 'btn small ghost', disabled: st.page >= pages ? 'disabled' : null, onclick: function () { st.page++; drawList(); } }, '›')));
    }
    drawList(); wrap.appendChild(holder); return wrap;
  }
  function openSecretItem(it) {
    var body = h('div', {});
    if (it.kind === 'door') {
      body.appendChild(h('p', { class: 'muted' }, t('كلمة السر: ', 'Passcode hint: ') + t(it.hintAr, it.hintEn)));
      if (S.codes[it.id]) { body.appendChild(h('p', { class: 'content' }, t(it.ar, it.en))); }
      else {
        var inp = h('input', { class: 'input', placeholder: t('اكتب كلمة السر…', 'Type the passcode…') });
        body.appendChild(h('div', { class: 'row wrap' }, inp, h('button', { class: 'btn primary', onclick: function () { if (norm(inp.value) === norm(it.code)) { S.codes[it.id] = 1; markSeen('secrets', it.id); award(6); body.appendChild(h('p', { class: 'content' }, t(it.ar, it.en))); toast(t('انفتح الباب!', 'Door opened!')); } else toast(t('كلمة غير صحيحة.', 'Wrong passcode.')); } }, t('افتح الباب', 'Open door'))));
      }
    } else if (it.kind === 'gift') {
      var findIdx = (W.specials.gifts || []).findIndex(function (g) { return g.titleAr === it.titleAr; });
      if (S.huntFound.indexOf('hunt-' + findIdx) !== -1 || S.seen['secrets:' + it.id]) body.appendChild(h('p', { class: 'content' }, t(it.ar, it.en)));
      else { body.appendChild(h('p', { class: 'muted' }, t('ابحث عنها في صفحة «البحث عن الهدايا المخفية» في الخريطة. تلميح: ', 'Find it on the Hidden-Gift Hunt in the Map. Hint: ') + t(it.hintAr, it.hintEn))); body.appendChild(h('button', { class: 'btn small', onclick: function () { S.huntFound.push('hunt-' + findIdx); markSeen('secrets', it.id); award(4); openSecretItem(it); } }, t('تخطّي والعرض', 'Reveal anyway'))); }
    } else {
      markSeen('secrets', it.id); body.appendChild(h('p', { class: 'content' }, t(it.ar, it.en)));
    }
    body.appendChild(h('p', { class: 'muted small' }, t(it.descAr, it.descEn)));
    openModal(t(it.titleAr, it.titleEn), body);
  }
  function doorsWidget() {
    var wrap = h('div', {}); var doors = contentFor('secrets').filter(function (s) { return s.kind === 'door'; }).slice(0, 12);
    var g = h('div', { class: 'card-grid' });
    doors.forEach(function (d, i) { var open = !!S.codes[d.id]; g.appendChild(h('button', { class: 'mini-card' + (open ? ' done' : ''), onclick: function () { openSecretItem(d); } }, h('span', { class: 'mini-icon' }, open ? '🔓' : '🚪'), h('strong', {}, t('باب ', 'Door ') + (i + 1)), h('span', { class: 'muted small' }, open ? t('مفتوح', 'Open') : t('مقفل', 'Locked')))); });
    wrap.appendChild(g); return wrap;
  }

  // ---------- MEMORIES ----------
  views.memories = function (main) {
    main.appendChild(section('museum', t('المتحف', 'Museum'), museumWidget()));
    main.appendChild(section('capsule', t('كبسولة الزمن — ٣١ ديسمبر ٢٠٢٧', 'Time Capsule — 31 Dec 2027'), capsuleWidget()));
    main.appendChild(section('envelopes', t('المغلّفات المؤجلة', 'Delayed envelopes'), envelopeWidget()));
    main.appendChild(section('future', t('رسائل من المستقبل', 'Letters from the future'), futureLettersWidget()));
    main.appendChild(section('giftbox', t('صندوق الهدايا', 'Gift box'), giftBoxWidget()));
    main.appendChild(section('hearts', t('رسائل القلوب', 'Messages on hearts'), heartsWidget()));
    main.appendChild(section('butterfly', t('الفراشة', 'Butterfly'), butterflyWidget()));
    main.appendChild(section('dictionary', t('قاموس الكلمات الخاصة', 'Special words dictionary'), dictionaryWidget()));
    main.appendChild(section('timemachine2', t('آلة الزمن', 'Time Machine'), timeMachineWidget()));
  };
  function museumWidget() {
    var g = h('div', { class: 'card-grid' });
    (W.specials.museum || []).forEach(function (m, i) { g.appendChild(h('button', { class: 'mini-card', onclick: function () { openModal(t(m.titleAr, m.titleEn), h('div', {}, h('p', { class: 'content' }, L2(m)), h('p', { class: 'muted small' }, t('ملاحظة: ', 'Note: ') + t(m.noteAr, m.noteEn)))); } }, h('span', { class: 'mini-icon' }, '🏛'), h('strong', {}, t(m.titleAr, m.titleEn)), h('span', { class: 'muted small' }, L2(m).slice(0, 50) + '…'))); });
    return g;
  }
  function capsuleWidget() {
    var wrap = h('div', {});
    if (capsuleOpen(S)) {
      if (!S.capsule.opened) { S.capsule.opened = true; save(); }
      wrap.appendChild(h('p', { class: 'content' }, S.capsule.text ? S.capsule.text : t('الكبسولة فارغة — لم تُكتب رسالة.', 'The capsule is empty — no letter was written.')));
      wrap.appendChild(h('p', { class: 'muted small' }, t('فُتحت الكبسولة في ٣١ ديسمبر ٢٠٢٧.', 'The capsule opened on 31 December 2027.')));
    } else {
      var ta = h('textarea', { class: 'input area', rows: '4', disabled: S.capsule.sealedAt ? 'disabled' : null, placeholder: t('رسالة إلى نفسك في ٣١ ديسمبر ٢٠٢٧…', 'A letter to yourself on 31 December 2027…'), value: S.capsule.text || S.capsule.draft || '' });
      ta.addEventListener('input', function () { S.capsule.draft = ta.value; save(); });
      wrap.appendChild(ta);
      if (S.capsule.sealedAt) wrap.appendChild(h('p', { class: 'muted' }, t('خُتمت الكبسولة. تُفتح في ٣١ ديسمبر ٢٠٢٧.', 'Capsule sealed. Opens 31 December 2027.')));
      else wrap.appendChild(h('button', { class: 'btn primary', onclick: function () { S.capsule.text = ta.value; S.capsule.sealedAt = Date.now(); save(); award(10); renderArea('memories'); } }, t('اختم الكبسولة', 'Seal capsule')));
    }
    return wrap;
  }
  function envelopeWidget() {
    var wrap = h('div', {});
    (W.specials.envelope || []).slice(0, 4).forEach(function (env) {
      var key = 'env-' + env.id; var unlockAt = S.envelopeTimes && S.envelopeTimes[key];
      if (!unlockAt) { S.envelopeTimes = S.envelopeTimes || {}; unlockAt = S.envelopeTimes[key] = S.firstVisit + env.delayHours * 3600000; save(); }
      var ready = S.dateOverride ? true : nowMs(S) >= unlockAt;
      wrap.appendChild(h('div', { class: 'mission' }, h('h4', {}, t(env.titleAr, env.titleEn)), h('p', { class: 'muted small' }, ready ? t('جاهز للفتح', 'Ready to open') : t('يفتح بعد ', 'Opens after ') + env.delayHours + t(' ساعة من أول زيارة', ' hours from first visit')), h('button', { class: 'btn small' + (ready ? ' primary' : ''), disabled: ready ? null : 'disabled', onclick: function () { openModal(t(env.titleAr, env.titleEn), h('p', { class: 'content' }, t(env.ar, env.en))); award(3); } }, t('افتح المغلّف', 'Open envelope'))));
    });
    // user envelope
    var inp = h('input', { class: 'input', placeholder: t('رسالة لك في المستقبل…', 'A message for you in the future…') });
    var sel = h('select', { class: 'input small' }, h('option', { value: '24' }, t('بعد ٢٤ ساعة', 'In 24 hours')), h('option', { value: '168' }, t('بعد ٧ أيام', 'In 7 days')));
    wrap.appendChild(h('div', { class: 'row wrap' }, inp, sel, h('button', { class: 'btn small primary', onclick: function () { if (!inp.value.trim()) return; S.envelopes.push({ text: inp.value.trim(), openAt: nowMs(S) + parseInt(sel.value, 10) * 3600000, opened: false }); inp.value = ''; save(); toast(t('خُتم المغلّف', 'Envelope sealed')); renderArea('memories'); } }, t('اختم مغلّفًا', 'Seal envelope'))));
    S.envelopes.forEach(function (e, i) { var ready = nowMs(S) >= e.openAt; wrap.appendChild(h('div', { class: 'mission' }, h('p', {}, ready ? e.text : t('مغلّف مغلق حتى ', 'Sealed until ') + new Date(e.openAt).toLocaleString()))); });
    return wrap;
  }
  function futureLettersWidget() {
    var g = h('div', { class: 'card-grid' }); var today = todayIso(S);
    (W.specials.futureLetters || []).forEach(function (f) {
      var open = cmpDate(today, f.openOn) >= 0;
      g.appendChild(h('button', { class: 'mini-card' + (open ? ' done' : ''), onclick: function () { if (!open) { toast(t('تُفتح في ', 'Opens on ') + f.openOn); return; } openModal(t(f.titleAr, f.titleEn), h('p', { class: 'content' }, L2(f))); } }, h('span', { class: 'mini-icon' }, open ? '✉' : '🔒'), h('strong', {}, t(f.titleAr, f.titleEn)), h('span', { class: 'muted small' }, open ? t('مفتوحة', 'Open') : t('تُفتح ', 'Opens ') + f.openOn)));
    });
    return g;
  }
  function giftBoxWidget() {
    var g = h('div', { class: 'card-grid' });
    (W.specials.gifts || []).forEach(function (gift, i) { var opened = !!S.mysteryOpened['gb' + i]; g.appendChild(h('button', { class: 'mini-card gift-box' + (opened ? ' done' : ''), onclick: function () { S.mysteryOpened['gb' + i] = 1; save(); openModal(t(gift.titleAr, gift.titleEn), h('p', { class: 'content' }, L2(gift))); if (!opened) award(4); } }, h('span', { class: 'mini-icon' }, opened ? '🎁' : '📦'), h('strong', {}, t(gift.titleAr, gift.titleEn)), h('span', { class: 'muted small' }, opened ? t('مفتوح', 'Opened') : t('اضغط للفتح', 'Tap to open')))); });
    return g;
  }
  function heartsWidget() {
    var wrap = h('div', {}); var out = h('div', { class: 'content' });
    var g = h('div', { class: 'hearts' });
    (W.specials.hearts || []).forEach(function (x, i) { g.appendChild(h('button', { class: 'heart' + (S.hearts[x.id] ? ' seen' : ''), 'aria-label': t('قلب ', 'Heart ') + (i + 1), onclick: function () { S.hearts[x.id] = 1; out.textContent = L2(x); save(); this.classList.add('seen'); } }, '♥')); });
    wrap.appendChild(g); wrap.appendChild(out); return wrap;
  }
  function butterflyWidget() {
    var wrap = h('div', {}); var out = h('div', { class: 'content' });
    var bf = (W.specials.butterfly || [])[0];
    wrap.appendChild(h('button', { class: 'butterfly' + (S.reducedMotion ? ' static' : ' fly'), 'aria-label': t('فراشة تفاعلية', 'Interactive butterfly'), onclick: function () { var b = W.specials.butterfly[Math.floor(Math.random() * W.specials.butterfly.length)]; out.textContent = L2(b); award(1); } }, '🦋'));
    wrap.appendChild(out); return wrap;
  }
  function dictionaryWidget() {
    var wrap = h('div', {}); var q = '';
    var list = h('div', {}); var all = W.specials.dictionary || [];
    function draw() { list.innerHTML = ''; all.filter(function (d) { return !q || norm(d.termAr + d.termEn + d.ar + d.en).indexOf(norm(q)) !== -1; }).slice(0, 30).forEach(function (d) { list.appendChild(h('div', { class: 'dict-entry' }, h('strong', {}, t(d.termAr, d.termEn)), h('p', { class: 'content small' }, t(d.ar, d.en)), h('p', { class: 'muted small' }, t('مثال: ', 'Example: ') + t(d.exampleAr, d.exampleEn)))); }); }
    wrap.appendChild(h('input', { class: 'input', placeholder: t('ابحث في الكلمات الخاصة (٣٠)', 'Search special words (30)'), oninput: function (e) { q = e.target.value; draw(); } }));
    draw(); wrap.appendChild(list); return wrap;
  }

  // ---------- FINALE ----------
  views.finale = function (main) {
    main.appendChild(section('final-door', t('الباب الأخير', 'Final Door'), finalDoorWidget()));
    main.appendChild(section('finale-program', t('حفل ديسمبر ٢٠٢٧', 'December 2027 celebration'), finaleProgramWidget()));
    main.appendChild(section('final-cert', t('الشهادة', 'Certificate'), certificateWidget()));
    main.appendChild(section('ny3', t('رأس السنة ٢٠٢٧', 'New Year 2027'), newYearWidget()));
  };
  function finalDoorWidget() {
    var wrap = h('div', {});
    var list = finalChecklist(W, S); var ready = list.every(function (x) { return x.ok; });
    list.forEach(function (c) { wrap.appendChild(h('div', { class: 'key-step' + (c.ok ? ' ok' : '') }, h('span', {}, c.ok ? '✓' : '○'), ' ', t(c.ar, c.en))); });
    if (S.finaleOpened) {
      wrap.appendChild(h('div', { class: 'final-box' }, h('h3', {}, t(W.specials.closing.titleAr, W.specials.closing.titleEn)), h('p', { class: 'content' }, t(W.specials.closing.ar, W.specials.closing.en)), h('p', { class: 'sig' }, W.meta.sig)));
    } else {
      wrap.appendChild(h('button', { class: 'btn primary', disabled: ready ? null : 'disabled', onclick: function () { S.finaleOpened = Date.now(); S.points += 50; save(); var nw = checkAchievements(W, S); if (nw.length) toast(t('إنجاز جديد: ', 'New achievement: ') + t(nw[0].ar, nw[0].en)); renderArea('finale'); } }, ready ? t('افتح الباب الأخير', 'Open the final door') : t('أكمل المتطلبات أولًا', 'Complete the requirements first')));
      if (!ready) wrap.appendChild(h('p', { class: 'muted small' }, t('ملاحظة: متطلب ديسمبر ٢٠٢٧ يُفتح تلقائيًا في ١ ديسمبر ٢٠٢٧ ويبقى متاحًا بعد ذلك.', 'Note: the December 2027 requirement opens automatically on 1 December 2027 and stays open after.')));
    }
    return wrap;
  }

  // ---------- SEARCH / SETTINGS / MUSIC / ADMIN ----------
  function openSearch() {
    var body = h('div', {});
    var inp = h('input', { class: 'input', type: 'search', placeholder: t('ابحث في كل التجارب… (رسائل، أفكار، ألعاب، دروس)', 'Search all experiences… (messages, ideas, games, lessons)'), 'aria-label': t('بحث', 'Search') });
    var typeSel = h('select', { class: 'input small' }, h('option', { value: 'all' }, t('كل الأنواع', 'All types')));
    Object.keys(W.content).forEach(function (tp) { var lb = TYPE_LABELS[tp] || [tp, tp]; typeSel.appendChild(h('option', { value: tp }, t(lb[0], lb[1]) + ' (' + W.content[tp].length + ')')); });
    var results = h('div', { class: 'search-results' });
    function run() {
      var r = searchWorld(W, inp.value, typeSel.value); results.innerHTML = '';
      results.appendChild(h('p', { class: 'muted small' }, t('نتائج: ', 'Results: ') + r.length + (r.length > 60 ? t(' (أول ٦٠)', ' (first 60)') : '')));
      r.slice(0, 60).forEach(function (x) {
        var it = x.item;
        results.appendChild(h('button', { class: 'search-row', onclick: function () { closeModal(); if (x.type === 'games') openGame(it.id); else if (x.type === 'challenges') openTextItem('challenges', it.id); else itemViewer(x.type, it.id); } }, h('span', { class: 'badge soft' }, t((TYPE_LABELS[x.type] || [x.type, x.type])[0], (TYPE_LABELS[x.type] || [x.type, x.type])[1])), ' ', t(it.titleAr, it.titleEn), h('span', { class: 'muted small' }, ' — ' + t(it.descAr, it.descEn).slice(0, 70))));
      });
    }
    inp.addEventListener('input', run); typeSel.addEventListener('change', run);
    body.appendChild(h('div', { class: 'row wrap' }, inp, typeSel)); body.appendChild(results);
    openModal(t('البحث المتقدم', 'Advanced search'), body, { wide: true });
    try { inp.focus(); } catch (e) {}
  }
  function openSettings() {
    var body = h('div', {});
    var s1 = h('div', { class: 'settings-group' }, h('h4', {}, t('المظهر واللغة', 'Theme & language')));
    s1.appendChild(h('div', { class: 'row wrap' },
      h('button', { class: 'btn small', onclick: function () { S.lang = S.lang === 'ar' ? 'en' : 'ar'; save(); applyPrefs(); closeModal(); renderShell(); renderArea(currentArea); } }, t('اللغة: عربي', 'Language: Arabic')),
      h('button', { class: 'btn small', onclick: function () { S.theme = S.theme === 'dark' ? 'light' : 'dark'; save(); applyPrefs(); } }, t('الوضع: ', 'Theme: ') + (S.theme === 'dark' ? t('ليلي', 'dark') : t('نهاري', 'light'))),
      h('button', { class: 'btn small', onclick: function () { S.fontScale = S.fontScale >= 1.2 ? 1 : S.fontScale + 0.1; save(); applyPrefs(); } }, t('حجم الخط: ', 'Font size: ') + Math.round(S.fontScale * 100) + '%'),
      h('button', { class: 'btn small', onclick: function () { S.reducedMotion = !S.reducedMotion; save(); applyPrefs(); }, 'aria-pressed': S.reducedMotion ? 'true' : 'false' }, t('تقليل الحركة: ', 'Reduce motion: ') + (S.reducedMotion ? t('مفعّل', 'on') : t('مطفأ', 'off')))));
    body.appendChild(s1);
    var s2 = h('div', { class: 'settings-group' }, h('h4', {}, t('الصوت (اختياري — لا يشغّل تلقائيًا)', 'Audio (optional — never autoplays)')));
    s2.appendChild(h('div', { class: 'row wrap' },
      h('button', { class: 'btn small', onclick: function () { S.audioOn = !S.audioOn; save(); if (S.audioOn) chime(); }, 'aria-pressed': S.audioOn ? 'true' : 'false' }, t('الأصوات: ', 'Sounds: ') + (S.audioOn ? t('مفعّلة', 'on') : t('مطفأة', 'off'))),
      h('button', { class: 'btn small', onclick: function () { S.musicMuted = !S.musicMuted; if (audioEl) audioEl.muted = !!S.musicMuted; save(); } }, t('كتم الموسيقى: ', 'Mute music: ') + (S.musicMuted ? t('مكتوم', 'muted') : t('مسموح', 'allowed')))));
    ['musicVolume', 'ambienceVolume', 'effectsVolume'].forEach(function (k) { var lb = { musicVolume: t('موسيقى', 'Music'), ambienceVolume: t('أجواء', 'Ambience'), effectsVolume: t('مؤثرات', 'Effects') }[k]; s2.appendChild(h('label', { class: 'slider' }, lb + ' ' + Math.round(S[k] * 100) + '%', h('input', { type: 'range', min: '0', max: '1', step: '0.05', value: String(S[k]), 'aria-label': lb, oninput: function (e) { S[k] = parseFloat(e.target.value); if (k === 'musicVolume' && audioEl) audioEl.volume = S[k]; save(); e.target.previousSibling && (e.target.previousSibling.textContent = lb + ' ' + Math.round(S[k] * 100) + '%'); } }))); });
    body.appendChild(s2);
    var s3 = h('div', { class: 'settings-group' }, h('h4', {}, t('النسخ الاحتياطي', 'Backup & restore')));
    var ta = h('textarea', { class: 'input area', rows: '4', placeholder: t('انسخ نسخة احتياطية هنا أو الصقها للاستعادة', 'Paste a backup here to restore'), value: '' });
    s3.appendChild(ta);
    s3.appendChild(h('div', { class: 'row wrap' },
      h('button', { class: 'btn small', onclick: function () { ta.value = exportState(S); copyText(ta.value); } }, t('تصدير ونسخ', 'Export & copy')),
      h('button', { class: 'btn small', onclick: function () { var r = importState(ta.value); if (r.ok) { S = r.state; save(); applyPrefs(); closeModal(); renderShell(); renderArea(currentArea); toast(t('تمت الاستعادة', 'Restored')); } else toast(t('ملف غير صالح', 'Invalid backup')); } }, t('استعادة', 'Restore')),
      h('button', { class: 'btn small ghost', onclick: function () { var blob = new Blob([exportState(S)], { type: 'application/json' }); var url = URL.createObjectURL(blob); var a = h('a', { href: url, download: 'fiveworlds-' + W.meta.id + '-backup.json' }); document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 1000); } }, t('تنزيل ملف', 'Download file'))));
    body.appendChild(s3);
    var s4 = h('div', { class: 'settings-group' }, h('h4', {}, t('إعادة اللعب', 'Replay')));
    s4.appendChild(h('button', { class: 'btn small ghost', onclick: function () { if (!confirm(t('إعادة اللعب تمسح التقدّم والأوسمة لكنها تحتفظ بالمحتوى والهدايا المحفوظة. متابعة؟', 'Replay resets progress and achievements but keeps content and saved gifts. Continue?'))) return; var keep = { lang: S.lang, theme: S.theme, fontScale: S.fontScale, reducedMotion: S.reducedMotion, audioOn: S.audioOn, custom: S.custom }; S = Object.assign(defaultState(), keep); save(); applyPrefs(); closeModal(); renderShell(); renderArea(currentArea); } }, t('إعادة اللعب دون مسح المحتوى', 'Replay without losing content')));
    body.appendChild(s4);
    var s5 = h('div', { class: 'settings-group' }, h('h4', {}, t('مركز الجودة (خاص)', 'Quality Command Center (private)')));
    if (!S.adminUnlocked) {
      var pin = h('input', { class: 'input small', type: 'password', placeholder: t('كلمة سر الإدارة', 'Admin passcode') });
      s5.appendChild(h('div', { class: 'row wrap' }, pin, h('button', { class: 'btn small', onclick: function () { if (pin.value === 'admin2027') { S.adminUnlocked = true; save(); closeModal(); openAdmin(); } else toast(t('كلمة سر خاطئة', 'Wrong passcode')); } }, t('دخول', 'Enter'))));
    } else s5.appendChild(h('button', { class: 'btn small', onclick: function () { closeModal(); openAdmin(); } }, t('افتح مركز الجودة', 'Open Quality Command Center')));
    s5.appendChild(h('p', { class: 'muted small' }, 'Made with love by Zeyad.'));
    body.appendChild(s5);
    openModal(t('الإعدادات', 'Settings'), body, { wide: true });
  }
  function openMusic() {
    var body = h('div', {});
    SONG = (global.FW_SONGS || {})[W.meta.id] || null;
    if (!SONG) { body.appendChild(h('p', {}, t('لا توجد أغنية لهذا العالم.', 'No song for this world.'))); openModal(t('الموسيقى', 'Music'), body); return; }
    body.appendChild(h('h3', {}, t(SONG.titleAr, SONG.titleEn)));
    body.appendChild(h('p', { class: 'muted small' }, t('أغنية أصلية — الكلمات والموجز الإنتاجي والنسخة الصوتية الكاملة.', 'Original song — lyrics, production brief and the full vocal track.')));
    var status = h('p', { class: 'muted small', role: 'status' }, t('اختر النسخة واضغط تشغيل (لا يوجد تشغيل تلقائي).', 'Pick a version and press Play (never autoplays).'));
    var trackSel = h('select', { class: 'input small', 'aria-label': t('نسخة الأغنية', 'Track version') }, h('option', { value: 'vocal' }, t('نسخة صوتية', 'Vocal')), h('option', { value: 'instrumental' }, t('نسخة موسيقية', 'Instrumental')), h('option', { value: 'preview' }, t('مقطع تجريبي', 'Preview')));
    var playBtn = h('button', { class: 'btn small primary' }, t('تشغيل', 'Play'));
    var vol = h('input', { type: 'range', min: '0', max: '1', step: '0.05', value: String(S.musicVolume), 'aria-label': t('مستوى الصوت', 'Volume') });
    var muteBtn = h('button', { class: 'btn small ghost' }, S.musicMuted ? t('إلغاء الكتم', 'Unmute') : t('كتم', 'Mute'));
    var progress = h('progress', { class: 'music-progress', max: '100', value: '0' });
    var candidates = []; var candidateIdx = 0; var wantPlay = false;
    function audioCandidates(track) {
      var list = [];
      if (track === 'vocal' && AUDIO_FILES[W.meta.id]) list.push(AUDIO_FILES[W.meta.id]);
      var std = 'audio/' + W.meta.id + '-' + track + '.mp3';
      if (list.indexOf(std) === -1) list.push(std);
      return list;
    }
    function currentSrc() { return candidates[candidateIdx] || ''; }
    function markPlaying() { playBtn.textContent = t('إيقاف مؤقت', 'Pause'); }
    function markStopped() { playBtn.textContent = t('تشغيل', 'Play'); }
    function loadCandidate() {
      try { audioEl.pause(); } catch (e) {}
      audioEl.src = currentSrc(); audioEl.volume = S.musicVolume; audioEl.muted = !!S.musicMuted;
      progress.value = '0';
      status.textContent = t('جارٍ التحقق من الملف: ', 'Checking file: ') + currentSrc();
      try { audioEl.load(); } catch (e) {}
    }
    function advanceOrFail(idx) {
      if (idx !== candidateIdx) return;
      if (candidateIdx + 1 < candidates.length) {
        candidateIdx++; loadCandidate();
        if (wantPlay) { audioEl.play().then(markPlaying).catch(function () { advanceOrFail(candidateIdx); }); }
        return;
      }
      wantPlay = false; markStopped();
      status.textContent = t('ملف الصوت غير متوفر لهذه النسخة (', 'Audio file not supplied for this version (') + candidates.join(' / ') + '). ' + t('النسخة الصوتية الكاملة متاحة، والكلمات والموجز بالأسفل.', 'The full vocal track is available; lyrics and brief are below.');
    }
    function setSrc() {
      candidates = audioCandidates(trackSel.value); candidateIdx = 0; wantPlay = false;
      if (!audioEl) {
        audioEl = new Audio();
        audioEl.addEventListener('loadedmetadata', function () { status.textContent = t('جاهز: ', 'Ready: ') + currentSrc(); });
        audioEl.addEventListener('error', function () { advanceOrFail(candidateIdx); });
        audioEl.addEventListener('timeupdate', function () { if (audioEl.duration) progress.value = String(Math.round(audioEl.currentTime / audioEl.duration * 100)); });
        audioEl.addEventListener('ended', function () { wantPlay = false; markStopped(); progress.value = '0'; });
      }
      loadCandidate();
    }
    playBtn.addEventListener('click', function () {
      if (audioEl && !audioEl.paused && !audioEl.ended) { audioEl.pause(); wantPlay = false; markStopped(); return; }
      if (!audioEl || !audioEl.src) setSrc();
      wantPlay = true;
      if (!S.musicMuted) audioEl.muted = false;
      audioEl.play().then(markPlaying).catch(function () { advanceOrFail(candidateIdx); });
    });
    trackSel.addEventListener('change', setSrc);
    vol.addEventListener('input', function () { S.musicVolume = parseFloat(vol.value); if (audioEl) audioEl.volume = S.musicVolume; save(); });
    muteBtn.addEventListener('click', function () { S.musicMuted = !S.musicMuted; if (audioEl) audioEl.muted = !!S.musicMuted; muteBtn.textContent = S.musicMuted ? t('إلغاء الكتم', 'Unmute') : t('كتم', 'Mute'); save(); });
    body.appendChild(h('div', { class: 'row wrap' }, trackSel, playBtn, muteBtn, vol)); body.appendChild(progress); body.appendChild(status);
    var lyr = h('div', { class: 'lyrics', style: 'white-space:pre-line' }, t(SONG.lyricsAr, SONG.lyricsEn)); body.appendChild(h('h4', {}, t('الكلمات', 'Lyrics'))); body.appendChild(lyr);
    body.appendChild(h('h4', {}, t('الموجز الإنتاجي', 'Music Production Brief')));
    body.appendChild(h('div', { class: 'brief', style: 'white-space:pre-line' }, t(SONG.briefAr, SONG.briefEn)));
    openModal(t('الموسيقى — ', 'Music — ') + t(SONG.titleAr, SONG.titleEn), body, { wide: true });
  }
  function openAdmin() {
    var body = h('div', {});
    var m = W.meta; var rev = m.review || {};
    body.appendChild(h('p', { class: 'muted small' }, t('مركز الجودة — أرقام حقيقية فقط من بيانات المحتوى المولّدة.', 'Quality Command Center — real numbers only from the generated content data.')));
    body.appendChild(h('div', { class: 'stats-grid' },
      stat(t('الهدف', 'Target'), m.target), stat(t('المنشأ', 'Created'), m.total), stat(t('مراجعة ناجحة', 'Passed review'), rev.passed || 0), stat(t('فشل', 'Failed'), rev.failed || 0), stat(t('مكرر', 'Duplicates'), rev.duplicates || 0), stat(t('ناقص', 'Missing'), rev.missingTotal || 0), stat(t('النسبة', 'Percent'), (rev.pct || 0) + '%')));
    var table = h('table', { class: 'count-table' }, h('thead', {}, h('tr', {}, h('th', {}, t('النوع', 'Type')), h('th', {}, t('الهدف', 'Target')), h('th', {}, t('المنشأ', 'Created')), h('th', {}, t('ناقص', 'Missing')), h('th', {}, t('مراجعة', 'Reviewed')))));
    var tb = h('tbody'); (m.catalog || []).forEach(function (c) { tb.appendChild(h('tr', {}, h('td', {}, t((TYPE_LABELS[c.type] || [c.type, c.type])[0], (TYPE_LABELS[c.type] || [c.type, c.type])[1])), h('td', {}, c.target), h('td', {}, c.created), h('td', {}, c.missing), h('td', {}, c.reviewPassed))); }); table.appendChild(tb); body.appendChild(table);
    // date override
    var di = h('input', { class: 'input small', type: 'date', value: S.dateOverride || '', 'aria-label': t('محاكاة التاريخ', 'Simulate date') });
    body.appendChild(h('div', { class: 'row wrap' }, h('span', { class: 'small' }, t('محاكاة التاريخ (للاختبار): ', 'Simulate date (for QA): ')), di,
      h('button', { class: 'btn small', onclick: function () { S.dateOverride = di.value || null; save(); closeModal(); renderShell(); renderArea(currentArea); toast(t('تم تعيين التاريخ: ', 'Date set: ') + (S.dateOverride || t('الآن', 'now'))); } }, t('تعيين', 'Set')),
      h('button', { class: 'btn small ghost', onclick: function () { S.dateOverride = null; save(); closeModal(); renderArea(currentArea); } }, t('إلغاء', 'Clear'))));
    // self checks
    var checks = [
      ['content-count', m.total === m.target, t('المحتوى = ٢٥٠٠', 'Content = 2500')],
      ['storage', (function () { try { localStorage.setItem('fw:test', '1'); localStorage.removeItem('fw:test'); return true; } catch (e) { return false; } })(), t('التخزين المحلي متاح', 'localStorage works')],
      ['sw', !!(navigator.serviceWorker && navigator.serviceWorker.controller), t('Service Worker يعمل (يتطلب http/https)', 'Service worker active (needs http/https)')],
      ['audio', !!audioEl, t('عنصر الصوت مُهيَّأ', 'Audio element initialised')]
    ];
    body.appendChild(h('h4', {}, t('فحوصات ذاتية', 'Self-checks')));
    checks.forEach(function (c) { body.appendChild(h('div', { class: 'key-step' + (c[1] ? ' ok' : '') }, h('span', {}, c[1] ? '✓' : '○'), ' ', c[2])); });
    // content overrides
    body.appendChild(h('h4', {}, t('مدير المحتوى (تعديل محلي)', 'Content manager (local overrides)')));
    var typeSel = h('select', { class: 'input small' }, Object.keys(W.content).map(function (tp) { return h('option', { value: tp }, tp); }));
    var idSel = h('select', { class: 'input small' }); var cnt = h('span', { class: 'muted small' });
    function fillIds() { idSel.innerHTML = ''; (W.content[typeSel.value] || []).slice(0, 80).forEach(function (it) { idSel.appendChild(h('option', { value: it.id }, it.id + ' — ' + t(it.titleAr, it.titleEn).slice(0, 40))); }); cnt.textContent = t('يعرض أول ٨٠ من ', 'Showing first 80 of ') + (W.content[typeSel.value] || []).length; }
    typeSel.addEventListener('change', fillIds); fillIds();
    var editAr = h('textarea', { class: 'input area', rows: '2', placeholder: t('نص عربي جديد', 'New Arabic text') });
    var editEn = h('textarea', { class: 'input area', rows: '2', placeholder: t('نص إنجليزي جديد', 'New English text') });
    idSel.addEventListener('change', function () { var it = getItem(typeSel.value, idSel.value); if (it) { editAr.value = it.ar; editEn.value = it.en; } });
    body.appendChild(h('div', { class: 'row wrap' }, typeSel, idSel, cnt));
    body.appendChild(editAr); body.appendChild(editEn);
    body.appendChild(h('div', { class: 'row wrap' }, h('button', { class: 'btn small primary', onclick: function () { if (!idSel.value) return; S.custom[typeSel.value + ':' + idSel.value] = { ar: editAr.value, en: editEn.value }; save(); toast(t('تم الحفظ محليًا', 'Saved locally')); } }, t('حفظ التعديل', 'Save edit')), h('button', { class: 'btn small ghost', onclick: function () { delete S.custom[typeSel.value + ':' + idSel.value]; save(); var it = getItem(typeSel.value, idSel.value); if (it) { editAr.value = it.ar; editEn.value = it.en; } toast(t('أُعيد النص الأصلي', 'Reverted')); } }, t('إرجاع الأصلي', 'Revert'))));
    openModal(t('مركز الجودة', 'Quality Command Center'), body, { wide: true });
  }

  function renderArea(a) {
    currentArea = a; var main = document.getElementById('main'); if (!main) return;
    S.areasVisited[a] = true; save();
    main.innerHTML = '';
    var fn = views[a] || views.welcome;
    try { fn(main); } catch (e) { main.appendChild(h('p', { class: 'feedback' }, t('حدث خطأ في عرض هذه المنطقة.', 'Something went wrong rendering this area.'))); if (global.console) console.error(e); }
    checkAchievements(W, S); save();
  }

  function start(worldId) {
    W = (global.FW_WORLDS || {})[worldId]; if (!W) return;
    S = loadState(worldId); if (!S.firstVisit) S.firstVisit = Date.now();
    S.areasVisited = S.areasVisited || {}; S.areasVisited.welcome = true;
    applyPrefs();
    renderShell();
    var hash = (location.hash || '').replace('#/', '');
    renderArea(AREAS.indexOf(hash) !== -1 ? hash : 'welcome');
    window.addEventListener('hashchange', function () { var a = (location.hash || '').replace('#/', ''); if (AREAS.indexOf(a) !== -1) { renderShell(); renderArea(a); } });
    if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    }
    if (!S.audioOn) { /* never autoplay */ }
  }
  global.FW = FW; FW.start = start; FW.openAdmin = openAdmin;
})(typeof window !== 'undefined' ? window : globalThis);
