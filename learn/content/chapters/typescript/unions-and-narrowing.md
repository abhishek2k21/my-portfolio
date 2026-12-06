---
title: "Unions aur narrowing"
slug: unions-and-narrowing
section: typescript
code: js
description: "Ek value kai shapes rakh sakti hai. typeof, equality, aur in operator usme se ek shape chhodte hain. Yeh narrowing hai."
tags: [typescript, union, narrowing, discriminant]
---

## Introduction

Tools se pehle picture ka naam lo. Naam A union hai. Union ka matlab hai value kai types mein se ek ho sakti hai, aur checker har possibility rakhta hai jab tak aap narrow na karo. PhonePe ki amount rupee ka number ho sakti hai ya UPI object, aur test chalne tak dono possible rehte hain. if se pehle har shape ka naam lo jo aap ab bhi mante ho. if ke baad sirf ek naam bachna chahiye. Union compile-time ki list hai. if runtime test hai. Sample us shape ko print karta hai jise test ne rakha. Bolte waqt shapes ki list ko jo branch bachi se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Code UPI id padh leta hai us value pe jo abhi plain number ho sakti hai. Woh field union ke sirf ek member pe hoti hai, isliye baaki members pe woh nahi hoti. typeof ya in se narrow karo, aur field sirf matching branch ke andar padho. Sample string cash ke liye rejected print karta hai, kyunki cash na number hai na known object shape. Main union ko narrow karta hoon usse pehle ki aisi field padhun jo sirf ek member ki hai.

## 1. Kai shapes

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a payment status that is paid, failed, or pending. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Kai shapes
subtitle: Jaise PhonePe ek payment kai shapes kaise ho sakti hai dikhaye
nodes: Or | Both | One
captions: two types | open | after
pill: ok | focus
step: 1. Or | Union ka matlab ek ya doosri type hota hai. | focus: 0
step: 2. Both | Test se pehle dono shapes khuli rehti hain. | focus: 1
step: 3. One | Test ke baad ek shape rehti hai. | focus: 2
:::

### 1.1 Union ka matlab

:::steps
title: Union ka matlab
subtitle: Jaise PhonePe aur Union ka matlab
nodes: Or | Both | One
captions: two types | open | after
pill: ok | focus
step: 1. Or | Union ka matlab ek ya doosri type hota hai. | focus: 0
step: 2. Both | Test se pehle dono shapes khuli rehti hain. | focus: 1
step: 3. One | Test ke baad ek shape rehti hai. | focus: 2
:::

Union syntax woh idea hai jiska naam pehle lena chahiye. Union ko or se judi list samjho, jaise number ya payment object. PhonePe screen 80 ko number ki tarah le sakti hai ya aisa object jisme UPI id ho. Agar koi line aisi field padhe jo sirf object ke paas ho, to woh line test ke neeche honi chahiye. Compile time pe checker poori list yaad rakhta hai. Runtime pe sirf asli value hoti hai, isliye test phir bhi chahiye. Bolte waqt poori list ko asli value se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Union ko intersection maan liya jaata hai, isliye code har member ka har field ek saath expect karta hai. Padhne wale ke dimagh mein or ki jagah and aa gaya, aur phir har shape required lagne lagi. or ko zor se bolo. Value ek time pe ek member hoti hai, saare members ka jod nahi. Payment number aur UPI id ek saath nahi hai. Woh number hai ya aisa object jisme id ho. Union or hai. Ek hi member present hota hai, isliye member ki field se pehle main narrow karta hoon.

### 1.2 Literal status

:::steps
title: Literal status
subtitle: Jaise PhonePe aur Literal status
nodes: paid | failed | pending
captions: id | reason | wait
pill: ok | focus
step: 1. paid | paid branch payment id print karti hai. | focus: 0
step: 2. failed | failed branch reason print karti hai. | focus: 1
step: 3. pending | pending branch sirf wait ka label print karti hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam A literal union hai. Literal union exact values ki list hai, jaise paid, failed, aur pending, har possible string ki jagah. PhonePe result jiska kind paid ho narrowed:paid:p9 print karta hai, aur kind failed bank reason print karta hai. Dimagh mein aisa kind bhejo jo list mein nahi hai. Checker us call ko run se pehle mark karega. kind pe equality hi narrow hai. paid branch ke andar id padhna safe hai, aur reason us shape ka hissa nahi hai. Bolte waqt koi bhi string ko teen literals se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. pending branch woh reason field padh leti hai jo sirf failed shape ke paas hai. Teeno objects ek hi dimaghi bag mein the, isliye har field available lagi. id sirf tab padho jab kind paid ho, aur reason sirf tab jab kind failed ho. Sample ki pending line narrowed:pending print karti hai aur id ya reason ko chhuti nahi. Literal kind object ko narrow karti hai. Main sirf woh fields padhta hoon jo us kind ki hon.

