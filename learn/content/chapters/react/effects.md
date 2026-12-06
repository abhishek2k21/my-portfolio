---
title: Effects
slug: effects
section: react
code: js
description: "Effect paint ke baad chalta hai taaki subscription ya timer sync rahe, aur cleanup return kar sake. Rules of hooks: top level, same order, sirf component ya custom hook se."
tags: [react, effect, useEffect, rules-of-hooks]
---

## Introduction

An effect woh idea hai jiska naam pehle lena chahiye. Effect woh code hai jo screen paint hone ke baad chalta hai, taaki React ke bahar ki cheez se sync rahe, jaise timer, subscription, ya network call. Woh cleanup function return kar sakta hai. WhatsApp chat screen pe aane ke baad subscribe kar sakta hai, aur sample jab woh kaam shuru aur band hota hai to subscribe,cleanup print karta hai. Agar kaam click ki wajah se ho, woh event hai. Agar woh paint ke baad screen ko bahar ki duniya se sync kare, woh effect hai. Hook woh function hai jiska naam use se shuru hota hai. useEffect woh hook hai jo yeh paint-ke-baad ka kaam register karta hai. React hooks ko call order se yaad rakhti hai. Bolte waqt effect ko event se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Subscription render ke dauran shuru ho jaati hai, isliye har render naya socket kholti hai. Render ko pure description rehna chahiye. Render ke dauran side effects aapki soch se zyada baar chalte hain. Subscribe ko effect mein rakho, aur aisi cleanup return karo jo socket band kare. WhatsApp sample subscribe karke cleanup karta hai, description banate waqt socket kholne ki jagah. Effect paint ke baad chalta hai aur cleanup return kar sakta hai. Main render ke dauran subscribe nahi karta.

## 1. Paint ke baad

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. In this lesson, it handles a chat subscription kept in sync after paint. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: Paint ke baad
subtitle: Jaise WhatsApp chat socket description se alag kaise chalta hai dikhaye
nodes: Paint | Run | Clean
captions: first | subscribe | stop
pill: ok | focus
step: 1. Paint | Pehle description paint hoti hai. | focus: 0
step: 2. Run | Phir effect subscribe karta hai. | focus: 1
step: 3. Clean | Cleanup band karti hai. | focus: 2
:::

### 1.1 Effect ki definition

:::steps
title: Effect ki definition
subtitle: Jaise WhatsApp aur Effect ki definition
nodes: Paint | Run | Clean
captions: first | subscribe | stop
pill: ok | focus
step: 1. Paint | Pehle description paint hoti hai. | focus: 0
step: 2. Run | Phir effect subscribe karta hai. | focus: 1
step: 3. Clean | Cleanup band karti hai. | focus: 2
:::

