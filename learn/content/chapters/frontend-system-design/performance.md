---
title: Performance
slug: performance
section: frontend-system-design
code: js
description: "Pehli paint late hero ya blocking script se rukti hai. Image aur script ke lesson byte limits alag hain. Route split home ko checkout ke code se bachata hai. Third party aur font ko baad mein aane do. Numbers lesson hain, shop ka score nahi."
tags: [performance, lcp, bundle, split]
---

## Introduction

First paint woh idea hai jiska naam pehle lena chahiye. First paint woh moment hai jab user main content dekh sake. Late hero image ya blocking script us moment ko rok sakta hai. Myntra product page hero:late, script:blocking, aur ready print karti hai. Byte budget lesson limit hai, publish hua company size nahi. Is sample mein 400000 bytes ki image large:image hai. Route split karo taaki home checkout download na kare. Chat widget ko tab tak defer karo jab tak product dikh na jaaye. Bolte waqt hero ko widget se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Chat widget head mein load hota hai, isliye product image us script ka intezar karti hai jo shop ki nahi. First paint us kaam se ruki jo product nahi hai. Hero jaldi bhejo. Widget ko product dikhne ke baad load karo. Myntra ko chat box se pehle product dikhana chahiye. Main first paint ko bachata hoon. Third-party kaam baad mein aata hai.

## 1. Pehli cheez

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. In this lesson, it handles a product image shown early, and a checkout script kept off the home page. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Pehli cheez
subtitle: Jaise Myntra hero aur script paint ko kaise rokte hain dikhaye
nodes: Late | Block | Ready
captions: hero | script | both
pill: ok | focus
step: 1. Late | Late hero hero:late hai. | focus: 0
step: 2. Block | Blocking script script:blocking hai. | focus: 1
step: 3. Ready | Dono ready hone pe ready hai. | focus: 2
:::

### 1.1 Hero

:::steps
title: Hero
subtitle: Jaise Myntra aur Hero
nodes: Late | Block | Ready
captions: hero | script | both
pill: ok | focus
step: 1. Late | Late hero hero:late hai. | focus: 0
step: 2. Block | Blocking script script:blocking hai. | focus: 1
step: 3. Ready | Dono ready hone pe ready hai. | focus: 2
:::

The hero woh idea hai jiska naam pehle lena chahiye. Hero woh main image ya block hai jo dekhne user aaya. Agar woh late ho, page khaali lagti hai chahe baaki files aa gayi hon. Myntra hero:late print karta hai jab product photo late ho. Blocking script hero ko delay kar sakta hai chahe image file chhoti ho. Ready ka matlab hai hero available hai aur script blocking nahi hai. Bolte waqt hero ko blocking script se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Page har script ka intezar karti hai usse pehle ki product photo dikhe. Photo woh cheez thi jo shopper ko chahiye thi, aur woh scripts ke peeche line mein thi. Hero image ko priority do aur un scripts ko defer karo jo us paint ke liye nahi chahiye. Myntra product photo ko reviews widget ka intezar nahi karna chahiye. Main hero pehle dikhata hoon. Jo scripts zaroori nahi woh rukte hain.

