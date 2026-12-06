---
title: "Text aur links"
slug: text-and-links
section: html-css
code: none
description: "Headings, paragraphs, lists, links, emphasis, aur images ka sahi HTML."
tags: [html, headings, links, images]
---

## Introduction

Ab document ka skeleton aapke paas hai. Is chapter mein us body ke andar words aate hain. Heading level batati hai ki kaun sa title bada topic hai aur kaun sa uske andar ka hissa hai. Paragraph ek vichaar ko alag rakhta hai. List kai chhoti cheezon ko ek group mein rakhti hai. Link visitor ko doosre address pe le jata hai. Image ke saath text alternative hota hai, kyunki har koi picture nahi dekh pata.

Yeh chapter zero se likhta hai, isliye har tag ka kaam alag se bola jayega. Screen pe bold dikhna aur HTML mein importance batana ek hi cheez nahi hai. `b` sirf dikhta bold hai. `strong` kehta hai ki yeh words zaroori hain. `br` nayi line todta hai, lekin naya paragraph nahi banata. In farakon ko abhi pakad loge to baad ki CSS sirf rang badlegi, matlab nahi.

## 1. Headings aur paragraphs

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato jaisa list page headings, links, aur images se banta hai. Yeh Zomato ka private page nahi hai, sirf seekhne ka example hai.
en: A list page like Zomato is built from headings, links, and images. This is a teaching example, not a private page from Zomato.
:::

:::steps
title: Headings aur paragraphs
subtitle: Jaise Zomato ek restaurant ka title dikhaye
nodes: h1 | h2 | h3
captions: page | section | detail
pill: ok | focus
step: 1. One page title | h1 poore page ka mukhya title hota hai. | focus: 0
step: 2. A section title | h2 us page ke ek hisse ka title hota hai. | focus: 1
step: 3. A smaller title | h3 us hisse ke andar ka chhota title hota hai. | focus: 2
:::

### 1.1 Heading levels

:::steps
title: Heading levels
subtitle: Jaise Zomato aur Heading levels
nodes: h1 | h2 | h3
captions: page | section | detail
pill: ok | focus
step: 1. One page title | h1 poore page ka mukhya title hota hai. | focus: 0
step: 2. A section title | h2 us page ke ek hisse ka title hota hai. | focus: 1
step: 3. A smaller title | h3 us hisse ke andar ka chhota title hota hai. | focus: 2
:::

Heading elements h1 se h6 tak hote hain. Number level hai, size nahi. h1 page ka sabse upar wala topic hota hai. Ek page pe ek h1 rakhna saaf hota hai, taaki screen reader ko pata ho ki document kis baare mein hai. h2 us topic ke bade hisse hain, jaise cuisine ka naam. h3 us hisse ke andar ka subtopic hai, jaise ek restaurant. Level skip mat karo. h1 ke baad seedha h3 likhoge to outline mein ek step gayab ho jata hai. CSS baad mein size badal sakti hai, lekin level ka matlab wahi rehta hai.

Heading ke andar poora paragraph mat daalo. Heading chhota title hota hai. Uske neeche p mein detail hoti hai. Log aksar h1 ko sirf bada font samajh lete hain aur har bold line ko h1 bana dete hain. Usse outline tooti hai. Agar aapko sirf visual size chahiye, woh CSS ka kaam hai, naya heading level nahi. Menu page pe h1 'Open kitchens' ho sakta hai, h2 'South Indian', aur har restaurant ka naam h3. Yeh outline visitor aur assistive tech dono ke liye padhne layak hoti hai.

Is file mein headings, paragraphs, ek list, ek link, aur ek image hai. Yeh run nahi hoti. Tags ka order padho.

```html CityList.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Open kitchens</title>
</head>
<body>
  <h1>Open kitchens</h1>
  <p>Places serving lunch near you.</p>
  <h2>South Indian</h2>
  <ul>
    <li>Idli</li>
    <li>Dosa</li>
  </ul>
  <p>See the <a href="https://www.zomato.com">full list</a>.</p>
  <img src="plate.jpg" alt="A plate of idli with chutney">
</body>
</html>
```

### 1.2 Paragraph aur line break

