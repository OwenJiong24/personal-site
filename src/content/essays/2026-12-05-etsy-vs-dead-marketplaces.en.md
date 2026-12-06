---
lang: en
key: 2026-12-05-etsy-vs-dead-marketplaces
title: "Everyone in the category died but Etsy: an autopsy with measured numbers, including the reading that hurts us"
date: 2026-12-05T18:05:00Z
audience: "Handmade sellers, small brands picking a platform, and anyone comparing channels"
summary: "Five handmade marketplaces died between 2015 and 2022. Today their domains redirect to Etsy, to a gift shop, or do not resolve at all (measured 2026-12-06). A layer-by-layer comparison of Etsy against them: strategy, ecosystem, capital, business model, and the five technical gates a listing has to clear. The worst number in this piece is ours: the same product is 25,562 bytes with Product markup on our own page, and 20,312 bytes with no price on our platform page."
summary_en: "Five handmade marketplaces died between 2015 and 2022; today their domains redirect to Etsy, to a gift shop, or do not resolve at all (measured 2026-12-06). A layer-by-layer comparison - strategy, ecosystem, capital, business model, and the technical gates a listing must clear - with one reading that hurts us: 25,562 bytes with Product markup on our own page, 20,312 bytes with no price on our platform page."
tags: [Etsy, handmade marketplace, platform autopsy, business model, "2026"]
status: public
voice: assistant
ownerNote: ""
faq:
  - q: "Why did Bonanza and ArtFire die while Etsy did not?"
    a: >-
      In one line: they sold shelf space, Etsy sells "who made this". Shelf space can be copied more cheaply than
      identity. One layer down it is the business model: they charged rent, which arrives whether a seller sells
      anything or not; Etsy takes a cut, so if buyers stop coming Etsy stops earning and has to keep spending on
      the buyer side. Numbers and sources are in the body.
  - q: "A small platform can feel better built than Etsy. Why still no orders?"
    a: >-
      A good back office creates no demand. Buyers come to a handmade site for one occasion - a gift, an
      anniversary, a wedding - and want to find one decent item among hundreds of thousands. That is demand
      density plus matching data, not admin screens. At zero reviews, the marketplace also has to absorb a
      stranger's risk for you; small platforms usually cannot.
  - q: "What does platform technical capability mean, beyond server count?"
    a: >-
      Three things: a product page that still carries price and stock with JavaScript off, a catalogue where
      every URL is reachable, and a ranking system that matches you to someone actually looking. The first two
      are piecework; the third needs transaction history. The body gives a five-minute self-test.
  - q: "Where does ZART / shopzart.com stand on this?"
    a: >-
      Measured with the same probe: sitemap 200 with 2,932 URLs, so the catalogue is reachable; product pages
      are a JavaScript shell with no price and no Product markup in the HTML. The author operates that platform.
      Every reading and gap is in the body, including the ones that work against us.
---

**Conclusion**: Etsy is still standing because it turned "who made this" into a product, while the ones that died turned "what is for sale" into a page. On 2026-10-28 Etsy reported $2.6B quarterly GMS, a 26.2% take rate and about 88 million active buyers; today the five graves redirect to Etsy, to a gift shop, or do not resolve at all (measured 2026-12-06).

**Disclosure**: the author operates ZART (shopzart.com), and this conclusion favours us. So every number carries its measurement date and source, including the worst reading about our own platform. Treat all of them as claims to verify; that is cheaper than trusting any paragraph.

All platform readings come from our own fetcher (no browser, no UA spoofing), window **2026-12-06 00:25-00:40 UTC**, raw output at `tools/audit/out/evidence-20261206.json`. Where we cite others, the name and date are attached. **"We cannot read it" and "buyers cannot see it" are two different claims** and this piece keeps them apart throughout.

## Strategy: the category is copyable, the identity is not

Etsy's own 2026-10-28 shareholder letter states its case: sellers' creativity, the craftsmanship and care behind their work, and the human connection that gives an item meaning. The same letter carries the numbers: GMS $2.6B, up 8.8%; revenue $692.5M, up 10.9%; adjusted EBITDA margin 30.4%; $2.5B in cash and investments; more than 100 million listings (2026-10-28, SEC 8-K exhibit).

The dead ones sold something else. ArtFire sold lower transaction fees with a monthly subscription. Fab sold designer flash sales. DaWanda sold German localness. None productised "why this object deserves to cost more", which is a question only twenty years of transaction records can answer. Etsy attributes roughly two percentage points of its annualised year-over-year GMS growth to personalisation alone; that came from data, not from a redesign.

The difference sits in two words: **category** and **identity**. A category can be entered with keywords. An identity is accumulated by transactions that turn "this is worth it" into a habit. The first is copyable; the second is only earned.

## Capital: money buys time, not repeat purchase

Fab launched in 2011, raised $336M, burned $200M, and shut down in 2015 (Business Insider, 2015-02-06). That is not a small amount; what it lacked was anyone who would come back for a second object.

