---
title: Autocomplete
slug: autocomplete
section: system-design-cases
description: "Autocomplete typed prefix se catalog phrases dhundhta hai, kyunki poori query likhne se pehle suggestions chahiye. Is lesson mein shoe, shirt, shop, bag mein se sh teen phrases pakadta hai."
tags: [autocomplete, system-design, case-study]
---

## Introduction

Is chapter mein aap woh system design karte ho jisme ek chhote catalog se prefix suggestions, us tarah jaise ek chhota interview hota hai. Ek insaan ne search mein letters sh type kiye hain. Teen functional kaam yeh hain. Ek prefix query accept karo. Woh phrases wapas do jo us prefix se shuru hon. List ko top scores pe cap karo, yahan paanch slots. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein finish hone wale kaam ka count hai. Shard ka matlab data ka ek tukda hai, replica ka matlab us data ki copy hai, aur idempotency ka matlab hai ki same request dobara aaye to kaam do baar na ho. In sab ko is case mein tab use karenge jab woh is design ka hissa hon. Yeh Flipkart ka andar ka system nahi hai.

Numbers lesson assumption hain. 2000 ko 5 se multiply karke 10000 milta hai. Unit suggestion slots per second hai. Pehli quantity ka matlab hai ek prefix query Doosri ka matlab hai us query ke liye paanch suggestion slots Deep dive ka alag number 3 hai. shoe, shirt, aur shop sh se shuru hote hain. bag nahi. Match count 3 hai. Inhe Flipkart ke private traffic se mat jodo. Aap inhe paper pe nikal sakte ho, aur program checkpoint hai. Saat sections ka order fix hai: requirements, estimation, API, data model, high-level design, deep dive, trade-offs.

## 1. Requirements

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Requirements
subtitle: Jaise Flipkart prefix sh catalog phrases se milte hue dikhaye
nodes: Person | Job | Done
captions: who | action | result
pill: ok | focus
step: 1. Person | Ek insaan ne search mein letters sh type kiye hain., isliye design unke kaam se shuru hota hai. | focus: 0
step: 2. Job | Teen kaam likhe hain, kyunki scope ek se zyada hai. | focus: 1
step: 3. Done | Kaam tab done hai jab result sahi ho, sirf 200 status se nahi. | focus: 2
:::

Requirements do hisse mein bat'te hain, aur pehla hissa functional hai, matlab user kaun sa kaam khatam kar sake. Is ek chhote catalog se prefix suggestions mein teen kaam hain. Ek prefix query accept karo. Woh phrases wapas do jo us prefix se shuru hon. List ko top scores pe cap karo, yahan paanch slots. Agar pehla kaam pass ho jaaye aur doosra galat result de, to product toota hua hai, chahe machines up hon. Doosra hissa non-functional hai: kitni der, kitna load, aur kaun si galti bardasht nahi. Suggestions tab dikhne chahiye jab insaan abhi type kar raha ho. Yeh Flipkart ki private requirement list nahi hai. Yeh lesson ka scope hai, isliye aap isi scope ke bahar microservices ka naam abhi nahi jodte.

### 1.1 Functional kaam

:::steps
title: Functional kaam
subtitle: Jaise Flipkart aur Functional kaam
nodes: Person | Job | Done
captions: who | action | result
pill: ok | focus
step: 1. Person | Ek insaan ne search mein letters sh type kiye hain., isliye design unke kaam se shuru hota hai. | focus: 0
step: 2. Job | Teen kaam likhe hain, kyunki scope ek se zyada hai. | focus: 1
step: 3. Done | Kaam tab done hai jab result sahi ho, sirf 200 status se nahi. | focus: 2
:::

Functional list ko verb se likho, box se nahi. Ek prefix query accept karo. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Woh phrases wapas do jo us prefix se shuru hon. List ko top scores pe cap karo, yahan paanch slots. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh Flipkart ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.

Ek galat functional jawab yeh hai ki 'system scalable ho'. Woh non-functional line hai, kaam nahi. Kaam woh hai jo aap demo kar sako: phrases shoe, shirt, shop, aur bag prefix sh pe 3 matches deti hain. Demo ke bina requirement ek wish hai. Isliye aap example input aur example output bhi soch ke rakhte ho, chahe API section mein likho. Agar demo galat output dikhaye, aap aur servers add karke use theek nahi kar sakte. Pehle sahi result, phir load.

### 1.2 Non-functional seema

:::steps
title: Non-functional seema
subtitle: Jaise Flipkart aur Non-functional seema
nodes: Wait | Rate | Miss
captions: latency | throughput | failure
pill: ok | focus
step: 1. Wait | Latency ek request ka wait hai, is lesson mein use hum feel ke naam se nahi chhodte. | focus: 0
step: 2. Rate | Throughput ek second mein finish hone wala kaam hai, yahan suggestion slots per second. | focus: 1
step: 3. Miss | Jo galti bardasht nahi, woh yeh hai: aisi phrase wapas karna jo typed prefix se shuru na hoti ho. | focus: 2
:::

