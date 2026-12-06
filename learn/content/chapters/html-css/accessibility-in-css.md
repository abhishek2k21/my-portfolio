---
title: "Accessibility in CSS"
slug: accessibility-in-css
section: html-css
code: none
description: "Contrast, focus, reduced motion, target size, aur visually hidden."
tags: [css, accessibility, focus, contrast]
---

## Introduction

CSS accessibility ka matlab hai ki dikhawa kisi ko bahar na chhode. Rang ka contrast kamzor ho to text padha nahi jata. Focus ring hata do to keyboard user ko pata nahi hota ki woh kahan hai. Animation tez ho to kuch log use band karna chahte hain. Chhota button ungli se miss ho jata hai. Yeh chapter un char cheezon ko CSS se theek karta hai. HTML ka naam pehle se sahi hona chahiye. CSS us naam ko chhupa nahi sakti.

Numbers yahan spec se aate hain, guess se nahi. Normal text ke liye contrast aim 4.5 to 1 hai, bade text ke liye 3 to 1. Target size ka AA minimum 24 by 24 CSS pixels hai. Focus ke liye `:focus-visible` use karo aur outline ko `none` mat karo jab tak koi aur ring na ho. `prefers-reduced-motion` user ki setting padhta hai. visually-hidden class text ko screen se hataati hai lekin accessibility tree mein rakhti hai. `display: none` tree se bhi hata deta hai.

## 1. Contrast aur rang

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn jaisa action button contrast, focus ring, aur bada target use kar sakta hai. Yeh LinkedIn ka private screen nahi hai, sirf seekhne ka example hai.
en: An action button like LinkedIn can use contrast, a focus ring, and a large target. This is a teaching example, not a private screen from LinkedIn.
:::

:::steps
title: Contrast aur rang
subtitle: Jaise LinkedIn ek white on blue button dikhaye
nodes: Text | Background | Measure
captions: white | navy | checker
pill: ok | focus
step: 1. The text color | color foreground hai. | focus: 0
step: 2. The fill | background uske peeche hai. | focus: 1
step: 3. Measure the pair | Ratio checker se maapo, aankh se nahi. | focus: 2
:::

### 1.1 4.5 to 1

:::steps
title: 4.5 to 1
subtitle: Jaise LinkedIn aur 4.5 to 1
nodes: Text | Background | Measure
captions: white | navy | checker
pill: ok | focus
step: 1. The text color | color foreground hai. | focus: 0
step: 2. The fill | background uske peeche hai. | focus: 1
step: 3. Measure the pair | Ratio checker se maapo, aankh se nahi. | focus: 2
:::

Contrast text color aur uske peeche ke color ka farak hai. WCAG AA normal text ke liye kam se kam 4.5 to 1 maangta hai. Large text, lagbhag 24px ya bold 18.5px se upar, 3 to 1 pe chal sakta hai. UI components ke border ya icon ke liye non-text contrast bhi 3 to 1 hai. Sample button `#ffffff` text aur `#0b3d91` background use karta hai. Yeh pair aksar strong hota hai, phir bhi aap use checker mein maapo. Aankh se 'kaafi gehra hai' bolna kaafi nahi. Gradient pe sabse kamzor jagah maapo.

Placeholder ka halka gray aksar fail hota hai. Isi liye placeholder label nahi ban sakta, jo forms chapter mein tha. Disabled button ka contrast bhi gir jata hai. Agar button disabled hai to message alag se do, sirf fade se nahi. Link ka color body text se alag hona chahiye, sirf hue se nahi jab woh underline na ho. Underline ke bina color-blind user link miss kar sakta hai. Sample link nahi, button hai. Button ka text 'Connect' khud action batata hai.

Button ka text white hai aur background gehra blue. Focus ring CSS mein hai. Yeh LinkedIn ka private screen nahi hai aur file run nahi hoti.

```html ProfileAction.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Profile action</title>
  <link rel="stylesheet" href="ProfileAction.css">
</head>
<body>
  <button class="action" type="button">Connect</button>
  <p class="visually-hidden">Opens a request on this page, not a new profile.</p>
</body>
</html>
```

### 1.2 Sirf rang nahi

