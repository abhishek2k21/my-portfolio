---
title: "Latency and Throughput"
slug: latency-throughput
section: system-design
description: "Latency ek request ka wait hai, throughput ek second mein khatam hone wale kaam ka count hai. Dono alag hain, isliye queue latency badha sakti hai jab throughput wahi rahe."
tags: [latency, throughput, queueing, performance]
---

## Introduction

Latency ka matlab hai ek request kitni der wait karti hai, bhejne se lekar jawab aane tak. Throughput ka matlab hai ek second mein kitni requests khatam hoti hain. Yeh do alag numbers hain. Ek page tez lag sakta hai aur phir bhi site peeche reh sakti hai agar arrival, throughput se bada ho. Is chapter mein lesson assumption hai: app 20 ms, database 40 ms, network 15 ms, capacity 500 per second, arrival 720 per second. Yeh IRCTC ka private measurement nahi hai.

Interview mein log inhe ek hi word 'performance' mein mila dete hain. Phir unke paas ek hi number hota hai aur sawal do hota hai. Aap pehle latency bolo, hops jod kar. Phir throughput bolo, capacity aur arrival ka farak. Queue ka rule chhota hai: jab log line mein khade hon, har naya insaan zyada wait karta hai, lekin counter ki speed tab tak nahi badhti jab tak aap counter na badhao. Wahi computers mein hota hai.

## 1. Latency: ek request ka wait

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Latency: ek request ka wait
subtitle: Jaise IRCTC ek ticket request ke hops dikhaye
nodes: App | Database | Network
captions: 20 ms | 40 ms | 15 ms
pill: ok | focus
step: 1. App | App ka hissa 20 ms hai, kyunki yahan request parse hoti hai. | focus: 0
step: 2. Database | Database 40 ms leta hai, isliye yeh is lesson ka sabse bada hop hai. | focus: 1
step: 3. Network | Network 15 ms hai, use chhodo to sum 60 ban jaata hai aur galat hai. | focus: 2
:::

Latency ko seconds mein mat chhod dena jab hops milliseconds mein hain. Is lesson mein teen hops hain. App 20 milliseconds leta hai request padhne aur jawab banane mein. Database 40 milliseconds leta hai row dhundhne mein. Network 15 milliseconds leta hai beech ke raaste mein. Inka sum 75 milliseconds hai. User ko 75 feel hota hai, chahe aap slides pe sirf database ka 40 dikhao. Jo hop aap chhodte ho, woh wait gayab nahi hota.

### 1.1 Hops alag dikhte hain

:::steps
title: Hops alag dikhte hain
subtitle: Jaise IRCTC aur Hops alag dikhte hain
nodes: App | Database | Network
captions: 20 ms | 40 ms | 15 ms
pill: ok | focus
step: 1. App | App ka hissa 20 ms hai, kyunki yahan request parse hoti hai. | focus: 0
step: 2. Database | Database 40 ms leta hai, isliye yeh is lesson ka sabse bada hop hai. | focus: 1
step: 3. Network | Network 15 ms hai, use chhodo to sum 60 ban jaata hai aur galat hai. | focus: 2
:::

Har hop ka apna reason hai. App slow ho to code ya lock dekho. Database slow ho to query ya index dekho, jo SQL course ka topic hai. Network slow ho to distance ya extra round trip dekho. Teeno ko ek 'server slow hai' mein mat ghulao. Interviewer poochhega kaun sa hop. Aapke paas teen numbers hone chahiye aur unka sum. 20 plus 40 plus 15 aap calculator ke bina bhi kar sakte ho, kyunki yeh chhote integers hain.

Percentiles ka naam yahan sirf itna hai ki average jhooth bol sakta hai. Agar 99 requests 75 ms mein aati hain aur ek request 2 second rukti hai, to average thoda badhta hai aur woh ek user phir bhi dukhi hai. Is chapter ka program average nahi nikalta. Woh in teen lesson numbers ko jodta hai. Jab aap baad mein p95 bolo, uska matlab yeh hai ki 95 percent requests is wait ke andar hain. Abhi 75 ko total latency bolo, p95 nahi, kyunki humne distribution measure nahi ki.

### 1.2 Sum check karo

