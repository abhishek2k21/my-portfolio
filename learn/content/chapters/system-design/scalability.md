---
title: "Scalability"
slug: scalability
section: system-design
description: "Ek vertical machine 800 req/s par rukti hai (1,700 ki kami vs 2,500), jabki 400 req/s wali 7 stateless horizontal nodes failover ke saath 2,500 sambhalti hain."
tags: [scalability, vertical, horizontal]
code: none
---

## Why it matters

Jaise-jaise user traffic badhta hai, ek akela server aakhirkar apne CPU, memory, ya network ki had par pahunch jaata hai. Is lesson ke baseline mein ek machine `800` orders/sec poori karti hai, jabki peak load `2,500` orders/sec maangta hai—yani `1,700` orders/sec ki kami. System design interview mein aapko yeh samjhana hota hai ki ek bada box kharidna hardware aur availability ki deewar se kyun takrata hai, aur **horizontal scaling** kaise **stateless nodes** aur **load balancer** ke saath `ceil(2500 / 400) = 7` machines se `2,500` orders/sec cover karti hai. Yeh throughput numbers scaling shapes ko compare karne ki assumptions hain, kisi vendor ka benchmark nahi.

## Definition

Scalability ka matlab hai ki load badhne par bhi system bina latency ya availability kharab kiye kaam karta rahe:

- **Vertical scaling (scale-up):** Ek hi node mein zyada CPU, RAM, ya tez NVMe disk jodna. Request path simple rehta hai, par hardware ki ek pakki had hoti hai, cost tezi se badhti hai, aur ek crash poori service (`100%` downtime) gira deta hai.
- **Horizontal scaling (scale-out):** Load balancer ke peeche ek jaisi stateless replicas chalana. Har jodi gayi machine `P` units (`400` orders/sec) jodti hai. `N = 2,500` orders/sec ke liye `ceil(N / P) = ceil(2500 / 400) = 7` machines chahiye (`6` machines sirf `2,400` karti hain aur `100` chhoot jaate hain).
- **Stateless requirement:** Horizontal scaling tabhi kaam karti hai jab koi bhi node apni local RAM mein alag user state na rakhe; shared state bahar database ya cache mein rehti hai taaki koi bhi zinda replica koi bhi request chala sake.

## Example

Interview mein **brute**, **better**, aur **optimal** ke order mein samjhao:

- **Brute:** Ek hi monolith box ko vertically upgrade karke `800` orders/sec chalana aur ummeed karna ki traffic `2,500` tak na jaaye. Bada instance hone par bhi yeh `1,700` orders/sec ki kami chhodta hai ya restart aur hardware fault par single point of failure ban jaata hai.
- **Better:** Load balancer ke peeche `6` horizontal replicas lagana bina capacity math ya health checks dekhe. `6 × 400 = 2,400` orders/sec peak par `100` orders/sec unserved chhodta hai, aur local in-memory session users ko marti hui node se chipka deta hai.
- **Optimal:** Layer-7 load balancer ke peeche `7` stateless replicas (`7 × 400 = 2,800` orders/sec capacity, `300` orders/sec headroom) chalao, `/healthz` probes rakho, session/order state ko PostgreSQL/Redis mein bahar rakho, aur `N+1` redundancy rakho taaki ek node girne par bhi `2,400` chalti rahe jab tak autoscaling nayi node na laaye.

:::diagram
title: Load balancer requests ko stateless horizontal nodes par baantta hai
caption: Clients load balancer par aate hain, jo traffic ko shared database se judi stateless app A aur app B par bhejta hai, aur single-node vertical limit se bachta hai.
lane: clients | load balancer | app A | shared db
lane: load balancer | app B | shared db
:::

Yahan Kubernetes HorizontalPodAutoscaler spec, health-check HTTP contract, aur JSON status payload hai:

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
| Vertical shortfall | Target `2,500/s`, ek node max `800/s` | `1,700/s` ki kami (`68%` unserved) |
| Under-provisioned fleet | `6` nodes × `400/s` per node | `2,400/s` (`100/s` overflow drop) |
| Required horizontal fleet | `ceil(2500 / 400)` | `7` nodes (`2,800/s`, `+300/s` headroom) |
| Single-node failure (`N-1`) | `7` mein se `1` node crash (`6` bachi) | `2,400/s` (`96%` capacity zinda) |
| Load balancer hop overhead | L7 ALB + har `10 s` pe `/healthz` | `~1–2 ms` latency, `0` single-node SPOF |

## Dry run

`2,500` orders/sec ke peak ko trace karo. `800` orders/sec par capped ek vertically scaled machine par `2500 - 800` karne se `1,700` orders/sec queue ya timeout mein jaate hain; agar woh machine reboot ho to capacity `0` ho jaati hai. Ab `400` orders/sec per node wali horizontal scaling par aao: `2500 / 400 = 6.25`. Neeche round karke `6` nodes (`6 × 400 = 2,400`) lene par `100` orders/sec ke liye jagah nahi bachti. Ceiling division `(2500 + 400 - 1) / 400 = 2899 / 400 = 7` se `7` stateless nodes milti hain jo kul `2,800` orders/sec deti hain. Jab client `POST /orders` bhejta hai, load balancer use kisi bhi healthy pod (jaise `app A`) par bhejta hai, jo PostgreSQL mein likhkar `201 Created` lautata hai. Agar `app A` crash ho jaaye, to `10 s` ke andar `/healthz` fail hota hai, load balancer traffic rok deta hai, aur bachi `6` pods `2,400` orders/sec sambhalti hain jab tak Kubernetes nayi pod na chala de.

