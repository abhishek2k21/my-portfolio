---
title: Routing
slug: routing
section: react
code: js
description: "URL path component chunta hai. place id path param hai, search query filter hai. not-found alag hai. Back history entry se chalta hai."
tags: [react, routing, url, history]
---

## Introduction

A route woh idea hai jiska naam pehle lena chahiye. Route woh rule hai jo URL padhta hai aur decide karta hai kaun sa component dikhe, taaki address bar screen se mile. Google Maps / ke liye home, /place/delhi ke liye place:delhi, aur /nope ke liye not-found print karta hai. Agar page refresh ho, URL ko wahi place kholna chahiye. Isliye id path mein rehti hai. Yeh file matching ka concept-model hai. Asli router browser sunta hai. CI sirf pure function chalati hai. Bolte waqt URL ko component se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Screen place badalti hai lekin URL / pe rehta hai, isliye refresh Delhi kho deta hai. Sirf component state memory thi. Address bar ko pata nahi tha. Place id path mein rakho aur usi path se render karo. Jo Google Maps link aap bhej sako usme place hona chahiye, jiske liye place:delhi khada hai. URL hi source hai ki kaun si screen khuli hai. Main path se render karta hoon.

## 1. Path

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps https://maps.google.com/ do jagah ke beech route dikhata hai. Is chapter ke numbers lesson values hain, Google Maps ka private data nahi.
en: Google Maps at https://maps.google.com/ shows a route between two places you type. In this lesson, it handles a place id taken from the URL to the screen. The numbers in this chapter are lesson values, not private data from Google Maps.
:::

:::steps
title: Path
subtitle: Jaise Google Maps slash se place id kaise nikalta hai dikhaye
nodes: Home | Place | Miss
captions: slash | id | not-found
pill: ok | focus
step: 1. Home | Sirf slash home hai. | focus: 0
step: 2. Place | place ke baad id hoti hai. | focus: 1
step: 3. Miss | Anjaan path not-found hai. | focus: 2
:::

### 1.1 Match

:::steps
title: Match
subtitle: Jaise Google Maps aur Match
nodes: Home | Place | Miss
captions: slash | id | not-found
pill: ok | focus
step: 1. Home | Sirf slash home hai. | focus: 0
step: 2. Place | place ke baad id hoti hai. | focus: 1
step: 3. Miss | Anjaan path not-found hai. | focus: 2
:::

Path match woh idea hai jiska naam pehle lena chahiye. Path ko todo, khaali tukde chhodo, aur screen ka naam aur mili hui id return karo. Google Maps /place/delhi ko place:delhi banata hai aur /nope ko not-found chhodta hai. Khaali id, jaise /place ya /place/, ko place banne ka natak nahi karna chahiye. Function pure hai. Wahi URL hamesha wahi screen naam deta hai. Bolte waqt path ko screen ka naam se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Har anjaan URL ko home maan liya jaata hai. User toote link ko asli home screen se alag nahi kar sakta. not-found return karo aur saaf missing page render karo. Google Maps ki typo ko chupchap default map nahi dikhana chahiye jaise link chala ho. Anjaan paths not-found hain. Home sirf slash hai.