:::steps
title: Sirf rang nahi
subtitle: Jaise LinkedIn aur Sirf rang nahi
nodes: Color | Text | Icon
captions: one signal | words | second signal
pill: ok | focus
step: 1. Color is extra | Rang akela state nahi batata. | focus: 0
step: 2. Add words | Error ka text likho. | focus: 1
step: 3. A second signal | Icon ya underline doosra signal hai. | focus: 2
:::

Agar error sirf red border hai, to jo lal nahi dekh pata woh error nahi dekhta. Text likho: 'UPI id is missing'. Rang us text ke saath ho sakta hai. Success ke liye sirf green dot mat chhodo. 'Request sent' likho. Required field pe sirf laal star ko mat chhodo jab tak star ke matlab ka text na ho. Yeh CSS ka rule bhi hai kyunki log border-color se state batate hain. State class, jaise `.is-error`, text dikhaye, sirf color na badle.

Chart ya status pill mein rang ke saath pattern ya label rakho. CSS `background` badalne se kaam khatam nahi hota. Focus ring bhi rang ka ek signal hai, lekin woh agle section ka topic hai aur uska shape outline hai, sirf color change nahi. High contrast mode, `forced-colors`, aapke colors ko badal sakta hai. `outline` aksar us mode mein bhi dikhta hai. Background image pe text mat rakho bina solid fallback ke. Image load na ho to text gayab ho jata hai.

## 2. Focus

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn jaisa action button contrast, focus ring, aur bada target use kar sakta hai. Yeh LinkedIn ka private screen nahi hai, sirf seekhne ka example hai.
en: An action button like LinkedIn can use contrast, a focus ring, and a large target. This is a teaching example, not a private screen from LinkedIn.
:::

:::steps
title: Focus
subtitle: Jaise LinkedIn ek keyboard ring dikhaye
nodes: :focus-visible | outline | offset
captions: keyboard | ring | space
pill: ok | focus
step: 1. Keyboard focus | :focus-visible keyboard focus pe match karta hai. | focus: 0
step: 2. Draw a ring | outline ring hai jo layout nahi hilata. | focus: 1
step: 3. A small gap | outline-offset ring ko element se alag karta hai. | focus: 2
:::

### 2.1 focus-visible

:::steps
title: focus-visible
subtitle: Jaise LinkedIn aur focus-visible
nodes: :focus-visible | outline | offset
captions: keyboard | ring | space
pill: ok | focus
step: 1. Keyboard focus | :focus-visible keyboard focus pe match karta hai. | focus: 0
step: 2. Draw a ring | outline ring hai jo layout nahi hilata. | focus: 1
step: 3. A small gap | outline-offset ring ko element se alag karta hai. | focus: 2
:::

`:focus` har focus pe match karta hai, mouse click pe bhi. `:focus-visible` tab match karta hai jab browser ko ring dikhana chahiye, aksar keyboard se. Mouse user ko har click pe ring nahi chahiye. Keyboard user ko har stop pe ring chahiye. Isliye ring `:focus-visible` pe lagao. Sample `outline: 3px solid #0b57d0` aur `outline-offset: 2px` deti hai. Outline box ke bahar paint hota hai aur width ko nahi badalta. Border badalta hai, isliye focus pe border width badalne se layout hilta hai.

`outline: none` ya `outline: 0` tab hi likho jab usi rule mein doosra visible ring ho. Bahut saari resets yeh line sab elements pe laga deti hain aur keyboard user ko andhere mein chhod deti hain. Browser ka default outline behtar hai khali none se. Apna ring contrast bhi pass kare, background ke against. Dark button pe light ring, light page pe dark ring. `:focus-visible` ki specificity ek class jitni hai, pseudo-class ki tarah. Baad mein koi `.action` rule use hara sakta hai agar woh outline none baad mein likhe. Order dekho.

### 2.2 Focus order

:::steps
title: Focus order
subtitle: Jaise LinkedIn aur Focus order
nodes: Tab | DOM | Skip
captions: keyboard | source | do not
pill: ok | focus
step: 1. Tab moves | Tab focus ko agle control pe le jata hai. | focus: 0
step: 2. DOM order | Woh order HTML ka order hai. | focus: 1
step: 3. Do not skip | tabindex positive order ko todta hai. | focus: 2
:::

Keyboard focus HTML source order mein chalta hai, flex ke order property mein nahi. CSS se visual order badalna focus ko nahi badalta. Yeh flex aur grid chapters mein tha. Yahan rule yahi hai: reading order aur visual order ko paas rakho. `tabindex="0"` element ko tab order mein daalta hai jab woh naturally focusable na ho. Button aur link pe iski zarurat nahi. `tabindex="-1"` use tab se hata kar script se focus karne deta hai. `tabindex="5"` jaise positive number order ko todte hain. Unhe mat likho.

