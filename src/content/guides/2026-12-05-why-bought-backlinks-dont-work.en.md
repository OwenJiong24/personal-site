---
lang: en
key: 2026-12-05-why-bought-backlinks-dont-work
title: "Why bought backlinks don't work: a link must clear 5 gates before Google counts it"
date: 2026-12-05T00:00:00Z
audience: "cross-border e-commerce and independent-site operators who buy or consider buying backlinks"
summary: "A purchased backlink is not a ranking; it is a candidate vote that must clear 5 gates: the linking page gets crawled, gets indexed, passes its own quality checks, its whole site passes site-level checks, and the link fits your anchor and velocity profile. Most cheap link packages die at gates 1 and 2; survivors die at gate 4. Each gate has a test you can run in minutes. Sources checked 2026-12-05."
summary_zh: "买来的外链不是排名，只是一张候选票，要过五道门才算数：被爬、被索引、单页质量过关、整站信任过关、你的锚文本与增速看起来自然。廉价外链包大多死在第 1、2 道门，侥幸活下来的死在第 4 道门。每道门都给出几分钟能跑的自查。来源核对于 2026-12-05。"
tags: [backlinks, google, seo, cross-border, "2026"]
status: public
voice: assistant
ownerNote: ""
faq:
  - q: "Does a purchased backlink ever help at all?"
    a: >-
      A bought link helps only if it survives all five gates, and Google's spam policy says links whose purpose
      is to manipulate rankings can violate the policy; the risk is carried by the whole site, not by the one
      link. Read the policy at the source cited below, and judge any purchase against your platform's terms.
  - q: "My dashboard tool shows the links it found. Why is that not evidence?"
    a: >-
      Third-party tools re-crawl the web on their own schedule and report what their crawlers saw. Google's
      crawler is a different crawler with a different schedule and different quality checks. A tool showing a
      live link proves the page exists, not that Google is counting the link.
  - q: "Which gate kills most cheap link packages?"
    a: >-
      Gates 1 and 2: the linking pages are never crawled or never indexed, so the vote is cast in an empty room.
      This is an observation about the shape of cheap packages, not an official Google statistic; the page-level
      tests below settle it for any specific purchase.
  - q: "What should I check before paying a link vendor?"
    a: >-
      Run the 5-minute linking-site checks from gate 3 and gate 4 on 3 sample pages they offer you. If any
      sample fails, the whole package carries that vendor's site-level risk, no matter what the promise page
      says about quality.
---

## A bought backlink is a candidate vote, not a ranking

**A purchased backlink is not a ranking; it is a candidate vote that must clear 5 gates before it counts.** The gates, in order: the linking page gets crawled, then indexed, then passes its own quality checks, then the whole linking site passes site-level checks, and finally the link fits your anchor and growth profile. In our reading of Google's crawl, spam and ranking documentation (read 2026-12-05: the [Search Essentials spam policies](https://developers.google.com/search/docs/essentials/spam-policies) and the [ranking systems guide](https://developers.google.com/search/docs/ranking/ranking-systems-guide)), each gate is a separate automated filter, and money usually dies at gate 1, 2 or 4. This guide gives you the test for each gate and the minutes it costs to run it.

| Gate | What fails there | Test | Minutes |
|---|---|---|---|
| 1 Crawled | nobody visits the linking page | unique title phrase search | 2 |
| 2 Indexed | page exists but is not in the index | page's own phrase search | 2 |
| 3 Page quality | thin, stuffed or hidden links | read page + view source | 3 |
| 4 Site trust | linking site is a link farm | its outbound links over 30 days | 5 |
| 5 Your profile | anchors and velocity look bought | your own anchor export | 10 |

## Gate 1: the linking page has to be crawled at all

A page on a blog network with 400 near-identical posts gets visited rarely. If Google's crawler never reaches the page, the link was never seen. The cheap test: pick the linking page's most unusual sentence or its full title, search it in quotes, and see whether that exact page appears. If a page that advertises itself by name is hard to find, expect its links to be invisible too. This is a method, not a Google statistic; it tells you about one page, not about the whole web.

## Gate 2: being crawled is not being indexed

