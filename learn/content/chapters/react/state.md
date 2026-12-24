---
title: State
slug: state
section: react
code: js
description: "Hook use se shuru hone wala function hai. useState value aur setter deta hai. React setter ke baad render dobara chalati hai. Order of hooks top level pe rehta hai."
tags: [react, state, useState, hook]
---

## Introduction

Hook ek aisa function hai jiska naam `use` se shuru hota hai. Yeh component ko renders ke beech koi value yaad rakhne ya render ke bahar kisi cheez se judne deta hai, aur React in hooks ke call order par bharosa karta hai. Zomato quantity control `useState` hook use karta hai taaki count ek render se agle render tak bana rahe; hamara sample `1`, phir `2`, phir `3` print karta hai, jo us getter-aur-setter pair ko model karta hai. Hooks ko hamesha component ke top level par call karo, kisi `if` ke andar nahi, kyunki call order hi React ki memory hai. Hooks ko aam helper functions se alag samjho.

Kabhi `useState` ko ek aam variable ki tarah mat samjho jise aap `qty = 2` assign kar doge aur screen update ho jayegi. Local variable assignment function return hote hi gayab ho jaati hai; sirf setter (`setQty`) call karne se hi React nayi value yaad rakhta hai aur dubara render karta hai.

## 1. Hook

### 1.1 Naam use se

React hook data ko ek internal list mein hook calls ke order mein rakhta hai, isliye pehla `useState` hamesha pehle slot par hi rehta hai. Jo Zomato card quantity ke liye hamesha pehle `useState` call karta hai, woh us slot par count ka bharosa kar sakta hai. Agar hook ko `if` ke andar daal diya jaye, to list khisak jaati hai aur baad wale hooks galat slots padh lete hain. Isliye hooks ko hamesha top level par, har render mein bilkul same order mein call karo.

Quantity text chhupa hone par `useState` ko skip mat karo, warna baad wala hook quantity ke slot mein aa jayega. Kyunki React hooks ko naam se nahi balki position se pehchanta hai, hook ko har render par call karo aur uski value se tay karo ki kya dikhana hai.

### 1.2 Value aur setter

`useState` ek pair return karta hai: current value aur ek setter function. Setter call karne se React agli value store karta hai aur naya render schedule karta hai. Hamara Zomato sample `1`, phir `setQty(2)` ke baad `2`, aur updater function ke baad `3` print karta hai. Yeh Node model pair dikhane ke liye ek box object use karta hai, jabki asli React component function ko dubara chalata hai—isliye `concept-model` comment box aur React ke renderer ka farq batata hai.

`setQty` call karne ki bajaye `qty` ko seedha assign mat karo. Local variable ko assign karne se sirf is render ki binding badalti hai aur koi re-render schedule nahi hota, jisse Zomato plus button screen par purani quantity par hi atka rehta hai. Hamesha setter ko agli value ya pichhli value par chalne wala function pass karo.

Yeh file ek concept model hai, asli React ya Next runtime nahi. useState value aur setter ka pair deta hai. Asli React render dobara chalata hai, yeh model sirf pair dikhata hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js QtyState.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function useState(initial) {
  const box = { current: initial };
  function setState(next) {
    box.current = typeof next === "function" ? next(box.current) : next;
  }
  return [() => box.current, setState];
}
const pair = useState(1);
const getQty = pair[0];
const setQty = pair[1];
console.log(getQty());
setQty(2);
console.log(getQty());
setQty((n) => n + 1);
console.log(getQty());
```

**Expected output**

```output
1
2
3
```

## 2. Do values

### 2.1 Alag slots

Do `useState` calls do alag slots banate hain, isliye ek ko update karne se doosra overwrite nahi hota. Zomato sample `2:mild` aur phir `2:hot` print karta hai, yani `qty` `2` hi raha aur `spice` badal gaya. Jab fields hamesha saath badlen to unhe ek object mein rakhna theek hai, lekin jab woh alag-alag badlen to alag hooks rakhna zyada saaf rehta hai.

Single state object ko `setOrder({ qty: 2 })` se update karne se bacho, kyunki React ka `useState` setter state value ko merge karne ke bajaye poora replace kar deta hai. Jo bhi field aap chhod doge—jaise `spice`—woh gayab ho jayegi, jab tak aap function setter ke andar pichhle object ko spread na karo ya do alag hooks na use karo.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Do state values alag hain, ek ko badalne se doosra nahi badalta. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js TwoStates.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function makeState(initial) {
  const box = { current: initial };
  return {
    get() { return box.current; },
    set(next) { box.current = next; },
  };
}
const qtyState = makeState(1);
const spice = makeState("mild");
qtyState.set(2);
console.log(qtyState.get() + ":" + spice.get());
spice.set("hot");
console.log(qtyState.get() + ":" + spice.get());
```

