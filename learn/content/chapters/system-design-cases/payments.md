---
title: Payments
slug: payments
section: system-design-cases
description: "Payment mein same idempotency key do baar aaye to paisa ek baar kat-ta hai, kyunki timeout ke baad client retry karta hai. Is lesson mein 500 attempts ko 50 se divide karke retries nikalte hain."
tags: [payments, system-design, case-study]
---

## Introduction

Is chapter mein aap woh system design karte ho jisme ek payment jo ek idempotency key pe sirf ek baar charge karti hai, us tarah jaise ek chhota interview hota hai. Ek insaan order ka payment kar raha hai aur app retry kar sakti hai. Teen functional kaam yeh hain. Ek idempotency key aur amount ke saath payment banao. Wahi key phir aaye to pehla stored result wapas do. Id se payment ka status padho. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein finish hone wale kaam ka count hai. Shard ka matlab data ka ek tukda hai, replica ka matlab us data ki copy hai, aur idempotency ka matlab hai ki same request dobara aaye to kaam do baar na ho. In sab ko is case mein tab use karenge jab woh is design ka hissa hon. Yeh Razorpay ka andar ka system nahi hai.

Numbers lesson assumption hain. 500 ko 50 se divide karke 10 milta hai. Unit retries per second hai. Pehli quantity ka matlab hai is second mein ek payment attempt Doosri ka matlab hai attempts ka woh group jispe ek retry banta hai, yahan 50 Deep dive ka alag number 749 hai. Keys p1, p1, p2 aur amounts 499, 499, 250 mein 499 plus 250 store hota hai, jo 749 hai. Inhe Razorpay ke private traffic se mat jodo. Aap inhe paper pe nikal sakte ho, aur program checkpoint hai. Saat sections ka order fix hai: requirements, estimation, API, data model, high-level design, deep dive, trade-offs.

## 1. Requirements

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Requirements
subtitle: Jaise Razorpay ek key sirf pehli call pe charge hote hue dikhaye
nodes: Person | Job | Done
captions: who | action | result
pill: ok | focus
step: 1. Person | Ek insaan order ka payment kar raha hai aur app retry kar sakti hai., isliye design unke kaam se shuru hota hai. | focus: 0
step: 2. Job | Teen kaam likhe hain, kyunki scope ek se zyada hai. | focus: 1
step: 3. Done | Kaam tab done hai jab result sahi ho, sirf 200 status se nahi. | focus: 2
:::

Requirements do hisse mein bat'te hain, aur pehla hissa functional hai, matlab user kaun sa kaam khatam kar sake. Is ek payment jo ek idempotency key pe sirf ek baar charge karti hai mein teen kaam hain. Ek idempotency key aur amount ke saath payment banao. Wahi key phir aaye to pehla stored result wapas do. Id se payment ka status padho. Agar pehla kaam pass ho jaaye aur doosra galat result de, to product toota hua hai, chahe machines up hon. Doosra hissa non-functional hai: kitni der, kitna load, aur kaun si galti bardasht nahi. Retry paisa do baar nahi kaatna chahiye. Yeh Razorpay ki private requirement list nahi hai. Yeh lesson ka scope hai, isliye aap isi scope ke bahar microservices ka naam abhi nahi jodte.

### 1.1 Functional kaam

:::steps
title: Functional kaam
subtitle: Jaise Razorpay aur Functional kaam
nodes: Person | Job | Done
captions: who | action | result
pill: ok | focus
step: 1. Person | Ek insaan order ka payment kar raha hai aur app retry kar sakti hai., isliye design unke kaam se shuru hota hai. | focus: 0
step: 2. Job | Teen kaam likhe hain, kyunki scope ek se zyada hai. | focus: 1
step: 3. Done | Kaam tab done hai jab result sahi ho, sirf 200 status se nahi. | focus: 2
:::

Functional list ko verb se likho, box se nahi. Ek idempotency key aur amount ke saath payment banao. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Wahi key phir aaye to pehla stored result wapas do. Id se payment ka status padho. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh Razorpay ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.

Ek galat functional jawab yeh hai ki 'system scalable ho'. Woh non-functional line hai, kaam nahi. Kaam woh hai jo aap demo kar sako: keys p1, p1, p2 aur amounts 499, 499, 250 se 749 store hota hai, 1248 nahi. Demo ke bina requirement ek wish hai. Isliye aap example input aur example output bhi soch ke rakhte ho, chahe API section mein likho. Agar demo galat output dikhaye, aap aur servers add karke use theek nahi kar sakte. Pehle sahi result, phir load.

### 1.2 Non-functional seema

:::steps
title: Non-functional seema
subtitle: Jaise Razorpay aur Non-functional seema
nodes: Wait | Rate | Miss
captions: latency | throughput | failure
pill: ok | focus
step: 1. Wait | Latency ek request ka wait hai, is lesson mein use hum feel ke naam se nahi chhodte. | focus: 0
step: 2. Rate | Throughput ek second mein finish hone wala kaam hai, yahan retries per second. | focus: 1
step: 3. Miss | Jo galti bardasht nahi, woh yeh hai: jo key pehle se stored hai uspe amount phir se kaatna. | focus: 2
:::

