---
title: "The accessibility tree"
slug: accessibility-tree
section: browser-a11y
code: js
description: "Accessibility tree woh simplified tree hai jo browser DOM se assistive technology ke liye banata hai. Node ka role, name, aur state hota hai. Hidden node absent hai. Bina role ke generic hai. Div button nahi banta. Render tree pixels ke liye hai, yeh tree naam ke liye."
tags: [a11y, tree, role, name]
---

## Introduction

The accessibility tree woh idea hai jiska naam pehle lena chahiye. Accessibility tree woh simplified tree hai jo browser DOM se assistive technology ke liye banata hai. Har node ka role, name, aur state hota hai. WhatsApp send control button:Send:enabled print karta hai, khaali naam pe nameless, aur div pe rejected. Hidden node absent hai. Bina role ka visible node generic hai. Render tree alag tree hai jo pixels ke liye hai. Native button prefer karo taaki role element ke saath aaye. Icon ko phir bhi naam chahiye. Bolte waqt role ko name se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Send ek div hai jisme click aur paper-plane icon hai, aur naam nahi. Tree ko na button role milta hai na naam. Send naam ka button use karo, state enabled ya disabled ke saath. WhatsApp ko us div ko reject karna chahiye jo sirf send jaisa dikhe. Control ko role, naam, aur state chahiye. Div kaafi nahi.

## 1. Teen hisson

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. In this lesson, it handles a send button given a role, a name, and an enabled state. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: Teen hisson
subtitle: Jaise WhatsApp send node tree mein kaise banta hai dikhaye
nodes: Full | Blank | Div
captions: send | name | no
pill: ok | focus
step: 1. Full | Role name aur state saath hain. | focus: 0
step: 2. Blank | Khaali naam nameless hai. | focus: 1
step: 3. Div | Div rejected hai. | focus: 2
:::

### 1.1 Node

:::steps
title: Node
subtitle: Jaise WhatsApp aur Node
nodes: Full | Blank | Div
captions: send | name | no
pill: ok | focus
step: 1. Full | Role name aur state saath hain. | focus: 0
step: 2. Blank | Khaali naam nameless hai. | focus: 1
step: 3. Div | Div rejected hai. | focus: 2
:::

Role, name, state woh idea hai jiska naam pehle lena chahiye. Role yeh hai ki woh kya hai. Naam yeh hai ki use kya kahen. State yeh hai ki ab woh kya kar raha hai, jaise enabled. WhatsApp button:Send:enabled, nameless, aur rejected print karta hai. Agar koi hissa gayab ho, node ready nahi hai. State colour nahi hai. Disabled ke bina grey sirf style hai. Bolte waqt name ko state se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Icon pe text nahi, isliye node nameless hai. Picture naam nahi hai. Button ko accessible naam Send do. WhatsApp paper plane ka naam phir bhi Send hona chahiye. Main role, naam, aur state set karta hoon. Icon naam nahi hai.

