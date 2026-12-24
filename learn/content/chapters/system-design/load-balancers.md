---
title: "Load balancers"
slug: load-balancers
section: system-design
description: "Teen servers pe das requests 4 3 3 print karti hain. Sabse shaant server index 1 hai."
tags: ["load-balancer","round-robin","health-check"]
code: none
---

## Why it matters

Nayi machines jodne ka koi fayda nahi hota agar har caller ek hi machine ka address hardcode karke rakhe. **Load balancer** ek front door ki tarah kaam karta hai jo requests ko servers ke pool mein distribute karta hai aur kisi bhi unhealthy machine ko traffic bhejna turant band kar deta hai. **Round robin** requests ko barabar ghumata hai (`i % 3`), jabki **least connections** abhi chal rahe kaam ko dekhta hai — taaki jis machine pe zero open jobs hon, woh agli request le le chahe round robin use skip kar deta. Production mein callers sirf ek stable endpoint se baat karte hain aur dead machines chupchaap pool se bahar ho jaati hain.

## Definition

**Load balancer** ek front-door proxy hai jo incoming traffic ko backend machines ke **pool** pe distribute karta hai, aur routing se pehle **health checks** se check karta hai ki kaunsi machine jawab de rahi hai — kyunki mari hui machine ko request bhejna front door ki sabse badi galti hai.

3 servers pe 10 requests (`0..9`) ko round robin (`counts[i % 3]`) se bhejne par counts `4, 3, 3` aate hain: server `0` ko ek extra request milti hai kyunki indexes `0, 3, 6, 9` uspe jaate hain. Wahin least connections agar open jobs `[2, 0, 1]` scan kare, to woh minimum load wale index `1` ko chunta hai.

**Layer-4 (L4)** balancer sirf TCP/UDP connection addresses aur ports dekhta hai, jabki **Layer-7 (L7)** balancer HTTP path padh sakta hai (jaise `/health` ko alag handle karna). **Sticky sessions** ek caller ko ek hi machine pe pin kar dete hain — yeh tab madad karta hai jab session state sirf us machine ki memory mein ho, par isse kisi machine ko pool se hatana mushkil ho jaata hai. Load balancer ek extra hop zaroor jodta hai, lekin callers ko individual servers se decouple kar deta hai.

Hamare baseline inputs ke outputs `4 3 3` (round robin) aur `1` (least connections) hain — koi aur number kisi alag input ka result hoga.

## Example

Brute ka matlab pehli seedhi koshish hai: ek badi machine, aur ummeed ki har caller use dhoond lega. Better ka matlab yeh hai ki requests phailao, aur ek kami reh jaati hai, jaise dheemi machine jo phir bhi barabar hissa leti hai, ya aisa pin jo caller ko ek box pe atka de. Optimal ka matlab diagram plus upstream pool config aur math table hai, aur ek aisa number jo aap dubara nikaal sako: 3 servers pe 10 requests 4 3 3 distribute hoti hain, aur open jobs 2, 0, 1 index 1 chunte hain.

:::diagram
title: Request 1 to A, request 2 to B
caption: Round robin sends request 1 to app A and request 2 to app B. A failed health check takes B out of the rotation.
lane: request 1 | balancer | app A
lane: request 2 | balancer | app B
:::

Yahan Layer-7 load balancer pool aur health check contract hai:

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

Design us order mein bolo jise sunne wala check kar sake. Requirement pehle aati hai. Koi bhi zinda machine agali request le sake, aur mari hui rotation se nikal jaaye. Estimate uske baad aata hai. 10 requests. 3 servers. Open jobs 2, 0, aur 1.

Diagram request 1 ko app A bhejta hai aur request 2 ko app B. Failed health check B ko rotation se nikalta hai. Deep dive program hai. 0 se 9 tak ke remainders modulo 3 se 4, 3, aur 3 girte hain. 2, 0, aur 1 ka minimum index 1 pe hai, jahan open count 0 hai. Agar sunne wala request count badle, 4 3 3 dubara nikaalo.

Trade-off woh nuksan hai jo fayde ke saath aata hai. Round robin samjhana aasaan hai aur dheeme server ko khilata reh sakta hai. Least connections dher pe react karta hai aur open kaam ki taazi ginti maangta hai. Sticky sessions memory sessions ko bachati hain aur pinned machine ko hatana mushkil karti hain. Front door khud ek extra hop hai. Yahin ruko.

## Dry run

Requests 0 se 9 lo aur teen servers. Server index remainder modulo 3 hai. Request 0 server 0 pe jaati hai. Request 1 server 1 pe jaati hai. Request 2 server 2 pe jaati hai. Phir cycle dohrati hai. Indexes 0, 3, 6, aur 9 server 0 pe girte hain, isliye woh count 4 hai. Server 1 aur 2 har ek 3 lete hain. 4 3 3 print karo. Phir open jobs padho. Index 0 pe 2 hain. Index 1 pe 0 hai. Index 2 pe 1 hai. Sabse chhota 0 hai, index 1 pe. 1 print karo. Jo health check fail ho woh server is choice se pehle nikal jaata hai. Dono prints ko phir padho aur har digit ko is walk se milao, diagram pe bharosa karne se pehle.

## Common mistakes

