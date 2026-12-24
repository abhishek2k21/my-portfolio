---
title: Events
slug: events
section: react
code: js
description: "Event handler user ke click ya submit pe chalta hai. onClick ko function do, use call mat karo. Form pe preventDefault reload rokta hai."
tags: [react, events, onClick, preventDefault]
---

## Introduction

Event handler ek aisa function hai jise React tab call karta hai jab user koi action kare—jaise click ya form submit—jab UI pehle hi describe ho chuki ho. Paytm pay button ek click event pass karta hai, aur hamara sample `narrowed:click:pay` tabhi print karta hai jab `event.type` `"click"` ho. Function reference pass karne ke liye `onClick={pay}` likho, `onClick={pay()}` nahi—warna woh render ke dauran hi turant chal jayega. Effect paint ke baad sync karta hai, jabki handler user ke action ka wait karta hai, aur yeh file usi check ko model karti hai. Event handlers aur effects ko alag-alag samjho.

JSX attribute ke andar `pay()` mat call karo, kyunki curly braces expression ko render ke dauran hi evaluate kar dete hain aur parentheses turant function chala dete hain. Uski jagah `pay` pass karo, ya agar argument bhejna ho to `() => pay(amount)` jaisa arrow function pass karo. Jo Paytm button har render par charge kar de, woh `onClick={pay}` ki jagah `onClick={pay()}` likha gaya tha.

## 1. Click

### 1.1 Handler

`onClick` ek function leta hai, jise React user ke click karne par event object ke saath call karta hai. Hamara Paytm sample click ke liye `narrowed:click:pay` aur submit ke liye `rejected` print karta hai. `event.id` par bharosa karne se pehle `event.type` check karo, kyunki kisi aur type ka event is button ka action nahi hai. Hamara model plain object pass karta hai, jabki asli React aisi hi `type` field ke saath synthetic event deta hai.

Kisi shared handler mein `event.type` ko ignore karke bina check ke kaam mat karo. Agar wahi function click aur keyboard dono par use ho raha ho, to non-click bhi payment chala sakta hai. Jab tak `event.type === "click"` na ho tab tak jaldi return karo, taaki click handler sirf click hi handle kare.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Click handler sirf click type ko aage badhne deta hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js PayClick.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function onClick(event) {
  if (!event || event.type !== "click") return "rejected";
  return "narrowed:click:" + event.id;
}
console.log(onClick({ type: "click", id: "pay" }));
console.log(onClick({ type: "submit", id: "pay" }));
```

**Expected output**

```output
narrowed:click:pay
rejected
```

### 1.2 Function pass karo

Event attributes ko ek function value chahiye hoti hai, kyunki attribute ke andar function call karne se woh render ke dauran hi chal jaata hai. Paytm amount button mein agar `50` pass karna ho to `onClick={() => pay(50)}` likho, `onClick={pay(50)}` nahi. Agar page khulte hi payment chal jaye, to `onClick` braces ke andar faltu parentheses dhoondo—expression ka result pass hota hai, aur woh result ek function hona chahiye.

List ke andar `onClick={pay(id)}` kabhi mat likho, warna React ke UI describe karte waqt hi har row pay kar degi. `onClick={() => pay(id)}` likho taaki har row apna `id` capture kare aur tabhi chale jab user us Paytm bill par click kare.

## 2. Submit

### 2.1 Default action

`preventDefault` kisi event ki browser wali built-in action ko rokta hai—form `submit` par woh built-in action poora page reload karna hoti hai. Hamara Paytm sample `narrowed:submit:50` aur `prevented:true` print karta hai, aur click ke liye `rejected`. Agar pay karne ke baad page white flash kare, to samjho default form submit abhi bhi chal gaya. Submit event par pehle `preventDefault()` call karo, aur phir apna payment state update chalao.

Yeh mat samjho ki ek click ya submit par `preventDefault()` call karne se page ke saare links ruk jaate hain; yeh sirf usi event ki default action cancel karta hai jo aapko mila hai. Ise apne form ke `submit` event par lagao taaki Paytm form reload na ho, jabki paas wala help link phir bhi navigate kar sake.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Submit par preventDefault form ko browser reload se rokta hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js PaySubmit.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function onSubmit(event) {
  if (!event || event.type !== "submit") return "rejected";
  if (typeof event.preventDefault === "function") event.preventDefault();
  return "narrowed:submit:" + event.amount;
}
let prevented = false;
const event = {
  type: "submit",
  amount: 50,
  preventDefault() { prevented = true; },
};
console.log(onSubmit(event));
console.log(prevented ? "prevented:true" : "prevented:false");
console.log(onSubmit({ type: "click", amount: 50, preventDefault() {} }));
```

