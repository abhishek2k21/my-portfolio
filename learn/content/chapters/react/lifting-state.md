---
title: "Lifting state"
slug: lifting-state
section: react
code: js
description: "Shared value parent ke state mein rehti hai. Child value aur setter props se leta hai. Jo calculate ho sake use dobara state mat banao."
tags: [react, lifting-state, props, shared]
---

## Introduction

Lifting state ka matlab hai `useState` call ko upar us sabse nazdeek parent component mein le jana jise woh value ek se zyada children ke saath share karni ho. Uber trip flow mein `pickup` parent mein `"Home"` se `"Airport"` par update hota hai, aur child label wahi value padhta hai jo parent ke paas hoti hai. Agar ek edit ke baad do sibling components alag-alag pickup dikhayein, to dono apni alag state rakh rahe hain. Child memory ka maalik nahi hota—woh value aur setter dono props ke roop mein parent se leta hai.

Har widget mein `pickup` ko alag se `useState` mein copy mat karo, warna map aur booking form alag-alag value dikhane lagenge. Do alag `useState` calls do alag memories banate hain; shared parent mein ek hi `pickup` rakho aur value tatha setter neeche pass karo.

## 1. Parent yaad rakhe

### 1.1 Ek variable

Parent mein ek single variable hi source of truth hota hai: children doosri copy rakhne ki bajaye usi ko padhte hain. Hamara Uber sample ek hi outer variable se `pickup:Home` aur phir `pickup:Airport` print karta hai. Agar child ke andar `pickup` ka apna `useState` dikhe, to samjho state lift nahi hui hai. Asli React mein `setState` call karne par parent dubara render hota hai taaki har child ko naya prop mile.

Mount par `props.pickup` ko child state mein copy karke baad ke prop updates ignore mat karo. Woh initial copy sirf ek baar chalti hai, isliye parent ka baad ka `"Airport"` update child tak kabhi nahi pahunchta—seedha `props.pickup` render karo.

Yeh file ek concept model hai, asli React ya Next runtime nahi. State parent mein hai, child sirf current pickup padhta hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js LiftPickup.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function screen() {
  let pickup = "Home";
  function setPickup(next) { pickup = next; }
  function label() { return "pickup:" + pickup; }
  const before = label();
  setPickup("Airport");
  const after = label();
  return [before, after];
}
const lines = screen();
console.log(lines[0]);
console.log(lines[1]);
```

**Expected output**

```output
pickup:Home
pickup:Airport
```

### 1.2 Setter prop

Parent `setPickup` ko prop ke roop mein neeche bhejta hai, aur child agli jagah ke saath use call karta hai jabki state variable parent ke paas rehta hai. Rider ke type karne par Uber text field us setter prop ko call karta hai, aur map bilkul wahi `pickup` padhta hai. State lift karna props ki jagah nahi leta—yeh bas tay karta hai ki state ka maalik kaun hai.

Child mein parent ke setter prop ke saath ya uski jagah local `setState` call karne se bacho. Local update sibling components tak kabhi nahi pahunchta—kisi bhi shared field ke liye hamesha parent ka setter prop call karo taaki Uber form aur map dono sync mein rahein.

## 2. Do readers

### 2.1 Same text

Jin do fields ko hamesha ek jaisa dikhna ho unhe ek hi variable padhna chahiye, jise ek single setter update kare. Hamara Uber sample `from:Asha` aur `note:Asha` print karta hai, aur phir ek `setText` call ke baad `from:Ravi`. State sirf tab share karo jab product ke hisaab se dono jagah bilkul ek hi fact dikhana ho.

Rider ka naam aur promo code jaise alag-alag fields ko sirf isliye ek shared state mein mat daalo kyunki dono strings hain. Same data type hone ka matlab same fact hona nahi hai—naam edit karne par promo code mit jayega. State tabhi lift aur share karo jab do jagah bilkul wahi ek fact dikhana ho.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Ek state do fields ko same text deti hai, setter dono ko badalta hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js ShareText.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
let text = "";
function setText(next) { text = next; }
function field(label) { return label + ":" + text; }
setText("Asha");
console.log(field("from"));
console.log(field("note"));
setText("Ravi");
console.log(field("from"));
```

