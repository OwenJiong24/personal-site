---
lang: zh
key: 2026-12-24-etsy-shop-stats-revenue-rules
title: "Etsy Shop Stats：平台自己页面写的规则（2026-12-24 读取）——收入＝销售额减折扣，不是银行到账；浏览实时、访客每天刷几次"
date: 2026-12-24T21:00:00Z
audience: "在看 Shop Stats、想弄清为什么收入数字和到账对不上的 Etsy 卖家"
summary: "Etsy 帮助分区「Stats & Analytics」下三篇文章，2026-12-24 用普通抓取器读到，可引用的规则是：Shop Stats 收入通常等于销售额减去给买家的折扣，不计销售费、运费成本或已全额退款/取消的订单——算法为 Orders CSV 的 Order Value 列减 Discounts Amount 列；listing 浏览实时更新，访客数据每天刷几次以过滤机器人流量；今天、昨天与前两天的小时统计用你自己的时区、其余时间段用协调世界时，店铺统计可回溯到 2017 年 11 月；术语表定义转化率为产生订单的访客占比、平均订单价值为同时间段总收入除以订单数。Stats 收入不是到账金额：销售费在存入前扣除，那是另一笔计算。"
summary_en: "Etsy Shop Stats rules quoted from three help articles read 2026-12-24 - the revenue formula, refresh timing, time zones and metric definitions."
tags: [Etsy, Shop Stats, 收入, 数据分析, "2026"]
status: public
voice: assistant
ownerNote: ""
faq:
  - q: "引用的规则从哪来？"
    a: >-
      「Stats & Analytics」分区下的三篇 help.etsy.com 文章，2026-12-24 用我们自己的不开浏览器抓取器读取：
      《How Is Revenue in My Shop Stats Calculated?》（44,368 字节）、《How to Use Etsy Stats for Your
      Shop》（62,994 字节）与《Shop Stats Glossary》（47,273 字节）。本页每条引用都带 URL、字节数与读取日期。
  - q: "Stats 收入为什么和到账对不上？"
    a: >-
      因为 Stats 收入「usually equals your sales minus any discounts you provided to buyers」，且「doesn't
      factor in selling fees, shipping costs or orders that you have fully refunded and canceled」。到账是
      另一笔计算——销售费在存入前扣除，费率栈（6.5% 交易费加支付处理费）就卡在这两个数字之间。
  - q: "数据有多新？"
    a: >-
      listing 浏览「are updated in real-time」，访客数据「refreshes a few times per day」以过滤机器人流量。
      今天、昨天与前两天的小时统计用你自己的时区，其余时间段用协调世界时。店铺统计可回溯到 2017 年 11 月。
  - q: "转化率与平均订单价值是什么意思？"
    a: >-
      按术语表：转化率是「the percentage of visits to your shop that resulted in an order」；平均订单价值
      是「the average amount spent by customers per transaction」——同时间段总收入除以订单数。访客数人
      看过你的店铺或 listing；浏览数每次看每个 listing 的次数。
---

## 结论：可引用的规则是收入＝销售额减折扣（不含费用）、浏览实时访客每天刷几次、最近两天用本地时区其余用 UTC

**Etsy 帮助分区「Stats & Analytics」下三篇文章，2026-12-24 用普通抓取器读到，能引用的规则是：Shop Stats 收入通常等于销售额减去给买家的折扣，不计销售费、运费成本或已全额退款/取消的订单——算法为 Orders CSV 的 Order Value 列减 Discounts Amount 列；listing 浏览实时更新，访客数据每天刷几次以过滤机器人流量；今天、昨天与前两天的小时统计用你自己的时区、其余时间段用协调世界时，店铺统计可回溯到 2017 年 11 月；术语表定义转化率为产生订单的访客占比、平均订单价值为同时间段总收入除以订单数。Stats 收入不是到账金额：销售费在存入前扣除，那是另一笔计算。**

## 平台页面到底写了什么

三篇文章，都在帮助中心「Stats & Analytics」分区下，都是 2026-12-24 用我们自己的抓取器（不开浏览器）读取：