**Expected output**

```output
narrowed:submit:50
prevented:true
rejected
```

### 2.2 Amount turant lo

Handler ke shuru mein hi event se zaroori fields padh kar kisi bhi `await` se pehle local variables mein rakh lo. Paytm handler pehle `amount` (`50`) ko local variable mein copy kar sakta hai aur phir network request `await` karne par bhi amount yaad rehta hai. Purane React versions events ko pool karke clear kar dete the, aur aaj bhi pehle copy karna ek saaf aadat hai. Dhyan do ki hamara sample `event.amount` tabhi padhta hai jab type `"submit"` par narrow ho chuka ho.

Pehle network call `await` karke baad mein `event.amount` padhne se bacho. Event object user ke action ka ek snapshot hai, isliye top par `const amount = event.amount` nikaal lo taaki Paytm pay call hamesha wahi exact amount bheje jo user ne submit kiya tha.

## 3. State se jod

### 3.1 Setter handler mein

Event ke baad UI update karne ke liye handler state setter call karta hai; React nayi value store karta hai aur dubara render karta hai taaki description mein naya data dikhe. Paytm amount `50` se `60` `onClick` ke andar badalta hai, component body ke andar nahi. Agar bina click ke value badal rahi hai, to check karo ki kahin render ke dauran `setState` to call nahi ho raha—aur jab agli value pichhli value par depend kare, to updater function form use karo.

Event handler ke andar `querySelector` se seedha DOM mein amount mat likho. Agli render par React us manual edit ko purani state se overwrite kar dega. Handler mein `setAmount` call karo aur JSX ko state se amount render karne do.

### 3.2 Bubble

Child element par click tree mein upar parent handlers tak bhi jaata hai, jise bubbling kehte hain. Ek clickable Paytm row jo details kholti hai aur uske andar rakha pay button—dono ko ek hi click mil sakta hai jab tak aap use na roko. Yaad rakho ki `stopPropagation()` event ko parent tak upar jaane se rokta hai, jabki `preventDefault()` browser ka built-in default action rokta hai.

Har button par bina soche `stopPropagation()` mat lagao, warna document-level shortcuts aur analytics listeners clicks miss kar denge. Propagation sirf tab roko jab parent handler galat kaam kar de—jaise clickable row ke andar Paytm pay button par click karne se row ki details nahi khulni chahiye.

## 4. Kaise bolen

### 4.1 Do sentences

Aap handlers ko do saaf sentences mein samjha sakte ho: event handler user ke action par chalta hai (isliye aap function call karne ki bajaye use pass karte ho), jabki effect paint ke baad external systems se sync karta hai. Paytm ka pay button pehla example hai, aur live balance subscription doosra. Agar jawab seedha `useEffect` par chala jaye, to button kaise kaam karta hai yeh baat chhoot jaati hai.

Payment call ko sirf isliye `useEffect` mein mat daalo ki woh "ek baar chale." Mount par ek baar chalna user click nahi hota—agar Paytm checkout page khulte hi pay kar de to user ghabra jayega. Payment `onClick` ya `onSubmit` handler mein (`preventDefault` ke baad) hona chahiye, jabki effects sirf syncing ke liye hain.

### 4.2 Model

Yeh Node stand-in bina browser ke `event.type` check karta hai aur `preventDefault` call karta hai. `PayClick.js` aur `PaySubmit.js` plain event objects ke saath Paytm handler ki branches print karte hain, jabki asli app mein JSX usi function ko button se jodta hai.

