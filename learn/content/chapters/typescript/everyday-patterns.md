---
title: "Roz ke patterns"
slug: everyday-patterns
section: typescript
code: js
description: "Result union, type guard, copy, optional chaining, aur literal list. Normal decline throw nahi hai."
tags: [typescript, result, type-guard, readonly]
---

## Introduction

Agar aap ek case dobara suna sako to samajh aa gaya hai ki A result union kya hai. Result union success shape ya failure shape hai, taaki normal decline data ho, thrown exception nahi. Razorpay response pay_1 ke saath ok ho sakti hai ya message declined ke saath error, aur sample dono narrowed lines print karta hai. Agar decline pe page crash ho, to code ne throw kiya. Agar message dikhe, to usne result handle kiya. ok flag discriminant hai. id padhna sirf true branch pe safe hai, jo compile-time narrowing aur runtime test dono hai. Bolte waqt result ko throw se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Har failure, bank decline samet, throw karke page ke top pe catch kar liya jaata hai. Jo catch bugs ke liye tha woh expected declines ko bhi nigal jaata hai, isliye user generic crash dekhta hai. Expected cases ke liye result return karo, aur throw sirf tab karo jab program toota ho. Declined Razorpay payment ko bank ka message dikhana chahiye, khaali error page nahi. Expected failures results hain. Throws toot chuki assumptions ke liye hain.

## 1. Result

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. In this lesson, it handles a payment shown as ok or as a decline. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Result
subtitle: Jaise Razorpay ok aur decline ko data kaise banayein dikhaye
nodes: ok | error | Bad
captions: id | message | rejected
pill: ok | focus
step: 1. ok | ok true aur string id success hai. | focus: 0
step: 2. error | ok false aur message decline hai. | focus: 1
step: 3. Bad | id ke bina ok rejected hai. | focus: 2
:::

### 1.1 ok aur error

:::steps
title: ok aur error
subtitle: Jaise Razorpay aur ok aur error
nodes: ok | error | Bad
captions: id | message | rejected
pill: ok | focus
step: 1. ok | ok true aur string id success hai. | focus: 0
step: 2. error | ok false aur message decline hai. | focus: 1
step: 3. Bad | id ke bina ok rejected hai. | focus: 2
:::

Two shapes woh idea hai jiska naam pehle lena chahiye. Ek shape mein ok true aur id hai. Doosri mein ok false aur message hai. Value unme se sirf ek hoti hai. Razorpay sample narrowed:ok:pay_1, narrowed:error:declined print karta hai, aur rejected jab ok true ho lekin id gayab ho. id sirf tab padho jab ok true ho aur id string ho. Teesri call dikhati hai dono checks kyun matter karte hain. Yeh discriminated union hai. Checker ok pe compile time narrow kar sakta hai, aur if wahi kaam runtime pe karti hai. Bolte waqt success ko decline se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. ok true pe bharosa kar liya jaata hai jab id gayab ho, isliye receipt undefined print karti hai. Flag aur payload alag ho gaye, aur ek check ko dono maan liya gaya. Success branch mein jaane se pehle flag aur field dono maango. Bina payment id ki Razorpay receipt success nahi hai, chahe dhili flag ok kahe. Success ke liye ok true aur string id dono chahiye. Ek bina doosre ke rejected hai.

