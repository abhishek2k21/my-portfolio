---
title: "File Storage"
slug: file-storage
section: system-design-cases
description: "File storage metadata database mein rakhta hai aur bytes chunks mein, kyunki badi file ek hi row mein nahi aati. Is lesson mein 4 MB file 1 MB ke 4 chunks ban ti hai."
tags: [file-storage, system-design, case-study]
---

## Introduction

Is chapter mein aap woh system design karte ho jisme ek uploaded file jo chunks mein hai aur metadata uske bagal mein hai, us tarah jaise ek chhota interview hota hai. Ek insaan 4 MB file upload kar raha hai. Teen functional kaam yeh hain. File metadata banao aur id lo. Bytes chunks mein upload karo. Id se file download karo, popular ho to edge se. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein finish hone wale kaam ka count hai. Shard ka matlab data ka ek tukda hai, replica ka matlab us data ki copy hai, aur idempotency ka matlab hai ki same request dobara aaye to kaam do baar na ho. In sab ko is case mein tab use karenge jab woh is design ka hissa hon. Yeh Google ka andar ka system nahi hai.

Numbers lesson assumption hain. 50 ko 4 se multiply karke 200 milta hai. Unit megabytes per second hai. Pehli quantity ka matlab hai ek upload Doosri ka matlab hai 4 MB, is lesson ka average size Deep dive ka alag number 4 hai. 4 MB file ko 1 MB chunks se baantne pe 4 chunks chahiye, upar round karke. Inhe Google ke private traffic se mat jodo. Aap inhe paper pe nikal sakte ho, aur program checkpoint hai. Saat sections ka order fix hai: requirements, estimation, API, data model, high-level design, deep dive, trade-offs.

## 1. Requirements

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Requirements
subtitle: Jaise Google ek file 1 MB chunks mein bant-te hue dikhaye
nodes: Person | Job | Done
captions: who | action | result
pill: ok | focus
step: 1. Person | Ek insaan 4 MB file upload kar raha hai., isliye design unke kaam se shuru hota hai. | focus: 0
step: 2. Job | Teen kaam likhe hain, kyunki scope ek se zyada hai. | focus: 1
step: 3. Done | Kaam tab done hai jab result sahi ho, sirf 200 status se nahi. | focus: 2
:::

Requirements do hisse mein bat'te hain, aur pehla hissa functional hai, matlab user kaun sa kaam khatam kar sake. Is ek uploaded file jo chunks mein hai aur metadata uske bagal mein hai mein teen kaam hain. File metadata banao aur id lo. Bytes chunks mein upload karo. Id se file download karo, popular ho to edge se. Agar pehla kaam pass ho jaaye aur doosra galat result de, to product toota hua hai, chahe machines up hon. Doosra hissa non-functional hai: kitni der, kitna load, aur kaun si galti bardasht nahi. Jo chunk fail ho, poori file dobara bheje bina resume ho. Yeh Google ki private requirement list nahi hai. Yeh lesson ka scope hai, isliye aap isi scope ke bahar microservices ka naam abhi nahi jodte.

### 1.1 Functional kaam

:::steps
title: Functional kaam
subtitle: Jaise Google aur Functional kaam
nodes: Person | Job | Done
captions: who | action | result
pill: ok | focus
step: 1. Person | Ek insaan 4 MB file upload kar raha hai., isliye design unke kaam se shuru hota hai. | focus: 0
step: 2. Job | Teen kaam likhe hain, kyunki scope ek se zyada hai. | focus: 1
step: 3. Done | Kaam tab done hai jab result sahi ho, sirf 200 status se nahi. | focus: 2
:::

Functional list ko verb se likho, box se nahi. File metadata banao aur id lo. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Bytes chunks mein upload karo. Id se file download karo, popular ho to edge se. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh Google ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.

Ek galat functional jawab yeh hai ki 'system scalable ho'. Woh non-functional line hai, kaam nahi. Kaam woh hai jo aap demo kar sako: 4 MB file aur 1 MB chunk size se 4 chunks bante hain. Demo ke bina requirement ek wish hai. Isliye aap example input aur example output bhi soch ke rakhte ho, chahe API section mein likho. Agar demo galat output dikhaye, aap aur servers add karke use theek nahi kar sakte. Pehle sahi result, phir load.

### 1.2 Non-functional seema

:::steps
title: Non-functional seema
subtitle: Jaise Google aur Non-functional seema
nodes: Wait | Rate | Miss
captions: latency | throughput | failure
pill: ok | focus
step: 1. Wait | Latency ek request ka wait hai, is lesson mein use hum feel ke naam se nahi chhodte. | focus: 0
step: 2. Rate | Throughput ek second mein finish hone wala kaam hai, yahan megabytes per second. | focus: 1
step: 3. Miss | Jo galti bardasht nahi, woh yeh hai: file ko complete mark karna jab ek chunk abhi missing ho. | focus: 2
:::

