---
title: "Box model"
slug: box-model
section: html-css
code: none
description: "Content, padding, border, margin, box-sizing, aur margin collapse."
tags: [css, box-model, margin, padding]
---

## Introduction

Har element ka ek box hota hai, chahe woh paragraph ho ya div. Box ke andar se bahar tak char layers hain: content, padding, border, aur margin. Content woh text ya bacche hain jo aapne likhe. Padding content aur border ke beech ka khali hissa hai, jo background ke andar aata hai. Border rekha hai. Margin bahar ka khali hissa hai, jo transparent hota hai aur doosre box se door rakhta hai. In char ko mix karoge to width ka hisaab galat ho jayega.

Width default mein sirf content ki hoti hai. Ise content-box kehte hain. border-box mein width padding aur border ko bhi include karti hai. Margin kabhi width mein shamil nahi hota. Doosra surprise margin collapse hai. Do vertical margins jab touch karte hain, to woh add nahi hote. Dono positive hon to bada wala margin reh jata hai. Horizontal margins collapse nahi karte. Yeh chapter woh dono surprises seedhe numbers se dikhata hai.

## 1. Char layers

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart jaisa product shelf har card ko padding aur margin deta hai. Yeh Flipkart ka private layout nahi hai, sirf seekhne ka example hai.
en: A product shelf like Flipkart gives every card padding and margin. This is a teaching example, not a private layout from Flipkart.
:::

:::steps
title: Char layers
subtitle: Jaise Flipkart ek product card dikhaye
nodes: Content | Padding | Margin
captions: words | inside | outside
pill: ok | focus
step: 1. The words | Content text ya children hain. | focus: 0
step: 2. Inside the line | Padding border ke andar hota hai aur background leta hai. | focus: 1
step: 3. Outside the line | Margin transparent hota hai aur box se bahar hota hai. | focus: 2
:::

### 1.1 Andar se bahar

:::steps
title: Andar se bahar
subtitle: Jaise Flipkart aur Andar se bahar
nodes: Content | Padding | Margin
captions: words | inside | outside
pill: ok | focus
step: 1. The words | Content text ya children hain. | focus: 0
step: 2. Inside the line | Padding border ke andar hota hai aur background leta hai. | focus: 1
step: 3. Outside the line | Margin transparent hota hai aur box se bahar hota hai. | focus: 2
:::

Content box ka behtar hissa hai jahan text baithta hai. Padding uske chaaron taraf ho sakti hai, ya sirf ek taraf. `padding: 12px` chaaron taraf 12 pixels deta hai. `padding: 12px 16px` pehle upar-neeche, phir left-right, yeh shorthand hai. Background color padding tak phailta hai, margin tak nahi. Isliye card ka cream color padding ko cover karta hai aur margin ko nahi. Border padding ke bahar hai. `border: 2px solid #fdba74` width, style, aur color ek saath hai. Style solid na ho to border dikhai nahi deta, chahe width ho.

Margin shorthand bhi wahi order follow karta hai. `margin: 24px 0` ka matlab upar aur neeche 24px, left aur right 0. Auto left aur right ek block ko center kar sakte hain jab width fixed ho. Margin negative bhi ho sakta hai, jo box ko kheenchta hai, lekin shuruat mein positive rakho. Margin collapse isi vertical margin pe hota hai. Padding kabhi collapse nahi karti. Border kabhi collapse nahi karta. Sirf margin ka vertical hissa, aur woh bhi sirf kuch conditions mein. Agle subsection mein numbers hain.

Do paragraphs ek shelf div ke andar hain. Unke vertical margins collapse kar sakte hain. Yeh file run nahi hoti.

```html ShelfCard.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Shelf</title>
  <link rel="stylesheet" href="ShelfCard.css">
</head>
<body>
  <div class="shelf">
    <p class="item">Headphones</p>
    <p class="item">Case</p>
  </div>
</body>
</html>
```

### 1.2 Width ka hisaab

:::steps
title: Width ka hisaab
subtitle: Jaise Flipkart aur Width ka hisaab
nodes: Width | Plus | Outside
captions: content | pad and border | margin
pill: ok | focus
step: 1. Set a width | content-box mein width sirf content hai. | focus: 0
step: 2. Add the chrome | Padding aur border uske bahar judte hain. | focus: 1
step: 3. Margin stays out | Margin total ke bahar rehta hai. | focus: 2
:::