Yeh file plain Node hai. Button ka role, naam Send, aur state enabled hai. Khaali naam nameless hai. Div rejected hai. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js A11yNode.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function node(role, name, state) {
  if (!role || role === "div") return "rejected";
  if (!name) return "nameless";
  return role + ":" + name + ":" + (state || "none");
}
console.log(node("button", "Send", "enabled"));
console.log(node("button", "", "enabled"));
console.log(node("div", "Send", "enabled"));
```

**Expected output**

```output
button:Send:enabled
nameless
rejected
```

### 1.2 Native

:::steps
title: Native
subtitle: Jaise WhatsApp aur Native
nodes: Button | Div | Match
captions: role | extra | text
pill: ok | focus
step: 1. Button | Button element role khud laata hai. | focus: 0
step: 2. Div | Div ko role aur keyboard dono chahiye. | focus: 1
step: 3. Match | Visible text aur naam same hone chahiye. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam A native control hai. Native button role aur keyboard dono laata hai. Div ko dono haath se chahiye, aur ek bhoolna aasaan hai. WhatsApp Send ek button hona chahiye jiska text Send ho. Agar aria-label lagao, woh visible text ki jagah naam ban sakta hai. Dono ko milakar rakho. Do alag buttons ka naam Send mat rakho. Bolte waqt native button ko div se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. aria-label OK kehta hai jabki button text Send kehta hai. Tree ka naam aur visible shabd disagree karte hain. Dono jagah ek hi phrase use karo. WhatsApp ko same control ko OK aur Send nahi kehna chahiye. Visible text aur accessible name milte hain.

## 2. Kaun tree mein hai

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. In this lesson, it handles a send button given a role, a name, and an enabled state. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: Kaun tree mein hai
subtitle: Jaise WhatsApp hidden aur generic nodes ka farak dikhaye
nodes: Show | Hide | Plain
captions: role | absent | generic
pill: ok | focus
step: 1. Show | Visible button present hai. | focus: 0
step: 2. Hide | Hidden node absent hai. | focus: 1
step: 3. Plain | Bina role ke generic hai. | focus: 2
:::

### 2.1 Present

:::steps
title: Present
subtitle: Jaise WhatsApp aur Present
nodes: Show | Hide | Plain
captions: role | absent | generic
pill: ok | focus
step: 1. Show | Visible button present hai. | focus: 0
step: 2. Hide | Hidden node absent hai. | focus: 1
step: 3. Plain | Bina role ke generic hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Present or absent kya hai. Hidden nodes absent hain. Role wale visible nodes present hain. Bina role ke visible nodes generic hain. WhatsApp present:button, absent, aur generic print karta hai. Band dialog absent hona chahiye, sirf screen se hata hua nahi. Colour contrast node nahi hataata. Woh present rehta hai. Bolte waqt present ko absent se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Band emoji panel sirf screen se shift hai, isliye reader un buttons ko ab bhi dhoondh leta hai. Nodes present the. Panel ko hide karo taaki nodes tab tak absent rahein jab tak woh khule. WhatsApp ko band picker tree mein nahi chhodna chahiye. Band UI absent hai. Khula UI role ke saath present hai.

Yeh file plain Node hai. Visible button present hai. Hidden node absent hai. Bina role ke generic hai. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js TreeExpose.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function expose(hidden, role) {
  if (hidden) return "absent";
  if (!role) return "generic";
  return "present:" + role;
}
console.log(expose(false, "button"));
console.log(expose(true, "button"));
console.log(expose(false, ""));
```

**Expected output**

```output
present:button
absent
generic
```

### 2.2 Generic

:::steps
title: Generic
subtitle: Jaise WhatsApp aur Generic
nodes: Role | None | Keys
captions: job | text | too
pill: ok | focus
step: 1. Role | Role kaam batata hai. | focus: 0
step: 2. None | Bina role ke node text jaisa hai. | focus: 1
step: 3. Keys | Role ke saath keyboard bhi chahiye. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Generic hai. Generic ka matlab tree ke paas useful role nahi. Clickable div generic hai jab tak aap role aur us role ki keys na jod dein. WhatsApp Send generic div nahi hona chahiye. role button bina Enter aur Space ke adhoora hai. Native elements yeh gap nahi chhodte. Bolte waqt generic ko button se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Div pe role button hai aur woh keyboard ko ignore karta hai. Role sirf label tha. Behaviour gayab tha. Asli button use karo, jiske paas dono hain. WhatsApp Send keyboard se activate hona chahiye. Bina keyboard ka role adhoora hai. Main native button prefer karta hoon.

## 3. Do trees

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. In this lesson, it handles a send button given a role, a name, and an enabled state. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: Do trees
subtitle: Jaise WhatsApp pixels aur naam alag trees kyun hain dikhaye
nodes: Render | Access | Both
captions: pixels | name | dom
pill: ok | focus
step: 1. Render | Render tree pixels ke liye hai. | focus: 0
step: 2. Access | Accessibility tree naam ke liye hai. | focus: 1
step: 3. Both | Dono DOM se bante hain. | focus: 2
:::

### 3.1 Pixels ya naam

:::steps
title: Pixels ya naam
subtitle: Jaise WhatsApp aur Pixels ya naam
nodes: Render | Access | Both
captions: pixels | name | dom
pill: ok | focus
step: 1. Render | Render tree pixels ke liye hai. | focus: 0
step: 2. Access | Accessibility tree naam ke liye hai. | focus: 1
step: 3. Both | Dono DOM se bante hain. | focus: 2
:::