Non-functional lines ko number chahiye, warna woh slogan hain. Jo chunk fail ho, poori file dobara bheje bina resume ho. Yeh lesson har second 50 uploads maanta hai, har ek 4 MB. file ko complete mark karna jab ek chunk abhi missing ho. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein kitne kaam finish hote hain. In dono ko ek word 'fast' mein mat ghulao. Google ka private SLA yahan nahi hai. Jo number hai woh agle section ki lesson assumption se aayega, isliye yahan aap unit ka naam lete ho aur wahan aap multiply karte ho.

Ek aur non-functional point availability ka hai, lekin use CAP chapter ke bina adhoora mat chhodo agar aap partition ki baat karte ho. Is case mein itna kaafi hai ki Yeh lesson har second 50 uploads maanta hai, har ek 4 MB. Aap percent uptime invent karke Google ka mat banao. Bolo 'lesson assumption' aur woh condition jisme aap fail karna accept karte ho. Fail-open aur fail-closed ka farak deep dive ya trade-off mein aayega. Yahan sirf yeh likho ki kaun sa galat result user ko nahi dikhana.

## 2. Estimation

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Estimation
subtitle: Jaise Google lesson assumption ka hisaab dikhaye
nodes: Writes | Each | Rate
captions: 50 | 4 | 200
pill: ok | focus
step: 1. First | Pehli quantity 50 hai, kyunki yahi lesson ki shuruaat hai. | focus: 0
step: 2. Second | Doosri quantity 4 hai, isliye isi se multiply ya divide hota hai. | focus: 1
step: 3. Result | Result 200 hai, matlab megabytes per second. | focus: 2
:::

Estimation ka pehla sentence assumption hai, dashboard nahi. Pehli quantity ka matlab hai ek upload Doosri quantity ka matlab hai 4 MB, is lesson ka average size Lesson assumption: 50 ko 4 se multiply karke 200 milta hai. Result 200 megabytes per second hai. Program yahi 200 print karta hai. Yeh Google ka traffic nahi hai. Aap unit likhe bina 200 ko logo ki sankhya mat bana dena. Throughput ek rate hai, headcount nahi.

### 2.1 Paper pe hisaab

:::steps
title: Paper pe hisaab
subtitle: Jaise Google aur Paper pe hisaab
nodes: Writes | Each | Rate
captions: 50 | 4 | 200
pill: ok | focus
step: 1. First | Pehli quantity 50 hai, kyunki yahi lesson ki shuruaat hai. | focus: 0
step: 2. Second | Doosri quantity 4 hai, isliye isi se multiply ya divide hota hai. | focus: 1
step: 3. Result | Result 200 hai, matlab megabytes per second. | focus: 2
:::

Paper pe teen lines likho. 50 ko 4 se multiply karke 200 milta hai. har second 50 uploads, har ek 4 MB, isliye 200 MB har second. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. Google ke andar ki monitoring file se copy nahi hui.

Agar pehli quantity 100 ho jaaye aur doosri 4 rahe, to naya result 400 hai. Purana 200 yaad rakhna bekaar hai jab assumption badle. Isliye aap formula yaad rakho, output ko ratta mat banao. Peak alag assumption hogi. Is lesson mein diya hua number average jaisa seedha hisaab hai, peak ko chupke se 200 ke andar mat gino.

### 2.2 Program se check

:::steps
title: Program se check
subtitle: Jaise Google aur Program se check
nodes: Source | Run | Match
captions: fixed ints | java | 200
pill: ok | focus
step: 1. Source | Numbers source mein fixed hain, isliye har run same hai. | focus: 0
step: 2. Run | Program scanner nahi chalata, kyunki input se output badalta nahi chahiye. | focus: 1
step: 3. Match | Stdout 200 hai, use paper se milao. | focus: 2
:::

Program tabhi trust ke layak hai jab aapne pehle paper pe wahi number nikal liya ho. har second 50 uploads, har ek 4 MB, isliye 200 MB har second. Output 200 ek checkpoint hai, naya revelation nahi. Agar aap program ko pehle chala kar number yaad karte ho, aap agle assumption pe atak jaoge. Comment padho. Wahan lesson assumption likha hai. Google ka naam comment mein claim ki tarah nahi hai.

Doosra program, FileChunks.java, estimation ka substitute nahi hai. Woh deep dive ka number 4 nikalta hai. Dono outputs ko ek dusre se add mat karna jab tak units same na hon. 200 aur 4 alag sawal hain. Isliye estimation section mein sirf pehla program baithta hai. Doosra baad mein aayega, jab aap mechanism samjha chuke ho.

Yeh program ek uploaded file jo chunks mein hai aur metadata uske bagal mein hai ke estimation ka ek hisaab chalata hai. Lesson assumption yeh hai: har second 50 uploads, har ek 4 MB, isliye 200 MB har second. Output 200 hai. Yeh Google ka private QPS ya storage number nahi hai, kyunki numbers source mein fixed hain taaki aap paper se match kar sako. Scanner nahi hai. Unit ko aap sentence mein wapas lagate ho, program sirf integer ya integers print karta hai.

