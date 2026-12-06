---
title: "How the browser loads a page"
slug: how-the-browser-loads
section: browser-a11y
code: js
description: "Browser DNS, connection, request, phir HTML ke order mein chalta hai. CSS paint rok sakta hai. Bina defer script parse rok sakta hai. Defer baad mein chalta hai. DOM aur CSSOM ke baad render tree, layout, aur paint aate hain."
tags: [browser, dns, css, defer]
---

## Introduction

A page load woh idea hai jiska naam pehle lena chahiye. Page load naam se HTML tak ka raasta hai: address dhundo, connect karo, request bhejo, phir document padho. Google results page step:1:dns, step:4:html, aur paint ke liye rejected print karti hai. CSS paint rok sakta hai. Parser-blocking script HTML rok deta hai. Defer document padhne ke baad chalta hai. DOM aur CSSOM un bytes ke baad aate hain. Paint baad ka step hai, isliye load list mein rejected hai. Bolte waqt HTML ko paint se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Bada script head mein bina defer ke baithta hai, isliye browser HTML padhna rok deta hai. Parser script ke download aur run ka intezar karta hai. Script defer karo, ya use document ke baad rakho agar woh ruk sake. Google ko results HTML widget script ke liye nahi rokna chahiye. Main HTML ko khatam hone deta hoon. Jo script ruk sake use defer milta hai.

## 1. Naam se HTML

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. In this lesson, it handles a search page moving from the name to HTML, and defer keeping parse open. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Naam se HTML
subtitle: Jaise Google request HTML tak kaise pahunchti hai dikhaye
nodes: Name | Doc | Later
captions: dns | html | paint
pill: ok | focus
step: 1. Name | DNS pehla step hai. | focus: 0
step: 2. Doc | HTML chaarva step hai. | focus: 1
step: 3. Later | Paint is list mein nahi hai. | focus: 2
:::

### 1.1 Order

:::steps
title: Order
subtitle: Jaise Google aur Order
nodes: Name | Doc | Later
captions: dns | html | paint
pill: ok | focus
step: 1. Name | DNS pehla step hai. | focus: 0
step: 2. Doc | HTML chaarva step hai. | focus: 1
step: 3. Later | Paint is list mein nahi hai. | focus: 2
:::

Four steps woh idea hai jiska naam pehle lena chahiye. DNS address dhundhta hai, connect socket kholta hai, request URL maangti hai, aur HTML woh document hai jo wapas aata hai. Google step:1:dns, step:4:html, aur rejected print karta hai. Cache DNS ya body skip kar sakta hai. Kahani phir bhi naam, phir document, phir paint hai. Paint yahan rejected hai kyunki woh network step nahi hai. Bolte waqt request ko paint se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Team paint colours optimize karti hai jab document ab bhi redirect pe atka hai. HTML aaya hi nahi tha, isliye paint shuru nahi ho sakta tha. Extra hops hatao taaki step:4 jaldi ho. Google link final URL pe pahunchna chahiye. Main pehle HTML laata hoon. Paint document ke baad aata hai.

