---
title: "Caching on the client"
slug: caching-on-client
section: frontend-system-design
code: js
description: "Memory hit tab hai jab body expire na hui ho. Stale purani body hai. Miss ka matlab key nahi mili. Draft local storage mein reh sakta hai. Token aur password wahan nahi. Menu key mein city honi chahiye. Personal cart menu cache nahi hai."
tags: [cache, memory, local-storage, stale]
---

## Introduction

A client cache woh idea hai jiska naam pehle lena chahiye. Client cache response ko browser mein rakhta hai taaki agla read network ko tab tak skip kar sake jab tak expire na ho. Swiggy menu time 5 pe hit:idli, time 10 pe stale, aur kabhi store na hue cart ke liye miss print karta hai. Draft local storage mein reh sakta hai. Token memory mein rehta hai. Password rejected hai. Stale-while-revalidate purana menu dikhata hai aur naya laata hai. Order post ko success bankar cache mat karo. Bolte waqt hit ko miss se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Payment token local storage mein likh diya jaata hai taaki tab jaldi khule. Us origin ki koi bhi script local storage padh sakti hai. Token memory mein rakho. Local storage mein sirf non-secret draft rakho. Swiggy draft ke liye local, token ke liye memory, aur password ke liye rejected print karta hai. Main menu cache karta hoon. Token ya password local storage mein nahi rakhta.

## 1. Memory

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a menu kept in memory for a short time, and a token kept out of local storage. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Memory
subtitle: Jaise Swiggy menu hit se stale kaise banta hai dikhaye
nodes: Hit | Stale | Miss
captions: idli | old | cart
pill: ok | focus
step: 1. Hit | Time 5 hit:idli hai. | focus: 0
step: 2. Stale | Time 10 stale hai. | focus: 1
step: 3. Miss | Cart miss hai. | focus: 2
:::

### 1.1 Teen results

:::steps
title: Teen results
subtitle: Jaise Swiggy aur Teen results
nodes: Hit | Stale | Miss
captions: idli | old | cart
pill: ok | focus
step: 1. Hit | Time 5 hit:idli hai. | focus: 0
step: 2. Stale | Time 10 stale hai. | focus: 1
step: 3. Miss | Cart miss hai. | focus: 2
:::

Hit, stale, miss woh idea hai jiska naam pehle lena chahiye. Hit stored body hai expires se pehle. Stale ka matlab clock expires ke baad hai. Miss ka matlab key hai hi nahi. Swiggy ka menu time 5 pe idli hai aur time 10 pe stale. Is model mein now >= expires stale hai, isliye time 10 hit nahi hai. Stale data sirf refresh ke saath dikhao, ya chhupa do agar galat price spinner se bura ho. Bolte waqt hit ko stale se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Stale menu live ki tarah dikhta hai, isliye band restaurant ab bhi khula lagta hai. Clock nikal chuka tha aur UI ne yeh nahi kaha. Use stale mark karo aur refresh karo, ya refresh fail ho to clear empty state dikhao. Swiggy menu ko band kitchen ko khula nahi dikhana chahiye. Hit kaafi fresh hai. Stale row ko refresh hona chahiye ya label hona chahiye.

