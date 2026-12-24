---
title: Effects
slug: effects
section: react
code: js
description: "Effect paint ke baad chalta hai taaki subscription ya timer sync rahe, aur cleanup return kar sake. Rules of hooks: top level, same order, sirf component ya custom hook se."
tags: [react, effect, useEffect, rules-of-hooks]
---

## Introduction

Effect woh code hai jo screen paint hone ke baad chalta hai, taaki aapka component timers, subscriptions ya network calls jaise external systems ke saath sync mein rahe—aur yeh ek cleanup function bhi return kar sakta hai. WhatsApp chat message thread screen par aane ke baad subscribe karta hai, aur hamara sample kaam shuru aur band hone par `subscribe,cleanup` print karta hai. Agar koi kaam user ke click se trigger hota hai, to woh event handler mein jaata hai; agar woh paint ke baad screen ko bahar ki duniya se sync karta hai, to woh `useEffect` mein jaata hai. Effects aur event handlers ko alag-alag samjho.

Render ke dauran kabhi subscription shuru mat karo, warna har re-render par ek aur naya socket khul jayega. Render ko ek pure UI description rehna chahiye—render ke dauran side effects aapki ummeed se kahin zyada baar chalte hain. `subscribe` call ko `useEffect` ke andar rakho aur ek cleanup function return karo jo socket band kare.

## 1. Paint ke baad

### 1.1 Effect ki definition

`useEffect` ek aisa function register karta hai jise React browser ke paint karne ke baad chalata hai, us waqt nahi jab component apni UI description return kar raha ho. WhatsApp thread pehle messages paint karta hai, phir effect subscribe karta hai (`subscribe` hamare sample mein). Hamara Node model effect ko turant chalata hai taaki output dikhe, jabki asli React paint ke baad tak rukta hai. Network requests, timers aur subscriptions effects mein aate hain; display text calculate karna render mein aata hai.

Bina dependency plan ke effect ke andar bina condition `setState` call mat karo, warna infinite loop ban jayega: state update se re-render hoga, jo effect ko phir chalayega, jo state ko phir update karega. State sirf tab update karo jab bahar ka data sach mein badla ho, aur apni asli dependencies sahi se list karo.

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

Cleanup woh function hai jo aap effect se return karte ho. React use effect ke dubara chalne se theek pehle aur component ke unmount hone par call karta hai. Hamara WhatsApp sample `subscribe,cleanup` (pehle start, phir stop) print karta hai; agar aap returned cleanup function hata doge, to purani subscription khuli reh jayegi. Asli React mein aap `stop()` haath se call nahi karte—React dependency badalne aur unmount par cleanup apne aap chalata hai.

`chatId` badalne par pichhle socket ko band kiye bina nayi subscription shuru mat karo. Bina cleanup ke har thread switch par ek aur listener khula reh jaata hai aur purani chats ke messages aate rehte hain. Aisa cleanup function return karo jo usi `chatId` ko unsubscribe kare jo us effect run mein capture hua tha, taaki WhatsApp chat B sunne se pehle chat A ko band kar de.

## 2. Rules of hooks

### 2.1 Top level

Hooks ko sirf React function component ya custom hook ke top level par call karo, aur har render par bilkul same order mein call karo. Hamara WhatsApp sample `useState,useMemo` aur phir `useState,useEffect,useMemo` print karta hai, jo khisakti hui hook list dikhata hai. Hook ko kabhi `if`, loop ya nested function ke andar mat rakho—kyunki React hook memory ko naam se nahi balki call position se track karta hai.

`useEffect` ko sirf tabhi call mat karo jab chat khuli ho, warna band render par slot list chhoti ho jayegi aur aage ke hooks galat slots padh lenge. Hooks ko hamesha top level par bina condition call karo, aur condition (jaise `chatId` string hai ya nahi) ko effect ke andar rakho.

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

Custom hook aapka likha hua ek function hai jiska naam `use` se shuru hota hai aur jo doosre hooks call kar sakta hai, taaki kai components ek subscription pattern share kar sakein. Jaise WhatsApp ka `useChat` `useEffect` aur uske cleanup dono ko apne andar rakh sakta hai, aur har screen `useChat` ko top level par call karti hai. `connectChat` naam ka plain helper jo `useEffect` call kare rules todta hai—use `useChat` naam do aur uske andar ke hook calls ko unconditional rakho.

Sirf isliye `useChat` ko click handler ke andar call mat karo kyunki aapko woh subscribe karne ka sahi waqt lagta hai. Hooks ka order user clicks par depend nahi kar sakta—`useChat` ko component ke top par call karo, aur click handler ko sirf message bhejne do.

## 3. Dependencies

### 3.1 Array

Dependency array un saari reactive values ko list karta hai jinhe effect padhta hai; jab bhi unmein se koi badalti hai, React cleanup chalakar effect ko dubara run karta hai. Jo WhatsApp effect `[chatId]` list karta hai woh thread badalne par dubara subscribe karta hai, jabki khaali array `[]` pehle paint ke baad sirf ek baar chalta hai aur unmount par cleanup karta hai, baad ke props ko ignore karte hue.

Jab effect `chatId` ko close over kar raha ho to dependency array ko khaali mat chhodo. `chatId` badalne par React effect ko skip kar dega aur WhatsApp window hamesha pehli chat ke typing events se judi rahegi. Agar effect koi value padhta hai, to use dependency array mein zaroor daalo.

### 3.2 Loop se bacho

Dependencies sirf tabhi badalni chahiye jab asli external fact badle. Har render par banaya gaya naya object ya array literal React ko har baar "naya" dikhta hai. Dependency array mein naye banaye gaye object ki bajaye `chatId` (ek string) ya `chat.id` jaisi primitive values par depend karo.

Dependency array mein kabhi `options={{}}` jaisa inline object mat likho, warna effect har render par cleanup aur dubara subscribe karta rahega. Agar WhatsApp socket har second reconnect ho raha hai, to network ko dosh dene se pehle unstable object ya array dependency check karo.

## 4. Event nahi

### 4.1 Click alag hai

Event handler tab chalta hai jab user kuch karta hai, jabki effect tab chalta hai jab screen paint ho chuki ho aur sync karna ho. WhatsApp par message bhejna ek click (event) hai, jabki online status subscription banaye rakhna ek effect hai. Dono ko milane se sirf thread kholne par hi message chala jayega.

Draft text state badalne par message bhejne wala call kabhi `useEffect` ke andar mat rakho. Typing ka matlab send karna nahi hota—message button ke `onClick` handler se bhejo, aur `useEffect` ko sirf socket connected rakhne ke liye use karo.

### 4.2 Teen rules yaad

Dependency arrays par jaane se pehle Hooks ke teen rules yaad rakho: (1) hooks ko sirf top level par call karo, (2) sirf React components ya custom hooks se call karo, aur (3) har render par bilkul same order mein call karo. WhatsApp screen `useState` aur `useEffect` ko usi order mein call karti hai chahe draft khaali ho ya na ho, jaisa `HookOrder.js` dikhata hai.

Conditional hook call ko bachane ke liye hooks linter warning ko kabhi disable mat karo. Linter rule React ke positional slot contract ko bachata hai—hook ko top level par le jao aur condition ko uske andar rakho.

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
- **5. Edge.** Effect ke andar seedha paint mat karo.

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

