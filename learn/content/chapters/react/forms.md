---
title: Forms
slug: forms
section: react
code: js
description: "Controlled input ki value state mein rehti hai aur onChange use update karta hai. Submit trim karke empty check karta hai. preventDefault reload rokta hai."
tags: [react, forms, controlled, submit]
---

## Introduction

Controlled input apni value React state se dikhata hai aur `onChange` ke zariye har keystroke wapas state mein likhta hai, jisse React hi single source of truth rehta hai. Hamara IRCTC naam field `narrowed:Asha` print karta hai aur `Asha` ko save rakhta hai, jabki koi `submit` event use overwrite nahi karta. Agar input typing ignore kar raha ho, to `value` set hai lekin `onChange` missing hai—dono ka saath hona zaroori hai. Asli JSX mein aap `value={name}` aur `onChange={(event) => setName(event.target.value)}` likhte ho, jise hamara Node model dikhata hai.

Controlled aur uncontrolled modes ko kabhi mix mat karo—jaise `value` set karke input ko sirf DOM mein edit karna. Jab bhi DOM aur React state alag honge, React agli render par DOM ko wapas state par reset kar dega. Ek mode chuno: ya to controlled (`state` + `onChange`), ya uncontrolled (submit par DOM padho).

## 1. Value aur change

### 1.1 Controlled

Controlled pair mein `value` state dikhata hai, aur `onChange` event lekar `event.type` ko `"change"` par check karta hai aur `event.value` store karta hai. Hamara IRCTC sample `narrowed:Asha`, `Asha`, `rejected`, aur phir `Asha` print karta hai—jo dikhata hai ki rejected submit event ne saved naam clear nahi kiya. JSX mein handler `(event) => setName(event.target.value)` hota hai. `value` (display) aur `onChange` (state writer) ko alag-alag samjho.

Aisa `onChange` handler mat likho jo sirf event log kare aur setter call na kare. State khaali rahegi aur agli render input ko phir se khaali kar degi—agar koi IRCTC field type nahi hone de rahi, to aksar `value` ke saath setter missing hota hai.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Controlled input change par value state mein rakhta hai, submit type reject hota hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js NameInput.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
let value = "";
function onChange(event) {
  if (!event || event.type !== "change") return "rejected";
  value = event.value;
  return "narrowed:" + value;
}
console.log(onChange({ type: "change", value: "Asha" }));
console.log(value);
console.log(onChange({ type: "submit", value: "X" }));
console.log(value);
```

**Expected output**

```output
narrowed:Asha
Asha
rejected
Asha
```

### 1.2 Uncontrolled

Uncontrolled input `value` ko React state se nahi jodta; uski jagah form submit hone par aap seedha DOM element padhte ho. Jis IRCTC form ko passenger ka naam sirf end mein chahiye woh uncontrolled ho sakta hai, jabki typing ke dauran live validation ke liye controlled zyada aasan rehta hai. Bina `onChange` ke kabhi `value` set mat karo, warna input freeze ho jayega.

Pehla keystroke aane par kisi input ko uncontrolled se controlled par switch mat karo. Beech mein source of truth badalne par React warning deta hai—state mein `name` ko shuru se hi empty string `""` rakho taaki field pehli render se controlled rahe.

## 2. Submit

### 2.1 Trim

Submit par pehle string ke aage-peeche ki spaces trim karo, aur agar result khaali bache to use validation error maano. Hamara IRCTC sample `"  "` ke liye `empty` aur `" Asha "` ke liye `ok:Asha` print karta hai. Booking API ko kabhi untrimmed string mat bhejo, aur client-side `empty` validation error ko network error se alag rakho.

Trim karne se pehle `if (value)` check mat lagao, kyunki sirf spaces wali string truthy hoti hai aur loose check se nikal jaati hai. Pehle trim karo aur phir length check karo taaki teen spaces naam wale IRCTC passenger ki ticket na ban jaye.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Khaali naam empty hai, trim ke baad Asha ok hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js NameSubmit.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function submit(value) {
  const name = String(value || "").trim();
  if (!name) return "empty";
  return "ok:" + name;
}
console.log(submit("  "));
console.log(submit(" Asha "));
```

**Expected output**

```output
empty
ok:Asha
```

### 2.2 Reload rokna

`<form>` element par `onSubmit` lagao, `preventDefault()` call karo, aur phir apna trim check chalao. Enter dabana aur submit button click karna dono isi ek handler par aate hain, jisse IRCTC booking form page reload karke user ka likha naam nahi khota.

`preventDefault()` sirf button ke `onClick` handler par mat lagao. Enter dabane par `<form>` seedha submit hota hai aur zaroori nahi ki button ka click handler chale—hamesha form ke `onSubmit` par handle karo taaki Enter aur button ek hi safe path use karein.

