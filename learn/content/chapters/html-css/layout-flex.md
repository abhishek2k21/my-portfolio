---
title: "Flex layout"
slug: layout-flex
section: html-css
code: none
description: "Flex container, axes, grow shrink basis, aur alignment zero se."
tags: [css, flexbox, layout, gap]
---

## Introduction

Flexbox ek direction ka layout hai. Aap container pe `display: flex` likhte ho, aur uske seedhe bacche flex items ban jaate hain. Woh ek main axis pe line mein baithte hain. Doosri direction cross axis hai, jo alignment ke liye hai. Yeh block flow se alag hai. Flex items ke margins collapse nahi karte. Gap hamesha add hota hai. Isliye cart ki teen cheezein barabar gap ke saath ek row mein aa sakti hain, bina float ke.

Flex container ke andar ka HTML wahi rehta hai. List ab bhi list hai, chahe `list-style: none` bullets hata de. CSS dikhawa badalti hai, ul ka matlab nahi. Items ko size dene ke liye `flex` shorthand hai: grow, shrink, aur basis. `flex: 1` ka matlab `1 1 0%` hai, grow ek, shrink ek, basis zero. Yeh chapter un teen numbers ko alag se samjhata hai, taaki aap shorthand ko andha copy na karo.

## 1. Flex container

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon jaisa cart row items ko ek line mein flex se baithata hai. Yeh Amazon ka private layout nahi hai, sirf seekhne ka example hai.
en: A cart row like Amazon can seat items on one line with flex. This is a teaching example, not a private layout from Amazon.
:::

:::steps
title: Flex container
subtitle: Jaise Amazon ek cart row dikhaye
nodes: Container | Items | List
captions: flex | children | still a list
pill: ok | focus
step: 1. On the parent | display flex parent pe lagta hai, bacchon pe nahi. | focus: 0
step: 2. Direct children | Sirf seedhe bacche flex items hote hain. | focus: 1
step: 3. Meaning stays | ul list rehti hai. | focus: 2
:::

### 1.1 display flex

:::steps
title: display flex
subtitle: Jaise Amazon aur display flex
nodes: Container | Items | List
captions: flex | children | still a list
pill: ok | focus
step: 1. On the parent | display flex parent pe lagta hai, bacchon pe nahi. | focus: 0
step: 2. Direct children | Sirf seedhe bacche flex items hote hain. | focus: 1
step: 3. Meaning stays | ul list rehti hai. | focus: 2
:::

`display: flex` us element ko flex container banata hai. Sirf uske direct children flex items hote hain. Agar aap li ke andar ek span rakhte ho, span flex item nahi hota. li hota hai. Container ki default direction row hai, yaani items left se right ek line mein, writing mode ke hisaab se. `flex-direction: column` unhe upar se neeche karti hai. Reverse values order ko visual tareeke se ulta karte hain. DOM order mat badlo sirf reverse se, kyunki screen reader DOM order padhta hai.

ul ke default margin aur padding row ko andar dhakel dete hain. Sample unhe zero karti hai aur bullets hataati hai. Yeh sirf dikhawa hai. List semantics rehtee hain. Items ke beech `gap: 12px` hai. Gap margin nahi hai. Woh collapse nahi karta, flex mein bhi nahi aur grid mein bhi nahi. Har item ke margin ko aapas mein jodne ki zarurat nahi. Gap container ki property hai. Justify-content space-between bhi items ko door karta hai, lekin extra jagah ko edges pe nahi, beech mein baantta hai. Gap uske saath bhi rehta hai.

Yeh teen items ki ek row hai, list ke andar. CSS unhe flex items banati hai. File run nahi hoti.

```html CartRow.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Cart row</title>
  <link rel="stylesheet" href="CartRow.css">
</head>
<body>
  <ul class="row">
    <li>Phone</li>
    <li>Cover</li>
    <li>Cable</li>
  </ul>
</body>
</html>
```

### 1.2 Do axes

:::steps
title: Do axes
subtitle: Jaise Amazon aur Do axes
nodes: Main | Cross | Direction
captions: line | across | row or column
pill: ok | focus
step: 1. Main axis | Main axis woh disha hai jisme items line banate hain. | focus: 0
step: 2. Cross axis | Cross axis uske tukde pe hai. | focus: 1
step: 3. Direction swaps them | column pe main axis vertical ho jata hai. | focus: 2
:::

