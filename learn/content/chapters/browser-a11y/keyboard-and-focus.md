---
title: "Keyboard and focus"
slug: keyboard-and-focus
section: browser-a11y
code: js
description: "Tab agla control hai, Enter activate karta hai, Escape band karta hai. Click keyboard action nahi hai. Dialog band hone pe focus opener pe laut ta hai. Ring dikhti rehti hai. Positive tabIndex order todta hai."
tags: [keyboard, focus, dialog, tabindex]
---

## Introduction

Keyboard focus woh idea hai jiska naam pehle lena chahiye. Keyboard focus woh control hai jo agli key lega. Tab use hilata hai, Enter activate karta hai, aur Escape layer band karta hai. Ola booking screen tab ke liye next, enter ke liye activate, aur click ke liye rejected print karti hai. Dialog band hone pe focus book pe laut ta hai. Khula dialog inside rehta hai. Gayab opener rejected hai. Focus ring rakho. Order banane ke liye positive tabIndex mat use karo. Skip link lamba header kood sakti hai. Bolte waqt tab ko enter se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Book ek div hai jo sirf click sunta hai, aur dialog focus wapas nahi laata. Keyboard path nahi hai, aur band hone ke baad user kho jaata hai. Button use karo, dialog ke andar tab roko, aur focus book pe lao. Ola ko bina pointer ke ride book karne dena chahiye. Main tab se chalta hoon, enter se activate karta hoon, aur dialog band hone pe focus wapas laata hoon.

## 1. Keys

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. In this lesson, it handles a dialog opened from book, closed with focus returned. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Keys
subtitle: Jaise Ola tab enter aur click ka farak dikhaye
nodes: Tab | Enter | Click
captions: next | go | no
pill: ok | focus
step: 1. Tab | Tab agla control hai. | focus: 0
step: 2. Enter | Enter activate karta hai. | focus: 1
step: 3. Click | Click rejected hai. | focus: 2
:::

### 1.1 Actions

:::steps
title: Actions
subtitle: Jaise Ola aur Actions
nodes: Tab | Enter | Click
captions: next | go | no
pill: ok | focus
step: 1. Tab | Tab agla control hai. | focus: 0
step: 2. Enter | Enter activate karta hai. | focus: 1
step: 3. Click | Click rejected hai. | focus: 2
:::

The keys woh idea hai jiska naam pehle lena chahiye. Tab aur shift-tab focus hilate hain. Enter aur Space button activate karte hain. Escape band karta hai. Click pointer event hai, key nahi. Ola next, activate, aur rejected print karta hai. Jo control sirf click listener rakhe woh is path pe dikhta hi nahi. Arrow keys list ke andar hain, poore page pe tab ki jagah nahi. Bolte waqt tab ko click se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Book control click handler wala div hai. Tab wahan rukta hi nahi, aur Enter kuch nahi karta. Button use karo taaki tab aur enter dono chalein. Ola Book asli button hona chahiye. Tab hilata hai. Enter activate karta hai. Sirf click wala div rejected hai.

