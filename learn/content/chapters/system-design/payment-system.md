---
title: Payment system
slug: payment-system
section: system-design
description: Double-entry ledger ki lines 0 pe balance hoti hain, idempotency keys retries rokti hain, aur webhooks PSP settlement confirm karte hain.
tags: [ledger, idempotency, webhook]
code: none
---

## Why it matters

Request bhejte hi agar aap fee ko paid likh doge, to user ko bina paisa kate receipt mil jaayegi. Agar network retry wahi request do baar bhej de aur deduplication na ho, to card do baar charge ho jaata hai. Asli system mein client retries aur asynchronous Payment Service Provider (PSP) webhooks ek hi koshish par do baar ya aage-peeche aa sakte hain. Is lesson ke model mein—`500` aur `200` ke do transfers—chaar balanced ledger lines (`+500, -500, +200, -200`) ka yog `0` hota hai, aur idempotency keys `1, 1, 2` se `2` charges bante hain.

## Definition

Payment system **andar ki accounting** aur **bahar ke card movement** ko alag rakhta hai:

- **Double-entry ledger:** Har paise ki movement do balanced lines likhti hai jinka yog zero hota hai—ek debit payer/clearing account se aur ek credit fee/merchant account mein (`+500` aur `-500`). Agar kisi transaction ka yog `0` nahi hai, to ek line gayab hai aur bahi galat hai.
- **Payment Service Provider (PSP):** Bahar ki woh service jo card tokenize karke paisa chalati hai. Hamara database kabhi raw card number store nahi karta; hum sirf apna `payment_id` aur PSP ka `psp_reference` rakhte hain.
- **Idempotency key:** Client ki taraf se banayi gayi unique key (UUID) jo har payment attempt pe lagti hai taaki retries ya duplicate webhooks sirf ek hi baar charge karein aur wahi nateeja wapas dein.
- **Webhook & Reconciliation:** Webhooks PSP ka settlement status hamari API ko bhejte hain. Reconciliation hamari ledger ko PSP ki daily settlement file se mila kar alag rows dikhati hai.

## Example

System design interview mein **brute**, **better**, aur **optimal** ke order mein samjhao:

- **Brute:** User ke Pay dabate hi `orders.status = 'PAID'` update kar dena aur bina idempotency key ke PSP ko `POST /charges` bhej dena. Network timeout par client retry karega to user do baar charge hoga aur failure ka koi audit trail nahi rahega.
- **Better:** Payment record pe idempotency key store karo aur `PAID` likhne se pehle PSP ke jawab ka wait karo. Isse retry pe double charge rukta hai, par ek akela `status` column partial refunds ya chargebacks nahi samjha sakta, aur chhoote hue responses orders ko `PENDING` mein atka dete hain.
- **Optimal:** **Append-only double-entry ledger** ko **idempotent PSP calls**, **HMAC-verified webhooks**, aur **daily reconciliation** ke saath jodo. Request payment ko `PENDING` rakhti hai, webhook `CAPTURED` confirm karke balanced ledger entries commit karta hai, aur reconciliation kisi bhi mismatch ko pakadti hai.

:::diagram
title: Idempotency aur double-entry ledger ke saath payment flow
caption: API idempotency key check karti hai, pending state likhti hai, PSP ko call karti hai, aur verified webhook ke baad balanced double-entry ledger lines commit karti hai.
lane: client | payment api | ledger db | psp | webhook worker
:::

Yahan HTTP contract, response, aur double-entry ledger schema hai:

```http
POST /v1/payments HTTP/1.1
Host: api.example.com
Idempotency-Key: 9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d
Content-Type: application/json

{
  "order_id": "ord_4021",
  "amount_cents": 50000,
  "currency": "INR",
  "payment_method_token": "pm_tok_visa_4242"
}
```

```json
{
  "payment_id": "pay_8812",
  "status": "PENDING",
  "psp_reference": "ch_3P9xK2L",
  "idempotency_key": "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d"
}
```

