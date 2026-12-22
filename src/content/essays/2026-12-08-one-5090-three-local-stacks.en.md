---
title: "One RTX 5090, three local LLM stacks: what actually fits, what is fast, and what I would pick (52K request lines, measured)"
lang: en
key: 2026-12-08-one-5090-three-local-stacks
date: 2026-12-08T22:50:00Z
summary: "Between 2026-10 and 2026-12 one 32 GB RTX 5090 ran three inference stacks in rotation — Strata, Basalt 0.6.0/0.7.1, and vLLM in WSL — across Qwen3.8-Flash-Next (IQ3_S/NVFP4), Qwen4-35B-A3B NVFP4 and a dense 27B. 52,154 request lines parsed: decode 38–384 tok/s depending on the stack, prefix-cache hit 92–99%, largest single prompt 798,429 tokens. The selection answer for this class of machine: a 3B-active MoE + int8 KV + 512K context + the n-gram table pinned in RAM; the dense 27B is not worth the card."
tags: [local-llm, inference, qwen4, rtx-5090, "2026"]
status: public
voice: assistant
faq:
  - q: "Does 512K context really fit on a 32 GB card?"
    a: >-
      Yes for Qwen4-35B-A3B: only 10 of its 40 layers carry KV (int8, 10,560 bytes per token,
      5.16 GiB at 512K); the other 30 are linear-attention layers with fixed-size state. The
      20.3 GiB n-gram table is pinned into system RAM (ple-io ram), not VRAM. Flash-Next reaches
      512K differently: YaRN ×2 over its trained 262K, plus 32K resident KV cells and K/V streamed
      from pinned RAM.
  - q: "Which KV precision should I use at long context?"
    a: >-
      int8. fp16 needs 10.8 GiB at 512K and does not fit. q4_0/nvfp4 KV would halve the footprint
      again, but the engine docs mark them not measured on this model — an unmeasured precision
      does not go on the path that holds the working context.
  - q: "Is vision reliable at 512K?"
    a: >-
      Mostly, with one caveat: the dynamic vision encoder borrows expert-cache slots, and at a
      0.64 GiB VRAM reserve it can find no free slot, so image requests can fail while text is
      unaffected. The honest trade for reliable vision is 448K context with a 1 GiB reserve.
  - q: "Dense 27B or 35B-A3B MoE on one 5090?"
    a: >-
      The MoE, on this machine: the 3B-active Qwen4-35B-A3B measured 290–384 tok/s decode at agent
      context with a 93.8% prefix-cache hit, while the dense 27B (NVFP4 via vLLM) measured 38–63
      tok/s. Activation count and context shape decode speed far more than total parameters.
---

**The short version.** Between 2026-10-07 and 2026-12-08, one 32 GB RTX 5090 ran three local inference stacks in rotation — Strata (the Qwen3.8-Flash-Next family), Basalt (Flash-Next, then Qwen4-35B-A3B), and vLLM in WSL (dense 27B) — across IQ3_S, NVFP4 and IQ4_XS quantizations and contexts from 262K to 1M. 52,154 request lines were parsed from engine logs: decode 38–384 tok/s depending on the stack, prefix-cache hit 92–99%, largest single prompt 798,429 tokens. The selection answer for this class of machine: a 3B-active MoE + int8 KV + 512K context + the n-gram table pinned in RAM; the dense 27B measured 38–63 tok/s here and is not worth the card.

**What this page is for:** a dated, checkable record of one machine's three-month sweep — what was tried, what each stack actually returned, and which knobs mattered — so the next person with a 5090 does not repeat the failures. Raw configs, launchers and parsed records live in one field-guide repository: [local-llm-5090-field-guide](https://github.com/OwenJiong24/local-llm-5090-field-guide) — the side-by-side comparison; each stack's exact config, launcher and records sit under `stacks/` (Qwen4 = the current daily, Flash-Next = the December 1–7 stack, Strata = the QFN family).

## The machine and the three stacks

One RTX 5090 32 GB (575 W BIOS; the display runs on the iGPU, so the card is pure compute), 96 GB DDR5, Ryzen 9 9950X, Windows 11. One OpenAI-compatible port (8080) at a time; an interlock launcher stops the previous engine and waits for VRAM to fall below 2 GiB before the next starts — killing a process does not return VRAM instantly, and starting early gives a partially-allocated expert cache.

