---
title: "Load balancers"
slug: load-balancers
section: system-design
description: "Teen servers pe das requests 4 3 3 print karti hain. Sabse shaant server index 1 hai."
tags: ["load-balancer","round-robin","health-check"]
code: java
---

## Why it matters

Machines jodna kam kaam karta hai agar har caller unmein se ek yaad rakhe. Load balancer ek aisa front door hai jo requests ko machines pe phailata hai. Use us machine ko kaam bhejna band karna hai jo health check mein fail ho. Round robin seedha phailana hai: request i server i modulo 3 pe jaati hai. Least connections abhi ke kaam ko dekhta hai. Jis machine pe zero open jobs hon use agali request leni chahiye, chahe round robin use chhod deta. Asli job mein callers ek address use karte hain, aur jo machine jawab dena band kare woh pool se nikal jaati hai.

## Definition

Load balancer ek front door hai jo requests ko machines pe phailata hai. Uske peeche ki machines pool hain. Health check poochta hai ki machine jawab de rahi hai ya nahi. Jo machine check fail kare woh list se nikal jaati hai, dono spreads se pehle. Mari hui machine ko kaam bhejna front door ki chook hai.

3 servers pe 10 requests round robin se counts 4, 3, aur 3 dete hain. Pehla server ek extra leta hai kyunki 10, 3 se poori tarah divide nahi hota. Program use counts[i % servers] mein rakhta hai. Requests 0 se 9 tak woh das hain. Indexes 0, 3, 6, aur 9 server 0 pe girte hain, isliye woh count 4 hai. Least connections open jobs 2, 0, aur 1 scan karta hai aur minimum ka index rakhta hai, jo 1 hai.

Layer-4 balancer connection dekhta hai. Layer-7 balancer HTTP path dekh sakta hai aur /health ko kahin aur bhej sakta hai. Sticky sessions caller ko ek machine pe chipkate hain. Yeh us session ki madad karta hai jo sirf us machine ki memory mein hai, aur kisi bhi machine ko hatane ka mauka kam karta hai. Balancer ek hop jodta hai. Fayda yeh hai ki callers ek machine se band nahi rehte.

Yahan prints 4 3 3 aur 1 hain. Yaad kiya hua 7, ya 75, ya 140, kisi aur input ka hai. Jo loop paanch writes mana kare woh chhota check hai. Woh is front door ki kamzor picture hai.

## Example

Brute ka matlab pehli seedhi koshish hai: ek badi machine, aur ummeed ki har caller use dhoond lega. Better ka matlab yeh hai ki requests phailao, aur ek kami reh jaati hai, jaise dheemi machine jo phir bhi barabar hissa leti hai, ya aisa pin jo caller ko ek box pe atka de. Optimal ka matlab diagram aur dono programs hain, aur ek aisa number jo aap dubara nikaal sako: 3 servers pe 10 requests 4 3 3 print karti hain, aur open jobs 2, 0, 1 index 1 chunte hain.

:::diagram
title: Request 1 to A, request 2 to B
caption: Round robin sends request 1 to app A and request 2 to app B. A failed health check takes B out of the rotation.
lane: request 1 | balancer | app A
lane: request 2 | balancer | app B
:::

Das requests aur teen servers. Round robin request number ka remainder use karta hai.

```java RoundRobin.java run
public class RoundRobin {
    public static void main(String[] args) {
        // round robin hands the next request to the next server in order
        int servers = 3;
        int requests = 10;
        int[] counts = new int[servers];
        for (int i = 0; i < requests; i++) counts[i % servers]++;
        System.out.println(counts[0] + " " + counts[1] + " " + counts[2]);
    }
}
```

**Expected output**

```output
4 3 3
```

Open jobs 2, 0, aur 1 hain. Chunne wala sabse chhote ko leta hai.

```java LeastConn.java run
public class LeastConn {
    public static void main(String[] args) {
        // least connections picks the server with the fewest open jobs
        int[] open = {2, 0, 1};
        int pick = 0;
        for (int i = 1; i < open.length; i++) {
            if (open[i] < open[pick]) pick = i;
        }
        System.out.println(pick);
    }
}
```

**Expected output**

```output
1
```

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

1. RoundRobin kya print karta hai?

:::answer
4 3 3. Teen servers pe das requests pehle server pe ek extra chhodti hain, kyunki 10, 3 se poori tarah divide nahi hota. Indexes 0, 3, 6, aur 9 woh char hain jo server 0 pe girte hain.
:::

2. LeastConn kya print karta hai?

:::answer
1. Open counts 2, 0, aur 1 hain, aur 0 sabse chhota hai. Woh 0 index 1 pe hai, isliye chooser 1 print karta hai.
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
