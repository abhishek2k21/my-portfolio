---
title: "The critical rendering path"
slug: critical-rendering-path
section: browser-a11y
code: js
description: "Critical rendering path pehli paint se pehle ka kaam hai. DOM aur CSS ke bina paint blocked ya rejected rehta hai. display-none render tree se bahar hai. Layout size nikaalta hai, paint pixels bharta hai. Critical CSS chhota hona chahiye."
tags: [crp, render-tree, layout, paint]
---

## Introduction

The critical rendering path woh idea hai jiska naam pehle lena chahiye. Critical rendering path woh kaam hai jo browser pehli paint se pehle khatam kare: HTML se DOM, CSS se CSSOM, render tree, layout, phir paint. Amazon product page paint tab print karti hai jab dono hon, CSS ke bina blocked, aur DOM ke bina rejected. display-none render tree se bahar rehta hai. Image tree mein reh sakti hai aur box ki size na ho to layout kuda sakti hai. Colour change aksar sirf paint hai. Width change layout dubara chalata hai. Company paint time invent mat karo. Bolte waqt layout ko paint se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Badi stylesheet aur blocking script path pe hain, isliye product title rukta hai. Pehli paint ko woh files chahiye thi jo title nahi thi. Critical CSS chhota rakho aur jo script ruk sake use defer karo. Amazon ko product title reviews widget ke intezar ke bina paint karna chahiye. Main pehli paint tak ka path chhota karta hoon. Extra files rukti hain.

## 1. Paint tak

### 1.1 Gate

The gate woh idea hai jiska naam pehle lena chahiye. Paint ko DOM aur CSS chahiye. CSS na ho to blocked hai. DOM na ho to rejected hai kyunki dikhane ko kuch nahi. Amazon paint, blocked, aur rejected print karta hai. Browser CSS ka intezar karta hai taaki tooti page paint karke phir jump na kare. Critical CSS us wait ka woh hissa hai jise aap chhota kar sakte ho. Bolte waqt blocked ko paint se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Page bina CSS paint hoti hai, phir asli rules aate hain aur har box kudta hai. Gate skip ho gaya. Pehli screen ke liye CSS render-blocking rakho, aur file chhoti rakho. Amazon title ko unstyled flash karke jump nahi karna chahiye. Main CSS ka intezar karta hoon, aur us CSS ko chhota rakhta hoon.

