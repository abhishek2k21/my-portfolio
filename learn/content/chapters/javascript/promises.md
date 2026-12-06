---
title: Promises
slug: promises
section: javascript
code: js
description: "Promise: baad ki value ya failure ka object. then aur catch."
tags: [javascript, promise, then, catch]
---

## Introduction

Promise ek object hai jo baad ki success value ya failure reason ko represent karta hai. Woh pending se shuru hota hai, phir fulfilled ya rejected. Promise.resolve("paid") pehle se fulfilled promise deta hai. then us value pe callback lagata hai. Woh callback current synchronous lines ke khatam hone ke baad chalta hai, beech mein nahi. Isliye sample pehle placed print karti hai, phir paid. Yeh delay timer nahi hai.

Promise.reject(new Error("declined")) rejected promise hai. catch us reason ko pakadta hai. Bina catch ke rejection unhandled reh sakti hai. Sample message declined print karti hai. then aur catch dono naya promise return karte hain. Agle chapter mein await isi promise ki value seedha padhega. Abhi callback style. Dono files Node mein deterministic hain.

## 1. State

:::company
name: Paytm
url: https://paytm.com
hi: Paytm jaisa payment baad mein paid ya declined ho sakta hai. Yeh Paytm ka private payment state nahi hai, sirf seekhne ka example hai.
en: A payment like Paytm can later be paid or declined. This is a teaching example, not a private payment state from Paytm.
:::

:::steps
title: State
subtitle: Jaise Paytm ek payment dikhaye
nodes: pending | fulfilled | rejected
captions: waiting | value | reason
pill: ok | focus
step: 1. pending | Abhi value nahi aayi. | focus: 0
step: 2. fulfilled | Success value lock ho gayi. | focus: 1
step: 3. rejected | Failure reason lock ho gaya. | focus: 2
:::

### 1.1 Teen states

:::steps
title: Teen states
subtitle: Jaise Paytm aur Teen states
nodes: pending | fulfilled | rejected
captions: waiting | value | reason
pill: ok | focus
step: 1. pending | Abhi value nahi aayi. | focus: 0
step: 2. fulfilled | Success value lock ho gayi. | focus: 1
step: 3. rejected | Failure reason lock ho gaya. | focus: 2
:::

Ek promise ek hi baar settle hota hai. Fulfilled ke baad reject nahi hota, aur rejected ke baad fulfill nahi hota. Promise.resolve turant fulfilled hai, phir bhi then abhi nahi chalta. Woh current function ke synchronous hisse ke baad chalta hai. Sample mein console.log("placed") then ke registration ke baad hai, phir bhi pehle print hota hai. Output placed, paid. Agar aap socho ki resolve hone se callback turant beech mein ghus aayega, sample ulta dikhati hai.

Pending promise tab banta hai jab aap new Promise((resolve, reject) => { ... }) likho aur abhi resolve na chalao. Is course ki files waiting nahi karti, kyunki output ko timer pe nahi rakhna. Already settled promises se order saaf dikhta hai. Real network baad mein aayega. Tab bhi then ka rule same rahega: callback current lines ke baad. Sample network nahi karti. String paid kaafi hai.

Promise pehle se fulfilled hai. then ka callback current lines ke baad chalta hai, isliye placed pehle aur paid baad mein.

```js Then.js run
// then runs after the synchronous log because the promise is already resolved
const ready = Promise.resolve("paid");
ready.then((value) => {
  console.log(value);
});
console.log("placed");
```

**Expected output**

```output
placed
paid
```

### 1.2 Value ek baar

:::steps
title: Value ek baar
subtitle: Jaise Paytm aur Value ek baar
nodes: resolve | then | again
captions: lock | read | same
pill: ok | focus
step: 1. resolve | resolve value lock karta hai. | focus: 0
step: 2. then | then us value ko padhta hai. | focus: 1
step: 3. again | Doosra then wahi value padhta hai. | focus: 2
:::

Do baar resolve karoge to doosri call ignore hoti hai. Pehli value rehti hai. then ko jitni baar chahe laga sakte ho, sab ko wahi value milegi, har baar current lines ke baad. Sample ek then rakhti hai. Aap do then laga kar paid do baar dekh sakte ho, placed ek baar, kyunki placed synchronous hai. Order: saari synchronous lines, phir callbacks us order mein jis order mein then laga. Yeh stable hai. Timer ki zarurat nahi.

