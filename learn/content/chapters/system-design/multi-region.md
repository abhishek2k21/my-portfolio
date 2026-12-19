---
title: "Multi-region and active-active"
slug: multi-region
section: system-design
description: "Distances 20, 80, aur 150 ms mein geo-router nearest index 0 (20 ms) chunta hai, aur dono regions ke concurrent writes conflict flag 1 banate hain."
tags: ["multi-region", "active-active", "conflict"]
code: none
---

## Why it matters

Do shehron mein machines ke alag clusters hon to user paas wale region ko chunta hai, lekin dono jagah writes lene pe ek hi sach banana mushkil ho jaata hai. Interviewer poochta hai ki dono regions likhein to kaun si value rehti hai. Asli job mein door wala user active-passive writer tak ka `150 ms` distance bharta hai, jabki paas wala standby region sirf `20 ms` door khada rehta hai.

## Definition

Region ek alag geographic location pe chalne wala independent infrastructure cluster hai. Active-passive mein sirf ek primary region writes leta hai aur doosra standby bankar replication copy rakhta hai; writer girne par failover standby ko promote karta hai, par promotion tak writes rukti hain aur conflict kabhi nahi banta.

Active-active mein dono regions writes lete hain aur geo-routing user ko sabse kam latency wale region (`20 ms` vs `80 ms` vs `150 ms`) pe bhejti hai. Cross-region replication single-region se dheemi hoti hai, isliye Region A ki nayi likhai ko Region B mein turant local read ka wada nahi karna chahiye. Jab replication pahunchne se pehle dono regions ek hi key likh dein, to write conflict (`1`) banta hai, jise Last-Write-Wins (HLC/clock ke saath) ya CRDT merge se resolve karna padta hai.

| | Active-passive | Active-active |
| --- | --- | --- |
| Kya hai | Ek region likhta hai, doosra standby | Dono regions writes lete hain |
| Write latency | Door wala user `150 ms` bharta hai | User nearest region (`20 ms`) pe likhta hai |
| Conflict | Zero, kyunki ek hi writer hai | Concurrent writes pe conflict (`1`) banta hai |
| Kab use karo | Strict single-writer order chahiye | Low-latency local writes aur conflict rule ho |

## Example

Brute tarika hai active-passive setup mein saari writes ek hi door wale region (`150 ms`) pe bhejna, jabki user se `20 ms` door standby cluster idle baitha ho. Order safe rehta hai, par door wale users ko har write slow lagti hai.

Better tarika hai active-active geo-routing lagana taaki user `index 0` (`20 ms`) pe likhe, par conflict resolution rule na likhna — jisse concurrent writes mein ek user ki update chupke overwrite ho jaati hai.

Optimal tarika hai geo-routing ke saath hybrid logical clock (HLC) ya CRDT-based conflict resolution aur session pinning taaki user ko apni hi write turant dikhe (read-your-own-writes).

:::diagram
title: User paas wale region pe jaata hai
caption: Geo router user ko nearest region pe bhejta hai, dono regions writes lete hain, aur replication baad mein doosre region tak pahunchti hai.
lane: user | geo router | region A | region B
:::

Geo-routing aur multi-region conflict policy ka YAML contract aisa dikhta hai:

```yaml
multi_region_policy:
  mode: active_active
  regions:
    - id: ap-south-1
      rtt_ms: 20
    - id: eu-west-1
      rtt_ms: 80
    - id: us-east-1
      rtt_ms: 150
  conflict_resolution: last_write_wins_hlc
  read_consistency: session_pin_after_write
```

Replication se pehle dono regions mein same key likhne par conflict detection ka JSON payload:

```json
{
  "key": "cart:usr_42",
  "nearest_region_index": 0,
  "nearest_rtt_ms": 20,
  "wrote_region_a": true,
  "wrote_region_b": true,
  "conflict_detected": true
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Nearest region RTT | Distances `[20, 80, 150]` ms | `20 ms` (region index `0`) |
| Active-passive far RTT | Writer at index `2` | `150 ms` per write |
| Cross-region replication lag | Region A <-> Region B | `80–150 ms` async window |
| Concurrent write conflict | Both `wroteA` and `wroteB` in 80 ms | Conflict flag `1` (resolution needed) |
| Active-passive failover RTO | Health check + DNS promotion | ~30 seconds write pause |

## Dry run

Maan lo regions ki distances `[20, 80, 150]` ms hain. Geo-router `best = 0` se compare karke `20 ms` wale Region A (`index 0`) ko chunta hai. User `cart:usr_42` Region A pe update karta hai, aur `80 ms` replication window ke andar ek doosra device Region B pe wahi key update kar deta hai. Dono flags `wroteA = 1` aur `wroteB = 1` hone se conflict flag `1` raise hota hai. System HLC timestamp ya CRDT merge rule se dono updates ko reconcile karta hai, aur user ke session ko kuch seconds Region A pe pin rakhta hai taaki stale read na mile. Agar sirf ek region ne likha hota (`wroteB = 0`), to conflict flag `0` rehta aur async replication binā merge ke copy complete kar deti.

## Common mistakes

- Dono regions pe concurrent write hone ke baad bhi conflict ko zero maan lena.
- Region A mein abhi hui write ko Region B pe bina replication lag ke local read ka wada kar dena.
- Active-passive ke standby region ko active writer samajh lena.
- Wall-clock Last-Write-Wins ko bina NTP/HLC clock skew check ke safe maan lena.
- Lesson ki `[20, 80, 150]` ms list ko kisi cloud provider ka fixed map samajh lena.

## Summary

- **Nearest region.** Distances `20, 80, 150` ms mein geo-router `index 0` (`20 ms`) chunta hai.
- **Active-passive.** Ek region likhta hai aur standby wait karta hai; conflict zero rehta hai par failover pe writes rukti hain.
- **Active-active.** Dono regions local writes lete hain aur user ko kam latency milti hai.
- **Write conflict.** Replication se pehle dono regions same key likhein to conflict `1` banta hai, jise LWW/HLC ya CRDT se resolve karna hota hai.
- **Replication lag.** Cross-region copy dheemi hoti hai, isliye session pinning se read-your-own-writes bachate hain.

## Practice

1. Agar teen regions ki distances `[90, 40, 150]` ms hon, to geo-router kaun sa region index chunega?

:::answer
Index `1` (`40 ms`), kyunki `40` sabse chhoti latency hai. Lesson ke `[20, 80, 150]` array mein sabse chhota `20` tha isliye wahan index `0` aaya.
:::

2. Active-passive setup mein write conflict kyun nahi banta, aur uski keemat kya hai?

:::answer
Kyunki sirf ek primary region writes accept karta hai aur standby sirf replication copy rakhta hai. Iski keemat yeh hai ki door wale users ko writer tak ki poori latency (`150 ms`) bharni padti hai aur failover ke dauran writes rukti hain.
:::

3. Active-active mein `wroteA = 1` aur `wroteB = 1` hone par sirf `Last-Write-Wins` pe bharosa karna risky kyun hai?

:::answer
Do regions ki physical clocks thodi aage-peeche (clock skew) ho sakti hain, jisse purani write ka timestamp naya dikh sakta hai aur nayi write overwrite ho sakti hai. Isliye HLC ya CRDT merge use karte hain.
:::

## Interview Q&A

:::qa
Geo-routing active-active architecture mein latency kaise kam karti hai?
---
Geo-routing DNS ya anycast se user ki latency check karke sabse paas wale healthy region (`index 0`, `20 ms`) pe bhejti hai, taaki user ko door wale `150 ms` region tak round-trip na karna pade.
:::

:::qa
Active-passive aur active-active mein kab kaun sa chunein?
---
Jab financial ledger ya strict single-writer ordering chahiye aur failover wait chal sakta ho, tab active-passive chuno. Jab global users ko low-latency local writes chahiye aur conflict resolution rule (LWW/CRDT) tay ho, tab active-active chuno.
:::

:::qa
Cross-region replication lag se stale reads kaise rokte hain?
---
Write ke baad user ke session ko kuch seconds ke liye usi region pe pin kar dete hain (read-your-own-writes), ya critical reads ko primary/quorum pe route karte hain jab tak replication complete na ho.
:::

:::qa
Write conflict kab banta hai aur isse kaise resolve karte hain?
---
Jab replication poori hone se pehle do regions ek hi key pe write accept kar lein. Ise Last-Write-Wins (Hybrid Logical Clocks ke saath), CRDTs (jaise shopping cart set merge), ya application-level conflict UI se resolve karte hain.
:::

:::qa
Active-passive failover ke dauran split-brain kaise rokte hain?
---
Fencing tokens ya lease-based consensus use karke purane primary ko step down karwaya jaata hai before standby ko naya writer promote kiya jaaye, taaki dono ek saath writes na lein.
:::

:::qa
Multi-region setup mein data residency aur compliance kaise handle karte hain?
---
Kai countries user data ko apni geographic boundary ke andar rakhna mandatory karti hain. Iske liye geo-routing ko tenant shard mapping ke saath jodte hain, taaki EU users ka data sirf `eu-west-1` mein store aur replicate ho, jabki global metadata hi cross-region sync ho.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke pages hain jin pe yeh course khada hai.

1. [Amazon DynamoDB Global Tables](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GlobalTables.html)
2. [Amazon Route 53 latency-based routing](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-latency.html)
3. [PostgreSQL high availability and failover](https://www.postgresql.org/docs/current/high-availability.html)
4. [PostgreSQL replication](https://www.postgresql.org/docs/current/warm-standby.html)
5. [Redis Active-Active Geo-Distribution](https://redis.io/docs/latest/operate/rs/databases/active-active/)
6. [HTTP Cache-Control and stale responses (RFC 9111)](https://www.rfc-editor.org/rfc/rfc9111.html)
