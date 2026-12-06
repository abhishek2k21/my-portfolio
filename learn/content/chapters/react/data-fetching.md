---
title: "Data fetching"
slug: data-fetching
section: react
code: js
description: "Fetch screen ki chaar states hain: loading, error, empty, aur ready. Purani request ka jawab stale hota hai. Fetch effect mein hota hai."
tags: [react, fetch, loading, empty]
---

## Introduction

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Four states hai. Data screen loading hoti hai jab request bahar ho, error jab fail ho, empty jab safal ho aur zero items hon, aur ready jab items maujood hon. PhonePe balance sample loading, error:network, empty, aur ready:1 chaar alag lines print karta hai. Khaali array ko error mat maano. Request chali. Dikhaane ke liye kuch nahi tha. Fetch ek effect hai, kyunki woh paint ke baad network se baat karta hai. Event refresh shuru kar sakta hai, aur effect ya handler phir yeh states set karta hai. Bolte waqt loading ko empty se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Ek boolean isLoading loading, empty, aur error ko dhak leti hai, isliye screen unhe alag nahi kar pati. False ka matlab data ke saath success, kuch na hone ka success, ya woh failure ho sakta hai jise aap store karna bhool gaye. status string rakho: loading, error, empty, ya ready. Jo PhonePe screen ke paas sirf isLoading ho woh retry ko khaali wallet se alag nahi dikha sakti. Main loading, error, empty, aur ready ko alag states maanta hoon.

## 1. Chaar states

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a balance screen that shows loading, error, empty, or ready. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Chaar states
subtitle: Jaise PhonePe balance screen har state ko alag kaise dikhati hai dikhaye
nodes: Loading | Error | Ready
captions: wait | fail | rows
pill: ok | focus
step: 1. Loading | Request bahar hai. | focus: 0
step: 2. Error | Network fail hai. | focus: 1
step: 3. Ready | Items hon to ready, zero ho to empty. | focus: 2
:::

### 1.1 Status

:::steps
title: Status
subtitle: Jaise PhonePe aur Status
nodes: Loading | Error | Ready
captions: wait | fail | rows
pill: ok | focus
step: 1. Loading | Request bahar hai. | focus: 0
step: 2. Error | Network fail hai. | focus: 1
step: 3. Ready | Items hon to ready, zero ho to empty. | focus: 2
:::

Status first woh idea hai jiska naam pehle lena chahiye. Length se pehle status padho. Loading array ko ignore karti hai. Error message dikhati hai. Ready aur length zero empty hai. PhonePe loading, phir error:network, phir empty, phir ready:1 print karta hai. Agar aap length pehle check karo, to khaali initial array wali loading jaldi empty dikhegi. Sample branch ka concept-model hai, asli fetch nahi. CI network call nahi karti. Bolte waqt status ko length se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. UI no transactions dikhati hai jab status abhi loading ho. Initial items array khaali hai, aur empty check status check se pehle chala. Agar status loading ho, loading return karo. Uske baad error, empty, aur ready socho. PhonePe history page pehle spinner dikhaye, phir rows, empty line, ya retry. Main pehle status pe branch karta hoon. Empty sirf khatam hui success hai jisme zero items hon.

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

:::steps
title: Error aur empty
subtitle: Jaise PhonePe aur Error aur empty
nodes: Fail | None | Rows
captions: retry | calm | list
pill: ok | focus
step: 1. Fail | Error pe retry dikhao. | focus: 0
step: 2. None | Empty pe shant message dikhao. | focus: 1
step: 3. Rows | Ready pe list dikhao. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Different copy hai. Error copy retry deti hai. Empty copy kehti hai abhi kuch nahi. Ready copy list hai. Bina transactions wala PhonePe wallet empty hai. Fail hui request error:network hai, jo wahi sentence nahi. Do strings zor se padho. Agar woh mil jaayein, to aapne do states mila di. Khaali wallet pe retry button user ko sikhata hai ki kuch na hona failure hai. Bolte waqt retry ko shant empty line se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Dono branches Something went wrong text render karti hain. User nahi jaan sakta ki retry kare ya account sirf unused hai. Khaas error message aur khaas empty message likho. PhonePe Could not load balance, retry ke saath, ya No transactions yet, bina retry ke keh sakta hai. Error ko retry milta hai. Empty ko shant explanation. Woh ek string nahi hain.

