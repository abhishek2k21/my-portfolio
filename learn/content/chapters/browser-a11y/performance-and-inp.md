---
title: "Performance and INP"
slug: performance-and-inp
section: browser-a11y
code: js
description: "INP, Interaction to Next Paint, tap se us paint tak ka time hai jo result dikhaye. Public guidance 200ms ya kam ko good kehti hai, 500 tak needs-work, uske upar poor. Delay input, handler, ya paint ho sakta hai. Lesson numbers kisi app ka score nahi hain."
tags: [inp, main-thread, input, paint]
---

## Introduction

INP woh idea hai jiska naam pehle lena chahiye. INP, Interaction to Next Paint, tap ya key se us agle paint tak ka time hai jo result dikhaye. Public guidance 200 milliseconds ya usse kam ko good kehti hai. Is lesson mein PhonePe pay tap 180 aur 200 pe good, aur 600 pe poor print karta hai. Delay handler se pehle lamba task ho sakta hai, handler ke andar kaam, ya uske baad ka paint. Yeh milliseconds lesson inputs hain, measured company score nahi. Chhota pressed state jaldi dikhao. Bhaari sorting ko tap se hatao. Jab main thread busy ho to network ko ilzaam mat do. Bolte waqt input delay ko paint se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Pay handler pressed state paint karne se pehle badi list sort karta hai, aur tap mara hua lagta hai. Handler delay paint ke aage baith gaya. Pehle pressed state paint karo. Bhaari kaam baad mein, chhote tukdon mein karo. PhonePe ko tap turant dikhana chahiye, chahe receipt der se aaye. Main pehle feedback paint karta hoon. Bhaari kaam tap ke andar nahi baithta.

## 1. Band

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a pay tap split into input delay, the handler, and paint. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Band
subtitle: Jaise PhonePe good aur poor lesson inputs kaise bante hain dikhaye
nodes: Good | Mid | Poor
captions: 200 | 500 | 600
pill: ok | focus
step: 1. Good | 200 tak good hai. | focus: 0
step: 2. Mid | 500 tak needs-work hai. | focus: 1
step: 3. Poor | 600 poor hai. | focus: 2
:::

### 1.1 Seema

:::steps
title: Seema
subtitle: Jaise PhonePe aur Seema
nodes: Good | Mid | Poor
captions: 200 | 500 | 600
pill: ok | focus
step: 1. Good | 200 tak good hai. | focus: 0
step: 2. Mid | 500 tak needs-work hai. | focus: 1
step: 3. Poor | 600 poor hai. | focus: 2
:::

The bands woh idea hai jiska naam pehle lena chahiye. Public guidance: 200 milliseconds ya kam good hai, usse upar aur 500 tak needs work hai, aur 500 se upar poor hai. Lesson 180, 200, aur 600 ke liye good, good, aur poor print karta hai. 200 khud is check mein good hai kyunki test less than or equal hai. Kaho source public guidance hai. Sample ko company dashboard se mat jodo. Bolte waqt good ko poor se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Jawab kehta hai PhonePe ka INP 180 milliseconds hai. 180 sirf woh input hai jo good band mein girta hai. Public bands kaho, aur kaho asli trace measure karoge. PhonePe explanation bands use kar sakti hai bina unka score quote kiye. 200 milliseconds ya kam public good band hai. Main app score invent nahi karta.

