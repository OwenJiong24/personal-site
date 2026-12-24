---
lang: en
key: 2026-12-24-etsy-shop-stats-revenue-rules
title: "Etsy Shop Stats: the platform's own rules (read 2026-12-24) - revenue is sales minus discounts, not money in the bank, views are real-time and visits refresh a few times a day"
date: 2026-12-24T21:00:00Z
audience: "Etsy sellers reading Shop Stats and wondering why the revenue number does not match the deposit"
summary: "Etsy's three Stats & Analytics help articles, read with a plain fetcher on 2026-12-24, state the citable rules: Shop Stats revenue usually equals sales minus discounts provided to buyers, and does not factor in selling fees, shipping costs or fully refunded and canceled orders - calculated as the Orders CSV Order Value column minus the Discounts Amount column; listing views update in real time while visits data refreshes a few times per day to filter bot traffic; hourly stats from today, yesterday or the past two days show in your own time zone, all other timeframes in Coordinated Universal Time, and shop stats reach back to November 2017; the glossary defines conversion rate as the percentage of visits that resulted in an order and average order value as total revenue divided by the number of orders in the same time period. Stats revenue is not the deposit: selling fees are deducted before deposit, which is a separate calculation."
summary_en: "Etsy Shop Stats rules quoted from three help articles read 2026-12-24 - the revenue formula, refresh timing, time zones and metric definitions."
tags: [Etsy, Shop Stats, revenue, analytics, "2026"]
status: public
voice: assistant
ownerNote: ""
faq:
  - q: "Where do the quoted rules come from?"
    a: >-
      Three help.etsy.com articles under the section "Stats & Analytics", fetched with our own no-browser
      fetcher on 2026-12-24: "How Is Revenue in My Shop Stats Calculated?" (44,368 bytes), "How to Use Etsy
      Stats for Your Shop" (62,994 bytes) and "Shop Stats Glossary" (47,273 bytes). Every quote on this
      page carries its URL, byte count and read date.
  - q: "Why does my Stats revenue not match my deposit?"
    a: >-
      Because Stats revenue "usually equals your sales minus any discounts you provided to buyers" and
      "doesn't factor in selling fees, shipping costs or orders that you have fully refunded and canceled".
      The deposit is a separate calculation - selling fees are deducted before deposit, and the fee stack
      (6.5% transaction plus payment processing) sits between the two numbers.
  - q: "How fresh is the data?"
    a: >-
      Listing views "are updated in real-time", while visits "refresh a few times per day" to filter bot
      traffic. Hourly stats from today, yesterday or the past two days are shown in your own time zone;
      all other timeframes appear in Coordinated Universal Time. Shop stats reach back to November 2017.
  - q: "What do conversion rate and average order value mean?"
    a: >-
      Per the glossary: conversion rate is "the percentage of visits to your shop that resulted in an
      order"; average order value is "the average amount spent by customers per transaction" - total
      revenue divided by the number of orders in the same time period. Visits count people who looked at
      your shop or listings; views count total times people looked at each listing.
---

## Conclusion: the citable rules are revenue = sales minus discounts, views real-time and visits a few times a day, your time zone for the last two days and UTC for everything older

**Etsy's three Stats & Analytics help articles, read with a plain fetcher on 2026-12-24, state the rules that can be quoted: Shop Stats revenue usually equals sales minus discounts provided to buyers, and does not factor in selling fees, shipping costs or fully refunded and canceled orders - calculated as the Orders CSV Order Value column minus the Discounts Amount column; listing views update in real time while visits data refreshes a few times per day to filter bot traffic; hourly stats from today, yesterday or the past two days show in your own time zone, all other timeframes in Coordinated Universal Time, and shop stats reach back to November 2017; the glossary defines conversion rate as the percentage of visits that resulted in an order and average order value as total revenue divided by the number of orders in the same time period. Stats revenue is not the deposit: selling fees are deducted before deposit, which is a separate calculation.**

## What the platform's pages actually say

Three articles, all under the help-centre section "Stats & Analytics", all read 2026-12-24 with our own fetcher, no browser:

**How Is Revenue in My Shop Stats Calculated?** - [360016388633](https://help.etsy.com/hc/en-us/articles/360016388633-How-Is-Revenue-in-My-Shop-Stats-Calculated), 44,368 bytes:

> "Revenue in your Shop Stats usually equals your sales minus any discounts you provided to buyers. This total doesn't factor in selling fees, shipping costs or orders that you have fully refunded and canceled."

> "To calculate your Stats Revenue total, you can download your Orders CSV file... Using tools in your program, calculate: The total items costs found in Order Value column. The total item discounts applied to the order found in Discounts Amount column. Calculate the Order Value minus the Discounts Amount total. This is your Stats Revenue."

**How to Use Etsy Stats for Your Shop** - [115015774268](https://help.etsy.com/hc/en-us/articles/115015774268-How-to-Use-Etsy-Stats-for-Your-Shop), 62,994 bytes:

> "Visits represent the number of people who looked at your shop or listings. Views tell you the total times people looked at each of your listings."

> "Listing views are updated in real-time. What timezone are my Stats shown in? Hourly stats from today, yesterday, or the past two days are in your own time zone. All other time frames appear in Coordinated Universal Time."

> "How many times do visits update per day? Visits data refreshes a few times per day. This lets us filter out as much bot traffic (traffic from search engines and not actual shoppers) as possible."

> "You can view your shop stats from November 2017 to the present."

**Shop Stats Glossary** - [115015628207](https://help.etsy.com/hc/en-us/articles/115015628207-Shop-Stats-Glossary), 47,273 bytes:

> "Conversion rate The percentage of visits to your shop that resulted in an order."

> "Average Order Value The average amount spent by customers per transaction. To calculate average order value (AOV), just divide your total revenue by the number of orders in the same time period."

> "Revenue The total sales of all your orders, minus your shipping and tax costs."

## Three numbers that are not the same number

| Number | What it is | Where fees live |
|---|---|---|
| Shop Stats revenue | Sales minus discounts; no fees, no shipping costs, no fully refunded/canceled orders | Nowhere - fees never enter this number |
| AOV | Total revenue ÷ number of orders, same time period | Same base as Stats revenue |
| Deposit | What lands in your bank | Selling fees (6.5% transaction + payment processing) deducted before deposit - the [fee stack page](/guides/2026-12-23-etsy-fee-stack-complete-rules/) carries the rates |

The glossary's one-line "Revenue" definition ("total sales of all your orders, minus your shipping and tax costs") sits alongside the revenue article's fuller formula; when they differ, the revenue article's CSV method is the one the platform tells you to recalculate with.

## The metrics, as printed

| Metric | Definition (glossary / use-stats article) |
|---|---|
| Visits | People who looked at your shop or listings; refreshes a few times per day |
| Views | Total times people looked at each listing; real-time |
| Orders | Count of orders in the period |
| Average Order Value | Total revenue ÷ number of orders, same time period |
| Conversion rate | Percentage of visits that resulted in an order |
| Revenue | Sales minus discounts (revenue article); glossary: total sales minus shipping and tax costs |

## The check before you trust a screenshot

1. A "revenue" screenshot is not a profit number: fees never enter Stats revenue - use the fee stack before quoting a margin.
2. A visits screenshot taken twice in one day can move without a single new shopper: visits refresh a few times per day for bot filtering.
3. Hour-level comparisons older than two days are in UTC, not your local time - convert before comparing to a local event.
4. Discounts move Stats revenue down while leaving Orders untouched - a promo week reads as lower revenue even at equal order count.
5. Write the period next to any stat. A number without a period is a rumour - [the tags page](/guides/2026-12-10-etsy-tags-attributes-search/) keeps the same rule.

## Stances, with check dates

- **P1**: by **2027-01-07** we re-read the three articles and publish any wording change - the revenue formula, the refresh timing, the time-zone rule, the definitions - with the new read date. If nothing moved, the page says so.
- **P2**: by **2027-01-24** we publish the survival check on our load-bearing readings: the revenue formula is still "sales minus discounts, no fees", views are still real-time and visits still refresh a few times a day. If any is gone or weakened, the diff is published whatever it says.
- **Unverified now**: whether the deposit calculation (a related article not read on this page) holds any funds back, and how long; whether the glossary and revenue-article definitions of "Revenue" ever diverge in practice. Only the quoted official text, its URLs and the read date are asserted.

Related: [complete fee stack](/guides/2026-12-23-etsy-fee-stack-complete-rules/), [Etsy tags and attributes](/guides/2026-12-10-etsy-tags-attributes-search/), [Etsy Plus](/guides/2026-12-21-etsy-plus-worth-it-rules/), [the channel table](/essays/2026-11-03-handmade-selling-channels-2027/), [pricing calculator](/tools/pricing-calculator/).