```java UploadMbps.java run
public class UploadMbps {
    public static void main(String[] args) {
        // lesson assumption: 50 uploads per second at 4 MB each
        long mbPerSec = 50L * 4;
        System.out.println(mbPerSec);
    }
}
```

**Expected output**

```output
200
```

## 3. API

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: API
subtitle: Jaise Google client ko dikhne wale paths dikhaye
nodes: Create | Read | Code
captions: write | read | status
pill: ok | focus
step: 1. Create | Create wala call write hai: ek upload | focus: 0
step: 2. Read | Read wala call woh hai jiska rate 200 hai, kyunki reads zyada hain. | focus: 1
step: 3. Code | Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake. | focus: 2
:::

API resources ke naam se banti hai, verbs ke path se nahi. Is case ki do calls yeh hain. POST /files metadata banata hai. PUT ek chunk upload karta hai. GET /files/{id} download karta hai. Status code batata hai client agla kya kare. 400 ka matlab declared size missing hai. 404 ka matlab woh file id hai hi nahi. Path mein secret mat daalo, kyunki logs URL ko rakh lete hain. Yeh Google ka asli public API document nahi hai. Yeh lesson ka chhota contract hai, isliye do calls kaafi hain.

### 3.1 Do resources

:::steps
title: Do resources
subtitle: Jaise Google aur Do resources
nodes: Create | Read | Code
captions: write | read | status
pill: ok | focus
step: 1. Create | Create wala call write hai: ek upload | focus: 0
step: 2. Read | Read wala call woh hai jiska rate 200 hai, kyunki reads zyada hain. | focus: 1
step: 3. Code | Status code body se alag hai, isliye client bina body parse kiye bhi branch kar sake. | focus: 2
:::

Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. POST /files metadata banata hai. PUT ek chunk upload karta hai. GET /files/{id} download karta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.

Response mein wahi fields hon jo client ko agle step ke liye chahiye, poori row nahi. Client ko file id chahiye aur kaun se chunk indexes abhi missing hain. Extra fields chipkaane se aap internal column ko public bana dete ho, aur baad mein use hata nahi paate. Pagination ya cursor tab chahiye jab list lambi ho. Is case mein chunk indexes chhoti sequence hai, missing set ki tarah, public catalog nahi. Yeh sab lesson contract hai. Google ke production JSON ka shape guess mat karo.

### 3.2 Galat input aur missing row

:::steps
title: Galat input aur missing row
subtitle: Jaise Google aur Galat input aur missing row
nodes: 400 | 404 | Client
captions: bad input | missing | next step
pill: ok | focus
step: 1. 400 | 400 tab hai jab input hi galat ho. Declared size missing hai. | focus: 0
step: 2. 404 | 404 tab hai jab resource na mile. Us id ki file row nahi hai. | focus: 1
step: 3. Client | Client ko message se pata chalna chahiye ki retry kare ya input badle, kyunki code akela adhoora hota hai. | focus: 2
:::

400 aur 404 ko ek 'error' mein mat milaao. 400 ka matlab declared size missing hai. 404 ka matlab woh file id hai hi nahi. 400 pe retry bina badle hue input ke bekaar hai. 404 pe retry tab tak bekaar hai jab tak koi create na ho. 500 tab hai jab server khud toot jaaye. Use 400 mat banao, kyunki client apna input theek karke 500 ko nahi hara payega. Is lesson mein hum 500 ko count nahi kar rahe. Hum client ki galtiyon ko alag rakh rahe hain.

Body mein ek short code aur ek sentence rakho jo next action bole. Declared size missing hai. Us id ki file row nahi hai. Stack trace client ko mat do. Stack trace aapka internal path bataati hai aur user ko agla step nahi batati. Idempotency, matlab same request dobara karne se kaam do baar na ho, API ka alag rule hai. Yahan use tab mention karo jab write retry ho sakti hai. Is case mein write retry ka risk yeh hai: usi index ka chunk retry us chunk ko replace kare, metadata mein bytes ki doosri copy na jode.

## 4. Data model

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Data model
subtitle: Jaise Google row aur uski key dikhaye
nodes: Table | Fields | Call
captions: name | columns | who reads
pill: ok | focus
step: 1. Table | Table ka kaam yeh hai: File row mein id, name, size, aur owner hai. Chunk row mein file id, index, aur byte location hai. Replica doosri byte copy hoti, doosri metadata row nahi. | focus: 0
step: 2. Fields | Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai. | focus: 1
step: 3. Call | Har field ke saamne yeh socho ki kaun sa API call use karega. | focus: 2
:::

Data model woh rows hain jinpe API ke dono calls tikte hain. File row mein id, name, size, aur owner hai. Chunk row mein file id, index, aur byte location hai. Replica doosri byte copy hoti, doosri metadata row nahi. Primary key woh column hai jo ek row ko doosri se alag karti hai. File id primary key hai. Chunks file id plus index se milte hain. Bina key ke aap do rows ko ek maan loge ya ek row ko do. Yeh Google ka schema dump nahi hai. Yeh lesson ki kam se kam table hai, isliye extra columns tabhi jodna jab koi call unhe padhti ho.

