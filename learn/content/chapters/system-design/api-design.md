---
title: "API design"
slug: api-design
section: system-design
description: "Chhe status codes 3 safalta, 2 client errors, aur 1 server error mein girte hain. Do paths numeric id rakhte hain."
tags: ["api","http","status"]
code: java
---

## Why it matters

API naam aur status ka promise hai, verbs ka dher nahi. Resources nouns hain. GET padhta hai. 2xx kehta hai call chali. 4xx kehta hai client ne woh bheja jo server nahi karega. 5xx kehta hai server fail hua. Client us class se decide karta hai ki retry kare ya nahi. 400 ko retry karna aam taur pe wahi galti phir bhejta hai. 500 ko retry shayad ek baar ke laayak ho, ek limit ke saath.

## Definition

StatusClass 200, 201, 400, 404, 500, 200 pe chalta hai. Do hundreds aur ek aur 200 teen safalta hain. 400 aur 404 do client errors hain. 500 ek server error hai. Print 3 2 1 hai. ResourceIds paths ko slashes pe todta hai. /orders/12 aur /orders/12/items ka teesra hissa numeric hai. /health ka nahi. Print 2 hai. GET ko charge ya create nahi karna chahiye. POST create karta hai aur dohrana safe nahi hai jab tak aap idempotency key na jodo, jo agla chapter hai. Id path mein rakho jab URL ek cheez ka naam ho. List ko nakli id nahi chahiye.

Is course ke har design pe wahi char moves lagao. Requirements pehle: kaun call karta hai, kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Estimate doosra hai, aur jo input definition nahi hai woh lesson assumption hai. Woh kisi company ka traffic nahi hai. Assumption ko multiply ke saath likho taaki padhne wala use badal kar hisaab phir chala sake. High-level design diagram hai. Ek box ek machine ya ek store hai. Ek arrow ek hop hai. Anonymous steps ka koi circle nahi hai. Deep dive woh program hai jo build chalati hai. Agar woh 7 print kare, lesson woh division hai jisne 7 banaya. Trade-off number ke baad wali sentence hai: bolo kya tez hua aur kya kharab hua. Cache tez hai aur purana ho sakta hai. Replica zyada reads serve karta hai aur lag kar sakta hai. Shard garam set chhota karta hai aur join mushkil karta hai. Agar aap nuksan ka naam na le sako, drawing adhoori hai.

## Example

Brute force ek bada box hai aur ummeed hai ki woh load sambhal lega. Better step kaam baantta hai aur phir bhi ek garam hissa, ek purani copy, ya ek retry chhod deta hai jo kaam do baar kare. Optimal step diagram aur program hai: shape ke liye boxes aur arrows, aur ek number jo aap lesson assumptions se dubara nikaal sako.

:::diagram
title: GET reads one order
caption: The path names one order, 12. The verb is GET, so the call reads. The body is JSON for order 12, not a list of every order.
lane: client | GET /orders/12 | order service | 200 JSON
:::

Codes 200, 201, 400, 404, 500, aur 200 hain. Har class gino.

```java StatusClass.java run
public class StatusClass {
    public static void main(String[] args) {
        // 2xx is success, 4xx is the client's fault, 5xx is the server's fault
        int[] codes = {200, 201, 400, 404, 500, 200};
        int ok = 0;
        int client = 0;
        int server = 0;
        for (int code : codes) {
            if (code >= 200 && code < 300) ok++;
            else if (code >= 400 && code < 500) client++;
            else if (code >= 500) server++;
        }
        System.out.println(ok + " " + client + " " + server);
    }
}
```

**Expected output**

```output
3 2 1
```

Paths /orders/12, /orders/12/items, aur /health hain. Un paths ko gino jinka teesra hissa digits ho.

```java ResourceIds.java run
public class ResourceIds {
    public static void main(String[] args) {
        // a resource path that carries a numeric id is counted
        String[] paths = {"/orders/12", "/orders/12/items", "/health"};
        int withId = 0;
        for (String path : paths) {
            String[] parts = path.split("/");
            if (parts.length >= 3 && parts[2].matches("\\d+")) withId++;
        }
        System.out.println(withId);
    }
}
```

**Expected output**

```output
2
```

Requirements: client safalta ko apni galti se aur aapke outage se alag kar sake. Estimate: chhe codes, teen paths. High-level design: client, GET /orders/12, order service, 200 JSON. Deep dive: 3 2 1 aur 2 paths jinke paas id hai. Trade-off: seedha 404 client ki madad karta hai aur yeh bata deta hai ki id missing hai. Ek 400 use chhupata hai aur dhundhla hai.