Yeh file plain Node hai. ok true aur id string success branch hai, decline alag branch hai. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js PayResult.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function take(value) {
  if (value && value.ok === true && typeof value.id === "string") return "narrowed:ok:" + value.id;
  if (value && value.ok === false && typeof value.message === "string") return "narrowed:error:" + value.message;
  return "rejected";
}
console.log(take({ ok: true, id: "pay_1" }));
console.log(take({ ok: false, message: "declined" }));
console.log(take({ ok: true }));
```

**Expected output**

```output
narrowed:ok:pay_1
narrowed:error:declined
rejected
```

### 1.2 Throw nahi

:::steps
title: Throw nahi
subtitle: Jaise Razorpay aur Throw nahi
nodes: Expect | Show | Throw
captions: decline | message | bug
pill: ok | focus
step: 1. Expect | Decline expected business result hai. | focus: 0
step: 2. Show | Message user ko dikhao. | focus: 1
step: 3. Throw | Throw sirf tootे program ke liye rakho. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Expected failure hai. Expected failure happy design ka hissa hai. User use padh sakta hai. Throw us state ke liye hai jise aap impossible maante the. Bank message wali Razorpay decline checkout page pe honi chahiye, doosra method try karne ke button ke bagal mein. Pocho ki support isko bug kahegi ya nahi. Agar woh decline kahe, to result return karo. Sample throw nahi karta. Woh branch ka naam print karta hai, jo usi idea ki tarah hai jaise screen khadi rahe. Bolte waqt result ko exception se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Catch block bugs aur declines dono ke liye generic something went wrong dikha deta hai. Dono causes mil gaye, isliye user bank ke na ko toote page se alag nahi kar pata. Result ko button ke paas handle karo, aur unexpected throw ko asli error boundary tak jaane do. Razorpay button form ke neeche declined dikha sakta hai, jabki null crash error screen le. Main declines return karta hoon. Throw sirf tab karta hoon jab program toota ho.

## 2. Guard aur copy

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. In this lesson, it handles a payment shown as ok or as a decline. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Guard aur copy
subtitle: Jaise Razorpay paid check aur nayi list dikhaye
nodes: Test | Paid | Else
captions: boolean | pay_9 | rejected
pill: ok | focus
step: 1. Test | Guard boolean return karti hai. | focus: 0
step: 2. Paid | pay_9 narrowed print hota hai. | focus: 1
step: 3. Else | Decline rejected rehta hai. | focus: 2
:::

### 2.1 Type guard

:::steps
title: Type guard
subtitle: Jaise Razorpay aur Type guard
nodes: Test | Paid | Else
captions: boolean | pay_9 | rejected
pill: ok | focus
step: 1. Test | Guard boolean return karti hai. | focus: 0
step: 2. Paid | pay_9 narrowed print hota hai. | focus: 1
step: 3. Else | Decline rejected rehta hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki A type guard kya hai. Type guard aisi function hai jiska true result checker ko batata hai ki value ab chhoti shape se match karti hai. isPaid Razorpay sample mein paid object ke liye narrowed:pay_9 print karta hai aur bank decline ke liye rejected. if (isPaid(value)) block ke baad id safe hai. Us if se pehle id ho hi na. Sample mein guard runtime boolean hai. TypeScript mein usi function ko annotate kiya ja sakta hai taaki checker bhi narrow kare. Bolte waqt boolean ko chhoti shape se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Guard tab true return karti hai jab value object ho, aur id phir bhi padh li jaati hai. Chauda true ok ya string id prove nahi karta, isliye narrow jhooth hai. Guard ke andar ok true aur typeof id string check karo, usse kamzor kuch nahi. Decline object bhi object hai, aur sample use sahi tareeke se reject karta hai. Guard ko us shape ko prove karna chahiye jise main use karne wala hoon, sirf itna nahi ki kuch aaya.

Yeh file plain Node hai. Guard paid object ko narrow karta hai, aur copy purani list ko nahi badalti. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js GuardCopy.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function isPaid(value) {
  return Boolean(value) && typeof value === "object" && value.ok === true && typeof value.id === "string";
}
function copyItems(items, extra) {
  return items.concat([extra]);
}
const paid = { ok: true, id: "pay_9" };
const declined = { ok: false, message: "bank" };
console.log(isPaid(paid) ? "narrowed:" + paid.id : "rejected");
console.log(isPaid(declined) ? "narrowed" : "rejected");
const before = ["a"];
const after = copyItems(before, "b");
console.log(before.join(","));
console.log(after.join(","));
```

**Expected output**

