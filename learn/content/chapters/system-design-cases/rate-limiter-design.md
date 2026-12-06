---
title: "Rate Limiter"
slug: rate-limiter-design
section: system-design-cases
description: "Rate limiter har user aur route pe tokens ginta hai, kyunki bina limit ke ek client poori API kha jaata hai. Bucket khaali ho to call reject hoti hai."
tags: [rate-limiter-design, system-design, case-study]
---

## Introduction

Is chapter mein aap woh system design karte ho jisme ek check jo ek API call ko allow ya reject karta hai, us tarah jaise ek chhota interview hota hai. Ek client ek second mein API ko baar baar call kar raha hai. Teen functional kaam yeh hain. Ek user aur ek route check karo aur bolo call allowed hai ya nahi. Allowed call ke baad kitne tokens bache, woh wapas do. Jab bucket mein token na bache, call reject karo. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein finish hone wale kaam ka count hai. Shard ka matlab data ka ek tukda hai, replica ka matlab us data ki copy hai, aur idempotency ka matlab hai ki same request dobara aaye to kaam do baar na ho. In sab ko is case mein tab use karenge jab woh is design ka hissa hon. Yeh PhonePe ka andar ka system nahi hai.

Numbers lesson assumption hain. 200000 ko 64 se multiply karke 12800000 milta hai. Unit limiter state ke bytes hai. Pehli quantity ka matlab hai ek active limiter key, jo user aur route se banti hai Doosri ka matlab hai us key ke liye 64 bytes ka token state Deep dive ka alag number 7 3 hai. 4 tokens se shuru karo, 3 second tak 2 per second jodo, cap 10 hai, 7 kharch karo, 3 bachenge. Inhe PhonePe ke private traffic se mat jodo. Aap inhe paper pe nikal sakte ho, aur program checkpoint hai. Saat sections ka order fix hai: requirements, estimation, API, data model, high-level design, deep dive, trade-offs.

## 1. Requirements

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Requirements
subtitle: Jaise PhonePe ek client token bucket se takraate hue dikhaye
nodes: Person | Job | Done
captions: who | action | result
pill: ok | focus
step: 1. Person | Ek client ek second mein API ko baar baar call kar raha hai., isliye design unke kaam se shuru hota hai. | focus: 0
step: 2. Job | Teen kaam likhe hain, kyunki scope ek se zyada hai. | focus: 1
step: 3. Done | Kaam tab done hai jab result sahi ho, sirf 200 status se nahi. | focus: 2
:::

Requirements do hisse mein bat'te hain, aur pehla hissa functional hai, matlab user kaun sa kaam khatam kar sake. Is ek check jo ek API call ko allow ya reject karta hai mein teen kaam hain. Ek user aur ek route check karo aur bolo call allowed hai ya nahi. Allowed call ke baad kitne tokens bache, woh wapas do. Jab bucket mein token na bache, call reject karo. Agar pehla kaam pass ho jaaye aur doosra galat result de, to product toota hua hai, chahe machines up hon. Doosra hissa non-functional hai: kitni der, kitna load, aur kaun si galti bardasht nahi. Check ka wait chhota hona chahiye, warna limit khud slow hissa ban jaati hai. Yeh PhonePe ki private requirement list nahi hai. Yeh lesson ka scope hai, isliye aap isi scope ke bahar microservices ka naam abhi nahi jodte.

### 1.1 Functional kaam

:::steps
title: Functional kaam
subtitle: Jaise PhonePe aur Functional kaam
nodes: Person | Job | Done
captions: who | action | result
pill: ok | focus
step: 1. Person | Ek client ek second mein API ko baar baar call kar raha hai., isliye design unke kaam se shuru hota hai. | focus: 0
step: 2. Job | Teen kaam likhe hain, kyunki scope ek se zyada hai. | focus: 1
step: 3. Done | Kaam tab done hai jab result sahi ho, sirf 200 status se nahi. | focus: 2
:::

Functional list ko verb se likho, box se nahi. Ek user aur ek route check karo aur bolo call allowed hai ya nahi. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Allowed call ke baad kitne tokens bache, woh wapas do. Jab bucket mein token na bache, call reject karo. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh PhonePe ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.

Ek galat functional jawab yeh hai ki 'system scalable ho'. Woh non-functional line hai, kaam nahi. Kaam woh hai jo aap demo kar sako: refill ke baad 7 checks bhejo aur deep-dive program mein 7 allowed aur 3 tokens bache dekho. Demo ke bina requirement ek wish hai. Isliye aap example input aur example output bhi soch ke rakhte ho, chahe API section mein likho. Agar demo galat output dikhaye, aap aur servers add karke use theek nahi kar sakte. Pehle sahi result, phir load.

### 1.2 Non-functional seema

:::steps
title: Non-functional seema
subtitle: Jaise PhonePe aur Non-functional seema
nodes: Wait | Rate | Miss
captions: latency | throughput | failure
pill: ok | focus
step: 1. Wait | Latency ek request ka wait hai, is lesson mein use hum feel ke naam se nahi chhodte. | focus: 0
step: 2. Rate | Throughput ek second mein finish hone wala kaam hai, yahan limiter state ke bytes. | focus: 1
step: 3. Miss | Jo galti bardasht nahi, woh yeh hai: bucket khaali hone ke baad bhi call allow kar dena. | focus: 2
:::

