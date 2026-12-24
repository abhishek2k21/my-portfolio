---
title: "Data fetching"
slug: data-fetching
section: react
code: js
description: "Fetch screen ki chaar states hain: loading, error, empty, aur ready. Purani request ka jawab stale hota hai. Fetch effect mein hota hai."
tags: [react, fetch, loading, empty]
---

## Introduction

Data-fetching screen ki chaar alag states hoti hain: request chalte waqt `loading`, fail hone par `error`, zero items ke saath safal hone par `empty`, aur items maujood hone par `ready`. Hamara PhonePe balance sample `loading`, `error:network`, `empty`, aur `ready:1` chaar alag outputs print karta hai. Khaali array ko kabhi error mat maano—request safal rahi, bas dikhane ke liye kuch nahi hai. Kyunki fetch paint ke baad network se baat karta hai, yeh `useEffect` mein (ya manual refresh ke liye event handler mein) jaata hai. `loading` aur `empty` ko alag-alag samjho.

Loading, empty aur error teeno ko ek hi `isLoading` boolean se mat chalaao. Jab `isLoading` `false` hota hai, to UI yeh nahi samajh paati ki request data ke saath safal hui, khaali wallet ke saath safal hui, ya fail hui—ek explicit `status` string (`loading`, `error`, `empty`, ya `ready`) rakho taaki PhonePe screen error par retry button dikha sake aur khaali wallet par nahi.

## 1. Chaar states

### 1.1 Status

`items.length` dekhne se pehle hamesha `status` check karo. Jab `status` `"loading"` ho to array ko ignore karo; `"error"` par error message dikhao; aur `"empty"` sirf tab maano jab `status` `"ready"` ho aur `length === 0` ho. PhonePe `loading`, `error:network`, `empty`, aur `ready:1` print karta hai. Pehle `length` check karne par shuruati khaali array request chalte waqt hi `"empty"` dikhne lagega.

Jab `status` abhi `"loading"` ho to sirf isliye "no transactions" mat dikhao kyunki shuruati `items` array khaali hai. Pehle `status === "loading"` check karo, aur uske baad `error`, `empty`, aur `ready` handle karo taaki PhonePe history page rows, empty message ya retry dikhane se pehle spinner dikhaye.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Screen loading, error, empty, aur ready chaar alag lines hain. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js BalanceView.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function view(state) {
  if (state.status === "loading") return "loading";
  if (state.status === "error") return "error:" + state.message;
  if (!state.items || state.items.length === 0) return "empty";
  return "ready:" + state.items.length;
}
console.log(view({ status: "loading", items: [] }));
console.log(view({ status: "error", message: "network", items: [] }));
console.log(view({ status: "ready", items: [] }));
console.log(view({ status: "ready", items: ["a"] }));
```

**Expected output**

```output
loading
error:network
empty
ready:1
```

### 1.2 Error aur empty

Error text aur empty text ke do alag kaam hote hain: error retry ka option deta hai, jabki empty state shanti se batata hai ki abhi kuch nahi hai. Bina transactions wala PhonePe wallet `"empty"` hai, jabki fail hui request `"error:network"` hai. Khaali wallet par retry button dikhane se user ko lagta hai ki kuch na hona bhi koi failure hai.

Dono branches ke liye ek hi "Something went wrong" text mat dikhao, warna user samajh nahi payega ki retry kare ya uske account mein koi activity hi nahi hai. Saaf alag copy likho—error ke liye Retry button ke saath "Could not load balance", aur empty state ke liye bina retry ke "No transactions yet".

## 2. Stale request

### 2.1 Latest id

Har fetch ko ek badhti hui ID do, aur jab response aaye to agar nayi fetch shuru ho chuki ho to purane response ko ignore kar do. Hamara PhonePe sample pehli request ID ke liye `stale` aur doosri ke liye `empty` (jisne zero items maange) print karta hai. Network responses hamesha us order mein nahi aate jis order mein bheje gaye the, aur user sirf latest request ka wait kar raha hota hai.

Har aane wale response par bina check kiye `setState` mat chalao, warna ek slow purana response naye result ko overwrite kar dega. State update karne se pehle response ki `id` ko `latest` se compare karo taaki PhonePe filter kabhi naye empty result ke upar kal ki rows na dikha de.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Purani request ka jawab stale hai, nayi request empty dikha sakti hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js StaleFetch.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
let latest = 0;
function start() {
  latest += 1;
  return latest;
}
function apply(id, status, count) {
  if (id !== latest) return "stale";
  if (status === "error") return "error";
  if (count === 0) return "empty";
  return "ready:" + count;
}
const first = start();
const second = start();
console.log(apply(first, "ready", 3));
console.log(apply(second, "ready", 0));
```

