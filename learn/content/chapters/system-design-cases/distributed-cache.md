---
title: "Distributed Cache"
slug: distributed-cache
section: system-design-cases
description: "Distributed cache key ko slot pe rakhta hai aur slot ko node pe, kyunki kai app servers ek hi memory share karte hain. Ek node girne pe uske keys miss ho sakte hain, kyunki cache copy of record nahi, speed ki copy hai."
tags: [distributed-cache, system-design, case-study]
---

## Introduction

Is chapter mein aap woh system design karte ho jisme ek shared cache jo key ko node se map karta hai, us tarah jaise ek chhota interview hota hai. Ek app server garam product key padh raha hai. Teen functional kaam yeh hain. Key se value get karo. Value ko TTL ke saath put karo. TTL ka matlab woh time hai jiske baad entry purani hai. Dead node pe miss ho to page fail karne ki jagah database padho. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein finish hone wale kaam ka count hai. Shard ka matlab data ka ek tukda hai, replica ka matlab us data ki copy hai, aur idempotency ka matlab hai ki same request dobara aaye to kaam do baar na ho. In sab ko is case mein tab use karenge jab woh is design ka hissa hon. Yeh Amazon ka andar ka system nahi hai.

Numbers lesson assumption hain. 20000 ko 1024 se multiply karke 20480000 milta hai. Unit bytes jo har second move hote hain hai. Pehli quantity ka matlab hai ek cache get Doosri ka matlab hai us get ke liye 1024 bytes move hona Deep dive ka alag number 10 2 hai. Key 42 ko 16 se mod karne pe slot 10 hai, aur slot 10 ko 4 nodes se mod karne pe node 2 hai. Inhe Amazon ke private traffic se mat jodo. Aap inhe paper pe nikal sakte ho, aur program checkpoint hai. Saat sections ka order fix hai: requirements, estimation, API, data model, high-level design, deep dive, trade-offs.

## 1. Requirements

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Requirements
subtitle: Jaise Amazon key 42 ek slot aur ek node pe pahunchte hue dikhaye
nodes: Person | Job | Done
captions: who | action | result
pill: ok | focus
step: 1. Person | Ek app server garam product key padh raha hai., isliye design unke kaam se shuru hota hai. | focus: 0
step: 2. Job | Teen kaam likhe hain, kyunki scope ek se zyada hai. | focus: 1
step: 3. Done | Kaam tab done hai jab result sahi ho, sirf 200 status se nahi. | focus: 2
:::

Requirements do hisse mein bat'te hain, aur pehla hissa functional hai, matlab user kaun sa kaam khatam kar sake. Is ek shared cache jo key ko node se map karta hai mein teen kaam hain. Key se value get karo. Value ko TTL ke saath put karo. TTL ka matlab woh time hai jiske baad entry purani hai. Dead node pe miss ho to page fail karne ki jagah database padho. Agar pehla kaam pass ho jaaye aur doosra galat result de, to product toota hua hai, chahe machines up hon. Doosra hissa non-functional hai: kitni der, kitna load, aur kaun si galti bardasht nahi. Get us database read se chhota hona chahiye jiski yeh jagah le raha hai. Yeh Amazon ki private requirement list nahi hai. Yeh lesson ka scope hai, isliye aap isi scope ke bahar microservices ka naam abhi nahi jodte.

### 1.1 Functional kaam

:::steps
title: Functional kaam
subtitle: Jaise Amazon aur Functional kaam
nodes: Person | Job | Done
captions: who | action | result
pill: ok | focus
step: 1. Person | Ek app server garam product key padh raha hai., isliye design unke kaam se shuru hota hai. | focus: 0
step: 2. Job | Teen kaam likhe hain, kyunki scope ek se zyada hai. | focus: 1
step: 3. Done | Kaam tab done hai jab result sahi ho, sirf 200 status se nahi. | focus: 2
:::

Functional list ko verb se likho, box se nahi. Key se value get karo. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Value ko TTL ke saath put karo. TTL ka matlab woh time hai jiske baad entry purani hai. Dead node pe miss ho to page fail karne ki jagah database padho. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh Amazon ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.

Ek galat functional jawab yeh hai ki 'system scalable ho'. Woh non-functional line hai, kaam nahi. Kaam woh hai jo aap demo kar sako: key 42, 16 slots aur 4 nodes pe slot 10 aur node 2 print hota hai. Demo ke bina requirement ek wish hai. Isliye aap example input aur example output bhi soch ke rakhte ho, chahe API section mein likho. Agar demo galat output dikhaye, aap aur servers add karke use theek nahi kar sakte. Pehle sahi result, phir load.

### 1.2 Non-functional seema

:::steps
title: Non-functional seema
subtitle: Jaise Amazon aur Non-functional seema
nodes: Wait | Rate | Miss
captions: latency | throughput | failure
pill: ok | focus
step: 1. Wait | Latency ek request ka wait hai, is lesson mein use hum feel ke naam se nahi chhodte. | focus: 0
step: 2. Rate | Throughput ek second mein finish hone wala kaam hai, yahan bytes jo har second move hote hain. | focus: 1
step: 3. Miss | Jo galti bardasht nahi, woh yeh hai: cache miss ko missing product maan lena. | focus: 2
:::

