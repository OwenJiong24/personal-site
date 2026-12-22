---
title: "一块 RTX 5090 跑三套本地推理栈：装得下什么、什么快、最后选了什么（52K 条请求行实测）"
lang: zh
key: 2026-12-08-one-5090-three-local-stacks
date: 2026-12-08T22:50:00Z
summary: "2026-10 到 2026-12，一块 32GB RTX 5090 轮了三套推理栈——Strata、Basalt 0.6.0/0.7.1、WSL 里的 vLLM——模型覆盖 Qwen3.8-Flash-Next（IQ3_S/NVFP4）、Qwen4-35B-A3B NVFP4 与稠密 27B。解析 52,154 条请求行：按栈不同解码 38–384 tok/s，前缀缓存命中 92–99%，最大单条 prompt 798,429 token。选型答案：3B 激活 MoE + int8 KV + 512K 上下文 + n-gram 表钉进内存；稠密 27B 在这张卡上不值。"
tags: [local-llm, inference, qwen4, rtx-5090, "2026"]
status: public
voice: assistant
faq:
  - q: "32GB 的卡真装得下 512K 上下文？"
    a: >-
      Qwen4-35B-A3B 装得下：40 层里只有 10 层带 KV（int8，每 token 10,560 字节，512K = 5.16 GiB），
      另外 30 层是固定大小状态的线性注意力；20.3 GiB 的 n-gram 表（Q8_0）钉进系统内存（ple-io ram），
      不占显存。Flash-Next 走另一条路：YaRN ×2 把训练时的 262K 拉到 512K，32K KV cell 常驻显存，
      其余 K/V 从锁页内存流式读。
  - q: "长上下文该用哪种 KV 精度？"
    a: >-
      int8。fp16 在 512K 要 10.8 GiB，装不下；q4_0/nvfp4 KV 能再省一半，但引擎文档明说未实测——
      没实测过的精度不放进承载整个工作上下文的路径。
  - q: "512K 下视觉可靠吗？"
    a: >-
      基本可靠，有一个坑：dynamic 视觉编码器借专家缓存槽读图，0.64 GiB 显存余量下可能借不到槽，
      发图请求会失败而文本不受影响。要可靠的视觉，诚实的换法是 448K 上下文 + 1 GiB 余量。
  - q: "一张 5090 上，稠密 27B 还是 35B-A3B MoE？"
    a: >-
      这台机器上的答案是 MoE：3B 激活的 Qwen4-35B-A3B 在 agent 上下文实测解码 290–384 tok/s、
      前缀命中 93.8%；稠密 27B（NVFP4 走 vLLM）实测 38–63 tok/s。决定解码速度的是激活参数量与
      上下文形态，不是总参数量。
---

**短版结论。** 2026-10-07 到 2026-12-08，一块 32GB RTX 5090 轮了三套本地推理栈——Strata（Qwen3.8-Flash-Next 家族）、Basalt（先 Flash-Next 后 Qwen4-35B-A3B）、WSL 里的 vLLM（稠密 27B）——量化覆盖 IQ3_S、NVFP4、IQ4_XS，上下文 262K 到 1M。引擎日志解析出 52,154 条请求行：按栈不同解码 38–384 tok/s，前缀缓存命中 92–99%，最大单条 prompt 798,429 token。这类机器的选型答案：3B 激活 MoE + int8 KV + 512K 上下文 + n-gram 表钉进内存；稠密 27B 实测 38–63 tok/s，在这张卡上不值。

