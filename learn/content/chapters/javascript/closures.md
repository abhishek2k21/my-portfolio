---
title: Closures
slug: closures
section: javascript
code: js
description: "Closure: function jo banne wali jagah ke variables yaad rakhti hai."
tags: [javascript, closures, scope, let]
---

## Introduction

Closure ek function hai jo us jagah ke variables ke saath judi hoti hai jahan woh bani thi. Woh un variables ko baad mein padh aur badal sakti hai, tab bhi jab bahar wali function return ho chuki ho. makeCounter ke andar count hai. Woh next function return karti hai. next() call pe count badhta hai. Yeh yaad function ke body mein likha number nahi hai. Yeh wahi let hai jo outer function ne banayi thi.

Har call of makeCounter nayi count banati hai. Do counters ek dusre ko nahi dekhte. Loop mein var ek hi i share karta hai, isliye baad mein saari functions 3 dekhti hain. let har iteration ko alag i deta hai, isliye 0, 1, 2. Sample files yahi do prints deti hain: 11 phir 12, aur 0,1,2 phir 3,3,3. Node inhe turant chalata hai.

## 1. Yaad

### 1.1 Outer aur inner

function makeCounter(start) { let count = start; return function next() { count += 1; return count; }; } padho andar se. next count ko use karti hai jo uske body mein declare nahi. Woh bahar ki let hai. Jab makeCounter return karti hai, uska local frame khatam nahi hota jab tak next zinda hai. Yeh hi closure hai. Sample start 10 hai. Pehli next 11 deti hai, doosri 12. Dono calls ek hi next hain, ek hi count. Agar aap count ko next ke andar let karoge, har call 1 pe reset hogi.

Closure tab banti hai jab inner function outer variable ko refer kare. Agar inner sirf apne parameter use kare, yaad karne ko kuch nahi. Compiler phir bhi function bana sakta hai, lekin interview wala closure woh hai jo outer let ko pakde. Sample clearly pakadti hai. Aap next ko do baar call karke dekhte ho ki beech mein count gaya nahi. Global count mat banao. Global sab ko dikhta hai. Closure sirf un functions ko dikhti hai jo us scope mein bani hon.

Closure ka matlab: next function count ko yaad rakhti hai jab makeCounter return ho chuka hai. 10 se start, phir 11 aur 12.

```js Counter.js run
// A closure keeps count after makeCounter returns
function makeCounter(start) {
  let count = start;
  return function next() {
    count += 1;
    return count;
  };
}
const next = makeCounter(10);
console.log(next());
console.log(next());
```

**Expected output**

```output
11
12
```

### 1.2 Do alag counters

const a = makeCounter(0); const b = makeCounter(100); a() 1 deta hai, b() 101. Dono next functions alag closures hain, chahe source code same ho. Har call of makeCounter nayi let count banati hai. Yahi factory pattern hai. Chat window ka unread count isi se alag rehta hai. Ek function definition, kai private states. Sample ek hi counter dikhati hai taaki output chhota rahe. Assignment mein do banao aur print karo ki ek ko badalne se doosra nahi badalta.

Agar aap count ko object mein rakho, { count: start }, aur next us object ko pakde, woh bhi closure hai, kyunki object ka reference yaad rehta hai. Do next ek hi object pakden to woh share karenge. Privacy tab hai jab reference alag ho. Module pattern purana tareeka tha: ek function jo public methods return kare aur private let chhupaye. Class baad mein syntax degi. Closure ab bhi private state ka seedha tareeka hai bina class ke.

## 2. Loop

### 2.1 var ek i

for (var i = 0; i < 3; i += 1) ek hi i badalta rehta hai. Jo functions aap loop ke andar banate ho, woh i ki current value copy nahi karti. Woh usi ek binding ko pakadti hain. Loop khatam hone ke baad i 3 hai, kyunki test fail tab hota hai jab i 3 ho. Baad mein fns[0]() bhi 3 deta hai. Sample ki doosri line 3,3,3 hai. Yeh tab dikhta hai jab aap function ko loop ke andar call nahi karte, baad mein karte ho. Loop ke andar turant call karoge to i tab ka number hoga, closure ka surprise nahi.

Purana fix IIFE tha: ek function turant call karke i ki value parameter mein copy karna. let aane ke baad uski zarurat nahi. Nayi code mein var mat likho. Agar purani file mein var loop aur andar function ho, pehle output 3,3,3 soch kar padho. Sample withVar yahi dikhati hai. withLet 0,1,2 dikhati hai. Dono ek file mein hain taaki farak ek run mein dikhe. join comma se ek line banata hai.