Yeh file plain Node hai. Tab agle control pe jaata hai. Enter activate karta hai. Click keyboard action nahi hai. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js KeyAction.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function key(name) {
  if (name === "tab") return "next";
  if (name === "shift-tab") return "prev";
  if (name === "enter") return "activate";
  if (name === "esc") return "close";
  return "rejected";
}
console.log(key("tab"));
console.log(key("enter"));
console.log(key("click"));
```

**Expected output**

```output
next
activate
rejected
```

### 1.2 Ring

:::steps
title: Ring
subtitle: Jaise Ola aur Ring
nodes: See | Keep | Contrast
captions: ring | style | clear
pill: ok | focus
step: 1. See | Ring focus ki jagah dikhati hai. | focus: 0
step: 2. Keep | Style ring ko hataata nahi. | focus: 1
step: 3. Contrast | Ring background se alag dikhti hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam The focus ring hai. Focus ring keyboard focus ki visible mark hai. Use style karna theek hai. Hatane se position chhup jaati hai. Ola Book pe ring dikhni chahiye jab tab wahan aaye. Custom control ko ring muft nahi milti. Khud banao. Contrast milao taaki ring yellow button pe bhi dikhe. Bolte waqt ring ko outline none se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Stylesheet har button pe outline none kar deti hai. Keyboard users position ki akeli mark kho dete hain. Visible ring rakho. Ola button ko saaf look ke liye ring nahi khoni chahiye. Main focus ring rakhta hoon. Outline none nahi karta.

## 2. Dialog

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. In this lesson, it handles a dialog opened from book, closed with focus returned. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Dialog
subtitle: Jaise Ola focus dialog ke andar kaise rehta hai dikhaye
nodes: Back | Open | None
captions: book | inside | reject
pill: ok | focus
step: 1. Back | Band dialog book pe laut ta hai. | focus: 0
step: 2. Open | Khula dialog inside hai. | focus: 1
step: 3. None | Bina opener ke rejected hai. | focus: 2
:::

### 2.1 Return

:::steps
title: Return
subtitle: Jaise Ola aur Return
nodes: Back | Open | None
captions: book | inside | reject
pill: ok | focus
step: 1. Back | Band dialog book pe laut ta hai. | focus: 0
step: 2. Open | Khula dialog inside hai. | focus: 1
step: 3. None | Bina opener ke rejected hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Focus return kya hai. Opener yaad rakho. Jab dialog khula ho, focus andar rehta hai. Band hone pe focus us opener pe jaata hai. Ola back:book, inside, aur rejected print karta hai. Dialog khulte hi focus andar lao, peeche ke page pe nahi. Escape band kare aur phir focus wapas laaye. Bolte waqt inside ko back se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Dialog band hota hai aur focus body pe girta hai, isliye agla tab logo se shuru hota hai. Opener bhool gaya. book save karo aur band hone pe use focus karo. Ola ko Book pe lautna chahiye, page ke top pe nahi. Main dialog khula hone pe focus andar rakhta hoon aur opener pe wapas laata hoon.

Yeh file plain Node hai. Dialog band hone pe focus book pe laut ta hai. Khula dialog inside hai. Bina opener ke rejected hai. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js FocusReturn.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function focusReturn(opened, closed) {
  if (!opened) return "rejected";
  if (!closed) return "inside";
  return "back:" + opened;
}
console.log(focusReturn("book", true));
console.log(focusReturn("book", false));
console.log(focusReturn("", true));
```

**Expected output**

```output
back:book
inside
rejected
```

### 2.2 Skip

:::steps
title: Skip
subtitle: Jaise Ola aur Skip
nodes: First | Main | Focus
captions: skip | go | show
pill: ok | focus
step: 1. First | Skip pehla tab stop ho sakta hai. | focus: 0
step: 2. Main | Target main content hai. | focus: 1
step: 3. Focus | Link focus pe dikhti hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition A skip link hai. Skip link jaldi tab stop hai jo focus main pe le jaata hai, taaki lamba header har page pe na dohraaye. Ola header ki city list se pehle booking form tak skip de sakta hai. Target focusable hona chahiye, warna jump kahin nahi pahunchta. Link tab tak visually hidden reh sakti hai jab tak use focus na mile. Bolte waqt skip link ko header se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Skip ka target aisa div hai jo focus nahi leta, isliye key kuch nahi karti dikhti. Focus ke paas rukne ki jagah nahi thi. main ko focusable banao ya pehle control pe point karo. Ola skip booking form mein rukna chahiye. Skip link focusable main pe jaati hai. Khaali jagah mein nahi kudti.

## 3. Order

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. In this lesson, it handles a dialog opened from book, closed with focus returned. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Order
subtitle: Jaise Ola source order aur tabIndex ka farak dikhaye
nodes: Match | Zero | Plus
captions: visual | ok | avoid
pill: ok | focus
step: 1. Match | Source visual order se milta hai. | focus: 0
step: 2. Zero | tabIndex 0 kabhi theek hai. | focus: 1
step: 3. Plus | Positive tabIndex se bacho. | focus: 2
:::

### 3.1 Source

:::steps
title: Source
subtitle: Jaise Ola aur Source
nodes: Match | Zero | Plus
captions: visual | ok | avoid
pill: ok | focus
step: 1. Match | Source visual order se milta hai. | focus: 0
step: 2. Zero | tabIndex 0 kabhi theek hai. | focus: 1
step: 3. Plus | Positive tabIndex se bacho. | focus: 2
:::

