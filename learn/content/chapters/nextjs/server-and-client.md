---
title: "Server aur client"
slug: server-and-client
section: nextjs
code: js
description: "SSR ka matlab server pehle HTML banata hai. Hydration us HTML pe clicks jodti hai. use client state aur events ki file mark karta hai. Server component browser state nahi rakhta."
tags: [nextjs, ssr, hydration, use-client]
---

## Introduction

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition SSR hai. Server-side rendering, jise SSR kehte hain, ka matlab hai server browser ke draw se pehle page ka HTML banata hai. Netflix menu aise HTML ke roop mein aa sakta hai jisme pehle se Menu likha ho, jise sample kind server se mark karta hai. Hydration baad ka step hai jisme browser us server HTML pe event handlers aur state jodta hai taaki clicks chalne lagen. Sample phir hydrated aur true print karta hai. Server component useState call nahi kar sakta. use client wali file kar sakti hai. Yeh concept-model hai, chalta hua Next server nahi. Bolte waqt SSR ko hydration se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. SSR ko aise bataya jaata hai jaise server har click handle kare. Server ne HTML bheja. Click hydration ke baad browser mein chalta hai. Pehle HTML ke liye SSR kaho, aur use interactive banane ke liye hydration. Netflix play button tab tak kuch nahi karta jab tak hydration na ho, chahe title HTML mein pehle se ho. SSR HTML banata hai. Hydration clicks jodti hai.

## 1. Pehla HTML

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles a menu whose first HTML is sent from the server and then receives clicks. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Pehla HTML
subtitle: Jaise Netflix menu server se kaise aata hai dikhaye
nodes: Server | Send | Live
captions: html | browser | clicks
pill: ok | focus
step: 1. Server | Server HTML string banata hai. | focus: 0
step: 2. Send | Browser woh HTML pehle dikhata hai. | focus: 1
step: 3. Live | Hydration clicks true karti hai. | focus: 2
:::

### 1.1 SSR

:::steps
title: SSR
subtitle: Jaise Netflix aur SSR
nodes: Server | Send | Live
captions: html | browser | clicks
pill: ok | focus
step: 1. Server | Server HTML string banata hai. | focus: 0
step: 2. Send | Browser woh HTML pehle dikhata hai. | focus: 1
step: 3. Live | Hydration clicks true karti hai. | focus: 2
:::

