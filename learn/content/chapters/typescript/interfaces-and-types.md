---
title: "Interfaces aur types"
slug: interfaces-and-types
section: typescript
code: js
description: "Interface object shape ka naam hai. Type alias union ka naam ho sakta hai. Optional field narrow maangti hai."
tags: [typescript, interface, type-alias, optional]
---

## Introduction

Agar aap ek case dobara suna sako to samajh aa gaya hai ki An interface kya hai. Interface object shape ka naam hai, taaki checker program chalne se pehle dekh sake ki kaun si fields required hain. Uber rider ko name string aur numeric trip count se describe kiya ja sakta hai, aur missing name compile-time mark hai. Fields yaad se likho, phir wapas dekho. Jo field bhool gaye wahi checker bolega. Type alias bhi shape ka naam ho sakta hai. Type alias tab lo jab naam union ho, jaise ride ya reservation. Bolte waqt interface ko type alias se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Log expect karte hain ki interface page chalte waqt bhi ek value ki tarah maujood rahe. Naam baaki annotations ke saath erase ho jaata hai, isliye runtime pe sirf woh object hota hai jo aapne banaya. Check ke liye interface use karo, aur runtime guard tab use karo jab field optional ho ya bahar se aaye. Rider sample phone tab print karta hai jab string test pass ho, jo optional field ka runtime hissa hai. Interface shape ka compile-time naam hai. Runtime ka object alag fact hai.

## 1. Shape ka naam

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. In this lesson, it handles a rider name and the shape of a trip. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Shape ka naam
subtitle: Jaise Uber rider ke fields ko ek naam kaise milta hai dikhaye
nodes: Name | Trips | Shape
captions: string | number | both
pill: ok | focus
step: 1. Name | Rider ka naam string hota hai. | focus: 0
step: 2. Trips | Trip count number hoti hai. | focus: 1
step: 3. Shape | Dono fields milkar shape banati hain. | focus: 2
:::

### 1.1 Interface

:::steps
title: Interface
subtitle: Jaise Uber aur Interface
nodes: Name | Trips | Shape
captions: string | number | both
pill: ok | focus
step: 1. Name | Rider ka naam string hota hai. | focus: 0
step: 2. Trips | Trip count number hoti hai. | focus: 1
step: 3. Shape | Dono fields milkar shape banati hain. | focus: 2
:::

Rider shape woh idea hai jiska naam pehle lena chahiye. Rider interface name ko string aur trips ko number maang sakti hai, aur yahi pair poori shape hai. Jo Uber card naam bhool jaye use map banne se pehle mark kiya jayega, kyunki field required hai. Dimagh mein naam hatao aur dekho mark kahan aayega. Woh object pe aayega, map pe nahi. Yeh check compile time hai. Chalta hua app interface shabd nahi dekhta, sirf woh object jo check se paar hua. Bolte waqt required fields ko chalta hua object se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Rider naam ke saath banta hai aur trips field chhod di jaati hai kyunki zero optional laga. Zero asli number hai. Field chhodna zero store karne se alag fact hai. Trips ko object pe rakho chahe count zero ho, jab tak aapne field ko jaan kar optional na mark kiya ho. Naye Uber rider ke zero trips hone pe bhi trips field hoti hai, taaki card blank ki jagah 0 dikhaye. Required number field maujood honi chahiye chahe number zero ho.

### 1.2 Type alias

:::steps
title: Type alias
subtitle: Jaise Uber aur Type alias
nodes: Alias | Ride | Reserve
captions: name | km | slot
pill: ok | focus
step: 1. Alias | Type alias shape ya union ka naam hota hai. | focus: 0
step: 2. Ride | Ride branch kilometres print karti hai. | focus: 1
step: 3. Reserve | Reserve branch time slot print karti hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam A type alias hai. Type alias ek aisa naam deta hai jise aap reuse kar sako, aur plain interface se alag yeh do shapes ki union ka naam ho sakta hai. Uber trip alias kilometres wali ride ya slot wali reserve ho sakti hai, aur sample dono narrowed lines print karta hai. Agar naam ko or kehna ho to type alias chuno. Agar naam sirf fields ho to interface saaf choice hai. kind test us compile-time union ka runtime narrowing hai. Print dikhati hai kaun sa member bacha. Bolte waqt field list ko union ka naam se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Ride aur reserve ko ek interface mein thoonss diya jaata hai jo km aur slot dono maange. Yeh and hai, or nahi, isliye har trip pe dono facts honi chahiye aisa lagta hai. Do shapes banao aur union ke liye type alias, phir kind pe narrow karo. Live ride kilometres print karti hai, aur reservation slot print karti hai, jo TripKind dikhata hai. Agar value ek shape ya doosri ho, to main type alias se union ka naam deta hoon aur tag pe narrow karta hoon.

