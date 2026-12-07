#!/usr/bin/env node
// 第 9 道门禁的红证（坏样本门）：四条必红、四条必绿，错一条本脚本退出码非 0。
// 改 check-deprecated.mjs 的任何红线后必须重跑本脚本——照红证门惯例，不许只凭「看起来绿」交件。
// 跑法：cwd = site/ ，node scripts/prove-deprecated-gate.mjs
import { mkdirSync, writeFileSync, rmSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';

const GATE = join(process.cwd(), 'scripts', 'check-deprecated.mjs');
const root = mkdtempSync(join(tmpdir(), 'ok-depr-'));
const page = (name, body) => {
  const d = join(root, name);
  mkdirSync(d, { recursive: true });
  writeFileSync(join(d, 'index.html'), body);
};

// 必红①：废弃类型
page('bad-type', '<html><head><script type="application/ld+json">{"@context":"https://schema.org","@type":"HowTo","name":"x"}</script></head><body>ok</body></html>');
// 必红②：过期承诺（中英各验一词，合在一个页里）
page('bad-copy', '<html><body>本文可在 Google 获得富结果展示。This page earns rich snippets in search.</body></html>');
// 必红③：数组写法 "@type":["Article","HowTo"] 也要接住（2026-12-07 修盲区时补的样本）
page('bad-type-array', '<html><head><script type="application/ld+json">{"@context":"https://schema.org","@type":["Article","HowTo"],"name":"x"}</script></head><body>ok</body></html>');
// 必红④：上一句讲过"撤销"、隔了两句又来承诺——撤销语境窗口（±40）不能被远处句子误豁免
page('bad-promise', '<html><body>Google 在 2026 年春季正式撤销了它曾经提供的站点问答展示样式（那时候很受欢迎）。经过这一轮内容改版以后，我们的新页面将给你带来 Google 富结果——点击率会明显上涨。</body></html>');
// 必绿②：讲述该展示已死（撤/下线就在词旁边）——命名死亡不算承诺
page('green-name-dead', '<html><body>Google 已在 2026 年 5 月撤掉 FAQ 的富结果展示（rich results 同步下线）。</body></html>');
// 必绿③：引号跨度内点名旧说法——不算承诺（同 check-links 追踪豁免先例）
page('green-quote', '<html><body>过去我们写过「富结果」这个词，如今它已失效。</body></html>');
// 必绿①：FAQPage 类型本身允许（AI 可读），文案是实话（数组写法同样要认）
page('good-faq', '<html><head><script type="application/ld+json">{"@type":["Article","FAQPage"],"mainEntity":[]}</script></head><body>结构化数据，供 AI 答案引擎阅读。</body></html>');
// 必绿④：脚本/注释里的「富结果」不算承诺（源码注释、JSON-LD 值不触发文案红线）
page('good-comment', '<html><body>答案先行。<!-- 历史注释提到 富结果 不算承诺 --><script>var x="rich results";</script></body></html>');

const cases = [
  ['bad-type', 1],
  ['bad-copy', 1],
  ['bad-type-array', 1],
  ['bad-promise', 1],
  ['good-faq', 0],
  ['good-comment', 0],
  ['green-name-dead', 0],
  ['green-quote', 0],
];
let fail = 0;
for (const [d, want] of cases) {
  let code = 0;
  try { execFileSync(process.execPath, [GATE, join(root, d)], { stdio: 'pipe' }); }
  catch (e) { code = e.status ?? 1; }
  const ok = code === want;
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${d}: 期望退出码 ${want}，实得 ${code}`);
  if (!ok) fail++;
}
rmSync(root, { recursive: true, force: true });
if (fail) { console.error(`prove-deprecated: ${fail}/${cases.length} 错——门禁改动没被坏样本接住，不许交`); process.exit(1); }
console.log(`prove-deprecated PASS: ${cases.length}/${cases.length}（四红四绿都判对）`);
