---
title: Ticket booking
slug: ticket-booking
section: system-design
description: "A 120-second TTL hold locks 1 seat for the first buyer (1) and rejects the second (0); payment finalizes the seat, while expiry or failure releases it."
tags: [tickets, lock, hold]
code: none
---

## Why it matters

If two fans try to buy the last concert or train seat at the exact same second without an exclusive **hold** before checkout, both see the seat as free, both pay, and the system double-sells `1` seat to `2` buyers. Conversely, a lock without an expiration time permanently strands inventory whenever a buyer abandons their cart. Under this lesson's baseline—`1` remaining seat with a `120`-second hold (`2` minutes, not `120` milliseconds)—the first buyer acquires the seat (`1`), the second buyer gets `0`, and payment finalizes the booking while expiry or payment failure returns the seat to available inventory.

## Definition

Ticket booking separates **temporary seat reservation** from **final payment settlement**:

- **Seat hold (TTL lock):** A time-bounded lock (`120 s` here) that reserves a specific `seat_id` for `buyer_id` while they enter card details.
- **Exclusive allocation:** With `1` seat left and `2` concurrent buyers, an atomic conditional update or Redis `SET NX EX 120` gives `1` seat to the first buyer and `0` to the second. (If `2` seats existed, the second buyer could acquire the other seat.)
- **Confirm vs. release:** Payment confirmation transitions the seat from `HELD` to `BOOKED`; payment failure or TTL expiration at `120 s` automatically returns the seat to `AVAILABLE`.

## Example

In an interview, walk through **brute**, **better**, and **optimal**:

- **Brute:** Show the seat map as `AVAILABLE`, send the user straight to the payment gateway, and mark `BOOKED` after payment succeeds. Under flash-sale concurrency, `10` buyers pay for the same seat before the first webhook returns, causing double-selling and angry refunds.
- **Better:** Acquire a permanent database row lock (`status = 'HELD'`) on checkout without an expiry timestamp. Double-selling stops, but anyone who closes their browser tab leaves that seat locked forever—requiring manual cleanup jobs.
- **Optimal:** Place an **atomic expiring hold** (`SET hold:seat:A12 buyer_1 NX EX 120` in Redis, or `UPDATE seats SET status='HELD', hold_expires_at=now() + interval '120 seconds' WHERE seat_id='A12' AND (status='AVAILABLE' OR hold_expires_at < now()) RETURNING *` in PostgreSQL), then transition `HELD -> BOOKED` atomically on payment confirmation (matching `hold_token` and checking expiry).

:::diagram
title: Atomic 120-second seat hold before payment confirmation
caption: Buyer 1 acquires the 120-second atomic seat lock and proceeds to payment, while Buyer 2 receives 0 (409 Conflict). Payment success marks the seat BOOKED; expiry or failure releases it.
lane: buyers (1 & 2) | seat lock (120s ttl) | payment desk | inventory db
:::

Here is the HTTP seat-hold contract, PostgreSQL atomic hold/confirm SQL, and JSON response:

```http
POST /v1/shows/sh_901/holds HTTP/1.1
Host: tickets.example.com
Content-Type: application/json

{
  "seat_id": "A12",
  "buyer_id": "usr_101",
  "ttl_seconds": 120
}
```

```json
{
  "hold_id": "hold_77c1",
  "seat_id": "A12",
  "status": "HELD",
  "expires_in_sec": 120
}
```

