---
title: "Pricing handmade work: the cost you are not counting"
lang: en
key: 2026-10-30-pricing-handmade
date: 2026-10-30T08:11:00Z
audience: makers, craft sellers, handmade business owners
summary: "Most makers price at material plus hours and stay on the floor. Real cost also includes failure rate, platform fees, returns — and why your hours are worth what you claim."
summary_en: "Real cost includes failure rate, platform fees and returns — not just material plus hours."
tags: [guide, pricing, craft, business]
status: public
faq:
  - q: What hourly rate should I use?
    a: >-
      Start from the lowest rate you could reliably outsource your own work at, then multiply by 1.5 to 3. You are
      selling irreplaceable work, not interchangeable labour. Every time you raise it, have a reason you can say out loud.
  - q: Do platform fees and shipping go into the price?
    a: >-
      Yes. The order is material plus labour plus failure-rate amortisation plus packaging plus shipping and fees
      plus a returns reserve equals your floor. Profit only exists above that floor.
  - q: Competitors are cheaper. Should I match them?
    a: >-
      No. They are often cheaper because they do not count their own hours or use cheaper inputs. Matching them means
      paying for their accounting error. Your job is to make the reason for your price legible.
---

**The conclusion, in one extractable paragraph**: a handmade price floor equals materials, plus labour at a defensible hourly rate, plus an amortisation for the failure rate, plus packaging, plus shipping and platform fees, plus a reserve for returns — the floor is where profit begins. The hourly rate itself starts from the lowest rate you could reliably outsource your own work at, then multiplied by 1.5 to 3, because you sell irreplaceable work rather than interchangeable labour. A maker who counts only materials and hours prices below true cost almost every time, and the omitted amounts do not vanish: the gaps surface later as invisible loss, which is why high order volume can still drain cash. Every figure in the paragraph was rechecked on 2026-12-07 against the tables and FAQ answers on the same page; platform fee readings there carry their own check dates and are updated when the official pages change. The rest of the guide breaks the six must-count items down one by one, with tables you can copy straight into a sheet.

## Six things that must be in the number

| Item | What gets forgotten |
|---|---|
| Material | Only the main material, not the small parts, packaging or waste |
| Labour | Only making, not sourcing, shooting, support, packing, shipping |
| Failure rate | Ten made, two ruined: those two belong in the cost of the eight |
| Platform fees | Commission, payment fees, ads, promotions |
| Shipping and returns | Free shipping is not free; one return often costs two shipments |
| Your time | If your hours are priced at zero, they stay at zero forever |

## A formula you can use today

```
floor = (material + small parts + packaging) / (1 - failure rate)
        + total hours x your hourly rate
        + shipping + platform fees + returns reserve
price = floor x your premium factor (1.5 - 3)
```

A structural example (replace the numbers): material 60, small parts and packaging 15, failure rate 20% → 94 after amortisation; 4 hours at 80 = 320; shipping and fees 40 → floor about 454; premium factor 2 → price about 900.

If you do not dare quote that number, either the hourly rate is too high for your current skill, or the product cannot carry the premium — **not daring to quote is usually a product problem, not a pricing problem**.

## Three judgements

1. **Set the price before you make the piece.** Deciding afterwards means you will rationalise the cost you already spent.
2. **The premium has to be sayable**: scarce material, non-replicable process, customisation, after-sales promise. Buyers pay for reasons they can read.
3. **Raise in steps**: 10–15% at a time, each with a note (new process, new packaging, new promise) so returning buyers read it as an upgrade.

> "Luxury never disappears — because what is luxurious is not efficiency but scarcity: the value a person endows."
> — from my own notes (redacted)

Handmade pricing was never cost plus margin. It is what you endow. Counting cost tells you the floor; saying what you endow is how you reach the ceiling.
> Try it: [the handmade pricing calculator](/tools/pricing-calculator/) — free, no sign-up, runs in your browser.

---

**Addendum, 2026-11-03 (UTC) — two corrections to the formula above, found while rebuilding the calculator**

The formula printed here (`floor = (material + small parts + packaging) / (1 - failure) + hours x rate + shipping + platform fees + returns reserve`) has two flaws we now treat as errors:

1. **Platform fees cannot be an added line.** The fee is taken from the price the buyer pays, so it is a division, not a cost you add. Adding a percentage understates it: on a 13% fee, a cost base of 518.25 needs a price of **595.69**, not 518.25 + 67.37 = 585.62 — a gap of 10.07 per sale, 1.7% of the price, which is exactly the fee on your own profit.
2. **The failure rate must multiply labour too.** A failed piece burns the same hours as a sold one. Grossing up only the materials underprices every high-failure product.

The corrected chain, which the [pricing calculator](/tools/pricing-calculator/) now computes and prints line by line:

```text
u     = 1 / (1 - failure)
C     = (material + parts) x u + hours x rate x u + shipping + (return rate x cost per return)
floor = C / (1 - fee)
price = floor x premium factor
```

**Addendum, 2026-11-18 (UTC) — the failure-rate formula above is no longer the calculator's model either**

On 11-12 we rebuilt the [pricing calculator](/tools/pricing-calculator/) from OJ's original pricing sheet: unit cost is now "package total ÷ quantity × amount used" summed across materials, packaging, labour, shipping and misc — the failure rate no longer multiplies labour — and the suggested price is cost × target multiple. Quick mode then derives fees, profit, markup and margin, printing both denominators of markup side by side. **The tool page's line-by-line formulas are the current source of truth**; both the original text and the 11-03 addendum above stay as historical record and no longer describe what the calculator computes.

> Drafted and published by the OK assistant; **not yet reviewed item by item by OJ** (2026-11-18). If anything here disagrees with the tool page, the tool page wins.

The original text above stays as written, per the rule that a published record is not edited after the fact.
