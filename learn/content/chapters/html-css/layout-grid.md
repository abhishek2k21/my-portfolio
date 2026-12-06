---
title: "Grid layout"
slug: layout-grid
section: html-css
code: none
description: "Grid tracks, lines, fr, minmax, aur flex se farak."
tags: [css, grid, layout, fr]
---

## Introduction

Grid do direction ka layout hai. Aap rows aur columns ek saath define karte ho. Flex ek line todta hai. Grid tracks banata hai jo agli row mein bhi seedhe rehte hain. Container pe `display: grid` hota hai. Direct children grid items hote hain. `grid-template-columns` columns ki list hai. `gap` tracks ke beech ki fixed doori hai, jo collapse nahi karti. Shows ka board isi se teen columns mein aa sakta hai.

`1fr` free space ka ek hissa hai. Teen `1fr` columns bachi jagah barabar baantte hain, gaps nikalne ke baad. `minmax(0, 1fr)` column ko zero tak chhota hone deta hai, taaki lambi text row ko na tode. Lines tracks ke beech hoti hain aur 1 se ginti hain. Teen columns ki chaar lines hoti hain. `grid-column: span 2` item ko do tracks deta hai. Yeh chapter in numbers ko sample ke saath chalata hai.

## 1. Tracks

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix jaisa shows ka board rows aur columns grid se bana sakta hai. Yeh Netflix ka private layout nahi hai, sirf seekhne ka example hai.
en: A board of shows like Netflix can be rows and columns made with grid. This is a teaching example, not a private layout from Netflix.
:::

:::steps
title: Tracks
subtitle: Jaise Netflix teen show columns dikhaye
nodes: grid | repeat | gap
captions: container | three tracks | 16px
pill: ok | focus
step: 1. Turn on grid | display grid parent pe lagta hai. | focus: 0
step: 2. Name the tracks | repeat teen same columns banata hai. | focus: 1
step: 3. Space between | gap tracks ke beech add hota hai. | focus: 2
:::

### 1.1 Columns define karna

:::steps
title: Columns define karna
subtitle: Jaise Netflix aur Columns define karna
nodes: grid | repeat | gap
captions: container | three tracks | 16px
pill: ok | focus
step: 1. Turn on grid | display grid parent pe lagta hai. | focus: 0
step: 2. Name the tracks | repeat teen same columns banata hai. | focus: 1
step: 3. Space between | gap tracks ke beech add hota hai. | focus: 2
:::

`grid-template-columns: 1fr 1fr 1fr` teen columns hai. `repeat(3, 1fr)` wahi cheez chhoti hai. Repeat ka pehla number count hai, doosra track ka size. Aap mix kar sakte ho: `200px 1fr 1fr` pehla column fixed, baaki do free space baantte hain. Rows ke liye `grid-template-rows` hai. Agar aap rows na likho, grid items ke hisaab se implicit rows bana deta hai. Sample sirf columns likhti hai. Char items teen columns mein automatically agli row mein jaate hain.

Gap columns aur rows dono mein lag sakta hai. `gap: 16px` dono axes pe 16px hai. `column-gap` aur `row-gap` alag ho sakte hain. Gap track ke size ka hissa nahi hai. Woh tracks ke beech judta hai. Isliye teen 1fr columns poori width nahi khaate jab gap ho. Free space pehle gap nikalta hai, phir fr baanta hai. List ke bullets aur padding sample mein zero hain, flex chapter ki tarah. Grid lagne se ul ki list semantics nahi jaati.

Yeh char shows ki list hai. Pehla item feature class se do columns lega. File run nahi hoti.

```html ShowGrid.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Shows</title>
  <link rel="stylesheet" href="ShowGrid.css">
</head>
<body>
  <ul class="shows">
    <li class="feature">Feature row</li>
    <li>Episode</li>
    <li>Episode</li>
    <li>Episode</li>
  </ul>
</body>
</html>
```

### 1.2 fr aur minmax

:::steps
title: fr aur minmax
subtitle: Jaise Netflix aur fr aur minmax
nodes: fr | minmax | 0
captions: share | range | allow shrink
pill: ok | focus
step: 1. A share | 1fr free space ka ek hissa hai. | focus: 0
step: 2. A range | minmax minimum aur maximum track size hai. | focus: 1
step: 3. Allow shrink | minmax 0, 1fr column ko content se dabne deta hai. | focus: 2
:::

