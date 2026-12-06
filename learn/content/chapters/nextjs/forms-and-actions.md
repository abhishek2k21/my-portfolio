---
title: "Forms aur actions"
slug: forms-and-actions
section: nextjs
code: js
description: "Server action form submit pe server pe chalti hai. Name aur amount wahan validate hote hain. pending double click rokta hai. Success receipt pe jaata hai."
tags: [nextjs, server-action, form, pending]
---

## Introduction

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition A server action hai. Server action woh function hai jo form submit hone pe server pe chalti hai, taaki secret client se door rahe aur input dubara check ho. Razorpay form empty:name, 0 ke liye empty:amount, aur jab dono fields theek hon to ok:Asha:50 print karta hai. Browser ka required attribute kaafi nahi. Action trim karti hai aur empty ya non-positive amount reject karti hai. Jab woh chale, pending dikhao aur button disable karo. ok pe receipt pe jao taaki refresh do baar pay na kare. Yeh concept-model hai. Bolte waqt action ko browser check se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Payment key client form mein import ho jaati hai taaki woh bank ko seedha call kare. Jo koi page load kare woh client bundle padh sakta hai. Form ko server action pe post karo jo key rakhe. Razorpay ka sample ok ya empty return karta hai bina key ko browser mein rakhe. Form server action pe post hota hai. Secret server pe rehta hai.

## 1. Server pe check

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. In this lesson, it handles a payment form validated on the server. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Server pe check
subtitle: Jaise Razorpay naam aur amount action mein kaise reject hote hain dikhaye
nodes: Name | Zero | Ok
captions: empty | amount | 50
pill: ok | focus
step: 1. Name | Bina naam ke empty:name hai. | focus: 0
step: 2. Zero | Amount 0 empty:amount hai. | focus: 1
step: 3. Ok | Asha aur 50 ok hain. | focus: 2
:::

### 1.1 Trim aur amount

:::steps
title: Trim aur amount
subtitle: Jaise Razorpay aur Trim aur amount
nodes: Name | Zero | Ok
captions: empty | amount | 50
pill: ok | focus
step: 1. Name | Bina naam ke empty:name hai. | focus: 0
step: 2. Zero | Amount 0 empty:amount hai. | focus: 1
step: 3. Ok | Asha aur 50 ok hain. | focus: 2
:::