Focusable element ko `display: none` ya `hidden` attribute se hataoge to woh tab order se nikal jata hai. Yeh tab theek hai jab control sach mein available na ho. Yeh galat hai jab aap use sirf visually chhupana chahte ho aur screen reader use sunaye. Uske liye visually-hidden hai, none nahi. Overlay jo focus ko trap kare, jaise dialog, advanced pattern hai. Shuruat mein native button aur link ko unke default focus pe chhod do aur sirf ring ko visible rakho.

## 3. Reduced motion

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn jaisa action button contrast, focus ring, aur bada target use kar sakta hai. Yeh LinkedIn ka private screen nahi hai, sirf seekhne ka example hai.
en: An action button like LinkedIn can use contrast, a focus ring, and a large target. This is a teaching example, not a private screen from LinkedIn.
:::

:::steps
title: Reduced motion
subtitle: Jaise LinkedIn ek calm button dikhaye
nodes: Setting | Query | None
captions: user | media | stop
pill: ok | focus
step: 1. The user setting | Operating system mein reduce motion ho sakta hai. | focus: 0
step: 2. The query | Media query us setting ko padhti hai. | focus: 1
step: 3. Stop the motion | transition none ya animation none likho. | focus: 2
:::

### 3.1 prefers-reduced-motion

:::steps
title: prefers-reduced-motion
subtitle: Jaise LinkedIn aur prefers-reduced-motion
nodes: Setting | Query | None
captions: user | media | stop
pill: ok | focus
step: 1. The user setting | Operating system mein reduce motion ho sakta hai. | focus: 0
step: 2. The query | Media query us setting ko padhti hai. | focus: 1
step: 3. Stop the motion | transition none ya animation none likho. | focus: 2
:::

`@media (prefers-reduced-motion: reduce)` tab match karta hai jab user ne system mein kam motion maangi ho. Vestibular disorders wali kai log parallax aur bouncy animation se bimaar mehsoos karte hain. Aap unka choice CSS se maan sakte ho. Sample button ki transition ko none kar deti hai. Agar aapne `@keyframes` se hero ko slide kiya hai, us query mein `animation: none` likho. Query ko file ke baad rakho taaki woh pehle wali animation ko same specificity pe hara sake. Yeh width query jaisa hi cascade hai.

Motion ko poora zero karna hamesha zaroori nahi. Kabhi ek fade jo layout na hilaye theek hota hai, lekin shuruat mein none clear hai. `animation-duration: 0.01ms` ek purana trick hai taaki JavaScript ka animationend event phir bhi fire ho. Jab aap sirf CSS seekh rahe ho, none seedha hai. Essential motion, jaise ek progress indicator jo kaam dikhaye, reh sakta hai, lekin woh bhi chhota hona chahiye. Decorative motion query mein band karo. User ne setting isliye lagayi kyunki unhe woh decoration nahi chahiye.

### 3.2 Autoplay aur scroll

:::steps
title: Autoplay aur scroll
subtitle: Jaise LinkedIn aur Autoplay aur scroll
nodes: Auto | Pause | Scroll
captions: carousels | control | no hijack
pill: ok | focus
step: 1. Do not autoplay | Carousel apne aap na badle. | focus: 0
step: 2. Give a pause | Agar badle, to pause control do. | focus: 1
step: 3. Leave scroll alone | Scroll ko smooth se hijack mat karo. | focus: 2
:::

CSS se carousel ko infinite animation dena reduced motion ke bina bhi risky hai. User padh nahi pata. Agar animation ho, to pause button do aur reduced motion mein animation none karo. `scroll-behavior: smooth` chhote jumps ke liye theek lagta hai aur lambe page pe bhi problem hai jab user ne motion kam maangi ho. Us property ko bhi isi query mein `auto` kar do. Video ka autoplay HTML ka `autoplay` attribute hai. Use muted ke bina mat chalao, aur controls chhupao mat.