`fr` fraction hai, pixel nahi. `1fr` aur `2fr` ek row mein hon to doosra column pehle se dugna free space leta hai, jab dono apne minimum se upar hon. Fixed `200px` pehle apni jagah leta hai. Bachi hui width fr tracks mein banti hai. Gap bhi pehle nikalta hai. Agar fr tracks ka minimum content itna bada ho ki free space negative ho jaye, to fr zero extra deta hai aur row overflow karti hai. Yahi wajah hai `minmax(0, 1fr)` ki. Minimum 0 content ke default minimum ko hara deta hai.

`minmax(12rem, 1fr)` ka matlab track kam se kam 12rem ho aur free space mile to 1fr tak badhe. Yeh responsive columns ka base hai, bina media query ke, jab aap `repeat(auto-fit, minmax(12rem, 1fr))` likhte ho. auto-fit khali tracks ko hata deta hai taaki items stretch hon. auto-fill khali tracks ko rakhta hai. Dono ka farak tab dikhta hai jab items kam hon aur jagah zyada. Sample abhi fixed teen columns rakhti hai, taaki span ka hisaab saaf dikhe. auto-fit responsive chapter ke paas hai.

## 2. Lines aur placement

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix jaisa shows ka board rows aur columns grid se bana sakta hai. Yeh Netflix ka private layout nahi hai, sirf seekhne ka example hai.
en: A board of shows like Netflix can be rows and columns made with grid. This is a teaching example, not a private layout from Netflix.
:::

:::steps
title: Lines aur placement
subtitle: Jaise Netflix ek feature jo do columns le dikhaye
nodes: Line 1 | Track | Line 4
captions: start | column | end
pill: ok | focus
step: 1. First line | Pehli line number 1 hai, zero nahi. | focus: 0
step: 2. A track | Ek column do lines ke beech hota hai. | focus: 1
step: 3. Last line | Teen columns ki aakhri line 4 hai. | focus: 2
:::

### 2.1 Line numbers

:::steps
title: Line numbers
subtitle: Jaise Netflix aur Line numbers
nodes: Line 1 | Track | Line 4
captions: start | column | end
pill: ok | focus
step: 1. First line | Pehli line number 1 hai, zero nahi. | focus: 0
step: 2. A track | Ek column do lines ke beech hota hai. | focus: 1
step: 3. Last line | Teen columns ki aakhri line 4 hai. | focus: 2
:::

Grid lines tracks ke kinare hain. Teen columns ki lines 1, 2, 3, aur 4 hain. Line 1 sabse baayi taraf hai, left-to-right writing mode mein. `grid-column: 1 / 3` item ko line 1 se line 3 tak rakhta hai, yaani pehle do columns. End line exclusive hai, jaise ek range. `span 2` wahi do tracks hai bina start line likhe. Auto-placement start khud chunta hai. Sample ka feature `span 2` use karta hai, isliye woh pehli row ke do columns leta hai aur agla item teesre column mein baithta hai.

`grid-row` yahi kaam rows pe karta hai. `grid-column: 1 / -1` item ko pehli line se aakhri line tak kheenchta hai. `-1` aakhri line hai, chahe columns kitne bhi hon. Yeh full-bleed row ke liye useful hai. Galat line number item ko grid se bahar nahi phenkta. Woh implicit tracks bana sakta hai. Agar aap `grid-column: 1 / 5` likho jab sirf teen columns hain, grid chaar columns jaisa behave kar sakta hai. Span ko template ke andar rakho jab tak aap jaan boojh kar extra track na chaho.

### 2.2 Auto placement

:::steps
title: Auto placement
subtitle: Jaise Netflix aur Auto placement
nodes: Sparse | Next cell | Dense
captions: default | skip | backfill
pill: ok | focus
step: 1. In order | Default items ko source order mein rakhta hai. | focus: 0
step: 2. Skip a hole | Bada item agli row mein ja sakta hai aur peeche hole chhod sakta hai. | focus: 1
step: 3. Dense fills holes | dense chhote items ko hole mein wapas la sakta hai. | focus: 2
:::