Yeh file plain Node hai. 180 aur 200 lesson inputs good hain. 600 poor hai. Yeh kisi app ka measured INP nahi. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js InpBand.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function inp(ms) {
  if (ms < 0) return "rejected";
  if (ms <= 200) return "good";
  if (ms <= 500) return "needs-work";
  return "poor";
}
console.log(inp(180));
console.log(inp(200));
console.log(inp(600));
```

**Expected output**

```output
good
good
poor
```

### 1.2 Feedback

:::steps
title: Feedback
subtitle: Jaise PhonePe aur Feedback
nodes: Press | Work | Receipt
captions: now | later | after
pill: ok | focus
step: 1. Press | Pressed state turant dikhta hai. | focus: 0
step: 2. Work | Bhaari kaam baad mein hota hai. | focus: 1
step: 3. Receipt | Receipt us feedback ke baad aa sakti hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Early feedback hai. Agla paint khatam receipt hona zaroori nahi. Pressed ya pending state interaction ka response ginata hai. PhonePe server ke jawab se pehle Pay ko pending paint kar sakta hai. Pending doosre tap ko band kare taaki user do baar pay na kare. Server wait INP nahi hai agar pending paint ho chuka ho. Bolte waqt pending paint ko receipt se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Button server ke return tak sthir rehta hai, isliye tap ignore hua lagta hai. Agla paint network ka intezar karta raha. Tap pe pending paint karo, phir server reply pe update karo. PhonePe Pay tap pe badle, sirf receipt aane pe nahi. Main tap pe response paint karta hoon. Receipt baad mein aa sakti hai.

## 2. Teen delays

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a pay tap split into input delay, the handler, and paint. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Teen delays
subtitle: Jaise PhonePe input handler aur paint alag kaise hain dikhaye
nodes: Input | Handler | Other
captions: task | work | no
pill: ok | focus
step: 1. Input | Long task input delay hai. | focus: 0
step: 2. Handler | Handler ka apna delay hai. | focus: 1
step: 3. Other | layout is list mein rejected hai. | focus: 2
:::

### 2.1 Causes

:::steps
title: Causes
subtitle: Jaise PhonePe aur Causes
nodes: Input | Handler | Other
captions: task | work | no
pill: ok | focus
step: 1. Input | Long task input delay hai. | focus: 0
step: 2. Handler | Handler ka apna delay hai. | focus: 1
step: 3. Other | layout is list mein rejected hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three parts kya hai. Input delay busy main thread hai usse pehle ki aapka code chale. Handler delay aapka click function hai. Presentation delay uske baad ka paint hai. PhonePe delay:input, delay:handler, aur layout ke liye rejected print karta hai. Layout handler ka hissa ban sakta hai agar click ke andar box size padho. Yeh chaarva raaz nahi hai. Kaho kaun sa hissa trace karoge. Bolte waqt input delay ko handler delay se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Lamba filter loop main thread pe chalta hai, isliye pay tap shuru bhi nahi ho pata. Yeh long task se input delay hai. Loop ko chhote tukdon mein baanto taaki tap chal sake. PhonePe ko Pay ko list filter ke peeche freeze nahi karna chahiye. Lamba task input delay hai. Main us kaam ko tukdon mein kaatta hoon.

Yeh file plain Node hai. Lamba task input delay hai. Handler apna delay hai. layout is list mein nahi isliye rejected. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js InpCause.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function cause(kind) {
  if (kind === "long-task") return "delay:input";
  if (kind === "handler") return "delay:handler";
  if (kind === "paint") return "delay:paint";
  return "rejected";
}
console.log(cause("long-task"));
console.log(cause("handler"));
console.log(cause("layout"));
```

**Expected output**

```output
delay:input
delay:handler
rejected
```

### 2.2 Handler

:::steps
title: Handler
subtitle: Jaise PhonePe aur Handler
nodes: First | Later | Read
captions: paint | sort | avoid
pill: ok | focus
step: 1. First | Pehle chhota UI change karo. | focus: 0
step: 2. Later | Sort baad mein chalao. | focus: 1
step: 3. Read | Click ke andar layout mat padho. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The handler hai. Click function chhota rakho. Feedback paint karo, phir bhaari kaam schedule karo. Usi turn mein layout mat padho. PhonePe button ko pending mark kar sakta hai aur history ko paint ke baad sort kar sakta hai. Jo handler return se pehle hazaar rows banaye woh delay:handler hoga. Chunks ke beech mein yield karo taaki input aa sake. Bolte waqt chhota handler ko sort se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Click button badalne se pehle poora statement compute karta hai. Paint handler ke kaam ka intezar karta raha. Button update karo, phir compute karo. PhonePe Pay ko statement build ka intezar nahi karna chahiye. Handler pehle paint karta hai aur bhaari kaam baad mein karta hai.

## 3. Paint

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a pay tap split into input delay, the handler, and paint. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Paint
subtitle: Jaise PhonePe handler ke baad screen kaise late hoti hai dikhaye
nodes: After | Small | Whole
captions: handler | part | slow
pill: ok | focus
step: 1. After | Paint handler ke baad aata hai. | focus: 0
step: 2. Small | Chhota hisaa jaldi paint hota hai. | focus: 1
step: 3. Whole | Poori page ka style change dheema hai. | focus: 2
:::