Yeh file plain Node hai. kind field branch chunti hai, aur print usi branch ka result hai. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js StatusLabel.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function read(result) {
  if (result.kind === "paid") return "narrowed:paid:" + result.id;
  if (result.kind === "failed") return "narrowed:failed:" + result.reason;
  return "narrowed:pending";
}
console.log(read({ kind: "paid", id: "p9" }));
console.log(read({ kind: "failed", reason: "bank" }));
console.log(read({ kind: "pending" }));
```

**Expected output**

```output
narrowed:paid:p9
narrowed:failed:bank
narrowed:pending
```

## 2. Narrow karne ke tools

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a payment status that is paid, failed, or pending. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Narrow karne ke tools
subtitle: Jaise PhonePe typeof aur equality branch kaise chunte hain dikhaye
nodes: Value | typeof | Math
captions: in | tag | inside
pill: ok | focus
step: 1. Value | Value number ya object ho sakti hai. | focus: 0
step: 2. typeof | typeof runtime pe tag batata hai. | focus: 1
step: 3. Math | Maths sirf number branch ke andar hoti hai. | focus: 2
:::

### 2.1 typeof

:::steps
title: typeof
subtitle: Jaise PhonePe aur typeof
nodes: Value | typeof | Math
captions: in | tag | inside
pill: ok | focus
step: 1. Value | Value number ya object ho sakti hai. | focus: 0
step: 2. typeof | typeof runtime pe tag batata hai. | focus: 1
step: 3. Math | Maths sirf number branch ke andar hoti hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki typeof narrowing kya hai. typeof narrowing runtime tag use karta hai, jaise number ya string, taaki woh branch chune jo value use kar sake. PhonePe ki 80 amount narrowed:number:80 print karti hai, iska matlab numeric branch chali. Dimagh mein arithmetic ko if ke upar le jao. Woh version concatenate ya throw kar sakta hai, isliye wahan nahi baithta. typeof value dekhta hai, erased annotation nahi. Woh compile-time union ka runtime partner hai. Bolte waqt tag ko annotation se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. typeof object ko is baat ka saboot maan liya jaata hai ki value ke paas upi field hai. Arrays aur kai aur values bhi object report karti hain, isliye tag ek shape se zyada chauda hai. typeof object ke baad in se khaas field test karo, ya kind literal test karo. Card object aur UPI object dono object hain, isliye doosra test unhe alag karta hai. typeof number tight narrow hai. typeof object ko doosra test chahiye rehta hai.

### 2.2 in operator

:::steps
title: in operator
subtitle: Jaise PhonePe aur in operator
nodes: Object | in | Read
captions: maybe | field | after
pill: ok | focus
step: 1. Object | Pehle yeh jaano ki value object hai. | focus: 0
step: 2. in | in batata hai ki field us object pe hai. | focus: 1
step: 3. Read | Field ko sirf us branch mein padho. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition in narrowing hai. in operator poochta hai ki property name object pe hai ya nahi, jo us shape tak narrow karta hai jiske paas woh property ho. Jis PhonePe value mein upi ho woh narrowed:upi:asha@bank print karti hai, aur last4 wali card branch print karti hai. upi sirf tab padho jab in use confirm kare. Sample ki rejected line woh string hai jiske paas koi field nahi. Yeh phir bhi runtime hai. Checker wahi test use karke block ki lines ke liye union ke baaki members hata deta hai. Bolte waqt property test ko field read se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. in ko number pe use kar diya jaata hai, ya result ignore karke field phir bhi padh li jaati hai. Test aur read alag ho gaye, isliye narrow us line ko cover nahi karta jise uski zaroorat hai. Confirm karo ki value object hai, in use karo, aur property read ko usi block mein rakho. Sample mein string cash reject hoti hai kyunki field padhne se pehle woh object tests pe fail hoti hai. Main in sirf objects pe use karta hoon, aur field true branch ke andar padhta hoon.

Yeh file plain Node hai. typeof aur in operator alag shapes ko alag print dete hain. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js PayShape.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function route(value) {
  if (typeof value === "number") return "narrowed:number:" + value;
  if (value && typeof value === "object" && "upi" in value) return "narrowed:upi:" + value.upi;
  if (value && typeof value === "object" && "last4" in value) return "narrowed:card:" + value.last4;
  return "rejected";
}
console.log(route(80));
console.log(route({ upi: "asha@bank" }));
console.log(route({ last4: "4242" }));
console.log(route("cash"));
```