Non-functional lines ko number chahiye, warna woh slogan hain. Get us database read se chhota hona chahiye jiski yeh jagah le raha hai. Yeh lesson har second 20000 gets mein se har ek pe 1024 bytes move karta hai. cache miss ko missing product maan lena. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein kitne kaam finish hote hain. In dono ko ek word 'fast' mein mat ghulao. Amazon ka private SLA yahan nahi hai. Jo number hai woh agle section ki lesson assumption se aayega, isliye yahan aap unit ka naam lete ho aur wahan aap multiply karte ho.

Ek aur non-functional point availability ka hai, lekin use CAP chapter ke bina adhoora mat chhodo agar aap partition ki baat karte ho. Is case mein itna kaafi hai ki Yeh lesson har second 20000 gets mein se har ek pe 1024 bytes move karta hai. Aap percent uptime invent karke Amazon ka mat banao. Bolo 'lesson assumption' aur woh condition jisme aap fail karna accept karte ho. Fail-open aur fail-closed ka farak deep dive ya trade-off mein aayega. Yahan sirf yeh likho ki kaun sa galat result user ko nahi dikhana.

## 2. Estimation

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Estimation
subtitle: Jaise Amazon lesson assumption ka hisaab dikhaye
nodes: Writes | Each | Rate
captions: 20000 | 1024 | 20480000
pill: ok | focus
step: 1. First | Pehli quantity 20000 hai, kyunki yahi lesson ki shuruaat hai. | focus: 0
step: 2. Second | Doosri quantity 1024 hai, isliye isi se multiply ya divide hota hai. | focus: 1
step: 3. Result | Result 20480000 hai, matlab bytes jo har second move hote hain. | focus: 2
:::

Estimation ka pehla sentence assumption hai, dashboard nahi. Pehli quantity ka matlab hai ek cache get Doosri quantity ka matlab hai us get ke liye 1024 bytes move hona Lesson assumption: 20000 ko 1024 se multiply karke 20480000 milta hai. Result 20480000 bytes jo har second move hote hain hai. Program yahi 20480000 print karta hai. Yeh Amazon ka traffic nahi hai. Aap unit likhe bina 20480000 ko logo ki sankhya mat bana dena. Throughput ek rate hai, headcount nahi.

### 2.1 Paper pe hisaab

:::steps
title: Paper pe hisaab
subtitle: Jaise Amazon aur Paper pe hisaab
nodes: Writes | Each | Rate
captions: 20000 | 1024 | 20480000
pill: ok | focus
step: 1. First | Pehli quantity 20000 hai, kyunki yahi lesson ki shuruaat hai. | focus: 0
step: 2. Second | Doosri quantity 1024 hai, isliye isi se multiply ya divide hota hai. | focus: 1
step: 3. Result | Result 20480000 hai, matlab bytes jo har second move hote hain. | focus: 2
:::

Paper pe teen lines likho. 20000 ko 1024 se multiply karke 20480000 milta hai. har second 20000 gets aur har ek 1024 bytes, isliye 20480000 bytes har second. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. Amazon ke andar ki monitoring file se copy nahi hui.

Agar pehli quantity 40000 ho jaaye aur doosri 1024 rahe, to naya result 40960000 hai. Purana 20480000 yaad rakhna bekaar hai jab assumption badle. Isliye aap formula yaad rakho, output ko ratta mat banao. Peak alag assumption hogi. Is lesson mein diya hua number average jaisa seedha hisaab hai, peak ko chupke se 20480000 ke andar mat gino.

### 2.2 Program se check

:::steps
title: Program se check
subtitle: Jaise Amazon aur Program se check
nodes: Source | Run | Match
captions: fixed ints | java | 20480000
pill: ok | focus
step: 1. Source | Numbers source mein fixed hain, isliye har run same hai. | focus: 0
step: 2. Run | Program scanner nahi chalata, kyunki input se output badalta nahi chahiye. | focus: 1
step: 3. Match | Stdout 20480000 hai, use paper se milao. | focus: 2
:::

Program tabhi trust ke layak hai jab aapne pehle paper pe wahi number nikal liya ho. har second 20000 gets aur har ek 1024 bytes, isliye 20480000 bytes har second. Output 20480000 ek checkpoint hai, naya revelation nahi. Agar aap program ko pehle chala kar number yaad karte ho, aap agle assumption pe atak jaoge. Comment padho. Wahan lesson assumption likha hai. Amazon ka naam comment mein claim ki tarah nahi hai.

Doosra program, CacheSlot.java, estimation ka substitute nahi hai. Woh deep dive ka number 10 2 nikalta hai. Dono outputs ko ek dusre se add mat karna jab tak units same na hon. 20480000 aur 10 2 alag sawal hain. Isliye estimation section mein sirf pehla program baithta hai. Doosra baad mein aayega, jab aap mechanism samjha chuke ho.

Yeh program ek shared cache jo key ko node se map karta hai ke estimation ka ek hisaab chalata hai. Lesson assumption yeh hai: har second 20000 gets aur har ek 1024 bytes, isliye 20480000 bytes har second. Output 20480000 hai. Yeh Amazon ka private QPS ya storage number nahi hai, kyunki numbers source mein fixed hain taaki aap paper se match kar sako. Scanner nahi hai. Unit ko aap sentence mein wapas lagate ho, program sirf integer ya integers print karta hai.

