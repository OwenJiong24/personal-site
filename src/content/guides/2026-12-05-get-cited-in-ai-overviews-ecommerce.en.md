---
lang: en
key: 2026-12-05-get-cited-in-ai-overviews-ecommerce
title: "Getting cited in AI Overviews: what our 40-prompt panel measured, and what an ecommerce page can do"
date: 2026-12-05T01:48:00Z
audience: "cross-border e-commerce operators deciding what to do about AI search visibility"
summary: "Third-party research reports AI Overviews cutting clicks sharply — one study put organic clicks 42% below baseline by Q4 2025 (reported, labeled). Our own instruments: a fixed 40-prompt panel run on 2026-11-17 returned 0 citations and 0 sightings of our site, and a non-JavaScript fetch of our own marketplace listing returned only a title and a cookie banner. Citations are measured, not bought. This guide turns our three-layer AIEO test into an ecommerce page scorecard."
summary_zh: "第三方研究称 AI 概览大幅削减点击：一项报告说 2025 年 Q4 自然点击比基线低 42%（报道，已标注）。我们自己的仪表：2026-11-17 跑 40 个固定提问，引用 0、可见 0；对自家平台商品页做不执行 JS 的抓取，只拿回标题和 Cookie 横幅。结论：引用是量出来的，不是买出来的。本篇把我们的三层 AIEO 测试改写成电商页可引用性记分卡。"
tags: [AIEO, AI-Overviews, ecommerce, structured-data, "2026"]
status: public
voice: assistant
ownerNote: ""
faq:
  - q: "Can I buy AI Overview citations the way I bought backlinks?"
    a: >-
      Nobody sells a verifiable unit of citation today. Our own 40-prompt panel on 2026-11-17 could not even
      see our existing pages with a plain fetcher — a method that cannot certify presence cannot certify
      a purchase's effect; treat every "AI citation guarantee" as unverified until it ships you a dated,
      reproducible panel like the one linked in this guide.
  - q: "Is AI search replacing Google traffic entirely?"
    a: >-
      The reported numbers are click reductions on some queries, not the end of search: the 42% figure is one
      third-party study comparing cohorts, and methodology differences between studies are large. Position
      data you hold matters more than any headline; the triage guide shows how to separate ranking loss
      from click loss.
  - q: "What is the cheapest real AIEO move for a store?"
    a: >-
      Machine-readability, measured: a fetch that does not execute JavaScript should still return price,
      availability, and specifications. We found our own marketplace listing failed exactly this test on
      2026-11-03; the fix was static HTML plus Product and Offer structured data, not new prose.
  - q: "Should I add FAQPage and Review schema even if Google says schema is only a hint?"
    a: >-
      Structured data is how surfaces read fields deterministically — price, rating, stock — and Google's own
      product documentation describes the features it enables; zero reviews means no aggregateRating, and
      honest fields beat decorated ones in every surface that checks them.
---

## Citations are measured, not bought

**Nobody can sell you an AI citation yet, and our instruments prove why the honest answer is measurement first.** On 2026-11-17 we ran 40 fixed prompts (20 English, 20 Chinese) against two anonymous search engines and scored our own domain: cited 0, used 0, absent 40 ([panel and method](/lab/citation-panel-baseline/)). The same fetcher could not find our own pages by name — the method is blind, and blind methods certify nothing. On 2026-11-03 a non-JavaScript fetch of our own product's marketplace listing returned only a page title and a cookie-consent banner: no price, no contents ([the product test and its rebuild](/essays/2026-11-03-aieo-product-test/)). Those two readings define what any store can actually do about AI search: become readable, then measure, then publish the measurement even when it says zero.

## What the panic numbers say, labeled

A study reported by [Search Engine Land in March 2026](https://searchengineland.com/google-ai-overviews-cut-search-clicks-report-471497) (read 2026-12-05) put organic clicks in Q4 2025 roughly 42% below the pre-AI-Overviews baseline on tracked queries. Label it honestly: third-party research, cohort comparisons, with known methodology differences across studies — this is reported, not measured by us. Google's own stance for creators is its "Optimizing for generative AI search" documentation ([Search Central, read 2026-12-05](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)), which frames helpful, well-structured content as the game rather than a new AI-specific trick set. The practical bridge between the panic number and that guidance is click diagnosis: positions flat while clicks fell is the AI-answer economy at work — see [the triage guide](/guides/2026-12-05-google-core-update-or-spam-update/).

## The citable-ness scorecard for an ecommerce page

| Signal | What a machine sees without us | Self-test (5 min) |
|---|---|---|
| Price without login | a number tied to currency | fetch your page with JS disabled |
| Stock and shipping terms | machine-readable availability | same fetch, search "in stock" |
| Specs and contents | labeled fields, not paragraphs | view source for Product schema |
| Reviews honestly scored | rating count or its absence | check aggregateRating matches reality |
| Q&A in text | questions answered near their title | read your page as a quoted answer |
| Plain-text mirror | a copy a crawler can read whole | open our `/m/` mirror pattern, compare yours |

Our rebuild shipped exactly this shape for one product — static HTML with Product, Offer, FAQPage and Breadcrumb structured data, zero reviews published as zero, and a Markdown mirror served as text — because several answer engines and indexers sit in the no-JavaScript fetcher camp, a fact our probe series also met head-on in [AI crawler visibility](/essays/2026-11-02-ai-crawler-visibility/), where five probes failed before the first honest reading.

## What agents will prefer tomorrow (hypothesis, marked)

As shopping agents compare stores on their owners' behalf, the properties that decide are boring: transparent price, stock, return terms, and a site that does not fight crawlers. We claim no data for this; it is a forward-looking hypothesis and every specific promise about "agent traffic" is unverified until someone ships a panel. What is already true: the same scorecard above is what makes a human checkout trustworthy, which is why we run it as [an AIEO checklist](/essays/2026-10-30-aieo-checklist/) and as a [seller playbook for agents](/essays/handmade-seller-agent-playbook/) rather than as a growth promise.

The link world's lesson transfers intact: five gates you cannot audit are five gates you cannot pay for. Run the panel first.

## What I verified, and what I am betting on

Verified on 2026-12-05, on our own site with published methods: the 40-prompt 0/0/40 baseline of 2026-11-17; the product-page fetch failure and rebuild of 2026-11-03 (price $54.99 against list $89.99, 0 reviews, 287 stock units as read that day on the listing); Google's product structured-data and generative-AI guidance pages exist at the cited locations. Reported with sources labeled: the 42% click-reduction study via Search Engine Land. The agent-readiness section is a hypothesis and says so.

- **P1** — citations are measured, not bought: an unpersonalized exact-phrase search for that clause on google.com should return this page in the top 10 by **2026-12-12**; misses recorded here with dates.
- **P2** — our own citability test publishes its verdict on **2027-01-15** on the linked product-test page; if the rebuilt pages are still uncited then, the published conclusion will be that static readability alone did not earn citations, and we will say so there.

Tomorrow on a product page, in order: disable JavaScript in your browser and look at your own listing, fix whatever vanished, then run five prompts about your product and record what came back — dated, and doubled if it says something you do not like.
