---
id: minipay-payments
title: MiniPay purchases and recovery
description: Checking payment availability, reading receipts and recovering paid access without duplicate payments.
language: en
product: reflexus
audience: both
reviewed: 2026-12-17
sources: ["reflexus-site","minipay-faq","minipay-security","daily-bread-app","kids-app","akiba-app","flare-app","relationship-app","academy-app"]
tags: ["payment","usdt","celo","pending","restore","receipt","duplicate"]
---

# MiniPay purchases and recovery

## Before you pay

Open the official app in MiniPay. Review the plan, amount, asset and duration in the app, and any network fee shown by the wallet. Confirm the payment yourself in MiniPay. Use that app’s checkout and keep the receipt. Each app or Academy session has its own eligibility and payment flow.

Daily Bread and Edu Kids use verified receipt-based 30-day passes. Akiba keeps its pass state on the device in the checked build. FLARE and Two Hands have deployment-specific checkout requirements. Academy uses a session payment and an exam-attempt credit. Refer to the specific [app guide](../overview/reflexus.md#official-app-links) before quoting a price or promising recovery.

## Pending failed or duplicate payment

- If the original transaction is pending, check MiniPay activity and the app’s payment status. Keep the original hash. Wait for the existing transaction’s result before retrying.
- If MiniPay shows a successful payment but the app is locked, reopen the same app and wallet. Use **Check payment** or **Restore payment** if that app offers it. Restore is a receipt-verification action.
- If a payment appears failed, check MiniPay for any confirmed transfer before trying again. For an unclear, duplicated or misdirected payment, contact [Reflexus Support](https://reflexus.net/support) with the app and transaction hash. Support must review the case before giving a refund or recovery outcome.

A transaction hash identifies a transaction. A confirmed Celo transaction can remain visible on the public chain. Keep recovery phrases, keys, PINs and verification codes private. [MiniPay security guidance](https://minipay.to/blog/how-secure-is-minipay)

## Restore by app

| App | Where to start with missing paid access |
| --- | --- |
| Daily Bread | Settings → Premium → Check payment or Restore payment with the original paying wallet and hash. |
| Edu Kids | Premium → grown-up check → Check payment or Restore payment, with the original paying wallet. |
| Akiba | Open the original device and browser profile. Use Settings to check the pass and contact support with the original hash if needed. |
| FLARE | Check the Premium status on the original device. An unset receiver means the checkout is unavailable in that build. |
| Two Hands | Check Me and Plans with the paying wallet. For Family access, check the invite or linked-partner state separately. |
| Celo Academy | Return to the same certificate session and browser profile. Where offered, use Check payment for the original checkout. |

## Wallet support and Reflexus support

Use the app’s [Reflexus support topic](https://reflexus.net/support) for paid access, session or app behavior. Use [MiniPay help](https://minipay.to/faq) for wallet access, backup, transactions outside the app or account issues. Share the transaction hash privately when a case needs review. The [Reflexus Terms](https://reflexus.net/terms/) govern Reflexus services.