Non-functional lines ko number chahiye, warna woh slogan hain. Check ka wait chhota hona chahiye, warna limit khud slow hissa ban jaati hai. Kai app machines ko ek user ke bache tokens same dikhne chahiye. bucket khaali hone ke baad bhi call allow kar dena. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein kitne kaam finish hote hain. In dono ko ek word 'fast' mein mat ghulao. PhonePe ka private SLA yahan nahi hai. Jo number hai woh agle section ki lesson assumption se aayega, isliye yahan aap unit ka naam lete ho aur wahan aap multiply karte ho.

Ek aur non-functional point availability ka hai, lekin use CAP chapter ke bina adhoora mat chhodo agar aap partition ki baat karte ho. Is case mein itna kaafi hai ki Kai app machines ko ek user ke bache tokens same dikhne chahiye. Aap percent uptime invent karke PhonePe ka mat banao. Bolo 'lesson assumption' aur woh condition jisme aap fail karna accept karte ho. Fail-open aur fail-closed ka farak deep dive ya trade-off mein aayega. Yahan sirf yeh likho ki kaun sa galat result user ko nahi dikhana.

## 2. Estimation

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Estimation
subtitle: Jaise PhonePe lesson assumption ka hisaab dikhaye
nodes: Writes | Each | Rate
captions: 200000 | 64 | 12800000
pill: ok | focus
step: 1. First | Pehli quantity 200000 hai, kyunki yahi lesson ki shuruaat hai. | focus: 0
step: 2. Second | Doosri quantity 64 hai, isliye isi se multiply ya divide hota hai. | focus: 1
step: 3. Result | Result 12800000 hai, matlab limiter state ke bytes. | focus: 2
:::

Estimation ka pehla sentence assumption hai, dashboard nahi. Pehli quantity ka matlab hai ek active limiter key, jo user aur route se banti hai Doosri quantity ka matlab hai us key ke liye 64 bytes ka token state Lesson assumption: 200000 ko 64 se multiply karke 12800000 milta hai. Result 12800000 limiter state ke bytes hai. Program yahi 12800000 print karta hai. Yeh PhonePe ka traffic nahi hai. Aap unit likhe bina 12800000 ko logo ki sankhya mat bana dena. Throughput ek rate hai, headcount nahi.

### 2.1 Paper pe hisaab

:::steps
title: Paper pe hisaab
subtitle: Jaise PhonePe aur Paper pe hisaab
nodes: Writes | Each | Rate
captions: 200000 | 64 | 12800000
pill: ok | focus
step: 1. First | Pehli quantity 200000 hai, kyunki yahi lesson ki shuruaat hai. | focus: 0
step: 2. Second | Doosri quantity 64 hai, isliye isi se multiply ya divide hota hai. | focus: 1
step: 3. Result | Result 12800000 hai, matlab limiter state ke bytes. | focus: 2
:::

Paper pe teen lines likho. 200000 ko 64 se multiply karke 12800000 milta hai. 200000 active keys aur har key pe 64 bytes state, isliye 12800000 bytes. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. PhonePe ke andar ki monitoring file se copy nahi hui.

Agar pehli quantity 400000 ho jaaye aur doosri 64 rahe, to naya result 25600000 hai. Purana 12800000 yaad rakhna bekaar hai jab assumption badle. Isliye aap formula yaad rakho, output ko ratta mat banao. Peak alag assumption hogi. Is lesson mein diya hua number average jaisa seedha hisaab hai, peak ko chupke se 12800000 ke andar mat gino.

### 2.2 Program se check

:::steps
title: Program se check
subtitle: Jaise PhonePe aur Program se check
nodes: Source | Run | Match
captions: fixed ints | java | 12800000
pill: ok | focus
step: 1. Source | Numbers source mein fixed hain, isliye har run same hai. | focus: 0
step: 2. Run | Program scanner nahi chalata, kyunki input se output badalta nahi chahiye. | focus: 1
step: 3. Match | Stdout 12800000 hai, use paper se milao. | focus: 2
:::

Program tabhi trust ke layak hai jab aapne pehle paper pe wahi number nikal liya ho. 200000 active keys aur har key pe 64 bytes state, isliye 12800000 bytes. Output 12800000 ek checkpoint hai, naya revelation nahi. Agar aap program ko pehle chala kar number yaad karte ho, aap agle assumption pe atak jaoge. Comment padho. Wahan lesson assumption likha hai. PhonePe ka naam comment mein claim ki tarah nahi hai.

Doosra program, BucketRefill.java, estimation ka substitute nahi hai. Woh deep dive ka number 7 3 nikalta hai. Dono outputs ko ek dusre se add mat karna jab tak units same na hon. 12800000 aur 7 3 alag sawal hain. Isliye estimation section mein sirf pehla program baithta hai. Doosra baad mein aayega, jab aap mechanism samjha chuke ho.

