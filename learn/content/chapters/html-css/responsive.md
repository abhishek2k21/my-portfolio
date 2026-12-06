---
title: "Responsive pages"
slug: responsive
section: html-css
code: none
description: "Viewport, media queries, relative units, aur mobile-first layout."
tags: [css, responsive, viewport, media-query]
---

## Introduction

Responsive ka matlab hai layout screen ke hisaab se badle, user ko zoom chhodne ke bina. Mobile browser default mein purani sites ko lagbhag 980 pixels chauda maan kar chhota dikhata hai. Viewport meta use rokta hai aur width ko device ki width bataata hai. Uske baad CSS media queries bolti hain kab ek column ko do columns banana hai. Chhoti screen pe kaam karne wala layout pehle likho. Badi screen usme jodti hai.

Units bhi responsive hain. `px` fixed hai. `rem` root font size ka multiple hai, isliye user apna font badhaye to spacing bhi badh sakti hai. `em` current element ke font ka multiple hai. Percent containing block ke hisaab se hai. Image ko `max-width: 100%` aur `height: auto` dena sabse sasta fluid fix hai. Zoom band karna, `user-scalable=no`, accessibility ko todta hai. Use mat likho.

## 1. Viewport

:::company
name: Uber
url: https://www.uber.com
hi: Uber jaisa ride card chhoti screen pe ek column aur badi screen pe do columns ho sakta hai. Yeh Uber ka private screen nahi hai, sirf seekhne ka example hai.
en: A ride card like Uber can be one column on a small screen and two columns on a large one. This is a teaching example, not a private screen from Uber.
:::

:::steps
title: Viewport
subtitle: Jaise Uber ek phone ki width dikhaye
nodes: Meta | Width | Scale
captions: head | device | 1
pill: ok | focus
step: 1. In the head | Viewport meta head mein hota hai. | focus: 0
step: 2. Match the device | width=device-width layout width ko screen se milata hai. | focus: 1
step: 3. Start at scale 1 | initial-scale=1 zoom ko 100 percent se shuru karta hai. | focus: 2
:::

### 1.1 device-width

:::steps
title: device-width
subtitle: Jaise Uber aur device-width
nodes: Meta | Width | Scale
captions: head | device | 1
pill: ok | focus
step: 1. In the head | Viewport meta head mein hota hai. | focus: 0
step: 2. Match the device | width=device-width layout width ko screen se milata hai. | focus: 1
step: 3. Start at scale 1 | initial-scale=1 zoom ko 100 percent se shuru karta hai. | focus: 2
:::

`<meta name="viewport" content="width=device-width, initial-scale=1">` head mein likha jata hai. Bina iske mobile browser layout viewport ko lagbhag 980px rakhta hai aur page ko chhota karke fit karta hai. Text padhne layak nahi rehta. device-width layout width ko device ke CSS pixels se milata hai. initial-scale 1 shuruati zoom hai. Yeh do values almost har page pe chahiye. Inhe body mein mat daalo. Meta head ka element hai, void element, jaisa pehle chapter mein tha.

CSS pixels aur device ke physical pixels alag ho sakte hain. Ek phone ki screen 1170 physical pixels ho sakti hai aur CSS width 390. Aap CSS pixels mein sochte ho. Media queries bhi CSS pixels ya rem use karti hain. Physical pixels ke peeche mat bhago. `initial-scale` ko 0.5 karke sab chhota mat karo. User khud pinch zoom karega agar aap use rokoge nahi. `maximum-scale=1` aur `user-scalable=no` zoom rokte hain. Low vision user ke liye yeh page ko tod deta hai. Unhe mat likho.

Viewport meta mobile browser ko device ki width deta hai. Bina iske woh page ko 980px maan kar zoom out kar deta hai. Yeh file run nahi hoti.

```html RideCard.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ride card</title>
  <link rel="stylesheet" href="RideCard.css">
</head>
<body>
  <article class="stack">
    <h1>Ride card</h1>
    <img src="map.png" alt="A simple map sketch of a short ride">
    <p>Teaching card, not a live trip.</p>
  </article>
</body>
</html>
```

### 1.2 Zoom rehna chahiye

