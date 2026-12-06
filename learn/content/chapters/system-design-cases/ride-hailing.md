---
title: "Ride Hailing"
slug: ride-hailing
section: system-design-cases
description: "Ride hailing ek rider ko usi map cell ke sabse nazdeek driver se milata hai, kyunki location har kuch second mein aati hai. Lesson mein 20000 drivers ko 4 se divide karke updates nikalte hain."
tags: [ride-hailing, system-design, case-study]
---

## Introduction

Is chapter mein aap woh system design karte ho jisme ek ride jo ek map cell ke sabse nazdeek driver se milti hai, us tarah jaise ek chhota interview hota hai. Ek rider apni jagah se car maang raha hai. Teen functional kaam yeh hain. Ek ride request banao. Driver ki location update accept karo. Request ko us cell ke sabse nazdeek driver se milao. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein finish hone wale kaam ka count hai. Shard ka matlab data ka ek tukda hai, replica ka matlab us data ki copy hai, aur idempotency ka matlab hai ki same request dobara aaye to kaam do baar na ho. In sab ko is case mein tab use karenge jab woh is design ka hissa hon. Yeh Ola ka andar ka system nahi hai.

Numbers lesson assumption hain. 20000 ko 4 se divide karke 5000 milta hai. Unit location updates per second hai. Pehli quantity ka matlab hai is city lesson mein gina hua ek driver Doosri ka matlab hai us driver ke do location updates ke beech ke seconds Deep dive ka alag number 1 hai. Dooriyan 800, 150, aur 400 meter hain, aur sabse chhoti 150 index 1 pe hai. Inhe Ola ke private traffic se mat jodo. Aap inhe paper pe nikal sakte ho, aur program checkpoint hai. Saat sections ka order fix hai: requirements, estimation, API, data model, high-level design, deep dive, trade-offs.

## 1. Requirements

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Requirements
subtitle: Jaise Ola ek rider ek map cell ke andar match hote hue dikhaye
nodes: Person | Job | Done
captions: who | action | result
pill: ok | focus
step: 1. Person | Ek rider apni jagah se car maang raha hai., isliye design unke kaam se shuru hota hai. | focus: 0
step: 2. Job | Teen kaam likhe hain, kyunki scope ek se zyada hai. | focus: 1
step: 3. Done | Kaam tab done hai jab result sahi ho, sirf 200 status se nahi. | focus: 2
:::

Requirements do hisse mein bat'te hain, aur pehla hissa functional hai, matlab user kaun sa kaam khatam kar sake. Is ek ride jo ek map cell ke sabse nazdeek driver se milti hai mein teen kaam hain. Ek ride request banao. Driver ki location update accept karo. Request ko us cell ke sabse nazdeek driver se milao. Agar pehla kaam pass ho jaaye aur doosra galat result de, to product toota hua hai, chahe machines up hon. Doosra hissa non-functional hai: kitni der, kitna load, aur kaun si galti bardasht nahi. Match tab tak return ho jab tak rider app band karke chala na jaaye. Yeh Ola ki private requirement list nahi hai. Yeh lesson ka scope hai, isliye aap isi scope ke bahar microservices ka naam abhi nahi jodte.

### 1.1 Functional kaam

:::steps
title: Functional kaam
subtitle: Jaise Ola aur Functional kaam
nodes: Person | Job | Done
captions: who | action | result
pill: ok | focus
step: 1. Person | Ek rider apni jagah se car maang raha hai., isliye design unke kaam se shuru hota hai. | focus: 0
step: 2. Job | Teen kaam likhe hain, kyunki scope ek se zyada hai. | focus: 1
step: 3. Done | Kaam tab done hai jab result sahi ho, sirf 200 status se nahi. | focus: 2
:::

Functional list ko verb se likho, box se nahi. Ek ride request banao. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Driver ki location update accept karo. Request ko us cell ke sabse nazdeek driver se milao. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh Ola ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.

Ek galat functional jawab yeh hai ki 'system scalable ho'. Woh non-functional line hai, kaam nahi. Kaam woh hai jo aap demo kar sako: dooriyan 800, 150, aur 400 meter hain, aur pick index 1 hai. Demo ke bina requirement ek wish hai. Isliye aap example input aur example output bhi soch ke rakhte ho, chahe API section mein likho. Agar demo galat output dikhaye, aap aur servers add karke use theek nahi kar sakte. Pehle sahi result, phir load.

### 1.2 Non-functional seema

:::steps
title: Non-functional seema
subtitle: Jaise Ola aur Non-functional seema
nodes: Wait | Rate | Miss
captions: latency | throughput | failure
pill: ok | focus
step: 1. Wait | Latency ek request ka wait hai, is lesson mein use hum feel ke naam se nahi chhodte. | focus: 0
step: 2. Rate | Throughput ek second mein finish hone wala kaam hai, yahan location updates per second. | focus: 1
step: 3. Miss | Jo galti bardasht nahi, woh yeh hai: aisi driver se match karna jiska aakhri point doosre cell mein hai. | focus: 2
:::