**Expected output**

```output
2:mild
2:hot
```

### 2.2 Function setter

Jab aap setter ko ek updater function dete ho, to React use latest queued state ke saath call karta hai aur uski return value ko agli state banata hai. Hamara quantity sample `setQty((n) => n + 1)` se `2` se `3` par jaata hai, jisse purane `n` ka stale closure nahi banta. Ek simple click mein `setQty(qty + 1)` chal sakta hai, lekin jab bhi agli value pichhli value par depend kare to updater function use karna hi safe aadat hai.

Tez double-clicks par dhyan rakho jahan dono handlers render ke waqt dekhi gayi ek hi `qty` se calculate karte hain, jisse do clicks ke baad bhi sirf `1` judta hai. `n => n + 1` pass karne se har update latest value padhta hai aur Zomato stepper double tap par peeche nahi rehta.

## 3. Props aur state

### 3.1 Kaun yaad rakhta hai

Is render ke liye `props` parent ke hote hain, jabki `state` renders ke paar is component ki apni hoti hai. Zomato dish ka naam menu se prop ke roop mein aata hai, jabki guest jo quantity chunta hai woh local state hai. Agar parent ke naya dish bhejne par value reset honi chahiye, to use `props` ya naye `key` se handle karo, stale state se nahi. Jab parent ko bhi quantity own karni ho, to state ko upar lift kiya jaata hai (jo aage ke chapter mein hai).

Pehle render par `dishName` jaise prop ko state mein copy karke yeh expect mat karo ki parent ke dish badalne par woh apne aap update hoga. State sirf ek baar initialise hoti hai; bahar se aane wale facts ko seedha `props` se render karo aur state sirf un cheezon ke liye rakho jinhe yeh component badalta hai.

### 3.2 Pehli value

`useState` ko diya gaya argument initial state hota hai: React use sirf pehle render par slot banate waqt use karta hai, har render par reset ki tarah nahi. `1` se shuru hui Zomato quantity plus clicks ke baad `3` par rehti hai, bhale hi code mein ab bhi `useState(1)` likha ho. Agar initial value nikalne mein mehenga kaam ho, to `useState(() => expensive())` ki tarah function pass karo taaki React use sirf ek baar call kare.

`useState(props.qty)` likh kar yeh mat maano ki woh parent updates se live juda rahega. Agar parent quantity ka maalik hai, to use state mein copy mat karo—use prop aur change callback ke roop mein lo.

## 4. Screen update

### 4.1 Naya render

Setter call karne ke baad React component ko dubara render karta hai taaki returned UI description nayi value dikhaye. Aap number ko khud DOM mein nahi daalte; aap bas agli render ki description mein use return karte ho. Hamara Node model bina component body dubara chalaye ek box update karta hai, isliye is seema ko dhyan mein rakho.

Component ke render body ke andar bina condition ke kabhi state setter call mat karo. Render ke dauran `setState` call karne se turant agla render schedule ho jaata hai aur infinite loop ban jaata hai. Setters ko hamesha event handlers (agla chapter) ya external data sync karte waqt effects se call karo—Zomato plus button ka `onClick` `setQty` ke liye sahi jagah hai.

### 4.2 Model ki seema

Yeh Node stand-in `[value, setter]` pair aur updates dikhata hai, bina React ki hook list, batching ya re-rendering implement kiye. Aap bina browser ke bhi `QtyState.js` se `1`, `2`, `3` ka flow samajh sakte ho, bas real app code likhne se pehle `concept-model` comment zaroor padho.