Row mein main axis horizontal hai aur cross axis vertical. Column mein yeh swap ho jata hai. `justify-content` hamesha main axis pe kaam karta hai. `align-items` hamesha cross axis pe, ek line ke andar. Isliye row mein justify left-right hai aur align up-down. Column mein justify up-down ho jata hai. Log aksar align-items ko horizontal samajh lete hain. Woh tabhi horizontal hai jab main axis vertical ho. Axis ka naam direction se badalta hai, property ka kaam nahi.

`justify-content` ki common values: flex-start items ko shuruat mein rakhta hai, center beech mein, flex-end aakhir mein. space-between pehla aur aakhri item edges pe chipkaata hai aur bachi jagah beech mein barabar karta hai. space-around har item ke dono taraf jagah deta hai, edges pe aadhi. space-evenly edges ko bhi barabar maanta hai. Sample space-between use karti hai, aur gap bhi hai. Chhoti row mein dono ka asar mil jata hai. Ek hi kaam ke liye dono ko andha mat jodo. Gap fixed hai. space-between extra jagah ka hai.

## 2. Grow, shrink, basis

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon jaisa cart row items ko ek line mein flex se baithata hai. Yeh Amazon ka private layout nahi hai, sirf seekhne ka example hai.
en: A cart row like Amazon can seat items on one line with flex. This is a teaching example, not a private layout from Amazon.
:::

:::steps
title: Grow, shrink, basis
subtitle: Jaise Amazon teen barabar tiles dikhaye
nodes: Basis | Grow | Shrink
captions: start size | extra | squeeze
pill: ok | focus
step: 1. Start size | basis shuruati main size hai. | focus: 0
step: 2. Extra space | grow bachi jagah ka hissa hai. | focus: 1
step: 3. Squeeze | shrink kam jagah mein kitna dabega. | focus: 2
:::

### 2.1 Teen numbers

:::steps
title: Teen numbers
subtitle: Jaise Amazon aur Teen numbers
nodes: Basis | Grow | Shrink
captions: start size | extra | squeeze
pill: ok | focus
step: 1. Start size | basis shuruati main size hai. | focus: 0
step: 2. Extra space | grow bachi jagah ka hissa hai. | focus: 1
step: 3. Squeeze | shrink kam jagah mein kitna dabega. | focus: 2
:::

`flex` shorthand teen values leta hai: grow, shrink, basis. `flex: 1 1 0%` ka matlab grow 1, shrink 1, basis 0% hai. Basis woh size hai jisse flex algorithm shuru karta hai, item ke content se pehle, is shorthand mein. Grow batata hai extra free space ka kitna hissa item lega. Teen items sab grow 1 hon to extra space barabar batega. Shrink tab chalta hai jab items ka total container se bada ho. Shrink 0 matlab item nahi dabega. `flex: none` hai `0 0 auto`, na grow na shrink, basis auto.

`flex: 1` ek number hai, isliye spec use `1 1 0%` maanti hai. Log ise sirf grow samajh lete hain aur basis auto maan lete hain. Woh `flex: auto` hai, jo `1 1 auto` hai. Basis auto item ki width ya content size se shuru hota hai. Basis 0% sab items ko ek hi shuruat deta hai, phir grow unhe barabar kheenchta hai. Cart tiles ke liye `flex: 1` ya poora `1 1 0%` sahi hai jab aap barabar columns chahte ho. Content ke hisaab se size chahiye to basis auto socho.

### 2.2 min-width auto

:::steps
title: min-width auto
subtitle: Jaise Amazon aur min-width auto
nodes: Content | min-width | 0
captions: long word | default stop | allow shrink
pill: ok | focus
step: 1. Long content | Lambi word item ko container se bada kar sakti hai. | focus: 0
step: 2. Default minimum | min-width auto shrink ko content se chhota nahi hone deta. | focus: 1
step: 3. Allow shrink | min-width 0 item ko dabne deta hai. | focus: 2
:::