Design us order mein bolo jise sunne wala check kar sake. Requirement ek sentence mein shuru karo: kya zaroor safal hona chahiye, aur kya wait kar sakta hai. Phir assumption awaaz se padho, unit ke saath. Ek second ki rate din ki ginti jaisa claim nahi hai. Program ka print agali sentence hai, aur pencil se wahan pahunchna chahiye. Agar print machines ki ginti hai, division aur upar round bolo. Agar lag hai, subtraction bolo. Agar remainder hai, modulus bolo. Agar product hai, har factor bolo. Diagram number ke baad aata hai taaki boxes result samjhayein. Ek box pe ungli rakho aur bolo woh kya rakhta hai. Ek arrow pe ungli rakho aur bolo woh kya le jaata hai. Phir trade-off ko nuksan ki tarah bolo: kya kharab hua kyunki kuch aur behtar hua. Cache tez hai aur purana ho sakta hai. Replica reads jodta hai aur lag kar sakta hai. Shard machine chhoti karta hai aur kuch queries ko har slice se puchwata hai. Yahin ruko. Vendor ka naam number ko zyada asal nahi banata. Agar sunne wala ek input badle, purani print ki hifazat se pehle dubara hisaab karo. Jo dubara nikaal sake usne chapter samjha. Jo 7, ya 75, ya 140, inputs ke bina yaad kare, assumption hilte hi chook jaayega. Jab file stand-in ho, concept-model ka label rakho. Jo loop paanch writes mana kare woh partitioned cluster nahi hai. Use cluster kehna mana karne se badi galti hai. Agle box pe jaane se pehle print ke saath unit likho, kyunki bina unit ke number adhoora rehta hai. Bolo yeh number machines ki ginti hai, seconds ki duration hai, ya bytes ka size hai, taaki do alag units kabhi ek saath na juden.

## Dry run

200 safalta, 201 safalta, 400 client, 404 client, 500 server, 200 safalta. Yeh 3, 2, 1 hai. Paths: /orders/12 ka teesra hissa 12 hai, /orders/12/items ka teesra hissa 12 hai, /health ka aisa hissa nahi. 2 print karo. Print ko phir padho aur har digit ko is walk se milao, diagram pe bharosa karne se pehle.

## Common mistakes

- Har 4xx ko retry karna. Client wahi kharab request phir bhejega.
- Charge ya create ke liye GET use karna. Read ka retry naya kaam nahi kare.
- Har failure ko 200 aur error field mein chhupana. Status class hi signal hai.
- Path mein verb rakhna jahan noun aur HTTP method pehle se action kehte hon.

## Summary

- 2xx safalta hai, 4xx client ki request hai, 5xx server hai. Print 3 2 1 hai.
- 500 ko limit ke saath retry karo. 400 ko andha retry mat karo.
- Teen lesson paths mein se do numeric id rakhte hain. Print 2 hai.
- GET padhta hai. Woh create ya charge nahi karta.
- 404 seedha hai aur missing id bataata hai. Dhundhla 400 use chhupata hai.

## Practice

1. StatusClass kya print karta hai?

:::answer
3 2 1. Teen codes 2xx hain, do 4xx hain, aur ek 5xx hai.
:::

2. ResourceIds kya print karta hai?

:::answer
2. /orders/12 aur /orders/12/items ka teesra hissa numeric hai. /health ka nahi.
:::

3. Kaun si class careful retry ke laayak hai?

:::answer
5xx, ek limit ke saath. 4xx aam taur pe waise hi fail hoga agar aap use bina badle phir bhejo.
:::

## Interview Q&A

:::qa
Resources nouns kyun hain?
---
URL cheez ka naam hai. Method batata hai aap uske saath kya karte ho. GET ke saath /orders/12 us ek order ko padhta hai. Path mein verb wahi baat do baar kehta hai aur bhatak jata hai.
:::

:::qa
3 2 1 kya ginta hai?
---
Lesson list 200, 201, 400, 404, 500, 200 mein safalta, client errors, aur server errors.
:::

:::qa
400 retry kyun nahi?
---
Server ne call samjhi aur mana kar diya. Wahi bytes phir mana honge. Request badlo, ya ruk jao.
:::

:::qa
Path mein id kab gini jaati hai?
---
Jab teesra hissa, khaali split piece aur resource name ke baad, sirf digits ho. /health us shape tak pahunchta hi nahi.
:::

:::qa
Seedhe 404 ki keemat kya hai?
---
Client jaanta hai id missing hai, jo useful hai, aur attacker jaanta hai id wahan nahi, jo aap nahi chahoge. Dhundhla status dono chhupata hai.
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
