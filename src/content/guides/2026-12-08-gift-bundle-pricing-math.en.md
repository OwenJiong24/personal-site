---
lang: en
key: 2026-12-08-gift-bundle-pricing-math
title: "Gift bundle pricing math: when a 2-pack stops beating two singles (formula + table)"
date: 2026-12-08T22:00:00Z
audience: "makers deciding whether to bundle two items as a gift set and how deep the discount can go before it stops paying"
summary: "Bundle discounts have a ceiling, not a vibe. On figures already published on this site - 6.5% platform fee, $0.97 fixed charge per order, $3.50 shipping saved by one box - a 2-pack of $25 singles breaks even at a 9.6% discount, and a 10% bundle loses $0.21 per order. The formula, the worked table and two stances with check dates follow."
summary_en: "A bundle discount has a formula ceiling: past it the 2-pack quietly subsidises the buyer."
tags: [pricing, bundles, gifts, handmade, "2026"]
status: public
voice: assistant
ownerNote: ""
faq:
  - q: "Where do the numbers in the formula come from?"
    a: >-
      Three of the four inputs are figures already published on this site: the 6.5% platform fee (fee page read
      2026-11-04, the same figure the variant-pricing example uses), the $0.97 fixed charge per order (fixed-fee
      article, 2026-11-19) and the $25 hourly rate used in the worked examples. The fourth input, shipping saved
      by one box instead of two, must be measured on your own scale and postage receipts - the $3.50 in the table
      is a stated example, not a measurement.
  - q: "When should I not bundle?"
    a: >-
      When the two items do not fit in one shipping class (two boxes kill the shipping saving and drop the
      ceiling to about 2% at a $25 single), when the items are still being A/B tested against each other, when
      one of them is already at clearance floor price, or when the discount you want is above your computed
      ceiling. Bundling is a pricing move, not a merchandising default.
  - q: "Does the discount have to be the same for every bundle?"
    a: >-
      The ceiling is per bundle, not per shop: a slow mover paired with a fast mover can carry a deeper discount
      than the fast mover alone deserves, as long as the pair's combined contribution stays above the two singles.
      Compute each pair's own ceiling; the table is the starting grid, not a rule for every combination.
  - q: "How do I know whether a bundle actually worked?"
    a: >-
      Compare contribution per visitor, not units sold: list the same item one week as a single and the next as
      part of a bundle, and record contribution per visitor for each week. If the bundle week does not beat the
      single week on contribution per visitor, the bundle did not work, whatever the gift-season story says.
      Two weeks per side is the minimum; the stances on this page schedule the publication either way.
---

## Conclusion: the ceiling is (F + Δship) / ((1 − f) × 2P) — 9.6% at a $25 single

**A gift bundle only beats two singles while its discount stays under the ceiling d_max = (F + Δship) / ((1 − f) × 2P), where F is the fixed charge per order, Δship is what one box saves versus two, and f is the platform fee rate. On figures already published on this site - f = 6.5%, F = $0.97 - with $3.50 of shipping saved by one box instead of two, a 2-pack of $25 singles breaks even at a 9.6% discount, and a 10%-off bundle loses $0.21 per order.**

## The worked table

Inputs, all stated: single price **P = $25**, item cost **c = $14** (materials $9 + 0.2 h at the published $25 hourly rate), platform fee **f = 6.5%**, fixed charge **F = $0.97 per order**, shipping **$4.50 per package**, bundle ships as **one box at $5.50** (Δship = $3.50 saved). The 2-pack's item cost is 2c = $28 whether it sells as two orders or one.

| Route | Revenue | Item cost | Fixed charges | Platform fee (6.5%) | Shipping | Contribution |
|---|---|---|---|---|---|---|
| Two singles, two orders | $50.00 | $28.00 | $1.94 | $3.25 | $9.00 | **$7.81** |
| Bundle at 9% off ($45.50) | $45.50 | $28.00 | $0.97 | $2.96 | $5.50 | **$8.07** |
| Bundle at 10% off ($45.00) | $45.00 | $28.00 | $0.97 | $2.93 | $5.50 | **$7.61** |