First HTML woh idea hai jiska naam pehle lena chahiye. SSR asli HTML bhejta hai, isliye pehla paint menu title include kar sakta hai usse pehle ki client JavaScript khatam ho. Netflix server, phir hydrated, phir true print karta hai. Jo khaali div client fetch ka wait kare woh SSR nahi hai. Title pehle HTML mein nahi tha. Model string store karta hai. Asli server HTML stream karta hai. Idea wahi hai: pehle HTML, baad mein clicks. Bolte waqt HTML ko clicks se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Page ko SSR isliye kaha jaata hai kyunki Next install hai, jabki menu ab bhi sirf useEffect mein load hota hai. Pehla HTML khaali hai. User client ka wait karta hai. Menu server pe padho aur HTML mein rakho. Jo Netflix title late aaye woh server HTML mein nahi tha. SSR ka matlab pehle HTML mein content pehle se hai. Sirf framework ka naam kaafi nahi.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Server HTML banata hai, hydration clicks jodti hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js ServerHtml.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function serverPage() {
  return { kind: "server", html: "<h1>Menu</h1>" };
}
function hydrate(html) {
  return { kind: "hydrated", html: html, clicks: true };
}
const page = serverPage();
const live = hydrate(page.html);
console.log(page.kind);
console.log(live.kind);
console.log(String(live.clicks));
```

**Expected output**

```output
server
hydrated
true
```

### 1.2 Hydration

:::steps
title: Hydration
subtitle: Jaise Netflix aur Hydration
nodes: Same | Attach | Click
captions: html | handlers | works
pill: ok | focus
step: 1. Same | Client wahi HTML expect karta hai. | focus: 0
step: 2. Attach | Handlers us HTML pe lagte hain. | focus: 1
step: 3. Click | Uske baad click chalta hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Hydration hai. Hydration browser ka server HTML pe chalna hai aur client components jodna hai taaki events aur state kaam karein. Netflix sample wahi html string rakhta hai aur clicks ko true karta hai. Hydration se pehle title dikhta hai aur button jawab na de. Agar client render server HTML se na mile, React warn karti hai. Yahi hydration mismatch hai. Bolte waqt dikhta HTML ko chalte clicks se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Server ek time print karta hai aur client Date.now() print karta hai, isliye text alag ho jaata hai. Hydration same tree expect karti hai. Render ke dauran clock use tod deta hai. Pehla render deterministic rakho, ya clock ko client pe mount ke baad hi render karo. Jo Netflix row timestamp pe mismatch kare woh console mein warn karegi. Hydration ko wahi HTML chahiye jo server ne bheja. Main dono taraf naya clock render nahi karta.

## 2. Do tarah ke components

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles a menu whose first HTML is sent from the server and then receives clicks. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Do tarah ke components
subtitle: Jaise Netflix server state kyun nahi rakhta dikhaye
nodes: Server | Client | Other
captions: no | yes | reject
pill: ok | focus
step: 1. Server | Server state:no hai. | focus: 0
step: 2. Client | Client state:yes hai. | focus: 1
step: 3. Other | Anjaan kind rejected hai. | focus: 2
:::

### 2.1 Server

:::steps
title: Server
subtitle: Jaise Netflix aur Server
nodes: Server | Client | Other
captions: no | yes | reject
pill: ok | focus
step: 1. Server | Server state:no hai. | focus: 0
step: 2. Client | Client state:yes hai. | focus: 1
step: 3. Other | Anjaan kind rejected hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Server component kya hai. Server component server pe render hota hai. Woh wahan data padh sakta hai. Woh useState, effects, ya browser events use nahi kar sakta. Netflix catalogue list server component ho sakti hai jo titles HTML mein likhe. state:no sample ka tarika hai yeh kehne ka ki useState wahan nahi baithta. Data padhne ke secrets server pe reh sakte hain agar component unhe client tak na bheje. Bolte waqt server data ko browser state se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Server component client-only chart library import karta hai aur build fail ho jaati hai. Woh library window expect karti hai. Server render ke paas window nahi hota. Chart ko client component mein le jao aur server parent se plain data do. Netflix watch time ka graph server page ke neeche client child ho sakta hai. Server components render karte hain aur data padhte hain. Woh window ya useState nahi chhute.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Server component state nahi rakhta, client component rakhta hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js ClientBoundary.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function canUseState(kind) {
  if (kind === "client") return "state:yes";
  if (kind === "server") return "state:no";
  return "rejected";
}
console.log(canUseState("server"));
console.log(canUseState("client"));
console.log(canUseState("edge"));
```

**Expected output**

```output
state:no
state:yes
rejected
```

### 2.2 use client

:::steps
title: use client
subtitle: Jaise Netflix aur use client
nodes: Directive | State | Small
captions: top | yes | leaf
pill: ok | focus
step: 1. Directive | Directive file ke top pe hai. | focus: 0
step: 2. State | Us file mein state allowed hai. | focus: 1
step: 3. Small | Directive ko chhoti leaf file pe rakho. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Client component hai. Client component woh file hai jise use client directive se mark kiya gaya ho. Woh state, effects, aur event handlers use kar sakti hai. Netflix play button client component hai. Uske aas paas ka page server component reh sakta hai. Sample ka state:yes wahi boundary hai. String edge rejected hai kyunki woh dono mein se koi nahi. Client component phir bhi pehle HTML ka hissa hota hai jab page server-render ho, aur phir hydrate hota hai. Bolte waqt use client ko server file se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Root layout use client se mark ho jaata hai isliye har page client bundle ban jaata hai. Client file ke imports apna tree browser mein kheench lete hain. Server ka fayda ghat jaata hai. Jis leaf ko state chahiye use mark karo, aur parents ko server components rehne do. Netflix layout client nahi hona chahiye sirf isliye ki ek button ko useState chahiye. Main use client us sabse chhoti file pe lagata hoon jise state ya events chahiye.

## 3. Data aur secrets

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles a menu whose first HTML is sent from the server and then receives clicks. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Data aur secrets
subtitle: Jaise Netflix token browser tak kyun nahi jaata dikhaye
nodes: Read | Html | Secret
captions: server | public | stay
pill: ok | focus
step: 1. Read | Catalogue server pe padho. | focus: 0
step: 2. Html | HTML mein sirf public text rakho. | focus: 1
step: 3. Secret | Secret server pe rehna chahiye. | focus: 2
:::