:::steps
title: Zoom rehna chahiye
subtitle: Jaise Uber aur Zoom rehna chahiye
nodes: Pinch | Rem | No lock
captions: user | font | do not block
pill: ok | focus
step: 1. Pinch zoom | User pinch se zoom kar sake. | focus: 0
step: 2. Font settings | rem user ke root font ko follow kar sakta hai. | focus: 1
step: 3. Do not lock | maximum-scale 1 zoom ko lock kar deta hai. | focus: 2
:::

Zoom accessibility feature hai, extra nahi. Kai log page ko 200 percent tak badhate hain. Agar aap maximum-scale lock karte ho, woh text nahi badhta. Layout ko is tarah likho ki 200 percent pe horizontal scroll na aaye, jitna ho sake. Woh WCAG ka reflow idea hai: 320 CSS pixels ki width pe content ek column mein padh sake. Aapko number yaad rakhne ki zarurat nahi har baar. Chhoti screen pe ek column, badi pe zyada, yeh us idea ki practical shakal hai.

Browser ka text size setting root font ko badal sakta hai. Agar aap `html { font-size: 16px; }` likhte ho, aap us setting ko override kar sakte ho. Better yeh hai ki root font ko chhedo hi mat, ya `font-size: 100%` rakho. Phir `1rem` user ke default ke barabar rehta hai, aksar 16px jab user ne kuch na badla ho. Spacing ko bhi rem mein likhne se zoom aur font setting dono ke saath layout saans leta hai. Sirf font rem aur margin px rakhoge to text badhega aur boxes nahi. Woh tight ho jata hai.

## 2. Media queries

:::company
name: Uber
url: https://www.uber.com
hi: Uber jaisa ride card chhoti screen pe ek column aur badi screen pe do columns ho sakta hai. Yeh Uber ka private screen nahi hai, sirf seekhne ka example hai.
en: A ride card like Uber can be one column on a small screen and two columns on a large one. This is a teaching example, not a private screen from Uber.
:::

:::steps
title: Media queries
subtitle: Jaise Uber ek breakpoint dikhaye
nodes: Base | Query | Add
captions: small | 40rem | columns
pill: ok | focus
step: 1. Small first | Base CSS chhoti screen ke liye hai. | focus: 0
step: 2. The query | min-width tab match karta hai jab viewport itna ya bada ho. | focus: 1
step: 3. Add columns | Query ke andar columns jodte ho, base ko replace karke nahi. | focus: 2
:::

### 2.1 min-width

:::steps
title: min-width
subtitle: Jaise Uber aur min-width
nodes: Base | Query | Add
captions: small | 40rem | columns
pill: ok | focus
step: 1. Small first | Base CSS chhoti screen ke liye hai. | focus: 0
step: 2. The query | min-width tab match karta hai jab viewport itna ya bada ho. | focus: 1
step: 3. Add columns | Query ke andar columns jodte ho, base ko replace karke nahi. | focus: 2
:::

Media query ek condition hai. `@media (min-width: 40rem)` tab sach hai jab viewport 40rem ya usse chauda ho. 40rem root font ka 40 guna hai. Root 16px ho to yeh lagbhag 640px hai. Root badhe to breakpoint bhi badhta hai, jo achhi baat hai. Is pattern ko mobile-first kehte hain. Base rules ke bina query ke chhoti screen ke liye hain: ek column, gap 12px. Query ke andar sirf woh badlav hai jo badi screen jodti hai: do columns. Chhoti screen ko query ke andar chhupao mat.

`max-width` ulta pattern hai, desktop-first. Aap badi screen likhte ho aur chhoti screen mein undo karte ho. Woh chal sakta hai, lekin undo lamba ho jata hai. min-width additions chhote rehte hain. Queries ko source order mein rakho, chhote breakpoint se bade ki taraf, taaki baad wali query pehle wali ko same specificity pe hara sake. Specificity query se nahi badalti. Query ke andar ka `.stack` bahar wale `.stack` jitna hi hai. Jo baad mein hai, woh jeetta hai jab dono match karein.

### 2.2 Kitne breakpoints

:::steps
title: Kitne breakpoints
subtitle: Jaise Uber aur Kitne breakpoints
nodes: Content | One | More
captions: when it breaks | 40rem | only if needed
pill: ok | focus
step: 1. Watch the content | Breakpoint tab jab content tut-e, device ke naam pe nahi. | focus: 0
step: 2. Start with one | Ek query aksar kaafi hoti hai. | focus: 1
step: 3. Add only if needed | Doosri query tab jab teesra layout sach mein alag ho. | focus: 2
:::