Yeh file ek concept model hai, asli React ya Next runtime nahi. URL path component chunta hai: home, place id, ya not-found. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js PlaceRoute.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function match(url) {
  if (url === "/") return "home";
  const parts = String(url || "").split("/").filter(Boolean);
  if (parts[0] === "place" && parts[1]) return "place:" + parts[1];
  return "not-found";
}
console.log(match("/"));
console.log(match("/place/delhi"));
console.log(match("/nope"));
```

**Expected output**

```output
home
place:delhi
not-found
```

### 1.2 Param

:::steps
title: Param
subtitle: Jaise Google Maps aur Param
nodes: Segment | Id | Screen
captions: place | delhi | one
pill: ok | focus
step: 1. Segment | place segment resource ka type hai. | focus: 0
step: 2. Id | delhi us resource ki id hai. | focus: 1
step: 3. Screen | Ek component us id se data maangta hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam A path param hai. Path param woh segment hai jo ek resource ko identify kare, jaise /place/delhi mein delhi. Google Maps place screen delhi se fetch kar sakta hai, kisi chhupe variable se nahi. Refresh aur share dono tab chalte hain jab id path mein ho. Segment ko dikhane se pehle decode karo, taaki encoded characters percent codes bankar na dikhein. Bolte waqt segment ko resource se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Id us global se padi jaati hai jo pichhle click ne set ki, aur URL ignore hota hai. Naye tab ya refresh ke paas global nahi hota. URL wahi memory hai jo bachi rehti hai. Har render pe id match result se padho. Google Maps place page ko sirf link se delhi kholna chahiye. Place id har render pe path se aati hai, bachi hui global se nahi.

## 2. Query

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps https://maps.google.com/ do jagah ke beech route dikhata hai. Is chapter ke numbers lesson values hain, Google Maps ka private data nahi.
en: Google Maps at https://maps.google.com/ shows a route between two places you type. In this lesson, it handles a place id taken from the URL to the screen. The numbers in this chapter are lesson values, not private data from Google Maps.
:::

:::steps
title: Query
subtitle: Jaise Google Maps search text path se alag kaise rehta hai dikhaye
nodes: None | Cafe | Space
captions: empty | query | empty
pill: ok | focus
step: 1. None | Bina q ke empty hai. | focus: 0
step: 2. Cafe | cafe query:cafe hai. | focus: 1
step: 3. Space | Sirf space empty hai. | focus: 2
:::

### 2.1 q

:::steps
title: q
subtitle: Jaise Google Maps aur q
nodes: None | Cafe | Space
captions: empty | query | empty
pill: ok | focus
step: 1. None | Bina q ke empty hai. | focus: 0
step: 2. Cafe | cafe query:cafe hai. | focus: 1
step: 3. Space | Sirf space empty hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki A query kya hai. Query string optional filters rakhti hai. q search text hai. Use trim karo, aur blank ko empty maano. Google Maps empty, query:cafe, aur space ke liye empty print karta hai. Jab trimmed query khaali ho, search request mat chalao. Path /place/delhi reh sakta hai jab q badle. Woh alag sawal hain. Bolte waqt path ko query se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Code raw q ko search karta hai, spaces aur percent signs samet. URLSearchParams pehle hi decode kar chuka hota hai. Phir bhi trim chahiye taaki space query na bane. Trim karo, phir empty pe branch karo. Sirf space wala Google Maps box suggestions na maange. Main query trim karta hoon. Blank ka matlab empty hai, search nahi.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Search query trim ke baad empty ya query text hoti hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js SearchQuery.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function read(search) {
  const params = new URLSearchParams(search || "");
  const q = params.get("q") || "";
  if (!q.trim()) return "empty";
  return "query:" + q.trim();
}
console.log(read(""));
console.log(read("?q=cafe"));
console.log(read("?q=%20"));
```

**Expected output**

```output
empty
query:cafe
empty
```

### 2.2 Filter vs id

:::steps
title: Filter vs id
subtitle: Jaise Google Maps aur Filter vs id
nodes: Id | Filter | Share
captions: path | query | both
pill: ok | focus
step: 1. Id | Id path mein rehti hai. | focus: 0
step: 2. Filter | Filter query mein rehta hai. | focus: 1
step: 3. Share | Dono milkar poora link hain. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Two jobs hai. Identity path mein hoti hai. Optional filters query mein hote hain taaki woh gayab ho saken. Google Maps /place/delhi?q=cafe ek link ki tarah share kar sakta hai: kaun si jagah, aur kaun sa text. Agar q hataane pe bhi place khule, q filter tha. Agar segment hatane se place toote, woh identity thi. Akeli id ko query mein mat rakho agar missing query error honi chahiye. Path use karo. Bolte waqt identity ko filter se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Place id sirf ?id=delhi hai, aur khaali search page missing place jaisa dikhta hai. Queries girna aasan hai. Path stable identity hai. delhi ko path mein rakho. Google Maps share link ko place ka naam rakhna chahiye jab search text clear ho. Path place ka naam leta hai. Query optional search text rakhti hai.

## 3. History

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps https://maps.google.com/ do jagah ke beech route dikhata hai. Is chapter ke numbers lesson values hain, Google Maps ka private data nahi.
en: Google Maps at https://maps.google.com/ shows a route between two places you type. In this lesson, it handles a place id taken from the URL to the screen. The numbers in this chapter are lesson values, not private data from Google Maps.
:::