Non-functional lines ko number chahiye, warna woh slogan hain. Retry paisa do baar nahi kaatna chahiye. Yeh lesson 50 attempts pe 1 retry, jo 2 percent hai, ko divide ki tarah leta hai. jo key pehle se stored hai uspe amount phir se kaatna. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein kitne kaam finish hote hain. In dono ko ek word 'fast' mein mat ghulao. Razorpay ka private SLA yahan nahi hai. Jo number hai woh agle section ki lesson assumption se aayega, isliye yahan aap unit ka naam lete ho aur wahan aap multiply karte ho.

Ek aur non-functional point availability ka hai, lekin use CAP chapter ke bina adhoora mat chhodo agar aap partition ki baat karte ho. Is case mein itna kaafi hai ki Yeh lesson 50 attempts pe 1 retry, jo 2 percent hai, ko divide ki tarah leta hai. Aap percent uptime invent karke Razorpay ka mat banao. Bolo 'lesson assumption' aur woh condition jisme aap fail karna accept karte ho. Fail-open aur fail-closed ka farak deep dive ya trade-off mein aayega. Yahan sirf yeh likho ki kaun sa galat result user ko nahi dikhana.

## 2. Estimation

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Estimation
subtitle: Jaise Razorpay lesson assumption ka hisaab dikhaye
nodes: Writes | Each | Rate
captions: 500 | 50 | 10
pill: ok | focus
step: 1. First | Pehli quantity 500 hai, kyunki yahi lesson ki shuruaat hai. | focus: 0
step: 2. Second | Doosri quantity 50 hai, isliye isi se multiply ya divide hota hai. | focus: 1
step: 3. Result | Result 10 hai, matlab retries per second. | focus: 2
:::

Estimation ka pehla sentence assumption hai, dashboard nahi. Pehli quantity ka matlab hai is second mein ek payment attempt Doosri quantity ka matlab hai attempts ka woh group jispe ek retry banta hai, yahan 50 Lesson assumption: 500 ko 50 se divide karke 10 milta hai. Result 10 retries per second hai. Program yahi 10 print karta hai. Yeh Razorpay ka traffic nahi hai. Aap unit likhe bina 10 ko logo ki sankhya mat bana dena. Throughput ek rate hai, headcount nahi.

### 2.1 Paper pe hisaab

:::steps
title: Paper pe hisaab
subtitle: Jaise Razorpay aur Paper pe hisaab
nodes: Writes | Each | Rate
captions: 500 | 50 | 10
pill: ok | focus
step: 1. First | Pehli quantity 500 hai, kyunki yahi lesson ki shuruaat hai. | focus: 0
step: 2. Second | Doosri quantity 50 hai, isliye isi se multiply ya divide hota hai. | focus: 1
step: 3. Result | Result 10 hai, matlab retries per second. | focus: 2
:::

Paper pe teen lines likho. 500 ko 50 se divide karke 10 milta hai. har second 500 attempts aur har 50 attempts pe 1 retry, isliye 500 ko 50 se divide karke 10 retries. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. Razorpay ke andar ki monitoring file se copy nahi hui.

Agar pehli quantity 1000 ho jaaye aur divisor 50 rahe, to naya result 20 hai. Purana 10 yaad rakhna bekaar hai jab assumption badle. Isliye aap formula yaad rakho, output ko ratta mat banao. Peak alag assumption hogi. Is lesson mein diya hua number average jaisa seedha hisaab hai, peak ko chupke se 10 ke andar mat gino.

### 2.2 Program se check

:::steps
title: Program se check
subtitle: Jaise Razorpay aur Program se check
nodes: Source | Run | Match
captions: fixed ints | java | 10
pill: ok | focus
step: 1. Source | Numbers source mein fixed hain, isliye har run same hai. | focus: 0
step: 2. Run | Program scanner nahi chalata, kyunki input se output badalta nahi chahiye. | focus: 1
step: 3. Match | Stdout 10 hai, use paper se milao. | focus: 2
:::

Program tabhi trust ke layak hai jab aapne pehle paper pe wahi number nikal liya ho. har second 500 attempts aur har 50 attempts pe 1 retry, isliye 500 ko 50 se divide karke 10 retries. Output 10 ek checkpoint hai, naya revelation nahi. Agar aap program ko pehle chala kar number yaad karte ho, aap agle assumption pe atak jaoge. Comment padho. Wahan lesson assumption likha hai. Razorpay ka naam comment mein claim ki tarah nahi hai.

Doosra program, PayOnce.java, estimation ka substitute nahi hai. Woh deep dive ka number 749 nikalta hai. Dono outputs ko ek dusre se add mat karna jab tak units same na hon. 10 aur 749 alag sawal hain. Isliye estimation section mein sirf pehla program baithta hai. Doosra baad mein aayega, jab aap mechanism samjha chuke ho.

