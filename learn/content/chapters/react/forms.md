---
title: Forms
slug: forms
section: react
code: js
description: "Controlled input ki value state mein rehti hai aur onChange use update karta hai. Submit trim karke empty check karta hai. preventDefault reload rokta hai."
tags: [react, forms, controlled, submit]
---

## Introduction

Tools se pehle picture ka naam lo. Naam A controlled input hai. Controlled input state ki value dikhata hai, aur onChange agla value state mein likhta hai, isliye React source of truth hai. IRCTC naam field narrowed:Asha print karti hai aur Asha rakhti hai, aur submit event use replace nahi karta. Agar input keystrokes ignore kare, value set hai aur onChange gayab hai. Dono chahiye. Yeh file us pair ka concept-model hai. Asli input value={name} aur onChange={(event) => setName(event.target.value)} use karta hai. Bolte waqt state ko input se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Input value ke liye controlled hai aur DOM mein bhi sirf edit hota hai, isliye do copies alag ho jaati hain. Agar woh agree na karein to React agli render pe DOM ko state pe reset kar degi. Controlled chuno: state plus onChange. Ya uncontrolled chuno aur submit pe DOM padho. Mix mat karo. Jo IRCTC naam render ke baad khaali pe wapas kude, woh DOM mein update hua jab state khaali rahi. Controlled input ki value state mein rehti hai. onChange hi akela writer hai.

## 1. Value aur change

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a passenger name shown in an input from state. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Value aur change
subtitle: Jaise IRCTC naam har keystroke pe state mein kaise jaata hai dikhaye
nodes: Change | Store | Ignore
captions: Asha | state | submit
pill: ok | focus
step: 1. Change | change event Asha lakar aata hai. | focus: 0
step: 2. Store | value Asha ban jaati hai. | focus: 1
step: 3. Ignore | submit type value nahi chhedta. | focus: 2
:::

### 1.1 Controlled

:::steps
title: Controlled
subtitle: Jaise IRCTC aur Controlled
nodes: Change | Store | Ignore
captions: Asha | state | submit
pill: ok | focus
step: 1. Change | change event Asha lakar aata hai. | focus: 0
step: 2. Store | value Asha ban jaati hai. | focus: 1
step: 3. Ignore | submit type value nahi chhedta. | focus: 2
:::

The pair woh idea hai jiska naam pehle lena chahiye. value state dikhati hai. onChange event leta hai, type ko change pe narrow karta hai, aur event.value store karta hai. IRCTC narrowed:Asha, phir Asha, phir rejected, phir Asha print karta hai. Chauthi line saboot hai ki rejected event ne naam clear nahi kiya. JSX mein handler (event) => setName(event.target.value) hota hai. Model event.value wahi tarah store karta hai. Bolte waqt value ko onChange se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. onChange event log karta hai aur setter kabhi call nahi karta. State khaali rehti hai, isliye agli render khaali value input mein wapas rakh deti hai. State ko event ki agali string pe set karo. Jo IRCTC field type na ho sake woh aksar value hai bina setter ke. value aur onChange ek pair hain. Event log karna update nahi hai.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Controlled input change pe value state mein rakhta hai, submit type reject hota hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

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

:::steps
title: Uncontrolled
subtitle: Jaise IRCTC aur Uncontrolled
nodes: Dom | Submit | Live
captions: holds | read | harder
pill: ok | focus
step: 1. Dom | DOM value khud rakhta hai. | focus: 0
step: 2. Submit | Submit pe ek baar padho. | focus: 1
step: 3. Live | Beech ki validation mushkil hoti hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Uncontrolled hai. Uncontrolled input state se value nahi leta. Submit pe aap DOM padhte ho. Jo IRCTC form ko naam sirf end pe chahiye woh uncontrolled ho sakta hai, aur sample ka controlled path har change pe update karta hai. Agar typing ke dauran error chahiye, controlled sada choice hai. value bina onChange set karke yeh expect mat karo ki DOM letters rakhega. Wahi frozen input hai. Bolte waqt controlled ko uncontrolled se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Input pehle change pe uncontrolled se controlled ho jaata hai. React warn karti hai kyunki source of truth beech zindagi mein badal gaya. Field ki zindagi ke liye ek mode chuno. Jo IRCTC naam state mein khaali shuru ho use controlled rehna chahiye, khaali string samet. Main controlled ya uncontrolled chunta hoon aur wahin rehta hoon. Pehli key ke baad switch nahi karta.