Two trees woh idea hai jiska naam pehle lena chahiye. Render tree decide karta hai kya paint hoga. Accessibility tree decide karta hai assistive tech kya naam le sakti hai. Dono DOM se shuru hote hain. WhatsApp bubble paint ho sakti hai aur phir bhi nameless ho sakti hai agar control ka naam na ho. Contrast theek karna missing naam theek nahi karta. Node dono trees se bahar ja sakta hai jab woh display none ho. Bolte waqt render tree ko accessibility tree se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Team screenshot check karke button ko done keh deti hai. Screenshot render tree hai, naam nahi. Role, name, aur state bhi check karo. WhatsApp send icon khatam dikh sakta hai aur nameless ho sakta hai. Main pixels aur accessibility tree dono check karta hoon. Screenshot aadha hai.

### 3.2 State

:::steps
title: State
subtitle: Jaise WhatsApp aur State
nodes: Now | Off | Colour
captions: enabled | disabled | extra
pill: ok | focus
step: 1. Now | State ab ki haalat hai. | focus: 0
step: 2. Off | Band button disabled hota hai. | focus: 1
step: 3. Colour | Colour state ki jagah nahi hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam State hai. State assistive tech ko batata hai control enabled, disabled, checked, ya pressed hai. Colour usse agree kar sakta hai, replace nahi. WhatsApp Send tab enabled ho sakta hai jab message ho, aur disabled jab box khaali ho. Asli disabled attribute prefer karo taaki control tab order se bhi hate. Sirf aria-disabled button ko focusable chhod sakta hai. Bolte waqt disabled ko grey style se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Button grey ho jaata hai aur Enter ab bhi accept karta hai. State disabled bani hi nahi. disabled set karo, aur grey ko extra dikhao. WhatsApp ko grey button se khaali message nahi bhejna chahiye. Disabled state hai, sirf colour nahi.

## 4. Kaise bolein

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. In this lesson, it handles a send button given a role, a name, and an enabled state. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: Kaise bolein
subtitle: Jaise WhatsApp tree ko kaise define karein dikhaye
nodes: Define | Hide | Native
captions: tree | absent | button
pill: ok | focus
step: 1. Define | Tree ko role name state se define karo. | focus: 0
step: 2. Hide | Hidden absent hai. | focus: 1
step: 3. Native | Native button div se behtar hai. | focus: 2
:::

### 4.1 Teen points

:::steps
title: Teen points
subtitle: Jaise WhatsApp aur Teen points
nodes: Define | Hide | Native
captions: tree | absent | button
pill: ok | focus
step: 1. Define | Tree ko role name state se define karo. | focus: 0
step: 2. Hide | Hidden absent hai. | focus: 1
step: 3. Native | Native button div se behtar hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. Accessibility tree define karo, kaho hidden nodes absent hain, aur native control prefer karo. WhatsApp ki do files node ke hisse aur present versus absent dikhati hain. Agar woh dono milaa dein to kaho render tree pixels ke liye hai. Accessibility score quote mat karo. Bolte waqt definition ko score se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Jawab kehta hai app accessible hai kyunki kahin semantic tags hain. Ek header send button ka naam nahi rakhta. Is control ke role, name, aur state ki baat karo. WhatsApp send button ko apna naam chahiye. Main tree define karta hoon aur control ka naam rakhta hoon. Kahin aur ke tags kaafi nahi.

### 4.2 Model

