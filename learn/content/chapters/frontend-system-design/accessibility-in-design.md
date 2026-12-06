---
title: "Accessibility in design"
slug: accessibility-in-design
section: frontend-system-design
code: js
description: "Accessibility tree woh simplified tree hai jo browser DOM se assistive technology ke liye banata hai, role name aur state ke saath. Button ka naam hota hai. Div button nahi hota. Tab hidden ko chhodta hai. Error text colour se alag hota hai. Focus ring rehti hai."
tags: [a11y, focus, label, keyboard]
---

## Introduction

The accessibility tree woh idea hai jiska naam pehle lena chahiye. Accessibility tree woh simplified tree hai jo browser DOM se assistive technology ke liye banata hai. Har node ka role, name, aur state hota hai. IRCTC search button:Search, khaali label ke liye nameless, aur div ke liye rejected print karta hai. Tab order sirf visible controls pe jaata hai. from, hidden, search se from,search banta hai. Error ko text chahiye, sirf red border nahi. Focus ring rehti hai taaki keyboard user position dekh sake. Bolte waqt role ko name se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Search ek div hai jisme click handler hai aur naam nahi. Accessibility tree ko button role ya naam nahi milta, aur keyboard shayad kabhi wahan pahunchta hi nahi. Search naam ka button use karo, fields ke baad tab order mein. IRCTC ko us div ko reject karna chahiye jo Search banne ki koshish kare. Control ka role aur naam hota hai. Click wala div button nahi hai.

## 1. Role aur naam

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a train search given a button name and a top-to-bottom tab order. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Role aur naam
subtitle: Jaise IRCTC search button tree mein kaise aata hai dikhaye
nodes: Name | Empty | Div
captions: Search | none | reject
pill: ok | focus
step: 1. Name | Button ka naam Search hai. | focus: 0
step: 2. Empty | Khaali label nameless hai. | focus: 1
step: 3. Div | Div rejected hai. | focus: 2
:::

### 1.1 Button

:::steps
title: Button
subtitle: Jaise IRCTC aur Button
nodes: Name | Empty | Div
captions: Search | none | reject
pill: ok | focus
step: 1. Name | Button ka naam Search hai. | focus: 0
step: 2. Empty | Khaali label nameless hai. | focus: 1
step: 3. Div | Div rejected hai. | focus: 2
:::

Role and name woh idea hai jiska naam pehle lena chahiye. Role batata hai control kya hai. Naam batata hai woh kya karta hai. Search naam ke button ke paas dono hain. Div ke paas nahi. IRCTC button:Search, nameless, aur rejected print karta hai. Icon button ko bhi naam chahiye, chahe picture obvious lage. State, jaise disabled ya pressed, node ka teesra hissa hai. Bolte waqt role ko name se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Search icon pe text nahi, isliye tree node nameless hai. Picture apne aap naam nahi hoti. Button ko accessible naam do, jaise Search trains. IRCTC icon ko phir bhi Search kehna chahiye. Har control ka role aur naam hota hai. Icon akela naam nahi hai.