Yeh program ek payment jo ek idempotency key pe sirf ek baar charge karti hai ke estimation ka ek hisaab chalata hai. Lesson assumption yeh hai: har second 500 attempts aur har 50 attempts pe 1 retry, isliye 500 ko 50 se divide karke 10 retries. Output 10 hai. Yeh Razorpay ka private QPS ya storage number nahi hai, kyunki numbers source mein fixed hain taaki aap paper se match kar sako. Scanner nahi hai. Unit ko aap sentence mein wapas lagate ho, program sirf integer ya integers print karta hai.

```java PayRetries.java run
public class PayRetries {
    public static void main(String[] args) {
        // lesson assumption: 500 attempts per second and 1 retry for every 50 attempts (2 percent)
        int attempts = 500;
        int every = 50;
        int retries = attempts / every;
        System.out.println(retries);
    }
}
```

**Expected output**

```output
10
```

## 3. API

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: API
subtitle: Jaise Razorpay client ko dikhne wale paths dikhaye
nodes: Create | Read | Code
captions: write | read | status
pill: ok | focus
step: 1. Create | Create wala call write hai: is second mein ek payment attempt | focus: 0
step: 2. Read | Read wala call woh hai jiska rate 10 hai, kyunki reads zyada hain. | focus: 1
step: 3. Code | Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake. | focus: 2
:::

API resources ke naam se banti hai, verbs ke path se nahi. Is case ki do calls yeh hain. POST /payments Idempotency-Key header aur amount leta hai. GET /payments/{id} status deta hai. Status code batata hai client agla kya kare. 400 ka matlab amount missing hai ya positive nahi hai. 404 ka matlab woh payment id hai hi nahi. Path mein secret mat daalo, kyunki logs URL ko rakh lete hain. Yeh Razorpay ka asli public API document nahi hai. Yeh lesson ka chhota contract hai, isliye do calls kaafi hain.

### 3.1 Do resources

:::steps
title: Do resources
subtitle: Jaise Razorpay aur Do resources
nodes: Create | Read | Code
captions: write | read | status
pill: ok | focus
step: 1. Create | Create wala call write hai: is second mein ek payment attempt | focus: 0
step: 2. Read | Read wala call woh hai jiska rate 10 hai, kyunki reads zyada hain. | focus: 1
step: 3. Code | Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake. | focus: 2
:::

Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. POST /payments Idempotency-Key header aur amount leta hai. GET /payments/{id} status deta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.

Response mein wahi fields hon jo client ko agle step ke liye chahiye, poori row nahi. Client ko payment id aur status chahiye, provider ka raw payload nahi. Extra fields chipkaane se aap internal column ko public bana dete ho, aur baad mein use hata nahi paate. Pagination ya cursor tab chahiye jab list lambi ho. Is case mein yeh lesson payments ki history page nahi karta. Yeh sab lesson contract hai. Razorpay ke production JSON ka shape guess mat karo.

### 3.2 Galat input aur missing row

:::steps
title: Galat input aur missing row
subtitle: Jaise Razorpay aur Galat input aur missing row
nodes: 400 | 404 | Client
captions: bad input | missing | next step
pill: ok | focus
step: 1. 400 | 400 tab hai jab input hi galat ho. Amount missing hai ya positive nahi hai. | focus: 0
step: 2. 404 | 404 tab hai jab resource na mile. Us id ki payment row nahi hai. | focus: 1
step: 3. Client | Client ko message se pata chalna chahiye ki retry kare ya input badle, kyunki code akela adhoora hota hai. | focus: 2
:::

400 aur 404 ko ek 'error' mein mat milaao. 400 ka matlab amount missing hai ya positive nahi hai. 404 ka matlab woh payment id hai hi nahi. 400 pe retry bina badle hue input ke bekaar hai. 404 pe retry tab tak bekaar hai jab tak koi create na ho. 500 tab hai jab server khud toot jaaye. Use 400 mat banao, kyunki client apna input theek karke 500 ko nahi hara payega. Is lesson mein hum 500 ko count nahi kar rahe. Hum client ki galtiyon ko alag rakh rahe hain.

Body mein ek short code aur ek sentence rakho jo next action bole. Amount missing hai ya positive nahi hai. Us id ki payment row nahi hai. Stack trace client ko mat do. Stack trace aapka internal path bataati hai aur user ko agla step nahi batati. Idempotency, matlab same request dobara karne se kaam do baar na ho, API ka alag rule hai. Yahan use tab mention karo jab write retry ho sakti hai. Is case mein write retry ka risk yeh hai: wahi key pehla amount wapas kare, warna insaan do baar bhugtaan karega.

## 4. Data model

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Data model
subtitle: Jaise Razorpay row aur uski key dikhaye
nodes: Table | Fields | Call
captions: name | columns | who reads
pill: ok | focus
step: 1. Table | Table ka kaam yeh hai: Payment row mein idempotency key, amount, aur status hai. | focus: 0
step: 2. Fields | Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai. | focus: 1
step: 3. Call | Har field ke saamne yeh socho ki kaun sa API call use karega. | focus: 2
:::

