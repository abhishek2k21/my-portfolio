---
title: "JMeter Plan Shape"
slug: jmeter
section: performance-testing
code: none
description: "Thread group, sampler, aur listener ka shape. 20 users aur 10 second ramp lesson assumption hain. JMeter start nahi hota. Amazon traffic nahi hai."
tags: [jmeter, thread-group, sampler]
---

## Introduction

JMeter ek tool hai jo bahut se HTTP requests bhej sakta hai. Is page pe woh start nahi hota, aur jar ya GUI yahan nahi hai. Aap teen naam seekhte ho. Thread group batata hai kitne virtual users chalenge aur woh kaise start honge. Sampler ek request ka shape hai, method aur path, jo bheja nahi jaata. Listener woh jagah hai jahan result dikhta, aur woh khulta nahi. Is lesson mein 20 users hain aur ramp 10 seconds hai. Yeh Amazon ka traffic nahi hai. Yeh lesson assumption hai. File mein started false likha hai.

Ramp ka matlab hai users pehle second mein ek saath nahi aate. Woh 10 seconds mein dheere aate hain. Agar aap ramp 0 likho to sab ek hi second mein girte hain, aur woh spike ban jaata hai bina aapke iraade ke. Amazon jaisi site pe ramp team choose karti hogi. Aap unka number nahi jaante. Aap 10 seconds ko classroom choice kehte ho. Fresher buttons yaad karta hai aur shape bhool jaata hai. Interview mein shape bolo: users, ramp, request shape, aur label. GUI ka screenshot mat bolo.

## 1. Teen hisse

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Teen hisse
subtitle: Jaise Amazon group sampler listener dikhaye
nodes: Users | Ramp | Loop | Label
captions: 20 | 10s | once | assumption
pill: ok | focus
step: 1. Users | 20 virtual users hain. | focus: 0
step: 2. Ramp | Woh 10 seconds mein aate hain. | focus: 1
step: 3. Loop | Is lesson mein ek baar. | focus: 2
step: 4. Label | Yeh Amazon traffic nahi hai. | focus: 3
:::

### 1.1 Thread group

:::steps
title: Thread group
subtitle: Jaise Amazon aur Thread group
nodes: Users | Ramp | Loop | Label
captions: 20 | 10s | once | assumption
pill: ok | focus
step: 1. Users | 20 virtual users hain. | focus: 0
step: 2. Ramp | Woh 10 seconds mein aate hain. | focus: 1
step: 3. Loop | Is lesson mein ek baar. | focus: 2
step: 4. Label | Yeh Amazon traffic nahi hai. | focus: 3
:::

Thread group ka naam checkout hai is file mein. 20 users lesson assumption hain. Loop count is page pe 1 maan lo, file mein alag field nahi hai, isliye aap loop invent karke report mein mat likhna. Amazon ke real users 20 nahi hain is sentence mein. Virtual user script hai. Woh insaan nahi hai jo cart bharta hai. Aap yeh farq bolte ho taaki koi 20 ko sales na samjhe. Ramp 10 seconds un 20 ko failata hai. Bina ramp ke yeh chhota spike ban jaata hai.

Agar aap users badhao bina yeh jaane ki errors kya hain, to aap stress kar rahe ho aur use load keh rahe ho. Pichhla chapter yeh already kehta hai. JMeter ka screen aapko nahi rokta. Aap khud label likhte ho. Amazon ka account is lesson mein nahi khulta. Aap json padhte ho. started false ka matlab process nahi chala. Example output mein wahi line honi chahiye. Measured graph mat banana.

### 1.2 Sampler aur listener

:::steps
title: Sampler aur listener
subtitle: Jaise Amazon aur Sampler aur listener
nodes: Method | Path | Listen | Closed
captions: GET | shape | results | off
pill: ok | focus
step: 1. Method | Method shape ka hissa hai. | focus: 0
step: 2. Path | Path bheja nahi jaata. | focus: 1
step: 3. Listen | Listener result dikhata. | focus: 2
step: 4. Closed | Woh khulta nahi. | focus: 3
:::