Flex item ka default `min-width: auto` hai. Iska matlab item apne content se chhota nahi hona chahta, chahe shrink 1 ho. Ek lambi URL ya ek word without spaces row ko overflow karva deta hai. Sample `min-width: 0` isliye lagati hai. Ab shrink sach mein kaam kar sakta hai. Text ko kaatna alag se `overflow: hidden` maangta hai. min-width 0 sirf minimum hataata hai. Yeh bug bahut common hai jab `flex: 1` likhne ke baad bhi row bahar nikal jaye. Pehle minimum dekho, phir basis.

Height side pe `min-height: auto` wahi kaam karta hai jab main axis vertical ho, ya align stretch height badle. Column layout mein lambi content column ko na dabne de. `min-height: 0` wahan ka fix hai jab aap scroll chahte ho andar ke box mein. Flex ko grid se replace karne se pehle yeh minimum samajh lo. Grid mein bhi `minmax` aur min-width auto se overflow hota hai. Pattern yahi hai: default minimum content ko protect karta hai, aur aap use tab zero karte ho jab container ko jeetna ho.

display flex container pe lagta hai. gap 12px add hota hai, collapse nahi. flex 1 1 0% items ko bachi jagah barabar deta hai.

```css CartRow.css
.row {
  display: flex;
  gap: 12px;
  justify-content: space-between;
  align-items: center;
  list-style: none;
  margin: 0;
  padding: 0;
}
.row > li {
  flex: 1 1 0%;
  min-width: 0;
  padding: 12px;
  background: #f3f4f6;
}
```

## 3. Alignment aur wrap

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon jaisa cart row items ko ek line mein flex se baithata hai. Yeh Amazon ka private layout nahi hai, sirf seekhne ka example hai.
en: A cart row like Amazon can seat items on one line with flex. This is a teaching example, not a private layout from Amazon.
:::

:::steps
title: Alignment aur wrap
subtitle: Jaise Amazon ek wrapped row dikhaye
nodes: stretch | center | start
captions: default | middle | top
pill: ok | focus
step: 1. Stretch | Default stretch item ko cross size bhar deta hai. | focus: 0
step: 2. Center | center cross axis pe beech mein rakhta hai. | focus: 1
step: 3. Start | flex-start item ko cross start pe rakhta hai. | focus: 2
:::

### 3.1 align-items

:::steps
title: align-items
subtitle: Jaise Amazon aur align-items
nodes: stretch | center | start
captions: default | middle | top
pill: ok | focus
step: 1. Stretch | Default stretch item ko cross size bhar deta hai. | focus: 0
step: 2. Center | center cross axis pe beech mein rakhta hai. | focus: 1
step: 3. Start | flex-start item ko cross start pe rakhta hai. | focus: 2
:::

`align-items` ek line ke andar cross axis alignment hai. Default `stretch` hai. Agar item ki cross size auto hai, to woh line ki poori height le leta hai, row mein. Sample `center` use karti hai, isliye text vertically beech mein rehta hai jab line unchi ho. `flex-start` top pe rakhta hai, row ke case mein. `baseline` text ki baseline ko milata hai, jo alag font sizes pe useful hai. Ek item ko alag rakhna ho to us item pe `align-self` likho. Woh container ke align-items ko us ek item ke liye override karta hai.

`align-content` tab kaam karta hai jab kai lines hon. Yeh lines ko container ke cross axis pe baantta hai. Ek hi line pe align-content ka asar nahi dikhta. `justify-content` aur `align-items` ko mix mat samajhna. Pehle direction likho, phir poocho main axis kaun si hai. Phir justify us axis pe, align doosri pe. Ek card ke andar icon aur text ko center karna align-items center hai jab row ho. Page ko vertically center karna bhi yahi hai agar container ki height viewport jitni ho. Bina height ke center dikhta nahi, kyunki extra cross space hai hi nahi.

### 3.2 flex-wrap

:::steps
title: flex-wrap
subtitle: Jaise Amazon aur flex-wrap
nodes: nowrap | wrap | New line
captions: default | allow | still one direction
pill: ok | focus
step: 1. One line | nowrap default hai aur items ek hi line pe rehte hain. | focus: 0
step: 2. Allow wrap | wrap items ko agli line mein jane deta hai. | focus: 1
step: 3. Still one-dimensional | Wrap ke baad bhi har line ek flex line hai. | focus: 2
:::

