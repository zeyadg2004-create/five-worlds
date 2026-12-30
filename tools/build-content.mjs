#!/usr/bin/env node
// Five Worlds content engine — builds 2,500 unique bilingual items per world (12,500 total).
// Usage: node tools/build-content.mjs [worldId]
// Outputs js/content/<world>.js and js/content/worlds-meta.js, tools/content-report.json

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { COMMON } from "./banks/common.mjs";
import { BANKS } from "./banks/index.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, "../js/content");
const REPORT = path.resolve(__dirname, "content-report.json");

export const ALLOC = {
  kenooz: { messages: 365, ideas: 300, challenges: 250, games: 200, stories: 150, lessons: 300, quizzes: 200, activities: 185, secrets: 200, cinematic: 350 },
  reem:   { messages: 365, ideas: 200, challenges: 220, games: 150, stories: 130, lessons: 150, quizzes: 150, activities: 160, secrets: 150, cinematic: 325, darija: 250, french: 250 },
  amima:  { messages: 365, ideas: 200, challenges: 220, games: 150, stories: 130, lessons: 150, quizzes: 150, activities: 160, secrets: 150, cinematic: 325, darija: 250, french: 250 },
  fatima: { messages: 365, ideas: 300, challenges: 250, games: 200, stories: 150, lessons: 300, quizzes: 200, activities: 185, secrets: 200, cinematic: 350 },
  mom:    { messages: 365, ideas: 300, challenges: 250, games: 200, stories: 150, lessons: 300, quizzes: 200, activities: 185, secrets: 200, cinematic: 350 }
};
const EXPECTED_TOTAL = 2500;
export const TYPE_CODES = { messages: "msg", ideas: "idea", challenges: "chal", games: "game", stories: "story", lessons: "lesson", quizzes: "quiz", activities: "act", secrets: "sec", cinematic: "cine", darija: "dar", french: "fra" };

const SIBLING_WORLDS = new Set(["amima", "fatima", "mom"]);
const BANNED_SIBLING = ["عشقي", "حبيبتي", "غرام", "قبلة", "قبلات", "زوجة", "عروس", "خطوبة", "رومانسي", "رومانسية", "my love", "my darling", "kiss", "girlfriend", "boyfriend", "romantic"];

function pad(n, w = 4) { return String(n).padStart(w, "0"); }
function norm(s) {
  return String(s || "").toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}