### 4.1 Kaun si row

:::steps
title: Kaun si row
subtitle: Jaise Google aur Kaun si row
nodes: Table | Fields | Call
captions: name | columns | who reads
pill: ok | focus
step: 1. Table | Table ka kaam yeh hai: File row mein id, name, size, aur owner hai. Chunk row mein file id, index, aur byte location hai. Replica doosri byte copy hoti, doosri metadata row nahi. | focus: 0
step: 2. Fields | Sirf woh fields rakho jinhe koi call padhti ya likhti hai, kyunki extra column bhoj hai. | focus: 1
step: 3. Call | Har field ke saamne yeh socho ki kaun sa API call use karega. | focus: 2
:::

Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. File row mein id, name, size, aur owner hai. Chunk row mein file id, index, aur byte location hai. Replica doosri byte copy hoti, doosri metadata row nahi. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. Completed time tab set hoti hai jab 0 se n-1 tak har chunk index maujood ho. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.

Ek row mein do alag facts mat ghusaao agar unki life alag hai. Metadata chhota hai aur aksar query hota hai. Bytes bade hain aur metadata row mein nahi baithne chahiye. Alag life ka matlab hai ek fact update hota hai aur doosra nahi. Unhe ek row mein rakhoge to lock aur stale data ek saath aayenge. Is lesson mein hum ek primary table pe rukte hain taaki picture chhoti rahe. Doosri table ka naam tab lo jab pehli row ke andar list ghusne lage.

### 4.2 Key aur lookup

:::steps
title: Key aur lookup
subtitle: Jaise Google aur Key aur lookup
nodes: Key | Lookup | Miss
captions: unique | read path | 404
pill: ok | focus
step: 1. Key | Key yeh hai: File id primary key hai. Chunks file id plus index se milte hain. | focus: 0
step: 2. Lookup | Read call isi key se row maangti hai, isliye index bhi isi pe socho. | focus: 1
step: 3. Miss | Key na mile to 404 hai, khaali row nahi. | focus: 2
:::

Key choose karte waqt yeh poochho ki read path ke paas woh value hai ya nahi. File id primary key hai. Chunks file id plus index se milte hain. Agar client ke paas sirf doosra identifier hai, to ya to aap doosra index banate ho ya API ko pehli key wapas deni padti hai. Random key aur sequential key ka farak deep dive mein hai jab order ya guessability matter kare. Yahan itna hai ki key unique honi chahiye. Duplicate key pe insert fail hona chahiye, chup chaap doosri row nahi.

Lookup ko poori table scan mat banana. 200 megabytes per second pe scan mahanga hai, kyunki har read saari rows ko chhuta hai. Key pe index se aap seedha row pe pahunchte ho. Yeh SQL course wala idea hai, yahan sirf itna yaad dilana hai. Agar aap key galat choose karte ho, index bhi galat column pe lag jaayega aur read path slow ho jayega. Isliye key aur sabse common read ek hi hone chahiye.

## 5. High-level design

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: High-level design
subtitle: Jaise Google teen boxes ka rasta dikhaye
nodes: Client | Service | Store
captions: calls | decides | remembers
pill: ok | focus
step: 1. Client | Ek insaan 4 MB file upload kar raha hai. client hai. | focus: 0
step: 2. Service | Service rule lagati hai, jaise validation aur key banana. | focus: 1
step: 3. Store | Store yaad rakhta hai. Teen boxes hain: metadata API, bytes ka object store, aur popular downloads ke liye edge. | focus: 2
:::

High-level design teen boxes mein fit hona chahiye, warna aap detail mein kho jaoge. Teen boxes hain: metadata API, bytes ka object store, aur popular downloads ke liye edge. Write path: metadata row banao, chunks upload karo, aur jab count mil jaaye complete mark karo. Read path usi data ko key se padhta hai, aur agar cache box hai to pehle cache. Boxes ke beech ek hi line se yeh mat kaho ki 'phir magic hota hai'. 200 megabytes per second read path pe hain, writes 50 per second. Yeh Google ka architecture diagram nahi hai.

### 5.1 Teen boxes

:::steps
title: Teen boxes
subtitle: Jaise Google aur Teen boxes
nodes: Client | Service | Store
captions: calls | decides | remembers
pill: ok | focus
step: 1. Client | Ek insaan 4 MB file upload kar raha hai. client hai. | focus: 0
step: 2. Service | Service rule lagati hai, jaise validation aur key banana. | focus: 1
step: 3. Store | Store yaad rakhta hai. Teen boxes hain: metadata API, bytes ka object store, aur popular downloads ke liye edge. | focus: 2
:::

Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: metadata API, bytes ka object store, aur popular downloads ke liye edge. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 200 hai aur writes 50 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.

Failure bhi box ke saath bolo. Store down ho to writes rukte hain. Service down ho to client ko 500 milta hai, 400 nahi. Cache down ho to read store pe ja sakta hai, slow hoke, agar aapne aisa likha ho. Agar ek chunk upload fail ho, baaki chunks rehte hain, aur client sirf missing index retry karta hai. Is line ke bina aapne sirf happy path draw kiya hai. Interviewer agla sawal wahi poochhta hai.