Yeh program ek check jo ek API call ko allow ya reject karta hai ke estimation ka ek hisaab chalata hai. Lesson assumption yeh hai: 200000 active keys aur har key pe 64 bytes state, isliye 12800000 bytes. Output 12800000 hai. Yeh PhonePe ka private QPS ya storage number nahi hai, kyunki numbers source mein fixed hain taaki aap paper se match kar sako. Scanner nahi hai. Unit ko aap sentence mein wapas lagate ho, program sirf integer ya integers print karta hai.

```java LimitStateBytes.java run
public class LimitStateBytes {
    public static void main(String[] args) {
        // lesson assumption: 200000 active keys and 64 bytes of counter state each
        long bytes = 200000L * 64;
        System.out.println(bytes);
    }
}
```

**Expected output**

```output
12800000
```

## 3. API

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: API
subtitle: Jaise PhonePe client ko dikhne wale paths dikhaye
nodes: Create | Read | Code
captions: write | read | status
pill: ok | focus
step: 1. Create | Create wala call write hai: ek active limiter key, jo user aur route se banti hai | focus: 0
step: 2. Read | Read wala call woh hai jiska rate 12800000 hai, kyunki reads zyada hain. | focus: 1
step: 3. Code | Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake. | focus: 2
:::

API resources ke naam se banti hai, verbs ke path se nahi. Is case ki do calls yeh hain. POST /limits/check user aur route leta hai aur allowed plus remaining wapas karta hai. Status code batata hai client agla kya kare. 400 ka matlab user ya route missing hai. 429 ka matlab bucket ne call reject kar di. Path mein secret mat daalo, kyunki logs URL ko rakh lete hain. Yeh PhonePe ka asli public API document nahi hai. Yeh lesson ka chhota contract hai, isliye do calls kaafi hain.

### 3.1 Do resources

:::steps
title: Do resources
subtitle: Jaise PhonePe aur Do resources
nodes: Create | Read | Code
captions: write | read | status
pill: ok | focus
step: 1. Create | Create wala call write hai: ek active limiter key, jo user aur route se banti hai | focus: 0
step: 2. Read | Read wala call woh hai jiska rate 12800000 hai, kyunki reads zyada hain. | focus: 1
step: 3. Code | Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake. | focus: 2
:::

Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. POST /limits/check user aur route leta hai aur allowed plus remaining wapas karta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.

Response mein wahi fields hon jo client ko agle step ke liye chahiye, poori row nahi. Client ko allowed aur remaining chahiye, poori bucket history nahi. Extra fields chipkaane se aap internal column ko public bana dete ho, aur baad mein use hata nahi paate. Pagination ya cursor tab chahiye jab list lambi ho. Is case mein is lesson mein purane checks ki list nahi hai, isliye cursor scope se bahar hai. Yeh sab lesson contract hai. PhonePe ke production JSON ka shape guess mat karo.

### 3.2 Galat input aur missing row

:::steps
title: Galat input aur missing row
subtitle: Jaise PhonePe aur Galat input aur missing row
nodes: 400 | 404 | Client
captions: bad input | missing | next step
pill: ok | focus
step: 1. 400 | 400 tab hai jab input hi galat ho. User id ya route ka naam missing hai. | focus: 0
step: 2. 404 | 404 tab hai jab resource na mile. Us route ki limiter config nahi hai. | focus: 1
step: 3. Client | Client ko message se pata chalna chahiye ki retry kare ya input badle, kyunki code akela adhoora hota hai. | focus: 2
:::

400 aur 404 ko ek 'error' mein mat milaao. 400 ka matlab user ya route missing hai. 429 ka matlab bucket ne call reject kar di. 400 pe retry bina badle hue input ke bekaar hai. 404 pe retry tab tak bekaar hai jab tak koi create na ho. 500 tab hai jab server khud toot jaaye. Use 400 mat banao, kyunki client apna input theek karke 500 ko nahi hara payega. Is lesson mein hum 500 ko count nahi kar rahe. Hum client ki galtiyon ko alag rakh rahe hain.

Body mein ek short code aur ek sentence rakho jo next action bole. User id ya route ka naam missing hai. Us route ki limiter config nahi hai. Stack trace client ko mat do. Stack trace aapka internal path bataati hai aur user ko agla step nahi batati. Idempotency, matlab same request dobara karne se kaam do baar na ho, API ka alag rule hai. Yahan use tab mention karo jab write retry ho sakti hai. Is case mein write retry ka risk yeh hai: rejected call turant retry karoge to tokens refill hone tak phir reject hogi.

## 4. Data model

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Data model
subtitle: Jaise PhonePe row aur uski key dikhaye
nodes: Table | Fields | Call
captions: name | columns | who reads
pill: ok | focus
step: 1. Table | Table ka kaam yeh hai: Ek row mein key, token count, aur last refill time hai. | focus: 0
step: 2. Fields | Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai. | focus: 1
step: 3. Call | Har field ke saamne yeh socho ki kaun sa API call use karega. | focus: 2
:::