:::steps
title: Sum check karo
subtitle: Jaise IRCTC aur Sum check karo
nodes: 20 ms | 40 ms | 75 ms
captions: app | database | total
pill: ok | focus
step: 1. 20 ms | Pehle app ka 20 likho, kyunki wahi request ka pehla hissa hai. | focus: 0
step: 2. 40 ms | Phir database ka 40 jodo, isliye beech ka number 60 hota hai. | focus: 1
step: 3. 75 ms | Network ka 15 jodte hi total 75 hai, yahi program print karta hai. | focus: 2
:::

Paper pe teen rows banao: app, database, network. Neeche line kheench kar jodo. 60 ke baad 15, 75. Galati aksar unit ki hoti hai: koi 20 seconds likh deta hai. 20 seconds ek ticket page ke liye tabahi hai, 20 milliseconds normal lesson number hai. Program milliseconds assume karta hai aur unit print nahi karta, sirf 75. Aap sentence mein unit wapas lagaate ho: 75 milliseconds. Bina unit ke 75 kuch bhi ho sakta hai.

Yeh sum tab badlega jab aap ek hop aur jodoge, jaise cache. Agar cache 5 ms lage aur database skip ho jaaye, naya sum 20 plus 5 plus 15 = 40 hai. Purana 75 tab hai jab har request database tak jaati hai. Dono scenes ko ek number mat banao. Program sirf database wala scene chalata hai. Cache wala scene aap practice mein khud jodoge. Isliye output 75 ko 'hamesha' mat kehna. Use is path ka total kehna.

Yeh program ek request ki latency jodta hai. Lesson assumption: app 20 ms, database 40 ms, network 15 ms. Sum 75 hai. Yeh IRCTC ka naapa hua number nahi hai. Program unit print nahi karta, isliye aap jawab ko milliseconds bolo. Agar aap hop chhodoge to aapka paper 75 se match nahi karega. Teenon numbers source mein fixed hain.

```java LatencyBudget.java run
public class LatencyBudget {
    public static void main(String[] args) {
        // latency is the wait for one request, summed across hops in milliseconds
        int app = 20;
        int database = 40;
        int network = 15;
        System.out.println(app + database + network);
    }
}
```

**Expected output**

```output
75
```

## 2. Throughput: ek second ka kaam

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Throughput: ek second ka kaam
subtitle: Jaise IRCTC capacity se zyada arrival dikhaye
nodes: Arrival | Capacity | Gap
captions: 720 | 500 | 220
pill: ok | focus
step: 1. Arrival | 720 requests har second aati hain, yeh lesson assumption hai. | focus: 0
step: 2. Capacity | System 500 finish karta hai, isliye throughput ki ceiling yahi hai. | focus: 1
step: 3. Gap | 720 minus 500 = 220, yeh har second queue mein jata hai. | focus: 2
:::

Throughput woh rate hai jispe kaam khatam hota hai, na ki jispe log aate hain. Is lesson assumption mein system 500 requests per second finish kar sakta hai. Arrival 720 hai. Gap 220 hai. Woh 220 har second queue mein judte hain, jab tak aap capacity na badhao ya arrival na ghatayein. Latency 75 ms hone se yeh gap band nahi hota. Tez request aur chhoti capacity ek saath reh sakti hain.

### 2.1 Arrival aur capacity

:::steps
title: Arrival aur capacity
subtitle: Jaise IRCTC aur Arrival aur capacity
nodes: Arrival | Capacity | Gap
captions: 720 | 500 | 220
pill: ok | focus
step: 1. Arrival | 720 requests har second aati hain, yeh lesson assumption hai. | focus: 0
step: 2. Capacity | System 500 finish karta hai, isliye throughput ki ceiling yahi hai. | focus: 1
step: 3. Gap | 720 minus 500 = 220, yeh har second queue mein jata hai. | focus: 2
:::

Capacity ko peak CPU mat samajh lena jab tak aapne measure na kiya ho. Yahan 500 ek di hui assumption hai, taaki subtraction seedhi rahe. Agar asli system 500 tab karta hai jab database healthy hai, aur database slow ho jaaye, to capacity girti hai. Tab gap aur badhta hai. Interview mein bolo: 'Given capacity 500 and arrival 720, the uncovered rate is 220 per second.' Given wala word assumption ko visible rakhta hai.

