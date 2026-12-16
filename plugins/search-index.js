// Tạo chỉ mục tìm kiếm lúc build: mỗi mục (heading ##, ###) của một bài là một dòng.
// Tự viết thay vì dùng plugin có sẵn để gõ không dấu ("nap tien") vẫn ra bài.
const fs = require('fs');
const path = require('path');
const { createSlugger } = require('@docusaurus/utils');

const plain = (s) =>
  s
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^:::.*$/gm, (m) => m.replace(/^:::\w*/, ''))
    .replace(/^\s*\|?[\s:|-]+\|?\s*$/gm, ' ')
    .replace(/[*`]/g, '')
    .replace(/[|>]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .normalize('NFC');

function sections(doc, siteDir) {
  const file = path.join(siteDir, doc.source.replace('@site/', ''));
  const md = fs.readFileSync(file, 'utf8').replace(/^---[\s\S]*?\n---\n/, '');
  const slugger = createSlugger();
  const out = [{ title: doc.title, heading: '', url: doc.permalink, lines: [] }];
  let inCode = false;
  for (const line of md.split('\n')) {
    if (/^\s*```/.test(line)) inCode = !inCode;
    const m = !inCode && line.match(/^(#{1,6})\s+(.*?)\s*(?:\{#([\w-]+)\})?\s*$/);
    if (!m) {
      out[out.length - 1].lines.push(line);
      continue;
    }
    const text = plain(m[2]);
    const id = m[3] || slugger.slug(text);
    if (m[1].length > 1) out.push({ title: doc.title, heading: text, url: `${doc.permalink}#${id}`, lines: [] });
  }
  return out.map(({ lines, ...s }) => ({ ...s, text: plain(lines.map((l) => l.replace(/^\s*([-*]|\d+\.)\s+/, '')).join('\n')) }));
}

module.exports = function searchIndex(context) {
  return {
    name: 'diro-search-index',
    async allContentLoaded({ allContent, actions }) {
      const { docs } = allContent['docusaurus-plugin-content-docs'].default.loadedVersions[0];
      const index = docs.flatMap((d) => sections(d, context.siteDir));
      await actions.createData('search.json', JSON.stringify(index));
    },
  };
};