Non-functional lines ko number chahiye, warna woh slogan hain. Match tab tak return ho jab tak rider app band karke chala na jaaye. Yeh lesson 20000 drivers ko 4 seconds se divide karke har second 5000 location updates nikalta hai. aisi driver se match karna jiska aakhri point doosre cell mein hai. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein kitne kaam finish hote hain. In dono ko ek word 'fast' mein mat ghulao. Ola ka private SLA yahan nahi hai. Jo number hai woh agle section ki lesson assumption se aayega, isliye yahan aap unit ka naam lete ho aur wahan aap multiply karte ho.

Ek aur non-functional point availability ka hai, lekin use CAP chapter ke bina adhoora mat chhodo agar aap partition ki baat karte ho. Is case mein itna kaafi hai ki Yeh lesson 20000 drivers ko 4 seconds se divide karke har second 5000 location updates nikalta hai. Aap percent uptime invent karke Ola ka mat banao. Bolo 'lesson assumption' aur woh condition jisme aap fail karna accept karte ho. Fail-open aur fail-closed ka farak deep dive ya trade-off mein aayega. Yahan sirf yeh likho ki kaun sa galat result user ko nahi dikhana.

## 2. Estimation

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Estimation
subtitle: Jaise Ola lesson assumption ka hisaab dikhaye
nodes: Writes | Each | Rate
captions: 20000 | 4 | 5000
pill: ok | focus
step: 1. First | Pehli quantity 20000 hai, kyunki yahi lesson ki shuruaat hai. | focus: 0
step: 2. Second | Doosri quantity 4 hai, isliye isi se multiply ya divide hota hai. | focus: 1
step: 3. Result | Result 5000 hai, matlab location updates per second. | focus: 2
:::

Estimation ka pehla sentence assumption hai, dashboard nahi. Pehli quantity ka matlab hai is city lesson mein gina hua ek driver Doosri quantity ka matlab hai us driver ke do location updates ke beech ke seconds Lesson assumption: 20000 ko 4 se divide karke 5000 milta hai. Result 5000 location updates per second hai. Program yahi 5000 print karta hai. Yeh Ola ka traffic nahi hai. Aap unit likhe bina 5000 ko logo ki sankhya mat bana dena. Throughput ek rate hai, headcount nahi.

### 2.1 Paper pe hisaab

:::steps
title: Paper pe hisaab
subtitle: Jaise Ola aur Paper pe hisaab
nodes: Writes | Each | Rate
captions: 20000 | 4 | 5000
pill: ok | focus
step: 1. First | Pehli quantity 20000 hai, kyunki yahi lesson ki shuruaat hai. | focus: 0
step: 2. Second | Doosri quantity 4 hai, isliye isi se multiply ya divide hota hai. | focus: 1
step: 3. Result | Result 5000 hai, matlab location updates per second. | focus: 2
:::

Paper pe teen lines likho. 20000 ko 4 se divide karke 5000 milta hai. 20000 drivers har 4 second mein ek point bhejte hain, isliye update rate 20000 ko 4 se divide karke 5000 hai. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. Ola ke andar ki monitoring file se copy nahi hui.

Agar pehli quantity 40000 ho jaaye aur divisor 4 rahe, to naya result 10000 hai. Purana 5000 yaad rakhna bekaar hai jab assumption badle. Isliye aap formula yaad rakho, output ko ratta mat banao. Peak alag assumption hogi. Is lesson mein diya hua number average jaisa seedha hisaab hai, peak ko chupke se 5000 ke andar mat gino.

### 2.2 Program se check

:::steps
title: Program se check
subtitle: Jaise Ola aur Program se check
nodes: Source | Run | Match
captions: fixed ints | java | 5000
pill: ok | focus
step: 1. Source | Numbers source mein fixed hain, isliye har run same hai. | focus: 0
step: 2. Run | Program scanner nahi chalata, kyunki input se output badalta nahi chahiye. | focus: 1
step: 3. Match | Stdout 5000 hai, use paper se milao. | focus: 2
:::

Program tabhi trust ke layak hai jab aapne pehle paper pe wahi number nikal liya ho. 20000 drivers har 4 second mein ek point bhejte hain, isliye update rate 20000 ko 4 se divide karke 5000 hai. Output 5000 ek checkpoint hai, naya revelation nahi. Agar aap program ko pehle chala kar number yaad karte ho, aap agle assumption pe atak jaoge. Comment padho. Wahan lesson assumption likha hai. Ola ka naam comment mein claim ki tarah nahi hai.

Doosra program, NearestDriver.java, estimation ka substitute nahi hai. Woh deep dive ka number 1 nikalta hai. Dono outputs ko ek dusre se add mat karna jab tak units same na hon. 5000 aur 1 alag sawal hain. Isliye estimation section mein sirf pehla program baithta hai. Doosra baad mein aayega, jab aap mechanism samjha chuke ho.

