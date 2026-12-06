---
title: "Rendering strategies"
slug: rendering-strategies
section: frontend-system-design
code: js
description: "SSR ka matlab hai server browser ke draw se pehle HTML banaata hai. CSR khaali shell se shuru hota hai. Hydration us HTML pe handlers chipkaata hai. Static build pe banta hai. Streaming slow hisse ko baad mein bhejta hai. Personal HTML shared cache mein nahi jaata."
tags: [ssr, csr, hydration, static]
---

## Introduction

SSR woh idea hai jiska naam pehle lena chahiye. Server-side rendering, ya SSR, ka matlab hai server HTML usse pehle banaata hai jab browser use draw kare. Netflix ka public title html:server print kar sakta hai, jabki client-only shell html:empty print karta hai. Hydration ka matlab hai browser us HTML pe handlers aur state chipkaata hai. HTML ke bina hydration rejected hai. CSR ka matlab hai browser HTML khud banata hai, isliye pehli paint khaali ho sakti hai. Static HTML kai logon ke liye ek baar banta hai. Bolte waqt SSR ko CSR se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Personal account page ek SSR file bankar cache ho jaati hai aur agla insaan pehla naam dekh leta hai. HTML mein ek user tha aur cache shared thi. Public title ko SSR karo. Account page ko per user rakho aur shared cache se bahar. Netflix public title server se bhej sakta hai aur account page ko share karne se mana kar sakta hai. Main public first paint ke liye SSR use karta hoon. Personal HTML share nahi karta.

## 1. Pehli paint

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles the first HTML of a public show built on the server, and an account page kept apart. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Pehli paint
subtitle: Jaise Netflix server HTML aur khaali shell ka farak dikhaye
nodes: Server | Client | Missing
captions: html | empty | reject
pill: ok | focus
step: 1. Server | SSR pehle se bana HTML deta hai. | focus: 0
step: 2. Client | CSR khaali shell se shuru hota hai. | focus: 1
step: 3. Missing | Bina HTML ke SSR rejected hai. | focus: 2
:::

### 1.1 SSR

:::steps
title: SSR
subtitle: Jaise Netflix aur SSR
nodes: Server | Client | Missing
captions: html | empty | reject
pill: ok | focus
step: 1. Server | SSR pehle se bana HTML deta hai. | focus: 0
step: 2. Client | CSR khaali shell se shuru hota hai. | focus: 1
step: 3. Missing | Bina HTML ke SSR rejected hai. | focus: 2
:::

The first bytes woh idea hai jiska naam pehle lena chahiye. SSR woh HTML bhejta hai jo server pehle bana chuka hai. CSR shell bhejta hai aur HTML browser mein banata hai. Netflix html:server, html:empty, aur rejected print karta hai. SSR tab chuno jab pehli screen public content ho. CSR tab chuno jab screen private ho aur khaali theek ho. Rejected SSR call ka matlab hai aapne server HTML claim kiya bina use banaye. Bolte waqt server HTML ko khaali shell se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Har page CSR hai kyunki aasaan tha, isliye public title khaali flash hota hai. Pehli paint ke paas dikhane ko kuch nahi tha. Public title SSR karo. CSR private area ke liye chhodo. Netflix title page khaali box bankar nahi khulni chahiye. Main public first screen ke liye HTML bhejta hoon. Us screen ko blank se start nahi karta.