### 5.2 Write aur read ka rasta

:::steps
title: Write aur read ka rasta
subtitle: Jaise Google aur Write aur read ka rasta
nodes: Write | Store | Read
captions: create | row | fetch
pill: ok | focus
step: 1. Write | Write path: metadata row banao, chunks upload karo, aur jab count mil jaaye complete mark karo. | focus: 0
step: 2. Store | Store tabhi commit maano jab key unique ho, kyunki duplicate chup jaata hai. | focus: 1
step: 3. Read | Read path key se aata hai aur 200 megabytes per second yahin se guzarte hain. | focus: 2
:::

Write path ko numbered steps mein bolo. metadata row banao, chunks upload karo, aur jab count mil jaaye complete mark karo. Beech mein validation Declared size missing hai. pe rukni chahiye, store tak mat jaane do. Read path ulta hai: key lo, row nikaalo, na mile to Us id ki file row nahi hai. Dono paths ko ek diagram mein alag arrows se dikhao. Ek hi arrow se aap create aur redirect ko mix kar doge.

Read path ko write path jitna bhaari mat banao. Reads 4 guna zyada hain is assumption mein, isliye unka rasta chhota hona chahiye. Agar har read pe aap doosri service se permission poochhte ho, aapne 200 extra calls bana di. Garam file ka download edge pe lage, har byte origin se na khinche. Permission ya extra lookup tabhi rakho jab bina uske galat result user tak pahunchta ho. Warna use write path pe ek baar karo aur row mein result rakh do.

## 6. Deep dive

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Deep dive
subtitle: Jaise Google round-up divide se chunks ginte hue dikhaye
nodes: Input | Rule | Risk
captions: given | step | break
pill: ok | focus
step: 1. Input | Input lesson numbers hain, Google ka live feed nahi. | focus: 0
step: 2. Rule | Rule yeh hai: chunks (fileMb + chunkMb - 1) / chunkMb hai. 4 plus 1 minus 1, ko 1 se divide, 4 hai. | focus: 1
step: 3. Risk | Risk yeh hai: 4 ko 1 se integer divide theek hai, lekin 5 MB file aur 2 MB chunks pe 3 chunks chahiye, aur seedha 5/2 = 2 tail gira deta hai. | focus: 2
:::

Deep dive us ek jagah pe rukta hai jahan design toot sakta hai. Mushkil hissa yeh hai ki file ko kitne chunks chahiye, upar round karke taaki remainder ka bhi ek chunk ho. Program is hisse ka number 4 nikalta hai. 4 MB file ko 1 MB chunks se baantne pe 4 chunks chahiye, upar round karke. Baaki boxes ko yahan dobara mat draw karo. Interviewer ne high-level maan liya. Ab woh yeh dekhna chahta hai ki aap ek mechanism ko steps mein chala sakte ho. Yeh Google ka internal algorithm claim nahi hai.

### 6.1 Woh ek mechanism

:::steps
title: Woh ek mechanism
subtitle: Jaise Google aur Woh ek mechanism
nodes: Input | Rule | Risk
captions: given | step | break
pill: ok | focus
step: 1. Input | Input lesson numbers hain, Google ka live feed nahi. | focus: 0
step: 2. Rule | Rule yeh hai: chunks (fileMb + chunkMb - 1) / chunkMb hai. 4 plus 1 minus 1, ko 1 se divide, 4 hai. | focus: 1
step: 3. Risk | Risk yeh hai: 4 ko 1 se integer divide theek hai, lekin 5 MB file aur 2 MB chunks pe 3 chunks chahiye, aur seedha 5/2 = 2 tail gira deta hai. | focus: 2
:::

Mushkil hissa yeh hai ki file ko kitne chunks chahiye, upar round karke taaki remainder ka bhi ek chunk ho. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 4. chunks (fileMb + chunkMb - 1) / chunkMb hai. 4 plus 1 minus 1, ko 1 se divide, 4 hai. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.

Risk ko number se jodo. 4 ko 1 se integer divide theek hai, lekin 5 MB file aur 2 MB chunks pe 3 chunks chahiye, aur seedha 5/2 = 2 tail gira deta hai. Agar yeh risk rare hai, bolo kitni rare, lesson assumption ke hisaab se, na ki 'kabhi kabhi'. Agar aap risk ko chhupa kar sirf happy number 4 dikhate ho, interviewer edge poochhega aur aapke paas line nahi hogi. Edge ko abhi likh lo, practice mein bhi yahi aayega.

### 6.2 Number check

:::steps
title: Number check
subtitle: Jaise Google aur Number check
nodes: Paper | Program | 4
captions: by hand | java | stdout
pill: ok | focus
step: 1. Paper | Paper pe 4 MB file ko 1 MB chunks se baantne pe 4 chunks chahiye, upar round karke. | focus: 0
step: 2. Program | FileChunks.java wahi rule chalata hai, concept-model tabhi jab comment mein likha ho. | focus: 1
step: 3. 4 | Output 4 se match karo, kyunki yahi checkpoint hai. | focus: 2
:::