## 3. Errors

### 3.1 Field ke paas

Field error ko input ke paas visible text ki tarah dikhao—sirf laal border par bharosa mat karo. Submit par `empty` aane par IRCTC box ke neeche "Enter a passenger name" dikha sakta hai, aur asli markup mein screen readers ke liye use `<label>` aur error ID se jodo.

Sirf laal outline aur hover tooltip ke bharose error mat dikhao. Keyboard aur screen-reader users ko tooltip kabhi nahi dikhta—error message ko field ke paas page par saaf text mein rakho.

### 3.2 Double submit

Booking request chalte waqt submit ko disable rakho taaki doosra click doosri ticket na bana de. IRCTC pay click par ek hi booking jaani chahiye, aur success ya error dono par button wapas enable ho jaana chahiye—`busy` status ke chakkar mein user ka likha naam clear mat karo.

Error aane par submit button ko hamesha ke liye disabled mat chhod do kyunki `busy` `true` hua aur error branch mein reset nahi hua. `ok` aur `error` dono paths mein `busy` ko wapas `false` karo taaki user galti sudhar kar dubara try kar sake.

## 4. Kaise bolein

### 4.1 Teen hisse

Controlled form ke teen saaf hisse hote hain: state value rakhti hai, `onChange` use update karta hai, aur form ka `onSubmit` `preventDefault()` call karke input ko trim karta hai aur khaali hone par reject karta hai. Accessibility ke baare mein poochne par labels aur visible text errors ka zikr zaroor karo.

Sirf yeh mat kaho ki "hum `<form>` tag use karte hain." Bina controlled state aur `preventDefault()` ke `<form>` tag submit par phir bhi page reload kar dega—teeno hisson ko saath mein batao.

### 4.2 Model

Yeh Node stand-in bina asli DOM input mount kiye ek string store karta hai aur submit par trim karta hai. `NameInput.js` aur `NameSubmit.js` plain JavaScript mein state aur validation logic model karte hain, jabki asli JSX mein `value={name}` aur `onChange` saath lagte hain.

Sample strings (`narrowed`, `empty`, `ok`) ko IRCTC ka koi official validation rule mat batao. Yeh sirf teaching labels hain jo dikhate hain ki controlled passenger-name field kaise behave karta hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A controlled input keeps its value in state. | onChange hi writer hota hai.
line: I pass value and onChange together. | Ek ke bina input freeze ho sakta hai.
line: I trim the name and then reject empty. | Spaces passenger ka naam nahi hain.
line: I call preventDefault on the form submit. | Enter bhi usi handler pe aata hai.
line: A field error is text next to the input. | Sirf laal border kaafi nahi hota.
line: I disable submit only while the request runs. | Error ke baad button wapas khulna chahiye.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Value aur change.** The pair woh idea hai jiska naam pehle lena chahiye. value state dikhati hai. onChange event leta hai, type ko change pe narrow karta hai, aur event.value store karta hai. IRCTC narrowed:Asha, phir Asha, phir rejected, phir Asha print karta hai. Chauthi line saboot hai ki rejected event ne naam clear nahi kiya. JSX mein handler (event) => setName(event.target.value) hota hai. Model event.value wahi tarah store karta hai. Bolte waqt value ko onChange se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Submit.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Trim then test kya hai. String trim karo, phir khaali result ko empty maano. Side spaces wala naam phir bhi wahi naam hai. IRCTC spaces ke liye empty aur padded Asha ke liye ok:Asha print karta hai. Untrimmed string ko booking call mein mat bhejo. Yahan empty field error hai, network error nahi. Bolte waqt empty ko ok se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Errors.** Field error woh idea hai jiska naam pehle lena chahiye. Field error us input ke baare mein hai. Text uske paas dikhao. Sirf laal border pe bharosa mat karo. IRCTC box ke neeche Enter a passenger name keh sakta hai jab submit empty return kare. Screen reader ko text chahiye, sirf colour nahi. Asli markup mein message ko input se label aur error id se jodo. Bolte waqt text ko sirf colour se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three parts kya hai. State naam rakhti hai, onChange use update karta hai, aur submit preventDefault ke baad trim karke empty reject karta hai. IRCTC ke do samples change path aur submit path hain. Controlled tab kaho jab React state source of truth ho. Agar woh accessibility poochein to label aur text error ka zikr karo. Bolte waqt state ko submit se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **5. Edge.** value bina onChange ke input freeze ho jaata hai.

## Practice Questions

1. Controlled input kya hai?

:::answer
**Jawab:** Controlled input ki value state se aati hai aur har change setter se state update karta hai.

1. change Asha narrowed print karta hai.
2. value Asha ban jaati hai.
3. submit type value nahi badalta.

**Edges:** value bina onChange ke input freeze ho jaata hai.
:::

