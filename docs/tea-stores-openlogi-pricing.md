# Teahouse Tea — STORES + OpenLogi pricing formula

Allen decisions, 2026-12-31:

- "We need an OpenLogi (オープンロジ) account to connect to our STORES site
  for storage and shipping pay as you go include fees."
- "Use formula: 3% Kova + OpenLogi actual."
- "OK we factor these costs in the customer price. Until I can upgrade the
  stores plan."

## Formula

Customer price includes, in one item price with no separate checkout
shipping:

```text
inventory price
+ China-to-Kova inbound shipping
+ OpenLogi actual logistics
  (inbound receiving + storage + pick/pack + domestic delivery, tax as applicable)
+ Kova fee 3.0%
+ STORES Free payment fee
  (card 5.5% + ¥40; higher for other payment methods)
+ import / tax / buffer
```

Total Kova + logistics cut = **3.0% Kova fee + OpenLogi actual logistics**.
The STORES Free payment fee stacks in the customer price build until Allen
upgrades the STORES plan; re-price when the plan changes.

## Seller protection

- Kova buys the inventory; the tea house ships inventory only to Kova
  (OpenLogi route as the desk confirms), never dropships to buyers.
- After she accepts an inventory order, she is paid directly before
  shipping: inventory price + China-to-Kova shipping fee. Not a
  reimbursement; she never fronts shipping.
- OpenLogi, Kova and STORES fees are factored into the customer price and
  are never taken from her inventory or shipping money.
- Accept/decline per inventory order; decline cancels with no shipment and
  no penalty.
- Kova handles Japan import, labelling, storage, buyer delivery and
  returns.

## OpenLogi status

Account not yet created or connected. Planned: connect OpenLogi to the
STORES shop (https://aero-kova.stores.jp/, temporary sales site) for
pay-as-you-go storage and shipping; confirm the single-channel OMS terms
during signup so no monthly OMS fee is taken on by accident. Tea stays
unpublished / not for sale pending product, pack, labelling and import
details.

## Worked example (SS size, approx.)

Assumptions: 30 days storage, inbound amortised over 20 items, tax included.

| Customer price | OpenLogi approx. | OpenLogi % | + Kova 3.0% | Total cut |
| --- | ---: | ---: | ---: | ---: |
| ¥5,000 SS | ¥330 | 6.6% | 3.0% | 9.6% |
| ¥10,000 SS | ¥330 | 3.3% | 3.0% | 6.3% |
| ¥5,000 60-size | ¥686 | 13.7% | 3.0% | 16.7% |
| ¥10,000 60-size | ¥686 | 6.9% | 3.0% | 9.9% |

A flat 10% is a safe round total Kova + OpenLogi cut for SS tea around
¥5,000, below Amazon Japan's 10.4% grocery referral alone — but the
formula above governs, and the STORES Free fee (5.5% + ¥40 card) stacks in
the customer price build on top until the plan is upgraded. Do not list a
price that leaves shipping or logistics unpaid.