```output
narrowed:pay_9
rejected
a
a,b
```

### 2.2 Nayi list

:::steps
title: Nayi list
subtitle: Jaise Razorpay aur Nayi list
nodes: Old | New | push
captions: a | a,b | avoid
pill: ok | focus
step: 1. Old | Purani list a hi rehti hai. | focus: 0
step: 2. New | Nayi list a,b hoti hai. | focus: 1
step: 3. push | push purani list badal deta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition A copy hai. Copy update nayi array return karti hai aur purani array ko nahi chhedti, yahi yahan readonly ka practical matlab hai. Razorpay sample purani list ke liye a print karta hai aur concat ke baad nayi list ke liye a,b. Agar dono prints badlen, to aapne mutate kiya. Agar sirf doosri badle, to aapne copy kiya. TypeScript mein readonly push pe compile-time rok hai. concat woh runtime aadat hai jo usse milti hai. Bolte waqt purani list ko nayi list se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Code us list pe push karta hai jo receipt component ko di gayi thi. Receipt aur cart ek hi array share karte hain, isliye baad ka render surprise item dekhta hai. Agli list concat ya spread se banao, aur wahi nayi list neeche bhejo. concat se juda Razorpay line item naye total mein dikhta hai, paid snapshot ko rewrite kiye bina. Item jodte waqt main list copy karta hoon. Aisi list mein push nahi karta jo doosri screen ab bhi pakde hai.

## 3. Chhoti aadatein

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. In this lesson, it handles a payment shown as ok or as a decline. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Chhoti aadatein
subtitle: Jaise Razorpay missing customer aur string key dikhaye
nodes: Object | Stop | Name
captions: maybe | undefined | after
pill: ok | focus
step: 1. Object | Customer missing ho sakta hai. | focus: 0
step: 2. Stop | Chain undefined dekar rukti hai. | focus: 1
step: 3. Name | Naam tab dikhao jab string bache. | focus: 2
:::

### 3.1 Optional chaining

:::steps
title: Optional chaining
subtitle: Jaise Razorpay aur Optional chaining
nodes: Object | Stop | Name
captions: maybe | undefined | after
pill: ok | focus
step: 1. Object | Customer missing ho sakta hai. | focus: 0
step: 2. Stop | Chain undefined dekar rukti hai. | focus: 1
step: 3. Name | Naam tab dikhao jab string bache. | focus: 2
:::

Optional chaining woh idea hai jiska naam pehle lena chahiye. Optional chaining field tab padhti hai jab object maujood ho, aur throw karne ki jagah undefined deti hai. Razorpay receipt customer ka naam tab maang sakti hai jab customer maujood ho, warna placeholder dikhaye. Agar baad mein string chahiye, to render se pehle undefined ko narrow karke hatao. customer?.name ka question mark chhote roop mein likha runtime check hai. Yeh type assertion nahi hai. Bolte waqt chhota check ko type assertion se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Lambi chain yeh chhupa deti hai ki kaun sa step missing tha, isliye message ka bug missing customer jaisa dikhta hai. Har step alag reason se undefined deta hai, aur aakhri undefined reason mita deta hai. Ek step chain karo, phir us undefined ko handle karo, poori receipt ko chain mat karo. Missing Razorpay customer aur missing decline message ko ek silent undefined share nahi karna chahiye. Optional chaining throw rokti hai. Main us undefined ko phir bhi handle karta hoon jo woh return karti hai.

### 3.2 Record aur literals