Breakpoint device ka naam nahi hai. 'iPhone' likhna galat target hai, kyunki agli phone ki width badal jayegi. Content ko dekho. Jab ek column mein line bahut lambi ho jaye, tab do columns ka breakpoint aata hai. Jab do columns tight ho jayein, tab teesra. Sample ek hi query rakhti hai, 40rem. Ride card ke liye yeh kaafi hai. Dashboard ke liye do ho sakte hain. Har component ka apna breakpoint ho sakta hai. Page ka ek global 768px sab kuch pe mat thopo.

`prefers-reduced-motion` bhi ek media query hai, lekin width ki nahi. Woh user ki setting hai. Accessibility chapter use cover karega. Width queries layout ke liye hain. Print query `@media print` bhi hoti hai, jisme background hata kar text rakha jata hai. Shuruat mein screen min-width kaafi hai. Browser ko resize karke query ko sach aur jhooth dono dekho. Devtools ka device toolbar width badalta hai. Asli phone pe ek baar kholna behtar hai, kyunki toolbar touch aur font ko poora nahi dikhata.

Chhoti screen pe ek column hai. 40rem ke baad do columns. Image max-width 100 percent se apne parent mein rehti hai.

```css RideCard.css
.stack {
  display: grid;
  gap: 12px;
}
img {
  max-width: 100%;
  height: auto;
}
@media (min-width: 40rem) {
  .stack {
    grid-template-columns: 1fr 1fr;
  }
}
```

## 3. Relative units

:::company
name: Uber
url: https://www.uber.com
hi: Uber jaisa ride card chhoti screen pe ek column aur badi screen pe do columns ho sakta hai. Yeh Uber ka private screen nahi hai, sirf seekhne ka example hai.
en: A ride card like Uber can be one column on a small screen and two columns on a large one. This is a teaching example, not a private screen from Uber.
:::

:::steps
title: Relative units
subtitle: Jaise Uber ek rem gap dikhaye
nodes: rem | em | px
captions: root | local | fixed
pill: ok | focus
step: 1. Root | rem html ke font size se multiply hota hai. | focus: 0
step: 2. Local | em current element ke font se multiply hota hai. | focus: 1
step: 3. Fixed | px zoom ke saath badhta hai lekin root font setting se nahi. | focus: 2
:::

### 3.1 rem aur em

:::steps
title: rem aur em
subtitle: Jaise Uber aur rem aur em
nodes: rem | em | px
captions: root | local | fixed
pill: ok | focus
step: 1. Root | rem html ke font size se multiply hota hai. | focus: 0
step: 2. Local | em current element ke font se multiply hota hai. | focus: 1
step: 3. Fixed | px zoom ke saath badhta hai lekin root font setting se nahi. | focus: 2
:::

`rem` root em hai. `1.25rem` root font ka 1.25 guna hai. Heading aur paragraph ke font-size, aur section ka gap, rem mein likhne se ek scale banta hai. `em` current font se multiply hota hai. Button ke andar padding `0.5em` button ke apne font ke saath badhti hai. Nested em mushkil ho jata hai: parent 1.2em aur child 1.2em milkar 1.44 ban jate hain. Isliye spacing jo page scale se judi ho rem mein rakho. Jo isi component ke font se judi ho em mein rakho.

`px` tab theek hai jab cheez sach mein fixed ho, jaise 1px hairline border. Layout ki width px mein lock karna responsive ko todta hai. `vw` viewport width ka 1 percent hai. `100vw` kabhi scrollbar ki wajah se horizontal scroll banata hai, isliye poori page width ke liye `100%` better hai. `ch` zero character ki width hai, jo line length ke liye useful hai, jaise `max-width: 65ch` paragraph ko padhne layak rakhta hai. Sample gap px mein hai taaki pehla example seedha ho. Apne assignment mein use rem kar dena.

### 3.2 Fluid images

:::steps
title: Fluid images
subtitle: Jaise Uber aur Fluid images
nodes: img | max-width | height
captions: replaced | 100% | auto
pill: ok | focus
step: 1. The image | img apni file ke size se badi dikh sakti hai. | focus: 0
step: 2. Cap the width | max-width 100 percent use parent ke andar rakhta hai. | focus: 1
step: 3. Keep the ratio | height auto ratio ko nahi todta. | focus: 2
:::