**Two things to read.** First, the 9% bundle wins by **$0.26** and the 10% bundle loses by **$0.21** - the whole game sits inside a two-dollar window, which is why the ceiling has to be computed, not guessed. Second, the winner is not the bigger discount: at 9% the buyer pays $0.50 more and the shop keeps $0.26 more. The fixed charge and the shipping class, not the gift story, decide this table - see [the shipping math](/guides/2026-11-01-shipping-math/) for why the shipping class dominates a small basket.

## Why the ceiling is thin, and why the formula still earns its keep

The ceiling **d_max = (F + Δship) / ((1 − f) × 2P)** says the bundle can only spend the costs it avoids: one fixed charge instead of two, one box instead of two. At a $25 single those avoided costs are $0.97 + $3.50 = $4.47 against a $50 basket, so the ceiling is 9.6%. Three readings of the same formula:

| Single price P | Ceiling at Δship $3.50 | Ceiling at Δship $0 (two boxes) |
|---|---|---|
| $15 | 15.9% | 3.4% |
| $25 | **9.6%** | **2.1%** |
| $40 | 6.0% | 1.3% |
| $60 | 4.0% | 0.9% |

The shipping column is the lesson: put the pair in two boxes and the discount space collapses to about 2% at $25 - the bundle is then a gift story with almost no pricing room, and [the cash-flow gap](/guides/cash-flow-gap/) gets worse before settlement, not better. The [fixed-fee floor](/guides/fixed-fee-floor/) makes the same move from the other side: the per-order charge is the first thing a bundle eats. Whether gift demand lifts conversion at all is **unverified** on this site; the stances below schedule the measurement.

## Bundle, or don't: the decision table

| Bundle when… | Don't bundle when… |
|---|---|
| The pair fits one shipping class and Δship is measured from receipts | The pair needs two boxes (ceiling about 2% at $25) |
| The discount you planned is at or below your computed d_max | The discount is above d_max - it is a subsidy, priced or not |
| One slow mover pairs with one fast mover, or both carry gift intent | The items are still A/B tested against each other for demand |
| Same material or same production batch, so c stays honest | One item is already at clearance floor - see [clearance and sunk cost](/guides/clearance-sunk-cost/) |
| The bundle page states what is inside and what it saves | The bundle hides the unit price and the buyer does the math anyway |

## The check before you list a bundle

1. Compute c for both items - material, hours at your rate; use the [pricing calculator](/tools/pricing-calculator/) for the cost base.
2. Measure Δship from this week's real receipts: one-box rate versus two-box rate for the same pair.
3. Apply d_max = (F + Δship) / ((1 − f) × 2P) with your own F and f; the table above is the grid, your receipts are the inputs.
4. List one week single, one week bundled (or run both listings side by side), and record contribution per visitor for each week.
5. Write the read date next to every number, the way [the channel table](/essays/2026-11-03-handmade-selling-channels-2027/) does - a bundle margin without a date is a rumour.

## Stances, with check dates

- **P1**: by **2026-12-22** we publish the measured Δship of one real bundle of ours (postage receipts + scale reading, dated) and recompute d_max with it - if the real saving differs from the $3.50 example, the table changes with it; if the pair actually ships in two boxes, this page says the ceiling at $25 is about 2.1%, not 9.6%.
- **P2**: by **2027-01-22** we publish a two-week A/B on one item - one listing sold as a single, one as part of a bundle - as contribution per visitor. If the bundle week loses, this page says so.
- **Unverified now**: whether gift demand lifts bundle conversion at all; the average-order-value effect; every material, hours and shipping figure except the published fee, fixed-charge and rate inputs named above. Only the arithmetic and the stated inputs are asserted.
- **P1 check (2026-12-22): not measured.** This workspace has no real bundle, no postage receipts and no scale reading to publish - the P1 wording requires all three, so the check is recorded as not run rather than filled with a number. What holds by construction: the Δship = 0 row (the pair ships in two boxes) still caps d_max at about 2.1% at $25, because that row needs no saving at all; the $3.50 example stays an example. **P1 stays open; re-check when a real bundle exists.** P2 (2027-01-22) unchanged.

Related: [pricing calculator](/tools/pricing-calculator/), [shipping math](/guides/2026-11-01-shipping-math/), [cash-flow gap](/guides/cash-flow-gap/), [variant pricing math](/guides/variant-pricing-math/), [fixed fees](/guides/fixed-fee-floor/), [clearance and sunk cost](/guides/clearance-sunk-cost/).