Sampler mein aap method aur path likhte ho, jaise GET aur /lesson/checkout. Is course mein request network pe nahi jaati. Amazon ka real URL mat likhna. /lesson/checkout classroom path hai. Assertion JMeter mein sample ko pass ya fail kehta hai. Yahan assertion chalta nahi. Aap sirf yeh jaante ho ki bina check ke sirf time aadha sach hai. Listener table, graph, ya tree ho sakta hai. Aap unke buttons nahi dhoondhte. Aap kehte ho result yahin dikhega jab tool ho. Abhi tool nahi hai.

Cookie, header, aur body baad ke API track mein the. JMeter unhe sampler pe chipka sakta hai. Is page pe aap unhe json mein nahi daalte, taaki koi soche na ki login ho gaya. Amazon ka token yahan nahi hai. Demo token bhi mat likho jab tak chapter auth na ho, aur yeh chapter auth nahi hai. Khali sampler shape kaafi hai. Listener band hai. Dono baatein example output mein honi chahiye: request not sent, listener not opened.

## 2. Kya likhna hai

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Kya likhna hai
subtitle: Jaise Amazon teen numbers dikhaye
nodes: Name | Users | Ramp | Off
captions: checkout | 20 | 10s | false
pill: ok | focus
step: 1. Name | Group ka naam checkout hai. | focus: 0
step: 2. Users | 20 assumption hai. | focus: 1
step: 3. Ramp | 10 seconds choice hai. | focus: 2
step: 4. Off | started false hai. | focus: 3
:::

### 2.1 Plan card

:::steps
title: Plan card
subtitle: Jaise Amazon aur Plan card
nodes: Name | Users | Ramp | Off
captions: checkout | 20 | 10s | false
pill: ok | focus
step: 1. Name | Group ka naam checkout hai. | focus: 0
step: 2. Users | 20 assumption hai. | focus: 1
step: 3. Ramp | 10 seconds choice hai. | focus: 2
step: 4. Off | started false hai. | focus: 3
:::

Ek card kaafi hai. Naam, users, ramp, label, started. Amazon ke paanch servers ka diagram mat banayo. Aap unhe jaante nahi. Card git mein rehta hai. Koi bhi fresher use padh kar bol sakta hai kya test hota agar tool hota. Hota word yahan Hindi mein hai, English card mein not started likho. 20 ko 200 mat kar dena copy karte waqt. Peak scenario alag chapter hai. Yahan chhota plan hai taaki shape saaf dikhe.

Agar team baad mein kahe 200 users, tab aap file badloge aur label hataoge sirf tab jab unka target likha ho. Tab bhi Amazon ka naam traffic ka proof nahi hai. Target unki line hai, aapki guess nahi. Jab tak target na aaye, lesson assumption rehna chahiye. Yeh aadat SDET ko jhoot se bachati hai. Report mein number ke bagal mein source likho: lesson file, not a measured run.

### 2.2 Galat plan

:::steps
title: Galat plan
subtitle: Jaise Amazon aur Galat plan
nodes: Zero | Secret | Host | Graph
captions: ramp | token | real | fake
pill: ok | focus
step: 1. Zero | Ramp 0 chhupa spike hai. | focus: 0
step: 2. Secret | Token file mein nahi. | focus: 1
step: 3. Host | Real host nahi likhte. | focus: 2
step: 4. Graph | Band listener graph nahi hai. | focus: 3
:::

Chaar galtiyan common hain. Ramp 0 ko normal kehna. Token ko plan mein daalna. Amazon ka real host likhna. Listener band hone pe bhi graph dikhana. Inme se koi bhi is lesson mein pass nahi hai. Aap json check karte ho: users 20, ramp_seconds 10, started false, label lesson assumption. Host key hai hi nahi. Yeh achhi baat hai. Agar koi host add kare, aap use hataate ho jab tak team ka test environment na ho, aur yahan woh nahi hai.

Assignment: nayi json jismein thread_group search ho, users 5, ramp_seconds 5, started false, label lesson assumption. Amazon ASIN mat likhna. Request mat bhejna. Example output mein search, 5 users, 5 seconds, not started, not Amazon traffic likho. Purani checkout file mat badalna. Do plans alag sawal hain. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

## 3. k6 se farq

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: k6 se farq
subtitle: Jaise Amazon GUI aur script dikhaye
nodes: Window | Code | Same | Ask
captions: jmeter | k6 | shape | team
pill: ok | focus
step: 1. Window | JMeter plan dikhata hai. | focus: 0
step: 2. Code | k6 script dikhata hai. | focus: 1
step: 3. Same | Dono mein users aur time hain. | focus: 2
step: 4. Ask | Team ek choose karti hai. | focus: 3
:::