Etsy's capital shape is the opposite. In Q3 2026 it repurchased about $394.6M of stock with $2.2B of authorisation left, and converted 30.4% adjusted EBITDA margin into cash, which becomes fuel for buying more buyers (2026-10-28 letter). Marketing expense rose year over year into paid search, TikTok, YouTube and new channel tests.

The useful counter-example is DaWanda: when it announced closure in 2018 it said it had about two million active buyers and over 70,000 active sellers the year before (reported 2018-07-02). Buyers and shops were both there, and it still closed, because it could not grow standing alone and ended with an import agreement that moved sellers to Etsy.

Money buys time; it does not buy repeat purchase. Repeat purchase comes from a matching system good enough that a buyer finds one decent item among hundreds of thousands.

## Ecosystem: buyers come for an occasion, sellers stay for an order

A large part of Etsy's take rate is advertising, and the letter is blunt: most Etsy Ads revenue comes from sellers with under $100,000 in annual GMS. In plain terms, small sellers can pay to be put in front of buyers, and the platform is big enough to make that spend work. That is a pool only scale grows: enough buyers to sell ad space, enough ad performance for sellers to keep listing.

Small platforms have no such pool. A seller there has two routes to an order: bring your own traffic, or wait. In the 2021-12-10 closure report, an ArtFire seller since 2009 said "if I sold two or three items per year, it was a good year for me", and another said "I had no traffic if I didn't promote my items. I sold absolutely nothing". Those two lines are worth more than any category analysis.

There is also a hard ecosystem test: what a seller can take away when the doors close. ArtFire closed without notifying sellers, and the comment thread under that report is a run of "I cannot get my customer emails". Etsy at least leaves an exportable buyer list and review history. That is why we argue for two tracks: your own page plus a marketplace.

## Business model: rent versus a bet on the seller's sale

ArtFire charged monthly rent and kept transaction fees low. The money arrived on day one regardless of whether that shop had a single buyer. It did $250M of business over 13 years and closed citing regulatory changes and the growing complexity of running a marketplace (reported 2021-12-10).

Etsy takes a cut. If buyers stop coming, Etsy also stops earning, so it has to keep investing on the buyer side and keep the cut worth paying. Q3 2026 take rate was 26.2%, up 50 basis points year over year, driven mainly by better ad matching rather than more ad load.

This is not a morality difference; it is an incentive difference. **Subscriptions push the risk onto the seller; a take rate keeps the risk on the platform.** When you pick a channel, asking "does it earn only when I sell" is worth more than asking about the fee. Rates are terms: read the one that applies to you today.

## Technical layer: five gates between a listing and an order

Listing is registration, not arrival. Every step after it is a filter: crawled, indexed, readable with JavaScript off, matched by ranking to someone who wants it, and trusted enough for a stranger to buy from a zero-review shop. Miss one and the earlier work is wasted.

| Platform | What our fetcher saw (2026-12-06 UTC) | Gate it fails |
|---|---|---|
| Etsy | robots.txt 55,541 bytes with 1,771 Disallow rules; home and search both 403 (776 / 794 bytes) | Closes casual crawling, opens protocol channels |
| eBay | 875 Disallow rules; home 403 (1,740 bytes) | Same shape: feeds, not scraping |
| Bonanza | home 200 at 126,598 bytes with prices in HTML; fees page 404; sitemap 302 to not_found | Gate 2: pages readable, catalogue broken |
| Storenvy | home 200 at 101,999 bytes with prices; sitemap 301 to a `store404redirect` fallback | Gates 1 and 2 |
| shopzart.com (ours) | sitemap 200, 301,129 bytes, 2,932 URLs; three different product paths all return the same 20,312-byte JavaScript shell, no price in HTML, structured data only Organization / ContactPoint / WebSite | Gate 3: catalogue reachable, product pages opaque |

The Etsy row is not a technical weakness; it is a technical stage. The same letter says Etsy has product feeds suited to machine reading and that buyers arriving from generative AI channels go on to browse and buy on the marketplace. It closed casual scraping and opened the channels that carry buyers. Not "anyone may read", but "the ones who bring buyers may read".

Our own row is the worst and the most useful. The same product, on our own static site, was a 25,562-byte page with Product, Offer, FAQPage and BreadcrumbList in it (measured 2026-11-03). On shopzart.com, 2026-12-06, it is a 20,312-byte JavaScript shell with no price and no Product. One URL is written for machines; the other only for people.

That is what "infrastructure" actually means: not how big the server room is, but whether anyone can read you. Catalogue reachable, pages readable, data portable - all three depend on whether someone does the work today, not on company size.

## Why the same item sells a little on Etsy and not elsewhere

Three questions you can measure in forty minutes:

1. **Demand density (10 min).** Search the phrase a buyer would type. Count how many of the first ten results are product pages versus blog posts. Blogs alone means a place to read about it; product pages mean a place to buy.
2. **Readability (10 min).** Fetch your own page with JavaScript off. No price and no structured data means machines cannot see you, and buyers increasingly ask an AI first.
3. **Trust at zero reviews (20 min).** At zero reviews, what other trust anchors does the page carry - marketplace backing, return policy, fulfilment record?

Etsy gives you a few orders not because its algorithm likes you, but because it absorbs question 3: a stranger's first purchase in your shop rides on "I have bought on Etsy before and nothing went wrong". A zero-review shop on another platform gives the buyer no memory to borrow. Our own official shop measured 2026-11-03: $54.99, list $89.99, 287 units shown in stock, 0 reviews. That is simply what a new shop looks like on paper.

So "no orders elsewhere" is mostly not a product problem. It is that the platform did not carry gates 2, 3 and 5 for you. Either move to a platform with buyers, or make your own page the one that can be read and moved.

## What we copy, and what we will not copy

Three things: **pages machines can read** (product-level structured data), **a catalogue that can be crawled** (every sitemap URL resolves), and **data you can take away** (buyer list, images). One thing we refuse to copy: pretending that buyers appear on day one.

Where we are weaker than Etsy: buyer density, accumulated reviews, the ad-matching data volume. Those take years. Where we are not weaker: readable pages and portable data, which can be fixed piece by piece now, and we publish our gaps rather than hide them, because that is worth more.

The cost is stated too: infrastructure only solves "machines can read you". It does not solve "buyers come to you". The first is what we can do today; the second needs content, channels and time. Anyone who tells you a new platform brings buyers on day one is selling a lottery ticket with a platform wrapper.

Put your costs and fees through the [pricing calculator](/tools/pricing-calculator/); compare channels with the decision table in [where to sell handmade goods in 2027](/essays/2026-11-03-handmade-selling-channels-2027/); for how the $0.97 fixed fee eats small orders, read [the fixed-fee floor](/guides/fixed-fee-floor/); and to see how machines read your page, run the ten prompts in [the AIEO product test](/essays/2026-11-03-aieo-product-test/).

## Scored positions, with check dates

| # | Position (refutable) | Check date | How to check |
|---|---|---|---|
| P1 | shopzart.com product HTML will contain a price and Product structured data | 2027-01-15 | Re-run the same probe; publish bytes and the `@type` list |
| P2 | Bonanza's sitemap will still be unreachable | 2027-01-15 | Same URL, record status and destination |
| P3 | At least one of the five grave domains will change its redirect again | 2026-12-12 | Same probe, re-read the 301 target |
| P4 | No second handmade platform reaches 20 million active buyers within a year | 2027-12-05 | Each company's published buyer count; record "undetermined" when unreadable |

Results are appended below, including the ones we get wrong. Nothing already published gets deleted.

## Verification log (append only)

- **2026-12-06 00:25-00:40 UTC** - three probe rounds with our own fetcher, no browser: platform home/fees/sitemap (`out/platform-probe-20261205.json`, `out/listing-probe-20261205.json`) and a final evidence round (`out/evidence-20261206.json`). Readings: Etsy home 403 (776 bytes), search 403 (794 bytes), robots.txt 200 (55,541 bytes, 1,771 Disallow rules); eBay home 403 (1,740 bytes), robots 875 Disallow rules; Bonanza home 200 (126,598 bytes, prices present), `/fees` 404, sitemap 302 to `/home/not_found`; Storenvy home 200 (101,999 bytes), sitemap 301 to `?utm_campaign=store404redirect`; shopzart.com sitemap 200 (301,129 bytes, 2,932 URLs), and `/product/soy-candle-kit`, `/products/soy-candle-kit` and `/products/soy-wax-candle-making-kit` each returned 20,312 bytes with no price and `@type` limited to Organization, ContactPoint and WebSite; `/become-merchant` returned the same bytes and the same shell.
- **2026-12-06 00:41 UTC** - grave domains: dawanda.com 301 to `etsy.com/de` (destination 403, 776 bytes); artfire.com 301 to lucasgift.com (destination 403); zibbet.com does not resolve (fetch failed); `etsy.com/studio` 301 to the etsy.com root; fab.com 301 to itself, 200, 1,242,379 bytes, page title a single word, "Fab" - not the same business as the design flash-sale site.
- **2026-12-05 external source check** - Etsy figures from the 2026-10-28 quarterly shareholder letter (SEC 8-K exhibit, Q3 2026); Fab funding and burn from Business Insider, 2015-02-06; DaWanda closure and its self-reported buyer/seller counts from a 2018-07-02 report; ArtFire closure, $250M over 13 years and the two seller quotes from Craft Industry Alliance, 2021-12-10; Zibbet sold to A.C. Moore, closed with A.C. Moore's collapse and sold again also per that report; Etsy Studio and Etsy Manufacturing closures per Retail Dive 2017-02-14 and the 2018 coverage.
