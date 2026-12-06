---
title: "Event loop"
slug: event-loop
section: javascript
code: js
description: "Call stack pehle, phir microtask. await ke baad ki line baad mein chalti hai."
tags: [javascript, event-loop, microtask, call-stack]
---

## Introduction

Call stack woh list hai jispe abhi chal rahi functions rakhi hoti hain. Sabse upar wali function execute ho rahi hai. Jab woh return karti hai, stack se hat jati hai. Microtask ek chhota job hai jo current stack khali hone ke baad chalta hai, timer se pehle. await ke baad ka code aur then ka callback microtask hain. Order.js pehle sync print karti hai, phir microtask. Stack pehle khatam hota hai, queue baad mein.

JavaScript aapka code ek hi call stack pe chalata hai. Doosri line tab start hoti hai jab upar wali function return kar chuki ho, ya await pe ruk gayi ho. await function ko stack se hata kar baaki hissa microtask bana deta hai. Around.js isliye before, start, after, later print karti hai. before aur after sync hain. start bhi sync hai, await se pehle. later microtask hai. Yeh order timer ke bina stable hai.

## 1. Call stack

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps jaisa pan pehle screen ka sync update dikha sakta hai aur baad mein ek resolved promise ka result. Yeh Google Maps ka private scheduler nahi hai, sirf seekhne ka example hai.
en: A map like Google Maps can show a sync update first and a resolved promise result after. This is a teaching example, not a private scheduler from Google Maps.
:::

:::steps
title: Call stack
subtitle: Jaise Google Maps ek sync log dikhaye
nodes: Push | Run | Pop
captions: call | top | return
pill: ok | focus
step: 1. Push | Call function ko stack pe rakhti hai. | focus: 0
step: 2. Run | Upar wali execute hoti hai. | focus: 1
step: 3. Pop | Return use hata deta hai. | focus: 2
:::

### 1.1 Upar wali function

:::steps
title: Upar wali function
subtitle: Jaise Google Maps aur Upar wali function
nodes: Push | Run | Pop
captions: call | top | return
pill: ok | focus
step: 1. Push | Call function ko stack pe rakhti hai. | focus: 0
step: 2. Run | Upar wali execute hoti hai. | focus: 1
step: 3. Pop | Return use hata deta hai. | focus: 2
:::

Jab main() call hoti hai, main stack pe aati hai. console.log("sync") bhi stack pe aata hai, print karta hai, return karta hai. Phir await Promise.resolve() milta hai. Promise pehle se fulfilled hai, phir bhi await function ko yahin rok kar baaki body ko microtask bana deta hai. main stack se hat jati hai. Sample Order.js mein main() ke baad koi sync line nahi, isliye agla kaam microtask hi hai. Output sync, microtask. Do lines, do phases.

Nested call bhi stack hai. console.log(area(4, 5)) mein area upar hoti hai, return karti hai, phir log. Functions chapter ne order dekha tha, naam ab hai: call stack. Lambi recursion stack ko bhar deti hai aur error aata hai. Sample recursion nahi karti. Ek async function aur ek await kaafi hain. Stack khali hone ka matlab hai koi sync function nahi chal rahi. Tab microtasks ki baari hai.

Call stack pehle sync print karta hai. await ke baad ki line microtask hai, isliye sync phir microtask.

```js Order.js run
// Sync logs run on the call stack before the microtask after await
async function main() {
  console.log("sync");
  await Promise.resolve();
  console.log("microtask");
}
main();
```

**Expected output**

```output
sync
microtask
```

### 1.2 Ek stack

:::steps
title: Ek stack
subtitle: Jaise Google Maps aur Ek stack
nodes: One | Block | Later
captions: your code | long loop | queue
pill: ok | focus
step: 1. One | Aapka JS code ek stack pe hai. | focus: 0
step: 2. Block | Lamba loop doosre kaam ko rokta hai. | focus: 1
step: 3. Later | Microtask tab tak wait karti hai. | focus: 2
:::

Browser UI bhi isi rule se judi hai: jab tak stack khali na ho, click handler shuru nahi hota. Lamba for loop page ko atka deta hai. Microtask bhi us loop ke beech mein nahi ghus-ti. Sample chhoti hai, isliye atakti nahi. Design mein lamba kaam chhote tukdon mein rakho. Yahan sirf order dikhana hai. Ek stack ka matlab yeh nahi ki poori duniya ek thread hai. Network aur timer bahar chal sakte hain. Aapka JS unke result ko baad mein stack pe leta hai.

