---
title: "Idempotency"
slug: idempotency
section: system-design
description: "The same key charges 140, and the same amounts with no key charge 240."
tags: ["idempotency","retry","key"]
code: none
---

## Why it matters

A network timeout never tells the client whether the server actually charged the card or dropped the request beforehand. Naturally, the client retries, and if the server blindly processes the retry, the user pays twice for a single timeout. In this lesson, we trace three incoming amounts — 100, 100, and 40: without deduplication memory they sum to 240, whereas with an idempotency key the second 100 is skipped and the total stays 140. In production, this shows up on every payment retry: a safe handler remembers past keys, while a naive one adds every incoming amount.

## Definition

**Idempotency** means that sending the exact same request multiple times produces the same server-side effect as sending it once.

To make an endpoint idempotent, the client sends a unique key that the server stores alongside the result of the first attempt. When a retry arrives with the same key, the server returns the stored response instead of running the business logic again. Using a key set where `set.add` returns `true` only on the first insert, `k1` adds 100, the duplicate `k1` adds nothing, and `k2` adds 40 — leaving the total at 140. Without that key check, all three requests are processed (`100 + 100 + 40 = 240`).

In HTTP, `PUT` and `DELETE` are inherently idempotent because repeating them leaves the resource in the same state, whereas `POST` is not idempotent unless you attach a server-stored idempotency key. That key must remain stored at least as long as the client can retry — expiring it after one second turns a late retry into a double charge. Be sure to store the full response payload rather than just a boolean flag so retries can return the exact same status code and body.

The requirement is straightforward: one user action must charge at most once, even when a timeout triggers retries. Using our baseline inputs (amounts `100, 100, 40` with keys `k1, k1, k2`), removing the key check immediately shifts the total from 140 to 240.

## Example

Brute means the first simple try. Here the brute try is a charge on every retry. You hope a timeout means the first try failed. That hope can be wrong. The three amounts become 240.

Better means a step that improves the try and still leaves a problem. The better step stores the key. It still runs the charge on the second call. Or it forgets the key before the retries end. Or it returns a different body for the same key.

Optimal means the way you can recompute from the lesson numbers. The optimal step pairs the diagram with an HTTP request contract, a SQL storage schema, and a trade-off math table showing why the total stays 140.

:::diagram
title: Key K twice, one charge
caption: The same idempotency key is sent twice. The charge happens once. The second call returns the stored result.
lane: POST pay key K | charge once | 200
lane: same POST key K | no second charge | 200 same result
:::

The client sends the same `Idempotency-Key` header on every retry:

```http
POST /v1/payments HTTP/1.1
Host: api.example.com
Idempotency-Key: k1
Content-Type: application/json

{"order_id": "ord_901", "amount": 100, "currency": "INR"}
```

The server stores the key and response atomically in a lookup table:

```sql illustrative
CREATE TABLE idempotency_keys (
  idem_key        TEXT PRIMARY KEY,
  request_hash    TEXT NOT NULL,
  status_code     INT NOT NULL,
  response_body   JSONB NOT NULL,
  expires_at      TIMESTAMPTZ NOT NULL
);
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Total with key | Keys k1, k1, k2; amounts 100, 100, 40 | 140 (second k1 skipped) |
| Total without key | 3 calls; amounts 100, 100, 40 | 240 (double charge on retry) |
| Key TTL window | Client max retry window = 24 h | >= 24 h retention |
| Storage per key | 512 B (key + hash + JSON body) | 512 MB per 1M keys |

The arithmetic with the key store is direct. The first k1 is new. Add 100. The total is 100. The second k1 is already in `idempotency_keys`. Add 0 and return the stored 200 body. The total stays 100. k2 is new. Add 40. The total is 140. The second 100 is not added because the key is the same.

The arithmetic without a key adds every amount. Start at 100. Then 200. Then 240. The middle 200 is the line after the second 100 has been added. There was no key, so the retry became a real second charge.

Read the diagram. The first lane is POST pay with key K. The charge happens once. The answer is 200. The second lane is the same POST, the same key K. There is no second charge. The answer is 200 again, the same result. The two lanes do different work. The first one charges. The second one returns the memory.

The trade-off has two sides. You store keys. That takes space. That takes a lookup. The gain is that a double charge stops. 140 stays instead of 240. If you store only a boolean, the second call cannot show the same body. Keep the stored response too.

Say the design in this order. The requirement comes first. One action, one charge. A retry stays safe. Then the assumptions. Amounts 100, 100, and 40. Keys k1, k1, and k2. Then the print. 140 is with the key. 240 is without the key. Then the diagram. Put a finger on the first lane and say the charge happened once. Put a finger on the second lane and say the result is the same.

If the listener changes the second amount, do not keep the old 140. Add again. Remove the key and 240 comes back. A person who memorizes 7, or 75, or 140, without the inputs, misses as soon as an assumption moves. 140 is right here because the second 100 is skipped and 40 is added. A person who can recompute has understood the chapter.

Write the unit beside the print. 140 and 240 are a charge in the unit of the amounts. They are not a count of machines. They are not milliseconds. A vendor name does not make the number more real.

This simplified model contrasts 140 against 240 rather than simulating a full payment cluster.

## Dry run

See k1. Add 100. Remember k1. The total is 100. See k1 again. Add 0. The total stays 100. See k2. Add 40. The total is 140. Print 140. With no memory, start at 100. Then 200. Then 240. Print 240 on the second program. The middle 200 is the moment after the second 100 has been added. Read the print again. Match each digit to this walk. Look at the diagram after both 140 and 240 match.

## Common mistakes

- Storing the key and still running the charge on the second call. Memory works only when the second call does not do the work.
- Forgetting the key before the client finishes retrying. A key forgotten after one second becomes a second charge.
- Calling POST idempotent because one lucky retry did not double charge. Without a stored key, POST makes new work.
- Returning a different body for the same key. The client cannot tell which result is the real one. Store the first body.

## Summary

- Sending the same request twice does the same thing as sending it once. The key makes a repeated request return the first result.
- Keys k1, k1, k2 and amounts 100, 100, 40 make the program print 140. The second 100 is not added.
- The same amounts with no key print 240. The middle line is 200, after the second 100 has been added.
- POST is not idempotent until the server remembers the key. PUT and DELETE stay in the same state when repeated.
- Keep the key, and the stored response, for as long as retries can arrive. A key forgotten at one second is a second charge.

The next piece of arithmetic is status codes and the id in a path, once you have read API design. A retry still needs the same key.

## Practice

1. What is the total charge with the idempotency key store?

:::answer
140. The second k1 does not add its 100. k2 adds 40. 100 plus 40 is 140. The second 100 is skipped because the key is already stored.
:::

2. What do the same calls charge without an idempotency key?

:::answer
240. Every amount is added, including the repeated 100. 100 plus 100 plus 40 is 240. The total passes through 200, and then 40 is added.
:::

3. What should the second call return?

:::answer
The stored result of the first call, not a new charge and not a different body. The client should see the same 200 and the same body that the first success returned.
:::

## Interview Q&A

:::qa
Why does a timeout force this design?
---
The client does not know whether the server finished. It retries. Without memory the server can charge twice for one try. In this lesson that mistake prints 240. With memory the total stays 140.
:::

:::qa
Why is the total 140, and not 200?
---
The two amounts of 100 share k1. Only the first add counts. The middle line is 100, not 200, because the second 100 is skipped. 100 plus 40 from the new key is 140. 200 appears when there is no key and the second 100 is added.
:::

:::qa
How is PUT different from POST here?
---
Repeating PUT on the same URL leaves the resource in the state that was meant. Repeating DELETE also leaves the same state. POST makes new work until a key says otherwise. Do not call POST idempotent when there is no key.
:::

:::qa
How long do you keep the key?
---
At least as long as the client can retry. A key that expires inside the retry window becomes a second charge. A key forgotten after one second is the danger in this lesson. Keep the response body for that same time.
:::

:::qa
What do you store besides the key?
---
The response you already returned. The retry should look like the first success, body included. A boolean alone does not tell the client which body was the real one. The diagram shows the same 200 and the same result on the second lane.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis pages behind this course.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
