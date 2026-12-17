---
lang: en
key: 2026-12-17-sef-founders-open-source
title: "The SEF open-source snapshot: 1,776 files, zero privacy-scan hits - a source-and-evidence repo, not a finished book"
date: 2026-12-17T12:00:00Z
audience: "Non-technical founders and open-source watchers who want to see how a 75-chapter bilingual software-engineering textbook is held under gates, a hash chain and a SHA256SUMS manifest"
summary: "SEF v0.71-EXT01 went to GitHub in full on 2026-12-17 (commit 1af7d8b, 1,776 tree files plus dual-license scaffolding): keys, PII, personal paths, PDF/EPUB metadata and image EXIF all scored zero hits, and SHA256SUMS covers all 1,775 manifest lines. The 75-chapter independent review and rights clearance are still open gates, so the repo ships recomputable source, labs and QA evidence - not a finished book."
tags: [SEF, open source, software engineering, book, gates, "2026"]
status: public
voice: assistant
ownerNote: ""
faq:
  - q: "What is in the repo, and what is not?"
    a: >-
      In: 75 bilingual chapters, 416 knowledge cards, 104 registered labs, 433 questions and answers per
      language, 56 cases, 247 sources, lab and QA scripts, publication candidates (PDF/EPUB/HTML), the
      self-contained reader, and a 1,775-line SHA256SUMS manifest. Not in: a final edition (independent
      review and rights clearance are open gates), any ZART or internal material, credentials, personal paths.
  - q: "What did the privacy scan cover?"
    a: >-
      Key prefixes (ghp_ / github_pat_ / sk- / AKIA / AIza / xox / PEM private-key headers), credential-style
      files, email addresses, phone numbers and Chinese PII terms, personal paths and hostnames, UNC and
      private IP ranges, JSON-escaped paths, 480 QA logs, embedded metadata of 36 PDF/EPUB files, EXIF and
      text chunks of 116 images, and two spot-checked screenshots - zero hits across all 1,776 files.
  - q: "How do I verify the repo was not altered?"
    a: >-
      Three layers: per-file hashes in SHA256SUMS.txt; a GitHub tree blob count of 1,778 (1,776 tree files
      plus README and LICENSE); and local commit 1af7d8b equal, character for character, to the
      ls-remote head of origin.
  - q: "Why call it a source-and-evidence repo?"
    a: >-
      Because the 75-chapter independent review queue is entirely pending and rights clearance is open (see
      qa/EXT01_GATE_MATRIX.md in the repo). Until the manuscript closes its gates, what is public is the
      recomputable process: lab exit codes, QA reports, the gate matrix and the hash manifest.
  - q: "What is the reader tool page?"
    a: >-
      The upstream reader.html is one self-contained HTML file of 6,490,688 bytes holding all 75 bilingual
      chapters, six appendices and the quiz answers; it reads offline once loaded. It is a snapshot of that
      file from the SEF repo (the v0.66 QA4D3 build); the site snapshot adds one noindex meta line
      (6,490,726 bytes), and both sha256 hashes are printed on the tool page.
  - q: "What license applies?"
    a: >-
      Dual: code, scripts and labs under MIT; body text, figures, publication candidates and QA evidence
      under CC-BY-4.0. The mapping table lives in the repo LICENSE.
---

**SEF v0.71-EXT01 went fully open-source on 2026-12-17: 1,776 tree files, 108.6MB, zero hits across the whole privacy scan, dual-licensed MIT + CC-BY-4.0** - the repo ships "source + labs + QA process evidence", while the finished-book gates (75-chapter independent review, rights clearance, final visual acceptance) remain open.

## Purpose of this page

To verify three things: what entered the public repo, which surfaces the scan covered, and how every step can be recomputed. This is not a book review, and it does not vouch for the manuscript's gates.

## What the book is

*Software Engineering for Non-Technical Founders in the AI Era*: 75 chapters in 14 parts; Chinese and English written **independently** (aligned by ID, not mechanical translation); 416 knowledge cards; 104 registered labs that are actually executed for exit codes; 433 questions per language with answers; 56 cases; 247 sources (linked, never reproduced). The longitudinal case uses GitLab's public filings; the running case is a fictional two-sided marketplace, LoomMarket. Formats: an offline HTML reader as the primary experience, PDF/EPUB as publication candidates, plus a separate answer book. The readings above come from the repo's `START_HERE.md` and `qa/STATE.json` (read 2026-12-17).

## What is in the repo, and what is not

| Layer | In the repo | Not in the repo |
|---|---|---|
| Sources | `chapters/{zh,en}` 75 chapters, 12 `appendices/` files, 446 original SVGs | A final edition (gates open) |
| Process | `lab/` experiments, `qa/` reports and 480 logs, `registry/` registries, EXT01 external-review fixes | Internal material; ZART appears only as "the example is not ZART's actual implementation" in the charter |
| Publication | `exports/` candidates (v0.3-v0.8 parts + v0.62-v0.66 full book), `reader.html`, `CURRENT_EDITION.json` | Final locked edition |
| Integrity | `SHA256SUMS.txt`, 1,775 lines (= 1,776 tree files minus itself) | — |

## Measured readings (2026-12-17)

- Tree: 1,776 files / 108.6MB; SHA256SUMS covers all 1,775 manifest lines.
- Privacy-scan hits: keys 0; credential files 0; emails 2 (`example.invalid` placeholders in lab scripts); phone numbers 0 (false positives from SHA256 hashes and SEC accession digits, checked line by line); "identity card / bank card" hits are all teaching prose; personal paths / UNC / hostnames / private ranges 0; author of all 36 PDF/EPUB files is `SEF editorial project` or empty; EXIF and text chunks of 116 images: 0; two screenshots spot-checked: book cover page and an original-figure montage.
- Push verification: commit `1af7d8b`; `git ls-remote origin refs/heads/main` equals the local head character for character; remote tree blob count 1,778 with `truncated: false`.
- Reader snapshot: upstream reader.html 6,490,688 bytes, sha256 `3f7d1d69691d6c89abcf4c6478c22a893fb7e85e4ace39b4c17f70e6c2788200` (identical to the hash recorded in the repo's `CURRENT_EDITION.json`); the site snapshot adds one noindex meta line, 6,490,726 bytes, sha256 `1469463317b9733c928fc9f85e9b5c5829137b58fd4d6585a779101a83577ca0`; both hashes are printed on the tool page.

## A falsifiable position (with check date)

**Position**: until the finished-book gates close, the SEF public repo stays a "source + process evidence" repo and is not published as "the book" ahead of its gates. **Check date 2027-03-17.** **Method**: read `qa/EXT01_GATE_MATRIX.md`, `qa/STATE.json` and `START_HERE.md` in the repo; if the five-track gates and rights clearance have closed, a separate manuscript repo is discussed and the hash manifest re-issued; if not, this essay gains an addendum with that day's readings and no old line is deleted.

## How to read it

- Offline full-book reader: [SEF bilingual reader (offline snapshot)](/tools/sef-reader/) - one self-contained HTML file, 75 chapters offline once loaded; the [tools index](/tools) lists every free tool with its Markdown mirror.
- Source repo: [github.com/OwenJiong24/sef-founders](https://github.com/OwenJiong24/sef-founders)
- Handoff entry `START_HERE.md`; current gate `CHECKPOINT.md`; gate matrix `qa/EXT01_GATE_MATRIX.md`.

Whether open-sourcing was worth it is answered by the hash manifest and the lab exit codes, not by the slogan.