220 ko 220 users mat bana dena. Ho sakta hai 100 users bahut tez click kar rahe hon. Throughput users ka count nahi hai. Yeh completed requests per second hai. Isliye 'hamare paas 720 users hain' is calculation ko toda karta hai. Sahi line hai '720 requests arrive per second.' User count alag assumption hogi, jaise estimation chapter mein, jahan users ko actions se multiply karke requests banti hain.

### 2.2 Gap ka program

:::steps
title: Gap ka program
subtitle: Jaise IRCTC aur Gap ka program
nodes: 720 | 500 | 220 left
captions: in | done | queued
pill: ok | focus
step: 1. 720 | Arrival upar likho, kyunki yahi demand hai. | focus: 0
step: 2. 500 | Capacity neeche likho, isliye finished work alag dikhe. | focus: 1
step: 3. 220 left | Subtract karo, bacha hua 220 hai, wahi output hai. | focus: 2
:::

Program sirf arrival minus capacity karta hai. Woh queue ko simulate nahi karta aur concept-model nahi hai, kyunki yahan koi distributed system ka natak nahi hai. Yeh integer subtraction hai. Output 220 hai. Agar aap 720 minus 500 karke 2200 likho, aapne zero jod diya. Wahi estimation wali galti hai. Chhote number pe bhi zero check karo. 720 minus 500 aapke haath se 220 hona chahiye, program se pehle.

Agar arrival 500 ho, gap 0 hai, queue is second nahi badhti. Agar arrival 400 ho, gap negative hai, matlab spare capacity 100 hai. Program negative ko bhi print kar dega agar numbers aise hon, lekin is file mein arrival bada hai, isliye 220 positive hai. Negative gap ko 'problem' mat kehna. Woh headroom hai. Positive gap problem hai, kyunki kaam ruk kar line banata hai. Sign ka matlab bolo, sirf absolute value nahi.

Yeh program throughput gap nikalta hai. Lesson assumption: capacity 500 requests per second, arrival 720. Output 220 hai, matlab har second itni requests finish nahi hoti. Yeh IRCTC ka traffic nahi hai. Latency wale 75 se is 220 ko mat jodo, units alag hain. Pehle paper pe subtract karo, phir output milao.

```java ThroughputGap.java run
public class ThroughputGap {
    public static void main(String[] args) {
        // throughput is how many requests finish per second
        int capacity = 500;
        int arrival = 720;
        System.out.println(arrival - capacity);
    }
}
```

**Expected output**

```output
220
```

## 3. Queue latency badhati hai

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Queue latency badhati hai
subtitle: Jaise IRCTC line lambi hone ka asar dikhaye
nodes: Queue | Service | User wait
captions: grows | 75 ms | sum
pill: ok | focus
step: 1. Queue | Line ka wait tab badhta hai jab arrival capacity se badi ho, isliye gap matter karta hai. | focus: 0
step: 2. Service | Service time 75 ms hai, yeh tab hai jab request counter pe pahunch chuki ho. | focus: 1
step: 3. User wait | User dono ko jod kar mehsoos karta hai, sirf service time ko nahi. | focus: 2
:::

Jab gap 220 hai, har second 220 extra requests line mein khadi hoti hain. Ek request ka service time 75 ms ho sakta hai, lekin usse pehle use line mein wait karna padta hai. Woh extra wait bhi latency mein judta hai, kyunki user send se lekar response tak ka time maanta hai. Service time wahi rehta hai jab tak aap kaam tez na karo. Line ka wait alag se badhta hai. Isliye 'hum 75 ms hain' tab jhoot ho jaata hai jab queue maujood ho.

### 3.1 Service time aur queue time

:::steps
title: Service time aur queue time
subtitle: Jaise IRCTC aur Service time aur queue time
nodes: Queue | Service | User wait
captions: grows | 75 ms | sum
pill: ok | focus
step: 1. Queue | Line ka wait tab badhta hai jab arrival capacity se badi ho, isliye gap matter karta hai. | focus: 0
step: 2. Service | Service time 75 ms hai, yeh tab hai jab request counter pe pahunch chuki ho. | focus: 1
step: 3. User wait | User dono ko jod kar mehsoos karta hai, sirf service time ko nahi. | focus: 2
:::

