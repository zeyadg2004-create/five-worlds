// Small helpers so world banks stay compact.
export const A_ = rows => rows.map(r => ({ t: [r[0], r[1]], s: [r[2], r[3]], a: [r[4], r[5]], q: [r[6], r[7]] }));
export const P = rows => rows.map(r => [r[0], r[1]]);
export const W_ = (cat, rows) => rows.map(r => ({ w: r[0], hint: [r[1], r[2]], cat }));
export const R_ = rows => rows.map(r => ({ q: [r[0], r[1]], a: [r[2], r[3]], hint: [r[4], r[5]] }));
export const D_ = rows => rows.map(r => ({ t: [r[0], r[1]], b: [r[2], r[3]] }));
export const T_ = (term, pron, level, catAr, catEn, ar, en, ex, exAr, exEn, tipAr, tipEn) =>
  ({ term, pron: pron || "", level, cat: catEn, catAr, catEn, ar, en, ex, exAr, exEn, tipAr, tipEn, diff: level === "B1" || level === "B2" ? 3 : level === "A2" ? 2 : 1 });
