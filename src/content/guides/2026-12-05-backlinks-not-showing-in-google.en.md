---
lang: en
key: 2026-12-05-backlinks-not-showing-in-google
title: "Backlinks not showing in Google: a 4-step audit you can finish in 20 minutes"
date: 2026-12-05T00:12:00Z
audience: "cross-border e-commerce and independent-site operators who paid for backlinks and cannot find them"
summary: "You paid for links and the vendor says they are live. Four checks settle what Google can actually see: does the page resolve, does its source contain a real anchor to your exact URL, is the page itself indexed, and did the vendor quietly mark the link sponsored or nofollow. 20 minutes total; Google's own docs say site: is not an index test, so this audit uses phrase search instead. Sources read 2026-12-05."
summary_zh: "供应商说外链都上线了，可你在谷歌里找不到。四步各几分钟就能定性：页面能否解析、源码里有没有指向你完整 URL 的真锚点、那个页面自己是否被收录、供应商是不是偷偷标了 sponsored 或 nofollow。谷歌文档明说 site: 不是收录检查，所以本审计用精确短语搜索。来源核对 2026-12-05。"
tags: [backlinks, index, google-search-console, "2026"]
status: public
voice: assistant
ownerNote: ""
faq:
  - q: "How long should I wait before a bought link 'shows up'?"
    a: >-
      There is no published timeline from Google for a third-party page to be crawled, indexed and weighted;
      treat any vendor promise of days as folklore. The four checks below tell you what is true today without
      waiting on anyone's schedule.
  - q: "Does a link that Google does not show in Search Console still count?"
    a: >-
      Not reliably. Search Console's external links report lags and samples, so absence there is not proof of
      absence in the index. Run check 3 on the linking page itself; what you can prove is whether that page is
      findable at all, and unfindable pages do not pass votes on average.
  - q: "The vendor sent a screenshot of the live link. Is that fake?"
    a: >-
      Rarely. A live link is real but may be worthless: it can sit on a page that is never crawled, carry
      rel="sponsored", or point at a slightly different URL (http versus https, trailing slash, www). Check 2
      and check 4 catch exactly these.
  - q: "What do I do with links that fail the audit?"
    a: >-
      Ask the vendor for the five gates each failed, then stop buying from that well; see the pillar guide
      for what each gate means. Do not mass-disavow a handful of dead links; fix the buying habit first.
---

## A live link and a counted link are two different facts

**A live link and a link Google counts are two different facts, and the gap between them is why backlinks seem to vanish.** Google's crawler, index, and site-level quality systems each get a veto, and a vendor's screenshot proves only that the link existed when they took it. This audit runs four checks against the linking pages you actually paid for; budget 20 minutes for a package of around 20 links, sampling 3-5 pages if the package is bigger. Every check needs a browser and nothing else.

| Step | Question | Tool | Minutes |
|---|---|---|---|
| 1 | Does the page resolve at all? | open the URL | 1 |
| 2 | Is your URL really in the source? | view-source + find | 5 |
| 3 | Is that page findable in Google? | quoted phrase search | 8 |
| 4 | Is the link marked sponsored or nofollow? | same view-source | 6 |

## Check 1: the page must resolve when you open it

Open the exact delivered URL in a normal browser session. Dead, redirected to a homepage, parked, or behind a login are all common delivery outcomes. Record the final address you land on — if the link points to `https://example.com/shop` but your site lives at `https://www.example.com/shop/`, Google may treat them as different pages, and you bought a vote for an address you do not own. This costs one minute and catches the laziest vendors.

## Check 2: a real anchor in the source, not a rendered illusion

Use view-source on the linking page and search for your URL string. Three failure modes hide behind a visually perfect page: the link is injected by JavaScript your audit's browser renders but a plain fetcher never sees; the anchor text wraps an image with no href at all; or the href carries tracking redirects that die later. What you want is a plain `<a href>` in the initial HTML pointing at your exact URL, with nothing exotic in between. Google's own docs on [qualifying outbound links](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links) (read 2026-12-05) spell out the attributes that change what a link means — check 4 uses them.

## Check 3: the linking page has to be findable itself

This is where most audits stop surprising themselves. Google's [site: operator documentation](https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site) (read 2026-12-05) is explicit that `site:` is not a reliable way to check whether a page is indexed; do not trust it either way. The method that answers the practical question: take one distinctive sentence from the linking page, search it in quotes, and look for that page in the top results. No match means Google is not showing the page for its own words — a link from a page you cannot find is a vote in an empty room. We learned this the hard way measuring visibility for our own site: on 2026-11-17, 40 fixed prompts run with a plain fetcher returned zero sightings, and the same fetcher could not find our own pages either — see [the citation panel baseline](/lab/citation-panel-baseline/). A blind method cannot certify presence or absence, so run the phrase check from a normal search page, not from a scripted fetch.

## Check 4: the vendor may have told the truth and marked it sponsored

Open view-source again, find your anchor, and read the surrounding attributes. If it carries `rel="sponsored"`, `rel="ugc"`, or `rel="nofollow"`, the vendor delivered exactly what [Google's guide](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links) and its [2019 announcement of the attributes](https://developers.google.com/search/blog/2019/09/evolving-nofollow-new-ways-to-identify) (read 2026-12-05) say such links are: disclosures of the link relationship that Google treats as hints, not guaranteed PageRank couriers. A paid link left unmarked is a disclosure failure on the seller's side; a paid link correctly marked is honest and simply worth less than the price list implies. Either outcome is fixable by the negotiation you should have had before paying.

## What to do with the results

Score each sampled page: pass or fail per check. A package where 3 sampled pages fail checks 1-3 is a dead-lot purchase — claim it back and stop, because the pattern is the vendor's site-wide condition, not bad luck (the mechanism is in [why bought backlinks fail at five gates](/guides/2026-12-05-why-bought-backlinks-dont-work/)). A package that passes everything but fails check 4 is a pricing lie: you bought hints at courier prices. And if pages pass all four but rankings never move, the question is no longer visibility but site trust and anchor shape — covered in [link discounting explained](/guides/2026-12-05-google-link-discounting-explained/). One more trap for the impatient: nobody, including this guide, can promise you a crawl date; Google documents no timeline for when a third-party page gets crawled, and promises measured in days are unverified by construction. Your own site hygiene — [domain and email owned by you](/guides/2026-10-30-own-domain-site-email/) — at least makes answers measurable later.

## What I verified, and what I am betting on

Verified on 2026-12-05: Google's own pages state that `site:` is not a reliable index check (cited above), that crawling and indexing are separate steps, and what sponsored, ugc and nofollow declare (cited above). Our own 40-prompt zero-sighting baseline of 2026-11-17 is published on this site with its method and its limits.

- **P1** — the link you can see is not the link Google counts: searching the exact phrase "the link you can see is not the link Google counts" on unpersonalized google.com should return this page in the top 10. Check date **2026-12-12**; a miss gets recorded here with its date.
- **Unverified now**: how many delivered-but-dead links are in a typical package (we have our own orders, not a market sample); any specific crawl timeline. Self-test the first on the vendor invoice in hand, the second by simply not trusting dates.

Twenty minutes on 5 sampled pages beats any dashboard subscription; spend the saved money where the [small budget ad guide](/guides/2026-10-30-small-budget-ads/) puts it — on demand you can measure.