Hover pe bada transform, jaise card ka uthna, bhi motion hai. Chhote hover ko query mein hatao ya scale ko 1 pe rakho. Focus ring ko animation mat banao. Ring turant dikhna chahiye. Sample mein transition none hai, isliye koi hover slide nahi bachega jab setting on ho. Apne component mein socho: kya yeh motion jaankari deta hai ya sirf style hai? Style wali query mein band hoti hai. Jaankari wali, jaise loading, chhoti reh sakti hai.

## 4. Target aur hiding

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn jaisa action button contrast, focus ring, aur bada target use kar sakta hai. Yeh LinkedIn ka private screen nahi hai, sirf seekhne ka example hai.
en: An action button like LinkedIn can use contrast, a focus ring, and a large target. This is a teaching example, not a private screen from LinkedIn.
:::

:::steps
title: Target aur hiding
subtitle: Jaise LinkedIn ek bada connect button dikhaye
nodes: 24 | 44 | Hit area
captions: minimum | kinder | padding
pill: ok | focus
step: 1. The minimum | AA target kam se kam 24 by 24 CSS pixels hai. | focus: 0
step: 2. Kinder touch | 44 pixels ke qareeb touch ke liye aaram se hai. | focus: 1
step: 3. Use padding | Padding hit area badhati hai bina text badhaye. | focus: 2
:::

### 4.1 24 CSS pixels

:::steps
title: 24 CSS pixels
subtitle: Jaise LinkedIn aur 24 CSS pixels
nodes: 24 | 44 | Hit area
captions: minimum | kinder | padding
pill: ok | focus
step: 1. The minimum | AA target kam se kam 24 by 24 CSS pixels hai. | focus: 0
step: 2. Kinder touch | 44 pixels ke qareeb touch ke liye aaram se hai. | focus: 1
step: 3. Use padding | Padding hit area badhati hai bina text badhaye. | focus: 2
:::

WCAG 2.2 ka target size minimum AA pe 24 by 24 CSS pixels hai, kuch exceptions ke saath jaise inline links ek sentence mein. Sample `min-height` aur `min-width` `2.75rem` rakhti hai. Root 16px ho to yeh 44px hai, jo touch ke liye aaramdaayak hai aur 24 se bada hai. Padding hit area ko badhati hai. Sirf font-size badhana text ko bada karta hai, button ke bahar ke click ko nahi. Icon-only button pe min-width zaroori hai, kyunki icon khud 16px ka ho sakta hai. Text wale button ki height padding se mil jati hai.

Targets ke beech thodi jagah rakho. Do buttons ek doosre se chipke hon to galat wala dab jata hai. Gap yahan madad karta hai. Inline link ko 44px block mat banao, warna line height tootegi. Woh exception hai. Navbar ka link, jo alag control hai, target size follow kare. CSS se `pointer-events: none` hit area ko mar deta hai. Use tab lagao jab element decorative ho aur uske neeche ka control click lena ho. Button pe none mat lagao.

### 4.2 visually hidden

:::steps
title: visually hidden
subtitle: Jaise LinkedIn aur visually hidden
nodes: Screen | Tree | none
captions: off screen | still there | removed
pill: ok | focus
step: 1. Off the screen | 1px aur clip text ko dikhate nahi. | focus: 0
step: 2. Still in the tree | Screen reader use padh sakta hai. | focus: 1
step: 3. none is different | display none tree se hata deta hai. | focus: 2
:::

Kabhi text screen pe nahi chahiye lekin screen reader ko chahiye. Jaise button ka visual text 'Connect' hai aur extra line batati hai ki yeh nayi profile nahi kholta. Sample woh extra line `.visually-hidden` mein rakhti hai. Pattern: `position: absolute` use flow se hataata hai. width aur height 1px, padding 0, margin -1px, overflow hidden, `clip-path: inset(50%)`, white-space nowrap, border 0. Yeh box ko itna chhota kar deta hai ki dikhta nahi, lekin accessibility tree mein rehta hai. Ise copy karte waqt ek property mat girao.

`display: none`, `visibility: hidden`, aur HTML `hidden` attribute content ko tree se hata dete hain. Woh tab sahi hain jab content kisi ke liye na ho. `aria-hidden="true"` ulta hai: dikhta hai, screen reader skip karta hai. Decorative icon pe yeh theek hai. Button ke text pe mat lagao. visually-hidden aur aria-hidden ko swap mat karo. Pehla sunai deta hai, doosra nahi. CSS se sab kuch none karke phir aria se wapas lane ki koshish mat karo. Jo tree mein nahi, woh wapas nahi aata.

