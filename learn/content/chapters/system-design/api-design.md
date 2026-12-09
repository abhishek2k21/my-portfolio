---
title: "API design"
slug: api-design
section: system-design
description: "Chhe status codes 3 safalta, 2 client errors, aur 1 server error mein girte hain, aur do paths numeric id rakhte hain."
tags: ["api","http","status"]
code: java
---

## Why it matters

Do programs ko ek tai naam chahiye aur ek status chahiye. Verbs ka dher kaafi nahi hai. Cheez ka naam noun hai. GET padhta hai. 2xx kehta hai call chali. 4xx kehta hai client ne woh bheja jo server nahi karega. 5xx kehta hai server fail hua. Client us class se decide karta hai ki retry kare ya nahi. 400 ko retry karna aam taur pe wahi galti phir bhejta hai. 500 ko retry shayad ek baar ke laayak ho, ek limit ke saath. Asli job mein yeh farq client ke retry rule mein dikhta hai.

## Definition

API woh tai hua tarika hai jisse ek program doosre program se kuch maangta hai.

Naam resource ka hai. Method kaam batata hai. GET padhta hai. GET ko charge ya create nahi karna chahiye. Read ka retry naya kaam nahi karta. POST create karta hai. POST dohrana safe nahi hai jab tak server ek key yaad na rakhe. Woh key agle chapter ka topic hai. Id path mein rakho jab URL ek cheez ka naam ho. List ko nakli id nahi chahiye.

StatusClass 200, 201, 400, 404, 500, aur 200 pe chalta hai. Do hundreds aur ek aur 200 teen safalta hain. 400 aur 404 do client errors hain. 500 ek server error hai. Print 3 2 1 hai. 2xx safalta hai, 200 se 299 tak. 4xx client ki galti hai, 400 se 499 tak. 5xx server hai, 500 se aage.

ResourceIds paths ko slashes pe todta hai. /orders/12 aur /orders/12/items ka teesra hissa numeric hai. /health ka nahi. Print 2 hai. Teesra hissa khaali piece aur resource name ke baad aata hai. /orders/12 mein woh hissa 12 hai.

Requirement yeh hai. Client safalta ko apni galti se alag kare. Client aapke outage se bhi alag kare. Estimate chhe codes hain. Teen paths hain. Yeh kisi company ka traffic nahi hai.

## Example

Brute ka matlab pehla seedha tarika hai. Yahan brute path mein verb rakhna hai, aur har failure ko 200 ke saath error field mein chhupana hai. Client ko pata nahi chalta retry kare ya nahi.

Better ka matlab usse behtar kadam hai, jo ab bhi ek kharabi chhodta hai. Better mein status codes hain. Phir bhi aap har 4xx ko retry karte ho. Ya GET se charge karte ho. Wahi galti phir jaati hai.

Optimal ka matlab woh tarika hai jise aap lesson ke numbers se dubara nikaal sako. Optimal mein diagram GET se ek order padhta hai. Ek program 3 2 1 print karta hai. Doosra program 2 print karta hai.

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

StatusClass ka hisaab class ka hai. 200 safalta hai. 201 safalta hai. 400 client hai. 404 client hai. 500 server hai. Aakhri 200 phir safalta hai. Teen, do, ek. Print 3 2 1 hai. 201 create ki safalta hai. 200 read ki safalta hai. Dono 2xx hain. 404 seedha kehta hai id missing hai. Dhundhla 400 use chhupata hai.

ResourceIds ka hisaab path ka hai. Slash pe todo. /orders/12 ka teesra hissa 12 hai. Woh digits hain. /orders/12/items ka teesra hissa bhi 12 hai. Items uske baad aata hai. /health itna lamba nahi hai. Teesra numeric hissa nahi milta. Print 2 hai.

Diagram padho. Client box hai. GET /orders/12 agla box hai. Order service agla box hai. 200 JSON aakhri box hai. Path ek cheez ka naam hai. Verb read hai. Body us ek order ka JSON hai. Har order ki list nahi hai.

Trade-off yeh hai. Seedha 404 client ki madad karta hai. Yeh bata deta hai ki id missing hai. Attacker ko bhi pata chal jaata hai ki id wahan nahi. Dhundhla 400 dono chhupata hai. Dono side bolo.

Design is order mein bolo. Requirement pehle. Client teen classes alag kare. Phir assumptions. Chhe codes. Teen paths. Phir print. 3 2 1 status ka hai. 2 id wale paths ka hai. Phir diagram. Ungli path pe rakho aur bolo yeh ek order ka naam hai.

Agar sunne wala ek code badal de, purana 3 2 1 mat bolo. Dubara gino. Jo 7, ya 75, ya 140, inputs ke bina yaad kare, assumption hilte hi chook jaayega. Jo dubara nikaal sake usne chapter samajh liya.