```java CacheBandwidth.java run
public class CacheBandwidth {
    public static void main(String[] args) {
        // lesson assumption: 20000 gets per second and a 1024 byte value
        long bytes = 20000L * 1024;
        System.out.println(bytes);
    }
}
```

**Expected output**

```output
20480000
```

## 3. API

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: API
subtitle: Jaise Amazon client ko dikhne wale paths dikhaye
nodes: Create | Read | Code
captions: write | read | status
pill: ok | focus
step: 1. Create | Create wala call write hai: ek cache get | focus: 0
step: 2. Read | Read wala call woh hai jiska rate 20480000 hai, kyunki reads zyada hain. | focus: 1
step: 3. Code | Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake. | focus: 2
:::

API resources ke naam se banti hai, verbs ke path se nahi. Is case ki do calls yeh hain. GET /cache/{key} value ya miss deta hai. PUT /cache/{key} value aur TTL store karta hai. Status code batata hai client agla kya kare. 400 ka matlab key khaali hai. Miss product ka 404 nahi hai. Product database mein ab bhi hai. Path mein secret mat daalo, kyunki logs URL ko rakh lete hain. Yeh Amazon ka asli public API document nahi hai. Yeh lesson ka chhota contract hai, isliye do calls kaafi hain.

### 3.1 Do resources

:::steps
title: Do resources
subtitle: Jaise Amazon aur Do resources
nodes: Create | Read | Code
captions: write | read | status
pill: ok | focus
step: 1. Create | Create wala call write hai: ek cache get | focus: 0
step: 2. Read | Read wala call woh hai jiska rate 20480000 hai, kyunki reads zyada hain. | focus: 1
step: 3. Code | Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake. | focus: 2
:::

Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. GET /cache/{key} value ya miss deta hai. PUT /cache/{key} value aur TTL store karta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.

Response mein wahi fields hon jo client ko agle step ke liye chahiye, poori row nahi. App server ko value ya saaf miss chahiye, slot table nahi. Extra fields chipkaane se aap internal column ko public bana dete ho, aur baad mein use hata nahi paate. Pagination ya cursor tab chahiye jab list lambi ho. Is case mein is lesson mein saari keys ki list nahi hai. Yeh sab lesson contract hai. Amazon ke production JSON ka shape guess mat karo.

### 3.2 Galat input aur missing row

:::steps
title: Galat input aur missing row
subtitle: Jaise Amazon aur Galat input aur missing row
nodes: 400 | 404 | Client
captions: bad input | missing | next step
pill: ok | focus
step: 1. 400 | 400 tab hai jab input hi galat ho. Cache key khaali hai. | focus: 0
step: 2. 404 | 404 tab hai jab resource na mile. Yeh lesson cache miss pe 404 use nahi karta. Caller database pe chala jaata hai. | focus: 1
step: 3. Client | Client ko message se pata chalna chahiye ki retry kare ya input badle, kyunki code akela adhoora hota hai. | focus: 2
:::

400 aur 404 ko ek 'error' mein mat milaao. 400 ka matlab key khaali hai. Miss product ka 404 nahi hai. Product database mein ab bhi hai. 400 pe retry bina badle hue input ke bekaar hai. 404 pe retry tab tak bekaar hai jab tak koi create na ho. 500 tab hai jab server khud toot jaaye. Use 400 mat banao, kyunki client apna input theek karke 500 ko nahi hara payega. Is lesson mein hum 500 ko count nahi kar rahe. Hum client ki galtiyon ko alag rakh rahe hain.

Body mein ek short code aur ek sentence rakho jo next action bole. Cache key khaali hai. Yeh lesson cache miss pe 404 use nahi karta. Caller database pe chala jaata hai. Stack trace client ko mat do. Stack trace aapka internal path bataati hai aur user ko agla step nahi batati. Idempotency, matlab same request dobara karne se kaam do baar na ho, API ka alag rule hai. Yahan use tab mention karo jab write retry ho sakti hai. Is case mein write retry ka risk yeh hai: dobara get safe hai. Dobara put us key ki value overwrite karta hai.

## 4. Data model

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Data model
subtitle: Jaise Amazon row aur uski key dikhaye
nodes: Table | Fields | Call
captions: name | columns | who reads
pill: ok | focus
step: 1. Table | Table ka kaam yeh hai: Cache entry mein key, value, expiry, aur woh slot hai jisne node chuna. Shard yahan us slot ka naam hai, keys ka ek tukda. | focus: 0
step: 2. Fields | Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai. | focus: 1
step: 3. Call | Har field ke saamne yeh socho ki kaun sa API call use karega. | focus: 2
:::

Data model woh rows hain jinpe API ke dono calls tikte hain. Cache entry mein key, value, expiry, aur woh slot hai jisne node chuna. Shard yahan us slot ka naam hai, keys ka ek tukda. Primary key woh column hai jo ek row ko doosri se alag karti hai. Cache key primary lookup hai. Slot derive hota hai, client use type nahi karta. Bina key ke aap do rows ko ek maan loge ya ek row ko do. Yeh Amazon ka schema dump nahi hai. Yeh lesson ki kam se kam table hai, isliye extra columns tabhi jodna jab koi call unhe padhti ho.