Node bhi aapka script ek stack pe chalata hai. Isliye sample ka order browser aur Node mein same hai, jab tak koi timer na ho. Hum timer nahi lagate. Output compare karna easy hai. Agar aap while (true) laga do, microtask kabhi nahi chalegi aur process atak jayega. Kill karke loop hatao. Call stack khali honi chahiye. Yahi Around.js mein after ke baad later aane ka reason hai.

## 2. Microtask

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps jaisa pan pehle screen ka sync update dikha sakta hai aur baad mein ek resolved promise ka result. Yeh Google Maps ka private scheduler nahi hai, sirf seekhne ka example hai.
en: A map like Google Maps can show a sync update first and a resolved promise result after. This is a teaching example, not a private scheduler from Google Maps.
:::

:::steps
title: Microtask
subtitle: Jaise Google Maps ek later log dikhaye
nodes: await | leave | resume
captions: pause | stack empty | microtask
pill: ok | focus
step: 1. await | await function ko rokta hai. | focus: 0
step: 2. Leave | Function stack chhodti hai. | focus: 1
step: 3. Resume | Baaki hissa microtask mein chalta hai. | focus: 2
:::

### 2.1 await ke baad

:::steps
title: await ke baad
subtitle: Jaise Google Maps aur await ke baad
nodes: await | leave | resume
captions: pause | stack empty | microtask
pill: ok | focus
step: 1. await | await function ko rokta hai. | focus: 0
step: 2. Leave | Function stack chhodti hai. | focus: 1
step: 3. Resume | Baaki hissa microtask mein chalta hai. | focus: 2
:::

await Promise.resolve() already fulfilled promise pe bhi microtask schedule karta hai. Yeh optimization nahi, spec hai, taaki order hamesha same rahe. Chahe promise pehle se ready ho, await ke baad ka code sync nahi rehta. Order.js isliye sync aur microtask do alag lines hain. Agar await na hota, dono logs sync hote aur koi queue na hoti. Ek await kaafi hai is farak ke liye. Doosra await aur ek microtask aur jodta hai, pehle wale ke baad.

then ka callback bhi microtask hai. Promise chapter mein placed phir paid yahi rule tha, bina naam ke. Ab naam hai. await usi queue ka syntax hai. Sample then nahi likhti, await likhti hai, taaki async chapter se judna saaf ho. Dono ko ek file mein milaoge to pehle sync, phir microtasks us order mein jis order mein schedule hue. Assignment mein then aur await dono rakh kar lines gino.

### 2.2 Timer baad mein

:::steps
title: Timer baad mein
subtitle: Jaise Google Maps aur Timer baad mein
nodes: Stack | Micro | Timer
captions: first | second | third
pill: ok | focus
step: 1. Stack | Sync pehle. | focus: 0
step: 2. Micro | Microtasks uske baad, saari. | focus: 1
step: 3. Timer | setTimeout uske baad. | focus: 2
:::

setTimeout(fn, 0) timer queue mein jata hai. Woh microtask ke baad chalta hai, chahe delay 0 ho. Sample use nahi karti, kyunki do queues ka output lamba ho jata hai aur 0 ms phir bhi environment pe depend kar sakta hai. Rule yaad rakho: stack, phir saari microtasks, phir ek timer. Microtask ke andar agar nayi microtask schedule ho, woh bhi timers se pehle chalti hai. Lambi microtask chain timer ko bhooka rakh sakti hai. Sample ek microtask rakhti hai.

Browser paint bhi microtasks ke baad aata hai. Isliye then ya await ke baad ka DOM update usi turn mein lag sakta hai, paint se pehle. Yeh detail UI ke liye hai. Hamari files DOM nahi chhedti. Sirf console. Order fixed hai. Jab aap UI likho, lamba kaam microtask mein mat daalo. Stack bhi mat bharo. Chhote tukde timer pe rakh sakte ho, yeh jaan kar ki woh microtask se baad honge.

## 3. Around the call

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps jaisa pan pehle screen ka sync update dikha sakta hai aur baad mein ek resolved promise ka result. Yeh Google Maps ka private scheduler nahi hai, sirf seekhne ka example hai.
en: A map like Google Maps can show a sync update first and a resolved promise result after. This is a teaching example, not a private scheduler from Google Maps.
:::

:::steps
title: Around the call
subtitle: Jaise Google Maps before aur after dikhaye
nodes: before | start | after
captions: sync | sync in main | sync again
pill: ok | focus
step: 1. before | main() se pehle sync. | focus: 0
step: 2. start | main await se pehle sync. | focus: 1
step: 3. after | main() return ke baad sync. | focus: 2
:::

### 3.1 Chaar lines