Yeh file plain Node hai. Button ka naam Search hai. Khaali label nameless hai. Div button nahi hai isliye rejected. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js ControlName.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function control(kind, label) {
  if (kind === "div") return "rejected";
  if (!label) return "nameless";
  return kind + ":" + label;
}
console.log(control("button", "Search"));
console.log(control("button", ""));
console.log(control("div", "Search"));
```

**Expected output**

```output
button:Search
nameless
rejected
```

### 1.2 Label

:::steps
title: Label
subtitle: Jaise IRCTC aur Label
nodes: Stay | Hint | Pair
captions: visible | gone | unique
pill: ok | focus
step: 1. Stay | Label type karte waqt dikhta hai. | focus: 0
step: 2. Hint | Placeholder likhte hi gayab hota hai. | focus: 1
step: 3. Pair | From aur To alag naam hain. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam A label hai. Label field ka visible naam hai aur user ke type karte waqt rehta hai. Placeholder sirf example hai. IRCTC From aur To ko labels rakhne chahiye jab user station type kar de. Error text ko usi field se jodo, door ke banner se nahi. Do fields ek naam share nahi karte. Bolte waqt label ko placeholder se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Sirf placeholder From hint hai, isliye user type karte hi woh gayab ho jaata hai. Naam usi waqt chala gaya jab user ko check karna tha. Field ke upar label rakho. Placeholder ko sirf example ki tarah use karo. IRCTC station field ko pehle letter ke baad bhi From kehna chahiye. Label rehta hai. Placeholder naam nahi hai.

## 2. Keyboard

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a train search given a button name and a top-to-bottom tab order. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Keyboard
subtitle: Jaise IRCTC tab hidden ko kaise chhodta hai dikhaye
nodes: Skip | None | Path
captions: hidden | empty | fields
pill: ok | focus
step: 1. Skip | Hidden tab se bahar hai. | focus: 0
step: 2. None | Sab hidden empty hai. | focus: 1
step: 3. Path | from,to,search order hai. | focus: 2
:::

### 2.1 Order

:::steps
title: Order
subtitle: Jaise IRCTC aur Order
nodes: Skip | None | Path
captions: hidden | empty | fields
pill: ok | focus
step: 1. Skip | Hidden tab se bahar hai. | focus: 0
step: 2. None | Sab hidden empty hai. | focus: 1
step: 3. Path | from,to,search order hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Tab order kya hai. Tab order visible controls ki sequence hai. Hidden items skip hote hain. Sequence visual upar se neeche se milni chahiye. IRCTC from,search, empty, aur from,to,search print karta hai. Positive tab index se chaalak order mat banao. Source order theek karo. Dialog tab ko tab tak rokega jab tak woh band na ho, phir focus us button pe lautega jisne use khola. Bolte waqt visual order ko tab order se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Search button DOM mein pehle hai aur fields baad mein, isliye tab Search pe jaldi pahunchta hai. Source order visual order se nahi milta tha. Source mein From, phir To, phir Search rakho. IRCTC form ko button se pehle stations se tab karna chahiye. Tab visual order ke saath chalta hai. Hidden controls skip hote hain.

Yeh file plain Node hai. Hidden item tab order mein nahi aata. Sab hidden hon to empty. From to search sequence rehti hai. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js TabOrder.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function tabOrder(items) {
  const visible = items.filter((item) => item !== "hidden");
  if (!visible.length) return "empty";
  return visible.join(",");
}
console.log(tabOrder(["from", "hidden", "search"]));
console.log(tabOrder(["hidden"]));
console.log(tabOrder(["from", "to", "search"]));
```

**Expected output**

```output
from,search
empty
from,to,search
```

### 2.2 Ring

:::steps
title: Ring
subtitle: Jaise IRCTC aur Ring
nodes: See | Contrast | Return
captions: ring | clear | back
pill: ok | focus
step: 1. See | Ring batati hai focus kahan hai. | focus: 0
step: 2. Contrast | Ring background se alag dikhti hai. | focus: 1
step: 3. Return | Dialog band hone pe focus lautti hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The focus ring hai. Focus ring keyboard focus ki visible mark hai. Use hatane se user ki position chhup jaati hai. IRCTC Search pe ring dikhni chahiye jab tab wahan rukhe. Agar custom ring banao, use button ke against contrast chahiye. Dialog band hone ke baad focus us control pe lao jisne use khola. Bolte waqt ring ko mouse se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Stylesheet outline ko none kar deti hai taaki page saaf lage. Keyboard users position ki akeli mark kho dete hain. Visible ring rakho. Style kar sakte ho, hatao mat. IRCTC button ko visual cleanup ke liye ring nahi khoni chahiye. Main focus ring rakhta hoon. Page saaf dikhane ke liye use nahi hatata.

## 3. Errors

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a train search given a button name and a top-to-bottom tab order. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Errors
subtitle: Jaise IRCTC galat station sirf laal se kaise nahi batate dikhaye
nodes: Say | Tie | Colour
captions: what | field | extra
pill: ok | focus
step: 1. Say | Text kehta hai kya galat hai. | focus: 0
step: 2. Tie | Text us field se juda hai. | focus: 1
step: 3. Colour | Colour extra hai, akela nahi. | focus: 2
:::