Default `flex-wrap: nowrap` hai. Items ek hi line pe rehte hain aur shrink hote hain. `wrap` unhe agli line bhej deta hai jab jagah kam ho. Har line apni flex line hai. align-items har line ke andar kaam karta hai. align-content lines ke beech kaam karta hai. Wrap flex ko do dimension ka grid nahi bana deta. Aap columns aur rows ko ek saath control nahi karte. Aap sirf ek direction ki lines ko todte ho. Jab design sach mein rows aur columns hai, jaise shows ka poster grid, agla chapter grid hai.

Wrap ke saath basis matter karta hai. `flex: 1 1 160px` ka matlab hai item kam se kam 160px ke qareeb rehna chahe, phir grow kare, aur wrap ho jab 160 fit na ho. Yeh ek simple responsive row hai bina media query ke. Bilkul barabar teen columns chahiye hon chahe screen chhoti ho, to wrap mat do, shrink do, aur min-width 0 rakho. Media query agle responsive chapter mein hai. Flex pehle ek row ya ek column solve karta hai. Poora page grid se, uske andar ki row flex se. Dono ko nest kar sakte ho.

## 4. Order aur padding

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon jaisa cart row items ko ek line mein flex se baithata hai. Yeh Amazon ka private layout nahi hai, sirf seekhne ka example hai.
en: A cart row like Amazon can seat items on one line with flex. This is a teaching example, not a private layout from Amazon.
:::

:::steps
title: Order aur padding
subtitle: Jaise Amazon ek source order dikhaye
nodes: DOM | order | Focus
captions: source | visual only | follows DOM
pill: ok | focus
step: 1. Source order | DOM order woh hai jo HTML mein hai. | focus: 0
step: 2. order property | order sirf visual position badalta hai. | focus: 1
step: 3. Focus stays | Keyboard focus DOM order mein chalta hai. | focus: 2
:::

### 4.1 Visual order

:::steps
title: Visual order
subtitle: Jaise Amazon aur Visual order
nodes: DOM | order | Focus
captions: source | visual only | follows DOM
pill: ok | focus
step: 1. Source order | DOM order woh hai jo HTML mein hai. | focus: 0
step: 2. order property | order sirf visual position badalta hai. | focus: 1
step: 3. Focus stays | Keyboard focus DOM order mein chalta hai. | focus: 2
:::

`order` property flex item ka visual position badalti hai. Default 0 hai. `order: 1` item ko baad mein dikhata hai. Yeh DOM ko nahi badalta. Screen reader aur keyboard focus HTML order mein rehte hain. Agar aap price ko visually pehle lao aur HTML mein woh teesra ho, to keyboard user teesre tak pahunch kar use pehle dekhega. Yeh bura mismatch hai. order ko layout ke chhote adjustment tak rakho, jaise ek icon ko end mein, jab focus order matter na kare. Reading order ko HTML mein sahi rakho.

Flex item ka padding uske andar hai, gap uske bahar. Sample har li ko 12px padding deti hai aur row ko 12px gap. Dono add hote hain. Border-box yahan bhi useful hai agar aap item ko width doge. Flex basis border-box ke saath us width ke hisaab se behave karta hai jab box-sizing border-box ho. Default content-box pe basis padding ko alag jodta hai. Isiliye flex chapter se pehle box-sizing reset rakhna chain deta hai. Sample ne list-style hata di hai, padding zero kar di hai, phir flex lagaya hai.

### 4.2 Kab flex chuno

:::steps
title: Kab flex chuno
subtitle: Jaise Amazon aur Kab flex chuno
nodes: One line | Nest | Not a page grid
captions: row or column | inside | use grid
pill: ok | focus
step: 1. One direction | Flex ek row ya ek column ke liye hai. | focus: 0
step: 2. Nest it | Grid ke cell ke andar flex theek hai. | focus: 1
step: 3. Not the whole page | Rows aur columns ek saath hon to grid. | focus: 2
:::

Flex chuno jab ek group ek line ya ek stack ho: navbar ke links, card ke andar icon aur title, cart ki items. Grid chuno jab dono directions mein tracks hon: page ka header aur sidebar, ya shows ki teen columns jo wrap karke rows banayein aur feature do columns le. Flex wrap se milta-julta layout ban sakta hai, lekin column alignment row-to-row nahi milti. Grid ke columns seedhe hote hain. Agar aap doosri line ke items ko pehli line ke items ke neeche align karna chahte ho, grid hai.

