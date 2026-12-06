---
title: "Data fetching"
slug: data-fetching
section: nextjs
code: js
description: "Server component menu padh kar HTML bhejta hai. loading, error, empty, aur ready alag hain. Secret browser tak nahi jaata. Client fetch tab jab user type kare."
tags: [nextjs, data, loading, server]
---

## Introduction

Tools se pehle picture ka naam lo. Naam Server data hai. App router mein server component server pe data padh kar HTML mein rakh sakta hai, jo us content ka SSR hai. Swiggy menu server se ready:idli print kar sakta hai, jabki loading, error:timeout, aur empty alag screens rehti hain. Public menu ko sirf useEffect mein mat lao agar use pehle HTML mein chahiye. loading.js wait cover karti hai. error.js failure cover karti hai. Page khud empty ya list render karti hai. Yeh file concept-model hai. Bolte waqt server read ko chaar screens se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Khaali menu aur timeout ek hi error string share karte hain. User nahi jaan sakta ki retry kare ya kitchen mein dishes nahi. loading, error, empty, aur ready ko chaar results rakho. Swiggy ka sample chaar alag lines print karta hai taaki branches saaf rahein. Main menu server pe padhta hoon, aur loading, error, empty, aur ready ko alag UI mein render karta hoon.

## 1. Server pe padho

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a menu read on the server and sent in the first HTML. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Server pe padho
subtitle: Jaise Swiggy menu pehle HTML mein kaise aata hai dikhaye
nodes: Server | Client | Secret
captions: read | ui | no
pill: ok | focus
step: 1. Server | Catalogue read:server hai. | focus: 0
step: 2. Client | Client tab jab UI state chahiye. | focus: 1
step: 3. Secret | Secret browser mein rejected hai. | focus: 2
:::

### 1.1 Server component

:::steps
title: Server component
subtitle: Jaise Swiggy aur Server component
nodes: Server | Client | Secret
captions: read | ui | no
pill: ok | focus
step: 1. Server | Catalogue read:server hai. | focus: 0
step: 2. Client | Client tab jab UI state chahiye. | focus: 1
step: 3. Secret | Secret browser mein rejected hai. | focus: 2
:::

Where to read woh idea hai jiska naam pehle lena chahiye. Public menu server component mein padho taaki HTML mein dishes hon. Tokens server pe rakho. Swiggy read:server, read:client, aur browser secret ke liye rejected print karta hai. Agar dishes us spinner ke baad aayein jo browser ka wait kare, to read client pe tha. Yahan SSR ka matlab hai menu HTML hydration se pehle maujood hai. Click handlers baad mein hydrate hote hain. Bolte waqt server read ko client secret se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Database password client search box mein import ho jaata hai taaki box seedha query kare. Client bundle ko koi bhi padh sakta hai jo page load kare. Server pe query karo aur sirf dish names bhejo. Swiggy search box ko names milne chahiye, connection string nahi. Main data server pe padhta hoon aur client components ko plain results deta hoon.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Menu server pe padhna read:server hai, secret browser tak rejected hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js ReadPlace.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function readPlace(kind) {
  if (kind === "server") return "read:server";
  if (kind === "client") return "read:client";
  return "rejected";
}
console.log(readPlace("server"));
console.log(readPlace("client"));
console.log(readPlace("browser-secret"));
```

**Expected output**

```output
read:server
read:client
rejected
```

### 1.2 Chaar results

:::steps
title: Chaar results
subtitle: Jaise Swiggy aur Chaar results
nodes: Wait | Fail | Done
captions: loading | timeout | list
pill: ok | focus
step: 1. Wait | loading request ke dauran hai. | focus: 0
step: 2. Fail | timeout error hai. | focus: 1
step: 3. Done | zero empty hai, idli ready hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Four results hai. Length se pehle status pe branch karo. loading, error, empty, aur ready chaar alag descriptions hain. Swiggy loading, error:timeout, empty, aur ready:idli print karta hai. Loading ke dauran initial khaali array ko khaali kitchen nahi dikhna chahiye. loading.js wait dikha sakti hai. Empty sentence success ke baad page mein hoti hai. Bolte waqt status ko length se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Timeout aur zero dishes dono Could not load menu render karte hain. Ek string yeh chhupati hai ki retry ka koi matlab hai ya nahi. Error pe retry. Zero dishes pe shant empty line. Bina dishes wala Swiggy kitchen timeout nahi hai. Error ko retry milta hai. Empty ka matlab request chali aur list zero hai.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Server data screen loading, error, empty, aur ready alag dikhti hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js MenuView.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function view(state) {
  if (state.status === "loading") return "loading";
  if (state.status === "error") return "error:" + state.message;
  if (!state.items || state.items.length === 0) return "empty";
  return "ready:" + state.items.join(",");
}
console.log(view({ status: "loading", items: [] }));
console.log(view({ status: "error", message: "timeout", items: [] }));
console.log(view({ status: "ready", items: [] }));
console.log(view({ status: "ready", items: ["idli"] }));
```