:::steps
title: Model
subtitle: Jaise WhatsApp aur Model
nodes: Labels | Reader | Comment
captions: node | real | node
pill: ok | focus
step: 1. Labels | Model node aur expose print karta hai. | focus: 0
step: 2. Reader | Asli screen reader alag tool hai. | focus: 1
step: 3. Comment | Comment plain Node kehta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The model hai. Files role, name, state, aur node present hai ya nahi yeh label karti hain. Yeh assistive technology nahi chalate. A11yNode.js aur TreeExpose.js WhatsApp lesson hain. button:Send:enabled lesson string hai. App mein asli button aur asli naam wahi teen hisse banate hain. Bolte waqt label ko screen reader se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. present:button ko WhatsApp ka internal tree dump bata diya jaata hai. Yeh lesson label hai. Role, name, aur state kaho. Unka tree invent mat karo. WhatsApp us send button ki picture hai jise naam chahiye. Prints accessibility tree ke lesson labels hain, live reader nahi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The accessibility tree is a simplified tree with role, name, and state. | Div ko button nahi maante.
line: A hidden node is absent. A node with no role is generic. | Band dialog tree mein nahi rehna chahiye.
line: The name comes from visible text or an accessible name, not a placeholder. | Icon akela naam nahi hota.
line: Disabled is state, not only a grey colour. | Asli disabled tab order se bhi hatata hai.
line: The render tree is for pixels. This tree is for the name. | Screenshot aadha check hota hai.
line: I prefer a native button so the role and the keyboard arrive together. | Role bina keyboard ke adhoora hota hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Teen hisson.** Role, name, state woh idea hai jiska naam pehle lena chahiye. Role yeh hai ki woh kya hai. Naam yeh hai ki use kya kahen. State yeh hai ki ab woh kya kar raha hai, jaise enabled. WhatsApp button:Send:enabled, nameless, aur rejected print karta hai. Agar koi hissa gayab ho, node ready nahi hai. State colour nahi hai. Disabled ke bina grey sirf style hai. Bolte waqt name ko state se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Kaun tree mein hai.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Present or absent kya hai. Hidden nodes absent hain. Role wale visible nodes present hain. Bina role ke visible nodes generic hain. WhatsApp present:button, absent, aur generic print karta hai. Band dialog absent hona chahiye, sirf screen se hata hua nahi. Colour contrast node nahi hataata. Woh present rehta hai. Bolte waqt present ko absent se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Do trees.** Two trees woh idea hai jiska naam pehle lena chahiye. Render tree decide karta hai kya paint hoga. Accessibility tree decide karta hai assistive tech kya naam le sakti hai. Dono DOM se shuru hote hain. WhatsApp bubble paint ho sakti hai aur phir bhi nameless ho sakti hai agar control ka naam na ho. Contrast theek karna missing naam theek nahi karta. Node dono trees se bahar ja sakta hai jab woh display none ho. Bolte waqt render tree ko accessibility tree se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. Accessibility tree define karo, kaho hidden nodes absent hain, aur native control prefer karo. WhatsApp ki do files node ke hisse aur present versus absent dikhati hain. Agar woh dono milaa dein to kaho render tree pixels ke liye hai. Accessibility score quote mat karo. Bolte waqt definition ko score se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Accessibility tree kya hai?

:::answer
**Jawab:** Accessibility tree woh simplified tree hai jo browser DOM se assistive technology ke liye banata hai. Har node ka role, name, aur state hota hai.

1. button:Send:enabled teeno hisson ko dikhata hai.
2. Khaali naam nameless hai.
3. Div rejected hai.

**Edges:** CSS se chhupa text tree mein naam ban sakta hai ya nahi, role pe depend karta hai.
:::

2. Hidden node tree mein kyun nahi hota?

:::answer
**Jawab:** Jo node hidden hai woh absent hai. Jo dikhta hai aur role rakhta hai woh present hai. Bina role ke generic hai.

1. present:button visible role hai.
2. hidden absent hai.
3. empty role generic hai.

**Edges:** Sirf colour se hide karna node ko absent nahi karta.
:::

3. Naam kahan se aata hai?

:::answer
**Jawab:** Naam label, button text, ya accessible name se aata hai. Placeholder naam nahi hai. Khaali naam nameless hai.

1. Send text naam hai.
2. Icon ko alag se naam chahiye.
3. Do controls ka same naam confusion hai.

**Edges:** aria-label visible text se lad sakta hai.
:::

4. State ka matlab kya hai?

:::answer
**Jawab:** State batata hai control ab kya hai, jaise enabled, disabled, ya pressed. Sirf grey colour state nahi hai.