Default `box-sizing: content-box` hai. Agar aap `width: 240px`, `padding: 12px`, aur `border: 2px` likho, to border edge ki total width 240 + 12 + 12 + 2 + 2 = 268 pixels hai. Left aur right dono padhte hain. Yeh surprise tab aata hai jab do cards ek row mein 240 maan kar rakhe jaate hain aur row overflow ho jati hai. Height pe bhi yahi hisaab hai. Margin is 268 mein shamil nahi. Upar 24 aur neeche 24 alag se jagah lete hain, jab tak collapse unhe chhota na kar de.

Percent width parent ke content box ke hisaab se hoti hai, padding box ke hisaab se nahi, standard case mein. Yeh detail baad mein matter karti hai. Abhi pixels se socho taaki addition saaf dikhe. `max-width: 100%` image ko parent se bahar nahi nikalne deta, jo text chapter mein tha. Box model yahin se judta hai. Chhota card banate waqt pehle yeh decide karo: width content ki hai ya poore border edge ki. Agle section ka border-box doosra choice hai, aur zyadatar layouts usi ko chahte hain.

## 2. box-sizing

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart jaisa product shelf har card ko padding aur margin deta hai. Yeh Flipkart ka private layout nahi hai, sirf seekhne ka example hai.
en: A product shelf like Flipkart gives every card padding and margin. This is a teaching example, not a private layout from Flipkart.
:::

:::steps
title: box-sizing
subtitle: Jaise Flipkart ek 240px card dikhaye
nodes: Width | Padding | Border
captions: includes | inside | inside
pill: ok | focus
step: 1. Width is the edge | border-box mein width border edge tak hai. | focus: 0
step: 2. Padding is inside | Padding us width ke andar se content chhota karta hai. | focus: 1
step: 3. Border is inside | Border bhi usi width ke andar aata hai. | focus: 2
:::

### 2.1 border-box

:::steps
title: border-box
subtitle: Jaise Flipkart aur border-box
nodes: Width | Padding | Border
captions: includes | inside | inside
pill: ok | focus
step: 1. Width is the edge | border-box mein width border edge tak hai. | focus: 0
step: 2. Padding is inside | Padding us width ke andar se content chhota karta hai. | focus: 1
step: 3. Border is inside | Border bhi usi width ke andar aata hai. | focus: 2
:::

`box-sizing: border-box` width aur height ko content + padding + border bana deta hai. `width: 240px` ab poora border edge 240px hai. Padding 12px left aur right content ko 216px se kam karega, aur 2px border dono taraf aur kam karega. Content ki width 240 - 24 - 4 = 212 pixels hai. Aap yeh subtraction browser ko karne dete ho. Aap sirf woh number likhte ho jo aap card ko dena chahte ho. Margin phir bhi bahar hai. 240px card ke left aur right margin extra hain.

Zyadatar teams poore page pe border-box chahte hain. Common reset yeh hai: `*, *::before, *::after { box-sizing: border-box; }`. Universal selector aur pseudo-elements sab boxes ko same math dete hain. Specificity zero hai, isliye baad ki class is ek property ko override kar sakti hai agar kabhi content-box chahiye. Reset ko pehle likho. Sample CSS yahi karti hai, phir shelf aur item ki width 240px rakhti hai. Item ki padding border ke andar hai, isliye text 240 se bahar nahi nikalta.

### 2.2 Kab content-box reh jaaye

:::steps
title: Kab content-box reh jaaye
subtitle: Jaise Flipkart aur Kab content-box reh jaaye
nodes: Default | Reset | Check
captions: browser | your file | devtools
pill: ok | focus
step: 1. Browser default | Bina reset ke content-box hota hai. | focus: 0
step: 2. Your reset | Reset file ke top pe likho. | focus: 1
step: 3. Check the box | Devtools computed box dikha sakte hain. | focus: 2
:::

content-box galat nahi hai. Woh initial value hai. Woh tab useful hai jab aap chahte ho ki text ki width fixed rahe aur padding bahar badhe, jaise ek code line jiski readable width 60 characters ho. Roz ke cards, buttons, aur inputs ke liye border-box kam surprises deta hai. Dono ko ek page pe mix karoge to width ka matlab badalta rahega. Ek reset se ek matlab rakho. Kisi ek component ko content-box chahiye to us class pe explicitly likho, taaki padhne wale ko pata ho yeh jaan boojh kar hai.