Focus ring outline se hai, border se nahi, taaki layout na hile. Reduced motion animation hataati hai. visually-hidden screen se hata kar accessibility tree mein rakhta hai.

```css ProfileAction.css
.action {
  background: #0b3d91;
  color: #ffffff;
  min-height: 2.75rem;
  min-width: 2.75rem;
  padding: 0.5rem 0.75rem;
}
.action:focus-visible {
  outline: 3px solid #0b57d0;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .action {
    transition: none;
  }
}
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
```

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Normal text should aim for 4.5 to 1 contrast. | Normal text ka aim 4.5 to 1 hai.
line: Do not use color as the only signal. | Sirf rang se state mat batao.
line: Keep a visible ring on focus-visible. | focus-visible pe ring rakho.
line: Do not remove the outline unless another ring replaces it. | outline tab hatao jab doosra ring ho.
line: Honor prefers-reduced-motion. | prefers-reduced-motion ko maano.
line: A target should be at least 24 by 24 CSS pixels. | Target kam se kam 24 by 24 CSS pixels.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Contrast aur rang.** Contrast text color aur uske peeche ke color ka farak hai. WCAG AA normal text ke liye kam se kam 4.5 to 1 maangta hai. Large text, lagbhag 24px ya bold 18.5px se upar, 3 to 1 pe chal sakta hai. UI components ke border ya icon ke liye non-text contrast bhi 3 to 1 hai. Sample button `#ffffff` text aur `#0b3d91` background use karta hai. Yeh pair aksar strong hota hai, phir bhi aap use checker mein maapo. Aankh se 'kaafi gehra hai' bolna kaafi nahi. Gradient pe sabse kamzor jagah maapo.
- **2. Focus.** `:focus` har focus pe match karta hai, mouse click pe bhi. `:focus-visible` tab match karta hai jab browser ko ring dikhana chahiye, aksar keyboard se. Mouse user ko har click pe ring nahi chahiye. Keyboard user ko har stop pe ring chahiye. Isliye ring `:focus-visible` pe lagao. Sample `outline: 3px solid #0b57d0` aur `outline-offset: 2px` deti hai. Outline box ke bahar paint hota hai aur width ko nahi badalta. Border badalta hai, isliye focus pe border width badalne se layout hilta hai.
- **3. Reduced motion.** `@media (prefers-reduced-motion: reduce)` tab match karta hai jab user ne system mein kam motion maangi ho. Vestibular disorders wali kai log parallax aur bouncy animation se bimaar mehsoos karte hain. Aap unka choice CSS se maan sakte ho. Sample button ki transition ko none kar deti hai. Agar aapne `@keyframes` se hero ko slide kiya hai, us query mein `animation: none` likho. Query ko file ke baad rakho taaki woh pehle wali animation ko same specificity pe hara sake. Yeh width query jaisa hi cascade hai.
- **4. Target aur hiding.** WCAG 2.2 ka target size minimum AA pe 24 by 24 CSS pixels hai, kuch exceptions ke saath jaise inline links ek sentence mein. Sample `min-height` aur `min-width` `2.75rem` rakhti hai. Root 16px ho to yeh 44px hai, jo touch ke liye aaramdaayak hai aur 24 se bada hai. Padding hit area ko badhati hai. Sirf font-size badhana text ko bada karta hai, button ke bahar ke click ko nahi. Icon-only button pe min-width zaroori hai, kyunki icon khud 16px ka ho sakta hai. Text wale button ki height padding se mil jati hai.

## Practice Questions

1. Normal text ka contrast aim kya hai?

:::answer
**Jawab:** Kam se kam 4.5 to 1. Bada text 3 to 1 use kar sakta hai.

1. Pair ko checker mein maapo.
2. Gradient ki kamzor jagah maapo.
3. Placeholder gray aksar fail hota hai.

**Edges:** UI border ke liye non-text contrast 3 to 1 hai.
:::

2. outline none kab likh sakte ho?

:::answer
**Jawab:** Sirf tab jab usi rule mein doosra visible ring ho.

1. :focus-visible keyboard ring ke liye hai.
2. outline layout nahi hilata.
3. Border width focus pe hilata hai.

**Edges:** Baad wali rule outline none pehle wali ring ko hara sakti hai.
:::

3. Positive tabindex kyun nahi?

