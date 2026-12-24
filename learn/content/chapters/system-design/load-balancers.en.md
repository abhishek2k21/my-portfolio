---
title: "Load balancers"
slug: load-balancers
section: system-design
description: "Ten requests across three servers print 4 3 3. The quietest server is index 1."
tags: ["load-balancer","round-robin","health-check"]
code: none
---

## Why it matters

Adding more backend servers accomplishes very little if every caller hardcodes a single machine's address. A **load balancer** acts as a single front door that distributes incoming requests across a pool of servers and automatically stops routing traffic to any machine that fails its health check. With **round robin**, requests rotate evenly (`i % 3`), whereas **least connections** inspects active in-flight work so an idle machine with zero open jobs takes the next request even if round robin would have skipped it. In production, clients connect to one stable endpoint while unhealthy instances seamlessly enter and leave the pool.

## Definition

A **load balancer** is a front-door reverse proxy that spreads incoming traffic across a backend **pool** of machines, using periodic **health checks** to evict unresponsive servers before routing runs — because sending requests to a dead machine defeats the purpose of the front door.

With 10 requests distributed across 3 servers via round robin (`counts[i % 3]` for requests `0..9`), the split comes out to `4, 3, 3`: server `0` gets one extra request because indexes `0, 3, 6, 9` land on it. With least connections scanning open job counts `[2, 0, 1]`, the balancer picks index `1` because it has the fewest active jobs.

At **Layer 4 (L4)**, a balancer routes based on TCP/UDP connection addresses and ports, whereas at **Layer 7 (L7)** it inspects the HTTP path (for example, routing `/health` differently). **Sticky sessions** pin a caller to one backend machine, which helps when session state lives only in local memory, though it makes draining or removing a machine harder. While the balancer adds one network hop, it decouples callers from individual servers.

The exact baseline outputs here are `4 3 3` (round robin) and `1` (least connections) — any other numbers belong to different inputs.

## Example

Brute means the first plain try: one bigger machine, and a hope that every caller can find it. Better means you spread the requests, and a gap remains, such as a slow machine that still receives an equal share, or a pin that traps a caller on one box. Optimal means the diagram plus the upstream pool config and math table, and numbers you can recompute: 10 requests across 3 servers split 4 3 3, and open jobs 2, 0, 1 pick index 1.

:::diagram
title: Request 1 to A, request 2 to B
caption: Round robin sends request 1 to app A and request 2 to app B. A failed health check takes B out of the rotation.
lane: request 1 | balancer | app A
lane: request 2 | balancer | app B
:::

Here is the Layer-7 load balancer pool and health-check contract:

```yaml
upstream_pool:
  name: checkout-app
  algorithm: least_conn   # fallback: round_robin
  health_check:
    path: /healthz
    interval_sec: 5
    timeout_sec: 2
    unhealthy_threshold: 2
  servers:
    - id: app-0
      open_connections: 2
    - id: app-1
      open_connections: 0
    - id: app-2
      open_connections: 1
```