Yeh file plain Node hai. DNS pehla step hai. HTML chaarva step hai. Paint is list mein nahi isliye rejected. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js LoadOrder.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function step(name) {
  const order = ["dns", "connect", "request", "html"];
  const index = order.indexOf(name);
  if (index < 0) return "rejected";
  return "step:" + (index + 1) + ":" + name;
}
console.log(step("dns"));
console.log(step("html"));
console.log(step("paint"));
```

**Expected output**

```output
step:1:dns
step:4:html
rejected
```

### 1.2 Redirect aur cache

:::steps
title: Redirect aur cache
subtitle: Jaise Google aur Redirect aur cache
nodes: Hop | Fresh | Private
captions: again | skip | out
pill: ok | focus
step: 1. Hop | Redirect naya request maangta hai. | focus: 0
step: 2. Fresh | Fresh cache network skip kar sakta hai. | focus: 1
step: 3. Private | Private HTML shared cache mein nahi jaati. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Hops and cache hai. Har redirect HTML se pehle ek aur trip hai. Cache trip skip kar sakta hai, aur shared cache private page nahi rakh sakta. Google results URL extra hops se nahi ghoomna chahiye, aur signed-in page shared file nahi honi chahiye. Stale HTML ko revalidate chahiye warna user kal ka page dekhta hai. Logout private cached document hata de. Bolte waqt redirect ko fresh cache se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Signed-in results page shared cache mein store ho jaati hai. Agla insaan pehle insaan ka page paa sakta hai. Private HTML ko shared cache se bahar rakho. Google ko ek insaan ka results HTML share nahi karna chahiye. Public files cache ho sakti hain. Private HTML share nahi ho sakti.

## 2. Rokne wali files

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. In this lesson, it handles a search page moving from the name to HTML, and defer keeping parse open. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Rokne wali files
subtitle: Jaise Google css script aur defer alag kya karte hain dikhaye
nodes: CSS | Script | Defer
captions: paint | parse | later
pill: ok | focus
step: 1. CSS | CSS paint rok sakta hai. | focus: 0
step: 2. Script | Script parse rok sakta hai. | focus: 1
step: 3. Defer | Defer baad mein chalta hai. | focus: 2
:::

### 2.1 Teen kinds

:::steps
title: Teen kinds
subtitle: Jaise Google aur Teen kinds
nodes: CSS | Script | Defer
captions: paint | parse | later
pill: ok | focus
step: 1. CSS | CSS paint rok sakta hai. | focus: 0
step: 2. Script | Script parse rok sakta hai. | focus: 1
step: 3. Defer | Defer baad mein chalta hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Blocking kya hai. CSS sahi paint se pehle chahiye. Classic script parser ko pause karta hai. Defer parser ko khatam karne deta hai aur script baad mein chalata hai. Google blocks:paint, blocks:parse, aur later print karta hai. Async aate hi chal sakta hai, document khatam hone se pehle bhi. Defer order rakhta hai. Jo script beech mein document.write kare woh mehangi kind hai. Bolte waqt defer ko blocking script se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Teen widgets head mein parser-blocking scripts hain. HTML tab tak khatam nahi ho sakta jab tak har widget na aa jaaye. Unhe defer karo, aur jo pehli screen ke liye nahi chahiye unhe hatao. Google page ko chat widget se pehle document padhna chahiye. CSS paint rok sakta hai. Extra scripts defer hone chahiye.

Yeh file plain Node hai. CSS paint rok sakta hai. Script parse rok sakta hai. Defer baad mein chalta hai. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js ParserBlock.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function block(kind) {
  if (kind === "css") return "blocks:paint";
  if (kind === "script") return "blocks:parse";
  if (kind === "defer") return "later";
  return "rejected";
}
console.log(block("css"));
console.log(block("script"));
console.log(block("defer"));
```

**Expected output**

```output
blocks:paint
blocks:parse
later
```

### 2.2 Preload

:::steps
title: Preload
subtitle: Jaise Google aur Preload
nodes: Hero | One | Steal
captions: early | only | bad
pill: ok | focus
step: 1. Hero | Hero jaldi discover hota hai. | focus: 0
step: 2. One | Sirf zaroori file preload hoti hai. | focus: 1
step: 3. Steal | Galat preload CSS se bandwidth leti hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Preload hai. Preload us file ka naam hai jo browser jaldi laaye, jaise hero image, der se discover karne ki jagah. Google page pehli result image preload kar sakti hai, har icon nahi. Preload ek hint hai. Bahut hints CSS se compete karte hain. Woh file preload mat karo jo route use nahi karega. Bolte waqt ek preload ko har file se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Har script aur image preload hai, isliye CSS rukti hai. Hint ab yeh nahi keh raha tha ki pehle kya hai. Sirf hero preload karo. Google results hero ko darjan preloads se compete nahi karna chahiye. Main ek early file preload karta hoon. Sab preload nahi karta.

## 3. Document ke baad

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. In this lesson, it handles a search page moving from the name to HTML, and defer keeping parse open. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Document ke baad
subtitle: Jaise Google dom aur cssom paint se pehle kaise bante hain dikhaye
nodes: DOM | CSSOM | Both
captions: html | css | tree
pill: ok | focus
step: 1. DOM | HTML se DOM banta hai. | focus: 0
step: 2. CSSOM | CSS se CSSOM banta hai. | focus: 1
step: 3. Both | Dono mil kar render tree banate hain. | focus: 2
:::

### 3.1 Do trees

