---
title: "async aur await"
slug: async-await
section: javascript
code: js
description: "async function promise return karti hai. await uski value padhta hai."
tags: [javascript, async, await, promise]
---

## Introduction

async function hamesha promise return karti hai. await us function ke andar promise ki value padhta hai. await Promise.resolve("confirmed") string confirmed deta hai, promise object nahi. Yeh sirf us function ko us line pe rokta hai. Baaki file us wait ke beech mein sync kaam kar sakti hai, jab tak koi aur await na ho. Sample main() call karti hai aur confirmed print hota hai. Promise chapter ka then yahi value callback se padhta tha. await seedha variable mein rakhta hai.

Do await ek ke baad ek source order mein chalte hain. Pehle ticket, phir seat. Dono Promise.resolve hain, phir bhi dusra pehle se start nahi hota jab tak pehla await khatam na ho. try aur catch rejection ko function ke andar pakadte hain, .catch ki jagah. Sample success path hai. Error path assignment mein hai. Files Node mein chalti hain. Top pe await tabhi chalega jab file module ho. Hum async function main ke andar await rakhte hain.

## 1. async function

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC jaisa ticket flow pehle ticket status phir seat status await kar sakta hai. Yeh IRCTC ka private booking code nahi hai, sirf seekhne ka example hai.
en: A ticket flow like IRCTC can await a ticket status and then a seat status. This is a teaching example, not private booking code from IRCTC.
:::

:::steps
title: async function
subtitle: Jaise IRCTC ek ticket status dikhaye
nodes: async | return | caller
captions: mark | wraps | then
pill: ok | focus
step: 1. Mark | async function ko mark karta hai. | focus: 0
step: 2. Return | return value ko promise mein lapet ta hai. | focus: 1
step: 3. Caller | Caller then laga sakta hai. | focus: 2
:::

### 1.1 Hamesha promise

:::steps
title: Hamesha promise
subtitle: Jaise IRCTC aur Hamesha promise
nodes: async | return | caller
captions: mark | wraps | then
pill: ok | focus
step: 1. Mark | async function ko mark karta hai. | focus: 0
step: 2. Return | return value ko promise mein lapet ta hai. | focus: 1
step: 3. Caller | Caller then laga sakta hai. | focus: 2
:::

async function main() { return "confirmed"; } call karoge to aapko string nahi, promise milta hai. main().then((value) => console.log(value)) confirmed print karega, current lines ke baad, promise chapter ki tarah. Sample await use karti hai andar, aur print bhi andar hai, isliye output sirf confirmed hai. Bahar se dekhoge to main() ka return promise hai jo fulfill hogi. throw async function ke andar us promise ko reject karta hai. Sample throw nahi karti.

async arrow bhi hoti hai: const main = async () => { ... }. Rule wahi hai. Class method async ho sakti hai: async load() {}. this phir bhi instance hai, kyunki yeh arrow nahi. Sample normal async function hai. Use pehle declare karo, phir main() call karo. Bina call ke function definition kuch print nahi karti. Yeh functions chapter jaisa hi hai: definition alag, call alag.

### 1.2 await sirf andar

:::steps
title: await sirf andar
subtitle: Jaise IRCTC aur await sirf andar
nodes: Inside | Outside | Module
captions: ok | syntax error | top await
pill: ok | focus
step: 1. Inside | async function ke andar await valid hai. | focus: 0
step: 2. Outside | Normal function mein await syntax error hai. | focus: 1
step: 3. Module | File ke top pe await module maangta hai. | focus: 2
:::

await ko async function ke bahar likhna syntax error hai, jab tak file ES module na ho. Course ki .js files script ki tarah chalti hain, module nahi, isliye top-level await nahi. Hum main ke andar await rakhte hain aur main() ko aakhri line pe call karte hain. Agar aap await ko bhool kar normal function mein likho, file start hi nahi hogi. Sample is liye async function main se shuru hoti hai, comment ke baad. Output confirmed tab aata hai jab call ho.

await non-promise value ko bhi Promise.resolve se lapet leta hai. await 5 number 5 deta hai. await "ticket" string ticket deta hai. Sample Promise.resolve explicitly rakhti hai taaki aap promise dekho. Assignment mein await "ticket" try kar sakte ho. Result same string hai. Promise na ho to bhi await ek pause jaisa behave karta hai, current function ke liye, taaki order consistent rahe. Doosri file do awaits dikhati hai.

