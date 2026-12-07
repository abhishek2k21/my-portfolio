---
title: Notifications
slug: notifications
section: system-design-cases
description: "Notification ek order event ko user ki pasand ke channels pe bhejta hai, kyunki har channel alag fail karta hai. Same event id do baar aaye to doosri baar send nahi hota."
tags: [notifications, system-design, case-study]
---

## Introduction

Is chapter mein aap woh system design karte ho jisme ek order event jo user ke allowed channels pe jaata hai, us tarah jaise ek chhota interview hota hai. Ek insaan sunne ka intezaar kar raha hai ki order aage badha. Teen functional kaam yeh hain. Ek order event accept karo. Padho ki us user ne kaun se channels allow kiye hain. Delivery attempt record karo aur jo event id pehle bhej chuke ho use skip karo. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein finish hone wale kaam ka count hai. Shard ka matlab data ka ek tukda hai, replica ka matlab us data ki copy hai, aur idempotency ka matlab hai ki same request dobara aaye to kaam do baar na ho. In sab ko is case mein tab use karenge jab woh is design ka hissa hon. Yeh Swiggy ka andar ka system nahi hai.

Numbers lesson assumption hain. 300 ko 3 se multiply karke 900 milta hai. Unit channel jobs per second hai. Pehli quantity ka matlab hai ek order event jo accept hota hai Doosri ka matlab hai ek channel job, aur is lesson mein 3 channels hain Deep dive ka alag number 3 hai. Ids e1, e1, e2, e3, e2 mein 3 alag values hain, isliye 3 sends hote hain. Inhe Swiggy ke private traffic se mat jodo. Aap inhe paper pe nikal sakte ho, aur program checkpoint hai. Saat sections ka order fix hai: requirements, estimation, API, data model, high-level design, deep dive, trade-offs.

:::diagram
title: Ek event, do channels
caption: Ek event push aur email dono ko jaa sakta hai. Woh alag sends hain. Email fail hone se push apne aap undo nahi hota.
lane: event | notification service | push
lane: notification service | email
:::

## 1. Requirements

Requirements do hisse mein bat'te hain, aur pehla hissa functional hai, matlab user kaun sa kaam khatam kar sake. Is ek order event jo user ke allowed channels pe jaata hai mein teen kaam hain. Ek order event accept karo. Padho ki us user ne kaun se channels allow kiye hain. Delivery attempt record karo aur jo event id pehle bhej chuke ho use skip karo. Agar pehla kaam pass ho jaaye aur doosra galat result de, to product toota hua hai, chahe machines up hon. Doosra hissa non-functional hai: kitni der, kitna load, aur kaun si galti bardasht nahi. Duplicate event phone ko do baar nahi hilana chahiye. Yeh Swiggy ki private requirement list nahi hai. Yeh lesson ka scope hai, isliye aap isi scope ke bahar microservices ka naam abhi nahi jodte.

### 1.1 Functional kaam

Functional list ko verb se likho, box se nahi. Ek order event accept karo. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Padho ki us user ne kaun se channels allow kiye hain. Delivery attempt record karo aur jo event id pehle bhej chuke ho use skip karo. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh Swiggy ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.

Ek galat functional jawab yeh hai ki 'system scalable ho'. Woh non-functional line hai, kaam nahi. Kaam woh hai jo aap demo kar sako: ids e1, e1, e2, e3, e2 do aur sirf 3 send karo. Demo ke bina requirement ek wish hai. Isliye aap example input aur example output bhi soch ke rakhte ho, chahe API section mein likho. Agar demo galat output dikhaye, aap aur servers add karke use theek nahi kar sakte. Pehle sahi result, phir load.

### 1.2 Non-functional seema