Yeh program ek ride jo ek map cell ke sabse nazdeek driver se milti hai ke estimation ka ek hisaab chalata hai. Lesson assumption yeh hai: 20000 drivers har 4 second mein ek point bhejte hain, isliye update rate 20000 ko 4 se divide karke 5000 hai. Output 5000 hai. Yeh Ola ka private QPS ya storage number nahi hai, kyunki numbers source mein fixed hain taaki aap paper se match kar sako. Scanner nahi hai. Unit ko aap sentence mein wapas lagate ho, program sirf integer ya integers print karta hai.

```java DriverUpdates.java run
public class DriverUpdates {
    public static void main(String[] args) {
        // lesson assumption: 20000 drivers each send a location every 4 seconds
        int drivers = 20000;
        int everySeconds = 4;
        System.out.println(drivers / everySeconds);
    }
}
```

**Expected output**

```output
5000
```

## 3. API

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: API
subtitle: Jaise Ola client ko dikhne wale paths dikhaye
nodes: Create | Read | Code
captions: write | read | status
pill: ok | focus
step: 1. Create | Create wala call write hai: is city lesson mein gina hua ek driver | focus: 0
step: 2. Read | Read wala call woh hai jiska rate 5000 hai, kyunki reads zyada hain. | focus: 1
step: 3. Code | Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake. | focus: 2
:::

API resources ke naam se banti hai, verbs ke path se nahi. Is case ki do calls yeh hain. POST /rides request banata hai. POST /locations driver ka point store karta hai. GET /rides/{id} match deta hai. Status code batata hai client agla kya kare. 400 ka matlab point mein cell nahi hai. 404 ka matlab woh ride id hai hi nahi. Path mein secret mat daalo, kyunki logs URL ko rakh lete hain. Yeh Ola ka asli public API document nahi hai. Yeh lesson ka chhota contract hai, isliye do calls kaafi hain.

### 3.1 Do resources

:::steps
title: Do resources
subtitle: Jaise Ola aur Do resources
nodes: Create | Read | Code
captions: write | read | status
pill: ok | focus
step: 1. Create | Create wala call write hai: is city lesson mein gina hua ek driver | focus: 0
step: 2. Read | Read wala call woh hai jiska rate 5000 hai, kyunki reads zyada hain. | focus: 1
step: 3. Code | Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake. | focus: 2
:::

Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. POST /rides request banata hai. POST /locations driver ka point store karta hai. GET /rides/{id} match deta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.

Response mein wahi fields hon jo client ko agle step ke liye chahiye, poori row nahi. Rider ko driver id aur status chahiye, sheher ke saare drivers nahi. Extra fields chipkaane se aap internal column ko public bana dete ho, aur baad mein use hata nahi paate. Pagination ya cursor tab chahiye jab list lambi ho. Is case mein match ek driver deta hai, poore cell ki paged list nahi. Yeh sab lesson contract hai. Ola ke production JSON ka shape guess mat karo.

### 3.2 Galat input aur missing row

:::steps
title: Galat input aur missing row
subtitle: Jaise Ola aur Galat input aur missing row
nodes: 400 | 404 | Client
captions: bad input | missing | next step
pill: ok | focus
step: 1. 400 | 400 tab hai jab input hi galat ho. Location mein cell id nahi hai. | focus: 0
step: 2. 404 | 404 tab hai jab resource na mile. Us id ki ride row nahi hai. | focus: 1
step: 3. Client | Client ko message se pata chalna chahiye ki retry kare ya input badle, kyunki code akela adhoora hota hai. | focus: 2
:::

400 aur 404 ko ek 'error' mein mat milaao. 400 ka matlab point mein cell nahi hai. 404 ka matlab woh ride id hai hi nahi. 400 pe retry bina badle hue input ke bekaar hai. 404 pe retry tab tak bekaar hai jab tak koi create na ho. 500 tab hai jab server khud toot jaaye. Use 400 mat banao, kyunki client apna input theek karke 500 ko nahi hara payega. Is lesson mein hum 500 ko count nahi kar rahe. Hum client ki galtiyon ko alag rakh rahe hain.

Body mein ek short code aur ek sentence rakho jo next action bole. Location mein cell id nahi hai. Us id ki ride row nahi hai. Stack trace client ko mat do. Stack trace aapka internal path bataati hai aur user ko agla step nahi batati. Idempotency, matlab same request dobara karne se kaam do baar na ho, API ka alag rule hai. Yahan use tab mention karo jab write retry ho sakti hai. Is case mein write retry ka risk yeh hai: bina key ke ride request retry ek rider ke do rides khol sakti hai.

## 4. Data model

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Data model
subtitle: Jaise Ola row aur uski key dikhaye
nodes: Table | Fields | Call
captions: name | columns | who reads
pill: ok | focus
step: 1. Table | Table ka kaam yeh hai: Ride row mein id, rider, cell, status, aur driver id hai. Location row mein driver, cell, aur latest point hai. | focus: 0
step: 2. Fields | Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai. | focus: 1
step: 3. Call | Har field ke saamne yeh socho ki kaun sa API call use karega. | focus: 2
:::

