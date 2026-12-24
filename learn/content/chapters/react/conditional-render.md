---
title: "Conditional render"
slug: conditional-render
section: react
code: js
description: "if aur ternary is render ka description chunte hain. loading, empty, aur ready alag hain. count && label zero ko 0 dikha sakta hai."
tags: [react, conditional, ternary, empty]
---

## Introduction

Conditional rendering ka matlab hai ki component current state ke hisaab se alag UI description return kare, `if` statements ya ternary expression use karke. Amazon cart request chalte waqt `loading` print karta hai, ready hone par agar item na ho to `empty`, aur item hone par `ready:Kindle`. Hamesha `item` padhne se pehle `status` check karo, kyunki loading ke dauran `null` item ka matlab khaali cart nahi hota. Isi tarah `&&` tabhi safe hai jab uski left side ek asli boolean ho, kyunki `0` falsy hota hai aur screen par literal `0` bankar dikh sakta hai. `if` branches aur `&&` shortcuts ko alag-alag samjho.

Kabhi `count && <Badge />` mat likho, warna cart khaali hone par shoppers ko icon ke bagal mein ek akela `0` dikhega. Kyunki left side falsy hone par `&&` wahi left value return kar deta hai, React number `0` render kar deta hai. Uski jagah `count > 0 && <Badge />` likho, ya `if` use karke `empty` return karo—jaisa hamara Amazon sample `raw(0)` ke liye `0` aur `fixed(0)` ke liye `empty` print karke dikhata hai.

## 1. Teen branches

### 1.1 Status pehle

Hamesha pehle `status` par branch karo: sirf `ready` state mein bina item ke hona hi asli `empty` hai, jabki item hone par `ready` aur item ka naam dikhta hai. Hamara Amazon sample teen objects ke liye `loading`, `empty` aur `ready:Kindle` usi order mein print karta hai; agar pehli line `empty` aati, to samjho loading check chhoot gaya. Yeh seedha data-fetching chapter se judta hai, jahan yahi states UI banti hain.

Jab bhi `item` `null` ho to bina `status` dekhe `empty` return mat karo, khaaskar loading ke dauran. Kyunki `null` initial value bhi hai aur empty value bhi, isliye `status` hi dono mein farq batata hai—`item` dekhne se pehle `loading` check karo taaki Amazon cart spinner request ke beech mein "your cart is empty" na dikha de.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Loading, empty, aur ready teeno alag branches hain. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js CartBranch.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function show(state) {
  if (state.status === "loading") return "loading";
  if (!state.item) return "empty";
  return "ready:" + state.item;
}
console.log(show({ status: "loading", item: null }));
console.log(show({ status: "ready", item: null }));
console.log(show({ status: "ready", item: "Kindle" }));
```

**Expected output**

```output
loading
empty
ready:Kindle
```

### 1.2 if ya ternary

Do outcomes ke liye ternary expression saaf aur padhne layak rehta hai, jabki teen ya zyada outcomes ke liye `if` statements aur early returns behtar hain. Amazon header "Sign in" aur account name ke beech ternary se toggle kar sakta hai, jabki `loading`, `empty` aur cart view `if` blocks mein hone chahiye. Agar ternary samajhne ke liye comment likhna pade, to woh zyada nested ho gaya hai—har return ko ek saaf UI description rakho.

`loading`, `error`, `empty` aur item sab ko ek hi line mein nested ternary se handle karne se bacho. Question marks badhte jaate hain aur ek missing colon galat branch tod deta hai; har state ke liye ek block mein early `if` return use karo taaki Amazon cart logic padhne aur test karne mein aasan rahe.

## 2. Zero aur &&

### 2.1 Falsy left

`&&` operator hamesha `true` ya `false` return nahi karta: jab bhi left side falsy hoti hai, woh wahi left value seedha return kar deta hai. Hamare Amazon sample mein `raw(0)` `0` return karta hai—jise React screen par paint kar deta hai—jabki `fixed(0)` `"empty"` return karta hai. `0`, empty string aur `NaN` aam taur par aisi gadbad karte hain, jabki `null` aur `undefined` kuch render nahi karte aur bug chhupa dete hain.

Badge par `count && <span>{count}</span>` mat likho, kyunki `0` ek valid count bhi hai aur falsy bhi, isliye `&&` use UI mein leak kar deta hai. Pehle explicitly compare karo: `count > 0 && <span>{count}</span>`, taaki Amazon cart badge zero par gayab ho jaye aur icon ke bagal mein `0` na dikhe.

Yeh file ek concept model hai, asli React ya Next runtime nahi. count && label zero ko 0 dikha deta hai, if count > 0 empty rakhta hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js ZeroAnd.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function raw(count) {
  const value = count && ("items:" + count);
  return String(value);
}
function fixed(count) {
  if (count > 0) return "items:" + count;
  return "empty";
}
console.log(raw(0));
console.log(raw(2));
console.log(fixed(0));
console.log(fixed(2));
```