### 3.1 Text

:::steps
title: Text
subtitle: Jaise IRCTC aur Text
nodes: Say | Tie | Colour
captions: what | field | extra
pill: ok | focus
step: 1. Say | Text kehta hai kya galat hai. | focus: 0
step: 2. Tie | Text us field se juda hai. | focus: 1
step: 3. Colour | Colour extra hai, akela nahi. | focus: 2
:::

An error message woh idea hai jiska naam pehle lena chahiye. Error message field se juda text hai. Colour use support kar sakta hai. Colour akela signal nahi ho sakta. IRCTC ko kehna chahiye station nahi mila, sirf box laal nahi karna. Focus pehli error pe lao ya use announce karo, taaki user khoje nahi. Akela message placeholder mein mat rakho. Bolte waqt text ko colour se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Box laal ho jaata hai aur koi sentence nahi, isliye user ko nahi pata kya theek kare. Colour akela channel tha. Sentence field ke paas likho aur use link karo. IRCTC date error ko kehna chahiye date past mein hai. Errors field se juda text hain. Colour extra hai.

### 3.2 Keyboard pehle

:::steps
title: Keyboard pehle
subtitle: Jaise IRCTC aur Keyboard pehle
nodes: Reach | Press | Leave
captions: tab | enter | esc
pill: ok | focus
step: 1. Reach | Har kaam tab se pahunchta hai. | focus: 0
step: 2. Press | Button Enter se chalta hai. | focus: 1
step: 3. Leave | Dialog se bahar nikalne ka raasta hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Keyboard first hai. Flow aisa design karo ki tab, enter, aur escape use poora karein. Sirf mouse wala path adhoora hai. IRCTC search fields tak tab aur Search pe enter se chalna chahiye. Custom dropdown ko arrow keys chahiye, sirf click nahi. Screen ko done kehne se pehle keyboard se test karo. Bolte waqt keyboard ko mouse se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Date picker sirf click pe khulta hai aur user ko bina escape ke phansa deta hai. Keyboard path nahi tha aur bahar nikalne ka raasta nahi tha. Use keyboard se kholo aur escape se band karo, focus wapas lao. IRCTC date control ko keyboard nahi phansaana chahiye. Flow keyboard se chalta hai, bahar nikalne ke raaste ke saath.

## 4. Kaise bolein

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a train search given a button name and a top-to-bottom tab order. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Kaise bolein
subtitle: Jaise IRCTC tree naam aur tab ko kaise bolein dikhaye
nodes: Tree | Order | Error
captions: node | tab | text
pill: ok | focus
step: 1. Tree | Node ka role name aur state hota hai. | focus: 0
step: 2. Order | Tab visual order follow karta hai. | focus: 1
step: 3. Error | Error text hai, sirf colour nahi. | focus: 2
:::

### 4.1 Teen points

:::steps
title: Teen points
subtitle: Jaise IRCTC aur Teen points
nodes: Tree | Order | Error
captions: node | tab | text
pill: ok | focus
step: 1. Tree | Node ka role name aur state hota hai. | focus: 0
step: 2. Order | Tab visual order follow karta hai. | focus: 1
step: 3. Error | Error text hai, sirf colour nahi. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. Accessibility tree define karo, tab order kaho, aur kaho errors text hain. IRCTC ki do files naam aur tab sequence dikhati hain. Agar woh poochein kya nahi hatana, to focus ring ka zikr karo. Company ka accessibility score quote mat karo. Bolte waqt tree ko score se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Jawab kehta hai page accessible hai kyunki woh framework use karti hai. Framework aapke button ka naam nahi rakhta aur tabs order nahi karta. Role, name, order, aur error text ki baat karo. IRCTC form ko modern framework mein bhi Search naam chahiye. Main control ka naam rakhta hoon, tabs order karta hoon, aur error likhta hoon.

### 4.2 Model