Yeh file plain Node hai. Late hero pehle paint ko rokta hai. Blocking script bhi rokta hai. Dono ready hon to ready. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js FirstPaint.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function firstPaint(hero, script) {
  if (hero === "late") return "hero:late";
  if (script === "blocking") return "script:blocking";
  return "ready";
}
console.log(firstPaint("late", "defer"));
console.log(firstPaint("ready", "blocking"));
console.log(firstPaint("ready", "defer"));
```

**Expected output**

```output
hero:late
script:blocking
ready
```

### 1.2 Font

:::steps
title: Font
subtitle: Jaise Myntra aur Font
nodes: Fallback | Swap | Blank
captions: now | later | avoid
pill: ok | focus
step: 1. Fallback | Fallback text turant dikhata hai. | focus: 0
step: 2. Swap | Custom font baad mein aa sakti hai. | focus: 1
step: 3. Blank | Hero text ko invisible mat chhodo. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam A fallback font hai. Fallback font text abhi draw karti hai. Custom font baad mein use badal sakti hai. Invisible text khaali first paint hai. Myntra product name brand font khatam hone se pehle padha jaana chahiye. Baad ka swap lines hila sakta hai. Fallback ko size mein kareeb rakho. Font load hote hue price ko mat chhupao. Bolte waqt fallback ko invisible text se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Price tab tak invisible rehti hai jab tak custom font slow phone pe download na ho. Shopper price ke bina faisla nahi kar sakta. Price ko fallback font mein turant dikhao. Myntra price kabhi khaali gap nahi honi chahiye. Main text fallback ke saath dikhata hoon. Custom font ka intezar nahi karta.

## 2. Bytes

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. In this lesson, it handles a product image shown early, and a checkout script kept off the home page. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Bytes
subtitle: Jaise Myntra lesson limit badi file ko kaise pakadti hai dikhaye
nodes: Image | Small | Big
captions: large | ok | script
pill: ok | focus
step: 1. Image | 400000 image large:image hai. | focus: 0
step: 2. Small | 80000 script ok:script hai. | focus: 1
step: 3. Big | 200000 script large:script hai. | focus: 2
:::

### 2.1 Limits

:::steps
title: Limits
subtitle: Jaise Myntra aur Limits
nodes: Image | Small | Big
captions: large | ok | script
pill: ok | focus
step: 1. Image | 400000 image large:image hai. | focus: 0
step: 2. Small | 80000 script ok:script hai. | focus: 1
step: 3. Big | 200000 script large:script hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki A byte budget kya hai. Byte budget us file ko flag karta hai jo chuni hui lesson limit se badi ho. Image limit aur script limit alag hain. Myntra ka sample large:image, ok:script, aur large:script print karta hai. Yeh numbers kisi company ka publish hua budget nahi. Yeh sirf check sikhate hain. Badi image ko chhoti file ya baad ka load chahiye. Bade script ko split ya removal chahiye. Bolte waqt image budget ko script budget se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Team 200000 ko Myntra ki official limit maan kar interview mein quote karti hai. Number sirf isliye hai taaki sample large ya ok print kar sake. Kaho asli files measure karoge. Lesson number ko company fact mat banao. Myntra answer yeh keh sakta hai ki hero chhota hona chahiye, bina unka budget banaye. File ki limits lesson hain. Main asli bytes measure karunga.

Yeh file plain Node hai. Lesson limits hain, kisi shop ka asli number nahi. Badi image aur bada script alag label dete hain. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js ByteBudget.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function budget(kind, bytes) {
  if (kind === "image" && bytes > 200000) return "large:image";
  if (kind === "script" && bytes > 150000) return "large:script";
  return "ok:" + kind;
}
console.log(budget("image", 400000));
console.log(budget("script", 80000));
console.log(budget("script", 200000));
```

**Expected output**

```output
large:image
ok:script
large:script
```

### 2.2 Split

:::steps
title: Split
subtitle: Jaise Myntra aur Split
nodes: Home | Checkout | Shared
captions: now | later | small
pill: ok | focus
step: 1. Home | Home ka script shuru mein aata hai. | focus: 0
step: 2. Checkout | Checkout ka script route pe aata hai. | focus: 1
step: 3. Shared | Shared shell chhota rehna chahiye. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition A route split hai. Route split page ka code tab download karta hai jab woh page khule, taaki home checkout na le jaaye. Myntra home page mein payment form ka script nahi hona chahiye. Shared bundle bhi dekho. Split madad nahi karta agar sab shared ho. Widget ko split ke baad load karo, pehle script ke andar nahi. Bolte waqt home ko checkout se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Har page payment library import karti hai, isliye split use hataati hi nahi. Import shared tha, isliye woh pehle download mein reh gaya. Payment library ko sirf checkout route pe import karo. Myntra home card form ke code ke bina khulna chahiye. Main route se split karta hoon. Shared code sirf woh hai jo har page ko chahiye.

## 3. Baad ka kaam

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. In this lesson, it handles a product image shown early, and a checkout script kept off the home page. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Baad ka kaam
subtitle: Jaise Myntra widget aur font ko pehli paint se kaise hatayein dikhaye
nodes: Product | Widget | Fail
captions: first | later | ok
pill: ok | focus
step: 1. Product | Product pehle dikhta hai. | focus: 0
step: 2. Widget | Widget baad mein load hota hai. | focus: 1
step: 3. Fail | Widget fail hone pe product rehta hai. | focus: 2
:::