:::steps
title: Chaar lines
subtitle: Jaise Google Maps aur Chaar lines
nodes: before | start | after
captions: sync | sync in main | sync again
pill: ok | focus
step: 1. before | main() se pehle sync. | focus: 0
step: 2. start | main await se pehle sync. | focus: 1
step: 3. after | main() return ke baad sync. | focus: 2
:::

Around.js teen sync logs aur ek microtask hai. before pehle, kyunki woh main() se pehle hai. main() start print karti hai, phir await. Us point pe main promise return karti hai caller ko, baaki body microtask hai. Caller console.log("after") chalata hai. Stack khali. Phir microtask later. Output before, start, after, later. Chaar lines isi order mein hamesha. Agar later ko after se pehle expect karo, galat hai. await function ko rokta hai, caller ko nahi.

async function ka return caller ko turant promise deta hai, value baad mein. Isliye const p = main(); console.log("after") after ko later se pehle karta hai, chahe p abhi fulfilled na dikhe. Sample p save nahi karti. Call aur after kaafi hain. Aap p.then lagaoge to woh bhi microtask hai, later ke baad ya usi queue mein schedule order se. Assignment mein ek then jod kar panchvi line dekho. Pehle chaar lines mat badalna.

main() ke aas-paas ki lines sync hain. await ke baad ki line microtask hai. Order before, start, after, later hai.

```js Around.js run
// Lines around the call stay synchronous and code after await is a microtask
async function main() {
  console.log("start");
  await Promise.resolve();
  console.log("later");
}
console.log("before");
main();
console.log("after");
```

**Expected output**

```output
before
start
after
later
```

### 3.2 Galat order

:::steps
title: Galat order
subtitle: Jaise Google Maps aur Galat order
nodes: Guess | Run | Fix
captions: later first | file | stack then micro
pill: ok | focus
step: 1. Guess | Log aksar later ko jaldi maan lete hain. | focus: 0
step: 2. Run | File before, start, after, later deti hai. | focus: 1
step: 3. Fix | Stack khali, phir microtask. | focus: 2
:::

Common galat guess: await ke baad ki line turant chalegi kyunki promise resolved hai. Order.js aur Around.js dono use galat sabit karti hain. Resolved ka matlab value taiyar hai. Microtask ka matlab job stack ke baad hai. Dono ek saath sach hain. Interview mein Around.js ka order bolna kaafi hai. Use yaad se mat bolo. File chalao. Agar aap line hataoge, order badlega aur aap phir se trace karo. Rule line ke position se aata hai, naam se nahi.

Doosri galti while (true) ya bahut lamba sync loop. Microtask starve hoti hai. Teesri galti sochna ki do async functions do stacks hain. Nahi. Dono ek stack share karti hain. Jab ek await pe ruke, doosri sync shuru ho sakti hai. Sample ek hi main rakhti hai. Do main hon to unke await se pehle ke logs sync order mein honge, phir microtasks. Pehle ek function ka order pakka karo.

## 4. Poora picture

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps jaisa pan pehle screen ka sync update dikha sakta hai aur baad mein ek resolved promise ka result. Yeh Google Maps ka private scheduler nahi hai, sirf seekhne ka example hai.
en: A map like Google Maps can show a sync update first and a resolved promise result after. This is a teaching example, not a private scheduler from Google Maps.
:::

:::steps
title: Poora picture
subtitle: Jaise Google Maps teen queues dikhaye
nodes: Stack | Microtasks | Timers
captions: now | after | later still
pill: ok | focus
step: 1. Stack | Abhi wali sync functions. | focus: 0
step: 2. Microtasks | await aur then. | focus: 1
step: 3. Timers | setTimeout aur bahar ka kaam. | focus: 2
:::

### 4.1 Teen kadam

:::steps
title: Teen kadam
subtitle: Jaise Google Maps aur Teen kadam
nodes: Stack | Microtasks | Timers
captions: now | after | later still
pill: ok | focus
step: 1. Stack | Abhi wali sync functions. | focus: 0
step: 2. Microtasks | await aur then. | focus: 1
step: 3. Timers | setTimeout aur bahar ka kaam. | focus: 2
:::

Event loop in teen kadmon ko dohrata hai. Stack chalao jab tak khali na ho. Phir microtasks jab tak khali na hon. Phir ek timer ya IO callback, phir phir se microtasks. Sample sirf pehle do kadam dikhati hai, kyunki teesra timer hai aur hum use nahi chahte. Itna kaafi hai frontend interview ke liye jab sawal await ka order ho. UI paint ko timers ke qareeb rakho dimagh mein, microtasks ke baad. Exact paint timing browser pe chhod do. Console order yahan pakka hai.