After paint woh idea hai jiska naam pehle lena chahiye. useEffect ek function register karta hai jise React browser ke paint ke baad chalati hai, us waqt nahi jab component description return kar raha ho. WhatsApp thread messages paint karta hai, phir effect subscribe karta hai, jo sample subscribe shabd se dikhata hai. Model effect ko turant chalata hai taaki print dikhe. Asli React paint ke baad tak rukti hai. Comment concept-model kehta hai. Network, timers, aur subscriptions yahan hain. Message ka text render mein banta hai. Bolte waqt render ko effect se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Effect bina dependency plan ke har run pe state set karta hai, aur screen hamesha update hoti rehti hai. State update phir render karti hai, jo effect phir chalata hai, jo phir update karta hai. State tabhi set karo jab bahar ka data sach mein badla ho, aur asli dependencies likho. Jo WhatsApp unread counter bina shart state set kare woh ghoomega. Use tab set karna chahiye jab socket ka count badle. Effects bahar se sync karte hain. Woh doosra render nahi hain, aur unhe loop nahi banana chahiye.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Effect subscribe karta hai aur cleanup function return karta hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js ChatEffect.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
const log = [];
function useEffect(effect) {
  const cleanup = effect();
  return function stop() {
    if (typeof cleanup === "function") cleanup();
  };
}
const stop = useEffect(() => {
  log.push("subscribe");
  return () => log.push("cleanup");
});
stop();
console.log(log.join(","));
```

**Expected output**

```output
subscribe,cleanup
```

### 1.2 Cleanup

:::steps
title: Cleanup
subtitle: Jaise WhatsApp aur Cleanup
nodes: Start | Return | Stop
captions: subscribe | function | cleanup
pill: ok | focus
step: 1. Start | Effect subscribe push karta hai. | focus: 0
step: 2. Return | Woh cleanup function return karta hai. | focus: 1
step: 3. Stop | stop us function ko chalata hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Cleanup hai. Cleanup woh function hai jo aap effect se return karte ho. React use effect ke dobara chalne se pehle aur component ke jaate waqt call karti hai. WhatsApp sample subscribe,cleanup print karta hai, jo start phir stop hai. Agar aap returned function hata do, log sirf subscribe kahega aur purana kaam rukega nahi. Model stop ko haath se call karta hai. React cleanup ko dependency change aur unmount pe khud call karti hai. Bolte waqt subscribe ko cleanup se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Chat id badalne pe nayi subscription shuru hoti hai, aur purana socket khula chhod diya jaata hai. Bina cleanup ke har id listener jodti hai. Purani chat ke messages ab bhi aate hain. Aisi function return karo jo us id ko unsubscribe kare jise aapne capture kiya. Jo WhatsApp effect chatId pe depend kare use chat B sunne se pehle chat A band karna chahiye. Effect ki har subscribe ke saath aisi cleanup honi chahiye jo usi subscribe ko undo kare.

## 2. Rules of hooks

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. In this lesson, it handles a chat subscription kept in sync after paint. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: Rules of hooks
subtitle: Jaise WhatsApp hook calls ka order memory kaise hai dikhaye
nodes: Same | If | Slot
captions: order | shift | wrong
pill: ok | focus
step: 1. Same | Bina extra hook ke order useState,useMemo hai. | focus: 0
step: 2. If | if ke andar useEffect order badal deta hai. | focus: 1
step: 3. Slot | Agli call galat slot padh sakti hai. | focus: 2
:::

### 2.1 Top level

:::steps
title: Top level
subtitle: Jaise WhatsApp aur Top level
nodes: Same | If | Slot
captions: order | shift | wrong
pill: ok | focus
step: 1. Same | Bina extra hook ke order useState,useMemo hai. | focus: 0
step: 2. If | if ke andar useEffect order badal deta hai. | focus: 1
step: 3. Slot | Agli call galat slot padh sakti hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Rules of hooks kya hai. Hooks ko sirf React function component ya custom hook ke top level pe call karo, aur har render pe same order mein call karo. WhatsApp sample useState,useMemo aur phir useState,useEffect,useMemo print karta hai, jo khisakti hui list hai. Hook ko if, loop, ya nested function mein mat rakho. Condition ko hook ke andar rakho. React ki memory position se judi list hai. useState aur useEffect naam slots ko aapke liye label nahi karte. Bolte waqt top level ko if ke andar se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Hook sirf tab call hota hai jab chat khuli ho, isliye band render pe slot list chhoti hoti hai. Agla hook phir subscription wala slot padhta hai, ya React warn karti hai ki order badal gaya. Hook hamesha call karo. Uske value, ya null chat id, se effect ke andar ka kaam decide karo. WhatsApp screen useEffect har baar call kar sakti hai aur subscribe tabhi kare jab chatId string ho. Main hooks ko top pe bina shart ke call karta hoon. Conditions effect ke andar rehti hain.

Yeh file ek concept model hai, asli React ya Next runtime nahi. if ke andar hook order badal deta hai, isliye rules of hooks top level maangte hain. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js HookOrder.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function order(showExtra) {
  const calls = ["useState"];
  if (showExtra) calls.push("useEffect");
  calls.push("useMemo");
  return calls.join(",");
}
console.log(order(false));
console.log(order(true));
```

**Expected output**

```output
useState,useMemo
useState,useEffect,useMemo
```

### 2.2 Custom hook

