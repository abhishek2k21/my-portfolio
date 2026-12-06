---
title: "Semantics and ARIA"
slug: semantics-and-aria
section: browser-a11y
code: js
description: "Pehle native button, phir ARIA. Role keyboard nahi laata. Error assertive hota hai, status polite, sajaawat off. Landmarks aur headings outline hain. Label placeholder nahi hai. Galat role asli control se bura ho sakta hai."
tags: [aria, semantics, live-region, landmark]
---

## Introduction

Semantics woh idea hai jiska naam pehle lena chahiye. Semantics ka matlab element khud bataye ki woh kya hai. Button button hai. ARIA extra information hai accessibility tree ke liye jab native HTML kaafi na ho. Paytm pay control native:button, role wale div ke liye aria:button, aur khali div ke liye rejected print karta hai. Error assertive hai, shaant status polite hai, aur sajaawat off hai. Role keyboard behaviour nahi jodta. Ek main landmark aur asli heading outline use karo. Amount field se label jodo. Placeholder ko naam mat banao. Bolte waqt native HTML ko ARIA se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Pay ek div hai jisme role button hai aur keyboard nahi, aur har balance tick assertive hai. Role ne keys nahi jodi, aur assertive speech rukti nahi. Native button use karo. Errors assertive rakho aur ordinary updates polite. Paytm ko asli button se pay karna chahiye aur har balance change pe nahi chillana chahiye. Main pehle native controls use karta hoon. ARIA gap bharta hai, aur live regions tab tak shaant rehti hain jab tak error na ho.

## 1. Pehle HTML

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. In this lesson, it handles a pay button kept native, and a payment error made assertive. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Pehle HTML
subtitle: Jaise Paytm native button aria se pehle kyun hai dikhaye
nodes: Native | Role | None
captions: button | aria | reject
pill: ok | focus
step: 1. Native | Button native hai. | focus: 0
step: 2. Role | Role wala div aria hai. | focus: 1
step: 3. None | Khali div rejected hai. | focus: 2
:::

### 1.1 Teen results

:::steps
title: Teen results
subtitle: Jaise Paytm aur Teen results
nodes: Native | Role | None
captions: button | aria | reject
pill: ok | focus
step: 1. Native | Button native hai. | focus: 0
step: 2. Role | Role wala div aria hai. | focus: 1
step: 3. None | Khali div rejected hai. | focus: 2
:::

Native first woh idea hai jiska naam pehle lena chahiye. Woh HTML element use karo jiske paas role aur keys pehle se hon. ARIA tabhi jodo jab woh element ho hi na. Paytm native:button, aria:button, aur rejected print karta hai. aria:button ko Enter, Space, aur visible focus ring ab bhi tumhe likhni hai. Galat role bina role se bura hai, kyunki woh tree se jhooth bolta hai. Bolte waqt native button ko div pe role se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Pay control role button wala div hai aur sirf click handler hai. Role ne button ka waada kiya jise keyboard use nahi kar sakta. Use button element se badlo. Paytm Pay native button hona chahiye. Main role se pehle button element leta hoon.