Promise chapter, async chapter, aur yeh chapter ek kahani hain. then callback microtask hai. await ke baad ka code microtask hai. Dono stack ke baad. Around.js chaar lines us kahani ka poster hain. Unhe board pe likh kar file se match karo. Google Maps jaisa pan bhi pehle sync paint soch sakta hai aur baad mein data, lekin yeh unka private scheduler nahi hai. Aapka rule language ka hai.

### 4.2 Kya yaad rakhna hai

:::steps
title: Kya yaad rakhna hai
subtitle: Jaise Google Maps aur Kya yaad rakhna hai
nodes: Order.js | Around.js | No timer
captions: two lines | four lines | stable
pill: ok | focus
step: 1. Order.js | sync phir microtask. | focus: 0
step: 2. Around.js | before, start, after, later. | focus: 1
step: 3. No timer | Timer is course ki file mein nahi. | focus: 2
:::

Do outputs yaad rakho aur chala kar confirm karo. Order.js: sync, microtask. Around.js: before, start, after, later. Call stack current functions hain. Microtask stack ke baad ka chhota job hai, await aur then. Timer uske baad. Ek stack. Lamba sync loop microtask ko rokta hai. Yeh frontend ke async sawal ka base hai. DOM aur events alag the, woh signals the. Yahan order hai, signal nahi.

Agla code likhte waqt await ke baad ko sync mat samjho. Caller ki agli line usse pehle chal sakti hai. Sample yahi dikhati hai. Jab order galat lage, stack aur microtask ke do columns banao aur har line ko ek column mein rakho. Sync column pehle padho. Phir microtask column. Yahi trace hai. Files chhoti hain taaki trace ek minute mein ho. Bada app bhi inhi do columns se shuru hota hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The call stack is the list of functions running now. | Call stack abhi chal rahi functions ki list hai.
line: A microtask runs after the stack is empty and before timers. | Microtask stack ke baad aur timer se pehle chalti hai.
line: The code after await is a microtask. | await ke baad ka code microtask hai.
line: A resolved promise does not make await synchronous. | Resolved promise await ko sync nahi banati.
line: Order is sync, then microtask. | Order sync hai, phir microtask.
line: Around the call, the order is before, start, after, later. | Call ke aas-paas order before, start, after, later hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Call stack.** Jab main() call hoti hai, main stack pe aati hai. console.log("sync") bhi stack pe aata hai, print karta hai, return karta hai. Phir await Promise.resolve() milta hai. Promise pehle se fulfilled hai, phir bhi await function ko yahin rok kar baaki body ko microtask bana deta hai. main stack se hat jati hai. Sample Order.js mein main() ke baad koi sync line nahi, isliye agla kaam microtask hi hai. Output sync, microtask. Do lines, do phases.
- **2. Microtask.** await Promise.resolve() already fulfilled promise pe bhi microtask schedule karta hai. Yeh optimization nahi, spec hai, taaki order hamesha same rahe. Chahe promise pehle se ready ho, await ke baad ka code sync nahi rehta. Order.js isliye sync aur microtask do alag lines hain. Agar await na hota, dono logs sync hote aur koi queue na hoti. Ek await kaafi hai is farak ke liye. Doosra await aur ek microtask aur jodta hai, pehle wale ke baad.
- **3. Around the call.** Around.js teen sync logs aur ek microtask hai. before pehle, kyunki woh main() se pehle hai. main() start print karti hai, phir await. Us point pe main promise return karti hai caller ko, baaki body microtask hai. Caller console.log("after") chalata hai. Stack khali. Phir microtask later. Output before, start, after, later. Chaar lines isi order mein hamesha. Agar later ko after se pehle expect karo, galat hai. await function ko rokta hai, caller ko nahi.
- **4. Poora picture.** Event loop in teen kadmon ko dohrata hai. Stack chalao jab tak khali na ho. Phir microtasks jab tak khali na hon. Phir ek timer ya IO callback, phir phir se microtasks. Sample sirf pehle do kadam dikhati hai, kyunki teesra timer hai aur hum use nahi chahte. Itna kaafi hai frontend interview ke liye jab sawal await ka order ho. UI paint ko timers ke qareeb rakho dimagh mein, microtasks ke baad. Exact paint timing browser pe chhod do. Console order yahan pakka hai.

## Practice Questions

1. Order.js ki do lines kis order mein hain?

:::answer
**Jawab:** sync phir microtask. Await ke baad ki line stack ke baad chalti hai.

1. Promise pehle se resolved hai.
2. Phir bhi microtask baad mein hai.
3. Timer nahi hai.