**Expected output**

```output
loading
error:timeout
empty
ready:idli
```

## 2. loading.js

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a menu read on the server and sent in the first HTML. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: loading.js
subtitle: Jaise Swiggy sirf orders folder ka wait UI kaise alag rehta hai dikhaye
nodes: File | Page | Shell
captions: loading | ready | stay
pill: ok | focus
step: 1. File | loading.js us folder ka wait hai. | focus: 0
step: 2. Page | page.js ready ya empty hai. | focus: 1
step: 3. Shell | Bahar ka layout dikhta rehta hai. | focus: 2
:::

### 2.1 Segment

:::steps
title: Segment
subtitle: Jaise Swiggy aur Segment
nodes: File | Page | Shell
captions: loading | ready | stay
pill: ok | focus
step: 1. File | loading.js us folder ka wait hai. | focus: 0
step: 2. Page | page.js ready ya empty hai. | focus: 1
step: 3. Shell | Bahar ka layout dikhta rehta hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki A segment wait kya hai. loading.js us segment ke wait ko wrap karti hai taaki baaki layout screen pe reh sake. Swiggy header reh sakta hai jab app/orders/loading.js list ke liye chhota wait dikhaye. Root loading file mein poora blank mat rakho agar sirf ek segment slow ho. Server read khatam hone pe page loading UI ki jagah aa jaati hai. Bolte waqt segment ko layout se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Root loading.js har order click pe poori shop replace kar deta hai. Wait bahut upar tha, isliye header unmount ho jaata hai. loading.js ko slow page.js ke bagal mein rakho. Swiggy orders account layout ke andar wait kar sakte hain bina logo chhupaye. Main loading.js slow segment ke bagal mein rakhta hoon, poori app ke upar nahi.

### 2.2 error.js

:::steps
title: error.js
subtitle: Jaise Swiggy aur error.js
nodes: Fail | Retry | Miss
captions: timeout | again | not
pill: ok | focus
step: 1. Fail | Timeout error.js pe jaata hai. | focus: 0
step: 2. Retry | Retry request phir chalati hai. | focus: 1
step: 3. Miss | Missing dish not-found hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition error.js hai. error.js us segment ki unexpected failure ka UI hai, retry ke raaste ke saath. Swiggy error:timeout retry ke saath dikha sakta hai, aur not-found jab dish id maujood na ho. Jo retry safal na ho sake, jaise missing id, woh akela action nahi hona chahiye. Empty phir bhi page hai, error.js nahi. Bolte waqt error.js ko not-found se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Har thrown not-found catch hokar timeout ki tarah dikhta hai. User us dish ko retry karta hai jo kabhi thi hi nahi. Missing id ke liye not-found aur timeout ke liye error.js use karo. Jo Swiggy dish 999 maujood nahi use network timeout nahi dikhna chahiye. Timeout error.js hai jisme retry ho. Missing dish not-found hai. Zero dishes empty hai.

## 3. Client filter

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a menu read on the server and sent in the first HTML. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Client filter
subtitle: Jaise Swiggy pehli list server pe aur typing client pe dikhaye
nodes: First | Type | Secret
captions: server | client | stay
pill: ok | focus
step: 1. First | Pehli list server HTML hai. | focus: 0
step: 2. Type | Typing client request ho sakti hai. | focus: 1
step: 3. Secret | Secret server pe rehta hai. | focus: 2
:::