Browser devtools box model diagram dikhate hain: content, padding, border, margin alag colors mein. Jab number aapki expectation se alag ho, pehle box-sizing dekho, phir left aur right dono ko add karo, phir margin collapse socho. Sirf width property dekh kar row design mat karo. Sample mein item ki width 240 hai aur shelf ki width bhi 240 hai. Item ka horizontal margin 0 hai, isliye woh shelf jitna hi chauda hai. Vertical margin alag kahani hai, jo agle section mein collapse hoti hai.

border-box width mein padding aur border shamil karta hai. Item ka margin 24px hai. Dono items ke beech ka gap 48px nahi, 24px hota hai, kyunki vertical margins collapse karte hain.

```css ShelfCard.css
*,
*::before,
*::after {
  box-sizing: border-box;
}
.shelf {
  width: 240px;
  background: #fff7ed;
}
.item {
  width: 240px;
  margin: 24px 0;
  padding: 12px;
  border: 2px solid #fdba74;
}
```

## 3. Margin collapse

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart jaisa product shelf har card ko padding aur margin deta hai. Yeh Flipkart ka private layout nahi hai, sirf seekhne ka example hai.
en: A product shelf like Flipkart gives every card padding and margin. This is a teaching example, not a private layout from Flipkart.
:::

:::steps
title: Margin collapse
subtitle: Jaise Flipkart do cards ka gap dikhaye
nodes: Touch | Max | Not sum
captions: vertical | larger | 24 not 48
pill: ok | focus
step: 1. They touch | Do vertical margins jab beech mein kuch na ho tab touch karte hain. | focus: 0
step: 2. Take the max | Dono positive hon to bada wala reh jata hai. | focus: 1
step: 3. Do not add | 24 aur 24 milkar 48 nahi bante. | focus: 2
:::

### 3.1 Bada margin rehta hai

:::steps
title: Bada margin rehta hai
subtitle: Jaise Flipkart aur Bada margin rehta hai
nodes: Touch | Max | Not sum
captions: vertical | larger | 24 not 48
pill: ok | focus
step: 1. They touch | Do vertical margins jab beech mein kuch na ho tab touch karte hain. | focus: 0
step: 2. Take the max | Dono positive hon to bada wala reh jata hai. | focus: 1
step: 3. Do not add | 24 aur 24 milkar 48 nahi bante. | focus: 2
:::

Margin collapse ka matlab hai do vertical margins ek margin ban jate hain. Sample mein har `.item` ka `margin: 24px 0` hai. Pehle item ka bottom 24 hai aur doosre ka top 24 hai. Woh touch karte hain, kyunki unke beech koi padding, border, ya gap nahi hai. Dono positive hain, isliye used gap 24px hai, 48px nahi. Agar ek margin 24 ho aur doosra 8, to gap 24 hota hai. Bada jeetta hai. Horizontal margins kabhi collapse nahi karte. Left 16 aur right 16 pass wale box ka 32 hi rehta hai.

Negative margin ka rule alag hai, aur use jaan boojh kar hi use karo. Agar ek margin negative hai, to result sabse bade positive mein se sabse negative ko ghata kar aata hai. Dono negative hon to zyada negative jeetta hai. Shuruat mein positive vertical margins ka max yaad rakho. Collapse tab nahi hota jab beech mein padding ya border aa jaye. `gap` property flex aur grid mein collapse nahi karti. Woh hamesha add hoti hai. Jab aapko fixed gap chahiye, margin ki jagah gap socho, agle chapters mein.

### 3.2 Parent aur child

:::steps
title: Parent aur child
subtitle: Jaise Flipkart aur Parent aur child
nodes: Child | Parent | Fix
captions: top margin | escapes | padding
pill: ok | focus
step: 1. Child margin | Pehle child ka top margin parent se bahar nikal sakta hai. | focus: 0
step: 2. Parent has no edge | Yeh tab hota hai jab parent pe padding ya border na ho. | focus: 1
step: 3. Add padding | Parent pe thodi padding collapse rok deti hai. | focus: 2
:::

Collapse sirf siblings tak nahi hai. Parent ka top margin aur pehle in-flow child ka top margin bhi collapse kar sakte hain, jab parent ke paas border-top na ho, padding-top na ho, aur overflow visible ho. Sample ka `.shelf` isi state mein hai. Item ka 24px top margin shelf ke background se bahar nikal sakta hai. Cream color us gap ko cover nahi karta. Neeche wala last child bhi parent ke bottom margin se collapse kar sakta hai. Yeh bug jaisa dikhta hai aur spec ka normal behavior hai.