1. enabled sample state hai.
2. Disabled ko state mein hona chahiye.
3. Colour akela kaafi nahi.

**Edges:** aria-disabled aur asli disabled alag ho sakte hain.
:::

5. Generic node kyun kamzor hai?

:::answer
**Jawab:** Bina role ke node generic hai. Reader ko nahi pata yeh button hai ya text. Isliye div rejected hai jab woh button banna chahe.

1. generic bina role ke hai.
2. button role kaam batata hai.
3. Native button role khud laata hai.

**Edges:** Role lagane ke baad keyboard bhi dena padta hai.
:::

6. Tree aur render tree mein farak kya hai?

:::answer
**Jawab:** Render tree pixels ke liye hai. Accessibility tree role, name, aur state ke liye hai. Dono DOM se bante hain aur dono ka kaam alag hai.

1. Paint hidden node render tree se bahar ho sakta hai.
2. Wahi node accessibility tree se bhi absent ho sakta hai.
3. Naam pixels se alag check hai.

**Edges:** Sirf dikhta hua text kaafi nahi jab naam na ho.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Send button, khaali button, aur div ke node labels print karo. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh WhatsApp ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Screen reader DOM ki poori copy kyun nahi padhta?
---
Seedha jawab yeh hai. Accessibility tree woh simplified tree hai jo browser DOM se assistive technology ke liye banata hai. Har node ka role, name, aur state hota hai. button:Send:enabled teeno hisson ko dikhata hai. WhatsApp jaisa chhota scene yeh point pakad leta hai. Khaali naam nameless hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. CSS se chhupa text tree mein naam ban sakta hai ya nahi, role pe depend karta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Div rejected hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab control ho, role name aur state teenon check karo.
:::

:::qa
display none button screen reader ko kyun nahi milta?
---
Seedha jawab yeh hai. Jo node hidden hai woh absent hai. Jo dikhta hai aur role rakhta hai woh present hai. Bina role ke generic hai. present:button visible role hai. WhatsApp jaisa chhota scene yeh point pakad leta hai. hidden absent hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Sirf colour se hide karna node ko absent nahi karta. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. empty role generic hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab dialog band ho, use tree se hatao.
:::

:::qa
Icon button ka naam kaun deta hai?
---
Seedha jawab yeh hai. Naam label, button text, ya accessible name se aata hai. Placeholder naam nahi hai. Khaali naam nameless hai. Send text naam hai. WhatsApp jaisa chhota scene yeh point pakad leta hai. Icon ko alag se naam chahiye. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. aria-label visible text se lad sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Do controls ka same naam confusion hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab visible text ho, wahi naam rehne do.
:::

:::qa
Disabled button tree mein kaise dikhta hai?
---
Seedha jawab yeh hai. State batata hai control ab kya hai, jaise enabled, disabled, ya pressed. Sirf grey colour state nahi hai. enabled sample state hai. WhatsApp jaisa chhota scene yeh point pakad leta hai. Disabled ko state mein hona chahiye. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. aria-disabled aur asli disabled alag ho sakte hain. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Colour akela kaafi nahi. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab button band ho, state disabled rakho.
:::

:::qa
Div click screen reader ko kya batata hai?
---
Seedha jawab yeh hai. Bina role ke node generic hai. Reader ko nahi pata yeh button hai ya text. Isliye div rejected hai jab woh button banna chahe. generic bina role ke hai. WhatsApp jaisa chhota scene yeh point pakad leta hai. button role kaam batata hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Role lagane ke baad keyboard bhi dena padta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Native button role khud laata hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab kaam button ho, button element use karo.
:::

:::qa
Pixels wali tree assistive tech kyun nahi hai?
---
Seedha jawab yeh hai. Render tree pixels ke liye hai. Accessibility tree role, name, aur state ke liye hai. Dono DOM se bante hain aur dono ka kaam alag hai. Paint hidden node render tree se bahar ho sakta hai. WhatsApp jaisa chhota scene yeh point pakad leta hai. Wahi node accessibility tree se bhi absent ho sakta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Sirf dikhta hua text kaafi nahi jab naam na ho. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Naam pixels se alag check hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab UI banayein, dono trees socho.
:::