Validate again woh idea hai jiska naam pehle lena chahiye. Form fields server pe padho, strings trim karo, aur missing name ya non-positive amount reject karo. Razorpay empty:name, empty:amount, aur ok:Asha:50 print karta hai. Asha ke aas paas ki spaces ok se pehle trim hoti hain. Zero payment nahi hai. Chhota result return karo jo form dikha sake. Khaali naam pe throw mat karo. Bolte waqt empty ko ok se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Action client pe bharosa karke jo string aaye use charge kar deti hai. Request browser checks ko chhod sakti hai. Checks action mein dobara karo. Amount 0 ka Razorpay post empty:amount hona chahiye chahe button force kiya gaya ho. Server action dubara validate karti hai. Browser check sirf jaldi madad hai.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Server action naam aur amount trim karke empty ya ok return karti hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js PayAction.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function pay(form) {
  const name = String(form.get("name") || "").trim();
  const amount = String(form.get("amount") || "").trim();
  if (!name) return "empty:name";
  if (!amount || Number(amount) <= 0) return "empty:amount";
  return "ok:" + name + ":" + amount;
}
console.log(pay(new Map()));
console.log(pay(new Map([["name", "Asha"], ["amount", "0"]])));
console.log(pay(new Map([["name", " Asha "], ["amount", "50"]])));
```

**Expected output**

```output
empty:name
empty:amount
ok:Asha:50
```

### 1.2 Secret yahin

:::steps
title: Secret yahin
subtitle: Jaise Razorpay aur Secret yahin
nodes: Key | Form | Result
captions: server | fields | small
pill: ok | focus
step: 1. Key | Key server action mein rehti hai. | focus: 0
step: 2. Form | Form sirf name aur amount bhejta hai. | focus: 1
step: 3. Result | Result chhota ok ya empty hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Keep the key hai. Action server-only key use kar sakti hai. Form fields post karta hai, key nahi. Razorpay ok:Asha:50 printed result mein secret nahi hai. Agar key client bundle mein dikhe, to action file client component ne import ki. Server-only modules mark karo taaki client import build fail kare. Bolte waqt key ko fields se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Action file convenience ke liye use client button mein import ho jaati hai. Yeh server module ko browser ki taraf kheenchta hai. Action ko server component se form ke action prop ki tarah do, ya form ko server form rehne do. Razorpay button fields submit kare, key bundle na kare. Secret server action ke andar rehta hai. Form sirf fields post karta hai.

## 2. Pending

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. In this lesson, it handles a payment form validated on the server. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Pending
subtitle: Jaise Razorpay doosra click kaise rukta hai dikhaye
nodes: Pending | Error | Ok
captions: busy | retry | done
pill: ok | focus
step: 1. Pending | pending matlab chal raha hai. | focus: 0
step: 2. Error | error:retry retry deta hai. | focus: 1
step: 3. Ok | ok success hai. | focus: 2
:::

### 2.1 Teen status

:::steps
title: Teen status
subtitle: Jaise Razorpay aur Teen status
nodes: Pending | Error | Ok
captions: busy | retry | done
pill: ok | focus
step: 1. Pending | pending matlab chal raha hai. | focus: 0
step: 2. Error | error:retry retry deta hai. | focus: 1
step: 3. Ok | ok success hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Pending kya hai. Jab action chale, status pending hota hai aur submit button disabled hota hai. Error aur ok endings hain. Razorpay pending, error:retry, aur ok print karta hai. Dono endings pe pending clear karo warna button mara rehta hai. Client hook form status padh sakta hai. Action khud result return karti hai. Bolte waqt pending ko ending se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Button enabled rehta hai, isliye do clicks do charges bhejte hain. Pehli request abhi chal rahi hoti hai jab doosra submit hota hai. pending ke dauran submit disable karo. Razorpay pay button ko 50 do baar nahi kaatna chahiye kyunki double-click hua. Main button tab disable karta hoon jab action pending ho.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Action pending, error, ya ok ho sakti hai, teeno alag hain. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js ActionStatus.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function label(status) {
  if (status === "pending") return "pending";
  if (status === "error") return "error:retry";
  if (status === "ok") return "ok";
  return "rejected";
}
console.log(label("pending"));
console.log(label("error"));
console.log(label("ok"));
```

**Expected output**

```output
pending
error:retry
ok
```

### 2.2 Receipt

:::steps
title: Receipt
subtitle: Jaise Razorpay aur Receipt
nodes: Ok | Get | Error
captions: go | safe | stay
pill: ok | focus
step: 1. Ok | ok ke baad receipt pe jao. | focus: 0
step: 2. Get | Receipt GET page hai. | focus: 1
step: 3. Error | Error pe form pe raho. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Redirect after ok hai. ok ke baad receipt page pe redirect karo jo GET ho, taaki refresh payment dubara submit na kare. Razorpay ok:Asha:50 receipt URL ban sakta hai, doosra post nahi. Error pe form pe raho aur error:retry dikhao taaki user amount theek kar sake. Yeh post-redirect-get pattern hai. Action post karti hai. Receipt normal page hai. Bolte waqt post ko receipt se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Success form ko wahin chhod deta hai, aur refresh phir pay karta hai. Browser last POST dohra sakta hai. ok ke baad GET receipt pe redirect karo. Jo Razorpay user receipt refresh kare use wahi payment dikhe, nayi nahi. ok ke baad main receipt pe redirect karta hoon. error ke baad form pe rehta hoon.

## 3. Hidden id

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. In this lesson, it handles a payment form validated on the server. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Hidden id
subtitle: Jaise Razorpay order id form ke saath kaise jaati hai dikhaye
nodes: Hide | See | Check
captions: ui | user | server
pill: ok | focus
step: 1. Hide | Hidden field UI se chhupi hai. | focus: 0
step: 2. See | User phir bhi value dekh sakta hai. | focus: 1
step: 3. Check | Server id ko phir check karta hai. | focus: 2
:::

### 3.1 Field secret nahi