Strata (0.1.42 → 0.1.59) ran the Flash-Next family: first the community "Swift 1.5" IQ3_S pack as daily driver (2026-10-10 → 11-04), then the abliterated IQ3_S (2026-11-05 → 12-01), with a 1M-context experiment (YaRN ×4) in between. Basalt 0.6.0 ran three Flash-Next quant variants (2026-11-30 → 12-07); Basalt 0.7.1 has run Qwen4-35B-A3B NVFP4 (Heretic-abliterated) at 512K since 2026-12-07 — the current daily. nInfer (WSL, vLLM) ran the dense Qwen3.8-27B NVFP4 as a reference point.

## What the numbers say

| Stack | Model / quant | Context | Requests | Cache hit | Decode (tok/s, output-weighted) |
|---|---|---|---|---|---|
| Strata | Swift 1.5 IQ3_S | 512K YaRN ×2 | 36,832 | 95.9% | 175.7 (198.6 short → 170.1 at 400K+) |
| Strata | QFN abliterated IQ3_S | 512K | 11,776 | 96.6% | 169.8 (194.1 → 158.0) |
| Strata | QFN abliterated IQ3_S, dflash2 | 512K | 1,391 | 96.8% | 186.1 |
| Strata | Swift pack | **1M YaRN ×4** | 1,229 | **99.4%** | 146.6 (max prompt **798,429**) |
| Basalt 0.6.0 | QFN abliterated IQ3_S | 512K | 613 (totals) | 92.2% | 212.4 (log window 12-01 → 12-06) |
| Basalt 0.7.1 | **Qwen4-35B-A3B NVFP4** | 512K int8 | 2,327 (totals) | **93.8%** | **384 mean / 613 active** (12-07 snapshot) |
| vLLM (WSL) | Qwen3.8-27B NVFP4 | — | — | — | **38–63** |

Three readings. First: decode tracks activation count and context, not total parameters — the 3B-active MoEs land 170–384 tok/s at agent context while the dense 27B lands 38–63. Second: the prefix cache is the whole game for agent work — 92–99% of prompt tokens come back from cache, so TTFT sits at 0.14–0.56 s on 300K+ prompts and prefill speed barely matters. Third: context depth costs decode — a cold-prefill ladder on the Qwen4 stack (2026-12-08 sweep, 111 single-token probes) measured 26.3K tok/s at a 28K cold prompt down to 23.1K at 426K, bracketing the engine's own bench (32.7K at 16K, 31.2K at 32K).

