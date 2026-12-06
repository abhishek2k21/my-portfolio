---
title: Events
slug: events
section: javascript
code: js
description: "Event, listener, event object, aur bubbling ka model."
tags: [javascript, events, listener, bubbling]
---

## Introduction

Event ek signal hai ki kuch hua: click, submit, ya keydown. Listener woh function hai jo signal pe chalti hai. Asli browser mein button.addEventListener("click", fn) listener lagata hai. Event object mein type aur target hote hain. Target woh node hai jahan signal shuru hua. Is chapter ki files wohi idea plain objects se chalti hain. // concept-model pehli line hai. document yahan nahi hai.

Bubbling ka matlab hai signal target se upar parents tak jata hai. Child button ka click parent card bhi sun sakta hai. stopPropagation us chain ko rokta hai. Model mein parent field aur while loop yahi chain hai. Output pehle buy, phir card. Asli DOM mein order yahi hai: target, phir ancestors. Capture phase ulta hai aur shuruat mein use nahi karte. Pehle bubble samjho.

## 1. Signal

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato jaisa order button click signal sun sakta hai. Yeh Zomato ka private handler nahi hai, sirf seekhne ka example hai.
en: An order button like Zomato can listen for a click signal. This is a teaching example, not a private handler from Zomato.
:::

:::steps
title: Signal
subtitle: Jaise Zomato ek order click dikhaye
nodes: Signal | Type | Target
captions: click | name | node
pill: ok | focus
step: 1. Signal | Kuch hua, page ne bataya. | focus: 0
step: 2. Type | type click ya submit hai. | focus: 1
step: 3. Target | target woh node hai jahan se signal shuru hua. | focus: 2
:::

### 1.1 Event kya hai

:::steps
title: Event kya hai
subtitle: Jaise Zomato aur Event kya hai
nodes: Signal | Type | Target
captions: click | name | node
pill: ok | focus
step: 1. Signal | Kuch hua, page ne bataya. | focus: 0
step: 2. Type | type click ya submit hai. | focus: 1
step: 3. Target | target woh node hai jahan se signal shuru hua. | focus: 2
:::

Browser kai signals banata hai. click mouse ya keyboard se button pe. submit form bhejne se pehle. keydown ek key pe. input field badalne pe. Aap signal khud bhi bana sakte ho, lekin shuruat mein browser ke signals kaafi hain. Har signal ka type string hai. "click" aur "Click" alag hain, kyunki naam case-sensitive hai. Sample type ko lowercase rakhti hai. Target woh element hai jispe user ne click kiya, uska parent nahi, jab tak bubble na pahunche.

Event object aur details deta hai: target, currentTarget, aur kabhi key. currentTarget woh node hai jiska listener ab chal raha hai. Bubble mein target child reh sakta hai aur currentTarget parent. Model mein targetId hamesha shuru wala node hai aur here abhi wala node hai. Sample Listen.js mein dono order hain, kyunki listener button pe hai. Output click aur order hai. Yeh do fields yaad rakho. Baaki fields, jaise clientX, baad mein.

### 1.2 Default action

:::steps
title: Default action
subtitle: Jaise Zomato aur Default action
nodes: Browser | prevent | Form
captions: also runs | stop default | submit
pill: ok | focus
step: 1. Browser also runs | Click ke baad browser apna kaam bhi karta hai. | focus: 0
step: 2. preventDefault | preventDefault woh kaam rokta hai. | focus: 1
step: 3. Form | Submit ka default page reload hai. | focus: 2
:::

Kuch events ka default action hota hai. Link ka click navigate karta hai. Form ka submit page reload ya navigate karta hai. preventDefault() woh default rokta hai, listener ko nahi. Aap phir khud fetch ya validation kar sakte ho. Model mein default action nahi hai, isliye preventDefault ka print nahi. Prose mein yaad rakho: listener chalna aur browser ka default do alag kaam hain. Dono ko ek saath rokne ke liye do calls hain. Sirf preventDefault bubble nahi rokta.