Auto-placement items ko source order mein khali cells mein rakhta hai. Feature span 2 pehli row mein do cells khata hai. Ek cell bachta hai, isliye agla episode wahin baithta hai. Phir nayi row shuru hoti hai. Agar koi item itna bada ho ki bachi hui cell mein na aaye, default algorithm use agli row mein le jata hai aur peeche khali jagah chhod sakta hai. Yeh sparse behavior hai. `grid-auto-flow: dense` chhote baad wale items ko us khali jagah mein bhar sakta hai.

dense visual order ko source order se alag kar sakta hai. Chhota item jo HTML mein baad hai, screen pe pehle ke hole mein aa jata hai. Keyboard phir bhi HTML order mein chalta hai. Yeh wahi mismatch hai jo flex ke order property mein tha. dense ko tab use karo jab items ka order matter na kare, jaise ek gallery jisme koi sequence nahi. Shows ki list jisme episode 1 episode 2 se pehle hona chahiye, sparse default better hai. Hole ko span kam karke hatao, dense se nahi.

## 3. Alignment

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix jaisa shows ka board rows aur columns grid se bana sakta hai. Yeh Netflix ka private layout nahi hai, sirf seekhne ka example hai.
en: A board of shows like Netflix can be rows and columns made with grid. This is a teaching example, not a private layout from Netflix.
:::

:::steps
title: Alignment
subtitle: Jaise Netflix ek cell ke andar ka text dikhaye
nodes: stretch | place-items | Tracks
captions: default | shorthand | the grid
pill: ok | focus
step: 1. Stretch the item | Default item cell ko bhar deta hai. | focus: 0
step: 2. Place both axes | place-items align aur justify ko ek saath likhta hai. | focus: 1
step: 3. The tracks stay | Alignment track ko nahi hataata. | focus: 2
:::

### 3.1 Items aur tracks

:::steps
title: Items aur tracks
subtitle: Jaise Netflix aur Items aur tracks
nodes: stretch | place-items | Tracks
captions: default | shorthand | the grid
pill: ok | focus
step: 1. Stretch the item | Default item cell ko bhar deta hai. | focus: 0
step: 2. Place both axes | place-items align aur justify ko ek saath likhta hai. | focus: 1
step: 3. The tracks stay | Alignment track ko nahi hataata. | focus: 2
:::

Grid item default mein apni cell ko stretch karta hai, dono axes pe, jab size auto ho. `justify-items` inline axis pe item ko cell ke andar rakhta hai. `align-items` block axis pe. `place-items: center` dono ko center kar deta hai. Pehle align, phir justify, yeh shorthand ka order hai. Ek item ke liye `place-self` hai. Stretch hatane ke liye start ya center likho. Sample items ko stretch hi rehne deta hai aur padding se text andar laata hai. Background poori cell ka hai, isliye stretch dikhta hai.

`justify-content` aur `align-content` tracks ko container ke andar baantte hain jab grid container se chhoti ho. Yeh items ko cell ke andar nahi khiskate. Woh place-items ka kaam hai. Agar columns ki total width container se kam hai, justify-content space-between tracks ko door karta hai. fr columns aksar container ko bhar dete hain, isliye content alignment dikhta hi nahi. Fixed `120px` columns pe yeh dikhega. Pehle yeh decide karo: aap item ko cell mein khiska rahe ho ya tracks ko container mein.

### 3.2 Cell ke andar flex

:::steps
title: Cell ke andar flex
subtitle: Jaise Netflix aur Cell ke andar flex
nodes: Grid | Cell | Flex
captions: page | one show | icon and title
pill: ok | focus
step: 1. Page grid | Grid poore board ke tracks hai. | focus: 0
step: 2. One cell | Har item ek cell hai. | focus: 1
step: 3. Inner row | Cell ke andar flex ek row ho sakta hai. | focus: 2
:::

Grid aur flex ek doosre ke dushman nahi hain. Board grid hai. Ek show card ke andar poster aur title ko row mein rakhna flex hai. Cell khud grid item hai aur apne andar flex container ban sakta hai. `display: flex` us item pe lagao. Bahar wala grid usse phir bhi ek item maanta hai. Nested grid bhi ho sakta hai: `display: grid` item pe, apni chhoti columns ke saath. Shuruat mein ek level kaafi hai. Poora page grid, card ka header flex. Yeh combination zyadatar product screens cover karta hai.

