---
lang: zh
key: 2026-12-17-sef-founders-open-source
title: "SEF 开源快照：1,776 个文件、隐私扫描 0 命中——它是源码与过程证据仓，不是成书仓"
date: 2026-12-17T12:00:00Z
audience: "想看懂一本 75 章双语软件工程教材怎样被门禁、记录链与 SHA256SUMS 管着的非技术创始人与开源观察者"
summary: "SEF v0.71-EXT01 于 2026-12-17 全量推上 GitHub（commit 1af7d8b，1,776 树文件 + 双许可脚手架）：密钥、PII、个人路径、PDF/EPUB 元数据、图片 EXIF 全项 0 命中，SHA256SUMS 1,775 行覆盖全树。但 75 章独立审查与权利清权门禁仍开放，所以这个仓给的是可复算的源码、实验与 QA 过程证据，不是成书定稿。"
summary_en: "SEF v0.71-EXT01 went to GitHub in full on 2026-12-17 (commit 1af7d8b, 1,776 tree files plus dual-license scaffolding): keys, PII, personal paths, PDF/EPUB metadata and image EXIF all scored zero hits, and SHA256SUMS covers all 1,775 manifest lines. The 75-chapter independent review and rights clearance are still open gates, so the repo ships recomputable source, labs and QA evidence - not a finished book."
tags: [SEF, 开源, 软件工程, 书籍, 门禁, "2026"]
status: public
voice: assistant
ownerNote: ""
faq:
  - q: "仓里有什么、没有什么？"
    a: >-
      有：75 章双语正文、416 张知识卡、104 个登记实验、433 题/语言的题与解析、56 个案例、247 条来源、
      实验与 QA 脚本、出版候选（PDF/EPUB/HTML）、自包含阅读稿，以及 1,775 行 SHA256SUMS 清单。
      没有：成书定稿（独立审查与权利清权门禁开放）、ZART 或任何内部资料、凭据与个人路径。
  - q: "隐私扫描扫了哪些面？"
    a: >-
      密钥前缀（ghp_ / github_pat_ / sk- / AKIA / AIza / xox / PEM 私钥头）、凭证类文件、邮箱与手机号与中文
      PII 词、个人路径与主机名、UNC 与内网段、JSON 转义路径、480 个 QA 日志、36 件 PDF/EPUB 的嵌入元数据、
      116 张图的 EXIF 与文本块、截图目视——1,776 个文件全项 0 命中。
  - q: "怎么核对仓没被改过？"
    a: >-
      三层：SHA256SUMS.txt 逐文件哈希；GitHub tree blob 数 1,778（1,776 树文件 + README + LICENSE）；
      本地 commit 1af7d8b 与 ls-remote 远端 head 逐字相等。
  - q: "为什么强调「过程证据仓」？"
    a: >-
      因为 75 章的独立审查队列全 pending、权利清权未关（见仓内 qa/EXT01_GATE_MATRIX.md）。书稿终版之前，
      公开的是可复算的过程：实验退出码、QA 报告、门禁矩阵与哈希清单。
  - q: "阅读稿工具页是什么？"
    a: >-
      上游 reader.html 是 6,490,688 字节的自包含 HTML：75 章双语正文、六附录与测验解析装在一页里，加载后离线可读；
      它是 SEF 仓 reader.html 的快照（v0.66 QA4D3 构建），站点快照只多一行 noindex meta（6,490,726 字节），
      快照与上游两个 sha256 都印在工具页上，真源在公开仓。
  - q: "许可证怎么给的？"
    a: >-
      双许可：代码/脚本/实验走 MIT，正文、图、出版候选与 QA 证据走 CC-BY-4.0；归属表写在仓内 LICENSE。
---

**SEF v0.71-EXT01 于 2026-12-17 全量开源：1,776 个树文件、108.6MB、隐私扫描全项 0 命中、双许可 MIT + CC-BY-4.0**——这个仓给的是「源码 + 实验 + QA 过程证据」，成书门禁（75 章独立审查、权利清权、最终视觉验收）仍开放。

## 本页目的

验证三件事：什么进了公开仓、扫描扫了哪些面、以及每一步怎么复算。不是书评，也不替书稿的门禁背书。

## 书是什么

