---
title: "Why Performance Tests Exist"
slug: why-performance-tests
section: performance-testing
code: none
description: "Ek user ka sahi jawab kaafi nahi hota. Load, stress, soak, aur spike alag sawal hain. 50 users aur p95 800 ms lesson assumption hain, Flipkart traffic nahi."
tags: [performance, load, stress]
---

## Introduction

Functional test yeh poochta hai ki ek user ka checkout sahi page deta hai ya nahi. Performance test yeh poochta hai ki bahut se scripted users ek saath aayein to system kya karta hai. Virtual user ek script hai, koi insaan nahi. Load test users ko steady rakhta hai. Stress test us count ke paar jaata hai jab tak kuch toote. Soak lamba chalta hai taaki leak dikhe. Spike achanak jump hai. Is page pe 50 users aur p95 800 ms lesson assumption hain. Yeh Flipkart ka live traffic nahi hai. JMeter aur k6 yahan start nahi hote.

p95 ka matlab hai 95 percent samples is time ya usse kam pe khatam hue. Agar p95 800 ms hai to aap yeh nahi kehte ki har user ko 800 ms laga. Aap yeh kehte ho ki lesson table mein 95 percent samples 800 ms ke andar hain. Fresher ek sahi click ko speed maan leta hai. Ek click speed nahi hai. Speed tab dikhti hai jab count badhta hai. Flipkart jaisi site pe yeh sawal roz aata hoga. Aap unka number claim nahi karte. Aap classroom number padhte ho aur use label karte ho.

## 1. Chaar prakar

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Chaar prakar
subtitle: Jaise Flipkart load stress soak spike dikhaye
nodes: Load | Stress | Steady | Break
captions: 50 | past | hold | watch
pill: ok | focus
step: 1. Load | 50 users steady hain. | focus: 0
step: 2. Stress | Count limit ke paar hai. | focus: 1
step: 3. Steady | Load tootne ke liye nahi hai. | focus: 2
step: 4. Break | Stress yeh dekhta hai kahan toota. | focus: 3
:::

### 1.1 Load aur stress

:::steps
title: Load aur stress
subtitle: Jaise Flipkart aur Load aur stress
nodes: Load | Stress | Steady | Break
captions: 50 | past | hold | watch
pill: ok | focus
step: 1. Load | 50 users steady hain. | focus: 0
step: 2. Stress | Count limit ke paar hai. | focus: 1
step: 3. Steady | Load tootne ke liye nahi hai. | focus: 2
step: 4. Break | Stress yeh dekhta hai kahan toota. | focus: 3
:::

Load test ka maksad hai dekhna ki chosen count pe system apna kaam karta hai ya nahi. Is lesson mein woh count 50 hai. Yeh Flipkart ka peak nahi hai. Aap 50 ko steady rakhte ho, achanak 500 nahi karte. Stress alag hai. Stress jaan boojh kar limit ke paar jaata hai taaki aap dekh sako pehla kya toota: error, timeout, ya bahut slow reply. Dono ko ek naam mat do. Interview mein bolo load holds a count and stress walks past it. Number hamesha assumption likho.

Fresher stress ko roz ka test bana deta hai. Roz ka test load hona chahiye, chhota aur repeatable. Stress kabhi kabhi hota hai, jab aap limit dhundh rahe ho. Flipkart sale ka din stress jaisa lag sakta hai. Aap yeh nahi jaante ki unka din kaisa hota hai, isliye aap story bolte ho, fact nahi. Classroom mein 50 load hai aur usse upar stress hai. Tool start nahi hota. Aap plan file padhte ho. Output example hai, measured result nahi.

### 1.2 Soak aur spike

:::steps
title: Soak aur spike
subtitle: Jaise Flipkart aur Soak aur spike
nodes: Soak | Spike | Leak | Jump
captions: long | sudden | slow | fast
pill: ok | focus
step: 1. Soak | Lamba run leak dikhata hai. | focus: 0
step: 2. Spike | Achanak jump alag sawal hai. | focus: 1
step: 3. Leak | Shuruat mein sab theek hota hai. | focus: 2
step: 4. Jump | Spike average ko hide karta hai. | focus: 3
:::