4 MB file ko 1 MB chunks se baantne pe 4 chunks chahiye, upar round karke. Is walk ko program se pehle likho. Output 4 tabhi meaningful hai jab aap bata sako kaun si line ne use banaya. Agar code mein loop hai, loop ki ek iteration paper pe likho, saari nahi, jab tak pattern na dikhe. Phir poora output milao. Yeh Google ke production metric ka screenshot nahi hai.

Agar output match na ho, assumption check karo, phir operator. Off-by-one aksar tab aata hai jab aap remainder ko ignore karte ho ya boundary ko inclusive galat maan lete ho. 5 MB file aur 2 MB chunks ko 3 chahiye, kyunki (5 + 2 - 1) / 2 = 3. Program ko tab tak edit mat karo jab tak paper wahi galat number na de. Warna aap code ko answer key bana rahe ho.

Yeh doosra program deep dive ka number nikalta hai: 4 MB file ko 1 MB chunks se baantne pe 4 chunks chahiye, upar round karke. Output 4 hai. Yeh bhi lesson assumption hai, Google ka measured production counter nahi. Pehle paper pe wahi steps chalao, phir stdout se milao. Code ek hi public class hai, comment ke saath, aur khud khatam ho jaata hai.

```java FileChunks.java run
public class FileChunks {
    public static void main(String[] args) {
        // a 4 MB file split into 1 MB chunks
        int fileMb = 4;
        int chunkMb = 1;
        int chunks = (fileMb + chunkMb - 1) / chunkMb;
        System.out.println(chunks);
    }
}
```

**Expected output**

```output
4
```

## 7. Trade-offs

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Trade-offs
subtitle: Jaise Google ek choice aur uski keemat dikhaye
nodes: Choice | Gain | Number
captions: pick | good | lesson
pill: ok | focus
step: 1. Choice | Choice yeh hai: failed upload ek chunk retry karta hai, poore 4 MB ko nahi | focus: 0
step: 2. Gain | Gain ko user ke kaam se jodo, box ke naam se nahi. | focus: 1
step: 3. Number | Number 200 megabytes per second is gain ko justify karta hai ya nahi, yeh bolo. | focus: 2
:::

Trade-off ka matlab hai aap ek achhai ke saath ek nuksan maan ke chalte ho. Chhote chunks aasaan resume karte hain aur zyada metadata banate hain. Ek bada blob simple hai aur pehle byte se restart maangta hai. Dono taraf ko bina cost ke 'best' mat kaho. Interviewer cost poochhega. Is lesson ke numbers, 50 writes aur 200 megabytes per second, batate hain kaun si taraf mehengi hai. Yeh Google ki internal policy nahi hai. Aap assumption ke saath choice bolte ho, isliye kal assumption badle to choice bhi badal sakti hai.

### 7.1 Jo milta hai

:::steps
title: Jo milta hai
subtitle: Jaise Google aur Jo milta hai
nodes: Choice | Gain | Number
captions: pick | good | lesson
pill: ok | focus
step: 1. Choice | Choice yeh hai: failed upload ek chunk retry karta hai, poore 4 MB ko nahi | focus: 0
step: 2. Gain | Gain ko user ke kaam se jodo, box ke naam se nahi. | focus: 1
step: 3. Number | Number 200 megabytes per second is gain ko justify karta hai ya nahi, yeh bolo. | focus: 2
:::

failed upload ek chunk retry karta hai, poore 4 MB ko nahi Yeh gain tab dikhta hai jab Bytes chunks mein upload karo. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 200 ya 4 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. Google ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.

Gain ko ek sentence mein bolo, phir cost ka intezaar karo. Lambi list of benefits se aap cost chhupaate ho. failed upload ek chunk retry karta hai, poore 4 MB ko nahi Itna kaafi hai. Agla subsection nuksan batata hai. Dono ko ek saath yaad rakho, warna aap ek taraf ke lawyer ban jaate ho.

### 7.2 Jo dena padta hai

:::steps
title: Jo dena padta hai
subtitle: Jaise Google aur Jo dena padta hai
nodes: Cost | When | Switch
captions: loss | assumption | other side
pill: ok | focus
step: 1. Cost | Cost yeh hai: har piece ki chunk row store karni padti hai, yahan ek file ki 4 rows | focus: 0
step: 2. When | Yeh cost tab badhti hai jab lesson assumption ka ratio badle. | focus: 1
step: 3. Switch | Doosri taraf tab lo jab files bahut chhoti hon aur chunks ka metadata file dobara bhejne se mehnga ho, isliye yahi focus hai. | focus: 2
:::