**Expected output**

```output
narrowed:number:80
narrowed:upi:asha@bank
narrowed:card:4242
rejected
```

## 3. Tag wali union

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a payment status that is paid, failed, or pending. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Tag wali union
subtitle: Jaise PhonePe kind field poori shape kaise chunti hai dikhaye
nodes: Tag | Paid | Failed
captions: kind | id | reason
pill: ok | focus
step: 1. Tag | kind woh tag hai jo shape ka naam hai. | focus: 0
step: 2. Paid | paid shape ke paas id hoti hai. | focus: 1
step: 3. Failed | failed shape ke paas reason hota hai. | focus: 2
:::

### 3.1 Discriminant

:::steps
title: Discriminant
subtitle: Jaise PhonePe aur Discriminant
nodes: Tag | Paid | Failed
captions: kind | id | reason
pill: ok | focus
step: 1. Tag | kind woh tag hai jo shape ka naam hai. | focus: 0
step: 2. Paid | paid shape ke paas id hoti hai. | focus: 1
step: 3. Failed | failed shape ke paas reason hota hai. | focus: 2
:::

A discriminant woh idea hai jiska naam pehle lena chahiye. Discriminant ek shared field hai, aksar kind, jiski literal value object ka baaki hissa chunti hai. PhonePe paid id rakhta hai, failed reason rakhta hai, aur pending dono nahi rakhta, jo sample teen alag lines mein print karta hai. Ek object dekho aur baaki fields dhak do. Sirf kind bataye ki kaun si fields bachi hain. Ise unrelated objects ki union se narrow karna aasan hai, kyunki ek equality test poori shape chun leti hai. Bolte waqt tag ko baaki fields se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Do shapes status field share karti hain, lekin ek paid likhti hai aur doosri usi idea ke liye success. Narrow exact literals se compare karta hai, isliye synonym paid branch mein kabhi nahi jaata. Har state ke liye ek literal chuno aur use har shape aur har check mein use karo. Agar server success bheje aur code paid check kare, to payment galat branch mein gir jaati hai. Discriminant tab kaam karta hai jab har writer aur har reader wahi literals share karein.

### 3.2 Bachi hui case

:::steps
title: Bachi hui case
subtitle: Jaise PhonePe aur Bachi hui case
nodes: Cases | Else | Log
captions: three | leftover | seen
pill: ok | focus
step: 1. Cases | Teen cases ko naam se handle karo. | focus: 0
step: 2. Else | Else woh jagah hai jahan unexpected value aati hai. | focus: 1
step: 3. Log | Unexpected value ko chupchap mat chhodna. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Exhaustiveness hai. Exhaustiveness ka matlab hai union ke har member ki branch ho, taaki bhooli hui status chupchap paar na ho. Jo PhonePe handler paid, failed, aur pending ka naam le, uske paas in teen literals ke liye koi quiet path nahi rehta. Dimagh mein chauthi status jodo, jaise refunded. Careful checker missing branch ko compile time pe mark karta hai. Runtime pe default branch unexpected value ko log kar sakti hai, kyunki network aisi literal bhej sakta hai jo aapne list hi nahi ki. Bolte waqt listed members ko bahar se surprise se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Default branch success return kar deti hai taaki UI kabhi atki na dikhe. Quiet success nayi status ko chhupa deti hai, aur user paid dekhta hai jab payment kuch aur ho. Default ko dikhao. Use log karo, pending state dikhao, ya aisi error do jo UI samjha sake. Refunded payment agar nakli paid branch mein gire to user ko bolegi ki paisa settle ho gaya. Har known literal ko handle karo, aur unknown leftover ko success kehne ki jagah visible rakho.