**Expected output**

```output
stale
empty
```

### 2.2 Effect mein fetch

Render ke dauran network request shuru karne se woh har render par fire ho sakti hai; uski jagah use paint ke baad `useEffect` mein shuru karo (stale responses ignore karne ke cleanup ke saath) ya manual refresh ke liye click handler mein. PhonePe balance effect account ID par depend karta hai, `loading` set karta hai, aur response aane par `ready` ya `error` par jaata hai.

Returned description mein balance dikhane ke chakkar mein component body ke andar seedha `fetch` call mat karo. Render ko pure rehna chahiye—state mein jo status hai use render karo, aur `fetch` ko `useEffect` ya event handler ke andar chalao.

## 3. Purana data

### 3.1 Pehli load

Pehli load par dikhane ke liye kuch nahi hota isliye full loading screen sahi hai; lekin baad ke refresh par purani rows ko screen par rakho aur saath mein ek chhota busy indicator dikhao. Jo PhonePe balance pehle se transactions dikha raha ho, user ke pull-to-refresh karne par use blank screen flash nahi karni chahiye.

Har baar `loading` `true` hone par `items` ko `[]` par clear mat karo, warna har refresh par list blink karegi. Jab tak yeh pehli load na ho tab tak purane `items` banaye rakho aur ek alag `refreshing` flag rakho, taaki PhonePe pichhle balance ke saath ek chhota spinner dikha sake.

### 3.2 Retry

Retry nayi ID ke saath ek nayi request shuru karta hai, `loading` ya `refreshing` set karta hai, aur kisi bhi purani in-flight response ko ignore karta hai. Jab tak woh latest request loading mein ho tab tak retry button disable rakho taaki baar-baar taps ek ke upar ek jama na hon.

Retry par kabhi purani request ID reuse mat karo, warna stale check retry ke response ko bhi purana maan kar gira dega. Hamesha `start()` call karke `latest` badhao, aur response tabhi apply karo jab uski ID abhi bhi `latest` se match kare.

## 4. Kaise bolein

### 4.1 Chaar naam

Kisi bhi fetching library ka naam lene se pehle chaar UI states—`loading`, `error`, `empty`, aur `ready`—batao. PhonePe ke chaar output lines iska saaf example hain, aur agar fast filters par sawal aaye to stale responses ignore karne wali baat jod do.

Bina `empty` ka zikr kiye seedha kisi data-fetching library par mat koodo. Bhale hi koi helper library requests cache kar rahi ho, aapki UI ko phir bhi chaaron states par saaf branch karna padta hai—jisme ek shant empty-wallet message bhi shamil hai.

### 4.2 Model

Yeh Node stand-in bina asli HTTP calls kiye branch labels (`loading`, `error:network`, `empty`, `ready:1`, `stale`) print karta hai. `BalanceView.js` aur `StaleFetch.js` chaar states aur race-condition guard ko model karte hain; asli app mein response aane par `useEffect` yahi status values set karta hai.

