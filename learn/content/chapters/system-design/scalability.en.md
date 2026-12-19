---
title: "Scalability"
slug: scalability
section: system-design
description: "One vertical machine caps at 800 req/s (shortfall 1,700 vs 2,500), while 7 stateless horizontal nodes at 400 req/s each cover 2,500 with failover."
tags: [scalability, vertical, horizontal]
code: none
---

## Why it matters

As user traffic grows, a single server eventually hits its CPU, memory, or network ceiling. In this lesson's baseline, one machine handles `800` orders/sec, while peak load demands `2,500` orders/sec—a shortfall of `1,700` orders/sec. In a system design interview, you must explain why buying one larger box hits a hardware and availability wall, and how **horizontal scaling** with **stateless nodes** and a **load balancer** covers `2,500` orders/sec using `ceil(2500 / 400) = 7` machines. Those throughput figures are lesson assumptions to compare scaling shapes, not a vendor benchmark.

## Definition

Scalability is a system's ability to handle growing load without degrading latency or availability:

- **Vertical scaling (scale-up):** Adds more CPU, RAM, or faster NVMe storage to a single node. The request path stays simple, but hardware hits a hard ceiling, costs grow super-linearly, and a single crash causes `100%` downtime.
- **Horizontal scaling (scale-out):** Runs identical stateless replicas behind a load balancer. Each added machine contributes `P` units of capacity (`400` orders/sec here). To serve `N = 2,500` orders/sec, you need `ceil(N / P) = ceil(2500 / 400) = 7` machines (`6` machines only handle `2,400`, leaving `100` dropped).
- **Stateless requirement:** Horizontal scaling only works if no node holds exclusive user state in local RAM; shared state lives in an external database or cache so any healthy replica can serve any request.

## Example

In an interview, walk through **brute**, **better**, and **optimal**:

- **Brute:** Upgrade the single monolith box vertically to handle `800` orders/sec and hope traffic stays below `2,500`. Even if a larger instance exists, it still leaves a `1,700` orders/sec shortfall or creates a single point of failure during restarts and hardware faults.
- **Better:** Deploy `6` horizontal replicas behind a load balancer without checking capacity math or health checks. `6 × 400 = 2,400` orders/sec still leaves `100` orders/sec unserved at peak, and any stateful in-memory session pins users to dying nodes.
- **Optimal:** Run `7` stateless replicas (`7 × 400 = 2,800` orders/sec capacity, giving `300` orders/sec headroom) behind a Layer-7 load balancer with `/healthz` probes, externalized session/order state in PostgreSQL/Redis, and `N+1` redundancy so losing one node drops capacity to `2,400` while autoscaling provisions a replacement.

:::diagram
title: Load balancer distributes requests across stateless horizontal nodes
caption: Clients hit the load balancer, which routes traffic across stateless app A and app B backed by a shared database, avoiding the single-node vertical ceiling.
lane: clients | load balancer | app A | shared db
lane: load balancer | app B | shared db
:::

Here is the Kubernetes HorizontalPodAutoscaler spec, health-check HTTP contract, and load balancer target group config:

```http
GET /healthz HTTP/1.1
Host: orders-api.internal
```

```json
{
  "status": "ok",
  "node": "orders-pod-07",
  "db_pool": "healthy",
  "inflight_requests": 42
}
```

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: orders-api-hpa
spec:
  scaleTargetRef:
    kind: Deployment
    name: orders-api
  minReplicas: 7
  maxReplicas: 16
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Vertical shortfall | Target `2,500/s`, single node max `800/s` | `1,700/s` shortfall (`68%` unserved) |
| Under-provisioned fleet | `6` nodes × `400/s` per node | `2,400/s` (`100/s` overflow dropped) |
| Required horizontal fleet | `ceil(2500 / 400)` | `7` nodes (`2,800/s`, `+300/s` headroom) |
| Single-node failure (`N-1`) | `1` of `7` nodes crashes (`6` left) | `2,400/s` (`96%` capacity survives) |
| Load balancer hop overhead | L7 ALB + `/healthz` every `10 s` | `~1–2 ms` added latency, `0` single-node SPOF |

## Dry run

Trace a `2,500` orders/sec peak arriving at the system. On a single vertically scaled machine capped at `800` orders/sec, subtracting `2500 - 800` leaves `1,700` orders/sec queued or timing out; if that machine reboots, capacity drops to `0`. Switching to horizontal scaling with `400` orders/sec per node, dividing `2500 / 400` gives `6.25`. Rounding down to `6` nodes (`6 × 400 = 2,400`) leaves `100` orders/sec with nowhere to run. Using ceiling division `(2500 + 400 - 1) / 400 = 2899 / 400 = 7` provisions `7` stateless nodes totaling `2,800` orders/sec. When a client sends `POST /orders`, the load balancer routes it to any healthy pod (say `app A`), which reads/writes PostgreSQL and returns `201 Created`. If `app A` crashes, `/healthz` fails within `10 s`, the load balancer stops sending it traffic, and the remaining `6` pods absorb `2,400` orders/sec while Kubernetes spins up a replacement pod.