### 3.1 Third party

:::steps
title: Third party
subtitle: Jaise Myntra aur Third party
nodes: Product | Widget | Fail
captions: first | later | ok
pill: ok | focus
step: 1. Product | Product pehle dikhta hai. | focus: 0
step: 2. Widget | Widget baad mein load hota hai. | focus: 1
step: 3. Fail | Widget fail hone pe product rehta hai. | focus: 2
:::

A third party woh idea hai jiska naam pehle lena chahiye. Third-party script woh code hai jo aapka nahi. Woh product ko nahi rokna chahiye, aur failure widget ke andar rehni chahiye. Myntra chat box product photo ke baad load ho sakta hai. Poocho widget kya bhejta hai. Tracker speed choice nahi, privacy choice bhi hai. Use first paint ke baad rakho, head mein nahi. Bolte waqt product ko widget se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Widget parse ke dauran throw karta hai aur product page khaali reh jaati hai. Script critical path pe tha. Use baad mein load karo aur failure catch karo taaki product rahe. Myntra dress page ek mare hue chat script ke baad bhi rehni chahiye. Third-party code product ke baad load hota hai aur page ko blank nahi kar sakta.

### 3.2 Measure

:::steps
title: Measure
subtitle: Jaise Myntra aur Measure
nodes: Trace | Phone | Guess
captions: real | slow | no
pill: ok | focus
step: 1. Trace | Asli trace bytes dikhati hai. | focus: 0
step: 2. Phone | Phone laptop se slow ho sakta hai. | focus: 1
step: 3. Guess | Guess ko metric mat kaho. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam A trace hai. Trace dikhati hai kaun si file ne asli device pe paint roka. Guess woh trace nahi hai. Myntra page ke liye main hero image aur pehla script trace karunga, score invent nahi karunga. Slow phone check karo, sirf fast laptop nahi. Public docs mein LCP jaisa target rehta hai. Company pe nakli number mat chipkao. Bolte waqt trace ko guess se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Jawab kehta hai shop ki sabse badi paint 1.2 seconds hai kyunki woh precise lagti hai. Number banaya hua tha. Kaho kya measure karoge aur kya first paint se hataoge. Myntra answer tab mazboot hai jab woh hero aur widget ka naam le. Main trace se measure karta hoon. Company timing invent nahi karta.

## 4. Kaise bolein

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. In this lesson, it handles a product image shown early, and a checkout script kept off the home page. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Kaise bolein
subtitle: Jaise Myntra hero budget aur split ko kaise bolein dikhaye
nodes: Hero | Budget | Split
captions: first | lesson | route
pill: ok | focus
step: 1. Hero | Hero pehle aata hai. | focus: 0
step: 2. Budget | Budget lesson limit hai. | focus: 1
step: 3. Split | Alag route alag script hai. | focus: 2
:::

### 4.1 Teen points

:::steps
title: Teen points
subtitle: Jaise Myntra aur Teen points
nodes: Hero | Budget | Split
captions: first | lesson | route
pill: ok | focus
step: 1. Hero | Hero pehle aata hai. | focus: 0
step: 2. Budget | Budget lesson limit hai. | focus: 1
step: 3. Split | Alag route alag script hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. Kaho first paint ko kya chahiye, kaho budget lesson hai, aur kaho kaun sa code apne route ka intezar karta hai. Myntra ki do files paint labels aur byte labels cover karti hain. Agar interviewer pooche aur kya rukta hai, to fallback font aur deferred widget ka zikr karo. Score invent karne se pehle ruk jao. Bolte waqt hero ko score se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Jawab tools ginata hai aur kabhi nahi kehta user ko pehle kya dikhna chahiye. Performance screen ki pehli cheez ke baare mein hai. Product image se shuru karo, phir bytes, phir split. Myntra shopper product ke liye aaya, widget ke liye nahi. Product pehle dikhta hai. Extra scripts aur widgets rukte hain.

### 4.2 Model