### 3.1 Server pe padho

:::steps
title: Server pe padho
subtitle: Jaise Netflix aur Server pe padho
nodes: Read | Html | Secret
captions: server | public | stay
pill: ok | focus
step: 1. Read | Catalogue server pe padho. | focus: 0
step: 2. Html | HTML mein sirf public text rakho. | focus: 1
step: 3. Secret | Secret server pe rehna chahiye. | focus: 2
:::

Server data woh idea hai jiska naam pehle lena chahiye. Server component database ke paas data padh kar HTML render kar sakta hai, bina query secret ko browser bheje. Netflix titles ki row HTML ho sakti hai. Connection string client bundle mein kabhi nahi aati. Agar token browser sources mein dikhe, to kisi client component ne use import kiya. Client button ko sirf titles props se do, secret nahi. Bolte waqt secret ko public title se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Server component use client se mark ho jaata hai taaki hover state bhi ho, aur secret import saath aa jaata hai. Directive module graph ko browser ki taraf le jaati hai. Hover button ko client file mein alag karo jo title prop se le. Netflix card server HTML plus chhota client play button ho sakta hai. Main secrets server components mein padhta hoon. Client files sirf woh props leti hain jo woh render karti hain.

### 3.2 Browser API

:::steps
title: Browser API
subtitle: Jaise Netflix aur Browser API
nodes: Window | Server | Split
captions: client | none | file
pill: ok | focus
step: 1. Window | window sirf client pe hai. | focus: 0
step: 2. Server | Server render pe window nahi hota. | focus: 1
step: 3. Split | Browser code client file mein rakho. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam No window hai. Server render ke paas window, document, ya localStorage nahi hota. Jo code unhe chhue woh client component mein hona chahiye. Jo Netflix volume slider localStorage padhe woh server page ke neeche client component hai. Jo crash window is not defined kahe woh server render ke dauran hua. Server file mein if (window) se mat bachao agar import khud browser code kheench le. Bolte waqt server render ko client file se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. localStorage shared module ke top pe pada jaata hai jise server page import kare. Import server pe chalta hai, aur top-level read throw karti hai. Read ko client component mein le jao, effect ya handler ke andar. Netflix preference module ko localStorage tab tak nahi chhuna chahiye jab tak client file na chale. Browser APIs client components mein rehti hain, effects ya handlers ke andar, server import time pe nahi.

## 4. Mismatch

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles a menu whose first HTML is sent from the server and then receives clicks. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Mismatch
subtitle: Jaise Netflix server aur client text ko same kaise rakhein dikhaye
nodes: Server | Client | Warn
captions: text | same | diff
pill: ok | focus
step: 1. Server | Server ek text likhta hai. | focus: 0
step: 2. Client | Client wahi text render karta hai. | focus: 1
step: 3. Warn | Farq pe hydration warn karti hai. | focus: 2
:::

### 4.1 Same tree

:::steps
title: Same tree
subtitle: Jaise Netflix aur Same tree
nodes: Server | Client | Warn
captions: text | same | diff
pill: ok | focus
step: 1. Server | Server ek text likhta hai. | focus: 0
step: 2. Client | Client wahi text render karta hai. | focus: 1
step: 3. Warn | Farq pe hydration warn karti hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Mismatch kya hai. Hydration mismatch server HTML aur client ke pehle render ke beech ka farak hai, text mein ya structure mein. Jo Netflix row locale time sirf client pe print kare woh server HTML se nahi milegi. Galat nesting, jaise p ke andar div, hydration ko bhi todti hai. Source ko theek karo taaki dono taraf same cheez render ho. Warning ko chup karana fix nahi hai. Bolte waqt server HTML ko client render se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Render mein Math.random() har taraf alag featured title chunta hai. Server aur client woh random draw share nahi karte. Featured title server pe chuno aur neeche pass karo. Jo Netflix hero doosre title pe flicker kare woh mismatch tha. Pehla client render server HTML se milna chahiye. Main wahan random ya clock use nahi karta.

### 4.2 Kaise bolein