:::steps
title: Paragraph aur line break
subtitle: Jaise Zomato aur Paragraph aur line break
nodes: p | Space | br
captions: thought | collapse | rare
pill: ok | focus
step: 1. One thought | p ek vichaar ko alag element banata hai. | focus: 0
step: 2. Spaces collapse | Source ki kai spaces screen pe ek space ban jati hain. | focus: 1
step: 3. Break rarely | br sirf tab jab line break hi content ho. | focus: 2
:::

p element ek paragraph hai. Naya vichaar naya p hota hai. Source file mein aap jo blank line chhodte ho, woh browser ke liye naya paragraph nahi banti jab tak aap naya p na likho. HTML text mein kai spaces aur nayi lines collapse ho kar ek space ban jati hain. Isi liye aap file ko indent kar sakte ho aur visitor ko woh indent nahi dikhta. Agar aap pre tag use karo to spaces reh jaati hain, lekin pre code ya poem ke liye hai, normal menu text ke liye nahi.

br ek void element hai jo line todta hai. Address ke andar alag lines ke liye woh theek ho sakta hai. Do dishes ke beech das br lagana galat hai. Woh list ya do paragraphs hone chahiye. CSS margin se paragraphs ke beech ka gap control hota hai, br se nahi. Jab aap br se gap banate ho, to screen reader ko bekaar breaks sunai dete hain aur CSS se gap badalna mushkil ho jata hai. Paragraph ko paragraph rehne do.

## 2. Lists

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato jaisa list page headings, links, aur images se banta hai. Yeh Zomato ka private page nahi hai, sirf seekhne ka example hai.
en: A list page like Zomato is built from headings, links, and images. This is a teaching example, not a private page from Zomato.
:::

:::steps
title: Lists
subtitle: Jaise Zomato ek dish list dikhaye
nodes: ul | ol | li
captions: bullets | numbers | item
pill: ok | focus
step: 1. Unordered | ul tab jab order matter na kare. | focus: 0
step: 2. Ordered | ol tab jab pehla, doosra, teesra matter kare. | focus: 1
step: 3. Each item | li ek item hai, list khud nahi. | focus: 2
:::

### 2.1 ul aur ol

:::steps
title: ul aur ol
subtitle: Jaise Zomato aur ul aur ol
nodes: ul | ol | li
captions: bullets | numbers | item
pill: ok | focus
step: 1. Unordered | ul tab jab order matter na kare. | focus: 0
step: 2. Ordered | ol tab jab pehla, doosra, teesra matter kare. | focus: 1
step: 3. Each item | li ek item hai, list khud nahi. | focus: 2
:::

ul unordered list hai. Isme items ka order matlab nahi rakhta, jaise ek thali ke sides. ol ordered list hai. Isme order matlab rakhta hai, jaise recipe ke steps. Dono ke bacche li hote hain, list item. Seedha text ul ke andar mat likho. Har item apne li mein hona chahiye. Browser ul ko bullets deta hai aur ol ko numbers, user agent stylesheet se. Woh numbers aapke content ka hissa nahi hote. CSS unhe hata sakti hai, lekin list phir bhi list rehti hai assistive tech ke liye.

Nested list ka matlab hai ek li ke andar doosri list. Pehle item ka text likho, phir andar wali ul. Andar wali list us item ka child hai, sibling nahi. Galat nesting yahan bhi tree ko todti hai. Menu mein cuisine ul ho sakti hai aur uske ek li ke andar dishes ki ul. Yeh headings se alag hai. Heading outline banati hai. List items ka group banati hai. Dono ek page pe saath reh sakte hain: h2 section ka naam, uske neeche ul us section ki dishes.

### 2.2 Description list

:::steps
title: Description list
subtitle: Jaise Zomato aur Description list
nodes: dl | dt | dd
captions: pairs | name | detail
pill: ok | focus
step: 1. The pair list | dl naam aur uski detail ka group hai. | focus: 0
step: 2. The name | dt term hai, jaise dish ka naam. | focus: 1
step: 3. The detail | dd us term ki explanation hai. | focus: 2
:::