:::answer
**Jawab:** Woh source order ko todta hai. Button aur link ko tabindex ki zarurat nahi.

1. tabindex 0 non-focusable ko order mein lata hai.
2. tabindex -1 tab se hata kar script focus deta hai.
3. Visual order focus order nahi hai.

**Edges:** display none focusable ko tab order se nikal deta hai.
:::

4. prefers-reduced-motion kya padhta hai?

:::answer
**Jawab:** User ki system setting, jab unhone kam motion maangi ho.

1. Query ke andar animation none ya transition none likho.
2. Query ko file mein baad mein rakho.
3. Decorative motion band karo.

**Edges:** 0.01ms trick sirf animationend event ke liye hai.
:::

5. Target size ka AA minimum kya hai?

:::answer
**Jawab:** 24 by 24 CSS pixels. Touch ke liye 44 ke qareeb zyada aaram hai.

1. min-width aur min-height ya padding se area banao.
2. Icon-only button ko min-width chahiye.
3. Inline sentence links exception hain.

**Edges:** pointer-events none hit area ko hata deta hai.
:::

6. visually-hidden aur display none mein farak kya hai?

:::answer
**Jawab:** visually-hidden screen se hata kar tree mein rakhta hai. none tree se bhi hata deta hai.

1. Pattern mein clip aur 1px size hai.
2. aria-hidden dikhta hai aur sunai nahi deta.
3. Dono ko swap mat karo.

**Edges:** hidden attribute bhi tree se hataata hai.
:::

## Assignment

ProfileAction.html mein ek button type button banao jiska text Connect ho. CSS mein background gehra aur text white rakho, aur checker mein contrast 4.5 to 1 confirm karo. min-height aur min-width 2.75rem do. :focus-visible pe 3px outline aur outline-offset lagao. outline none kahin mat likho. prefers-reduced-motion reduce mein transition none karo. Ek visually-hidden paragraph likho jo button ka extra matlab de. Keyboard se Tab dabakar ring dekho. Phir display none se us paragraph ko replace karke note karo ki tree se hatna aur screen se hatna alag hai.

## Q&A

:::qa
Text contrast ka AA number kya hai?
---
Normal text ke liye 4.5 to 1. Large text, lagbhag 24px ya bold 18.5px, 3 to 1. UI ke non-text parts ke liye bhi 3 to 1. Ratio ko checker se maapo.

Placeholder gray aksar fail karta hai. Gradient pe kamzor jagah maapo. Rang ke saath text hona chahiye, sirf red border nahi.
:::

:::qa
Focus ring ke liye outline kyun?
---
outline box ke bahar paint hota hai aur layout ki width nahi badalta. Border width badalta hai, isliye neighbors hilte hain. :focus-visible keyboard ke liye ring rakhta hai.

outline none sirf tab jab doosra ring usi rule mein ho. Default outline, khali none se behtar hai. Ring ka contrast bhi background se maapo.
:::

:::qa
tabindex positive kya bigadta hai?
---
Woh source order ko todkar apna order laga deta hai. Button aur link pehle se focusable hain. Unpe tabindex mat likho.

0 non-focusable ko order mein laata hai. -1 tab se hata kar script focus deta hai. CSS order property bhi focus ko HTML order se nahi hatati.
:::

:::qa
Reduced motion query kahan likhte ho?
---
File mein animation ke baad, taaki same specificity pe none jeet sake. Andar animation none ya transition none. Decorative hover ko bhi band karo.

0.01ms duration sirf tab jab JavaScript animationend sun raha ho. CSS seekhte waqt none seedha hai. Essential loading chhoti reh sakti hai.
:::

:::qa
24px aur 44px target mein kya farak hai?
---
24 by 24 CSS pixels AA minimum hai. 2.75rem, root 16px pe 44px, touch ke liye zyada aaram hai. Dono ko padding ya min-width se banao.

Inline links ek sentence mein exception hain. Alag navbar link exception nahi hai. pointer-events none hit area mita deta hai.
:::

:::qa
visually-hidden display none se kaise alag hai?
---
visually-hidden 1px clip karke screen se hataata hai aur accessibility tree mein rakhta hai. display none, visibility hidden, aur hidden attribute tree se hataate hain.

aria-hidden visual rakhta hai aur speech hataata hai. Use decorative icon pe lagao, button ke text pe nahi. Dono patterns ko swap mat karo.
:::