```json
{
  "round_robin_10_req_3_servers": [4, 3, 3],
  "least_conn_selected_index": 1,
  "unhealthy_servers_routed": 0
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Round-robin split | 10 requests across 3 healthy servers | 4, 3, 3 (indexes 0,3,6,9 on server 0) |
| Least-connections pick | Open jobs [2, 0, 1] | Server index 1 (0 open jobs) |
| Failover capacity drop | 1 of 3 servers fails `/healthz` | 33% pool capacity lost |
| Proxy hop overhead | 1 extra L7 TLS/HTTP hop | +1 to +2 ms per request |

Say the design in an order a listener can check. The requirement comes first. Any live machine can take the next request, and a dead one leaves the rotation. The estimate comes next. 10 requests. 3 servers. Open jobs 2, 0, and 1.

The diagram sends request 1 to app A and request 2 to app B. A failed health check takes B out of the rotation. The deep dive is the program. Remainders of 0 through 9 modulo 3 land 4, 3, and 3. The minimum of 2, 0, and 1 is at index 1, where the open count is 0. If a listener changes the request count, recompute the 4 3 3.

The trade-off is the loss that comes with the gain. Round robin is easy to explain and can keep feeding a slow server. Least connections reacts to the pile and needs a fresh count of open work. Sticky sessions protect memory sessions and make it harder to remove the pinned machine. The front door itself is one extra hop. Stop there.

## Dry run

Take requests 0 through 9 and three servers. The server index is the remainder modulo 3. Request 0 goes to server 0. Request 1 goes to server 1. Request 2 goes to server 2. Then the cycle repeats. Indexes 0, 3, 6, and 9 hit server 0, so that count is 4. Servers 1 and 2 each receive 3. Print 4 3 3. Then read the open jobs. Index 0 has 2. Index 1 has 0. Index 2 has 1. The smallest is 0, at index 1. Print 1. A health check that fails removes a server before this choice. Read both prints again and match each digit to this walk before you trust the diagram.

## Common mistakes

- Sending work to a server that failed its health check.
- Expecting exactly equal counts when 10 is not divisible by 3. The print is 4 3 3.
- Using sticky sessions and still claiming any machine can be removed safely.
- Confusing least connections with round robin. One looks at open jobs 2, 0, and 1. The other walks request numbers.
- Quoting a memorized 75 or 140 for these ten requests.

## Summary

- A load balancer is a front door that spreads requests across machines so callers keep one address.
- Ten requests and three servers print 4 3 3 under round robin, because indexes 0, 3, 6, and 9 hit server 0.
- Least connections on open jobs 2, 0, and 1 prints index 1, the server whose open count is 0.
- A failed health check removes a server before the choice runs. A layer-7 door can read the path. A layer-4 door sees the connection.
- Sticky sessions protect a memory session and weaken the chance to remove any machine. The door adds one hop.

The next chapter is the proxy and the gateway: what each hop is allowed to read, the connection or the path.

## Practice

1. What are the round-robin counts for 10 requests across 3 servers?

:::answer
4 3 3. Ten requests across three servers leave one extra on the first server, because 10 is not divisible by 3. Indexes 0, 3, 6, and 9 are the four that hit server 0.
:::

2. Which index does least connections pick for open jobs 2, 0, 1?

:::answer
1. The open counts are 2, 0, and 1, and 0 is the smallest. That 0 sits at index 1, so the balancer picks index 1.
:::

3. What happens to a server that fails the health check?

:::answer
It leaves the rotation. Neither round robin nor least connections should send it the next request. The diagram takes app B out when the check fails.
:::

4. What does a layer-7 balancer see that a layer-4 balancer does not?

:::answer
The HTTP path and the headers. It can send /health on a different route from a checkout call. A layer-4 balancer sees the connection, the addresses and the ports, and it does not read the URL. The counts 4 3 3 stay a separate print.
:::

## Interview Q&A

:::qa
Why is the first server's count 4?
---
Ten is not a multiple of three. Requests run from 0 through 9, and the remainder cycle visits server 0 at indexes 0, 3, 6, and 9. That is one more visit than the other two servers, so the print is 4 3 3. Change the request count and you recompute. The open-job choice is a different program and prints 1.
:::

:::qa
When is least connections worth the extra count?
---
When servers run at different speeds. Round robin will keep feeding a slow server an equal share of the 10 requests. Least connections waits until that server's open work drops. In this lesson the open jobs are 2, 0, and 1, so index 1 is chosen because its open count is 0. The cost is that you need a fresh count of open work.
:::

:::qa
What does a layer-7 balancer see that layer-4 does not?
---
The HTTP path and the headers. It can route /health differently from a checkout call. Layer-4 sees the connection, not the URL. Both still sit at the front door that spreads requests across machines. The round-robin print 4 3 3 does not depend on the path. A failed health check still removes a machine before the spread runs.
:::

:::qa
Why are sticky sessions a trade-off?
---
They keep a caller on the machine that holds its session memory. Removing that machine loses the session. A shared store removes the need for the pin, so any live machine can take the next request. The lesson still prints 4 3 3 for round robin and 1 for the quietest open count. The pin is a separate choice from those two prints.
:::

:::qa
Does the balancer add latency?
---
Yes, one hop. The gain is that callers stop binding to one machine and a dead machine can leave the pool. The hop is the price of the front door. It does not change the arithmetic: 10 requests and 3 servers still print 4 3 3, and open jobs 2, 0, and 1 still pick index 1.
:::

:::qa
What should you say if someone quotes 75 or 140 for this pool?
---
Ask for the inputs. This lesson prints 4 3 3 for 10 requests on 3 servers, and 1 for open jobs 2, 0, and 1. A memorized 7, or 75, or 140, belongs to a different assumption. A loop that refuses five writes is a small check, and it is a poor picture of this front door. Recompute from 10, from 3, and from the open array.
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
