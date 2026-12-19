---
title: "CI/CD rollouts and production security"
slug: cicd-rollouts
section: system-design
description: "Canary, blue-green, and rolling deployments, automated rollback gates, and backward-compatible DB migrations."
tags: ["cicd","canary","rollout"]
code: none
---

## Why it matters

Shipping code is more than `git push`: if a new release has a bug and hits 100% of production traffic at once, the entire site goes down. Production rollout pipelines are designed to keep the blast radius small (e.g., 5% canary traffic), trigger automated rollbacks on error-rate or latency spikes, and allow old (`v1`) and new (`v2`) pods to share the same database safely. Zero-downtime deploys and fast, automated rollbacks are what separate reliable teams from outage-prone ones.

## Definition

A CI/CD rollout is the controlled process of releasing a new build to production without downtime or an unbounded blast radius.

A **rolling update** replaces old pods in small batches (`maxSurge`, `maxUnavailable`). **Blue-Green** runs two full fleets (Blue = v1, Green = v2) and flips the load balancer at once—giving near-instant rollback at 2x compute cost. A **canary rollout** routes 1%–5% of traffic to `v2` first, watches `5xx` rate and p99 latency gates, and only promotes to 25% -> 100% if metrics stay within SLO.

**Expand-and-contract** is the rule for database migrations: while `v1` and `v2` run side by side, schema changes must be backward-compatible (add nullable column -> dual-write -> deploy `v2` -> drop legacy column in a later release).

The requirement is clear: avoid capacity drops during rollout, cap blast radius at <= 5%, and complete rollbacks in under 60 seconds.

## Example

Brute means the first naive approach. In a brute design, a deploy script stops all 20 pods at once to start `v2`, and runs `ALTER TABLE RENAME COLUMN` in the same step. Users hit 2–3 minutes of hard downtime, and rolling back takes 15 minutes of manual recovery.

Better means an improved step that still leaves a flaw. In a better design, rolling updates (`batch = 4`) prevent full downtime, yet there are no automated canary metric gates and DB migrations remain destructive. A bug rolls across all 20 pods before anyone notices an alert, and `v1` pods crash on rollback because the old column was dropped.

Optimal means automated canary rollouts + SLO rollback gates + expand-and-contract migrations. The diagram below shows the 95%/5% canary split and automated gate.

:::diagram
title: Canary rollout gates promotion on live metrics
caption: Load balancer sends 95% traffic to stable v1 and 5% to canary v2. Metrics gate promotes v2 only if 5xx and p99 stay within SLO, otherwise rolls back.
lane: Load Balancer | Canary v2 (5% Traffic) | Metrics Gate (SLO Check) | Auto Rollback or Promote
:::

Below is a realistic Kubernetes / Argo Rollouts canary configuration contract:

```yaml
rollout_strategy:
  canary:
    max_surge: 2
    max_unavailable: 0
    steps:
      - setWeight: 5
      - pause: { duration: 180s }
      - analysis:
          max_5xx_rate_percent: 0.5
          max_p99_latency_ms: 120
      - setWeight: 25
      - pause: { duration: 300s }
      - setWeight: 100
```

For `v1` and `v2` coexistence, an expand-and-contract SQL migration contract avoids breaking rollbacks:

```sql illustrative
-- Step 1 (Expand): add new nullable column while v1 still reads/writes old column
ALTER TABLE orders ADD COLUMN total_paise BIGINT;
-- Step 2: deploy v2 writing both total_inr and total_paise, backfill old rows
-- Step 3 (Contract, only after 100% v2): drop legacy column in a later release
```

Now check the blast radius, capacity, and rollout time math on a 20-pod fleet serving 10,000 RPS:

| Metric | Assumption | Result |
| --- | --- | --- |
| Total fleet capacity | 20 pods serving 10,000 RPS (500 RPS/pod) | 0% capacity loss with `maxUnavailable: 0` |
| Big-bang deploy blast radius | 100% traffic switched at once | 10,000 RPS affected if v2 has a bug |
| Canary 5% blast radius | 5% weight (1 canary pod = 500 RPS) | Max 500 RPS exposed; auto-abort in <= 60s |
| Rolling update batches | 20 pods, `maxSurge: 2`, 30s readiness/batch | 10 batches = ~5 min total rollout |
| Blue-Green compute overhead | 20 Blue + 20 Green pods during deploy | 2x compute cost (40 pods), < 5s rollback |

The trade-off has two sides. Canary rollouts minimize blast radius (5%) with automated validation, but add pipeline complexity and lengthen total deploy time (10+ min). Blue-Green gives < 5s rollback, but requires 2x compute capacity during the cutover window.

## Dry run