Sample ke `box` ko har dish card ke beech share hone wala global store mat samjho. Asli React mein har component instance ke apne alag hook slots hote hain, isliye do Zomato cards ek module-level number share karne ki bajaye apni-apni alag quantities rakhte hain.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A hook is a function whose name starts with use. | React in calls ka order yaad rakhti hai.
line: useState gives me the value and a setter. | Assignment agla render nahi mangti.
line: I call hooks at the top level, in the same order. | if ke andar hook slot ko khiska deta hai.
line: Two useState calls are two slots. | Quantity badalne se spice nahi badalti.
line: If the next value depends on the previous one, I pass a function. | Tez clicks purani copy padh sakte hain.
line: Props come from the parent. State is what this component remembers. | Naam prop hai, quantity state hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Hook.** Hook order woh idea hai jiska naam pehle lena chahiye. React hook data ko ek list mein rakhti hai jo hook calls ke order pe chalti hai, isliye pehla useState hamesha wahi slot hota hai. Jo Zomato card quantity ke liye useState hamesha pehle call kare, woh us slot pe count ka bharosa kar sakta hai. Agar hook if ke andar chala jaye, list khisak jaati hai aur agla hook galat slot padhta hai. Isliye rule seedha hai: hooks ko top level pe call karo, har render, same order mein. Details effects chapter mein aage hain. Bolte waqt call order ko memory slot se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Do values.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Two hooks kya hai. Do useState calls do slots hain. Ek ko update karna doosre ko rewrite nahi karta. Zomato sample 2:mild aur phir 2:hot print karta hai, quantity 2 rahi aur spice badli. Agar dono numbers saath badlen, to aapne unhe ek object mein rakha aur poora object replace kiya. Ek object theek hai jab fields hamesha saath badlen. Alag hooks tab saaf hain jab woh saath na badlen. Bolte waqt quantity ko spice se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Props aur state.** Ownership woh idea hai jiska naam pehle lena chahiye. Props is render ke liye parent ke hain. State is component ka hai, renders ke paar. Zomato dish ka naam menu se prop ho sakta hai, jabki guest jo quantity chune woh state hai. Agar value har naye dish pe reset honi chahiye, to woh prop ya key better ho sakti hai, bhooli hui state nahi. Lifting state, baad ka chapter, tab hota hai jab parent ko bhi quantity rakhni ho. Bolte waqt props ko state se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Screen update.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Re-render kya hai. setState ke baad React component ko dubara render karti hai taaki description nayi value use kare. Zomato quantity label is render ka number dikhati hai. Agli render woh number dikhati hai jo setter ne rakha. Node model box update karta hai bina component body dubara chalaye. Ise zor se bolo taaki limit saaf rahe. Aap number ko khud DOM mein nahi dhakelte. Aap use agli render ki description mein return karte ho. Bolte waqt setter ko agli description se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **5. Edge.** Hook ko if ke andar nahi bulana chahiye.

## Practice Questions

1. Hook kya hai?

:::answer
**Jawab:** Hook ek function hai jiska naam use se shuru hota hai, aur woh component ko value yaad rakhne ya bahar se judne deta hai.

1. useState ek hook hai.
2. React in calls ka order yaad rakhti hai.
3. Poora rules of hooks effects wale chapter mein hai.

**Edges:** Hook ko if ke andar nahi bulana chahiye.
:::

2. useState kya return karta hai?

:::answer
**Jawab:** useState current value aur ek setter return karta hai, sample 1 phir 2 phir 3 print karta hai.

1. Pehli print initial 1 hai.
2. setQty(2) value ko 2 karta hai.
3. Function wala setter purani value se agla number banata hai.

**Edges:** Model render dobara nahi chalata, asli React chalati hai.
:::

3. Do states alag kaise rehti hain?

:::answer
**Jawab:** Har useState apni value rakhta hai, isliye quantity 2 hone pe spice mild hi rehti hai jab tak use set na karo.

1. Pehli line 2:mild hai.
2. spice.set hot ke baad line 2:hot hai.
3. Ek object mein dono rakhna kabhi useful hai, kabhi nahi.

**Edges:** Ek hi state mein do fields rakhoge to dono ek saath update karni padegi.
:::

4. Setter ko function kyun dete hain?

:::answer
**Jawab:** Function wala setter latest value se agla number banata hai, taaki purani copy ke saath jod na ho.