### 3.1 Presentation

:::steps
title: Presentation
subtitle: Jaise PhonePe aur Presentation
nodes: After | Small | Whole
captions: handler | part | slow
pill: ok | focus
step: 1. After | Paint handler ke baad aata hai. | focus: 0
step: 2. Small | Chhota hisaa jaldi paint hota hai. | focus: 1
step: 3. Whole | Poori page ka style change dheema hai. | focus: 2
:::

Presentation delay woh idea hai jiska naam pehle lena chahiye. Presentation delay handler ke ant se paint tak ka wait hai. Bahut bada style change us wait ko lamba karta hai. PhonePe button ka colour badal sakta hai bina poore wallet page ko restyle kiye. delay:paint wahi hissa hai. Yeh network nahi hai. Chhota update prefer karo jise browser tez paint kar sake. Bolte waqt chhota paint ko poora restyle se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Tap document pe class toggle karta hai aur har card restyle hota hai. Presentation ka kaam poori page tha. Button badlo, document nahi. PhonePe ko ek pay tap ke liye har history row restyle nahi karni chahiye. Main response paint chhota rakhta hoon.

### 3.2 Trace

:::steps
title: Trace
subtitle: Jaise PhonePe aur Trace
nodes: Part | Measure | Guess
captions: name | trace | no
pill: ok | focus
step: 1. Part | Pehle hissa ka naam lo. | focus: 0
step: 2. Measure | Asli number trace se aata hai. | focus: 1
step: 3. Guess | Guess company score nahi hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam A trace hai. Trace input delay, handler time, aur paint dikhati hai. Bands public hain. App ka number woh hai jo trace kahe, guess nahi. PhonePe tap ke liye main teen hisse trace karunga aur unhe public bands se compare karunga. Is check ke liye slow phone fast laptop se zyada matter karta hai. Agar thread busy ho, network ko ilzaam dekar shuru mat karo. Bolte waqt trace ko guess se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Jawab kehta hai pay button poor hai kyunki sample mein 600 tha. 600 lesson input tha poor band dikhane ke liye. Kaho measure karoge, aur kaho kaun sa delay kaatoge. PhonePe answer pending paint aur tukdon wale kaam ki tarah mazboot hai. Main public bands aur trace use karta hoon. App ka INP invent nahi karta.

## 4. Kaise bolein

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a pay tap split into input delay, the handler, and paint. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Kaise bolein
subtitle: Jaise PhonePe inp ko teen delays mein kaise bolein dikhaye
nodes: Name | Band | Split
captions: inp | public | three
pill: ok | focus
step: 1. Name | INP ko tap se paint tak kaho. | focus: 0
step: 2. Band | 200ms public good band hai. | focus: 1
step: 3. Split | Delay ko teen hisson mein todo. | focus: 2
:::

### 4.1 Teen points

:::steps
title: Teen points
subtitle: Jaise PhonePe aur Teen points
nodes: Name | Band | Split
captions: inp | public | three
pill: ok | focus
step: 1. Name | INP ko tap se paint tak kaho. | focus: 0
step: 2. Band | 200ms public good band hai. | focus: 1
step: 3. Split | Delay ko teen hisson mein todo. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. INP define karo, public good band ka zikr karo, aur input, handler, aur paint ka naam lo. PhonePe ki do files bands aur delay labels dikhati hain. Agar woh poochein user ko kya dikhe, to jaldi pending paint jod do. Company millisecond quote karne se pehle ruk jao. Bolte waqt band ko app score se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Jawab kehta hai hum INP optimize karenge aur kabhi nahi kehta kaun sa delay. Teen hisse hi design hain. Input, handler, ya paint chuno aur fix kaho. PhonePe tap answer ko pending paint aur tukdon wala kaam kehna chahiye. INP tap se next paint hai. Main kehta hoon kaun sa delay kaatunga.

### 4.2 Model

