export type Entry = { title: string; heading: string; url: string; text: string };
export type Hit = Entry & { snippet: string };

/** Bỏ dấu, giữ nguyên độ dài chuỗi để còn tô đậm đúng vị trí. */
export function fold(s: string): string {
  return Array.from(s.normalize('NFC'), (c) => {
    const base = c.toLowerCase().replace('đ', 'd').normalize('NFD')[0];
    return /[a-z0-9]/.test(base) ? base.padEnd(c.length) : ' '.repeat(c.length);
  }).join('');
}

const words = (q: string) => fold(q).split(/\s+/).filter(Boolean);
const at = (folded: string, w: string) => ` ${folded}`.indexOf(` ${w}`);

export function search(index: Entry[], query: string, limit = 8): Hit[] {
  const ws = words(query);
  if (!ws.length) return [];
  const phrase = ws.join(' ');
  const exact = query.trim().toLowerCase().normalize('NFC');
  const best = new Map<string, { score: number; hit: Hit }>();

  for (const e of index) {
    const [t, h, x] = [fold(e.title), fold(e.heading), fold(e.text)];
    if (!ws.every((w) => at(t, w) >= 0 || at(h, w) >= 0 || at(x, w) >= 0)) continue;
    let score = 0;
    if (at(t, phrase) >= 0) score += e.heading ? 40 : 60;
    if (at(h, phrase) >= 0) score += 45;
    if (at(x, phrase) >= 0) score += 12;
    for (const w of ws) score += (at(t, w) >= 0 ? 8 : 0) + (at(h, w) >= 0 ? 6 : 0) + (at(x, w) >= 0 ? 1 : 0);
    // Gõ có dấu thì ưu tiên chỗ khớp đúng dấu ("in" không lẫn với "ìn").
    if (`${e.title} ${e.heading}`.toLowerCase().includes(exact)) score += 20;
    else if (e.text.toLowerCase().includes(exact)) score += 8;

    const page = e.url.split('#')[0];
    if ((best.get(page)?.score ?? 0) >= score) continue;
    const pos = Math.max(0, at(x, phrase) >= 0 ? at(x, phrase) : at(x, ws[0]));
    const start = pos < 50 ? 0 : e.text.lastIndexOf(' ', pos - 35) + 1;
    const snippet = (start ? '… ' : '') + e.text.slice(start, start + 140).replace(/\s+\S*$/, '');
    best.set(page, { score, hit: { ...e, snippet } });
  }
  return [...best.values()].sort((a, b) => b.score - a.score).slice(0, limit).map((b) => b.hit);
}

/** Cắt chuỗi thành các đoạn, đoạn khớp từ khoá có hit = true. */
export function mark(text: string, query: string): { s: string; hit: boolean }[] {
  const ws = words(query);
  const f = fold(text);
  const on = new Array<boolean>(text.length).fill(false);
  for (const w of ws)
    for (let i = ` ${f}`.indexOf(` ${w}`); i >= 0; i = ` ${f}`.indexOf(` ${w}`, i + 1)) on.fill(true, i, i + w.length);
  const out: { s: string; hit: boolean }[] = [];
  for (let i = 0; i < text.length; i++) {
    const last = out[out.length - 1];
    if (last && last.hit === on[i]) last.s += text[i];
    else out.push({ s: text[i], hit: on[i] });
  }
  return out;
}

const OPEN = 'diro:search';
export const openSearch = (query = '') => window.dispatchEvent(new CustomEvent(OPEN, { detail: query }));
export const onOpenSearch = (fn: (q: string) => void) => {
  const h = (e: Event) => fn((e as CustomEvent<string>).detail);
  window.addEventListener(OPEN, h);
  return () => window.removeEventListener(OPEN, h);
};