Yeh file plain Node hai. SSR tabhi server HTML deta hai jab body pehle se bani ho. CSR khaali shell se shuru hota hai. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js PaintMode.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function paint(mode, hasHtml) {
  if (mode === "ssr" && hasHtml) return "html:server";
  if (mode === "csr") return "html:empty";
  return "rejected";
}
console.log(paint("ssr", true));
console.log(paint("csr", false));
console.log(paint("ssr", false));
```

**Expected output**

```output
html:server
html:empty
rejected
```

### 1.2 Static

:::steps
title: Static
subtitle: Jaise Netflix aur Static
nodes: Build | Request | Same
captions: once | each | many
pill: ok | focus
step: 1. Build | Static HTML build pe ek baar banta hai. | focus: 0
step: 2. Request | SSR har request pe bana sakta hai. | focus: 1
step: 3. Same | Static kai logon ke liye same hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Static HTML hai. Static HTML build time pe banta hai aur reuse hota hai. SSR us moment pe dubara chal sakta hai jab data us waqt pe depend kare. Netflix help article static ho sakta hai. Jo titles ki row aaj badle woh SSR ho sakti hai. Dono hydrate ho sakte hain agar page pe buttons hon. Ek title ke liye poori site rebuild mat karo agar tag ya request-time read us hisse ko refresh kar sake. Bolte waqt static ko request SSR se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Title list ek mahine ke liye static hai, isliye naya show dikhta hi nahi. HTML content ke badalne se zyada der jam gaya. Jab list badle rebuild ya revalidate karo, ya us list ko request pe render karo. Netflix row ko naya title dikhane ke liye mahina nahi rukna chahiye. Static us content ke liye hai jo ruk sake. Fresh rows request-time ya revalidated hain.

## 2. Hydration

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles the first HTML of a public show built on the server, and an account page kept apart. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Hydration
subtitle: Jaise Netflix server HTML click kaise sunta hai dikhaye
nodes: Ready | Still | None
captions: both | html | reject
pill: ok | focus
step: 1. Ready | HTML aur handlers mil kar hydrated hain. | focus: 0
step: 2. Still | Handlers ke bina html-only rehta hai. | focus: 1
step: 3. None | Khaali string rejected hai. | focus: 2
:::

### 2.1 Handlers

:::steps
title: Handlers
subtitle: Jaise Netflix aur Handlers
nodes: Ready | Still | None
captions: both | html | reject
pill: ok | focus
step: 1. Ready | HTML aur handlers mil kar hydrated hain. | focus: 0
step: 2. Still | Handlers ke bina html-only rehta hai. | focus: 1
step: 3. None | Khaali string rejected hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Hydration kya hai. Hydration woh step hai jisme browser handlers aur state us HTML pe chipkaata hai jo pehle aa chuka hai. Netflix hydrated, html-only, aur rejected print karta hai. Jo text dikhe woh server ke bheje text se milna chahiye, warna attach step fail ho sakta hai. html-only us page ke liye theek hai jisme buttons na hon. Play button ko handlers chahiye. Bolte waqt hydrated ko html-only se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Server local time print karta hai aur browser alag time, isliye hydration warn karta hai. Dono HTML strings same nahi thi. Time sirf client pe render karo, ya server se ek agreed string bhejo. Netflix row ka text server aur browser ke beech nahi badalna chahiye. Main tabhi hydrate karta hoon jab HTML mile. Do alag text render nahi karta.

Yeh file plain Node hai. HTML ke bina hydrate reject hota hai. Handlers ke bina page html-only rehta hai. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js HydrateStep.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function hydrate(html, handlers) {
  if (!html) return "rejected";
  return handlers ? "hydrated" : "html-only";
}
console.log(hydrate("<p>show</p>", true));
console.log(hydrate("<p>show</p>", false));
console.log(hydrate("", true));
```

**Expected output**

```output
hydrated
html-only
rejected
```

### 2.2 Streaming

:::steps
title: Streaming
subtitle: Jaise Netflix aur Streaming
nodes: Shell | Slow | Fail
captions: early | later | part
pill: ok | focus
step: 1. Shell | Shell pehle ja sakta hai. | focus: 0
step: 2. Slow | Slow row baad mein aati hai. | focus: 1
step: 3. Fail | Fail us hisse tak rehta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Streaming hai. Streaming shell pehle bhejta hai aur slow hissa baad mein bharta hai, taaki ek slow query poori page khaali na kare. Netflix header dikh sakta hai jab recommendations row abhi load ho rahi ho. Slow hisse ko apna loading aur error state chahiye. Streaming phir bhi SSR hai. Woh har byte ka intezar nahi karta. Bolte waqt shell ko slow hissa se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Slow row throw karti hai aur poori title page error ban jaati hai. Failure contain nahi hua. Us hisse ko catch karo aur wahan retry dikhao. Shell rakho. Netflix title dikhta rehna chahiye agar ek row fail ho. Main slow hissa stream karta hoon. Wahan ki failure shell ko blank nahi karti.

## 3. Kya share na karein

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles the first HTML of a public show built on the server, and an account page kept apart. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Kya share na karein
subtitle: Jaise Netflix account page shared HTML se bahar kaise rehti hai dikhaye
nodes: Public | Name | Cookie
captions: share | user | out
pill: ok | focus
step: 1. Public | Public title share ho sakta hai. | focus: 0
step: 2. Name | Naam wali page per user hai. | focus: 1
step: 3. Cookie | Cookie padhna shared cache se bahar nikalta hai. | focus: 2
:::