## 4. Galat narrow

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a payment status that is paid, failed, or pending. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Galat narrow
subtitle: Jaise PhonePe kaun sa test branch ko sach mein chhota karta hai dikhaye
nodes: Look | Keep | Move
captions: shape | branch | inside
pill: ok | focus
step: 1. Look | Test ko dekh kar poocho ki shapes kam hui ya nahi. | focus: 0
step: 2. Keep | Kam hone ke baad hi field padho. | focus: 1
step: 3. Move | Agar padhna bahar hai to use andar lao. | focus: 2
:::

### 4.1 Test jo narrow nahi karta

:::steps
title: Test jo narrow nahi karta
subtitle: Jaise PhonePe aur Test jo narrow nahi karta
nodes: Look | Keep | Move
captions: shape | branch | inside
pill: ok | focus
step: 1. Look | Test ko dekh kar poocho ki shapes kam hui ya nahi. | focus: 0
step: 2. Keep | Kam hone ke baad hi field padho. | focus: 1
step: 3. Move | Agar padhna bahar hai to use andar lao. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki A real narrow kya hai. Asli narrow union ka kam se kam ek member hata deta hai un lines ke liye jo test ke baad aati hain. PhonePe ka kind paid wala check agali lines se failed aur pending hata deta hai, isliye id hi woh field hai jo rehti hai. if se pehle aur baad shapes gino. Agar ginti na ghate to aapne narrow nahi kiya. Aisa comment ki humein pata hai yeh paid hai, union ko nahi badalta. Sirf woh test badal sakta hai jise checker samjhe. Bolte waqt comment ko test se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Code value ko naye naam pe assign karta hai aur ummeed karta hai ki naye naam ka type chhota ho. Nayi binding wahi union copy karti hai jab tak beech mein koi test na ho. Pehle test rakho, phir us block mein value use karo, ya block ke andar se assign karo. Payment ko current mein copy karne se current paid nahi banta. Yeh kind test karta hai. Value ka naam badalne se narrow nahi hota. Woh test narrow karta hai jo ek member hataye.

### 4.2 Safe kaam andar

:::steps
title: Safe kaam andar
subtitle: Jaise PhonePe aur Safe kaam andar
nodes: If | Body | After
captions: test | safe | wide
pill: ok | focus
step: 1. If | Test upar likha hota hai. | focus: 0
step: 2. Body | Safe read body ke andar hoti hai. | focus: 1
step: 3. After | Block ke baad union phir se chaudi ho sakti hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Scope of a narrow hai. Narrow us block tak rehta hai jiski woh pehredari karta hai, aur block ke baad ki lines phir se wide union dekhti hain. PhonePe receipt id ko paid block ke andar format kar sakti hai, aur block khatam hone ke baad us id ko format nahi karna chahiye. if body ke gird box banao. Har field read jo narrow maange use box ke andar hona chahiye. Yahi rule pehle chapter ki price addition ka hai. Safe kaam us branch ke andar rehta hai jisne type prove ki. Bolte waqt block ke andar ko block ke baad se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Helper ko wide union ke saath call kiya jaata hai, aur helper maan leta hai ki value pehle se paid hai. Narrow caller mein prove hua tha, lekin use paid-only argument bankar neeche nahi bheja gaya. Helper ko paid branch ke andar se call karo, ya helper ko apna kind test do. Jo receipt helper id padhe use sirf tab call karo jab kind paid ho, ya woh khud kind check kare. Narrow helper mein leak nahi hota. Helper ko test chahiye, ya call branch ke andar ho.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A union means or, not every field at once. | Union ek member hai, saare fields ek saath nahi hote.
line: I compare kind before I read id or reason. | kind pehle check hoti hai, field baad mein.
line: typeof number is tight, and typeof object needs a second test. | object tag bahut chauda hota hai.
line: I use in only on objects, inside the true branch. | Field tab padho jab test true ho, yeh branch ke andar hai.
line: Every known status gets a branch. | Chhupi hui status review mein nahi chhootni chahiye.
line: A comment does not narrow a value. | Sirf test member hataata hai, comment nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Kai shapes.** Union syntax woh idea hai jiska naam pehle lena chahiye. Union ko or se judi list samjho, jaise number ya payment object. PhonePe screen 80 ko number ki tarah le sakti hai ya aisa object jisme UPI id ho. Agar koi line aisi field padhe jo sirf object ke paas ho, to woh line test ke neeche honi chahiye. Compile time pe checker poori list yaad rakhta hai. Runtime pe sirf asli value hoti hai, isliye test phir bhi chahiye. Bolte waqt poori list ko asli value se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Narrow karne ke tools.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki typeof narrowing kya hai. typeof narrowing runtime tag use karta hai, jaise number ya string, taaki woh branch chune jo value use kar sake. PhonePe ki 80 amount narrowed:number:80 print karti hai, iska matlab numeric branch chali. Dimagh mein arithmetic ko if ke upar le jao. Woh version concatenate ya throw kar sakta hai, isliye wahan nahi baithta. typeof value dekhta hai, erased annotation nahi. Woh compile-time union ka runtime partner hai. Bolte waqt tag ko annotation se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Tag wali union.** A discriminant woh idea hai jiska naam pehle lena chahiye. Discriminant ek shared field hai, aksar kind, jiski literal value object ka baaki hissa chunti hai. PhonePe paid id rakhta hai, failed reason rakhta hai, aur pending dono nahi rakhta, jo sample teen alag lines mein print karta hai. Ek object dekho aur baaki fields dhak do. Sirf kind bataye ki kaun si fields bachi hain. Ise unrelated objects ki union se narrow karna aasan hai, kyunki ek equality test poori shape chun leti hai. Bolte waqt tag ko baaki fields se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Galat narrow.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki A real narrow kya hai. Asli narrow union ka kam se kam ek member hata deta hai un lines ke liye jo test ke baad aati hain. PhonePe ka kind paid wala check agali lines se failed aur pending hata deta hai, isliye id hi woh field hai jo rehti hai. if se pehle aur baad shapes gino. Agar ginti na ghate to aapne narrow nahi kiya. Aisa comment ki humein pata hai yeh paid hai, union ko nahi badalta. Sirf woh test badal sakta hai jise checker samjhe. Bolte waqt comment ko test se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Union ka matlab or hai ya and?