Yeh file plain Node hai. Type alias union ko naam de sakta hai, aur kind branch print hoti hai. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js TripKind.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function trip(value) {
  if (value.kind === "ride") return "narrowed:ride:" + value.km;
  if (value.kind === "reserve") return "narrowed:reserve:" + value.slot;
  return "rejected";
}
console.log(trip({ kind: "ride", km: 4 }));
console.log(trip({ kind: "reserve", slot: "18:00" }));
```

**Expected output**

```output
narrowed:ride:4
narrowed:reserve:18:00
```

## 2. Fields

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. In this lesson, it handles a rider name and the shape of a trip. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Fields
subtitle: Jaise Uber optional phone aur copy ka rule kaise kaam karta hai dikhaye
nodes: Mark | Absent | Present
captions: question | missing | digits
pill: ok | focus
step: 1. Mark | Question mark field ko optional banata hai. | focus: 0
step: 2. Absent | Phone na ho to sample missing print karta hai. | focus: 1
step: 3. Present | Khaali na hone wali string hi phone banti hai. | focus: 2
:::

### 2.1 Optional phone

:::steps
title: Optional phone
subtitle: Jaise Uber aur Optional phone
nodes: Mark | Absent | Present
captions: question | missing | digits
pill: ok | focus
step: 1. Mark | Question mark field ko optional banata hai. | focus: 0
step: 2. Absent | Phone na ho to sample missing print karta hai. | focus: 1
step: 3. Present | Khaali na hone wali string hi phone banti hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki An optional field kya hai. Optional field chhodi ja sakti hai, isliye uska type declared type ya missing value hai, aur use se pehle narrow karna hota hai. Uber card narrowed:Asha:90000 print karti hai jab phone ho, aur narrowed:Ravi:missing jab field gayab ho. Function ko ek baar phone ke saath aur ek baar bina phone ke call karo. Do alag prints ka matlab hai narrow ne dono shapes dekhi. Question mark compile time hai. typeof test runtime hai. Dono chahiye jab value form se aadhi bhari aaye. Bolte waqt question mark ko runtime test se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Khaali string ko phone number dikha diya jaata hai kyunki woh loose tareeke se maujood lagi. Khaali text phir bhi string hai, isliye jo test sirf type dekhe woh blank ko accept kar lega. Field ko dialable phone maanne se pehle string aur zero se badi length dono maango. Sample ki condition blank phone ko bhi missing print karke reject karti hai, jaise missing phone ko. Optional ka matlab hai yeh gayab ho sakti hai. Jo string present ho woh khaali bhi ho sakti hai, isliye main length check karta hoon.

Yeh file plain Node hai. Optional phone tabhi print hoti hai jab woh khaali string na ho. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js RiderCard.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function card(rider) {
  const phone = typeof rider.phone === "string" && rider.phone.length > 0 ? rider.phone : "missing";
  return "narrowed:" + rider.name + ":" + phone;
}
console.log(card({ name: "Asha", phone: "90000" }));
console.log(card({ name: "Ravi" }));
```

**Expected output**

```output
narrowed:Asha:90000
narrowed:Ravi:missing
```

### 2.2 Copy, mutate nahi