### 3.1 Personal

:::steps
title: Personal
subtitle: Jaise Netflix aur Personal
nodes: Public | Name | Cookie
captions: share | user | out
pill: ok | focus
step: 1. Public | Public title share ho sakta hai. | focus: 0
step: 2. Name | Naam wali page per user hai. | focus: 1
step: 3. Cookie | Cookie padhna shared cache se bahar nikalta hai. | focus: 2
:::

Shared or private woh idea hai jiska naam pehle lena chahiye. SSR HTML tabhi share karo jab har viewer same bytes dekh sake. Naam, continue list, ya cookie use private bana deti hai. Netflix public title page cache kar sakta hai aur continue row ko per user render kar sakta hai. Agar sure na ho, us HTML ko shared cache mein mat daalo. Login ke baad CSR ek valid choice hai poori private screen ke liye. Bolte waqt public title ko account page se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Continue-watching row cached title HTML mein bake ho jaati hai. Agla viewer kisi aur ki list paa leta hai. Us row ko shared document se bahar rakho. Use per user load karo. Netflix title cache mein kisi aur ki continue list nahi honi chahiye. Main public page cache karta hoon. Personal rows per user load karta hoon.

### 3.2 Choose

:::steps
title: Choose
subtitle: Jaise Netflix aur Choose
nodes: Public | Rare | Private
captions: ssr | static | csr
pill: ok | focus
step: 1. Public | Public first paint SSR ho sakta hai. | focus: 0
step: 2. Rare | Jo kam badle woh static ho sakta hai. | focus: 1
step: 3. Private | Private screen CSR ho sakti hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam A choice hai. Pehli paint se choose karo: public content ke liye SSR, rare changes ke liye static, private screen ke liye CSR. Netflix static help page, SSR title, aur CSR account mix kar sakta hai. Choice aur reason kaho. Poore product ke liye ek mode mat kaho. Streaming ek SSR option hai jab ek hissa shell se slow ho. Bolte waqt mode ko reason se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Jawab hai hum sab SSR karte hain, account aur help page bhi. Ek mode privacy ko ignore karta hai aur us content ko bhi jo kabhi nahi badalta. Screens ko split karo aur har ek ka mode bolo. Netflix interview ko split chahiye, har page ke liye ek shabd nahi. Main har screen ke liye SSR, static, ya CSR chunta hoon, aur reason kehta hoon.

## 4. Kaise bolein

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles the first HTML of a public show built on the server, and an account page kept apart. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Kaise bolein
subtitle: Jaise Netflix mode aur hydration ko kaise bolein dikhaye
nodes: Mode | Hydrate | Share
captions: why | match | public
pill: ok | focus
step: 1. Mode | Mode aur reason ek saath bolo. | focus: 0
step: 2. Hydrate | Hydrate tab bolo jab HTML same ho. | focus: 1
step: 3. Share | Sirf public HTML share karo. | focus: 2
:::

### 4.1 Teen points

:::steps
title: Teen points
subtitle: Jaise Netflix aur Teen points
nodes: Mode | Hydrate | Share
captions: why | match | public
pill: ok | focus
step: 1. Mode | Mode aur reason ek saath bolo. | focus: 0
step: 2. Hydrate | Hydrate tab bolo jab HTML same ho. | focus: 1
step: 3. Share | Sirf public HTML share karo. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki The sentence kya hai. Mode ka naam lo, kaho hydration kya karti hai, aur kaho kya share nahi karna. Netflix ki do files paint label aur hydrate label dikhati hain. SSR ko pehli baar yeh define karo: server HTML browser ke draw se pehle. Company ka render time invent mat karo. Bolte waqt mode ko metric se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Jawab Netflix ka woh render time quote karta hai jo lesson mein publish nahi hua. Banaya hua number design nahi hai. Blank paint, matching HTML, aur private cache ki baat karo. Netflix design answer millisecond ke bina clear ho sakta hai. Main mode aur risk explain karta hoon. Timing number invent nahi karta.

### 4.2 Model