Promise.resolve(promise) usi promise ko adapt karta hai, naya wrap tab na kare jab value pehle se promise ho. Promise.resolve(5) number ko fulfilled promise bana deta hai. then hamesha ek argument value deta hai, error nahi, jab fulfillment ho. Error catch mein jata hai. Sample success path sirf value print karti hai. Number aur string dono valid values hain. undefined bhi valid fulfillment hai. Khali then se mat daro. Dekho value kya hai.

## 2. then aur catch

:::company
name: Paytm
url: https://paytm.com
hi: Paytm jaisa payment baad mein paid ya declined ho sakta hai. Yeh Paytm ka private payment state nahi hai, sirf seekhne ka example hai.
en: A payment like Paytm can later be paid or declined. This is a teaching example, not a private payment state from Paytm.
:::

:::steps
title: then aur catch
subtitle: Jaise Paytm ek declined payment dikhaye
nodes: callback | return | next
captions: runs later | value | chain
pill: ok | focus
step: 1. Callback | Callback baad mein chalti hai. | focus: 0
step: 2. Return | Callback ki return agle then ki value hai. | focus: 1
step: 3. Next | Chain pehli ke baad dusri. | focus: 2
:::

### 2.1 then naya promise

:::steps
title: then naya promise
subtitle: Jaise Paytm aur then naya promise
nodes: callback | return | next
captions: runs later | value | chain
pill: ok | focus
step: 1. Callback | Callback baad mein chalti hai. | focus: 0
step: 2. Return | Callback ki return agle then ki value hai. | focus: 1
step: 3. Next | Chain pehli ke baad dusri. | focus: 2
:::

ready.then((value) => value + " ok") naya promise deta hai jiski value "paid ok" hogi. Pehla promise paid pe rehta hai. then mutate nahi karta. Isliye aap chain kar sakte ho bina purani value khoye. Agar callback promise return kare, agla then uske settle hone ka wait karta hai. Sample itni chain nahi karti. Ek then aur ek sync log order dikhane ke liye kaafi hain. Aap assignment mein chain karke paid ok print kar sakte ho, placed phir bhi pehle.

Callback ke andar throw agle promise ko reject karta hai. catch uske baad lagao. throw new Error("bad") aur Promise.reject same chain mein reject hain. Sample alag file mein reject dikhati hai. Ek file mein then, doosri mein catch, taaki output mix na ho. Dono ko ek file mein milaoge to order phir bhi deterministic hai, lekin padhne mein do files saaf hain. Pehle success order, phir failure message.

### 2.2 catch

:::steps
title: catch
subtitle: Jaise Paytm aur catch
nodes: reject | catch | message
captions: reason | handler | declined
pill: ok | focus
step: 1. reject | reject reason lock karta hai. | focus: 0
step: 2. catch | catch us reason ko leta hai. | focus: 1
step: 3. message | error.message declined hai. | focus: 2
:::

Promise.reject(new Error("declined")) reason Error object hai. catch((error) => console.log(error.message)) sirf message print karta hai, poora stack nahi. Output declined hai. Error object isliye better hai string se, kyunki message aur name hote hain. Sample new Error use karti hai. Bina catch ke Node unhandled rejection warn kar sakta hai. Hamesha catch ya agli await ke try mein reason pakdo. Sample pakadti hai, isliye warn nahi.

catch ke baad phir then lagaoge to woh tabhi chalega jab catch ne throw na kiya ho. catch recover kar sakta hai: return "retry". Tab agla then "retry" dekhega. Sample recover nahi karti. Woh message dikhati hai aur rukti hai. finally tab chalta hai jab settle ho, success ya failure. Use cleanup ke liye rakho, value badalne ke liye nahi. finally return value ko replace kar sakta hai agar aap return kar do, isliye finally mein value return mat karo. Sample finally use nahi karti.

reject error banata hai. catch uska message print karta hai. declined ek hi line hai.

```js Catch.js run
// catch receives the rejection reason
Promise.reject(new Error("declined")).catch((error) => {
  console.log(error.message);
});
```

**Expected output**

```output
declined
```

## 3. Galtiyan

:::company
name: Paytm
url: https://paytm.com
hi: Paytm jaisa payment baad mein paid ya declined ho sakta hai. Yeh Paytm ka private payment state nahi hai, sirf seekhne ka example hai.
en: A payment like Paytm can later be paid or declined. This is a teaching example, not a private payment state from Paytm.
:::