**Expected output**

```output
0
items:2
empty
items:2
```

### 2.2 Boolean banao

Jab `&&` ki left side ek asli boolean (`true` ya `false`) hoti hai, to `&&` ya to right side ko skip karta hai ya use return karta hai, bina `0` leak kiye. Hamara Amazon `fixed` path `empty` ya `items:2` print karta hai, kabhi akela digit nahi. Yahan `Boolean(count)` bhi confuse kar sakta hai—`count > 0` likho taaki code seedhe us baat se match kare jo aap bolte ho: badge tab dikhao jab count zero se bada ho.

Code review mein `count !== 0 && badge` par dhyan rakho, jo kisi bug se negative count aane par bhi badge dikha dega. Hamesha wahi exact comparison likho jo product ki requirement se match kare: Amazon cart ke items ke liye `count > 0`.

## 3. Hooks se pehle

### 3.1 Order

Aap `loading` state ke liye early return kar sakte ho, lekin sirf component ke saare hooks call ho jaane ke baad, taaki har render par hooks ka order same rahe. Amazon cart upar coupon ke liye `useState` call kar sakta hai, `loading` par early return kare, aur baad ke render par items return kare. Early `return` ke neeche rakha koi bhi hook loading render par skip ho jayega, jisse hook slots khisak jayenge aur React ki state tracking toot jayegi.

Yeh soch kar `useEffect` ko `if (loading) return` ke baad mat rakho ki fetch tabhi chalna chahiye jab data ready ho. Loading render par hook skip hone se call order badal jaata hai—`useEffect` ko hamesha early returns ke upar bina condition call karo, aur condition effect ke andar rakho.

### 3.2 Ek return

Jab screen ke kisi hisse ko kuch bhi render nahi karna ho to `null` return karo, jab user ko empty state dikhana ho to ek saaf message return karo, aur kabhi akela `0` return mat karo. Amazon ek chhupe hue badge ke liye `null` return kar sakta hai jabki khaali cart page ke liye "empty" message—hamesha wahi return chuno jo screen ke us hisse ke kaam se match kare.

Poore khaali cart page ke liye `null` return mat karo, warna user bina kisi wajah ke ek blank white screen dekhta rahega. `null` kisi hisse ko chhupane ke liye hai (jaise optional decorative badge), jabki khaali Amazon cart page par shopper ko batane ke liye words hone chahiye ki cart khaali hai.

## 4. Kaise bolein

### 4.1 Do misaal

Hamari Amazon files ke do examples poori baat saaf kar dete hain: `loading` vs `empty` vs `Kindle`, aur `raw(0)` vs `empty`. Pehle `status` check karne ki baat karo, phir samjhao ki `&&` ko boolean left side kyun chahiye, aur hooks par sawal aaye to jod do ki early returns saare hook calls ke baad aate hain.

Yeh mat kaho ki "hum har jagah `&&` use karte hain kyunki woh chhota padta hai." Chhota code tab kaam ka nahi jab screen par `0` dikhne lage—pehle `0` wala case dikhao aur phir `count > 0` comparison se uska fix batao.

### 4.2 Model

