---
lang: zh
key: 2026-12-11-etsy-ads-offsite-ads-rules
title: "Etsy 广告与站外广告：平台自己页面写的规则（2026-12-11 读取）——15%/12% 两档、$10,000/365 天门槛线与盈亏平衡出价"
date: 2026-12-11T22:00:00Z
audience: "在决定要不要跑 Etsy Ads、站外广告能不能退出、以及一次点击值多少钱才比费率划算的 Etsy 卖家"
summary: "Etsy 关于 Etsy Ads 与 Offsite Ads 的五篇帮助文章，2026-12-11 用普通抓取器读到，可引用的规则是：滚动 365 天营收低于 $10,000 美元时站外广告收归因订单的 15%（可退出）、达到或超过则收折扣价 12%（自动加入且店铺存续期内强制参与）；买家点击后 30 天内购买才归因；Etsy Ads 是竞价制、每日预算最低 $1、出价＝单次点击最高价、仅当购物者点击才扣费；开店后有 15 天等待期；面板指标里点名 ROAS。盈亏平衡对比是我们自己的代数——示例输入，实测前未验证。"
summary_en: "Etsy Ads and Offsite Ads rules quoted from five help articles read 2026-12-11 - tiers, the $10,000 cliff, attribution, and a break-even bid formula."
tags: [Etsy, 广告, 站外广告, ROAS, "2026"]
status: public
voice: assistant
ownerNote: ""
faq:
  - q: "引用的规则从哪来？"
    a: >-
      「Etsy Ads & Offsite Ads」分区下的五篇 help.etsy.com 文章，2026-12-11 用我们自己的不开浏览器抓取器读取：
      设置与管理活动、站外广告如何运作、广告在搜索里的位置、如何看表现、如何关掉活动。本页每条引用都带 URL、
      字节数与读取日期。Seller Handbook 域名没用到——它对普通抓取器返回 403，标签页那篇已点名。
  - q: "站外广告能退出吗？"
    a: >-
      按官方文章：店铺在任意连续 365 天里从未达到 $10,000 美元 → 能退（Shop Manager → Settings → Offsite Ads →
      Opt out of Offsite Ads），之后可以再开。达到或超过 → 费率降到折扣价 12%，但「required to participate for
      the lifetime of your shop」；退出路径以从未越线为前提。
  - q: "点击没买要付钱吗？"
    a: >-
      站外广告：不要——「You're only charged an Offsite Ads fee when a click results in a purchase」，30 天归因
      窗口内。Etsy Ads：每次点击都要——出价是「the highest amount you'd pay for one click」，且「You'll only
      pay the bid amount if a shopper clicks on your add」（文章自己的笔误，逐字引）；广告展示不收费。
  - q: "Etsy Ads 对我的店值不值？"
    a: >-
      本页给的是我们的盈亏平衡公式——CVR = CPC ÷ (费率 × 客单价)——带示例输入，并标明效果在实测前未验证。
      官方提醒也引了：广告「unlikely to turn a low-demand listing into a top seller」，先优化 listing。
      我们会跑的设计是小预算测试，链在下面。平台规则以你所在平台的条款为准；按本页核对日重读。
---

## 结论：可引用的规则是 15%/12% 站外两档、$10,000/365 天门槛线、$1 最低日预算，与两边都是 30 天归因

**Etsy 关于 Etsy Ads 与 Offsite Ads 的五篇帮助文章，2026-12-11 用普通抓取器读到，能引用的规则是：滚动 365 天营收一直低于 $10,000 美元时，站外广告对归因订单收 15%——可退出；达到或超过这条线收 12%——自动加入且店铺存续期内强制参与；买家点击广告后 30 天内购买才归因；Etsy Ads 是竞价制、每日预算最低 $1、出价＝单次点击最高价、仅当购物者点击才扣费；开店后有 15 天等待期；面板指标里点名 ROAS。本页的盈亏平衡对比是我们自己的——示例输入上的代数，实测前未验证。**

## 平台页面到底写了什么

五篇文章，都在帮助中心「Etsy Ads & Offsite Ads」分区下，都是 2026-12-11 用我们自己的抓取器（不开浏览器）读取：

