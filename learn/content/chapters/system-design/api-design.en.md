---
title: "API design"
slug: api-design
section: system-design
description: "Resource-oriented HTTP contracts: 2xx/4xx/5xx retry semantics, status codes, and client-server trade-offs."
tags: ["api","http","status"]
code: none
---

## Why it matters

Two programs need an agreed-upon contract consisting of a clear resource name and a standard status code, rather than just a pile of arbitrary verbs. The resource name should be a noun while the HTTP method states the action: `GET` reads data, `2xx` indicates the call succeeded, `4xx` signals that the client sent something the server will not accept, and `5xx` tells the caller that the server failed. Clients rely on these status classes to decide whether to retry or stop. Retrying a `400` simply repeats the exact same mistake, whereas retrying a `500` or `503` with a bounded cap and exponential backoff can safely recover from a transient glitch. In production systems, this distinction directly shapes your client SDK's retry policy and limits the blast radius of an outage.

## Definition

An API is the formal contract by which one program requests data or an action from another program.

Resource names should always be nouns, such as `/orders` or `/orders/12`, while the HTTP method specifies the operation. `GET` is strictly for reading and should never charge a card or create a record, because retrying a read must not trigger side effects. `POST` creates a new resource, so repeating a `POST` request without an idempotency key is unsafe—a retry after a network timeout can easily create a duplicate order.

Place the identifier in the path when the URL points to a single resource, such as `/orders/12` or `/orders/12/items`, and leave collection or utility endpoints like `/orders` or `/health` without a synthetic ID. Status codes fall into three clear classes: `2xx` (`200 OK`, `201 Created`) for success, `4xx` (`400 Bad Request`, `404 Not Found`, `429 Too Many Requests`) for client errors or rate limits, and `5xx` (`500 Internal Server Error`, `503 Service Unavailable`) for server failures.

The core requirement is straightforward: the client must be able to distinguish a successful response from its own mistake, and separate its own mistake from a server outage. That clarity prevents retry storms and speeds up debugging.

## Example

Brute means the first naive approach. In a brute design, every endpoint is a verb-based RPC (`/getOrder`, `/chargeOrder`) and every failure is hidden inside `200 OK` with `{ "ok": false, "error": "bad_input" }`. Proxies, CDNs, and client SDKs see `200` and assume success, so monitoring alerts miss failures and client retry logic becomes blind.

Better means an improved step that still leaves a flaw. A better design uses resource nouns (`/orders/12`) and proper status codes (`200`, `201`, `400`, `404`, `500`), yet the client blindly retries every non-200 response or sends `POST /orders` without an `Idempotency-Key`. That wastes capacity retrying `400` errors and creates duplicate orders on network timeouts.

Optimal means a production-ready contract where resource paths, HTTP methods, status classes, and retry rules work together. The architecture diagram below shows the path for `GET` reads and idempotent `POST` writes.

:::diagram
title: API gateway routes reads and idempotent writes
caption: Client sends GET /orders/12 for reads and POST /orders with an Idempotency-Key for writes; gateway enforces status classes and retry safety.
lane: Client SDK | API Gateway | Order Service | Orders DB
:::

Below is a realistic HTTP contract defining headers and status codes for `GET /orders/12`:

```http
GET /orders/12 HTTP/1.1
Host: api.example.com
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: private, max-age=30

{"orderId": "12", "status": "PAID", "totalInr": 499}
```

When a client sends an invalid payload on `POST /orders`, the error contract should be machine-readable:

```json
{
  "error": {
    "code": "INVALID_QUANTITY",
    "message": "quantity must be >= 1",
    "retryable": false,
    "requestId": "req_9f2a1c"
  }
}
```

Now look at the capacity and latency math. Suppose the service handles 2,000 RPS where 5% return `4xx` errors (100 RPS). If a misconfigured client retries each `4xx` 3 times, wasted traffic jumps by 300 RPS.

| Metric | Assumption | Result |
| --- | --- | --- |
| Baseline traffic | 2,000 RPS total (80% GET, 20% POST) | 1,600 GET/s, 400 POST/s |
| Client error rate | 5% of total traffic returns `400`/`404` | 100 failed req/s |
| Misconfigured `4xx` retry | 3 retries per `4xx` | +300 wasted RPS (+15% load) |
| Proper `4xx` no-retry | 0 retries on `400`/`404`, retry only `5xx`/`429` | 0 wasted RPS on bad input |
| Gateway + service p99 | 2 ms gateway + 18 ms service + 8 ms DB | 28 ms total p99 latency |

The trade-off has two sides. Returning a direct `404 Not Found` helps a legitimate client know immediately that an order id does not exist. However, in a public or multi-tenant API, `404` vs `403` can let an attacker enumerate valid IDs. For sensitive resources, many teams fold unauthorized access into `404` so resource existence is not leaked. State both sides clearly in an interview.

## Dry run