Non-functional lines ko number chahiye, warna woh slogan hain. Duplicate event phone ko do baar nahi hilana chahiye. Yeh lesson ek event ko 3 channel jobs banata hai. usi event id ko doosri delivery pe bhej dena. Latency ka matlab ek request ka wait hai. Throughput ka matlab ek second mein kitne kaam finish hote hain. In dono ko ek word 'fast' mein mat ghulao. Swiggy ka private SLA yahan nahi hai. Jo number hai woh agle section ki lesson assumption se aayega, isliye yahan aap unit ka naam lete ho aur wahan aap multiply karte ho.

Ek aur non-functional point availability ka hai, lekin use CAP chapter ke bina adhoora mat chhodo agar aap partition ki baat karte ho. Is case mein itna kaafi hai ki Yeh lesson ek event ko 3 channel jobs banata hai. Aap percent uptime invent karke Swiggy ka mat banao. Bolo 'lesson assumption' aur woh condition jisme aap fail karna accept karte ho. Fail-open aur fail-closed ka farak deep dive ya trade-off mein aayega. Yahan sirf yeh likho ki kaun sa galat result user ko nahi dikhana.

## 2. Estimation

Estimation ka pehla sentence assumption hai, dashboard nahi. Pehli quantity ka matlab hai ek order event jo accept hota hai Doosri quantity ka matlab hai ek channel job, aur is lesson mein 3 channels hain Lesson assumption: 300 ko 3 se multiply karke 900 milta hai. Result 900 channel jobs per second hai. Program yahi 900 print karta hai. Yeh Swiggy ka traffic nahi hai. Aap unit likhe bina 900 ko logo ki sankhya mat bana dena. Throughput ek rate hai, headcount nahi.

### 2.1 Paper pe hisaab

Paper pe teen lines likho. 300 ko 3 se multiply karke 900 milta hai. har second 300 events aur har event pe 3 channel jobs, isliye 900 jobs har second. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. Swiggy ke andar ki monitoring file se copy nahi hui.

Agar pehli quantity 600 ho jaaye aur doosri 3 rahe, to naya result 1800 hai. Purana 900 yaad rakhna bekaar hai jab assumption badle. Isliye aap formula yaad rakho, output ko ratta mat banao. Peak alag assumption hogi. Is lesson mein diya hua number average jaisa seedha hisaab hai, peak ko chupke se 900 ke andar mat gino.

### 2.2 Program se check

Program tabhi trust ke layak hai jab aapne pehle paper pe wahi number nikal liya ho. har second 300 events aur har event pe 3 channel jobs, isliye 900 jobs har second. Output 900 ek checkpoint hai, naya revelation nahi. Agar aap program ko pehle chala kar number yaad karte ho, aap agle assumption pe atak jaoge. Comment padho. Wahan lesson assumption likha hai. Swiggy ka naam comment mein claim ki tarah nahi hai.

Doosra program, NotifyDedupe.java, estimation ka substitute nahi hai. Woh deep dive ka number 3 nikalta hai. Dono outputs ko ek dusre se add mat karna jab tak units same na hon. 900 aur 3 alag sawal hain. Isliye estimation section mein sirf pehla program baithta hai. Doosra baad mein aayega, jab aap mechanism samjha chuke ho.

Yeh program ek order event jo user ke allowed channels pe jaata hai ke estimation ka ek hisaab chalata hai. Lesson assumption yeh hai: har second 300 events aur har event pe 3 channel jobs, isliye 900 jobs har second. Output 900 hai. Yeh Swiggy ka private QPS ya storage number nahi hai, kyunki numbers source mein fixed hain taaki aap paper se match kar sako. Scanner nahi hai. Unit ko aap sentence mein wapas lagate ho, program sirf integer ya integers print karta hai.

```java NotifyJobs.java run
public class NotifyJobs {
    public static void main(String[] args) {
        // lesson assumption: 300 events per second, each copied to 3 channels
        System.out.println(300 * 3);
    }
}
```

**Expected output**

```output
900
```

## 3. API

