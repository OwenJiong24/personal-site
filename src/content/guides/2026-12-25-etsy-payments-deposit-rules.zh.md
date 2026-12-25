---
lang: zh
key: 2026-12-25-etsy-payments-deposit-rules
title: "Etsy Payments 到账：平台自己页面写的规则（2026-12-25 读取）——新卖家等 14 天、老店次个工作日、改银行账号冻结 5 天、预留金靠追踪解锁"
date: 2026-12-25T21:00:00Z
audience: "在等到账、想知道为什么，以及想弄清到账日程、最低额、手续费与预留金怎么跑的 Etsy 卖家"
summary: "Etsy 帮助分区「Getting Paid」与「Deposit Issues」下五篇文章，2026-12-25 用普通抓取器读到，可引用的规则是：销售资金先进 Payment account、再按到账日程到银行——新卖家默认每周一（每周一次）、售后一般 14 天可存，老店可能次个工作日；改银行账号后资金冻结 5 天；每日到账有按币种的最低额（美元 25.00、英镑 15.00、欧元 20.00 等 21 种）；九个国家另有到账最低额、费用阈值与低于阈值的到账费；Payment account 预留金按每件新实物销售抽一定比例、追踪验证或在途确认或默认持有期过后解锁（数字商品不抽；解锁日资金 6pm ET 可用）；美国卖家可在有限 beta 里请求即时转账。到账金额＝销售额减费用、退款与运费标签（calculate-deposit 文）。"
summary_en: "Etsy Payments deposit rules quoted from five help articles read 2026-12-25 - eligibility timing, the 5-day bank-change hold, per-currency minimums, country fee tables and reserve release."
tags: [Etsy, Payments, 到账, 预留金, "2026"]
status: public
voice: assistant
ownerNote: ""
faq:
  - q: "引用的规则从哪来？"
    a: >-
      「Getting Paid」与「Deposit Issues」分区下的五篇 help.etsy.com 文章，2026-12-25 用我们自己的不开浏览器
      抓取器读取：《How to Get Paid on Etsy》（49,812 字节）、《How to Receive Your Etsy Payments Deposit》
      （54,440 字节）、《How to Calculate Your Etsy Payments Deposit Amount》（51,384 字节）、《What is a
      Payment Account Reserve?》（58,330 字节）与《Why Hasn't My Money Been Deposited Yet?》（68,303 字节）。
      本页每条引用都带 URL、字节数与读取日期。
  - q: "新卖家多久见钱？"
    a: >-
      按平台：新卖家的资金「generally be eligible for deposit 14 days after a sale」，默认到账日程是
      「weekly, every Monday」。老店可能「the next business day depending on the specific standing of
      your shop」。
  - q: "为什么改了银行后到账停了？"
    a: >-
      「Whenever you update your bank details, a 5-day hold will apply on funds in your Payment account on
      Etsy. Once the hold lifts, funds will be sent to your bank account in accordance with your deposit
      schedule.」
  - q: "Payment account 预留金是什么？"
    a: >-
      每件新实物销售抽一定比例资金持有、标准处理时间内不可用；追踪加上且 Etsy 验证在途、或默认持有期过后解锁。
      数字商品不进预留金；解锁日资金 6pm ET 可用。
---

## 结论：可引用的规则是新卖家 14 天、老店次个工作日、改银行冻结 5 天、按币种的每日最低额、预留金靠追踪解锁

**Etsy 帮助分区「Getting Paid」与「Deposit Issues」下五篇文章，2026-12-25 用普通抓取器读到，能引用的规则是：销售资金先进 Payment account、再按到账日程到银行——新卖家默认每周一（每周一次）、售后一般 14 天可存，老店可能次个工作日；改银行账号后资金冻结 5 天；每日到账有按币种的最低额（美元 25.00、英镑 15.00、欧元 20.00 等 21 种）；九个国家另有到账最低额、费用阈值与低于阈值的到账费；Payment account 预留金按每件新实物销售抽一定比例、追踪验证或在途确认或默认持有期过后解锁（数字商品不抽；解锁日资金 6pm ET 可用）；美国卖家可在有限 beta 里请求即时转账。到账金额＝销售额减费用、退款与运费标签（calculate-deposit 文）。**

## 平台页面到底写了什么

五篇文章，都在帮助中心「Getting Paid」与「Deposit Issues」分区下，都是 2026-12-25 用我们自己的抓取器（不开浏览器）读取：

**Why Hasn't My Money Been Deposited Yet?** ——[360002080688](https://help.etsy.com/hc/en-us/articles/360002080688-Why-Hasn-t-My-Money-Been-Deposited-Yet)，68,303 字节：