## 2. Submit

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a passenger name shown in an input from state. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Submit
subtitle: Jaise IRCTC khaali naam aur Asha ka farak dikhaye
nodes: Spaces | Trim | Ok
captions: empty | Asha | name
pill: ok | focus
step: 1. Spaces | Sirf spaces empty hain. | focus: 0
step: 2. Trim | Asha ke spaces hat jaate hain. | focus: 1
step: 3. Ok | ok:Asha success hai. | focus: 2
:::

### 2.1 Trim

:::steps
title: Trim
subtitle: Jaise IRCTC aur Trim
nodes: Spaces | Trim | Ok
captions: empty | Asha | name
pill: ok | focus
step: 1. Spaces | Sirf spaces empty hain. | focus: 0
step: 2. Trim | Asha ke spaces hat jaate hain. | focus: 1
step: 3. Ok | ok:Asha success hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Trim then test kya hai. String trim karo, phir khaali result ko empty maano. Side spaces wala naam phir bhi wahi naam hai. IRCTC spaces ke liye empty aur padded Asha ke liye ok:Asha print karta hai. Untrimmed string ko booking call mein mat bhejo. Yahan empty field error hai, network error nahi. Bolte waqt empty ko ok se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Check trim se pehle if (value) hai, isliye spaces asli naam bankar paas ho jaate hain. Spaces ki string loose check ke liye kaafi truthy hai aur display trim ke baad phir bhi blank hai. Pehle trim karo, phir length test karo. Teen spaces naam wale IRCTC passenger ko ticket nahi milni chahiye. Main trim karta hoon, phir empty reject karta hoon. Spaces naam nahi hain.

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

:::steps
title: Reload rokna
subtitle: Jaise IRCTC aur Reload rokna
nodes: Enter | Prevent | Check
captions: submit | first | name
pill: ok | focus
step: 1. Enter | Enter form submit karta hai. | focus: 0
step: 2. Prevent | preventDefault pehle chalta hai. | focus: 1
step: 3. Check | Phir naam check hota hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition onSubmit hai. Submit ko form pe handle karo, preventDefault call karo, phir trim check chalao. Enter aur button dono usi handler pe aate hain. IRCTC booking form ko page reload karke user ka naam nahi khona chahiye. Agar poora navigation ho, preventDefault gayab tha ya form event pe nahi tha. Events chapter ne wahi call dikhayi. Yahan woh controlled state ki hifazat karti hai. Bolte waqt form event ko aapka check se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. preventDefault sirf button click pe hai, aur Enter phir bhi reload karta hai. Enter form submit karta hai. Woh har browser mein button click nahi karta jaise aap ummeed karte ho. Handler ko form ke onSubmit pe rakho. Jo IRCTC user Enter dabaye use empty ya ok dikhe, refreshed blank page nahi. Main form submit pe preventDefault karta hoon taaki Enter aur button ek path share karein.

## 3. Errors

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a passenger name shown in an input from state. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Errors
subtitle: Jaise IRCTC field error aur network error alag kaise rahein dikhaye
nodes: Empty | Text | Net
captions: name | near | other
pill: ok | focus
step: 1. Empty | Khaali naam field error hai. | focus: 0
step: 2. Text | Text input ke paas dikhe. | focus: 1
step: 3. Net | Network alag message hai. | focus: 2
:::

### 3.1 Field ke paas

:::steps
title: Field ke paas
subtitle: Jaise IRCTC aur Field ke paas
nodes: Empty | Text | Net
captions: name | near | other
pill: ok | focus
step: 1. Empty | Khaali naam field error hai. | focus: 0
step: 2. Text | Text input ke paas dikhe. | focus: 1
step: 3. Net | Network alag message hai. | focus: 2
:::

