---
title: Stateless services and autoscaling
slug: stateless-and-autoscale
section: system-design
description: "A local in-memory session is served by only 1 machine; externalizing sessions to Redis lets any of 3 (or 5) machines serve requests and autoscale on CPU 70% or queue depth 40."
tags: [stateless, session, autoscale]
code: none
---

## Why it matters

If a user's login session lives inside one web server's RAM, only that `1` machine can serve that user—adding `2` more servers during a traffic spike does nothing for existing sessions, and killing that machine logs the user out. Moving session state into a shared store (like Redis) makes every app server **stateless**, so any of `3` (or `5`) machines can handle any request and **autoscaling** can safely add or remove instances based on explicit thresholds (such as `CPU > 70%` or `queue depth > 40`).

## Definition

Stateless autoscaling separates compute replicas from user state:

- **Stateful (local) session:** Session data lives in process memory (`HashMap`). Useful machine count for that session is `1`, requiring sticky sessions at the load balancer and causing session loss on deploy or crash.
- **Stateless service + shared store:** The client holds only an opaque `session_id` cookie (or signed JWT), while session data lives in a shared Redis cluster. Any of the `3` fleet machines (or `5` after scale-out) can serve the next request.
- **Threshold-based autoscaling:** Scaling policies trigger on concrete metrics—not intuition—such as `avg_cpu > 70%` or `queue_depth > 40` for `N` consecutive minutes, paired with cooldown windows to prevent flapping.

## Example

In an interview, walk through **brute**, **better**, and **optimal**:

- **Brute:** Store login sessions in each server's local RAM with round-robin load balancing. A user logs in on Server 1, their next request hits Server 2 (`401 Unauthorized`), and adding extra instances during traffic spikes fails to help.
- **Better:** Turn on **sticky sessions** (cookie affinity) at the load balancer so the user stays pinned to Server 1. Requests succeed while Server 1 lives, but useful capacity per session is still `1`, autoscaling cannot rebalance existing users onto new pods, and rolling deploys drop active logins.
- **Optimal:** Externalize sessions to a **shared Redis store** with a TTL (`e.g. 30 min`), making every app pod `100%` stateless (`3` of `3` or `5` of `5` pods can serve any user), and attach an **autoscaler** triggered by `CPU > 70%` or `queue_depth > 40` with graceful `SIGTERM` connection draining on scale-in.

:::diagram
title: Externalized Redis sessions let any stateless node serve requests
caption: The load balancer routes requests to any of 3 stateless app nodes. All 3 nodes read the session cookie from one shared Redis store, enabling safe autoscale-out and scale-in.
lane: client cookie | load balancer | stateless pods (3) | shared redis store
:::

Here is the HTTP session cookie contract, Kubernetes HPA autoscale policy, and Redis session record:

```http
GET /v1/profile HTTP/1.1
Host: api.example.com
Cookie: sid=sess_9f82a1c4
```

```json
{
  "redis_key": "sess:sess_9f82a1c4",
  "user_id": "usr_42",
  "role": "student",
  "ttl_sec": 1800,
  "served_by_pod": "app-pod-2"
}
```