Non-functional lines ko number chahiye, warna woh slogan hain. Suggestions tab dikhne chahiye jab insaan abhi type kar raha ho. Yeh lesson har second 2000 queries mein se har ek ke 5 slots deta hai. aisi phrase wapas karna jo typed prefix se shuru na hoti ho. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein kitne kaam finish hote hain. In dono ko ek word 'fast' mein mat ghulao. Flipkart ka private SLA yahan nahi hai. Jo number hai woh agle section ki lesson assumption se aayega, isliye yahan aap unit ka naam lete ho aur wahan aap multiply karte ho.

Ek aur non-functional point availability ka hai, lekin use CAP chapter ke bina adhoora mat chhodo agar aap partition ki baat karte ho. Is case mein itna kaafi hai ki Yeh lesson har second 2000 queries mein se har ek ke 5 slots deta hai. Aap percent uptime invent karke Flipkart ka mat banao. Bolo 'lesson assumption' aur woh condition jisme aap fail karna accept karte ho. Fail-open aur fail-closed ka farak deep dive ya trade-off mein aayega. Yahan sirf yeh likho ki kaun sa galat result user ko nahi dikhana.

## 2. Estimation

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Estimation
subtitle: Jaise Flipkart lesson assumption ka hisaab dikhaye
nodes: Writes | Each | Rate
captions: 2000 | 5 | 10000
pill: ok | focus
step: 1. First | Pehli quantity 2000 hai, kyunki yahi lesson ki shuruaat hai. | focus: 0
step: 2. Second | Doosri quantity 5 hai, isliye isi se multiply ya divide hota hai. | focus: 1
step: 3. Result | Result 10000 hai, matlab suggestion slots per second. | focus: 2
:::

Estimation ka pehla sentence assumption hai, dashboard nahi. Pehli quantity ka matlab hai ek prefix query Doosri quantity ka matlab hai us query ke liye paanch suggestion slots Lesson assumption: 2000 ko 5 se multiply karke 10000 milta hai. Result 10000 suggestion slots per second hai. Program yahi 10000 print karta hai. Yeh Flipkart ka traffic nahi hai. Aap unit likhe bina 10000 ko logo ki sankhya mat bana dena. Throughput ek rate hai, headcount nahi.

### 2.1 Paper pe hisaab

:::steps
title: Paper pe hisaab
subtitle: Jaise Flipkart aur Paper pe hisaab
nodes: Writes | Each | Rate
captions: 2000 | 5 | 10000
pill: ok | focus
step: 1. First | Pehli quantity 2000 hai, kyunki yahi lesson ki shuruaat hai. | focus: 0
step: 2. Second | Doosri quantity 5 hai, isliye isi se multiply ya divide hota hai. | focus: 1
step: 3. Result | Result 10000 hai, matlab suggestion slots per second. | focus: 2
:::

Paper pe teen lines likho. 2000 ko 5 se multiply karke 10000 milta hai. har second 2000 prefix queries aur har ek ke 5 slots, isliye 10000 slots har second. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. Flipkart ke andar ki monitoring file se copy nahi hui.

Agar pehli quantity 4000 ho jaaye aur doosri 5 rahe, to naya result 20000 hai. Purana 10000 yaad rakhna bekaar hai jab assumption badle. Isliye aap formula yaad rakho, output ko ratta mat banao. Peak alag assumption hogi. Is lesson mein diya hua number average jaisa seedha hisaab hai, peak ko chupke se 10000 ke andar mat gino.

### 2.2 Program se check

:::steps
title: Program se check
subtitle: Jaise Flipkart aur Program se check
nodes: Source | Run | Match
captions: fixed ints | java | 10000
pill: ok | focus
step: 1. Source | Numbers source mein fixed hain, isliye har run same hai. | focus: 0
step: 2. Run | Program scanner nahi chalata, kyunki input se output badalta nahi chahiye. | focus: 1
step: 3. Match | Stdout 10000 hai, use paper se milao. | focus: 2
:::

Program tabhi trust ke layak hai jab aapne pehle paper pe wahi number nikal liya ho. har second 2000 prefix queries aur har ek ke 5 slots, isliye 10000 slots har second. Output 10000 ek checkpoint hai, naya revelation nahi. Agar aap program ko pehle chala kar number yaad karte ho, aap agle assumption pe atak jaoge. Comment padho. Wahan lesson assumption likha hai. Flipkart ka naam comment mein claim ki tarah nahi hai.

Doosra program, PrefixMatches.java, estimation ka substitute nahi hai. Woh deep dive ka number 3 nikalta hai. Dono outputs ko ek dusre se add mat karna jab tak units same na hon. 10000 aur 3 alag sawal hain. Isliye estimation section mein sirf pehla program baithta hai. Doosra baad mein aayega, jab aap mechanism samjha chuke ho.

Yeh program ek chhote catalog se prefix suggestions ke estimation ka ek hisaab chalata hai. Lesson assumption yeh hai: har second 2000 prefix queries aur har ek ke 5 slots, isliye 10000 slots har second. Output 10000 hai. Yeh Flipkart ka private QPS ya storage number nahi hai, kyunki numbers source mein fixed hain taaki aap paper se match kar sako. Scanner nahi hai. Unit ko aap sentence mein wapas lagate ho, program sirf integer ya integers print karta hai.