Image replaced element hai. Bina CSS ke woh apni intrinsic width pe dikhti hai, jo parent se badi ho sakti hai aur page ko horizontal scroll de sakti hai. `max-width: 100%` use parent ke content box se badi nahi hone deti. `height: auto` height ko width ke saath ratio mein rakhta hai. Sirf height 100% likhoge to ratio toot sakta hai. Sample yahi karta hai. Width aur height attributes HTML mein intrinsic ratio batate hain, taaki image load se pehle jagah reserve ho aur page jump na kare. CSS unhe fluid banati hai.

`srcset` aur `sizes` alag file sizes dete hain, taaki phone chhoti file download kare. Yeh performance ka agla step hai. Abhi ek src aur max-width kaafi hai. Background-image CSS se fluid kam predictable hai, kyunki woh content nahi hai aur alt nahi leta. Information wali image img hi honi chahiye. Decorative background ho sakti hai. Responsive is point pe HTML aur CSS milte hain: viewport meta HTML hai, columns CSS hain, image dono.

## 4. Mobile first

:::company
name: Uber
url: https://www.uber.com
hi: Uber jaisa ride card chhoti screen pe ek column aur badi screen pe do columns ho sakta hai. Yeh Uber ka private screen nahi hai, sirf seekhne ka example hai.
en: A ride card like Uber can be one column on a small screen and two columns on a large one. This is a teaching example, not a private screen from Uber.
:::

:::steps
title: Mobile first
subtitle: Jaise Uber ek column se do dikhaye
nodes: One column | Readable | Then more
captions: default | line length | query
pill: ok | focus
step: 1. One column | Default ek column hai. | focus: 0
step: 2. Keep lines readable | Lambi line se pehle breakpoint. | focus: 1
step: 3. Then more | Query sirf extra columns jodti hai. | focus: 2
:::

### 4.1 Base chhoti screen

:::steps
title: Base chhoti screen
subtitle: Jaise Uber aur Base chhoti screen
nodes: One column | Readable | Then more
captions: default | line length | query
pill: ok | focus
step: 1. One column | Default ek column hai. | focus: 0
step: 2. Keep lines readable | Lambi line se pehle breakpoint. | focus: 1
step: 3. Then more | Query sirf extra columns jodti hai. | focus: 2
:::

Mobile-first likhne ka matlab phone ko baad mein fix karna nahi hai. Matlab pehle woh CSS likhna jo bina query ke theek dikhe. Ek column, font jo padh sake, buttons jo ungli se dab sake. Phir min-width query mein space use karo jo badi screen deti hai. Agar aap desktop pe design karke max-width se phone banate ho, to aap aksar cheezein chhupate ho. Chhupana `display: none` se content ko accessibility tree se hata sakta hai. Mobile-first mein aap jodte ho, hataate nahi.

Test karte waqt 320 CSS pixels se shuru karo, phir 768, phir 1200. Yeh teen widths zyadatar bugs dikha deti hain. Horizontal scroll dhundho. Agar hai, to koi fixed px width, koi 100vw, ya koi image bina max-width ke hai. Text overlap dhundho. Agar hai, to height lock hai. Height ko content pe chhodo jab tak animation na maange. Sample article grid hai. Chhoti screen pe rows stack hoti hain. 40rem ke baad do columns. h1 aur image alag cells ban sakte hain. Yeh layout hai, zoom lock nahi.

### 4.2 auto-fit bina query

:::steps
title: auto-fit bina query
subtitle: Jaise Uber aur auto-fit bina query
nodes: minmax | auto-fit | Query still
captions: 12rem | drop empty | when layout changes
pill: ok | focus
step: 1. A minimum | minmax 12rem se track chhota nahi hota. | focus: 0
step: 2. Drop empty | auto-fit khali tracks hata kar items ko failata hai. | focus: 1
step: 3. Query still exists | Query tab chahiye jab layout ka dhang badle, sirf column count nahi. | focus: 2
:::