Data model woh rows hain jinpe API ke dono calls tikte hain. Ride row mein id, rider, cell, status, aur driver id hai. Location row mein driver, cell, aur latest point hai. Primary key woh column hai jo ek row ko doosri se alag karti hai. Ride id primary key hai jise rider poll karta hai. Locations driver id se keyed hain. Bina key ke aap do rows ko ek maan loge ya ek row ko do. Yeh Ola ka schema dump nahi hai. Yeh lesson ki kam se kam table hai, isliye extra columns tabhi jodna jab koi call unhe padhti ho.

### 4.1 Kaun si row

:::steps
title: Kaun si row
subtitle: Jaise Ola aur Kaun si row
nodes: Table | Fields | Call
captions: name | columns | who reads
pill: ok | focus
step: 1. Table | Table ka kaam yeh hai: Ride row mein id, rider, cell, status, aur driver id hai. Location row mein driver, cell, aur latest point hai. | focus: 0
step: 2. Fields | Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai. | focus: 1
step: 3. Call | Har field ke saamne yeh socho ki kaun sa API call use karega. | focus: 2
:::

Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. Ride row mein id, rider, cell, status, aur driver id hai. Location row mein driver, cell, aur latest point hai. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. Location time batata hai ki point match ke liye kaafi fresh hai ya nahi. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.

Ek row mein do alag facts mat ghusaao agar unki life alag hai. Ride status trip ke dauran badalta hai. Location point har kuch second mein replace hota hai. Alag life ka matlab hai ek fact update hota hai aur doosra nahi. Unhe ek row mein rakhoge to lock aur stale data ek saath aayenge. Is lesson mein hum ek primary table pe rukte hain taaki picture chhoti rahe. Doosri table ka naam tab lo jab pehli row ke andar list ghusne lage.

### 4.2 Key aur lookup

:::steps
title: Key aur lookup
subtitle: Jaise Ola aur Key aur lookup
nodes: Key | Lookup | Miss
captions: unique | read path | 404
pill: ok | focus
step: 1. Key | Key yeh hai: Ride id primary key hai jise rider poll karta hai. Locations driver id se keyed hain. | focus: 0
step: 2. Lookup | Read call isi key se row maangti hai, isliye index bhi isi pe socho. | focus: 1
step: 3. Miss | Key na mile to 404 hai, khaali row nahi. | focus: 2
:::

Key choose karte waqt yeh poochho ki read path ke paas woh value hai ya nahi. Ride id primary key hai jise rider poll karta hai. Locations driver id se keyed hain. Agar client ke paas sirf doosra identifier hai, to ya to aap doosra index banate ho ya API ko pehli key wapas deni padti hai. Random key aur sequential key ka farak deep dive mein hai jab order ya guessability matter kare. Yahan itna hai ki key unique honi chahiye. Duplicate key pe insert fail hona chahiye, chup chaap doosri row nahi.

Lookup ko poori table scan mat banana. 5000 location updates per second pe scan mahanga hai, kyunki har read saari rows ko chhuta hai. Key pe index se aap seedha row pe pahunchte ho. Yeh SQL course wala idea hai, yahan sirf itna yaad dilana hai. Agar aap key galat choose karte ho, index bhi galat column pe lag jaayega aur read path slow ho jayega. Isliye key aur sabse common read ek hi hone chahiye.

## 5. High-level design

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: High-level design
subtitle: Jaise Ola teen boxes ka rasta dikhaye
nodes: Client | Service | Store
captions: calls | decides | remembers
pill: ok | focus
step: 1. Client | Ek rider apni jagah se car maang raha hai. client hai. | focus: 0
step: 2. Service | Service rule lagati hai, jaise validation aur key banana. | focus: 1
step: 3. Store | Store yaad rakhta hai. Teen boxes hain: ride API, drivers ka cell index, aur location writer. | focus: 2
:::

High-level design teen boxes mein fit hona chahiye, warna aap detail mein kho jaoge. Teen boxes hain: ride API, drivers ka cell index, aur location writer. Write path: request ko cell mein store karo, us cell ke drivers padho, aur sabse chhoti doori rakho. Read path usi data ko key se padhta hai, aur agar cache box hai to pehle cache. Boxes ke beech ek hi line se yeh mat kaho ki 'phir magic hota hai'. 5000 location updates per second read path pe hain, writes 20000 per second. Yeh Ola ka architecture diagram nahi hai.

### 5.1 Teen boxes

:::steps
title: Teen boxes
subtitle: Jaise Ola aur Teen boxes
nodes: Client | Service | Store
captions: calls | decides | remembers
pill: ok | focus
step: 1. Client | Ek rider apni jagah se car maang raha hai. client hai. | focus: 0
step: 2. Service | Service rule lagati hai, jaise validation aur key banana. | focus: 1
step: 3. Store | Store yaad rakhta hai. Teen boxes hain: ride API, drivers ka cell index, aur location writer. | focus: 2
:::

Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: ride API, drivers ka cell index, aur location writer. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 5000 hai aur writes 20000 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.

Failure bhi box ke saath bolo. Store down ho to writes rukte hain. Service down ho to client ko 500 milta hai, 400 nahi. Cache down ho to read store pe ja sakta hai, slow hoke, agar aapne aisa likha ho. Agar location updates ruk jaayein, match aakhri point use karta hai aur bolna chahiye ki point purana hai. Is line ke bina aapne sirf happy path draw kiya hai. Interviewer agla sawal wahi poochhta hai.