Yeh Node stand-in JSX tags render karne ki bajaye chuni hui branch print karta hai, taaki dhyan is par rahe ki aapka logic kaun sa description chunta hai. `CartBranch.js` aur `ZeroAnd.js` Amazon-themed teaching files hain, koi private cart API nahi; asli app mein aap bilkul isi `if` structure se JSX return karoge.

`ZeroAnd.js` ke output mein aaye `0` ko koi business metric mat samjho—woh bas JavaScript ki falsy value hai jo `count` zero hone par `&&` return karta hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: I check loading before I call the cart empty. | Null item loading ke dauran empty nahi hota.
line: A ternary is for two branches. Three branches use if. | Nested ternary padhna mushkil hota hai.
line: count && label can render the number 0. | Zero falsy hai aur screen pe dikh sakta hai.
line: I compare count > 0 before I use &&. | Left side boolean honi chahiye.
line: Hooks stay above any early return. | Return ke neeche hook order todta hai.
line: null hides a badge. An empty page still needs a sentence. | Blank cart page user ko kuch nahi batati.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Teen branches.** Status then item woh idea hai jiska naam pehle lena chahiye. Pehle status pe branch karo. Sirf ready state bina item ke empty hai. Maujood item ready plus naam hai. Amazon teen objects ke liye loading, empty, aur ready:Kindle usi order mein print karta hai. Agar pehli line empty hoti, to loading check chhoot gaya hota. Yeh data-fetching chapter se milta hai. Conditional render wahi states ko UI banata hai. Bolte waqt status ko item se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Zero aur &&.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki && returns a value kya hai. && hamesha true ya false return nahi karta. Agar left falsy ho, woh wahi left value return karta hai. Amazon ka raw(0) 0 hai, jise React paint kar sakta hai. fixed(0) empty shabd hai. 0, khaali string, aur NaN aam surprises hain. null aur undefined kuch render nahi karte, jo bug chhupa deta hai. Sample raw value print karta hai taaki aap 0 ko screen se pehle dekh sako. Bolte waqt left value ko boolean se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Hooks se pehle.** Return after hooks woh idea hai jiska naam pehle lena chahiye. Aap loading ke liye early return kar sakte ho, lekin tab jab har hook call ho chuka ho, taaki order stable rahe. Amazon cart coupon ke liye useState call kar sakta hai, phir loading return kare, aur baad mein items. loading return ke neeche ka hook loading render pe gayab ho jaata hai aur slots khiska deta hai. Yeh rules-of-hooks chapter hai jo conditional UI pe lagta hai. Bolte waqt hooks ko early return se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Two examples kya hai. Ek example loading, empty, aur Kindle hai. Doosra raw 0 aur empty hai. Amazon ki do files interview ke jawab ke liye kaafi hain. Pehle status kaho, phir kaho && ko boolean chahiye. Agar woh hooks poochein, jod do ki returns hook calls ke baad aate hain. Bolte waqt cart ko zero se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **5. Edge.** Teen states ko ek ternary mein ghusedna padhna mushkil karta hai.

## Practice Questions

1. Conditional render kya hai?

:::answer
**Jawab:** Conditional render if ya ternary se decide karta hai ki is render mein kaun sa description return ho.

1. loading pehli line hai.
2. empty tab hai jab item null ho aur status ready ho.
3. ready:Kindle item hone pe hai.

**Edges:** Teen states ko ek ternary mein ghusedna padhna mushkil karta hai.
:::

2. count && label zero pe kya dikhata hai?

:::answer
**Jawab:** Zero falsy hai, isliye count && label number 0 return karta hai jo screen pe 0 dikh sakta hai.

1. raw(0) string 0 hai.
2. raw(2) items:2 hai.
3. fixed(0) empty hai.

**Edges:** Boolean false bhi screen pe false likh sakta hai.
:::

3. Loading aur empty ko kaise alag rakhein?

:::answer
**Jawab:** Status pehle dekho. loading ho to spinner, ready aur item na ho to empty.

