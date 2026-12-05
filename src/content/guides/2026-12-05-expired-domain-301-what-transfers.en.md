---
lang: en
key: 2026-12-05-expired-domain-301-what-transfers
title: "Buying an aged domain and 301-redirecting it: what actually transfers, per Google's own docs"
date: 2026-12-05T01:24:00Z
audience: "cross-border e-commerce and independent-site operators considering aged-domain purchases"
summary: "Google's redirect documentation frames 301s as the tool for moving a site YOU operate — moved domains, merged sites, consolidated URLs — and the indexing pipeline treats the permanent redirect as a canonical signal. Buying a stranger's expired domain and pointing it at your shop is a different transaction: Google's 2024 expired domain abuse policy names exactly that resale of inherited signals. This guide separates the two with a decision table and a history check."
summary_zh: "谷歌的重定向文档把 301 定义为搬「你自己的站」：换域名、并站、合并地址，索引管道把永久重定向当作规范地址信号。「买一个陌生人的过期域名再 301 到自己小店」是另一种交易：谷歌 2024 年新增的过期域名滥用政策点名的正是这种信号转卖。本篇用官方文档把两种交易分开，给决策表和域名履历检查法。"
tags: [expired-domain, "301", redirect, seo, "2026"]
status: public
voice: assistant
ownerNote: ""
faq:
  - q: "Does a 301 redirect pass the old domain's authority?"
    a: >-
      Google's documentation does not use the word authority here: it says the indexing pipeline uses a
      permanent redirect as a signal that the target should be canonical. What weight travels depends on
      what the source site actually earned and whether the move looks like a genuine move to the systems
      that score sites — see the policy pages cited below.
  - q: "Is buying an expired domain ever smart?"
    a: >-
      When the domain's real history matches your business — a brand you acquired, a site you are
      legitimately consolidating — Google's site-move guidance covers it. Bought for the link profile
      alone, with unrelated new content on top, it sits inside the policy Google added in 2024 for
      expired domain abuse.
  - q: "How do I inspect a domain's history before paying?"
    a: >-
      Free method: the Internet Archive's snapshots show what lived there and when; search the old
      titles as phrases; check whether its links came from topics you share. If the archive shows a
      gambling site in 2024 and your store sells candles, the ledger you inherit is not yours.
  - q: "What about brand-name domains with an old owner?"
    a: >-
      A 301 from an old brand you genuinely bought is a normal site move. A 301 from an unrelated domain
      that merely contains your keyword is a doorway pattern — same redirect, opposite interpretation.
---

## A redirect moves a site you own, not a history you bought

**Google's own redirect documentation describes 301s as the tool for transitions you operate: moving your site to a new domain, consolidating multiple URLs, merging two websites, sending removed pages to new ones.** In "Redirects and Google Search" ([Google documentation, read 2026-12-05](https://developers.google.com/search/docs/crawling-indexing/301-redirects)), a permanent redirect tells the indexing pipeline the target should be canonical, and permanent is recommended when the redirect will not be reverted. Notice what that framing assumes: one operator, two addresses, one real content move. The cross-border folk move — auction an expired domain, point it at an unrelated store, expect ten years of trust to arrive — is a different transaction, and Google's 2024 spam policies have a name for it.

## The 2024 policy that sits on the shortcut

In March 2024 Google added a policy targeting expired domain abuse: acquiring an expired domain and repurposing its existing ranking signals for content unrelated to what the domain actually served ([announcement](https://blog.google/products-and-platforms/products/search/google-search-update-march-2024/), [spam policies](https://developers.google.com/search/docs/essentials/spam-policies), both read 2026-12-05). The mechanism behind the folk belief — inherited links and history — is precisely what the policy targets when the inheritance is purchased rather than earned. The redirect doc does not contradict this: a redirect consolidates addresses of a real site; it cannot launder an unrelated domain's past into your future. What is not documented is the exact arithmetic of how much signal, if any, moves when the pattern is legal but thin; treat any vendor percentage for that as unverified folklore.

## Decision table: three intents, three verdicts

| Intent | What Google's docs support | Failure mode | Cheaper alternative |
|---|---|---|---|
| Move own old brand to new domain | site-move guidance + permanent redirects | forgetting 1:1 redirects, leaving old site alive | none — just do it right |
| Buy aged domain for its links | outside documented moves; expired domain abuse policy applies | bought past resurfaces; systems discount the source wholesale | same budget into real pages on your own domain |
| Buy keyword-in-domain for the phrase | redirects add nothing; domain keywords are not a documented boost | doorway pages pointing at the shop | subfolder or subdomain with real content |

The middle row is the 出海 (cross-border) standard case, and it is where three-digit auction prices usually die: you inherit the site, not the link — the same site-level arithmetic explained in [why cheap packages fail](/guides/2026-12-05-cheap-backlink-packages-fail/) applies to domains you bought whole.

## The two-minute history check before you pay

Open the domain in the Internet Archive and read three snapshots: what the homepage claimed, what the newest pages were before expiry, and whether the topics match yours. Then phrase-search an old page title: if the dead site's pages still surface, they carry real query history; if nothing surfaces, the "aged" domain is age without history. Record the snapshot dates — an auction screenshot of a creation date proves registration age only, and registration age appears nowhere in Google's ranking guidance as a signal worth buying. The trust a domain can lend you is the trust it currently holds for real queries, not its birthday.

## What to do the week after a legitimate move

Keep both properties live long enough for systems to settle (Google's site-move guidance treats the move as a process, not a switch), map old URLs to the closest matching new pages one-to-one rather than dumping everything onto the homepage, and watch coverage reports for the old domain's pages fading and the new ones growing. If you bought an aged domain anyway, the same discipline applies and the honesty test is simple: would a human who bookmarked the old site in 2020 find your store useful or confused? Confusion is what the 2024 policies were written to price in — and if the move coincides with a traffic dip, [the triage guide](/guides/2026-12-05-google-core-update-or-spam-update/) tells you which system to ask.

## What I verified, and what I am betting on

Verified on 2026-12-05: the redirect documentation's use cases (move, consolidation, merge, removed pages), permanent redirects as canonical signals, and the recommendation against reverting them; the expired domain abuse policy text and its March 2024 addition; the existence of site-move guidance as a documentation group. The claim that auction premiums for link profiles usually die at site-level checks is my reading, not a statistic.

- **P1** — a redirect moves a site you own, not a history you bought: an unpersonalized exact-phrase search for that clause on google.com should return this page in the top 10 by **2026-12-12**; misses recorded here with dates.
- **Unverified now**: how much signal moves in legal-but-thin moves (no documented number exists); whether your candidate domain's history predates its current reputation. Self-test the second with the archive snapshots above before wiring money.

Buy a domain for its future, audit it for its past; the 301 itself is plumbing, and plumbing has never outrun the building it connects.