Source order woh idea hai jiska naam pehle lena chahiye. Focus source order follow karta hai. Us order ko screen se milao. Positive tabIndex doosra, ajeeb order banaata hai. Ola ko pickup se drop se Book tak tab karna chahiye, usi visual order mein. tabIndex 0 sirf us element ko jodta hai jo default se focusable nahi, jaise custom control jise aap bacha nahi sake. CSS order aur flex reversal visual order ko tab order se alag kar sakte hain. Source theek karo. Bolte waqt source order ko positive tabIndex se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Book ka tabIndex 1 hai isliye woh pehle aata hai, un fields se pehle jo user ko bharni hain. Positive index ne line kood li. Book ko source mein fields ke baad rakho aur positive index hatao. Ola ko Book pe focus nahi karna chahiye jab tak pickup pahunchne layak na ho. Tab visual source order follow karta hai. Main positive tabIndex use nahi karta.

### 3.2 Lost

:::steps
title: Lost
subtitle: Jaise Ola aur Lost
nodes: Remove | Keep | Error
captions: move | page | field
pill: ok | focus
step: 1. Remove | Jo node hate, focus aage badhe. | focus: 0
step: 2. Keep | Focus page se gayab na ho. | focus: 1
step: 3. Error | Error pe focus field pe aa sakta hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Lost focus hai. Agar focused node gayab ho, focus ko samajhdaar jagah le jao. Use kahin nahi chhodna. Form error pe pehle field pe jao. Agar Ola us car option ko hata de jisme focus ho, focus agli car pe aana chahiye. Har update pe focus top pe bhejna use khone jaisa hi bura hai. Validation error focus laaye ya message announce kare. Bolte waqt agla control ko kahin nahi se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. List dubara render hoti hai aur focus logo pe kud jaata hai. Focused node destroy ho gaya aur kisi ne focus nahi pakda. Focus usi item id pe lao, ya agle item pe. Ola car list ko refresh pe focus header pe nahi phenkna chahiye. Jab focused node jaaye, main focus jaan kar aage badhata hoon.

## 4. Kaise bolein

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. In this lesson, it handles a dialog opened from book, closed with focus returned. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Kaise bolein
subtitle: Jaise Ola keyboard flow ko kaise bolein dikhaye
nodes: Keys | Dialog | Ring
captions: tab | back | keep
pill: ok | focus
step: 1. Keys | Tab hilata hai, Enter activate karta hai. | focus: 0
step: 2. Dialog | Dialog focus wapas laata hai. | focus: 1
step: 3. Ring | Ring rehti hai. | focus: 2
:::

### 4.1 Teen points

:::steps
title: Teen points
subtitle: Jaise Ola aur Teen points
nodes: Keys | Dialog | Ring
captions: tab | back | keep
pill: ok | focus
step: 1. Keys | Tab hilata hai, Enter activate karta hai. | focus: 0
step: 2. Dialog | Dialog focus wapas laata hai. | focus: 1
step: 3. Ring | Ring rehti hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. Kaho tab aur enter kaise alag hain, kaho dialog se focus wapas aata hai, aur kaho ring rehti hai. Ola ki do files key labels aur return label dikhati hain. Agar header lamba ho to skip link ka zikr karo. Yeh mat kaho page keyboard ready hai kyunki kahin buttons hain. Bolte waqt path ko click handler se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Jawab kehta hai users click kar sakte hain, isliye keyboard cover ho gaya. Click keyboard action bankar rejected tha. Tab, enter, escape, aur focus return chalao. Ola booking sirf keys se possible honi chahiye. Main keyboard path batata hoon. Click woh path nahi hai.

### 4.2 Model