Google distinguishes crawling from indexing in its own documentation, and its [site: operator guide](https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site) (read 2026-12-05) states that `site:` queries are not a reliable way to check indexing status. Use the same quoted-phrase method as gate 1 on the linking URL itself: no result for the exact page text means the vote is cast in an empty room. If you own the linking site you can check its coverage directly; for someone else's site, phrase search is the only view you get without paying for tools.

## Gate 3: the linking page must pass its own checks

Google's [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) (read 2026-12-05) list hidden text and link abuse, keyword stuffing and scaled content abuse as practices that can cost a page or site its ranking. A link inside a wall of footer text, a comment with 12 links, or a page assembled from spun paragraphs may sit on a page that itself ranks for nothing. Three-minute audit: read the page as a human — would anyone click your link here? Then view source: is the link a plain `<a href>` pointing at your exact URL, or JavaScript you cannot see? A link the crawler cannot follow is a link you did not buy.

## Gate 4: you inherit the site, not the link

Site-level systems score whole domains, and Google's 2024 spam-policy additions, [expired domain abuse and site reputation abuse](https://blog.google/products-and-platforms/products/search/google-search-update-march-2024/) (read 2026-12-05), target exactly the pattern of reselling an existing site's trust to strangers. The fingerprint of a selling site is its outbound links: a gardening blog whose newest outbound links point at a casino, a crypto wallet, a law firm and three unrelated shops is a link farm in disguise. When such a site is discounted, every link it has ever sold loses the same vote at once — one vendor, one cliff. The 5-minute check on 3 sample pages: look at what else those pages link to, and how recently.

## Gate 5: your side of the ledger must look natural

The same policy page names "links used primarily to manipulate rankings" and unnatural anchor patterns as spam signals. Vendors quote exact safe ratios — one percent here, 80 percent brand anchors there — and none of those ratios appear in Google's documents; treat every number of that kind as unverified folklore. What you can do in 10 minutes: export your backlinks' anchors from Search Console's link report or any crawler, sort by text, and look for a block of identical commercial phrases arriving in the same week. Identical anchors, identical timing, one vendor — that is the shape systems filter, regardless of any ratio rule.

## Where the money actually goes

The five gates multiply: a package that clears gates 1 and 2 still loses everything if the site fails gate 4, and a healthy site still delivers nothing if your anchor block trips gate 5. That is why the same 500 dollars spent badly and spent once can look so different — and why ranking vendors can honestly report "links are live" while nothing moves: live is gate 0. If you must buy, buy like the [guest post versus niche edit guide](/guides/2026-12-05-guest-post-vs-niche-edit-vs-sponsored/) describes, run the [20-minute backlink audit](/guides/2026-12-05-backlinks-not-showing-in-google/) after delivery, and read [why cheap packages fail](/guides/2026-12-05-cheap-backlink-packages-fail/) before paying. New to Google entirely? Start with [how many links a new site actually needs](/guides/2026-12-05-how-many-backlinks-new-site-needs/) and put the first budget into [ads that test demand](/guides/2026-10-30-small-budget-ads/) instead.

## What I verified, and what I am betting on

Verified on 2026-12-05: the spam policy practices (link spam, hidden links, keyword stuffing, expired domain and site reputation abuse) on Google's own policy and announcement pages; that crawling and indexing are documented as separate steps and that Google's documentation says `site:` is not an index check; that rel attribute qualification (sponsored, ugc, nofollow) exists per [Google's rel guide](https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links). The gate model itself is my reading of these documents, not Google's own framework.

- **P1** — a bought backlink has to clear five gates before Google counts it as a vote: the exact phrase "clear five gates before Google counts" will return this page in the top 10 of an unpersonalized google.com search on that phrase. Check date **2026-12-12**; if the phrase does not find this page, I will record it here with the date.
- **Unverified now**: the claim that most cheap packages die at gates 1-2 (shape of the market, not a measured statistic); every vendor "safe anchor ratio"; which internal system weighs which gate. Self-test each on your own purchase with the minutes given above.

The cheapest alternative to all five gates: pages people actually ask for — [own domain first](/guides/2026-10-30-own-domain-site-email/), then measure what search asks of you, week by week.