dl description list hai. Yeh bullets ke liye nahi hai. Yeh naam aur uske matlab ke pairs ke liye hai. dt description term hai, jaise 'Idli'. dd description detail hai, jaise 'Steamed rice cakes'. Ek dt ke baad ek ya zyada dd ho sakte hain. Restaurant page pe timing, price, aur address isi shape mein ho sakte hain jab woh ek term ki details hon. Agar aapke paas sirf ek column of names hai, ul kaafi hai. dl tab chuno jab har naam ke saath ek explanation ho.

dl ko table mat banao. Table rows aur columns ke data ke liye hota hai, jab header cells hon. Do words ko side by side dikhana CSS ka kaam ho sakta hai, lekin HTML mein unka relation dt aur dd se clear hota hai. Screen reader description list ko announce kar sakta hai. Agar aap divs se fake definition banaoge, woh relation gayab ho jata hai. Shuruat mein teen tags yaad rakho: dl group hai, dt naam hai, dd detail hai.

## 3. Links

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato jaisa list page headings, links, aur images se banta hai. Yeh Zomato ka private page nahi hai, sirf seekhne ka example hai.
en: A list page like Zomato is built from headings, links, and images. This is a teaching example, not a private page from Zomato.
:::

:::steps
title: Links
subtitle: Jaise Zomato ek restaurant link dikhaye
nodes: a | href | Text
captions: element | address | label
pill: ok | focus
step: 1. The anchor | a element link hai jab uspe href ho. | focus: 0
step: 2. The address | href absolute ya relative address hota hai. | focus: 1
step: 3. The visible words | Link ka text bataye ki click kahan le jayega. | focus: 2
:::

### 3.1 href

:::steps
title: href
subtitle: Jaise Zomato aur href
nodes: a | href | Text
captions: element | address | label
pill: ok | focus
step: 1. The anchor | a element link hai jab uspe href ho. | focus: 0
step: 2. The address | href absolute ya relative address hota hai. | focus: 1
step: 3. The visible words | Link ka text bataye ki click kahan le jayega. | focus: 2
:::

a anchor element hai. Jab uspe href attribute hota hai, to woh link ban jata hai. href ka value address hai. Absolute address `https://` se shuru hota hai aur poori jagah batata hai. Relative address isi site ki doosri file ho sakti hai, jaise `menu.html` ya `places/pune.html`. `#lunch` same page ke ek id pe le jata hai, jab ek element ka id lunch ho. Bina href ke a kahin navigate nahi karta. Link ka visible text 'click here' mat likho. 'Full list' ya 'Pune restaurants' likho, taaki text akela bhi samajh aaye.

Link ke text ko surrounding sentence se alag padh kar check karo. Screen reader kabhi sirf links ki list padhta hai. 'Here' aur 'more' us list mein bekaar hote hain. Same words ki do links alag jagah na le jayein. Agar do restaurants hain, dono links pe naam likho. href ko javascript: se mat shuru karo. Woh address nahi, ek purana pattern hai jo keyboard aur security dono ko nuksan karta hai. Asli page ka address href mein rakho.

### 3.2 Nayi tab aur rel

:::steps
title: Nayi tab aur rel
subtitle: Jaise Zomato aur Nayi tab aur rel
nodes: Same tab | target | rel
captions: default | blank | noopener
pill: ok | focus
step: 1. Stay by default | Bina target ke link isi tab mein khulta hai. | focus: 0
step: 2. New tab is a choice | target _blank nayi tab maangta hai. | focus: 1
step: 3. Add rel | rel noopener us nayi tab ko safe rakhta hai. | focus: 2
:::

Default yeh hai ki link isi tab mein khule. Visitor back button se laut sakta hai. `target="_blank"` nayi tab maangta hai. Yeh har link pe mat lagao. Nayi tab tab theek hai jab visitor ko current page khona nahi chahiye, jaise ek payment step ke beech external help. Jab aap _blank use karo, `rel="noopener"` bhi likho. Nopener nayi page ko `window.opener` se purani page pe control pane se rokta hai. Modern browsers aksar yeh protection _blank pe khud laga dete hain, phir bhi rel likhna clear hai.

rel attribute relation batata hai. Stylesheet link pe rel="stylesheet" hota hai, jo anchor se alag hai. Anchor pe noreferrer bhi ho sakta hai, jo referrer header hata deta hai. Shuruat ke liye same-tab links rakho jab tak nayi tab ki wajah clear na ho. Link ko button mat samajhna. Agar click se koi naya address nahi khulta aur sirf page pe action hota hai, woh baad ke semantic chapter ka button hai. Yahan a sirf navigation hai.