:::steps
title: Custom hook
subtitle: Jaise WhatsApp aur Custom hook
nodes: Name | Inside | Caller
captions: use | hooks | top
pill: ok | focus
step: 1. Name | Naam useChat jaisa use se shuru hota hai. | focus: 0
step: 2. Inside | Andar useState ya useEffect ho sakta hai. | focus: 1
step: 3. Caller | Component use top level se call karta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition A custom hook hai. Custom hook aapka function hai jiska naam use se shuru hota hai aur jo doosre hooks call kar sakta hai, taaki do components ek subscription pattern share karein. WhatsApp ka useChat effect aur cleanup chhupa sakta hai, aur har screen useChat ko top pe call karti hai. connectChat naam ka helper jo useEffect call kare illegal hai. Use useChat naam do aur top level se call karo. Rules custom hook ke andar bhi lagte hain. Uske apne hook calls bina shart ke hone chahiye. Bolte waqt custom hook ko plain helper se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. useChat click handler se call ho jaata hai kyunki subscribe ka waqt wahi laga. Hooks nested event functions se call nahi ho sakte. Order clicks pe depend karne lagega. useChat ko component ke top pe call karo. Click handler message bheje, jo event hai. WhatsApp send button event hai. Socket setup useChat mein top pe rehta hai. Custom hooks use se shuru hote hain aur top level se call hote hain, click se kabhi nahi.

## 3. Dependencies

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. In this lesson, it handles a chat subscription kept in sync after paint. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: Dependencies
subtitle: Jaise WhatsApp chat id badalne pe effect kaise dobara chalta hai dikhaye
nodes: Empty | Id | Clean
captions: once | again | before
pill: ok | focus
step: 1. Empty | Khaali array mount jaisa hota hai. | focus: 0
step: 2. Id | chatId badalne pe effect dobara chalta hai. | focus: 1
step: 3. Clean | Dobara chalne se pehle cleanup hoti hai. | focus: 2
:::

### 3.1 Array

:::steps
title: Array
subtitle: Jaise WhatsApp aur Array
nodes: Empty | Id | Clean
captions: once | again | before
pill: ok | focus
step: 1. Empty | Khaali array mount jaisa hota hai. | focus: 0
step: 2. Id | chatId badalne pe effect dobara chalta hai. | focus: 1
step: 3. Clean | Dobara chalne se pehle cleanup hoti hai. | focus: 2
:::

Dependencies woh idea hai jiska naam pehle lena chahiye. Dependency array un values ki list hai jo effect padhta hai. Jab ek badle, React cleanup chalati hai aur phir effect. Jo WhatsApp effect chatId list kare woh alag thread khulne pe dubara subscribe karta hai. Khaali array ka matlab hai pehle paint ke baad chalo aur component jaate waqt cleanup karo, baad ke props ko ignore karke. Agar aap effect ke andar chatId padho, chatId ko array mein rakho. Gayab entry stale value hai. Bolte waqt khaali array ko chatId wali array se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Effect chatId ko close over karta hai lekin array khaali hai, isliye naya thread phir bhi pehli id use karta hai. React effect ko chhod deti hai kyunki dependency list nahi badli, chahe closure ki id purani ho. chatId ko array mein jodo aur cleanup mein pichhli id unsubscribe karo. Jo WhatsApp window pehli chat ke typing events dikhati rahe, usne dependencies mein chatId chhoda. Agar effect koi value padhe, woh value dependency hai. Khaali ka matlab hai main sach mein ek baar chahta hoon.

### 3.2 Loop se bacho