Rokne ka seedha tarika parent pe padding ya border dena hai. `padding-top: 1px` bhi collapse tod deta hai, kyunki margins ab touch nahi karte. `overflow: auto` ya `hidden` bhi parent-child collapse rokta hai, kyunki overflow visible ke alawa naya block formatting context banta hai. Overflow hidden content kaat sakta hai, isliye padding zyada seedha fix hai. Flex items aur grid items apas mein ya container se margin collapse nahi karte. Jab aap display flex lagaoge, yeh surprise khatam ho jayega. Tab tak normal block flow mein collapse expect karo.

## 4. Display aur overflow

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart jaisa product shelf har card ko padding aur margin deta hai. Yeh Flipkart ka private layout nahi hai, sirf seekhne ka example hai.
en: A product shelf like Flipkart gives every card padding and margin. This is a teaching example, not a private layout from Flipkart.
:::

:::steps
title: Display aur overflow
subtitle: Jaise Flipkart ek card jo bahar nikalta hai dikhaye
nodes: block | inline | none
captions: new line | in the line | no box
pill: ok | focus
step: 1. Block | block nayi line pe shuru hota hai aur width leta hai. | focus: 0
step: 2. Inline | inline line ke andar rehta hai. | focus: 1
step: 3. None | display none box hata deta hai. | focus: 2
:::

### 4.1 block aur inline

:::steps
title: block aur inline
subtitle: Jaise Flipkart aur block aur inline
nodes: block | inline | none
captions: new line | in the line | no box
pill: ok | focus
step: 1. Block | block nayi line pe shuru hota hai aur width leta hai. | focus: 0
step: 2. Inline | inline line ke andar rehta hai. | focus: 1
step: 3. None | display none box hata deta hai. | focus: 2
:::

display batata hai box kis tarah participate karta hai. `block` nayi line pe shuru hota hai aur available width leta hai, jab tak aap width na do. p aur div default block hain. `inline` line ke andar baithta hai, jaise strong aur a. Inline box pe width, height, aur vertical margin normally apply nahi hote. `inline-block` line mein rehta hai lekin width aur height maanta hai. `display: none` box ko layout se hata deta hai aur accessibility tree se bhi. Jagah bhi nahi rehti. `visibility: hidden` box ko invisible karta hai lekin jagah rok kar rakhta hai.

Display badalne se element ka HTML meaning nahi badalta. a ko `display: block` karoge to woh block box banega, lekin link hi rahega. div ko flex banana agle chapter ka topic hai. `display: flex` children ko flex items bana deta hai, jinke margins collapse nahi karte. Jab tak display block hai, collapse possible hai. none aur hidden ko galat mat use karo content chhupane ke liye jo screen reader ko chahiye. Us pattern ke liye accessibility chapter ka visually hidden class hai, jo box ko screen se hata kar accessibility tree mein rakhta hai.

### 4.2 overflow

:::steps
title: overflow
subtitle: Jaise Flipkart aur overflow
nodes: visible | hidden | auto
captions: spill | clip | scroll
pill: ok | focus
step: 1. Spill | visible default hai aur content bahar paint ho sakta hai. | focus: 0
step: 2. Clip | hidden extra content kaat deta hai. | focus: 1
step: 3. Scroll if needed | auto tab scrollbar deta hai jab content bada ho. | focus: 2
:::

overflow tab matter karta hai jab content box se bada ho. Default `visible` content ko bahar paint karne deta hai. Woh layout ki height nahi badalta, isliye text agle card ke upar chadh sakta hai. `hidden` extra ko kaat deta hai. `scroll` hamesha scroll room rakhta hai. `auto` sirf tab scrollbar dikhata hai jab zarurat ho. Ek hi property `overflow` dono axes set karti hai. `overflow-x` aur `overflow-y` alag ho sakte hain. Agar ek axis visible ke alawa hai, to doosra bhi effectively auto ban sakta hai. Dono ko visible aur hidden mix karte waqt yeh yaad rakho.