:::steps
title: Model
subtitle: Jaise Ola aur Model
nodes: Labels | Browser | Comment
captions: key | real | node
pill: ok | focus
step: 1. Labels | Model key aur return print karta hai. | focus: 0
step: 2. Browser | Asli focus engine alag hai. | focus: 1
step: 3. Comment | Comment plain Node kehta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The model hai. Files key aur focus kahan laut ta hai yeh label karti hain. Yeh asli caret nahi hilati. KeyAction.js aur FocusReturn.js Ola lesson hain. back:book lesson label hai. App mein opener element save karo aur band hone pe use focus karo. Bolte waqt label ko caret se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. back:book ko Ola ka asli focus manager bata diya jaata hai. Yeh lesson label hai. Rule kaho. Unka code invent mat karo. Ola booking dialog ki picture hai. Prints keyboard focus ke lesson labels hain, live dialog nahi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Tab moves focus. Enter activates. Click is not a key. | Sirf click wala div tab se nahi chalta.
line: A dialog keeps focus inside and returns it to the opener. | Body pe focus chhodna user ko shuru pe phenk deta hai.
line: I keep a visible focus ring. | Outline none keyboard user ko nuksaan karta hai.
line: A skip link jumps to a focusable main. | Target focus na le to skip kahin nahi pahunchta.
line: Source order matches the screen. I avoid a positive tabIndex. | tabIndex 1 fields se pehle button pe le jaata hai.
line: If the focused node disappears, I move focus on purpose. | Har update pe focus top pe nahi bhejte.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Keys.** The keys woh idea hai jiska naam pehle lena chahiye. Tab aur shift-tab focus hilate hain. Enter aur Space button activate karte hain. Escape band karta hai. Click pointer event hai, key nahi. Ola next, activate, aur rejected print karta hai. Jo control sirf click listener rakhe woh is path pe dikhta hi nahi. Arrow keys list ke andar hain, poore page pe tab ki jagah nahi. Bolte waqt tab ko click se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Dialog.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Focus return kya hai. Opener yaad rakho. Jab dialog khula ho, focus andar rehta hai. Band hone pe focus us opener pe jaata hai. Ola back:book, inside, aur rejected print karta hai. Dialog khulte hi focus andar lao, peeche ke page pe nahi. Escape band kare aur phir focus wapas laaye. Bolte waqt inside ko back se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Order.** Source order woh idea hai jiska naam pehle lena chahiye. Focus source order follow karta hai. Us order ko screen se milao. Positive tabIndex doosra, ajeeb order banaata hai. Ola ko pickup se drop se Book tak tab karna chahiye, usi visual order mein. tabIndex 0 sirf us element ko jodta hai jo default se focusable nahi, jaise custom control jise aap bacha nahi sake. CSS order aur flex reversal visual order ko tab order se alag kar sakte hain. Source theek karo. Bolte waqt source order ko positive tabIndex se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. Kaho tab aur enter kaise alag hain, kaho dialog se focus wapas aata hai, aur kaho ring rehti hai. Ola ki do files key labels aur return label dikhati hain. Agar header lamba ho to skip link ka zikr karo. Yeh mat kaho page keyboard ready hai kyunki kahin buttons hain. Bolte waqt path ko click handler se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Tab aur Enter alag kya karte hain?

:::answer
**Jawab:** Tab agle control pe jaata hai. Enter current control ko activate karta hai. Click is list mein nahi isliye rejected hai.

1. tab next hai.
2. enter activate hai.
3. click rejected hai.

**Edges:** Sirf click sunne wala div tab se nahi chalta.
:::

2. Focus wapas kahan jaata hai?

:::answer
**Jawab:** Jis button ne dialog khola, band hone pe focus usi pe lautna chahiye. Khula dialog inside rehta hai. Bina opener ke rejected hai.

1. back:book band dialog hai.
2. inside khula dialog hai.
3. khaali opener rejected hai.

**Edges:** Focus body pe chhodna user ko shuru pe phenk deta hai.
:::

3. Focus ring kyun rehti hai?

:::answer
**Jawab:** Ring batati hai keyboard focus kahan hai. Use hatane se tab user ko pata nahi chalta ki Book pe hai ya nahi.

1. Ring visible honi chahiye.
2. Custom control pe ring khud lagti hai.
3. Mouse user ke liye ring hatana keyboard user ko nuksaan karta hai.

**Edges:** Background se milti ring dikhti nahi.
:::

4. Dialog ke andar tab kaise rukta hai?

:::answer
**Jawab:** Jab dialog khula ho, tab uske andar ghoome. Peeche ka page focus na le. Escape band kare aur focus wapas aaye.