return false purane jQuery mein default rokta tha. addEventListener mein return false ka woh matlab nahi. preventDefault likho. Event listener ko async mat samjho abhi. Woh usi turn mein chalti hai jab signal aata hai. Lambi calculation listener ko slow bana deti hai aur page atak sakta hai. Chhota kaam listener mein, lamba kaam baad mein. Sample sirf do console.log karti hai. Woh turant khatam hoti hai.

## 2. Listener

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato jaisa order button click signal sun sakta hai. Yeh Zomato ka private handler nahi hai, sirf seekhne ka example hai.
en: An order button like Zomato can listen for a click signal. This is a teaching example, not a private handler from Zomato.
:::

:::steps
title: Listener
subtitle: Jaise Zomato ek handler dikhaye
nodes: on | List | emit
captions: register | store | run
pill: ok | focus
step: 1. Register | on ya addEventListener function rakhta hai. | focus: 0
step: 2. List | Kai listeners ek type pe ho sakte hain. | focus: 1
step: 3. Run | emit ya browser unhe call karta hai. | focus: 2
:::

### 2.1 addEventListener

:::steps
title: addEventListener
subtitle: Jaise Zomato aur addEventListener
nodes: on | List | emit
captions: register | store | run
pill: ok | focus
step: 1. Register | on ya addEventListener function rakhta hai. | focus: 0
step: 2. List | Kai listeners ek type pe ho sakte hain. | focus: 1
step: 3. Run | emit ya browser unhe call karta hai. | focus: 2
:::

Asli call button.addEventListener("click", fn) hai. fn ko aap arrow ya function se likh sakte ho. Model mein on(node, type, fn) listeners array mein { type, fn } push karta hai. Yeh addEventListener ka chhota hisaab hai. removeEventListener wahi function reference maangta hai. Anonymous arrow ko hata nahi sakte kyunki reference gayab hai. Agar hataana hai, function ko const mein rakho. Sample hataati nahi. Ek listener kaafi hai. Kai listeners hon to woh registration order mein chalte hain.

Purana onclick = fn ek hi function rakhta hai aur purana hata deta hai. addEventListener jodta hai. Nayi code mein onclick property mat likho. HTML attribute onclick bhi mat likho. Woh HTML aur JS ko mix karta hai aur quoting mushkil hoti hai. Script mein listener lagao. Model ka on yahi discipline dikhata hai: alag function, alag list. Sample emit ke baad hi print hota hai. on se pehle emit karoge to kuch print nahi hoga. Order: pehle suno, phir signal.

Yeh concept-model hai. Listener list mein rakha hai aur emit click pe type aur id print karta hai. Browser yahan nahi hai.

```js Listen.js run
// concept-model: store a listener and emit a click on a plain object
const button = { id: "order", listeners: [] };
function on(node, type, fn) {
  node.listeners.push({ type, fn });
}
function emit(node, type) {
  for (const row of node.listeners) {
    if (row.type === type) row.fn({ type, targetId: node.id });
  }
}
on(button, "click", (event) => {
  console.log(event.type);
  console.log(event.targetId);
});
emit(button, "click");
```

**Expected output**

```output
click
order
```

### 2.2 Event object

:::steps
title: Event object
subtitle: Jaise Zomato aur Event object
nodes: type | target | here
captions: click | start | now
pill: ok | focus
step: 1. type | Signal ka naam. | focus: 0
step: 2. target | Jahan signal shuru hua. | focus: 1
step: 3. here | Jiska listener ab chal raha hai. | focus: 2
:::

Listener ko pehla argument event object milta hai. Aap use event ya e rakh sakte ho. e chhota hai aur padhne mein kam hai. event rakho. Model { type, targetId } banata hai. Asli object mein target node hai, id string nahi. Aap event.target.id padh sakte ho. Model seedha targetId print karta hai taaki output chhota ho. Listen.js click aur order print karti hai. Agar aap type galat likho, "Click", to koi listener match nahi karega aur output khali hoga. Naam exact rakho.