:::steps
title: Galtiyan
subtitle: Jaise Paytm ek bhoola hua catch dikhaye
nodes: reject | no catch | warn
captions: reason | lost | node
pill: ok | focus
step: 1. reject | Rejection hoti hai. | focus: 0
step: 2. No catch | Koi catch nahi. | focus: 1
step: 3. Warn | Node warn kar sakta hai. | focus: 2
:::

### 3.1 Unhandled

:::steps
title: Unhandled
subtitle: Jaise Paytm aur Unhandled
nodes: reject | no catch | warn
captions: reason | lost | node
pill: ok | focus
step: 1. reject | Rejection hoti hai. | focus: 0
step: 2. No catch | Koi catch nahi. | focus: 1
step: 3. Warn | Node warn kar sakta hai. | focus: 2
:::

Promise.reject bina catch ke process ko hamesha crash nahi karta, lekin warning aati hai aur baad mein future Node ise error bana sakta hai. Sample catch lagati hai. Aap experiment mein catch hataoge to stderr pe warning dikhegi aur stdout khali ho sakta hai. Course ka expected output sirf declined hai, warning nahi. Isliye catch rakho. then ka doosra argument bhi rejection pakadta hai: then(onOk, onErr). Alag catch padhne mein saaf hai. Sample alag catch rakhti hai.

Callback ke andar async galat tarike se throw karna alag bug hai. Abhi await nahi. then ke andar throw catch tak pahunchta hai. then ke bahar, promise banne se pehle, throw synchronous hai aur catch use nahi pakdega. try { Promise.reject(...) } catch us rejection ko nahi pakadta, kyunki throw abhi nahi hota, baad mein settle hota hai. Yahi wajah hai promise ka catch method. Sample try use nahi karti. catch method karti hai.

### 3.2 Order stable hai

:::steps
title: Order stable hai
subtitle: Jaise Paytm aur Order stable hai
nodes: sync | then | no timer
captions: placed | paid | fixed
pill: ok | focus
step: 1. Sync | placed current lines mein hai. | focus: 0
step: 2. then | paid callback mein hai. | focus: 1
step: 3. No timer | setTimeout yahan nahi hai. | focus: 2
:::

Then.js ka output hamesha placed phir paid hai. Promise pehle se resolved hai, phir bhi callback baad mein hai. Yeh rule yaad rakho. Log sochte hain resolved matlab abhi. Matlab value taiyar hai, lekin callback current lines ke baad hai. Catch.js ka output sirf declined hai, kyunki koi sync log nahi. Agar aap catch se pehle console.log("start") likho, start pehle aayega, declined baad. Wahi order. Assignment mein yeh line jod kar dekho.

setTimeout 0 bhi is callback se baad chalta hai. Hum use yahan nahi laate, taaki do queues mix na hon. Agle chapters await aur phir us queue ka naam denge. Abhi naam ke bina rule: sync pehle, promise callback baad. Sample files isi rule pe khadi hain. Unhe chala kar dekho, yaad se order mat bolo. paid pehle likh doge to test fail hoga. placed pehle hai.

## 4. Ek chhota design

:::company
name: Paytm
url: https://paytm.com
hi: Paytm jaisa payment baad mein paid ya declined ho sakta hai. Yeh Paytm ka private payment state nahi hai, sirf seekhne ka example hai.
en: A payment like Paytm can later be paid or declined. This is a teaching example, not a private payment state from Paytm.
:::

:::steps
title: Ek chhota design
subtitle: Jaise Paytm ek result dikhaye
nodes: Value | Reason | Never mix
captions: paid | declined | two files
pill: ok | focus
step: 1. Value | Fulfillment value hai. | focus: 0
step: 2. Reason | Rejection reason hai. | focus: 1
step: 3. Never mix | Dono ko ek string mein mat ghuma do. | focus: 2
:::

### 4.1 Success aur failure alag

:::steps
title: Success aur failure alag
subtitle: Jaise Paytm aur Success aur failure alag
nodes: Value | Reason | Never mix
captions: paid | declined | two files
pill: ok | focus
step: 1. Value | Fulfillment value hai. | focus: 0
step: 2. Reason | Rejection reason hai. | focus: 1
step: 3. Never mix | Dono ko ek string mein mat ghuma do. | focus: 2
:::

paid ko string "error" mat banao. Failure Error object ho. Success data ho. then data padhe, catch error.message. Sample yahi split karti hai. Ek function jo kabhi string de aur kabhi throw kare, caller ko mushkil lagta hai. Promise mein woh split state mein hai. Aap type se nahi, state se jaante ho. typeof promise object hai. State dikhti nahi. then aur catch hi raste hain. Isliye promise ko sync value ki tarah mat padho.