1. Sample teesri print 3 hai.
2. Stale qty 1 ho to qty + 1 galat 2 de sakta hai.
3. Plus one ke liye function form use karo.

**Edges:** Do tez clicks purani value dono baar padh sakte hain.
:::

5. State props se kaise alag hai?

:::answer
**Jawab:** Props parent se aate hain, state component khud yaad rakhta hai aur setter se badalta hai.

1. Dish ka naam prop ho sakta hai.
2. Quantity state ho sakti hai.
3. State badalne pe naya render hota hai.

**Edges:** Prop ko state ki copy bana ke chhod dena sync tod sakta hai.
:::

6. Initial value sirf pehli baar kyun maani jaati hai?

:::answer
**Jawab:** Initial value pehli call pe set hoti hai, baad ki renders purani state rakhte hain.

1. Pehli print 1 initial hai.
2. Setter ke baad 2 rehta hai.
3. Model yeh box se dikhata hai, React apni list se.

**Edges:** Initial expression har render pe chal sakti hai, value phir bhi pehli rehti hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek chhota useState model likho jo 1 se shuru ho, 2 set kare, phir ek se badhe, aur teen lines print kare. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Zomato ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
use se shuru hone wale function ko kya kehte hain?
---
Seedha jawab yeh hai. Hook ek function hai jiska naam use se shuru hota hai, aur woh component ko value yaad rakhne ya bahar se judne deta hai. useState ek hook hai. Zomato jaisa chhota scene yeh point pakad leta hai. React in calls ka order yaad rakhti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Hook ko if ke andar nahi bulana chahiye. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Poora rules of hooks effects wale chapter mein hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab naam use se shuru ho, use top level pe rakho.
:::

:::qa
Value aur setter ka pair kyun hota hai?
---
Seedha jawab yeh hai. useState current value aur ek setter return karta hai, sample 1 phir 2 phir 3 print karta hai. Pehli print initial 1 hai. Zomato jaisa chhota scene yeh point pakad leta hai. setQty(2) value ko 2 karta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Model render dobara nahi chalata, asli React chalati hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Function wala setter purani value se agla number banata hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab quantity badle, setter call karo aur React ko naya render karne do.
:::

:::qa
Quantity badalne se spice kyun nahi badalti?
---
Seedha jawab yeh hai. Har useState apni value rakhta hai, isliye quantity 2 hone pe spice mild hi rehti hai jab tak use set na karo. Pehli line 2:mild hai. Zomato jaisa chhota scene yeh point pakad leta hai. spice.set hot ke baad line 2:hot hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Ek hi state mein do fields rakhoge to dono ek saath update karni padegi. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Ek object mein dono rakhna kabhi useful hai, kabhi nahi. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab values alag hon, alag useState rakho.
:::

:::qa
setQty(n => n + 1) seedhe setQty(qty + 1) se kab better hai?
---
Seedha jawab yeh hai. Function wala setter latest value se agla number banata hai, taaki purani copy ke saath jod na ho. Sample teesri print 3 hai. Zomato jaisa chhota scene yeh point pakad leta hai. Stale qty 1 ho to qty + 1 galat 2 de sakta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Do tez clicks purani value dono baar padh sakte hain. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Plus one ke liye function form use karo. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab naya value purane pe depend kare, function setter do.
:::

:::qa
Kaun si value parent deta hai aur kaun si component yaad rakhta hai?
---
Seedha jawab yeh hai. Props parent se aate hain, state component khud yaad rakhta hai aur setter se badalta hai. Dish ka naam prop ho sakta hai. Zomato jaisa chhota scene yeh point pakad leta hai. Quantity state ho sakti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Prop ko state ki copy bana ke chhod dena sync tod sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. State badalne pe naya render hota hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab value sirf is component ki ho, useState use karo.
:::

:::qa
useState(1) har render pe 1 kyun nahi karta?
---
Seedha jawab yeh hai. Initial value pehli call pe set hoti hai, baad ki renders purani state rakhte hain. Pehli print 1 initial hai. Zomato jaisa chhota scene yeh point pakad leta hai. Setter ke baad 2 rehta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Initial expression har render pe chal sakti hai, value phir bhi pehli rehti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Model yeh box se dikhata hai, React apni list se. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab initial mehnga ho, lazy function form use karo.
:::