async function ke andar await Promise.resolve ki value padhta hai aur confirmed print karta hai.

```js Await.js run
// await reads a resolved promise inside an async function
async function main() {
  const status = await Promise.resolve("confirmed");
  console.log(status);
}
main();
```

**Expected output**

```output
confirmed
```

## 2. Do awaits

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC jaisa ticket flow pehle ticket status phir seat status await kar sakta hai. Yeh IRCTC ka private booking code nahi hai, sirf seekhne ka example hai.
en: A ticket flow like IRCTC can await a ticket status and then a seat status. This is a teaching example, not private booking code from IRCTC.
:::

:::steps
title: Do awaits
subtitle: Jaise IRCTC ticket phir seat dikhaye
nodes: First | Second | Print
captions: ticket | seat | two lines
pill: ok | focus
step: 1. First | Pehla await ticket deta hai. | focus: 0
step: 2. Second | Dusra await uske baad seat deta hai. | focus: 1
step: 3. Print | Dono prints usi order mein hain. | focus: 2
:::

### 2.1 Source order

:::steps
title: Source order
subtitle: Jaise IRCTC aur Source order
nodes: First | Second | Print
captions: ticket | seat | two lines
pill: ok | focus
step: 1. First | Pehla await ticket deta hai. | focus: 0
step: 2. Second | Dusra await uske baad seat deta hai. | focus: 1
step: 3. Print | Dono prints usi order mein hain. | focus: 2
:::

Sequence.js pehle ticket await karti hai, phir seat, phir dono print. Output ticket, seat hai. Dusra await pehle line tak nahi pahunchta. Yahi sequential flow hai. Agar aap dono ko ek saath shuru karna chahte, pehle dono promises banao, phir await: const a = Promise.resolve("ticket"); const b = Promise.resolve("seat"); phir await a; await b. Resolve hone wale promises pe farak chhota hai. Real slow kaam pe pehle start karna time bachata hai. Sample already resolved hai, isliye order dikhana kaafi hai.

console.log ko await ke beech mein rakho to pehla print dusre await se pehle ho jayega. Sample dono await ke baad print karti hai, isliye do lines ek saath aati hain, ticket phir seat. Assignment mein beech mein log rakh kar dekho. Order phir bhi ticket wali value pehle hai. Await function ko todta hai, arguments ko nahi. Ek line mein await a + await b pehle a, phir b. Left to right. Sample alag lines rakhti hai taaki padhna easy ho.

Do await ek hi function mein source order mein chalte hain. Pehle ticket, phir seat.

```js Sequence.js run
// Two awaits in one function print in source order
async function main() {
  const first = await Promise.resolve("ticket");
  const second = await Promise.resolve("seat");
  console.log(first);
  console.log(second);
}
main();
```

**Expected output**

```output
ticket
seat
```

### 2.2 Parallel start

:::steps
title: Parallel start
subtitle: Jaise IRCTC aur Parallel start
nodes: Build | Await | Both
captions: two promises | later | already running
pill: ok | focus
step: 1. Build | Dono promises pehle banao. | focus: 0
step: 2. Await | Phir await karo. | focus: 1
step: 3. Both | Dono pehle se chal rahe hote hain. | focus: 2
:::

await likhte hi kaam shuru ho, yeh galat picture hai jab promise pehle ban chuka ho. Promise banate waqt kaam shuru hota hai. await sirf value ka wait hai. Isliye const p = fetch(url) shuru kar deta hai, agla await result padhta hai. Is course mein fetch nahi hai, kyunki network output fixed nahi hota. Promise.resolve turant value deta hai. Picture wahi rakho: start alag, wait alag. Sample wait dikhati hai. Start already ho chuka hai resolve ke andar.

Promise.all([a, b]) ek await mein dono ka result deta hai, array mein. Ek reject pe all reject. Sample all use nahi karti, do awaits dikhati hai. Jab order matter kare, alag await. Jab dono chahiye aur order se farak na pade, all. Ticket ke bina seat ka koi matlab nahi, isliye sequence sahi hai. Do independent prices hon to all. Design sawal hai, syntax nahi.

## 3. try aur catch

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC jaisa ticket flow pehle ticket status phir seat status await kar sakta hai. Yeh IRCTC ka private booking code nahi hai, sirf seekhne ka example hai.
en: A ticket flow like IRCTC can await a ticket status and then a seat status. This is a teaching example, not private booking code from IRCTC.
:::