### 3.1 Do tools

:::steps
title: Do tools
subtitle: Jaise Amazon aur Do tools
nodes: Window | Code | Same | Ask
captions: jmeter | k6 | shape | team
pill: ok | focus
step: 1. Window | JMeter plan dikhata hai. | focus: 0
step: 2. Code | k6 script dikhata hai. | focus: 1
step: 3. Same | Dono mein users aur time hain. | focus: 2
step: 4. Ask | Team ek choose karti hai. | focus: 3
:::

JMeter zyada tar GUI se samjhaya jaata hai. k6 zyada tar code se. Dono ka sawal ek hai: kitne virtual users, kitni der, kya check. Amazon inme se koi ek use karti ho. Aap assume nahi karte. Aap dono ka shape jaante ho. Is chapter mein sirf JMeter card hai. Agle chapter mein k6 ki lines hongi, phir bhi binary start nahi hogi. Ladai mat karo kaun better hai. Bolo I can read both shapes and I do not start either here.

Same shape ka matlab same number nahi hai. JMeter card pe 20 users aur 10 seconds hain. k6 card pe 10 users aur 30 seconds honge. Dono lesson assumptions hain. Unhe ek run mat kehna. Amazon ka ek hi load nahi ban jaata. Alag file, alag sawal. Jab aap report likho, file ka naam likho. Bina naam ke 20 aur 10 mix ho jaate hain.

### 3.2 Start nahi

:::steps
title: Start nahi
subtitle: Jaise Amazon aur Start nahi
nodes: NoGUI | NoJar | Read | Say
captions: closed | missing | json | honest
pill: ok | focus
step: 1. NoGUI | Window nahi khulti. | focus: 0
step: 2. NoJar | Jar yahan nahi hai. | focus: 1
step: 3. Read | Aap json padhte ho. | focus: 2
step: 4. Say | Not started bolo. | focus: 3
:::

CI mein bhi JMeter start nahi hoga is course ke build pe. Aap yeh jhoot mat bolna ki pipeline ne 20 users chala diye. Pipeline ne file copy ki hogi, process nahi. Amazon ka Jenkins aapne dekha nahi. Agar kabhi dekho, tab bhi number ko apni aankhon se padho, yaad se nahi. Yahan aankhein json padhti hain. started false saaf hai. Usse SUCCESS mat likho. Success tab hai jab run hota hai. Yahan run nahi hota.

Fresher ko bolo teen cheezein file se padhe bina GUI ke. Users 20. Ramp 10. Started false. Phir ek line: not Amazon traffic. Itna kaafi hai is chapter ke liye. Agle chapter mein script ka shape aayega. Wahan bhi process off rahega. Aap dono pages ko alag yaad rakhoge kyunki numbers alag hain.

## 4. Bolna

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Bolna
subtitle: Jaise Amazon shape only dikhaye
nodes: Group | Ramp | Off | Label
captions: 20 | 10s | false | lesson
pill: ok | focus
step: 1. Group | Thread group users batata hai. | focus: 0
step: 2. Ramp | Ramp unhe failata hai. | focus: 1
step: 3. Off | Tool start nahi hota. | focus: 2
step: 4. Label | 20 assumption hai. | focus: 3
:::

### 4.1 Minute

:::steps
title: Minute
subtitle: Jaise Amazon aur Minute
nodes: Group | Ramp | Off | Label
captions: 20 | 10s | false | lesson
pill: ok | focus
step: 1. Group | Thread group users batata hai. | focus: 0
step: 2. Ramp | Ramp unhe failata hai. | focus: 1
step: 3. Off | Tool start nahi hota. | focus: 2
step: 4. Label | 20 assumption hai. | focus: 3
:::

Ek minute: JMeter ka thread group users aur ramp rakhta hai. Sampler request ka shape hai jo bheja nahi jaata. Listener band hai. Is lesson mein 20 users aur 10 seconds hain, Amazon traffic nahi. File started false kehti hai. Main window nahi kholta. Yeh kaafi hai. Host aur token nahi dikhata.

Agar woh poochein kitne orders hue, to bolo yeh users hain, orders nahi. 20 scripts hain, 20 kharidein nahi. Amazon ki sales is number se nahi nikalti. Yeh galat sawal hai is file ka. Sahi sawal hai: kitne virtual users, kitni ramp, aur kya label. Aap wahi jawab dete ho. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