### 3.1 Do jagah

:::steps
title: Do jagah
subtitle: Jaise Swiggy aur Do jagah
nodes: First | Type | Secret
captions: server | client | stay
pill: ok | focus
step: 1. First | Pehli list server HTML hai. | focus: 0
step: 2. Type | Typing client request ho sakti hai. | focus: 1
step: 3. Secret | Secret server pe rehta hai. | focus: 2
:::

Split the read woh idea hai jiska naam pehle lena chahiye. Pehli menu server read ho sakti hai. Live filter client fetch ho sakta hai jo aapke apne route ko call kare, database ko nahi. Swiggy pehle HTML mein idli dikha sakta hai aur phir rider ke type karne pe filter kare, bina password bheje. Client us URL ko call karta hai jo aap control karte ho. Woh route server pe padhta hai. Har letter pe poora server page reload mat karo. Bolte waqt pehla HTML ko live filter se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Har keystroke naye server page pe le jaata hai aur input focus kho jaata hai. Poora navigation form ko remount karta hai. Input ko client component mein rakho aur page chhode bina suggestions maango. Swiggy search box ko caret rakhna chahiye jab results update hon. Pehli list server HTML hai. Live typing page pe rehti hai aur safe route call karti hai.

### 3.2 Stale filter

:::steps
title: Stale filter
subtitle: Jaise Swiggy aur Stale filter
nodes: Old | New | Ignore
captions: slow | latest | stale
pill: ok | focus
step: 1. Old | Purani request slow ho sakti hai. | focus: 0
step: 2. New | Nayi request latest hai. | focus: 1
step: 3. Ignore | Purana jawab ignore karo. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Latest filter hai. Agar do filters chal rahe hon, sirf latest response list update kar sake. Purana stale hai. dosa ka Swiggy filter jo naye empty filter ke baad aaye use empty truth replace nahi karna chahiye. setState se pehle request id compare karo, wahi idea jo React data chapter ka hai. Empty sahi latest result ho sakta hai. Slower non-empty payload ko prefer mat karo. Bolte waqt latest id ko stale payload se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Har response menu likhta hai, isliye purani idli list nayi empty search ko dhak leti hai. Aane ka order shuru ka order nahi hota. Jis response ki id latest na ho use ignore karo. Swiggy ko woh filter dikhana chahiye jo user ne aakhir mein type kiya. Sirf latest filter response list update kar sakta hai.

## 4. Kaise bolein

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a menu read on the server and sent in the first HTML. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Kaise bolein
subtitle: Jaise Swiggy server read aur chaar states ko kaise bolein dikhaye
nodes: Read | States | Client
captions: server | four | type
pill: ok | focus
step: 1. Read | Pehle server read kaho. | focus: 0
step: 2. States | Phir chaar states kaho. | focus: 1
step: 3. Client | Typing ko client filter kaho. | focus: 2
:::

### 4.1 Do sentences

:::steps
title: Do sentences
subtitle: Jaise Swiggy aur Do sentences
nodes: Read | States | Client
captions: server | four | type
pill: ok | focus
step: 1. Read | Pehle server read kaho. | focus: 0
step: 2. States | Phir chaar states kaho. | focus: 1
step: 3. Client | Typing ko client filter kaho. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Two sentences kya hai. Ek sentence: menu server pe padi jaati hai taaki HTML mein ho. Doosri: loading, error, empty, aur ready alag hain. Swiggy ke chaar prints doosri sentence hain, aur read:server pehli hai. Yeh kaho ki secret server pe rehta hai. Agar woh typing poochein, client filter aur stale id jod do. Bolte waqt server read ko chaar states se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Jawab sirf data library ka naam leta hai aur empty chhod deta hai. Screen ko phir bhi chaar results render karne hain. States ka naam lo, phir woh jagah jahan aap padhte ho. Bina dishes ke Swiggy menu ko phir bhi empty sentence chahiye. Main server pe padhta hoon, aur loading, error, empty, aur ready ko alag render karta hoon.

### 4.2 Model