:::steps
title: Copy, mutate nahi
subtitle: Jaise Uber aur Copy, mutate nahi
nodes: Old | Copy | const
captions: shared | new | binding
pill: ok | focus
step: 1. Old | Purana object do screens share kar sakti hain. | focus: 0
step: 2. Copy | Badlav naye object pe likha jaata hai. | focus: 1
step: 3. const | const sirf binding ko rokta hai, fields ko nahi. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition A readonly habit hai. Readonly habit ka matlab hai shared object ki fields mat badlo. Use copy karo aur copy badlo. Jo Uber profile ek trip badhaye use naya rider object return karna chahiye, taaki receipt screen refresh tak purana count dekhe. Agar do variables ek object pe hon, to field write dono mein dikhegi. Copy doosri view ko stable rakhti hai. const yeh nahi deta. Woh naam ko rebind hone se rokta hai, aur plain JavaScript mein andar ki fields writable rehti hain. Bolte waqt const ko naya object se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Function us object pe rider.trips update kar deti hai jo use mila, kyunki woh chhota laga. Caller ke paas wahi object hai, isliye chhupi hui write us screen ko badal deti hai jiska function ne naam nahi liya. Naye count ke saath naya object return karo, aur argument ko waisa hi chhod do jaisa aaya tha. Jo trip counter copy return kare woh map aur receipt ko jaan kar update karne deta hai, surprise se nahi. Main shared rider ko field badalne se pehle copy karta hoon, kyunki const andar ki hifazat nahi karta.

## 3. Kaun sa naam

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. In this lesson, it handles a rider name and the shape of a trip. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Kaun sa naam
subtitle: Jaise Uber object ke liye interface aur union ke liye type dikhaye
nodes: Fields | Read | Check
captions: list | easy | required
pill: ok | focus
step: 1. Fields | Jab sirf fields hon to interface saaf hai. | focus: 0
step: 2. Read | Padhne wale ko shape ek jagah dikhti hai. | focus: 1
step: 3. Check | Required field ki kami mark ho jaati hai. | focus: 2
:::

### 3.1 Object ke liye interface

:::steps
title: Object ke liye interface
subtitle: Jaise Uber aur Object ke liye interface
nodes: Fields | Read | Check
captions: list | easy | required
pill: ok | focus
step: 1. Fields | Jab sirf fields hon to interface saaf hai. | focus: 0
step: 2. Read | Padhne wale ko shape ek jagah dikhti hai. | focus: 1
step: 3. Check | Required field ki kami mark ho jaati hai. | focus: 2
:::

Prefer an interface woh idea hai jiska naam pehle lena chahiye. Interface tab prefer karo jab aap ek object shape ka naam de rahe ho jise doosra code field by field bharega. Uber rider, driver, aur car har ek interface ho sakta hai, kyunki har ek fields ka bag hai, or nahi. Agar aap fields pe ungli rakh sako aur or shabd ki zaroorat na ho, to interface sada naam hai. Same naam ke do interface blocks TypeScript mein merge ho jaate hain. Beginners ko ek hi block rakhna chahiye taaki shape padhna aasan rahe. Bolte waqt ek block ko merged surprise se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Wahi interface naam do files mein khul jaata hai, aur ek field aa jaati hai jise kisi ne required nahi socha tha. Declaration merging blocks ko jod deta hai, isliye casual doosra block naam ke har user ke liye shape badal deta hai. Jab tak merging jaan kar na chahiye, ek naam pe ek interface block rakho, aur nayi fields ko required samajh kar review karo. Jo rider interface chupchap required badge field le le, woh har card ko mark karega jo badges ke baare mein na jaanta ho. Main ek interface block rakhta hoon taaki nayi field ek decision ho, aisi merge nahi jo maine dekhi hi na ho.

### 3.2 Union ke liye type

:::steps
title: Union ke liye type
subtitle: Jaise Uber aur Union ke liye type
nodes: Or | Tag | Read
captions: alias | kind | inside
pill: ok | focus
step: 1. Or | Jab or ho to type alias naam hai. | focus: 0
step: 2. Tag | Tag se aap member chunte ho. | focus: 1
step: 3. Read | Member ki field andar padhi jaati hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Union needs a type hai. Jab value ek shape ya doosri ho, type alias woh tool hai jo us union ka naam ek jagah de sake. Jo Uber trip live ride ya reservation ho woh type alias hai, aur sample use kind se narrow karta hai. Us or ko interface ke andar likhne ki koshish karo. Jaise hi or shabd aaye, type alias chahiye hoga. Do members ke liye aap phir bhi interfaces use kar sakte ho. Alias sirf unke beech ki choice ka naam hai. Bolte waqt member interfaces ko union alias se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Union bina naam ke chhod diya jaata hai, aur wahi or har function boundary pe copy ho jaata hai. Copy ki hui union drift karti hai. Ek function member jodta hai aur baaki purani list rakhte hain. Union ka naam ek baar type alias se rakho aur har boundary pe wahi naam reuse karo. Ride ya reserve ek alias hona chahiye taaki naya delivery member ek hi jagah jude. Main union ka naam ek baar rakhta hoon. Har function pe or copy karna wahi tarika hai jisase member bhool jaata hai.