### 4.2 Yaad

:::steps
title: Yaad
subtitle: Jaise Amazon aur Yaad
nodes: Three | No | Label | Next
captions: parts | network | assumption | k6
pill: ok | focus
step: 1. Three | Group, sampler, listener. | focus: 0
step: 2. No | Request nahi gayi. | focus: 1
step: 3. Label | Lesson assumption likho. | focus: 2
step: 4. Next | k6 agla shape hai. | focus: 3
:::

Char lines. Thread group, sampler, listener. Request network pe nahi gayi. 20 aur 10 seconds lesson assumption hain. k6 agla chapter hai, alag numbers ke saath. Amazon story hai. Window band hai. Bas itna. Aap json dikha kar chup ho sakte ho. Extra server mat jodo. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

Agla page script hai, GUI nahi. Aap wahan VU aur duration bolenge. 10 aur 30 seconds. Unhe is 20 aur 10 se mat milana. Dono assumptions hain aur dono alag files hain. Swiggy us page ki story hogi. Amazon is page ki story hai. Company badalne se traffic sach nahi hota. Yeh classroom hai. Yeh kisi company ka live traffic nahi hai. Jo number dikhe woh assumption hai. Tool yahan start nahi hota.

## 5. Commands aur config

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Config
subtitle: Jaise Amazon config file padhe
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
subtitle: Jaise Amazon config git mein rakhe
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Pehle file local likho. | focus: 0
step: 2. Commit | Phir git mein rakho. | focus: 1
:::

Yeh JMeter ka plan card hai. Process start nahi hota. 20 users lesson assumption hain.

```json jmeter-lesson.json
{
  "tool": "jmeter",
  "started": false,
  "thread_group": "checkout",
  "users": 20,
  "ramp_seconds": 10,
  "label": "lesson assumption"
}
```

Example output, CI mein nahi chalta:

```output
tool jmeter
started false
thread group checkout
users 20
ramp 10 seconds
label lesson assumption
not Amazon traffic
```

### 5.2 Aap agla kya type karte ho

:::steps
title: Next command
subtitle: Jaise Amazon ek command chalaye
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
line: A thread group holds users and a ramp. | Thread group users aur ramp rakhta hai.
line: Twenty users and ten seconds are a lesson assumption. | 20 users aur 10 seconds lesson assumption hain.
line: The request is not sent. The listener stays closed. | Request nahi jaati. Listener band rehta hai.
line: A ramp of zero is a hidden spike. | Ramp zero chhupa hua spike hai.
line: I do not open the JMeter window. | Main JMeter window nahi kholta.
line: These are scripts, not orders. | Yeh scripts hain, orders nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Teen hisse.** Thread group ka naam checkout hai is file mein. 20 users lesson assumption hain. Loop count is page pe 1 maan lo, file mein alag field nahi hai, isliye aap loop invent karke report mein mat likhna. Amazon ke real users 20 nahi hain is sentence mein. Virtual user script hai. Woh insaan nahi hai jo cart bharta hai. Aap yeh farq bolte ho taaki koi 20 ko sales na samjhe. Ramp 10 seconds un 20 ko failata hai. Bina ramp ke yeh chhota spike ban jaata hai.
- **2. Kya likhna hai.** Ek card kaafi hai. Naam, users, ramp, label, started. Amazon ke paanch servers ka diagram mat banayo. Aap unhe jaante nahi. Card git mein rehta hai. Koi bhi fresher use padh kar bol sakta hai kya test hota agar tool hota. Hota word yahan Hindi mein hai, English card mein not started likho. 20 ko 200 mat kar dena copy karte waqt. Peak scenario alag chapter hai. Yahan chhota plan hai taaki shape saaf dikhe.
- **3. k6 se farq.** JMeter zyada tar GUI se samjhaya jaata hai. k6 zyada tar code se. Dono ka sawal ek hai: kitne virtual users, kitni der, kya check. Amazon inme se koi ek use karti ho. Aap assume nahi karte. Aap dono ka shape jaante ho. Is chapter mein sirf JMeter card hai. Agle chapter mein k6 ki lines hongi, phir bhi binary start nahi hogi. Ladai mat karo kaun better hai. Bolo I can read both shapes and I do not start either here.
- **4. Bolna.** Ek minute: JMeter ka thread group users aur ramp rakhta hai. Sampler request ka shape hai jo bheja nahi jaata. Listener band hai. Is lesson mein 20 users aur 10 seconds hain, Amazon traffic nahi. File started false kehti hai. Main window nahi kholta. Yeh kaafi hai. Host aur token nahi dikhata.