:::steps
title: try aur catch
subtitle: Jaise IRCTC ek declined ticket dikhaye
nodes: try | await | catch
captions: wrap | may reject | message
pill: ok | focus
step: 1. try | await ko try mein rakho. | focus: 0
step: 2. await | Rejected promise throw jaisa behave karti hai. | focus: 1
step: 3. catch | catch message padh sakta hai. | focus: 2
:::

### 3.1 Rejection andar

:::steps
title: Rejection andar
subtitle: Jaise IRCTC aur Rejection andar
nodes: try | await | catch
captions: wrap | may reject | message
pill: ok | focus
step: 1. try | await ko try mein rakho. | focus: 0
step: 2. await | Rejected promise throw jaisa behave karti hai. | focus: 1
step: 3. catch | catch message padh sakta hai. | focus: 2
:::

async function main() { try { await Promise.reject(new Error("declined")); } catch (error) { console.log(error.message); } } declined print karega. await rejected promise pe throw ki tarah catch mein chala jata hai. Yeh .catch jaisa hi reason hai, syntax function ke andar hai. Sample success hai, yeh pattern assignment ka hai. Bina try ke rejection main() ki promise ko reject karti hai. Caller ko catch chahiye. Sample caller catch nahi lagati, isliye success path hi rakhi hai.

catch ke baad function aage chal sakti hai. Aap default return kar sakte ho. Sample aisa nahi karti. finally cleanup ke liye, jaise lock chhodna. finally mein return mat karo, promise chapter ki tarah. Ek try mein kai await ho sakte hain. Pehla reject baaki awaits skip kar deta hai. Sequence mein ticket reject ho to seat await nahi chalta. Yahi chahiye jab doosra pehle pe depend kare.

### 3.2 Caller bhi dekh sakta hai

:::steps
title: Caller bhi dekh sakta hai
subtitle: Jaise IRCTC aur Caller bhi dekh sakta hai
nodes: main | promise | catch
captions: returns | rejects | outside
pill: ok | focus
step: 1. main | main() promise return karti hai. | focus: 0
step: 2. Promise | Andar ki rejection us promise ko reject karti hai. | focus: 1
step: 3. Catch | Bahar .catch bhi pakad sakta hai. | focus: 2
:::

Agar try na ho, main().catch((error) => console.log(error.message)) bahar se declined pakad sakta hai. Do jagah catch mat lagao warna do baar handle ho jayega. Ya to andar try, ya bahar catch. Sample dono nahi karti kyunki success hai. Assignment mein andar try rakho aur message print karo. Bahar catch hata dena. Unhandled rejection phir se wahi warning hai jo promise chapter mein thi.

async function ka return value promise ke andar chala jata hai. return await promise aur return promise aksar same result dete hain caller ko. try ke andar return await isliye useful hai kyunki rejection usi try mein catch hoti hai. return promise try ke bahar reject ko us try se nahi pakadta. Sample return nahi karti, print karti hai. Jab aap value bahar dena chahte ho, return await try ke andar rakho.

## 4. Chhoti file

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC jaisa ticket flow pehle ticket status phir seat status await kar sakta hai. Yeh IRCTC ka private booking code nahi hai, sirf seekhne ka example hai.
en: A ticket flow like IRCTC can await a ticket status and then a seat status. This is a teaching example, not private booking code from IRCTC.
:::

:::steps
title: Chhoti file
subtitle: Jaise IRCTC ek main dikhaye
nodes: Comment | async | call
captions: first line | function | last line
pill: ok | focus
step: 1. Comment | Pehli line comment hai. | focus: 0
step: 2. async | Function async hai aur await andar hai. | focus: 1
step: 3. Call | Aakhri line main() hai. | focus: 2
:::

### 4.1 Ek main

:::steps
title: Ek main
subtitle: Jaise IRCTC aur Ek main
nodes: Comment | async | call
captions: first line | function | last line
pill: ok | focus
step: 1. Comment | Pehli line comment hai. | focus: 0
step: 2. async | Function async hai aur await andar hai. | focus: 1
step: 3. Call | Aakhri line main() hai. | focus: 2
:::

Har sample ka shape yahi hai. Comment, async function main, andar await Promise.resolve, console.log, phir main(). Isse output stable hai. Aap extra log beech mein daaloge to expected output badlega. Course ki file ko pehle jaisa chalao, phir copy mein experiment. Await.js confirmed deti hai. Sequence.js ticket aur seat. Dono mein sirf success hai. Error alag copy mein try karo taaki expected file na toote.