## Common mistakes

- Yeh maan lena ki vertical scaling ki koi hardware limit nahi hoti ya single-node deploy par ek crash se `100%` downtime aata hai.
- `2500 / 400 = 6.25` ko neeche round karke `6` machines bolna, jisse peak par `100` orders/sec drop ho jaate hain.
- Horizontal replicas badhana par user sessions ya shopping carts ko abhi bhi local process memory mein rakhna.
- Web tier ko horizontally scale karna bina yeh check kiye ki shared database naya vertical bottleneck ban raha hai.
- `N+1` headroom bhool jaana, jisse peak ke dauran ek node girte hi latency bigad jaati hai.

## Summary

- **Vertical ceiling:** `800` orders/sec wali ek machine `2,500` orders/sec se `1,700` peeche rehti hai aur single point of failure hoti hai.
- **Ceiling division:** `400` orders/sec per node par `ceil(2500 / 400) = 7` machines chahiye (`6` sirf `2,400` deti hain aur `100` chhoot jaate hain).
- **Stateless nodes:** Horizontal scaling tabhi chalti hai jab user state shared store mein ho, taaki koi bhi replica koi bhi request chala sake.
- **Load balancer:** `/healthz` checks se healthy nodes par traffic baantta hai aur single-node failures ko alag karta hai.
- **Bottleneck shift:** App servers horizontally scale karne par dabav shared database par aata hai, jise baad mein read replicas, caching, ya sharding chahiye.

## Practice

1. Agar peak load `2,500` se badhkar `3,400` orders/sec ho jaaye aur har horizontal node abhi bhi `400` orders/sec sambhalti ho, to aapko kitni nodes chahiye?

:::answer
`ceil(3400 / 400) = 9` nodes. `8` nodes sirf `3,200` orders/sec cover karti hain aur `200` bachte hain, isliye upar round karke `9` (`3,600` orders/sec capacity) chahiye.
:::

2. Agar login sessions local server memory mein rakhe hon, to doosra app server jodne se madad kyun nahi milti?

:::answer
Agar user ka session sirf `app A` ki RAM mein hai, to load balancer ke zariye `app B` par jaane wali requests unauthenticated dikhengi—jisse sticky sessions lagani padti hain aur `app A` restart hone par session kho jaata hai.
:::

3. Agar aap `7` nodes (`400` orders/sec har ek) chala rahe hain aur `2,500` orders/sec ke peak mein ek node crash ho jaaye, to kya hoga?

:::answer
Bachi `6` nodes `100%` outage ke bajaye `2,400` orders/sec (`96%` load) sambhaal lengi, jabki `100` orders/sec thodi der queue ya shed hongi jab tak autoscaling nayi node na laaye—isliye production fleets `N+1` headroom (`8` nodes) rakhti hain.
:::

## Interview Q&A

:::qa
Vertical scaling asal mein horizontal scaling se behtar kab hoti hai?
---
Vertical scaling tab simple rehti hai jab workload ko aasani se partition na kiya ja sake (jaise single-writer relational database) ya jab traffic warm standby ke saath ek modern instance par aaram se aa jaaye. Isse distributed-system complexity aur extra network hops bach jaate hain jab tak ek machine chhoti na pad jaaye.
:::

:::qa
Fleet size nikaalte waqt hum floor ke bajaye ceiling division `ceil(N / P)` kyun use karte hain?
---
Floor division (`2500 / 400 = 6`) `100` orders/sec ko capacity se bahar chhod deta hai, jisse tail latency spikes aur `503` timeouts aate hain. Ceiling division (`(N + P - 1) / P = 7`) pakka karta hai ki kul capacity (`2,800`) peak demand (`2,500`) se kam na rahe.
:::

:::qa
Load balancer ko kaise pata chalta hai ki kisi mari hui replica par traffic bhejna band karna hai?
---
Load balancer har kuch second mein ek halka health endpoint (jaise `GET /healthz`) poll karta hai. Lagataar failures (jaise `2` failed checks) ke baad woh us node ko unhealthy mark karke active target pool se hata deta hai.
:::

:::qa
Stateless app servers ko horizontally scale karne ke baad aksar agla bottleneck kya banta hai?
---
Shared stateful tier—aksar primary relational database ka CPU, connection pool, ya disk IOPS. Ise connection pooling, Redis caching, read replicas, aur aage chalkar database sharding se kam kiya jaata hai.
:::

:::qa
`N+1` redundancy kya hai aur `7` nodes ke liye yeh kyun zaroori hai?
---
`N+1` (`7` ke bajaye `8` nodes) chalane se yeh pakka hota hai ki agar `2,500` orders/sec ke peak mein `1` node fail ho jaaye ya rolling deploy par jaaye, to bhi bachi `7` nodes bina ek bhi request drop kiye `2,800` orders/sec deti rahein.
:::

## Problems

Autoscaling, load balancing, aur horizontal scaling architecture par yeh official docs padho:

1. [AWS EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html)
2. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
3. [AWS ALB Target Health Checks](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html)
4. [PostgreSQL High Availability and Load Balancing](https://www.postgresql.org/docs/current/high-availability.html)
5. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)
6. [Redis Distributed Caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