:::steps
title: Model
subtitle: Jaise PhonePe aur Model
nodes: Labels | Trace | Comment
captions: band | real | node
pill: ok | focus
step: 1. Labels | Model band aur cause print karta hai. | focus: 0
step: 2. Trace | Asli trace alag kaam hai. | focus: 1
step: 3. Comment | Comment plain Node kehta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The model hai. Files lesson millisecond aur delay kind classify karti hain. Yeh phone record nahi karti. InpBand.js aur InpCause.js PhonePe lesson hain. 180 ke liye good ka matlab input public band ke andar hai. Asli check mein slow phone trace karoge aur 200 milliseconds se compare karoge. Bolte waqt label ko trace se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. poor ko PhonePe ka live status bata diya jaata hai. Yeh 600 lesson input ka label hai. Kaho bands public hain aur inputs lesson hain. PhonePe us pay tap ki picture hai jo feedback tez paint kare. Prints INP bands ke lesson labels hain, live score nahi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: INP is the time from a tap or a key to the paint that shows the result. | 200 milliseconds ya kam public good band hai.
line: A long task on the main thread is input delay. | Loop ko tukdon mein kaatna chahiye.
line: The handler should paint feedback before heavy work. | Click ke andar layout nahi padhte.
line: Presentation delay is the paint after the handler. | Poori page ka style change mehnga hota hai.
line: Pending paint is the response. The receipt can arrive later. | Doosra tap pending mein band hona chahiye.
line: I compare a trace with the public bands. I do not invent an app score. | 600 sirf lesson input hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Band.** The bands woh idea hai jiska naam pehle lena chahiye. Public guidance: 200 milliseconds ya kam good hai, usse upar aur 500 tak needs work hai, aur 500 se upar poor hai. Lesson 180, 200, aur 600 ke liye good, good, aur poor print karta hai. 200 khud is check mein good hai kyunki test less than or equal hai. Kaho source public guidance hai. Sample ko company dashboard se mat jodo. Bolte waqt good ko poor se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Teen delays.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three parts kya hai. Input delay busy main thread hai usse pehle ki aapka code chale. Handler delay aapka click function hai. Presentation delay uske baad ka paint hai. PhonePe delay:input, delay:handler, aur layout ke liye rejected print karta hai. Layout handler ka hissa ban sakta hai agar click ke andar box size padho. Yeh chaarva raaz nahi hai. Kaho kaun sa hissa trace karoge. Bolte waqt input delay ko handler delay se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Paint.** Presentation delay woh idea hai jiska naam pehle lena chahiye. Presentation delay handler ke ant se paint tak ka wait hai. Bahut bada style change us wait ko lamba karta hai. PhonePe button ka colour badal sakta hai bina poore wallet page ko restyle kiye. delay:paint wahi hissa hai. Yeh network nahi hai. Chhota update prefer karo jise browser tez paint kar sake. Bolte waqt chhota paint ko poora restyle se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. INP define karo, public good band ka zikr karo, aur input, handler, aur paint ka naam lo. PhonePe ki do files bands aur delay labels dikhati hain. Agar woh poochein user ko kya dikhe, to jaldi pending paint jod do. Company millisecond quote karne se pehle ruk jao. Bolte waqt band ko app score se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. INP kya napta hai?

:::answer
**Jawab:** INP, Interaction to Next Paint, tap ya key se us paint tak ka time hai jo result dikhaye. Public guidance 200ms ya usse kam ko good kehti hai.

1. 180 good hai.
2. 200 bhi good hai.
3. 600 poor hai.

**Edges:** Yeh numbers lesson inputs hain, kisi app ka score nahi.
:::

2. Input delay kya hai?

:::answer
**Jawab:** Input delay woh time hai jab tak main thread pe koi lamba task khatam na ho. Long task delay:input hai.

1. long-task delay:input hai.
2. Handler uske baad chalta hai.
3. Chhote kaam beech mein thread kholte hain.

**Edges:** Ek hi lambi loop button ko bahra bana deti hai.
:::

3. Handler delay kya hai?

:::answer
**Jawab:** Handler delay woh kaam hai jo click ke function mein hota hai, jaise badi list ko turant sort karna. Woh delay:handler hai.

1. handler delay:handler hai.
2. Pehle screen update karo.
3. Bhaari kaam baad mein chalao.

**Edges:** Handler mein layout padhna paint ko aur rokta hai.
:::

4. Presentation delay kya hai?

:::answer
**Jawab:** Presentation delay paint tak ka time hai jab handler khatam ho chuka ho. Style ya image us paint ko rok sakti hai. Woh delay:paint hai.