Soak test lamba chalta hai taaki aap woh bug pakdo jo pehle minute mein nahi dikhta. Memory dheere badh sakti hai. Connection pool dheere khatam ho sakta hai. Is lesson mein aap sirf idea padhte ho, ghante ka run nahi chalate. Spike ka sawal alag hai. Users achanak 5 se 200 ho jayein to kya hota hai. Yeh IRCTC jaisi kahani baad ke chapter mein hai, yahan sirf naam hai. Flipkart ka flash sale aap claim nahi karte. Dono tests ko average response se mat chhupao. Average spike ko gayab kar deta hai.

Char prakar yaad rakho. Load steady hai. Stress limit ke paar hai. Soak lamba hai. Spike achanak hai. Flipkart inme se kai chala sakti hai. Aap unka schedule nahi jaante. Aap classroom schedule likhte ho: 50 users, p95 800 ms, tool started false. Yeh file git mein reh sakti hai. Yeh server start nahi karti. Jab project ho, tab team apna count chunegi. Tab tak assumption label hataana mat.

## 2. Kya naapna hai

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Kya naapna hai
subtitle: Jaise Flipkart time errors count dikhaye
nodes: p50 | p95 | p99 | Avg
captions: middle | tail | far | hides
pill: ok | focus
step: 1. p50 | Beech ka sample hai. | focus: 0
step: 2. p95 | 95 percent iske andar hain. | focus: 1
step: 3. p99 | Aur door ki tail hai. | focus: 2
step: 4. Avg | Average tail ko chhupata hai. | focus: 3
:::

### 2.1 Time

:::steps
title: Time
subtitle: Jaise Flipkart aur Time
nodes: p50 | p95 | p99 | Avg
captions: middle | tail | far | hides
pill: ok | focus
step: 1. p50 | Beech ka sample hai. | focus: 0
step: 2. p95 | 95 percent iske andar hain. | focus: 1
step: 3. p99 | Aur door ki tail hai. | focus: 2
step: 4. Avg | Average tail ko chhupata hai. | focus: 3
:::

Sirf average mat padho. Average kuch slow users ko chhupa deta hai. p95 un slow users ko dikhata hai bina ek akele outlier ko poori kahani banaaye. Is lesson mein p95 800 ms hai. p99 aur bhi door ho sakta hai, yahan number nahi diya. Flipkart ka SLA aap invent nahi karte. Aap kehte ho: in this lesson, p95 is 800 ms, and that is an assumption. Agar baad mein table mein p95 badhe, to aap pehle error rate dekho, phir time. Dono alag columns hain.

Time tab meaningful hai jab aap yeh bhi likho kitne requests the. 10 requests pe p95 ek kahani hai. 1000 pe doosri. Is chapter ka plan 50 users kehta hai, request count nahi. Use mat milao. Flipkart ke crore users ko is 50 se mat jodo. Virtual users requests bhejte hain. Kitni requests, kitni der, yeh scenario chapter mein aayega. Abhi sirf yeh yaad rakho ki time bina count ke adhoori line hai.

### 2.2 Errors

:::steps
title: Errors
subtitle: Jaise Flipkart aur Errors
nodes: Pass | Fail | Rate | Stop
captions: 200 | timeout | share | gate
pill: ok | focus
step: 1. Pass | Sahi status ek sample hai. | focus: 0
step: 2. Fail | Timeout bhi fail hai. | focus: 1
step: 3. Rate | Fails ko requests se baanto. | focus: 2
step: 4. Stop | Rate badhe to aage mat badhao. | focus: 3
:::