## 4. Extra aur missing

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. In this lesson, it handles a rider name and the shape of a trip. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Extra aur missing
subtitle: Jaise Uber kam field aur zyada field checker ko kaise dikhti hai dikhaye
nodes: Need | Mark | Run
captions: name | editor | later
pill: ok | focus
step: 1. Need | Required field ka hona zaroori hai. | focus: 0
step: 2. Mark | Kami editor mein mark hoti hai. | focus: 1
step: 3. Run | Runtime pe gayab key undefined hoti hai. | focus: 2
:::

### 4.1 Missing field

:::steps
title: Missing field
subtitle: Jaise Uber aur Missing field
nodes: Need | Mark | Run
captions: name | editor | later
pill: ok | focus
step: 1. Need | Required field ka hona zaroori hai. | focus: 0
step: 2. Mark | Kami editor mein mark hoti hai. | focus: 1
step: 3. Run | Runtime pe gayab key undefined hoti hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki A missing field kya hai. Missing required field us object pe compile-time error hai jo aap bana rahe ho, kisi screen ke render se pehle. Bina naam ka Uber rider object editor mein mark hota hai, isliye map ko title guess nahi karna padta. Ise us key se compare karo jiska type ne zikr hi nahi kiya. Runtime pe JavaScript uske liye phir bhi undefined deta hai. Checker aapko missing required field se bachata hai. Woh us key ko nahi dekh sakta jo server build ke baad jode. Bolte waqt required gap ko late key se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Code rider.city padh leta hai kyunki kuch payloads mein city thi, chahe interface mein city na ho. JavaScript throw karne ki jagah undefined deta hai, isliye blank city ek khaali string jaisi lagti hai. Agar city dikhani hai to use shape mein jodo, warna use padhna band karo. Jo pickup card city chahe use city rider ya trip pe rakhni chahiye, optional field ki tarah aur narrow ke saath. Agar main field render karta hoon to woh field shape pe hai. Guess se aaya undefined city ka naam nahi hai.

### 4.2 Extra field