:::steps
title: Model
subtitle: Jaise Swiggy aur Model
nodes: No | Print | App
captions: server | branch | same
pill: ok | focus
step: 1. No | CI Next server start nahi karti. | focus: 0
step: 2. Print | Print branch ka naam hai. | focus: 1
step: 3. App | Asli app wahi branches use karti hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The stand-in hai. Stand-in yeh print karta hai ki aap kahan padhte ho aur kaun si screen dikhate ho. Woh kitchen API call nahi karta. MenuView.js aur ReadPlace.js Swiggy lesson files hain. timeout aur idli lesson labels hain, private menu nahi. App mein server component ready list ya empty message return karta hai, aur loading.js wait cover karti hai. Bolte waqt print ko live menu se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Sample ko Swiggy ki internal timeout string ki tarah quote kar diya jaata hai. Yeh lesson ka shabd hai taaki branch dikhe. Kaho menu screen yeh chaar results dikha sakti hai. Swiggy menu ki picture hai, quoted payload nahi. Prints server menu aur uski chaar screens ke lesson labels hain.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: I read the public menu on the server so the first HTML has it. | useEffect se menu lana pehla paint khaali chhod deta hai.
line: Loading, error, empty, and ready are four screens. | Khaali kitchen timeout nahi hota.
line: loading.js waits for one segment. The layout can stay. | Root spinner har click pe bhaari hota hai.
line: A missing dish is not-found. A timeout can retry. | Empty list error file nahi hai.
line: Live typing can call a route. The secret stays on the server. | Password client box mein nahi jata.
line: Only the latest filter response may update the list. | Slow jawab zyada sahi nahi hota.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Server pe padho.** Where to read woh idea hai jiska naam pehle lena chahiye. Public menu server component mein padho taaki HTML mein dishes hon. Tokens server pe rakho. Swiggy read:server, read:client, aur browser secret ke liye rejected print karta hai. Agar dishes us spinner ke baad aayein jo browser ka wait kare, to read client pe tha. Yahan SSR ka matlab hai menu HTML hydration se pehle maujood hai. Click handlers baad mein hydrate hote hain. Bolte waqt server read ko client secret se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. loading.js.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki A segment wait kya hai. loading.js us segment ke wait ko wrap karti hai taaki baaki layout screen pe reh sake. Swiggy header reh sakta hai jab app/orders/loading.js list ke liye chhota wait dikhaye. Root loading file mein poora blank mat rakho agar sirf ek segment slow ho. Server read khatam hone pe page loading UI ki jagah aa jaati hai. Bolte waqt segment ko layout se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Client filter.** Split the read woh idea hai jiska naam pehle lena chahiye. Pehli menu server read ho sakti hai. Live filter client fetch ho sakta hai jo aapke apne route ko call kare, database ko nahi. Swiggy pehle HTML mein idli dikha sakta hai aur phir rider ke type karne pe filter kare, bina password bheje. Client us URL ko call karta hai jo aap control karte ho. Woh route server pe padhta hai. Har letter pe poora server page reload mat karo. Bolte waqt pehla HTML ko live filter se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Two sentences kya hai. Ek sentence: menu server pe padi jaati hai taaki HTML mein ho. Doosri: loading, error, empty, aur ready alag hain. Swiggy ke chaar prints doosri sentence hain, aur read:server pehli hai. Yeh kaho ki secret server pe rehta hai. Agar woh typing poochein, client filter aur stale id jod do. Bolte waqt server read ko chaar states se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Server component data kahan padhta hai?

:::answer
**Jawab:** Server component server pe data padh kar HTML mein bhej sakta hai, pehle paint khaali nahi rehta.

1. read:server catalogue ke liye hai.
2. Secret browser-secret rejected hai.
3. Client tab jab interaction chahiye.

**Edges:** useEffect se menu lana SSR ka fayda mita deta hai.
:::

2. loading error empty ready ka farak kya hai?

:::answer
**Jawab:** loading wait hai, error fail hai, empty safal zero hai, ready items hain.

1. Pehli line loading hai.
2. error:timeout fail hai.
3. empty aur ready:idli alag hain.

**Edges:** loading.js ko empty message mat banao.
:::

3. loading.js kab dikhta hai?

:::answer
**Jawab:** loading.js tab dikhti hai jab us segment ka server kaam abhi chal raha ho, page.js khatam hone ka wait.