overflow hidden ka side effect parent-child margin collapse rokna hai. Yeh kabhi useful hai aur kabhi achanak. Agar aapne collapse fix karne ke liye hidden lagaya aur dropdown kat gaya, to padding better fix thi. Text overflow alag property hai: `text-overflow: ellipsis` tab kaam karti hai jab overflow hidden ho, white-space nowrap ho, aur width limited ho. Woh poore paragraph ko kaatne ka tarika nahi hai. Paragraph ko uski height tak rehne do. Box model ka maqsad yeh hai ki number predict ho, content chhupana nahi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The four layers are content, padding, border, and margin. | Char layers isi order mein hain.
line: Margin is outside and transparent. | Margin bahar hai aur transparent hai.
line: border-box counts padding and border inside the width. | border-box width ke andar padding aur border ginata hai.
line: Two positive vertical margins collapse to the larger one. | Do positive vertical margins mein bada wala rehta hai.
line: Horizontal margins do not collapse. | Horizontal margins collapse nahi karte.
line: A little padding on the parent stops the child's margin from escaping. | Parent ki thodi padding child margin ko andar rakhti hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Char layers.** Content box ka behtar hissa hai jahan text baithta hai. Padding uske chaaron taraf ho sakti hai, ya sirf ek taraf. `padding: 12px` chaaron taraf 12 pixels deta hai. `padding: 12px 16px` pehle upar-neeche, phir left-right, yeh shorthand hai. Background color padding tak phailta hai, margin tak nahi. Isliye card ka cream color padding ko cover karta hai aur margin ko nahi. Border padding ke bahar hai. `border: 2px solid #fdba74` width, style, aur color ek saath hai. Style solid na ho to border dikhai nahi deta, chahe width ho.
- **2. box-sizing.** `box-sizing: border-box` width aur height ko content + padding + border bana deta hai. `width: 240px` ab poora border edge 240px hai. Padding 12px left aur right content ko 216px se kam karega, aur 2px border dono taraf aur kam karega. Content ki width 240 - 24 - 4 = 212 pixels hai. Aap yeh subtraction browser ko karne dete ho. Aap sirf woh number likhte ho jo aap card ko dena chahte ho. Margin phir bhi bahar hai. 240px card ke left aur right margin extra hain.
- **3. Margin collapse.** Margin collapse ka matlab hai do vertical margins ek margin ban jate hain. Sample mein har `.item` ka `margin: 24px 0` hai. Pehle item ka bottom 24 hai aur doosre ka top 24 hai. Woh touch karte hain, kyunki unke beech koi padding, border, ya gap nahi hai. Dono positive hain, isliye used gap 24px hai, 48px nahi. Agar ek margin 24 ho aur doosra 8, to gap 24 hota hai. Bada jeetta hai. Horizontal margins kabhi collapse nahi karte. Left 16 aur right 16 pass wale box ka 32 hi rehta hai.
- **4. Display aur overflow.** display batata hai box kis tarah participate karta hai. `block` nayi line pe shuru hota hai aur available width leta hai, jab tak aap width na do. p aur div default block hain. `inline` line ke andar baithta hai, jaise strong aur a. Inline box pe width, height, aur vertical margin normally apply nahi hote. `inline-block` line mein rehta hai lekin width aur height maanta hai. `display: none` box ko layout se hata deta hai aur accessibility tree se bhi. Jagah bhi nahi rehti. `visibility: hidden` box ko invisible karta hai lekin jagah rok kar rakhta hai.

## Practice Questions

1. Padding aur margin mein farak kya hai?

:::answer
**Jawab:** Padding border ke andar hai aur background leti hai. Margin bahar hai aur transparent hai.

1. Content sabse andar hai.
2. Border padding ke bahar hai.
3. Margin collapse kar sakta hai, padding nahi.

**Edges:** Margin width mein shamil nahi hota.
:::

2. content-box mein 240px width, 12px padding, aur 2px border ki total border edge kitni hai?

:::answer
**Jawab:** 268 pixels. 240 + 12 + 12 + 2 + 2.

1. Width sirf content hai.
2. Left aur right dono padding judti hain.
3. Left aur right dono border judte hain.

**Edges:** Margin is total mein nahi hai.
:::

3. border-box mein wahi width kiska measure hai?

:::answer
**Jawab:** Width poori border edge hai. Padding aur border andar se content ko chhota karte hain.

1. 240 ab card ka bahar wala size hai.
2. Content 240 minus padding minus border hai.
3. Margin phir bhi bahar rehta hai.

**Edges:** Universal reset ki specificity zero hai.
:::