2. Khaali submit kya kare?

:::answer
**Jawab:** Trim ke baad khaali naam empty hota hai, Asha ok hota hai.

1. submit spaces empty print karta hai.
2. Asha ke aas paas space trim ho jaati hai.
3. ok:Asha success hai.

**Edges:** Server ko spaces bhej dena galat passenger bana sakta hai.
:::

3. Uncontrolled input kab hota hai?

:::answer
**Jawab:** Uncontrolled input DOM mein value rakhta hai. Controlled state ko source of truth maanta hai.

1. Controlled har keystroke pe state update karta hai.
2. Uncontrolled submit pe ek baar padhta hai.
3. Validation beech mein chahiye to controlled aasan hai.

**Edges:** Dono ko mila dena value jump kar sakti hai.
:::

4. preventDefault form pe kyun hai?

:::answer
**Jawab:** Form ka default reload hai, preventDefault uske baad aapka state wala submit chalta hai.

1. onSubmit handler event leta hai.
2. preventDefault pehle call hota hai.
3. Phir trim aur empty check hota hai.

**Edges:** Button click pe rokna kabhi form ko nahi rokta.
:::

5. Ek field ki error kahan dikhe?

:::answer
**Jawab:** Field error us input ke paas dikhe, page error network ke liye alag rahe.

1. empty naam ki field error hai.
2. network alag status hai.
3. Dono ek hi string nahi hone chahiye.

**Edges:** Sirf border laal karna screen reader ko nahi batata.
:::

6. Disable submit kab karte hain?

:::answer
**Jawab:** Jab request chal rahi ho submit disable karo, taaki doosra click doosri booking na bheje.

1. Pehla click request shuru karta hai.
2. busy hone pe button band ho.
3. error ya ok ke baad button wapas aaye.

**Edges:** Hamesha disabled button user ko atka deta hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek onChange likho jo Asha store kare aur submit type ko reject kare, phir khaali string ko empty print karo. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh IRCTC ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
value aur onChange saath kyun hote hain?
---
Seedha jawab yeh hai. Controlled input ki value state se aati hai aur har change setter se state update karta hai. change Asha narrowed print karta hai. IRCTC jaisa chhota scene yeh point pakad leta hai. value Asha ban jaati hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. value bina onChange ke input freeze ho jaata hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. submit type value nahi badalta. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab naam likho, value aur onChange dono jodo.
:::

:::qa
Sirf spaces wala naam valid kyun nahi?
---
Seedha jawab yeh hai. Trim ke baad khaali naam empty hota hai, Asha ok hota hai. submit spaces empty print karta hai. IRCTC jaisa chhota scene yeh point pakad leta hai. Asha ke aas paas space trim ho jaati hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Server ko spaces bhej dena galat passenger bana sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. ok:Asha success hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab form submit ho, trim karke empty check karo.
:::

:::qa
ref se value padhna controlled se kaise alag hai?
---
Seedha jawab yeh hai. Uncontrolled input DOM mein value rakhta hai. Controlled state ko source of truth maanta hai. Controlled har keystroke pe state update karta hai. IRCTC jaisa chhota scene yeh point pakad leta hai. Uncontrolled submit pe ek baar padhta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Dono ko mila dena value jump kar sakti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Validation beech mein chahiye to controlled aasan hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab live error dikhana ho, controlled rakho.
:::

:::qa
Submit reload ko kaise rokte hain?
---
Seedha jawab yeh hai. Form ka default reload hai, preventDefault uske baad aapka state wala submit chalta hai. onSubmit handler event leta hai. IRCTC jaisa chhota scene yeh point pakad leta hai. preventDefault pehle call hota hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Button click pe rokna kabhi form ko nahi rokta. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Phir trim aur empty check hota hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab Enter dabे, form onSubmit pe preventDefault rakho.
:::

:::qa
Naam ki galti ko page error se kaise alag rakhein?
---
Seedha jawab yeh hai. Field error us input ke paas dikhe, page error network ke liye alag rahe. empty naam ki field error hai. IRCTC jaisa chhota scene yeh point pakad leta hai. network alag status hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Sirf border laal karna screen reader ko nahi batata. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Dono ek hi string nahi hone chahiye. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab naam khali ho, text error input ke paas likho.
:::

:::qa
Double click do tickets kyun bana sakta hai?
---
Seedha jawab yeh hai. Jab request chal rahi ho submit disable karo, taaki doosra click doosri booking na bheje. Pehla click request shuru karta hai. IRCTC jaisa chhota scene yeh point pakad leta hai. busy hone pe button band ho. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Hamesha disabled button user ko atka deta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. error ya ok ke baad button wapas aaye. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab booking chal rahi ho, button disable karo aur baad mein kholo.
:::