Ek bhi error ko chhupaana galat hai, aur har error ko site down bolna bhi galat hai. Error rate fails ko total requests se baantta hai. Is page pe rate ka number nahi hai. Aage wale chapter mein 1000 requests aur 10 errors lesson assumption honge, yani 1 percent. Yahan sirf idea hai. Flipkart ka error budget aap nahi jaante. Timeout ko pass mat likho. Slow-but-200 alag column hai. 500 alag column hai. Dono ko ek fail bucket mein daalna report ko dhundhla karta hai.

Jab error rate badhe, count mat badhao. Pehle rukko aur dekho kya fail ho raha hai. Yeh quality gate nahi hai. Quality gate ek pipeline rule hai jo release rokta hai jab chuna hua check fail ho. Woh idea CI chapter mein detail se aayega. Yahan sirf performance ka rukna hai. Flipkart checkout ko aur load dena jab errors chal rahe hon, classroom mein bhi galat hai. Aap plan file mein tool_started false dekhte ho. Iska matlab server chala hi nahi. Example output padho. Use measured graph mat kaho.

## 3. Kya claim nahi

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Kya claim nahi
subtitle: Jaise Flipkart assumption only dikhaye
nodes: Write | Say | Skip | Ask
captions: assumption | lesson | secret | team
pill: ok | focus
step: 1. Write | File pe label likho. | focus: 0
step: 2. Say | Bolein lesson assumption. | focus: 1
step: 3. Skip | Private number mat banayo. | focus: 2
step: 4. Ask | Asli count team se aayega. | focus: 3
:::

### 3.1 Label

:::steps
title: Label
subtitle: Jaise Flipkart aur Label
nodes: Write | Say | Skip | Ask
captions: assumption | lesson | secret | team
pill: ok | focus
step: 1. Write | File pe label likho. | focus: 0
step: 2. Say | Bolein lesson assumption. | focus: 1
step: 3. Skip | Private number mat banayo. | focus: 2
step: 4. Ask | Asli count team se aayega. | focus: 3
:::

Har number ke saath label likho: lesson assumption. Bina label ke 50 users Flipkart ka traffic ban jaata hai reader ke dimaag mein. Aapko woh traffic pata nahi. Aapko unka server count bhi nahi pata. Isliye aap nahi likhte. Interview mein agar koi pooche kitne users chahiye, to bolo I start from a lesson count and I replace it when the team gives a real target. Target unka hota hai. Aapka kaam label hai. File mein users 50 aur label lesson assumption saath hain.

Tool na chalna bhi label hai. JMeter GUI is machine pe nahi khulega. k6 binary nahi hai. Aap phir bhi plan padh sakte ho. Yeh SDET ke liye kaafi hai is chapter mein. Flipkart ke engineers apna lab chalate honge. Aap unka lab describe nahi karte. Aap kehte ho the shape of a plan is a count, a limit, and a label. Phir aap file dikhate ho. Server ka screenshot nahi hai, aur chahiye bhi nahi.

### 3.2 Galat compare

:::steps
title: Galat compare
subtitle: Jaise Flipkart aur Galat compare
nodes: Shop | Bank | Ride | Own
captions: different | different | different | lesson
pill: ok | focus
step: 1. Shop | Shop ka count bank nahi hai. | focus: 0
step: 2. Bank | Payment ka time alag hota hai. | focus: 1
step: 3. Ride | Ride ka spike alag hai. | focus: 2
step: 4. Own | Apna lesson number rakho. | focus: 3
:::

50 users ko Flipkart, PhonePe, aur IRCTC pe ek saath mat chipkao. Teenon ka kaam alag hai. Ek lesson number ek sawal ke liye hai. Jab aap scenario chapter mein 200 peak likhoge, woh bhi assumption hoga, IRCTC ki ticket line nahi. Yahan 50 checkout plan ka hissa hai. Use doosri company ke dashboard se mat compare karo. Compare tab hota hai jab dono numbers ek hi system pe, ek hi din, ek hi test se aayein. Woh din is page pe nahi hai.