:::steps
title: Kaise bolein
subtitle: Jaise Netflix aur Kaise bolein
nodes: SSR | Hydrate | Client
captions: html | clicks | state
pill: ok | focus
step: 1. SSR | SSR pehla HTML hai. | focus: 0
step: 2. Hydrate | Hydration clicks jodti hai. | focus: 1
step: 3. Client | use client state aur events ke liye hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Three names hai. SSR, hydration, aur use client ko teen alag naam se kaho. Woh synonyms nahi hain. Netflix ke prints server, hydrated, true, aur state:no versus state:yes woh picture hain. Agar teenon ke liye ek hi shabd use karo, jawab gadbad hai. Agar woh poochein warning kyun aati hai to mismatch rule jod do. Bolte waqt teen naam ko ek dhundhla shabd se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Jawab kehta hai poori app client-rendered hai kyunki ek use client button hai. Ek client leaf server HTML ko nahi hataata. Page phir bhi SSR ho sakta hai. Kaho page server-rendered hai aur button hydrate hota hai. Netflix page title HTML bhej sakti hai aur sirf play button hydrate kar sakti hai. SSR HTML hai. Hydration use clickable banati hai. use client interactive file ko mark karta hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: SSR means the server builds the HTML before the browser draws. | Pehla paint khaali shell nahi hota.
line: Hydration attaches event handlers to that HTML. | Title pehle dikhta hai, click baad mein chalta hai.
line: A server component cannot use useState. | state:no server file ke liye hai.
line: use client marks the smallest file that needs state or events. | Poori layout pe directive fayda mita deti hai.
line: Secrets stay in server components. Client files get plain props. | Token browser bundle mein nahi jana chahiye.
line: The first client render must match the server HTML. | Random title hydration warning banata hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Pehla HTML.** First HTML woh idea hai jiska naam pehle lena chahiye. SSR asli HTML bhejta hai, isliye pehla paint menu title include kar sakta hai usse pehle ki client JavaScript khatam ho. Netflix server, phir hydrated, phir true print karta hai. Jo khaali div client fetch ka wait kare woh SSR nahi hai. Title pehle HTML mein nahi tha. Model string store karta hai. Asli server HTML stream karta hai. Idea wahi hai: pehle HTML, baad mein clicks. Bolte waqt HTML ko clicks se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Do tarah ke components.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Server component kya hai. Server component server pe render hota hai. Woh wahan data padh sakta hai. Woh useState, effects, ya browser events use nahi kar sakta. Netflix catalogue list server component ho sakti hai jo titles HTML mein likhe. state:no sample ka tarika hai yeh kehne ka ki useState wahan nahi baithta. Data padhne ke secrets server pe reh sakte hain agar component unhe client tak na bheje. Bolte waqt server data ko browser state se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Data aur secrets.** Server data woh idea hai jiska naam pehle lena chahiye. Server component database ke paas data padh kar HTML render kar sakta hai, bina query secret ko browser bheje. Netflix titles ki row HTML ho sakti hai. Connection string client bundle mein kabhi nahi aati. Agar token browser sources mein dikhe, to kisi client component ne use import kiya. Client button ko sirf titles props se do, secret nahi. Bolte waqt secret ko public title se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Mismatch.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Mismatch kya hai. Hydration mismatch server HTML aur client ke pehle render ke beech ka farak hai, text mein ya structure mein. Jo Netflix row locale time sirf client pe print kare woh server HTML se nahi milegi. Galat nesting, jaise p ke andar div, hydration ko bhi todti hai. Source ko theek karo taaki dono taraf same cheez render ho. Warning ko chup karana fix nahi hai. Bolte waqt server HTML ko client render se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. SSR ka matlab kya hai?

:::answer
**Jawab:** SSR, server-side rendering, ka matlab hai server browser ke draw se pehle page ka HTML banata hai.

1. Pehli print server hai.
2. HTML string menu heading hai.
3. Browser khali shell se shuru nahi hota.

**Edges:** SSR ka matlab yeh nahi ki click server pe chalta hai.
:::

2. Hydration kya hai?

:::answer
**Jawab:** Hydration woh step hai jisme browser server HTML pe event handlers aur state jodta hai taaki clicks chalne lagen.

1. kind hydrated hai.
2. clicks true hai.
3. HTML wahi rehta hai jo server ne bheja.

**Edges:** Server HTML aur client render alag hon to hydration warn karti hai.
:::

3. Server component state kyun nahi rakhta?