:::steps
title: Extra field
subtitle: Jaise Uber aur Extra field
nodes: Fresh | Wider | Keep
captions: object | variable | known
pill: ok | focus
step: 1. Fresh | Naye object pe extra key jaldi dikhti hai. | focus: 0
step: 2. Wider | Wider variable kabhi assign ho sakta hai. | focus: 1
step: 3. Keep | Jo matlab na ho use shape se bahar rakho. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition An extra field hai. Fresh object pe extra field aksar typo hoti hai, isliye checker us key ko mark kar sakta hai jo shape mein nahi hai. Fresh object ke roop mein likha Uber rider jisme tripps ki galat spelling ho, blank count banne se pehle mark ho sakta hai. Jo variable pehle se wider type ka ho woh kabhi wahan pass ho sakta hai jahan chhoti shape expect ho, kyunki known fields match karti hain. Pehle din har assignability rule yaad mat karo. Itna yaad rakho ki fresh typo wahi case hai jise checker pakde. Bolte waqt fresh typo ko wider variable se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Har server key interface pe copy kar di jaati hai taaki checker shaant rahe. Shape phir accident keys ko document karne lagti hai, aur UI un fields pe depend karne lagti hai jinka kisi ne promise nahi kiya. Payload ko us chhoti shape mein map karo jise aap use karna chahte ho, aur unknown keys ko peeche chhod do. Rider card ko name aur trips chahiye. Tracking blob us interface se bahar reh sakta hai jab tak kisi screen ko sach mein na chahiye. Main bahar ke data ko us shape mein map karta hoon jo main render karta hoon. Interface ko checker chup karane ke liye nahi badhata.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: An interface names the fields of an object. | Yeh shape ka compile-time naam hai.
line: A union gets a type alias, then I narrow on kind. | Or wale naam ko type alias chahiye hota hai.
line: An optional phone can be missing, so I narrow it. | Question mark ke baad bhi test hota hai.
line: const does not freeze the fields inside an object. | Binding rukti hai, andar ki fields nahi.
line: A required field should be present even when the number is zero. | Zero aur missing field alag cheezein hain.
line: I map outside data into the shape I render. | Checker ko chup karane ke liye shape nahi badhani chahiye.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Shape ka naam.** Rider shape woh idea hai jiska naam pehle lena chahiye. Rider interface name ko string aur trips ko number maang sakti hai, aur yahi pair poori shape hai. Jo Uber card naam bhool jaye use map banne se pehle mark kiya jayega, kyunki field required hai. Dimagh mein naam hatao aur dekho mark kahan aayega. Woh object pe aayega, map pe nahi. Yeh check compile time hai. Chalta hua app interface shabd nahi dekhta, sirf woh object jo check se paar hua. Bolte waqt required fields ko chalta hua object se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Fields.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki An optional field kya hai. Optional field chhodi ja sakti hai, isliye uska type declared type ya missing value hai, aur use se pehle narrow karna hota hai. Uber card narrowed:Asha:90000 print karti hai jab phone ho, aur narrowed:Ravi:missing jab field gayab ho. Function ko ek baar phone ke saath aur ek baar bina phone ke call karo. Do alag prints ka matlab hai narrow ne dono shapes dekhi. Question mark compile time hai. typeof test runtime hai. Dono chahiye jab value form se aadhi bhari aaye. Bolte waqt question mark ko runtime test se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Kaun sa naam.** Prefer an interface woh idea hai jiska naam pehle lena chahiye. Interface tab prefer karo jab aap ek object shape ka naam de rahe ho jise doosra code field by field bharega. Uber rider, driver, aur car har ek interface ho sakta hai, kyunki har ek fields ka bag hai, or nahi. Agar aap fields pe ungli rakh sako aur or shabd ki zaroorat na ho, to interface sada naam hai. Same naam ke do interface blocks TypeScript mein merge ho jaate hain. Beginners ko ek hi block rakhna chahiye taaki shape padhna aasan rahe. Bolte waqt ek block ko merged surprise se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Extra aur missing.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki A missing field kya hai. Missing required field us object pe compile-time error hai jo aap bana rahe ho, kisi screen ke render se pehle. Bina naam ka Uber rider object editor mein mark hota hai, isliye map ko title guess nahi karna padta. Ise us key se compare karo jiska type ne zikr hi nahi kiya. Runtime pe JavaScript uske liye phir bhi undefined deta hai. Checker aapko missing required field se bachata hai. Woh us key ko nahi dekh sakta jo server build ke baad jode. Bolte waqt required gap ko late key se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Interface kis cheez ka naam hai?

:::answer
**Jawab:** Interface object shape ka naam hai, jisme har field ka type likha hota hai.

1. Naam string hota hai aur trips number hoti hai.
2. Missing field compile time pe mark hoti hai.
3. Runtime pe missing key undefined hoti hai.

**Edges:** Shape ke bina padhi gayi key guess hoti hai.
:::

2. Type alias union ke liye kyun chahiye?

:::answer
**Jawab:** Object shape ke liye interface kaafi hai, aur union ko type alias ka naam chahiye.

1. Interface fields list karti hai.
2. Type alias ride ya reserve ko ek naam deta hai.
3. kind test us naam ke andar branch chunti hai.

**Edges:** Interface se or wala union seedha nahi banta.
:::

3. Optional field ka matlab kya hai?

:::answer
**Jawab:** Optional field gayab ho sakti hai, isliye use padhne se pehle narrow karna hota hai.

1. Question mark field ko required nahi rehne deta.
2. Sample Ravi ke liye missing print karta hai.
3. Khaali string ko number ki tarah phone mat maano.

**Edges:** Optional ka matlab yeh nahi ki value hamesha string hai.
:::

4. Readonly ka practical matlab kya hai?

:::answer
**Jawab:** Readonly ka matlab hai change ke liye naya object banao, purane ko chhedo mat.

1. Shared object ko badalna doosre screen ko surprise de sakta hai.
2. Copy pe naam badlo, original ko rehne do.
3. Yeh habit bug ko chhupaane se rokti hai.