4. Do 24px vertical margins ka gap kitna hota hai?

:::answer
**Jawab:** 24px, jab woh touch karein aur dono positive hon. Sum 48 nahi hota.

1. Sirf vertical margins collapse karte hain.
2. Bada margin rehta hai.
3. Beech mein padding collapse rok deti hai.

**Edges:** Horizontal 16 aur 16 milkar 32 rehte hain.
:::

5. Parent ka background child ke top margin ko cover kyun nahi karta?

:::answer
**Jawab:** Child ka top margin parent ke saath collapse karke bahar nikal jata hai jab parent pe padding ya border na ho.

1. overflow visible hona chahiye is collapse ke liye.
2. padding-top 1px bhi ise tod deta hai.
3. Flex aur grid items aise collapse nahi karte.

**Edges:** overflow hidden collapse rokta hai aur content bhi kaat sakta hai.
:::

6. display none aur visibility hidden mein farak kya hai?

:::answer
**Jawab:** none box hata deta hai. hidden box ki jagah rok kar rakhta hai.

1. none accessibility tree se bhi hataata hai.
2. inline box pe vertical margin apply nahi hota.
3. display badalne se HTML ka naam nahi badalta.

**Edges:** Screen reader content ke liye visually hidden alag pattern hai.
:::

## Assignment

ShelfCard.html mein ek shelf div aur do item paragraphs banao. CSS mein universal border-box reset likho. Shelf ki width 240px aur background ek light color do, padding mat do. Item ki width 240px, margin 24px 0, padding 12px, aur 2px border do. Browser devtools se gap measure karo: items ke beech 24 hona chahiye, 48 nahi. Phir shelf pe padding-top 16px lagao aur dekho ki pehle item ka margin background ke andar aa gaya. Numbers ek chhote note mein likho: content-box total kya hota agar reset na hota.

## Q&A

:::qa
Box model ki char layers kya hain?
---
Andar se bahar: content, padding, border, aur margin. Content text hai. Padding background ke andar ka khali hissa hai. Border rekha hai. Margin bahar ka transparent hissa hai.

Padding aur border collapse nahi karte. Sirf vertical margin kuch cases mein collapse karta hai. Width ke hisaab mein margin hamesha bahar rehta hai.
:::

:::qa
content-box aur border-box ka farak kya hai?
---
content-box default hai. width sirf content hai, padding aur border bahar judte hain. border-box mein width poori border edge hai, aur padding aur border content ko andar se chhote karte hain.

Dono mein margin width ka hissa nahi hai. Roz ke UI ke liye border-box kam surprises deta hai. Reset `* { box-sizing: border-box; }` se poora page ek math use karta hai.
:::

:::qa
Margin collapse kis hisaab se hota hai?
---
Do adjoining vertical margins ek ban jate hain. Dono positive hon to bada wala rehta hai, sum nahi. 24 aur 24 ka gap 24 hota hai. Horizontal margins add hote hain, collapse nahi.

Parent aur pehle child ka top margin bhi collapse kar sakta hai jab parent pe padding-top, border-top na ho aur overflow visible ho. Padding ya border beech mein ho to collapse ruk jata hai.
:::

:::qa
Flex ya grid mein margin collapse kyun nahi hota?
---
Flex items aur grid items apne container ya padosi se vertical margins collapse nahi karte. Woh alag formatting context hai. Isliye wahan margin add hota hai.

gap property bhi collapse nahi karti. Fixed spacing chahiye to gap zyada predictable hai. Block flow mein collapse expect karo, flex lagate hi woh rule hat jata hai.
:::

:::qa
display none kya hataata hai?
---
display none box ko layout se hataata hai aur accessibility tree se bhi. Koi khali jagah nahi rehti. visibility hidden sirf dikhna band karta hai, jagah rehti hai.

Display badalne se tag ka HTML meaning nahi badalta. Link block ban kar bhi link rehta hai. Screen reader ko chahiye content ke liye none mat use karo.
:::

:::qa
overflow hidden sirf clip kyun nahi karta?
---
hidden extra content kaat-ta hai, aur parent-child margin collapse bhi rokta hai kyunki visible ke alawa overflow naya block formatting context banata hai.

Agar aapne use sirf collapse fix karne ke liye lagaya, dropdown kat sakta hai. Collapse ke liye padding seedha fix hai. Ellipsis alag properties maangta hai: hidden, nowrap, aur limited width.
:::