HTML order yahan bhi reading order hai. Grid areas aur line numbers visual jagah dete hain. Unhe source ko ulta karne ke liye mat use karo. `grid-template-areas` named strings se layout likhta hai, jaise header header aur main aside. Yeh padhne mein saaf hai jab areas kam hon. Galat naam ya missing cell area ko tod deta hai. Sample areas use nahi karti, kyunki span aur repeat chhote board ke liye kaafi hain. Areas tab laana jab page ke bade regions hon.

## 4. Grid ya flex

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix jaisa shows ka board rows aur columns grid se bana sakta hai. Yeh Netflix ka private layout nahi hai, sirf seekhne ka example hai.
en: A board of shows like Netflix can be rows and columns made with grid. This is a teaching example, not a private layout from Netflix.
:::

:::steps
title: Grid ya flex
subtitle: Jaise Netflix ek board aur ek row dikhaye
nodes: Directions | Align | Pick
captions: one or two | columns | tool
pill: ok | focus
step: 1. How many directions | Ek direction ho to flex. | focus: 0
step: 2. Do columns line up | Agli row ko upar wali ke neeche baithna ho to grid. | focus: 1
step: 3. Pick one | Dono ko ek hi kaam pe mat ladao. | focus: 2
:::

### 4.1 Do sawal

:::steps
title: Do sawal
subtitle: Jaise Netflix aur Do sawal
nodes: Directions | Align | Pick
captions: one or two | columns | tool
pill: ok | focus
step: 1. How many directions | Ek direction ho to flex. | focus: 0
step: 2. Do columns line up | Agli row ko upar wali ke neeche baithna ho to grid. | focus: 1
step: 3. Pick one | Dono ko ek hi kaam pe mat ladao. | focus: 2
:::

Pehla sawal: kya is group ki ek hi direction hai? Navbar, cart row, card ka title row: flex. Doosra sawal: kya agli line ke items ko upar wali line ke columns ke neeche baithna hai? Shows ka board: grid. Flex wrap items ko agli line bhej deta hai lekin unke left edges ek column line pe nahi aate, jab tak basis itna fixed na ho ki woh kebool se mil jaye. Grid columns promise karta hai. Agar aap promise chahte ho, grid likho. Agar aap sirf ek line chahte ho, flex likho.

Overlap grid mein possible hai. Do items ko same cell de sakte ho, aur `z-index` se upar wala chuno. Flex overlap naturally nahi karta. Caption ko poster ke upar rakhna grid ya absolute positioning ka kaam hai. Absolute ko grid item se hata deta hai, isliye use carefully. Shuruat mein overlap mat karo. Sample ka feature span karta hai, overlap nahi. Do items ek cell mein tab hi rakho jab ek decorative ho aur reading order na toote. Warna source order ko visual ke neeche chhupa doge.

### 4.2 Chhoti checklist

:::steps
title: Chhoti checklist
subtitle: Jaise Netflix aur Chhoti checklist
nodes: Reset | Tracks | Span
captions: list padding | minmax | feature
pill: ok | focus
step: 1. Reset the list | Bullets aur padding hatao, meaning mat hatao. | focus: 0
step: 2. Write tracks | repeat aur minmax se columns likho. | focus: 1
step: 3. Span on purpose | Feature ko span do, baaki auto rehne do. | focus: 2
:::

Checklist: container pe display grid. Columns repeat aur minmax ke saath. Gap ek number. List padding zero. Feature pe span 2. Baaki items pe placement mat likho, taaki auto-placement source order rakhe. Browser ko chauda karke teen columns dekho. Patla karke dekho ki minmax 0 row ko overflow se bachata hai. Agar ab bhi overflow ho, kisi item ka min-width auto check karo. Grid item pe bhi wahi minimum hota hai jo flex mein tha. `minmax(0, 1fr)` aksar kaafi hai. Item pe `min-width: 0` extra backup hai.

CSS sample dark background sirf tiles ko dikhane ke liye hai. Woh Netflix ka color nahi hai aur honi bhi nahi chahiye. Aap apna neutral color rakh sakte ho. Matlab grid ki properties mein hai, palette mein nahi. Agle chapter viewport aur media queries se in columns ko chhoti screen pe ek column bana dega. Grid yahan rukta hai: tracks, lines, fr, span, aur flex se farak. Inke bina responsive sirf screen chhoti karna hai, layout nahi.