:::steps
title: Loop se bacho
subtitle: Jaise WhatsApp aur Loop se bacho
nodes: Object | Dep | Stable
captions: new | change | id
pill: ok | focus
step: 1. Object | Har render naya object bana sakti hai. | focus: 0
step: 2. Dep | Naya object dependency ko hamesha badla hua dikhata hai. | focus: 1
step: 3. Stable | Id ya string stable dependency hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Stable dependencies hai. Dependency tabhi badle jab bahar ka fact badle. Har render ka naya object har baar naya dikhta hai. Jo WhatsApp effect chatId string pe depend kare woh tab rerun hota hai jab id string badle, har paint pe nahi. Agar effect har render pe log kare, dependency list mein object ya array literal dhoondo. Jab id hi asli input ho, poore chat object ki jagah chat.id pe depend kar sakte ho. Bolte waqt string id ko naya object se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Dependency inline options={{}} hai, isliye effect hamesha cleanup aur subscribe karta rehta hai. Har render naya object banati hai, aur React badli hui dependency dekhti hai. Object ko bahar le jao, ya uske andar ke primitive fields pe depend karo. Jo WhatsApp socket har second reconnect kare woh aksar unstable dependency hota hai, kharab network nahi. Main stable values pe depend karta hoon. Inline object effect ko har render pe dobara chalata hai.

## 4. Event nahi

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. In this lesson, it handles a chat subscription kept in sync after paint. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: Event nahi
subtitle: Jaise WhatsApp click aur sync ko alag kaise rakhein dikhaye
nodes: Click | Sync | Once
captions: send | socket | careful
pill: ok | focus
step: 1. Click | Send button event hai. | focus: 0
step: 2. Sync | Socket effect hai. | focus: 1
step: 3. Once | Effect user ke bina bhi chal sakta hai. | focus: 2
:::

### 4.1 Click alag hai

:::steps
title: Click alag hai
subtitle: Jaise WhatsApp aur Click alag hai
nodes: Click | Sync | Once
captions: send | socket | careful
pill: ok | focus
step: 1. Click | Send button event hai. | focus: 0
step: 2. Sync | Socket effect hai. | focus: 1
step: 3. Once | Effect user ke bina bhi chal sakta hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Event versus effect kya hai. Event handler isliye chalta hai kyunki user ne kuch kiya. Effect isliye chalta hai kyunki screen paint hui aur sync chahiye. WhatsApp send click hai. Online subscription effect hai. Unhe milane se message tab chala jaata hai jab thread sirf khule. Pocho kaam kisne karwaya. Ungli ka matlab event hai. Paint hui screen ka matlab effect hai. Agla chapter events hai. Yeh chapter paint-ke-baad sync pe rehta hai. Bolte waqt click ko subscription se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Effect draft message tab bhej deta hai jab bhi text state badle. Typing send nahi hai. Effect ne state change ko user ka faisla maan liya. Button ke event handler se send karo. Effect sirf socket ko connected rakhne ke liye use karo. WhatsApp composer har keystroke post nahi kare. Button ek baar post kare. Clicks events hain. Subscriptions effects hain. Main useEffect se message nahi bhejta.

### 4.2 Teen rules yaad