har piece ki chunk row store karni padti hai, yahan ek file ki 4 rows Is cost ko chhota dikhane ke liye 200 ko mat badlo. Agar cost user ko galat result dikhati hai, to woh latency se bhi badi ho sakti hai. 4 ko 1 se integer divide theek hai, lekin 5 MB file aur 2 MB chunks pe 3 chunks chahiye, aur seedha 5/2 = 2 tail gira deta hai. Bolo kaun sa user is cost ko mehsoos karta hai: Ek insaan 4 MB file upload kar raha hai. Agar koi user mehsoos nahi karta, shayad cost galat choose hui hai aur aap infrastructure ki inconvenience ko product ka nuksan bana rahe ho.

Switch ka rule pehle se likho. files bahut chhoti hon aur chunks ka metadata file dobara bhejne se mehnga ho Bina rule ke aap hamesha pehli choice pe atke rahoge, chahe 4 badal kar 1 ho jaaye. Interview ka aakhri line yeh ho: assumption, choice, cost, aur woh number jispe aap switch karoge. Phir ruko. Google ka roadmap invent mat karo.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The three jobs are the functional scope for this file storage lesson. | Teen kaam is File Storage lesson ka functional scope hain.
line: The lesson assumption says multiply 50 by 4 to get 200. | Lesson assumption yeh hai ki 50 ko 4 se multiply karke 200 milta hai.
line: Latency is the wait for one request. Throughput is how many finish per second. | Latency ek request ka wait hai. Throughput ek second mein kitne finish hote hain.
line: The deep-dive check prints 4. | Deep dive ka check 4 print karta hai.
line: I will say the gain and the cost before I call either side best. | Main kisi side ko best kehne se pehle gain aur cost dono bolunga, kyunki bina cost ke choice adhuri hai.
line: These figures are a lesson assumption, not a private Google measurement. | Yeh figures lesson assumption hain, Google ka private measurement nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Requirements.** Functional list ko verb se likho, box se nahi. File metadata banao aur id lo. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Bytes chunks mein upload karo. Id se file download karo, popular ho to edge se. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh Google ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.
- **2. Estimation.** Paper pe teen lines likho. 50 ko 4 se multiply karke 200 milta hai. har second 50 uploads, har ek 4 MB, isliye 200 MB har second. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. Google ke andar ki monitoring file se copy nahi hui.
- **3. API.** Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. POST /files metadata banata hai. PUT ek chunk upload karta hai. GET /files/{id} download karta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.
- **4. Data model.** Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. File row mein id, name, size, aur owner hai. Chunk row mein file id, index, aur byte location hai. Replica doosri byte copy hoti, doosri metadata row nahi. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. Completed time tab set hoti hai jab 0 se n-1 tak har chunk index maujood ho. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.
- **5. High-level design.** Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: metadata API, bytes ka object store, aur popular downloads ke liye edge. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 200 hai aur writes 50 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.
- **6. Deep dive.** Mushkil hissa yeh hai ki file ko kitne chunks chahiye, upar round karke taaki remainder ka bhi ek chunk ho. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 4. chunks (fileMb + chunkMb - 1) / chunkMb hai. 4 plus 1 minus 1, ko 1 se divide, 4 hai. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.
- **7. Trade-offs.** failed upload ek chunk retry karta hai, poore 4 MB ko nahi Yeh gain tab dikhta hai jab Bytes chunks mein upload karo. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 200 ya 4 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. Google ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.

## Practice Questions

1. Lesson assumption ka result kya hai? Pehli quantity 50 hai, doosri 4.

:::answer
**Jawab:** Paper pe 50 ko 4 se multiply karke 200 milta hai. Unit megabytes per second hai.

1. Pehli quantity 50 hai.
2. Doosri quantity 4 hai.
3. Hisaab: 50 ko 4 se multiply karke 200 milta hai.
4. Yeh megabytes per second hai, users nahi.

**Edges:** Agar pehli quantity 100 ho jaaye aur doosri 4 rahe, to naya result 400 hai.
:::

2. Deep dive program FileChunks.java kya print karta hai, aur woh number kis rule se aata hai?

:::answer
**Jawab:** Output 4 hai. Rule ko paper pe ek line mein likho.

1. Input: file 4 MB aur chunk 1 MB
2. Rule: chunks (fileMb + chunkMb - 1) / chunkMb hai. 4 plus 1 minus 1, ko 1 se divide, 4 hai.
3. Paper ka result 4 hona chahiye.
4. Program se milao, program ko pehle answer mat banao.

**Edges:** 5 MB file aur 2 MB chunks ko 3 chahiye, kyunki (5 + 2 - 1) / 2 = 3.
:::

3. Agar pehli quantity 50 rahe aur doosri quantity 1 ho jaaye, naya result kya hai?

:::answer
**Jawab:** Doosri quantity badli, isliye operator dubara lagao.

1. Pehli quantity ab bhi 50 hai.
2. Doosri quantity ab 1 hai.
3. Multiply ho to 50 times 1 = 50. Divide ho to 50 / 1 = 50.
4. Purana 200 tabhi sahi rehta hai jab woh 50 ke barabar ho.

**Edges:** Peak ko is naye rate mein mat jodna. Peak alag assumption hai.
:::

4. Client galat input bhejta hai. Kaun sa status, aur retry ka kya matlab hai?