:::steps
title: Model
subtitle: Jaise Netflix aur Model
nodes: Labels | Browser | Comment
captions: only | real | node
pill: ok | focus
step: 1. Labels | Model labels print karta hai. | focus: 0
step: 2. Browser | Asli browser alag system hai. | focus: 1
step: 3. Comment | Comment plain Node kehta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The model hai. Files mode aur hydrate step ke labels print karti hain. Yeh browser nahi aur server nahi. PaintMode.js aur HydrateStep.js Netflix lesson hain. html:server label hai, asli document nahi. App mein server HTML return karega aur browser handlers chipkayega. Bolte waqt label ko live page se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. html:server ko asli Netflix payload bata diya jaata hai. Yeh lesson string hai. Rule kaho. Print ko production HTML mat banao. Netflix public title versus account page ki picture hai. Prints rendering choices ke lesson labels hain, live page nahi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: SSR means the server builds HTML before the browser draws. | CSR khaali shell se shuru hota hai.
line: Hydration attaches handlers to HTML that already arrived. | Dono taraf ka text same hona chahiye.
line: Static HTML is built once. Request SSR can run again. | Jo roz badle use mahine ke liye static nahi chhodte.
line: Streaming sends the shell first and the slow part later. | Slow fail poori page nahi girati.
line: I cache a public title. I do not cache a personal row. | Naam wali HTML shared nahi hoti.
line: I pick the mode per screen and I say why. | Ek mode poori site ke liye kaafi nahi hota.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Pehli paint.** The first bytes woh idea hai jiska naam pehle lena chahiye. SSR woh HTML bhejta hai jo server pehle bana chuka hai. CSR shell bhejta hai aur HTML browser mein banata hai. Netflix html:server, html:empty, aur rejected print karta hai. SSR tab chuno jab pehli screen public content ho. CSR tab chuno jab screen private ho aur khaali theek ho. Rejected SSR call ka matlab hai aapne server HTML claim kiya bina use banaye. Bolte waqt server HTML ko khaali shell se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Hydration.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Hydration kya hai. Hydration woh step hai jisme browser handlers aur state us HTML pe chipkaata hai jo pehle aa chuka hai. Netflix hydrated, html-only, aur rejected print karta hai. Jo text dikhe woh server ke bheje text se milna chahiye, warna attach step fail ho sakta hai. html-only us page ke liye theek hai jisme buttons na hon. Play button ko handlers chahiye. Bolte waqt hydrated ko html-only se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Kya share na karein.** Shared or private woh idea hai jiska naam pehle lena chahiye. SSR HTML tabhi share karo jab har viewer same bytes dekh sake. Naam, continue list, ya cookie use private bana deti hai. Netflix public title page cache kar sakta hai aur continue row ko per user render kar sakta hai. Agar sure na ho, us HTML ko shared cache mein mat daalo. Login ke baad CSR ek valid choice hai poori private screen ke liye. Bolte waqt public title ko account page se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki The sentence kya hai. Mode ka naam lo, kaho hydration kya karti hai, aur kaho kya share nahi karna. Netflix ki do files paint label aur hydrate label dikhati hain. SSR ko pehli baar yeh define karo: server HTML browser ke draw se pehle. Company ka render time invent mat karo. Bolte waqt mode ko metric se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. SSR ka matlab kya hai?

:::answer
**Jawab:** SSR ka matlab hai server browser ke draw se pehle HTML bana deta hai, taaki pehli screen khaali na dikhe.

1. ssr aur hasHtml html:server hai.
2. csr html:empty hai.
3. Bina HTML ke ssr rejected hai.

**Edges:** Server HTML slow data pe bhi late ho sakta hai.
:::

2. CSR kab theek hai?

:::answer
**Jawab:** CSR browser mein HTML banata hai, isliye pehli paint khaali shell ho sakti hai jab data private ho.

1. csr html:empty print karta hai.
2. Private dashboard aksar CSR hota hai.
3. Public poster ke liye CSR pehli paint ko khaali chhod sakta hai.

**Edges:** Search engine ko khaali shell se title nahi milta.
:::

3. Hydration kya hai?

:::answer
**Jawab:** Hydration ka matlab hai browser us HTML pe handlers aur state chipkaata hai jo server ne bheja.

1. HTML aur handlers hydrated hai.
2. Handlers ke bina html-only hai.
3. Khaali HTML rejected hai.

**Edges:** Server text aur client text alag hon to hydrate toot sakta hai.
:::

4. Static page SSR se kaise alag hai?