:::steps
title: History
subtitle: Jaise Google Maps back button pichhli jagah kaise kholta hai dikhaye
nodes: Push | Replace | Back
captions: new | fix | pop
pill: ok | focus
step: 1. Push | Naya place naya history entry hai. | focus: 0
step: 2. Replace | Replace tab jab URL ko theek karna ho. | focus: 1
step: 3. Back | Back pichhli entry kholta hai. | focus: 2
:::

### 3.1 push aur replace

:::steps
title: push aur replace
subtitle: Jaise Google Maps aur push aur replace
nodes: Push | Replace | Back
captions: new | fix | pop
pill: ok | focus
step: 1. Push | Naya place naya history entry hai. | focus: 0
step: 2. Replace | Replace tab jab URL ko theek karna ho. | focus: 1
step: 3. Back | Back pichhli entry kholta hai. | focus: 2
:::

History entries woh idea hai jiska naam pehle lena chahiye. pushState ek entry jodta hai jahan back button laut sake. replaceState current entry ko overwrite karta hai. Google Maps ko push karna chahiye jab aap home se delhi kholo, taaki back home laute. Agar back app se bahar nikal jaye, to aapne push nahi kiya aur browser ne poora load kiya. popstate pe naya URL padho aur phir match karo. Purani jagah sirf state mein mat rakho. Bolte waqt push ko replace se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Search ka har keystroke naya history entry bana deta hai. Back phir cafe, caf, ca pe chalta hai, search se bahar nikalne ki jagah. Jab place badle tab push karo. Query ko replace se update karo, ya ek hi push debounce karo. Google Maps search box ko ek shabd ke liye das back steps nahi banane chahiye. Main nayi jagah ke liye push karta hoon. Har keystroke pe push nahi karta.

### 3.2 Link

:::steps
title: Link
subtitle: Jaise Google Maps aur Link
nodes: Click | Url | Match
captions: prevent | push | render
pill: ok | focus
step: 1. Click | Andar ke link pe preventDefault karo. | focus: 0
step: 2. Url | Phir URL push karo. | focus: 1
step: 3. Match | match se naya screen render karo. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam A client link hai. App ke andar ka link browser navigation rokta hai, history update karta hai, aur wahi JavaScript agla screen render karti hai. Google Maps home se /place/delhi ja sakta hai bina us poori page state ko phenke jo bachni chahiye. Bina prevention ke normal link naya document load karta hai. Bahar ke links normal anchors rehne chahiye taaki browser app se bahar jaye. Bolte waqt andar ka link ko bahar ka link se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Har anchor prevent ho jaata hai, doosri sites ke links bhi. User bahar nahi ja sakta. Click router ke andar mar jaata hai. Sirf un links ko prevent karo jo aapke apne routes se milen. Doosri site ka Google Maps credit link normal navigate kare. Main andar ke links intercept karta hoon. Bahar ke links browser ke paas rehte hain.

## 4. Render

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps https://maps.google.com/ do jagah ke beech route dikhata hai. Is chapter ke numbers lesson values hain, Google Maps ka private data nahi.
en: Google Maps at https://maps.google.com/ shows a route between two places you type. In this lesson, it handles a place id taken from the URL to the screen. The numbers in this chapter are lesson values, not private data from Google Maps.
:::

:::steps
title: Render
subtitle: Jaise Google Maps match result se component kaise chunta hai dikhaye
nodes: Name | Place | Missing
captions: home | id | page
pill: ok | focus
step: 1. Name | home home component hai. | focus: 0
step: 2. Place | place id wala component hai. | focus: 1
step: 3. Missing | not-found alag page hai. | focus: 2
:::

### 4.1 Screen