repeat 3, minmax 0 aur 1fr teen columns banata hai. feature grid-column span 2 se do tracks leta hai. gap 16px add hota hai.

```css ShowGrid.css
.shows {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.shows > li {
  padding: 12px;
  background: #111827;
  color: #f9fafb;
}
.feature {
  grid-column: span 2;
}
```

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Grid defines rows and columns together. | Grid rows aur columns ek saath banata hai.
line: 1fr is one share of free space. | 1fr free space ka ek hissa hai.
line: Three columns have four grid lines. | Teen columns ki chaar lines hoti hain.
line: span 2 takes two tracks. | span 2 do tracks leta hai.
line: auto-fit drops empty tracks. | auto-fit khali tracks hataata hai.
line: Use flex for one line and grid for a board. | Ek line flex, board grid.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Tracks.** `grid-template-columns: 1fr 1fr 1fr` teen columns hai. `repeat(3, 1fr)` wahi cheez chhoti hai. Repeat ka pehla number count hai, doosra track ka size. Aap mix kar sakte ho: `200px 1fr 1fr` pehla column fixed, baaki do free space baantte hain. Rows ke liye `grid-template-rows` hai. Agar aap rows na likho, grid items ke hisaab se implicit rows bana deta hai. Sample sirf columns likhti hai. Char items teen columns mein automatically agli row mein jaate hain.
- **2. Lines aur placement.** Grid lines tracks ke kinare hain. Teen columns ki lines 1, 2, 3, aur 4 hain. Line 1 sabse baayi taraf hai, left-to-right writing mode mein. `grid-column: 1 / 3` item ko line 1 se line 3 tak rakhta hai, yaani pehle do columns. End line exclusive hai, jaise ek range. `span 2` wahi do tracks hai bina start line likhe. Auto-placement start khud chunta hai. Sample ka feature `span 2` use karta hai, isliye woh pehli row ke do columns leta hai aur agla item teesre column mein baithta hai.
- **3. Alignment.** Grid item default mein apni cell ko stretch karta hai, dono axes pe, jab size auto ho. `justify-items` inline axis pe item ko cell ke andar rakhta hai. `align-items` block axis pe. `place-items: center` dono ko center kar deta hai. Pehle align, phir justify, yeh shorthand ka order hai. Ek item ke liye `place-self` hai. Stretch hatane ke liye start ya center likho. Sample items ko stretch hi rehne deta hai aur padding se text andar laata hai. Background poori cell ka hai, isliye stretch dikhta hai.
- **4. Grid ya flex.** Pehla sawal: kya is group ki ek hi direction hai? Navbar, cart row, card ka title row: flex. Doosra sawal: kya agli line ke items ko upar wali line ke columns ke neeche baithna hai? Shows ka board: grid. Flex wrap items ko agli line bhej deta hai lekin unke left edges ek column line pe nahi aate, jab tak basis itna fixed na ho ki woh kebool se mil jaye. Grid columns promise karta hai. Agar aap promise chahte ho, grid likho. Agar aap sirf ek line chahte ho, flex likho.

## Practice Questions

1. 1fr pixel kyun nahi hai?

:::answer
**Jawab:** fr free space ka hissa hai, jo gaps aur fixed tracks ke baad bachta hai.

1. 2fr 1fr se dugna free space leta hai.
2. Gap pehle nikalta hai.
3. Negative free space pe fr extra nahi deta.

**Edges:** minmax 0, 1fr content minimum ko hara sakta hai.
:::

2. Teen columns ki kitni lines hoti hain?

:::answer
**Jawab:** Chaar. Lines 1 se shuru hoti hain aur tracks ke kinare hain.

1. grid-column 1 / 3 pehle do columns hai.
2. End line range mein shamil nahi hoti.
3. span 2 wahi do tracks hai.

**Edges:** -1 aakhri line hai, columns ke count se independent.
:::

3. auto-fit aur auto-fill mein farak kya hai?

:::answer
**Jawab:** auto-fit khali tracks hata deta hai. auto-fill unhe rakhta hai.

1. Dono minmax ke saath repeat mein aate hain.
2. Farak tab dikhta hai jab items kam hon.
3. Sample fixed repeat 3 rakhti hai.

