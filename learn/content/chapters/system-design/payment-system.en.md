---
title: Payment system
slug: payment-system
section: system-design
description: Double-entry ledger lines balance to 0, idempotency keys deduplicate retries, and webhooks confirm PSP settlement.
tags: [ledger, idempotency, webhook]
code: none
---

## Why it matters

If you mark a fee paid the moment you send a charge request, the user gets a receipt before any money moves. If a network retry sends that same request twice without deduplication, the card is charged twice. In a real system, client retries and asynchronous Payment Service Provider (PSP) webhooks can arrive out of order or multiple times on the same attempt. Under a simple lesson model—two transfers of `500` and `200`—four balanced ledger lines (`+500, -500, +200, -200`) sum to `0`, and three requests with idempotency keys `1, 1, 2` produce `2` charges.

## Definition

A payment system separates **internal accounting** from **external card movement**:

- **Double-entry ledger:** Every money movement writes two balanced lines that sum to zero—a debit from the payer/clearing account and a credit to the fee/merchant account (`+500` and `-500`). If the sum across a transaction is not `0`, a line is missing and the book is corrupt.
- **Payment Service Provider (PSP):** The external processor that tokenizes and moves card funds. Our database never stores raw card numbers; it stores our `payment_id` and the PSP's `psp_reference`.
- **Idempotency key:** A client-generated key (UUID) attached to a payment attempt so retries or duplicate webhooks execute at most one charge and return the stored outcome.
- **Webhook & Reconciliation:** Webhooks push asynchronous PSP settlement status to our API. Reconciliation compares our ledger against the PSP's daily settlement file to surface any mismatched rows.

## Example

In a system design interview, walk through **brute**, **better**, and **optimal**:

- **Brute:** Update `orders.status = 'PAID'` synchronously as soon as the client clicks Pay and fire a raw `POST /charges` to the PSP without an idempotency key. If the network times out and the client retries, the user is double-charged and there is no audit trail if the PSP call failed.
- **Better:** Store an idempotency key on the payment record and wait for the PSP response before marking `PAID`. This stops duplicate charges on retries, but a single `status` column still cannot explain partial refunds, chargebacks, or where funds sit in transit, and missed responses leave orders stuck in `PENDING`.
- **Optimal:** Combine an **append-only double-entry ledger** with **idempotent PSP calls**, **HMAC-verified webhooks**, and **daily reconciliation**. Requests transition a payment to `PENDING`, webhooks confirm `CAPTURED` and commit balanced ledger entries, and reconciliation catches any drift between our ledger and the PSP settlement report.

:::diagram
title: Payment flow with idempotency and double-entry ledger
caption: The API validates the idempotency key, writes pending state, calls the PSP, and commits balanced double-entry ledger lines once the verified webhook confirms settlement.
lane: client | payment api | ledger db | psp | webhook worker
:::

Here is the HTTP contract, webhook payload, and double-entry ledger schema:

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

-- Every tx_id must sum to 0 (e.g., +50000 fee_acct, -50000 clearing_acct)
SELECT tx_id, SUM(amount_cents) AS net
FROM ledger_entries
GROUP BY tx_id
HAVING SUM(amount_cents) <> 0;
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Ledger balance check | 2 transfers (`+500, -500`, `+200, -200`) | Sum = `0` (`0` missing lines) |
| Missing credit detection | `-200` line dropped from 2nd transfer | Sum = `+200` (invariant violated) |
| Idempotent charge count | 3 requests with keys `1, 1, 2` | `2` PSP charges (`1` retry deduplicated) |
| Checkout p99 latency | Sync API (`15 ms` DB + `250 ms` PSP) | `~265 ms` to `PENDING`/`CAPTURED` |
| Reconciliation lag | Daily PSP settlement batch at `02:00 UTC` | Max `24 h` to surface orphan rows |

## Dry run

Trace a `$500` (`50000` cents) fee payment where the client times out and retries. First, the client sends `POST /v1/payments` with `Idempotency-Key: key-1`. The Payment API inserts `(key-1, status='PENDING')` in a transaction, forwards the tokenized charge to the PSP, and gets `psp_reference: ch_3P9xK2L`, but the response drops before reaching the client. Two seconds later, the client retries with the same `Idempotency-Key: key-1`. The API sees `key-1` already exists and returns the stored `pay_8812` without calling the PSP again—preventing a second charge. Next, the PSP sends a signed webhook (`payment.captured`) twice due to its own retry policy. The webhook worker verifies the HMAC signature, deduplicates on `(psp_reference, event_id)`, updates `pay_8812` to `CAPTURED`, and inserts two ledger rows: `-50000` on `psp_clearing` and `+50000` on `fee_revenue`, summing to `0`.