:::steps
title: Record aur literals
subtitle: Jaise Razorpay aur Record aur literals
nodes: Key | Value | Literal
captions: string | status | exact
pill: ok | focus
step: 1. Key | Key string hoti hai. | focus: 0
step: 2. Value | Value status union hoti hai. | focus: 1
step: 3. Literal | as const exact literals rokta hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam A record hai. Record type key ko value se map karta hai, aur missing key ko present maan ne se pehle aap narrow karte ho. Payment id se status tak ka Razorpay map key miss kar sakta hai, aur screen ko crash ki jagah unknown kehna chahiye. paid, failed, aur pending ki list pe as const un exact strings ko rokta hai, unhe string mein widen kiye bina. List literals ka compile-time source hai. Runtime lookup phir bhi check karta hai ki key maujood hai. Bolte waqt key ko literal se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Code map[id].message padh leta hai bina lookup check ke, kyunki record total laga. String key gayab ho sakti hai. Result undefined hota hai, aur agla field read throw karta hai. Lookup ko const mein rakho, use test karo, phir message padho. Razorpay status screen nayi id ke liye unknown dikhaye, message pe throw na kare. Record har key ka promise nahi karta. Main lookup narrow karta hoon, aur status literals exact rakhta hoon.

## 4. Ek line mein

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. In this lesson, it handles a payment shown as ok or as a decline. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Ek line mein
subtitle: Jaise Razorpay result, guard, aur copy ko kaise bolein dikhaye
nodes: Result | Guard | Copy
captions: data | prove | new
pill: ok | focus
step: 1. Result | Decline data hai. | focus: 0
step: 2. Guard | Guard shape prove karta hai. | focus: 1
step: 3. Copy | Copy nayi list hai. | focus: 2
:::

### 4.1 Teen naam

:::steps
title: Teen naam
subtitle: Jaise Razorpay aur Teen naam
nodes: Result | Guard | Copy
captions: data | prove | new
pill: ok | focus
step: 1. Result | Decline data hai. | focus: 0
step: 2. Guard | Guard shape prove karta hai. | focus: 1
step: 3. Copy | Copy nayi list hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three names kya hai. Interview mein aap result union, type guard, aur copy ka naam le sakte ho, aur har ek alag bug ka jawab hai. Razorpay kahani yeh hai: decline data hai, isPaid id prove karta hai, aur concat purani list rakhta hai. Agar aap sirf try catch kaho, to aapne yeh teen naam abhi nahi kahe. Samples saboot print karte hain: narrowed branches, rejected declines, aur a, phir a,b. Bolte waqt naam ko prints se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Jawab kehta hai payment ke liye any use karte hain kyunki API badalti hai. Badalti API result aur guard ki wajah hai, checker band karne ki wajah nahi. Darwaze pe unknown rakho, result union mein narrow karo, aur any ko bahar rakho. Nayi Razorpay field shape pe aane tak ignore ho sakti hai, jabki success ke liye ok aur id required rehte hain. Main expected results model karta hoon, unhe guard karta hoon, aur list update karte waqt copy karta hoon.

### 4.2 Checker aur run