```java SuggestSlots.java run
public class SuggestSlots {
    public static void main(String[] args) {
        // lesson assumption: 2000 prefix queries per second, 5 suggestions each
        System.out.println(2000 * 5);
    }
}
```

**Expected output**

```output
10000
```

## 3. API

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: API
subtitle: Jaise Flipkart client ko dikhne wale paths dikhaye
nodes: Create | Read | Code
captions: write | read | status
pill: ok | focus
step: 1. Create | Create wala call write hai: ek prefix query | focus: 0
step: 2. Read | Read wala call woh hai jiska rate 10000 hai, kyunki reads zyada hain. | focus: 1
step: 3. Code | Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake. | focus: 2
:::

API resources ke naam se banti hai, verbs ke path se nahi. Is case ki do calls yeh hain. GET /suggest?q=sh zyada se zyada paanch phrases deta hai. Status code batata hai client agla kya kare. 400 ka matlab query khaali hai. 404 yahan use nahi hota kyunki khaali match list bhi 200 hai. Path mein secret mat daalo, kyunki logs URL ko rakh lete hain. Yeh Flipkart ka asli public API document nahi hai. Yeh lesson ka chhota contract hai, isliye do calls kaafi hain.

### 3.1 Do resources

:::steps
title: Do resources
subtitle: Jaise Flipkart aur Do resources
nodes: Create | Read | Code
captions: write | read | status
pill: ok | focus
step: 1. Create | Create wala call write hai: ek prefix query | focus: 0
step: 2. Read | Read wala call woh hai jiska rate 10000 hai, kyunki reads zyada hain. | focus: 1
step: 3. Code | Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake. | focus: 2
:::

Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. GET /suggest?q=sh zyada se zyada paanch phrases deta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.

Response mein wahi fields hon jo client ko agle step ke liye chahiye, poori row nahi. Client ko phrase strings chahiye, internal score table nahi. Extra fields chipkaane se aap internal column ko public bana dete ho, aur baad mein use hata nahi paate. Pagination ya cursor tab chahiye jab list lambi ho. Is case mein response paanch pe cap hai, isliye yeh chhoti list hai, paged catalog nahi. Yeh sab lesson contract hai. Flipkart ke production JSON ka shape guess mat karo.

### 3.2 Galat input aur missing row

:::steps
title: Galat input aur missing row
subtitle: Jaise Flipkart aur Galat input aur missing row
nodes: 400 | 404 | Client
captions: bad input | missing | next step
pill: ok | focus
step: 1. 400 | 400 tab hai jab input hi galat ho. Prefix query khaali hai. | focus: 0
step: 2. 404 | 404 tab hai jab resource na mile. Yeh lesson zero matches pe 404 use nahi karta. Khaali list ek successful read hai. | focus: 1
step: 3. Client | Client ko message se pata chalna chahiye ki retry kare ya input badle, kyunki code akela adhoora hota hai. | focus: 2
:::

400 aur 404 ko ek 'error' mein mat milaao. 400 ka matlab query khaali hai. 404 yahan use nahi hota kyunki khaali match list bhi 200 hai. 400 pe retry bina badle hue input ke bekaar hai. 404 pe retry tab tak bekaar hai jab tak koi create na ho. 500 tab hai jab server khud toot jaaye. Use 400 mat banao, kyunki client apna input theek karke 500 ko nahi hara payega. Is lesson mein hum 500 ko count nahi kar rahe. Hum client ki galtiyon ko alag rakh rahe hain.

Body mein ek short code aur ek sentence rakho jo next action bole. Prefix query khaali hai. Yeh lesson zero matches pe 404 use nahi karta. Khaali list ek successful read hai. Stack trace client ko mat do. Stack trace aapka internal path bataati hai aur user ko agla step nahi batati. Idempotency, matlab same request dobara karne se kaam do baar na ho, API ka alag rule hai. Yahan use tab mention karo jab write retry ho sakti hai. Is case mein write retry ka risk yeh hai: dobara suggest call ek read hai aur nayi phrase nahi likhni chahiye.

## 4. Data model

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Data model
subtitle: Jaise Flipkart row aur uski key dikhaye
nodes: Table | Fields | Call
captions: name | columns | who reads
pill: ok | focus
step: 1. Table | Table ka kaam yeh hai: Phrase row mein phrase aur score hai, aur prefix se milti hai. | focus: 0
step: 2. Fields | Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai. | focus: 1
step: 3. Call | Har field ke saamne yeh socho ki kaun sa API call use karega. | focus: 2
:::

Data model woh rows hain jinpe API ke dono calls tikte hain. Phrase row mein phrase aur score hai, aur prefix se milti hai. Primary key woh column hai jo ek row ko doosri se alag karti hai. Phrase khud unique hai. Read path prefix se dhoondhti hai, isliye prefix index matter karta hai. Bina key ke aap do rows ko ek maan loge ya ek row ko do. Yeh Flipkart ka schema dump nahi hai. Yeh lesson ki kam se kam table hai, isliye extra columns tabhi jodna jab koi call unhe padhti ho.

