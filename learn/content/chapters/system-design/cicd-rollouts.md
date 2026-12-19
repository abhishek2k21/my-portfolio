---
title: "CI/CD rollouts and production security"
slug: cicd-rollouts
section: system-design
description: "Canary, blue-green, aur rolling deployments, automated rollback gates, aur backward-compatible DB migrations."
tags: ["cicd","canary","rollout"]
code: none
---

## Why it matters

Code ship karne ka matlab sirf `git push` nahi hai; agar nayi release mein bug ho aur woh ek saath 100% traffic par aa jaaye, toh poori site down ho jaati hai. Production systems mein rollouts aise design hote hain ki blast radius chhota rahe (jaise 5% canary traffic), health probes aur error-rate gates automatic rollback trigger karein, aur purane (v1) + naye (v2) pods ek hi database ke saath bina conflict ke chal sakein. Zero-downtime deploy aur fast rollback hi reliable delivery ki pehchan hai.

## Definition

CI/CD rollout woh controlled process hai jisse naya build production fleet par deploy hota hai bina downtime ya uncontrolled blast radius ke.

**Rolling update** purane pods ko chhote batches (`maxSurge`, `maxUnavailable`) mein replace karta hai. **Blue-Green** do poori fleets (Blue = v1, Green = v2) chalata hai aur load balancer ko instant switch karta hai—jisse rollback seconds mein hota hai par double compute lagta hai. **Canary rollout** pehle sirf 1%–5% traffic naye version (v2) par bhejta hai, error rate (`5xx`) aur p99 latency metrics check karta hai, aur sab green hone par hi 25% -> 100% promote karta hai.

**Expand-and-contract** DB migration rule hai: jab v1 aur v2 saath chal rahe hon, toh schema changes backward-compatible hone chahiye (pehle naya nullable column add karo, dual-write karo, phir v2 roll out karo, aur sabse end mein purana column drop karo).

Requirement yeh hai: rollout ke dauran capacity drop na ho, bug aane par blast radius <= 5% rahe, aur rollback < 60 seconds mein poora ho.

## Example

Brute ka matlab pehla seedha tarika hai. Brute design mein deploy script saare 20 pods ek saath band karke v2 start karti hai, aur saath hi `ALTER TABLE RENAME COLUMN` chala deti hai. 2–3 minutes ka hard downtime aata hai aur agar v2 crash ho toh manual revert mein 15 minutes lagte hain.

Better ka matlab ek step aage hai, lekin ek kharabi ke saath. Better design mein rolling update (`batch = 4`) lagta hai, par koi canary metric gate nahi hai aur DB migration destructive hai. Naya bug saare 20 pods par roll out ho jaata hai usse pehle ki koi alert dekhe, aur v1 pods purane column ke drop hone se crash kar jaate hain.

Optimal ka matlab automated canary rollout + metric rollback gates + expand-and-contract migrations hai. Neeche diya gaya diagram 95%/5% canary traffic split aur automated metric gate dikhata hai.

:::diagram
title: Canary rollout gates promotion on live metrics
caption: Load balancer sends 95% traffic to stable v1 and 5% to canary v2. Metrics gate promotes v2 only if 5xx and p99 stay within SLO, otherwise rolls back.
lane: Load Balancer | Canary v2 (5% Traffic) | Metrics Gate (SLO Check) | Auto Rollback or Promote
:::

Neeche ek realistic Kubernetes / Argo Rollouts canary configuration contract hai:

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

Aur v1 + v2 coexistence ke liye expand-and-contract SQL migration contract aise dikhta hai:

```sql illustrative
-- Step 1 (Expand): add new nullable column while v1 still reads/writes old column
ALTER TABLE orders ADD COLUMN total_paise BIGINT;
-- Step 2: deploy v2 writing both total_inr and total_paise, backfill old rows
-- Step 3 (Contract, only after 100% v2): drop legacy column in a later release
```

Ab blast radius, capacity, aur rollout time ka math dekho 20-pod fleet (10,000 RPS) par:

| Metric | Assumption | Result |
| --- | --- | --- |
| Total fleet capacity | 20 pods serving 10,000 RPS (500 RPS/pod) | 0% capacity loss with `maxUnavailable: 0` |
| Big-bang deploy blast radius | 100% traffic switched at once | 10,000 RPS affected if v2 has a bug |
| Canary 5% blast radius | 5% weight (1 canary pod = 500 RPS) | Max 500 RPS exposed; auto-abort in <= 60s |
| Rolling update batches | 20 pods, `maxSurge: 2`, 30s readiness/batch | 10 batches = ~5 min total rollout |
| Blue-Green compute overhead | 20 Blue + 20 Green pods during deploy | 2x compute cost (40 pods), < 5s rollback |

Trade-off yeh hai: Canary rollout sabse kam blast radius (5%) aur safe automation deta hai, lekin pipeline complex hoti hai aur deploy time lamba (10+ min) hota hai. Blue-Green instant rollback (< 5s) deta hai, par deploy ke dauran 2x infrastructure cost maangta hai.

## Dry run

Maan lo `order-service` ke 20 pods v1 par 10,000 RPS serve kar rahe hain. CI pipeline naya image `v2.14` push karti hai aur rollout shuru hota hai. Step 1 mein `maxSurge: 2` ke saath canary pods start hote hain aur readiness probe (`/healthz`) pass karne ke baad Load Balancer 5% traffic (`500 RPS`) `v2.14` par bhejta hai, jabki `9,500 RPS` abhi bhi `v1` par safe hai.