:::answer
**Jawab:** Union ka matlab or hai, value ek time pe sirf ek member hoti hai.

1. or shabd ko zor se bolo.
2. Har field ko har member pe expect mat karo.
3. Field tab padho jab test us member ko chun le.

**Edges:** Number aur UPI id ek saath required nahi hote.
:::

2. Literal union string se alag kaise hai?

:::answer
**Jawab:** Literal union exact values ki list hai, jaise paid, failed, aur pending.

1. Teen status ke naam likho.
2. List ke bahar ka kind dimagh mein bhejo, checker use mark karega.
3. paid branch mein sirf id padho.

**Edges:** pending branch ke paas reason nahi hota.
:::

3. typeof object ke baad aur kya chahiye?

:::answer
**Jawab:** typeof object ke baad ek aur test chahiye, kyunki kai values object hoti hain.

1. Pehle object tag confirm karo.
2. Phir in se khaas field dekho.
3. Field read ko usi block mein rakho.

**Edges:** Array bhi typeof object deta hai.
:::

4. in operator kya sawal poochta hai?

:::answer
**Jawab:** in operator poochta hai ki diye gaye naam ki property us object pe hai ya nahi.

1. Number pe in mat lagao.
2. Object confirm karke field ka naam test karo.
3. True branch ke andar hi field padho.

**Edges:** String cash ke paas upi ya last4 nahi hota.
:::

5. Discriminant kyun aasan hota hai?

:::answer
**Jawab:** Ek equality test poori shape chun leti hai, kyunki tag baaki fields decide karta hai.

1. kind ko shared field rakho.
2. Har state ka ek hi literal chuno.
3. paid pe id aur failed pe reason padho.

**Edges:** success aur paid alag literals hain, synonym branch mein nahi jaata.
:::

6. Default branch success kyun nahi honi chahiye?

:::answer
**Jawab:** Quiet success nayi status ko chhupa deta hai aur user ko galat state dikha sakta hai.

1. Known literals ko naam se handle karo.
2. Unexpected value ko log karo ya pending dikhao.
3. Use paid mat banao.