### 4.1 Kaun si row

:::steps
title: Kaun si row
subtitle: Jaise Flipkart aur Kaun si row
nodes: Table | Fields | Call
captions: name | columns | who reads
pill: ok | focus
step: 1. Table | Table ka kaam yeh hai: Phrase row mein phrase aur score hai, aur prefix se milti hai. | focus: 0
step: 2. Fields | Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai. | focus: 1
step: 3. Call | Har field ke saamne yeh socho ki kaun sa API call use karega. | focus: 2
:::

Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. Phrase row mein phrase aur score hai, aur prefix se milti hai. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. Score schedule pe refresh ho sakta hai. Typed prefix ko timestamp ki zarurat nahi. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.

Ek row mein do alag facts mat ghusaao agar unki life alag hai. Catalog phrase kam badalti hai. Query log, agar rakho, alag row hai. Alag life ka matlab hai ek fact update hota hai aur doosra nahi. Unhe ek row mein rakhoge to lock aur stale data ek saath aayenge. Is lesson mein hum ek primary table pe rukte hain taaki picture chhoti rahe. Doosri table ka naam tab lo jab pehli row ke andar list ghusne lage.

### 4.2 Key aur lookup

:::steps
title: Key aur lookup
subtitle: Jaise Flipkart aur Key aur lookup
nodes: Key | Lookup | Miss
captions: unique | read path | 404
pill: ok | focus
step: 1. Key | Key yeh hai: Phrase khud unique hai. Read path prefix se dhoondhti hai, isliye prefix index matter karta hai. | focus: 0
step: 2. Lookup | Read call isi key se row maangti hai, isliye index bhi isi pe socho. | focus: 1
step: 3. Miss | Key na mile to 404 hai, khaali row nahi. | focus: 2
:::

Key choose karte waqt yeh poochho ki read path ke paas woh value hai ya nahi. Phrase khud unique hai. Read path prefix se dhoondhti hai, isliye prefix index matter karta hai. Agar client ke paas sirf doosra identifier hai, to ya to aap doosra index banate ho ya API ko pehli key wapas deni padti hai. Random key aur sequential key ka farak deep dive mein hai jab order ya guessability matter kare. Yahan itna hai ki key unique honi chahiye. Duplicate key pe insert fail hona chahiye, chup chaap doosri row nahi.

Lookup ko poori table scan mat banana. 10000 suggestion slots per second pe scan mahanga hai, kyunki har read saari rows ko chhuta hai. Key pe index se aap seedha row pe pahunchte ho. Yeh SQL course wala idea hai, yahan sirf itna yaad dilana hai. Agar aap key galat choose karte ho, index bhi galat column pe lag jaayega aur read path slow ho jayega. Isliye key aur sabse common read ek hi hone chahiye.

## 5. High-level design

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: High-level design
subtitle: Jaise Flipkart teen boxes ka rasta dikhaye
nodes: Client | Service | Store
captions: calls | decides | remembers
pill: ok | focus
step: 1. Client | Ek insaan ne search mein letters sh type kiye hain. client hai. | focus: 0
step: 2. Service | Service rule lagati hai, jaise validation aur key banana. | focus: 1
step: 3. Store | Store yaad rakhta hai. Teen boxes hain: suggest API, phrases ki in-memory list, aur catalog jo us list ko rebuild karta hai. | focus: 2
:::

High-level design teen boxes mein fit hona chahiye, warna aap detail mein kho jaoge. Teen boxes hain: suggest API, phrases ki in-memory list, aur catalog jo us list ko rebuild karta hai. Write path: prefix padho, jo phrases usse shuru hon unpe chalo, aur top scores mein se paanch tak wapas do. Read path usi data ko key se padhta hai, aur agar cache box hai to pehle cache. Boxes ke beech ek hi line se yeh mat kaho ki 'phir magic hota hai'. 10000 suggestion slots per second read path pe hain, writes 2000 per second. Yeh Flipkart ka architecture diagram nahi hai.

### 5.1 Teen boxes

:::steps
title: Teen boxes
subtitle: Jaise Flipkart aur Teen boxes
nodes: Client | Service | Store
captions: calls | decides | remembers
pill: ok | focus
step: 1. Client | Ek insaan ne search mein letters sh type kiye hain. client hai. | focus: 0
step: 2. Service | Service rule lagati hai, jaise validation aur key banana. | focus: 1
step: 3. Store | Store yaad rakhta hai. Teen boxes hain: suggest API, phrases ki in-memory list, aur catalog jo us list ko rebuild karta hai. | focus: 2
:::

Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: suggest API, phrases ki in-memory list, aur catalog jo us list ko rebuild karta hai. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 10000 hai aur writes 2000 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.

Failure bhi box ke saath bolo. Store down ho to writes rukte hain. Service down ho to client ko 500 milta hai, 400 nahi. Cache down ho to read store pe ja sakta hai, slow hoke, agar aapne aisa likha ho. Agar memory list khaali ho, API har keystroke pe fail karne ki jagah catalog se ek baar rebuild kar sakti hai. Is line ke bina aapne sirf happy path draw kiya hai. Interviewer agla sawal wahi poochhta hai.