Yeh file plain Node hai. Asli button native hai. Role wala div aria hai. Bina role ka div rejected hai. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js NativeOrAria.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function control(tag, aria) {
  if (tag === "button") return "native:button";
  if (tag === "div" && aria === "button") return "aria:button";
  if (tag === "div") return "rejected";
  return "rejected";
}
console.log(control("button", ""));
console.log(control("div", "button"));
console.log(control("div", ""));
```

**Expected output**

```output
native:button
aria:button
rejected
```

### 1.2 Headings

:::steps
title: Headings
subtitle: Jaise Paytm aur Headings
nodes: One | Next | Size
captions: h1 | h2 | css
pill: ok | focus
step: 1. One | Page ka ek h1 hota hai. | focus: 0
step: 2. Next | Agla level h2 hai. | focus: 1
step: 3. Size | Size CSS se aati hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam An outline hai. Headings outline banate hain: ek h1, phir h2, phir h3. Font size ke liye level skip mat karo. Paytm page title ke liye h1 aur Payment method ke liye h2 use kar sakti hai. Bold div heading nahi hai, chahe bada dikhe. Do h1 compete karte hain. Ek chuno. Bolte waqt heading ko bold div se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Amount h4 hai kyunki designer ko chhota chahiye tha, aur h2 hai hi nahi. Outline ne levels skip kar diye. Agla level use karo aur size CSS mein rakho. Paytm section ko h1 se h4 nahi koodna chahiye. Headings levels follow karte hain. Size CSS hai.

## 2. Live regions

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. In this lesson, it handles a pay button kept native, and a payment error made assertive. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Live regions
subtitle: Jaise Paytm error aur status alag kyun bolte hain dikhaye
nodes: Error | Status | Quiet
captions: now | wait | off
pill: ok | focus
step: 1. Error | Error assertive hai. | focus: 0
step: 2. Status | Status polite hai. | focus: 1
step: 3. Quiet | Sajaawat off hai. | focus: 2
:::

### 2.1 Teen modes

:::steps
title: Teen modes
subtitle: Jaise Paytm aur Teen modes
nodes: Error | Status | Quiet
captions: now | wait | off
pill: ok | focus
step: 1. Error | Error assertive hai. | focus: 0
step: 2. Status | Status polite hai. | focus: 1
step: 3. Quiet | Sajaawat off hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki A live region kya hai. Live region change announce karti hai. Assertive beech mein bolta hai. Polite intezar karta hai. Off ka matlab announce mat karo. Paytm assertive, polite, aur off print karta hai. Payment failure assertive hai. Balance refresh polite hai. Decorative icon off hai. Timer pe update hone wale region pe assertive mat lagao. Bolte waqt assertive ko polite se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Har rupee change assertive hai, isliye page khud par bolta rehta hai. Ordinary updates ne interrupting mode use kiya. Assertive errors ke liye rakho. Status ke liye polite use karo. Paytm ko har balance tick pe nahi chillana chahiye. Errors beech mein bolte hain. Status intezar karta hai. Sajaawat chup rehti hai.

Yeh file plain Node hai. Error assertive hai. Status polite hai. Sajaawat off hai. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js LiveMode.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function live(kind) {
  if (kind === "error") return "assertive";
  if (kind === "status") return "polite";
  if (kind === "decor") return "off";
  return "rejected";
}
console.log(live("error"));
console.log(live("status"));
console.log(live("decor"));
```

**Expected output**

```output
assertive
polite
off
```

### 2.2 Form

:::steps
title: Form
subtitle: Jaise Paytm aur Form
nodes: Label | Error | Place
captions: stay | text | hint
pill: ok | focus
step: 1. Label | Label likhte waqt rehta hai. | focus: 0
step: 2. Error | Error text field se juda hai. | focus: 1
step: 3. Place | Placeholder sirf hint hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition A labeled field hai. Visible label ko input se jodo. Error text us field pe rakho. Placeholder gayab ho jaata hai aur naam nahi hai. Paytm Amount ko pehle digit ke baad bhi label rakhna chahiye. Error announce karo, aur laal border pe bharosa mat karo. Do fields ko do labels chahiye. Bolte waqt label ko placeholder se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Sirf placeholder Amount hint hai, isliye user type karte hi woh gayab ho jaata hai. Naam usi waqt chala gaya jab zaroorat thi. Label rakho aur placeholder ko sirf example ki tarah use karo. Paytm amount field ko Amount kehte rehna chahiye. Label rehta hai. Error field pe text hai.

## 3. Landmarks

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. In this lesson, it handles a pay button kept native, and a payment error made assertive. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Landmarks
subtitle: Jaise Paytm main aur nav page ko kaise baantte hain dikhaye
nodes: Main | Nav | Few
captions: one | links | only
pill: ok | focus
step: 1. Main | Ek main hota hai. | focus: 0
step: 2. Nav | Nav links ka group hai. | focus: 1
step: 3. Few | Sirf zaroori landmarks rakho. | focus: 2
:::

