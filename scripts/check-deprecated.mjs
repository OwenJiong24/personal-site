#!/usr/bin/env node
// 第 9 道门禁：官方已撤的结构化数据类型 + 过期能力承诺（2026-12-07 上线）
// 出处：CEO 批准 R20261207-005（「那就加吧」）；触发事实：ZART 四件 skill 研究第二轮 §3 维度#5
//       ——Google 官面先后撤销：HowTo 富结果 2023-09、Sitelinks Search Box 2023-11、
//         SpecialAnnouncement 2024-10、FAQ 富结果 2026-05（文档 2026-06-17 撤）。
//
// 检查什么（对构建产物 dist 全部 .html）：
//   红线1（类型）：JSON-LD 出现官方已撤销展示的 @type：HowTo / HowToSection / SpecialAnnouncement。
//   红线2（文案）：可见文案（剥掉 script/style/HTML 注释后）出现「富结果」或 "rich results/snippets"——
//         这类句子的主语是 Google 的特殊展示，而那种展示已经没了，承诺兑现不了。
//   黄线（仅 INFO，不判红）：FAQPage 计数。类型本身保留——AI 答案引擎仍读它；禁的是拿它吹 Google 展示。
//
// 跑法：node scripts/check-deprecated.mjs [dist路径]（默认 ./dist，与 check-links 同规）
// 红证：node scripts/prove-deprecated-gate.mjs —— 两条必红两条必绿，错一条退出码非 0。
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = process.argv[2] ?? join(process.cwd(), 'dist');

const RED_TYPES = ['HowTo', 'HowToSection', 'SpecialAnnouncement'];
const RED_PHRASES = [
  ['富结果', '中文「富结果」承诺'],
  [/[Rr]ich\s+(?:result|snippet)s?/, 'rich result/snippet 承诺'],
];

const files = [];
function walk(dir) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html')) files.push(p);
  }
}
try { walk(DIST); }
catch { console.error(`check-deprecated: 找不到产物目录 ${DIST}（先构建）`); process.exit(2); }

// 只扫 application/ld+json 块内部；引号精确匹配，兼容 "@type":"X" 与 "@type":["A","X"] 两种写法
function jsonLdOf(html) {
  return [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)]
    .map((m) => m[1]).join('\n');
}

const reds = [];
let faqFiles = 0;
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  const ld = jsonLdOf(html);
  for (const t of RED_TYPES) {
    if (ld.includes(`"${t}"`)) {
      reds.push(`${f}: JSON-LD 用了 @type "${t}"——Google 官方已撤销该展示（HowTo 系 2023-09；SpecialAnnouncement 2024-10），删掉或换现行类型`);
    }
  }
  const visible = html
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '');
  for (const [needle, label] of RED_PHRASES) {
    const hit = typeof needle === 'string' ? visible.includes(needle) : needle.test(visible);
    if (hit) reds.push(`${f}: 可见文案承诺「${label}」——FAQ 富结果 2026-05 已撤；只写「结构化数据（供 AI 答案引擎阅读）」这类实话`);
  }
  if (ld.includes('"FAQPage"')) faqFiles++;
}
if (faqFiles) console.log(`INFO: FAQPage 在 ${faqFiles} 页——类型保留（AI 可读），文案不得承诺 Google 富结果展示（2026-05 撤，文档 2026-06-17 撤）`);
if (reds.length) {
  for (const r of reds) console.error('RED ' + r);
  console.error(`check-deprecated: ${reds.length} 条红 / 共扫 ${files.length} 个 html`);
  process.exit(1);
}
console.log(`check-deprecated PASS: ${files.length} 个 html，废弃类型 0、过期承诺 0`);