### 4.1 Kaun si row

:::steps
title: Kaun si row
subtitle: Jaise Amazon aur Kaun si row
nodes: Table | Fields | Call
captions: name | columns | who reads
pill: ok | focus
step: 1. Table | Table ka kaam yeh hai: Cache entry mein key, value, expiry, aur woh slot hai jisne node chuna. Shard yahan us slot ka naam hai, keys ka ek tukda. | focus: 0
step: 2. Fields | Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai. | focus: 1
step: 3. Call | Har field ke saamne yeh socho ki kaun sa API call use karega. | focus: 2
:::

Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. Cache entry mein key, value, expiry, aur woh slot hai jisne node chuna. Shard yahan us slot ka naam hai, keys ka ek tukda. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. Expiry hi TTL hai. Uske baad entry purani hai aur agli get miss hai. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.

Ek row mein do alag facts mat ghusaao agar unki life alag hai. Cache entry gayab ho sakti hai. Database ki product row uske saath gayab nahi honi chahiye. Alag life ka matlab hai ek fact update hota hai aur doosra nahi. Unhe ek row mein rakhoge to lock aur stale data ek saath aayenge. Is lesson mein hum ek primary table pe rukte hain taaki picture chhoti rahe. Doosri table ka naam tab lo jab pehli row ke andar list ghusne lage.

### 4.2 Key aur lookup

:::steps
title: Key aur lookup
subtitle: Jaise Amazon aur Key aur lookup
nodes: Key | Lookup | Miss
captions: unique | read path | 404
pill: ok | focus
step: 1. Key | Key yeh hai: Cache key primary lookup hai. Slot derive hota hai, client use type nahi karta. | focus: 0
step: 2. Lookup | Read call isi key se row maangti hai, isliye index bhi isi pe socho. | focus: 1
step: 3. Miss | Key na mile to 404 hai, khaali row nahi. | focus: 2
:::

Key choose karte waqt yeh poochho ki read path ke paas woh value hai ya nahi. Cache key primary lookup hai. Slot derive hota hai, client use type nahi karta. Agar client ke paas sirf doosra identifier hai, to ya to aap doosra index banate ho ya API ko pehli key wapas deni padti hai. Random key aur sequential key ka farak deep dive mein hai jab order ya guessability matter kare. Yahan itna hai ki key unique honi chahiye. Duplicate key pe insert fail hona chahiye, chup chaap doosri row nahi.

Lookup ko poori table scan mat banana. 20480000 bytes jo har second move hote hain pe scan mahanga hai, kyunki har read saari rows ko chhuta hai. Key pe index se aap seedha row pe pahunchte ho. Yeh SQL course wala idea hai, yahan sirf itna yaad dilana hai. Agar aap key galat choose karte ho, index bhi galat column pe lag jaayega aur read path slow ho jayega. Isliye key aur sabse common read ek hi hone chahiye.

## 5. High-level design

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: High-level design
subtitle: Jaise Amazon teen boxes ka rasta dikhaye
nodes: Client | Service | Store
captions: calls | decides | remembers
pill: ok | focus
step: 1. Client | Ek app server garam product key padh raha hai. client hai. | focus: 0
step: 2. Service | Service rule lagati hai, jaise validation aur key banana. | focus: 1
step: 3. Store | Store yaad rakhta hai. Teen boxes hain: app server, cache nodes, aur miss ke peeche database. | focus: 2
:::

High-level design teen boxes mein fit hona chahiye, warna aap detail mein kho jaoge. Teen boxes hain: app server, cache nodes, aur miss ke peeche database. Write path: key ko slot pe hash karo, slot ko node pe map karo, aur get karo. Miss pe database padho aur put karo. Read path usi data ko key se padhta hai, aur agar cache box hai to pehle cache. Boxes ke beech ek hi line se yeh mat kaho ki 'phir magic hota hai'. 20480000 bytes jo har second move hote hain read path pe hain, writes 20000 per second. Yeh Amazon ka architecture diagram nahi hai.

### 5.1 Teen boxes

:::steps
title: Teen boxes
subtitle: Jaise Amazon aur Teen boxes
nodes: Client | Service | Store
captions: calls | decides | remembers
pill: ok | focus
step: 1. Client | Ek app server garam product key padh raha hai. client hai. | focus: 0
step: 2. Service | Service rule lagati hai, jaise validation aur key banana. | focus: 1
step: 3. Store | Store yaad rakhta hai. Teen boxes hain: app server, cache nodes, aur miss ke peeche database. | focus: 2
:::

Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: app server, cache nodes, aur miss ke peeche database. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 20480000 hai aur writes 20000 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.

Failure bhi box ke saath bolo. Store down ho to writes rukte hain. Service down ho to client ko 500 milta hai, 400 nahi. Cache down ho to read store pe ja sakta hai, slow hoke, agar aapne aisa likha ho. Agar woh node down ho, get miss hoti hai aur database phir bhi jawab deta hai. Is line ke bina aapne sirf happy path draw kiya hai. Interviewer agla sawal wahi poochhta hai.