Data model woh rows hain jinpe API ke dono calls tikte hain. Ek row mein key, token count, aur last refill time hai. Primary key woh column hai jo ek row ko doosri se alag karti hai. Primary key user plus route hai, kyunki wahi bucket dhoondhna hai. Bina key ke aap do rows ko ek maan loge ya ek row ko do. Yeh PhonePe ka schema dump nahi hai. Yeh lesson ki kam se kam table hai, isliye extra columns tabhi jodna jab koi call unhe padhti ho.

### 4.1 Kaun si row

:::steps
title: Kaun si row
subtitle: Jaise PhonePe aur Kaun si row
nodes: Table | Fields | Call
captions: name | columns | who reads
pill: ok | focus
step: 1. Table | Table ka kaam yeh hai: Ek row mein key, token count, aur last refill time hai. | focus: 0
step: 2. Fields | Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai. | focus: 1
step: 3. Call | Har field ke saamne yeh socho ki kaun sa API call use karega. | focus: 2
:::

Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. Ek row mein key, token count, aur last refill time hai. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. last refill time se pata chalta hai kitne seconds ke tokens jodne hain. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.

Ek row mein do alag facts mat ghusaao agar unki life alag hai. Live token count aur reject ka audit log alag life rakhte hain. Alag life ka matlab hai ek fact update hota hai aur doosra nahi. Unhe ek row mein rakhoge to lock aur stale data ek saath aayenge. Is lesson mein hum ek primary table pe rukte hain taaki picture chhoti rahe. Doosri table ka naam tab lo jab pehli row ke andar list ghusne lage.

### 4.2 Key aur lookup

:::steps
title: Key aur lookup
subtitle: Jaise PhonePe aur Key aur lookup
nodes: Key | Lookup | Miss
captions: unique | read path | 404
pill: ok | focus
step: 1. Key | Key yeh hai: Primary key user plus route hai, kyunki wahi bucket dhoondhna hai. | focus: 0
step: 2. Lookup | Read call isi key se row maangti hai, isliye index bhi isi pe socho. | focus: 1
step: 3. Miss | Key na mile to 404 hai, khaali row nahi. | focus: 2
:::

Key choose karte waqt yeh poochho ki read path ke paas woh value hai ya nahi. Primary key user plus route hai, kyunki wahi bucket dhoondhna hai. Agar client ke paas sirf doosra identifier hai, to ya to aap doosra index banate ho ya API ko pehli key wapas deni padti hai. Random key aur sequential key ka farak deep dive mein hai jab order ya guessability matter kare. Yahan itna hai ki key unique honi chahiye. Duplicate key pe insert fail hona chahiye, chup chaap doosri row nahi.

Lookup ko poori table scan mat banana. 12800000 limiter state ke bytes pe scan mahanga hai, kyunki har read saari rows ko chhuta hai. Key pe index se aap seedha row pe pahunchte ho. Yeh SQL course wala idea hai, yahan sirf itna yaad dilana hai. Agar aap key galat choose karte ho, index bhi galat column pe lag jaayega aur read path slow ho jayega. Isliye key aur sabse common read ek hi hone chahiye.

## 5. High-level design

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: High-level design
subtitle: Jaise PhonePe teen boxes ka rasta dikhaye
nodes: Client | Service | Store
captions: calls | decides | remembers
pill: ok | focus
step: 1. Client | Ek client ek second mein API ko baar baar call kar raha hai. client hai. | focus: 0
step: 2. Service | Service rule lagati hai, jaise validation aur key banana. | focus: 1
step: 3. Store | Store yaad rakhta hai. Teen boxes hain: API, shared counter store, aur check ke andar bucket rule. | focus: 2
:::

High-level design teen boxes mein fit hona chahiye, warna aap detail mein kho jaoge. Teen boxes hain: API, shared counter store, aur check ke andar bucket rule. Write path: key padho, beete seconds ke tokens jodo, cap lagao, aur ek bache to ek kharch karo. Read path usi data ko key se padhta hai, aur agar cache box hai to pehle cache. Boxes ke beech ek hi line se yeh mat kaho ki 'phir magic hota hai'. 12800000 limiter state ke bytes read path pe hain, writes 200000 per second. Yeh PhonePe ka architecture diagram nahi hai.

### 5.1 Teen boxes

:::steps
title: Teen boxes
subtitle: Jaise PhonePe aur Teen boxes
nodes: Client | Service | Store
captions: calls | decides | remembers
pill: ok | focus
step: 1. Client | Ek client ek second mein API ko baar baar call kar raha hai. client hai. | focus: 0
step: 2. Service | Service rule lagati hai, jaise validation aur key banana. | focus: 1
step: 3. Store | Store yaad rakhta hai. Teen boxes hain: API, shared counter store, aur check ke andar bucket rule. | focus: 2
:::

Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: API, shared counter store, aur check ke andar bucket rule. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 12800000 hai aur writes 200000 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.

Failure bhi box ke saath bolo. Store down ho to writes rukte hain. Service down ho to client ko 500 milta hai, 400 nahi. Cache down ho to read store pe ja sakta hai, slow hoke, agar aapne aisa likha ho. Agar shared store down ho, yeh lesson fail closed karta hai aur call reject karta hai. Is line ke bina aapne sirf happy path draw kiya hai. Interviewer agla sawal wahi poochhta hai.

