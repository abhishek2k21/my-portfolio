---
title: "Idempotency"
slug: idempotency
section: system-design
description: "Wahi key 140 charge karti hai, aur bina key ke wahi amounts 240 charge karte hain."
tags: ["idempotency","retry","key"]
code: none
---

## Why it matters

Network timeout yeh nahi batata ki server ne card charge kiya ya request pehle hi drop ho gayi. Client natural taur par retry bhejta hai, aur agar server bina soche har retry process kare to user ko ek timeout ke liye do baar paise dene padte hain. Is lesson mein hum teen amounts trace karte hain — 100, 100, aur 40: bina memory ke yeh 240 ban jaate hain, jabki idempotency key ke saath doosra 100 skip ho jaata hai aur total 140 rehta hai. Production mein yeh har payment retry pe dikhta hai: safe handler purani keys yaad rakhta hai, jabki naive handler har aane wala amount jod deta hai.

## Definition

**Idempotency** ka matlab hai ki ek hi request ko do ya zyada baar bhejne par bhi server-side effect wahi rahe jo ek baar bhejne par hota hai.

Ise achieve karne ke liye client ek unique key bhejta hai, jise server pehli koshish ke result ke saath store kar leta hai. Jab wahi key retry ke saath dubara aati hai, to server business logic dubara chalane ke bajaye stored response wapas kar deta hai. Agar hum ek set rakhein jahan `set.add` sirf pehli baar `true` deta hai, to pehla `k1` 100 jodta hai, duplicate `k1` kuch nahi jodta, aur `k2` 40 jodta hai — total 140 rehta hai. Bina key check ke teeno requests judkar `100 + 100 + 40 = 240` ban jaati hain.

HTTP mein `PUT` aur `DELETE` natural taur par idempotent hote hain kyunki unhe repeat karne se resource ki state wahi rehti hai, jabki `POST` tab tak idempotent nahi hota jab tak aap server-stored idempotency key na jodo. Yeh key kam se kam utni der store rehni chahiye jitni der client retry kar sake — 1 second baad key expire karne se late retry double charge ban jaata hai. Saath hi, sirf boolean flag nahi balki poora response payload store karo taaki retry pe wahi status code aur body wapas mil sake.

Requirement bilkul clear hai: ek user action sirf ek baar charge hona chahiye, chahe timeout ke baad client use dubara bheje. Hamare baseline inputs (`100, 100, 40` amounts aur `k1, k1, k2` keys) mein key check hatate hi total 140 se 240 ho jaata hai.

## Example

Brute ka matlab pehla seedha tarika hai. Yahan brute har retry pe charge hai. Aap ummeed rakhte ho ki timeout ka matlab pehli koshish fail hui. Woh ummeed galat ho sakti hai. Teen amounts 240 ban jaate hain.

Better ka matlab usse behtar kadam hai, jo ab bhi ek kharabi chhodta hai. Better mein aap key store kar lete ho. Phir bhi doosri call pe charge chala dete ho. Ya key ko retry khatam hone se pehle bhool jaate ho. Ya same key pe alag body return karte ho.

Optimal ka matlab woh tarika hai jise aap lesson ke numbers se dubara nikaal sako. Optimal mein diagram key K ko do baar dikhata hai, aur HTTP + SQL contract dikhata hai ki total 140 kaise rehta hai.

:::diagram
title: Key K twice, one charge
caption: The same idempotency key is sent twice. The charge happens once. The second call returns the stored result.
lane: POST pay key K | charge once | 200
lane: same POST key K | no second charge | 200 same result
:::

Client har retry pe wahi `Idempotency-Key` header bhejta hai:

```http
POST /v1/payments HTTP/1.1
Host: api.example.com
Idempotency-Key: k1
Content-Type: application/json

{"order_id": "ord_901", "amount": 100, "currency": "INR"}
```

Server key aur stored response ko ek atomic table mein rakhta hai:

```sql illustrative
CREATE TABLE idempotency_keys (
  idem_key        TEXT PRIMARY KEY,
  request_hash    TEXT NOT NULL,
  status_code     INT NOT NULL,
  response_body   JSONB NOT NULL,
  expires_at      TIMESTAMPTZ NOT NULL
);
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Total with key | Keys k1, k1, k2; amounts 100, 100, 40 | 140 (second k1 skipped) |
| Total without key | 3 calls; amounts 100, 100, 40 | 240 (double charge on retry) |
| Key TTL window | Client max retry window = 24 h | >= 24 h retention |
| Storage per key | 512 B (key + hash + JSON body) | 512 MB per 1M keys |

Key store ke saath hisaab seedha hai. Pehla k1 naya hai. 100 jodo. Total 100 hai. Doosra k1 `idempotency_keys` mein pehle se hai. 0 jodo, stored 200 body lautao. Total 100 rehta hai. k2 naya hai. 40 jodo. Total 140 hai. Doosra 100 isliye nahi judta kyunki key wahi hai.

Bina key ke hisaab har amount jodta hai. 100 se shuru karo. Phir 200. Phir 240. Beech ka 200 woh line hai jab doosra 100 jud chuka ho. Key nahi thi, isliye retry asli doosra charge ban gaya.

Diagram padho. Pehli lane POST pay key K hai. Charge ek baar hota hai. Jawab 200 hai. Doosri lane wahi POST hai, wahi key K. Doosra charge nahi hota. Jawab phir 200 hai, wahi result. Do boxes alag kaam dikhate hain. Pehla kaam karta hai. Doosra yaad lautata hai.

Trade-off yeh hai. Aap keys store karte ho. Woh jagah maangta hai. Woh lookup maangta hai. Fayda yeh hai ki double charge ruk jaata hai. 240 ki jagah 140 rehta hai. Sirf boolean store karoge to doosri call wahi body nahi dikha sakti. Stored response bhi rakho.

Design is order mein bolo. Requirement pehle. Ek action ek charge. Retry safe ho. Phir assumptions. Amounts 100, 100, 40. Keys k1, k1, k2. Phir print. 140 key ke saath hai. 240 bina key ke hai. Phir diagram. Ungli pehli lane pe rakho aur bolo charge ek baar hua. Ungli doosri lane pe rakho aur bolo result wahi hai.

Agar sunne wala doosra amount badal de, purana 140 mat bolo. Dubara jodo. Key hatao to 240 wapas aa jaata hai. Jo 7, ya 75, ya 140, inputs ke bina yaad kare, assumption hilte hi chook jaayega. 140 yahan sahi hai kyunki doosra 100 skip hota hai aur 40 judta hai. Jo dubara nikaal sake usne chapter samajh liya.

Print ke saath unit likho. 140 aur 240 paise ka charge hain, ya jo unit amounts ki hai. Yeh machines ki ginti nahi hai. Yeh milliseconds nahi hain. Vendor ka naam number ko zyada asal nahi banata.

Yeh simplified model 140 aur 240 ka farq dikhata hai, poora payment cluster nahi.

## Dry run

k1 dekho. 100 jodo. k1 yaad rakho. Total 100 hai. k1 phir dekho. 0 jodo. Total 100 rehta hai. k2 dekho. 40 jodo. Total 140 hai. 140 print karo. Bina yaad ke 100 se shuru karo. Phir 200. Phir 240. Doosre program pe 240 print karo. Beech ka 200 woh pal hai jab doosra 100 jud chuka hai. Print ko phir padho. Har digit ko is walk se milao. Diagram tab dekho jab 140 aur 240 dono mil jaayein.

## Common mistakes

- Key store karke doosri call pe phir bhi charge chalana. Yaad tab kaam karti hai jab doosri call kaam na kare.
- Key ko usse pehle bhool jaana jab client retry khatam kare. Ek second baad bhuli key doosra charge ban jaati hai.
- POST ko idempotent kehna kyunki ek lucky retry ne double charge nahi kiya. Bina stored key ke POST naya kaam banata hai.
- Same key pe alag body return karna. Client nahi bata sakta kaun sa result asal hai. Pehli body store karo.

## Summary

- Wahi request do baar bhejne se wahi kaam hota hai jo ek baar bhejne se hota hai. Key dohrayi request ko pehla result return karwati hai.
- Keys k1, k1, k2 aur amounts 100, 100, 40, program 140 print karte hain. Doosra 100 nahi judta.
- Bina key ke wahi amounts 240 print karte hain. Beech ki line 200 hai, jab doosra 100 jud chuka ho.
- POST tab tak idempotent nahi hai jab tak server key yaad na rakhe. PUT aur DELETE dohrane pe wahi state rehti hai.
- Key, aur stored response, tab tak rakho jab tak retries aa sakti hain. Ek second pe bhuli key doosra charge hai.

Agla hisaab status codes aur path ki id ka hai, agar aap API design pehle padh chuke ho. Retry wahi key maangta hai.

## Practice

1. Key store ke saath total charge kitna hota hai?

:::answer
140. Doosra k1 apna 100 nahi jodta. k2 40 jodta hai. 100 plus 40 hai 140. Doosra 100 skip hai kyunki key pehle se stored hai.
:::

2. Bina idempotency key ke wahi calls kitna charge karti hain?

:::answer
240. Har amount judta hai, dohraya 100 bhi. 100 plus 100 plus 40 hai 240. Beech mein total 200 hota hai, phir 40 judta hai.
:::

3. Doosri call kya return kare?

:::answer
Pehli call ka stored result, naya charge nahi aur alag body nahi. Client ko wahi 200 aur wahi body dikhni chahiye jo pehli safalta pe gayi thi.
:::

## Interview Q&A

:::qa
Timeout is design ko kyun majboor karta hai?
---
Client nahi jaanta server khatam hua ya nahi. Woh retry karta hai. Bina yaad ke server ek koshish ke liye do baar charge kar sakta hai. Is lesson mein woh galti 240 print karti hai. Yaad ke saath total 140 rehta hai.
:::

:::qa
Total 140 kyun hai, 200 kyun nahi?
---
Do 100 amounts k1 share karte hain. Sirf pehla add ginta hai. Beech ki line 100 hai, 200 nahi, kyunki doosra 100 skip hota hai. 100 plus nayi key ka 40 hai 140. 200 tab banta hai jab key na ho aur doosra 100 jud jaaye.
:::

:::qa
Yahan PUT POST se kaise alag hai?
---
Same URL pe PUT dohrane se resource usi state mein rehta hai jo maksud thi. DELETE dohrane pe bhi wahi state rehti hai. POST naya kaam banata hai jab tak key kuch aur na kahe. Bina key ke POST ko idempotent mat kaho.
:::

:::qa
Key kitni der rakhte ho?
---
Kam se kam tab tak jab tak client retry kar sake. Jo key retry window mein expire ho woh doosra charge ban jaati hai. Ek second baad bhuli hui key is lesson ka khatra hai. Response body bhi utni der rakho.
:::

:::qa
Key ke alawa kya store karte ho?
---
Woh response jo aap pehle return kar chuke ho. Retry pehli safalta jaisi dikhe, body ke saath. Sirf boolean se client ko pata nahi chalta kaun si body asal hai. Diagram doosri lane pe wahi 200 aur wahi result dikhata hai.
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