Promise.all kai promises ka wait karta hai aur ek reject pe reject ho jata hai. Promise.allSettled sab ka result deta hai, chahe koi reject ho. Yeh baad ke tools hain. Sample ek promise rakhti hai. Ek samajh lo, phir kai. Race pehli settle hone wali leti hai. Shuruat mein all ki zarurat nahi. Ek payment, ek result. Output do files ka alag hai. Unhe mix karke ek expected string mat banao.

### 4.2 Agle chapter ka await

:::steps
title: Agle chapter ka await
subtitle: Jaise Paytm aur Agle chapter ka await
nodes: then | await | same
captions: callback | pause | value
pill: ok | focus
step: 1. then | Abhi callback style hai. | focus: 0
step: 2. await | Agla chapter value seedha padhega. | focus: 1
step: 3. same | State wahi promise hai. | focus: 2
:::

await Promise.resolve("paid") then jaisa hi value dega, function ke andar, current lines ke baad. Syntax alag hoga. State machine yahi rahegi. Is chapter ko callback se khatam karo taaki aap dekh sako callback baad mein kyun chalti hai. Await us wait ko function ke andar likhega. Dono seekho. Interview mein then ka order sawal hai: sync pehle ya callback. Jawab: sync pehle. Sample placed, paid yahi jawab hai.

Promise class nahi hai jo aap extend karo roz. Aap Promise.resolve aur then use karte ho. Apna subclass mat banao. Error subclass ho sakta hai, promise subclass shuruat mein nahi. Sample built-in promise use karti hai. Output chhota rakho. paid aur declined do alag results hain. Unhe ek hi then mein if se mat chhupao. State alag hai to handler alag hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A promise is an object for a later value or a failure. | Promise baad ki value ya failure ka object hai.
line: It settles once, fulfilled or rejected. | Yeh ek baar settle hoti hai, fulfilled ya rejected.
line: The then callback runs after the current synchronous lines. | then ka callback current synchronous lines ke baad chalta hai.
line: placed prints before paid. | placed paid se pehle print hota hai.
line: catch takes the rejection reason. | catch rejection reason leta hai.
line: then returns a new promise. | then naya promise return karta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. State.** Ek promise ek hi baar settle hota hai. Fulfilled ke baad reject nahi hota, aur rejected ke baad fulfill nahi hota. Promise.resolve turant fulfilled hai, phir bhi then abhi nahi chalta. Woh current function ke synchronous hisse ke baad chalta hai. Sample mein console.log("placed") then ke registration ke baad hai, phir bhi pehle print hota hai. Output placed, paid. Agar aap socho ki resolve hone se callback turant beech mein ghus aayega, sample ulta dikhati hai.
- **2. then aur catch.** ready.then((value) => value + " ok") naya promise deta hai jiski value "paid ok" hogi. Pehla promise paid pe rehta hai. then mutate nahi karta. Isliye aap chain kar sakte ho bina purani value khoye. Agar callback promise return kare, agla then uske settle hone ka wait karta hai. Sample itni chain nahi karti. Ek then aur ek sync log order dikhane ke liye kaafi hain. Aap assignment mein chain karke paid ok print kar sakte ho, placed phir bhi pehle.
- **3. Galtiyan.** Promise.reject bina catch ke process ko hamesha crash nahi karta, lekin warning aati hai aur baad mein future Node ise error bana sakta hai. Sample catch lagati hai. Aap experiment mein catch hataoge to stderr pe warning dikhegi aur stdout khali ho sakta hai. Course ka expected output sirf declined hai, warning nahi. Isliye catch rakho. then ka doosra argument bhi rejection pakadta hai: then(onOk, onErr). Alag catch padhne mein saaf hai. Sample alag catch rakhti hai.
- **4. Ek chhota design.** paid ko string "error" mat banao. Failure Error object ho. Success data ho. then data padhe, catch error.message. Sample yahi split karti hai. Ek function jo kabhi string de aur kabhi throw kare, caller ko mushkil lagta hai. Promise mein woh split state mein hai. Aap type se nahi, state se jaante ho. typeof promise object hai. State dikhti nahi. then aur catch hi raste hain. Isliye promise ko sync value ki tarah mat padho.

## Practice Questions

1. Then.js pehle placed kyun print karti hai?