Sample CSS container pe flex, gap, justify, aur align lagati hai. Item pe flex 1 1 0% aur min-width 0 hai. Teen words barabar tiles bante hain. Lambi text aaye to min-width 0 use dabne deta hai. HTML list rehti hai. Agla chapter grid ko isi tarah numbers se kholega: tracks, fr, aur span. Flex ko yahin rokna theek hai. Zyada properties, jaise align-content ki har value, tab seekhna jab multi-line sach mein chahiye. Abhi ek row ko confidently likh sakte ho.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: display flex goes on the container. | flex parent pe lagta hai.
line: justify-content follows the main axis. | justify main axis pe hai.
line: flex 1 means grow 1, shrink 1, basis 0 percent. | flex 1 ka matlab 1 1 0% hai.
line: min-width auto can stop a flex item from shrinking. | min-width auto shrink ko rok sakta hai.
line: Gap adds space and does not collapse. | gap judta hai, collapse nahi hota.
line: The order property does not change keyboard focus. | order focus nahi badalta.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Flex container.** `display: flex` us element ko flex container banata hai. Sirf uske direct children flex items hote hain. Agar aap li ke andar ek span rakhte ho, span flex item nahi hota. li hota hai. Container ki default direction row hai, yaani items left se right ek line mein, writing mode ke hisaab se. `flex-direction: column` unhe upar se neeche karti hai. Reverse values order ko visual tareeke se ulta karte hain. DOM order mat badlo sirf reverse se, kyunki screen reader DOM order padhta hai.
- **2. Grow, shrink, basis.** `flex` shorthand teen values leta hai: grow, shrink, basis. `flex: 1 1 0%` ka matlab grow 1, shrink 1, basis 0% hai. Basis woh size hai jisse flex algorithm shuru karta hai, item ke content se pehle, is shorthand mein. Grow batata hai extra free space ka kitna hissa item lega. Teen items sab grow 1 hon to extra space barabar batega. Shrink tab chalta hai jab items ka total container se bada ho. Shrink 0 matlab item nahi dabega. `flex: none` hai `0 0 auto`, na grow na shrink, basis auto.
- **3. Alignment aur wrap.** `align-items` ek line ke andar cross axis alignment hai. Default `stretch` hai. Agar item ki cross size auto hai, to woh line ki poori height le leta hai, row mein. Sample `center` use karti hai, isliye text vertically beech mein rehta hai jab line unchi ho. `flex-start` top pe rakhta hai, row ke case mein. `baseline` text ki baseline ko milata hai, jo alag font sizes pe useful hai. Ek item ko alag rakhna ho to us item pe `align-self` likho. Woh container ke align-items ko us ek item ke liye override karta hai.
- **4. Order aur padding.** `order` property flex item ka visual position badalti hai. Default 0 hai. `order: 1` item ko baad mein dikhata hai. Yeh DOM ko nahi badalta. Screen reader aur keyboard focus HTML order mein rehte hain. Agar aap price ko visually pehle lao aur HTML mein woh teesra ho, to keyboard user teesre tak pahunch kar use pehle dekhega. Yeh bura mismatch hai. order ko layout ke chhote adjustment tak rakho, jaise ek icon ko end mein, jab focus order matter na kare. Reading order ko HTML mein sahi rakho.

## Practice Questions

1. display flex kahan likhte ho?

:::answer
**Jawab:** Container pe. Sirf direct children flex items bante hain.

1. li ke andar ka span item nahi banta.
2. Default direction row hai.
3. ul list rehti hai.

**Edges:** flex-direction column main axis ko vertical kar deta hai.
:::

2. justify-content aur align-items kis axis pe hain?

:::answer
**Jawab:** justify-content main axis pe hai. align-items cross axis pe hai.

1. Row mein main axis horizontal hai.
2. Column mein yeh swap hota hai.
3. align-self ek item ko alag karta hai.

**Edges:** Bina extra cross space ke center dikhta nahi.
:::

3. flex: 1 ka poora matlab kya hai?

:::answer
**Jawab:** Yeh 1 1 0% hai: grow 1, shrink 1, basis 0%.

1. flex: auto 1 1 auto hai.
2. flex: none 0 0 auto hai.
3. Basis 0% items ko ek si shuruat deta hai.