**Expected output**

```output
from:Asha
note:Asha
from:Ravi
```

### 2.2 Derived text

Agar koi label sirf `"pickup:"` plus current jagah hai, to use doosre `useState` mein store karne ki bajaye seedha render ke dauran compute karo. Hamara Uber `label()` function bina kisi extra state variable ke turant `"pickup:" + pickup` return karta hai. Store kiya hua derived state aasani se stale ho jaata hai—use render ke dauran compute karo jab tak calculation itni heavy na ho ki baad mein memoize karni pade.

Code review mein aise `useEffect` hata do jo har change ke baad `pickup` ko ek alag `label` state mein copy karte hain. Yeh pattern ek sync bug hai jo kabhi bhi ek update miss kar sakta hai—Uber subtitle ko effect se sync karne ki bajaye seedha render ke dauran compute karo.

## 3. Kitna upar

### 3.1 Nazdeek parent

State ko sirf un children ke sabse nazdeek common parent tak lift karo jinhe uski zaroorat ho; usse upar le jane se faltu re-renders badh jaate hain. Agar sirf map aur form ko `pickup` chahiye, to woh app root ki bajaye Uber trip screen mein rehna chahiye. Ek ya do level neeche props bhejna bilkul normal hai, jabki Context un values ke liye hai jinhe kai door ki branches padhti hain.

Pehle hi din har state ko root `App` component mein mat daal do, warna ek form mein ek keystroke par poora component tree re-render hoga. Local shuru karo, aur sabse nazdeek parent tak tabhi lift karo jab doosre child ko sach mein us value ki zaroorat ho.

### 3.2 Drilling

Prop drilling ka matlab hai kisi prop ko beech ke aise components se guzarna jo khud use use nahi karte, sirf kisi gehre child tak pahunchane ke liye. Uber `setPickup` ko ek layout wrapper se guzar sakta hai jo sirf form ko position karta hai, aur ek-do extra hops bilkul theek hain—thode se explicit props aksar Context se zyada saaf hote hain (Context agle chapter mein hai).

Sirf ek `pickup` ko do siblings ke beech share karne ke liye Context mat lagao jab unka paas wala parent dono ko dekh sakta ho. Context explicit data flow chhupa deta hai—chhote hops ke liye props pass karo, aur Context tab use karo jab kai door ke readers ko wahi value chahiye ho.

## 4. Kaise bolein

### 4.1 Home se Airport

Aap lifting state ko Uber example se saaf samjha sakte ho: `pickup` parent mein rehta hai, form `setPickup` call karta hai, aur map `pickup` padhta hai—ek variable, do views. Jod do ki derived labels store karne ki bajaye render ke dauran compute hote hain, aur state sirf sabse nazdeek common parent tak lift hoti hai.

Seedha yeh mat kaho ki "hum kisi bhi do components ke liye Redux use karte hain." Do sibling children ko sirf ek shared parent chahiye jo value aur setter props neeche bheje—external libraries zaroori nahi hain.

### 4.2 Model

Yeh Node stand-in `pickup` ko outer function variable mein rakhta hai, jabki asli React parent component ke andar `useState` use karta hai—ownership bilkul wahi hai. `LiftPickup.js` aur `ShareText.js` bina browser ke parent-owned state ko model karte hain.

