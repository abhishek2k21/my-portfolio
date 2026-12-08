---
title: "Load balancers"
slug: load-balancers
section: system-design
description: "Teen servers pe das requests 4 3 3 print karti hain. Sabse shaant server index 1 hai."
tags: ["load-balancer","round-robin","health-check"]
code: java
---

## Why it matters

Horizontal scaling bekaar hai agar har client ek machine yaad rakhe. Load balancer shared darwaza hai. Use kaam baantna hai, aur us machine ko kaam bhejna band karna hai jo health check mein fail ho. Round robin seedha baantna hai: request i server i mod 3 pe jaati hai. Least connections woh baantna hai jo abhi ke kaam ko dekhta hai. Jis machine pe zero open jobs hon use agali request leni chahiye, chahe round robin use chhod deta. Yeh chapter dono faisle print karta hai.

## Definition

3 servers pe 10 requests round robin se counts 4, 3, aur 3 dete hain. Pehla server ek extra leta hai kyunki 10, 3 se poori tarah divide nahi hota. Program use counts[i % servers] mein rakhta hai. Least connections open jobs 2, 0, 1 scan karta hai aur minimum ka index rakhta hai, jo 1 hai. Health check alag sawal hai: jo server jawab na de use list se hatao, usse pehle ki koi algorithm chale. Mare hue server ko bhejna balancing nahi hai. Layer-4 balancer connection dekhta hai. Layer-7 balancer HTTP path dekh sakta hai aur /health ko kahin aur bhej sakta hai. Sticky sessions client ko ek machine pe chipkate hain. Yeh memory-only session ki madad karta hai aur us promise ko nuksan deta hai ki koi bhi machine mar sake.

Is course ke har design pe wahi char moves lagao. Requirements pehle: kaun call karta hai, kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Estimate doosra hai, aur jo input definition nahi hai woh lesson assumption hai. Woh kisi company ka traffic nahi hai. Assumption ko multiply ke saath likho taaki padhne wala use badal kar hisaab phir chala sake. High-level design diagram hai. Ek box ek machine ya ek store hai. Ek arrow ek hop hai. Anonymous steps ka koi circle nahi hai. Deep dive woh program hai jo build chalati hai. Agar woh 7 print kare, lesson woh division hai jisne 7 banaya. Trade-off number ke baad wali sentence hai: bolo kya tez hua aur kya kharab hua. Cache tez hai aur purana ho sakta hai. Replica zyada reads serve karta hai aur lag kar sakta hai. Shard garam set chhota karta hai aur join mushkil karta hai. Agar aap nuksan ka naam na le sako, drawing adhoori hai.

## Example

Brute force ek bada box hai aur ummeed hai ki woh load sambhal lega. Better step kaam baantta hai aur phir bhi ek garam hissa, ek purani copy, ya ek retry chhod deta hai jo kaam do baar kare. Optimal step diagram aur program hai: shape ke liye boxes aur arrows, aur ek number jo aap lesson assumptions se dubara nikaal sako.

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

Requirements: koi bhi zinda machine agali request le sake, aur mari hui rotation se nikal jaaye. Estimate: 10 requests, 3 servers, open jobs 2, 0, 1. High-level design: request, balancer, app A, app B. Deep dive: remainders 4, 3, 3 girte hain. Minimum open count index 1 pe hai. Trade-off: round robin aasaan hai aur dheeme server pe dher laga sakta hai. Least connections dher pe react karta hai aur open kaam ki taazi ginti maangta hai.