**Edges:** Teen grow 1 items extra space barabar baantte hain.
:::

4. min-width auto overflow kyun karta hai?

:::answer
**Jawab:** Item content se chhota nahi hona chahta, isliye shrink ruk jata hai.

1. Lambi word ya URL trigger hai.
2. min-width 0 shrink ko allow karta hai.
3. Text kaatna alag se overflow hidden maangta hai.

**Edges:** Column mein yahi role min-height auto ka hai.
:::

5. gap aur margin collapse ka farak flex mein kya hai?

:::answer
**Jawab:** Flex items ke margins collapse nahi karte. gap hamesha add hota hai.

1. gap container ki property hai.
2. space-between extra jagah baantta hai.
3. Dono ek saath ho sakte hain, lekin maqsad alag hai.

**Edges:** Horizontal margins bhi flex mein add hote hain.
:::

6. order property focus ko kyun nahi badalti?

:::answer
**Jawab:** order sirf visual position badalta hai. Keyboard DOM order mein chalta hai.

1. Screen reader bhi HTML order padhta hai.
2. Reading order HTML mein sahi rakho.
3. order chhote visual tweak tak rakho.

**Edges:** flex-direction reverse bhi visual order hai.
:::

## Assignment

CartRow.html mein ek ul.row aur teen li banao: Phone, Cover, Cable. CSS mein ul ka margin aur padding zero karo, list-style none karo, display flex, gap 12px, align-items center. Har li pe flex 1 1 0%, min-width 0, aur padding 12px do. Browser ko chauda aur patla karke dekho ki teen tiles barabar rehte hain. Phir flex: 1 ko flex: auto se badlo aur note karo ki content size basis ban jata hai. Aakhir mein order property se Cable ko visually pehle lao aur keyboard se tab karke likho ki focus ab bhi HTML order mein hai.

## Q&A

:::qa
Flex item kaun banta hai?
---
display flex container ke direct children flex items hote hain. Unke andar ke elements items nahi bante. Default direction row hai, column stack karti hai.

List ki semantics rehtee hain jab aap bullets hataate ho. Gap items ke beech add hota hai aur collapse nahi karta. Margins bhi flex items par collapse nahi karte.
:::

:::qa
Main axis aur cross axis kaun decide karta hai?
---
flex-direction. row mein main axis horizontal hai aur cross axis vertical. column mein yeh swap ho jata hai. justify-content main axis pe hai. align-items cross axis pe hai.

Axis ka naam badalta hai, property ka kaam nahi. align-items ko hamesha horizontal mat samjho. Pehle direction likho, phir axis.
:::

:::qa
flex: 1 aur flex: auto mein kya farak hai?
---
flex: 1 ka matlab 1 1 0% hai. Basis zero hai, isliye grow items ko barabar kheenchta hai. flex: auto ka matlab 1 1 auto hai. Basis content ya width se shuru hota hai.

flex: none 0 0 auto hai, na grow na shrink. Cart ke barabar tiles ke liye flex: 1 theek hai. Content-sized chip ke liye basis auto socho.
:::

:::qa
Flex item overflow kyun karta hai jab shrink 1 ho?
---
Default min-width auto item ko content se chhota hone se rokta hai. Lambi word ya URL minimum ban jati hai. Shrink us minimum ke neeche nahi jata.

min-width 0 minimum hataata hai, phir shrink kaam karta hai. Text ko kaatna phir overflow hidden ka alag kaam hai. Column mein min-height 0 yahi fix hai.
:::

:::qa
flex-wrap grid kyun nahi hai?
---
wrap ek direction ki lines todta hai. Har line alag flex line hai. Doosri line ke items pehli line ke columns se align nahi hote.

Grid dono directions mein tracks rakhta hai. Jo layout rows aur columns ek saath maange, woh grid hai. Flex ek row, ek navbar, ya card ke andar ka stack hai.
:::

:::qa
order property accessibility ko kaise chhedti hai?
---
order visual position badalta hai, DOM nahi. Keyboard aur screen reader HTML order mein rehte hain. Visual pehla aur focus teesra hone se mismatch hota hai.

Reading order ko HTML mein rakho. order sirf chhote tweak ke liye hai jahan focus matter na kare. flex-direction reverse bhi yahi visual flip hai.
:::