API resources ke naam se banti hai, verbs ke path se nahi. Is case ki do calls yeh hain. POST /events event id aur user leta hai. GET /preferences allowed channels deta hai. Status code batata hai client agla kya kare. 400 ka matlab event id ya user missing hai. 404 ka matlab us user ki preference row abhi nahi hai. Path mein secret mat daalo, kyunki logs URL ko rakh lete hain. Yeh Swiggy ka asli public API document nahi hai. Yeh lesson ka chhota contract hai, isliye do calls kaafi hain.

### 3.1 Do resources

Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. POST /events event id aur user leta hai. GET /preferences allowed channels deta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.

Response mein wahi fields hon jo client ko agle step ke liye chahiye, poori row nahi. Caller ko yeh chahiye ki event accept ho gaya, poora provider response nahi. Extra fields chipkaane se aap internal column ko public bana dete ho, aur baad mein use hata nahi paate. Pagination ya cursor tab chahiye jab list lambi ho. Is case mein preferences chhota fixed set hai, paged list nahi. Yeh sab lesson contract hai. Swiggy ke production JSON ka shape guess mat karo.

### 3.2 Galat input aur missing row

400 aur 404 ko ek 'error' mein mat milaao. 400 ka matlab event id ya user missing hai. 404 ka matlab us user ki preference row abhi nahi hai. 400 pe retry bina badle hue input ke bekaar hai. 404 pe retry tab tak bekaar hai jab tak koi create na ho. 500 tab hai jab server khud toot jaaye. Use 400 mat banao, kyunki client apna input theek karke 500 ko nahi hara payega. Is lesson mein hum 500 ko count nahi kar rahe. Hum client ki galtiyon ko alag rakh rahe hain.

Body mein ek short code aur ek sentence rakho jo next action bole. Event id ya user id missing hai. Us user ki preference row nahi hai. Stack trace client ko mat do. Stack trace aapka internal path bataati hai aur user ko agla step nahi batati. Idempotency, matlab same request dobara karne se kaam do baar na ho, API ka alag rule hai. Yahan use tab mention karo jab write retry ho sakti hai. Is case mein write retry ka risk yeh hai: queue wahi event do baar de sakti hai, isliye id store karni padti hai.

## 4. Data model

Data model woh rows hain jinpe API ke dono calls tikte hain. Event row mein event id, user, aur status hai. Preference row mein user aur channels hain. Primary key woh column hai jo ek row ko doosri se alag karti hai. Primary key event id hai, kyunki dedupe usi id se dhoondhta hai. Bina key ke aap do rows ko ek maan loge ya ek row ko do. Yeh Swiggy ka schema dump nahi hai. Yeh lesson ki kam se kam table hai, isliye extra columns tabhi jodna jab koi call unhe padhti ho.

### 4.1 Kaun si row

Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. Event row mein event id, user, aur status hai. Preference row mein user aur channels hain. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. Created time retry delay samjhata hai, lekin duplicate sirf id se decide hota hai. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.

Ek row mein do alag facts mat ghusaao agar unki life alag hai. Preference tab badalti hai jab user use edit kare. Event row ek baar likhi jaati hai. Alag life ka matlab hai ek fact update hota hai aur doosra nahi. Unhe ek row mein rakhoge to lock aur stale data ek saath aayenge. Is lesson mein hum ek primary table pe rukte hain taaki picture chhoti rahe. Doosri table ka naam tab lo jab pehli row ke andar list ghusne lage.

### 4.2 Key aur lookup

Key choose karte waqt yeh poochho ki read path ke paas woh value hai ya nahi. Primary key event id hai, kyunki dedupe usi id se dhoondhta hai. Agar client ke paas sirf doosra identifier hai, to ya to aap doosra index banate ho ya API ko pehli key wapas deni padti hai. Random key aur sequential key ka farak deep dive mein hai jab order ya guessability matter kare. Yahan itna hai ki key unique honi chahiye. Duplicate key pe insert fail hona chahiye, chup chaap doosri row nahi.