:::steps
title: Model
subtitle: Jaise IRCTC aur Model
nodes: Labels | Reader | Comment
captions: name | real | node
pill: ok | focus
step: 1. Labels | Model naam aur order print karta hai. | focus: 0
step: 2. Reader | Asli screen reader alag tool hai. | focus: 1
step: 3. Comment | Comment plain Node kehta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The model hai. Files naam aur tab sequence print karti hain. Yeh screen reader nahi chalate. ControlName.js aur TabOrder.js IRCTC lesson hain. button:Search role plus name ka lesson label hai. App mein asli button element role deta hai, aur label naam deta hai. Bolte waqt label ko screen reader se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. from,search ko IRCTC ki asli tab index list bata diya jaata hai. Yeh lesson sequence hai. Kaho hidden items skip hote hain aur visual order jeetta hai. IRCTC train search form ki picture hai. Prints name aur tab order ke lesson labels hain, live form nahi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The accessibility tree gives each control a role, a name, and a state. | Bina naam ka button nameless hota hai.
line: A div with a click is not a button. | Keyboard us div tak nahi pahunchta.
line: Tab follows the visual order and skips hidden items. | Positive tab index se order nahi badalte.
line: The label stays while the user types. A placeholder does not. | From aur To ka naam alag hona chahiye.
line: An error is text tied to the field. Colour is extra. | Sirf laal border kaafi nahi hota.
line: I keep the focus ring so keyboard users can see where they are. | Dialog band hone pe focus wapas aani chahiye.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Role aur naam.** Role and name woh idea hai jiska naam pehle lena chahiye. Role batata hai control kya hai. Naam batata hai woh kya karta hai. Search naam ke button ke paas dono hain. Div ke paas nahi. IRCTC button:Search, nameless, aur rejected print karta hai. Icon button ko bhi naam chahiye, chahe picture obvious lage. State, jaise disabled ya pressed, node ka teesra hissa hai. Bolte waqt role ko name se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Keyboard.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Tab order kya hai. Tab order visible controls ki sequence hai. Hidden items skip hote hain. Sequence visual upar se neeche se milni chahiye. IRCTC from,search, empty, aur from,to,search print karta hai. Positive tab index se chaalak order mat banao. Source order theek karo. Dialog tab ko tab tak rokega jab tak woh band na ho, phir focus us button pe lautega jisne use khola. Bolte waqt visual order ko tab order se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Errors.** An error message woh idea hai jiska naam pehle lena chahiye. Error message field se juda text hai. Colour use support kar sakta hai. Colour akela signal nahi ho sakta. IRCTC ko kehna chahiye station nahi mila, sirf box laal nahi karna. Focus pehli error pe lao ya use announce karo, taaki user khoje nahi. Akela message placeholder mein mat rakho. Bolte waqt text ko colour se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. Accessibility tree define karo, tab order kaho, aur kaho errors text hain. IRCTC ki do files naam aur tab sequence dikhati hain. Agar woh poochein kya nahi hatana, to focus ring ka zikr karo. Company ka accessibility score quote mat karo. Bolte waqt tree ko score se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Accessibility tree kya hai?

:::answer
**Jawab:** Accessibility tree woh simplified tree hai jo browser DOM se assistive technology ke liye banata hai. Har node ka role, name, aur state hota hai.

1. Button ka role button hai.
2. Name Search hai.
3. Div ko button mat banao.

**Edges:** Bina name ke node nameless rehta hai.
:::

2. Tab order kya chhodta hai?

:::answer
**Jawab:** Tab order sirf visible controls ko rakhta hai. Hidden item sequence se bahar hai. Sab hidden hon to result empty hai.

1. from,search hidden ko chhodta hai.
2. Sirf hidden empty hai.
3. from,to,search poora order hai.

**Edges:** Visual order aur tab order alag ho to user kho jaata hai.
:::

3. Error sirf colour se kyun nahi?

:::answer
**Jawab:** Kai log colour nahi pehchaan te. Error ka text hona chahiye jo field ke saath juda ho.

1. Text kehta hai kya galat hai.
2. Field us text se linked rehti hai.
3. Sirf red border kaafi nahi.

**Edges:** Placeholder error text nahi hota.
:::

4. Focus ring kyun hatate nahi?

