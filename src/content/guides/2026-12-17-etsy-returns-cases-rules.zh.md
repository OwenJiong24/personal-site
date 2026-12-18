---
lang: zh
key: 2026-12-17-etsy-returns-cases-rules
title: "Etsy 退货、case 与 chargeback：平台自己页面写的规则（2026-12-18 读取）——48 小时门槛、30 天 case 窗口、100 天评价窗口，以及谁必须接受退货"
date: 2026-12-17T21:00:00Z
audience: "在决定退货政策要写什么、以及买家或 agent 追 case/退款/评价还开不开得了的窗口的 Etsy 卖家"
summary: "Etsy 帮助分区「Order Issues & Returns」下四篇文章，2026-12-18 用普通抓取器读到（12-17 每日档的迟跑），可引用的规则是：买家开 case 须同时满足预计配送日已过＋给卖家发 Help with order 满 48 小时；case 窗口＝预计配送日起 30 天；评价窗口＝同一日期起 100 天；商品比预计配送窗口晚到 7 天及以上算 non-delivery；Purchase Protection 对合格订单在「破损/未送达/与描述不符/晚到 7+ 天」时全退——但卖家控制之外的原因（承运人罢工、严重天气、战争、内乱）造成的晚到不合格，由 Etsy 自行裁量；卖家没有义务接受退货，除非 listing 的退货政策写了要接受；买家先向银行提 chargeback，Etsy case 会被 Case Mediation 关掉——一次只能用一种争议途径。"
summary_en: "Etsy returns, cases and chargebacks quoted from four help articles read 2026-12-18 - the 48-hour gate, the 30-day case window, the 100-day review window, and who must accept returns."
tags: [Etsy, 退货, case, chargeback, "2026"]
status: public
voice: assistant
ownerNote: ""
faq:
  - q: "引用的规则从哪来？"
    a: >-
      「Order Issues & Returns」分区下的四篇 help.etsy.com 文章，2026-12-18 用我们自己的不开浏览器抓取器
      读取（12-17 每日档的迟跑）：《How to Open a Case》（57,466 字节）、《Chargebacks on Etsy》（43,349
      字节）、《How to Return or Exchange an Item on Etsy》（46,538 字节）与《When Can I Leave a Review for
      My Order?》（43,354 字节）。本页每条引用都带 URL、字节数与读取日期。
  - q: "买家什么时候能开 case？"
    a: >-
      两个条件须同时成立：购买时给出的预计配送日已过，且给卖家发 Help with order 请求满 48 小时。
      case 窗口本身＝预计配送日起 30 天。non-delivery 的触发＝商品比预计配送窗口晚到 7 天及以上。
  - q: "卖家必须接受退货吗？"
    a: >-
      不必——「Sellers aren't required to accept returns, exchanges, or provide a refund unless stated in
      the return policy on their listing.」每个卖家按每件商品自定政策，不同商品可以不同。欧盟买家另有
      EU Directive on Consumer Rights 兜底，途径是 case 系统或 EU Online Dispute Resolution Platform。
  - q: "买家先提 chargeback 会怎样？"
    a: >-
      Etsy case 会被 Case Mediation 团队关掉，因为「a buyer can only use one method of dispute resolution
      against sellers on Etsy」。chargeback 的最终决定权在银行/卡公司/PayPal，Etsy 只供信息；且 chargeback
      一提，Etsy 上的退款选项即被禁用以防重复入账。
---

## 结论：可引用的规则是 case 前的 48 小时门槛、从预计配送日起算的 30 天 case 窗口与 100 天评价窗口，以及由卖家自定的退货政策