### 2.2 let har iteration

for (let i = 0; i < 3; i += 1) har chakkar mein nayi binding banata hai. Inner function usi binding ko pakadti hai jo us iteration ki hai. Loop ke baad bhi fns[0] 0 dekhti hai, fns[1] 1, fns[2] 2. Yeh let ka khaas behavior for loop ke header mein hai. Loop ke bahar ek hi let i, aur andar assignment, var jaisa share karegi. Header wala let alag hai. Sample withLet header mein let rakhti hai. Output 0,1,2 hai.

forEach bhi har callback ko apna element deta hai, closure safe rehta hai. array.forEach((value, index) => { fns.push(() => index); }) alag index pakdega. map bhi. Classic for + var hi purana jaal hai. Jab aap timer lagao, wahi jaal dikhta hai, kyunki timer baad mein chalta hai. Is course ki file timer nahi chalati, taaki output turant aur fixed rahe. Baad mein timer same var rule follow karega. let header mein rakho, timer ho ya na ho.

let har iteration ki apni i deta hai, isliye 0,1,2. var ek hi i hai, loop ke baad 3, isliye 3,3,3.

```js LoopBind.js run
// let keeps one i per iteration; var shares one i
function withLet() {
  const fns = [];
  for (let i = 0; i < 3; i += 1) {
    fns.push(function read() {
      return i;
    });
  }
  return fns.map((fn) => fn()).join(",");
}
function withVar() {
  const fns = [];
  for (var i = 0; i < 3; i += 1) {
    fns.push(function read() {
      return i;
    });
  }
  return fns.map((fn) => fn()).join(",");
}
console.log(withLet());
console.log(withVar());
```

**Expected output**

```output
0,1,2
3,3,3
```

## 3. Kya leak hota hai

### 3.1 Reference

Closure value ki copy nahi, binding pakadti hai. Agar binding ka value object ya array ho, push baad mein bhi dikhega. function hold(list) { return () => list.length; } list ko yaad rakhta hai. Bahar list.push(1) karoge to andar ki length badlegi. Yeh tab bug hai jab aap sochte ho function ne snapshot le liya. Snapshot chahiye ho to list.slice() se copy pakdo, ya number ko const mein copy karo. let i ki binding nayi hai, lekin object ek hi reh sakta hai. Sample numbers pakadti hai, array nahi, isliye yeh extra hai.

Memory tab tak rehti hai jab tak inner function kahin saved ho. Agar aap next ko variable se hata do aur koi reference na bache, count bhi ja sakti hai. Badi list ko closure mein pakadna memory rok sakta hai. Sirf woh variable pakdo jo chahiye. Poora request object mat pakdo agar sirf id chahiye. const id = req.id; return () => id. Yeh chhoti aadat lambi running page pe kaam aati hai. Sample chhoti hai, count ek number hai.

### 3.2 Loop ke andar call

for (var i = 0; i < 3; i += 1) { console.log(i); } 0, 1, 2 print karta hai, kyunki log turant chalta hai. Surprise tab hai jab aap function save karke loop ke baad chalao. Interviewer yahi poochta hai. Sample baad mein chalati hai, isliye var 3,3,3 hai. Agar aap dono ko mix karo, turant wale logs 0, 1, 2 honge aur saved calls 3. Output padh kar yeh farak alag karo. Time ka farak hai, alag i ka nahi, jab tak let na ho.

setTimeout loop ke andar bhi baad mein chalta hai. Is file mein hum use nahi karte, kyunki wait output ko slow karta hai aur order ke liye timer ki zarurat nahi. let wala result timer ke bina hi dikh jata hai. Jab aap timer lagao, wahi LoopBind.js ka rule lagu hoga. var ek i, let alag i. Closure ka test yahi hai: function ko baad mein chalao aur dekho woh purani jagah ka variable dekhti hai ya aakhri value.

## 4. Roz ka istemal

### 4.1 Handler jo id yaad rakhe

function onBuy(id) { return () => console.log(id); } har button ko apni id deta hai. const handler = onBuy("A1"); handler() A1 print karta hai, chahe bahar id badal jaye, kyunki parameter us call ka hai. Events chapter ka listener yahi inner function ho sakta hai. Model mein on(button, "click", onBuy("A1")) alag id alag button pe lag sakta hai. Sample files click nahi karti. Woh counter aur loop dikhati hain. Idea same hai: function baad mein chalegi aur banne waqt ka variable pakdegi.