Lookup ko poori table scan mat banana. 900 channel jobs per second pe scan mahanga hai, kyunki har read saari rows ko chhuta hai. Key pe index se aap seedha row pe pahunchte ho. Yeh SQL course wala idea hai, yahan sirf itna yaad dilana hai. Agar aap key galat choose karte ho, index bhi galat column pe lag jaayega aur read path slow ho jayega. Isliye key aur sabse common read ek hi hone chahiye.

## 5. High-level design

High-level design teen boxes mein fit hona chahiye, warna aap detail mein kho jaoge. Teen boxes hain: event API, ek queue, aur har channel ka ek worker. Write path: event id store karo, preferences padho, aur har allowed channel ka ek job queue mein daalo. Read path usi data ko key se padhta hai, aur agar cache box hai to pehle cache. Boxes ke beech ek hi line se yeh mat kaho ki 'phir magic hota hai'. 900 channel jobs per second read path pe hain, writes 300 per second. Yeh Swiggy ka architecture diagram nahi hai.

### 5.1 Teen boxes

Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: event API, ek queue, aur har channel ka ek worker. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 900 hai aur writes 300 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.

Failure bhi box ke saath bolo. Store down ho to writes rukte hain. Service down ho to client ko 500 milta hai, 400 nahi. Cache down ho to read store pe ja sakta hai, slow hoke, agar aapne aisa likha ho. Agar ek channel worker fail ho, doosre channels phir bhi bhejte hain, aur fail job retry hoti hai. Is line ke bina aapne sirf happy path draw kiya hai. Interviewer agla sawal wahi poochhta hai.

### 5.2 Write aur read ka rasta

Write path ko numbered steps mein bolo. event id store karo, preferences padho, aur har allowed channel ka ek job queue mein daalo. Beech mein validation Event id ya user id missing hai. pe rukni chahiye, store tak mat jaane do. Read path ulta hai: key lo, row nikaalo, na mile to Us user ki preference row nahi hai. Dono paths ko ek diagram mein alag arrows se dikhao. Ek hi arrow se aap create aur redirect ko mix kar doge.

Read path ko write path jitna bhaari mat banao. Reads 3 guna zyada hain is assumption mein, isliye unka rasta chhota hona chahiye. Agar har read pe aap doosri service se permission poochhte ho, aapne 900 extra calls bana di. Ek status line bhejne ke liye poori order history mat padho. Permission ya extra lookup tabhi rakho jab bina uske galat result user tak pahunchta ho. Warna use write path pe ek baar karo aur row mein result rakh do.

## 6. Deep dive

Deep dive us ek jagah pe rukta hai jahan design toot sakta hai. Mushkil hissa yeh hai ki event id ek baar bhejo, chahe queue wahi id phir de. Program is hisse ka number 3 nikalta hai. Ids e1, e1, e2, e3, e2 mein 3 alag values hain, isliye 3 sends hote hain. Baaki boxes ko yahan dobara mat draw karo. Interviewer ne high-level maan liya. Ab woh yeh dekhna chahta hai ki aap ek mechanism ko steps mein chala sakte ho. Yeh Swiggy ka internal algorithm claim nahi hai.

### 6.1 Woh ek mechanism

Mushkil hissa yeh hai ki event id ek baar bhejo, chahe queue wahi id phir de. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 3. Id ko set mein daalo. Set tabhi badhta hai jab id nayi ho. Set ka size hi send count hai. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.

Risk ko number se jodo. Bina set ke paanch deliveries paanch buzz ban jaati hain, do dohraye ids samet. Agar yeh risk rare hai, bolo kitni rare, lesson assumption ke hisaab se, na ki 'kabhi kabhi'. Agar aap risk ko chhupa kar sirf happy number 3 dikhate ho, interviewer edge poochhega aur aapke paas line nahi hogi. Edge ko abhi likh lo, practice mein bhi yahi aayega.