async function ko dusri async function await kar sakti hai. main() ke andar await load() jab load bhi async ho. Woh phir bhi ek hi chain hai. Sample ek function rakhti hai. Do functions tab jab kaam alag ho: ek ticket, ek seat. Assignment mein alag function bana sakte ho aur main se await kar sakte ho. Output same rakhna. Split se padhna easy hota hai, order nahi badalta.

### 4.2 Agle chapter ka naam

:::steps
title: Agle chapter ka naam
subtitle: Jaise IRCTC aur Agle chapter ka naam
nodes: Pause | Rest of file | Name
captions: this function | can continue | later
pill: ok | focus
step: 1. Pause | await is function ko rokta hai. | focus: 0
step: 2. Rest of file | Baaki sync code us beech mein chal sakta hai. | focus: 1
step: 3. Name | Us queue ka naam agle chapter mein hai. | focus: 2
:::

await ke baad ki lines us function ki baad ki lines hain. File ki baaki lines, jo main() ke baad likhi hon, pehle chal sakti hain. Sample mein main() ke baad koi line nahi, isliye sirf andar ka print dikhta hai. Agle chapter mein main() se pehle aur baad logs honge aur order alag dikhega. Abhi ek function ke andar ka order seekho: pehla await, phir dusra, phir print. Bahar ka interleaving agla page hai.

async/await promise ko hatata nahi. Woh usi promise ko padhta hai. then ab bhi chalega agar aap bahar se lagao. Dono styles ek codebase mein hote hain. Nayi function mein await likho. Purani chain ko tab tak chhodo jab tak padh na lo. Sample await rakhti hai. Promise chapter then rakhta tha. Dono outputs deterministic hain. Confirmed, ticket, seat teen strings yaad rakho.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: An async function always returns a promise. | async function hamesha promise return karti hai.
line: await reads the value, not the promise object. | await value padhta hai, promise object nahi.
line: await pauses that function, not the whole file. | await us function ko rokta hai, poori file ko nahi.
line: Two awaits run in source order. | Do await source order mein chalte hain.
line: A rejected await goes to catch like a throw. | Rejected await catch mein throw ki tarah jata hai.
line: Start the promise before you await it if you want work to overlap. | Kaam overlap karna ho to promise pehle banao, phir await.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. async function.** async function main() { return "confirmed"; } call karoge to aapko string nahi, promise milta hai. main().then((value) => console.log(value)) confirmed print karega, current lines ke baad, promise chapter ki tarah. Sample await use karti hai andar, aur print bhi andar hai, isliye output sirf confirmed hai. Bahar se dekhoge to main() ka return promise hai jo fulfill hogi. throw async function ke andar us promise ko reject karta hai. Sample throw nahi karti.
- **2. Do awaits.** Sequence.js pehle ticket await karti hai, phir seat, phir dono print. Output ticket, seat hai. Dusra await pehle line tak nahi pahunchta. Yahi sequential flow hai. Agar aap dono ko ek saath shuru karna chahte, pehle dono promises banao, phir await: const a = Promise.resolve("ticket"); const b = Promise.resolve("seat"); phir await a; await b. Resolve hone wale promises pe farak chhota hai. Real slow kaam pe pehle start karna time bachata hai. Sample already resolved hai, isliye order dikhana kaafi hai.
- **3. try aur catch.** async function main() { try { await Promise.reject(new Error("declined")); } catch (error) { console.log(error.message); } } declined print karega. await rejected promise pe throw ki tarah catch mein chala jata hai. Yeh .catch jaisa hi reason hai, syntax function ke andar hai. Sample success hai, yeh pattern assignment ka hai. Bina try ke rejection main() ki promise ko reject karti hai. Caller ko catch chahiye. Sample caller catch nahi lagati, isliye success path hi rakhi hai.
- **4. Chhoti file.** Har sample ka shape yahi hai. Comment, async function main, andar await Promise.resolve, console.log, phir main(). Isse output stable hai. Aap extra log beech mein daaloge to expected output badlega. Course ki file ko pehle jaisa chalao, phir copy mein experiment. Await.js confirmed deti hai. Sequence.js ticket aur seat. Dono mein sirf success hai. Error alag copy mein try karo taaki expected file na toote.

## Practice Questions

1. await Promise.resolve("confirmed") kya deta hai?

:::answer
**Jawab:** String confirmed, promise object nahi.

1. Yeh async function ke andar hona chahiye.
2. Sample confirmed print karti hai.
3. main() call ke bina print nahi hota.