1. Wait UI alag file hai.
2. Ready page.js hai.
3. Empty page.js ke andar hai.

**Edges:** Poori site ka spinner har navigation pe bhari lagta hai.
:::

4. error.js retry kya karta hai?

:::answer
**Jawab:** error.js unexpected failure hai jisme retry ho. Missing dish not-found hai, empty list zero dishes hai.

1. timeout error line hai.
2. Retry wahi request phir chalati hai.
3. not-found retry se nahi banta.

**Edges:** Har khaali list ko error mat banao.
:::

5. Client fetch kab theek hai?

:::answer
**Jawab:** Jo data user ke type karne pe badle woh client fetch ho sakta hai, pehli list server pe reh sakti hai.

1. Pehli menu read:server hai.
2. Typing wala filter client ho sakta hai.
3. Secret dono mein browser pe nahi jana chahiye.

**Edges:** Har keystroke pe poora server page reload karna bhaari hai.
:::

6. Stale menu response kya hai?

:::answer
**Jawab:** Jo request baad mein shuru hui uska jawab jeetna chahiye, pehle wali stale hai.

1. User naya filter lagata hai.
2. Purana jawab ignore hota hai.
3. Empty naya sach ho sakta hai.

**Edges:** Slow response zyada sahi nahi hota.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek view function likho jo loading, error:timeout, empty, aur ready:idli print kare. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Swiggy ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Menu fetch client effect se better kab hai?
---
Seedha jawab yeh hai. Server component server pe data padh kar HTML mein bhej sakta hai, pehle paint khaali nahi rehta. read:server catalogue ke liye hai. Swiggy jaisa chhota scene yeh point pakad leta hai. Secret browser-secret rejected hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. useEffect se menu lana SSR ka fayda mita deta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Client tab jab interaction chahiye. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab list public ho, server component mein padho.
:::

:::qa
Khaali menu error kyun nahi hai?
---
Seedha jawab yeh hai. loading wait hai, error fail hai, empty safal zero hai, ready items hain. Pehli line loading hai. Swiggy jaisa chhota scene yeh point pakad leta hai. error:timeout fail hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. loading.js ko empty message mat banao. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. empty aur ready:idli alag hain. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab items zero hon aur request khatam ho, empty likho.
:::

:::qa
Suspense boundary aur loading file ka rishta kya hai?
---
Seedha jawab yeh hai. loading.js tab dikhti hai jab us segment ka server kaam abhi chal raha ho, page.js khatam hone ka wait. Wait UI alag file hai. Swiggy jaisa chhota scene yeh point pakad leta hai. Ready page.js hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Poori site ka spinner har navigation pe bhari lagta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Empty page.js ke andar hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab sirf orders slow hon, loading.js us folder mein rakho.
:::

:::qa
Timeout ko not-found se kaise alag rakhein?
---
Seedha jawab yeh hai. error.js unexpected failure hai jisme retry ho. Missing dish not-found hai, empty list zero dishes hai. timeout error line hai. Swiggy jaisa chhota scene yeh point pakad leta hai. Retry wahi request phir chalati hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Har khaali list ko error mat banao. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. not-found retry se nahi banta. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab server timeout kare, error.js dikhao.
:::

:::qa
Search box ko server page ke andar kyun nahi baandhte?
---
Seedha jawab yeh hai. Jo data user ke type karne pe badle woh client fetch ho sakta hai, pehli list server pe reh sakti hai. Pehli menu read:server hai. Swiggy jaisa chhota scene yeh point pakad leta hai. Typing wala filter client ho sakta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Har keystroke pe poora server page reload karna bhaari hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Secret dono mein browser pe nahi jana chahiye. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab search live ho, client request rakho aur pehli list server pe.
:::

:::qa
Do requests mein purani list kyun na dikhao?
---
Seedha jawab yeh hai. Jo request baad mein shuru hui uska jawab jeetna chahiye, pehle wali stale hai. User naya filter lagata hai. Swiggy jaisa chhota scene yeh point pakad leta hai. Purana jawab ignore hota hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Slow response zyada sahi nahi hota. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Empty naya sach ho sakta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab doosri request shuru ho, pehli ko apply mat karo.
:::