### 6.2 Number check

Ids e1, e1, e2, e3, e2 mein 3 alag values hain, isliye 3 sends hote hain. Is walk ko program se pehle likho. Output 3 tabhi meaningful hai jab aap bata sako kaun si line ne use banaya. Agar code mein loop hai, loop ki ek iteration paper pe likho, saari nahi, jab tak pattern na dikhe. Phir poora output milao. Yeh Swiggy ke production metric ka screenshot nahi hai.

Agar output match na ho, assumption check karo, phir operator. Off-by-one aksar tab aata hai jab aap remainder ko ignore karte ho ya boundary ko inclusive galat maan lete ho. Agar har id nayi ho, send count list ki length ke barabar hai. Program ko tab tak edit mat karo jab tak paper wahi galat number na de. Warna aap code ko answer key bana rahe ho.

Yeh doosra program deep dive ka number nikalta hai: Ids e1, e1, e2, e3, e2 mein 3 alag values hain, isliye 3 sends hote hain. Output 3 hai. Yeh bhi lesson assumption hai, Swiggy ka measured production counter nahi. Pehle paper pe wahi steps chalao, phir stdout se milao. Code ek hi public class hai, comment ke saath, aur khud khatam ho jaata hai.

```java NotifyDedupe.java run
public class NotifyDedupe {
    public static void main(String[] args) {
        // the same event id is sent once even if the queue delivers it again
        String[] ids = {"e1", "e1", "e2", "e3", "e2"};
        java.util.HashSet<String> seen = new java.util.HashSet<String>();
        int sent = 0;
        for (String id : ids) if (seen.add(id)) sent++;
        System.out.println(sent);
    }
}
```

**Expected output**

```output
3
```

## 7. Trade-offs

Trade-off ka matlab hai aap ek achhai ke saath ek nuksan maan ke chalte ho. At least once delivery do baar buzz kar sakti hai jab tak id store na ho. Exactly once is lesson se zyada mushkil hai. Dono taraf ko bina cost ke 'best' mat kaho. Interviewer cost poochhega. Is lesson ke numbers, 300 writes aur 900 channel jobs per second, batate hain kaun si taraf mehengi hai. Yeh Swiggy ki internal policy nahi hai. Aap assumption ke saath choice bolte ho, isliye kal assumption badle to choice bhi badal sakti hai.

### 7.1 Jo milta hai

dohraya event id phone ko phir se nahi hilata Yeh gain tab dikhta hai jab Padho ki us user ne kaun se channels allow kiye hain. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 900 ya 3 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. Swiggy ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.

Gain ko ek sentence mein bolo, phir cost ka intezaar karo. Lambi list of benefits se aap cost chhupaate ho. dohraya event id phone ko phir se nahi hilata Itna kaafi hai. Agla subsection nuksan batata hai. Dono ko ek saath yaad rakho, warna aap ek taraf ke lawyer ban jaate ho.

### 7.2 Jo dena padta hai

har bheji hui id store karni padti hai, aur worker har send se pehle woh set padhta hai Is cost ko chhota dikhane ke liye 900 ko mat badlo. Agar cost user ko galat result dikhati hai, to woh latency se bhi badi ho sakti hai. Bina set ke paanch deliveries paanch buzz ban jaati hain, do dohraye ids samet. Bolo kaun sa user is cost ko mehsoos karta hai: Ek insaan sunne ka intezaar kar raha hai ki order aage badha. Agar koi user mehsoos nahi karta, shayad cost galat choose hui hai aur aap infrastructure ki inconvenience ko product ka nuksan bana rahe ho.

