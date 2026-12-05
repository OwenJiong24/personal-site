---
lang: en
key: 2026-12-05-anchor-text-ratio-myth
title: "Anchor text ratios are folklore: what Google actually says about anchors, with a 4-step audit"
date: 2026-12-05T01:00:00Z
audience: "cross-border e-commerce and independent-site operators auditing bought backlink anchors"
summary: "Google's official pages speak about anchors in kinds, not percentages: its starter guide recommends descriptive anchors while its spam policy penalizes links with overly keyword-rich anchors used to manipulate rankings — and no Google document publishes a safe ratio table. The famous percentage rules are vendor heuristics with no official source. This guide separates the two, gives a 12-anchor illustration and a 10-minute anchor fingerprint self-audit."
summary_zh: "谷歌官方谈锚文本只讲种类，从不发比例表：新手指南要求锚文本描述真实内容，反垃圾政策打击的是主要用于操纵排名的关键词堆砌锚。市面上「精确匹配不得超过百分之几」的口诀没有任何官方出处。本篇把官方口径与供应商口诀分开，给一张 12 条锚文本示例表和一套 10 分钟锚文本指纹自查。"
tags: [anchor-text, backlinks, google, "2026"]
status: public
voice: assistant
ownerNote: ""
faq:
  - q: "What is a safe percentage of exact-match anchors?"
    a: >-
      No Google document states one. Percentages you see — 1 percent, 5 percent, 80 percent brand — are tool
      heuristics and vendor rules of thumb; treat every one of them as unverified and argue from the two
      official statements instead: be descriptive, and do not build links whose purpose is keyword placement.
  - q: "Is 'click here' bad anchor text then?"
    a: >-
      Not according to natural profiles: generic anchors like 'click here', 'source' or the naked URL make up
      most of what real readers produce. Google's starter guide asks for descriptive anchors in your own
      outbound links; nothing official demands that every link other people write about you be a keyword.
  - q: "How do I audit my anchor profile without paying for tools?"
    a: >-
      Search Console's top-linking reports export anchor text in bulk, free, for your own site; combine that
      with one manual pass over the 10-minute checklist below. Paid crawlers add convenience, not a truth
      Google is withholding.
  - q: "My anchors look bought. What now?"
    a: >-
      Stop repeating the pattern before anything else — new links inherit the shape of old ones from the same
      vendor — then judge whether the pages behind the anchors exist on sites people read; that is the
      site-trust question, which outranks the anchor question anyway.
---

## Ratios are folklore, patterns are policy

**Google's official documents about anchor text publish kinds and purposes, never percentages.** Read side by side on 2026-12-05: the [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) asks you to write descriptive anchor text so readers and crawlers know what the target page contains, while the [Search Essentials spam policies](https://developers.google.com/search/docs/essentials/spam-policies) target links created primarily to manipulate rankings, which is where overly keyword-rich anchors enter the conversation. Notice what is missing from both pages: no safe ratio, no cap, no table of percentages. The numbers SEO tools print are their own inventions — useful as tripwires, worthless as rules. The workable question is not "what ratio" but "would this anchor profile exist if nobody was being paid".

## What a natural profile actually looks like

When real readers link, the anchors are dominated by your name, the naked URL, and whatever phrase the sentence needed. A worked illustration, 12 links a plausible month might produce for a small shop (this is an illustration, not data): 5 brand-name anchors ("OrangeKnows", "the orange blog"), 3 naked URLs pasted in comments, 2 generic ("their site", "source"), 1 topical phrase inside a sentence that genuinely used those words, 1 product page title. Exact commercial phrases appear, but as accidents of conversation, not as a campaign. Now imagine a package delivering 40 identical anchors — "soy candle kit wholesale" — inside one week, all pointing at one page. Nothing about the ratio is the crime; the crime is the identicalness: same text, same timing, same vendor. That profile could not have emerged from readers, and Google's policy language about links created to manipulate rankings is written for exactly that shape.

## The 10-minute anchor fingerprint audit

| Step | Action | What settles it |
|---|---|---|
| 1 | Export anchor text from Search Console's link report (free, own site only) | bulk view, no tool budget |
| 2 | Sort anchors by text; group by first-seen week | identical blocks arriving together |
| 3 | For each big block: brand, naked URL or commercial phrase? | commercial block = bought shape |
| 4 | Spot-check 5 links from the block at the linking page | does a human context exist at all |

Two rules of thumb the official pages actually support, stated without percentages: a young commercial site whose links are almost all exact keyword anchors is unusual in a way a reader can see; and one link per page in real sentences is the only structure that never needed a ratio discussion.

## What to do when the fingerprint comes back bad

Do not chase ratios with counter-campaigns — buying "brand anchor links" to dilute a bought block doubles the number of links nobody asked for. Do fix the source behavior: a vendor that ships identical anchors sells anchors, and anchors are the cheap part of the link. The [five gates](/guides/2026-12-05-why-bought-backlinks-dont-work/) decide what any anchor choice is worth, and the [discounting guide](/guides/2026-12-05-google-link-discounting-explained/) explains why an aggressive anchor block is usually ignored rather than punished. If you are about to buy anyway, put the anchor text into the order form like the [guest post versus niche edit guide](/guides/2026-12-05-guest-post-vs-niche-edit-vs-sponsored/) suggests, because anchor is the one gate you can pre-commit to.

One AIEO note: anchors double as machine context. The same descriptiveness the starter guide asks for is what lets answer engines understand what a page is about — our [AIEO checklist](/essays/2026-10-30-aieo-checklist/) treats "link text says what the target is" as a plain-text accessibility item, not an SEO trick, and it survives any algorithm update.

## What I verified, and what I am betting on

Verified on 2026-12-05: descriptive-anchor guidance on the starter guide page; the manipulative-link framing of the spam policies page; and the absence of any ratio table in both documents, which is a checkable negative — search the pages for percent signs. The 12-anchor month is labeled illustration, not measurement; the "unusual for young sites" line is my reading of the policy's purpose language.

- **P1** — ratios are folklore, patterns are policy: an unpersonalized exact-phrase search for that clause on google.com should return this page in the top 10 by **2026-12-12**; misses recorded here with dates.
- **Unverified now**: which anchor patterns specific systems filter, and whether generic anchors like "click here" help, hurt or do nothing. Self-test the second by watching whether pages linked by readers move at all — that costs one afternoon and one spreadsheet.

Write anchors a human would say out loud; every rule above follows from that one sentence.