1. paint delay:paint hai.
2. Bada style change paint ko bhaari banata hai.
3. Pehle chhota feedback dikhao.

**Edges:** Poori page ka class badalna ek click ko mehnga banaata hai.
:::

5. 200 aur 500 ka matlab kya hai?

:::answer
**Jawab:** Public guidance good ko 200ms ya kam kehti hai. 500 tak needs-work hai. Uske upar poor hai. Yeh kisi company ka number nahi.

1. 200 good ki seema hai.
2. 500 ke baad poor shuru hota hai is sample mein.
3. 600 poor print hota hai.

**Edges:** Sample input ko PhonePe ka INP mat kaho.
:::

6. Slow tap ko kaise todte ho?

:::answer
**Jawab:** Pehle input delay, phir handler, phir paint. Jo rejected kind hai use is list mein mat ghusaao. Feedback jaldi dikhao.

1. Long task input rokta hai.
2. Handler apna kaam rokta hai.
3. Paint aakhiri hissa hai.

**Edges:** Sirf network ko ilzaam dena galat ho sakta hai jab thread busy ho.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. 180, 200, aur 600 milliseconds ke INP labels print karo. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh PhonePe ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Click ke baad user kya wait karta hai?
---
Seedha jawab yeh hai. INP, Interaction to Next Paint, tap ya key se us paint tak ka time hai jo result dikhaye. Public guidance 200ms ya usse kam ko good kehti hai. 180 good hai. PhonePe jaisa chhota scene yeh point pakad leta hai. 200 bhi good hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Yeh numbers lesson inputs hain, kisi app ka score nahi. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. 600 poor hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab button dheere lage, INP ka hissa dhoondo.
:::

:::qa
Click handler shuru kyun nahi hota?
---
Seedha jawab yeh hai. Input delay woh time hai jab tak main thread pe koi lamba task khatam na ho. Long task delay:input hai. long-task delay:input hai. PhonePe jaisa chhota scene yeh point pakad leta hai. Handler uske baad chalta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Ek hi lambi loop button ko bahra bana deti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Chhote kaam beech mein thread kholte hain. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab list filter ho, kaam ko tukdon mein baanto.
:::

:::qa
Click ke andar kya mehnga ho sakta hai?
---
Seedha jawab yeh hai. Handler delay woh kaam hai jo click ke function mein hota hai, jaise badi list ko turant sort karna. Woh delay:handler hai. handler delay:handler hai. PhonePe jaisa chhota scene yeh point pakad leta hai. Pehle screen update karo. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Handler mein layout padhna paint ko aur rokta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Bhaari kaam baad mein chalao. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab click ho, pehle visual change dikhao.
:::

:::qa
Handler ke baad bhi screen kyun late hoti hai?
---
Seedha jawab yeh hai. Presentation delay paint tak ka time hai jab handler khatam ho chuka ho. Style ya image us paint ko rok sakti hai. Woh delay:paint hai. paint delay:paint hai. PhonePe jaisa chhota scene yeh point pakad leta hai. Bada style change paint ko bhaari banata hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Poori page ka class badalna ek click ko mehnga banaata hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Pehle chhota feedback dikhao. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab feedback ho, chhota hisaa pehle paint karo.
:::

:::qa
Needs-work band kahan hai?
---
Seedha jawab yeh hai. Public guidance good ko 200ms ya kam kehti hai. 500 tak needs-work hai. Uske upar poor hai. Yeh kisi company ka number nahi. 200 good ki seema hai. PhonePe jaisa chhota scene yeh point pakad leta hai. 500 ke baad poor shuru hota hai is sample mein. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Sample input ko PhonePe ka INP mat kaho. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. 600 poor print hota hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab band batao, guidance ka source kaho.
:::

:::qa
Teen delays mein se pehle kaun sa dekhein?
---
Seedha jawab yeh hai. Pehle input delay, phir handler, phir paint. Jo rejected kind hai use is list mein mat ghusaao. Feedback jaldi dikhao. Long task input rokta hai. PhonePe jaisa chhota scene yeh point pakad leta hai. Handler apna kaam rokta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Sirf network ko ilzaam dena galat ho sakta hai jab thread busy ho. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Paint aakhiri hissa hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab tap slow ho, teen hisson ko alag bolo.
:::