### 5.2 Write aur read ka rasta

:::steps
title: Write aur read ka rasta
subtitle: Jaise Ola aur Write aur read ka rasta
nodes: Write | Store | Read
captions: create | row | fetch
pill: ok | focus
step: 1. Write | Write path: request ko cell mein store karo, us cell ke drivers padho, aur sabse chhoti doori rakho. | focus: 0
step: 2. Store | Store tabhi commit maano jab key unique ho, kyunki duplicate chup jaata hai. | focus: 1
step: 3. Read | Read path key se aata hai aur 5000 location updates per second yahin se guzarte hain. | focus: 2
:::

Write path ko numbered steps mein bolo. request ko cell mein store karo, us cell ke drivers padho, aur sabse chhoti doori rakho. Beech mein validation Location mein cell id nahi hai. pe rukni chahiye, store tak mat jaane do. Read path ulta hai: key lo, row nikaalo, na mile to Us id ki ride row nahi hai. Dono paths ko ek diagram mein alag arrows se dikhao. Ek hi arrow se aap create aur redirect ko mix kar doge.

Read path ko write path jitna bhaari mat banao. Reads 4 guna zyada hain is assumption mein, isliye unka rasta chhota hona chahiye. Agar har read pe aap doosri service se permission poochhte ho, aapne 5000 extra calls bana di. Jab cell ne set limit kar diya ho, sheher ke har driver ko scan mat karo. Permission ya extra lookup tabhi rakho jab bina uske galat result user tak pahunchta ho. Warna use write path pe ek baar karo aur row mein result rakh do.

## 6. Deep dive

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Deep dive
subtitle: Jaise Ola cell ki sabse chhoti doori chunte hue dikhaye
nodes: Input | Rule | Risk
captions: given | step | break
pill: ok | focus
step: 1. Input | Input lesson numbers hain, Ola ka live feed nahi. | focus: 0
step: 2. Rule | Rule yeh hai: Index 0 se shuru karo. Pick tab badlo jab baad ki doori strictly chhoti ho. 150, 800 se chhoti hai aur 400 usse chhoti nahi, isliye pick 1 rehta hai. | focus: 1
step: 3. Risk | Risk yeh hai: List ka pehla driver lene se 800 meter wali car ja sakti hai jab 150 meter wali khali ho. | focus: 2
:::

Deep dive us ek jagah pe rukta hai jahan design toot sakta hai. Mushkil hissa ek cell ke andar minimum doori chunna hai, jo pehla driver padh mein aa jaaye woh nahi. Program is hisse ka number 1 nikalta hai. Dooriyan 800, 150, aur 400 meter hain, aur sabse chhoti 150 index 1 pe hai. Baaki boxes ko yahan dobara mat draw karo. Interviewer ne high-level maan liya. Ab woh yeh dekhna chahta hai ki aap ek mechanism ko steps mein chala sakte ho. Yeh Ola ka internal algorithm claim nahi hai.

### 6.1 Woh ek mechanism

:::steps
title: Woh ek mechanism
subtitle: Jaise Ola aur Woh ek mechanism
nodes: Input | Rule | Risk
captions: given | step | break
pill: ok | focus
step: 1. Input | Input lesson numbers hain, Ola ka live feed nahi. | focus: 0
step: 2. Rule | Rule yeh hai: Index 0 se shuru karo. Pick tab badlo jab baad ki doori strictly chhoti ho. 150, 800 se chhoti hai aur 400 usse chhoti nahi, isliye pick 1 rehta hai. | focus: 1
step: 3. Risk | Risk yeh hai: List ka pehla driver lene se 800 meter wali car ja sakti hai jab 150 meter wali khali ho. | focus: 2
:::

Mushkil hissa ek cell ke andar minimum doori chunna hai, jo pehla driver padh mein aa jaaye woh nahi. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 1. Index 0 se shuru karo. Pick tab badlo jab baad ki doori strictly chhoti ho. 150, 800 se chhoti hai aur 400 usse chhoti nahi, isliye pick 1 rehta hai. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.

Risk ko number se jodo. List ka pehla driver lene se 800 meter wali car ja sakti hai jab 150 meter wali khali ho. Agar yeh risk rare hai, bolo kitni rare, lesson assumption ke hisaab se, na ki 'kabhi kabhi'. Agar aap risk ko chhupa kar sirf happy number 1 dikhate ho, interviewer edge poochhega aur aapke paas line nahi hogi. Edge ko abhi likh lo, practice mein bhi yahi aayega.

### 6.2 Number check

:::steps
title: Number check
subtitle: Jaise Ola aur Number check
nodes: Paper | Program | 1
captions: by hand | java | stdout
pill: ok | focus
step: 1. Paper | Paper pe Dooriyan 800, 150, aur 400 meter hain, aur sabse chhoti 150 index 1 pe hai. | focus: 0
step: 2. Program | NearestDriver.java wahi rule chalata hai, concept-model tabhi jab comment mein likha ho. | focus: 1
step: 3. 1 | Output 1 se match karo, kyunki yahi checkpoint hai. | focus: 2
:::

