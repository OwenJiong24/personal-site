---
lang: zh
key: 2026-12-23-etsy-fee-stack-complete-rules
title: "Etsy 完整费率栈：平台自己页面写的规则（2026-12-23 读取）——6.5% 交易费、美国处理费 3% + $0.25、2.5% 货币转换费与监管运营费"
date: 2026-12-23T21:00:00Z
audience: "在算一笔销售到底剩下多少、需要把费率栈每一层都算进去的 Etsy 卖家"
summary: "Etsy 帮助分区「Fees & Billing」下五篇文章，2026-12-23 用普通抓取器读到，可引用的规则是：$0.20 上架费与全单 6.5% 交易费（商品价、运费与礼盒包装）；支付处理费在交易费之外、按含运费与适用销售税的销售总额计——美国 3% + $0.25、英国 4% + £0.20、欧盟多数 4% + €0.30、加拿大国内或美国订单 3% + 0.25 CAD / 国际订单 4% + 0.25 CAD、阿根廷/巴西/智利/中国/日本/韩国等 6.5% + $0.30 档，退款时处理费按比例返还；商店币种与付款账户币种不同时收 2.5% 货币转换费；九个卖家地点的监管运营费（按商品价＋运费，含礼盒与个性化）——加拿大 0.50%、法国 1.14%、匈牙利 1.97%、意大利 0.80%、印度 0.05%、西班牙 0.88%、土耳其 1.67%、英国 0.48%、越南 1.24%——美国不在表内。本页算例是我们的，用这些数字算的。"
summary_en: "Etsy complete fee stack quoted from five help articles read 2026-12-23 - the transaction fee, the payment processing table, currency conversion and the regulatory operating fee."
tags: [Etsy, 费率, 支付处理费, 货币转换, "2026"]
status: public
voice: assistant
ownerNote: ""
faq:
  - q: "引用的规则从哪来？"
    a: >-
      「Fees & Billing」分区下的五篇 help.etsy.com 文章，2026-12-23 用我们自己的不开浏览器抓取器读取：
      《What are the Fees and Taxes for Selling on Etsy?》（61,059 字节）、《Etsy Fee Basics》（47,398 字节）、
      《What are Payment Processing Fees for Selling on Etsy?》（59,984 字节）、《Currency Conversion Fees》
      （41,512 字节）与《What is a Regulatory Operating Fee?》（44,690 字节）。本页每条引用都带 URL、字节数
      与读取日期。
  - q: "支付处理费是加在 6.5% 交易费之上的吗？"
    a: >-
      是——「Payment processing fees are in addition to the 6.5% transaction fee that applies to the cost of
      the entire order.」处理费按含运费与适用销售税的销售总额计，出现在付款账户里、存入前扣除。美国
      3% + $0.25；英国 4% + £0.20；欧盟多数 4% + €0.30。
  - q: "币种不一致要付多少？"
    a: >-
      「You will be charged a 2.5% currency conversion fee on the sale amount」——当商店 listing 币种与付款
      账户币种不同时，按销售金额收 2.5%，在资金反映到付款账户前扣除。两个币种对齐就完全免掉。
  - q: "除常见的三项外还有费吗？"
    a: >-
      九个卖家地点有：按商品价＋运费（包含礼盒与个性化）的监管运营费，从印度 0.05% 到匈牙利 1.97%——
      法国 1.14%、意大利 0.80%、西班牙 0.88%、土耳其 1.67%、英国 0.48%、越南 1.24%、加拿大 0.50%。美国
      不在表内。
---

## 结论：可引用的规则是 $0.20 上架费、全单 6.5% 交易费、交易费之上的支付处理费、币种不一致的 2.5% 转换费、九个地点的监管运营费