:::steps
title: Screen
subtitle: Jaise Google Maps aur Screen
nodes: Name | Place | Missing
captions: home | id | page
pill: ok | focus
step: 1. Name | home home component hai. | focus: 0
step: 2. Place | place id wala component hai. | focus: 1
step: 3. Missing | not-found alag page hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Render from match kya hai. Render match result padhta hai aur ek component return karta hai. Woh pichhle click se guess nahi karta. Google Maps place screen tabhi dikhata hai jab result place: se shuru ho aur id ho. not-found asli screen hai jisme sentence ho, khaali div nahi. Place component phir us id ko fetch kar sakta hai, data chapter ki loading aur error states se. Bolte waqt match ko component se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Place component tab bhi render hota hai jab match not-found ho, undefined id ke saath. Fetch phir kharab id ke saath chalti hai aur aisi error dikhati hai jo network bug lage. Place component sirf place match pe render karo. Google Maps ko undefined naam ki place request nahi karni chahiye. Main place screen tabhi render karta hoon jab match mein id ho.

### 4.2 Model

:::steps
title: Model
subtitle: Jaise Google Maps aur Model
nodes: Pure | Browser | Comment
captions: fn | later | model
pill: ok | focus
step: 1. Pure | match pure function hai. | focus: 0
step: 2. Browser | Browser history baad mein judti hai. | focus: 1
step: 3. Comment | Comment concept-model kehta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The stand-in hai. Stand-in pure match hai. Woh popstate nahi sunta. Asli router sunega. PlaceRoute.js aur SearchQuery.js Google Maps cases bina browser ke print karte hain. Lesson labels private maps payload nahi hain. App mein wahi match asli location pe aur popstate pe call karo. Bolte waqt function ko browser se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Sample ko company ki routing table bata diya jaata hai. Yeh teen paths wali chhoti lesson function hai. Kaho ek map app place id aise match kar sakti hai. Google Maps picture hai, internal spec nahi. Function home, place id, aur not-found dikhati hai. Yeh lesson hai, private table nahi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The URL chooses the screen, so refresh keeps the place. | Id path mein rehni chahiye.
line: Unknown paths are not-found, not home. | Toota link home nahi hota.
line: The path is identity. The query is a filter. | q khaali ho to search nahi chalani chahiye.
line: I push history for a new place, not for every keystroke. | Back pichhli jagah kholta hai.
line: I preventDefault only for in-app links. | Bahar ka link browser ke paas rehta hai.
line: I render the place component only when the match has an id. | undefined id se fetch nahi karte.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Path.** Path match woh idea hai jiska naam pehle lena chahiye. Path ko todo, khaali tukde chhodo, aur screen ka naam aur mili hui id return karo. Google Maps /place/delhi ko place:delhi banata hai aur /nope ko not-found chhodta hai. Khaali id, jaise /place ya /place/, ko place banne ka natak nahi karna chahiye. Function pure hai. Wahi URL hamesha wahi screen naam deta hai. Bolte waqt path ko screen ka naam se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Query.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki A query kya hai. Query string optional filters rakhti hai. q search text hai. Use trim karo, aur blank ko empty maano. Google Maps empty, query:cafe, aur space ke liye empty print karta hai. Jab trimmed query khaali ho, search request mat chalao. Path /place/delhi reh sakta hai jab q badle. Woh alag sawal hain. Bolte waqt path ko query se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. History.** History entries woh idea hai jiska naam pehle lena chahiye. pushState ek entry jodta hai jahan back button laut sake. replaceState current entry ko overwrite karta hai. Google Maps ko push karna chahiye jab aap home se delhi kholo, taaki back home laute. Agar back app se bahar nikal jaye, to aapne push nahi kiya aur browser ne poora load kiya. popstate pe naya URL padho aur phir match karo. Purani jagah sirf state mein mat rakho. Bolte waqt push ko replace se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Render.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Render from match kya hai. Render match result padhta hai aur ek component return karta hai. Woh pichhle click se guess nahi karta. Google Maps place screen tabhi dikhata hai jab result place: se shuru ho aur id ho. not-found asli screen hai jisme sentence ho, khaali div nahi. Place component phir us id ko fetch kar sakta hai, data chapter ki loading aur error states se. Bolte waqt match ko component se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Client route kya hai?

:::answer
**Jawab:** Client route URL ko dekhta hai aur bina poora page reload kiye sahi component dikhata hai.

1. / home print karta hai.
2. /place/delhi place:delhi print karta hai.
3. /nope not-found hai.

**Edges:** Har click pe poora document load karna client route nahi hai.
:::

2. Path param aur query alag kaise hain?

:::answer
**Jawab:** Path param resource ki identity hai, jaise place id. Query filter hai, jaise search text.