- Us server pe kaam bhejna jo health check mein fail ho chuka hai.
- Bilkul barabar counts expect karna jab 10, 3 se divide na ho. Print 4 3 3 hai.
- Sticky sessions use karke phir bhi kehna ki koi bhi machine surakshit tareeke se hat sakti hai.
- Least connections ko round robin se uljhana. Ek open jobs 2, 0, aur 1 dekhta hai. Doosra request numbers pe chalta hai.
- In das requests pe yaad kiya hua 75 ya 140 bol dena.

## Summary

- Load balancer ek front door hai jo requests ko machines pe phailata hai, taaki callers ek address rakhein.
- Das requests aur teen servers round robin pe 4 3 3 print karte hain, kyunki indexes 0, 3, 6, aur 9 server 0 pe girte hain.
- Open jobs 2, 0, aur 1 pe least connections index 1 print karta hai, jis server ka open count 0 hai.
- Failed health check server ko choice se pehle hata deta hai. Layer-7 door path padh sakta hai. Layer-4 door connection dekhta hai.
- Sticky sessions memory session ko bachati hain aur kisi bhi machine ko hatane ka mauka kam karti hain. Door ek hop jodta hai.

Agla chapter proxy aur gateway hai: har hop kya padh sakta hai, connection ya path.

## Practice

1. 10 requests aur 3 servers pe round-robin counts kya hain?

:::answer
4 3 3. Teen servers pe das requests pehle server pe ek extra chhodti hain, kyunki 10, 3 se poori tarah divide nahi hota. Indexes 0, 3, 6, aur 9 woh char hain jo server 0 pe girte hain.
:::

2. Open jobs 2, 0, 1 pe least connections kaun sa index chunta hai?

:::answer
1. Open counts 2, 0, aur 1 hain, aur 0 sabse chhota hai. Woh 0 index 1 pe hai, isliye balancer index 1 chunta hai.
:::

3. Jo server health check fail kare uska kya hota hai?

:::answer
Woh rotation se nikal jata hai. Na round robin use agali request bhejega, na least connections. Diagram app B ko nikalta hai jab check fail ho.
:::

4. Layer-7 balancer woh kya dekhta hai jo layer-4 nahi dekhta?

:::answer
HTTP path aur headers. Woh /health ko checkout call se alag route kar sakta hai. Layer-4 balancer connection dekhta hai, addresses aur ports, aur URL nahi padhta. Counts 4 3 3 alag print rehte hain.
:::

## Interview Q&A

:::qa
Pehle server ka count 4 kyun hai?
---
Das teen ka multiple nahi hai. Requests 0 se 9 tak chalti hain, aur remainder cycle server 0 pe indexes 0, 3, 6, aur 9 pe jaati hai. Yeh doosre do servers se ek visit zyada hai, isliye print 4 3 3 hai. Request count badlo to dubara hisaab karo. Open-job choice alag program hai aur 1 print karti hai.
:::

:::qa
Least connections extra count ke laayak kab hai?
---
Jab servers alag speed pe chalein. Round robin dheeme server ko 10 requests ka barabar hissa khilata rahega. Least connections tab tak rukta hai jab tak us server ka open kaam na gire. Is lesson mein open jobs 2, 0, aur 1 hain, isliye index 1 chuna jaata hai kyunki uska open count 0 hai. Keemat yeh hai ki open kaam ki taazi ginti chahiye.
:::

:::qa
Layer-7 balancer woh kya dekhta hai jo layer-4 nahi dekhta?
---
HTTP path aur headers. Woh /health ko checkout call se alag route kar sakta hai. Layer-4 connection dekhta hai, URL nahi. Dono phir bhi us front door pe hain jo requests ko machines pe phailata hai. Round-robin print 4 3 3 path pe depend nahi karta. Failed health check phir bhi machine ko spread se pehle nikalta hai.
:::

:::qa
Sticky sessions trade-off kyun hain?
---
Woh caller ko us machine pe rakhti hain jahan session memory hai. Us machine ko hatane se session kho jaata hai. Shared store pin ki zarurat hata deta hai, taaki koi bhi zinda machine agali request le sake. Lesson phir bhi round robin ke liye 4 3 3 print karta hai aur sabse shaant open count ke liye 1. Pin un do prints se alag choice hai.
:::

:::qa
Kya balancer latency jodta hai?
---
Haan, ek hop. Fayda yeh hai ki callers ek machine se band nahi rehte aur mari hui machine pool se nikal sakti hai. Hop front door ki keemat hai. Yeh hisaab nahi badalta: 3 servers pe 10 requests phir bhi 4 3 3 print karti hain, aur open jobs 2, 0, aur 1 phir bhi index 1 chunte hain.
:::

:::qa
Agar koi is pool ke liye 75 ya 140 bole to kya kaho?
---
Inputs poochho. Yeh lesson 3 servers pe 10 requests ke liye 4 3 3 print karta hai, aur open jobs 2, 0, aur 1 ke liye 1. Yaad kiya hua 7, ya 75, ya 140, kisi aur assumption ka hai. Jo loop paanch writes mana kare woh chhota check hai, aur yeh is front door ki kamzor picture hai. 10 se, 3 se, aur open array se dubara hisaab karo.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke pages hain jin pe yeh course khada hai.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