**Edges:** Network aisi literal bhej sakta hai jo aapne list nahi ki.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek function likho jo kind paid, failed, aur pending pe alag line print kare. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh PhonePe ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Union ko interview mein kaise define karoge?
---
Seedha jawab yeh hai. Union aisi value hai jo kai types mein se ek hoti hai, aur member ki fields se pehle aap use narrow karte ho. Test se pehle har member possible hota hai, aur asli test ke baad agali lines ke liye sirf ek rehta hai. PhonePe jaisa chhota scene yeh point pakad leta hai. Payment number 80 ho sakti hai ya UPI id wala object, dono ek saath nahi. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Bina test ke aisi field padhna jo sirf ek member ke paas ho, wahi bug hai jise checker mark karta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Compile-time list us single value se chaudi hai jo runtime pe maujood hoti hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab samjhao, or kaho, phir woh if dikhao jo ek shape chhodti hai.
:::

:::qa
kind field narrowing kaise karti hai?
---
Seedha jawab yeh hai. kind ko literal se compare karna us object shape ko chunta hai jo us literal ki hai. Paid id rakhta hai, failed reason rakhta hai, aur pending dono nahi rakhta. PhonePe jaisa chhota scene yeh point pakad leta hai. Sample narrowed:paid:p9, narrowed:failed:bank, aur narrowed:pending print karta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. success jaisa synonym paid branch mein nahi jaata, kyunki compare exact hota hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Har writer aur har reader ko wahi literals share karni padti hain, warna narrow miss ho jaata hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab nayi status aaye, ek literal aur ek branch jodo, aur paas ka shabd reuse mat karo.
:::

:::qa
typeof aur in mein farak kya hai?
---
Seedha jawab yeh hai. typeof runtime tag padhta hai jaise number, aur in poochta hai ki object ke paas naam wali property hai ya nahi. typeof object bahut chauda hai, kyunki arrays aur aur values wahi tag share karti hain. PhonePe jaisa chhota scene yeh point pakad leta hai. Sample 80 ke liye typeof use karta hai aur upi aur last4 ke liye in, aur string cash ko reject karta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Number pe in lagana, ya field ko block ke bahar padhna, protection gira deta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Test sirf un lines ko narrow karta hai jinki woh sach mein pehredari karta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab tag object ho, upi ya last4 padhne se pehle in test jodo.
:::

:::qa
Exhaustiveness ka matlab kya hai?
---
Seedha jawab yeh hai. Exhaustiveness ka matlab hai har known member ki branch ho, taaki listed status chupchap paar na ho. Checker compile time pe missing branch mark kar sakta hai jab aap nayi literal jodo aur case bhool jao. PhonePe jaisa chhota scene yeh point pakad leta hai. paid, failed, aur pending ka naam lene se in teen PhonePe states ke liye quiet path nahi rehta. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Network phir bhi unlisted literal bhej sakta hai, isliye runtime default visible hona chahiye. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Jo default success de woh surprise chhupa deta hai aur refunded payment ko paid dikha sakta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab value unexpected ho, use log karo ya pending dikhao, aur use paid mat kaho.
:::

:::qa
Comment se narrow kyun nahi hota?
---
Seedha jawab yeh hai. Comment koi member nahi hatata. Sirf woh test agali lines badalta hai jise checker samajhta hai. Value ka naam badalne se wahi union copy hoti hai jab dono naam ke beech koi test na ho. PhonePe jaisa chhota scene yeh point pakad leta hai. Payment ko current mein copy karne se woh paid nahi banta. kind test banata hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Jo helper paid maan le, jabki caller ke paas wide union ho, woh galat fields padhta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Proof doosre function mein leak nahi hota jab tak call branch ke andar na ho ya helper dubara test kare. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab receipt helper call karo, use paid branch ke andar karo ya aisi value bhejo jise aap test kar chuke ho.
:::

:::qa
Narrow block ke bahar kyun khatam ho jaata hai?
---
Seedha jawab yeh hai. Test apne block ki pehredari karta hai. Block ke baad checker phir se union ka har member dekhta hai. Jo field andar safe thi woh block chhodte hi baaki members pe missing ho sakti hai. PhonePe jaisa chhota scene yeh point pakad leta hai. Receipt payment id ko paid block ke andar format kar sakti hai aur block khatam hote hi rukna chahiye. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Jo kaam if ke neeche ho lekin braces ke bahar, woh protected nahi hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Safe area wahi hai jise test control kare, yahi rule price ko number check ke andar jodne ka hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab review karo, block ke gird box banao aur har risky read ko us box mein lao.
:::