### 5.2 Write aur read ka rasta

:::steps
title: Write aur read ka rasta
subtitle: Jaise PhonePe aur Write aur read ka rasta
nodes: Write | Store | Read
captions: create | row | fetch
pill: ok | focus
step: 1. Write | Write path: key padho, beete seconds ke tokens jodo, cap lagao, aur ek bache to ek kharch karo. | focus: 0
step: 2. Store | Store tabhi commit maano jab key unique ho, kyunki duplicate chup jaata hai. | focus: 1
step: 3. Read | Read path key se aata hai aur 12800000 limiter state ke bytes yahin se guzarte hain. | focus: 2
:::

Write path ko numbered steps mein bolo. key padho, beete seconds ke tokens jodo, cap lagao, aur ek bache to ek kharch karo. Beech mein validation User id ya route ka naam missing hai. pe rukni chahiye, store tak mat jaane do. Read path ulta hai: key lo, row nikaalo, na mile to Us route ki limiter config nahi hai. Dono paths ko ek diagram mein alag arrows se dikhao. Ek hi arrow se aap create aur redirect ko mix kar doge.

Read path ko write path jitna bhaari mat banao. Reads 64 guna zyada hain is assumption mein, isliye unka rasta chhota hona chahiye. Agar har read pe aap doosri service se permission poochhte ho, aapne 12800000 extra calls bana di. Token decide karne ke liye payment service ko mat bulana. Permission ya extra lookup tabhi rakho jab bina uske galat result user tak pahunchta ho. Warna use write path pe ek baar karo aur row mein result rakh do.

## 6. Deep dive

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Deep dive
subtitle: Jaise PhonePe kharch se pehle tokens refill hote hue dikhaye
nodes: Input | Rule | Risk
captions: given | step | break
pill: ok | focus
step: 1. Input | Input lesson numbers hain, PhonePe ka live feed nahi. | focus: 0
step: 2. Rule | Rule yeh hai: tokens min(10, 4 + 2 * 3) ban te hain, phir allowed min(tokens, 7) hai aur left tokens minus allowed hai. | focus: 1
step: 3. Risk | Risk yeh hai: Agar counter sirf ek process mein ho, wahi user doosri machines pe limit paar kar jaata hai. | focus: 2
:::

Deep dive us ek jagah pe rukta hai jahan design toot sakta hai. Mushkil hissa beete time ke tokens ko cap ke bina paar kiye jodna hai, phir sirf bache hue kharch karna. Program is hisse ka number 7 3 nikalta hai. 4 tokens se shuru karo, 3 second tak 2 per second jodo, cap 10 hai, 7 kharch karo, 3 bachenge. Baaki boxes ko yahan dobara mat draw karo. Interviewer ne high-level maan liya. Ab woh yeh dekhna chahta hai ki aap ek mechanism ko steps mein chala sakte ho. Yeh PhonePe ka internal algorithm claim nahi hai.

### 6.1 Woh ek mechanism

:::steps
title: Woh ek mechanism
subtitle: Jaise PhonePe aur Woh ek mechanism
nodes: Input | Rule | Risk
captions: given | step | break
pill: ok | focus
step: 1. Input | Input lesson numbers hain, PhonePe ka live feed nahi. | focus: 0
step: 2. Rule | Rule yeh hai: tokens min(10, 4 + 2 * 3) ban te hain, phir allowed min(tokens, 7) hai aur left tokens minus allowed hai. | focus: 1
step: 3. Risk | Risk yeh hai: Agar counter sirf ek process mein ho, wahi user doosri machines pe limit paar kar jaata hai. | focus: 2
:::

Mushkil hissa beete time ke tokens ko cap ke bina paar kiye jodna hai, phir sirf bache hue kharch karna. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 7 3. tokens min(10, 4 + 2 * 3) ban te hain, phir allowed min(tokens, 7) hai aur left tokens minus allowed hai. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.

Risk ko number se jodo. Agar counter sirf ek process mein ho, wahi user doosri machines pe limit paar kar jaata hai. Agar yeh risk rare hai, bolo kitni rare, lesson assumption ke hisaab se, na ki 'kabhi kabhi'. Agar aap risk ko chhupa kar sirf happy number 7 3 dikhate ho, interviewer edge poochhega aur aapke paas line nahi hogi. Edge ko abhi likh lo, practice mein bhi yahi aayega.

### 6.2 Number check

:::steps
title: Number check
subtitle: Jaise PhonePe aur Number check
nodes: Paper | Program | 7 3
captions: by hand | java | stdout
pill: ok | focus
step: 1. Paper | Paper pe 4 tokens se shuru karo, 3 second tak 2 per second jodo, cap 10 hai, 7 kharch karo, 3 bachenge. | focus: 0
step: 2. Program | BucketRefill.java wahi rule chalata hai, concept-model tabhi jab comment mein likha ho. | focus: 1
step: 3. 7 3 | Output 7 3 se match karo, kyunki yahi checkpoint hai. | focus: 2
:::