### 5.2 Write aur read ka rasta

:::steps
title: Write aur read ka rasta
subtitle: Jaise Amazon aur Write aur read ka rasta
nodes: Write | Store | Read
captions: create | row | fetch
pill: ok | focus
step: 1. Write | Write path: key ko slot pe hash karo, slot ko node pe map karo, aur get karo. Miss pe database padho aur put karo. | focus: 0
step: 2. Store | Store tabhi commit maano jab key unique ho, kyunki duplicate chup jaata hai. | focus: 1
step: 3. Read | Read path key se aata hai aur 20480000 bytes jo har second move hote hain yahin se guzarte hain. | focus: 2
:::

Write path ko numbered steps mein bolo. key ko slot pe hash karo, slot ko node pe map karo, aur get karo. Miss pe database padho aur put karo. Beech mein validation Cache key khaali hai. pe rukni chahiye, store tak mat jaane do. Read path ulta hai: key lo, row nikaalo, na mile to Yeh lesson cache miss pe 404 use nahi karta. Caller database pe chala jaata hai. Dono paths ko ek diagram mein alag arrows se dikhao. Ek hi arrow se aap create aur redirect ko mix kar doge.

Read path ko write path jitna bhaari mat banao. Reads 1024 guna zyada hain is assumption mein, isliye unka rasta chhota hona chahiye. Agar har read pe aap doosri service se permission poochhte ho, aapne 20480000 extra calls bana di. Jab slot ne ek node ka naam de diya ho, ek key ke liye har node se mat poochho. Permission ya extra lookup tabhi rakho jab bina uske galat result user tak pahunchta ho. Warna use write path pe ek baar karo aur row mein result rakh do.

## 6. Deep dive

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Deep dive
subtitle: Jaise Amazon ek key pehle slot phir node chunte hue dikhaye
nodes: Input | Rule | Risk
captions: given | step | break
pill: ok | focus
step: 1. Input | Input lesson numbers hain, Amazon ka live feed nahi. | focus: 0
step: 2. Rule | Rule yeh hai: slot 42 mod 16 hai, jo 10 hai. node 10 mod 4 hai, jo 2 hai. | focus: 1
step: 3. Risk | Risk yeh hai: Agar do servers alag slot count use karein, wahi key alag nodes pe jaayegi aur chupke misses aayenge. | focus: 2
:::

Deep dive us ek jagah pe rukta hai jahan design toot sakta hai. Mushkil hissa modulo se slot aur node nikalna hai taaki har server maane ki key 42 kahan rehti hai. Program is hisse ka number 10 2 nikalta hai. Key 42 ko 16 se mod karne pe slot 10 hai, aur slot 10 ko 4 nodes se mod karne pe node 2 hai. Baaki boxes ko yahan dobara mat draw karo. Interviewer ne high-level maan liya. Ab woh yeh dekhna chahta hai ki aap ek mechanism ko steps mein chala sakte ho. Yeh Amazon ka internal algorithm claim nahi hai.

### 6.1 Woh ek mechanism

:::steps
title: Woh ek mechanism
subtitle: Jaise Amazon aur Woh ek mechanism
nodes: Input | Rule | Risk
captions: given | step | break
pill: ok | focus
step: 1. Input | Input lesson numbers hain, Amazon ka live feed nahi. | focus: 0
step: 2. Rule | Rule yeh hai: slot 42 mod 16 hai, jo 10 hai. node 10 mod 4 hai, jo 2 hai. | focus: 1
step: 3. Risk | Risk yeh hai: Agar do servers alag slot count use karein, wahi key alag nodes pe jaayegi aur chupke misses aayenge. | focus: 2
:::

Mushkil hissa modulo se slot aur node nikalna hai taaki har server maane ki key 42 kahan rehti hai. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 10 2. slot 42 mod 16 hai, jo 10 hai. node 10 mod 4 hai, jo 2 hai. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.

Risk ko number se jodo. Agar do servers alag slot count use karein, wahi key alag nodes pe jaayegi aur chupke misses aayenge. Agar yeh risk rare hai, bolo kitni rare, lesson assumption ke hisaab se, na ki 'kabhi kabhi'. Agar aap risk ko chhupa kar sirf happy number 10 2 dikhate ho, interviewer edge poochhega aur aapke paas line nahi hogi. Edge ko abhi likh lo, practice mein bhi yahi aayega.

### 6.2 Number check

:::steps
title: Number check
subtitle: Jaise Amazon aur Number check
nodes: Paper | Program | 10 2
captions: by hand | java | stdout
pill: ok | focus
step: 1. Paper | Paper pe Key 42 ko 16 se mod karne pe slot 10 hai, aur slot 10 ko 4 nodes se mod karne pe node 2 hai. | focus: 0
step: 2. Program | CacheSlot.java wahi rule chalata hai, concept-model tabhi jab comment mein likha ho. | focus: 1
step: 3. 10 2 | Output 10 2 se match karo, kyunki yahi checkpoint hai. | focus: 2
:::