### 5.2 Write aur read ka rasta

:::steps
title: Write aur read ka rasta
subtitle: Jaise Flipkart aur Write aur read ka rasta
nodes: Write | Store | Read
captions: create | row | fetch
pill: ok | focus
step: 1. Write | Write path: prefix padho, jo phrases usse shuru hon unpe chalo, aur top scores mein se paanch tak wapas do. | focus: 0
step: 2. Store | Store tabhi commit maano jab key unique ho, kyunki duplicate chup jaata hai. | focus: 1
step: 3. Read | Read path key se aata hai aur 10000 suggestion slots per second yahin se guzarte hain. | focus: 2
:::

Write path ko numbered steps mein bolo. prefix padho, jo phrases usse shuru hon unpe chalo, aur top scores mein se paanch tak wapas do. Beech mein validation Prefix query khaali hai. pe rukni chahiye, store tak mat jaane do. Read path ulta hai: key lo, row nikaalo, na mile to Yeh lesson zero matches pe 404 use nahi karta. Khaali list ek successful read hai. Dono paths ko ek diagram mein alag arrows se dikhao. Ek hi arrow se aap create aur redirect ko mix kar doge.

Read path ko write path jitna bhaari mat banao. Reads 5 guna zyada hain is assumption mein, isliye unka rasta chhota hona chahiye. Agar har read pe aap doosri service se permission poochhte ho, aapne 10000 extra calls bana di. Agar prefix structure narrow kar sake, har keystroke pe poora catalog scan mat chalao. Permission ya extra lookup tabhi rakho jab bina uske galat result user tak pahunchta ho. Warna use write path pe ek baar karo aur row mein result rakh do.

## 6. Deep dive

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Deep dive
subtitle: Jaise Flipkart prefix sh ke liye phrases pe chalte hue dikhaye
nodes: Input | Rule | Risk
captions: given | step | break
pill: ok | focus
step: 1. Input | Input lesson numbers hain, Flipkart ka live feed nahi. | focus: 0
step: 2. Rule | Rule yeh hai: Har phrase pe dekho ki woh sh se shuru hoti hai ya nahi. shoe, shirt, aur shop rehti hain. bag nahi. | focus: 1
step: 3. Risk | Risk yeh hai: Contains check prefix sh pe cashmere jaisi phrase rakh sakti hai agar test dhyaan se na ho. Is catalog mein woh trap nahi hai, lekin rule starts-with hai. | focus: 2
:::

Deep dive us ek jagah pe rukta hai jahan design toot sakta hai. Mushkil hissa sirf un phrases ko ginna hai jo prefix se shuru hon, jo beech mein woh letters rakhte hon unhe nahi. Program is hisse ka number 3 nikalta hai. shoe, shirt, aur shop sh se shuru hote hain. bag nahi. Match count 3 hai. Baaki boxes ko yahan dobara mat draw karo. Interviewer ne high-level maan liya. Ab woh yeh dekhna chahta hai ki aap ek mechanism ko steps mein chala sakte ho. Yeh Flipkart ka internal algorithm claim nahi hai.

### 6.1 Woh ek mechanism

:::steps
title: Woh ek mechanism
subtitle: Jaise Flipkart aur Woh ek mechanism
nodes: Input | Rule | Risk
captions: given | step | break
pill: ok | focus
step: 1. Input | Input lesson numbers hain, Flipkart ka live feed nahi. | focus: 0
step: 2. Rule | Rule yeh hai: Har phrase pe dekho ki woh sh se shuru hoti hai ya nahi. shoe, shirt, aur shop rehti hain. bag nahi. | focus: 1
step: 3. Risk | Risk yeh hai: Contains check prefix sh pe cashmere jaisi phrase rakh sakti hai agar test dhyaan se na ho. Is catalog mein woh trap nahi hai, lekin rule starts-with hai. | focus: 2
:::

Mushkil hissa sirf un phrases ko ginna hai jo prefix se shuru hon, jo beech mein woh letters rakhte hon unhe nahi. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 3. Har phrase pe dekho ki woh sh se shuru hoti hai ya nahi. shoe, shirt, aur shop rehti hain. bag nahi. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.

Risk ko number se jodo. Contains check prefix sh pe cashmere jaisi phrase rakh sakti hai agar test dhyaan se na ho. Is catalog mein woh trap nahi hai, lekin rule starts-with hai. Agar yeh risk rare hai, bolo kitni rare, lesson assumption ke hisaab se, na ki 'kabhi kabhi'. Agar aap risk ko chhupa kar sirf happy number 3 dikhate ho, interviewer edge poochhega aur aapke paas line nahi hogi. Edge ko abhi likh lo, practice mein bhi yahi aayega.

### 6.2 Number check

:::steps
title: Number check
subtitle: Jaise Flipkart aur Number check
nodes: Paper | Program | 3
captions: by hand | java | stdout
pill: ok | focus
step: 1. Paper | Paper pe shoe, shirt, aur shop sh se shuru hote hain. bag nahi. Match count 3 hai. | focus: 0
step: 2. Program | PrefixMatches.java wahi rule chalata hai, concept-model tabhi jab comment mein likha ho. | focus: 1
step: 3. 3 | Output 3 se match karo, kyunki yahi checkpoint hai. | focus: 2
:::