event.target aur event.currentTarget ko mix mat karo. Button ke andar span ho aur click span pe ho, to target span ho sakta hai aur currentTarget button, agar listener button pe hai. Isliye button.dataset ya closest se button dhoondo, target.tagName pe andha bharosa mat karo. Model mein child alag object hai aur parent alag. Bubble file here print karti hai, jo currentTarget ka model hai. targetId hamesha buy rahega us file mein, kyunki emit child pe hai. Sample here print karti hai taaki chain dikhe.

## 3. Bubbling

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato jaisa order button click signal sun sakta hai. Yeh Zomato ka private handler nahi hai, sirf seekhne ka example hai.
en: An order button like Zomato can listen for a click signal. This is a teaching example, not a private handler from Zomato.
:::

:::steps
title: Bubbling
subtitle: Jaise Zomato ek card ke andar ka button dikhaye
nodes: Child | Parent | Stop
captions: buy | card | optional
pill: ok | focus
step: 1. Child first | Pehle target ka listener. | focus: 0
step: 2. Parent next | Phir parent ka listener. | focus: 1
step: 3. Stop | stopPropagation chain rokta hai. | focus: 2
:::

### 3.1 Upar ki chain

:::steps
title: Upar ki chain
subtitle: Jaise Zomato aur Upar ki chain
nodes: Child | Parent | Stop
captions: buy | card | optional
pill: ok | focus
step: 1. Child first | Pehle target ka listener. | focus: 0
step: 2. Parent next | Phir parent ka listener. | focus: 1
step: 3. Stop | stopPropagation chain rokta hai. | focus: 2
:::

Bubble.js child pe click emit karti hai. Child ka listener buy print karta hai. Phir loop parent pe jata hai aur card print hota hai. Output buy phir card. Asli DOM mein yahi order hai: target phase ke baad bubble ancestors tak. Beech ka koi listener na ho to woh node skip hai, chain nahi tut-ti. Model while current parent tak chalti hai. parent undefined ho to loop rukta hai. Card ka parent nahi hai, isliye do lines. Teesra wrapper hota to teesri line hoti.

stopPropagation() baaki ancestors ko nahi sunne deta. Ise tab use karo jab parent ka listener galat kaam kare, jaise card ka click aur button ka click dono chal jayein. Zyadatar aap parent pe ek listener rakhte ho aur target se button pehchante ho. Yeh delegation hai. Kai buttons ke liye ek listener. Model mein parent ka listener event.targetId padh sakta hai. Sample alag listeners rakhti hai taaki order dikhe. Delegation assignment mein try kar sakte ho: sirf parent pe on, aur targetId print.

Yeh concept-model bubbling hai. Child pe emit parent tak jaata hai. Pehle buy, phir card.

```js Bubble.js run
// concept-model: a child event also notifies the parent in this list
const parent = { id: "card", listeners: [] };
const child = { id: "buy", parent, listeners: [] };
function on(node, type, fn) {
  node.listeners.push({ type, fn });
}
function emit(node, type) {
  let current = node;
  while (current) {
    for (const row of current.listeners) {
      if (row.type === type) row.fn({ type, targetId: node.id, here: current.id });
    }
    current = current.parent;
  }
}
on(child, "click", (event) => console.log(event.here));
on(parent, "click", (event) => console.log(event.here));
emit(child, "click");
```

**Expected output**

```output
buy
card
```

### 3.2 Delegation

:::steps
title: Delegation
subtitle: Jaise Zomato aur Delegation
nodes: Parent | Target | One
captions: listens | says who | handler
pill: ok | focus
step: 1. Parent listens | Ek listener parent pe. | focus: 0
step: 2. Target says who | target batata hai kaun sa child. | focus: 1
step: 3. One handler | Naye buttons ko alag se register nahi karna. | focus: 2
:::