Ek chhota dry run karo. Second 1 pe 220 requests line mein hain aur koi purani line nahi hai. Capacity 500 hai, lekin arrival 720 thi, isliye 220 bachi. Agar agli second bhi wahi gap rahe, line 440 ho jaati hai. Latency tab '75 ms' nahi reh sakti, kyunki 440 requests ka wait service time se bada ho jayega. Yahan main exact queue delay ka formula nahi chahata. Main yeh chahta hoon ki aap direction sahi bolo: line lambi, wait zyada, throughput tab bhi 500.

Fix bhi do alag hain. Latency ka service time kam karna ho to hop ghatayo, jaise bekaar database round trip hatao. Throughput badhana ho to zyada kaam parallel karo, jaise scalability chapter ki extra machines, ya mehnga kaam queue ke peeche slow path pe le jao. Dono fixes ek button nahi hain. Agar aap sirf CPU upgrade karke service time 75 se 60 karte ho, aur arrival 720 hi rahe, capacity shayad thodi badhe, lekin aapne gap ko measure kiye bina jeet nahi maanni chahiye.

### 3.2 Kya mat milao

:::steps
title: Kya mat milao
subtitle: Jaise IRCTC aur Kya mat milao
nodes: Milliseconds | Per second | Sentence
captions: latency | throughput | both units
pill: ok | focus
step: 1. Milliseconds | Latency ki unit time hai, is lesson mein milliseconds. | focus: 0
step: 2. Per second | Throughput ki unit count per second hai, isliye yeh time nahi hai. | focus: 1
step: 3. Sentence | Ek sentence mein dono units bolo, warna sunne wala ek number samajh lega. | focus: 2
:::

75 aur 220 ko plus karke 295 mat banao. Woh number kisi cheez ka nahi hai. 75 milliseconds ek request ka service budget hai. 220 requests per second ek rate gap hai. Inhe jodna wahi galti hai jaise aap 5 kilometer aur 5 hours ko jod do. Interviewer ko turant pata chalega. Alag lines pe likho. Left side latency. Right side throughput. Beech mein queue ka arrow jo dikhaye ki gap latency ko badha sakta hai.

Bolne ki line practice karo: 'One request waits 75 milliseconds on this path. The system finishes 500 per second, and 720 arrive, so 220 per second are not covered. Those wait in a queue, which adds latency beyond 75.' Isme teen facts hain aur koi private IRCTC number nahi. Agar aap sirf 'the site is slow' bolte ho, aapne na hop bataya na gap. Slow ek complaint hai. 75 aur 220 ek diagnosis hai.

## 4. Dono numbers ek saath

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Dono numbers ek saath
subtitle: Jaise IRCTC interview mein do alag lines dikhaye
nodes: Define latency | Define throughput | Then numbers
captions: one wait | per second | 75 and 220
pill: ok | focus
step: 1. Define latency | Latency ek request ka wait hai, yeh pehle bolo kyunki word naya ho sakta hai. | focus: 0
step: 2. Define throughput | Throughput ek second mein finish hone wali requests hain, isliye yeh rate hai. | focus: 1
step: 3. Then numbers | Uske baad 75 aur 220 lao, warna number definition ke bina latka hai. | focus: 2
:::

Jawab ka order fix rakho. Pehle latency define karo, phir is path ka 75 ms. Phir throughput define karo, phir 500 aur 720 aur gap 220. Phir ek line: queue latency ko 75 se aage le jaati hai jab gap positive ho. Phir ruko. Agar woh poochhe kaun sa hop sabse bada hai, bolo database 40 ms. Agar woh poochhe fix kya hai, bolo pehle gap band karo ya hops kaato, aur batao dono alag hain.

### 4.1 Definition pehle

:::steps
title: Definition pehle
subtitle: Jaise IRCTC aur Definition pehle
nodes: Define latency | Define throughput | Then numbers
captions: one wait | per second | 75 and 220
pill: ok | focus
step: 1. Define latency | Latency ek request ka wait hai, yeh pehle bolo kyunki word naya ho sakta hai. | focus: 0
step: 2. Define throughput | Throughput ek second mein finish hone wali requests hain, isliye yeh rate hai. | focus: 1
step: 3. Then numbers | Uske baad 75 aur 220 lao, warna number definition ke bina latka hai. | focus: 2
:::