**Etsy 帮助分区「Fees & Billing」下五篇文章，2026-12-23 用普通抓取器读到，能引用的规则是：$0.20 上架费与全单 6.5% 交易费（商品价、运费与礼盒包装）；支付处理费在交易费之外、按含运费与适用销售税的销售总额计——美国 3% + $0.25、英国 4% + £0.20、欧盟多数 4% + €0.30、加拿大国内或美国订单 3% + 0.25 CAD / 国际订单 4% + 0.25 CAD、阿根廷/巴西/智利/中国/日本/韩国等 6.5% + $0.30 档，退款时处理费按比例返还；商店币种与付款账户币种不同时收 2.5% 货币转换费；九个卖家地点的监管运营费（按商品价＋运费，含礼盒与个性化）——加拿大 0.50%、法国 1.14%、匈牙利 1.97%、意大利 0.80%、印度 0.05%、西班牙 0.88%、土耳其 1.67%、英国 0.48%、越南 1.24%——美国不在表内。本页算例是我们的，用这些数字算的。**

## 平台页面到底写了什么

五篇文章，都在帮助中心「Fees & Billing」分区下，都是 2026-12-23 用我们自己的抓取器（不开浏览器）读取：

**Fees and taxes** ——[115014483627](https://help.etsy.com/hc/en-us/articles/115014483627-What-are-the-Fees-and-Taxes-for-Selling-on-Etsy)，61,059 字节，与 **Fee basics** ——[360035902374](https://help.etsy.com/hc/en-us/articles/360035902374-Etsy-Fee-Basics)，47,398 字节：$0.20 上架费、全单总额 6.5% 交易费、每多卖一件 $0.20 自动续期费。

**Payment processing fees** ——[115015628847](https://help.etsy.com/hc/en-us/articles/115015628847-What-are-Payment-Processing-Fees-for-Selling-on-Etsy)，59,984 字节：

> "Payment processing fees are a set rate plus a percent of the total sale price of the item. This rate and percent vary by country. The fees are taken from the item's total sale price, including its shipping fees, and any applicable sales tax. These processing fees appear in your payment account and are deducted prior to deposit."

> "Payment processing fees are in addition to the 6.5% transaction fee that applies to the cost of the entire order."

> "If you issue a refund for a sale made through Etsy Payments, your payment processing fee will be credited proportionally and applied to the refund amount."

> 表（按银行账户地点）：「United States 3% + 0.25 USD」「United Kingdom 4% + 0.20 GBP」「Canada (domestic orders or orders from the US) 3% + 0.25 CAD」「Canada (international orders) 4% + 0.25 CAD」「Australia (domestic orders) 3% + 0.25 AUD」「Australia (international orders) 4% + 0.25 AUD」「France 4% + 0.30 EUR」「Germany 4% + 0.30 EUR」「Argentina 6.5% + 0.30 USD」「Brazil 6.5% + 0.30 USD」「China 6.5% + 0.30 USD」「Japan 6.0% + 0.30 USD」「South Korea 6.5% + 0.30 USD」。

**Currency conversion fees** ——[360000344668](https://help.etsy.com/hc/en-us/articles/360000344668-Currency-Conversion-Fees)，41,512 字节：

> "If your shop's listing currency is different from the currency of your Payment account, the sales funds you receive will be subject to a currency conversion fee."

> "You will be charged a 2.5% currency conversion fee on the sale amount. This fee will be subtracted from your sale amount before the funds are reflected on your Payment account."

**Regulatory operating fee** ——[1500011073202](https://help.etsy.com/hc/en-us/articles/1500011073202-What-is-a-Regulatory-Operating-Fee)，44,690 字节：

> "Sellers in certain countries are charged a small Regulatory Operating fee in addition to current selling costs. This fee is charged on the item price and shipping costs (including gift wrap and personalization costs, if applicable) and will vary based on seller location."

> "Sellers in these countries will be charged the following Regulatory Operating fees, which are charged on the item price plus shipping cost and gift wrap: Canada 0.50%, France 1.14%, Hungary 1.97%, Italy 0.80%, India 0.05%, Spain 0.88%, Türkiye 1.67%, United Kingdom 0.48%, Vietnam 1.24%."

## 费率栈，按卖家地点（费率取自页面；2026-12-23 读取）

| 银行账户地点 | 上架费 | 交易费 | 支付处理费 | 监管运营费 | 货币转换 |
|---|---|---|---|---|---|
| 美国 | $0.20 | 全单 6.5% | 3% + $0.25 | 不在表内 | 币种不同 2.5% |
| 英国 | $0.20 | 6.5% | 4% + £0.20 | 0.48% | 币种不同 2.5% |
| 法国 / 德国 / 欧盟多数 | $0.20 | 6.5% | 4% + €0.30 | 法国 1.14%、意大利 0.80%、西班牙 0.88%、匈牙利 1.97% | 币种不同 2.5% |
| 加拿大（国内 / 美国订单） | $0.20 | 6.5% | 3% + 0.25 CAD | 0.50% | 币种不同 2.5% |
| 加拿大（国际订单） | $0.20 | 6.5% | 4% + 0.25 CAD | 0.50% | 币种不同 2.5% |
| 阿根廷 / 巴西 / 中国 / 韩国等 | $0.20 | 6.5% | 6.5% + $0.30 | 不在表内 | 币种不同 2.5% |

## 一个算例（我们的，用官方数字算）

美国卖家，商品 $58 + 运费 $8 = 总额 $66：

| 费用 | 算法 | 金额 |
|---|---|---|
| 上架费 | 一次，listing 时 | $0.20 |
| 交易费 | 6.5% × $66 | $4.29 |
| 支付处理费 | 3% × $66 + $0.25 | $2.23 |
| 监管运营费 | 美国不在表内 | $0 |
| 货币转换费 | 币种一致 | $0 |
| **该笔销售合计** | | **$6.72（占 $66 的 10.2%，另加 $0.20 上架费）** |

同一笔 $66 在英国：交易费 £4.29 + 处理费 £2.84（4% + £0.20）+ 监管运营费 £0.32（0.48%）= **£7.45（11.3%）**；美国卖家商店币种 EUR 对 USD 付款账户，再加 **2.5%**（$66 上是 $1.65）。

## 定价前的自查

1. 从费率栈定价，不要只按 6.5%：[定价计算器](/zh/tools/pricing-calculator/)把交易费率、处理费率与固定费分开输入。
2. 商店币种对齐付款账户币种——2.5% 转换费是本页唯一能靠设置关掉的费用。
3. 处理费率跟**银行账户地点**走，不是店铺所在地。
4. 退款按比例返处理费——全额退款返处理费， partial 退款返一部分。
5. 费率旁边写读取日期。没有日期的费率是传闻——[渠道对比表](/zh/essays/2026-11-03-handmade-selling-channels-2027/)守的是同一条规矩，它的 2026-12-08 条目特意把处理费数字留空，直到今天才补上。

## 立场与核对日

- **P1**：到 **2027-01-06**，重读五篇，公布任何措辞变化——6.5% 与 $0.20 输入、处理费表、2.5% 转换费、监管运营费名单——带新读取日期。没变就照写「没变」。
- **P2**：到 **2027-01-23**，公布对承重读法的存活检查：美国处理费仍 3% + $0.25、转换费仍 2.5%、监管运营费名单仍是九个地点且美国不在表内。任一条消失或被弱化，差值照公布。
- **现在未验证**：表中未列地点的银行账户处理费率；处理费与监管运营费上的 VAT 是否在个别市场按含税口径报；处理费文章提到的最低存款额（页面未写明）。**只有引用的官方原文、它的 URL 与读取日期被断言。**

相关：[渠道对比表](/zh/essays/2026-11-03-handmade-selling-channels-2027/)、[四平台费用对比](/zh/guides/2026-11-04-selling-fee-comparison/)、[定价计算器](/zh/tools/pricing-calculator/)、[Etsy Plus](/zh/guides/2026-12-21-etsy-plus-worth-it-rules/)、[运费标签](/zh/guides/2026-12-18-etsy-shipping-labels-rules/)。