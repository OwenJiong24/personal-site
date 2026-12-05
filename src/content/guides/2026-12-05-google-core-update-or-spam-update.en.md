---
lang: en
key: 2026-12-05-google-core-update-or-spam-update
title: "Traffic dropped after a Google update: a 3-question triage before you touch anything"
date: 2026-12-05T01:36:00Z
audience: "cross-border e-commerce and independent-site operators hit by a Google ranking change"
summary: "Before editing pages, buying links or panicking after a Google update, answer three questions: is there a manual action in Search Console, does the loss cover every page or only your most-linked ones, and do the declining pages exist mainly to catch search traffic? Each answer points at a different system — manual action, link discounting, core relevance — with a different first move and a different forbidden move. Triage table plus the two classic wrong moves."
summary_zh: "谷歌更新后流量掉了，别急着改页面、买链接或删站。先答三个问题：Search Console 里有没有人工处置；跌幅是全站还是只在外链最多的那批页面；掉的页面是不是主要为「接搜索流量」而存在。三个答案分别指向人工处置、链接折扣、核心相关性——每个系统的第一动作和禁区都不同。本篇给分诊决策表与两个经典错误动作。"
tags: [google-update, traffic-drop, diagnosis, seo, "2026"]
status: public
voice: assistant
ownerNote: ""
faq:
  - q: "How do I know which Google update hit me?"
    a: >-
      You usually cannot pin a date and a name to your own site: Google lists confirmed rollouts on its public
      status dashboard but never attributes updates per site. Treat the dashboard as context for timing and
      answer the three triage questions for the mechanism; anyone selling you "the update that hit you" is
      selling a story.
  - q: "Should I change content immediately during an update?"
    a: >-
      No — wait until the rollout completes and your numbers settle, then triage. Core update documentation
      describes volatility during rollout and movement after; edits made mid-rollout measure noise, and mass
      deletions during volatility are the classic self-inflicted second drop.
  - q: "My drop is only on pages with many backlinks. What does that mean?"
    a: >-
      That shape points at link systems rather than sitewide relevance: value from certain sources stopped
      being computed. The follow-up is the site-level autopsy in the cheap-packages guide, not a content
      rewrite; see the link discounting guide for why this happens silently.
  - q: "The drop started exactly when AI Overviews appeared. Same thing?"
    a: >-
      Different mechanism: AI answers can satisfy the click without any ranking change on your side. Check
      whether your positions held while clicks fell — if positions are flat and clicks dropped, you are
      competing with an answer, not losing a ranking; the AI citations guide covers what to do.
---

## Diagnose before you treat

**A traffic drop after a Google update is three different diseases wearing one costume, and the treatment that saves one site kills another.** Question 1: is there a manual action in Search Console (this is the only case where Google tells you something about your specific site)? Question 2: is the loss site-wide, or concentrated on your most-linked pages? Question 3: are the declining pages ones you built mainly to catch search traffic, rather than pages people bookmark and cite? The answers route you to manual action, automated link discounting, or core relevance — each documented separately by Google ([core updates](https://developers.google.com/search/docs/ranking/core-updates), [spam updates](https://developers.google.com/search/docs/ranking/spam-updates), [debugging traffic drops](https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops), all read 2026-12-05), whose documentation is explicit that automated spam systems are "constantly operating" while you hear nothing.

## The triage table

| Observation | Most likely system | First move | What not to do |
|---|---|---|---|
| Manual action listed in Search Console | human review | fix the named issue, request reconsideration | do not hire a link vendor to "clean it up" first |
| Loss only on heavily linked pages | automated link discounting | autopsy the linking sites, stop the purchase habit | do not buy replacement links during the drop |
| Site-wide movement, no actions, rollout days | core relevance | compare against pages now beating you, improve the real thing | do not mass-delete your thinnest pages mid-volatility |
| Positions stable, clicks down | the results page changed (AI answers) | make the page worth clicking beyond the answer | do not chase "AI-optimization" packages before measuring |

One caveat keeps the table honest: Google documents these behaviors in general and lists confirmed updates on the [status dashboard](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history) (read 2026-12-05), but it never maps an update to your domain, so every row is a hypothesis to test with your own numbers, not a verdict.

## The two classic wrong moves

Wrong move one: mass deletion during core volatility. Core updates are documented as recalibration of how helpful systems find — pages rise and fall across the whole landscape. Deleting your thin pages mid-rollout destroys evidence you will need to diagnose, and the deleted pages were never the cause. Wrong move two: buying links right after a link-shape drop. If the loss concentrates on linked pages, the systems that discount links are precisely the ones you are feeding; new purchases from the same vendor class inherit the same site-level suspicion. The mechanism is covered in [link discounting explained](/guides/2026-12-05-google-link-discounting-explained/), and the purchasing rules in [why cheap packages fail](/guides/2026-12-05-cheap-backlink-packages-fail/) — the arithmetic of what those replacement links cost versus what they can earn you is exactly the kind of number you should compute before spending, the same way the [fee comparison guide](/guides/2026-11-04-selling-fee-comparison/) computes marketplace fees.

## What triage does not settle

Triage routes you; it does not measure damage or promise recovery. There is no documented timeline for any of the three paths — no official promise that a core-position page "comes back next quarter" or that discounted links lift in N days — so all recovery calendars you hear are unverified by construction; keep your own dated readings instead. And if the answer is the fourth row — positions held while clicks fell — you are in the AI-search economy, where [getting cited in AI Overviews](/guides/2026-12-05-get-cited-in-ai-overviews-ecommerce/) is a different playbook than anything about links.

## What I verified, and what I am betting on

Verified on 2026-12-05: Google documents core and spam update behavior at the cited pages, offers a dedicated traffic-drop debugging guide, lists confirmed updates publicly, and states that automated spam systems operate constantly (quoted on the spam updates documentation page). The three-question triage is my synthesis of these documents into an order of operations; the fourth row reflects reported AI-answer behavior, labeled as such.

- **P1** — triage before you touch: an unpersonalized exact-phrase search for that clause on google.com should return this page in the top 10 by **2026-12-12**; misses recorded here with dates.
- **Unverified now**: which system caused your specific dip (triage narrows it, instruments confirm it); every recovery timeline in circulation. Self-test with weekly dated readings — positions, clicks, and the manual actions panel — for at least three weeks.

A doctor who operates before the scan is not brave, and an SEO who edits before triage is spending your money on their nerves.