:::answer
**Jawab:** Static HTML build pe ek baar banta hai aur kai logon ke liye same rehta hai. SSR har request pe bana sakta hai.

1. Help article static ho sakta hai.
2. Aaj ki row request pe SSR ho sakti hai.
3. Dono browser mein hydrate ho sakte hain.

**Edges:** Static page purani list dikha sakti hai jab tak rebuild na ho.
:::

5. Streaming ka idea kya hai?

:::answer
**Jawab:** Streaming shell pehle bhejta hai aur slow hissa baad mein, taaki header khaali wait pe na ruke.

1. Shell jaldi aa sakta hai.
2. Slow row baad mein aati hai.
3. Error us hisse tak simat sakta hai.

**Edges:** Slow hissa fail ho to poori page ko mat girao.
:::

6. Personal page SSR kyun risky hai?

:::answer
**Jawab:** Agar SSR HTML cache ho aur usme ek user ka naam ho, to agla user wahi naam dekh sakta hai.

1. Public poster cache ho sakta hai.
2. Account page per user honi chahiye.
3. Shared cache personal HTML nahi rakhti.

**Edges:** Cookie padhna page ko shared cache se bahar nikaal sakta hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Teen calls likho: ssr with HTML, csr, aur ssr bina HTML. Labels html:server, html:empty, rejected hone chahiye. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Netflix ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Server HTML browser se pehle kyun banta hai?
---
Seedha jawab yeh hai. SSR ka matlab hai server browser ke draw se pehle HTML bana deta hai, taaki pehli screen khaali na dikhe. ssr aur hasHtml html:server hai. Netflix jaisa chhota scene yeh point pakad leta hai. csr html:empty hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Server HTML slow data pe bhi late ho sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Bina HTML ke ssr rejected hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab pehli screen ka content public ho, SSR socho.
:::

:::qa
Khaali shell kab acceptable hai?
---
Seedha jawab yeh hai. CSR browser mein HTML banata hai, isliye pehli paint khaali shell ho sakti hai jab data private ho. csr html:empty print karta hai. Netflix jaisa chhota scene yeh point pakad leta hai. Private dashboard aksar CSR hota hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Search engine ko khaali shell se title nahi milta. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Public poster ke liye CSR pehli paint ko khaali chhod sakta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab page login ke baad ho, CSR theek ho sakta hai.
:::

:::qa
Server HTML click ko kaise sunta hai?
---
Seedha jawab yeh hai. Hydration ka matlab hai browser us HTML pe handlers aur state chipkaata hai jo server ne bheja. HTML aur handlers hydrated hai. Netflix jaisa chhota scene yeh point pakad leta hai. Handlers ke bina html-only hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Server text aur client text alag hon to hydrate toot sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Khaali HTML rejected hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab SSR use karo, HTML dono taraf same rakho.
:::

:::qa
Build time HTML request time HTML se kaise alag hai?
---
Seedha jawab yeh hai. Static HTML build pe ek baar banta hai aur kai logon ke liye same rehta hai. SSR har request pe bana sakta hai. Help article static ho sakta hai. Netflix jaisa chhota scene yeh point pakad leta hai. Aaj ki row request pe SSR ho sakti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Static page purani list dikha sakti hai jab tak rebuild na ho. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Dono browser mein hydrate ho sakte hain. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab content kam badle, static rakho.
:::

:::qa
Poora HTML ek saath kyun rukna zaroori nahi?
---
Seedha jawab yeh hai. Streaming shell pehle bhejta hai aur slow hissa baad mein, taaki header khaali wait pe na ruke. Shell jaldi aa sakta hai. Netflix jaisa chhota scene yeh point pakad leta hai. Slow row baad mein aati hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Slow hissa fail ho to poori page ko mat girao. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Error us hisse tak simat sakta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab ek widget slow ho, use alag stream karo.
:::

:::qa
User ka naam shared HTML mein kyun nahi?
---
Seedha jawab yeh hai. Agar SSR HTML cache ho aur usme ek user ka naam ho, to agla user wahi naam dekh sakta hai. Public poster cache ho sakta hai. Netflix jaisa chhota scene yeh point pakad leta hai. Account page per user honi chahiye. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Cookie padhna page ko shared cache se bahar nikaal sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Shared cache personal HTML nahi rakhti. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab naam page pe ho, use shared SSR cache mein mat daalo.
:::