Agar list mein sau buttons hon, sau listeners mehenge aur naye button pe bhool bhi jaate hain. Parent ul pe ek click listener rakho. event.target.closest("button") se button nikalo. closest DOM chapter ka upar walk hai. Model mein targetId seedha hai. Delegation tab toot-ti hai jab beech mein stopPropagation ho. Inner widget ko parent se alag rakhna ho to stop theek hai. Warna chain ko jeene do. Sample chain ko jeene deti hai aur do prints deti hai.

Capture phase parent se target tak pehle chalti hai. addEventListener ka teesra argument true capture maangta hai. Shuruat mein false, ya argument chhodo, taaki bubble mile. Do phases ek saath confuse karti hain. Interview mein bolo: default bubble hai, target se upar. Capture tab jab aapko target se pehle parent chahiye, jo rare hai. Model sirf bubble hai. Usko capture mat banao jab tak output order ka reason na likho. buy phir card bubble hai. card phir buy capture hota.

## 4. Form aur keyboard

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato jaisa order button click signal sun sakta hai. Yeh Zomato ka private handler nahi hai, sirf seekhne ka example hai.
en: An order button like Zomato can listen for a click signal. This is a teaching example, not a private handler from Zomato.
:::

:::steps
title: Form aur keyboard
subtitle: Jaise Zomato ek submit dikhaye
nodes: submit | prevent | Read
captions: form | no reload | values
pill: ok | focus
step: 1. submit | Form submit event form pe suno, button pe nahi. | focus: 0
step: 2. prevent | preventDefault reload rokta hai. | focus: 1
step: 3. Read | FormData se values padho. | focus: 2
:::

### 4.1 submit event

:::steps
title: submit event
subtitle: Jaise Zomato aur submit event
nodes: submit | prevent | Read
captions: form | no reload | values
pill: ok | focus
step: 1. submit | Form submit event form pe suno, button pe nahi. | focus: 0
step: 2. prevent | preventDefault reload rokta hai. | focus: 1
step: 3. Read | FormData se values padho. | focus: 2
:::

Button ke click se form submit ho sakta hai, lekin Enter se bhi. Isliye listener form ke submit pe rakho, button ke click pe nahi, jab aap bhejna rokna chahte ho. event.preventDefault() reload rokta hai. Phir new FormData(form) se fields padho. Yeh forms chapter ke name attribute se judta hai. Bina name ke field FormData mein nahi aati. Model mein form nahi hai. Prose mein yahi rule hai. Click sample alag hai, woh button action dikhati hai. Dono events ko ek handler mein mat ghuma do.

input event har badlav pe chalta hai. change kabhi blur pe. Search box ke liye input theek hai, lekin har key pe bhari call mat karo. Debounce baad ka pattern hai. Abhi itna: event ka type sahi ho. Sample click hai. Submit alag type hai. Galat type pe listener chup rehta hai. Console mein event.type print karke dekho. Model emit ka type wahi hona chahiye jo on mein tha. Listen.js dono jagah "click" rakhti hai.

### 4.2 Keyboard

:::steps
title: Keyboard
subtitle: Jaise Zomato aur Keyboard
nodes: Tab | Enter | key
captions: focus | activate | name
pill: ok | focus
step: 1. Tab | Tab focus badalta hai, click nahi. | focus: 0
step: 2. Enter | Enter button ko activate karta hai. | focus: 1
step: 3. key | event.key dabayi gayi key ka naam hai. | focus: 2
:::

Button ko click listener milta hai aur keyboard bhi use activate karta hai, kyunki button focusable hai. Div pe click lagaoge to Tab us tak nahi pahunchega. Yeh semantic chapter ka button rule hai. Event chapter usi ko signal se jodta hai. keydown pe event.key "Enter" ya "Escape" hota hai. event.keyCode purana number hai. key use karo. Model keyboard nahi chalata. Agar aap emit(button, "keydown") karo aur listener click pe ho, kuch nahi hoga. Type match zaroori hai.