Asli React app mein module-level `let` copy karke yeh expect mat karo ki woh component state ki tarah kaam karega, warna page ki har trip screen ek hi global `pickup` share karegi. Asli `useState` har parent component instance ki state alag rakhta hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: I lift state to the parent that shares it with both children. | Map aur form ek pickup padhte hain.
line: The child calls the setter it received as a prop. | Child apni copy nahi rakhta.
line: I compute a label from pickup instead of storing it. | Doosri state sync tod sakti hai.
line: I lift only as far as the closest parent. | Root pe rakhna har keystroke pe bada render kar sakta hai.
line: A short prop hop is fine. Context is for many distant readers. | Do siblings ke liye context zaroori nahi hota.
line: Two strings are not one fact just because both are text. | Naam aur promo alag rehne chahiye.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Parent yaad rakhe.** Single source woh idea hai jiska naam pehle lena chahiye. Parent ka ek variable source of truth hai. Children use padhte hain. Woh doosri copy nahi rakhte. Uber pickup:Home aur phir pickup:Airport usi function ke variable se print karta hai. Agar child mein pickup ka useState mile, to woh lifted nahi hai. Asli React setState ke baad parent ko dubara render karti hai taaki har child naya prop dekhe. Bolte waqt ek variable ko do copies se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Do readers.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Two readers kya hai. Jo do fields milni chahiye woh ek variable padhein. Setter us variable ko ek baar badalta hai. Uber from:Asha, note:Asha print karta hai, phir ek setText ke baad from:Ravi. Agar note Asha rehta aur from Ravi ban jata, to woh share nahi kar rahe the. Sirf tab share karo jab product kahe ki woh ek hi fact hain. Bolte waqt ek fact ko do labels se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Kitna upar.** Closest parent woh idea hai jiska naam pehle lena chahiye. Sirf un children ke sabse nazdeek parent tak lift karo jinhe value chahiye. Usse upar har update ko chauda kar deta hai. Uber pickup ko trip screen mein rakh sakta hai, poori app mein nahi, agar sirf map aur form ko chahiye. Agar settings page pickup badalne pe re-render ho, to state bahut upar chali gayi. Ek ya do level ke props normal hain. Context us value ke liye hai jise kai door ki branches padhein. Bolte waqt nazdeek parent ko app root se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki The example kya hai. Kaho: pickup parent mein rehta hai, form setPickup call karta hai, aur map pickup padhta hai. Ek variable, do views. Uber ke prints Home phir Airport wahi kahani hain. Jod do ki derived label compute hota hai, store nahi. Agar woh poochein kitna upar, kaho sabse nazdeek parent. Bolte waqt ek variable ko do views se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **5. Edge.** Har child apni copy rakhe to woh sync nahi rehte.

## Practice Questions

1. State lift karna kya hai?

:::answer
**Jawab:** Lift karna matlab state us parent mein rakho jo dono children ko woh value dena chahta hai.

1. Pehle pickup Home hai.
2. Setter Airport kar deta hai.
3. Child naya label padhta hai.

**Edges:** Har child apni copy rakhe to woh sync nahi rehte.
:::

2. Child state kaise badalta hai?

:::answer
**Jawab:** Parent setter ko prop banata hai, child use call karta hai, state parent ke paas rehti hai.

1. Child pickup variable khud nahi rakhta.
2. setPickup parent ka function hai.
3. Dono prints ek hi variable se aati hain.

**Edges:** Child ko poora setState object mat do agar use sirf ek field badalni hai.
:::

3. Do fields ek text kaise share karti hain?

:::answer
**Jawab:** Jab dono ko hamesha same text chahiye, ek state kaafi hai aur setter dono ko update karta hai.

1. from:Asha aur note:Asha ek saath hain.
2. setText Ravi dono ko badalta hai.
3. Alag state tab rakho jab woh alag hon.

**Edges:** Ek setter se do unrelated cheezein jodna galat lift hai.
:::

4. Prop drilling kya hai?

:::answer
**Jawab:** Prop drilling ka matlab hai beech ke components woh props aage bhejein jinhe sirf gehra child use karta hai.

1. Parent state rakhta hai.
2. Beech wala component use nahi padhta.
3. Leaf setter call karta hai.