Switch ka rule pehle se likho. product doosra buzz seh sakta ho aur aap dedupe read hataana chahte ho Bina rule ke aap hamesha pehli choice pe atke rahoge, chahe 3 badal kar 1 ho jaaye. Interview ka aakhri line yeh ho: assumption, choice, cost, aur woh number jispe aap switch karoge. Phir ruko. Swiggy ka roadmap invent mat karo.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The three jobs are the functional scope for this notifications lesson. | Teen kaam is Notifications lesson ka functional scope hain.
line: The lesson assumption says multiply 300 by 3 to get 900. | Lesson assumption yeh hai ki 300 ko 3 se multiply karke 900 milta hai.
line: Latency is the wait for one request. Throughput is how many finish per second. | Latency ek request ka wait hai. Throughput ek second mein kitne finish hote hain.
line: The deep-dive check prints 3. | Deep dive ka check 3 print karta hai.
line: I will say the gain and the cost before I call either side best. | Main kisi side ko best kehne se pehle gain aur cost dono bolunga, kyunki bina cost ke choice adhuri hai.
line: These figures are a lesson assumption, not a private Swiggy measurement. | Yeh figures lesson assumption hain, Swiggy ka private measurement nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Requirements.** Functional list ko verb se likho, box se nahi. Ek order event accept karo. Iske bina aap database choose karne lagte ho jabki sawal yeh hai ki user ko kya milta hai. Padho ki us user ne kaun se channels allow kiye hain. Delivery attempt record karo aur jo event id pehle bhej chuke ho use skip karo. Teeno ko ek sentence mein bolo, phir ruko. Agar interviewer poochhe aur kya, to bolo expiry ya failure wala teesra kaam already scope mein hai, naya product nahi. Yeh Swiggy ke feature announcement ka copy nahi hai, kyunki hum ek chhota lesson system bana rahe hain.
- **2. Estimation.** Paper pe teen lines likho. 300 ko 3 se multiply karke 900 milta hai. har second 300 events aur har event pe 3 channel jobs, isliye 900 jobs har second. Agar result ek zero se alag hai, aapne operator galat lagaya, program ko blame mat karo. Yeh hisaab concept-model nahi hai. Yeh integer arithmetic hai. Swiggy ke andar ki monitoring file se copy nahi hui.
- **3. API.** Create aur read ko ek hi path pe mat chipkao jahan method ka farak kho jaaye. POST /events event id aur user leta hai. GET /preferences allowed channels deta hai. POST naya resource banata hai. GET maujood resource padhta hai aur use bar-bar karne se naya resource nahi banna chahiye. Agar GET likhai kare, to retry duplicate kaam karega. Isliye read path ko side-effect se door rakho. Lesson ke do calls ke baad teesra call tabhi jodo jab interviewer poochhe. Warna aap scope badha rahe ho.
- **4. Data model.** Row ko API se map karo. Create call row insert karti hai. Read call usi row ko key se dhoondhti hai. Event row mein event id, user, aur status hai. Preference row mein user aur channels hain. Agar koi column kisi call mein nahi aata, use hata do. Interview mein 'we might need it later' ek column ko justify nahi karta. Timestamps tab useful hain jab expiry ya order matter kare. Created time retry delay samjhata hai, lekin duplicate sirf id se decide hota hai. Naam simple rakho. Clever abbreviation se aap khud agle hafte atak jaoge.
- **5. High-level design.** Har box ka ek kaam likho. Client request bhejta hai. Service decide karti hai. Store row rakhta hai. Teen boxes hain: event API, ek queue, aur har channel ka ek worker. Agar aap paanch boxes bana dete ho jinme se do ka kaam same hai, interviewer unhe merge karwa dega. Cache ko store se alag box tab banao jab read rate write rate se bahut badi ho. Yahan read rate 900 hai aur writes 300 hain, isliye cache ki baat justified hai jab deep dive use kare. Box ke andar class ke naam mat likho. Woh low-level hai.
- **6. Deep dive.** Mushkil hissa yeh hai ki event id ek baar bhejo, chahe queue wahi id phir de. Ise teen steps se zyada mein mat phelao. Step ek input. Step do rule. Step teen output 3. Id ko set mein daalo. Set tabhi badhta hai jab id nayi ho. Set ka size hi send count hai. Agar aap yahan naya database, naya queue, aur naya cache ek saath kholte ho, aap deep dive nahi, doosra high-level de rahe ho. Ek mechanism choose karke use poora chalao. Doosra mechanism tab jab pehla khatam ho.
- **7. Trade-offs.** dohraya event id phone ko phir se nahi hilata Yeh gain tab dikhta hai jab Padho ki us user ne kaun se channels allow kiye hain. Agar gain sirf 'hamara system modern hai' hai, to woh gain nahi, slogan hai. Use 900 ya 3 se jodo. Jin numbers se aap justify nahi kar sakte, unhe gain mein mat likho. Swiggy ne yeh choice li, yeh sentence mat bolo. Aapke paas woh fact nahi hai.