shoe, shirt, aur shop sh se shuru hote hain. bag nahi. Match count 3 hai. Is walk ko program se pehle likho. Output 3 tabhi meaningful hai jab aap bata sako kaun si line ne use banaya. Agar code mein loop hai, loop ki ek iteration paper pe likho, saari nahi, jab tak pattern na dikhe. Phir poora output milao. Yeh Flipkart ke production metric ka screenshot nahi hai.

Agar output match na ho, assumption check karo, phir operator. Off-by-one aksar tab aata hai jab aap remainder ko ignore karte ho ya boundary ko inclusive galat maan lete ho. Agar prefix khaali ho, yeh lesson har phrase ki jagah 400 deta hai. Program ko tab tak edit mat karo jab tak paper wahi galat number na de. Warna aap code ko answer key bana rahe ho.

Yeh doosra program deep dive ka number nikalta hai: shoe, shirt, aur shop sh se shuru hote hain. bag nahi. Match count 3 hai. Output 3 hai. Yeh bhi lesson assumption hai, Flipkart ka measured production counter nahi. Pehle paper pe wahi steps chalao, phir stdout se milao. Code ek hi public class hai, comment ke saath, aur khud khatam ho jaata hai.

```java PrefixMatches.java run
public class PrefixMatches {
    public static void main(String[] args) {
        // count catalog phrases that start with the typed prefix
        String[] phrases = {"shoe", "shirt", "shop", "bag"};
        String prefix = "sh";
        int matches = 0;
        for (String phrase : phrases) if (phrase.startsWith(prefix)) matches++;
        System.out.println(matches);
    }
}
```

**Expected output**

```output
3
```

## 7. Trade-offs

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Trade-offs
subtitle: Jaise Flipkart ek choice aur uski keemat dikhaye
nodes: Choice | Gain | Number
captions: pick | good | lesson
pill: ok | focus
step: 1. Choice | Choice yeh hai: sh ke teen matches seedhe starts-with test se aate hain | focus: 0
step: 2. Gain | Gain ko user ke kaam se jodo, box ke naam se nahi. | focus: 1
step: 3. Number | Number 10000 suggestion slots per second is gain ko justify karta hai ya nahi, yeh bolo. | focus: 2
:::

Trade-off ka matlab hai aap ek achhai ke saath ek nuksan maan ke chalte ho. Chhote catalog pe in-memory walk tez hai aur RAM leti hai. Database lookup RAM mein chhota hai aur har keystroke pe slow. Dono taraf ko bina cost ke 'best' mat kaho. Interviewer cost poochhega. Is lesson ke numbers, 2000 writes aur 10000 suggestion slots per second, batate hain kaun si taraf mehengi hai. Yeh Flipkart ki internal policy nahi hai. Aap assumption ke saath choice bolte ho, isliye kal assumption badle to choice bhi badal sakti hai.

### 7.1 Jo milta hai

:::steps
title: Jo milta hai
subtitle: Jaise Flipkart aur Jo milta hai
nodes: Choice | Gain | Number
captions: pick | good | lesson
pill: ok | focus
step: 1. Choice | Choice yeh hai: sh ke teen matches seedhe starts-with test se aate hain | focus: 0
step: 2. Gain | Gain ko user ke kaam se jodo, box ke naam se nahi. | focus: 1
step: 3. Number | Number 10000 suggestion slots per second is gain ko justify karta hai ya nahi, yeh bolo. | focus: 2
:::

sh ke teen matches seedhe starts-with test se aate hain Yeh gain tab dikhta hai jab Woh phrases wapas do jo us prefix se shuru hon. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 10000 ya 3 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. Flipkart ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.

Gain ko ek sentence mein bolo, phir cost ka intezaar karo. Lambi list of benefits se aap cost chhupaate ho. sh ke teen matches seedhe starts-with test se aate hain Itna kaafi hai. Agla subsection nuksan batata hai. Dono ko ek saath yaad rakho, warna aap ek taraf ke lawyer ban jaate ho.

### 7.2 Jo dena padta hai

:::steps
title: Jo dena padta hai
subtitle: Jaise Flipkart aur Jo dena padta hai
nodes: Cost | When | Switch
captions: loss | assumption | other side
pill: ok | focus
step: 1. Cost | Cost yeh hai: phrase list suggest machine ki memory mein baithi hai | focus: 0
step: 2. When | Yeh cost tab badhti hai jab lesson assumption ka ratio badle. | focus: 1
step: 3. Switch | Doosri taraf tab lo jab catalog memory mein na aaye aur aap slow lookup seh sako | focus: 2
:::