1. loading line item null ke saath bhi loading hai.
2. ready aur null empty hai.
3. Kindle ready hai.

**Edges:** Sirf !item check loading ko empty bana deta hai.
:::

4. Ternary kab saaf hai?

:::answer
**Jawab:** Ternary do branches ke liye saaf hai, jaise logged in ho to naam warna sign in.

1. Condition ek sawal ho.
2. Dono branches chhote hon.
3. Teesri state aaye to if likho.

**Edges:** Nested ternary padhai ko tod deta hai.
:::

5. Early return kya karta hai?

:::answer
**Jawab:** Early return us branch ko khatam karta hai, isliye baad ka code us state pe nahi chalta.

1. loading return spinner hai.
2. Uske baad wala code ready ke liye hai.
3. Har return ek description hai.

**Edges:** Hook ko early return ke baad rakhna rules todta hai.
:::

6. 0 ko screen pe kaise chhupayein?

:::answer
**Jawab:** Count > 0 boolean hai, isliye && uspe 0 nahi chhodta. Number pe && 0 chhod sakta hai.

1. raw zero dikhata hai.
2. fixed empty dikhata hai.
3. items:2 dono mein ready hai.

**Edges:** String 0 bhi alag case hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek show function likho jo loading, empty, aur ready:Kindle print kare, aur count 0 pe empty print karo. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Amazon ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Screen ek hi return mein alag UI kaise dikhati hai?
---
Seedha jawab yeh hai. Conditional render if ya ternary se decide karta hai ki is render mein kaun sa description return ho. loading pehli line hai. Amazon jaisa chhota scene yeh point pakad leta hai. empty tab hai jab item null ho aur status ready ho. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Teen states ko ek ternary mein ghusedna padhna mushkil karta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. ready:Kindle item hone pe hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab states teen se zyada hon, if statements use karo.
:::

:::qa
&& galat kab ho jaata hai?
---
Seedha jawab yeh hai. Zero falsy hai, isliye count && label number 0 return karta hai jo screen pe 0 dikh sakta hai. raw(0) string 0 hai. Amazon jaisa chhota scene yeh point pakad leta hai. raw(2) items:2 hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Boolean false bhi screen pe false likh sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. fixed(0) empty hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab zero valid ho, if count > 0 likho.
:::

:::qa
null item loading bhi ho sakta hai aur empty bhi?
---
Seedha jawab yeh hai. Status pehle dekho. loading ho to spinner, ready aur item na ho to empty. loading line item null ke saath bhi loading hai. Amazon jaisa chhota scene yeh point pakad leta hai. ready aur null empty hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Sirf !item check loading ko empty bana deta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Kindle ready hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab cart load ho raha ho, empty cart mat kaho.
:::

:::qa
Do branches ke liye ternary theek kyun hai?
---
Seedha jawab yeh hai. Ternary do branches ke liye saaf hai, jaise logged in ho to naam warna sign in. Condition ek sawal ho. Amazon jaisa chhota scene yeh point pakad leta hai. Dono branches chhote hon. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Nested ternary padhai ko tod deta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Teesri state aaye to if likho. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab sirf do UI hon, ternary rakho.
:::

:::qa
Loading return ke baad ready code kyun nahi chalta?
---
Seedha jawab yeh hai. Early return us branch ko khatam karta hai, isliye baad ka code us state pe nahi chalta. loading return spinner hai. Amazon jaisa chhota scene yeh point pakad leta hai. Uske baad wala code ready ke liye hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Hook ko early return ke baad rakhna rules todta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Har return ek description hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab loading ho, hooks ke baad return karo.
:::

:::qa
Boolean condition && se behtar kab hai?
---
Seedha jawab yeh hai. Count > 0 boolean hai, isliye && uspe 0 nahi chhodta. Number pe && 0 chhod sakta hai. raw zero dikhata hai. Amazon jaisa chhota scene yeh point pakad leta hai. fixed empty dikhata hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. String 0 bhi alag case hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. items:2 dono mein ready hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab badge ho, count > 0 && badge likho.
:::