Data model woh rows hain jinpe API ke dono calls tikte hain. Payment row mein idempotency key, amount, aur status hai. Primary key woh column hai jo ek row ko doosri se alag karti hai. Primary key idempotency key hai, kyunki retry usi key se dhoondhti hai. Bina key ke aap do rows ko ek maan loge ya ek row ko do. Yeh Razorpay ka schema dump nahi hai. Yeh lesson ki kam se kam table hai, isliye extra columns tabhi jodna jab koi call unhe padhti ho.

### 4.1 Kaun si row

:::steps
title: Kaun si row
subtitle: Jaise Razorpay aur Kaun si row
nodes: Table | Fields | Call
captions: name | columns | who reads
pill: ok | focus
step: 1. Table | Table ka kaam yeh hai: Payment row mein idempotency key, amount, aur status hai. | focus: 0
step: 2. Fields | Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai. | focus: 1
step: 3. Call | Har field ke saamne yeh socho ki kaun sa API call use karega. | focus: 2
:::

Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. Payment row mein idempotency key, amount, aur status hai. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. Created time support ke liye useful hai, lekin duplicate key decide karti hai. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.

Ek row mein do alag facts mat ghusaao agar unki life alag hai. Charge ka result aur baad ka refund alag facts hain, isliye refund pehle amount ko overwrite nahi karta. Alag life ka matlab hai ek fact update hota hai aur doosra nahi. Unhe ek row mein rakhoge to lock aur stale data ek saath aayenge. Is lesson mein hum ek primary table pe rukte hain taaki picture chhoti rahe. Doosri table ka naam tab lo jab pehli row ke andar list ghusne lage.

### 4.2 Key aur lookup

:::steps
title: Key aur lookup
subtitle: Jaise Razorpay aur Key aur lookup
nodes: Key | Lookup | Miss
captions: unique | read path | 404
pill: ok | focus
step: 1. Key | Key yeh hai: Primary key idempotency key hai, kyunki retry usi key se dhoondhti hai. | focus: 0
step: 2. Lookup | Read call isi key se row maangti hai, isliye index bhi isi pe socho. | focus: 1
step: 3. Miss | Key na mile to 404 hai, khaali row nahi. | focus: 2
:::

Key choose karte waqt yeh poochho ki read path ke paas woh value hai ya nahi. Primary key idempotency key hai, kyunki retry usi key se dhoondhti hai. Agar client ke paas sirf doosra identifier hai, to ya to aap doosra index banate ho ya API ko pehli key wapas deni padti hai. Random key aur sequential key ka farak deep dive mein hai jab order ya guessability matter kare. Yahan itna hai ki key unique honi chahiye. Duplicate key pe insert fail hona chahiye, chup chaap doosri row nahi.

Lookup ko poori table scan mat banana. 10 retries per second pe scan mahanga hai, kyunki har read saari rows ko chhuta hai. Key pe index se aap seedha row pe pahunchte ho. Yeh SQL course wala idea hai, yahan sirf itna yaad dilana hai. Agar aap key galat choose karte ho, index bhi galat column pe lag jaayega aur read path slow ho jayega. Isliye key aur sabse common read ek hi hone chahiye.

## 5. High-level design

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: High-level design
subtitle: Jaise Razorpay teen boxes ka rasta dikhaye
nodes: Client | Service | Store
captions: calls | decides | remembers
pill: ok | focus
step: 1. Client | Ek insaan order ka payment kar raha hai aur app retry kar sakti hai. client hai. | focus: 0
step: 2. Service | Service rule lagati hai, jaise validation aur key banana. | focus: 1
step: 3. Store | Store yaad rakhta hai. Teen boxes hain: API, key store, aur ledger jo amount rakhta hai. | focus: 2
:::

High-level design teen boxes mein fit hona chahiye, warna aap detail mein kho jaoge. Teen boxes hain: API, key store, aur ledger jo amount rakhta hai. Write path: agar key nayi ho, amount store karo aur ek baar charge karo. Agar key maujood ho, stored amount wapas do. Read path usi data ko key se padhta hai, aur agar cache box hai to pehle cache. Boxes ke beech ek hi line se yeh mat kaho ki 'phir magic hota hai'. 10 retries per second read path pe hain, writes 500 per second. Yeh Razorpay ka architecture diagram nahi hai.

### 5.1 Teen boxes

:::steps
title: Teen boxes
subtitle: Jaise Razorpay aur Teen boxes
nodes: Client | Service | Store
captions: calls | decides | remembers
pill: ok | focus
step: 1. Client | Ek insaan order ka payment kar raha hai aur app retry kar sakti hai. client hai. | focus: 0
step: 2. Service | Service rule lagati hai, jaise validation aur key banana. | focus: 1
step: 3. Store | Store yaad rakhta hai. Teen boxes hain: API, key store, aur ledger jo amount rakhta hai. | focus: 2
:::

Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: API, key store, aur ledger jo amount rakhta hai. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 10 hai aur writes 500 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.