Suppose 20 pods of `order-service` serve 10,000 RPS on `v1`. CI pushes `v2.14` and triggers the rollout. Step 1 spins up canary pods with `maxSurge: 2`. Once `/healthz` readiness passes, the Load Balancer shifts 5% of traffic (`500 RPS`) to `v2.14`, leaving `9,500 RPS` safely on `v1`.

Suppose `v2.14` has a null-pointer bug on checkout that throws `500` errors. Within 45 seconds, the Metrics Gate observes a `3.2%` `5xx` rate on the canary (above the `0.5%` threshold). The gate aborts the rollout, resets canary weight to `0%`, and drains traffic back to `v1`. 95% of users never see the outage.

## Common mistakes

- Running destructive schema changes (`DROP COLUMN`, `RENAME COLUMN`) in the same deploy as app code; rolling back crashes `v1` pods against the missing column.
- Deploying without a readiness probe (`/readyz`), causing new pods to receive live traffic before JVM/cache warm-up and return `502`/`503`.
- Setting a tiny canary pause window (10s); catching slow memory leaks or rare code paths requires at least a 2–5 minute observation window.
- Baking production secrets (API keys, DB passwords) into Docker images or git repos instead of injecting them from a runtime secret manager.

## Summary

- **Blast radius control.** A canary rollout (5% -> 25% -> 100%) limits a buggy release on a 10,000 RPS fleet to 500 RPS.
- **Zero-downtime rolling.** Setting `maxUnavailable: 0` and `maxSurge: 2` keeps fleet capacity at 100% throughout the rollout.
- **Automated rollback gates.** When `5xx > 0.5%` or `p99 > 120 ms`, the pipeline reverts traffic to `v1` automatically without human intervention.
- **Expand-and-contract DBs.** Keep schema migrations additive and backward-compatible so `v1` and `v2` coexist and rollbacks stay safe.
- **Blue-Green vs Canary.** Blue-Green gives < 5s rollback at 2x compute cost; Canary validates progressively with minimal extra compute.

The next chapter covers circuit breakers, which automatically short-circuit calls to failing downstream dependencies.

## Practice

1. On a 20-pod fleet handling 10,000 RPS, if a 5% canary release has a bug causing `500` errors, how many RPS are exposed?

:::answer
`5% of 10,000 = 500 RPS` are exposed to the canary, while the remaining `95% (9,500 RPS)` stay safely on stable `v1` pods.
:::

2. What does setting `maxUnavailable: 0` and `maxSurge: 2` accomplish in a rolling update?

:::answer
No healthy `v1` pods are terminated until 2 new `v2` pods have started and passed their readiness probes. Total serving capacity never drops below 100% during the rollout.
:::

3. Why is running `ALTER TABLE orders DROP COLUMN legacy_fee` alongside an app rollout dangerous?

:::answer
During rollout, `v1` pods still read/write `legacy_fee`, and if you need to roll back from `v2` to `v1`, `v1` pods will crash because the column is gone. Remove code usage first and drop the column in a subsequent release.
:::

4. What is the main infrastructure trade-off of Blue-Green deployments?

:::answer
You must run both Blue (`v1`) and Green (`v2`) fleets simultaneously during the deploy and verification window, doubling temporary compute cost.
:::

## Interview Q&A

:::qa
When would you choose Canary vs Blue-Green vs Rolling deployments?
---
Use Rolling updates by default for stateless services when minimizing compute cost. Use Blue-Green when you need an instant cutover and < 5s rollback (at 2x compute cost). Use Canary for high-traffic services where you want progressive validation (1–5% live traffic) with automated metric-driven rollback.
:::

:::qa
What is the difference between a Readiness probe and a Liveness probe?
---
A Readiness probe signals whether a pod is ready to receive traffic (if it fails, the load balancer removes the pod from the pool without restarting it). A Liveness probe checks whether the process is alive vs deadlocked (if it fails, Kubernetes restarts the pod).
:::

:::qa
How does an Expand-and-Contract database migration work?
---
Phase 1 (Expand): add the new column/table without dropping the old one. Phase 2 (Migrate): deploy `v2` to dual-write both columns and backfill historical rows. Phase 3 (Contract): once 100% of traffic is stable on `v2` past the rollback window, drop the legacy column.
:::

:::qa
What goes wrong with canary analysis on low-traffic services (e.g., 10 RPS)?
---
5% of 10 RPS is only 0.5 RPS, which is too little traffic to reach statistical significance quickly—detecting a 2% error spike takes far too long. For low-traffic services, combine synthetic smoke tests with shadow traffic (dark launches).
:::

:::qa
What security gates belong in a production CI/CD pipeline?
---
Immutable signed container images, automated CVE/dependency vulnerability scanning, least-privilege IAM roles, runtime secrets injection (never secrets in git or images), and peer approval with an audit log for production deploys.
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