1. place:delhi identity hai.
2. query:cafe filter hai.
3. Sirf spaces empty hain.

**Edges:** Filter ko path mein thoonssna URLs ko bhari banata hai.
:::

3. not-found kab dikhana hai?

:::answer
**Jawab:** Jo path match na ho use not-found dikhao, taaki user jaane ki link toot gaya.

1. /nope not-found hai.
2. Home alag route hai.
3. Khaali place id bhi match nahi honi chahiye.

**Edges:** Har anjaan path ko home bhejna user ko gumrah karta hai.
:::

4. Link click reload kyun nahi karta?

:::answer
**Jawab:** Client link default navigation rok kar history badalta hai, phir wahi app naya path render karti hai.

1. preventDefault poora load rokta hai.
2. pushState URL badalta hai.
3. match naya component chunta hai.

**Edges:** Bina preventDefault ke browser poora page maangta hai.
:::

5. Back button kya kare?

:::answer
**Jawab:** Har client navigation history entry honi chahiye, taaki back pichhle place pe laut aaye.

1. pushState naya entry banata hai.
2. replaceState tab jab entry replace karni ho.
3. popstate pe phir se match chalao.

**Edges:** Sirf replaceState se back kaam nahi karta.
:::

6. Query empty kab hai?

:::answer
**Jawab:** Trim ke baad khaali query empty hoti hai, aur cafe wala text query:cafe ban jaata hai.

1. Bina q ke empty hai.
2. cafe trim ke baad rehta hai.
3. Sirf space empty hai.

**Edges:** Encoded space ko asal search mat banao.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek match function likho jo /, /place/delhi, aur /nope ke liye home, place:delhi, aur not-found print kare. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Google Maps ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
URL component se kaise judta hai?
---
Seedha jawab yeh hai. Client route URL ko dekhta hai aur bina poora page reload kiye sahi component dikhata hai. / home print karta hai. Google Maps jaisa chhota scene yeh point pakad leta hai. /place/delhi place:delhi print karta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Har click pe poora document load karna client route nahi hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. /nope not-found hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab place khule, URL mein id rakho.
:::

:::qa
delhi path mein hai aur cafe query mein kyun?
---
Seedha jawab yeh hai. Path param resource ki identity hai, jaise place id. Query filter hai, jaise search text. place:delhi identity hai. Google Maps jaisa chhota scene yeh point pakad leta hai. query:cafe filter hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Filter ko path mein thoonssna URLs ko bhari banata hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Sirf spaces empty hain. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab search ho, q query mein rakho.
:::

:::qa
Galat URL ko home kyun nahi bhejte?
---
Seedha jawab yeh hai. Jo path match na ho use not-found dikhao, taaki user jaane ki link toot gaya. /nope not-found hai. Google Maps jaisa chhota scene yeh point pakad leta hai. Home alag route hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Har anjaan path ko home bhejna user ko gumrah karta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Khaali place id bhi match nahi honi chahiye. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab id na ho, not-found return karo.
:::

:::qa
History API se route kaise badalta hai?
---
Seedha jawab yeh hai. Client link default navigation rok kar history badalta hai, phir wahi app naya path render karti hai. preventDefault poora load rokta hai. Google Maps jaisa chhota scene yeh point pakad leta hai. pushState URL badalta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Bina preventDefault ke browser poora page maangta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. match naya component chunta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab andar ka link ho, client navigation use karo.
:::

:::qa
History stack route se kaise judti hai?
---
Seedha jawab yeh hai. Har client navigation history entry honi chahiye, taaki back pichhle place pe laut aaye. pushState naya entry banata hai. Google Maps jaisa chhota scene yeh point pakad leta hai. replaceState tab jab entry replace karni ho. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Sirf replaceState se back kaam nahi karta. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. popstate pe phir se match chalao. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab naya place khule, push karo.
:::

:::qa
q=%20 ko search kyun na maanein?
---
Seedha jawab yeh hai. Trim ke baad khaali query empty hoti hai, aur cafe wala text query:cafe ban jaata hai. Bina q ke empty hai. Google Maps jaisa chhota scene yeh point pakad leta hai. cafe trim ke baad rehta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Encoded space ko asal search mat banao. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Sirf space empty hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab q khaali ho, suggestions mat maango.
:::