Arrow yahan theek hai kyunki this nahi chahiye, sirf id. Agar method ka this bhi chahiye, arrow bahar wala this rakhegi, jo objects chapter mein tha. Closure aur this alag hain. Closure variables pakadti hai. this call se aata hai, arrow mein bahar se. Dono ek function mein ho sakte hain aur confuse karte hain. Is chapter mein this nahi. Sirf let aur parameter. Sample next aur read this use nahi karti.

### 4.2 Galti jo output se dikhe

Sabse common bug loop plus var plus baad mein call hai. Output 3,3,3 dekh kar sochna ki function kharab hai. Function theek hai. Binding ek hai. Fix let hai, copy nahi. Doosra bug global count hai, jahan do counters share karte hain kyunki count function ke bahar hai. makeCounter ke andar let rakho. Teesra bug snapshot samajh lena jab array share ho. slice se copy lo. In teen ko sample aur assignment cover karte hain.

Closure ka test interview mein yahi do sawal hain: counter do baar badhta hai ya nahi, aur loop var ya let. Aap 11, 12 aur 0,1,2 versus 3,3,3 bol sako. Files wahi print karti hain. Unhe yaad se mat bolo, chala kar dekho. Agle chapter prototype hai, jo doosra object yaad rakhta hai, function nahi. Dono mein 'baad mein dhoondhna' hai, lekin closure variable pakadti hai aur prototype key dhoondhti hai. Unhe ek mat samjho.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A closure remembers variables from where it was created. | Closure banne wali jagah ke variables yaad rakhti hai.
line: The counter still changes after the outer function returns. | Outer return ke baad bhi counter badalta hai.
line: Each call of makeCounter creates a new count. | makeCounter ki har call nayi count banati hai.
line: var in a loop shares one i. | Loop mein var ek hi i share karta hai.
line: let in the for header gives each iteration its own i. | for header ka let har iteration ko apni i deta hai.
line: A closure holds the binding, not a snapshot of an array. | Closure binding pakadti hai, array ki snapshot nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Yaad.** function makeCounter(start) { let count = start; return function next() { count += 1; return count; }; } padho andar se. next count ko use karti hai jo uske body mein declare nahi. Woh bahar ki let hai. Jab makeCounter return karti hai, uska local frame khatam nahi hota jab tak next zinda hai. Yeh hi closure hai. Sample start 10 hai. Pehli next 11 deti hai, doosri 12. Dono calls ek hi next hain, ek hi count. Agar aap count ko next ke andar let karoge, har call 1 pe reset hogi.
- **2. Loop.** for (var i = 0; i < 3; i += 1) ek hi i badalta rehta hai. Jo functions aap loop ke andar banate ho, woh i ki current value copy nahi karti. Woh usi ek binding ko pakadti hain. Loop khatam hone ke baad i 3 hai, kyunki test fail tab hota hai jab i 3 ho. Baad mein fns[0]() bhi 3 deta hai. Sample ki doosri line 3,3,3 hai. Yeh tab dikhta hai jab aap function ko loop ke andar call nahi karte, baad mein karte ho. Loop ke andar turant call karoge to i tab ka number hoga, closure ka surprise nahi.
- **3. Kya leak hota hai.** Closure value ki copy nahi, binding pakadti hai. Agar binding ka value object ya array ho, push baad mein bhi dikhega. function hold(list) { return () => list.length; } list ko yaad rakhta hai. Bahar list.push(1) karoge to andar ki length badlegi. Yeh tab bug hai jab aap sochte ho function ne snapshot le liya. Snapshot chahiye ho to list.slice() se copy pakdo, ya number ko const mein copy karo. let i ki binding nayi hai, lekin object ek hi reh sakta hai. Sample numbers pakadti hai, array nahi, isliye yeh extra hai.
- **4. Roz ka istemal.** function onBuy(id) { return () => console.log(id); } har button ko apni id deta hai. const handler = onBuy("A1"); handler() A1 print karta hai, chahe bahar id badal jaye, kyunki parameter us call ka hai. Events chapter ka listener yahi inner function ho sakta hai. Model mein on(button, "click", onBuy("A1")) alag id alag button pe lag sakta hai. Sample files click nahi karti. Woh counter aur loop dikhati hain. Idea same hai: function baad mein chalegi aur banne waqt ka variable pakdegi.

## Practice Questions

1. Closure kya yaad rakhti hai?

:::answer
**Jawab:** Outer function ki binding, jaise count, return ke baad bhi.

1. next count ko body mein declare nahi karti.
2. Pehli call 11 deti hai.
3. Doosri call 12.

**Edges:** Andar let count har call ko reset karti hai.
:::