## Practice Questions

1. Lesson assumption ka result kya hai? Pehli quantity 300 hai, doosri 3.

:::answer
**Jawab:** Paper pe 300 ko 3 se multiply karke 900 milta hai. Unit channel jobs per second hai.

1. Pehli quantity 300 hai.
2. Doosri quantity 3 hai.
3. Hisaab: 300 ko 3 se multiply karke 900 milta hai.
4. Yeh channel jobs per second hai, users nahi.

**Edges:** Agar pehli quantity 600 ho jaaye aur doosri 3 rahe, to naya result 1800 hai.
:::

2. Deep dive program NotifyDedupe.java kya print karta hai, aur woh number kis rule se aata hai?

:::answer
**Jawab:** Output 3 hai. Rule ko paper pe ek line mein likho.

1. Input: ids e1, e1, e2, e3, e2
2. Rule: Id ko set mein daalo. Set tabhi badhta hai jab id nayi ho. Set ka size hi send count hai.
3. Paper ka result 3 hona chahiye.
4. Program se milao, program ko pehle answer mat banao.

**Edges:** Agar har id nayi ho, send count list ki length ke barabar hai.
:::

3. Agar pehli quantity 300 rahe aur doosri quantity 1 ho jaaye, naya result kya hai?

:::answer
**Jawab:** Doosri quantity badli, isliye operator dubara lagao.

1. Pehli quantity ab bhi 300 hai.
2. Doosri quantity ab 1 hai.
3. Multiply ho to 300 times 1 = 300. Divide ho to 300 / 1 = 300.
4. Purana 900 tabhi sahi rehta hai jab woh 300 ke barabar ho.

**Edges:** Peak ko is naye rate mein mat jodna. Peak alag assumption hai.
:::

4. Client galat input bhejta hai. Kaun sa status, aur retry ka kya matlab hai?

:::answer
**Jawab:** Galat input 400 hai. Same input ka retry bekaar hai.

1. Event id ya user id missing hai.
2. Status 400 hai.
3. Same body se retry result nahi badlega.
4. Client ko input badalna hai.

**Edges:** Agar row missing ho to 400 nahi, 404. Us user ki preference row nahi hai.
:::

5. Read path kis key se row dhoondhta hai?

:::answer
**Jawab:** Woh key jo client ke paas hoti hai aur unique hoti hai.

1. Primary key event id hai, kyunki dedupe usi id se dhoondhta hai.
2. Create call yeh key likhti ya wapas karti hai.
3. Read call isi se lookup karti hai.
4. Duplicate key insert fail hona chahiye.

**Edges:** Agar client ke paas yeh key nahi hai, to ya index doosre column pe chahiye ya API key wapas kare.
:::

6. Aap pehli choice kab chhodoge?

:::answer
**Jawab:** Switch rule ko assumption ke number se jodo.

1. Abhi choice: dohraya event id phone ko phir se nahi hilata
2. Cost: har bheji hui id store karni padti hai, aur worker har send se pehle woh set padhta hai
3. Switch jab product doosra buzz seh sakta ho aur aap dedupe read hataana chahte ho
4. Tab tak 300 aur 900 wali assumption pe pehli choice rakho.