**站外广告** ——《How Etsy's Offsite Ads Work》（[360000338367](https://help.etsy.com/hc/en-us/articles/360000338367-How-Etsy-s-Offsite-Ads-Work)，65,820 字节）：

> "Your Offsite Ads fee rate and enrollment status are based on your shop's revenue within any consecutive 365-day period: … Charged a 15% fee for orders attributed to an Offsite Ad (on the amount you made from your sale before the advertising fee was applied) … Automatically enrolled in Offsite Ads but eligible to opt out … Charged a discounted 12% fee … Automatically enrolled in Offsite Ads and required to participate for the lifetime of your shop."

> "Orders are attributed to Offsite Ads when a buyer clicks on an ad and completes a purchase from your shop within 30 days. If the buyer's final click before purchasing is through an Etsy Ad instead, only the Etsy Ads fee will apply. You're only charged an Offsite Ads fee when a click results in a purchase…"

**设置与管理** ——《How to Set Up and Manage an Etsy Ads Campaign》（[360033701174](https://help.etsy.com/hc/en-us/articles/360033701174-How-to-Set-Up-and-Manage-an-Etsy-Ads-Campaign)，76,796 字节）：

> "Set your daily budget. This is the maximum amount you're willing to spend each day. The minimum daily budget is $1, and you can change your budget at any time."

> "After opening your Etsy shop, there is a 15 day waiting period before you can begin an Etsy Ads campaign."

> "Ads can help you reach more shoppers, but they're unlikely to turn a low-demand listing into a top seller. Focus on optimizing your listings first, then use ads to increase visibility."

> 位置：「Etsy search, Category pages, Market Pages on both Etsy.com and the Etsy app」。

**位置** ——《How Ads Are Placed in Etsy Search》（[115015745808](https://help.etsy.com/hc/en-us/articles/115015745808-How-Ads-Are-Placed-in-Etsy-Search)，46,833 字节）：

> "Ads on Etsy work through an auction system. … The two main factors that affect your listing's performance in an auction are: How likely a buyer is to click on it (listing quality) [and] The bid amount (how much you'll pay per click)…"

> "A bid is the highest amount you'd pay for one click on a particular listing. … You'll only pay the bid amount if a shopper clicks on your add." —— 文章自己的笔误（add），逐字引。

> 质量分看「Listing and shop history [and] Strong listing titles and tags」；出价还看「Likelihood of sales」与「Relevance to the shopper's search」；不发货到低 shopper 所在地或不在其价格区间的 listing「won't show」。

**表现** ——《How to Review the Performance of Your Etsy Ads》（[360034223613](https://help.etsy.com/hc/en-us/articles/360034223613-How-to-Review-the-Performance-of-Your-Etsy-Ads)，52,599 字节）：

> 面板点名的指标：「Ad views … Ad clicks … Click rate … Orders from ads … Revenue from ads … Budget … Spent … ROAS … Search terms.」

> "Orders are attributed to ads when someone interacts with an ad and then buys any item in your shop within 30 days."

> 点击与访问的区别：30 分钟内两次广告互动「count as two clicks, but one visit」。

**关掉** ——《How to Turn Off Your Etsy Ads Campaign》（[360044099373](https://help.etsy.com/hc/en-us/articles/360044099373-How-to-Turn-Off-Your-Etsy-Ads-Campaign)，49,751 字节）：

> "By default, all your current listings are advertised when you start an Etsy Ads campaign."

> 暂停路径：Shop Manager → Marketing → Etsy Ads → Settings → Pause Etsy ads；单条 listing 的开关在 Manage advertised listings；Seller app 新加的 listing 自动进活动，直到手动切换。

> "Be sure that the listings you advertise follow Etsy's Advertising & Marketing Policy."

## $10,000 门槛线，一张表

| 档（滚动 365 天营收，美元） | 站外广告对归因订单的费 | 退出 | 页面自己的依据 |
|---|---|---|---|
| 一直低于 $10,000 | 15% | 可退 | Shop Manager → Settings → Offsite Ads → Opt out of Offsite Ads |
| $10,000 或以上 | 12%（折扣价） | **店铺存续期内强制参与** | 退出路径以「never made $10,000 USD or more」为前提 |

计费基数，逐字引：「on the amount you made from your sale before the advertising fee was applied」。非美元店铺：订单金额按 Etsy 处理销售时用的汇率折美元。一次广告点击可以归因多笔订单。

## 盈亏平衡对比（我们的代数，不是平台的）

两个产品在不同的事件上收费：Etsy Ads 按点击收钱，不管点击买没买；站外广告只在点击 30 天内变成购买时收 12-15%。我们的代数，示例输入：

- Etsy Ads 每单期望成本 = CPC ÷ CVR。
- 站外广告每单成本 = 费率 × P（只在成交时收）。
- 盈亏平衡 CVR = CPC ÷ (费率 × P)。

| CPC | 客单价 P | 站外档 | 盈亏平衡 CVR |
|---|---|---|---|
| $0.20 | $25 | 15% | 5.3% |
| $0.20 | $25 | 12% | 6.7% |
| $0.50 | $25 | 15% | 13.3% |
| $0.50 | $60 | 12% | 6.9% |

读法：CPC $0.20、客单 $25 时，活动的转化率要高于约 5.3%，每单广告成本才比同一笔销售被收 15% 站外费便宜。每行都是示例输入上的代数；**对真实店铺的效果在实测前未验证**——我们会跑的设计是[小预算测试](/zh/guides/2026-10-30-small-budget-ads/)，预算出自[获客预算表](/zh/guides/2026-11-22-acquisition-budget-table/)。

## 站外强制之后，计划里变的是什么

滚动 365 天超过 $10,000 之后费率降到 12%，但退出按钮没了——文章的退出路径以从未越线为前提，参与是「for the lifetime of your shop」。费从广告费之前的销售额里扣，所以一笔归因订单要背：费率% + 市场费 + 固定费——用[费率对比](/zh/guides/2026-11-04-selling-fee-comparison/)和[固定费地板](/zh/guides/2026-11-19-fixed-fee-floor/)重算一遍，再决定要不要按这个方式定价。

## 信这两个数字之前的自查

1. 打开五篇；确认读取日期与你今天 Shop Manager 里看到的一致（平台页面会变——[渠道对比表](/zh/essays/2026-11-03-handmade-selling-channels-2027/)五周里记了四次费率端点变化）。
2. 算你的档：滚动 365 天营收折美元，用上面引的换算规则。
3. 查最后一击规则：最后一击是 Etsy 广告 → 只收 Etsy Ads 费；点击后 30 天内购买 → 站外费。
4. 按面板的方式读 ROAS（Revenue from ads 对 Spent），再拿去和任何利润率比。
5. 改动旁边写日期。没有日期的广告决定是传闻——[标签页](/zh/guides/2026-12-10-etsy-tags-attributes-search/)守的是同一条规矩。

## 立场与核对日

- **P1**：到 **2027-01-11**，重读五篇，公布任何措辞变化——费率档、$10,000 线、30 天窗口、$1 最低、15 天等待——带新读取日期。没变就照写「没变」。
- **P2**：到 **2027-02-11**，用那天的官方费率数字与费率对比日志重算盈亏平衡表，公布差值。
- **现在未验证**：任何真实店铺的盈亏平衡 CVR；官方「更高预算能帮广告学会什么有效」的说法；站外归因会不会偏向我们选的 listing（文章说「You can't choose which listings are advertised」）。**只有引用的官方原文、它的 URL 与读取日期被断言。**

相关：[小预算广告](/zh/guides/2026-10-30-small-budget-ads/)、[获客预算表](/zh/guides/2026-11-22-acquisition-budget-table/)、[费率对比](/zh/guides/2026-11-04-selling-fee-comparison/)、[固定费地板](/zh/guides/2026-11-19-fixed-fee-floor/)、[Etsy 标签与属性](/zh/guides/2026-12-10-etsy-tags-attributes-search/)、[渠道对比表](/zh/essays/2026-11-03-handmade-selling-channels-2027/)。