:::steps
title: Field secret nahi
subtitle: Jaise Razorpay aur Field secret nahi
nodes: Hide | See | Check
captions: ui | user | server
pill: ok | focus
step: 1. Hide | Hidden field UI se chhupi hai. | focus: 0
step: 2. See | User phir bhi value dekh sakta hai. | focus: 1
step: 3. Check | Server id ko phir check karta hai. | focus: 2
:::

Hidden field woh idea hai jiska naam pehle lena chahiye. Hidden field woh id le jaati hai jo user ne type nahi ki. Yeh secret nahi hai. Server ko check karna hai ki yeh user us id ko pay kar sakta hai. Razorpay form amount 50 aur order id post kar sakta hai, aur action charge se pehle order dhoondhti hai. type=hidden ko authorisation mat samjho. Dikhta amount phir bhi validate hota hai. Hidden id empty checks ko skip nahi karti. Bolte waqt hidden id ko secret se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Action hidden order id ko bina ownership check ke charge kar deti hai. User request mein field edit kar sakta hai. Order server pe load karo aur confirm karo ki woh is session ki hai. Razorpay charge kisi aur ka order isliye pay na kare kyunki hidden field ne kaha. Hidden field secret nahi hai. Main id server pe check karta hoon.

### 3.2 Kaise bolein

:::steps
title: Kaise bolein
subtitle: Jaise Razorpay aur Kaise bolein
nodes: Action | Check | Pending
captions: server | again | button
pill: ok | focus
step: 1. Action | Action server pe chalti hai. | focus: 0
step: 2. Check | Validation dubara hoti hai. | focus: 1
step: 3. Pending | pending button band karta hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam The sentence hai. Form server action pe post hota hai, action validate karti hai, pending doosra click rokta hai, aur ok receipt pe redirect karta hai. Razorpay ki do files field checks aur teen statuses dikhati hain. Yeh kaho ki key server pe rehti hai. Yeh kaho ki hidden id check hoti hai, trust nahi. Bolte waqt action ko receipt se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Jawab kehta hai HTML form hi kaafi security hai. Browser ko skip kiya ja sakta hai. Action wahi check hai jo matter karti hai. Kaho server validate karta hai, phir pending, phir receipt. Bina server check ke Razorpay button ko amount 0 bhejne ke liye force kiya ja sakta hai. Main server pe validate karta hoon, pending dikhata hoon, aur ok ke baad receipt pe redirect karta hoon.

## 4. Ek hi charge

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. In this lesson, it handles a payment form validated on the server. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Ek hi charge
subtitle: Jaise Razorpay same key do baar aaye to doosri payment kyun nahi banti dikhaye
nodes: Key | Replay | New
captions: once | same | other
pill: ok | focus
step: 1. Key | Har attempt ki ek key hoti hai. | focus: 0
step: 2. Replay | Wahi key wahi result deti hai. | focus: 1
step: 3. New | Nayi key naya attempt hai. | focus: 2
:::

### 4.1 Idempotency key

:::steps
title: Idempotency key
subtitle: Jaise Razorpay aur Idempotency key
nodes: Key | Replay | New
captions: once | same | other
pill: ok | focus
step: 1. Key | Har attempt ki ek key hoti hai. | focus: 0
step: 2. Replay | Wahi key wahi result deti hai. | focus: 1
step: 3. New | Nayi key naya attempt hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Idempotency kya hai. Idempotency key server ko dohraya hua post wahi payment maanne deti hai, taaki retry do baar charge na kare. ok:Asha:50 ka Razorpay retry same key ke saath pehli receipt de, doosra 50 na banaye. Key ek attempt ke liye hai. Jo nayi payment user maange use nayi key milti hai. Pending plus key akeli pending se mazboot hai, kyunki network button enable hone ke baad bhi retry kar sakta hai. Bolte waqt same key ko nayi key se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Key user ka naam hai, isliye Asha ki do alag payments ek mein gir jaati hain. Naam attempt ke liye unique nahi hai. Form khulte waqt bani random id use karo, us attempt ke saath store karo. Razorpay ko din mein baad ki doosri 50 Asha ke liye isliye mana nahi karna chahiye ki key uska naam thi. Idempotency key attempt ke liye unique hai, customer ke naam ke liye nahi.

### 4.2 Model