phrase list suggest machine ki memory mein baithi hai Is cost ko chhota dikhane ke liye 10000 ko mat badlo. Agar cost user ko galat result dikhati hai, to woh latency se bhi badi ho sakti hai. Contains check prefix sh pe cashmere jaisi phrase rakh sakti hai agar test dhyaan se na ho. Is catalog mein woh trap nahi hai, lekin rule starts-with hai. Bolo kaun sa user is cost ko mehsoos karta hai: Ek insaan ne search mein letters sh type kiye hain. Agar koi user mehsoos nahi karta, shayad cost galat choose hui hai aur aap infrastructure ki inconvenience ko product ka nuksan bana rahe ho.

Switch ka rule pehle se likho. catalog memory mein na aaye aur aap slow lookup seh sako Bina rule ke aap hamesha pehli choice pe atke rahoge, chahe 5 badal kar 1 ho jaaye. Interview ka aakhri line yeh ho: assumption, choice, cost, aur woh number jispe aap switch karoge. Phir ruko. Flipkart ka roadmap invent mat karo.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The three jobs are the functional scope for this autocomplete lesson. | Teen kaam is Autocomplete lesson ka functional scope hain.
line: The lesson assumption says multiply 2000 by 5 to get 10000. | Lesson assumption yeh hai ki 2000 ko 5 se multiply karke 10000 milta hai.
line: Latency is the wait for one request. Throughput is how many finish per second. | Latency ek request ka wait hai. Throughput ek second mein kitne finish hote hain.
line: The deep-dive check prints 3. | Deep dive ka check 3 print karta hai.
line: I will say the gain and the cost before I call either side best. | Main kisi side ko best kehne se pehle gain aur cost dono bolunga, kyunki bina cost ke choice adhuri hai.
line: These figures are a lesson assumption, not a private Flipkart measurement. | Yeh figures lesson assumption hain, Flipkart ka private measurement nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Requirements.** Functional list ko verb se likho, box se nahi. Ek prefix query accept karo. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Woh phrases wapas do jo us prefix se shuru hon. List ko top scores pe cap karo, yahan paanch slots. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh Flipkart ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.
- **2. Estimation.** Paper pe teen lines likho. 2000 ko 5 se multiply karke 10000 milta hai. har second 2000 prefix queries aur har ek ke 5 slots, isliye 10000 slots har second. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. Flipkart ke andar ki monitoring file se copy nahi hui.
- **3. API.** Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. GET /suggest?q=sh zyada se zyada paanch phrases deta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.
- **4. Data model.** Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. Phrase row mein phrase aur score hai, aur prefix se milti hai. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. Score schedule pe refresh ho sakta hai. Typed prefix ko timestamp ki zarurat nahi. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.
- **5. High-level design.** Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: suggest API, phrases ki in-memory list, aur catalog jo us list ko rebuild karta hai. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 10000 hai aur writes 2000 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.
- **6. Deep dive.** Mushkil hissa sirf un phrases ko ginna hai jo prefix se shuru hon, jo beech mein woh letters rakhte hon unhe nahi. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 3. Har phrase pe dekho ki woh sh se shuru hoti hai ya nahi. shoe, shirt, aur shop rehti hain. bag nahi. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.
- **7. Trade-offs.** sh ke teen matches seedhe starts-with test se aate hain Yeh gain tab dikhta hai jab Woh phrases wapas do jo us prefix se shuru hon. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 10000 ya 3 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. Flipkart ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.

## Practice Questions

1. Lesson assumption ka result kya hai? Pehli quantity 2000 hai, doosri 5.

:::answer
**Jawab:** Paper pe 2000 ko 5 se multiply karke 10000 milta hai. Unit suggestion slots per second hai.

1. Pehli quantity 2000 hai.
2. Doosri quantity 5 hai.
3. Hisaab: 2000 ko 5 se multiply karke 10000 milta hai.
4. Yeh suggestion slots per second hai, users nahi.

**Edges:** Agar pehli quantity 4000 ho jaaye aur doosri 5 rahe, to naya result 20000 hai.
:::

2. Deep dive program PrefixMatches.java kya print karta hai, aur woh number kis rule se aata hai?

:::answer
**Jawab:** Output 3 hai. Rule ko paper pe ek line mein likho.

1. Input: phrases shoe, shirt, shop, bag aur prefix sh
2. Rule: Har phrase pe dekho ki woh sh se shuru hoti hai ya nahi. shoe, shirt, aur shop rehti hain. bag nahi.
3. Paper ka result 3 hona chahiye.
4. Program se milao, program ko pehle answer mat banao.

**Edges:** Agar prefix khaali ho, yeh lesson har phrase ki jagah 400 deta hai.
:::

3. Agar pehli quantity 2000 rahe aur doosri quantity 1 ho jaaye, naya result kya hai?

:::answer
**Jawab:** Doosri quantity badli, isliye operator dubara lagao.

1. Pehli quantity ab bhi 2000 hai.
2. Doosri quantity ab 1 hai.
3. Multiply ho to 2000 times 1 = 2000. Divide ho to 2000 / 1 = 2000.
4. Purana 10000 tabhi sahi rehta hai jab woh 2000 ke barabar ho.

**Edges:** Peak ko is naye rate mein mat jodna. Peak alag assumption hai.
:::

4. Client galat input bhejta hai. Kaun sa status, aur retry ka kya matlab hai?

:::answer
**Jawab:** Galat input 400 hai. Same input ka retry bekaar hai.