`repeat(auto-fit, minmax(12rem, 1fr))` jitni columns fit hon utni bana deta hai. Har column kam se kam 12rem chahta hai aur bachi jagah 1fr se leta hai. Container 30rem ho to ek ya do columns, 70rem ho to zyada. auto-fit khali tracks ko collapse kar deta hai. auto-fill unhe rakhta hai. Yeh pattern media query ke bina column count badalta hai. Yeh tab sahi hai jab har item same tarah ka ho, jaise cards. Yeh tab galat hai jab badi screen pe sidebar aur chhoti pe stack chahiye. Woh dhang ka badlav query maangta hai.

Sample jaan boojh kar query use karti hai, taaki aap `@media` padh sako. auto-fit ko assignment mein try kar sakte ho. Dono tools ek page pe reh sakte hain: page regions query se, card grid auto-fit se. Responsive ka goal device list cover karna nahi hai. Goal yeh hai ki content kisi bhi width pe padha ja sake, zoom ke saath, bina horizontal scroll ke. Viewport, ek min-width query, rem, aur fluid image yeh goal shuru kar dete hain.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The viewport meta sets the width to the device width. | Viewport meta device width set karta hai.
line: Do not turn zoom off. | Zoom band mat karo.
line: Write the small screen first, then min-width. | Pehle chhoti screen, phir min-width.
line: A rem follows the root font size. | rem root font ke saath badhta hai.
line: A fluid image uses max-width 100 percent and height auto. | Fluid image max-width 100 aur height auto.
line: Add a breakpoint when the content breaks. | Breakpoint tab jab content tute.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Viewport.** `<meta name="viewport" content="width=device-width, initial-scale=1">` head mein likha jata hai. Bina iske mobile browser layout viewport ko lagbhag 980px rakhta hai aur page ko chhota karke fit karta hai. Text padhne layak nahi rehta. device-width layout width ko device ke CSS pixels se milata hai. initial-scale 1 shuruati zoom hai. Yeh do values almost har page pe chahiye. Inhe body mein mat daalo. Meta head ka element hai, void element, jaisa pehle chapter mein tha.
- **2. Media queries.** Media query ek condition hai. `@media (min-width: 40rem)` tab sach hai jab viewport 40rem ya usse chauda ho. 40rem root font ka 40 guna hai. Root 16px ho to yeh lagbhag 640px hai. Root badhe to breakpoint bhi badhta hai, jo achhi baat hai. Is pattern ko mobile-first kehte hain. Base rules ke bina query ke chhoti screen ke liye hain: ek column, gap 12px. Query ke andar sirf woh badlav hai jo badi screen jodti hai: do columns. Chhoti screen ko query ke andar chhupao mat.
- **3. Relative units.** `rem` root em hai. `1.25rem` root font ka 1.25 guna hai. Heading aur paragraph ke font-size, aur section ka gap, rem mein likhne se ek scale banta hai. `em` current font se multiply hota hai. Button ke andar padding `0.5em` button ke apne font ke saath badhti hai. Nested em mushkil ho jata hai: parent 1.2em aur child 1.2em milkar 1.44 ban jate hain. Isliye spacing jo page scale se judi ho rem mein rakho. Jo isi component ke font se judi ho em mein rakho.
- **4. Mobile first.** Mobile-first likhne ka matlab phone ko baad mein fix karna nahi hai. Matlab pehle woh CSS likhna jo bina query ke theek dikhe. Ek column, font jo padh sake, buttons jo ungli se dab sake. Phir min-width query mein space use karo jo badi screen deti hai. Agar aap desktop pe design karke max-width se phone banate ho, to aap aksar cheezein chhupate ho. Chhupana `display: none` se content ko accessibility tree se hata sakta hai. Mobile-first mein aap jodte ho, hataate nahi.

## Practice Questions

1. Viewport meta kya theek karta hai?

:::answer
**Jawab:** Yeh mobile browser ko 980px layout viewport ki jagah device width use karne ko kehta hai.

1. Ise head mein likho.
2. width=device-width aur initial-scale=1 kaafi hain.
3. CSS pixels physical pixels nahi hain.

**Edges:** user-scalable=no zoom rokta hai. Use mat likho.
:::

2. min-width query mobile-first kyun hai?

:::answer
**Jawab:** Base CSS chhoti screen hai. Query badi screen pe sirf jodti hai.

1. 40rem root font ka 40 guna hai.
2. Specificity query se nahi badalti.
3. Baad wali query same weight pe jeet-ti hai.

**Edges:** max-width desktop-first hai aur undo lamba karta hai.
:::