:::steps
title: Model
subtitle: Jaise Myntra aur Model
nodes: Labels | Trace | Comment
captions: check | real | node
pill: ok | focus
step: 1. Labels | Model labels print karta hai. | focus: 0
step: 2. Trace | Asli trace alag kaam hai. | focus: 1
step: 3. Comment | Comment plain Node kehta hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The model hai. Files hero aur byte size ko classify karti hain. Yeh browser trace nahi kholti. FirstPaint.js aur ByteBudget.js Myntra lesson hain. 200000 lesson cutoff hai taaki print large keh sake. Asli check mein aap built files aur phone trace dekhenge. Bolte waqt label ko trace se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. large:script ko Myntra ke production bundle ka naam bata diya jaata hai. Yeh lesson label hai. Rule kaho: bada shared script rukta hai, hero nahi. Myntra product page ki picture hai, quoted bundle size nahi. Prints paint aur bytes ke lesson labels hain, live trace nahi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The hero should show before a widget. | Blocking script paint rok sakta hai.
line: A fallback font shows the price now. | Invisible text khaali paint hoti hai.
line: The byte numbers are a lesson limit, not a company budget. | Image aur script ki limit alag hai.
line: Checkout code should not download on the home page. | Shared import split ko bekar kar sakta hai.
line: A third-party script loads after the product. | Widget fail hone pe page rehni chahiye.
line: I would measure with a trace. I do not invent a timing. | Phone aur laptop alag ho sakte hain.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Pehli cheez.** The hero woh idea hai jiska naam pehle lena chahiye. Hero woh main image ya block hai jo dekhne user aaya. Agar woh late ho, page khaali lagti hai chahe baaki files aa gayi hon. Myntra hero:late print karta hai jab product photo late ho. Blocking script hero ko delay kar sakta hai chahe image file chhoti ho. Ready ka matlab hai hero available hai aur script blocking nahi hai. Bolte waqt hero ko blocking script se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Bytes.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki A byte budget kya hai. Byte budget us file ko flag karta hai jo chuni hui lesson limit se badi ho. Image limit aur script limit alag hain. Myntra ka sample large:image, ok:script, aur large:script print karta hai. Yeh numbers kisi company ka publish hua budget nahi. Yeh sirf check sikhate hain. Badi image ko chhoti file ya baad ka load chahiye. Bade script ko split ya removal chahiye. Bolte waqt image budget ko script budget se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Baad ka kaam.** A third party woh idea hai jiska naam pehle lena chahiye. Third-party script woh code hai jo aapka nahi. Woh product ko nahi rokna chahiye, aur failure widget ke andar rehni chahiye. Myntra chat box product photo ke baad load ho sakta hai. Poocho widget kya bhejta hai. Tracker speed choice nahi, privacy choice bhi hai. Use first paint ke baad rakho, head mein nahi. Bolte waqt product ko widget se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. Kaho first paint ko kya chahiye, kaho budget lesson hai, aur kaho kaun sa code apne route ka intezar karta hai. Myntra ki do files paint labels aur byte labels cover karti hain. Agar interviewer pooche aur kya rukta hai, to fallback font aur deferred widget ka zikr karo. Score invent karne se pehle ruk jao. Bolte waqt hero ko score se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. Pehli paint ko kaun rokta hai?

:::answer
**Jawab:** Late hero pehli badi cheez ko rokta hai. Blocking script bhi paint ko rok sakta hai jab tak file na aa jaaye.

1. late hero hero:late hai.
2. blocking script script:blocking hai.
3. Dono ready hone pe ready hai.

**Edges:** Chhota text ready ho to bhi hero late reh sakta hai.
:::

2. Byte budget kya check karta hai?

:::answer
**Jawab:** Budget lesson limit se badi file ko large kehta hai. Image aur script alag limits hain kyunki dono ka kaam alag hai.

1. 400000 image large:image hai.
2. 80000 script ok:script hai.
3. 200000 script large:script hai.

**Edges:** Yeh numbers lesson hain, shop ka publish hua size nahi.
:::

3. Route split kyun karte hain?

:::answer
**Jawab:** Har route ka script shuru mein load karna home ko bhaari banata hai. Split se woh file tab aati hai jab route khule.

1. Home ko home ka script chahiye.
2. Checkout ka script baad mein aa sakta hai.
3. Shared shell chhota rehna chahiye.

**Edges:** Split ke baad bhi shared library badi ho sakti hai.
:::

4. Third party script ka risk kya hai?