Maan lo `v2.14` mein ek null-pointer bug hai jo checkout par `500` error deta hai. 45 seconds ke andar Metrics Gate dekhta hai ki canary `5xx` rate `3.2%` ho gaya hai (threshold `0.5%` se zyada). Gate rollout abort karta hai, canary weight `0%` par set karta hai, aur saara traffic wapas `v1` par aa jaata hai. 95% users ko is outage ka bilkul pata nahi chalta.

## Common mistakes

- Destructive DB schema changes (`DROP COLUMN`, `RENAME COLUMN`) ko app deploy ke saath chalana; rollback karne par purane v1 pods missing column se crash ho jaate hain.
- Readiness probe (`/readyz`) ke bina rolling update chalana, jisse naya pod JVM/cache warm-up se pehle hi live traffic le kar `502`/`503` deta hai.
- Canary pause window bahut chhota (10s) rakhna; slow memory leaks ya rare error paths pakadne ke liye kam se kam 2–5 minutes ka observation window chahiye.
- Production secrets (API keys, DB passwords) ko Docker image ya git repo mein bake karna, runtime secret manager (Vault/AWS Secrets Manager) ki jagah.

## Summary

- **Blast radius control.** Canary rollout (5% -> 25% -> 100%) 10,000 RPS fleet par bug ka impact sirf 500 RPS tak simit rakhta hai.
- **Zero-downtime rolling.** `maxUnavailable: 0` aur `maxSurge: 2` ensure karte hain ki rollout ke dauran fleet capacity 100% bani rahe.
- **Automated rollback gates.** `5xx > 0.5%` ya `p99 > 120 ms` dekhte hi pipeline bina human intervention ke traffic `v1` par revert kar deti hai.
- **Expand-and-contract DBs.** Schema changes ko additive aur backward-compatible rakho taaki v1 aur v2 pods saath chal sakein aur rollback safe rahe.
- **Blue-Green vs Canary.** Blue-Green < 5s rollback deta hai (2x cost); Canary kam compute mein progressive validation deta hai.

Agla chapter circuit breakers dekhta hai jo failing downstream calls ko automatically short-circuit karte hain.

## Practice

1. 10,000 RPS handle karne wali 20-pod fleet par agar 5% canary rollout mein ek bug `500` errors de, toh kitni RPS us bug se affected hongi?

:::answer
`5% of 10,000 = 500 RPS` affected hongi, jabki baaki `95% (9,500 RPS)` stable `v1` pods par safely chalti rahengi.
:::

2. Rolling update mein `maxUnavailable: 0` aur `maxSurge: 2` set karne ka kya matlab hai?

:::answer
Purane healthy pods ko tab tak terminate nahi kiya jaayega jab tak 2 naye pods start hokar apna readiness probe pass na kar lein. Isse rollout ke dauran total available capacity kabhi 100% se neeche nahi girti.
:::

3. Rollout ke saath `ALTER TABLE orders DROP COLUMN legacy_fee` chalana kyun dangerous hai?

:::answer
Rollout ke dauran v1 pods abhi bhi `legacy_fee` padh/likh rahe hote hain, aur agar aapko v2 se rollback karna pade toh v1 pods missing column ki wajah se crash ho jaayenge. Pehle sirf code se usage hatao, aur column ko baad ki release mein drop karo.
:::

4. Blue-Green deployment ka sabse bada infrastructure trade-off kya hai?

:::answer
Deploy aur verification window ke dauran aapko Blue (v1) aur Green (v2) dono environments ek saath chalane padte hain, jisse temporary compute cost 2x ho jaati hai.
:::

## Interview Q&A

:::qa
Canary, Blue-Green, aur Rolling deployment mein kab kaunsa chunein?
---
Rolling update default hai jab compute cost kam rakhni ho aur app stateless ho. Blue-Green tab chunein jab instant cutover aur < 5s rollback chahiye (2x compute ke saath). Canary tab best hai jab high-traffic services mein naye code ko real production traffic ke chhote hisse (1–5%) par test karke auto-rollback karna ho.
:::

:::qa
Readiness probe aur Liveness probe mein kya farq hai?
---
Readiness probe batata hai ki pod traffic lene ke liye ready hai ya nahi (fail hone par Load Balancer pod ko pool se hata deta hai, par restart nahi karta). Liveness probe batata hai ki process zinda hai ya deadlock/hang ho gaya hai (fail hone par Kubernetes pod ko restart karta hai).
:::

:::qa
Backward-compatible database migration (Expand-and-Contract) kaise kaam karta hai?
---
Phase 1 (Expand): naya column/table add karo bina purana drop kiye. Phase 2 (Migrate): app v2 dono columns write karta hai aur purane rows backfill hote hain. Phase 3 (Contract): jab 100% traffic v2 par stable ho jaaye aur rollback window nikal jaaye, tab purana column drop karo.
:::

:::qa
Canary rollout mein agar traffic kam ho (jaise 10 RPS) toh kya problem aati hai?
---
5% of 10 RPS sirf 0.5 RPS hoti hai, jo statistical significance ke liye bahut kam hai—errors detect karne mein bahut waqt lagega. Kam traffic par canary ki jagah synthetic smoke tests + shadow traffic (dark launches) better kaam karte hain.
:::

:::qa
Production CI/CD pipeline mein security gates kya hone chahiye?
---
Immutable signed container images, automated dependency/CVE vulnerability scanning, least-privilege IAM roles, runtime secrets injection (no secrets in git/images), aur production deploys par peer approval + audit trail.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke official docs hain jin par yeh course khada hai.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