:::steps
title: Checker aur run
subtitle: Jaise Razorpay aur Checker aur run
nodes: Check | Erase | Run
captions: union | types | if
pill: ok | focus
step: 1. Check | Checker union ko compile time pe jaanta hai. | focus: 0
step: 2. Erase | Types bundle se hat jaate hain. | focus: 1
step: 3. Run | if runtime pe branch chunta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Both clocks hai. Roz ka TypeScript ab bhi do clocks rakhta hai: checker source narrow karta hai, aur if us value ko narrow karti hai jo sach mein aayi. Result ki annotation wala Razorpay payload sample mein phir bhi test hota hai, kyunki network checker nahi hai. Agar aap if hata kar sirf annotation pe bharosa karo, to kharab payload kuch useful print nahi karega aur baad mein throw kar sakta hai. Dono rakho. Annotation editor ki madad karti hai. Guard chalte page ki madad karta hai. Bolte waqt editor ko chalta hua page se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Team runtime checks hata deti hai kyunki TypeScript on hai, aur pehla kharab webhook production crash kar deta hai. Checker ne woh webhook kabhi nahi dekha. Erasure ne annotations request aane se pehle hata di thi. Poori tarah typed project mein bhi boundary pe guard chhod do. Razorpay webhook ko receipt likhne se pehle isPaid ya result test se guzarna chahiye. TypeScript source check karta hai. Main runtime pe aane wale data ko phir bhi narrow karta hoon.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A normal decline is data, not a throw. | User ko message dikhna chahiye, crash nahi.
line: Success needs ok true and a string id. | Ek flag bina id ke kaafi nahi hoti.
line: A type guard has to prove the shape I will use. | Sirf object hona paid hona nahi hai.
line: I copy a list instead of pushing into a shared one. | Purani list a hi rehti hai.
line: Optional chaining stops a throw, and I still handle undefined. | Missing customer placeholder maangta hai.
line: The checker and the runtime guard do different jobs. | Webhook ko annotation ne nahi dekha hota.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Result.** Two shapes woh idea hai jiska naam pehle lena chahiye. Ek shape mein ok true aur id hai. Doosri mein ok false aur message hai. Value unme se sirf ek hoti hai. Razorpay sample narrowed:ok:pay_1, narrowed:error:declined print karta hai, aur rejected jab ok true ho lekin id gayab ho. id sirf tab padho jab ok true ho aur id string ho. Teesri call dikhati hai dono checks kyun matter karte hain. Yeh discriminated union hai. Checker ok pe compile time narrow kar sakta hai, aur if wahi kaam runtime pe karti hai. Bolte waqt success ko decline se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Guard aur copy.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki A type guard kya hai. Type guard aisi function hai jiska true result checker ko batata hai ki value ab chhoti shape se match karti hai. isPaid Razorpay sample mein paid object ke liye narrowed:pay_9 print karta hai aur bank decline ke liye rejected. if (isPaid(value)) block ke baad id safe hai. Us if se pehle id ho hi na. Sample mein guard runtime boolean hai. TypeScript mein usi function ko annotate kiya ja sakta hai taaki checker bhi narrow kare. Bolte waqt boolean ko chhoti shape se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Chhoti aadatein.** Optional chaining woh idea hai jiska naam pehle lena chahiye. Optional chaining field tab padhti hai jab object maujood ho, aur throw karne ki jagah undefined deti hai. Razorpay receipt customer ka naam tab maang sakti hai jab customer maujood ho, warna placeholder dikhaye. Agar baad mein string chahiye, to render se pehle undefined ko narrow karke hatao. customer?.name ka question mark chhote roop mein likha runtime check hai. Yeh type assertion nahi hai. Bolte waqt chhota check ko type assertion se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Ek line mein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three names kya hai. Interview mein aap result union, type guard, aur copy ka naam le sakte ho, aur har ek alag bug ka jawab hai. Razorpay kahani yeh hai: decline data hai, isPaid id prove karta hai, aur concat purani list rakhta hai. Agar aap sirf try catch kaho, to aapne yeh teen naam abhi nahi kahe. Samples saboot print karte hain: narrowed branches, rejected declines, aur a, phir a,b. Bolte waqt naam ko prints se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Normal decline ko throw kyun nahi karte?

:::answer
**Jawab:** Normal decline expected result hai, isliye ok false wala object throw se behtar hai.

1. pay_1 success branch mein jaata hai.
2. declined error branch mein jaata hai.
3. ok true bina id ke rejected hota hai.

**Edges:** Throw ko UI aksar crash samajh leti hai.
:::

2. Type guard kya return karti hai?

:::answer
**Jawab:** Type guard boolean return karti hai, aur true ke baad checker us value ko paid shape maanta hai.

1. pay_9 guard se pass hota hai.
2. bank decline reject hota hai.
3. Guard ke andar hi id padho.

**Edges:** Hamesha true wali function guard nahi hoti.
:::

3. Copy mutate se alag kaise hai?

:::answer
**Jawab:** Copy nayi list banati hai, purani list same rehti hai, isliye doosri screen surprise nahi hoti.

1. before print a rehta hai.
2. after print a,b hota hai.
3. concat purani array ko nahi badalta.