2. Do makeCounter calls share kyun nahi karti?

:::answer
**Jawab:** Har call nayi let count banati hai.

1. makeCounter(0) aur makeCounter(100) alag hain.
2. Source code same ho sakta hai.
3. Global count share karegi.

**Edges:** Ek hi object pakadoge to share hoga.
:::

3. var loop baad mein 3 kyun deta hai?

:::answer
**Jawab:** Ek hi i hai aur loop ke baad i 3 hai. Functions wahi binding pakadti hain.

1. Turant call 0, 1, 2 de sakti hai.
2. Saved call 3 deti hai.
3. Sample ki doosri line 3,3,3 hai.

**Edges:** IIFE purana fix hai. Nayi code let hai.
:::

4. for header ka let kya alag karta hai?

:::answer
**Jawab:** Har iteration nayi i banati hai. Baad ki calls 0, 1, 2 dekhti hain.

1. Loop ke bahar ek let share karti hai.
2. Sample ki pehli line 0,1,2 hai.
3. forEach bhi alag binding deta hai.

**Edges:** Timer baad mein chalta hai, rule wahi hai.
:::

5. Array closure snapshot kyun nahi hoti?

:::answer
**Jawab:** Binding ka reference wahi array hai. push baad mein dikhta hai.

1. slice se copy pakdo.
2. Number const copy ho sakta hai.
3. Sample number pakadti hai.

**Edges:** Badi list memory rok sakti hai.
:::

6. Closure aur this ek cheez hain?

:::answer
**Jawab:** Nahi. Closure variables pakadti hai. this call se aata hai.

1. Arrow id pakad sakti hai.
2. Arrow this bahar se leti hai.
3. Sample this use nahi karti.

**Edges:** Prototype key dhoondhta hai, variable nahi.
:::

## Assignment

Counter.js chalao aur 11, 12 match karo. Do counters banao, ek 0 se aur ek 100 se, aur ek ko do baar badha kar doosra ek baar. Print se dikhao ki woh share nahi karte. LoopBind.js chalao aur 0,1,2 phir 3,3,3 match karo. withVar ko turant console.log(i) se badlo aur 0, 1, 2 dekho, phir saved calls wapas lao. Note mein likho ki closure binding pakadti hai, value ki copy nahi, aur for header ka let alag i deta hai.

## Q&A

:::qa
Closure ki definition kya hai?
---
Closure ek function hai jo banne wali jagah ke variables ke saath judi hai. Woh unhe outer function return hone ke baad bhi padh aur badal sakti hai. count next ke body mein declare nahi hoti.

Har makeCounter call nayi count banati hai. Sample 11 phir 12 print karti hai. Andar ki let har call reset kar deti. Global count share karti hai.
:::

:::qa
var loop 3,3,3 kyun deta hai?
---
var ek hi i rakhta hai. Functions value copy nahi karti, binding pakadti hain. Loop ke baad i 3 hai, isliye baad ki calls 3 dekhti hain.

Turant console.log 0, 1, 2 deta hai. Surprise saved call pe hai. let for header mein har iteration nayi i banata hai, output 0,1,2.
:::

:::qa
let loop ke bahar kyun kaafi nahi?
---
Ek let i bahar ho aur andar sirf assignment ho, to binding ek hi rehti hai, var jaisi. Alag i for header ka khaas rule hai.

forEach aur map har callback ko apna argument dete hain. Classic for plus var purana jaal hai. Timer bhi baad mein chalta hai, rule wahi.
:::

:::qa
Closure array ki copy kyun nahi leti?
---
Woh binding pakadti hai. Array same reference rehta hai. Bahar push andar ki length badal deta hai. Snapshot ke liye slice pakdo.

Number ko const mein copy kar sakte ho. Badi list ko poori mat pakdo. Sirf id pakdo. Sample count number hai.
:::

:::qa
Factory pattern yahan kya hai?
---
Ek function jo har call pe nayi private state aur ek inner function deti hai. makeCounter har chat ke liye alag count bana sakti hai.

Do next ek hi object pakden to privacy khatam. Class baad mein syntax degi. Closure bina class ke private state hai.
:::

:::qa
Closure aur prototype alag kaise hain?
---
Closure variable pakadti hai jo function banne waqt scope mein tha. Prototype ek doosra object hai jahan missing key dhoondhi jati hai.

Dono baad mein kaam aate hain, lekin ek function ki yaad hai aur doosra lookup hai. Agle chapter mein lookup print hoga. Yahan 11, 12 aur loop numbers hain.
:::