:::steps
title: Do trees
subtitle: Jaise Google aur Do trees
nodes: DOM | CSSOM | Both
captions: html | css | tree
pill: ok | focus
step: 1. DOM | HTML se DOM banta hai. | focus: 0
step: 2. CSSOM | CSS se CSSOM banta hai. | focus: 1
step: 3. Both | Dono mil kar render tree banate hain. | focus: 2
:::

DOM and CSSOM woh idea hai jiska naam pehle lena chahiye. DOM document ka tree hai. CSSOM style ka tree hai. Render tree woh hai jise layout aur paint kiya ja sake. Google page title ko sahi paint nahi kar sakti jab tak dono trees na hon. Display none node ko render tree se bahar rakh sakta hai chahe woh DOM mein ho. Yeh chapter bytes aur trees pe rukta hai. Agle chapter mein paint tak ka critical path hai. Bolte waqt DOM ko CSSOM se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Badi CSS file neeche discover hoti hai, isliye pehli paint rukti hai. CSSOM late tha. Critical CSS jaldi rakho. Baaki defer karo agar pehli screen ke liye na chahiye. Google results title ko late stylesheet ka intezar nahi karna chahiye. Main DOM aur CSSOM itni jaldi banata hoon ki paint ho sake.

### 3.2 Kaun sa step

:::steps
title: Kaun sa step
subtitle: Jaise Google aur Kaun sa step
nodes: Net | Tree | Paint
captions: first | next | last
pill: ok | focus
step: 1. Net | Network steps HTML tak hain. | focus: 0
step: 2. Tree | Trees HTML ke baad bante hain. | focus: 1
step: 3. Paint | Paint trees ke baad hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Where you look hai. Agar HTML late ho, DNS, redirects, aur server dekho. Agar HTML jaldi ho aur paint late ho, CSS aur blocking scripts dekho. Slow Google page ya to HTML ka intezar kar rahi hai ya use paint karne ka. Colour tweak se shuru mat karo jab document aaya hi na ho. Kaho kaun sa step measure karoge. Company time invent mat karo. Bolte waqt HTML ka wait ko paint ka wait se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Jawab kehta hai site 1.2 seconds slow hai bina yeh kahe ki kaun sa step. Number banaya hua tha aur step gayab tha. DNS, HTML, CSS, ya blocking script ka naam lo. Google explanation nakli millisecond ke bina useful ho sakti hai. Main us step ka naam leta hoon jo rukta hai. Timing invent nahi karta.

## 4. Kaise bolein

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. In this lesson, it handles a search page moving from the name to HTML, and defer keeping parse open. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Kaise bolein
subtitle: Jaise Google load order ko kaise bolein dikhaye
nodes: Order | Block | After
captions: html | kind | trees
pill: ok | focus
step: 1. Order | Naam se HTML tak ka order kaho. | focus: 0
step: 2. Block | CSS aur script alag rokte hain. | focus: 1
step: 3. After | Trees paint se pehle aate hain. | focus: 2
:::

### 4.1 Teen points

:::steps
title: Teen points
subtitle: Jaise Google aur Teen points
nodes: Order | Block | After
captions: html | kind | trees
pill: ok | focus
step: 1. Order | Naam se HTML tak ka order kaho. | focus: 0
step: 2. Block | CSS aur script alag rokte hain. | focus: 1
step: 3. After | Trees paint se pehle aate hain. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. Chaar network steps kaho, kaho CSS aur script kya rokte hain, aur kaho paint trees ke baad aata hai. Google ki do files step labels aur block labels dikhati hain. Agar woh poochein widget script kahan jaaye, defer ka zikr karo. Load time quote mat karo. Bolte waqt step ko timing se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Jawab framework pe kud jaata hai usse pehle ki kahe browser HTML kaise laata hai. Browser ka path hi sawaal hai. DNS se HTML tak shuru karo, phir blocking files. Google answer browser pe reh kar complete ho sakta hai. Main naam se HTML tak chalta hoon, phir kehta hoon paint ko kya rokta hai.

### 4.2 Model