1. inside ka matlab focus dialog mein hai.
2. Escape close hai.
3. Band hone pe back:book hota hai.

**Edges:** Pehla focus dialog ke andar hona chahiye, page pe nahi.
:::

5. Skip link kya karti hai?

:::answer
**Jawab:** Skip link pehla tab stop ho sakti hai jo seedha main content pe le jaaye, taaki header har baar na gino.

1. Pehla tab skip ho sakta hai.
2. Main landmark uska target hai.
3. Mouse user ko yeh link chhupi reh sakti hai jab tak focus na aaye.

**Edges:** Target agar focusable na ho to skip kahin nahi pahunchta.
:::

6. Focus order visual order se kaise milta hai?

:::answer
**Jawab:** Source order visual order jaisa hona chahiye. Positive tabIndex order ko todta hai aur baad ke controls ko ajeeb jagah bhejta hai.

1. Upar se neeche tab chale.
2. tabIndex 0 kabhi kabhi theek hai.
3. Positive tabIndex se bacho.

**Edges:** CSS se order badalne se keyboard alag raaste chalta hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. tab, enter, aur click ke labels print karo. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Ola ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Click ko keyboard action kyun nahi maante?
---
Seedha jawab yeh hai. Tab agle control pe jaata hai. Enter current control ko activate karta hai. Click is list mein nahi isliye rejected hai. tab next hai. Ola jaisa chhota scene yeh point pakad leta hai. enter activate hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Sirf click sunne wala div tab se nahi chalta. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. click rejected hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab button ho, Enter aur Space dono se chalao.
:::

:::qa
Dialog band hone pe focus kyun opener pe laute?
---
Seedha jawab yeh hai. Jis button ne dialog khola, band hone pe focus usi pe lautna chahiye. Khula dialog inside rehta hai. Bina opener ke rejected hai. back:book band dialog hai. Ola jaisa chhota scene yeh point pakad leta hai. inside khula dialog hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Focus body pe chhodna user ko shuru pe phenk deta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. khaali opener rejected hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab dialog band ho, opener yaad rakho.
:::

:::qa
Outline none kya nuksaan karta hai?
---
Seedha jawab yeh hai. Ring batati hai keyboard focus kahan hai. Use hatane se tab user ko pata nahi chalta ki Book pe hai ya nahi. Ring visible honi chahiye. Ola jaisa chhota scene yeh point pakad leta hai. Custom control pe ring khud lagti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Background se milti ring dikhti nahi. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Mouse user ke liye ring hatana keyboard user ko nuksaan karta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab CSS badlo, ring ko rakho.
:::

:::qa
Peeche ke page pe tab kyun nahi jaana chahiye?
---
Seedha jawab yeh hai. Jab dialog khula ho, tab uske andar ghoome. Peeche ka page focus na le. Escape band kare aur focus wapas aaye. inside ka matlab focus dialog mein hai. Ola jaisa chhota scene yeh point pakad leta hai. Escape close hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Pehla focus dialog ke andar hona chahiye, page pe nahi. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Band hone pe back:book hota hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab modal ho, tab ko andar rakho.
:::

:::qa
Har page pe header se guzarna kyun thakta hai?
---
Seedha jawab yeh hai. Skip link pehla tab stop ho sakti hai jo seedha main content pe le jaaye, taaki header har baar na gino. Pehla tab skip ho sakta hai. Ola jaisa chhota scene yeh point pakad leta hai. Main landmark uska target hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Target agar focusable na ho to skip kahin nahi pahunchta. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Mouse user ko yeh link chhupi reh sakti hai jab tak focus na aaye. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab header lamba ho, skip link rakho.
:::

:::qa
tabIndex 5 kyun nuksaan karta hai?
---
Seedha jawab yeh hai. Source order visual order jaisa hona chahiye. Positive tabIndex order ko todta hai aur baad ke controls ko ajeeb jagah bhejta hai. Upar se neeche tab chale. Ola jaisa chhota scene yeh point pakad leta hai. tabIndex 0 kabhi kabhi theek hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. CSS se order badalne se keyboard alag raaste chalta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Positive tabIndex se bacho. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab layout badlo, source order bhi badlo.
:::