4 tokens se shuru karo, 3 second tak 2 per second jodo, cap 10 hai, 7 kharch karo, 3 bachenge. Is walk ko program se pehle likho. Output 7 3 tabhi meaningful hai jab aap bata sako kaun si line ne use banaya. Agar code mein loop hai, loop ki ek iteration paper pe likho, saari nahi, jab tak pattern na dikhe. Phir poora output milao. Yeh PhonePe ke production metric ka screenshot nahi hai.

Agar output match na ho, assumption check karo, phir operator. Off-by-one aksar tab aata hai jab aap remainder ko ignore karte ho ya boundary ko inclusive galat maan lete ho. Agar elapsed time 0 ho, start 4 rehta hai, allowed 4 hai, aur spend 7 pe left 0 hai. Program ko tab tak edit mat karo jab tak paper wahi galat number na de. Warna aap code ko answer key bana rahe ho.

Yeh doosra program deep dive ka number nikalta hai: 4 tokens se shuru karo, 3 second tak 2 per second jodo, cap 10 hai, 7 kharch karo, 3 bachenge. Output 7 3 hai. Yeh bhi lesson assumption hai, PhonePe ka measured production counter nahi. Pehle paper pe wahi steps chalao, phir stdout se milao. Code ek hi public class hai, comment ke saath, aur khud khatam ho jaata hai.

```java BucketRefill.java run
public class BucketRefill {
    public static void main(String[] args) {
        // tokens refill, then each allowed check spends one, up to the cap
        int capacity = 10;
        int tokens = 4;
        int refillPerSec = 2;
        int elapsed = 3;
        int spend = 7;
        tokens = Math.min(capacity, tokens + refillPerSec * elapsed);
        int allowed = Math.min(tokens, spend);
        int left = tokens - allowed;
        System.out.println(allowed + " " + left);
    }
}
```

**Expected output**

```output
7 3
```

## 7. Trade-offs

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Trade-offs
subtitle: Jaise PhonePe ek choice aur uski keemat dikhaye
nodes: Choice | Gain | Number
captions: pick | good | lesson
pill: ok | focus
step: 1. Choice | Choice yeh hai: har machine us user aur route ke same bache tokens dekhti hai | focus: 0
step: 2. Gain | Gain ko user ke kaam se jodo, box ke naam se nahi. | focus: 1
step: 3. Number | Number 12800000 limiter state ke bytes is gain ko justify karta hai ya nahi, yeh bolo. | focus: 2
:::

Trade-off ka matlab hai aap ek achhai ke saath ek nuksan maan ke chalte ho. Shared store machines ke beech ek bucket sahi rakhta hai. Local map tez hai aur load pe galat. Dono taraf ko bina cost ke 'best' mat kaho. Interviewer cost poochhega. Is lesson ke numbers, 200000 writes aur 12800000 limiter state ke bytes, batate hain kaun si taraf mehengi hai. Yeh PhonePe ki internal policy nahi hai. Aap assumption ke saath choice bolte ho, isliye kal assumption badle to choice bhi badal sakti hai.

### 7.1 Jo milta hai

:::steps
title: Jo milta hai
subtitle: Jaise PhonePe aur Jo milta hai
nodes: Choice | Gain | Number
captions: pick | good | lesson
pill: ok | focus
step: 1. Choice | Choice yeh hai: har machine us user aur route ke same bache tokens dekhti hai | focus: 0
step: 2. Gain | Gain ko user ke kaam se jodo, box ke naam se nahi. | focus: 1
step: 3. Number | Number 12800000 limiter state ke bytes is gain ko justify karta hai ya nahi, yeh bolo. | focus: 2
:::

har machine us user aur route ke same bache tokens dekhti hai Yeh gain tab dikhta hai jab Allowed call ke baad kitne tokens bache, woh wapas do. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 12800000 ya 7 3 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. PhonePe ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.

Gain ko ek sentence mein bolo, phir cost ka intezaar karo. Lambi list of benefits se aap cost chhupaate ho. har machine us user aur route ke same bache tokens dekhti hai Itna kaafi hai. Agla subsection nuksan batata hai. Dono ko ek saath yaad rakho, warna aap ek taraf ke lawyer ban jaate ho.

### 7.2 Jo dena padta hai

:::steps
title: Jo dena padta hai
subtitle: Jaise PhonePe aur Jo dena padta hai
nodes: Cost | When | Switch
captions: loss | assumption | other side
pill: ok | focus
step: 1. Cost | Cost yeh hai: har check shared store pe read aur write karta hai, isliye limiter khud hot row ban sakta hai | focus: 0
step: 2. When | Yeh cost tab badhti hai jab lesson assumption ka ratio badle. | focus: 1
step: 3. Switch | Doosri taraf tab lo jab shared store ki latency us API se badi ho jaaye jise aap bacha rahe ho, isliye yahi focus hai. | focus: 2
:::