:::steps
title: Model
subtitle: Jaise Google aur Model
nodes: Labels | Browser | Comment
captions: step | real | node
pill: ok | focus
step: 1. Labels | Model step aur block print karta hai. | focus: 0
step: 2. Browser | Asli browser alag program hai. | focus: 1
step: 3. Comment | Comment plain Node kehta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The model hai. Files order aur blocking kind label karti hain. Yeh network nahi kholti. LoadOrder.js aur ParserBlock.js Google lesson hain. step:1:dns lesson label hai. Asli trace mein yahi order asli times ke saath dikhega. Bolte waqt label ko trace se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. step:4:html ko Google ka asli waterfall bata diya jaata hai. Yeh lesson label hai. Order kaho. Unka trace invent mat karo. Google us page ki picture hai jo paint se pehle HTML bankar aaye. Prints load order ke lesson labels hain, live waterfall nahi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The browser finds the name, connects, requests, then reads HTML. | Paint us list ka step nahi hota.
line: CSS can block paint. A script can block parse. Defer runs later. | Head mein bina defer ka widget HTML rok sakta hai.
line: The DOM and the CSSOM combine into the render tree. | Display none node render tree se bahar ho sakta hai.
line: A redirect is another hop before HTML. | Private page shared cache mein nahi jaati.
line: I preload one hero, not every file. | Bahut preload CSS se bandwidth le sakte hain.
line: I name the step that waits. I do not invent a timing. | HTML late ho to network dekho.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Naam se HTML.** Four steps woh idea hai jiska naam pehle lena chahiye. DNS address dhundhta hai, connect socket kholta hai, request URL maangti hai, aur HTML woh document hai jo wapas aata hai. Google step:1:dns, step:4:html, aur rejected print karta hai. Cache DNS ya body skip kar sakta hai. Kahani phir bhi naam, phir document, phir paint hai. Paint yahan rejected hai kyunki woh network step nahi hai. Bolte waqt request ko paint se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Rokne wali files.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Blocking kya hai. CSS sahi paint se pehle chahiye. Classic script parser ko pause karta hai. Defer parser ko khatam karne deta hai aur script baad mein chalata hai. Google blocks:paint, blocks:parse, aur later print karta hai. Async aate hi chal sakta hai, document khatam hone se pehle bhi. Defer order rakhta hai. Jo script beech mein document.write kare woh mehangi kind hai. Bolte waqt defer ko blocking script se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Document ke baad.** DOM and CSSOM woh idea hai jiska naam pehle lena chahiye. DOM document ka tree hai. CSSOM style ka tree hai. Render tree woh hai jise layout aur paint kiya ja sake. Google page title ko sahi paint nahi kar sakti jab tak dono trees na hon. Display none node ko render tree se bahar rakh sakta hai chahe woh DOM mein ho. Yeh chapter bytes aur trees pe rukta hai. Agle chapter mein paint tak ka critical path hai. Bolte waqt DOM ko CSSOM se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. Chaar network steps kaho, kaho CSS aur script kya rokte hain, aur kaho paint trees ke baad aata hai. Google ki do files step labels aur block labels dikhati hain. Agar woh poochein widget script kahan jaaye, defer ka zikr karo. Load time quote mat karo. Bolte waqt step ko timing se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Page load ke pehle steps kya hain?

:::answer
**Jawab:** Browser pehle naam dhundhta hai, connection kholta hai, request bhejta hai, phir HTML padhta hai. Paint is list ka step nahi hai.

1. dns step:1 hai.
2. html step:4 hai.
3. paint rejected hai.

**Edges:** Cache connection ko skip kar sakta hai, order ka idea rehta hai.
:::

2. CSS aur script alag kya rokte hain?

:::answer
**Jawab:** CSS paint rok sakta hai jab tak rules na milen. Bina defer ka script parse rok sakta hai. Defer baad mein chalta hai.

1. css blocks:paint hai.
2. script blocks:parse hai.
3. defer later hai.

**Edges:** Document ke beech wali script HTML ko aadha chhod deti hai.
:::

3. HTML ke baad browser kya banata hai?

:::answer
**Jawab:** HTML se DOM banta hai, CSS se CSSOM, dono mil kar render tree, phir layout aur paint. Yeh load list ke baad ka kaam hai.

1. DOM HTML se banta hai.
2. CSSOM CSS se banta hai.
3. Paint tab hota hai jab render tree ho.

**Edges:** Bina CSS ke paint adhoora ya blocked ho sakta hai.
:::

4. Redirect load ko kaise lambaa karta hai?