Yeh file plain Node hai. DOM aur CSS dono hon to paint hota hai. CSS ke bina blocked hai. DOM ke bina rejected hai. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js PaintGate.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function frame(css, dom) {
  if (!dom) return "rejected";
  if (!css) return "blocked";
  return "paint";
}
console.log(frame(true, true));
console.log(frame(false, true));
console.log(frame(true, false));
```

**Expected output**

```output
paint
blocked
rejected
```

### 1.2 Chhota path

Tools se pehle picture ka naam lo. Naam A shorter path hai. Jo files paint se pehle baithi hon unhe chhota karo. Jo pehli screen pe na ho use defer karo. Hero jaldi bhejo. Amazon product ko chhoti stylesheet aur deferred reviews script se paint kar sakta hai. Har file ko critical kehna path ko lamba karta hai, safe nahi. Hero ke liye ek preload kaafi hai. Bolte waqt critical CSS ko deferred script se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Reviews widget critical CSS aur blocking script mein hai. Pehli paint product ke neeche ke section ka intezar karti rahi. Us widget ko path se hatao. Amazon product title ko reviews ka intezar nahi karna chahiye. Path sirf woh hai jo pehli paint ko chahiye.

## 2. Render tree

### 2.1 Visible

Agar aap ek case dobara suna sako to samajh aa gaya hai ki The render tree kya hai. Render tree un nodes ko rakhta hai jo dikh sakein. display-none hat jaata hai. Khaali visible list empty hai. Amazon html>body>h1, empty, aur html>body>img print karta hai. visibility hidden tree mein rehta hai aur jagah leta hai. display none nahi. Accessibility tree alag tree hai. Yeh pixels ke baare mein hai. Bolte waqt render tree ko DOM se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Hidden banner visibility hidden use karta hai aur product ko neeche dhakelta rehta hai. Box ab bhi render tree mein tha. display none use karo jab box ko jagah nahi leni chahiye. Band Amazon promo ko product ke upar gap nahi chhodna chahiye. display none render tree se bahar hai. visibility hidden box rakhta hai.

Yeh file plain Node hai. display-none render tree se bahar hai. Sab hidden hon to empty hai. Image tree mein reh sakti hai. Comment compile-time idea batata hai, aur print runtime result hai, isliye dono ko milao.

```js RenderTree.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function render(nodes) {
  const visible = nodes.filter((node) => node !== "display-none");
  if (!visible.length) return "empty";
  return visible.join(">");
}
console.log(render(["html", "body", "display-none", "h1"]));
console.log(render(["display-none"]));
console.log(render(["html", "body", "img"]));
```

**Expected output**

```output
html>body>h1
empty
html>body>img
```

### 2.2 Image

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition An image box hai. Render tree ki image ko bhi box size chahiye. Bina uske file aane pe layout dubara chalta hai aur text hilta hai. Amazon price product photo load hote hue sthir rehni chahiye. Late hero ka matlab ho sakta hai paint ho chuka hai aur photo ab bhi gayab hai. Ratio box mein do, download ke baad nahi. Bolte waqt box ko file se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Photo aate hi buy button neeche sarak jaata hai. Layout ko height nahi pata thi. Aspect ratio reserve karo. Amazon checkout ko isliye nahi kudna chahiye ki photo ki size nahi thi. Main image box reserve karta hoon taaki layout dubara na chale.

## 3. Layout aur paint

### 3.1 Do phases

Layout and paint woh idea hai jiska naam pehle lena chahiye. Layout boxes nikaalta hai. Paint unhe bharta hai. Width badalne pe layout chalta hai. Colour badalne pe aksar nahi. Amazon badge ka colour badal sakta hai bina product title ko hilaye. Loop mein layout padhna, jaise scroll pe offsetWidth, extra layout karwata hai. Motion ke liye transform prefer karo taaki boxes sthir rahein. Bolte waqt layout ko paint se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Scroll handler box ki size padh kar wapas likhta hai, isliye page haklata hai. Har scroll pe layout force ho gaya. Ek baar padho, ya transform se animate karo. Amazon gallery scroll ko har tick pe har card nahi napna chahiye. Main scroll pe layout se bachta hoon. Colour dubara paint ho sakta hai. Size har frame nahi badalni chahiye.

### 3.2 Measure

Tools se pehle picture ka naam lo. Naam A trace hai. Trace dikhati hai aap HTML, CSS, layout, ya hero ka intezar kar rahe the. Guessed millisecond trace nahi hai. Amazon page ke liye main stylesheet aur hero trace karunga, paint time invent nahi karunga. Public docs path batate hain. Woh is shop ko private number nahi dete. Blocked versus paint kaho, phir kaho path se kya hataoge. Bolte waqt trace ko guess se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Jawab kehta hai product 90 milliseconds mein paint hota hai. Woh number yahan measure nahi hua. Gate ka naam lo: DOM, CSS, tree, layout, paint. Amazon explanation blocked versus paint ki tarah saaf hai. Main phase ka naam leta hoon. Paint time invent nahi karta.

## 4. Kaise bolein

### 4.1 Teen points

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. Gate kaho, kaho render tree se kya bahar jaata hai, aur layout versus paint kaho. Amazon ki do files gate aur visible path dikhati hain. Agar woh jump poochein to reserved image box ka zikr karo. Millisecond quote mat karo. Bolte waqt path ko number se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Jawab tool ka naam leta hai aur kabhi nahi kehta CSS paint kyun rokta hai. Reason unstyled jump hai. Kaho CSS tak blocked, phir chhoti critical file. Amazon answer ko yeh kehna chahiye ki product title CSS ka intezar karti hai. Paint CSS ka intezar karti hai. Main us CSS ko chhota rakhta hoon. Layout paint jaisa nahi hai.

### 4.2 Model

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition The model hai. Files paint ya blocked print karti hain, aur kaun se nodes visible rehte hain. Yeh pixels layout nahi karti. PaintGate.js aur RenderTree.js Amazon lesson hain. html>body>h1 lesson path hai, asli DOM dump nahi. Browser mein yahi rules pehli paint decide karte hain. Bolte waqt label ko pixel se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. blocked ko Amazon ka production paint status bata diya jaata hai. Yeh lesson label hai. Gate kaho. Unka trace invent mat karo. Amazon us product page ki picture hai jo chhoti CSS file ke baad paint ho. Prints rendering path ke lesson labels hain, live trace nahi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The critical path is HTML, CSS, the render tree, layout, then paint. | CSS ke bina paint blocked rehti hai.
line: display none leaves the render tree. visibility hidden keeps the box. | Dono chhupane ke tareeke alag hain.
line: Layout finds size. Paint fills pixels. | Width badalne pe layout dubara hota hai.
line: I keep critical CSS small and I defer extra scripts. | Har file critical nahi hoti.
line: An image needs a box size or the text jumps. | Late hero ka matlab paint ho chuka ho sakta hai.
line: I name the phase. I do not invent a paint time. | Guessed millisecond trace nahi hoti.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Paint tak.** The gate woh idea hai jiska naam pehle lena chahiye. Paint ko DOM aur CSS chahiye. CSS na ho to blocked hai. DOM na ho to rejected hai kyunki dikhane ko kuch nahi. Amazon paint, blocked, aur rejected print karta hai. Browser CSS ka intezar karta hai taaki tooti page paint karke phir jump na kare. Critical CSS us wait ka woh hissa hai jise aap chhota kar sakte ho. Bolte waqt blocked ko paint se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Render tree.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki The render tree kya hai. Render tree un nodes ko rakhta hai jo dikh sakein. display-none hat jaata hai. Khaali visible list empty hai. Amazon html>body>h1, empty, aur html>body>img print karta hai. visibility hidden tree mein rehta hai aur jagah leta hai. display none nahi. Accessibility tree alag tree hai. Yeh pixels ke baare mein hai. Bolte waqt render tree ko DOM se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Layout aur paint.** Layout and paint woh idea hai jiska naam pehle lena chahiye. Layout boxes nikaalta hai. Paint unhe bharta hai. Width badalne pe layout chalta hai. Colour badalne pe aksar nahi. Amazon badge ka colour badal sakta hai bina product title ko hilaye. Loop mein layout padhna, jaise scroll pe offsetWidth, extra layout karwata hai. Motion ke liye transform prefer karo taaki boxes sthir rahein. Bolte waqt layout ko paint se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Kaise bolein.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three points kya hai. Gate kaho, kaho render tree se kya bahar jaata hai, aur layout versus paint kaho. Amazon ki do files gate aur visible path dikhati hain. Agar woh jump poochein to reserved image box ka zikr karo. Millisecond quote mat karo. Bolte waqt path ko number se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **5. Edge.** Extra CSS is path ko lamba karti hai.

## Practice Questions

1. Critical rendering path kya hai?

:::answer
**Jawab:** Critical rendering path woh kaam hai jo pehli paint se pehle hota hai: HTML, CSS, render tree, layout, phir paint.

1. DOM aur CSS mil kar paint hote hain.
2. CSS ke bina blocked hai.
3. DOM ke bina rejected hai.

**Edges:** Extra CSS is path ko lamba karti hai.
:::

2. Render tree DOM se kaise alag hai?

:::answer
**Jawab:** Render tree woh nodes hain jo dikhte hain. display-none DOM mein reh kar bhi tree se bahar hai.

1. html>body>h1 visible path hai.
2. Sirf display-none empty hai.
3. img tree mein reh sakta hai.

**Edges:** visibility hidden jagah rokta hai, display none nahi.
:::

3. Layout aur paint mein farak kya hai?

:::answer
**Jawab:** Layout boxes ka size aur jagah nikaalta hai. Paint un boxes ko pixels mein bharta hai. Size badle to layout dubara chalta hai.

1. Pehle tree, phir layout, phir paint.
2. Colour badalne se aksar sirf paint hota hai.
3. Width badalne se layout hota hai.

**Edges:** Har scroll pe layout karna mehnga hai.
:::

4. Render-blocking CSS kyun hai?

:::answer
**Jawab:** Bina CSS ke paint galat dikhega aur phir jump karega. Isliye CSS aane tak result blocked rehta hai.

1. frame false css blocked hai.
2. Critical CSS chhota hona chahiye.
3. Neeche ke page ka CSS baad mein aa sakta hai.

**Edges:** Bahut badi CSS file pehli paint ko rokhti hai.
:::

5. Image render tree mein kya karti hai?

:::answer
**Jawab:** Image tree mein ho sakti hai. Agar box ki height pehle na ho to file aate hi layout dubara chalta hai aur text kudta hai.

1. html>body>img image ko tree mein rakhta hai.
2. Ratio pehle se jagah rokta hai.
3. Jump buy button ko hila sakta hai.

**Edges:** Hero image late ho to paint hota hai par photo nahi.
:::

6. Path chhota kaise karte hain?

:::answer
**Jawab:** Critical CSS chhota rakho, blocking script hatao, aur hero ko jaldi do. Jo pehli screen pe nahi woh baad mein aaye.

1. CSS blocked se paint tak ka farak yahi hai.
2. Defer script parse khula rakhta hai.
3. Ek hero preload kaafi hai.

**Edges:** Sab kuch critical kehna path ko lamba karta hai.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. CSS true aur false, aur DOM missing, teeno frames ke labels print karo. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Amazon ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
Paint se pehle kaun si files zaroori hain?
---
Seedha jawab yeh hai. Critical rendering path woh kaam hai jo pehli paint se pehle hota hai: HTML, CSS, render tree, layout, phir paint. DOM aur CSS mil kar paint hote hain. Amazon jaisa chhota scene yeh point pakad leta hai. CSS ke bina blocked hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Extra CSS is path ko lamba karti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. DOM ke bina rejected hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab pehli paint late ho, is path ki files dekho.
:::

:::qa
display none node paint kyun nahi hota?
---
Seedha jawab yeh hai. Render tree woh nodes hain jo dikhte hain. display-none DOM mein reh kar bhi tree se bahar hai. html>body>h1 visible path hai. Amazon jaisa chhota scene yeh point pakad leta hai. Sirf display-none empty hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. visibility hidden jagah rokta hai, display none nahi. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. img tree mein reh sakta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab node chhupana ho, jaano woh space chodta hai ya nahi.
:::

:::qa
Size badalne pe kya dubara hota hai?
---
Seedha jawab yeh hai. Layout boxes ka size aur jagah nikaalta hai. Paint un boxes ko pixels mein bharta hai. Size badle to layout dubara chalta hai. Pehle tree, phir layout, phir paint. Amazon jaisa chhota scene yeh point pakad leta hai. Colour badalne se aksar sirf paint hota hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Har scroll pe layout karna mehnga hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Width badalne se layout hota hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab animation ho, layout se bacho aur transform socho.
:::

:::qa
Browser bina CSS paint kyun rokta hai?
---
Seedha jawab yeh hai. Bina CSS ke paint galat dikhega aur phir jump karega. Isliye CSS aane tak result blocked rehta hai. frame false css blocked hai. Amazon jaisa chhota scene yeh point pakad leta hai. Critical CSS chhota hona chahiye. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Bahut badi CSS file pehli paint ko rokhti hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Neeche ke page ka CSS baad mein aa sakta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab first screen ke rules alag hon, unhe jaldi bhejo.
:::

:::qa
Bina size ki image layout ko kaise hilati hai?
---
Seedha jawab yeh hai. Image tree mein ho sakti hai. Agar box ki height pehle na ho to file aate hi layout dubara chalta hai aur text kudta hai. html>body>img image ko tree mein rakhta hai. Amazon jaisa chhota scene yeh point pakad leta hai. Ratio pehle se jagah rokta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Hero image late ho to paint hota hai par photo nahi. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Jump buy button ko hila sakta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab product photo ho, size pehle do.
:::

:::qa
Pehli paint ke liye kaun si file hataate ho?
---
Seedha jawab yeh hai. Critical CSS chhota rakho, blocking script hatao, aur hero ko jaldi do. Jo pehli screen pe nahi woh baad mein aaye. CSS blocked se paint tak ka farak yahi hai. Amazon jaisa chhota scene yeh point pakad leta hai. Defer script parse khula rakhta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Sab kuch critical kehna path ko lamba karta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Ek hero preload kaafi hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab file pehli paint pe na dikhe, use path se hatao.
:::