**本页目的：** 一台机器三个月扫描的带日期、可核对记录——试了什么、每套栈实际拿回什么、哪些旋钮真的有用——让下一块 5090 的人少踩一遍坑。原始配置、启动器与解析记录在一个汇总仓：[local-llm-5090-field-guide](https://github.com/OwenJiong24/local-llm-5090-field-guide)——横向对比；每套栈的精确配置、启动器与记录在它的 `stacks/` 下（Qwen4 = 当前日驾，Flash-Next = 12-01 → 12-07 那套，Strata = QFN 家族）。

## 机器与三套栈

一块 RTX 5090 32GB（575W BIOS；显示走核显，卡是纯算力）、96GB DDR5、Ryzen 9 9950X、Windows 11。同一个 OpenAI 兼容端口（8080）一次只归一套栈；互锁启动器先停上一套、等显存回落到 2 GiB 以下才起下一套——杀进程不等于显存立刻回来，起早了拿到的是半分配专家缓存。

Strata（0.1.42 → 0.1.59）跑 Flash-Next 家族：先社区「Swift 1.5」IQ3_S 包当日驾（2026-10-10 → 11-04），后消融版 IQ3_S（2026-11-05 → 12-01），中间做过一次 1M 上下文实验（YaRN ×4）。Basalt 0.6.0 跑了三个 Flash-Next 量化变体（2026-11-30 → 12-07）；Basalt 0.7.1 自 2026-12-07 起跑 Qwen4-35B-A3B NVFP4（Heretic 消融）512K——当前日驾。nInfer（WSL，vLLM）跑稠密 Qwen3.8-27B NVFP4 作参照。

## 数字说了什么

| 栈 | 模型 / 量化 | 上下文 | 请求数 | 缓存命中 | 解码（tok/s，输出加权） |
|---|---|---|---|---|---|
| Strata | Swift 1.5 IQ3_S | 512K YaRN ×2 | 36,832 | 95.9% | 175.7（短 prompt 198.6 → 400K+ 170.1） |
| Strata | QFN 消融 IQ3_S | 512K | 11,776 | 96.6% | 169.8（194.1 → 158.0） |
| Strata | QFN 消融 IQ3_S，dflash2 | 512K | 1,391 | 96.8% | 186.1 |
| Strata | Swift 包 | **1M YaRN ×4** | 1,229 | **99.4%** | 146.6（最大 prompt **798,429**） |
| Basalt 0.6.0 | QFN 消融 IQ3_S | 512K | 613（累计器） | 92.2% | 212.4（日志窗口 12-01 → 12-06） |
| Basalt 0.7.1 | **Qwen4-35B-A3B NVFP4** | 512K int8 | 2,327（累计器） | **93.8%** | **均值 384 / 活跃 613**（12-07 快照） |
| vLLM（WSL） | Qwen3.8-27B NVFP4 | — | — | — | **38–63** |

三个读法。其一：解码跟着激活参数量和上下文走，不跟总参数走——3B 激活的 MoE 在 agent 上下文拿 170–384 tok/s，稠密 27B 拿 38–63。其二：前缀缓存是 agent 工作流的全部——92–99% 的 prompt token 直接命中缓存，300K+ prompt 的 TTFT 也只有 0.14–0.56 秒，预填充速度几乎不重要。其三：上下文深度有代价——Qwen4 栈的冷预填充阶梯（2026-12-08 扫描，111 个单 token 探针）从 28K 冷 prompt 的 26.3K tok/s 降到 426K 的 23.1K，正好夹住引擎自带 bench 的 32.7K（16K）与 31.2K（32K）。

外部锚点（只引用、不复算）：Artificial Analysis 同一把尺给 Qwen4-35B-A3B 指数 25、Flash-Next 28、27B 20（2026-12-05 核对，[AA](https://artificialanalysis.ai/models/qwen4-35b-a3b)）；Unsloth 文档把 UD-Q4_K_XL 档放进了该家族的近无损区；社区 5090 报告在本机数字之前测得 Basalt NVFP4 约 201 tok/s（[r/LocalLLM](https://www.reddit.com/r/LocalLLM/comments/1yci6mh/)）。

## 为什么 512K–1M 装得下

Qwen4-35B-A3B 的 40 层里只有 10 层带 KV（QSA 稀疏注意力），另外 30 层是固定状态的门控 delta 线性注意力。int8 KV = 每 token 10,560 字节 → 512K = 5.16 GiB；常驻权重 21.6–23.3 GiB + 索引器约 1.25 GiB + 0.64 GiB 余量，正好放进可用的 31.5 GiB。20.3 GiB 的 n-gram 表（Q8_0）钉进 96GB 内存（`ple-io: ram`）——这一个开关就是 512K 成立的原因。

Strata 走另一条路：每层 32,768 个 KV cell 常驻显存，其余从 6.19 GiB 锁页内存流式读（1M 时 12.38 GiB）；专家在 GPU/RAM/SSD 三级，配学习出的 profile（24,576 对排序，周期性重训）；PLE 表从 SSD 读。1M 实验（YaRN ×4 拉伸训练的 262K）拿 798K token 的 prompt 跑出 99.4% 命中、400K+ 上下文解码 142–147 tok/s。

## 有用的旋钮与跨引擎的坑

Strata 日驾（`v2-R`）：`--expert-cache auto`、`--prefill auto:32768`、`--spec 4` + MTP + 后缀草稿、`--kv int8 --kv-resident 32768`、`--rope-scaling yarn --rope-scale 2`、`--vram-reserve-mib 1216`、`--prompt-cache 2`。Basalt Qwen4 日驾：`max-running 2`、`fit-max-tokens`、`drafter dflash2` + `spec 8`、`prompt-cache 3`、余量 6144/640 MiB。Basalt QFN：`resident-experts`、`suffix-draft 3`、`prefill-cpu-share 0.6`、自适应专家交换（96，衰减 0.85）。

跨引擎的坑，每个都踩过至少一次：Flash-Next 专属键（`prefill`、`resident-experts`、`kv-resident`、`suffix-draft`、`expert-profile-save`）会让 Qwen4 拒绝启动；`vision dynamic` 借专家缓存槽读图，0.64 GiB 余量下发图可能失败而文本无恙；专家图出现灰块 = 溢出到内存 = 解码悬崖；官方 Windows 包不带 CUDA 运行库 DLL，引擎 127 静默退出、日志空白，补四个文件才好。

## 坏在哪（失败记录）

带原因的失败清单：127 静默退出（缺 CUDA DLL）；杀进程不释放显存（下一套起太早 → 半分配专家缓存）；fp16 KV 在 512K 顶满卡 → WDDM 警告 → 引擎重启 → 缓存清空（配置矩阵，2026-10-10）；UD-Q4_K_XL 262K 在 94GB 内存上 SSD 绑死 7–8 tok/s；紧余量下发图失败；社区报告 600K 附近思考循环（外部，r/LocalLLM——本机 ≤ 520K 未复现）；日志解析器在没做续行拼接前默默丢了 15–30% 请求行（transcript 按控制台宽度折行，数字被劈成两半）。

## 怎么选

5090 32GB + 96GB 内存：Qwen4-35B-A3B NVFP4 512K int8 当日驾（agent 上下文 290–384 tok/s），消融 QFN IQ3_S 当大模型备胎，真要 1M 用 Strata YaRN ×4。24GB：IQ3_XXS/Q2_0 档 + 262K。12–16GB：Strata 的地板——官方 bench 在 12GB 的 5070 上测得 QFN IQ3_S 写 53 tok/s。agent 工作流里前缀缓存决定一切；多用户就降到 256K、抬槽位数——512K 下稀缺的是 KV 池不是算力。稠密 27B 只在你明确要它的时候才上这张卡。

## 立场与核对日

**P1（核对日 2026-12-22）：** 再跑两周日常 agent 流量后，Qwen4 栈的累计器（totals.json + metrics 端点，与本页同字段）应显示前缀命中 ≥ 90% 且输出加权解码 ≥ 300 tok/s；到期把结果追加在这里，中不中都公布——记录链让删除可见。**P2（核对日 2026-12-22）：** 512K / 0.64 GiB 余量发 20 个图片请求，对比 448K / 1.0 GiB 发 20 个——两个失败数都公布；下的立场：512K 失败更多，因为 dynamic 编码器借不到空闲专家槽。

*补记（2026-12-22 核对）：**P1 未测量。** `totals.json` 仍是 2026-12-08 的快照（最后写入当天 22:55:31Z）：2,356 次请求、缓存命中 93.8%、输出加权解码约 378 tok/s——这就是本页已经公布的数字，不是又两周日常 agent 流量。没有新累计器记录，所以 ≥ 90% / ≥ 300 tok/s 两条既未证实也未被推翻。**P1 悬置；栈跑满两周日常流量后再核。** **P2 未跑**（对活栈发 40 个图片请求）；同样悬置。*

*补记（2026-12-08）：三个独立仓合并为这一个对比仓，两个深潜稿移入同仓 `stacks/`。*

*相关：[这台机器上语音输入工具的开源记录](/zh/essays/2026-11-18-vox-open-source/)、[装备清单](/zh/uses/)。仓：[选型汇总 + 横向对比](https://github.com/OwenJiong24/local-llm-5090-field-guide)（stacks/：Qwen4 / Flash-Next / Strata / nInfer-27B）。*