:::steps
title: Model
subtitle: Jaise Razorpay aur Model
nodes: Map | Next | Comment
captions: form | real | model
pill: ok | focus
step: 1. Map | Model form ko Map se padhta hai. | focus: 0
step: 2. Next | Asli action FormData leti hai. | focus: 1
step: 3. Comment | Comment concept-model kehta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The stand-in hai. Stand-in get wala Map use karta hai. Asli server action FormData leti hai. Checks wahi hain. PayAction.js aur ActionStatus.js Razorpay lesson results print karte hain. CI card charge nahi karti. Prints labels hain. App mein wahi empty aur ok strings return karo jo form render kar sake, phir ok pe redirect karo. Bolte waqt model ko live charge se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. ok:Asha:50 ko asli Razorpay payment id bata diya jaata hai. Yeh naam aur amount se bana lesson label hai. Kaho action checks ke baad ok return kar sakti hai. Payment invent mat karo. Razorpay pay form ki picture hai, quoted charge nahi. Prints validation aur status ke lesson results hain, live payment nahi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A server action runs when the form submits. | Secret client bundle mein nahi hota.
line: I validate the name and the amount again on the server. | Browser check akela kaafi nahi hota.
line: Pending disables the button so a second click does not pay twice. | Error pe button wapas khulna chahiye.
line: After ok I redirect to a receipt so refresh does not pay again. | Receipt ek GET page hoti hai.
line: A hidden id is not a secret. I check it on the server. | User request mein field badal sakta hai.
line: Zero is not a payment. Empty name is not ok. | Dono alag empty results hain.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Server pe check.** Validate again woh idea hai jiska naam pehle lena chahiye. Form fields server pe padho, strings trim karo, aur missing name ya non-positive amount reject karo. Razorpay empty:name, empty:amount, aur ok:Asha:50 print karta hai. Asha ke aas paas ki spaces ok se pehle trim hoti hain. Zero payment nahi hai. Chhota result return karo jo form dikha sake. Khaali naam pe throw mat karo. Bolte waqt empty ko ok se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Pending.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Pending kya hai. Jab action chale, status pending hota hai aur submit button disabled hota hai. Error aur ok endings hain. Razorpay pending, error:retry, aur ok print karta hai. Dono endings pe pending clear karo warna button mara rehta hai. Client hook form status padh sakta hai. Action khud result return karti hai. Bolte waqt pending ko ending se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Hidden id.** Hidden field woh idea hai jiska naam pehle lena chahiye. Hidden field woh id le jaati hai jo user ne type nahi ki. Yeh secret nahi hai. Server ko check karna hai ki yeh user us id ko pay kar sakta hai. Razorpay form amount 50 aur order id post kar sakta hai, aur action charge se pehle order dhoondhti hai. type=hidden ko authorisation mat samjho. Dikhta amount phir bhi validate hota hai. Hidden id empty checks ko skip nahi karti. Bolte waqt hidden id ko secret se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Ek hi charge.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Idempotency kya hai. Idempotency key server ko dohraya hua post wahi payment maanne deti hai, taaki retry do baar charge na kare. ok:Asha:50 ka Razorpay retry same key ke saath pehli receipt de, doosra 50 na banaye. Key ek attempt ke liye hai. Jo nayi payment user maange use nayi key milti hai. Pending plus key akeli pending se mazboot hai, kyunki network button enable hone ke baad bhi retry kar sakta hai. Bolte waqt same key ko nayi key se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Server action kya hai?

:::answer
**Jawab:** Server action woh function hai jo server pe chalti hai jab form submit hota hai, browser ko secret nahi chahiye.

1. Khaali form empty:name hai.
2. Amount 0 empty:amount hai.
3. Asha aur 50 ok hai.

**Edges:** Action ko client bundle mein secret ke saath mat rakho.
:::

2. pending status kyun dikhate hain?

:::answer
**Jawab:** pending ka matlab request chal rahi hai, button band hona chahiye taaki doosra click na jaye.

1. pending pehli line hai.
2. error:retry retry deta hai.
3. ok success hai.

**Edges:** pending ko hamesha ke liye chhod dena user ko atka deta hai.
:::

3. useFormStatus kya idea hai?

:::answer
**Jawab:** Form status batata hai ki yahi submit pending hai, taaki button disable ho sake.