Yeh file plain Node hai. Time 5 pe menu hit hai, time 10 pe stale hai, cart miss hai kyunki store mein nahi. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js MenuMemory.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
const mem = new Map();
function read(key, now) {
  const row = mem.get(key);
  if (!row) return "miss";
  if (now >= row.expires) return "stale";
  return "hit:" + row.body;
}
mem.set("menu", { body: "idli", expires: 10 });
console.log(read("menu", 5));
console.log(read("menu", 10));
console.log(read("cart", 5));
```

**Expected output**

```output
hit:idli
stale
miss
```

### 1.2 Key

:::steps
title: Key
subtitle: Jaise Swiggy aur Key
nodes: City | User | Wide
captions: part | out | waste
pill: ok | focus
step: 1. City | City key ka hissa hai. | focus: 0
step: 2. User | User id public menu key mein nahi. | focus: 1
step: 3. Wide | Bahut alag key cache ko bekar karti hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam The cache key hai. Key mein woh facts hain jo body badalte hain, jaise city. Public menu ke liye user id nahi hoti. Do cities ka Swiggy ek menu body share nahi karna chahiye. Agar har filter daal do, lagbhag har read miss ho jaata hai. Logout un keys ko hata de jinme user ho, chahe menu key mein user na ho. Bolte waqt city ko user id se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Key sirf menu shabd hai, isliye Delhi ki list doosri city mein dikh jaati hai. Body city pe depend karti thi aur key ne use ignore kiya. City ko key mein rakho. Ek city ka Swiggy menu doosri city ka menu nahi hai. Key mein woh hai jo body badalta hai. Public menu key mein user id nahi.

## 2. Kahan rakhein

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a menu kept in memory for a short time, and a token kept out of local storage. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Kahan rakhein
subtitle: Jaise Swiggy draft token aur password alag kyun hain dikhaye
nodes: Draft | Token | Secret
captions: local | memory | reject
pill: ok | focus
step: 1. Draft | Draft local hai. | focus: 0
step: 2. Token | Token memory hai. | focus: 1
step: 3. Secret | Password rejected hai. | focus: 2
:::

### 2.1 Local ya memory

:::steps
title: Local ya memory
subtitle: Jaise Swiggy aur Local ya memory
nodes: Draft | Token | Secret
captions: local | memory | reject
pill: ok | focus
step: 1. Draft | Draft local hai. | focus: 0
step: 2. Token | Token memory hai. | focus: 1
step: 3. Secret | Password rejected hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki The store kya hai. Local storage reload ke baad rehti hai aur origin ki koi script use padh sakti hai. Memory page ke saath jaati hai aur token ki jagah hai. Password store nahi hota. Swiggy local, memory, aur rejected print karta hai. Draft address local storage mein theek hai. Card number nahi. Session storage bhi page ki scripts padh sakti hain. Yeh secret box nahi hai. Bolte waqt local storage ko memory se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Card number local storage mein save ho jaata hai taaki agla checkout tez ho. Stored card number browser ke disk pe secret hai. Use reject karo. Payment host ko card yaad rakhne do agar user maange. Swiggy checkout ko card number local storage mein nahi rakhna chahiye. Drafts local ho sakte hain. Tokens memory mein rehte hain. Passwords aur card numbers rejected hain.

Yeh file plain Node hai. Draft local storage mein reh sakta hai. Token memory mein rehta hai. Password rejected hai. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js StorePlace.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function place(kind) {
  if (kind === "draft") return "local";
  if (kind === "token") return "memory";
  if (kind === "menu") return "memory";
  return "rejected";
}
console.log(place("draft"));
console.log(place("token"));
console.log(place("password"));
```

**Expected output**

```output
local
memory
rejected
```

### 2.2 Logout

:::steps
title: Logout
subtitle: Jaise Swiggy aur Logout
nodes: Drop | Keep | Next
captions: user | public | empty
pill: ok | focus
step: 1. Drop | Logout personal keys hataata hai. | focus: 0
step: 2. Keep | Public menu reh sakta hai. | focus: 1
step: 3. Next | Agla user khaali cart dekhta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Logout hai. Logout un keys ko hataata hai jo user ki hain. Public menu reh sakta hai. Agla insaan pichhla cart nahi dekhna chahiye. Swiggy city menu rakh sakta hai aur logout pe cart clear kar sakta hai. Memory tokens bhi clear karo, sirf local storage nahi. Shared computer woh case hai jo isko saaf dikhata hai. Bolte waqt cart ko public menu se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Logout sirf button chhupata hai aur cart memory mein chhod deta hai. Us tab pe agla login purani list padh sakta hai. Logout pe personal keys aur tokens delete karo. Shared phone pe agle insaan ke liye Swiggy cart khaali hona chahiye. Logout personal cache aur tokens clear karta hai. Public menu reh sakta hai.

## 3. Stale dikhana

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a menu kept in memory for a short time, and a token kept out of local storage. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Stale dikhana
subtitle: Jaise Swiggy purana menu kab dikhana hai dikhaye
nodes: Show | Fetch | Fail
captions: old | new | keep
pill: ok | focus
step: 1. Show | Purana menu turant dikh sakta hai. | focus: 0
step: 2. Fetch | Naya read saath mein chalta hai. | focus: 1
step: 3. Fail | Fail pe purana menu label ke saath reh sakta hai. | focus: 2
:::