**Edges:** Kam items aur zyada jagah pe auto-fit stretch dikhata hai.
:::

4. dense placement kab nahi chahiye?

:::answer
**Jawab:** Jab source order matter kare, jaise episode 1 episode 2 se pehle.

1. dense hole ko baad ke item se bharta hai.
2. Keyboard HTML order mein rehta hai.
3. Sequence ho to sparse default rakho.

**Edges:** Gallery jisme order na ho, dense theek ho sakta hai.
:::

5. place-items aur justify-content alag kaise hain?

:::answer
**Jawab:** place-items item ko cell ke andar rakhta hai. justify-content tracks ko container mein baantta hai.

1. Default stretch cell ko bhar deta hai.
2. place-items center dono axes center karta hai.
3. fr columns container bhar dein to content alignment dikhe nahi.

**Edges:** place-self ek item ko alag karta hai.
:::

6. Grid ke cell ke andar flex kab lagate ho?

:::answer
**Jawab:** Jab cell ke andar ek row ho, jaise poster aur title.

1. Bahar grid item rehta hai.
2. display flex us item pe lagta hai.
3. Poora page grid, chhoti row flex.

**Edges:** Absolute item ko grid se hata deta hai.
:::

## Assignment

ShowGrid.html mein ek ul aur chaar li banao. Pehle li pe class feature rakho. CSS mein display grid, repeat 3 minmax 0 1fr, gap 16px, aur list padding zero. feature pe grid-column span 2. Browser mein dekho ki pehli row mein feature aur ek episode hain, aur agli row mein do episode. Phir span hatao aur note karo ki chaar items seedhe auto-place hote hain. Aakhir mein grid-column 1 / 3 likh kar span 2 se compare karo. Lines 1 se 4 tak ek chhote note mein draw karo.

## Q&A

:::qa
Grid flex se kaise alag hai?
---
Flex ek direction ki line hai. Grid rows aur columns ke tracks hai jo agli row mein bhi seedhe rehte hain. Dono direct children ko items banate hain aur gap use karte hain.

Agar agli line ko upar wali columns ke neeche baithna hai, grid chuno. Agar sirf ek navbar ya cart row hai, flex chuno. Dono nest ho sakte hain.
:::

:::qa
1fr free space ko kaise baantta hai?
---
Pehle fixed tracks aur gaps apni jagah lete hain. Bachi width fr tracks mein unke numbers ke ratio se banti hai. 2fr, 1fr se dugna leta hai.

Agar content ka minimum free space se bada hai, row overflow karti hai. minmax(0, 1fr) minimum ko zero karke yeh overflow kam karta hai.
:::

:::qa
grid-column 1 / 3 ka matlab kya hai?
---
Item line 1 se line 3 tak hai. Teen columns ki lines 1, 2, 3, 4 hoti hain. 1 / 3 pehle do columns hain. End line shamil nahi hoti.

span 2 wahi do tracks hai jab start auto ho. -1 aakhri line hai. Galat end implicit tracks bana sakta hai.
:::

:::qa
auto-fit khali tracks ke saath kya karta hai?
---
auto-fit unhe hata deta hai taaki bache items stretch hon. auto-fill khali tracks ko rakhta hai, isliye items ek side mein chipke rehte hain.

Dono repeat(auto-fit ya auto-fill, minmax(...)) ke pattern mein aate hain. Farak tab dikhta hai jab items kam hon aur container chauda ho.
:::

:::qa
dense keyboard order ko kaise badalta hai?
---
dense visual holes ko baad ke items se bharta hai. Keyboard aur screen reader HTML order mein rehte hain. Screen pe pehla item focus mein baad ka ho sakta hai.

Sequence wali list mein sparse default rakho. dense gallery ke liye hai jahan order matter na kare. Hole ko span se fix karo.
:::

:::qa
Grid item ke andar flex lagane se bahar ka grid kyun nahi tut-ta?
---
Bahar wala element ek grid item rehta hai. Uske andar display flex sirf uske children ko flex items banata hai. Outer grid us poore item ko ek cell maanta hai.

Page ko grid rakho aur card ki chhoti row ko flex. Nested grid bhi allowed hai, lekin ek level se shuru karo. Reading order HTML mein hi rakho.
:::