## Practice Questions

1. Thread group kya rakhta hai?

:::answer
**Jawab:** Kitne virtual users chalenge aur woh kitni ramp mein start honge. Yahan 20 aur 10 seconds.

1. Yeh Amazon traffic nahi hai.
2. Ramp 0 chhupa spike hai.
3. 20 orders nahi hain.
4. started false hai.

**Edges:** Loop invent mat karna.
:::

2. Sampler aur listener kya karte hain is page pe?

:::answer
**Jawab:** Sampler request ka shape hai jo bheja nahi jaata. Listener band hai.

1. Real Amazon URL nahi.
2. Token nahi likhte.
3. Graph nahi dikhate.
4. Path /lesson/checkout classroom hai.

**Edges:** Assertion yahan nahi chalti.
:::

3. started false ka matlab kya hai?

:::answer
**Jawab:** Process nahi chala. File copy ho sakti hai. SUCCESS mat likho.

1. CI bhi JMeter start nahi karti yahan.
2. Example output graph nahi hai.
3. Source lesson file likho.
4. Window band hai.

**Edges:** Amazon Jenkins claim nahi.
:::

4. k6 se number same kyun nahi hain?

:::answer
**Jawab:** Alag file, alag sawal. 20 aur 10 seconds yahan. 10 users aur 30 seconds wahan.

1. Dono assumptions hain.
2. Ek Amazon load nahi bante.
3. Report mein file ka naam likho.
4. Shape milta hai, number nahi.

**Edges:** Company badalne se traffic sach nahi hota.
:::

5. Ramp kyun likhte hain?

:::answer
**Jawab:** Taaki 20 users ek second mein na giren. 10 seconds unhe failata hai.

1. Ramp 0 spike hai.
2. 10 seconds classroom choice hai.
3. Team ka ramp aap guess nahi karte.
4. Label saath likho.

**Edges:** Peak alag chapter hai.
:::

6. Assignment mein purani file kyun nahi badalte?

:::answer
**Jawab:** Checkout plan locked hai. Search naya sawal hai, users 5, ramp 5.

1. ASIN mat likhna.
2. Request mat bhejna.
3. started false rakho.
4. not Amazon traffic likho.

**Edges:** Do plans alag hain.
:::

## Assignment

Nayi json: thread_group search, users 5, ramp_seconds 5, started false, label lesson assumption. Amazon product id mat likhna. Request mat bhejna. Example output: search, 5 users, 5 seconds, not started, not Amazon traffic. Checkout file mat badalna.

## Q&A

:::qa
JMeter thread group kya hai?
---
Woh hissa jo virtual users aur ramp rakhta hai. Is lesson mein 20 users aur 10 seconds hain.

Yeh Amazon traffic nahi hai. started false hai. Window nahi khulti.
:::

:::qa
Ramp 0 kyun nahi likhte?
---
Tab sab users ek second mein aate hain. Woh spike hai, load nahi.

10 seconds classroom choice hai. Team ka asli ramp guess nahi karte.
:::

:::qa
Sampler request kyun nahi bhejta yahan?
---
Network is course mein is tarah nahi kholte. Path classroom hai, Amazon host nahi.

Listener bhi band hai. Graph dikhana jhoot hoga.
:::

:::qa
20 users orders kyun nahi hain?
---
Woh scripts hain. Kharid ka count nahi. Sales nikalna galat sawal hai.

Sahi sawal users, ramp, aur label hai. Source lesson file likho.
:::

:::qa
k6 ko is card se alag kyun rakhte ho?
---
Numbers alag hain. 20 aur 10 seconds yahan. 10 users aur 30 seconds wahan. Dono assumptions hain.

Ek hi Amazon load mat banao. Report mein file ka naam likho.
:::

:::qa
SUCCESS kyun nahi likhte?
---
Success tab hota hai jab run ho. Yahan process start nahi hua. started false hai.

CI ne file copy ki ho to bhi run nahi hua. Amazon Jenkins claim nahi karte.
:::