**Edges:** const binding ko rokta hai, andar ki fields ko nahi.
:::

5. Extra field checker ko kyun khati hai?

:::answer
**Jawab:** Fresh object pe unknown field jaldi dikhti hai, kyunki aapne use galti se likha ho sakta hai.

1. Required field ki kami bhi mark hoti hai.
2. Wider variable kabhi assign ho sakta hai jab shape match kare.
3. Jo field padhni hai use shape pe rakho.

**Edges:** JavaScript extra key ko chupchap rakh leta hai.
:::

6. Interview mein interface ko ek line mein kaise kahoge?

:::answer
**Jawab:** Interface object ke fields ka naam hai, aur type alias tab jab union ya mix chahiye.

1. Pehle shape bolo, phir optional field.
2. Union ho to type alias ka naam lo.
3. Runtime guard ko alag se bolo, woh erase nahi hota.

**Edges:** Sirf interface bolna union wali trip ko cover nahi karta.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek rider object banao jisme phone ho aur ek jisme na ho, aur dono ko print karo. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Uber ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Interface aur ek object shape mein kya rishta hai?
---
Seedha jawab yeh hai. Interface object shape ka naam hai, jisme har field ka type likha hota hai. Naam string hota hai aur trips number hoti hai. Uber jaisa chhota scene yeh point pakad leta hai. Missing field compile time pe mark hoti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Shape ke bina padhi gayi key guess hoti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Runtime pe missing key undefined hoti hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab card banaye, required fields likho aur optional ko narrow karo.
:::

:::qa
Interface aur type alias mein roz ka farak kya hai?
---
Seedha jawab yeh hai. Object shape ke liye interface kaafi hai, aur union ko type alias ka naam chahiye. Interface fields list karti hai. Uber jaisa chhota scene yeh point pakad leta hai. Type alias ride ya reserve ko ek naam deta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Interface se or wala union seedha nahi banta. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. kind test us naam ke andar branch chunti hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab do trip shapes hon, type alias banao aur kind se narrow karo.
:::

:::qa
Phone optional ho to use kaise padhoge?
---
Seedha jawab yeh hai. Optional field gayab ho sakti hai, isliye use padhne se pehle narrow karna hota hai. Question mark field ko required nahi rehne deta. Uber jaisa chhota scene yeh point pakad leta hai. Sample Ravi ke liye missing print karta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Optional ka matlab yeh nahi ki value hamesha string hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Khaali string ko number ki tarah phone mat maano. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab phone na ho, card pe missing dikhao aur call button mat dikhao.
:::

:::qa
Rider object ko direct mutate kyun na karein?
---
Seedha jawab yeh hai. Readonly ka matlab hai change ke liye naya object banao, purane ko chhedo mat. Shared object ko badalna doosre screen ko surprise de sakta hai. Uber jaisa chhota scene yeh point pakad leta hai. Copy pe naam badlo, original ko rehne do. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. const binding ko rokta hai, andar ki fields ko nahi. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Yeh habit bug ko chhupaane se rokti hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab trip count badhe, naya object return karo jisme naya count ho.
:::

:::qa
Fresh object aur wider variable mein farak kya hai?
---
Seedha jawab yeh hai. Fresh object pe unknown field jaldi dikhti hai, kyunki aapne use galti se likha ho sakta hai. Required field ki kami bhi mark hoti hai. Uber jaisa chhota scene yeh point pakad leta hai. Wider variable kabhi assign ho sakta hai jab shape match kare. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. JavaScript extra key ko chupchap rakh leta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Jo field padhni hai use shape pe rakho. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab server extra key bheje, use shape se alag rakho jab tak uska matlab na ho.
:::

:::qa
Aap interface kab choose karoge aur type kab?
---
Seedha jawab yeh hai. Interface object ke fields ka naam hai, aur type alias tab jab union ya mix chahiye. Pehle shape bolo, phir optional field. Uber jaisa chhota scene yeh point pakad leta hai. Union ho to type alias ka naam lo. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Sirf interface bolna union wali trip ko cover nahi karta. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Runtime guard ko alag se bolo, woh erase nahi hota. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab poochein, rider interface dikhao aur ride ya reserve type dikhao.
:::