**Edges:** await 5 bhi number 5 deta hai.
:::

2. async function caller ko kya deti hai?

:::answer
**Jawab:** Hamesha ek promise, chahe return string ho.

1. throw us promise ko reject karta hai.
2. Bahar then laga sakte ho.
3. Sample print andar rakhti hai.

**Edges:** Bina async ke await syntax error hai.
:::

3. Do await ek saath kyun start nahi hote sample mein?

:::answer
**Jawab:** Dusra await agle line pe hai. Pehla khatam hone ke baad hi woh line chalti hai.

1. Output ticket phir seat hai.
2. Pehle dono promises banao agar saath start karna ho.
3. Promise.all ek reject pe rukta hai.

**Edges:** Already resolved pe farak chhota hai.
:::

4. Rejected await catch tak kaise jata hai?

:::answer
**Jawab:** Woh throw ki tarah us try mein jata hai.

1. try await ko wrap kare.
2. error.message declined ho sakta hai.
3. Bina try ke caller ki promise reject hoti hai.

**Edges:** Do jagah catch double handle hai.
:::

5. return await try ke andar kyun rakhein?

:::answer
**Jawab:** Taaki rejection usi try ke catch mein aaye. Sirf return promise us try se bahar reject karta hai.

1. Sample return nahi karti.
2. finally mein return mat karo.
3. Pehla reject baaki await skip karta hai.

**Edges:** Top-level await module maangta hai.
:::

6. main() ke baad wali line kab chalti hai?

:::answer
**Jawab:** Woh sync ho to await ke andar ke baad wale hisse se pehle chal sakti hai. Sample mein aisi line nahi hai.

1. await sirf us function ko rokta hai.
2. Agle chapter mein yeh order dikhega.
3. Abhi andar ka order ticket phir seat hai.

**Edges:** Extra log expected output badal deta hai.
:::

## Assignment

Await.js chalao aur confirmed match karo. Sequence.js chalao aur ticket, seat match karo. Beech mein ek console.log rakh kar dekho ki pehli value dusre await se pehle print ho sakti hai, phir sample jaisi file wapas lao. Alag copy mein await Promise.reject(new Error("declined")) ko try catch mein rakho aur declined print karo. Bina try ke caller catch lagao aur phir hata kar warning dekho. Note mein likho ki async hamesha promise return karti hai aur await usi function ko rokta hai.

## Q&A

:::qa
async function kya return karti hai?
---
Hamesha ek promise. return "confirmed" caller ko string nahi deta. Promise fulfill hoti hai us string se. throw us promise ko reject karta hai.

Sample andar await karke print karti hai, isliye output confirmed hai. Bahar se main() ka result promise hai. Bina call ke kuch print nahi hota.
:::

:::qa
await promise object kyun nahi deta?
---
await value nikalta hai. Promise.resolve("confirmed") ka await string confirmed hai. Non-promise bhi Promise.resolve se lapet kar value ban jati hai.

Yeh async function ke andar hi valid hai, script file ke top pe nahi. Sample main ke andar rakhti hai. Top-level await module maangta hai.
:::

:::qa
Do awaits ka order kya hai?
---
Source order. Pehle ticket, phir seat. Dusri line pehle nahi chalti. Output ticket, seat hai.

Saath start karna ho to promises pehle banao, phir await, ya Promise.all. Ticket seat pe depend kare to sequence sahi hai.
:::

:::qa
await rejection ko kaise pakadte ho?
---
try ke andar await, catch mein error.message. Yeh throw jaisa hai. Bina try ke async function ki promise reject hoti hai aur caller catch lagata hai.

Do jagah handle mat karo. finally mein return mat karo. Pehla reject baaki awaits ko skip karta hai jab woh usi try mein hon.
:::

:::qa
await poori file kyun nahi rokta?
---
Woh sirf us async function ko us line pe rokta hai. main() ke baad ki sync lines pehle chal sakti hain. Sample mein aisi line nahi hai.

Agle chapter us order ko logs se dikhayega. Andar ka order abhi ticket phir seat hai. Extra log expected output badal deta hai.
:::

:::qa
async/await promise ko replace karta hai?
---
Nahi. await usi promise ki value padhta hai. Bahar then ab bhi laga sakte ho. async function khud promise return karti hai.

Nayi code mein await likho. Purani then chain ko padh kar chhodo. Sample teen strings confirmed, ticket, seat print karti hai.
:::