## Common mistakes

- Assuming vertical scaling has no hardware ceiling or ignoring that one crash causes `100%` downtime on a single-node deployment.
- Rounding down `2500 / 400 = 6.25` to `6` machines instead of rounding up to `7`, leaving `100` orders/sec dropped at peak.
- Adding horizontal replicas while still storing user sessions or shopping carts in local process memory.
- Scaling the web tier horizontally without checking whether the shared database becomes the new vertical bottleneck.
- Forgetting to include `N+1` headroom so a single node failure during peak immediately degrades latency.

## Summary

- **Vertical ceiling:** One machine at `800` orders/sec falls `1,700` short of `2,500` orders/sec and remains a single point of failure.
- **Ceiling division:** At `400` orders/sec per node, `ceil(2500 / 400) = 7` machines are required (`6` only cover `2,400` and leave `100` unserved).
- **Stateless nodes:** Horizontal scaling works only when user state lives in a shared store, letting any replica serve any request.
- **Load balancer:** Distributes traffic across healthy nodes via `/healthz` checks and isolates single-node failures.
- **Bottleneck shift:** Scaling app servers horizontally shifts pressure to the shared database, which eventually needs read replicas, caching, or sharding.

## Practice

1. If peak load grows from `2,500` to `3,400` orders/sec and each horizontal node still handles `400` orders/sec, how many nodes do you need?

:::answer
`ceil(3400 / 400) = 9` nodes. `8` nodes cover `3,200` orders/sec, leaving `200` unserved, so you round up to `9` (`3,600` orders/sec capacity).
:::

2. Why does adding a second app server fail to help if login sessions are stored in local server memory?

:::answer
If a user's session lives only in `app A`'s RAM, requests routed by the load balancer to `app B` appear unauthenticated—forcing sticky sessions that break even load distribution and lose sessions when `app A` restarts.
:::

3. If you run `7` nodes (`400` orders/sec each) and one node crashes during a `2,500` orders/sec peak, what happens?

:::answer
The remaining `6` nodes handle `2,400` orders/sec (`96%` of load) instead of a `100%` outage, while `100` orders/sec queue or shed briefly until autoscaling replaces the failed node—which is why production fleets add `N+1` headroom (`8` nodes).
:::

## Interview Q&A

:::qa
When is vertical scaling actually better than horizontal scaling?
---
Vertical scaling is simpler when the workload cannot be easily partitioned (like a single-writer relational database) or when traffic fits comfortably on one modern instance with a warm standby. It avoids distributed-system complexity, network hops, and state externalization until you outgrow one machine.
:::

:::qa
Why do we use ceiling division `ceil(N / P)` instead of floor when sizing a fleet?
---
Floor division (`2500 / 400 = 6`) leaves `100` orders/sec exceeding capacity, causing tail latency spikes and `503` timeouts. Ceiling division (`(N + P - 1) / P = 7`) guarantees total capacity (`2,800`) meets or exceeds peak demand (`2,500`).
:::

:::qa
How does a load balancer know when to stop sending traffic to a dead replica?
---
The load balancer polls a lightweight health endpoint (such as `GET /healthz`) every few seconds. After consecutive failures (e.g., `2` failed checks), it marks the node unhealthy and removes it from the active target pool until it recovers.
:::

:::qa
What usually becomes the next bottleneck after you horizontally scale stateless app servers?
---
The shared stateful tier—typically the primary relational database's CPU, connection pool, or disk IOPS. You relieve it using connection pooling, Redis caching, read replicas, and eventually database sharding.
:::

:::qa
What is `N+1` redundancy and why does it matter for `7` nodes?
---
Running `N+1` (`8` nodes instead of `7`) ensures that even if `1` node fails or undergoes a rolling deploy during peak `2,500` orders/sec traffic, the remaining `7` nodes still deliver `2,800` orders/sec with zero dropped requests.
:::

## Problems

Read these official references on autoscaling, load balancing, and horizontal scaling architecture:

1. [AWS EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html)
2. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
3. [AWS ALB Target Health Checks](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html)
4. [PostgreSQL High Availability and Load Balancing](https://www.postgresql.org/docs/current/high-availability.html)
5. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)
6. [Redis Distributed Caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