### 3.1 Parts

:::steps
title: Parts
subtitle: Jaise Paytm aur Parts
nodes: Main | Nav | Few
captions: one | links | only
pill: ok | focus
step: 1. Main | Ek main hota hai. | focus: 0
step: 2. Nav | Nav links ka group hai. | focus: 1
step: 3. Few | Sirf zaroori landmarks rakho. | focus: 2
:::

Landmarks woh idea hai jiska naam pehle lena chahiye. Landmarks page ke bade hisson ka naam hain taaki reader kood sake. Ek main, nav agar links hon, aur form agar payment form ho. Paytm pay form ko main kaam aur footer links ko nav mark kar sakta hai. Har card ko landmark mat banao. Bahut jumps shor hain. Agar do nav hon to unka naam rakho, jaise primary aur footer. Bolte waqt main ko har card se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Page pe teen main elements hain, har card pe ek. Jump list mein kaam ki ek jagah nahi rahi. Payment ke around ek hi main rakho. Paytm ka ek main hona chahiye, har offer card pe nahi. Ek main kaam rakhta hai. Main har card ko landmark nahi banata.

### 3.2 Last choice

:::steps
title: Last choice
subtitle: Jaise Paytm aur Last choice
nodes: Find | Gap | Keys
captions: html | aria | write
pill: ok | focus
step: 1. Find | Pehle native element dhoondo. | focus: 0
step: 2. Gap | ARIA sirf gap bharta hai. | focus: 1
step: 3. Keys | Role ke saath keys likho. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam ARIA last hai. ARIA us div ko theek nahi karta jo button hona chahiye tha. Use tab use karo jab aap woh banao jo HTML mein hai hi nahi, aur phir keyboard likho. Paytm custom keypad ko arrow keys chahiye agar woh asli buttons na ho. Blog se role copy karna bina keys ke hi toote widgets banata hai. Agar sure na ho, ruko aur native element use karo. Bolte waqt gap ko decoration se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. role application poori page pe lag jaata hai taaki author har key control kare. Woh role browser ki normal reading hata deta hai. Payment page pe woh role mat lagao. Paytm ko browser ko form padhne dena chahiye. ARIA chhota patch hai. Yeh poori page pe layer nahi hai.

## 4. Kaise bolein

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. In this lesson, it handles a pay button kept native, and a payment error made assertive. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Kaise bolein
subtitle: Jaise Paytm native aur live region ko kaise bolein dikhaye
nodes: First | Live | Outline
captions: html | quiet | one
pill: ok | focus
step: 1. First | Pehle native element kaho. | focus: 0
step: 2. Live | Error assertive hai, status polite. | focus: 1
step: 3. Outline | Ek main aur sahi headings kaho. | focus: 2
:::

### 4.1 Teen points

:::steps
title: Teen points
subtitle: Jaise Paytm aur Teen points
nodes: First | Live | Outline
captions: html | quiet | one
pill: ok | focus
step: 1. First | Pehle native element kaho. | focus: 0
step: 2. Live | Error assertive hai, status polite. | focus: 1
step: 3. Outline | Ek main aur sahi headings kaho. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. Native HTML prefer karo, live mode chuno, aur outline ka naam lo. Paytm ki do files native versus aria aur teen live modes dikhati hain. Agar woh amount field poochein to label ka zikr karo. Accessibility score quote mat karo. Bolte waqt native HTML ko score se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Jawab ARIA attributes ginata hai usse pehle ki kahe control button hai. Native element hi jawab tha. Button, label, aur heading se shuru karo. ARIA sirf gap ke liye jodo. Paytm pay button ko role nahi chahiye agar woh button hai. Main pehle HTML element kehta hoon. ARIA sirf bacha hua gap hai.

### 4.2 Model