Assignment: ek nayi yaml likho jismein load_users 20, stress_users 40, label lesson assumption, aur tool_started false ho. Flipkart ka koi SKU mat likhna. p95 mat invent karna jab tak aapne use measure na kiya ho, aur yahan measure hoga nahi. File git mein rakho. Server mat chalao. Expected example output mein 20 aur 40 dono dikho, aur ek line likho not live traffic.

## 4. Aage kya

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Aage kya
subtitle: Jaise Flipkart tools phir numbers dikhaye
nodes: GUI | Script | Off | Read
captions: jmeter | k6 | not started | file
pill: ok | focus
step: 1. GUI | JMeter plan dikhata hai. | focus: 0
step: 2. Script | k6 script dikhata hai. | focus: 1
step: 3. Off | Dono start nahi hote. | focus: 2
step: 4. Read | Aap file padhte ho. | focus: 3
:::

### 4.1 JMeter aur k6

:::steps
title: JMeter aur k6
subtitle: Jaise Flipkart aur JMeter aur k6
nodes: GUI | Script | Off | Read
captions: jmeter | k6 | not started | file
pill: ok | focus
step: 1. GUI | JMeter plan dikhata hai. | focus: 0
step: 2. Script | k6 script dikhata hai. | focus: 1
step: 3. Off | Dono start nahi hote. | focus: 2
step: 4. Read | Aap file padhte ho. | focus: 3
:::

Agle chapter mein JMeter ka thread group hai, 20 users, ramp 10 seconds, lesson assumption. Uske baad k6 ka script idea hai, 10 virtual users, 30 seconds. Dono tools is course mein start nahi honge. Aap unka shape pehchanoge. Flipkart inme se koi ek use karti ho sakti hai. Aap puchte ho, assume nahi karte. Shape yeh hai: kitne users, kitni der, kya label. Bina in teen ke plan adhoora hai. GUI ke buttons yaad rakhne se pehle yeh teen likho.

Results wale chapter mein aap 1000 requests, 10 errors, p95 450 ms padhoge. Woh bhi assumption hai. Bottleneck chapter mein aap sochoge error, database, pool, ya lock. Koi incident file nahi hai. Flipkart ka outage aap likhte nahi. Aap ek path likhte ho: checkout. Phir aap dekhte ho kaun sa signal pehle bigda. Yahi poora track hai. Shuruat yeh hai ki aap performance ko functional se alag kar sako.

### 4.2 Yaad

:::steps
title: Yaad
subtitle: Jaise Flipkart aur Yaad
nodes: Four | p95 | Label | Off
captions: kinds | tail | assumption | tools
pill: ok | focus
step: 1. Four | Load, stress, soak, spike. | focus: 0
step: 2. p95 | 95 percent is time ke andar. | focus: 1
step: 3. Label | Har number assumption hai. | focus: 2
step: 4. Off | Tool start nahi hota. | focus: 3
:::

Char lines interview ke liye. Load steady hai, stress limit ke paar, soak lamba, spike achanak. p95 tail hai, average nahi. Har number pe lesson assumption likha hai. JMeter aur k6 is page pe start nahi hote. Flipkart sirf story hai. 50 users unka traffic nahi hai. Aap plan yaml dikha sakte ho. Isi se chapter poora hai.

Agla page JMeter ka shape hai, abhi bhi bina GUI ke. Aap thread group ka naam bol sakte ho. Aap ramp bol sakte ho. Aap yeh bhi bol sakte ho ki process start nahi hua. Yeh teen sentences fresher ko tool ke peeche le jaate hain bina jhoot ke. Flipkart ka account nahi chahiye. File kaafi hai.

## 5. Commands aur config

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Config
subtitle: Jaise Flipkart config file padhe
nodes: File | Check | Run
captions: text | syntax | example
pill: ok | focus
step: 1. File | File text hai, abhi server nahi. | focus: 0
step: 2. Check | Build syntax check karti hai. | focus: 1
step: 3. Run | Output example hai, CI mein nahi chalta. | focus: 2
:::

Yeh samples asli commands aur asli config ka shape hain. Neeche ka output example output hai. Yeh site build ke time Docker, Kubernetes, Jenkins, ya AWS start nahi karti.