## 4. Emphasis aur images

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato jaisa list page headings, links, aur images se banta hai. Yeh Zomato ka private page nahi hai, sirf seekhne ka example hai.
en: A list page like Zomato is built from headings, links, and images. This is a teaching example, not a private page from Zomato.
:::

:::steps
title: Emphasis aur images
subtitle: Jaise Zomato ek plate ki image dikhaye
nodes: strong | em | Not style
captions: important | stress | css
pill: ok | focus
step: 1. Importance | strong ka matlab importance hai. | focus: 0
step: 2. Stress | em ka matlab stress hai, jaise bolte waqt zor. | focus: 1
step: 3. Style is separate | Bold dikhana CSS ka kaam hai. | focus: 2
:::

### 4.1 strong aur em

:::steps
title: strong aur em
subtitle: Jaise Zomato aur strong aur em
nodes: strong | em | Not style
captions: important | stress | css
pill: ok | focus
step: 1. Importance | strong ka matlab importance hai. | focus: 0
step: 2. Stress | em ka matlab stress hai, jaise bolte waqt zor. | focus: 1
step: 3. Style is separate | Bold dikhana CSS ka kaam hai. | focus: 2
:::

strong element strong importance batata hai. 'Kitchen closed' jaise warning isi mein ho sakti hai. em element stress batata hai, jaise sentence ka woh hissa jispe aap bolte waqt zor doge. Browser strong ko aksar bold dikhata hai aur em ko italic, lekin yeh default style hai, matlab nahi. b element sirf bold style ke liye purana hai, bina importance ke. i element italic ke liye hai, jaise ek taxanomic name, bina stress ke. Jab matlab importance ho, strong likho. Jab sirf rang ya weight chahiye, CSS likho.

Emphasis ko poore paragraph pe mat lagao. Agar sab strong hai to kuch strong nahi hai. Ek do shabd kaafi hote hain. Heading already importance rakhti hai, uske andar strong aksar extra hota hai. Screen reader strong aur em ko alag voice de sakta hai. Agar aap span ko CSS se bold karoge, to dikhne mein farak nahi padega, lekin importance announce nahi hogi. Isliye pehle socho: kya yeh matlab hai ya sirf dikhawa. Matlab ho to strong ya em. Dikhawa ho to CSS.

### 4.2 img aur alt

:::steps
title: img aur alt
subtitle: Jaise Zomato aur img aur alt
nodes: src | alt | Empty alt
captions: file | words | decorative
pill: ok | focus
step: 1. Point at the file | src image file ka address hai. | focus: 0
step: 2. Write the alternative | alt woh text hai jo image ki jagah kaam aaye. | focus: 1
step: 3. Decorative is empty | Sirf decoration ho to alt khali string ho. | focus: 2
:::

img ek void element hai. src attribute file ka address hai, relative ya absolute. alt attribute text alternative hai. Yeh caption nahi hai. Caption alag p ya figure aur figcaption mein hota hai. alt woh words hain jo image load na ho to dikhte hain, aur jo screen reader bolta hai. 'A plate of idli with chutney' achha alt hai jab picture mein yahi dikh raha ho. 'image', 'photo', ya file ka naam kharab alt hai, kyunki woh jaankari nahi deta. Alt ko surrounding text se mat dohrao agar wahi baat paragraph mein hai.

Agar image sirf decoration hai aur koi jaankari nahi deti, to `alt=""` likho. Khali alt ka matlab hai screen reader ise skip kare. Alt attribute ko gayab mat chhodo. Missing alt aur empty alt alag hain. Missing alt pe kuch tools file naam padh dete hain. Width aur height attributes image ka size pehle se bata sakte hain, taaki page load pe jump na kare. CSS mein `max-width: 100%` aur `height: auto` image ko chhote screen pe shrink karte hain. Yeh CSS neeche di hai. HTML mein alt pehle sahi karo.

Yeh CSS headings, links, aur images ko alag rules deti hai. Browser is file ko yahan execute nahi karta.