Failure bhi box ke saath bolo. Store down ho to writes rukte hain. Service down ho to client ko 500 milta hai, 400 nahi. Cache down ho to read store pe ja sakta hai, slow hoke, agar aapne aisa likha ho. Agar provider key store hone ke baad timeout kare, retry usi row ko wapas karta hai, dobara charge nahi. Is line ke bina aapne sirf happy path draw kiya hai. Interviewer agla sawal wahi poochhta hai.

### 5.2 Write aur read ka rasta

:::steps
title: Write aur read ka rasta
subtitle: Jaise Razorpay aur Write aur read ka rasta
nodes: Write | Store | Read
captions: create | row | fetch
pill: ok | focus
step: 1. Write | Write path: agar key nayi ho, amount store karo aur ek baar charge karo. Agar key maujood ho, stored amount wapas do. | focus: 0
step: 2. Store | Store tabhi commit maano jab key unique ho, kyunki duplicate chup jaata hai. | focus: 1
step: 3. Read | Read path key se aata hai aur 10 retries per second yahin se guzarte hain. | focus: 2
:::

Write path ko numbered steps mein bolo. agar key nayi ho, amount store karo aur ek baar charge karo. Agar key maujood ho, stored amount wapas do. Beech mein validation Amount missing hai ya positive nahi hai. pe rukni chahiye, store tak mat jaane do. Read path ulta hai: key lo, row nikaalo, na mile to Us id ki payment row nahi hai. Dono paths ko ek diagram mein alag arrows se dikhao. Ek hi arrow se aap create aur redirect ko mix kar doge.

Read path ko write path jitna bhaari mat banao. Reads 50 guna zyada hain is assumption mein, isliye unka rasta chhota hona chahiye. Agar har read pe aap doosri service se permission poochhte ho, aapne 10 extra calls bana di. Ek key dhoondhne ke liye saare payments scan mat karo. Permission ya extra lookup tabhi rakho jab bina uske galat result user tak pahunchta ho. Warna use write path pe ek baar karo aur row mein result rakh do.

## 6. Deep dive

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Deep dive
subtitle: Jaise Razorpay doosra p1 ignore hote hue dikhaye
nodes: Input | Rule | Risk
captions: given | step | break
pill: ok | focus
step: 1. Input | Input lesson numbers hain, Razorpay ka live feed nahi. | focus: 0
step: 2. Rule | Rule yeh hai: Keys p1, p1, p2 pe chalo. Sirf tab insert karo jab key na ho. Inserted amounts 499 aur 250 ka sum lo. | focus: 1
step: 3. Risk | Risk yeh hai: Har array entry jodne se 499 plus 499 plus 250, yaani 1248, banega, p1 pe double charge. | focus: 2
:::

Deep dive us ek jagah pe rukta hai jahan design toot sakta hai. Mushkil hissa yeh hai ki amount sirf tab jodo jab key pehli baar dikhe. Program is hisse ka number 749 nikalta hai. Keys p1, p1, p2 aur amounts 499, 499, 250 mein 499 plus 250 store hota hai, jo 749 hai. Baaki boxes ko yahan dobara mat draw karo. Interviewer ne high-level maan liya. Ab woh yeh dekhna chahta hai ki aap ek mechanism ko steps mein chala sakte ho. Yeh Razorpay ka internal algorithm claim nahi hai.

### 6.1 Woh ek mechanism

:::steps
title: Woh ek mechanism
subtitle: Jaise Razorpay aur Woh ek mechanism
nodes: Input | Rule | Risk
captions: given | step | break
pill: ok | focus
step: 1. Input | Input lesson numbers hain, Razorpay ka live feed nahi. | focus: 0
step: 2. Rule | Rule yeh hai: Keys p1, p1, p2 pe chalo. Sirf tab insert karo jab key na ho. Inserted amounts 499 aur 250 ka sum lo. | focus: 1
step: 3. Risk | Risk yeh hai: Har array entry jodne se 499 plus 499 plus 250, yaani 1248, banega, p1 pe double charge. | focus: 2
:::

Mushkil hissa yeh hai ki amount sirf tab jodo jab key pehli baar dikhe. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 749. Keys p1, p1, p2 pe chalo. Sirf tab insert karo jab key na ho. Inserted amounts 499 aur 250 ka sum lo. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.

Risk ko number se jodo. Har array entry jodne se 499 plus 499 plus 250, yaani 1248, banega, p1 pe double charge. Agar yeh risk rare hai, bolo kitni rare, lesson assumption ke hisaab se, na ki 'kabhi kabhi'. Agar aap risk ko chhupa kar sirf happy number 749 dikhate ho, interviewer edge poochhega aur aapke paas line nahi hogi. Edge ko abhi likh lo, practice mein bhi yahi aayega.

### 6.2 Number check

:::steps
title: Number check
subtitle: Jaise Razorpay aur Number check
nodes: Paper | Program | 749
captions: by hand | java | stdout
pill: ok | focus
step: 1. Paper | Paper pe Keys p1, p1, p2 aur amounts 499, 499, 250 mein 499 plus 250 store hota hai, jo 749 hai. | focus: 0
step: 2. Program | PayOnce.java wahi rule chalata hai, concept-model tabhi jab comment mein likha ho. | focus: 1
step: 3. 749 | Output 749 se match karo, kyunki yahi checkpoint hai. | focus: 2
:::