1. Prefix query khaali hai.
2. Status 400 hai.
3. Same body se retry result nahi badlega.
4. Client ko input badalna hai.

**Edges:** Agar row missing ho to 400 nahi, 404. Yeh lesson zero matches pe 404 use nahi karta. Khaali list ek successful read hai.
:::

5. Read path kis key se row dhoondhta hai?

:::answer
**Jawab:** Woh key jo client ke paas hoti hai aur unique hoti hai.

1. Phrase khud unique hai. Read path prefix se dhoondhti hai, isliye prefix index matter karta hai.
2. Create call yeh key likhti ya wapas karti hai.
3. Read call isi se lookup karti hai.
4. Duplicate key insert fail hona chahiye.

**Edges:** Agar client ke paas yeh key nahi hai, to ya index doosre column pe chahiye ya API key wapas kare.
:::

6. Aap pehli choice kab chhodoge?

:::answer
**Jawab:** Switch rule ko assumption ke number se jodo.

1. Abhi choice: sh ke teen matches seedhe starts-with test se aate hain
2. Cost: phrase list suggest machine ki memory mein baithi hai
3. Switch jab catalog memory mein na aaye aur aap slow lookup seh sako
4. Tab tak 2000 aur 10000 wali assumption pe pehli choice rakho.

**Edges:** Agar 5 badal kar 1 ho jaaye, switch rule dobara padho. Purana decision automatic nahi rehta.
:::

## Assignment

Apni copy mein pehli quantity ko 4000 kar do aur doosri quantity 5 same rakho. Naya result paper pe nikalo, phir estimation program ke numbers badal kar output milao. Deep dive program ko mat chhedo. Neeche ek line likho ki naya result bhi lesson assumption hai, Flipkart ka traffic nahi, aur switch rule (catalog memory mein na aaye aur aap slow lookup seh sako) is naye result pe phir se padhna hai.

## Q&A

:::qa
Autocomplete ke functional requirements kya hain?
---
Teen kaam hain. Ek prefix query accept karo. Woh phrases wapas do jo us prefix se shuru hon. List ko top scores pe cap karo, yahan paanch slots. Inhe user ke result se check karo, box ke naam se nahi.

Agar pehla kaam chal jaaye aur doosra galat result de, design fail hai. Scalable hona functional requirement nahi hai, kyunki woh load ki baat hai. Yeh Flipkart ki private feature list nahi hai.
:::

:::qa
Lesson assumption ka read rate kaise nikalte ho?
---
Hisaab yeh hai: 2000 ko 5 se multiply karke 10000 milta hai. Unit suggestion slots per second hai. Pehli quantity ka matlab ek prefix query Program 10000 print karta hai, paper ke baad.

Yeh Flipkart ka QPS nahi hai. Peak is number ke andar chhupa hua nahi hai. Assumption badlo to operator dubara lagao, purana 10000 mat bolna jaise woh ab bhi sach ho. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.
:::

:::qa
Client galat input bheje to kya karte ho?
---
400 do. Prefix query khaali hai. Same input se retry bekaar hai, client ko input badalna hai. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.

404 alag hai. Yeh lesson zero matches pe 404 use nahi karta. Khaali list ek successful read hai. 500 ko 400 mat banao. Stack trace client ko mat do. Yeh lesson contract hai, Flipkart ka asli error catalog nahi.
:::

:::qa
Primary key kya hai aur kyun?
---
Phrase khud unique hai. Read path prefix se dhoondhti hai, isliye prefix index matter karta hai. Read path isi se row dhoondhta hai, isliye key aur common read ek hi hone chahiye.

Duplicate key pe insert fail hona chahiye. Full table scan 10000 suggestion slots per second pe mahanga hai. Yeh Flipkart ka schema nahi hai. Extra column tabhi jodo jab koi call use padhe.
:::

:::qa
Deep dive mein aap kya chalate ho?
---
Mushkil hissa sirf un phrases ko ginna hai jo prefix se shuru hon, jo beech mein woh letters rakhte hon unhe nahi. Program ka output 3 hai. Har phrase pe dekho ki woh sh se shuru hoti hai ya nahi. shoe, shirt, aur shop rehti hain. bag nahi.

Contains check prefix sh pe cashmere jaisi phrase rakh sakti hai agar test dhyaan se na ho. Is catalog mein woh trap nahi hai, lekin rule starts-with hai. Yahan naya box mat kholo. Ek mechanism ko paper pe chalao, phir program se milao. Yeh Flipkart ka internal algorithm nahi hai.
:::

:::qa
Trade-off kya hai?
---
Chhote catalog pe in-memory walk tez hai aur RAM leti hai. Database lookup RAM mein chhota hai aur har keystroke pe slow. Gain: sh ke teen matches seedhe starts-with test se aate hain Cost: phrase list suggest machine ki memory mein baithi hai

Switch jab catalog memory mein na aaye aur aap slow lookup seh sako Assumption 2000 writes aur 10000 suggestion slots per second hai. Yeh Flipkart ki policy nahi hai. Cost ko chhota dikhane ke liye number mat badlo.
:::

