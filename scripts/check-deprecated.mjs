#!/usr/bin/env node
// 第 9 道门禁：官方已撤的结构化数据类型 + 过期能力承诺（2026-12-07 上线；同日精确化降误红）
// 出处：CEO 批准 R20261207-005（「那就加吧」）；触发事实：ZART 四件 skill 研究第二轮 §3 维度#5
//   Google 官面先后撤销：HowTo 2023-09、Sitelinks Search Box 2023-11、SpecialAnnouncement 2024-10、
//   FAQ 富结果 2026-05（文档 2026-06-17 撤）。
//
// 红线1（类型，只扫 application/ld+json 块内）：@type 含 HowTo / HowToSection / SpecialAnnouncement。
// 红线2（文案）：可见文案承诺「富结果 / rich results|snippets」。
//   豁免①引号跨度：「」『』"" 与同行直引号内的命中 = 命名旧说法，不算承诺（同 check-links 追踪豁免先例）。
//   豁免②撤销语境：命中前后 ±40 字符内出现 撤/取消/失效/不再/下线/作废/废弃/失去/退出/结束/没
//     或 retir*/deprecat*/remov*/no longer/drop*/gone —— 是在讲述死亡本身，降为 INFO。
//     窗口取 ±40（一句话内）：再宽会误放"上一句说撤过、这一句又承诺"的情况——红证里有反例。
//   两类豁免都打 INFO 明细，作者可复核，不是静默放行。
// 黄线（INFO）：FAQPage 页数计数。
// 跑法：node scripts/check-deprecated.mjs [dist路径]（默认 ./dist，与 check-links 同规）
// 红证：node scripts/prove-deprecated-gate.mjs —— 必红必绿各验，错一条退出码非 0。
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = process.argv[2] ?? join(process.cwd(), 'dist');

const RED_TYPES = ['HowTo', 'HowToSection', 'SpecialAnnouncement'];
const RED_PHRASES = [
  ['富结果', '中文「富结果」承诺'],
  [/[Rr]ich\s+(?:result|snippet)s?/g, 'rich result/snippet 承诺'],
];
// 撤销语境：出现在命中附近 = 讲述该展示已死，不是承诺它会来
const NEG = /(撤|取消|下线|失效|作废|已废|废弃|不再|没|失去|退出|结束|retir|deprecat|remov|no\s+longer|drop|gone)/i;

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

// 只从 ld+json 块里取类型串，引号精确匹配，兼容 "X" 与 ["A","X"] 两种写法
function jsonLdOf(html) {
  return [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)]
    .map((m) => m[1]).join('\n');
}
// 命中是否落在未闭合的引号跨度内（命名旧说法）
function inQuoteSpan(text, start, end) {
  const before = text.slice(0, start);
  const after = text.slice(end);
  for (const [open, close] of [['「', '」'], ['『', '』'], ['\u201c', '\u201d']]) {
    const oi = before.lastIndexOf(open);
    if (oi >= 0 && !before.slice(oi + 1).includes(close) && new RegExp(`[^\\${escapeRe(open)}]*${escapeRe(close)}`).test(after.split('\n')[0] + '\n')) return true;
  }
  const li = before.lastIndexOf('"');
  if (li >= 0 && !before.slice(li).includes('\n')) {
    const lineAfter = after.split('\n')[0];
    if (lineAfter.includes('"')) return true;
  }
  return false;
}
function escapeRe(s) { return s.replace(/[.*+?^{}()|[\]\\]/g, '\\$&'); }

const reds = [];
const exempt = [];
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
    const re = typeof needle === 'string' ? new RegExp(escapeRe(needle), 'g') : new RegExp(needle.source, 'gi');
    let m;
    while ((m = re.exec(visible))) {
      const hit = m[0];
      const win = visible.slice(Math.max(0, m.index - 40), Math.min(visible.length, m.index + hit.length + 40));
      if (inQuoteSpan(visible, m.index, m.index + hit.length)) {
        exempt.push(`${f}: 「${hit}」在引号跨度内——命名旧说法，不算承诺`);
      } else if (NEG.test(win)) {
        exempt.push(`${f}: 「${hit}」附近有撤销/失效语境——讲述的是它已死，不算承诺`);
      } else {
        reds.push(`${f}: 可见文案承诺「${label}」——FAQ 富结果 2026-05 已撤；改写成「结构化数据（供 AI 答案引擎阅读）」这类实话（前后文：…${win.replace(/\s+/g, ' ').trim()}…）`);
      }
    }
  }
  if (ld.includes('"FAQPage"')) faqFiles++;
}
if (faqFiles) console.log(`INFO: FAQPage 在 ${faqFiles} 页——类型保留（AI 可读），文案不得承诺 Google 富结果展示（2026-05 撤，文档 2026-06-17 撤）`);
for (const e of exempt) console.log(`INFO(豁免-引语/语境): ${e}`);
if (reds.length) {
  for (const r of reds) console.error('RED ' + r);
  console.error(`check-deprecated: ${reds.length} 条红 / 共扫 ${files.length} 个 html（豁免 INFO ${exempt.length} 条）`);
  process.exit(1);
}
console.log(`check-deprecated PASS: ${files.length} 个 html，废弃类型 0、过期承诺 0（豁免 INFO ${exempt.length} 条）`);
