---
title: Routing
slug: routing
section: react
code: js
description: "URL path component chunta hai. place id path param hai, search query filter hai. not-found alag hai. Back history entry se chalta hai."
tags: [react, routing, url, history]
---

## Introduction

Route woh rule hai jo URL padhta hai aur tay karta hai ki kaun sa component dikhana hai, taaki address bar hamesha screen se match kare. Google Maps `/` ke liye `home`, `/place/delhi` ke liye `place:delhi`, aur `/nope` ke liye `not-found` print karta hai. ID ko URL path mein rakhne se page refresh karne ya link share karne par bhi bilkul wahi jagah khulti hai. Asli router browser navigation events sunta hai, jabki hamara Node model sirf pure matching function chalata hai taaki CI use test kar sake. URL aur usse render hone wale component ko alag-alag samjho.

Kabhi bhi URL ko `/` par chhod kar sirf local component state se screen ki jagah mat badlo. Agar address bar ko `delhi` ke baare mein pata nahi hoga, to page refresh karne par jagah gayab ho jayegi—hamesha URL ko hi open screen ka source of truth maano.

## 1. Path

### 1.1 Match

Route match karne ke liye URL path ko split karo, khaali tukde hatao, aur screen ke naam ke saath nikli hui ID return karo. Google Maps `/place/delhi` ko `place:delhi` banata hai aur `/nope` ko `not-found`. `/place` ya `/place/` jaisa adhoora path bina ID ke koi valid place nahi ban sakta. Kyunki matcher pure hai, wahi URL hamesha bilkul wahi screen naam deta hai.

Har anjaan URL par fallback karke `home` mat dikhao, warna user toote hue link aur asli home screen mein farq nahi kar payega. `not-found` return karo aur ek saaf missing-page message dikhao taaki Google Maps link mein typo hone par bhi chupchap default map na khul jaye.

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

Path param woh URL segment hai jo kisi ek resource ko identify karta hai, jaise `/place/delhi` mein `delhi`. Google Maps place screen ko kisi chhupe hue variable ki bajaye seedha URL ke `delhi` se fetch karta hai, isliye refresh aur link sharing dono sahi kaam karte hain. Dhyan rakho ki screen par dikhane se pehle URL-encoded segments ko decode karo taaki `%20` jaisa text seedha na dikhe.

URL ko ignore karke pichhle click se set hue kisi global variable se place ID mat padho. Naye tab ya page reload mein koi purana global nahi hota—har render par ID ko seedha route match se padho.

## 2. Query

### 2.1 q

Query string optional filters rakhti hai jaise search text ke liye `q`; pehle use trim karo aur sirf spaces hone par empty maano. Google Maps `""` ke liye `empty`, `?q=cafe` ke liye `query:cafe`, aur `"?q=%20"` ke liye `empty` print karta hai. Trimmed query khaali hone par kabhi search request mat bhejo, aur dhyan do ki `q` badalne par bhi path `/place/delhi` hi reh sakta hai.

Bina trim kiye raw `q` value par search mat chalao. Bhale hi `URLSearchParams` `%20` ko space mein decode kar deta hai, phir bhi `.trim()` zaroori hai taaki sirf space wale Google Maps search box se faltu suggestion requests na jayein.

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

Resource ki identity path mein hoti hai, jabki optional filters query string mein hote hain taaki zaroorat na hone par unhe hataya ja sake. Google Maps `/place/delhi?q=cafe` ko ek link mein share karta hai jo batata hai ki kaun si jagah kholni hai aur uske andar kya search karna hai. Agar kisi hisse ko hatane par bhi jagah khul jaye to woh filter hai, aur agar page toot jaye to woh identity hai.

Code review mein dhyan rakho ki primary place ID sirf `?id=delhi` mein na rakhi ho. Query parameters aasani se mit ya chhoot sakte hain, jisse khaali search missing place jaisa dikhega—`delhi` ko path mein rakho taaki search text clear karne par bhi jagah khuli rahe.

## 3. History

### 3.1 push aur replace

`pushState` ek nayi history entry jodta hai taaki browser ka Back button pichhli screen par laut sake, jabki `replaceState` current entry ko overwrite karta hai. Google Maps home se `delhi` kholne par push karta hai taaki Back dabane par home wapas aaye. `popstate` par purani local state par bharosa karne ki bajaye naya URL padho aur route matcher dubara chalao.

Search box ke har keystroke par nayi history entry push mat karo, warna Back dabane par search se bahar aane ki bajaye `cafe`, `caf`, `ca` par peeche jana padega. Jagah badalne par push karo, aur search query edits ke liye `replaceState` (ya debounced update) use karo.

### 3.2 Link

In-app client link click ko intercept karke full browser navigation rokta hai, history update karta hai, aur JavaScript se agli screen render karti hai—jisse Google Maps `/` se `/place/delhi` par bina app state khoye ja sakta hai. External links ko normal `<a href>` anchors hi rehne do taaki browser unhe bahar le ja sake.

Doosri websites ke links samet har `<a>` click ko bina soche intercept mat karo, warna user aapke router ke andar hi phans jayega. Sirf unhi links ko intercept karo jo aapke app routes se match karein, aur external links ko browser ke hawale chhod do.

## 4. Render

### 4.1 Screen

Aapka render function route match ka result padhta hai aur seedha sahi component return karta hai—pichhle click se andaza nahi lagata. Google Maps place screen tabhi dikhata hai jab match `place:` se shuru ho aur usmein valid ID ho, jabki `not-found` par blank `div` ki bajaye ek saaf message dikhta hai.

Match `not-found` hone par `undefined` ID ke saath place component render mat karo. Isse `undefined` ke liye fetch chal jayega aur aisa error dikhega jo network bug lage—place screen tabhi mount karo jab match mein valid ID ho.

### 4.2 Model

Yeh Node stand-in ek pure matching function hai jo `popstate` nahi sunta, jabki asli router browser history events sunta hai. `PlaceRoute.js` aur `SearchQuery.js` bina browser ke Google Maps routing cases dikhate hain, aur asli app mein aap bilkul yahi `match` logic live location aur `popstate` par chalate ho.

In chhote teaching functions (`home`, `place:delhi`, `not-found`) ko Google Maps ki private routing table mat batao. Yeh bas ek minimal model hai jo dikhata hai ki URL paths aur query parameters screens se kaise map hote hain.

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
- **5. Edge.** Har click pe poora document load karna client route nahi hai.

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