## 2. Stale request

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a balance screen that shows loading, error, empty, or ready. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Stale request
subtitle: Jaise PhonePe purana jawab nayi screen ko kaise nahi likhta dikhaye
nodes: First | Second | Apply
captions: old | new | latest
pill: ok | focus
step: 1. First | Pehli request id 1 hai. | focus: 0
step: 2. Second | Doosri request id 2 hai. | focus: 1
step: 3. Apply | Sirf latest id screen likhti hai. | focus: 2
:::

### 2.1 Latest id

:::steps
title: Latest id
subtitle: Jaise PhonePe aur Latest id
nodes: First | Second | Apply
captions: old | new | latest
pill: ok | focus
step: 1. First | Pehli request id 1 hai. | focus: 0
step: 2. Second | Doosri request id 2 hai. | focus: 1
step: 3. Apply | Sirf latest id screen likhti hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki A request id kya hai. Har fetch ek id leti hai. Jab response aaye, use ignore karo agar nayi fetch shuru ho chuki ho. PhonePe pehli id ke liye stale print karta hai aur doosri ke liye empty, jisne zero items maange. Slow response zyada sach nahi hota. Latest request wahi hai jiska user wait kar raha hai. Yahi stale idea autocomplete ka hai. Balance refresh bhi race kar sakti hai. Bolte waqt purani id ko latest id se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Har response setState call karta hai, isliye purana payload naye ko overwrite kar deta hai. Network results us order mein nahi lauta ta jis order mein aapne bheje. State set karne se pehle response id ko latest id se compare karo. Jo PhonePe filter naye empty result ke baad kal ki rows dikha de, woh race haar gaya. Main us response ko ignore karta hoon jiski id latest nahi. Woh jawab stale hai.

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

:::steps
title: Effect mein fetch
subtitle: Jaise PhonePe aur Effect mein fetch
nodes: Render | Effect | Set
captions: status | start | later
pill: ok | focus
step: 1. Render | Render current status dikhata hai. | focus: 0
step: 2. Effect | Effect request start karta hai. | focus: 1
step: 3. Set | Response baad mein status set karta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Fetch as an effect hai. Render ke dauran request shuru karna har render pe fire kar sakta hai. Effect use paint ke baad shuru karta hai aur cleanup kar sakta hai. PhonePe balance effect account id pe depend karta hai aur loading set karta hai, phir ready ya error. Click bhi refresh shuru kar sakta hai. Woh handler loading set karta hai aur wahi apply path call karta hai. Cleanup purani id ko ignore kar sakti hai, jo effect ke roop mein stale check hai. Bolte waqt render ko effect se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. fetch component body mein call ho jaata hai taaki description mein balance aa sake. Render pure rehna chahiye. Request side effect hai aur dohraayegi. Jo status pehle se hai use render karo. Fetch effect mein shuru karo. Jo PhonePe page unrelated field ke har keystroke pe request kare usne render ke dauran fetch kiya. Main jo state hai use render karta hoon. Request effect ya click mein shuru karta hoon.

## 3. Purana data

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a balance screen that shows loading, error, empty, or ready. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Purana data
subtitle: Jaise PhonePe refresh poori screen ko kyun nahi mitata dikhaye
nodes: None | Keep | Busy
captions: spinner | rows | small
pill: ok | focus
step: 1. None | Jab items na hon, spinner dikhao. | focus: 0
step: 2. Keep | Jab items hon, unhe rakho. | focus: 1
step: 3. Busy | Chhota busy flag refresh dikhata hai. | focus: 2
:::

### 3.1 Pehli load

:::steps
title: Pehli load
subtitle: Jaise PhonePe aur Pehli load
nodes: None | Keep | Busy
captions: spinner | rows | small
pill: ok | focus
step: 1. None | Jab items na hon, spinner dikhao. | focus: 0
step: 2. Keep | Jab items hon, unhe rakho. | focus: 1
step: 3. Busy | Chhota busy flag refresh dikhata hai. | focus: 2
:::

Keep previous data woh idea hai jiska naam pehle lena chahiye. Pehli load pe dikhane ko kuch nahi hota, isliye loading screen sahi hai. Refresh purani rows rakh sakti hai aur busy mark kar sakti hai. Jo PhonePe balance pehle se rows dikha raha ho use blank page flash nahi karna chahiye jab user refresh kare. Agar items.length zero se badi ho, list ko full-screen spinner se mat badlo. Refresh ke dauran error rows rakh kar chhota message dikha sakti hai, ya unhe hata sakti hai agar data ab bharose layak na rahe. Bolte waqt pehli load ko refresh se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Har loading true items clear kar deti hai, isliye har refresh pe list blink karti hai. Loading ko akeli state maan liya gaya, aur rows use match karne ke liye phenk di gayin. Items tab tak rakho jab tak yeh pehli load na ho. Alag refreshing flag rakho. PhonePe last balance chhote spinner ke saath dikha sakta hai, khaali page ki jagah. Pehli load pe main list clear karta hoon. Refresh pe rows rakhta hoon aur chhota busy flag dikhata hoon.