Keys p1, p1, p2 aur amounts 499, 499, 250 mein 499 plus 250 store hota hai, jo 749 hai. Is walk ko program se pehle likho. Output 749 tabhi meaningful hai jab aap bata sako kaun si line ne use banaya. Agar code mein loop hai, loop ki ek iteration paper pe likho, saari nahi, jab tak pattern na dikhe. Phir poora output milao. Yeh Razorpay ke production metric ka screenshot nahi hai.

Agar output match na ho, assumption check karo, phir operator. Off-by-one aksar tab aata hai jab aap remainder ko ignore karte ho ya boundary ko inclusive galat maan lete ho. Agar har key unique ho, stored sum har amount ke sum ke barabar hai. Program ko tab tak edit mat karo jab tak paper wahi galat number na de. Warna aap code ko answer key bana rahe ho.

Yeh doosra program deep dive ka number nikalta hai: Keys p1, p1, p2 aur amounts 499, 499, 250 mein 499 plus 250 store hota hai, jo 749 hai. Output 749 hai. Yeh bhi lesson assumption hai, Razorpay ka measured production counter nahi. Pehle paper pe wahi steps chalao, phir stdout se milao. Code ek hi public class hai, comment ke saath, aur khud khatam ho jaata hai.

```java PayOnce.java run
public class PayOnce {
    public static void main(String[] args) {
        // the first amount stored for a key is the one that counts
        java.util.LinkedHashMap<String, Integer> first = new java.util.LinkedHashMap<String, Integer>();
        String[] keys = {"p1", "p1", "p2"};
        int[] amounts = {499, 499, 250};
        int stored = 0;
        for (int i = 0; i < keys.length; i++) {
            if (!first.containsKey(keys[i])) {
                first.put(keys[i], amounts[i]);
                stored += amounts[i];
            }
        }
        System.out.println(stored);
    }
}
```

**Expected output**

```output
749
```

## 7. Trade-offs

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Trade-offs
subtitle: Jaise Razorpay ek choice aur uski keemat dikhaye
nodes: Choice | Gain | Number
captions: pick | good | lesson
pill: ok | focus
step: 1. Choice | Choice yeh hai: p1 wali doosri call aur 499 nahi jodti | focus: 0
step: 2. Gain | Gain ko user ke kaam se jodo, box ke naam se nahi. | focus: 1
step: 3. Number | Number 10 retries per second is gain ko justify karta hai ya nahi, yeh bolo. | focus: 2
:::

Trade-off ka matlab hai aap ek achhai ke saath ek nuksan maan ke chalte ho. Key store karna retry ko safe banata hai aur har charge se pehle ek read jodta hai. Key na rakhna tez hai aur do baar kaat sakta hai. Dono taraf ko bina cost ke 'best' mat kaho. Interviewer cost poochhega. Is lesson ke numbers, 500 writes aur 10 retries per second, batate hain kaun si taraf mehengi hai. Yeh Razorpay ki internal policy nahi hai. Aap assumption ke saath choice bolte ho, isliye kal assumption badle to choice bhi badal sakti hai.

### 7.1 Jo milta hai

:::steps
title: Jo milta hai
subtitle: Jaise Razorpay aur Jo milta hai
nodes: Choice | Gain | Number
captions: pick | good | lesson
pill: ok | focus
step: 1. Choice | Choice yeh hai: p1 wali doosri call aur 499 nahi jodti | focus: 0
step: 2. Gain | Gain ko user ke kaam se jodo, box ke naam se nahi. | focus: 1
step: 3. Number | Number 10 retries per second is gain ko justify karta hai ya nahi, yeh bolo. | focus: 2
:::

p1 wali doosri call aur 499 nahi jodti Yeh gain tab dikhta hai jab Wahi key phir aaye to pehla stored result wapas do. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 10 ya 749 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. Razorpay ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.

Gain ko ek sentence mein bolo, phir cost ka intezaar karo. Lambi list of benefits se aap cost chhupaate ho. p1 wali doosri call aur 499 nahi jodti Itna kaafi hai. Agla subsection nuksan batata hai. Dono ko ek saath yaad rakho, warna aap ek taraf ke lawyer ban jaate ho.

### 7.2 Jo dena padta hai

:::steps
title: Jo dena padta hai
subtitle: Jaise Razorpay aur Jo dena padta hai
nodes: Cost | When | Switch
captions: loss | assumption | other side
pill: ok | focus
step: 1. Cost | Cost yeh hai: har attempt charge decide karne se pehle key store padhti hai | focus: 0
step: 2. When | Yeh cost tab badhti hai jab lesson assumption ka ratio badle. | focus: 1
step: 3. Switch | Doosri taraf tab lo jab aap sach mein retry nahi kar sakte, aur tab bhi timeout double charge kar sakta hai | focus: 2
:::