Key 42 ko 16 se mod karne pe slot 10 hai, aur slot 10 ko 4 nodes se mod karne pe node 2 hai. Is walk ko program se pehle likho. Output 10 2 tabhi meaningful hai jab aap bata sako kaun si line ne use banaya. Agar code mein loop hai, loop ki ek iteration paper pe likho, saari nahi, jab tak pattern na dikhe. Phir poora output milao. Yeh Amazon ke production metric ka screenshot nahi hai.

Agar output match na ho, assumption check karo, phir operator. Off-by-one aksar tab aata hai jab aap remainder ko ignore karte ho ya boundary ko inclusive galat maan lete ho. Agar key 0 ho, slot 0 hai aur node 0 hai. Yeh valid hai, error nahi. Program ko tab tak edit mat karo jab tak paper wahi galat number na de. Warna aap code ko answer key bana rahe ho.

Yeh doosra program deep dive ka number nikalta hai: Key 42 ko 16 se mod karne pe slot 10 hai, aur slot 10 ko 4 nodes se mod karne pe node 2 hai. Output 10 2 hai. Yeh bhi lesson assumption hai, Amazon ka measured production counter nahi. Pehle paper pe wahi steps chalao, phir stdout se milao. Code ek hi public class hai, comment ke saath, aur khud khatam ho jaata hai.

```java CacheSlot.java run
public class CacheSlot {
    public static void main(String[] args) {
        // the key picks a slot, and the slot picks a node
        int slots = 16;
        int key = 42;
        int slot = key % slots;
        int nodes = 4;
        int node = slot % nodes;
        System.out.println(slot + " " + node);
    }
}
```

**Expected output**

```output
10 2
```

## 7. Trade-offs

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Trade-offs
subtitle: Jaise Amazon ek choice aur uski keemat dikhaye
nodes: Choice | Gain | Number
captions: pick | good | lesson
pill: ok | focus
step: 1. Choice | Choice yeh hai: har app server key 42 ko node 2 pe dhoondh sakta hai, baaki se poochhe bina | focus: 0
step: 2. Gain | Gain ko user ke kaam se jodo, box ke naam se nahi. | focus: 1
step: 3. Number | Number 20480000 bytes jo har second move hote hain is gain ko justify karta hai ya nahi, yeh bolo. | focus: 2
:::

Trade-off ka matlab hai aap ek achhai ke saath ek nuksan maan ke chalte ho. Key ki ek copy sasti hai aur node ke saath gayab ho jaati hai. Replica, matlab doosre node pe doosri copy, us loss se bachti hai aur memory leti hai. Dono taraf ko bina cost ke 'best' mat kaho. Interviewer cost poochhega. Is lesson ke numbers, 20000 writes aur 20480000 bytes jo har second move hote hain, batate hain kaun si taraf mehengi hai. Yeh Amazon ki internal policy nahi hai. Aap assumption ke saath choice bolte ho, isliye kal assumption badle to choice bhi badal sakti hai.

### 7.1 Jo milta hai

:::steps
title: Jo milta hai
subtitle: Jaise Amazon aur Jo milta hai
nodes: Choice | Gain | Number
captions: pick | good | lesson
pill: ok | focus
step: 1. Choice | Choice yeh hai: har app server key 42 ko node 2 pe dhoondh sakta hai, baaki se poochhe bina | focus: 0
step: 2. Gain | Gain ko user ke kaam se jodo, box ke naam se nahi. | focus: 1
step: 3. Number | Number 20480000 bytes jo har second move hote hain is gain ko justify karta hai ya nahi, yeh bolo. | focus: 2
:::

har app server key 42 ko node 2 pe dhoondh sakta hai, baaki se poochhe bina Yeh gain tab dikhta hai jab Value ko TTL ke saath put karo. TTL ka matlab woh time hai jiske baad entry purani hai. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 20480000 ya 10 2 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. Amazon ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.

Gain ko ek sentence mein bolo, phir cost ka intezaar karo. Lambi list of benefits se aap cost chhupaate ho. har app server key 42 ko node 2 pe dhoondh sakta hai, baaki se poochhe bina Itna kaafi hai. Agla subsection nuksan batata hai. Dono ko ek saath yaad rakho, warna aap ek taraf ke lawyer ban jaate ho.

### 7.2 Jo dena padta hai

:::steps
title: Jo dena padta hai
subtitle: Jaise Amazon aur Jo dena padta hai
nodes: Cost | When | Switch
captions: loss | assumption | other side
pill: ok | focus
step: 1. Cost | Cost yeh hai: jab node 2 mar jaaye, woh keys tab tak miss rehti hain jab tak put na hon | focus: 0
step: 2. When | Yeh cost tab badhti hai jab lesson assumption ka ratio badle. | focus: 1
step: 3. Switch | Doosri taraf tab lo jab database pe miss storm doosri copy ki memory se bura ho, isliye yahi focus hai. | focus: 2
:::

jab node 2 mar jaaye, woh keys tab tak miss rehti hain jab tak put na hon Is cost ko chhota dikhane ke liye 20480000 ko mat badlo. Agar cost user ko galat result dikhati hai, to woh latency se bhi badi ho sakti hai. Agar do servers alag slot count use karein, wahi key alag nodes pe jaayegi aur chupke misses aayenge. Bolo kaun sa user is cost ko mehsoos karta hai: Ek app server garam product key padh raha hai. Agar koi user mehsoos nahi karta, shayad cost galat choose hui hai aur aap infrastructure ki inconvenience ko product ka nuksan bana rahe ho.