Beginner aksar number pehle bolta hai kyunki number yaad hai. 75 tab tak kamzor hai jab tak aap yeh na kaho ki yeh teen hops ka sum hai. 220 tab tak kamzor hai jab tak aap yeh na kaho ki yeh arrival minus capacity hai. Definition number ko source deti hai. Source ke bina interviewer sochega ki aapne company ka andar ka dashboard dekh liya. Aapne lesson assumption jodi hai. Yeh farak credibility ka hai.

Ek hi saans mein cache, shard, aur microservice mat kholo. Is sawal ka scope do numbers aur queue ka direction hai. Aage ke chapters cache aur shard ko unke apne numbers denge. Yahan unka naam lena sirf itna hai ki ek hop kam karna latency ka kaam hai aur machines jodna throughput ka, aur woh tab jab request split ho sake. Itna link kaafi hai. Poora design yahan redraw mat karo.

### 4.2 Assumption zor se bolo

:::steps
title: Assumption zor se bolo
subtitle: Jaise IRCTC aur Assumption zor se bolo
nodes: Lesson numbers | Not a dashboard | Your sum
captions: 20, 40, 15 | no private QPS | 75
pill: ok | focus
step: 1. Lesson numbers | 20, 40, 15, 500, aur 720 ko lesson assumption kaho, kyunki yeh private number nahi hai. | focus: 0
step: 2. Not a dashboard | Yeh IRCTC ka private dashboard nahi hai, isliye aap use claim nahi karte. | focus: 1
step: 3. Your sum | 75 aapka joda hua number hai, unka measured SLA nahi. | focus: 2
:::

Company ka naam isliye hai kyunki ticket jaise flow mein latency aur throughput dono dikhna asaan hai. Ek request ka wait alag hai, aur tatkal jaise busy minute mein kitni requests finish hoti hain woh alag hai. Aap yeh nahi jaante ki unka asal p95 kya hai, aur aap use guess karke confident mat bano. Guess ko assumption bolo aur chhota rakho taaki math haath se ho sake. Bada round number bhi theek hai jab aap use assumption kahte ho.

Assignment mein aap teesra hop badloge aur gap bhi. Naye numbers pe purana 75 aur 220 galat ho jayenge. Method yahi rehna chahiye: hops likho, jodo, arrival likho, capacity likho, subtract karo, units alag rakho. Jab method rehe, naya scene darata nahi. Jab sirf 75 yaad ho, naya scene aapko khali kar deta hai. Isliye program ko yaad mat karo. Program ko check ki tarah chalao.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Latency is the wait for one request. Throughput is how many finish per second. | Latency ek request ka wait hai. Throughput ek second mein kitni finish hoti hain.
line: On this path the hops add up to 75 milliseconds. | Is path pe hops ka sum 75 milliseconds hai.
line: Capacity is 500 per second and 720 arrive, so the gap is 220. | Capacity 500 per second hai aur 720 aati hain, isliye gap 220 hai.
line: I will not add milliseconds to requests per second. | Main milliseconds ko requests per second mein nahi jodunga.
line: A queue adds wait on top of the 75 millisecond service time. | Queue 75 millisecond service time ke upar wait jodti hai.
line: These figures are lesson assumptions, not a private measurement. | Yeh figures lesson assumption hain, koi private measurement nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Latency: ek request ka wait.** Har hop ka apna reason hai. App slow ho to code ya lock dekho. Database slow ho to query ya index dekho, jo SQL course ka topic hai. Network slow ho to distance ya extra round trip dekho. Teeno ko ek 'server slow hai' mein mat ghulao. Interviewer poochhega kaun sa hop. Aapke paas teen numbers hone chahiye aur unka sum. 20 plus 40 plus 15 aap calculator ke bina bhi kar sakte ho, kyunki yeh chhote integers hain.
- **2. Throughput: ek second ka kaam.** Capacity ko peak CPU mat samajh lena jab tak aapne measure na kiya ho. Yahan 500 ek di hui assumption hai, taaki subtraction seedhi rahe. Agar asli system 500 tab karta hai jab database healthy hai, aur database slow ho jaaye, to capacity girti hai. Tab gap aur badhta hai. Interview mein bolo: 'Given capacity 500 and arrival 720, the uncovered rate is 220 per second.' Given wala word assumption ko visible rakhta hai.
- **3. Queue latency badhati hai.** Ek chhota dry run karo. Second 1 pe 220 requests line mein hain aur koi purani line nahi hai. Capacity 500 hai, lekin arrival 720 thi, isliye 220 bachi. Agar agli second bhi wahi gap rahe, line 440 ho jaati hai. Latency tab '75 ms' nahi reh sakti, kyunki 440 requests ka wait service time se bada ho jayega. Yahan main exact queue delay ka formula nahi chahata. Main yeh chahta hoon ki aap direction sahi bolo: line lambi, wait zyada, throughput tab bhi 500.
- **4. Dono numbers ek saath.** Beginner aksar number pehle bolta hai kyunki number yaad hai. 75 tab tak kamzor hai jab tak aap yeh na kaho ki yeh teen hops ka sum hai. 220 tab tak kamzor hai jab tak aap yeh na kaho ki yeh arrival minus capacity hai. Definition number ko source deti hai. Source ke bina interviewer sochega ki aapne company ka andar ka dashboard dekh liya. Aapne lesson assumption jodi hai. Yeh farak credibility ka hai.