### 5.1 File

:::steps
title: File
subtitle: Jaise Flipkart config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh plan file hai. 50 users aur 800 ms lesson assumption hain. JMeter start nahi hota.

```yaml lesson-plan.yml
plan: checkout
label: lesson assumption
users: 50
p95_ms: 800
tool_started: false
```

Example output, CI mein nahi chalta:

```output
plan checkout
label lesson assumption
users 50
p95 800 ms
tool not started
not Flipkart traffic
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Flipkart ek command chalaye
nodes: Command | Result
captions: type | see
pill: ok | focus
step: 1. Command | Ek command type karo. | focus: 0
step: 2. Result | Example result se milao. | focus: 1
:::

Jab tool install ho, command khud chalao aur compare karo. Example mein naam demo ho to apna resource naam laga dena. Secret ko file mein copy mat karna.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A load test holds a steady count. A stress test walks past it. | Load test count ko steady rakhta hai. Stress uske paar jaata hai.
line: p95 means 95 percent of samples finished within this time. | p95 ka matlab 95 percent samples is time ke andar khatam hue.
line: Fifty users here is a lesson assumption, not live traffic. | Yahan 50 users lesson assumption hai, live traffic nahi.
line: A soak is long. A spike is sudden. | Soak lamba hai. Spike achanak hai.
line: I do not start JMeter or k6 on this page. | Is page pe main JMeter ya k6 start nahi karta.
line: When errors rise, I stop adding users. | Jab errors badhte hain, main users nahi badhata.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Chaar prakar.** Load test ka maksad hai dekhna ki chosen count pe system apna kaam karta hai ya nahi. Is lesson mein woh count 50 hai. Yeh Flipkart ka peak nahi hai. Aap 50 ko steady rakhte ho, achanak 500 nahi karte. Stress alag hai. Stress jaan boojh kar limit ke paar jaata hai taaki aap dekh sako pehla kya toota: error, timeout, ya bahut slow reply. Dono ko ek naam mat do. Interview mein bolo load holds a count and stress walks past it. Number hamesha assumption likho.
- **2. Kya naapna hai.** Sirf average mat padho. Average kuch slow users ko chhupa deta hai. p95 un slow users ko dikhata hai bina ek akele outlier ko poori kahani banaaye. Is lesson mein p95 800 ms hai. p99 aur bhi door ho sakta hai, yahan number nahi diya. Flipkart ka SLA aap invent nahi karte. Aap kehte ho: in this lesson, p95 is 800 ms, and that is an assumption. Agar baad mein table mein p95 badhe, to aap pehle error rate dekho, phir time. Dono alag columns hain.
- **3. Kya claim nahi.** Har number ke saath label likho: lesson assumption. Bina label ke 50 users Flipkart ka traffic ban jaata hai reader ke dimaag mein. Aapko woh traffic pata nahi. Aapko unka server count bhi nahi pata. Isliye aap nahi likhte. Interview mein agar koi pooche kitne users chahiye, to bolo I start from a lesson count and I replace it when the team gives a real target. Target unka hota hai. Aapka kaam label hai. File mein users 50 aur label lesson assumption saath hain.
- **4. Aage kya.** Agle chapter mein JMeter ka thread group hai, 20 users, ramp 10 seconds, lesson assumption. Uske baad k6 ka script idea hai, 10 virtual users, 30 seconds. Dono tools is course mein start nahi honge. Aap unka shape pehchanoge. Flipkart inme se koi ek use karti ho sakti hai. Aap puchte ho, assume nahi karte. Shape yeh hai: kitne users, kitni der, kya label. Bina in teen ke plan adhoora hai. GUI ke buttons yaad rakhne se pehle yeh teen likho.

## Practice Questions

1. Load aur stress mein farq kya hai?

:::answer
**Jawab:** Load ek chosen count ko steady rakhta hai. Stress us count ke paar jaata hai.

1. Is lesson mein load 50 hai.
2. 50 Flipkart traffic nahi hai.
3. Stress yeh dekhta hai kya toota.
4. Dono ko ek naam mat do.

**Edges:** Roz ka test stress nahi hona chahiye.
:::

2. p95 kya kehta hai?

:::answer
**Jawab:** 95 percent samples is time ya usse kam pe khatam hue. Har user nahi.

1. Is lesson mein 800 ms hai.
2. Average tail ko chhupata hai.
3. Yeh assumption hai.
4. Count ke bina time adhoora hai.

**Edges:** p99 yahan diya nahi gaya.
:::

3. Soak kis bug ko pakadta hai?

:::answer
**Jawab:** Woh bug jo pehle minute mein nahi dikhta, jaise dheere badhti memory.

1. Spike achanak jump hai.
2. Aap ghante ka run nahi chalate.
3. Average spike ko gayab karta hai.
4. Label hataana mat.

**Edges:** Flash sale claim nahi hai.
:::

4. Error rate badhe to kya karte ho?

:::answer
**Jawab:** Count nahi badhate. Rukte ho aur dekhte ho kya fail ho raha hai.

1. Timeout pass nahi hai.
2. Slow 200 alag column hai.
3. Yeh quality gate nahi hai.
4. tool_started false hai.

**Edges:** Example output graph nahi hai.
:::

5. 50 users ko teen companies pe kyun nahi chipkate?

:::answer
**Jawab:** Unka kaam alag hai. Ek lesson number ek sawal ka hai.

1. Aapko traffic pata nahi.
2. Compare tab jab same test ho.
3. Label likho.
4. Private number mat banayo.

**Edges:** Flipkart ka server count nahi likhte.
:::

6. Is page pe tool kyun nahi chalta?

:::answer
**Jawab:** JMeter aur k6 yahan installed nahi hain. Aap plan ka shape padhte ho.

1. File git mein reh sakti hai.
2. Output example hai.
3. Screenshot nahi chahiye.
4. Teen cheezein: users, time, label.

**Edges:** Account ki zaroorat nahi.
:::

## Assignment

Nayi yaml: load_users 20, stress_users 40, label lesson assumption, tool_started false. Flipkart SKU mat likhna. p95 invent mat karna. Server mat chalao. Example output mein 20, 40, aur not live traffic likho.

## Q&A

:::qa
Performance test functional test se alag kyun hai?
---
Functional ek user ka sahi jawab dekhta hai. Performance yeh dekhta hai ki bahut scripted users pe system kya karta hai.

Virtual user insaan nahi hai. 50 users is page pe Flipkart traffic nahi, lesson assumption hai.
:::

:::qa
Load, stress, soak, spike ek line mein kya hain?
---
Load steady count hai. Stress limit ke paar hai. Soak lamba run hai. Spike achanak jump hai.

Inhe ek average mein mat milao. Tool start nahi hota. Number assumption rehta hai.
:::

:::qa
p95 average se better kyun hai?
---
Average slow users ko chhupa deta hai. p95 kehta hai 95 percent samples is time ke andar khatam hue.

800 ms har user ka wait nahi hai. Yeh lesson number hai. Flipkart SLA invent nahi karte.
:::

:::qa
Error rate badhne pe count kyun nahi badhte?
---
Pehle yeh dekho kya fail ho raha hai. Aur load us sawal ko dhundhla karti hai.

Timeout pass nahi hai. Yeh rukna quality gate nahi hai. Woh idea CI mein aayega.
:::

:::qa
Lesson number ko company traffic kyun nahi kehte?
---
Aapko unka traffic pata nahi. Bina label ke reader use sach maan leta hai.

50 users ek checkout plan hai. Use teen companies pe chipkaana compare nahi hai.
:::

:::qa
Tool start kiye bina aap kya dikha sakte ho?
---
Plan ka shape: users, limit, aur label. File mein tool_started false hai.

JMeter aur k6 yahan nahi chalte. Example output measured graph nahi hai.
:::