:::steps
title: Model
subtitle: Jaise Paytm aur Model
nodes: Labels | Reader | Comment
captions: mode | real | node
pill: ok | focus
step: 1. Labels | Model control aur live mode print karta hai. | focus: 0
step: 2. Reader | Asli reader alag tool hai. | focus: 1
step: 3. Comment | Comment plain Node kehta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The model hai. Files native versus aria aur assertive versus polite label karti hain. Yeh bolti nahi. NativeOrAria.js aur LiveMode.js Paytm lesson hain. aria:button warning label hai, recommendation nahi. App mein button use karo aur message pe live mode set karo. Bolte waqt label ko speech se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. assertive ko Paytm ki production setting bata diya jaata hai har update ke liye. Yeh sirf errors ka lesson label hai. Kaho errors beech mein bolte hain aur status intezar karta hai. Paytm pay button aur payment error ki picture hai. Prints semantics ke lesson labels hain, live reader nahi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: I use a native button before I add a role. | Role keyboard apne aap nahi laata.
line: An error is assertive. A status is polite. Decoration is off. | Har tick pe assertive shor hota hai.
line: One main landmark holds the task. | Har card landmark nahi hota.
line: Headings follow levels. Size comes from CSS. | Bold div heading nahi hota.
line: The label stays on the field. A placeholder is not the name. | Laal border akela error nahi hota.
line: ARIA fills a gap. It is not a layer on the whole page. | Galat role tree se jhooth bolta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Pehle HTML.** Native first woh idea hai jiska naam pehle lena chahiye. Woh HTML element use karo jiske paas role aur keys pehle se hon. ARIA tabhi jodo jab woh element ho hi na. Paytm native:button, aria:button, aur rejected print karta hai. aria:button ko Enter, Space, aur visible focus ring ab bhi tumhe likhni hai. Galat role bina role se bura hai, kyunki woh tree se jhooth bolta hai. Bolte waqt native button ko div pe role se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Live regions.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki A live region kya hai. Live region change announce karti hai. Assertive beech mein bolta hai. Polite intezar karta hai. Off ka matlab announce mat karo. Paytm assertive, polite, aur off print karta hai. Payment failure assertive hai. Balance refresh polite hai. Decorative icon off hai. Timer pe update hone wale region pe assertive mat lagao. Bolte waqt assertive ko polite se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Landmarks.** Landmarks woh idea hai jiska naam pehle lena chahiye. Landmarks page ke bade hisson ka naam hain taaki reader kood sake. Ek main, nav agar links hon, aur form agar payment form ho. Paytm pay form ko main kaam aur footer links ko nav mark kar sakta hai. Har card ko landmark mat banao. Bahut jumps shor hain. Agar do nav hon to unka naam rakho, jaise primary aur footer. Bolte waqt main ko har card se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. Native HTML prefer karo, live mode chuno, aur outline ka naam lo. Paytm ki do files native versus aria aur teen live modes dikhati hain. Agar woh amount field poochein to label ka zikr karo. Accessibility score quote mat karo. Bolte waqt native HTML ko score se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Native button aur aria button mein farak kya hai?

:::answer
**Jawab:** Native button role aur keyboard khud laata hai. Div pe role lagana adhoora reh sakta hai. Bina role ka div rejected hai.

1. button native:button hai.
2. div role button aria:button hai.
3. khali div rejected hai.

**Edges:** ARIA role keyboard add nahi karta.
:::

2. Live region kab assertive hoti hai?

:::answer
**Jawab:** Error assertive hai kyunki turant sunna zaroori hai. Status polite hai taaki beech ki baat na kate. Sajaawat off hai.

1. error assertive hai.
2. status polite hai.
3. decor off hai.

**Edges:** Har update assertive ho to reader chillata rehta hai.
:::

3. Landmark kya kaam karta hai?

:::answer
**Jawab:** Landmark page ke hisse ka naam hai, jaise main, nav, ya form. Reader unke beech kood sakta hai.

1. Ek hi main hona chahiye.
2. Nav links ka group hai.
3. Do main landmarks confusion hain.