```sql illustrative
-- Atomic 120-second hold: succeeds for 1 buyer even if an earlier hold expired
UPDATE seats
SET status = 'HELD',
    held_by = 'usr_101',
    hold_expires_at = now() + interval '120 seconds'
WHERE show_id = 'sh_901'
  AND seat_id = 'A12'
  AND (status = 'AVAILABLE' OR (status = 'HELD' AND hold_expires_at < now()))
RETURNING seat_id, hold_expires_at;
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Hold duration | `120` seconds (`2` min checkout window) | Auto-releases at `t + 120 s` if unpaid |
| Competing buyers (1 seat) | `1` seat left, `2` concurrent buyers | Buyer 1 gets `1` (`HELD`), Buyer 2 gets `0` (`409`) |
| Competing buyers (2 seats) | `2` seats left, `2` concurrent buyers | Buyer 1 gets `1`, Buyer 2 gets `1` |
| Flash-sale hot row contention | `10,000` req/s on `1` seat row in Postgres | Redis `SET NX EX 120` absorbs contention in `< 1 ms` |
| Orphaned cart recovery | `15%` checkout abandonment rate | `100%` of abandoned seats freed in `<= 120 s` |

## Dry run

Trace two buyers (`usr_101` and `usr_102`) clicking "Book Seat A12" at the exact same millisecond when `seats = 1`. Both requests hit the Booking API. The API executes the atomic conditional `UPDATE` (or Redis `SET hold:sh_901:A12 usr_101 NX EX 120`). Because the operation is serialized by the row lock or Redis single-threaded loop, `usr_101` wins first: `seats` drops from `1` to `0`, `status` becomes `HELD` with `hold_expires_at = now() + 120 s`, and `usr_101` receives `201 Created` (`1` seat held) to enter payment details. Milliseconds later, `usr_102`'s conditional write matches `0` rows (or `SET NX` returns `nil`), so `usr_102` receives `409 Conflict` (`0` seats) and is prompted to pick another seat. If `usr_101`'s card declines or `120` seconds elapse without payment, the hold expires and `A12` becomes `AVAILABLE` again.

## Common mistakes

- Checking `SELECT status FROM seats` in application code and then issuing a separate `UPDATE`, allowing two buyers to both read `AVAILABLE` and double-sell the seat.
- Confusing `120` seconds (`2` minutes) with `120` milliseconds, which would expire before a human even types their name.
- Creating a seat hold without a TTL (`hold_expires_at`), permanently locking seats when users close their browser.
- Finalizing a booking on payment webhook without verifying that the buyer's `hold_id` is still active and has not already expired and been sold to someone else.
- Assuming `0` for the second buyer also applies when `2` seats are available; each available seat can satisfy one buyer.

## Summary

- **Hold before pay:** Acquire an atomic `120`-second hold on the seat before sending the buyer to payment, never after.
- **Exclusive lock:** With `1` seat and `2` competing buyers, an atomic conditional lock grants `1` to the winner and `0` (`409 Conflict`) to the second buyer.
- **Mandatory expiry:** Every hold needs a TTL (`120 s`) so abandoned checkouts or failed payments automatically return inventory.
- **Verify on confirm:** When payment succeeds, atomically verify `held_by = buyer_id AND hold_expires_at >= now()` before setting `status = 'BOOKED'`.
- **Contention scaling:** For massive flash sales, terminate lock contention in Redis (`SET NX EX 120`) or queue-backed virtual waiting rooms before hitting PostgreSQL.

## Practice

1. If `2` seats remain (`A12` and `A13`) and `2` buyers request seats concurrently, what do the first and second buyers receive?

:::answer
Both buyers receive `1` seat each (assuming they target different seats or the allocator assigns the next `AVAILABLE` seat atomically). The `0` result only happens when `1` seat remains and both compete for that same seat.
:::

2. What goes wrong if `usr_101`'s `120`-second hold expires at `t = 121 s`, `usr_102` grabs the seat at `t = 122 s`, and `usr_101`'s slow payment webhook arrives at `t = 125 s`?

:::answer
If the confirm query does not re-check `held_by = 'usr_101' AND hold_expires_at >= now()`, it would overwrite `usr_102`'s valid hold and double-sell the seat. The confirm step must fail if the hold expired and trigger an automatic refund for `usr_101`.
:::

3. Why is `SELECT status ...` followed by `UPDATE seats SET status = 'HELD'` unsafe?

:::answer
Between the `SELECT` and the `UPDATE`, a second concurrent request can read the same `AVAILABLE` status and also execute the `UPDATE`, causing both buyers to believe they hold the seat. A single atomic `UPDATE ... WHERE status = 'AVAILABLE' RETURNING *` or Redis `SET NX` eliminates the race.
:::

## Interview Q&A

:::qa
Why must the seat hold happen before payment rather than after?
---
Payment processing takes seconds and can involve user 3DS challenges. Without locking the seat first, multiple concurrent buyers would all pass availability checks, charge their cards, and force the system to refund everyone except one—damaging trust and incurring PSP fees.
:::

:::qa
How do you prevent abandoned checkouts from locking seats forever?
---
Attach a strict TTL (`120` seconds) to every hold. In Redis, `EX 120` deletes the lock automatically; in PostgreSQL, include `(status = 'AVAILABLE' OR (status = 'HELD' AND hold_expires_at < now()))` in the atomic acquire query so expired holds are immediately reclaimable.
:::

:::qa
How do you handle a late payment confirmation after the 120-second hold has already expired?
---
When the payment webhook arrives, run an atomic confirm (`UPDATE seats SET status = 'BOOKED' WHERE seat_id = $1 AND held_by = $2 AND hold_expires_at >= now()`). If `0` rows update, the hold expired and may belong to someone else, so issue an automatic refund to the late buyer.
:::

:::qa
How can you handle 100,000 fans competing for 500 concert seats without crashing PostgreSQL?
---
Put a virtual waiting room / queue in front of checkout to smooth traffic, cache the seat map read path in Redis/CDN, and run atomic `SET NX EX 120` seat holds in Redis (or partitioned inventory shards) so hot-row lock contention does not stall the relational database.
:::

:::qa
What HTTP status code should the second buyer receive when a seat is already held?
---
Return `409 Conflict` with a clear message that the seat is temporarily held by another buyer, along with a refreshed list of nearby available seats so the client UI can recover smoothly.
:::

## Problems

Read these official references on conditional locks, transaction isolation, and HTTP conflict semantics:

1. [Redis Distributed Locks (SET NX)](https://redis.io/docs/latest/develop/use/patterns/distributed-locks/)
2. [PostgreSQL Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
3. [PostgreSQL UPDATE RETURNING](https://www.postgresql.org/docs/current/dml-returning.html)
4. [DynamoDB Conditional Writes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithItems.html#WorkingWithItems.ConditionalUpdate)
5. [HTTP 409 Conflict (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/409)
6. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)