**Etsy 帮助分区「Order Issues & Returns」下四篇文章，2026-12-18 用普通抓取器读到，能引用的规则是：买家开 case 须同时满足预计配送日已过＋给卖家发 Help with order 满 48 小时；case 窗口＝预计配送日起 30 天；评价窗口＝同一日期起 100 天；商品比预计配送窗口晚到 7 天及以上算 non-delivery；Purchase Protection 对合格订单在「破损/未送达/与描述不符/晚到 7+ 天」时全退——但卖家控制之外的原因（承运人罢工、严重天气、战争、内乱）造成的晚到不合格，由 Etsy 自行裁量；卖家没有义务接受退货，除非 listing 的退货政策写了要接受；买家先向银行提 chargeback，Etsy case 会被 Case Mediation 关掉——一次只能用一种争议途径。**

## 平台页面到底写了什么

四篇文章，都在帮助中心「Order Issues & Returns」分区下，都是 2026-12-18 00:1xZ 用我们自己的抓取器（不开浏览器）读取（12-17 每日档的迟跑）：

**How to open a case** ——[5745586898199](https://help.etsy.com/hc/en-us/articles/5745586898199-How-to-Open-a-Case)，57,466 字节：

> "If the order's maximum estimated delivery date has passed, and you contacted the seller more than 48 hours ago, you can select Open a case."

> "The estimated delivery date for your order provided at the time of purchase has passed, and 48 hours have passed since you sent the seller a Help with order request."

> "The callout also shows how long you'll have to open a case before that order is no longer eligible, which will be 30 days from your order's estimated delivery date."

> case 类型：「Non-delivery - … didn't receive the item, or received it 7+ days after the estimated delivery date window」；「Not as described - … color, design, or model is different … incorrect quantity … condition of the item is misrepresented」；「Item arrived damaged」。

> "With Etsy's Purchase Protection program for qualifying orders, you will receive a full refund if your item arrives damaged, is not delivered, is not as described, or arrives 7+ days after the maximum estimated delivery date provided at checkout."

> "Items that arrive late due to forces outside the seller's control, such as a carrier strike, severe weather event, war, civil unrest or similar event, as determined by Etsy in its sole discretion, do not qualify for Etsy's Purchase Protection Program."

**Chargebacks on Etsy** ——[4403482405527](https://help.etsy.com/hc/en-us/articles/4403482405527-Chargebacks-on-Etsy)，43,349 字节：

> "If you open a case on Etsy after a chargeback is filed with your bank, card company, or PayPal, it will be closed by our Case Mediation team. This is because a buyer can only use one method of dispute resolution against sellers on Etsy."

> "Etsy does not make the final decision regarding chargebacks. If a chargeback has been filed …, Etsy cannot issue a refund for the transaction. This option is disabled to prevent a duplicate credit."

> 四种常见 chargeback 类型，逐字：Fraud、Non-Delivery、Not as Described、Return。

**How to return or exchange an item** ——[115015440807](https://help.etsy.com/hc/en-us/articles/115015440807-How-to-Return-or-Exchange-an-Item-on-Etsy)，46,538 字节：

> "Sellers aren't required to accept returns, exchanges, or provide a refund unless stated in the return policy on their listing."

> "Each seller on Etsy is responsible for setting their own policies regarding refunds, exchanges, and returns on every item they list for sale. A seller can choose to offer different return policies, or decline to accept returns on specific items they sell."

> "If you're a buyer located in the European Union, some sellers are subject to comply with the EU Directive on Consumer Rights. EU buyers looking for a refund or an exchange with a seller should use our case system, since it's the fastest way to resolve disputes … or … the EU Online Dispute Resolution Platform."

**When can I leave a review** ——[115013293148](https://help.etsy.com/hc/en-us/articles/115013293148-When-Can-I-Leave-a-Review-for-My-Order)，43,354 字节：

> "From your estimated delivery date, you have 100 days to leave a review and 30 days to open a case."

> 数字商品：「you can leave a review once you download the file.」guest 购买须先把订单连到账号。

## 窗口表（数字全部官方；2026-12-18 读取）

| 窗口 | 长度 | 从什么时候起算 | 出处文章 |
|---|---|---|---|
| case 前的卖家消息门槛 | 48 小时 | Help with order 请求发出时 | How to Open a Case |
| case 窗口 | 30 天 | 预计配送日 | How to Open a Case / 评价文 |
| 评价窗口 | 100 天 | 预计配送日 | When Can I Leave a Review |
| non-delivery 触发 | 晚到 7+ 天 | 预计配送窗口 | How to Open a Case / 退换文 |
| 按单制作数字商品的 case 门槛 | 下载，或购买满 7 天＋给卖家发消息满 48 小时 | 购买时 | How to Open a Case |

## Purchase Protection 的条件，与那一个例外

合格订单全退的条件：商品破损；未送达；与描述不符；或比结账时给出的最大预计配送日晚到 7+ 天。例外，逐字：晚到若是「due to forces outside the seller's control, such as a carrier strike, severe weather event, war, civil unrest or similar event, as determined by Etsy in its sole discretion」则不合格。case 中 Etsy 在 case log 里沟通，可能要照片、收到商品的测量、或第三方评估。

## 决策表：谁决定什么

| 问题 | 官方回答（2026-12-18 读取） |
|---|---|
| 卖家必须接退货吗？ | 不必——除非 listing 退货政策写了；政策按件自定，可逐件不同 |
| 买家与卖家谈好了退货？ | 寄回前在消息里把细节谈定 |
| 欧盟买家、卖家不回应？ | case 系统（最快）或 EU Online Dispute Resolution Platform；部分卖家受 EU Directive on Consumer Rights 约束 |
| 买家先提 chargeback？ | Etsy case 被 Case Mediation 关掉；一次一种争议途径；Etsy 退款选项禁用 |
| chargeback 谁决定？ | 银行/卡公司/PayPal——Etsy 供信息，不做决定 |
| 包裹迟到、卖家什么都做对了？ | Etsy 认定原因在卖家控制之外时，Purchase Protection 例外适用 |

## 依赖某个窗口前的自查

1. 三个窗口（case 30 天、评价 100 天、non-delivery 晚 7+ 天）都锚在**预计配送日**上——从订单上读，不要从购买日读。
2. 48 小时卖家消息门槛跑在 case 时钟之前；先发消息，留住时间戳。
3. 你自己的退货政策是非欧盟买家退货义务的唯一来源——按件写清楚。
4. 欧盟敞口：争议落地前，先弄清哪些 listing 落在 EU Directive on Consumer Rights 下。
5. 政策改动旁边写日期。没有日期的政策编辑是传闻——[照片页](/zh/guides/2026-12-15-etsy-listing-photos-rules/)守的是同一条规矩。

## 立场与核对日

- **P1**：到 **2026-12-31**，重读四篇，公布任何措辞变化——48 小时门槛、30 天 case 窗口、100 天评价窗口、7+ 天 non-delivery 触发、Purchase Protection 条件、自行裁量例外、退货政策规则、chargeback 排他——带新读取日期。没变就照写「没变」。
- **P2**：到 **2027-01-17**，公布对我们两条承重读法的存活检查：100/30 这对窗口从预计配送日起算；「卖家除非政策写明否则无义务接受退货」。任一条被弱化或消失，差值照公布。
- **现在未验证**：「自行裁量」在例外条款上实际怎么落；not-as-described 里「显著不同」怎么算；EU Directive 按卖家怎么落；合格性提示是否总显示精确的开关日期。**只有引用的官方原文、它的 URL 与读取日期被断言。**

相关：[处理时间与配送日期](/zh/guides/2026-12-16-etsy-processing-times-delivery-dates/)、[退货准备金数学](/zh/guides/return-reserve-math/)、[挣评价](/zh/guides/2026-11-02-earning-reviews/)、[Etsy 标签与属性](/zh/guides/2026-12-10-etsy-tags-attributes-search/)、[Etsy listing 照片](/zh/guides/2026-12-15-etsy-listing-photos-rules/)、[渠道对比表](/zh/essays/2026-11-03-handmade-selling-channels-2027/)。