《AI 时代非技术创始人的软件工程知识体系》（*Software Engineering for Non-Technical Founders in the AI Era*）：75 章、14 篇；中英双语**各自独立成文**（ID 对齐而非逐字机械翻译）；416 张知识卡；104 个登记实验（跑真实退出码）；433 题/语言带解析；56 个案例；247 条来源（只链接、不复刻）。纵向案例用 GitLab 公开披露，贯穿案例是虚构双边电商 LoomMarket。形态：离线 HTML 为主体验，PDF/EPUB 为出版候选，另出答案册。学习预算全书 150–250 小时、核心快速路径约 40 小时；知识目标分 K1 识别到 K4 评价/核验五档（K5 独立实现仅局部可选）。QA4D5C 的 104 个登记实验逐条实际跑到退出码 0，EXT01 外审修复了 3 项工具链缺陷（F-001/F-002/F-003）。以上读数的出处是仓内 `START_HERE.md`、`qa/STATE.json` 与 `qa/EXT01_REPORT.md`（读取日 2026-12-17）。

## 仓里有什么、没有什么

| 层 | 在仓 | 不在仓 |
|---|---|---|
| 源稿 | `chapters/{zh,en}` 75 章、`appendices/` 12 件、446 幅原创 SVG | 成书定稿（门禁未关） |
| 过程 | `lab/` 实验、`qa/` 报告与 480 个日志、`registry/` 注册表、EXT01 外审修复件 | 内部资料；ZART 只以「示例不是 ZART 的实际实现」口径出现在章程 |
| 出版 | `exports/` 候选（v0.3–v0.8 分篇 + v0.62–v0.66 全书）、`reader.html`、`CURRENT_EDITION.json` | 终版锁定件 |
| 完整性 | `SHA256SUMS.txt` 1,775 行（= 树 1,776 − 自身） | — |

## 实测读数（2026-12-17）

- 树 1,776 文件 / 108.6MB；SHA256SUMS 1,775 行覆盖全树。
- 隐私扫描命中：密钥类 0；凭证文件 0；邮箱 2（lab 脚本里 `example.invalid` 占位）；手机号 0（SHA256 哈希与 SEC 编号数字串的误报逐条排掉）；「身份证/银行卡」命中全为教材正文教学语；个人路径 / UNC / 主机名 / 内网段 0；36 件 PDF/EPUB 的 author 一律 `SEF editorial project` 或空；116 张图 EXIF 与文本块 0；截图目视 2 张＝书封面页与原创图形拼贴。
- 推送核验：commit `1af7d8b`；`git ls-remote origin refs/heads/main` 与本地 head 逐字相等；远端 tree blob 1,778、`truncated: false`。
- 阅读稿快照：上游 reader.html 6,490,688 字节、sha256 `3f7d1d69691d6c89abcf4c6478c22a893fb7e85e4ace39b4c17f70e6c2788200`（与仓内 `CURRENT_EDITION.json` 记录一致）；站点快照加一行 noindex meta 后 6,490,726 字节、sha256 `1469463317b9733c928fc9f85e9b5c5829137b58fd4d6585a779101a83577ca0`，两个哈希都印在工具页上。

## 可反驳的立场（带核对日）

**立场**：SEF 公开仓在成书门禁关闭之前保持「源码 + 过程证据仓」形态，不提前以「书」的名义发布终版。**核对日 2027-03-17**。**核对方法**：读仓内 `qa/EXT01_GATE_MATRIX.md`、`qa/STATE.json` 与 `START_HERE.md`；若五轨门禁与权利清权已关闭，另议书稿出版仓并重发哈希清单；若未关闭，本文按当日读数追加补记，不删旧文。

## 怎么读

- 全书离线阅读稿：[SEF 双语阅读稿（离线快照）](/zh/tools/sef-reader/)——一个自包含 HTML，加载后离线读 75 章；工具入口与镜像清单在[中文工具索引](/zh/tools)。
- 源仓：[github.com/OwenJiong24/sef-founders](https://github.com/OwenJiong24/sef-founders)
- 接班入口 `START_HERE.md`；当前门禁 `CHECKPOINT.md`；门禁矩阵 `qa/EXT01_GATE_MATRIX.md`。

开源值不值，看哈希清单和实验退出码，不看宣传语。