1. Status pending ho to button band.
2. ok ya error pe button khule.
3. Yeh client hook hai, server action ke saath.

**Edges:** Poore page ko pending mat banao.
:::

4. Validation kahan hoti hai?

:::answer
**Jawab:** Browser check jaldi feedback hai. Server action phir bhi trim aur amount check karti hai.

1. empty:name server ka result hai.
2. Amount 0 reject hota hai.
3. Client check ko bypass kiya ja sakta hai.

**Edges:** Sirf HTML required pe bharosa mat karo.
:::

5. Redirect kab karte hain?

:::answer
**Jawab:** Success ke baad receipt page pe le jao, taaki refresh doosri payment na bheje.

1. ok:Asha:50 success hai.
2. Refresh post ko dobara chala sakta hai.
3. Receipt GET page safe refresh hai.

**Edges:** Error pe redirect karna message kho sakta hai.
:::

6. Hidden field kya rakhta hai?

:::answer
**Jawab:** Hidden field woh id rakhti hai jo user type nahi karta, jaise order id, aur server use phir check karta hai.

1. User amount type karta hai.
2. Id form ke saath jaati hai.
3. Server id ko trust karke bina check ke accept nahi karta.

**Edges:** Hidden field ko secret mat samjho, user use dekh sakta hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek pay function likho jo khaali naam ko empty:name aur Asha with 50 ko ok:Asha:50 kare. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Razorpay ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Form post server function ko kaise call karta hai?
---
Seedha jawab yeh hai. Server action woh function hai jo server pe chalti hai jab form submit hota hai, browser ko secret nahi chahiye. Khaali form empty:name hai. Razorpay jaisa chhota scene yeh point pakad leta hai. Amount 0 empty:amount hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Action ko client bundle mein secret ke saath mat rakho. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Asha aur 50 ok hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab payment server pe ho, server action use karo.
:::

:::qa
Double click do payments kyun bana sakta hai?
---
Seedha jawab yeh hai. pending ka matlab request chal rahi hai, button band hona chahiye taaki doosra click na jaye. pending pehli line hai. Razorpay jaisa chhota scene yeh point pakad leta hai. error:retry retry deta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. pending ko hamesha ke liye chhod dena user ko atka deta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. ok success hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab action chale, pending dikhao aur khatam hone pe hatao.
:::

:::qa
Button ko pending kaise pata chalta hai?
---
Seedha jawab yeh hai. Form status batata hai ki yahi submit pending hai, taaki button disable ho sake. Status pending ho to button band. Razorpay jaisa chhota scene yeh point pakad leta hai. ok ya error pe button khule. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Poore page ko pending mat banao. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Yeh client hook hai, server action ke saath. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab sirf pay button busy ho, usi form ka status padho.
:::

:::qa
Sirf browser check kyun kaafi nahi?
---
Seedha jawab yeh hai. Browser check jaldi feedback hai. Server action phir bhi trim aur amount check karti hai. empty:name server ka result hai. Razorpay jaisa chhota scene yeh point pakad leta hai. Amount 0 reject hota hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Sirf HTML required pe bharosa mat karo. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Client check ko bypass kiya ja sakta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab action likho, server pe dubara validate karo.
:::

:::qa
Success ke baad wahi form kyun na chhodo?
---
Seedha jawab yeh hai. Success ke baad receipt page pe le jao, taaki refresh doosri payment na bheje. ok:Asha:50 success hai. Razorpay jaisa chhota scene yeh point pakad leta hai. Refresh post ko dobara chala sakta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Error pe redirect karna message kho sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Receipt GET page safe refresh hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab payment ok ho, receipt dikhao. Error pe form pe raho.
:::

:::qa
Train ya order id form mein kaise jaati hai?
---
Seedha jawab yeh hai. Hidden field woh id rakhti hai jo user type nahi karta, jaise order id, aur server use phir check karta hai. User amount type karta hai. Razorpay jaisa chhota scene yeh point pakad leta hai. Id form ke saath jaati hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Hidden field ko secret mat samjho, user use dekh sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Server id ko trust karke bina check ke accept nahi karta. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab order id bhejo, server pe use dobara verify karo.
:::