har attempt charge decide karne se pehle key store padhti hai Is cost ko chhota dikhane ke liye 10 ko mat badlo. Agar cost user ko galat result dikhati hai, to woh latency se bhi badi ho sakti hai. Har array entry jodne se 499 plus 499 plus 250, yaani 1248, banega, p1 pe double charge. Bolo kaun sa user is cost ko mehsoos karta hai: Ek insaan order ka payment kar raha hai aur app retry kar sakti hai. Agar koi user mehsoos nahi karta, shayad cost galat choose hui hai aur aap infrastructure ki inconvenience ko product ka nuksan bana rahe ho.

Switch ka rule pehle se likho. aap sach mein retry nahi kar sakte, aur tab bhi timeout double charge kar sakta hai Bina rule ke aap hamesha pehli choice pe atke rahoge, chahe 50 badal kar 1 ho jaaye. Interview ka aakhri line yeh ho: assumption, choice, cost, aur woh number jispe aap switch karoge. Phir ruko. Razorpay ka roadmap invent mat karo.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The three jobs are the functional scope for this payments lesson. | Teen kaam is Payments lesson ka functional scope hain.
line: The lesson assumption says divide 500 by 50 to get 10. | Lesson assumption yeh hai ki 500 ko 50 se divide karke 10 milta hai.
line: Latency is the wait for one request. Throughput is how many finish per second. | Latency ek request ka wait hai. Throughput ek second mein kitne finish hote hain.
line: The deep-dive check prints 749. | Deep dive ka check 749 print karta hai.
line: I will say the gain and the cost before I call either side best. | Main kisi side ko best kehne se pehle gain aur cost dono bolunga, kyunki bina cost ke choice adhuri hai.
line: These figures are a lesson assumption, not a private Razorpay measurement. | Yeh figures lesson assumption hain, Razorpay ka private measurement nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Requirements.** Functional list ko verb se likho, box se nahi. Ek idempotency key aur amount ke saath payment banao. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Wahi key phir aaye to pehla stored result wapas do. Id se payment ka status padho. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh Razorpay ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.
- **2. Estimation.** Paper pe teen lines likho. 500 ko 50 se divide karke 10 milta hai. har second 500 attempts aur har 50 attempts pe 1 retry, isliye 500 ko 50 se divide karke 10 retries. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. Razorpay ke andar ki monitoring file se copy nahi hui.
- **3. API.** Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. POST /payments Idempotency-Key header aur amount leta hai. GET /payments/{id} status deta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.
- **4. Data model.** Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. Payment row mein idempotency key, amount, aur status hai. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. Created time support ke liye useful hai, lekin duplicate key decide karti hai. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.
- **5. High-level design.** Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: API, key store, aur ledger jo amount rakhta hai. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 10 hai aur writes 500 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.
- **6. Deep dive.** Mushkil hissa yeh hai ki amount sirf tab jodo jab key pehli baar dikhe. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 749. Keys p1, p1, p2 pe chalo. Sirf tab insert karo jab key na ho. Inserted amounts 499 aur 250 ka sum lo. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.
- **7. Trade-offs.** p1 wali doosri call aur 499 nahi jodti Yeh gain tab dikhta hai jab Wahi key phir aaye to pehla stored result wapas do. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 10 ya 749 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. Razorpay ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.

## Practice Questions

1. Lesson assumption ka result kya hai? Pehli quantity 500 hai, doosri 50.

:::answer
**Jawab:** Paper pe 500 ko 50 se divide karke 10 milta hai. Unit retries per second hai.

1. Pehli quantity 500 hai.
2. Doosri quantity 50 hai.
3. Hisaab: 500 ko 50 se divide karke 10 milta hai.
4. Yeh retries per second hai, users nahi.

**Edges:** Agar pehli quantity 1000 ho jaaye aur divisor 50 rahe, to naya result 20 hai.
:::

2. Deep dive program PayOnce.java kya print karta hai, aur woh number kis rule se aata hai?

:::answer
**Jawab:** Output 749 hai. Rule ko paper pe ek line mein likho.

1. Input: keys p1, p1, p2 aur amounts 499, 499, 250
2. Rule: Keys p1, p1, p2 pe chalo. Sirf tab insert karo jab key na ho. Inserted amounts 499 aur 250 ka sum lo.
3. Paper ka result 749 hona chahiye.
4. Program se milao, program ko pehle answer mat banao.

**Edges:** Agar har key unique ho, stored sum har amount ke sum ke barabar hai.
:::

3. Agar pehli quantity 500 rahe aur doosri quantity 1 ho jaaye, naya result kya hai?

:::answer
**Jawab:** Doosri quantity badli, isliye operator dubara lagao.

1. Pehli quantity ab bhi 500 hai.
2. Doosri quantity ab 1 hai.
3. Multiply ho to 500 times 1 = 500. Divide ho to 500 / 1 = 500.
4. Purana 10 tabhi sahi rehta hai jab woh 500 ke barabar ho.

**Edges:** Peak ko is naye rate mein mat jodna. Peak alag assumption hai.
:::