:::answer
**Jawab:** Redirect naya request maangta hai usse pehle ki HTML aaye. Har extra hop step:4 ko aage dhakelta hai.

1. Pehla response naya URL de sakta hai.
2. Browser dubara connect karta hai.
3. HTML tab aata hai.

**Edges:** Chain of redirects phone pe zyada mehnga hai.
:::

5. Cache load ko kaise badalta hai?

:::answer
**Jawab:** Cache connection ya file ko skip kar sakta hai. Purani HTML galat page dikha sakti hai jab tak revalidate na ho.

1. Fresh cache network skip kar sakta hai.
2. Stale HTML naya request maang sakti hai.
3. Personal HTML shared cache mein nahi jaati.

**Edges:** Logout ke baad purani private HTML nahi rehni chahiye.
:::

6. Preload ka idea kya hai?

:::answer
**Jawab:** Preload browser ko bataata hai kaun si file jaldi chahiye, taaki woh HTML ke beech mein na dhundhe.

1. Hero image jaldi start ho sakti hai.
2. Font bhi preload ho sakta hai.
3. Har file preload karna signal kharab karta hai.

**Edges:** Galat preload zaroori CSS se bandwidth chheen leta hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. dns, html, aur paint ke labels print karo. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Google ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
HTML se pehle browser kya karta hai?
---
Seedha jawab yeh hai. Browser pehle naam dhundhta hai, connection kholta hai, request bhejta hai, phir HTML padhta hai. Paint is list ka step nahi hai. dns step:1 hai. Google jaisa chhota scene yeh point pakad leta hai. html step:4 hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Cache connection ko skip kar sakta hai, order ka idea rehta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. paint rejected hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab page slow ho, pehle yeh dekho HTML aaya ya nahi.
:::

:::qa
Defer script head mein kyun theek ho sakta hai?
---
Seedha jawab yeh hai. CSS paint rok sakta hai jab tak rules na milen. Bina defer ka script parse rok sakta hai. Defer baad mein chalta hai. css blocks:paint hai. Google jaisa chhota scene yeh point pakad leta hai. script blocks:parse hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Document ke beech wali script HTML ko aadha chhod deti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. defer later hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab script turant DOM na badle, defer use karo.
:::

:::qa
Bytes screen kaise bante hain?
---
Seedha jawab yeh hai. HTML se DOM banta hai, CSS se CSSOM, dono mil kar render tree, phir layout aur paint. Yeh load list ke baad ka kaam hai. DOM HTML se banta hai. Google jaisa chhota scene yeh point pakad leta hai. CSSOM CSS se banta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Bina CSS ke paint adhoora ya blocked ho sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Paint tab hota hai jab render tree ho. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab first paint late ho, CSS aur hero ko dekho.
:::

:::qa
Extra hop HTML se pehle kyun baithta hai?
---
Seedha jawab yeh hai. Redirect naya request maangta hai usse pehle ki HTML aaye. Har extra hop step:4 ko aage dhakelta hai. Pehla response naya URL de sakta hai. Google jaisa chhota scene yeh point pakad leta hai. Browser dubara connect karta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Chain of redirects phone pe zyada mehnga hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. HTML tab aata hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab link public ho, seedha final URL do.
:::

:::qa
HTML cache hamesha fresh kyun nahi hota?
---
Seedha jawab yeh hai. Cache connection ya file ko skip kar sakta hai. Purani HTML galat page dikha sakti hai jab tak revalidate na ho. Fresh cache network skip kar sakta hai. Google jaisa chhota scene yeh point pakad leta hai. Stale HTML naya request maang sakti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Logout ke baad purani private HTML nahi rehni chahiye. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Personal HTML shared cache mein nahi jaati. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab page private ho, use shared cache se bahar rakho.
:::

:::qa
Hero file ko HTML mein jaldi kyun batate hain?
---
Seedha jawab yeh hai. Preload browser ko bataata hai kaun si file jaldi chahiye, taaki woh HTML ke beech mein na dhundhe. Hero image jaldi start ho sakti hai. Google jaisa chhota scene yeh point pakad leta hai. Font bhi preload ho sakta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Galat preload zaroori CSS se bandwidth chheen leta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Har file preload karna signal kharab karta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab ek hero ho, sirf use preload karo.
:::