**Edges:** Agar 3 badal kar 1 ho jaaye, switch rule dobara padho. Purana decision automatic nahi rehta.
:::

## Assignment

Apni copy mein pehli quantity ko 600 kar do aur doosri quantity 3 same rakho. Naya result paper pe nikalo, phir estimation program ke numbers badal kar output milao. Deep dive program ko mat chhedo. Neeche ek line likho ki naya result bhi lesson assumption hai, Swiggy ka traffic nahi, aur switch rule (product doosra buzz seh sakta ho aur aap dedupe read hataana chahte ho) is naye result pe phir se padhna hai.

## Q&A

:::qa
Notifications ke functional requirements kya hain?
---
Teen kaam hain. Ek order event accept karo. Padho ki us user ne kaun se channels allow kiye hain. Delivery attempt record karo aur jo event id pehle bhej chuke ho use skip karo. Inhe user ke result se check karo, box ke naam se nahi.

Agar pehla kaam chal jaaye aur doosra galat result de, design fail hai. Scalable hona functional requirement nahi hai, kyunki woh load ki baat hai. Yeh Swiggy ki private feature list nahi hai.
:::

:::qa
Lesson assumption ka read rate kaise nikalte ho?
---
Hisaab yeh hai: 300 ko 3 se multiply karke 900 milta hai. Unit channel jobs per second hai. Pehli quantity ka matlab ek order event jo accept hota hai Program 900 print karta hai, paper ke baad.

Yeh Swiggy ka QPS nahi hai. Peak is number ke andar chhupa hua nahi hai. Assumption badlo to operator dubara lagao, purana 900 mat bolna jaise woh ab bhi sach ho. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.
:::

:::qa
Client galat input bheje to kya karte ho?
---
400 do. Event id ya user id missing hai. Same input se retry bekaar hai, client ko input badalna hai. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.

404 alag hai. Us user ki preference row nahi hai. 500 ko 400 mat banao. Stack trace client ko mat do. Yeh lesson contract hai, Swiggy ka asli error catalog nahi. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.
:::

:::qa
Primary key kya hai aur kyun?
---
Primary key event id hai, kyunki dedupe usi id se dhoondhta hai. Read path isi se row dhoondhta hai, isliye key aur common read ek hi hone chahiye. Is jawab ke saath lesson assumption rakho, kyunki yeh kisi company ka private fact nahi hai.

Duplicate key pe insert fail hona chahiye. Full table scan 900 channel jobs per second pe mahanga hai. Yeh Swiggy ka schema nahi hai. Extra column tabhi jodo jab koi call use padhe.
:::

:::qa
Deep dive mein aap kya chalate ho?
---
Mushkil hissa yeh hai ki event id ek baar bhejo, chahe queue wahi id phir de. Program ka output 3 hai. Id ko set mein daalo. Set tabhi badhta hai jab id nayi ho. Set ka size hi send count hai.

Bina set ke paanch deliveries paanch buzz ban jaati hain, do dohraye ids samet. Yahan naya box mat kholo. Ek mechanism ko paper pe chalao, phir program se milao. Yeh Swiggy ka internal algorithm nahi hai.
:::

:::qa
Trade-off kya hai?
---
At least once delivery do baar buzz kar sakti hai jab tak id store na ho. Exactly once is lesson se zyada mushkil hai. Gain: dohraya event id phone ko phir se nahi hilata Cost: har bheji hui id store karni padti hai, aur worker har send se pehle woh set padhta hai

Switch jab product doosra buzz seh sakta ho aur aap dedupe read hataana chahte ho Assumption 300 writes aur 900 channel jobs per second hai. Yeh Swiggy ki policy nahi hai. Cost ko chhota dikhane ke liye number mat badlo.
:::