```sql illustrative
CREATE TABLE ledger_entries (
  entry_id      BIGSERIAL PRIMARY KEY,
  tx_id         UUID NOT NULL,
  account_id    TEXT NOT NULL,
  amount_cents  BIGINT NOT NULL, -- positive = credit, negative = debit
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Har tx_id ka yog 0 hona chahiye (jaise +50000 fee_acct, -50000 clearing_acct)
SELECT tx_id, SUM(amount_cents) AS net
FROM ledger_entries
GROUP BY tx_id
HAVING SUM(amount_cents) <> 0;
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Ledger balance check | 2 transfers (`+500, -500`, `+200, -200`) | Yog = `0` (`0` gayab lines) |
| Missing credit detection | Doosre transfer se `-200` line gayab | Yog = `+200` (invariant toota) |
| Idempotent charge count | Keys `1, 1, 2` ke saath 3 requests | `2` PSP charges (`1` retry ruka) |
| Checkout p99 latency | Sync API (`15 ms` DB + `250 ms` PSP) | `~265 ms` `PENDING`/`CAPTURED` tak |
| Reconciliation lag | Roz `02:00 UTC` pe PSP settlement batch | Orphan rows pakadne mein max `24 h` |

## Dry run

Ek `$500` (`50000` cents) fee payment trace karo jahan client timeout hokar retry karta hai. Pehle client `Idempotency-Key: key-1` ke saath `POST /v1/payments` bhejta hai. Payment API transaction mein `(key-1, status='PENDING')` insert karti hai, tokenized charge PSP ko bhejti hai, aur `psp_reference: ch_3P9xK2L` paati hai, par response client tak pahunchne se pehle toot jaata hai. Do second baad client wahi `Idempotency-Key: key-1` ke saath retry karta hai. API dekhti hai ki `key-1` pehle se maujood hai, isliye PSP ko dobara call kiye bina stored `pay_8812` wapas de deti hai—double charge ruk gaya. Phir PSP apni retry policy ke kaaran signed webhook (`payment.captured`) do baar bhejta hai. Webhook worker HMAC signature verify karta hai, `(psp_reference, event_id)` pe deduplicate karta hai, `pay_8812` ko `CAPTURED` update karta hai, aur do ledger rows daalta hai: `psp_clearing` pe `-50000` aur `fee_revenue` pe `+50000`, jinka yog `0` hai.

## Common mistakes

- Outbound PSP request bhejte hi order ko `PAID` likh dena, confirmation aane se pehle.
- Apne database mein raw PAN/CVV card numbers rakhna, jabki tokenization PSP ko deni chahiye.
- Retry pe server se nayi idempotency key banana, jabki client ko har checkout attempt pe wahi stable key bhejni chahiye.
- Duplicate PSP webhooks ko `event_id` pe deduplicate kiye bina process karna, jisse ledger mein double credit ho jaata hai.
- Immutable append-only double-entry ledger ke bajaye ek hi `balance` column ko jagah pe update karte rehna.

## Summary

- **Double-entry:** Har transfer ek balanced debit aur credit pair (`+500, -500`) likhta hai jinka yog `0` hota hai; non-zero yog matlab line gayab hai.
- **PSP boundary:** Raw card data apne store se bahar rakho; sirf apna `payment_id` aur PSP ka `psp_reference` save karo.
- **Idempotency:** Client retries aur PSP webhooks dono ko stable keys se deduplicate karo taaki `keys 1, 1, 2` se sirf `2` charges banein.
- **Settlement truth:** Fee ko `PAID` tabhi likho jab PSP capture confirmation aur balanced ledger entries dono maujood hon.
- **Reconciliation:** Apni ledger ko roz PSP settlement report se milao taaki koi bhi orphan ya mismatched transaction pakda ja sake.

## Practice

1. Agar double-entry ledger mein `+500, -500, +200` entries hain aur `-200` gayab hai, to balance check fail kyun hota hai?

:::answer
`+500, -500, +200` ka yog `+200` hai, `0` nahi. Non-zero yog saabit karta hai ki doosre transfer ka ulta credit/debit leg kabhi likha hi nahi gaya, jisse ledger unbalanced ho gayi.
:::

2. Ek client idempotency keys `k1`, `k1`, aur `k2` ke saath teen payment requests bhejta hai. Kitne PSP charges honge aur kyun?

:::answer
Do charges honge. Pehla `k1` PSP charge chalata hai aur result store karta hai; doosra `k1` idempotency store se cached response lautata hai bina PSP ko call kiye; `k2` nayi key hai isliye doosra charge chalati hai.
:::

3. Jab humne idempotency keys aur webhooks laga liye hain, to daily reconciliation ki zaroorat phir bhi kyun hai?

:::answer
Webhooks delay ho sakte hain, max retries ke baad drop ho sakte hain, ya kisi bug se miss ho sakte hain. Daily reconciliation hamari ledger ko PSP ki authoritative settlement file se mila kar woh payments dikhati hai jo ek taraf settle hue aur doosri taraf nahi.
:::

## Interview Q&A

:::qa
User ka `balance` column seedha update karne ke bajaye double-entry ledger kyun use karte hain?
---
Ek `balance` column update karne se purani history mit jaati hai aur yeh audit karna namumkin hota hai ki paisa kahan se aaya ya kahan atka hai. Append-only double-entry ledger har debit aur credit ko immutably likhta hai, har transaction pe zero-sum invariant lagata hai, aur holds, captures, aur refunds ko saaf dikhata hai.
:::

:::qa
Idempotency key kahan generate aur store honi chahiye?
---
Client ko har checkout attempt ke liye ek unique key (jaise UUIDv4) banani chahiye taaki retries bilkul wahi key dobara bhejein. Server us key ko ek unique-indexed database table (ya atomic cache + DB constraint) mein request hash aur cached response ke saath store karta hai.
:::

:::qa
Agar client ek hi idempotency key ke saath alag payment amount bhej de to kya hoga?
---
Server ko request payload (amount, currency, order ID) ka hash bana kar us key ke stored hash se milana chahiye. Agar dono alag hon, to galti rokne ke liye request ko `422 Unprocessable Entity` ya `409 Conflict` se reject karo.
:::

:::qa
PSP webhooks ko spoofing aur replay attacks se kaise bachate hain?
---
Webhook secret se raw request body par PSP ka cryptographic HMAC signature header verify karo, check karo ki event timestamp ek chhoti window (jaise 5 minute) ke andar ho, aur PSP ke unique `event_id` par deduplicate karo.
:::

:::qa
Invoice ya fee ko `PAID` likhna kab safe hota hai?
---
Sirf tab jab PSP capture confirm kar de (synchronously ya verified webhook se) AUR hamara database atomically payment status ke saath balanced double-entry ledger lines commit kar de. Sirf request bhej dena kabhi payment ka saboot nahi hai.
:::

## Problems

Idempotency, transactional integrity, aur HTTP semantics par yeh official references padho:

1. [PostgreSQL Transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)
2. [PostgreSQL Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
3. [AWS Lambda Idempotency](https://docs.aws.amazon.com/powertools/python/latest/utilities/idempotency/)
4. [DynamoDB Transactions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html)
5. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)
6. [Web Crypto HMAC (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/verify)