:::answer
**Jawab:** Server component server pe render hota hai, uske paas browser state ya click nahi hota.

1. state:no server ke liye hai.
2. state:yes client ke liye hai.
3. edge rejected hai.

**Edges:** Server file mein useState likhna build error hai.
:::

4. use client kya karta hai?

:::answer
**Jawab:** use client file ko client boundary banata hai, jahan state, effects, aur events allowed hain.

1. Directive file ke top pe hoti hai.
2. Us file ke imports bhi client bundle mein aa sakte hain.
3. Server parent client child render kar sakta hai.

**Edges:** Poori app pe use client lagana server ka fayda mita deta hai.
:::

5. Server component data kahan padhta hai?

:::answer
**Jawab:** Server component server pe data padh sakta hai, secret browser tak nahi jaata.

1. HTML mein sirf woh data jaaye jo dikhana hai.
2. Token client bundle mein mat bhejo.
3. Client ko sirf UI state do.

**Edges:** Server component browser API nahi padh sakta.
:::

6. Hydration mismatch kya hai?

:::answer
**Jawab:** Mismatch tab hota hai jab client jo render kare woh server ke HTML se text ya structure mein alag ho.

1. Date.now render mein alag ho sakta hai.
2. Invalid HTML bhi mismatch banati hai.
3. Dono taraf same text rakho.

**Edges:** Browser-only check bina guard ke server pe toot sakta hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek server page banao jo HTML de, phir hydrate karke kind aur clicks print karo. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Netflix ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Server-side rendering ko ek line mein kaise kahoge?
---
Seedha jawab yeh hai. SSR, server-side rendering, ka matlab hai server browser ke draw se pehle page ka HTML banata hai. Pehli print server hai. Netflix jaisa chhota scene yeh point pakad leta hai. HTML string menu heading hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. SSR ka matlab yeh nahi ki click server pe chalta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Browser khali shell se shuru nahi hota. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab pehla HTML server se aaye, use SSR kaho.
:::

:::qa
HTML interactive kaise banta hai?
---
Seedha jawab yeh hai. Hydration woh step hai jisme browser server HTML pe event handlers aur state jodta hai taaki clicks chalne lagen. kind hydrated hai. Netflix jaisa chhota scene yeh point pakad leta hai. clicks true hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Server HTML aur client render alag hon to hydration warn karti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. HTML wahi rehta hai jo server ne bheja. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab button server HTML ke baad click ho, use hydration kaho.
:::

:::qa
useState server file mein kyun nahi chalta?
---
Seedha jawab yeh hai. Server component server pe render hota hai, uske paas browser state ya click nahi hota. state:no server ke liye hai. Netflix jaisa chhota scene yeh point pakad leta hai. state:yes client ke liye hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Server file mein useState likhna build error hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. edge rejected hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab click chahiye, client component banao.
:::

:::qa
Directive file ke top pe kyun hoti hai?
---
Seedha jawab yeh hai. use client file ko client boundary banata hai, jahan state, effects, aur events allowed hain. Directive file ke top pe hoti hai. Netflix jaisa chhota scene yeh point pakad leta hai. Us file ke imports bhi client bundle mein aa sakte hain. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Poori app pe use client lagana server ka fayda mita deta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Server parent client child render kar sakta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab sirf button ko state chahiye, sirf us file pe directive rakho.
:::

:::qa
Database call client se better kab hai?
---
Seedha jawab yeh hai. Server component server pe data padh sakta hai, secret browser tak nahi jaata. HTML mein sirf woh data jaaye jo dikhana hai. Netflix jaisa chhota scene yeh point pakad leta hai. Token client bundle mein mat bhejo. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Server component browser API nahi padh sakta. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Client ko sirf UI state do. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab catalogue server pe ho, server component se padho.
:::

:::qa
Server HTML aur client tree alag hon to kya hota hai?
---
Seedha jawab yeh hai. Mismatch tab hota hai jab client jo render kare woh server ke HTML se text ya structure mein alag ho. Date.now render mein alag ho sakta hai. Netflix jaisa chhota scene yeh point pakad leta hai. Invalid HTML bhi mismatch banati hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Browser-only check bina guard ke server pe toot sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Dono taraf same text rakho. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab pehla paint server se aaye, client ko wahi text render karne do.
:::