**Edges:** Bahut gehra drilling context ka signal ho sakta hai.
:::

5. Local state kab rakhein?

:::answer
**Jawab:** Jo value kisi aur ko nahi chahiye use local rakho, lift sirf shared value ke liye hai.

1. Ek dropdown ka khula hona local ho sakta hai.
2. Pickup do widgets mein shared hai.
3. Extra lift parent ko bhari banata hai.

**Edges:** Sab state parent mein rakhna har keystroke pe bada tree render kar sakta hai.
:::

6. Derived value state kyun nahi?

:::answer
**Jawab:** Jo value pickup se calculate ho sake use render mein nikalo, doosri state sync tod sakti hai.

1. Label pickup string se banta hai.
2. Alag label state purani jagah dikha sakti hai.
3. Ek source of truth rakho.

**Edges:** Do setters ek fact ke liye bug ka common roop hain.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek parent variable Home se Airport karo aur dono prints dikhao, phir ek text do labels ko do. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Uber ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
State ko parent mein kyun le jaate hain?
---
Seedha jawab yeh hai. Lift karna matlab state us parent mein rakho jo dono children ko woh value dena chahta hai. Pehle pickup Home hai. Uber jaisa chhota scene yeh point pakad leta hai. Setter Airport kar deta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Har child apni copy rakhe to woh sync nahi rehte. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Child naya label padhta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab do widgets ek pickup dikhayein, state parent mein rakho.
:::

:::qa
Setter prop kyun bhejte hain?
---
Seedha jawab yeh hai. Parent setter ko prop banata hai, child use call karta hai, state parent ke paas rehti hai. Child pickup variable khud nahi rakhta. Uber jaisa chhota scene yeh point pakad leta hai. setPickup parent ka function hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Child ko poora setState object mat do agar use sirf ek field badalni hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Dono prints ek hi variable se aati hain. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab child type kare, parent ka setter call karo.
:::

:::qa
from aur note alag state kyun nahi?
---
Seedha jawab yeh hai. Jab dono ko hamesha same text chahiye, ek state kaafi hai aur setter dono ko update karta hai. from:Asha aur note:Asha ek saath hain. Uber jaisa chhota scene yeh point pakad leta hai. setText Ravi dono ko badalta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Ek setter se do unrelated cheezein jodna galat lift hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Alag state tab rakho jab woh alag hon. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab values sacch mein ek hon, ek state rakho.
:::

:::qa
Beech ke components setter ko aage kyun bhejte hain?
---
Seedha jawab yeh hai. Prop drilling ka matlab hai beech ke components woh props aage bhejein jinhe sirf gehra child use karta hai. Parent state rakhta hai. Uber jaisa chhota scene yeh point pakad leta hai. Beech wala component use nahi padhta. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Bahut gehra drilling context ka signal ho sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Leaf setter call karta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab sirf do level hon, props theek hain.
:::

:::qa
Har input ko parent mein kyun nahi uthate?
---
Seedha jawab yeh hai. Jo value kisi aur ko nahi chahiye use local rakho, lift sirf shared value ke liye hai. Ek dropdown ka khula hona local ho sakta hai. Uber jaisa chhota scene yeh point pakad leta hai. Pickup do widgets mein shared hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Sab state parent mein rakhna har keystroke pe bada tree render kar sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Extra lift parent ko bhari banata hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab sirf yeh component padhe, useState yahin rakho.
:::

:::qa
Full address ko alag state mein kyun na rakhein?
---
Seedha jawab yeh hai. Jo value pickup se calculate ho sake use render mein nikalo, doosri state sync tod sakti hai. Label pickup string se banta hai. Uber jaisa chhota scene yeh point pakad leta hai. Alag label state purani jagah dikha sakti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Do setters ek fact ke liye bug ka common roop hain. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Ek source of truth rakho. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab text sirf pickup ka view ho, use compute karo.
:::