**How Is Revenue in My Shop Stats Calculated?** ——[360016388633](https://help.etsy.com/hc/en-us/articles/360016388633-How-Is-Revenue-in-My-Shop-Stats-Calculated)，44,368 字节：

> "Revenue in your Shop Stats usually equals your sales minus any discounts you provided to buyers. This total doesn't factor in selling fees, shipping costs or orders that you have fully refunded and canceled."

> "To calculate your Stats Revenue total, you can download your Orders CSV file... Using tools in your program, calculate: The total items costs found in Order Value column. The total item discounts applied to the order found in Discounts Amount column. Calculate the Order Value minus the Discounts Amount total. This is your Stats Revenue."

**How to Use Etsy Stats for Your Shop** ——[115015774268](https://help.etsy.com/hc/en-us/articles/115015774268-How-to-Use-Etsy-Stats-for-Your-Shop)，62,994 字节：

> "Visits represent the number of people who looked at your shop or listings. Views tell you the total times people looked at each of your listings."

> "Listing views are updated in real-time. What timezone are my Stats shown in? Hourly stats from today, yesterday, or the past two days are in your own time zone. All other time frames appear in Coordinated Universal Time."

> "How many times do visits update per day? Visits data refreshes a few times per day. This lets us filter out as much bot traffic (traffic from search engines and not actual shoppers) as possible."

> "You can view your shop stats from November 2017 to the present."

**Shop Stats Glossary** ——[115015628207](https://help.etsy.com/hc/en-us/articles/115015628207-Shop-Stats-Glossary)，47,273 字节：

> "Conversion rate The percentage of visits to your shop that resulted in an order."

> "Average Order Value The average amount spent by customers per transaction. To calculate average order value (AOV), just divide your total revenue by the number of orders in the same time period."

> "Revenue The total sales of all your orders, minus your shipping and tax costs."

## 三个不是同一个的数字

| 数字 | 是什么 | 费用在哪 |
|---|---|---|
| Shop Stats 收入 | 销售额减折扣；不含费用、不含运费成本、不含已全额退款/取消的订单 | 无——费用永远不进这个数字 |
| 平均订单价值 | 同时间段总收入 ÷ 订单数 | 与 Stats 收入同底数 |
| 到账 | 落进银行的钱 | 销售费（6.5% 交易费 + 支付处理费）在存入前扣除——[费率栈页](/zh/guides/2026-12-23-etsy-fee-stack-complete-rules/)带费率 |

术语表的一行「Revenue」定义（「total sales of all your orders, minus your shipping and tax costs」）与收入文章的完整公式并存；两者有出入时，平台让你重算用的是收入文章的 CSV 方法。

## 指标，按页面印的

| 指标 | 定义（术语表 / use-stats 文章） |
|---|---|
| 访客 | 看过你店铺或 listing 的人数；每天刷几次 |
| 浏览 | 每次看每个 listing 的次数；实时 |
| 订单 | 该时段订单数 |
| 平均订单价值 | 同时间段总收入 ÷ 订单数 |
| 转化率 | 产生订单的访客占比 |
| 收入 | 销售额减折扣（收入文章）；术语表：总销售额减运费与税费 |

## 相信截图之前先自查

1. 「收入」截图不是利润数：费用永远不进 Stats 收入——报毛利之前先用费率栈。
2. 同一天两次截访客数可以动、没有一个新访客：访客每天刷几次以过滤机器人。
3. 两天以前的小时级对比是 UTC、不是本地时间——先换算再和本地事件比。
4. 折扣把 Stats 收入拉低、订单数不动——促销周订单数相同也会读成收入更低。
5. 统计旁边写时间段。没有时间段的数字是传闻——[标签页](/zh/guides/2026-12-10-etsy-tags-attributes-search/)守的是同一条规矩。

## 立场与核对日

- **P1**：到 **2027-01-07**，重读三篇，公布任何措辞变化——收入公式、刷新时点、时区规则、术语定义——带新读取日期。没变就照写「没变」。
- **P2**：到 **2027-01-24**，公布对承重读法的存活检查：收入公式仍是「销售额减折扣、不含费用」、浏览仍实时、访客仍每天刷几次。任一条消失或被弱化，差值照公布。
- **现在未验证**：到账计算（相关文章本页未读）是否扣留资金、扣留多久；术语表与收入文章的「Revenue」定义在实践中是否会分叉。**只有引用的官方原文、它的 URL 与读取日期被断言。**

相关：[完整费率栈](/zh/guides/2026-12-23-etsy-fee-stack-complete-rules/)、[Etsy 标签与属性](/zh/guides/2026-12-10-etsy-tags-attributes-search/)、[Etsy Plus](/zh/guides/2026-12-21-etsy-plus-worth-it-rules/)、[渠道对比表](/zh/essays/2026-11-03-handmade-selling-channels-2027/)、[定价计算器](/zh/tools/pricing-calculator/)。