```css CityList.css
h1 {
  font-size: 2rem;
  line-height: 1.2;
}
h2 {
  font-size: 1.4rem;
}
a {
  color: #0b57d0;
}
img {
  max-width: 100%;
  height: auto;
}
```

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A heading level is an outline, not a font size. | h1 outline hai, size CSS hai.
line: A new thought is a new paragraph. | Naya vichaar naya p hai.
line: Use a list when you have several items. | Kai items hon to list.
line: Link text should name the destination. | Link ka text jagah bataye.
line: Strong means importance, not just bold. | strong importance hai.
line: Every image needs an alt, even if it is empty. | Har img pe alt, khali bhi chalega agar decoration ho.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Headings aur paragraphs.** Heading elements h1 se h6 tak hote hain. Number level hai, size nahi. h1 page ka sabse upar wala topic hota hai. Ek page pe ek h1 rakhna saaf hota hai, taaki screen reader ko pata ho ki document kis baare mein hai. h2 us topic ke bade hisse hain, jaise cuisine ka naam. h3 us hisse ke andar ka subtopic hai, jaise ek restaurant. Level skip mat karo. h1 ke baad seedha h3 likhoge to outline mein ek step gayab ho jata hai. CSS baad mein size badal sakti hai, lekin level ka matlab wahi rehta hai.
- **2. Lists.** ul unordered list hai. Isme items ka order matlab nahi rakhta, jaise ek thali ke sides. ol ordered list hai. Isme order matlab rakhta hai, jaise recipe ke steps. Dono ke bacche li hote hain, list item. Seedha text ul ke andar mat likho. Har item apne li mein hona chahiye. Browser ul ko bullets deta hai aur ol ko numbers, user agent stylesheet se. Woh numbers aapke content ka hissa nahi hote. CSS unhe hata sakti hai, lekin list phir bhi list rehti hai assistive tech ke liye.
- **3. Links.** a anchor element hai. Jab uspe href attribute hota hai, to woh link ban jata hai. href ka value address hai. Absolute address `https://` se shuru hota hai aur poori jagah batata hai. Relative address isi site ki doosri file ho sakti hai, jaise `menu.html` ya `places/pune.html`. `#lunch` same page ke ek id pe le jata hai, jab ek element ka id lunch ho. Bina href ke a kahin navigate nahi karta. Link ka visible text 'click here' mat likho. 'Full list' ya 'Pune restaurants' likho, taaki text akela bhi samajh aaye.
- **4. Emphasis aur images.** strong element strong importance batata hai. 'Kitchen closed' jaise warning isi mein ho sakti hai. em element stress batata hai, jaise sentence ka woh hissa jispe aap bolte waqt zor doge. Browser strong ko aksar bold dikhata hai aur em ko italic, lekin yeh default style hai, matlab nahi. b element sirf bold style ke liye purana hai, bina importance ke. i element italic ke liye hai, jaise ek taxanomic name, bina stress ke. Jab matlab importance ho, strong likho. Jab sirf rang ya weight chahiye, CSS likho.

## Practice Questions

1. h1 aur h2 ka farak kya hai?

:::answer
**Jawab:** h1 page ka mukhya title hai. h2 uske andar ek bade hisse ka title hai.

1. Number level hai, font size nahi.
2. Level skip mat karo.
3. CSS size badal sakti hai, outline nahi.

**Edges:** Ek page pe kai h1 outline ko bikhra dete hain.
:::

2. ul aur ol kab chunte ho?

:::answer
**Jawab:** ul jab order matter na kare. ol jab steps ka order matter kare.

1. Dono ke items li mein hote hain.
2. Bullets aur numbers browser ka default hai.
3. Nested list li ke andar honi chahiye.

**Edges:** Sirf naam aur detail ho to dl socho, ul nahi.
:::

3. Link ka visible text kaisa hona chahiye?

:::answer
**Jawab:** Text akela bataye ki click kahan le jayega. 'Click here' kaafi nahi hai.

1. href address hai.
2. Relative aur absolute dono valid hain.
3. Same words ki do links alag destination na hon.

**Edges:** Bina href ke a navigate nahi karta.
:::

4. target _blank ke saath kya likhna chahiye?