function fill(pair, vars) {
  return [
    String(pair[0]).replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? "")),
    String(pair[1]).replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ""))
  ];
}
function stripEnd(s) { return String(s).replace(/[.۔]+$/, ""); }
function dateOf(y, m, d) { return `${y}-${pad(m, 2)}-${pad(d, 2)}`; }
function addDays(iso, days) {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dateOf(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
}

function makeList(n, fn) { return Array.from({ length: n }, (_, i) => fn(i)); }

function shuffleWord(word, seed) {
  const chars = Array.from(word);
  let s = (seed * 9301 + 49297) % 233280;
  for (let i = chars.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = s % (i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  const out = chars.join("");
  return out === word && chars.length > 1 ? chars.reverse().join("") + "" : out;
}
function pickIdx(seed, len) { return ((seed % len) + len) % len; }

// ---------------------------------------------------------------- builders
function buildWorld(bankId, bank, alloc) {
  const F = { ...COMMON, ...(bank.frames || {}) };
  F.desc = { ...COMMON.desc, ...(bank.desc || {}) };
  F.how = { ...COMMON.how, ...(bank.how || {}) };
  F.quizFrames = bank.quizFrames || COMMON.quizFrames;
  F.quizFields = bank.quizFields || ["s", "a", "q", "s", "a", "s", "s"];
  const A = bank.atoms;
  const cats = bank.cats;
  const seen = new Set();
  const items = {};
  const dupes = [];
  const failures = [];

  const add = (type, i, make) => {
    let item = null;
    for (let att = 0; att < 80; att++) {
      const cand = make(i, att);
      if (!cand) continue;
      cand.type = type;
      cand.id = `${bankId}-${TYPE_CODES[type]}-${pad(i + 1)}`;
      const key = norm(cand.ar) + "|" + norm(cand.en);
      if (!seen.has(key)) {
        seen.add(key);
        cand._topic = cand._topic || "";
        item = cand;
        break;
      }
      dupes.push({ type, i });
    }
    if (!item) {
      failures.push({ type, i, reason: "could not produce unique item" });
      return;
    }
    (items[type] = items[type] || []).push(item);
  };

  const catLabel = (list, i) => list[i % list.length];
  const how = (type, i) => F.how[type][i % F.how[type].length];
  const desc = (type, i, vars) => fill(F.desc[type][i % F.desc[type].length], vars);
  const dur = (type, i) => {
    const ranges = { messages: [1, 2, 3], ideas: [5, 8, 12], challenges: [10, 15, 30], games: [3, 5, 8], stories: [3, 4, 6], lessons: [3, 4, 5], quizzes: [1, 2, 2], activities: [20, 40, 75], secrets: [1, 2, 3], cinematic: [3, 5, 8], darija: [3, 5, 8], french: [4, 6, 10] }[type];
    return ranges[i % ranges.length];
  };

  // ---------- MESSAGES ----------
  if (alloc.messages) {
    const catList = cats.messages;
    for (let i = 0; i < alloc.messages; i++) {
      add("messages", i, (i, att) => {
        const idx = i + att * 41;
        const tone = catLabel(catList, i);
        const op = F.openers[idx % F.openers.length];
        const atom = A[(idx * 7 + (i % 30)) % A.length];
        const cl = F.closers[(idx * 3 + att) % F.closers.length];
        const ps = F.ps[(idx * 5 + att * 3 + Math.floor(i / 120)) % F.ps.length];
        const [ar1, en1] = fill(op, { nameAr: bank.toAr, nameEn: bank.toEn });
        const ar = `${ar1} ${atom.s[0]} ${cl[0]}\n${ps[0]}`;
        const en = `${en1} ${atom.s[1]} ${cl[1]}\n${ps[1]}`;
        const [dAr, dEn] = desc("messages", i, { t: atom.t[0], tEn: atom.t[1], toneAr: tone.ar, toneEn: tone.en });
        return {
          titleAr: `${tone.ar}: ${atom.t[0]}`, titleEn: `${tone.en}: ${atom.t[1]}`,
          descAr: dAr, descEn: dEn, cat: catList.indexOf(tone), catAr: tone.ar, catEn: tone.en,
          diff: 1, howAr: how("messages", i)[0], howEn: how("messages", i)[1],
          ar, en, dur: dur("messages", i), tags: ["message", "tone:" + tone.en.toLowerCase()],
          _topic: atom.t[1]
        };
      });
    }
  }

  // ---------- IDEAS ----------
  if (alloc.ideas) {
    const catList = cats.ideas;
    for (let i = 0; i < alloc.ideas; i++) {
      add("ideas", i, (i, att) => {
        const idx = i + att * 37;
        const atom = A[(idx * 13 + (i % 5)) % A.length];
        const lead = F.ideaLeads[idx % F.ideaLeads.length];
        const tail = F.ideaTails[(idx * 3 + att) % F.ideaTails.length];
        const p = i % 3;
        const core = p === 0 ? atom.a : p === 1 ? atom.s : atom.q;
        const ar = `${lead[0]} ${core[0]} ${tail[0]}`;
        const en = `${lead[1]} ${core[1]} ${tail[1]}`;
        const c = catLabel(catList, i + Math.floor(i / 10));
        const [dAr, dEn] = desc("ideas", i, { t: atom.t[0], tEn: atom.t[1] });
        return {
          titleAr: `${lead[0]} ${atom.t[0]}`, titleEn: `${lead[1]} ${atom.t[1]}`,
          descAr: dAr, descEn: dEn, cat: catList.indexOf(c), catAr: c.ar, catEn: c.en,
          diff: 1 + (i % 3), howAr: how("ideas", i)[0], howEn: how("ideas", i)[1],
          ar, en, dur: dur("ideas", i), tags: ["idea", "mode:" + p], _topic: atom.t[1]
        };
      });
    }
  }

  // ---------- CHALLENGES ----------
  if (alloc.challenges) {
    const catList = cats.challenges;
    for (let i = 0; i < alloc.challenges; i++) {
      add("challenges", i, (i, att) => {
        const idx = i + att * 43;
        const atom = A[(idx * 17 + (i % 7)) % A.length];
        const fr = F.challengeFrames[idx % F.challengeFrames.length];
        const rw = F.challengeRewards[(idx * 5 + att) % F.challengeRewards.length];
        const c = catLabel(catList, i);
        const [dAr, dEn] = desc("challenges", i, { t: atom.t[0], tEn: atom.t[1], toneAr: c.ar, toneEn: c.en });
        return {
          titleAr: `${c.ar}: ${atom.t[0]}`, titleEn: `${c.en}: ${atom.t[1]}`,
          descAr: dAr, descEn: dEn, cat: catList.indexOf(c), catAr: c.ar, catEn: c.en,
          diff: 1 + (i % 3), howAr: how("challenges", i)[0], howEn: how("challenges", i)[1],
          ar: `${fr[0]} ${atom.a[0]} ${rw[0]}`, en: `${fr[1]} ${atom.a[1]} ${rw[1]}`,
          dur: dur("challenges", i), tags: ["challenge", "cat:" + c.en], _topic: atom.t[1]
        };
      });
    }
  }

  // ---------- GAMES ----------
  if (alloc.games) {
    const nRiddle = alloc.games >= 200 ? 24 : 20;
    const nScr = alloc.games >= 200 ? 40 : 30;
    const nOdd = alloc.games >= 200 ? 36 : 30;
    const nMatch = alloc.games >= 200 ? 60 : 40;
    const nChoice = alloc.games >= 200 ? 40 : 30;
    let gi = 0;
    const gameBase = (i, gtype, titleAr, titleEn, extra) => {
      const [dAr, dEn] = desc("games", i, { t: titleAr.replace(/^[^:]+:\s*/, ""), gtype });
      return {
        titleAr, titleEn, descAr: dAr, descEn: dEn, cat: 0, catAr: cats.games[0].ar, catEn: cats.games[0].en,
        diff: 1 + (i % 3), howAr: how("games", i)[0], howEn: how("games", i)[1],
        dur: dur("games", i), tags: ["game", gtype], ...extra
      };
    };
    for (let i = 0; i < nRiddle; i++, gi++) {
      add("games", gi, (i, att) => {
        const r = bank.riddles[(i + att) % bank.riddles.length];
        const g = gameBase(gi, "riddle", `لغز: ${stripEnd(r.q[0])}`, `Riddle: ${stripEnd(r.q[1])}`, {
          gtype: "riddle", qAr: r.q[0], qEn: r.q[1], hintAr: r.hint[0], hintEn: r.hint[1],
          answer: r.a[1], answerAr: r.a[0], answerEn: r.a[1], accept: [norm(r.a[0]), norm(r.a[1])],
          ar: `اللغز: ${r.q[0]}\nتلميح: ${r.hint[0]}\nالجواب: ${r.a[0]}`,
          en: `Riddle: ${r.q[1]}\nHint: ${r.hint[1]}\nAnswer: ${r.a[1]}`,
          _topic: r.a[1]
        });
        return g;
      });
    }
    for (let i = 0; i < nScr; i++, gi++) {
      add("games", gi, (i, att) => {
        const w = bank.words[(i + att) % bank.words.length];
        const scr = shuffleWord(w.w, i + 7);
        return {
          ...gameBase(gi, "scramble", `رتّب الحروف: ${w.w}`, `Unscramble: ${w.w}`, {
            gtype: "scramble", word: w.w, scrambled: scr, hintAr: w.hint[0], hintEn: w.hint[1],
            answer: w.w, accept: [norm(w.w)],
            ar: `رتّب الحروف: ${scr}\nتلميح: ${w.hint[0]}\nالجواب: ${w.w}`,
            en: `Unscramble: ${scr}\nHint: ${w.hint[1]}\nAnswer: ${w.w}`,
            _topic: w.w
          })
        };
      });
    }
    // odd one out
    const byCat = {};
    bank.words.forEach(w => { (byCat[w.cat] = byCat[w.cat] || []).push(w); });
    const catIds = Object.keys(byCat).filter(k => byCat[k].length >= 3);
    for (let i = 0; i < nOdd; i++, gi++) {
      add("games", gi, (i, att) => {
        const cA = catIds[(i + att) % catIds.length];
        const cB = catIds[(i * 3 + att + 1) % catIds.length];
        if (cA === cB) return null;
        const wA = byCat[cA];
        const wB = byCat[cB];
        const three = [wA[(i) % wA.length], wA[(i + 1) % wA.length], wA[(i + 2) % wA.length]];
        if (new Set(three.map(x => x.w)).size < 3) return null;
        const odd = wB[(i * 5 + att) % wB.length];
        const opts = [...three, odd];
        // deterministic shuffle
        for (let k = 0; k < opts.length; k++) {
          const j = (i * 7 + k * 3 + att) % opts.length;
          [opts[k], opts[j]] = [opts[j], opts[k]];
        }
        const answer = opts.indexOf(odd);
        const catLabelObj = bank.wordCats.find(c => c.id === cA);
        const ar = `أي كلمة لا تنتمي إلى «${catLabelObj.ar}»؟\n${opts.map(o => o.w).join("، ")}\nالجواب: ${odd.w}`;
        const en = `Which word does not belong to “${catLabelObj.en}”?\n${opts.map(o => o.w).join(", ")}\nAnswer: ${odd.w}`;
        return {
          ...gameBase(gi, "odd", `الكلمة الغريبة — ${catLabelObj.ar}`, `Odd one out — ${catLabelObj.en}`, {
            gtype: "odd", qAr: `أي كلمة لا تنتمي إلى «${catLabelObj.ar}»؟`, qEn: `Which word does not belong to “${catLabelObj.en}”?`,
            options: opts.map(o => ({ ar: o.w, en: o.w })), answer,
            explainAr: `الكلمات الثلاث الأخريات من «${catLabelObj.ar}»، و«${odd.w}» من مجموعة أخرى.`,
            explainEn: `The other three belong to “${catLabelObj.en}”, while “${odd.w}” comes from another group.`,
            ar, en, _topic: odd.w
          })
        };
      });
    }
    // match pairs (4 pairs each)
    for (let i = 0; i < nMatch; i++, gi++) {
      add("games", gi, (i, att) => {
        const base = (i * 3 + att) % A.length;
        const set = [0, 7, 13, 19].map((off, k) => A[(base + off + k * (i % 3)) % A.length]);
        if (new Set(set.map(a => a.t[1])).size < 4) return null;
        const pairs = set.map(a => ({ tAr: a.t[0], tEn: a.t[1], sAr: a.s[0], sEn: a.s[1] }));
        return {
          ...gameBase(gi, "match", `طابق العنونة بالعبارة (${i + 1})`, `Match title and line (${i + 1})`, {
            gtype: "match", pairs,
            ar: `طابق كل عنوان بالعبارة المناسبة:\n` + pairs.map(p => `• ${p.tAr} → ${p.sAr}`).join("\n"),
            en: `Match each title with its line:\n` + pairs.map(p => `• ${p.tEn} → ${p.sEn}`).join("\n"),
            _topic: pairs[0].tEn
          })
        };
      });
    }
    // quick choice (both options valid, gentle consequence)
    for (let i = 0; i < nChoice; i++, gi++) {
      add("games", gi, (i, att) => {
        const a1 = A[(i * 11 + att) % A.length];
        const a2 = A[(i * 13 + att * 7 + 11) % A.length];
        if (a1 === a2) return null;
        return {
          ...gameBase(gi, "choice", `اختر خطوتك: ${a1.t[0]}`, `Choose your step: ${a1.t[1]}`, {
            gtype: "choice", qAr: a1.q[0], qEn: a1.q[1],
            options: [{ ar: a1.a[0], en: a1.a[1] }, { ar: a2.a[0], en: a2.a[1] }],
            outcomes: [{ ar: a1.s[0], en: a1.s[1] }, { ar: a2.s[0], en: a2.s[1] }],
            ar: `${a1.q[0]}\nالخيار الأول: ${a1.a[0]}\nالخيار الثاني: ${a2.a[0]}\nالنتيجة الأولى: ${a1.s[0]}\nالنتيجة الثانية: ${a2.s[0]}`,
            en: `${a1.q[1]}\nOption one: ${a1.a[1]}\nOption two: ${a2.a[1]}\nOutcome one: ${a1.s[1]}\nOutcome two: ${a2.s[1]}`,
            _topic: a1.t[1]
          })
        };
      });
    }
  }

  // ---------- STORIES ----------
  if (alloc.stories) {
    const S = F.story;
    for (let i = 0; i < alloc.stories; i++) {
      add("stories", i, (i, att) => {
        const atom = A[(i * 13 + att * 5) % A.length];
        const title = S.titles[(i * 3 + att) % S.titles.length];
        const op = S.open[(i + Math.floor(i / 15) + att) % S.open.length];
        const mid = S.mid[(i * 2 + Math.floor(i / 75) + att * 2) % S.mid.length];
        const turn = S.turn[(i * 3 + Math.floor(i / 150) + att * 3) % S.turn.length];
        const end = S.end[(i * 4 + Math.floor(i / 15) + att * 5) % S.end.length];
        const p1 = fill(op, { t: atom.t[0], tEn: atom.t[1] });
        const p2 = fill(mid, { t: atom.t[0], tEn: atom.t[1] });
        const p3 = fill(turn, { t: atom.t[0], tEn: atom.t[1] });
        const p4 = fill(end, { t: atom.t[0], tEn: atom.t[1] });
        const ar = [p1[0], p2[0] + " " + atom.s[0], p3[0] + " " + atom.a[0], p4[0]].join("\n\n");
        const en = [p1[1], p2[1] + " " + atom.s[1], p3[1] + " " + atom.a[1], p4[1]].join("\n\n");
        const c = catLabel(cats.stories, i + Math.floor(i / 12));
        const [dAr, dEn] = desc("stories", i, { t: atom.t[0], tEn: atom.t[1], title: title[0], titleEn: title[1] });
        return {
          titleAr: title[0], titleEn: title[1], descAr: dAr, descEn: dEn,
          cat: cats.stories.indexOf(c), catAr: c.ar, catEn: c.en, diff: 1 + (i % 3),
          howAr: how("stories", i)[0], howEn: how("stories", i)[1], ar, en, dur: dur("stories", i),
          tags: ["story"], _topic: atom.t[1],
          paras: [{ ar: p1[0], en: p1[1] }, { ar: p2[0] + " " + atom.s[0], en: p2[1] + " " + atom.s[1] }, { ar: p3[0] + " " + atom.a[0], en: p3[1] + " " + atom.a[1] }, { ar: p4[0], en: p4[1] }]
        };
      });
    }
  }

  // ---------- LESSONS ----------
  if (alloc.lessons) {
    const variants = COMMON.lessonSuffix;
    const why = F.lessonWhyFrames;
    for (let i = 0; i < alloc.lessons; i++) {
      add("lessons", i, (i, att) => {
        const atom = A[(Math.floor(i / 10) + att) % A.length];
        const v = i % 10;
        const sfx = variants[v];
        const c = catLabel(cats.lessons, Math.floor(i / 10) % cats.lessons.length);
        let factAr, factEn, tipAr, tipEn;
        if (v === 0) { factAr = atom.s[0]; factEn = atom.s[1]; tipAr = atom.a[0]; tipEn = atom.a[1]; }
        else if (v === 1) { factAr = atom.a[0]; factEn = atom.a[1]; tipAr = atom.s[0]; tipEn = atom.s[1]; }
        else if (v === 2) { const w = fill(why[i % why.length], { t: atom.t[0], tEn: atom.t[1] }); factAr = w[0] + " " + atom.s[0]; factEn = w[1] + " " + atom.s[1]; tipAr = atom.a[0]; tipEn = atom.a[1]; }
        else if (v === 3) { factAr = atom.q[0]; factEn = atom.q[1]; tipAr = atom.s[0]; tipEn = atom.s[1]; }
        else if (v === 4) { factAr = atom.s[0] + " " + atom.a[0]; factEn = atom.s[1] + " " + atom.a[1]; tipAr = atom.q[0]; tipEn = atom.q[1]; }
        else if (v === 5) { factAr = F.lessonPrefix.exercise[0] + " " + atom.a[0]; factEn = F.lessonPrefix.exercise[1] + " " + atom.a[1]; tipAr = atom.s[0]; tipEn = atom.s[1]; }
        else if (v === 6) { const p = F.ps[i % F.ps.length]; factAr = F.lessonPrefix.note[0] + " " + atom.s[0]; factEn = F.lessonPrefix.note[1] + " " + atom.s[1]; tipAr = p[0]; tipEn = p[1]; }
        else if (v === 7) { factAr = F.lessonPrefix.example[0] + " " + atom.s[0]; factEn = F.lessonPrefix.example[1] + " " + atom.s[1]; tipAr = atom.a[0]; tipEn = atom.a[1]; }
        else if (v === 8) { factAr = F.lessonPrefix.reminder[0] + " " + atom.s[0]; factEn = F.lessonPrefix.reminder[1] + " " + atom.s[1]; tipAr = atom.a[0]; tipEn = atom.a[1]; }
        else { const p9 = F.ps[i % F.ps.length]; factAr = atom.a[0] + " " + p9[0]; factEn = atom.a[1] + " " + p9[1]; tipAr = atom.q[0]; tipEn = atom.q[1]; }
        const [dAr, dEn] = desc("lessons", i, { t: atom.t[0], tEn: atom.t[1] });
        return {
          titleAr: atom.t[0] + (sfx[0] || ""), titleEn: atom.t[1] + (sfx[1] || ""),
          descAr: dAr, descEn: dEn, cat: cats.lessons.indexOf(c), catAr: c.ar, catEn: c.en,
          diff: 1 + (v % 3), howAr: how("lessons", i)[0], howEn: how("lessons", i)[1],
          ar: factAr, en: factEn, tipAr, tipEn, dur: dur("lessons", i),
          tags: ["lesson", "variant:" + v], _topic: atom.t[1]
        };
      });
    }
  }

  // ---------- QUIZZES ----------
  if (alloc.quizzes) {
    const fields = ["s", "a", "q", "s", "a", "s", "s"];
    const nForms = alloc.quizzes >= 200 ? 7 : 5;
    for (let i = 0; i < alloc.quizzes; i++) {
      add("quizzes", i, (i, att) => {
        const aidx = (i % A.length + att) % A.length;
        const form = Math.floor(i / A.length) % nForms;
        const atom = A[aidx];
        const fld = fields[form];
        const q = fill(F.quizFrames[form], { t: atom.t[0], tEn: atom.t[1] });
        const correct = atom[fld];
        const wrong = [];
        const offs = [7, 13, 19, 23];
        for (const off of offs) {
          const w = A[(aidx + off) % A.length][fld];
          if (w && norm(w[0]) !== norm(correct[0]) && norm(w[1]) !== norm(correct[1]) && !wrong.some(x => norm(x[1]) === norm(w[1]))) wrong.push(w);
          if (wrong.length === 3) break;
        }
        if (wrong.length < 3) return null;
        const options = [correct, ...wrong];
        const pos = (i * 3 + form + att) % 4;
        [options[0], options[pos]] = [options[pos], options[0]];
        const sc = catLabel(cats.lessons, form % cats.lessons.length);
        const [dAr, dEn] = desc("quizzes", i, { t: atom.t[0], tEn: atom.t[1] });
        return {
          titleAr: `سؤال: ${atom.t[0]}`, titleEn: `Question: ${atom.t[1]}`,
          descAr: dAr, descEn: dEn, cat: cats.lessons.indexOf(sc), catAr: sc.ar, catEn: sc.en,
          diff: 1 + (form % 3), howAr: how("quizzes", i)[0], howEn: how("quizzes", i)[1],
          qAr: q[0], qEn: q[1],
          options: options.map(o => ({ ar: o[0], en: o[1] })),
          answer: pos,
          explainAr: `${atom.t[0]}: ${correct[0]}`, explainEn: `${atom.t[1]}: ${correct[1]}`,
          ar: `${q[0]}\n` + options.map((o, k) => `${"أبجد"[k] || k + 1}) ${o[0]}`).join("\n") + `\nالجواب: ${correct[0]}`,
          en: `${q[1]}\n` + options.map((o, k) => `${"ABCD"[k]}) ${o[1]}`).join("\n") + `\nAnswer: ${correct[1]}`,
          dur: dur("quizzes", i), tags: ["quiz"], _topic: atom.t[1]
        };
      });
    }
  }

  // ---------- ACTIVITIES ----------
  if (alloc.activities) {
    const wF = F.activityWeekly, mF = F.activityMonthly, dF = F.activityDaily;
    for (let i = 0; i < alloc.activities; i++) {
      add("activities", i, (i, att) => {
        let period, key, date, atom, frame, titleBase, idx = i + Math.floor(i / 52) * (att + 1);
        if (i < 52) {
          period = "weekly"; key = `2027-W${pad(i + 1, 2)}`; date = addDays("2027-01-01", i * 7);
          atom = A[(i * 7 + att) % A.length]; frame = wF[i % wF.length];
          titleBase = { ar: `أسبوع ${i + 1} — ${atom.t[0]}`, en: `Week ${i + 1} — ${atom.t[1]}` };
        } else if (i < 64) {
          const m = i - 52;
          period = "monthly"; key = `2027-M${pad(m + 1, 2)}`; date = dateOf(2027, m + 1, 1);
          atom = A[(m * 5 + att) % A.length]; frame = mF[m % mF.length];
          const month = COMMON.months[m];
          titleBase = { ar: `${month.ar} — ${atom.t[0]}`, en: `${month.en} — ${atom.t[1]}` };
        } else {
          const j = i - 64;
          const dayOfYear = 1 + ((j * 3) % 365);
          period = "daily"; key = `2027-D${pad(dayOfYear, 3)}`; date = addDays("2027-01-01", dayOfYear - 1);
          atom = A[(j * 11 + att) % A.length]; frame = dF[j % dF.length];
          titleBase = { ar: `يوم ${dayOfYear} — ${atom.t[0]}`, en: `Day ${dayOfYear} — ${atom.t[1]}` };
        }
        const [dAr, dEn] = desc("activities", i, { t: atom.t[0], tEn: atom.t[1], date });
        return {
          titleAr: titleBase.ar, titleEn: titleBase.en, descAr: dAr, descEn: dEn,
          cat: period === "weekly" ? 0 : period === "monthly" ? 1 : 2,
          catAr: period === "weekly" ? "أسبوعي" : period === "monthly" ? "شهري" : "يومي",
          catEn: period === "weekly" ? "Weekly" : period === "monthly" ? "Monthly" : "Daily",
          diff: 1 + (i % 3), howAr: how("activities", i)[0], howEn: how("activities", i)[1],
          ar: `${frame[0]} ${atom.a[0]} ${F.challengeRewards[(i * 3 + att) % F.challengeRewards.length][0]}`,
          en: `${frame[1]} ${atom.a[1]} ${F.challengeRewards[(i * 3 + att) % F.challengeRewards.length][1]}`,
          dur: dur("activities", i), period, key, date, tags: ["activity", period], _topic: atom.t[1]
        };
      });
    }
  }

  // ---------- SECRETS ----------
  if (alloc.secrets) {
    const nDoor = 30;
    const nGift = alloc.secrets >= 200 ? 90 : 60;
    const nWhisper = alloc.secrets >= 200 ? 80 : 60;
    let si = 0;
    for (let i = 0; i < nDoor; i++, si++) {
      add("secrets", si, (i, att) => {
        const w = bank.words[(i + att) % bank.words.length];
        const atom = A[(i * 11 + att) % A.length];
        const fr = F.doorFrames[i % F.doorFrames.length];
        return {
          kind: "door", code: w.w, titleAr: `باب سري: ${atom.t[0]}`, titleEn: `Secret door: ${atom.t[1]}`,
          hintAr: w.hint[0], hintEn: w.hint[1], ar: `${fr[0]} ${atom.s[0]}`, en: `${fr[1]} ${atom.s[1]}`,
          descAr: `باب سري بكلمة سر من كلمة: ${w.hint[0]}`, descEn: `A secret door whose passcode is hinted by: ${w.hint[1]}`,
          cat: 0, catAr: "باب سري", catEn: "Secret door", diff: 2,
          howAr: "اكتب كلمة السر الظاهرة في التلميح.", howEn: "Type the passcode shown in the hint.",
          dur: 2, tags: ["secret", "door"], _topic: atom.t[1]
        };
      });
    }
    for (let i = 0; i < nGift; i++, si++) {
      add("secrets", si, (i, att) => {
        const atom = A[(i * 7 + att) % A.length];
        const fr = F.giftFrames[i % F.giftFrames.length];
        const hint = F.huntFrames[i % F.huntFrames.length];
        return {
          kind: "gift", titleAr: `هدية مخفية: ${atom.t[0]}`, titleEn: `Hidden gift: ${atom.t[1]}`,
          hintAr: fill(hint, { t: atom.t[0] })[0], hintEn: fill(hint, { t: atom.t[1] })[1],
          ar: `${fr[0]} ${atom.s[0]}`, en: `${fr[1]} ${atom.s[1]}`,
          descAr: "هدية صغيرة مخفية تنتظر من يبحث عنها.", descEn: "A small hidden gift waiting to be found.",
          cat: 1, catAr: "هدية مخفية", catEn: "Hidden gift", diff: 1,
          howAr: "ابحث عنها في صفحة البحث عن الهدايا ثم اضغط عليها.", howEn: "Find it on the gift-hunt scene, then tap it.",
          dur: 2, tags: ["secret", "gift"], _topic: atom.t[1]
        };
      });
    }
    for (let i = 0; i < nWhisper; i++, si++) {
      add("secrets", si, (i, att) => {
        const atom = A[(i * 13 + att) % A.length];
        const fr = F.whisperFrames[i % F.whisperFrames.length];
        const ps = F.ps[i % F.ps.length];
        return {
          kind: "whisper", titleAr: `همسة: ${atom.t[0]}`, titleEn: `Whisper: ${atom.t[1]}`,
          hintAr: "اضغط لتسمع الهمسة", hintEn: "Tap to hear the whisper",
          ar: `${fr[0]} ${atom.s[0]} ${ps[0]}`, en: `${fr[1]} ${atom.s[1]} ${ps[1]}`,
          descAr: "همسة قصيرة تُفتح بضغطة واحدة.", descEn: "A short whisper revealed with one tap.",
          cat: 2, catAr: "همسة", catEn: "Whisper", diff: 1,
          howAr: "اضغط على الهمسة لتظهر.", howEn: "Tap the whisper to reveal it.",
          dur: 1, tags: ["secret", "whisper"], _topic: atom.t[1]
        };
      });
    }
  }

  // ---------- CINEMATIC / INTERACTIVE ----------
  if (alloc.cinematic) {
    const nScene = alloc.cinematic >= 350 ? 100 : 95;
    const nInter = alloc.cinematic >= 350 ? 80 : 70;
    const nCard = alloc.cinematic >= 350 ? 90 : 80;
    const nMono = alloc.cinematic - nScene - nInter - nCard;
    let ci = 0;
    const cinemaBase = (i, kind, titleAr, titleEn, extra) => {
      const [dAr, dEn] = desc("cinematic", i, { t: titleAr.replace(/^[^:]+:\s*/, ""), kind });
      return {
        ctype: kind, titleAr, titleEn, descAr: dAr, descEn: dEn,
        cat: ["scene", "interactive", "card", "monologue"].indexOf(kind), catAr: cats.cinematic[["scene", "interactive", "card", "monologue"].indexOf(kind)].ar,
        catEn: cats.cinematic[["scene", "interactive", "card", "monologue"].indexOf(kind)].en,
        diff: 1 + (i % 3), howAr: how("cinematic", i)[0], howEn: how("cinematic", i)[1],
        dur: dur("cinematic", i), tags: ["cinematic", kind], ...extra
      };
    };
    for (let i = 0; i < nScene; i++, ci++) {
      add("cinematic", ci, (i, att) => {
        const atom = A[(i * 7 + att) % A.length];
        const fr = F.cinematicScene[((i + Math.floor(i / 30) + att) % F.cinematicScene.length)];
        const [a1, b1] = fill(fr, { t: atom.t[0], tEn: atom.t[1] });
        const ps = F.ps[(i * 3 + att) % F.ps.length];
        const beats = [
          { ar: a1, en: b1 },
          { ar: atom.s[0], en: atom.s[1] },
          { ar: atom.a[0], en: atom.a[1] },
          { ar: ps[0], en: ps[1] }
        ];
        return cinemaBase(i, "scene", `مشهد: ${atom.t[0]}`, `Scene: ${atom.t[1]}`, {
          beats, ar: beats.map(b => b.ar).join("\n"), en: beats.map(b => b.en).join("\n"), _topic: atom.t[1]
        });
      });
    }
    for (let i = 0; i < nInter; i++, ci++) {
      add("cinematic", ci, (i, att) => {
        const a1 = A[(i * 11 + att) % A.length];
        const a2 = A[(i * 13 + att * 7 + 11) % A.length];
        if (a1 === a2) return null;
        const fr = F.cinematicInteract[i % F.cinematicInteract.length];
        const [q1, q2] = fill(fr, { t: a1.t[0], tEn: a1.t[1] });
        return cinemaBase(i, "interactive", `مشهد تفاعلي: ${a1.t[0]}`, `Interactive scene: ${a1.t[1]}`, {
          qAr: a1.q[0] + " " + q1, qEn: a1.q[1] + " " + q2,
          options: [{ ar: a1.a[0], en: a1.a[1] }, { ar: a2.a[0], en: a2.a[1] }],
          outcomes: [{ ar: a1.s[0], en: a1.s[1] }, { ar: a2.s[0], en: a2.s[1] }],
          ar: `${a1.q[0]}\n١) ${a1.a[0]} → ${a1.s[0]}\n٢) ${a2.a[0]} → ${a2.s[0]}`,
          en: `${a1.q[1]}\n1) ${a1.a[1]} → ${a1.s[1]}\n2) ${a2.a[1]} → ${a2.s[1]}`,
          _topic: a1.t[1]
        });
      });
    }
    for (let i = 0; i < nCard; i++, ci++) {
      add("cinematic", ci, (i, att) => {
        const atom = A[(i * 13 + att) % A.length];
        const fr = F.cinematicCard[i % F.cinematicCard.length];
        const [c1, c2] = fill(fr, { t: atom.t[0], tEn: atom.t[1] });
        const ps = F.ps[(i * 3) % F.ps.length];
        return cinemaBase(i, "card", `بطاقة: ${atom.t[0]}`, `Card: ${atom.t[1]}`, {
          ar: `${c1} ${atom.s[0]}\n${ps[0]}`, en: `${c2} ${atom.s[1]}\n${ps[1]}`, _topic: atom.t[1]
        });
      });
    }
    for (let i = 0; i < nMono; i++, ci++) {
      add("cinematic", ci, (i, att) => {
        const atom = A[(i * 17 + att) % A.length];
        const fr = F.cinematicMono[i % F.cinematicMono.length];
        const [m1, m2] = fill(fr, { t: atom.t[0], tEn: atom.t[1] });
        return cinemaBase(i, "monologue", `مناجاة: ${atom.t[0]}`, `Monologue: ${atom.t[1]}`, {
          ar: `${m1}\n${atom.s[0]} ${atom.a[0]}`, en: `${m2}\n${atom.s[1]} ${atom.a[1]}`, _topic: atom.t[1]
        });
      });
    }
  }

  // ---------- LANGUAGE PACKS (darija / french) ----------
  ["darija", "french"].forEach(langType => {
    if (!alloc[langType]) return;
    const pack = bank.langPack && bank.langPack[langType];
    if (!pack) return;
    const terms = pack.terms;
    const nAngles = Math.ceil(alloc[langType] / terms.length);
    for (let i = 0; i < alloc[langType]; i++) {
      add(langType, i, (i, att) => {
        const ti = (i % terms.length + att) % terms.length;
        const angle = Math.floor(i / terms.length) % nAngles;
        const tm = terms[ti];
        const langLabel = langType === "darija" ? "الدارجة المغربية" : "الفرنسية";
        const langLabelEn = langType === "darija" ? "Moroccan Darija" : "French";
        const base = {
          cat: tm.cat, catAr: tm.catAr, catEn: tm.catEn,
          diff: tm.diff || 1, dur: dur(langType, i), tags: [langType, "level:" + (tm.level || "A1")],
          term: tm.term, level: tm.level || "A1", _topic: tm.term
        };
        let titleAr, titleEn, ar, en, extra = {};
        if (angle === 0) {
          titleAr = `${langLabel}: ${tm.term}`; titleEn = `${langLabelEn}: ${tm.term}`;
          ar = `${tm.term}${tm.pron ? ` (${tm.pron})` : ""} — ${tm.ar}\nمثال: ${tm.ex} — ${tm.exAr}`;
          en = `${tm.term}${tm.pron ? ` (${tm.pron})` : ""} — ${tm.en}\nExample: ${tm.ex} — ${tm.exEn}`;
        } else if (angle === 1) {
          titleAr = `جملة بـ«${tm.term}»`; titleEn = `A sentence with “${tm.term}”`;
          ar = `${tm.ex}\nالمعنى: ${tm.exAr}`; en = `${tm.ex}\nMeaning: ${tm.exEn}`;
        } else if (angle === 2) {
          titleAr = `استخدام «${tm.term}»`; titleEn = `Using “${tm.term}”`;
          ar = `${tm.tipAr}\nمثال: ${tm.ex}`; en = `${tm.tipEn}\nExample: ${tm.ex}`;
        } else if (angle === 3) {
          titleAr = `بطاقة سؤال: ${tm.term}`; titleEn = `Question card: ${tm.term}`;
          ar = `كيف تقول «${tm.ar}» بـ${langLabel}؟\nالجواب: ${tm.term}\nمثال: ${tm.ex}`;
          en = `How do you say “${tm.en}” in ${langLabelEn}?\nAnswer: ${tm.term}\nExample: ${tm.ex}`;
        } else if (angle === 4) {
          titleAr = `أكمل الجملة: ${tm.term}`; titleEn = `Complete the line: ${tm.term}`;
          ar = `أكمل: «${tm.ex.replace(new RegExp(tm.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"), "_____")}»\nالتلميح: ${tm.ar}\nالجواب: ${tm.term}`;
          en = `Complete: “${tm.ex.replace(new RegExp(tm.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"), "_____")}”\nHint: ${tm.en}\nAnswer: ${tm.term}`;
        } else if (angle === 5) {
          titleAr = `تذكّر: ${tm.term}`; titleEn = `Remember: ${tm.term}`;
          ar = `اربط «${tm.term}» بمعنى «${tm.ar}». ${tm.tipAr}`;
          en = `Link “${tm.term}” to “${tm.en}”. ${tm.tipEn}`;
        } else if (angle === 6) {
          titleAr = `تدرّب على النطق: ${tm.term}`; titleEn = `Pronunciation drill: ${tm.term}`;
          ar = `ردّد ببطء: ${tm.term}${tm.pron ? ` (${tm.pron})` : ""} ثلاث مرات، ثم قل: ${tm.ex}`;
          en = `Say it slowly three times: ${tm.term}${tm.pron ? ` (${tm.pron})` : ""}, then say: ${tm.ex}`;
        } else if (angle === 7) {
          titleAr = `اكتب جملة: ${tm.term}`; titleEn = `Write a line: ${tm.term}`;
          ar = `اكتب جملة جديدة من عندك تستخدم فيها «${tm.term}» (${tm.ar}).\nمثال للإلهام: ${tm.ex}`;
          en = `Write your own sentence using “${tm.term}” (${tm.en}).\nInspiration: ${tm.ex}`;
        } else {
          titleAr = `ثقافة: ${tm.term}`; titleEn = `Culture: ${tm.term}`;
          ar = `${tm.tipAr}\nعبارة: ${tm.ex} — ${tm.exAr}`;
          en = `${tm.tipEn}\nPhrase: ${tm.ex} — ${tm.exEn}`;
        }
        const dAr = `محتوى ${langLabel} (${tm.level || "A1"}): ${tm.ar} — بطاقة ${angle + 1}.`;
        const dEn = `${langLabelEn} item (${tm.level || "A1"}): ${tm.en} — card ${angle + 1}.`;
        return {
          ...base, ...extra, titleAr, titleEn, descAr: dAr, descEn: dEn,
          howAr: angle === 7 ? "استخدم دفترك أو مساحة الكتابة لحفظ جملتك." : "اقرأ بهدوء وردّد بصوت منخفض مرة واحدة.",
          howEn: angle === 7 ? "Use a notebook or the writing space to keep your line." : "Read quietly and repeat once under your breath.",
          ar, en, angle
        };
      });
    }
  });

  // ---------------------------------------------------------------- specials
  const specials = {};
  const reasonF = F.reasonFrames;
  specials.reasons = makeList(100, i => {
    const atom = A[(i * 7) % A.length];
    const fr = reasonF[i % reasonF.length];
    const tail = F.ideaTails[(i * 3) % F.ideaTails.length];
    const a = fill(fr, { t: atom.t[0], tEn: atom.t[1] });
    return { id: `${bankId}-reason-${pad(i + 1, 3)}`, ar: `${a[0]} ${atom.s[0]} ${tail[0]}`, en: `${a[1]} ${atom.s[1]} ${tail[1]}` };
  });
  specials.stars = makeList(60, i => {
    const atom = A[(i * 11) % A.length];
    const names = bank.starNames || [["نجمة صغيرة", "A small star"], ["نجمة الحب", "The love star"], ["نجمة الليل", "The night star"], ["نجمة الأمل", "The hope star"], ["نجمة الحديقة", "The garden star"], ["نجمة الفرح", "The joy star"]];
    const nm = names[i % names.length];
    const cl = F.closers[(i * 5) % F.closers.length];
    return { id: `${bankId}-star-${pad(i + 1, 3)}`, nameAr: nm[0], nameEn: nm[1], ar: `${atom.s[0]} ${cl[0]}`, en: `${atom.s[1]} ${cl[1]}` };
  });
  specials.museum = makeList(12, i => {
    const atom = A[(i * 2) % A.length];
    const fr = F.museumFrames[i % F.museumFrames.length];
    const h = fill(fr, { t: atom.t[0], tEn: atom.t[1] });
    return { id: `exhibit-${i + 1}`, titleAr: atom.t[0], titleEn: atom.t[1], ar: h[0] + " " + atom.s[0], en: h[1] + " " + atom.s[1], noteAr: atom.a[0], noteEn: atom.a[1] };
  });
  specials.gifts = makeList(12, i => {
    const atom = A[(i * 3) % A.length];
    const fr = F.giftFrames[i % F.giftFrames.length];
    return { id: `giftbox-${i + 1}`, titleAr: `صندوق ${i + 1}: ${atom.t[0]}`, titleEn: `Box ${i + 1}: ${atom.t[1]}`, ar: fr[0] + " " + atom.s[0], en: fr[1] + " " + atom.s[1] };
  });
  specials.envelope = makeList(8, i => {
    const atom = A[(i * 5) % A.length];
    const cl = F.closers[(i * 3) % F.closers.length];
    const delays = [24, 72, 168, 24, 48, 336, 72, 168];
    return { id: `env-${i + 1}`, delayHours: delays[i], titleAr: `مغلّف: ${atom.t[0]}`, titleEn: `Envelope: ${atom.t[1]}`, ar: `${atom.s[0]} ${cl[0]}`, en: `${atom.s[1]} ${cl[1]}` };
  });
  const futureDates = ["2027-01-01", "2027-03-01", "2027-06-01", "2027-09-01", "2027-12-31", "2028-01-01", "2028-06-01", "2029-01-01", "2030-01-01", "2031-01-01", "2032-01-01", "2035-01-01"];
  specials.futureLetters = makeList(12, i => {
    const atom = A[(i * 7 + 3) % A.length];
    const fr = F.futureFrames[i % F.futureFrames.length];
    const h = fill(fr, { t: atom.t[0], tEn: atom.t[1] });
    const year = futureDates[i].slice(0, 4);
    return { id: `future-${i + 1}`, openOn: futureDates[i], titleAr: `رسالة إلى ${year}`, titleEn: `Letter to ${year}`, ar: `${h[0]} ${atom.s[0]} ${atom.a[0]}`, en: `${h[1]} ${atom.s[1]} ${atom.a[1]}` };
  });
  specials.wishes = makeList(24, i => {
    const atom = A[(i * 5) % A.length];
    const fr = F.wishFrames[i % F.wishFrames.length];
    const w = fill(fr, { t: atom.t[0], tEn: atom.t[1] });
    return { id: `wish-${i + 1}`, titleAr: atom.t[0], titleEn: atom.t[1], ar: w[0] + " " + atom.s[0], en: w[1] + " " + atom.s[1] };
  });
  specials.futureWishes = makeList(20, i => {
    const atom = A[(i * 9) % A.length];
    const fr = F.wishFrames[(i + 2) % F.wishFrames.length];
    const w = fill(fr, { t: atom.t[0], tEn: atom.t[1] });
    return { id: `fwish-${i + 1}`, ar: w[0] + " " + atom.a[0], en: w[1] + " " + atom.a[1] };
  });
  specials.neverSaid = makeList(30, i => {
    const atom = A[(i * 7) % A.length];
    const fr = F.neverFrames[i % F.neverFrames.length];
    const h = fill(fr, { t: atom.t[0], tEn: atom.t[1] });
    return { id: `never-${i + 1}`, ar: h[0] + " " + atom.s[0], en: h[1] + " " + atom.s[1] };
  });
  specials.dictionary = makeList(30, i => {
    const atom = A[i % A.length];
    return { id: `word-${i + 1}`, termAr: atom.t[0], termEn: atom.t[1], ar: atom.s[0], en: atom.s[1], exampleAr: atom.a[0], exampleEn: atom.a[1] };
  });
  specials.duas = bank.duas.map((d, i) => ({ id: `dua-${i + 1}`, titleAr: d.t[0], titleEn: d.t[1], ar: d.b[0], en: d.b[1] }));
  specials.support = makeList(20, i => {
    const atom = A[(i * 11) % A.length];
    const fr = F.supportFrames[i % F.supportFrames.length];
    const h = fill(fr, { t: atom.t[0], tEn: atom.t[1] });
    return { id: `support-${i + 1}`, ar: h[0] + " " + atom.s[0], en: h[1] + " " + atom.s[1] };
  });
  specials.pickOne = makeList(12, i => {
    const a1 = A[(i * 5) % A.length], a2 = A[(i * 5 + 9) % A.length];
    return { id: `pick-${i + 1}`, qAr: F.pickQuestions[i % F.pickQuestions.length][0], qEn: F.pickQuestions[i % F.pickQuestions.length][1], aAr: a1.s[0], aEn: a1.s[1], bAr: a2.s[0], bEn: a2.s[1], labelA: a1.t[0], labelB: a2.t[0], labelAEn: a1.t[1], labelBEn: a2.t[1] };
  });
  specials.butterfly = makeList(12, i => {
    const atom = A[(i * 13) % A.length];
    return { id: `bf-${i + 1}`, ar: atom.s[0] + " " + F.closers[i % F.closers.length][0], en: atom.s[1] + " " + F.closers[i % F.closers.length][1] };
  });
  specials.hearts = makeList(12, i => {
    const atom = A[(i * 17) % A.length];
    return { id: `heart-${i + 1}`, ar: atom.s[0], en: atom.s[1] };
  });
  specials.numbers = makeList(31, i => {
    const m = items.messages[(i * 11) % items.messages.length];
    return { id: `num-${i + 1}`, ar: m.ar, en: m.en };
  });
  specials.sevenDay = makeList(7, i => {
    const atom = A[(i * 4 + 1) % A.length];
    return { id: `day-${i + 1}`, day: i + 1, titleAr: `اليوم ${i + 1}: ${atom.t[0]}`, titleEn: `Day ${i + 1}: ${atom.t[1]}`, ar: atom.a[0], en: atom.a[1] };
  });
  specials.wheel = makeList(24, i => {
    const atom = A[(i * 7) % A.length];
    return { id: `wheel-${i + 1}`, labelAr: atom.t[0], labelEn: atom.t[1], ar: atom.s[0] + " " + atom.a[0], en: atom.s[1] + " " + atom.a[1] };
  });
  specials.hunt = makeList(12, i => {
    const atom = A[(i * 3) % A.length];
    return { id: `hunt-${i + 1}`, titleAr: atom.t[0], titleEn: atom.t[1], hintAr: F.huntFrames[i % F.huntFrames.length][0], hintEn: F.huntFrames[i % F.huntFrames.length][1], ar: atom.s[0], en: atom.s[1] };
  });
  specials.apologies = F.apologyPrompts.map((p, i) => ({ id: `apol-${i + 1}`, ar: p[0], en: p[1] }));
  specials.film = { titleAr: bank.filmTitle[0], titleEn: bank.filmTitle[1], scenes: makeList(5, i => {
    const atom = A[(i * 6 + 2) % A.length];
    const fr = F.cinematicScene[i % F.cinematicScene.length];
    const h = fill(fr, { t: atom.t[0], tEn: atom.t[1] });
    return { ar: h[0] + " " + atom.s[0], en: h[1] + " " + atom.s[1] };
  }) };
  specials.certificate = { titleAr: bank.certTitle[0], titleEn: bank.certTitle[1], ar: bank.certBody[0], en: bank.certBody[1] };
  specials.closing = { titleAr: bank.closingTitle[0], titleEn: bank.closingTitle[1], ar: bank.closingAr, en: bank.closingEn };
  specials.capsule = { titleAr: "كبسولة الزمن — ٣١ ديسمبر ٢٠٢٧", titleEn: "Time capsule — 31 December 2027", ar: "اكتب هنا رسالة إلى نفسك في نهاية ٢٠٢٧، وستُفتح في ٣١ ديسمبر ٢٠٢٧.", en: "Write a letter to yourself for the end of 2027; it opens on 31 December 2027." };
  specials.calendarSurprises = makeList(12, m => {
    const atom = A[(m * 2 + 1) % A.length];
    const month = COMMON.months[m];
    return { m: m + 1, titleAr: `${month.ar}: ${atom.t[0]}`, titleEn: `${month.en}: ${atom.t[1]}`, ar: atom.s[0] + " " + F.giftFrames[m % F.giftFrames.length][0], en: atom.s[1] + " " + F.giftFrames[m % F.giftFrames.length][1] };
  });
  specials.newyear = { ar: bank.newyearAr, en: bank.newyearEn };

  // ---------------------------------------------------------------- review (automated)
  const review = { rules: ["required fields", "bilingual non-empty", "min length", "no placeholder text", "tone check for sibling/mom worlds", "quiz structure", "unique content key"], passed: 0, failed: 0, failures: [] };
  const allItems = Object.values(items).flat();
  for (const it of allItems) {
    const problems = [];
    ["titleAr", "titleEn", "descAr", "descEn", "ar", "en", "howAr", "howEn"].forEach(f => { if (!it[f] || String(it[f]).trim().length < 2) problems.push("missing:" + f); });
    if ((it.ar || "").length < 10) problems.push("short:ar");
    if ((it.en || "").length < 10) problems.push("short:en");
    if (!(it.dur > 0)) problems.push("dur");
    if (/lorem|TODO|undefined|\[object/i.test(it.ar + it.en)) problems.push("placeholder");
    if (SIBLING_WORLDS.has(bankId)) {
      const txt = (it.ar + " " + it.en).toLowerCase();
      for (const b of BANNED_SIBLING) if (txt.includes(b.toLowerCase())) problems.push("tone:" + b);
    }
    if (it.type === "quizzes") {
      if (!Array.isArray(it.options) || it.options.length !== 4) problems.push("quiz:options");
      if (new Set(it.options.map(o => norm(o.ar) + norm(o.en))).size !== 4) problems.push("quiz:dupOptions");
      if (!(it.answer >= 0 && it.answer < 4)) problems.push("quiz:answer");
    }
    if (it.type === "games") {
      if (!it.gtype) problems.push("game:gtype");
      if (it.gtype === "odd" && !(it.answer >= 0 && it.answer < 4)) problems.push("game:answer");
      if (it.gtype === "match" && (!it.pairs || it.pairs.length !== 4)) problems.push("game:pairs");
    }
    if (it.type === "secrets" && it.kind === "door" && !it.code) problems.push("secret:code");
    if (problems.length) { review.failed++; review.failures.push({ id: it.id, problems }); }
    else review.passed++;
  }

  const counts = {};
  let total = 0;
  Object.keys(alloc).forEach(t => { counts[t] = (items[t] || []).length; total += counts[t]; });
  const missing = {};
  Object.keys(alloc).forEach(t => { missing[t] = Math.max(0, alloc[t] - counts[t]); });
  const catalog = [];
  Object.keys(alloc).forEach(t => catalog.push({ type: t, target: alloc[t], created: counts[t], missing: missing[t], reviewPassed: (items[t] || []).length }));
  const reviewSummary = {
    reviewed: allItems.length, passed: review.passed, failed: review.failed,
    duplicates: dupes.length, missingTotal: Object.values(missing).reduce((a, b) => a + b, 0),
    pct: total ? Math.round((review.passed / total) * 1000) / 10 : 0,
    rules: review.rules, failuresSample: review.failures.slice(0, 20),
    automated: true, note: "Automated rule-based review. Human editorial review is recommended before sharing."
  };

  const world = {
    meta: {
      id: bankId, nameAr: bank.nameAr, nameEn: bank.nameEn, sig: bank.sig, pass: bank.pass,
      taglineAr: bank.taglineAr, taglineEn: bank.taglineEn,
      introAr: bank.introAr, introEn: bank.introEn,
      themeColor: bank.themeColor, toAr: bank.toAr, toEn: bank.toEn,
      target: EXPECTED_TOTAL, total, counts, catalog, review: reviewSummary,
      months: COMMON.months, builtAt: new Date().toISOString()
    },
    areas: bank.areas,
    cats,
    content: items,
    specials,
    personality: bank.personality || { ar: bank.taglineAr, en: bank.taglineEn },
    legend: bank.legend || {},
    finale: bank.finale || {},
    storyStudio: bank.storyStudio || {}
  };
  return { world, report: { id: bankId, target: EXPECTED_TOTAL, total, counts, review: reviewSummary, dupes: dupes.length } };
}

// ---------------------------------------------------------------- run
const targetIds = process.argv[2] ? [process.argv[2]] : Object.keys(BANKS);
fs.mkdirSync(OUT, { recursive: true });
let report = {};
const reportPath = REPORT;
if (fs.existsSync(reportPath)) { try { report = JSON.parse(fs.readFileSync(reportPath, "utf8")); } catch { report = {}; } }

for (const id of targetIds) {
  const bank = BANKS[id];
  if (!bank) { console.error("Unknown world", id); process.exit(1); }
  const t0 = Date.now();
  const { world, report: r } = buildWorld(id, bank, ALLOC[id]);
  if (world.meta.total !== EXPECTED_TOTAL) {
    console.error(`[${id}] total ${world.meta.total} != ${EXPECTED_TOTAL}`);
  }
  const js = `// Five Worlds — content for world "${id}" (generated by tools/build-content.mjs; stable ids)\nwindow.FW_WORLDS = window.FW_WORLDS || {};\nwindow.FW_WORLDS[${JSON.stringify(id)}] = ${JSON.stringify(world)};\n`;
  fs.writeFileSync(path.join(OUT, `${id}.js`), js, "utf8");
  report[id] = r;
  console.log(`[${id}] built ${world.meta.total} items in ${((Date.now() - t0) / 1000).toFixed(1)}s — review passed ${r.review.passed}/${r.review.reviewed}, dupes ${r.dupes}, failures ${r.review.failed}`);
  r.review.failuresSample.slice(0, 5).forEach(f => console.log("  sample failure", f.id, f.problems.join(",")));
}
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), "utf8");

// worlds-meta.js (lightweight)
const metaPath = path.join(OUT, "worlds-meta.js");
let existingMeta = {};
if (fs.existsSync(metaPath)) {
  try {
    const raw = fs.readFileSync(metaPath, "utf8");
    const m = raw.match(/=\s*(\{[\s\S]*\});\s*$/);
    if (m) existingMeta = JSON.parse(m[1]);
  } catch { existingMeta = {}; }
}
for (const id of targetIds) {
  const r = report[id];
  if (!r) continue;
  existingMeta[id] = {
    id, target: r.target, total: r.total, counts: r.counts, review: {
      reviewed: r.review.reviewed, passed: r.review.passed, failed: r.review.failed,
      duplicates: r.review.duplicates, missingTotal: r.review.missingTotal, pct: r.review.pct, automated: true
    }
  };
}
fs.writeFileSync(metaPath, `// Five Worlds — lightweight progress metadata (generated)\nwindow.FW_META = ${JSON.stringify(existingMeta)};\n`, "utf8");
console.log("Wrote report + worlds-meta.js");
