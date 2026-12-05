---
lang: en
key: 2026-12-05-google-sandbox-doesnt-exist
title: "The Google sandbox doesn't exist: why new sites still start slow, without a timer"
date: 2026-12-05T00:36:00Z
audience: "people launching a new independent site or store and wondering how long Google takes to trust it"
summary: "Google has officially and repeatedly denied a sandbox for new domains, and the word appears in none of its documentation; yet new sites do start slow. Both are true: there is no timer, there is a ledger — per-query trust built from indexed pages, real engagement and brand searches. This guide quotes the denial with its source, separates mechanism from folklore, and gives a first-90-days plan. Sources read 2026-12-05."
summary_zh: "谷歌官方多次否认新域名存在沙盒（sandbox），文档里也没有这个词；可新站确实起步慢。两句都真：没有计时器，只有一本账——按查询建立的信任，来自被收录的页面、真实点击和品牌搜索。本篇引用否认原文与出处，把机制和口诀分开，并给出头 90 天计划。来源核对于 2026-12-05。"
tags: [google, sandbox, new-site, seo, "2026"]
status: public
voice: assistant
ownerNote: ""
faq:
  - q: "So new domains really are treated differently?"
    a: >-
      Google's stated position is that there is no separate sandbox treatment for new domains. What differs is
      the evidence: a new domain has no history of pages, links, engagement or brand queries, so systems that
      weigh evidence start it near zero. Denial of a timer plus slow starts from missing evidence are compatible.
  - q: "How long does the 'sandbox' last, honestly?"
    a: >-
      Since there is no timer, no duration is correct. Practitioner numbers like 6 to 12 months are folklore
      without an official source; treat them as unverified and measure your own curve with impressions over
      time in Search Console instead of anyone's calendar.
  - q: "Then why do links seem to work for established sites and not for mine?"
    a: >-
      The same link can move an established page and not a new one because ranking weighs the query-page pair
      plus context, and a new site has little context to update. It is not a gate that opens on a date; it is
      accumulation. See the companion guide on how many links a new site needs.
  - q: "Is the Navboost '13-month window' real?"
    a: >-
      It comes from leaked internal documentation discussed by third parties, not from a Google product page;
      label it as leak interpretation. The direction — click patterns carry long memory — matches observed
      behavior, but no official page states the number, so do not build promises on 13.
---

## No timer, a ledger

**Google has never confirmed a sandbox; it has repeatedly denied one.** In August 2019, John Mueller answered a webmaster directly that there is "no sandbox" ([reported by Search RoundTable](https://www.seroundtable.com/google-sandbox-nope-28082.html), read 2026-12-05), and the word appears nowhere in Google's Search documentation as a ranking system. Yet every practitioner watching a brand-new domain sees the same shape: pages get indexed, queries exist, positions stay deep for weeks. The reconciliation is not a conspiracy — it is accounting. Google maintains no door with a schedule; it keeps a per-query ledger of evidence about you, and a new domain starts that ledger empty.

## What the folklore gets wrong

Sandbox folklore makes three claims none of which has an official source: a fixed duration (commonly 6 to 12 months), a domain-wide gate that suddenly opens, and a rule that links don't count until it does. All three are unverified; the word "sandbox" itself does not appear in the ranking documentation linked from Google's [ranking systems guide](https://developers.google.com/search/docs/ranking/ranking-systems-guide) (read 2026-12-05). Folklore is not useless, though: it encodes a real observation — new sites rank worse than identical older ones — and then invents a mechanism for it. The useful version keeps the observation and drops the invented mechanism.

## What actually accumulates in the first 90 days

Think in five accounts, all measurable, none on a timer. (1) Indexed, topical pages: Google's own guidance for launching an e-commerce site in its [new-site documentation](https://developers.google.com/search/docs/specialty/ecommerce/how-to-launch-an-ecommerce-website) (read 2026-12-05) is about findable, crawlable, distinct pages — not about aging. (2) Query-level success: when your page is shown and the searcher stays, that page's standing for that query improves; leaked internal documents discussed by third parties describe click data with a long rolling window, e.g. [a 2024 explainer on Navboost](https://www.mariehaynes.com/navboost/) — label that number as leak interpretation, not Google's claim. (3) Brand queries: people typing your name is the strongest trust deposit a young site can get. (4) A handful of honest links that fit the topic — see [how many links a new site needs](/guides/2026-12-05-how-many-backlinks-new-site-needs/). (5) Consistency: same entity name everywhere, which is also what AI engines need, per our own [AIEO checklist](/essays/2026-10-30-aieo-checklist/).

## What to do in week one instead of waiting

Write for one narrow buyer, not one broad keyword — the guide on [own site versus marketplace](/guides/own-site-or-marketplace/) covers choosing where to concentrate. Publish pages that answer questions with numbers in them, because answer-shaped pages get the long clicks that move the ledger. Get your first ten real humans from somewhere that already exists: a community, a forum, a small ad test — the [small budget ads guide](/guides/2026-10-30-small-budget-ads/) lays out the cheapest honest version. Do not buy a sandbox insurance package of 1000 links; the [pillar guide on the five gates](/guides/2026-12-05-why-bought-backlinks-dont-work/) explains where that money actually dies.

## Honest limits: our own timeline is unverified too

We launched content on this domain in late October 2026 and cannot publish a ranking curve for it, because Search Console is not yet connected on our side — our own [citation panel of 2026-11-17](/lab/citation-panel-baseline/) is explicit that the method could not see our pages at all. That is the discipline this article asks of you: no curve, no claim. The self-test for your new site takes two minutes once Search Console is connected — open Performance, filter one narrow query you expect to win, and watch impressions weekly rather than hoping a gate opens.

## What I verified, and what I am betting on

Verified on 2026-12-05: Google's ranking documentation contains no system named sandbox at the locations cited; the new-site e-commerce guidance is about findability and distinct content; the 2019 denial is reported with source above; Navboost and its 13-month window exist only as leaked-document interpretation, labeled as such.

- **P1** — the sandbox is not a timer, it is a ledger: an unpersonalized exact-phrase search for that sentence on google.com should return this page in the top 10 by the check date **2026-12-12**; misses recorded here with dates.
- **Unverified now**: any duration anyone quotes for "the sandbox", including this guide's refusal to quote one; whether a domain with expired history inherits penalties (see the [expired-domain guide](/guides/2026-12-05-expired-domain-301-what-transfers/)). Self-test the first with your own impressions curve; the second by checking a purchased domain's past with the Wayback Machine before paying.

New domain or ten years old, the ledger fills the same way: pages people stay on, and people who come back asking for you by name.