har check shared store pe read aur write karta hai, isliye limiter khud hot row ban sakta hai Is cost ko chhota dikhane ke liye 12800000 ko mat badlo. Agar cost user ko galat result dikhati hai, to woh latency se bhi badi ho sakti hai. Agar counter sirf ek process mein ho, wahi user doosri machines pe limit paar kar jaata hai. Bolo kaun sa user is cost ko mehsoos karta hai: Ek client ek second mein API ko baar baar call kar raha hai. Agar koi user mehsoos nahi karta, shayad cost galat choose hui hai aur aap infrastructure ki inconvenience ko product ka nuksan bana rahe ho.

Switch ka rule pehle se likho. shared store ki latency us API se badi ho jaaye jise aap bacha rahe ho Bina rule ke aap hamesha pehli choice pe atke rahoge, chahe 64 badal kar 1 ho jaaye. Interview ka aakhri line yeh ho: assumption, choice, cost, aur woh number jispe aap switch karoge. Phir ruko. PhonePe ka roadmap invent mat karo.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The three jobs are the functional scope for this rate limiter lesson. | Teen kaam is Rate Limiter lesson ka functional scope hain.
line: The lesson assumption says multiply 200000 by 64 to get 12800000. | Lesson assumption yeh hai ki 200000 ko 64 se multiply karke 12800000 milta hai.
line: Latency is the wait for one request. Throughput is how many finish per second. | Latency ek request ka wait hai. Throughput ek second mein kitne finish hote hain.
line: The deep-dive check prints 7 3. | Deep dive ka check 7 3 print karta hai.
line: I will say the gain and the cost before I call either side best. | Main kisi side ko best kehne se pehle gain aur cost dono bolunga, kyunki bina cost ke choice adhuri hai.
line: These figures are a lesson assumption, not a private PhonePe measurement. | Yeh figures lesson assumption hain, PhonePe ka private measurement nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Requirements.** Functional list ko verb se likho, box se nahi. Ek user aur ek route check karo aur bolo call allowed hai ya nahi. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Allowed call ke baad kitne tokens bache, woh wapas do. Jab bucket mein token na bache, call reject karo. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh PhonePe ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.
- **2. Estimation.** Paper pe teen lines likho. 200000 ko 64 se multiply karke 12800000 milta hai. 200000 active keys aur har key pe 64 bytes state, isliye 12800000 bytes. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. PhonePe ke andar ki monitoring file se copy nahi hui.
- **3. API.** Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. POST /limits/check user aur route leta hai aur allowed plus remaining wapas karta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.
- **4. Data model.** Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. Ek row mein key, token count, aur last refill time hai. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. last refill time se pata chalta hai kitne seconds ke tokens jodne hain. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.
- **5. High-level design.** Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: API, shared counter store, aur check ke andar bucket rule. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 12800000 hai aur writes 200000 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.
- **6. Deep dive.** Mushkil hissa beete time ke tokens ko cap ke bina paar kiye jodna hai, phir sirf bache hue kharch karna. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 7 3. tokens min(10, 4 + 2 * 3) ban te hain, phir allowed min(tokens, 7) hai aur left tokens minus allowed hai. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.
- **7. Trade-offs.** har machine us user aur route ke same bache tokens dekhti hai Yeh gain tab dikhta hai jab Allowed call ke baad kitne tokens bache, woh wapas do. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 12800000 ya 7 3 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. PhonePe ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.

## Practice Questions

1. Lesson assumption ka result kya hai? Pehli quantity 200000 hai, doosri 64.

:::answer
**Jawab:** Paper pe 200000 ko 64 se multiply karke 12800000 milta hai. Unit limiter state ke bytes hai.

1. Pehli quantity 200000 hai.
2. Doosri quantity 64 hai.
3. Hisaab: 200000 ko 64 se multiply karke 12800000 milta hai.
4. Yeh limiter state ke bytes hai, users nahi.

**Edges:** Agar pehli quantity 400000 ho jaaye aur doosri 64 rahe, to naya result 25600000 hai.
:::

2. Deep dive program BucketRefill.java kya print karta hai, aur woh number kis rule se aata hai?

:::answer
**Jawab:** Output 7 3 hai. Rule ko paper pe ek line mein likho.

1. Input: capacity 10, start 4, refill 2, elapsed 3, spend 7
2. Rule: tokens min(10, 4 + 2 * 3) ban te hain, phir allowed min(tokens, 7) hai aur left tokens minus allowed hai.
3. Paper ka result 7 3 hona chahiye.
4. Program se milao, program ko pehle answer mat banao.

**Edges:** Agar elapsed time 0 ho, start 4 rehta hai, allowed 4 hai, aur spend 7 pe left 0 hai.
:::

3. Agar pehli quantity 200000 rahe aur doosri quantity 1 ho jaaye, naya result kya hai?

:::answer
**Jawab:** Doosri quantity badli, isliye operator dubara lagao.

1. Pehli quantity ab bhi 200000 hai.
2. Doosri quantity ab 1 hai.
3. Multiply ho to 200000 times 1 = 200000. Divide ho to 200000 / 1 = 200000.
4. Purana 12800000 tabhi sahi rehta hai jab woh 200000 ke barabar ho.

**Edges:** Peak ko is naye rate mein mat jodna. Peak alag assumption hai.
:::

4. Client galat input bhejta hai. Kaun sa status, aur retry ka kya matlab hai?