> "If you're a new seller, your funds will generally be eligible for deposit 14 days after a sale, though it may take longer depending on the specific standing of your shop. For established shops, Etsy Payments orders may become available for deposit the next business day depending on the specific standing of your shop."

> "The daily deposit schedule requires that a minimum deposit amount be met before the funds will be automatically deposited. This minimum amount varies by country."

> 不到账的常见情形：费用大于销售额；没有有效信用卡/借记卡在册；没有有效银行账户在册；刚更新过银行账户；资金在预留金里；卖家信息未确认。

**How to Receive Your Etsy Payments Deposit** ——[360046998234](https://help.etsy.com/hc/en-us/articles/360046998234-How-to-Receive-Your-Etsy-Payments-Deposit)，54,440 字节：

> "When you make a sale through Etsy Payments, the funds are first added to your Payment account on Etsy. Then, according to your deposit schedule, your available funds will be sent to your bank account."

> "Whenever you update your bank details, a 5-day hold will apply on funds in your Payment account on Etsy. Once the hold lifts, funds will be sent to your bank account in accordance with your deposit schedule."

> "If you're a new seller, by default your funds will be sent to your bank account weekly, every Monday." 日程可改：「daily, weekly, biweekly, or monthly deposits.」

> 按银行账户币种的每日最低额，逐字表：「AUD 25.00, CAD 25.00, DKK 200.00, EUR 20.00, HKD 200.00, IDR 1,400,000.00, ILS 350.00, MYR 400.00, MXN 2,000.00, MAD 1,000.00, NZD 25.00, NOK 25.00, PHP 5,000.00, SGD 25.00, ZAR 1,500.00, SEK 100.00, CHF 15.00, TRY 600.00, GBP 15.00, USD 25.00, VND 2,300,000.00」。

> 「Deposit minimum: Your funds available for deposit must be above the deposit minimum... Fee threshold: If your deposit is above the deposit minimum but below the fee threshold, you will be charged a deposit fee... Deposit fee: This fee is charged if your deposit is below the fee threshold... deducted from your Payment account at the time of the deposit and is subject to VAT, where applicable.」国家表，逐字：印度尼西亚 28,000 / 1,400,000 / 28,000 IDR；以色列 7.00 / 350.00 / 7.00 ILS；马来西亚 9.00 / 400.00 / 8.00 MYR；墨西哥 40.00 / 2,000.00 / 40.00 MXN；摩洛哥 20.00 / 1,000.00 / 20.00 MAD；菲律宾 100.00 / 5,000.00 / 100.00 PHP；南非 35.00 / 1,500.00 / 30.00 ZAR；土耳其 50.00 / 600.00 / 42.00 TRY；越南 45,000.00 / 2,300,000.00 / 45,000.00 VND。

> 「Select US sellers can now request instant transfers through a limited beta experience.」

**What is a Payment Account Reserve?** ——[360058722214](https://help.etsy.com/hc/en-us/articles/360058722214-What-is-a-Payment-Account-Reserve)，58,330 字节：

> "If a Payment account reserve is placed on your account, a percentage of funds from each new sale of a physical item will be held and won't be available for deposit within the standard processing time."

> "Funds are released from a reserve when: The seller adds tracking to the order, and Etsy can verify the tracking shows the order is in transit. If no tracking has been provided by the seller, a default holding period of time has passed."

> 「Sales of digital items are not held in reserve.」「Funds become available at 6pm ET on the day they're released from the reserve.」

> 「Etsy may apply a Payment account reserve to your shop if you're new to selling on Etsy and haven't yet established a track record on the marketplace. We may also apply a reserve if we determine there is potential risk in your transactions.」

**How to Calculate Your Etsy Payments Deposit Amount** ——[360016389113](https://help.etsy.com/hc/en-us/articles/360016389113-How-to-Calculate-Your-Etsy-Payments-Deposit-Amount)，51,384 字节：

> 「When you're enrolled in Etsy Payments, your sales funds are used to pay for your shop fees.」到账金额基于 Payment account 里的销售与其他活动；Recent activities 覆盖 60 天，更早的用月度对账单 CSV。

**How to Get Paid on Etsy** ——[115014503608](https://help.etsy.com/hc/en-us/articles/115014503608-How-to-Get-Paid-on-Etsy)，49,812 字节：

> "No matter how a buyer pays you, the funds will go to your Etsy Payment account. From there you can manage deposits to your bank account or your Payoneer account in certain countries." 开始用 Etsy Payments 时需身份验证。

## 到账时间线，按页面印的

| 阶段 | 页面说什么 |
|---|---|
| 成交 | 资金进 Payment account，不进银行 |
| 新卖家可存 | 一般售后 14 天（默认日程：每周、每周一） |
| 老店 | 可能次个工作日可存，视店铺状态 |
| 改银行账号 | 资金冻结 5 天；解冻后按日程发 |
| 到账跑 | 按日程（每日/每周/双周/每月），受每日最低额约束 |
| 预留金在跑 | 每件新实物销售抽比例持有；追踪解锁或默认持有期；数字商品不抽；解锁日资金 6pm ET 可用 |

## 每日最低额与费用表（逐字取自页面；2026-12-25 读取）

每日到账最低额，21 种币种：AUD 25.00 · CAD 25.00 · DKK 200.00 · EUR 20.00 · HKD 200.00 · IDR 1,400,000.00 · ILS 350.00 · MYR 400.00 · MXN 2,000.00 · MAD 1,000.00 · NZD 25.00 · NOK 25.00 · PHP 5,000.00 · SGD 25.00 · ZAR 1,500.00 · SEK 100.00 · CHF 15.00 · TRY 600.00 · GBP 15.00 · USD 25.00 · VND 2,300,000.00。

| 国家 | 到账最低额 | 费用阈值 | 到账费 |
|---|---|---|---|
| 印度尼西亚 | 28,000.00 IDR | 1,400,000.00 IDR | 28,000.00 IDR |
| 以色列 | 7.00 ILS | 350.00 ILS | 7.00 ILS |
| 马来西亚 | 9.00 MYR | 400.00 MYR | 8.00 MYR |
| 墨西哥 | 40.00 MXN | 2,000.00 MXN | 40.00 MXN |
| 摩洛哥 | 20.00 MAD | 1,000.00 MAD | 20.00 MAD |
| 菲律宾 | 100.00 PHP | 5,000.00 PHP | 100.00 PHP |
| 南非 | 35.00 ZAR | 1,500.00 ZAR | 30.00 ZAR |
| 土耳其 | 50.00 TRY | 600.00 TRY | 42.00 TRY |
| 越南 | 45,000.00 VND | 2,300,000.00 VND | 45,000.00 VND |

## 怪到账之前先自查

1. 先查资格阶段：新卖家（14 天、周一默认）vs 老店（次个工作日）——同一笔销售在两个阶段表现不同。
2. 5 天内改过银行账号，到账停了本身就解释得通——不需要别的原因。
3. 每日日程没够最低额就是等；[费率栈页](/zh/guides/2026-12-23-etsy-fee-stack-complete-rules/)显示到账数字之前被扣了什么。
4. 预留金：加追踪让 Etsy 验证——数字商品永不持有，解锁日资金 6pm ET 到。
5. 退款密集的一周费用可能大于销售额：「Your fees are greater than your sales」是列名的不到账情形。
6. 到账异常旁边写日期。没有日期的异常是传闻——[Shop Stats 页](/zh/guides/2026-12-24-etsy-shop-stats-revenue-rules/)守的是同一条规矩。

## 立场与核对日

- **P1**：到 **2027-01-08**，重读五篇，公布任何措辞变化——14 天与次个工作日规则、5 天银行冻结、最低额与费用表、预留金解锁与 6pm ET 规则——带新读取日期。没变就照写「没变」。
- **P2**：到 **2027-01-25**，公布对承重读法的存活检查：新卖家 14 天可存、改银行 5 天冻结、「数字商品不进预留金」三句仍按引用印着。任一条消失或被弱化，差值照公布。
- **现在未验证**：某家店具体的预留金比例与持有时间（文章说因店而异、显示在 Payment account 里）；即时转账 beta 是否已出有限状态；Payoneer 专属的到账机制。**只有引用的官方原文、它的 URL 与读取日期被断言。**

相关：[完整费率栈](/zh/guides/2026-12-23-etsy-fee-stack-complete-rules/)、[Shop Stats 收入规则](/zh/guides/2026-12-24-etsy-shop-stats-revenue-rules/)、[运费标签](/zh/guides/2026-12-18-etsy-shipping-labels-rules/)、[Vacation Mode](/zh/guides/2026-12-22-etsy-vacation-mode-rules/)、[Star Seller 徽章](/zh/guides/2026-12-20-etsy-star-seller-badge-rules/)、[渠道对比表](/zh/essays/2026-11-03-handmade-selling-channels-2027/)。