Switch ka rule pehle se likho. database pe miss storm doosri copy ki memory se bura ho Bina rule ke aap hamesha pehli choice pe atke rahoge, chahe 1024 badal kar 1 ho jaaye. Interview ka aakhri line yeh ho: assumption, choice, cost, aur woh number jispe aap switch karoge. Phir ruko. Amazon ka roadmap invent mat karo.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The three jobs are the functional scope for this distributed cache lesson. | Teen kaam is Distributed Cache lesson ka functional scope hain.
line: The lesson assumption says multiply 20000 by 1024 to get 20480000. | Lesson assumption yeh hai ki 20000 ko 1024 se multiply karke 20480000 milta hai.
line: Latency is the wait for one request. Throughput is how many finish per second. | Latency ek request ka wait hai. Throughput ek second mein kitne finish hote hain.
line: The deep-dive check prints 10 2. | Deep dive ka check 10 2 print karta hai.
line: I will say the gain and the cost before I call either side best. | Main kisi side ko best kehne se pehle gain aur cost dono bolunga, kyunki bina cost ke choice adhuri hai.
line: These figures are a lesson assumption, not a private Amazon measurement. | Yeh figures lesson assumption hain, Amazon ka private measurement nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Requirements.** Functional list ko verb se likho, box se nahi. Key se value get karo. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Value ko TTL ke saath put karo. TTL ka matlab woh time hai jiske baad entry purani hai. Dead node pe miss ho to page fail karne ki jagah database padho. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh Amazon ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.
- **2. Estimation.** Paper pe teen lines likho. 20000 ko 1024 se multiply karke 20480000 milta hai. har second 20000 gets aur har ek 1024 bytes, isliye 20480000 bytes har second. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. Amazon ke andar ki monitoring file se copy nahi hui.
- **3. API.** Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. GET /cache/{key} value ya miss deta hai. PUT /cache/{key} value aur TTL store karta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.
- **4. Data model.** Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. Cache entry mein key, value, expiry, aur woh slot hai jisne node chuna. Shard yahan us slot ka naam hai, keys ka ek tukda. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. Expiry hi TTL hai. Uske baad entry purani hai aur agli get miss hai. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.
- **5. High-level design.** Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: app server, cache nodes, aur miss ke peeche database. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 20480000 hai aur writes 20000 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.
- **6. Deep dive.** Mushkil hissa modulo se slot aur node nikalna hai taaki har server maane ki key 42 kahan rehti hai. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 10 2. slot 42 mod 16 hai, jo 10 hai. node 10 mod 4 hai, jo 2 hai. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.
- **7. Trade-offs.** har app server key 42 ko node 2 pe dhoondh sakta hai, baaki se poochhe bina Yeh gain tab dikhta hai jab Value ko TTL ke saath put karo. TTL ka matlab woh time hai jiske baad entry purani hai. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 20480000 ya 10 2 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. Amazon ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.

## Practice Questions

1. Lesson assumption ka result kya hai? Pehli quantity 20000 hai, doosri 1024.

:::answer
**Jawab:** Paper pe 20000 ko 1024 se multiply karke 20480000 milta hai. Unit bytes jo har second move hote hain hai.

1. Pehli quantity 20000 hai.
2. Doosri quantity 1024 hai.
3. Hisaab: 20000 ko 1024 se multiply karke 20480000 milta hai.
4. Yeh bytes jo har second move hote hain hai, users nahi.

**Edges:** Agar pehli quantity 40000 ho jaaye aur doosri 1024 rahe, to naya result 40960000 hai.
:::

2. Deep dive program CacheSlot.java kya print karta hai, aur woh number kis rule se aata hai?

:::answer
**Jawab:** Output 10 2 hai. Rule ko paper pe ek line mein likho.

1. Input: key 42, 16 slots, 4 nodes
2. Rule: slot 42 mod 16 hai, jo 10 hai. node 10 mod 4 hai, jo 2 hai.
3. Paper ka result 10 2 hona chahiye.
4. Program se milao, program ko pehle answer mat banao.

**Edges:** Agar key 0 ho, slot 0 hai aur node 0 hai. Yeh valid hai, error nahi.
:::

3. Agar pehli quantity 20000 rahe aur doosri quantity 1 ho jaaye, naya result kya hai?

:::answer
**Jawab:** Doosri quantity badli, isliye operator dubara lagao.

1. Pehli quantity ab bhi 20000 hai.
2. Doosri quantity ab 1 hai.
3. Multiply ho to 20000 times 1 = 20000. Divide ho to 20000 / 1 = 20000.
4. Purana 20480000 tabhi sahi rehta hai jab woh 20000 ke barabar ho.

**Edges:** Peak ko is naye rate mein mat jodna. Peak alag assumption hai.
:::

4. Client galat input bhejta hai. Kaun sa status, aur retry ka kya matlab hai?

:::answer
**Jawab:** Galat input 400 hai. Same input ka retry bekaar hai.