:::answer
**Jawab:** rel="noopener" likho, taaki nayi page purani page ko control na kar sake.

1. Default same tab hai.
2. Nayi tab har link pe mat kholo.
3. noopener relation ka naam hai.

**Edges:** Modern browsers aksar yeh protection khud laga dete hain, phir bhi rel clear hai.
:::

5. strong aur b mein kya farak hai?

:::answer
**Jawab:** strong importance hai. b sirf bold dikhne ka purana tarika hai.

1. em stress hai, italic default sirf style hai.
2. Poore paragraph ko strong mat banao.
3. Sirf weight chahiye to CSS use karo.

**Edges:** Screen reader strong ko announce kar sakta hai, span ke bold ko nahi.
:::

6. alt khali kab hota hai?

:::answer
**Jawab:** Jab image sirf decoration ho aur koi jaankari na de, tab alt="" hota hai.

1. Informative image ka alt scene batata hai.
2. Missing alt aur empty alt alag hain.
3. Alt caption nahi hai.

**Edges:** File naam ya sirf photo shabd kharab alt hai.
:::

## Assignment

CityList.html banao. Ek h1, do h2, har h2 ke neeche ek ul with do li, aur ek paragraph mein absolute link hon. Link ka text destination bataye, click here nahi. Ek img lagao jiska alt plate ko describe kare, aur ek decorative img jiska alt khali ho. CityList.css mein h1 aur h2 ka font-size alag rakho, link ka color do, aur img ko max-width 100 percent do. Browser mein kholkar heading outline aur image ka alt missing state soch kar check karo.

## Q&A

:::qa
Heading level size ke baare mein hai ya outline ke baare mein?
---
Level outline ke baare mein hai. h1 page ka top topic hai, h2 uska hissa, h3 us hisse ka detail. Browser default mein bade number ko chhota font de sakta hai, lekin woh style hai.

Size badalne ke liye CSS use karo. Level skip mat karo, varna outline mein gap aa jata hai. Ek hi h1 rakhna page ko clear rakhta hai.
:::

:::qa
HTML spaces ko kaise treat karta hai?
---
Normal text mein kai spaces aur newlines collapse ho kar ek space ban jaate hain. Isliye indent sirf aapke padhne ke liye hai. Blank line apne aap naya paragraph nahi banati.

Naya vichaar naya p hona chahiye. br sirf tab jab line break khud content ho, jaise address ki alag lines. pre spaces ko retain karta hai, lekin woh code ya poem ke liye hai.
:::

:::qa
ul, ol, aur dl kaun sa kaam karte hain?
---
ul unordered items ke liye hai, jahan order matlab na rakhe. ol ordered steps ke liye hai. Dono ke children li hote hain. dl naam aur detail ke pairs ke liye hai, dt aur dd ke saath.

Bullets aur numbers user agent style hain. Unhe CSS se hataoge to list ka matlab nahi hat-ta. Nested list ko li ke andar rakho.
:::

:::qa
Achha link text kya hota hai?
---
Achha link text akela padhne pe destination batata hai. 'Pune restaurants' achha hai. 'Click here' kharab hai, kyunki links ki list mein yeh bekaar ho jata hai. href pe absolute ya relative address hota hai.

Same tab default hai. target _blank ke saath rel noopener likho. javascript: href mat use karo. Agar click navigation nahi karta, to a ki jagah button socho.
:::

:::qa
strong aur em CSS se kaise alag hain?
---
strong importance mark karta hai. em stress mark karta hai. Browser unhe bold aur italic dikha sakta hai, lekin matlab style nahi hai. b aur i zyada tar sirf dikhawa hain.

Sirf weight ya color chahiye to CSS use karo. Poori line ko strong mat banao. Screen reader strong aur em ko alag treat kar sakta hai, ek bold span ko nahi.
:::

:::qa
Image ka alt kaise likhte ho?
---
alt text alternative hai, caption nahi. Jo picture mein informational hai, use chhote words mein likho. 'A plate of idli with chutney' tab sahi hai jab yahi scene ho. 'photo' ya file naam sahi nahi.

Decorative image ka alt khali string hota hai, taaki screen reader skip kare. Attribute ko hatao mat. Figure aur figcaption caption ke liye hain jab aapko visible caption chahiye.
:::