## Practice Questions

1. App 20 ms, database 40 ms, network 15 ms. Total latency kitni hai?

:::answer
**Jawab:** Teen hops same unit mein hain, isliye jod do.

1. 20 plus 40 = 60.
2. 60 plus 15 = 75.
3. Unit milliseconds hai, seconds nahi.
4. Jawab 75 ms hai is path ka service time.

**Edges:** Agar network hop na ho to 60 ms, lekin phir aap woh scene alag se bolo.
:::

2. Capacity 500 per second hai aur arrival 720. Gap kitna hai?

:::answer
**Jawab:** Arrival mein se capacity ghatao. Users mat ginna.

1. 720 minus 500 likho.
2. Farq 220 hai.
3. Unit requests per second hai.
4. Yeh 220 har second queue mein jud sakte hain.

**Edges:** Agar arrival 500 ho to gap 0 hai. Agar arrival 400 ho to 100 spare hai, problem nahi.
:::

3. Cache 5 ms lage aur database skip ho. Naya sum kya hai agar app 20 aur network 15 rahe?

:::answer
**Jawab:** Database ki jagah cache ka hop lagao, phir jodo.

1. Hops ab 20, 5, aur 15 hain.
2. 20 plus 5 = 25.
3. 25 plus 15 = 40.
4. Naya service time 40 ms hai, purana 75 nahi.

**Edges:** Agar cache miss pe database phir se aata hai to 5 plus 40 extra ho sakta hai. Miss wala path alag hai.
:::

4. Do second tak gap 220 raha aur shuru ki line khaali thi. Doosri second ke end pe line kitni lambi hai?

:::answer
**Jawab:** Har second gap ko line mein jodo. Throughput ko line se mat ghatao dobara, gap pehle se leftover hai.

1. Second 1 ke baad line 220 hai.
2. Second 2 mein phir 220 judte hain.
3. 220 plus 220 = 440.
4. Service time ab bhi alag se 75 ms hai, line ka wait extra hai.

**Edges:** Agar beech mein capacity badh jaaye to gap badlega. Yeh dry run constant gap maanta hai.
:::

5. Kya 75 aur 220 ko jod kar 295 banana theek hai?

:::answer
**Jawab:** Units alag hain, isliye sum bekaar hai.

1. 75 milliseconds hai.
2. 220 requests per second hai.
3. Inhe plus karna kilometers aur hours ko plus karne jaisa hai.
4. Jawab: nahi, 295 kisi metric ka naam nahi hai.

**Edges:** Dono ko ek sentence mein rakh sakte ho, lekin alag units ke saath, ek number bana kar nahi.
:::

6. Arrival 400 ho jaye aur capacity 500 rahe. Gap ka sign kya kehta hai?

:::answer
**Jawab:** Chhota arrival matlab spare capacity, queue nahi badhti.

1. 400 minus 500 = -100, ya 500 minus 400 = 100 spare.
2. Positive uncovered gap nahi hai.
3. Line is second nahi badhti is assumption pe.
4. Latency phir bhi hops ka sum hai, spare us sum ko automatic zero nahi karta.