In teaching labels ko kisi asli PhonePe API response ka format mat batao. Yeh sirf ek balance screen par state transitions samjhane ke liye teaching labels hain.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Loading, error, empty, and ready are four different states. | Khaali list error nahi hoti.
line: I read status before I read the length. | Loading pe empty mat dikhao, yeh jaldi hai.
line: An older response is stale if a newer request started. | Slow network purana data baad mein la sakta hai.
line: I start fetch in an effect, not during render. | Render ko pure rehna chahiye.
line: On refresh I keep the old rows and show a small busy flag. | Poori screen ka spinner jhatka deta hai.
line: Retry starts a new id, and only that id may write the screen. | Purani id ignore honi chahiye.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Chaar states.** Status first woh idea hai jiska naam pehle lena chahiye. Length se pehle status padho. Loading array ko ignore karti hai. Error message dikhati hai. Ready aur length zero empty hai. PhonePe loading, phir error:network, phir empty, phir ready:1 print karta hai. Agar aap length pehle check karo, to khaali initial array wali loading jaldi empty dikhegi. Sample branch ka concept-model hai, asli fetch nahi. CI network call nahi karti. Bolte waqt status ko length se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Stale request.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki A request id kya hai. Har fetch ek id leti hai. Jab response aaye, use ignore karo agar nayi fetch shuru ho chuki ho. PhonePe pehli id ke liye stale print karta hai aur doosri ke liye empty, jisne zero items maange. Slow response zyada sach nahi hota. Latest request wahi hai jiska user wait kar raha hai. Yahi stale idea autocomplete ka hai. Balance refresh bhi race kar sakti hai. Bolte waqt purani id ko latest id se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Purana data.** Keep previous data woh idea hai jiska naam pehle lena chahiye. Pehli load pe dikhane ko kuch nahi hota, isliye loading screen sahi hai. Refresh purani rows rakh sakti hai aur busy mark kar sakti hai. Jo PhonePe balance pehle se rows dikha raha ho use blank page flash nahi karna chahiye jab user refresh kare. Agar items.length zero se badi ho, list ko full-screen spinner se mat badlo. Refresh ke dauran error rows rakh kar chhota message dikha sakti hai, ya unhe hata sakti hai agar data ab bharose layak na rahe. Bolte waqt pehli load ko refresh se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki The four names kya hai. Libraries se pehle loading, error, empty, aur ready bolo. States hi design hain. PhonePe balance ka jawab chaar printed lines ko example bana sakta hai. Agar aap sirf useEffect aur fetch kaho, to aapne woh chhod diya jo user dekhta hai. Phir ek sentence stale response ki jod do agar woh tez filters poochein. Bolte waqt chaar states ko library se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **5. Edge.** Khaali array ko error mat kaho.

## Practice Questions

1. Loading, error, aur empty alag kyun hain?

:::answer
**Jawab:** Loading data aa raha hai, error fail hai, empty safal zero hai, ready items hain.

1. Pehli line loading hai.
2. error:network alag hai.
3. empty aur ready:1 alag hain.

**Edges:** Khaali array ko error mat kaho.
:::

2. Stale response kya hai?

:::answer
**Jawab:** Stale response woh jawab hai jo purani request ka hai, jab ek nayi request already shuru ho chuki ho.

1. Pehli id stale print karti hai.
2. Doosri id empty print karti hai.
3. latest id hi screen likhti hai.

**Edges:** Slow network purana data baad mein la sakta hai.
:::

3. Effect mein fetch kyun rakhte hain?

:::answer
**Jawab:** Fetch effect mein hota hai kyunki woh bahar ki duniya se sync hai, render ke dauran nahi.

1. Render description return kare.
2. Effect request shuru kare.
3. Cleanup ya latest id purani request rok sake.

**Edges:** Render mein fetch har render pe request bhej sakta hai.
:::

4. Error message kya dikhana chahiye?

:::answer
**Jawab:** Error mein retry ka rasta hona chahiye, empty mein yeh batana chahiye ki data aaya aur kuch nahi tha.