A client sends `POST /orders` with `{ "itemId": "sku-9", "qty": 0 }`. The request travels through the API Gateway to the Order Service. Input validation sees `qty < 1`, so without touching the database it returns `400 Bad Request` with `"retryable": false`. The client SDK sees the `4xx` status class and does not retry; wasted retries stay at `0`.

In the next second, a client sends `GET /orders/12`. The Order Service reads the row from the Orders DB and returns `200 OK` with the JSON body. If the DB connection pool saturates for 100 ms and the service returns `503 Service Unavailable` with `Retry-After: 1`, the client sees the `5xx` class, runs a bounded retry with jitter, and succeeds with `200 OK`.

## Common mistakes

- Retrying every `4xx` response. `400` and `404` are client errors; resending the exact same request will be rejected again and wastes CPU.
- Using `GET` to charge a payment or mutate state. Browsers, proxies, and link prefetchers can repeat `GET` requests automatically, causing double charges.
- Hiding every failure inside `200 OK` with a JSON `"error"` field. That breaks HTTP metrics, alerting SLOs, and CDN caching rules.
- Putting verbs in the URL path (`/createOrder`, `/deleteOrderById`) when the HTTP method (`POST`, `DELETE`) and noun (`/orders`, `/orders/12`) already state the action.

## Summary

- **Noun + Method.** Name resources as nouns (`/orders/12`) and express actions with HTTP methods (`GET`, `POST`, `DELETE`) instead of repeating verbs in paths.
- **Status classes.** `2xx` is success, `4xx` is a client error (do not retry except `429`), and `5xx` is a server failure (bounded retry with backoff).
- **Safe vs unsafe.** `GET` must be read-only and idempotent; `POST` creates new work and needs an `Idempotency-Key` for safe retries.
- **Machine-readable errors.** Include a stable error `code`, `requestId`, and `retryable` flag in `4xx`/`5xx` bodies so clients do not parse prose strings.
- **404 vs enumeration.** A direct `404` aids debugging, while multi-tenant APIs often return `404` for unauthorized IDs to prevent ID enumeration.

The next chapter shows how to make `POST` retries safe with idempotency keys so network timeouts do not create duplicate work.

## Practice

1. If an API returns `400 Bad Request` when a client sends `qty: -5`, what should the client SDK do?

:::answer
The client SDK should not retry. `400` is a `4xx` client error; resending the same payload will be rejected again. Surface the error to the caller and fix the input.
:::

2. Why does retry behavior differ between `GET /orders/12` and `POST /orders`?

:::answer
`GET /orders/12` is read-only and safe, so retrying on a timeout does not mutate server state. `POST /orders` creates a new order; retrying it without an `Idempotency-Key` can create duplicate orders.
:::

3. At 2,000 RPS, if 5% of requests return `400` and the client retries each `400` 3 times, how much extra traffic is generated?

:::answer
5% of 2,000 is 100 failed requests/s. Retrying each 3 times generates 300 extra requests/s, pushing total traffic to 2,300 RPS (+15% wasted load).
:::

4. In a multi-tenant system, why might requesting another user's `/orders/99` return `404` instead of `403`?

:::answer
Returning `403 Forbidden` confirms to an attacker that order `99` exists. Returning `404 Not Found` makes missing and unauthorized resources look identical, preventing ID enumeration.
:::

## Interview Q&A

:::qa
Why should resources be nouns rather than verbs?
---
The URL identifies the resource, and the HTTP method specifies the operation. `GET /orders/12` and `DELETE /orders/12` express distinct actions cleanly on one path. Putting verbs in paths leads to inconsistent endpoints like `/getOrder` or `/fetchOrderDetails` and breaks standard HTTP semantics.
:::

:::qa
What should the retry policy be for 400, 404, 429, and 503?
---
Never blindly retry `400` or `404`, because the request itself is invalid or targets a missing resource. `429 Too Many Requests` and `503 Service Unavailable` are transient: retry them using `Retry-After` or exponential backoff with jitter and a strict max-attempt cap (such as 2–3 attempts).
:::

:::qa
What is the downside of returning 200 OK with a JSON error field for failures?
---
Load balancers, API gateways, and monitoring dashboards rely on HTTP status codes for alerting and error-rate SLOs. Returning `200` hides `5xx` outages from dashboards, can cause CDNs to cache error payloads, and forces every client to parse response bodies to detect failures.
:::

:::qa
Why should GET never mutate server state?
---
By HTTP specification, `GET` is a safe read method. Browsers, crawlers, link prefetchers, and reverse proxies may replay `GET` URLs without user confirmation. If `GET /orders/12/cancel` mutates state, a prefetch or crawler can accidentally cancel an order.
:::

:::qa
What are the common approaches to API versioning and their trade-offs?
---
The three main approaches are URI path (`/v1/orders`), HTTP header (`Accept: application/vnd.api+json;version=1`), and query parameter (`?version=1`). Path versioning is the easiest to route, cache, and debug in browsers, while header versioning keeps URLs clean at the cost of harder manual testing.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis docs behind this course.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