**Edges:** Har div ko landmark mat banao.
:::

4. Heading order kyun matter karta hai?

:::answer
**Jawab:** Headings outline hain. h1 se h2, phir h3. Size ke liye level skip karna outline todta hai.

1. Page ka ek h1 hota hai.
2. Section h2 hota hai.
3. CSS se size badlo, level se nahi.

**Edges:** Bold div heading nahi hota.
:::

5. Form field ka naam kaise judta hai?

:::answer
**Jawab:** Label field se juda rehta hai jab user likhta hai. Placeholder gayab ho jaata hai. Error usi field se juda text hai.

1. Label visible rehta hai.
2. Error text field ke paas hota hai.
3. Sirf laal border kaafi nahi.

**Edges:** Do fields ek hi label share na karein.
:::

6. ARIA kab last choice hai?

:::answer
**Jawab:** Agar button ya link kaam kare to ARIA mat lagao. ARIA tab hai jab native element na ho, aur tab keyboard bhi tum likho.

1. Pehle native control dhoondo.
2. Role tabhi lagao jab element na ho.
3. Role ke saath keys likho.

**Edges:** Galat role asli button se bura ho sakta hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. button, role wala div, aur khali div ke labels print karo. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Paytm ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Pehle native control kyun chunte ho?
---
Seedha jawab yeh hai. Native button role aur keyboard khud laata hai. Div pe role lagana adhoora reh sakta hai. Bina role ka div rejected hai. button native:button hai. Paytm jaisa chhota scene yeh point pakad leta hai. div role button aria:button hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. ARIA role keyboard add nahi karta. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. khali div rejected hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab HTML element kaam kare, use use karo.
:::

:::qa
Har status ko assertive kyun nahi banate?
---
Seedha jawab yeh hai. Error assertive hai kyunki turant sunna zaroori hai. Status polite hai taaki beech ki baat na kate. Sajaawat off hai. error assertive hai. Paytm jaisa chhota scene yeh point pakad leta hai. status polite hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Har update assertive ho to reader chillata rehta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. decor off hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab payment fail ho, assertive use karo. Balance change polite rakho.
:::

:::qa
Main aur nav alag kyun hain?
---
Seedha jawab yeh hai. Landmark page ke hisse ka naam hai, jaise main, nav, ya form. Reader unke beech kood sakta hai. Ek hi main hona chahiye. Paytm jaisa chhota scene yeh point pakad leta hai. Nav links ka group hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Har div ko landmark mat banao. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Do main landmarks confusion hain. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab page lamba ho, main aur nav rakho.
:::

:::qa
Style ke liye h1 skip kyun nahi karte?
---
Seedha jawab yeh hai. Headings outline hain. h1 se h2, phir h3. Size ke liye level skip karna outline todta hai. Page ka ek h1 hota hai. Paytm jaisa chhota scene yeh point pakad leta hai. Section h2 hota hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Bold div heading nahi hota. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. CSS se size badlo, level se nahi. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab title ho, heading element use karo.
:::

:::qa
Placeholder label kyun nahi hai?
---
Seedha jawab yeh hai. Label field se juda rehta hai jab user likhta hai. Placeholder gayab ho jaata hai. Error usi field se juda text hai. Label visible rehta hai. Paytm jaisa chhota scene yeh point pakad leta hai. Error text field ke paas hota hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Do fields ek hi label share na karein. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Sirf laal border kaafi nahi. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab amount input ho, label Amount rakho.
:::

:::qa
Pehle HTML phir ARIA kyun?
---
Seedha jawab yeh hai. Agar button ya link kaam kare to ARIA mat lagao. ARIA tab hai jab native element na ho, aur tab keyboard bhi tum likho. Pehle native control dhoondo. Paytm jaisa chhota scene yeh point pakad leta hai. Role tabhi lagao jab element na ho. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Galat role asli button se bura ho sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Role ke saath keys likho. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab shaq ho, native element rakho.
:::