4. Client galat input bhejta hai. Kaun sa status, aur retry ka kya matlab hai?

:::answer
**Jawab:** Galat input 400 hai. Same input ka retry bekaar hai.

1. Amount missing hai ya positive nahi hai.
2. Status 400 hai.
3. Same body se retry result nahi badlega.
4. Client ko input badalna hai.

**Edges:** Agar row missing ho to 400 nahi, 404. Us id ki payment row nahi hai.
:::

5. Read path kis key se row dhoondhta hai?

:::answer
**Jawab:** Woh key jo client ke paas hoti hai aur unique hoti hai.

1. Primary key idempotency key hai, kyunki retry usi key se dhoondhti hai.
2. Create call yeh key likhti ya wapas karti hai.
3. Read call isi se lookup karti hai.
4. Duplicate key insert fail hona chahiye.

**Edges:** Agar client ke paas yeh key nahi hai, to ya index doosre column pe chahiye ya API key wapas kare.
:::

6. Aap pehli choice kab chhodoge?

:::answer
**Jawab:** Switch rule ko assumption ke number se jodo.

1. Abhi choice: p1 wali doosri call aur 499 nahi jodti
2. Cost: har attempt charge decide karne se pehle key store padhti hai
3. Switch jab aap sach mein retry nahi kar sakte, aur tab bhi timeout double charge kar sakta hai
4. Tab tak 500 aur 10 wali assumption pe pehli choice rakho.

**Edges:** Agar 50 badal kar 1 ho jaaye, switch rule dobara padho. Purana decision automatic nahi rehta.
:::

## Assignment

Apni copy mein pehli quantity ko 1000 kar do aur doosri quantity 50 same rakho. Naya result paper pe nikalo, phir estimation program ke numbers badal kar output milao. Deep dive program ko mat chhedo. Neeche ek line likho ki naya result bhi lesson assumption hai, Razorpay ka traffic nahi, aur switch rule (aap sach mein retry nahi kar sakte, aur tab bhi timeout double charge kar sakta hai) is naye result pe phir se padhna hai.

## Q&A

:::qa
Payments ke functional requirements kya hain?
---
Teen kaam hain. Ek idempotency key aur amount ke saath payment banao. Wahi key phir aaye to pehla stored result wapas do. Id se payment ka status padho. Inhe user ke result se check karo, box ke naam se nahi.

Agar pehla kaam chal jaaye aur doosra galat result de, design fail hai. Scalable hona functional requirement nahi hai, kyunki woh load ki baat hai. Yeh Razorpay ki private feature list nahi hai.
:::

:::qa
Lesson assumption ka read rate kaise nikalte ho?
---
Hisaab yeh hai: 500 ko 50 se divide karke 10 milta hai. Unit retries per second hai. Pehli quantity ka matlab is second mein ek payment attempt Program 10 print karta hai, paper ke baad.

Yeh Razorpay ka QPS nahi hai. Peak is number ke andar chhupa hua nahi hai. Assumption badlo to operator dubara lagao, purana 10 mat bolna jaise woh ab bhi sach ho. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.
:::

:::qa
Client galat input bheje to kya karte ho?
---
400 do. Amount missing hai ya positive nahi hai. Same input se retry bekaar hai, client ko input badalna hai. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.

404 alag hai. Us id ki payment row nahi hai. 500 ko 400 mat banao. Stack trace client ko mat do. Yeh lesson contract hai, Razorpay ka asli error catalog nahi. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.
:::

:::qa
Primary key kya hai aur kyun?
---
Primary key idempotency key hai, kyunki retry usi key se dhoondhti hai. Read path isi se row dhoondhta hai, isliye key aur common read ek hi hone chahiye. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.

Duplicate key pe insert fail hona chahiye. Full table scan 10 retries per second pe mahanga hai. Yeh Razorpay ka schema nahi hai. Extra column tabhi jodo jab koi call use padhe.
:::

:::qa
Deep dive mein aap kya chalate ho?
---
Mushkil hissa yeh hai ki amount sirf tab jodo jab key pehli baar dikhe. Program ka output 749 hai. Keys p1, p1, p2 pe chalo. Sirf tab insert karo jab key na ho. Inserted amounts 499 aur 250 ka sum lo.

Har array entry jodne se 499 plus 499 plus 250, yaani 1248, banega, p1 pe double charge. Yahan naya box mat kholo. Ek mechanism ko paper pe chalao, phir program se milao. Yeh Razorpay ka internal algorithm nahi hai.
:::

:::qa
Trade-off kya hai?
---
Key store karna retry ko safe banata hai aur har charge se pehle ek read jodta hai. Key na rakhna tez hai aur do baar kaat sakta hai. Gain: p1 wali doosri call aur 499 nahi jodti Cost: har attempt charge decide karne se pehle key store padhti hai

Switch jab aap sach mein retry nahi kar sakte, aur tab bhi timeout double charge kar sakta hai Assumption 500 writes aur 10 retries per second hai. Yeh Razorpay ki policy nahi hai. Cost ko chhota dikhane ke liye number mat badlo.
:::