Dooriyan 800, 150, aur 400 meter hain, aur sabse chhoti 150 index 1 pe hai. Is walk ko program se pehle likho. Output 1 tabhi meaningful hai jab aap bata sako kaun si line ne use banaya. Agar code mein loop hai, loop ki ek iteration paper pe likho, saari nahi, jab tak pattern na dikhe. Phir poora output milao. Yeh Ola ke production metric ka screenshot nahi hai.

Agar output match na ho, assumption check karo, phir operator. Off-by-one aksar tab aata hai jab aap remainder ko ignore karte ho ya boundary ko inclusive galat maan lete ho. Agar do dooriyan barabar hon, pehla index rehta hai, kyunki check strict less-than hai. Program ko tab tak edit mat karo jab tak paper wahi galat number na de. Warna aap code ko answer key bana rahe ho.

Yeh doosra program deep dive ka number nikalta hai: Dooriyan 800, 150, aur 400 meter hain, aur sabse chhoti 150 index 1 pe hai. Output 1 hai. Yeh bhi lesson assumption hai, Ola ka measured production counter nahi. Pehle paper pe wahi steps chalao, phir stdout se milao. Code ek hi public class hai, comment ke saath, aur khud khatam ho jaata hai.

```java NearestDriver.java run
public class NearestDriver {
    public static void main(String[] args) {
        // the match picks the smallest distance in the same map cell
        int[] distanceM = {800, 150, 400};
        int best = 0;
        for (int i = 1; i < distanceM.length; i++) {
            if (distanceM[i] < distanceM[best]) best = i;
        }
        System.out.println(best);
    }
}
```

**Expected output**

```output
1
```

## 7. Trade-offs

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Trade-offs
subtitle: Jaise Ola ek choice aur uski keemat dikhaye
nodes: Choice | Gain | Number
captions: pick | good | lesson
pill: ok | focus
step: 1. Choice | Choice yeh hai: rider ko us cell ki abhi sabse nazdeek car milti hai | focus: 0
step: 2. Gain | Gain ko user ke kaam se jodo, box ke naam se nahi. | focus: 1
step: 3. Number | Number 5000 location updates per second is gain ko justify karta hai ya nahi, yeh bolo. | focus: 2
:::

Trade-off ka matlab hai aap ek achhai ke saath ek nuksan maan ke chalte ho. Bar-bar location updates match ko fresh banati hain aur is lesson mein 5000 writes per second lagti hain. Kam updates sasti aur purani hoti hain. Dono taraf ko bina cost ke 'best' mat kaho. Interviewer cost poochhega. Is lesson ke numbers, 20000 writes aur 5000 location updates per second, batate hain kaun si taraf mehengi hai. Yeh Ola ki internal policy nahi hai. Aap assumption ke saath choice bolte ho, isliye kal assumption badle to choice bhi badal sakti hai.

### 7.1 Jo milta hai

:::steps
title: Jo milta hai
subtitle: Jaise Ola aur Jo milta hai
nodes: Choice | Gain | Number
captions: pick | good | lesson
pill: ok | focus
step: 1. Choice | Choice yeh hai: rider ko us cell ki abhi sabse nazdeek car milti hai | focus: 0
step: 2. Gain | Gain ko user ke kaam se jodo, box ke naam se nahi. | focus: 1
step: 3. Number | Number 5000 location updates per second is gain ko justify karta hai ya nahi, yeh bolo. | focus: 2
:::

rider ko us cell ki abhi sabse nazdeek car milti hai Yeh gain tab dikhta hai jab Driver ki location update accept karo. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 5000 ya 1 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. Ola ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.

Gain ko ek sentence mein bolo, phir cost ka intezaar karo. Lambi list of benefits se aap cost chhupaate ho. rider ko us cell ki abhi sabse nazdeek car milti hai Itna kaafi hai. Agla subsection nuksan batata hai. Dono ko ek saath yaad rakho, warna aap ek taraf ke lawyer ban jaate ho.

### 7.2 Jo dena padta hai

:::steps
title: Jo dena padta hai
subtitle: Jaise Ola aur Jo dena padta hai
nodes: Cost | When | Switch
captions: loss | assumption | other side
pill: ok | focus
step: 1. Cost | Cost yeh hai: drivers har 4 second mein point bhejte hain, jo 20000 drivers pe 5000 updates per second hai | focus: 0
step: 2. When | Yeh cost tab badhti hai jab lesson assumption ka ratio badle. | focus: 1
step: 3. Switch | Doosri taraf tab lo jab update rate location store ko bhar de, aur aap purana point seh sako, isliye yahi focus hai. | focus: 2
:::