### 3.1 Refresh

:::steps
title: Refresh
subtitle: Jaise Swiggy aur Refresh
nodes: Show | Fetch | Fail
captions: old | new | keep
pill: ok | focus
step: 1. Show | Purana menu turant dikh sakta hai. | focus: 0
step: 2. Fetch | Naya read saath mein chalta hai. | focus: 1
step: 3. Fail | Fail pe purana menu label ke saath reh sakta hai. | focus: 2
:::

Stale while revalidate woh idea hai jiska naam pehle lena chahiye. Cached body dikhao, naya fetch karo, aur result replace ya label karo. Fail refresh ko naya mat banao. Swiggy pichhla menu dikha kar aaj ki prices swap kar sakta hai. Agar galat price nuksaan kare, stale ki jagah spinner dikhao. Jab purani price matter kare, user ko batao refresh chal raha hai. Bolte waqt purana menu ko fresh read se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Stale price bina label dikhti hai aur user galat amount order kar deta hai. UI ne expire data ko current maan liya. Use label karo ya order ko tab tak roko jab tak fresh price na aaye. Swiggy checkout ko stale menu price se charge nahi karna chahiye. Main list ke liye stale data dikha sakta hoon. Usse charge nahi karta.

### 3.2 Writes

:::steps
title: Writes
subtitle: Jaise Swiggy aur Writes
nodes: Read | Post | Fake
captions: ok | server | no
pill: ok | focus
step: 1. Read | Menu read cache ho sakta hai. | focus: 0
step: 2. Post | Order post server pe jaata hai. | focus: 1
step: 3. Fake | Cached post success nahi hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Reads and writes hai. Service worker cached read dubara de sakta hai. Order jaisa write server tak pahunchna chahiye. Cached post order nahi hai. Swiggy cached menu offline dikha sakta hai aur order ko placed mark karne se mana kar sakta hai. Agar network down ho, order pending rehta hai ya fail hota hai. Cache se success nahi banta. Purana cached shell naye API se mismatch kar sakta hai. Version plan karo. Bolte waqt cached read ko post se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Offline button kehta hai order placed hai kyunki post cache ho gaya. Kitchen ko woh mila hi nahi. Jab tak server post accept na kare, pending ya failed dikhao. Swiggy order tabhi real hai jab server kahe. Main reads cache karta hoon. Cached write ko success nahi maanta.

## 4. Kaise bolein

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a menu kept in memory for a short time, and a token kept out of local storage. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Kaise bolein
subtitle: Jaise Swiggy hit store aur write ko kaise bolein dikhaye
nodes: Clock | Secret | Write
captions: stale | memory | server
pill: ok | focus
step: 1. Clock | Hit stale aur miss clock se aate hain. | focus: 0
step: 2. Secret | Secret local storage mein nahi jaata. | focus: 1
step: 3. Write | Write server tak jaata hai. | focus: 2
:::

### 4.1 Teen points

:::steps
title: Teen points
subtitle: Jaise Swiggy aur Teen points
nodes: Clock | Secret | Write
captions: stale | memory | server
pill: ok | focus
step: 1. Clock | Hit stale aur miss clock se aate hain. | focus: 0
step: 2. Secret | Secret local storage mein nahi jaata. | focus: 1
step: 3. Write | Write server tak jaata hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. Hit versus stale versus miss kaho, kaho secret kahan nahi rehta, aur kaho write cached success nahi hai. Swiggy ki do files clock aur store dikhati hain. Agar menu city se badle to key mein city ka zikr karo. Hit rate quote mat karo. Bolte waqt read ko write se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Jawab kehta hai hum speed ke liye sab local storage mein cache karte hain. Sab mein token aur order post bhi hain. Menu, draft, aur jinhe reject karte ho unka naam lo. Swiggy answer fail hai agar token local storage mein ho. Main public reads cache karta hoon. Secrets local storage se bahar rakhta hoon. Writes server pe jaate hain.

### 4.2 Model