Design us order mein bolo jise sunne wala check kar sake. Requirement ek sentence mein shuru karo: kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Phir assumption awaaz se padho, unit ke saath. Ek second ki rate din ki ginti jaisa claim nahi hai. Program ka print agali sentence hai, aur pencil se wahan pahunchna chahiye. Agar print machines ki ginti hai, division aur upar round bolo. Agar lag hai, subtraction bolo. Agar remainder hai, modulus bolo. Agar product hai, har factor bolo. Diagram number ke baad aata hai taaki boxes result samjhayein. Ek box pe ungli rakho aur bolo woh kya rakhta hai. Ek arrow pe ungli rakho aur bolo woh kya le jaata hai. Phir trade-off ko nuksan ki tarah bolo: kya kharab hua kyunki kuch aur behtar hua. Cache tez hai aur purana ho sakta hai. Replica reads jodta hai aur lag kar sakta hai. Shard machine chhoti karta hai aur kuch queries ko har slice se puchwata hai. Yahin ruko. Vendor ka naam number ko zyada asal nahi banata. Agar sunne wala ek input badle, purani print ki hifazat se pehle dubara hisaab karo. Jo dubara nikaal sake usne chapter samjha. Jo 7, ya 75, ya 140, inputs ke bina yaad kare, assumption hilte hi chook jaayega. Jab file stand-in ho, concept-model ka label rakho. Jo loop paanch writes mana kare woh partitioned cluster nahi hai. Use cluster kehna mana karne se badi galti hai. Agle box pe jaane se pehle print ke saath unit likho, kyunki bina unit ke number adhoora rehta hai. Bolo yeh number machines ki ginti hai, seconds ki duration hai, ya bytes ka size hai, taaki do alag units kabhi ek saath na juden.

## Dry run

Requests 0 se 9. Server index remainder mod 3 hai. Indexes 0, 3, 6, 9 server 0 pe girte hain, isliye count 4 hai. Baaki 3 aur 3 hain. Open jobs: index 0 pe 2, index 1 pe 0, index 2 pe 1. Sabse chhota index 1 hai. 1 print karo. Print ko phir padho aur har digit ko is walk se milao, diagram pe bharosa karne se pehle.

## Common mistakes

- Us server pe balance karna jo health check mein fail ho chuka hai.
- Bilkul barabar counts expect karna jab request count servers se poori tarah divide na ho.
- Sticky sessions use karke phir bhi kehna ki koi bhi machine surakshit tareeke se maar sakte ho.
- Least connections ko round robin se uljhana. Ek open kaam dekhta hai. Doosra nahi.

## Summary

- Load balancer zinda machine chunta hai taaki clients ek address yaad na rakhein.
- Das requests aur teen servers round robin pe 4 3 3 print karte hain.
- Open jobs 2, 0, 1 pe least connections index 1 print karta hai.
- Failed health check server ko choice se pehle hata deta hai.
- Sticky sessions memory sessions ko bachati hain aur kisi bhi machine ko maarne ka mauka kam karti hain.

## Practice

1. RoundRobin kya print karta hai?

:::answer
4 3 3. Teen servers pe das requests pehle server pe ek extra chhodti hain.
:::

2. LeastConn kya print karta hai?

:::answer
1. Open counts 2, 0, aur 1 hain, aur 0 sabse chhota hai.
:::

3. Jo server health check fail kare uska kya hota hai?

:::answer
Woh rotation se nikal jata hai. Koi bhi algorithm use agali request nahi bhejega.
:::

## Interview Q&A

:::qa
Pehle server ka count 4 kyun hai?
---
Das teen ka multiple nahi hai. Remainder cycle server 0 pe doosron se ek baar zyada jaati hai.
:::

:::qa
Least connections extra count ke laayak kab hai?
---
Jab servers alag speed pe chalein. Round robin dheeme server ko khilata rahega. Least connections tab tak rukta hai jab tak us server ka open kaam na gire.
:::

:::qa
Layer-7 balancer woh kya dekhta hai jo layer-4 nahi dekhta?
---
HTTP path aur headers. Woh /health ko checkout call se alag route kar sakta hai. Layer-4 connection dekhta hai, URL nahi.
:::

:::qa
Sticky sessions trade-off kyun hain?
---
Woh client ko us machine pe rakhti hain jahan session memory hai. Us machine ko maarne se session kho jaata hai. Shared store pin ki zarurat hata deta hai.
:::

:::qa
Kya balancer latency jodta hai?
---
Haan, ek hop. Fayda yeh hai ki clients ek machine se band nahi rehte aur mari hui machine pool se nikal sakti hai.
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
