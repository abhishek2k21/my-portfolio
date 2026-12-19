---
title: Stateless services and autoscaling
slug: stateless-and-autoscale
section: system-design
description: "Local in-memory session sirf 1 machine par chalta hai; Redis mein session rakhne se 3 (ya 5) machines mein se koi bhi serve kar sakti hai aur CPU 70% ya queue depth 40 par autoscale hota hai."
tags: [stateless, session, autoscale]
code: none
---

## Why it matters

Agar ek user ka login session kisi ek web server ki RAM mein atka ho, to sirf wahi `1` machine us user ko serve kar sakti hai—traffic spike mein `2` nayi machines jodne se us session ko koi faayda nahi hota, aur us machine ke band hote hi user logout ho jaata hai. Session state ko ek shared store (jaise Redis) mein rakhne se har app server **stateless** ho jaata hai, jisse `3` (ya `5`) mein se koi bhi machine koi bhi request sambhaal sakti hai aur **autoscaling** pakke thresholds (jaise `CPU > 70%` ya `queue depth > 40`) par safely instances jod ya hata sakti hai.

## Definition

Stateless autoscaling compute replicas ko user state se alag karti hai:

- **Stateful (local) session:** Session data process memory (`HashMap`) mein rehta hai. Us session ke liye kaam ki machines sirf `1` hoti hain, load balancer par sticky sessions lagani padti hain, aur deploy ya crash par session kho jaata hai.
- **Stateless service + shared store:** Client sirf ek opaque `session_id` cookie (ya signed JWT) rakhta hai, jabki session data shared Redis cluster mein rehta hai. Fleet ki `3` machines (ya scale-out ke baad `5`) mein se koi bhi agli request serve kar sakti hai.
- **Threshold-based autoscaling:** Scaling policies andaze se nahi, balki pakke metrics par chalti hain—jaise `N` lagataar minutes tak `avg_cpu > 70%` ya `queue_depth > 40`, saath mein flapping rokne ke liye cooldown window.

## Example

Interview mein **brute**, **better**, aur **optimal** ke order mein samjhao:

- **Brute:** Round-robin load balancing ke saath har server ki local RAM mein login sessions rakhna. User Server 1 par login karta hai, uski agli request Server 2 par girkar `401 Unauthorized` deti hai, aur spike mein naye servers jodne se madad nahi milti.
- **Better:** Load balancer par **sticky sessions** (cookie affinity) lagao taaki user Server 1 se chipka rahe. Jab tak Server 1 zinda hai kaam chalta hai, par har session ke liye useful capacity abhi bhi `1` hai, autoscaling purane users ko naye pods par nahi bhej sakti, aur rolling deploys logins gira dete hain.
- **Optimal:** Sessions ko TTL (`e.g. 30 min`) ke saath **shared Redis store** mein bahar rakho, jisse har app pod `100%` stateless (`3` mein se `3` ya `5` mein se `5` pods koi bhi user serve karein) ho jaati hai, aur `CPU > 70%` ya `queue_depth > 40` par chalne wala **autoscaler** lagao jo scale-in par graceful `SIGTERM` draining kare.

:::diagram
title: Externalized Redis sessions kisi bhi stateless node ko request serve karne dete hain
caption: Load balancer requests ko 3 stateless app nodes mein se kisi par bhi bhejta hai. Teeno nodes ek hi shared Redis store se session cookie padhti hain, jisse safe autoscale-out aur scale-in hota hai.
lane: client cookie | load balancer | stateless pods (3) | shared redis store
:::

Yahan HTTP session cookie contract, Redis session record, aur Kubernetes HPA autoscale policy hai:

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
      threshold: 70 # 60% CPU par scale-out NAHI hota
    - metric: queue_depth
      threshold: 40 # Depth > 40 hone par capacity judti hai
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Local session reach | `3`-node fleet, session pod 1 ki RAM mein | Sirf `1` node woh session serve kar sakti hai |
| Shared Redis session reach | `3`-node fleet, session Redis mein | Sabhi `3` nodes serve karti hain (`5`-node pe `5`) |
| CPU below threshold | Pool `CPU = 60%`, threshold `70%` | `0` nodes jode gaye (`> 70%` ka wait) |
| Queue depth crossed | `queue_depth = 45`, threshold `40` | Scale-out trigger hota hai (`+1` ya zyada pods) |
| Redis session hop | Har request pe `1` `GET` (`~1 ms` in-AZ) | `0`-downtime rolling deploys mumkin |

## Dry run

Ek user ko login karte aur `3`-node fleet (`pod-1`, `pod-2`, `pod-3`) par jaate hue trace karo. `POST /login` par `pod-1` user ko authenticate karta hai, shared Redis mein `ttl = 1800 s` ke saath `sess:sess_9f82a1c4` likhta hai, aur `Set-Cookie: sid=sess_9f82a1c4; HttpOnly; Secure` lautata hai. Do second baad load balancer user ka `GET /v1/profile` `pod-2` par bhejta hai. Kyunki `pod-2` stateless hai, woh `sid` nikaalta hai, `~1 ms` mein Redis se `sess:sess_9f82a1c4` padhta hai, aur `200 OK` deta hai. Isi beech traffic badhta hai: pool CPU `60%` hai (`70%` threshold se neeche, isliye CPU scale-out nahi chalta), par `queue_depth` `45` par pahunch jaata hai (`40` ka threshold paar). Autoscaler `pod-4` aur `pod-5` (`5`-node fleet) jodta hai, aur sabhi `5` pods turant purane sessions serve karne lagti hain. Traffic ghatne par `pod-1` chal rahi requests drain karke bina ek bhi user ko logout kiye band ho jaata hai.