:::answer
**Jawab:** Galat input 400 hai. Same input ka retry bekaar hai.

1. Declared size missing hai.
2. Status 400 hai.
3. Same body se retry result nahi badlega.
4. Client ko input badalna hai.

**Edges:** Agar row missing ho to 400 nahi, 404. Us id ki file row nahi hai.
:::

5. Read path kis key se row dhoondhta hai?

:::answer
**Jawab:** Woh key jo client ke paas hoti hai aur unique hoti hai.

1. File id primary key hai. Chunks file id plus index se milte hain.
2. Create call yeh key likhti ya wapas karti hai.
3. Read call isi se lookup karti hai.
4. Duplicate key insert fail hona chahiye.

**Edges:** Agar client ke paas yeh key nahi hai, to ya index doosre column pe chahiye ya API key wapas kare.
:::

6. Aap pehli choice kab chhodoge?

:::answer
**Jawab:** Switch rule ko assumption ke number se jodo.

1. Abhi choice: failed upload ek chunk retry karta hai, poore 4 MB ko nahi
2. Cost: har piece ki chunk row store karni padti hai, yahan ek file ki 4 rows
3. Switch jab files bahut chhoti hon aur chunks ka metadata file dobara bhejne se mehnga ho
4. Tab tak 50 aur 200 wali assumption pe pehli choice rakho.

**Edges:** Agar 4 badal kar 1 ho jaaye, switch rule dobara padho. Purana decision automatic nahi rehta.
:::

## Assignment

Apni copy mein pehli quantity ko 100 kar do aur doosri quantity 4 same rakho. Naya result paper pe nikalo, phir estimation program ke numbers badal kar output milao. Deep dive program ko mat chhedo. Neeche ek line likho ki naya result bhi lesson assumption hai, Google ka traffic nahi, aur switch rule (files bahut chhoti hon aur chunks ka metadata file dobara bhejne se mehnga ho) is naye result pe phir se padhna hai.

## Q&A

:::qa
File Storage ke functional requirements kya hain?
---
Teen kaam hain. File metadata banao aur id lo. Bytes chunks mein upload karo. Id se file download karo, popular ho to edge se. Inhe user ke result se check karo, box ke naam se nahi.

Agar pehla kaam chal jaaye aur doosra galat result de, design fail hai. Scalable hona functional requirement nahi hai, kyunki woh load ki baat hai. Yeh Google ki private feature list nahi hai.
:::

:::qa
Lesson assumption ka read rate kaise nikalte ho?
---
Hisaab yeh hai: 50 ko 4 se multiply karke 200 milta hai. Unit megabytes per second hai. Pehli quantity ka matlab ek upload Program 200 print karta hai, paper ke baad. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.

Yeh Google ka QPS nahi hai. Peak is number ke andar chhupa hua nahi hai. Assumption badlo to operator dubara lagao, purana 200 mat bolna jaise woh ab bhi sach ho. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.
:::

:::qa
Client galat input bheje to kya karte ho?
---
400 do. Declared size missing hai. Same input se retry bekaar hai, client ko input badalna hai. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.

404 alag hai. Us id ki file row nahi hai. 500 ko 400 mat banao. Stack trace client ko mat do. Yeh lesson contract hai, Google ka asli error catalog nahi. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.
:::

:::qa
Primary key kya hai aur kyun?
---
File id primary key hai. Chunks file id plus index se milte hain. Read path isi se row dhoondhta hai, isliye key aur common read ek hi hone chahiye. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.

Duplicate key pe insert fail hona chahiye. Full table scan 200 megabytes per second pe mahanga hai. Yeh Google ka schema nahi hai. Extra column tabhi jodo jab koi call use padhe.
:::

:::qa
Deep dive mein aap kya chalate ho?
---
Mushkil hissa yeh hai ki file ko kitne chunks chahiye, upar round karke taaki remainder ka bhi ek chunk ho. Program ka output 4 hai. chunks (fileMb + chunkMb - 1) / chunkMb hai. 4 plus 1 minus 1, ko 1 se divide, 4 hai.

4 ko 1 se integer divide theek hai, lekin 5 MB file aur 2 MB chunks pe 3 chunks chahiye, aur seedha 5/2 = 2 tail gira deta hai. Yahan naya box mat kholo. Ek mechanism ko paper pe chalao, phir program se milao. Yeh Google ka internal algorithm nahi hai.
:::

:::qa
Trade-off kya hai?
---
Chhote chunks aasaan resume karte hain aur zyada metadata banate hain. Ek bada blob simple hai aur pehle byte se restart maangta hai. Gain: failed upload ek chunk retry karta hai, poore 4 MB ko nahi Cost: har piece ki chunk row store karni padti hai, yahan ek file ki 4 rows

Switch jab files bahut chhoti hon aur chunks ka metadata file dobara bhejne se mehnga ho Assumption 50 writes aur 200 megabytes per second hai. Yeh Google ki policy nahi hai. Cost ko chhota dikhane ke liye number mat badlo.
:::