**Edges:** Agar arrival phir se 720 ho jaye to spare khatam aur gap wapas 220.
:::

## Assignment

LatencyBudget mein network ko 30 kar do aur naya sum paper pe likho. ThroughputGap mein arrival 900 aur capacity 600 kar do aur naya gap likho. Dono results ke saath ek line likho ki units alag hain isliye aapne unhe joda nahi, aur yeh lesson assumption hai, IRCTC ka private number nahi.

## Q&A

:::qa
Latency aur throughput mein farak kya hai?
---
Latency ek request ka wait hai, send se response tak. Is lesson mein woh teen hops ka sum hai: 20 plus 40 plus 15, matlab 75 milliseconds. Throughput ek second mein kitni requests finish hoti hain. Is lesson mein capacity 500 per second hai.

Dono ek dusre ko replace nahi karte. Request tez ho sakti hai aur phir bhi arrival capacity se badi ho sakti hai. Tab gap 220 per second hai. Interview mein pehle definition, phir number, phir unit. Ek hi word performance se kaam mat chalao.
:::

:::qa
Queue latency ko kaise badalti hai?
---
Service time woh hissa hai jab request counter pe process ho rahi hai, is lesson mein 75 ms. Usse pehle agar line hai, to woh wait bhi user ke latency mein judta hai. Gap 220 per second ho to line har second lambi hoti hai, isliye wait badhta hai jabki finish rate 500 pe atka rahe.

Isliye aap 'hum 75 ms hain' tab hi bol sakte ho jab queue khaali ho ya bahut chhoti ho. Positive gap ke saath woh line jhoot hai. Fix ya to capacity badhao, ya arrival kam karo, ya hops kaat ke service time kam karo. Teeno alag actions hain.
:::

:::qa
Kaun sa hop sabse bada hai is example mein?
---
Database 40 milliseconds hai, app 20 hai, network 15 hai. Sabse bada hop database hai. Iska matlab yeh nahi ki har system mein database hi sabse bada hota hai. Iska matlab hai is lesson path mein pehle database dekho agar aap service time katna chahte ho.

Aap index ya extra round trip ka naam le sakte ho bina yeh kahe ki IRCTC ka query slow hai. Aapke paas unka query plan nahi hai. Aapke paas teen assumption numbers hain. Unme se max bolo, phir kaho ki real system mein aap measure karke confirm karoge.
:::

:::qa
Kya yeh numbers IRCTC ke dashboard se hain?
---
Nahi. 20, 40, 15, 500, aur 720 lesson assumptions hain. Ek system jaise IRCTC mein ek ticket request ka wait aur busy minute ka finish rate alag-alag dikhte hain, yeh idea hai. Unka asal latency, QPS, ya SLA is chapter ka number nahi hai.

Aap interview mein yahi disclaimer do. Assumptions chhoti isliye rakhi gayi hain taaki aap jod aur subtract haath se kar sako. Bada secret number banana credibility nahi badhata. Jo number aap explain kar sako, wahi rakho.
:::

:::qa
Machines jodne se latency automatic kyun nahi girti?
---
Extra machines throughput badha sakti hain jab kaam split ho sake, jaise scalability chapter mein. Ek request ke hops tabhi kam honge jab aap us request ke path se kaam hatao. Do machines ek slow query ko automatic tez nahi karti agar dono wahi query chalaati hain.

Isliye pehle sawal yeh hai ki problem service time hai ya queue. Queue hai to capacity ya arrival dekho. Service time hai to sabse bada hop dekho. Galat fix se aap boxes jodoge aur 40 ms wala database hop wahi ka wahi reh jayega.
:::

:::qa
Aap jawab kis order mein dete ho?
---
Pehle latency ki definition, phir 75 ms aur teen hops. Phir throughput ki definition, phir 500, 720, aur gap 220. Phir ek line ki positive gap queue wait jodta hai. Phir ruko, kyunki agla sawal unka hona chahiye.

Agar agla sawal hop ka ho to database 40 ms bolo. Agar agla sawal fix ka ho to gap aur hops ko alag actions batao. Company ka private number invent mat karo. Yeh order sunne wale ko yeh dikhata hai ki aap do metrics ko milaa nahi rahe.
:::