:::steps
title: Model
subtitle: Jaise Swiggy aur Model
nodes: Map | Browser | Comment
captions: clock | real | node
pill: ok | focus
step: 1. Map | Model Map aur clock hai. | focus: 0
step: 2. Browser | Asli storage alag API hai. | focus: 1
step: 3. Comment | Comment plain Node kehta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The model hai. Files hit, stale, miss, aur value kahan reh sakti hai yeh print karti hain. Yeh browser storage API nahi hain. MenuMemory.js aur StorePlace.js Swiggy lesson hain. idli label hai, live menu nahi. App mein aap memory, local storage, ya worker use karoge, rules wahi rahenge. Bolte waqt label ko live menu se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. expires 10 ko Swiggy ki asli cache setting bata diya jaata hai. Yeh chhoti clock hai taaki teen prints aa jayein. Rule kaho. Lesson number ko company fact mat banao. Swiggy menu versus cart ki picture hai. Prints client cache ke lesson labels hain, live menu nahi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A hit is fresh. Stale means the clock passed. A miss means no key. | Time 10 pe menu stale hota hai.
line: A draft can be local. A token stays in memory. | Password local storage mein nahi jaata.
line: The key includes the city when the menu changes by city. | User id public menu key mein nahi hota.
line: I can show a stale list and refresh it. I do not charge from it. | Galat price spinner se bhi bura ho sakta hai.
line: Logout clears personal keys. A public menu can stay. | Agla user purana cart nahi dekhta.
line: A cached read can be offline. A cached post is not an order. | Order tabhi real hota hai jab server kahe.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Memory.** Hit, stale, miss woh idea hai jiska naam pehle lena chahiye. Hit stored body hai expires se pehle. Stale ka matlab clock expires ke baad hai. Miss ka matlab key hai hi nahi. Swiggy ka menu time 5 pe idli hai aur time 10 pe stale. Is model mein now >= expires stale hai, isliye time 10 hit nahi hai. Stale data sirf refresh ke saath dikhao, ya chhupa do agar galat price spinner se bura ho. Bolte waqt hit ko stale se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Kahan rakhein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki The store kya hai. Local storage reload ke baad rehti hai aur origin ki koi script use padh sakti hai. Memory page ke saath jaati hai aur token ki jagah hai. Password store nahi hota. Swiggy local, memory, aur rejected print karta hai. Draft address local storage mein theek hai. Card number nahi. Session storage bhi page ki scripts padh sakti hain. Yeh secret box nahi hai. Bolte waqt local storage ko memory se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Stale dikhana.** Stale while revalidate woh idea hai jiska naam pehle lena chahiye. Cached body dikhao, naya fetch karo, aur result replace ya label karo. Fail refresh ko naya mat banao. Swiggy pichhla menu dikha kar aaj ki prices swap kar sakta hai. Agar galat price nuksaan kare, stale ki jagah spinner dikhao. Jab purani price matter kare, user ko batao refresh chal raha hai. Bolte waqt purana menu ko fresh read se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. Hit versus stale versus miss kaho, kaho secret kahan nahi rehta, aur kaho write cached success nahi hai. Swiggy ki do files clock aur store dikhati hain. Agar menu city se badle to key mein city ka zikr karo. Hit rate quote mat karo. Bolte waqt read ko write se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Memory hit stale aur miss kya hain?

:::answer
**Jawab:** Hit stored body deta hai jab tak expires na ho. Stale ka matlab time nikal gaya. Miss ka matlab key thi hi nahi.

1. time 5 hit:idli hai.
2. time 10 stale hai.
3. cart miss hai.

**Edges:** Stale menu purana price dikha sakta hai.
:::

2. Draft aur token alag store kyun hain?

:::answer
**Jawab:** Draft note local mein reh sakta hai kyunki woh secret nahi. Token memory mein rehta hai taaki page band hone pe script use na padhe.

1. draft local hai.
2. token memory hai.
3. password rejected hai.

**Edges:** Local storage koi bhi script us origin pe padh sakti hai.
:::

3. Stale-while-revalidate kya hai?

:::answer
**Jawab:** Pehle stale body dikhao taaki screen khaali na ho, phir naya read chalao aur aane pe replace karo.

1. Pehli paint purane menu se ho sakti hai.
2. Naya read background mein chalta hai.
3. Agar naya read fail ho to purana menu reh sakta hai.

**Edges:** User ko batao jab data refresh ho raha ho.
:::

4. Cart memory mein kyun nahi?