```yaml
autoscaling:
  min_replicas: 3
  max_replicas: 10
  cooldown_sec: 120
  triggers:
    - metric: cpu_utilization_pct
      threshold: 70 # CPU at 60% does NOT scale out
    - metric: queue_depth
      threshold: 40 # Depth > 40 adds capacity
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Local session reach | `3`-node fleet, session in pod 1 RAM | Only `1` node can serve that session |
| Shared Redis session reach | `3`-node fleet, session in Redis | All `3` nodes serve (`5` on a `5`-node fleet) |
| CPU below threshold | Pool `CPU = 60%`, threshold `70%` | `0` nodes added (wait until `> 70%`) |
| Queue depth crossed | `queue_depth = 45`, threshold `40` | Scale-out triggers (`+1` or more pods) |
| Redis session hop | `1` `GET` per request (`~1 ms` in-AZ) | Enables `0`-downtime rolling deploys |

## Dry run

Trace a user logging in and hitting a `3`-node fleet (`pod-1`, `pod-2`, `pod-3`). On `POST /login`, `pod-1` authenticates the user, writes `sess:sess_9f82a1c4` into shared Redis with `ttl = 1800 s`, and returns `Set-Cookie: sid=sess_9f82a1c4; HttpOnly; Secure`. Two seconds later, the user's `GET /v1/profile` is routed by the load balancer to `pod-2`. Because `pod-2` is stateless, it extracts `sid`, reads `sess:sess_9f82a1c4` from Redis in `~1 ms`, and returns `200 OK`. Meanwhile, traffic rises: pool CPU is `60%` (below the `70%` threshold, so no CPU scale-out fires), but `queue_depth` hits `45` (crossing the `40` threshold). The autoscaler adds `pod-4` and `pod-5` (`5`-node fleet), and every one of the `5` pods immediately serves existing sessions. When traffic drops, `pod-1` drains in-flight requests and shuts down cleanly without logging out a single user.

## Common mistakes

- Using sticky sessions as a permanent substitute for statelessness, which traps existing users on overloaded nodes and breaks during deploys.
- Scaling out on a gut feeling ("the page feels slow") instead of explicit, reproducible thresholds (`CPU > 70%` or `queue_depth > 40`).
- Triggering scale-out at `60%` CPU when the configured threshold is `70%`, or omitting a cooldown window so the fleet flaps up and down.
- Ignoring the shared Redis store's availability: once sessions move to Redis, every authenticated request depends on Redis latency and failover.
- Terminating pods immediately on scale-in without draining active HTTP requests (`preStop` / `SIGTERM` grace period).

## Summary

- **Local vs. shared:** A local in-memory session can only be served by `1` machine; a shared Redis session can be served by all `3` (or `5`) machines in the fleet.
- **Stateless compute:** Keep only the opaque `session_id` in the client cookie and store session state externally so any replica is interchangeable.
- **Explicit thresholds:** Trigger autoscaling on measurable thresholds—such as `CPU > 70%` or `queue_depth > 40`—and hold steady at `CPU = 60%`.
- **Safe scale-in:** Stateless pods let the autoscaler terminate excess instances with zero lost logins after draining in-flight requests.
- **Trade-off:** Externalizing sessions removes sticky-session bottlenecks at the cost of a `~1 ms` Redis hop and making Redis a tier-1 dependency.

## Practice

1. A fleet scales from `3` to `5` app servers. How many servers can serve an existing user's session if it is stored in local RAM vs. in shared Redis?

:::answer
With local RAM, still only `1` server (the one holding that session). With shared Redis, all `5` servers can serve the session immediately.
:::

2. Your autoscale policy triggers at `CPU > 70%` or `queue_depth > 40`. Currently `CPU = 60%` and `queue_depth = 45`. Should the autoscaler add a node?

:::answer
Yes. Even though `CPU` (`60%`) is below `70%`, `queue_depth` (`45`) has crossed the `40` threshold, so the queue-depth trigger adds capacity before the backlog worsens.
:::

3. Why do autoscalers use a cooldown period (such as `120` seconds) after adding or removing pods?

:::answer
New pods take time to boot, warm caches, and pull down average CPU/queue depth. Without a cooldown, the autoscaler would repeatedly see the old high metric and launch unnecessary extra pods (flapping).
:::

## Interview Q&A

:::qa
Why do sticky sessions fail as an autoscaling strategy?
---
Sticky sessions pin a user to `1` specific server. If you add new servers during a spike, existing users stay stuck on the old overloaded boxes; if an old box scales in or crashes, all pinned users lose their sessions.
:::

:::qa
How does a stateless service authenticate requests without local memory?
---
Either store an opaque `session_id` in an `HttpOnly` cookie and look up the session object in a shared Redis cluster (`~1 ms`), or issue a cryptographically signed stateless JWT containing the user's claims (trading instant revocation for zero store lookups).
:::

:::qa
What happens if the shared Redis session store goes down?
---
Every stateless pod loses access to session state, causing authenticated calls to fail unless Redis is deployed in a multi-AZ replicated cluster with automatic failover. This is the main trade-off of moving state out of local RAM.
:::

:::qa
What metrics make good autoscaling triggers?
---
Use a combination of resource saturation (`CPU > 70%`), work backlog (`queue_depth > 40`), or request latency/concurrency per pod. Combining CPU with queue depth catches I/O-bound bottlenecks where CPU looks low (`60%`) while requests pile up.
:::

:::qa
How do you avoid dropping active requests when autoscaling removes a pod?
---
Configure graceful shutdown: on scale-in, the load balancer removes the pod from the target pool, stops sending new requests, and waits for a `SIGTERM` drain window (e.g., `30 s`) so in-flight requests finish cleanly before the process exits.
:::

## Problems

Read these official references on autoscaling, session externalization, and load-balancer draining:

1. [AWS EC2 Auto Scaling Policies](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scale-based-on-demand.html)
2. [AWS ALB Target Connection Draining](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#deregistration-delay)
3. [Redis Session Management](https://redis.io/glossary/session-management/)
4. [HTTP Cookies (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies)
5. [Set-Cookie Header (RFC 6265)](https://www.rfc-editor.org/rfc/rfc6265.html)
6. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)