Focus event alag hai: focus aur blur. Unhe bubble nahi karte. focusin aur focusout bubble karte hain. Parent pe focus sunna ho to focusin. Yeh detail tab jab dropdown ho. Shuruat mein click, submit, aur keydown. Sample do files click dikhati hain: ek node, phir parent chain. Outputs click, order aur buy, card. In chaar words ko order samajh ke yaad rakho. Pehli file target pe hai. Doosri file chain hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: An event is a signal. A listener is the function. | Event signal hai. Listener function hai.
line: Listen first, then emit the signal. | Pehle suno, phir signal.
line: The target is where the signal started. | target wahan hai jahan signal shuru hua.
line: Bubbling goes from the target up to the parents. | Bubble target se parents tak upar jata hai.
line: preventDefault stops the browser default, not the bubble. | preventDefault browser default rokta hai, bubble nahi.
line: One parent listener can cover many buttons. | Ek parent listener kai buttons cover kar sakta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Signal.** Browser kai signals banata hai. click mouse ya keyboard se button pe. submit form bhejne se pehle. keydown ek key pe. input field badalne pe. Aap signal khud bhi bana sakte ho, lekin shuruat mein browser ke signals kaafi hain. Har signal ka type string hai. "click" aur "Click" alag hain, kyunki naam case-sensitive hai. Sample type ko lowercase rakhti hai. Target woh element hai jispe user ne click kiya, uska parent nahi, jab tak bubble na pahunche.
- **2. Listener.** Asli call button.addEventListener("click", fn) hai. fn ko aap arrow ya function se likh sakte ho. Model mein on(node, type, fn) listeners array mein { type, fn } push karta hai. Yeh addEventListener ka chhota hisaab hai. removeEventListener wahi function reference maangta hai. Anonymous arrow ko hata nahi sakte kyunki reference gayab hai. Agar hataana hai, function ko const mein rakho. Sample hataati nahi. Ek listener kaafi hai. Kai listeners hon to woh registration order mein chalte hain.
- **3. Bubbling.** Bubble.js child pe click emit karti hai. Child ka listener buy print karta hai. Phir loop parent pe jata hai aur card print hota hai. Output buy phir card. Asli DOM mein yahi order hai: target phase ke baad bubble ancestors tak. Beech ka koi listener na ho to woh node skip hai, chain nahi tut-ti. Model while current parent tak chalti hai. parent undefined ho to loop rukta hai. Card ka parent nahi hai, isliye do lines. Teesra wrapper hota to teesri line hoti.
- **4. Form aur keyboard.** Button ke click se form submit ho sakta hai, lekin Enter se bhi. Isliye listener form ke submit pe rakho, button ke click pe nahi, jab aap bhejna rokna chahte ho. event.preventDefault() reload rokta hai. Phir new FormData(form) se fields padho. Yeh forms chapter ke name attribute se judta hai. Bina name ke field FormData mein nahi aati. Model mein form nahi hai. Prose mein yahi rule hai. Click sample alag hai, woh button action dikhati hai. Dono events ko ek handler mein mat ghuma do.

## Practice Questions

1. Listener signal se pehle kyun lagta hai?

:::answer
**Jawab:** emit se pehle on na ho to koi function nahi chalti. Output khali rehta hai.

1. addEventListener jodta hai, replace nahi.
2. onclick purana hata deta hai.
3. Sample click aur order print karti hai.

**Edges:** Anonymous function ko remove karna mushkil hai.
:::

2. target aur currentTarget mein farak kya hai?

:::answer
**Jawab:** target jahan signal shuru hua. currentTarget jiska listener ab chal raha hai.

1. Model mein targetId aur here hain.
2. Bubble file here print karti hai.
3. Span ke click pe target span ho sakta hai.

**Edges:** closest se asli button dhoondo.
:::

3. Bubble.js ka output order kyun buy phir card hai?