:::answer
**Jawab:** Third party script aapka nahi hota aur paint ko rok sakta hai. Use baad mein load karo jab main kaam dikh chuka ho.

1. Product image pehle aani chahiye.
2. Widget baad mein aa sakta hai.
3. Agar widget fail ho to product rukna nahi chahiye.

**Edges:** Widget privacy data bhi bhej sakta hai.
:::

5. Font paint ko kaise rokta hai?

:::answer
**Jawab:** Agar text font ke intezar mein gayab rahe to user ko khaali jagah dikhti hai. Fallback font pehle dikhao.

1. Fallback turant text dikhata hai.
2. Custom font baad mein swap ho sakti hai.
3. Hero text ko invisible mat chhodo.

**Edges:** Swap se layout thoda hil sakta hai.
:::

6. Measure ka matlab kya hai?

:::answer
**Jawab:** Measure ka matlab hai asli trace dekhna. Lesson limit ek check hai, shop ka publish hua score nahi.

1. Pehle hero aur script ko alag dekho.
2. Phir trace se confirm karo.
3. Company ka number invent mat karo.

**Edges:** Ek laptop fast ho to bhi phone slow ho sakta hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Teen budget calls likho: badi image, chhota script, bada script. Labels large:image, ok:script, large:script hone chahiye. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Myntra ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Hero image late ho to screen kyun khaali rehti hai?
---
Seedha jawab yeh hai. Late hero pehli badi cheez ko rokta hai. Blocking script bhi paint ko rok sakta hai jab tak file na aa jaaye. late hero hero:late hai. Myntra jaisa chhota scene yeh point pakad leta hai. blocking script script:blocking hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Chhota text ready ho to bhi hero late reh sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Dono ready hone pe ready hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab hero product ho, use jaldi aur sahi size mein bhejo.
:::

:::qa
Badi image aur bade script ko alag kyun maante ho?
---
Seedha jawab yeh hai. Budget lesson limit se badi file ko large kehta hai. Image aur script alag limits hain kyunki dono ka kaam alag hai. 400000 image large:image hai. Myntra jaisa chhota scene yeh point pakad leta hai. 80000 script ok:script hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Yeh numbers lesson hain, shop ka publish hua size nahi. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. 200000 script large:script hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab file limit ke upar ho, use chhota karo ya baad mein load karo.
:::

:::qa
Checkout ka script home pe kyun nahi chahiye?
---
Seedha jawab yeh hai. Har route ka script shuru mein load karna home ko bhaari banata hai. Split se woh file tab aati hai jab route khule. Home ko home ka script chahiye. Myntra jaisa chhota scene yeh point pakad leta hai. Checkout ka script baad mein aa sakta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Split ke baad bhi shared library badi ho sakti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Shared shell chhota rehna chahiye. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab ek page ka code doosre page pe na chale, use split karo.
:::

:::qa
Chat widget ko head mein kyun nahi rakhte?
---
Seedha jawab yeh hai. Third party script aapka nahi hota aur paint ko rok sakta hai. Use baad mein load karo jab main kaam dikh chuka ho. Product image pehle aani chahiye. Myntra jaisa chhota scene yeh point pakad leta hai. Widget baad mein aa sakta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Widget privacy data bhi bhej sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Agar widget fail ho to product rukna nahi chahiye. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab widget zaroori na ho, use defer karo.
:::

:::qa
Invisible text kab tak theek nahi?
---
Seedha jawab yeh hai. Agar text font ke intezar mein gayab rahe to user ko khaali jagah dikhti hai. Fallback font pehle dikhao. Fallback turant text dikhata hai. Myntra jaisa chhota scene yeh point pakad leta hai. Custom font baad mein swap ho sakti hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Swap se layout thoda hil sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Hero text ko invisible mat chhodo. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab font late ho, fallback dikhao.
:::

:::qa
Andaza number ko metric kyun nahi kehte?
---
Seedha jawab yeh hai. Measure ka matlab hai asli trace dekhna. Lesson limit ek check hai, shop ka publish hua score nahi. Pehle hero aur script ko alag dekho. Myntra jaisa chhota scene yeh point pakad leta hai. Phir trace se confirm karo. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Ek laptop fast ho to bhi phone slow ho sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Company ka number invent mat karo. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab claim karo, trace ka tarika kaho, number na banao.
:::