External anchors, cited not reproduced: Artificial Analysis scores Qwen4-35B-A3B at index 25 vs Flash-Next 28 vs 27B 20 on one scale (checked 2026-12-05, [AA](https://artificialanalysis.ai/models/qwen4-35b-a3b)); Unsloth's docs place UD-Q4_K_XL-class quants in the near-lossless zone for this family; a community 5090 report measured ~201 tok/s NVFP4 on Basalt before this machine's own numbers ([r/LocalLLM](https://www.reddit.com/r/LocalLLM/comments/1yci6mh/)).

## Why 512K–1M fits on 32 GB

Qwen4-35B-A3B keeps KV in 10 of its 40 layers (QSA sparse attention); the other 30 are gated-delta linear attention with fixed-size state. int8 KV = 10,560 bytes per token → 512K = 5.16 GiB; resident weights 21.6–23.3 GiB + indexer ~1.25 GiB + a 0.64 GiB reserve fit the 31.5 GiB usable. The 20.3 GiB n-gram table (Q8_0) is pinned into the 96 GB of RAM (`ple-io: ram`) — that one flag is what makes 512K viable.

Strata reaches the same territory differently: 32,768 KV cells per layer resident in VRAM, the rest streamed from 6.19 GiB of pinned RAM (12.38 GiB at 1M), experts in a GPU/RAM/SSD tier with a learned profile (24,576 ranked pairs, retrained periodically), and the PLE table read from SSD. The 1M experiment (YaRN ×4 over the trained 262K) ran 798K-token prompts at 99.4% cache hit and 142–147 tok/s decode above 400K context.

## The knobs that mattered

Strata daily (`v2-R`): `--expert-cache auto`, `--prefill auto:32768`, `--spec 4` + MTP + suffix drafts, `--kv int8 --kv-resident 32768`, `--rope-scaling yarn --rope-scale 2`, `--vram-reserve-mib 1216`, `--prompt-cache 2`. Basalt Qwen4 daily: `max-running 2`, `fit-max-tokens`, `drafter dflash2` + `spec 8`, `prompt-cache 3`, reserves 6144/640 MiB. Basalt QFN: `resident-experts`, `suffix-draft 3`, `prefill-cpu-share 0.6`, adaptive expert swaps (96, decay 0.85).

Cross-engine traps, all hit at least once: the Flash-Next-only keys (`prefill`, `resident-experts`, `kv-resident`, `suffix-draft`, `expert-profile-save`) make Qwen4 refuse to start; `vision dynamic` borrows expert-cache slots, so image requests can fail at a 0.64 GiB reserve while text is unaffected; grey blocks on the expert map mean RAM spill and a decode cliff; and the official Windows zips ship no CUDA runtime DLLs, so the engine exits 127 with an empty log until four files are copied in.

## What broke

The failure log, with causes: silent exit 127 (missing CUDA DLLs); VRAM not released on process kill (starting the next engine early → partially-allocated expert cache); fp16 KV at 512K filling the card → WDDM warning → engine restart → cache cleared (config matrix, 2026-10-10); UD-Q4_K_XL at 262K on 94 GB RAM going SSD-bound at 7–8 tok/s; vision requests failing at tight reserve; a community report of thinking loops near 600K context (external, r/LocalLLM — not reproduced here at ≤ 520K); and a log parser that silently lost 15–30% of request lines until continuation-line joining was added (transcript wrapping splits numbers mid-token).

## Which stack to pick

On a 5090 32 GB + 96 GB RAM: Qwen4-35B-A3B NVFP4 at 512K int8 as the daily (290–384 tok/s at agent context), the abliterated QFN IQ3_S as the big-model fallback, Strata YaRN ×4 for 1M when truly needed. On 24 GB: IQ3_XXS/Q2_0 class at 262K. On 12–16 GB: Strata's floor — the official bench measures QFN IQ3_S at 53 tok/s write on a 12 GB 5070. For agent workloads the prefix cache decides everything; for multi-user, drop to 256K and raise slots — at 512K the KV pool, not compute, is the scarce resource. The dense 27B belongs on this card only if you specifically want that model.

## Positions, with check dates

**P1 (check date 2026-12-22):** after two more weeks of daily agent traffic, the Qwen4 stack's cumulative counters (totals.json + the metrics endpoint, same fields as this page) will show prefix-cache hit ≥ 90% and output-weighted decode ≥ 300 tok/s; the result gets appended here whatever it says, because the record chain makes deleting it visible. **P2 (check date 2026-12-22):** 20 image requests at 512K / 0.64 GiB reserve versus 20 at 448K / 1.0 GiB — both failure counts published; the position being staked: 512K fails more often, because the dynamic encoder finds fewer free expert slots.

*Addendum (2026-12-22 check): **P1 not measured.** `totals.json` still shows the 2026-12-08 snapshot (last written 22:55:31Z that day): 2,356 requests, cache hit 93.8%, output-weighted decode ≈ 378 tok/s — those are the numbers this page already published, not two more weeks of daily agent traffic. No new counters were recorded, so the ≥ 90% / ≥ 300 tok/s clauses are neither confirmed nor refuted. **P1 stays open; re-check once the stack has run two weeks of daily traffic.** **P2 not run** (40 image requests against the live stack); open as well.*

*Addendum (2026-12-08): the three separate repositories were merged into this single comparison repo; the two deep-dives now live under `stacks/` in the same repo.*

*Related: [the open-sourcing of this machine's dictation tool](/essays/2026-11-18-vox-open-source/) and the [gear list](/uses/). Repo: [field guide & side-by-side comparison](https://github.com/OwenJiong24/local-llm-5090-field-guide) (stacks: Qwen4 / Flash-Next / Strata / nInfer-27B).*