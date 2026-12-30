#!/usr/bin/env node
// Lightweight headless DOM-stub smoke test: boots the engine, renders all 12 areas for all 5 worlds,
// and invokes button handlers to catch runtime exceptions. NOT a real browser test.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function makeElement(tag, doc) {
  const el = {
    tagName: String(tag).toUpperCase(), children: [], attributes: {}, listeners: {}, dataset: {}, _text: '', _html: '',
    style: { setProperty() {}, cssText: '' }, className: '', id: '', value: '', disabled: false, selected: false, options: [], checked: false,
    parentNode: null, _doc: doc,
    appendChild(c) { if (c && typeof c === 'object') { c.parentNode = this; this.children.push(c); } return c; },
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); },
    remove() { if (this.parentNode) this.parentNode.removeChild(this); },
    setAttribute(k, v) { this.attributes[k] = String(v); if (k === 'id') this.id = String(v); if (k === 'class') this.className = String(v); },
    getAttribute(k) { return this.attributes[k] ?? null; },
    removeAttribute(k) { delete this.attributes[k]; },
    addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); },
    dispatch(ev) { (this.listeners[ev] || []).forEach((fn) => fn.call(this, { target: this, currentTarget: this, preventDefault() {}, stopPropagation() {} })); },
    click() { const f = this.listeners.click || []; f.forEach((fn) => fn.call(this, { target: this, currentTarget: this, preventDefault() {}, stopPropagation() {} })); },
    focus() {}, select() {},
    classList: { add(c) { el.className = (el.className + ' ' + c).trim(); }, remove(c) { el.className = el.className.split(' ').filter((x) => x !== c).join(' '); }, toggle(c, on) { if (on === undefined) on = !el.className.includes(c); on ? el.classList.add(c) : el.classList.remove(c); }, contains(c) { return el.className.includes(c); } },
    get textContent() { if (this.children.length) return this._text + this.children.map((c) => c.textContent || '').join(''); return this._text; },
    set textContent(v) { this._text = String(v == null ? '' : v); this.children = []; },
    get innerHTML() { return this._html; },
    set innerHTML(v) { this._html = String(v); if (v === '') { this.children = []; this._text = ''; } },
    get previousSibling() { return null; },
    querySelectorAll(sel) {
      const out = [];
      const all = (n) => { (n.children || []).forEach((c) => { out.push(c); all(c); }); };
      all(this);
      if (sel.startsWith('.')) { const cls = sel.slice(1); return out.filter((c) => (c.className || '').split(' ').includes(cls)); }
      if (sel === 'button, [tabindex="0"], input, textarea, select, a[href]') return out.filter((c) => /BUTTON|INPUT|TEXTAREA|SELECT|A/.test(c.tagName));
      return out.filter((c) => c.tagName === sel.toUpperCase());
    },
    querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  };
  return el;
}
function makeDoc() {
  const doc = { title: '', documentElement: null, body: null, listeners: {} };
  doc.documentElement = makeElement('html', doc); doc.body = makeElement('body', doc); doc.documentElement.appendChild(doc.body);
  doc.createElement = (tag) => makeElement(tag, doc);
  doc.createTextNode = (t) => ({ nodeType: 3, textContent: String(t), children: [] });
  doc.addEventListener = (ev, fn) => { (doc.listeners[ev] = doc.listeners[ev] || []).push(fn); };
  doc.getElementById = (id) => { let found = null; const walk = (n) => { if (found) return; if (n.id === id) { found = n; return; } (n.children || []).forEach(walk); }; walk(doc.body); return found; };
  return doc;
}
function makeWindow() {
  const storage = {}; const doc = makeDoc();
  const win = {
    document: doc, location: { hash: '', protocol: 'file:', href: 'file:///index.html' }, navigator: { onLine: true, userAgent: 'node-stub' },
    localStorage: { getItem: (k) => (k in storage ? storage[k] : null), setItem: (k, v) => { storage[k] = String(v); }, removeItem: (k) => { delete storage[k]; } },
    addEventListener() {}, removeEventListener() {}, setTimeout, clearTimeout, setInterval, clearInterval,
    console, Intl, Date, Math, JSON, Object, Array, String, Number, Boolean, RegExp, Error, parseInt, parseFloat, isNaN, confirm: () => true,
    print() {}, scrollTo() {}, Blob: function () {}, URL: { createObjectURL: () => 'blob:x', revokeObjectURL() {} }
  };
  win.window = win; win.globalThis = win; return win;
}

const WORLDS = ['kenooz', 'reem', 'amima', 'fatima', 'mom'];
const AREAS = ['welcome', 'map', 'library', 'academy', 'games', 'lab', 'story', 'garden', 'calendar', 'secret', 'memories', 'finale'];
const report = { worlds: {}, errors: [], clicks: 0 };

for (const wid of WORLDS) {
  const win = makeWindow(); const ctx = vm.createContext(win);
  for (const f of [`js/content/${wid}.js`, 'js/songs.js', 'js/engine.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
  const app = makeElement('div', win.document); app.id = 'app'; app.setAttribute('id', 'app'); win.document.body.appendChild(app);
  const wlog = { areas: {}, errors: 0 };
  try {
    win.FW.start(wid);
    const nav = win.document.getElementById('app').querySelector('.area-nav');
    for (let i = 0; i < AREAS.length; i++) {
      try {
        if (nav && nav.children[i]) { nav.children[i].click(); } else { win.FW.start(wid); }
        const main = win.document.getElementById('main');
        const txt = main ? main.textContent : '';
        const bad = txt.includes('حدث خطأ في عرض هذه المنطقة');
        const hasContent = main && main.children.length > 0;
        wlog.areas[AREAS[i]] = bad ? 'render-error' : hasContent ? 'ok' : 'empty';
        if (bad) report.errors.push(`${wid}/${AREAS[i]}: render error caught by engine`);
        // click up to 12 buttons inside main and catch handler exceptions
        if (main) {
          const btns = main.querySelectorAll('button').slice(0, 14);
          for (const b of btns) {
            try { b.click(); report.clicks++; } catch (e) { wlog.errors++; report.errors.push(`${wid}/${AREAS[i]} click error: ${e.message}`); }
            const m = win.document.getElementById('modal-overlay'); if (m) m.remove();
          }
        }
      } catch (e) { wlog.areas[AREAS[i]] = 'threw'; wlog.errors++; report.errors.push(`${wid}/${AREAS[i]} threw: ${e.message}`); }
    }
  } catch (e) { wlog.errors++; report.errors.push(`${wid} start threw: ${e.message}`); }
  report.worlds[wid] = wlog;
}
const allOk = Object.values(report.worlds).every((w) => Object.values(w.areas).every((v) => v === 'ok'));
console.log('DOM stub smoke:', allOk ? 'ALL AREAS RENDERED' : 'ISSUES', '| clicks:', report.clicks, '| errors:', report.errors.length);
report.errors.slice(0, 25).forEach((e) => console.log(' -', e));
fs.writeFileSync(path.join(ROOT, 'tests/dom-smoke-report.json'), JSON.stringify(report, null, 2));
process.exit(report.errors.length ? 1 : 0);