**Edges:** push purani list ko hi badal deta hai.
:::

4. Optional chaining kya karti hai?

:::answer
**Jawab:** Optional chaining missing object pe ruk jaati hai aur undefined deti hai, throw nahi karti.

1. Pehle object hai ya nahi yeh dekho.
2. Phir field padho.
3. undefined ko naam mat banao.

**Edges:** Chaining error message ko bhi chhupa sakti hai.
:::

5. Record type kab use karte hain?

:::answer
**Jawab:** Record string key se value tak ka map hai, aur missing key undefined ho sakti hai.

1. Key ko string rakho.
2. Value ko status union rakho.
3. Padhne se pehle key maujood hai ya nahi check karo.

**Edges:** Koi bhi string key valid lag sakti hai.
:::

6. as const se literal kaise banti hai?

:::answer
**Jawab:** as const values ko unke exact literals pe rokta hai, taaki paid string na ban jaye.

1. List paid, failed, pending rakho.
2. Function sirf un literals ko accept kare.
3. Nayi status ek jagah jodein.

**Edges:** Bina as const ke array string array ban jaati hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek take function likho jo pay_1 ko ok aur declined message ko error print kare. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Razorpay ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Payment result ko union se kaise dikhaoge?
---
Seedha jawab yeh hai. Normal decline expected result hai, isliye ok false wala object throw se behtar hai. pay_1 success branch mein jaata hai. Razorpay jaisa chhota scene yeh point pakad leta hai. declined error branch mein jaata hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Throw ko UI aksar crash samajh leti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. ok true bina id ke rejected hota hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab bank decline kare, message dikhao aur page ko crash mat karo.
:::

:::qa
isPaid guard compiler ko kya batati hai?
---
Seedha jawab yeh hai. Type guard boolean return karti hai, aur true ke baad checker us value ko paid shape maanta hai. pay_9 guard se pass hota hai. Razorpay jaisa chhota scene yeh point pakad leta hai. bank decline reject hota hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Hamesha true wali function guard nahi hoti. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Guard ke andar hi id padho. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab id string ho aur ok true ho, tabhi success bolo.
:::

:::qa
Readonly list ko kaise update karoge?
---
Seedha jawab yeh hai. Copy nayi list banati hai, purani list same rehti hai, isliye doosri screen surprise nahi hoti. before print a rehta hai. Razorpay jaisa chhota scene yeh point pakad leta hai. after print a,b hota hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. push purani list ko hi badal deta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. concat purani array ko nahi badalta. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab item jodo, concat ya spread se nayi list banao.
:::

:::qa
customer.name tab safe kab hai jab customer missing ho?
---
Seedha jawab yeh hai. Optional chaining missing object pe ruk jaati hai aur undefined deti hai, throw nahi karti. Pehle object hai ya nahi yeh dekho. Razorpay jaisa chhota scene yeh point pakad leta hai. Phir field padho. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Chaining error message ko bhi chhupa sakti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. undefined ko naam mat banao. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab customer na ho, placeholder dikhao.
:::

:::qa
String key se payment status rakhna safe kaise hai?
---
Seedha jawab yeh hai. Record string key se value tak ka map hai, aur missing key undefined ho sakti hai. Key ko string rakho. Razorpay jaisa chhota scene yeh point pakad leta hai. Value ko status union rakho. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Koi bhi string key valid lag sakti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Padhne se pehle key maujood hai ya nahi check karo. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab key na mile, unknown status dikhao.
:::

:::qa
Status list ko widen hone se kaise rokoge?
---
Seedha jawab yeh hai. as const values ko unke exact literals pe rokta hai, taaki paid string na ban jaye. List paid, failed, pending rakho. Razorpay jaisa chhota scene yeh point pakad leta hai. Function sirf un literals ko accept kare. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Bina as const ke array string array ban jaati hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Nayi status ek jagah jodein. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab status add karo, list aur switch dono ko update karo.
:::