drivers har 4 second mein point bhejte hain, jo 20000 drivers pe 5000 updates per second hai Is cost ko chhota dikhane ke liye 5000 ko mat badlo. Agar cost user ko galat result dikhati hai, to woh latency se bhi badi ho sakti hai. List ka pehla driver lene se 800 meter wali car ja sakti hai jab 150 meter wali khali ho. Bolo kaun sa user is cost ko mehsoos karta hai: Ek rider apni jagah se car maang raha hai. Agar koi user mehsoos nahi karta, shayad cost galat choose hui hai aur aap infrastructure ki inconvenience ko product ka nuksan bana rahe ho.

Switch ka rule pehle se likho. update rate location store ko bhar de, aur aap purana point seh sako Bina rule ke aap hamesha pehli choice pe atke rahoge, chahe 4 badal kar 1 ho jaaye. Interview ka aakhri line yeh ho: assumption, choice, cost, aur woh number jispe aap switch karoge. Phir ruko. Ola ka roadmap invent mat karo.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The three jobs are the functional scope for this ride hailing lesson. | Teen kaam is Ride Hailing lesson ka functional scope hain.
line: The lesson assumption says divide 20000 by 4 to get 5000. | Lesson assumption yeh hai ki 20000 ko 4 se divide karke 5000 milta hai.
line: Latency is the wait for one request. Throughput is how many finish per second. | Latency ek request ka wait hai. Throughput ek second mein kitne finish hote hain.
line: The deep-dive check prints 1. | Deep dive ka check 1 print karta hai.
line: I will say the gain and the cost before I call either side best. | Main kisi side ko best kehne se pehle gain aur cost dono bolunga, kyunki bina cost ke choice adhuri hai.
line: These figures are a lesson assumption, not a private Ola measurement. | Yeh figures lesson assumption hain, Ola ka private measurement nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Requirements.** Functional list ko verb se likho, box se nahi. Ek ride request banao. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Driver ki location update accept karo. Request ko us cell ke sabse nazdeek driver se milao. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh Ola ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.
- **2. Estimation.** Paper pe teen lines likho. 20000 ko 4 se divide karke 5000 milta hai. 20000 drivers har 4 second mein ek point bhejte hain, isliye update rate 20000 ko 4 se divide karke 5000 hai. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. Ola ke andar ki monitoring file se copy nahi hui.
- **3. API.** Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. POST /rides request banata hai. POST /locations driver ka point store karta hai. GET /rides/{id} match deta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.
- **4. Data model.** Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. Ride row mein id, rider, cell, status, aur driver id hai. Location row mein driver, cell, aur latest point hai. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. Location time batata hai ki point match ke liye kaafi fresh hai ya nahi. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.
- **5. High-level design.** Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: ride API, drivers ka cell index, aur location writer. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 5000 hai aur writes 20000 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.
- **6. Deep dive.** Mushkil hissa ek cell ke andar minimum doori chunna hai, jo pehla driver padh mein aa jaaye woh nahi. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 1. Index 0 se shuru karo. Pick tab badlo jab baad ki doori strictly chhoti ho. 150, 800 se chhoti hai aur 400 usse chhoti nahi, isliye pick 1 rehta hai. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.
- **7. Trade-offs.** rider ko us cell ki abhi sabse nazdeek car milti hai Yeh gain tab dikhta hai jab Driver ki location update accept karo. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 5000 ya 1 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. Ola ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.

## Practice Questions

1. Lesson assumption ka result kya hai? Pehli quantity 20000 hai, doosri 4.

:::answer
**Jawab:** Paper pe 20000 ko 4 se divide karke 5000 milta hai. Unit location updates per second hai.

1. Pehli quantity 20000 hai.
2. Doosri quantity 4 hai.
3. Hisaab: 20000 ko 4 se divide karke 5000 milta hai.
4. Yeh location updates per second hai, users nahi.

**Edges:** Agar pehli quantity 40000 ho jaaye aur divisor 4 rahe, to naya result 10000 hai.
:::

2. Deep dive program NearestDriver.java kya print karta hai, aur woh number kis rule se aata hai?

:::answer
**Jawab:** Output 1 hai. Rule ko paper pe ek line mein likho.

1. Input: dooriyan 800, 150, 400
2. Rule: Index 0 se shuru karo. Pick tab badlo jab baad ki doori strictly chhoti ho. 150, 800 se chhoti hai aur 400 usse chhoti nahi, isliye pick 1 rehta hai.
3. Paper ka result 1 hona chahiye.
4. Program se milao, program ko pehle answer mat banao.

**Edges:** Agar do dooriyan barabar hon, pehla index rehta hai, kyunki check strict less-than hai.
:::

3. Agar pehli quantity 20000 rahe aur doosri quantity 1 ho jaaye, naya result kya hai?

:::answer
**Jawab:** Doosri quantity badli, isliye operator dubara lagao.

1. Pehli quantity ab bhi 20000 hai.
2. Doosri quantity ab 1 hai.
3. Multiply ho to 20000 times 1 = 20000. Divide ho to 20000 / 1 = 20000.
4. Purana 5000 tabhi sahi rehta hai jab woh 20000 ke barabar ho.

**Edges:** Peak ko is naye rate mein mat jodna. Peak alag assumption hai.
:::

4. Client galat input bhejta hai. Kaun sa status, aur retry ka kya matlab hai?