:::answer
**Jawab:** then ka callback current synchronous lines ke baad chalta hai.

1. Promise pehle se fulfilled hai.
2. Phir bhi paid baad mein hai.
3. Yeh timer nahi hai.

**Edges:** Do then hon to registration order mein chalenge.
:::

2. Promise ek baar settle kyun hoti hai?

:::answer
**Jawab:** Doosri resolve ignore hoti hai. Pehli value rehti hai.

1. Fulfilled ke baad rejected nahi hoti.
2. Kai then wahi value dekhte hain.
3. Sample ek then rakhti hai.

**Edges:** undefined bhi valid fulfillment ho sakta hai.
:::

3. catch kya print karta hai sample mein?

:::answer
**Jawab:** declined, jo error.message hai.

1. Reason Error object hai.
2. Bina catch ke warning ho sakti hai.
3. then ka doosra argument bhi rejection pakad sakta hai.

**Edges:** try Promise.reject ko sync catch nahi karta.
:::

4. then purani promise ko kyun nahi badalta?

:::answer
**Jawab:** Woh naya promise return karta hai. Pehli value paid rehti hai.

1. Callback ki return agle then ki value hai.
2. Callback agar promise de to agla wait karta hai.
3. throw agle ko reject karta hai.

**Edges:** finally mein value return mat karo.
:::

5. setTimeout 0 is callback se pehle kyun nahi?

:::answer
**Jawab:** Promise callback timer se pehle chalti hai. Sample timer use nahi karti.

1. Sync pehle.
2. Promise callback baad.
3. Timer uske bhi baad.

**Edges:** Naam agle chapters mein aayega.
:::

6. Success aur failure ek string kyun nahi?

:::answer
**Jawab:** Failure Error hai. Success data hai. then aur catch alag hain.

1. typeof promise object hai.
2. State seedha nahi dikhti.
3. Sample do files rakhti hai.

**Edges:** Promise.all ek reject pe ruk jata hai.
:::

## Assignment

Then.js chalao aur placed, paid match karo. Doosra then laga kar paid ko do baar dikhao, placed ek baar. Chain karke paid ok print karo. Catch.js chalao aur declined match karo. catch hata kar warning dekho, phir catch wapas lao. start log catch se pehle jod kar dikhao ki start pehle hai. Note mein likho ki resolved callback current lines ke baad chalti hai, timer ke bina, aur reject ko catch chahiye.

## Q&A

:::qa
Promise kya hai?
---
Promise ek object hai jo baad ki success value ya failure reason ko represent karta hai. State pending, phir fulfilled ya rejected. Ek baar settle hoti hai.

Promise.resolve pehle se fulfilled hai. then ka callback phir bhi current synchronous lines ke baad chalta hai. Sample placed phir paid print karti hai. Yeh timer nahi hai.
:::

:::qa
then order kyun sync ke baad hai?
---
Callback current lines ke beech mein nahi ghushta. Value taiyar hone ka matlab callback abhi chalna nahi. Saari sync lines, phir then callbacks registration order mein.

setTimeout 0 uske bhi baad aata hai. Sample timer nahi lagati. placed pehle likhna hi sahi expected output hai.
:::

:::qa
catch kya pakadta hai?
---
Rejection reason. Sample Error ka message declined print karti hai. Bina catch ke unhandled rejection warning ho sakti hai.

try { Promise.reject } us rejection ko sync nahi pakadta. catch method pakadta hai. then ka doosra argument bhi pakad sakta hai. Alag catch saaf hai.
:::

:::qa
then naya promise kyun deta hai?
---
Taaki chain purani value na badle. Callback ki return agle then ki value hai. Promise return karo to agla uska wait karta hai. throw reject karta hai.

finally cleanup ke liye hai. Usme value return mat karo. Sample chain nahi karti, order dikhati hai.
:::

:::qa
Do resolve calls ka kya hota hai?
---
Doosri ignore hoti hai. Pehli value lock rehti hai. Kai then usi value ko baad mein dekhte hain.

undefined bhi valid value hai. State typeof se nahi dikhti. then aur catch se padho. Subclass mat banao.
:::

:::qa
await is chapter mein kyun nahi hai?
---
Pehle callback ka order saaf hona chahiye. await agle chapter mein usi promise ki value function ke andar padhega. State wahi hai.

Interview sawal sync versus then hai. Jawab placed phir paid. Timer mix mat karo jab tak agla chapter queue ka naam na de.
:::