1. Cache key khaali hai.
2. Status 400 hai.
3. Same body se retry result nahi badlega.
4. Client ko input badalna hai.

**Edges:** Agar row missing ho to 400 nahi, 404. Yeh lesson cache miss pe 404 use nahi karta. Caller database pe chala jaata hai.
:::

5. Read path kis key se row dhoondhta hai?

:::answer
**Jawab:** Woh key jo client ke paas hoti hai aur unique hoti hai.

1. Cache key primary lookup hai. Slot derive hota hai, client use type nahi karta.
2. Create call yeh key likhti ya wapas karti hai.
3. Read call isi se lookup karti hai.
4. Duplicate key insert fail hona chahiye.

**Edges:** Agar client ke paas yeh key nahi hai, to ya index doosre column pe chahiye ya API key wapas kare.
:::

6. Aap pehli choice kab chhodoge?

:::answer
**Jawab:** Switch rule ko assumption ke number se jodo.

1. Abhi choice: har app server key 42 ko node 2 pe dhoondh sakta hai, baaki se poochhe bina
2. Cost: jab node 2 mar jaaye, woh keys tab tak miss rehti hain jab tak put na hon
3. Switch jab database pe miss storm doosri copy ki memory se bura ho
4. Tab tak 20000 aur 20480000 wali assumption pe pehli choice rakho.

**Edges:** Agar 1024 badal kar 1 ho jaaye, switch rule dobara padho. Purana decision automatic nahi rehta.
:::

## Assignment

Apni copy mein pehli quantity ko 40000 kar do aur doosri quantity 1024 same rakho. Naya result paper pe nikalo, phir estimation program ke numbers badal kar output milao. Deep dive program ko mat chhedo. Neeche ek line likho ki naya result bhi lesson assumption hai, Amazon ka traffic nahi, aur switch rule (database pe miss storm doosri copy ki memory se bura ho) is naye result pe phir se padhna hai.

## Q&A

:::qa
Distributed Cache ke functional requirements kya hain?
---
Teen kaam hain. Key se value get karo. Value ko TTL ke saath put karo. TTL ka matlab woh time hai jiske baad entry purani hai. Dead node pe miss ho to page fail karne ki jagah database padho. Inhe user ke result se check karo, box ke naam se nahi.

Agar pehla kaam chal jaaye aur doosra galat result de, design fail hai. Scalable hona functional requirement nahi hai, kyunki woh load ki baat hai. Yeh Amazon ki private feature list nahi hai.
:::

:::qa
Lesson assumption ka read rate kaise nikalte ho?
---
Hisaab yeh hai: 20000 ko 1024 se multiply karke 20480000 milta hai. Unit bytes jo har second move hote hain hai. Pehli quantity ka matlab ek cache get Program 20480000 print karta hai, paper ke baad.

Yeh Amazon ka QPS nahi hai. Peak is number ke andar chhupa hua nahi hai. Assumption badlo to operator dubara lagao, purana 20480000 mat bolna jaise woh ab bhi sach ho. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.
:::

:::qa
Client galat input bheje to kya karte ho?
---
400 do. Cache key khaali hai. Same input se retry bekaar hai, client ko input badalna hai. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.

404 alag hai. Yeh lesson cache miss pe 404 use nahi karta. Caller database pe chala jaata hai. 500 ko 400 mat banao. Stack trace client ko mat do. Yeh lesson contract hai, Amazon ka asli error catalog nahi.
:::

:::qa
Primary key kya hai aur kyun?
---
Cache key primary lookup hai. Slot derive hota hai, client use type nahi karta. Read path isi se row dhoondhta hai, isliye key aur common read ek hi hone chahiye. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.

Duplicate key pe insert fail hona chahiye. Full table scan 20480000 bytes jo har second move hote hain pe mahanga hai. Yeh Amazon ka schema nahi hai. Extra column tabhi jodo jab koi call use padhe.
:::

:::qa
Deep dive mein aap kya chalate ho?
---
Mushkil hissa modulo se slot aur node nikalna hai taaki har server maane ki key 42 kahan rehti hai. Program ka output 10 2 hai. slot 42 mod 16 hai, jo 10 hai. node 10 mod 4 hai, jo 2 hai.

Agar do servers alag slot count use karein, wahi key alag nodes pe jaayegi aur chupke misses aayenge. Yahan naya box mat kholo. Ek mechanism ko paper pe chalao, phir program se milao. Yeh Amazon ka internal algorithm nahi hai.
:::

:::qa
Trade-off kya hai?
---
Key ki ek copy sasti hai aur node ke saath gayab ho jaati hai. Replica, matlab doosre node pe doosri copy, us loss se bachti hai aur memory leti hai. Gain: har app server key 42 ko node 2 pe dhoondh sakta hai, baaki se poochhe bina Cost: jab node 2 mar jaaye, woh keys tab tak miss rehti hain jab tak put na hon

Switch jab database pe miss storm doosri copy ki memory se bura ho Assumption 20000 writes aur 20480000 bytes jo har second move hote hain hai. Yeh Amazon ki policy nahi hai. Cost ko chhota dikhane ke liye number mat badlo.
:::