:::answer
**Jawab:** Focus ring batati hai keyboard focus kahan hai. Use hatane se tab user ko pata nahi chalta ki Search pe hai ya nahi.

1. Ring visible rehni chahiye.
2. Colour contrast background se alag ho.
3. Click ke baad focus gayab nahi honi chahiye.

**Edges:** Custom control pe ring khud lagani padti hai.
:::

5. Naam label se kaise aata hai?

:::answer
**Jawab:** Label field ka naam hai jo type karte waqt bhi dikhta hai. Placeholder gayab ho jaata hai jaise hi user likhe.

1. From ka label From hai.
2. Placeholder example hai, naam nahi.
3. Button ka naam Search hai.

**Edges:** Do fields ka same naam confusion hai.
:::

6. Design mein keyboard pehle kyun?

:::answer
**Jawab:** Jo kaam mouse se hota hai woh keyboard se bhi hona chahiye, kyunki bahut log pointer use nahi karte.

1. Search button button hai.
2. Tab order from se search tak hai.
3. Escape ya clear ka raasta hona chahiye.

**Edges:** Sirf click wala div keyboard se nahi chalta.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Search button, khaali button, aur div ke labels print karo. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh IRCTC ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Screen reader DOM ki jagah kya padhta hai?
---
Seedha jawab yeh hai. Accessibility tree woh simplified tree hai jo browser DOM se assistive technology ke liye banata hai. Har node ka role, name, aur state hota hai. Button ka role button hai. IRCTC jaisa chhota scene yeh point pakad leta hai. Name Search hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Bina name ke node nameless rehta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Div ko button mat banao. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab control dikhao, role aur name dono do.
:::

:::qa
Hidden field focus kyun nahi leti?
---
Seedha jawab yeh hai. Tab order sirf visible controls ko rakhta hai. Hidden item sequence se bahar hai. Sab hidden hon to result empty hai. from,search hidden ko chhodta hai. IRCTC jaisa chhota scene yeh point pakad leta hai. Sirf hidden empty hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Visual order aur tab order alag ho to user kho jaata hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. from,to,search poora order hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab form ho, tab ko upar se neeche chalao.
:::

:::qa
Red border akela message kyun nahi?
---
Seedha jawab yeh hai. Kai log colour nahi pehchaan te. Error ka text hona chahiye jo field ke saath juda ho. Text kehta hai kya galat hai. IRCTC jaisa chhota scene yeh point pakad leta hai. Field us text se linked rehti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Placeholder error text nahi hota. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Sirf red border kaafi nahi. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab form fail ho, text error dikhao.
:::

:::qa
Mouse user ke liye ring hatana keyboard user ko kaise nuksaan karta hai?
---
Seedha jawab yeh hai. Focus ring batati hai keyboard focus kahan hai. Use hatane se tab user ko pata nahi chalta ki Search pe hai ya nahi. Ring visible rehni chahiye. IRCTC jaisa chhota scene yeh point pakad leta hai. Colour contrast background se alag ho. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Custom control pe ring khud lagani padti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Click ke baad focus gayab nahi honi chahiye. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab style badlo, ring ko mat mitao.
:::

:::qa
Placeholder naam kyun nahi hai?
---
Seedha jawab yeh hai. Label field ka naam hai jo type karte waqt bhi dikhta hai. Placeholder gayab ho jaata hai jaise hi user likhe. From ka label From hai. IRCTC jaisa chhota scene yeh point pakad leta hai. Placeholder example hai, naam nahi. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Do fields ka same naam confusion hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Button ka naam Search hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab input ho, label dikhao.
:::

:::qa
Sirf mouse flow kaafi kyun nahi?
---
Seedha jawab yeh hai. Jo kaam mouse se hota hai woh keyboard se bhi hona chahiye, kyunki bahut log pointer use nahi karte. Search button button hai. IRCTC jaisa chhota scene yeh point pakad leta hai. Tab order from se search tak hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Sirf click wala div keyboard se nahi chalta. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Escape ya clear ka raasta hona chahiye. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab naya control banao, pehle keyboard se chalao.
:::