### 3.2 Retry

:::steps
title: Retry
subtitle: Jaise PhonePe aur Retry
nodes: Fail | Button | Id
captions: show | retry | latest
pill: ok | focus
step: 1. Fail | Error message dikhao. | focus: 0
step: 2. Button | Retry naya fetch shuru karta hai. | focus: 1
step: 3. Id | Nayi id latest ban jaati hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Retry hai. Retry nayi request aur nayi id shuru karta hai, loading ya refreshing set karta hai, aur purane response ko ignore karta hai. error:network ke baad PhonePe retry ko failed response naye ke baad land nahi karne dena chahiye. Button event hai. Request phir bhi stale-id check use karti hai. Button ko disable karo jab nayi request latest ho aur abhi loading ho, taaki do retries andhe ban kar na juthein. Bolte waqt button ko request id se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Retry purani request id reuse karti hai, isliye uska response stale maan kar ignore ho jaata hai. Id aage nahi badhi, aur pichhli nayi id ab bhi latest hai. start dubara call karo taaki latest badhe, phir sirf us id ko apply karo. Jo PhonePe retry kuch na kare woh aisa response apply kar raha tha jise stale check ne sahi roop se gira diya. Retry nayi id shuru karti hai. Main response tabhi apply karta hoon jab woh id ab bhi latest ho.

## 4. Kaise bolein

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a balance screen that shows loading, error, empty, or ready. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Kaise bolein
subtitle: Jaise PhonePe chaar states aur stale ko ek jawab mein kaise rakhein dikhaye
nodes: Loading | Error | Empty
captions: wait | retry | zero
pill: ok | focus
step: 1. Loading | Pehle loading ka naam lo. | focus: 0
step: 2. Error | Phir error aur retry. | focus: 1
step: 3. Empty | Phir empty aur ready. | focus: 2
:::

### 4.1 Chaar naam

:::steps
title: Chaar naam
subtitle: Jaise PhonePe aur Chaar naam
nodes: Loading | Error | Empty
captions: wait | retry | zero
pill: ok | focus
step: 1. Loading | Pehle loading ka naam lo. | focus: 0
step: 2. Error | Phir error aur retry. | focus: 1
step: 3. Empty | Phir empty aur ready. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki The four names kya hai. Libraries se pehle loading, error, empty, aur ready bolo. States hi design hain. PhonePe balance ka jawab chaar printed lines ko example bana sakta hai. Agar aap sirf useEffect aur fetch kaho, to aapne woh chhod diya jo user dekhta hai. Phir ek sentence stale response ki jod do agar woh tez filters poochein. Bolte waqt chaar states ko library se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Jawab data library pe kood jaata hai aur empty ka naam nahi leta. Library chaar states render karne ki zaroorat nahi mitaati. States ka naam lo, phir kaho library unhe store kar sakti hai. PhonePe ko khaali wallet ki sentence phir bhi chahiye, chahe aap koi bhi fetch helper chuno. Main loading, error, empty, aur ready ka naam leta hoon. Helper unhe store kar sakta hai, screen phir bhi branch karti hai.

### 4.2 Model

:::steps
title: Model
subtitle: Jaise PhonePe aur Model
nodes: No net | Branch | Real
captions: ci | print | effect
pill: ok | focus
step: 1. No net | CI network call nahi karti. | focus: 0
step: 2. Branch | Print branch ka naam hai. | focus: 1
step: 3. Real | Asli app effect mein fetch karti hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The stand-in hai. Stand-in branch names print karta hai. Woh HTTP nahi karta. Comment use concept-model kehta hai. BalanceView.js aur StaleFetch.js PhonePe ki chaar states aur race ki pictures hain. Sample mein asli URL mat jodo. Lesson branch hai, live balance nahi. App mein wahi status strings effect se set karo jab response aaye. Bolte waqt print ko live request se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Sample ko is baat ka saboot maan liya jaata hai ki company endpoint ne yeh strings return ki. Strings lesson labels hain. Woh private API nahi hain. Kaho screen aisi dikh sakti hai. Private metric ya payload ka claim mat karo. PhonePe sirf balance screen ki roz ki picture hai, koi quoted internal design nahi. Prints loading, error, empty, ready, aur stale ke lesson labels hain.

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