Sample ke literal event object ko asli `onClick` mein copy karke React ke event ki jagah use karne ki koshish mat karo. Runtime par React apna khud ka event argument deta hai—yahan branching logic samjho, aur app mein `onClick={(event) => ...}` ko React ke diye event par chalao.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: I pass a function to onClick. I do not call it there. | Parentheses render ke dauran call kar dete hain.
line: I narrow the event type before I act. | Submit click handler ka kaam nahi hota.
line: preventDefault stops the form from reloading. | Yeh sirf is event ka default rokta hai.
line: I copy event fields before I await. | Amount local variable mein rehna chahiye.
line: A click is a handler. A socket is an effect. | Page khulte hi pay nahi hona chahiye.
line: I update state in the handler and let the next render show it. | DOM ko haath se mat likho, yeh React se ladta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Click.** onClick woh idea hai jiska naam pehle lena chahiye. onClick ek function leta hai. React us function ko event ke saath tab call karti hai jab user click kare. Paytm sample click ke liye narrowed:click:pay print karta hai aur submit ke liye rejected. id pe bharosa karne se pehle event.type pe narrow karo. Alag type is button ka action nahi hai. Model plain object hai. Asli React synthetic event pass karti hai jisme aisa hi type field hota hai. Bolte waqt function ko event se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Submit.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki preventDefault kya hai. preventDefault us event ki browser wali built-in action rokta hai. Submit pe built-in action poora page navigation hai. Paytm sample narrowed:submit:50 aur prevented:true print karta hai, phir click ke liye rejected. Agar pay ke baad page white flash kare, to default submit ab bhi chala. Submit event pe preventDefault call karo, phir apna payment state update chalao. Bolte waqt browser default ko aapka handler se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. State se jod.** Handler updates state woh idea hai jiska naam pehle lena chahiye. Handler setter call karta hai. React value rakhti hai aur dubara render karti hai taaki description use dikhaye. Paytm amount jo 50 se 60 jaye woh onClick mein karta hai, component body mein nahi. Agar number bina click ke badle, render ke dauran setState dhoondo. Jab agla amount pichhle amount pe depend kare, function form use karo. Bolte waqt click ko agli render se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolen.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Two sentences kya hai. Ek sentence: handler isliye chalta hai kyunki user ne action kiya, aur main function pass karta hoon use call karne ki jagah. Doosri sentence: effect paint ke baad sync karta hai. Paytm pay pehli sentence hai. Balance subscription doosri hai. Agar aapka jawab sirf useEffect kahe, to aapne button describe nahi kiya. Samples narrowed type aur preventDefault dikhate hain. Woh socket nahi kholte. Bolte waqt handler ko effect se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **5. Edge.** Handler ko render body mein call kar dena turant chala deta hai.

## Practice Questions

1. Event handler kya hai?

:::answer
**Jawab:** Event handler woh function hai jo user ke action pe chalti hai, jaise Paytm pay button ka click.

1. Click type narrowed:click:pay print karta hai.
2. Submit type rejected hota hai.
3. Handler render ke dauran nahi, action pe chalta hai.

**Edges:** Handler ko render body mein call kar dena turant chala deta hai.
:::

2. preventDefault kyun chahiye?

:::answer
**Jawab:** Browser form submit pe page reload karta hai, preventDefault us default ko rokta hai.

1. Submit event narrowed:submit:50 deta hai.
2. Flag prevented:true hota hai.
3. Click type is handler se rejected hota hai.

**Edges:** preventDefault click ke navigation ko hamesha nahi rokta, sirf us event ka default.
:::

3. Synthetic event kya idea hai?

:::answer
**Jawab:** React ek wrapper event deti hai jisme type aur preventDefault hote hain, taaki browsers ek jaise lagen.

1. type field branch chunti hai.
2. preventDefault function ho sakti hai.
3. Model plain object use karta hai.

**Edges:** Event ko async callback mein baad mein padhna purane React mein khali ho sakta tha.
:::

4. onClick={pay()} galat kyun hai?

:::answer
**Jawab:** onClick={pay()} render ke dauran pay chala deta hai. onClick={pay} function baad ke click ke liye deta hai.