**Edges:** Doosra await aur ek microtask jodta hai.
:::

2. Around.js ka order kya hai?

:::answer
**Jawab:** before, start, after, later.

1. before aur after sync hain.
2. start await se pehle sync hai.
3. later microtask hai.

**Edges:** await caller ko nahi rokta.
:::

3. Call stack kya hai?

:::answer
**Jawab:** Abhi chal rahi functions ki list. Upar wali execute ho rahi hai. Return pe hat jati hai.

1. Ek hi stack aapka JS code chalati hai.
2. Lamba loop use khali nahi hone deta.
3. Nested call bhi isi stack pe hai.

**Edges:** while true microtask ko starve karti hai.
:::

4. Microtask kya hai?

:::answer
**Jawab:** Chhota job jo stack khali hone ke baad aur timer se pehle chalta hai.

1. await ke baad ka code microtask hai.
2. then callback bhi microtask hai.
3. Nayi microtask timers se pehle chalti hai.

**Edges:** setTimeout 0 microtask se baad hai.
:::

5. Resolved promise await ko sync kyun nahi banati?

:::answer
**Jawab:** Spec callback ko hamesha stack ke baad rakhti hai, taaki order same rahe.

1. Value taiyar hai.
2. Job phir bhi microtask hai.
3. Order.js yahi dikhati hai.

**Edges:** Bina await ke dono logs sync hote.
:::

6. Do async functions do stacks kyun nahi?

:::answer
**Jawab:** Woh ek stack share karti hain. Ek await pe ruke to doosri sync shuru ho sakti hai.

1. Sample ek main rakhti hai.
2. Await se pehle ke logs sync order mein hain.
3. Microtasks baad mein hain.

**Edges:** Network bahar chal sakta hai. JS result baad mein stack pe aata hai.
:::

## Assignment

Order.js chalao aur sync, microtask match karo. Around.js chalao aur before, start, after, later match karo. Await hata kar dekho ki Order.js ki doosri line bhi sync ho jati hai, phir await wapas lao. Around.js mein main() ke turant baad ek then jodo aur panchvi line ka order likho, pehli chaar mat badalna. Note mein call stack aur microtask ki definition likho aur timer ko teesra kadam rakho. while true mat lagana.

## Q&A

:::qa
Call stack kya hai?
---
Call stack abhi chal rahi functions ki list hai. Upar wali execute ho rahi hai. Return pe woh hat jati hai. JavaScript aapka code ek hi stack pe chalata hai.

Lamba loop stack ko khali nahi hone deta, isliye microtask aur click dono rukte hain. Sample chhoti hai. Nested call, jaise area ke andar, isi stack pe hai.
:::

:::qa
Microtask kya hai?
---
Microtask chhota job hai jo current stack khali hone ke baad aur timer se pehle chalta hai. await ke baad ka code aur then ka callback microtask hain.

Resolved promise bhi await ke baad ko sync nahi banati. Order.js sync phir microtask print karti hai. Nayi microtask timers se pehle chalti hai.
:::

:::qa
Around.js before, start, after, later kyun hai?
---
before main se pehle sync hai. start await se pehle sync hai. main await pe ruk kar promise return karti hai. after uske baad sync hai. later microtask hai.

await caller ko nahi rokta. Isliye later after se pehle nahi aata. Chaar lines isi order mein rehti hain. Timer is file mein nahi hai.
:::

:::qa
setTimeout 0 microtask se pehle kyun nahi?
---
Timer queue microtasks ke baad hai, delay 0 hone pe bhi. Loop: stack, saari microtasks, phir ek timer. Sample timer nahi lagati taaki output stack aur ek microtask pe rahe.

Microtask ke andar nayi microtask bhi timer se pehle chalti hai. Lambi chain timer ko starve kar sakti hai. Ek microtask kaafi hai.
:::

:::qa
Ek stack ka matlab kya hai?
---
Aapka JavaScript ek saath do functions execute nahi karta. Doosri tab start hoti hai jab pehli return kare ya await pe ruke. Do async functions do stacks nahi hain.

Network bahar chal sakta hai. Result baad mein stack pe aata hai. while true microtask ko kabhi turn nahi deta. Use mat lagao.
:::

:::qa
then aur await ek queue kyun hain?
---
Dono microtasks hain. Promise chapter ka placed phir paid wahi rule tha. await us queue ka syntax hai. Sync pehle, phir woh jobs schedule order mein.

Around.js chaar lines ka poster hai. Order.js do lines ka. Dono timer ke bina stable hain. Trace do columns se karo: stack, phir microtask.
:::