## Common mistakes

- Statelessness ke bajaye hamesha ke liye sticky sessions par bharosa karna, jo purane users ko bhari nodes par fasa deta hai aur deploys mein toot jaata hai.
- Pakke reproducible thresholds (`CPU > 70%` ya `queue_depth > 40`) ke bajaye andaze ("page dheema lag raha hai") par scale-out karna.
- `70%` threshold set hone par bhi `60%` CPU par scale-out kar dena, ya cooldown window na rakhna jisse fleet baar-baar upar-neeche hoti rahe.
- Shared Redis store ki availability ko bhool jaana: sessions Redis mein jaate hi har authenticated request Redis latency aur failover par depend karti hai.
- Scale-in par chal rahi HTTP requests drain (`preStop` / `SIGTERM` grace period) kiye bina pods ko turant maar dena.

## Summary

- **Local vs. shared:** Local in-memory session sirf `1` machine serve kar sakti hai; shared Redis session fleet ki sabhi `3` (ya `5`) machines serve kar sakti hain.
- **Stateless compute:** Client cookie mein sirf opaque `session_id` rakho aur session state bahar store karo taaki koi bhi replica badli ja sake.
- **Explicit thresholds:** Autoscaling ko naape ja sakne wale thresholds—jaise `CPU > 70%` ya `queue_depth > 40`—par chalao aur `CPU = 60%` par ruko.
- **Safe scale-in:** Stateless pods autoscaler ko in-flight requests drain karne ke baad bina ek bhi login khoye extra instances hatane deti hain.
- **Trade-off:** Sessions bahar rakhne se sticky-session ki dikkat khatam hoti hai, par `~1 ms` ka Redis hop judta hai aur Redis tier-1 dependency ban jaata hai.

## Practice

1. Ek fleet `3` se `5` app servers par scale hoti hai. Agar ek purane user ka session local RAM mein ho vs. shared Redis mein ho, to kitne servers us session ko serve kar sakte hain?

:::answer
Local RAM ke saath abhi bhi sirf `1` server (wahi jiske paas session hai). Shared Redis ke saath sabhi `5` servers turant us session ko serve kar sakte hain.
:::

2. Aapki autoscale policy `CPU > 70%` ya `queue_depth > 40` par trigger hoti hai. Abhi `CPU = 60%` aur `queue_depth = 45` hai. Kya autoscaler ko nayi node jodni chahiye?

:::answer
Haan. Bhale hi `CPU` (`60%`) `70%` se kam hai, `queue_depth` (`45`) ne `40` ka threshold paar kar liya hai, isliye backlog badhne se pehle queue-depth trigger capacity jod dega.
:::

3. Autoscalers pods jodne ya hatane ke baad cooldown period (jaise `120` seconds) kyun rakhte hain?

:::answer
Naye pods ko boot hone, caches warm karne, aur average CPU/queue depth neeche laane mein samay lagta hai. Cooldown ke bina autoscaler baar-baar purana high metric dekh kar bekaar mein extra pods kholta rahega (flapping).
:::

## Interview Q&A

:::qa
Sticky sessions autoscaling strategy ke roop mein fail kyun hoti hain?
---
Sticky sessions user ko `1` khaas server se baandh deti hain. Spike mein naye servers jodne par bhi purane users bheed wale purane boxes par atke rehte hain; aur agar koi purana box scale-in ho jaaye ya crash kare, to sabhi pinned users ke sessions kho jaate hain.
:::

:::qa
Stateless service local memory ke bina requests ko authenticate kaise karti hai?
---
Ya to `HttpOnly` cookie mein ek opaque `session_id` rakho aur shared Redis cluster se session object padho (`~1 ms`), ya cryptographically signed stateless JWT issue karo jisme user ke claims hon (jahan zero store lookups ke badle instant revocation chhodna padta hai).
:::

:::qa
Agar shared Redis session store down ho jaaye to kya hoga?
---
Har stateless pod session state tak pahunch kho degi, jisse authenticated calls fail hone lagengi jab tak Redis multi-AZ replicated cluster mein automatic failover ke saath na ho. State ko local RAM se bahar nikaalne ka yahi mukhya trade-off hai.
:::

:::qa
Kaun se metrics achhe autoscaling triggers bante hain?
---
Resource saturation (`CPU > 70%`), work backlog (`queue_depth > 40`), ya per-pod request latency/concurrency ka mishran use karo. CPU aur queue depth ko saath rakhne se woh I/O-bound bottlenecks pakad mein aate hain jahan CPU kam (`60%`) dikhta hai par requests jama hoti rehti hain.
:::

:::qa
Autoscaling jab ek pod hatati hai to active requests drop hone se kaise bachaate hain?
---
Graceful shutdown lagao: scale-in par load balancer pod ko target pool se hata deta hai, nayi requests bhejna band karta hai, aur `SIGTERM` drain window (jaise `30 s`) ka wait karta hai taaki chal rahi requests process band hone se pehle saaf khatam ho jaayein.
:::

## Problems

Autoscaling, session externalization, aur load-balancer draining par yeh official docs padho:

1. [AWS EC2 Auto Scaling Policies](https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-scale-based-on-demand.html)
2. [AWS ALB Target Connection Draining](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#deregistration-delay)
3. [Redis Session Management](https://redis.io/glossary/session-management/)
4. [HTTP Cookies (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies)
5. [Set-Cookie Header (RFC 6265)](https://www.rfc-editor.org/rfc/rfc6265.html)
6. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)