3. rem aur em mein farak kya hai?

:::answer
**Jawab:** rem root font se multiply hota hai. em current element ke font se.

1. Nested em compound ho jata hai.
2. Page spacing rem mein rakho.
3. html font-size 16px user setting ko override kar sakta hai.

**Edges:** 1px border theek hai. Layout width px mein lock nahi.
:::

4. Image ko fluid kaise rakte ho?

:::answer
**Jawab:** max-width 100 percent aur height auto.

1. Bina iske intrinsic width scroll de sakti hai.
2. HTML width aur height ratio reserve karte hain.
3. Information wali image img ho, background nahi.

**Edges:** Sirf height 100 percent ratio tod sakti hai.
:::

5. auto-fit query ki jagah kab chalega?

:::answer
**Jawab:** Jab items same tarah ke hon aur sirf column count badle.

1. minmax minimum set karta hai.
2. auto-fit khali tracks hataata hai.
3. Sidebar versus stack ke liye query chahiye.

**Edges:** auto-fill khali tracks rakhta hai.
:::

6. Horizontal scroll ka pehla suspect kya hai?

:::answer
**Jawab:** Fixed px width, 100vw, ya image bina max-width ke.

1. 320, 768, aur 1200 pe check karo.
2. Height lock overlap kar sakta hai.
3. Zoom 200 percent bhi try karo.

**Edges:** display none se content chhupana tree se hata sakta hai.
:::

## Assignment

RideCard.html mein viewport meta lagao, width device-width aur initial-scale 1, bina maximum-scale ke. Ek article.stack mein heading, image, aur paragraph rakho. CSS mein base grid ek column aur gap 0.75rem rakho. min-width 40rem pe do columns karo. Image pe max-width 100 percent aur height auto do. Browser ko 320px aur 800px pe dekho. Phir page zoom 200 percent karke horizontal scroll dhundho. Assignment note mein likho ki breakpoint rem mein kyun hai aur user-scalable no kyun nahi likha.

## Q&A

:::qa
Viewport meta ke bina phone page ko kaise dikhata hai?
---
Woh layout viewport ko lagbhag 980px maan kar page ko chhota kar deta hai. Text chhota ho jata hai. width=device-width layout ko device ke CSS pixels se milata hai.

initial-scale 1 shuruati zoom hai. maximum-scale ya user-scalable no zoom rokte hain. Unhe mat likho. Meta head mein hota hai.
:::

:::qa
Mobile-first CSS ka order kya hai?
---
Pehle woh rules jo bina query ke chhoti screen pe sahi hon. Phir min-width queries jo badi screen pe cheezein jodti hain. max-width se undo karna desktop-first hai.

Query specificity nahi badalti. Same selector ho to baad wali declaration jeetti hai. Queries ko chhote se bade ki taraf likho.
:::

:::qa
40rem ko px mein lock kyun nahi karte?
---
rem root font ke saath badhta hai. User font badhaye to breakpoint bhi badhta hai, isliye layout saath chalta hai. 640px tab hi barabar hai jab root 16px ho.

html pe font-size 16px user ki setting ko override kar sakta hai. Root ko 100 percent chhodo. Sirf hairline border px mein rakho.
:::

:::qa
Fluid image ke do CSS properties kya hain?
---
max-width 100 percent image ko parent ke andar rakhta hai. height auto ratio bachata hai. HTML ke width aur height attributes load se pehle jagah reserve karte hain.

srcset alag file sizes ke liye agla step hai. Information wali picture img honi chahiye, background nahi, kyunki alt wahi deta hai.
:::

:::qa
auto-fit aur media query mein kaun sa chuno?
---
auto-fit same tarah ke cards ke column count ko container ke hisaab se badalta hai. minmax minimum deta hai. auto-fit khali tracks hataata hai.

Jab layout ka dhang badle, jaise sidebar ban jaye, tab media query chahiye. Dono ek page pe saath reh sakte hain.
:::

:::qa
Horizontal scroll ko kaise dhundhte ho?
---
320, 768, aur 1200 CSS pixels pe dekho, aur 200 percent zoom pe bhi. Suspect fixed width, 100vw, aur image bina max-width ke hain.

Overlap ka suspect locked height hai. display none se content mat hatao sirf chhoti screen ke liye, kyunki woh accessibility tree se nikal jata hai.
:::