1. error:network fail hai.
2. empty zero items hai.
3. Retry sirf error pe dikhao.

**Edges:** Generic something went wrong empty ko bhi dhak leta hai.
:::

5. Loading pe purana data rakhna kab theek hai?

:::answer
**Jawab:** Pehli load pe loading dikhao, refresh pe purana data rakho aur chhota busy flag dikhao.

1. status loading aur items khali pehli load hai.
2. items maujood hon to unhe chhupao mat.
3. Error aaye to purana data reh sakta hai aur message dikhe.

**Edges:** Har refresh pe poori screen spinner karna jhatka deta hai.
:::

6. Race condition list mein kya hai?

:::answer
**Jawab:** Jo request sabse baad shuru hui woh jeetni chahiye, usse pehle wali stale hai.

1. start id badhati hai.
2. purani id stale return karti hai.
3. nayi id screen ka status likhti hai.

**Edges:** Response time order start order nahi hota.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek view function likho jo loading, error:network, empty, aur ready:1 print kare. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh PhonePe ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Fetch screen ki chaar states kya hain?
---
Seedha jawab yeh hai. Loading data aa raha hai, error fail hai, empty safal zero hai, ready items hain. Pehli line loading hai. PhonePe jaisa chhota scene yeh point pakad leta hai. error:network alag hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Khaali array ko error mat kaho. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. empty aur ready:1 alag hain. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab balance na ho aur request khatam ho, empty dikhao.
:::

:::qa
Purani request nayi screen ko kyun nahi likhti?
---
Seedha jawab yeh hai. Stale response woh jawab hai jo purani request ka hai, jab ek nayi request already shuru ho chuki ho. Pehli id stale print karti hai. PhonePe jaisa chhota scene yeh point pakad leta hai. Doosri id empty print karti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Slow network purana data baad mein la sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. latest id hi screen likhti hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab user dobara fetch kare, purane jawab ko ignore karo.
:::

:::qa
Render ke andar fetch kya bigadta hai?
---
Seedha jawab yeh hai. Fetch effect mein hota hai kyunki woh bahar ki duniya se sync hai, render ke dauran nahi. Render description return kare. PhonePe jaisa chhota scene yeh point pakad leta hai. Effect request shuru kare. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Render mein fetch har render pe request bhej sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Cleanup ya latest id purani request rok sake. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab balance id badle, effect dubara chalao aur purana ignore karo.
:::

:::qa
Network fail aur empty account ek jaise kyun nahi?
---
Seedha jawab yeh hai. Error mein retry ka rasta hona chahiye, empty mein yeh batana chahiye ki data aaya aur kuch nahi tha. error:network fail hai. PhonePe jaisa chhota scene yeh point pakad leta hai. empty zero items hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Generic something went wrong empty ko bhi dhak leta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Retry sirf error pe dikhao. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab message network ho, retry button do.
:::

:::qa
Refresh pe spinner poori screen kyun na mitaaye?
---
Seedha jawab yeh hai. Pehli load pe loading dikhao, refresh pe purana data rakho aur chhota busy flag dikhao. status loading aur items khali pehli load hai. PhonePe jaisa chhota scene yeh point pakad leta hai. items maujood hon to unhe chhupao mat. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Har refresh pe poori screen spinner karna jhatka deta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Error aaye to purana data reh sakta hai aur message dikhe. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab balance refresh ho, purani rows rakho.
:::

:::qa
Do requests mein se kaun si jeetni chahiye?
---
Seedha jawab yeh hai. Jo request sabse baad shuru hui woh jeetni chahiye, usse pehle wali stale hai. start id badhati hai. PhonePe jaisa chhota scene yeh point pakad leta hai. purani id stale return karti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Response time order start order nahi hota. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. nayi id screen ka status likhti hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab doosra fetch shuru ho, pehle wale apply ko ignore karo.
:::