Field error woh idea hai jiska naam pehle lena chahiye. Field error us input ke baare mein hai. Text uske paas dikhao. Sirf laal border pe bharosa mat karo. IRCTC box ke neeche Enter a passenger name keh sakta hai jab submit empty return kare. Screen reader ko text chahiye, sirf colour nahi. Asli markup mein message ko input se label aur error id se jodo. Bolte waqt text ko sirf colour se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Akela signal laal outline hai, aur message tooltip hai. Keyboard aur screen-reader users tooltip kabhi na dekhein. Sentence ko page mein, field ke paas rakho. IRCTC naam ki error bina hover ke padhi jaani chahiye. Field errors input ke paas dikhta hua text hain, sirf colour nahi.

### 3.2 Double submit

:::steps
title: Double submit
subtitle: Jaise IRCTC aur Double submit
nodes: First | Busy | Done
captions: start | off | on
pill: ok | focus
step: 1. First | Pehla click request shuru karta hai. | focus: 0
step: 2. Busy | Busy hone pe button band hai. | focus: 1
step: 3. Done | ok ya error ke baad button khulta hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam One booking hai. Jab request chale submit disable karo taaki doosra click doosri ticket na banaye. IRCTC pay click ek booking bheje, do nahi isliye ki button active raha. ok aur error pe button phir se enable karo, warna user atak jaata hai. busy ek status hai, jaise data-fetching chapter. Yeh naam clear karne ki wajah nahi. Bolte waqt busy ko doosri ticket se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Error ke baad button disabled reh jaata hai, isliye user retry nahi kar sakta. busy true hua aur error branch pe kabhi clear nahi hua. busy ko ok path aur error path dono mein clear karo. IRCTC error naam ko box mein chhode aur button clickable rahe. Main submit sirf tab disable karta hoon jab request chale, phir use phir se enable karta hoon.

## 4. Kaise bolein

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a passenger name shown in an input from state. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Kaise bolein
subtitle: Jaise IRCTC controlled form ko ek paragraph mein kaise samjhayein dikhaye
nodes: State | Change | Submit
captions: value | set | check
pill: ok | focus
step: 1. State | State value rakhti hai. | focus: 0
step: 2. Change | onChange state likhta hai. | focus: 1
step: 3. Submit | Submit trim aur empty karta hai. | focus: 2
:::

### 4.1 Teen hisse

:::steps
title: Teen hisse
subtitle: Jaise IRCTC aur Teen hisse
nodes: State | Change | Submit
captions: value | set | check
pill: ok | focus
step: 1. State | State value rakhti hai. | focus: 0
step: 2. Change | onChange state likhta hai. | focus: 1
step: 3. Submit | Submit trim aur empty karta hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three parts kya hai. State naam rakhti hai, onChange use update karta hai, aur submit preventDefault ke baad trim karke empty reject karta hai. IRCTC ke do samples change path aur submit path hain. Controlled tab kaho jab React state source of truth ho. Agar woh accessibility poochein to label aur text error ka zikr karo. Bolte waqt state ko submit se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Jawab sirf yeh kehta hai ki hum form tag use karte hain. Bina controlled state aur bina preventDefault ke form tag phir bhi reload karta hai. Teen hisse ka naam lo. Akela IRCTC form tag Asha ko React state mein nahi rakhta. Controlled ka matlab state, onChange, aur aisa submit hai jo trim kare aur reload roke.

### 4.2 Model

:::steps
title: Model
subtitle: Jaise IRCTC aur Model
nodes: Node | JSX | App
captions: prints | prose | real
pill: ok | focus
step: 1. Node | Node branches print karta hai. | focus: 0
step: 2. JSX | JSX prose mein inline hai. | focus: 1
step: 3. App | Asli app input element use karti hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The stand-in hai. Stand-in string store karta hai aur submit trim karta hai. Woh input element mount nahi karta. NameInput.js aur NameSubmit.js IRCTC lesson hain, concept-model mark ke saath. Inline JSX value={name} asli attribute pair hai. File result ko model karti hai. CI prints chalati hai, browser form nahi. Bolte waqt model ko input element se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Sample strings ko private IRCTC validation rule bata diya jaata hai. Woh lesson labels hain: narrowed, empty, aur ok. Kaho form aise kaam kar sakta hai. Company rule invent mat karo. IRCTC passenger naam ki picture hai, koi quoted spec nahi. Prints controlled naam field ke lesson results hain.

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