:::steps
title: Teen rules yaad
subtitle: Jaise WhatsApp aur Teen rules yaad
nodes: Top | Who | Order
captions: level | component | same
pill: ok | focus
step: 1. Top | Call top level pe ho. | focus: 0
step: 2. Who | Sirf component ya custom hook. | focus: 1
step: 3. Order | Har render ka order same ho. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Three rules hai. Ek: sirf top level. Do: sirf components aur custom hooks se. Teen: har render ka same order, kyunki React ki list position use karti hai. WhatsApp screen useState aur useEffect usi order mein call karti hai, chahe draft khaali ho ya na ho. HookOrder sample rule teen ke tootne ki picture hai jab call kabhi kabhi dikhe. Dependency arrays se pehle teen rules bolo. Order hi neenv hai. Bolte waqt teen rules ko dependency list se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Hooks ki linter warning band kar di jaati hai taaki conditional call reh sake. Warning rules ka automated roop hai. Use chup karane se React ko slots ke naam nahi milte. Hook ko top pe le jao aur condition ko andar rakho. WhatsApp feature flag button chhupa sakti hai, aur draft ka useState phir bhi chalta hai. Main teen hook rules follow karta hoon. Conditional call rakhne ke liye warning band nahi karta.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: An effect runs after paint and can return a cleanup. | Render ke dauran subscribe nahi karte.
line: Cleanup closes the same work the effect started. | Purana socket band hona chahiye.
line: I call hooks at the top level, in the same order. | if ke andar hook order badal deta hai.
line: A custom hook starts with use and is called at the top. | Click se hook call nahi hota.
line: If the effect reads a value, that value is a dependency. | Khaali array ka matlab ek baar hota hai.
line: A click is an event. A subscription is an effect. | Send button message bhejta hai, effect nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Paint ke baad.** After paint woh idea hai jiska naam pehle lena chahiye. useEffect ek function register karta hai jise React browser ke paint ke baad chalati hai, us waqt nahi jab component description return kar raha ho. WhatsApp thread messages paint karta hai, phir effect subscribe karta hai, jo sample subscribe shabd se dikhata hai. Model effect ko turant chalata hai taaki print dikhe. Asli React paint ke baad tak rukti hai. Comment concept-model kehta hai. Network, timers, aur subscriptions yahan hain. Message ka text render mein banta hai. Bolte waqt render ko effect se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Rules of hooks.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Rules of hooks kya hai. Hooks ko sirf React function component ya custom hook ke top level pe call karo, aur har render pe same order mein call karo. WhatsApp sample useState,useMemo aur phir useState,useEffect,useMemo print karta hai, jo khisakti hui list hai. Hook ko if, loop, ya nested function mein mat rakho. Condition ko hook ke andar rakho. React ki memory position se judi list hai. useState aur useEffect naam slots ko aapke liye label nahi karte. Bolte waqt top level ko if ke andar se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Dependencies.** Dependencies woh idea hai jiska naam pehle lena chahiye. Dependency array un values ki list hai jo effect padhta hai. Jab ek badle, React cleanup chalati hai aur phir effect. Jo WhatsApp effect chatId list kare woh alag thread khulne pe dubara subscribe karta hai. Khaali array ka matlab hai pehle paint ke baad chalo aur component jaate waqt cleanup karo, baad ke props ko ignore karke. Agar aap effect ke andar chatId padho, chatId ko array mein rakho. Gayab entry stale value hai. Bolte waqt khaali array ko chatId wali array se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Event nahi.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Event versus effect kya hai. Event handler isliye chalta hai kyunki user ne kuch kiya. Effect isliye chalta hai kyunki screen paint hui aur sync chahiye. WhatsApp send click hai. Online subscription effect hai. Unhe milane se message tab chala jaata hai jab thread sirf khule. Pocho kaam kisne karwaya. Ungli ka matlab event hai. Paint hui screen ka matlab effect hai. Agla chapter events hai. Yeh chapter paint-ke-baad sync pe rehta hai. Bolte waqt click ko subscription se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Effect kya hai?

:::answer
**Jawab:** Effect woh code hai jo paint ke baad chalta hai taaki component bahar ki cheez, jaise subscription, se sync rahe.

1. Sample subscribe print karta hai.
2. Cleanup baad mein chalti hai.
3. Render description return karta hai, effect nahi.

**Edges:** Effect ke andar seedha paint mat karo.
:::

2. Cleanup kyun chahiye?

:::answer
**Jawab:** Cleanup woh function hai jo effect return karta hai, taaki purana timer ya socket band ho.

1. subscribe pehle aata hai.
2. stop cleanup chalata hai.
3. Print subscribe,cleanup hai.

**Edges:** Bina cleanup ke do sockets khule reh sakte hain.
:::

3. Rules of hooks kya hain?

:::answer
**Jawab:** Hooks ko top level pe, component ya custom hook ke andar, har render pe same order mein call karo.

1. Pehli line useState,useMemo hai.
2. Doosri line beech mein useEffect jodti hai.
3. Order badla, isliye slots galat padhte.

**Edges:** Loop ke andar hook bhi order todta hai.
:::

4. Custom hook kya hai?

:::answer
**Jawab:** Custom hook aapka function hai jiska naam use se shuru ho aur jo doosre hooks call kar sake.

1. Naam use se shuru hota hai.
2. Woh khud top level se call hota hai.
3. Andar ke hooks ka order uske andar fixed rehta hai.