Print ke saath unit likho. 3, 2, aur 1 codes ki ginti hai. 2 paths ki ginti hai. Yeh milliseconds nahi hain. Vendor ka naam number ko zyada asal nahi banata.

Agar file sirf ek chhota model ho, use concept-model ka label do. Jo loop paanch writes mana kare, woh partitioned cluster nahi hai. Yahan program cluster nahi chala raha. Woh 3 2 1 aur 2 print kar raha hai.

## Dry run

200 safalta. 201 safalta. 400 client. 404 client. 500 server. 200 safalta. Yeh 3, 2, 1 hai. 3 2 1 print karo. Paths pe jao. /orders/12 ka teesra hissa 12 hai. /orders/12/items ka teesra hissa 12 hai. /health ka aisa hissa nahi. 2 print karo. GET is path pe padhta hai. Woh create nahi karta. Print ko phir padho. Har digit ko is walk se milao. Diagram tab dekho jab path ek id dikhaaye.

## Common mistakes

- Har 4xx ko retry karna. 400 aur 404 client ki request hain. Client wahi kharab request phir bhejega.
- Charge ya create ke liye GET use karna. Read ka retry naya kaam nahi kare. GET /orders/12 sirf padhta hai.
- Har failure ko 200 aur error field mein chhupana. Status class hi signal hai. 3 2 1 tab bigad jaata hai jab sab 200 ban jaayein.
- Path mein verb rakhna jahan noun aur HTTP method pehle se action kehte hon. /orders/12 kaafi hai.

## Summary

- API woh tai hua tarika hai jisse ek program doosre se kuch maangta hai. Naam noun hai. Method kaam hai.
- 2xx safalta hai, 4xx client ki request hai, 5xx server hai. Chhe codes ka print 3 2 1 hai.
- 500 ko limit ke saath retry karo. 400 ko andha retry mat karo. 404 missing id batata hai. Dhundhla 400 use chhupata hai.
- Teen lesson paths mein se do numeric id rakhte hain. /orders/12 aur /orders/12/items. Print 2 hai. /health nahi.
- GET padhta hai. Woh create ya charge nahi karta. POST naya kaam hai jab tak key na ho.

Agla chapter wahi request do baar bhejne ko ek baar jaisa banata hai. Bina uske POST ka retry doosra kaam bana sakta hai.

## Practice

1. StatusClass kya print karta hai?

:::answer
3 2 1. Teen codes 2xx hain, 200, 201, aur aakhri 200. Do 4xx hain, 400 aur 404. Ek 5xx hai, 500.
:::

2. ResourceIds kya print karta hai?

:::answer
2. /orders/12 aur /orders/12/items ka teesra hissa numeric hai. Dono pe woh hissa 12 hai. /health ka teesra numeric hissa nahi hai.
:::

3. Kaun si class careful retry ke laayak hai?

:::answer
5xx, ek limit ke saath. 500 shayad dubara chal sake. 4xx aam taur pe waise hi fail hoga agar aap use bina badle phir bhejo. 400 ko andha retry mat karo.
:::

## Interview Q&A

:::qa
Resources nouns kyun hain?
---
URL cheez ka naam hai. Method batata hai aap uske saath kya karte ho. GET ke saath /orders/12 us ek order ko padhta hai. Path mein verb wahi baat do baar kehta hai aur bhatak jata hai. Noun aur method kaafi hain.
:::

:::qa
3 2 1 kya ginta hai?
---
Lesson list 200, 201, 400, 404, 500, 200 mein safalta, client errors, aur server errors. Teen 2xx hain. Do 4xx hain. Ek 5xx hai. Print yahi ginti hai. Yeh milliseconds nahi hain.
:::

:::qa
400 retry kyun nahi?
---
Server ne call samjhi aur mana kar diya. Wahi bytes phir mana honge. Request badlo, ya ruk jao. 404 bhi client ki class hai. 500 alag hai, kyunki server fail hua, aur ek limit ke saath retry soch sakte ho.
:::

:::qa
Path mein id kab gini jaati hai?
---
Jab teesra hissa, khaali split piece aur resource name ke baad, sirf digits ho. /orders/12 aur /orders/12/items dono yeh test paas karte hain. /health us shape tak pahunchta hi nahi. Isliye print 2 hai, 3 nahi.
:::

:::qa
Seedhe 404 ki keemat kya hai?
---
Client jaanta hai id missing hai, jo useful hai, aur attacker jaanta hai id wahan nahi, jo aap nahi chahoge. Dhundhla 400 dono chhupata hai. Dono side bolo. Sirf client ki madad mat bolo.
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