:::answer
**Jawab:** Pehle target, phir parent. Yahi bubble hai.

1. emit child pe hai.
2. while parent tak chalti hai.
3. Capture ulta hota.

**Edges:** Beech ka node bina listener ke chain nahi todta.
:::

4. preventDefault bubble kyun nahi rokta?

:::answer
**Jawab:** Woh sirf browser ka default action rokta hai, jaise form reload. Chain stopPropagation se rukti hai.

1. Link ka default navigate hai.
2. return false addEventListener mein kaafi nahi.
3. Model mein default action nahi hai.

**Edges:** Delegation toot sakti hai agar beech mein stop ho.
:::

5. Sau buttons pe sau listeners kyun nahi?

:::answer
**Jawab:** Parent pe ek listener rakho aur target se button pehchano. Yeh delegation hai.

1. Naya button bhoolna easy hai.
2. closest("button") upar walk hai.
3. Sample alag listeners se order dikhati hai.

**Edges:** stopPropagation delegation ko rok sakta hai.
:::

6. Form ka listener button ke click pe kyun nahi?

:::answer
**Jawab:** Enter se bhi submit hota hai. Listener form ke submit pe hona chahiye.

1. preventDefault reload rokta hai.
2. FormData name wali fields padhti hai.
3. click aur submit alag types hain.

**Edges:** Galat type pe listener chup rehta hai.
:::

## Assignment

Listen.js chalao aur click, order match karo. Phir on se pehle emit karke khali output dekho aur order theek karo. Bubble.js chalao aur buy, card match karo. Parent listener hatao aur sirf buy aana chahiye. Phir sirf parent pe listener rakho aur targetId print karo, jo buy hona chahiye. Note mein likho ki addEventListener, target, currentTarget, aur stopPropagation in model pieces ke asli naam hain. document mat likhna.

## Q&A

:::qa
Event aur listener mein farak kya hai?
---
Event signal hai, jaise click. Listener function hai jo us signal pe chalti hai. addEventListener function ko type se jodta hai. Model mein on wahi kaam karta hai.

Emit ya browser listeners ko call karta hai. Pehle register, phir signal. Type ka spelling exact hona chahiye. Sample click aur order print karti hai.
:::

:::qa
Bubbling kis order mein chalti hai?
---
Target pehle, phir ancestors upar ki taraf. Bubble.js buy phir card print karti hai. Beech ka node bina listener ke chain nahi todta.

Capture ulta hai aur default nahi hai. stopPropagation baaki ancestors ko rokta hai. preventDefault sirf browser default rokta hai.
:::

:::qa
currentTarget target se alag kab hota hai?
---
Jab listener parent pe ho aur click child ya span pe ho. target shuru wala node hai. currentTarget jiska listener chal raha hai.

Model mein here currentTarget hai aur targetId shuru wala id. Button ke andar span ho to closest se button lo. tagName pe mat ruko.
:::

:::qa
Delegation kya bachati hai?
---
Sau buttons pe sau listeners ki jagah parent pe ek. Naya button apne aap cover ho jata hai. Target se pehchan hoti hai.

stopPropagation beech mein ho to parent nahi sunta. Sample alag listeners rakhti hai taaki buy phir card dikhe. Delegation assignment ka variant hai.
:::

:::qa
onclick kyun nahi likhte?
---
onclick property ek hi function rakhti hai aur purana hata deti hai. HTML attribute HTML aur JS mix karta hai. addEventListener jodta hai.

Hataane ke liye wahi function reference chahiye. Anonymous arrow remove nahi hoti. const mein rakho agar hataana ho.
:::

:::qa
Keyboard button tak kaise pahunchta hai?
---
Button focusable hai. Tab us tak jata hai aur Enter activate karta hai. Div pe click Tab se nahi milta. keydown pe event.key padho, keyCode nahi.

focus aur blur bubble nahi karte. focusin karta hai. Sample keyboard nahi chalti. Type match na ho to emit chup rehta hai.
:::