:::answer
**Jawab:** Galat input 400 hai. Same input ka retry bekaar hai.

1. Location mein cell id nahi hai.
2. Status 400 hai.
3. Same body se retry result nahi badlega.
4. Client ko input badalna hai.

**Edges:** Agar row missing ho to 400 nahi, 404. Us id ki ride row nahi hai.
:::

5. Read path kis key se row dhoondhta hai?

:::answer
**Jawab:** Woh key jo client ke paas hoti hai aur unique hoti hai.

1. Ride id primary key hai jise rider poll karta hai. Locations driver id se keyed hain.
2. Create call yeh key likhti ya wapas karti hai.
3. Read call isi se lookup karti hai.
4. Duplicate key insert fail hona chahiye.

**Edges:** Agar client ke paas yeh key nahi hai, to ya index doosre column pe chahiye ya API key wapas kare.
:::

6. Aap pehli choice kab chhodoge?

:::answer
**Jawab:** Switch rule ko assumption ke number se jodo.

1. Abhi choice: rider ko us cell ki abhi sabse nazdeek car milti hai
2. Cost: drivers har 4 second mein point bhejte hain, jo 20000 drivers pe 5000 updates per second hai
3. Switch jab update rate location store ko bhar de, aur aap purana point seh sako
4. Tab tak 20000 aur 5000 wali assumption pe pehli choice rakho.

**Edges:** Agar 4 badal kar 1 ho jaaye, switch rule dobara padho. Purana decision automatic nahi rehta.
:::

## Assignment

Apni copy mein pehli quantity ko 40000 kar do aur doosri quantity 4 same rakho. Naya result paper pe nikalo, phir estimation program ke numbers badal kar output milao. Deep dive program ko mat chhedo. Neeche ek line likho ki naya result bhi lesson assumption hai, Ola ka traffic nahi, aur switch rule (update rate location store ko bhar de, aur aap purana point seh sako) is naye result pe phir se padhna hai.

## Q&A

:::qa
Ride Hailing ke functional requirements kya hain?
---
Teen kaam hain. Ek ride request banao. Driver ki location update accept karo. Request ko us cell ke sabse nazdeek driver se milao. Inhe user ke result se check karo, box ke naam se nahi.

Agar pehla kaam chal jaaye aur doosra galat result de, design fail hai. Scalable hona functional requirement nahi hai, kyunki woh load ki baat hai. Yeh Ola ki private feature list nahi hai.
:::

:::qa
Lesson assumption ka read rate kaise nikalte ho?
---
Hisaab yeh hai: 20000 ko 4 se divide karke 5000 milta hai. Unit location updates per second hai. Pehli quantity ka matlab is city lesson mein gina hua ek driver Program 5000 print karta hai, paper ke baad.

Yeh Ola ka QPS nahi hai. Peak is number ke andar chhupa hua nahi hai. Assumption badlo to operator dubara lagao, purana 5000 mat bolna jaise woh ab bhi sach ho. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.
:::

:::qa
Client galat input bheje to kya karte ho?
---
400 do. Location mein cell id nahi hai. Same input se retry bekaar hai, client ko input badalna hai. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.

404 alag hai. Us id ki ride row nahi hai. 500 ko 400 mat banao. Stack trace client ko mat do. Yeh lesson contract hai, Ola ka asli error catalog nahi. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.
:::

:::qa
Primary key kya hai aur kyun?
---
Ride id primary key hai jise rider poll karta hai. Locations driver id se keyed hain. Read path isi se row dhoondhta hai, isliye key aur common read ek hi hone chahiye.

Duplicate key pe insert fail hona chahiye. Full table scan 5000 location updates per second pe mahanga hai. Yeh Ola ka schema nahi hai. Extra column tabhi jodo jab koi call use padhe.
:::

:::qa
Deep dive mein aap kya chalate ho?
---
Mushkil hissa ek cell ke andar minimum doori chunna hai, jo pehla driver padh mein aa jaaye woh nahi. Program ka output 1 hai. Index 0 se shuru karo. Pick tab badlo jab baad ki doori strictly chhoti ho. 150, 800 se chhoti hai aur 400 usse chhoti nahi, isliye pick 1 rehta hai.

List ka pehla driver lene se 800 meter wali car ja sakti hai jab 150 meter wali khali ho. Yahan naya box mat kholo. Ek mechanism ko paper pe chalao, phir program se milao. Yeh Ola ka internal algorithm nahi hai.
:::

:::qa
Trade-off kya hai?
---
Bar-bar location updates match ko fresh banati hain aur is lesson mein 5000 writes per second lagti hain. Kam updates sasti aur purani hoti hain. Gain: rider ko us cell ki abhi sabse nazdeek car milti hai Cost: drivers har 4 second mein point bhejte hain, jo 20000 drivers pe 5000 updates per second hai

Switch jab update rate location store ko bhar de, aur aap purana point seh sako Assumption 20000 writes aur 5000 location updates per second hai. Yeh Ola ki policy nahi hai. Cost ko chhota dikhane ke liye number mat badlo.
:::

