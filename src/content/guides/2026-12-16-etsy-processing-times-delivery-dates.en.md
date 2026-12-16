---
lang: en
key: 2026-12-16-etsy-processing-times-delivery-dates
title: "Etsy processing times and delivery dates: the platform's own rules (read 2026-12-16) - the ship-by commitment, the on-time range, and the carrier-delay shield"
date: 2026-12-16T21:00:00Z
audience: "Etsy sellers setting processing profiles, ship-by dates and estimated delivery dates, and wanting to know exactly when a late package is their fault and when it is the carrier's"
summary: "Etsy's two help articles on order processing times and estimated delivery dates, read with a plain fetcher on 2026-12-16, state the citable rules: the processing-time clock starts the day after purchase; the ship-by date is the commitment at the end of the longest processing time; processing times also set when a buyer can open a case and leave a review; a package arriving anywhere inside the estimated range counts as on time; and a seller who ships by the stated ship-by date with valid proof is not held responsible for carrier-caused transit delays, whose transit times Etsy auto-adjusts from tracking data. Digital listings have no processing profiles."
summary_en: "Etsy processing times and estimated delivery dates quoted from two help articles read 2026-12-16 - the ship-by commitment, the on-time range, and the carrier-delay liability shield."
tags: [Etsy, processing times, ship by date, delivery dates, "2026"]
status: public
voice: assistant
ownerNote: ""
faq:
  - q: "Where do the quoted rules come from?"
    a: >-
      Two help.etsy.com articles under the section "Order Processing Times", fetched with our own no-browser
      fetcher on 2026-12-16: "How to Set Processing Times, Processing Profiles and Ship By Dates" (59,210
      bytes) and "How to Set Up Estimated Delivery Dates" (54,045 bytes). Every quote on this page carries its
      URL, byte count and read date.
  - q: "When does the processing-time clock start?"
    a: >-
      The day after purchase. The official example: a listing purchased on Wednesday with a 5-day processing
      time and a Monday-Friday schedule ships by the following Wednesday; include Saturday and Sunday in the
      schedule and the same order ships by Monday instead.
  - q: "Am I responsible when the carrier is late?"
    a: >-
      Per the official article, two shields: a package arriving anywhere within the estimated date range is
      considered on time, and - as long as you shipped by the stated ship-by date and have valid proof - you
      are not held responsible for carrier-caused transit delays. Etsy also auto-adjusts transit times from
      carrier tracking data, so weather and holidays need no manual adjustment.
  - q: "Do digital listings need processing times?"
    a: >-
      No - the official article says "Digital listings don't have processing profiles." Physical items get a
      processing profile at listing creation; the profile is a processing time plus a Made-to-order or
      Ready-to-ship label that buyers never see.
---

## Conclusion: the citable rules are a ship-by commitment measured from the day after purchase, an on-time range that absorbs carrier noise, and a liability shield for sellers who ship on time with proof

**Etsy's two help articles on order processing times and estimated delivery dates, read with a plain fetcher on 2026-12-16, state the rules that can be quoted: the processing-time clock starts the day after purchase; the ship-by date is the commitment at the end of the longest processing time in an order; processing times also set when a buyer can open a case and leave a review; a package arriving anywhere inside the estimated date range counts as on time; and a seller who ships by the stated ship-by date with valid proof is not held responsible for carrier-caused transit delays, whose transit times Etsy auto-adjusts from tracking data. Digital listings have no processing profiles.**

## What the platform's pages actually say

Two articles, both under the help-centre section "Order Processing Times", both read 2026-12-16 with our own fetcher, no browser:

**Processing times, profiles and ship-by dates** - [115015588087](https://help.etsy.com/hc/en-us/articles/115015588087-How-to-Set-Processing-Times-Processing-Profiles-and-Ship-By-Dates), 59,210 bytes:

> "Processing profiles consist of: Processing time: How much time you need to get an order ready before handing off to a mail carrier. … Made to order or Ready to ship label: How ready your item is to be sent to a buyer. This will not be visible to buyers…"

> "Processing times begin the day after your item is purchased by a buyer. For example: A listing of yours is purchased by a buyer on Wednesday. It has a 5-day processing time and a processing schedule set to Monday - Friday, so the 'ship by' date would be the following Wednesday. If the same listing included Saturday and Sunday in your processing schedule, then it would have a 'ship by' date of Monday instead."

> "The processing time also affects when the buyer can open a case about an order and when they can leave a review."

> "The 'ship by' date is the date that you commit to ship an order to the buyer. This is the date at the end of the longest processing time for an order."

> "Digital listings don't have processing profiles." And: "If you edit a processing profile, all of the listings and variations associated with it will update as well."

**Estimated delivery dates** - [360001922768](https://help.etsy.com/hc/en-us/articles/360001922768-How-to-Set-Up-Estimated-Delivery-Dates), 54,045 bytes:

> "On Etsy, a package which has arrived anywhere within the estimated date range, is considered to have arrived on time. As long as you have shipped the order by the stated ship by date and have valid proof, you will not be held responsible for delays that occur in transit, caused by the carrier."

> "Estimated delivery date ranges shown to buyers will be calculated using processing times from processing profiles, as well as shipping carrier times and historical data."

> "Etsy adjusts the transit times for shipping services shown in shipping profiles through carrier tracking data. This means you don't need to adjust transit times for weather events, holidays, or other carrier delays."

> Setup: US and Canada shops can use calculated or fixed-cost shipping; shops in the rest of the world, fixed-cost shipping only. Required per listing: domestic shipping service, cross-border shipping service (all international shippers), origin postal code, and a processing time.

## The ship-by example, computed (the article's rule, our arithmetic)

The article's own example plus two rows computed from the same counting rule (clock starts the day after purchase; business days only when the schedule excludes weekends):

| Purchased | Processing time | Schedule | Ship-by date | Source |
|---|---|---|---|---|
| Wednesday | 5 days | Mon-Fri | following Wednesday | the article's example, verbatim |
| Wednesday | 5 days | Mon-Sun | Monday | the article's example, verbatim |
| Friday | 5 days | Mon-Fri | following Friday | computed from the rule (Mon,Tue,Wed,Thu,Fri) |
| Friday | 5 days | Mon-Sun | Wednesday | computed from the rule (Sat,Sun,Mon,Tue,Wed) |

## The liability shield, in plain terms

1. **Inside the range is on time.** The buyer's clock is the estimated delivery range, not a single day; a package landing anywhere inside it counts as on time.
2. **Ship by the ship-by date, keep proof, and carrier delays are the carrier's.** The shield is conditioned on two things: shipping by the stated date, and valid proof.
3. **You do not hand-tune transit times.** Etsy adjusts them from carrier tracking data; weather and holidays need no manual adjustment from you.

## The decision table: which knob for which situation

| Situation | Official answer (read 2026-12-16) |
|---|---|
| Custom / made-to-order item | Processing time includes the creation time; label the profile Made to order |
| Ready-made stock | Processing time = packaging plus hand-off; label Ready to ship |
| Variations with different lead times | Set processing time at the variation level; profiles can be unique per variation |
| Digital listing | No processing profile at all |
| Weekend work | Include Sat/Sun in the processing schedule or the ship-by date slides to Monday |
| Editing a profile | Cascades to every listing and variation using it |
| Estimated delivery range | Processing time + carrier transit + historical data; early completion adjusts it down |

## The check before you publish a listing

1. Processing time set at the right level (listing or variation), including creation time for custom work.
2. Processing schedule matches the days you actually work; weekends excluded means the ship-by slides.
3. Origin postal code and both shipping services filled in - the estimated delivery range needs them.
4. Proof workflow in place: the shield needs "valid proof" of shipping by the ship-by date.
5. Write the date next to any profile change. An undated profile edit is a rumour - [the photos page](/guides/2026-12-15-etsy-listing-photos-rules/) keeps the same rule.

## Stances, with check dates

- **P1**: by **2026-12-30** we re-read the two articles and publish any wording change - the day-after-purchase clock, the ship-by definition, the case/review window tie, the on-time range, the liability shield, the auto-adjusted transit times, the digital-listing exemption - with the new read date. If nothing moved, the page says so.
- **P2**: by **2027-01-16** we publish the survival check on our reading: the liability shield ("ship by the ship-by date with valid proof -> not responsible for carrier-caused delays") is still worded that way on the official page; if it is weakened, conditioned further, or gone, the diff is published whatever it says.
- **Unverified now**: how the historical-data adjustment weights past shipping behaviour; how "valid proof" is judged in a dispute; whether the estimated range ever excludes the ship-by date itself. Only the quoted official text, its URLs and the read date are asserted.

Related: [shipping math](/guides/2026-11-01-shipping-math/), [holiday stock ladder](/guides/2026-11-03-holiday-stock-ladder/), [Etsy tags and attributes](/guides/2026-12-10-etsy-tags-attributes-search/), [Etsy listing photos](/guides/2026-12-15-etsy-listing-photos-rules/), [the channel table](/essays/2026-11-03-handmade-selling-channels-2027/), [pricing calculator](/tools/pricing-calculator/).