**Edges:** Ordinary helper jo useState call kare rule todta hai agar naam use se na shuru ho.
:::

5. Dependency array kya kehti hai?

:::answer
**Jawab:** Dependency array woh values hain jinke badalne pe effect cleanup karke dubara chalta hai.

1. Khaali array mount aur unmount jaisa hota hai.
2. chatId array mein ho to id badalne pe effect dobara chale.
3. Bhooli hui dependency purani value pakad sakti hai.

**Edges:** Har render pe naya object dependency effect ko loop kar sakta hai.
:::

6. Effect aur event mein farak kya hai?

:::answer
**Jawab:** Event user ke click pe chalta hai. Effect render ke baad bahar ki cheez se sync karta hai.

1. Send button event handler hai.
2. Socket subscribe effect hai.
3. Dono ko ek doosre ki jagah mat likho.

**Edges:** Effect se message bhejna user ke bina fire ho sakta hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek effect model likho jo subscribe print kare aur cleanup return kare, phir stop karke dono words ek line mein dikhao. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh WhatsApp ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Effect ko render se alag kaise batayenge?
---
Seedha jawab yeh hai. Effect woh code hai jo paint ke baad chalta hai taaki component bahar ki cheez, jaise subscription, se sync rahe. Sample subscribe print karta hai. WhatsApp jaisa chhota scene yeh point pakad leta hai. Cleanup baad mein chalti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Effect ke andar seedha paint mat karo. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Render description return karta hai, effect nahi. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab chat subscribe karni ho, useEffect likho aur cleanup return karo.
:::

:::qa
Purani subscription ko kaise band karte hain?
---
Seedha jawab yeh hai. Cleanup woh function hai jo effect return karta hai, taaki purana timer ya socket band ho. subscribe pehle aata hai. WhatsApp jaisa chhota scene yeh point pakad leta hai. stop cleanup chalata hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Bina cleanup ke do sockets khule reh sakte hain. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Print subscribe,cleanup hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab chat id badle, purani id band karke nayi subscribe karo.
:::

:::qa
Hook ko if ke andar kyun nahi rakhte?
---
Seedha jawab yeh hai. Hooks ko top level pe, component ya custom hook ke andar, har render pe same order mein call karo. Pehli line useState,useMemo hai. WhatsApp jaisa chhota scene yeh point pakad leta hai. Doosri line beech mein useEffect jodti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Loop ke andar hook bhi order todta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Order badla, isliye slots galat padhte. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab condition chahiye, hook ke andar if rakho, hook ko if ke andar nahi.
:::

:::qa
useChat naam ka function kya rule follow karta hai?
---
Seedha jawab yeh hai. Custom hook aapka function hai jiska naam use se shuru ho aur jo doosre hooks call kar sake. Naam use se shuru hota hai. WhatsApp jaisa chhota scene yeh point pakad leta hai. Woh khud top level se call hota hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Ordinary helper jo useState call kare rule todta hai agar naam use se na shuru ho. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Andar ke hooks ka order uske andar fixed rehta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab do components same subscription chahein, useChat banao.
:::

:::qa
Effect kab dobara chalta hai?
---
Seedha jawab yeh hai. Dependency array woh values hain jinke badalne pe effect cleanup karke dubara chalta hai. Khaali array mount aur unmount jaisa hota hai. WhatsApp jaisa chhota scene yeh point pakad leta hai. chatId array mein ho to id badalne pe effect dobara chale. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Har render pe naya object dependency effect ko loop kar sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Bhooli hui dependency purani value pakad sakti hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab chat id badle, use dependency mein rakho.
:::

:::qa
Click pe message bhejna effect hai ya event?
---
Seedha jawab yeh hai. Event user ke click pe chalta hai. Effect render ke baad bahar ki cheez se sync karta hai. Send button event handler hai. WhatsApp jaisa chhota scene yeh point pakad leta hai. Socket subscribe effect hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Effect se message bhejna user ke bina fire ho sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Dono ko ek doosre ki jagah mat likho. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab user ne click kiya ho, handler likho.
:::