## Common mistakes

- Marking an order `PAID` the instant the outbound PSP request is sent, before confirmation arrives.
- Storing raw PAN/CVV card numbers in your own database instead of delegating tokenization to the PSP (PCI-DSS scope violation).
- Generating a new idempotency key on the server during a retry instead of requiring the client to send a stable key per checkout attempt.
- Processing duplicate PSP webhooks without deduplicating on event ID, causing double ledger credits.
- Updating a single `balance` column in place instead of using an immutable, append-only double-entry ledger.

## Summary

- **Double-entry:** Every transfer writes a balanced debit and credit pair (`+500, -500`) that sums to `0`; any non-zero sum signals a missing line.
- **PSP boundary:** Keep raw card data out of your store; persist only your internal `payment_id` and the PSP's `psp_reference`.
- **Idempotency:** Deduplicate both client payment retries and PSP webhook deliveries using stable keys so `keys 1, 1, 2` yield `2` charges.
- **Settlement truth:** Mark a fee paid only when both the PSP capture confirmation and the balanced ledger entries exist.
- **Reconciliation:** Compare your internal ledger against the PSP settlement report regularly to catch orphan or mismatched transactions.

## Practice

1. In a double-entry ledger with entries `+500, -500, +200`, why does the balance check fail if `-200` is missing?

:::answer
The sum of `+500, -500, +200` is `+200`, not `0`. A non-zero sum proves that the offsetting credit/debit leg of the second transfer was never written, leaving the ledger unbalanced.
:::

2. A client sends three payment requests with idempotency keys `k1`, `k1`, and `k2`. How many PSP charges occur and why?

:::answer
Two charges occur. The first `k1` executes the PSP charge and stores the result; the second `k1` hits the idempotency store and returns the cached response without calling the PSP; `k2` is a new key and executes the second charge.
:::

3. Why do we still need daily reconciliation if we already use idempotency keys and webhooks?

:::answer
Webhooks can be delayed, dropped after max retries, or affected by bugs in either system. Daily reconciliation compares our ledger against the PSP's authoritative settlement file to detect any payments that settled at the PSP without matching ledger rows (or vice versa).
:::

## Interview Q&A

:::qa
Why use a double-entry ledger instead of simply updating a user's `balance` column?
---
Updating a single `balance` column overwrites history and makes it impossible to audit how a number was reached or where money is in transit. An append-only double-entry ledger records every debit and credit immutably, enforces the zero-sum invariant per transaction, and cleanly models holds, captures, and refunds.
:::

:::qa
Where should the idempotency key be generated and stored?
---
The client should generate a unique key (such as a UUIDv4) per checkout attempt so retries reuse the exact same key. The server stores the key in a unique-indexed database table (or atomic cache + DB constraint) alongside the request hash and cached response.
:::

:::qa
What happens if a client reuses an idempotency key with a different payment amount?
---
The server should hash the request payload (amount, currency, order ID) and compare it against the stored hash for that idempotency key. If they differ, reject the request with `422 Unprocessable Entity` or `409 Conflict` to prevent accidental misuse.
:::

:::qa
How do you secure PSP webhooks against spoofing and replay attacks?
---
Verify the PSP's cryptographic HMAC signature header against the raw request body using your webhook secret, check that the event timestamp is within a tight tolerance window (such as 5 minutes), and deduplicate on the PSP's unique `event_id`.
:::

:::qa
When is it safe to mark an invoice or fee as `PAID`?
---
Only after the PSP confirms capture (synchronously or via a verified webhook) AND our database has atomically committed the payment status update along with the balanced double-entry ledger lines. Sending the request alone is never proof of payment.
:::

## Problems

Read these official references on idempotency, transactional integrity, and HTTP semantics:

1. [PostgreSQL Transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html)
2. [PostgreSQL Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
3. [AWS Lambda Idempotency](https://docs.aws.amazon.com/powertools/python/latest/utilities/idempotency/)
4. [DynamoDB Transactions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html)
5. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)
6. [Web Crypto HMAC (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/verify)