:::answer
**Jawab:** Galat input 400 hai. Same input ka retry bekaar hai.

1. User id ya route ka naam missing hai.
2. Status 400 hai.
3. Same body se retry result nahi badlega.
4. Client ko input badalna hai.

**Edges:** Agar row missing ho to 400 nahi, 404. Us route ki limiter config nahi hai.
:::

5. Read path kis key se row dhoondhta hai?

:::answer
**Jawab:** Woh key jo client ke paas hoti hai aur unique hoti hai.

1. Primary key user plus route hai, kyunki wahi bucket dhoondhna hai.
2. Create call yeh key likhti ya wapas karti hai.
3. Read call isi se lookup karti hai.
4. Duplicate key insert fail hona chahiye.

**Edges:** Agar client ke paas yeh key nahi hai, to ya index doosre column pe chahiye ya API key wapas kare.
:::

6. Aap pehli choice kab chhodoge?

:::answer
**Jawab:** Switch rule ko assumption ke number se jodo.

1. Abhi choice: har machine us user aur route ke same bache tokens dekhti hai
2. Cost: har check shared store pe read aur write karta hai, isliye limiter khud hot row ban sakta hai
3. Switch jab shared store ki latency us API se badi ho jaaye jise aap bacha rahe ho
4. Tab tak 200000 aur 12800000 wali assumption pe pehli choice rakho.

**Edges:** Agar 64 badal kar 1 ho jaaye, switch rule dobara padho. Purana decision automatic nahi rehta.
:::

## Assignment

Apni copy mein pehli quantity ko 400000 kar do aur doosri quantity 64 same rakho. Naya result paper pe nikalo, phir estimation program ke numbers badal kar output milao. Deep dive program ko mat chhedo. Neeche ek line likho ki naya result bhi lesson assumption hai, PhonePe ka traffic nahi, aur switch rule (shared store ki latency us API se badi ho jaaye jise aap bacha rahe ho) is naye result pe phir se padhna hai.

## Q&A

:::qa
Rate Limiter ke functional requirements kya hain?
---
Teen kaam hain. Ek user aur ek route check karo aur bolo call allowed hai ya nahi. Allowed call ke baad kitne tokens bache, woh wapas do. Jab bucket mein token na bache, call reject karo. Inhe user ke result se check karo, box ke naam se nahi.

Agar pehla kaam chal jaaye aur doosra galat result de, design fail hai. Scalable hona functional requirement nahi hai, kyunki woh load ki baat hai. Yeh PhonePe ki private feature list nahi hai.
:::

:::qa
Lesson assumption ka read rate kaise nikalte ho?
---
Hisaab yeh hai: 200000 ko 64 se multiply karke 12800000 milta hai. Unit limiter state ke bytes hai. Pehli quantity ka matlab ek active limiter key, jo user aur route se banti hai Program 12800000 print karta hai, paper ke baad.

Yeh PhonePe ka QPS nahi hai. Peak is number ke andar chhupa hua nahi hai. Assumption badlo to operator dubara lagao, purana 12800000 mat bolna jaise woh ab bhi sach ho. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.
:::

:::qa
Client galat input bheje to kya karte ho?
---
400 do. User id ya route ka naam missing hai. Same input se retry bekaar hai, client ko input badalna hai. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.

404 alag hai. Us route ki limiter config nahi hai. 500 ko 400 mat banao. Stack trace client ko mat do. Yeh lesson contract hai, PhonePe ka asli error catalog nahi. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.
:::

:::qa
Primary key kya hai aur kyun?
---
Primary key user plus route hai, kyunki wahi bucket dhoondhna hai. Read path isi se row dhoondhta hai, isliye key aur common read ek hi hone chahiye. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.

Duplicate key pe insert fail hona chahiye. Full table scan 12800000 limiter state ke bytes pe mahanga hai. Yeh PhonePe ka schema nahi hai. Extra column tabhi jodo jab koi call use padhe.
:::

:::qa
Deep dive mein aap kya chalate ho?
---
Mushkil hissa beete time ke tokens ko cap ke bina paar kiye jodna hai, phir sirf bache hue kharch karna. Program ka output 7 3 hai. tokens min(10, 4 + 2 * 3) ban te hain, phir allowed min(tokens, 7) hai aur left tokens minus allowed hai.

Agar counter sirf ek process mein ho, wahi user doosri machines pe limit paar kar jaata hai. Yahan naya box mat kholo. Ek mechanism ko paper pe chalao, phir program se milao. Yeh PhonePe ka internal algorithm nahi hai.
:::

:::qa
Trade-off kya hai?
---
Shared store machines ke beech ek bucket sahi rakhta hai. Local map tez hai aur load pe galat. Gain: har machine us user aur route ke same bache tokens dekhti hai Cost: har check shared store pe read aur write karta hai, isliye limiter khud hot row ban sakta hai

Switch jab shared store ki latency us API se badi ho jaaye jise aap bacha rahe ho Assumption 200000 writes aur 12800000 limiter state ke bytes hai. Yeh PhonePe ki policy nahi hai. Cost ko chhota dikhane ke liye number mat badlo.
:::