:::answer
**Jawab:** Menu kai logon jaisa ho sakta hai. Cart ek user ka hai, isliye use menu key ke saath store nahi karte.

1. menu hit ho sakta hai.
2. cart miss rehta hai jab use store na kiya ho.
3. User badle to cart key bhi badlegi.

**Edges:** Galat key agle user ko pehle ka cart dikha sakti hai.
:::

5. Service worker ka idea kya hai?

:::answer
**Jawab:** Service worker browser mein requests ko pakad kar pehle se rakha response de sakta hai, taaki network na ho to bhi shell dikhe.

1. Shell cache ho sakta hai.
2. Order post cache se success nahi hota.
3. Purana shell version mismatch de sakta hai.

**Edges:** Cached post ko order mat samjho.
:::

6. Cache key mein kya hota hai?

:::answer
**Jawab:** Key mein woh cheez honi chahiye jo body badal de, jaise city. Sirf menu naam kaafi nahi jab city alag ho.

1. Same city same body de sakti hai.
2. Doosri city doosri key hai.
3. User id public menu key mein nahi aata.

**Edges:** Bahut lambi key cache ko bekar kar deti hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Menu ko expires 10 ke saath rakho. time 5, time 10, aur missing cart ke labels print karo. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Swiggy ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Menu doosri baar network kyun nahi maangta?
---
Seedha jawab yeh hai. Hit stored body deta hai jab tak expires na ho. Stale ka matlab time nikal gaya. Miss ka matlab key thi hi nahi. time 5 hit:idli hai. Swiggy jaisa chhota scene yeh point pakad leta hai. time 10 stale hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Stale menu purana price dikha sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. cart miss hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab menu dikhao, stale ko refresh karo.
:::

:::qa
Token ko local storage mein kyun nahi rakhte?
---
Seedha jawab yeh hai. Draft note local mein reh sakta hai kyunki woh secret nahi. Token memory mein rehta hai taaki page band hone pe script use na padhe. draft local hai. Swiggy jaisa chhota scene yeh point pakad leta hai. token memory hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Local storage koi bhi script us origin pe padh sakti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. password rejected hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab value secret ho, use local storage mein mat rakho.
:::

:::qa
Purana menu dikha kar naya kaise laate ho?
---
Seedha jawab yeh hai. Pehle stale body dikhao taaki screen khaali na ho, phir naya read chalao aur aane pe replace karo. Pehli paint purane menu se ho sakti hai. Swiggy jaisa chhota scene yeh point pakad leta hai. Naya read background mein chalta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. User ko batao jab data refresh ho raha ho. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Agar naya read fail ho to purana menu reh sakta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab menu jaldi dikhana ho aur thoda purana theek ho.
:::

:::qa
Personal list ko shared memory kyun nahi maante?
---
Seedha jawab yeh hai. Menu kai logon jaisa ho sakta hai. Cart ek user ka hai, isliye use menu key ke saath store nahi karte. menu hit ho sakta hai. Swiggy jaisa chhota scene yeh point pakad leta hai. cart miss rehta hai jab use store na kiya ho. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Galat key agle user ko pehle ka cart dikha sakti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. User badle to cart key bhi badlegi. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab user logout kare, personal cache hatao.
:::

:::qa
Offline menu kaise dikhta hai?
---
Seedha jawab yeh hai. Service worker browser mein requests ko pakad kar pehle se rakha response de sakta hai, taaki network na ho to bhi shell dikhe. Shell cache ho sakta hai. Swiggy jaisa chhota scene yeh point pakad leta hai. Order post cache se success nahi hota. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Cached post ko order mat samjho. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Purana shell version mismatch de sakta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab sirf padhna ho, cache theek hai. Likhna server pe jaata hai.
:::

:::qa
City badle to purana menu kyun galat hai?
---
Seedha jawab yeh hai. Key mein woh cheez honi chahiye jo body badal de, jaise city. Sirf menu naam kaafi nahi jab city alag ho. Same city same body de sakti hai. Swiggy jaisa chhota scene yeh point pakad leta hai. Doosri city doosri key hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Bahut lambi key cache ko bekar kar deti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. User id public menu key mein nahi aata. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab body badalne wali cheez ho, use key mein rakho.
:::