1. Braces expression turant evaluate hoti hai.
2. pay() ek call hai.
3. pay ya () => pay(50) ek function hai.

**Edges:** Arrow ke bina argument pass karna bhi turant call ho sakta hai.
:::

5. Event aur effect ka farak kya hai?

:::answer
**Jawab:** Click user ki wajah se hota hai. Effect paint ke baad sync ke liye hota hai, user ke faisle ke liye nahi.

1. Pay button handler hai.
2. Socket effect hai.
3. Handler se payment state set kar sakte ho.

**Edges:** Effect se pay karna page khulte hi paisa bhej sakta hai.
:::

6. Handler state ko kaise badalta hai?

:::answer
**Jawab:** Handler setter call karta hai, React naya value yaad rakhti hai aur component dubara render hota hai.

1. Setter render body mein nahi, handler mein hota hai.
2. Plus ke liye function form use kar sakte ho.
3. Description agle render pe naya amount dikhati hai.

**Edges:** Handler ke andar DOM ko seedha likhna React se ladta hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek onClick likho jo type click aur id pay ko narrowed print kare, aur submit ko reject kare. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Paytm ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
onClick component ke andar kya karta hai?
---
Seedha jawab yeh hai. Event handler woh function hai jo user ke action pe chalti hai, jaise Paytm pay button ka click. Click type narrowed:click:pay print karta hai. Paytm jaisa chhota scene yeh point pakad leta hai. Submit type rejected hota hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Handler ko render body mein call kar dena turant chala deta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Handler render ke dauran nahi, action pe chalta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab button likho, onClick ko function do, use call mat karo.
:::

:::qa
Form submit page ko reload kyun kar deta hai?
---
Seedha jawab yeh hai. Browser form submit pe page reload karta hai, preventDefault us default ko rokta hai. Submit event narrowed:submit:50 deta hai. Paytm jaisa chhota scene yeh point pakad leta hai. Flag prevented:true hota hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. preventDefault click ke navigation ko hamesha nahi rokta, sirf us event ka default. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Click type is handler se rejected hota hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab form React se handle karo, submit pe preventDefault call karo.
:::

:::qa
React event browser event se kaise judta hai?
---
Seedha jawab yeh hai. React ek wrapper event deti hai jisme type aur preventDefault hote hain, taaki browsers ek jaise lagen. type field branch chunti hai. Paytm jaisa chhota scene yeh point pakad leta hai. preventDefault function ho sakti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Event ko async callback mein baad mein padhna purane React mein khali ho sakta tha. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Model plain object use karta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab amount chahiye, use event se turant local variable mein rakho.
:::

:::qa
Function pass karna aur function call karna mein farak kya hai?
---
Seedha jawab yeh hai. onClick={pay()} render ke dauran pay chala deta hai. onClick={pay} function baad ke click ke liye deta hai. Braces expression turant evaluate hoti hai. Paytm jaisa chhota scene yeh point pakad leta hai. pay() ek call hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Arrow ke bina argument pass karna bhi turant call ho sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. pay ya () => pay(50) ek function hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab id deni ho, () => pay(id) likho.
:::

:::qa
Pay click ko useEffect mein kyun nahi rakhte?
---
Seedha jawab yeh hai. Click user ki wajah se hota hai. Effect paint ke baad sync ke liye hota hai, user ke faisle ke liye nahi. Pay button handler hai. Paytm jaisa chhota scene yeh point pakad leta hai. Socket effect hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Effect se pay karna page khulte hi paisa bhej sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Handler se payment state set kar sakte ho. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab user ne button dabaya, handler likho.
:::

:::qa
Click ke andar setState kya karta hai?
---
Seedha jawab yeh hai. Handler setter call karta hai, React naya value yaad rakhti hai aur component dubara render hota hai. Setter render body mein nahi, handler mein hota hai. Paytm jaisa chhota scene yeh point pakad leta hai. Plus ke liye function form use kar sakte ho. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Handler ke andar DOM ko seedha likhna React se ladta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Description agle render pe naya amount dikhati hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab amount badle, setter call karo aur JSX ko naya value dikhane do.
:::

