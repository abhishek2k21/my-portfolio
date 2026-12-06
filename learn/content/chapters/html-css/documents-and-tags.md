---
title: "Documents aur tags"
slug: documents-and-tags
section: html-css
code: none
description: "HTML document kya hota hai, element aur attribute ka matlab, aur tags kaise nest hote hain."
tags: [html, element, attribute, doctype]
---

## Introduction

HTML woh text hai jisme aap page ka matlab likhte ho, uska rang nahi. Element page ka ek tukda hota hai, jaise heading ya paragraph. Attribute us tukde par ek fact hota hai, jaise page ki language. Is chapter mein aap zero se ek chhota document banayenge. Aap dekhenge ki tags kaise khulte hain, kaise band hote hain, aur browser unse ek tree kyun banata hai. Koi purana page banana zaroori nahi hai.

Browser aapki file ko picture ki tarah nahi padhta. Woh tags dhundhta hai, unka naam note karta hai, aur content ko unke andar rakhta hai. Agar aap tag ka naam galat likhoge to browser andaza lagata hai, aur andaza aksar aapke irade se alag hota hai. Isliye pehle sahi shabd seekho: element, tag, attribute, aur document. Baad ke CSS chapters inhi tukdon ko select karenge. Abhi sirf structure.

## 1. Page ek document hai

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy jaisa menu page HTML elements se banta hai jo browser padh sake. Yeh Swiggy ka private design nahi hai, sirf seekhne ka public example hai.
en: A menu page like Swiggy is built from HTML elements a browser can read. This is a public teaching sketch, not a private design from Swiggy.
:::

:::steps
title: Page ek document hai
subtitle: Jaise Swiggy ek menu document dikhaye
nodes: Element | Tags | Content
captions: piece | marks | text
pill: ok | focus
step: 1. Name the piece | Element page ka ek tukda hota hai, jaise heading. | focus: 0
step: 2. Mark it in the file | Tags us tukde ka start aur end likhte hain. | focus: 1
step: 3. Keep the words inside | Content woh text hai jo visitor padhta hai. | focus: 2
:::

### 1.1 Element kya hota hai

:::steps
title: Element kya hota hai
subtitle: Jaise Swiggy aur Element kya hota hai
nodes: Element | Tags | Content
captions: piece | marks | text
pill: ok | focus
step: 1. Name the piece | Element page ka ek tukda hota hai, jaise heading. | focus: 0
step: 2. Mark it in the file | Tags us tukde ka start aur end likhte hain. | focus: 1
step: 3. Keep the words inside | Content woh text hai jo visitor padhta hai. | focus: 2
:::

Element HTML document ka ek tukda hota hai. Heading ek element hai, paragraph ek element hai, aur link bhi ek element hai. Har element ka ek type hota hai, aur woh type tag name se likha jata hai. Zyadatar elements mein start tag, content, aur end tag hota hai. Browser tags ko screen pe nahi dikhata. Woh type padhkar faisla karta hai ki yeh tukda heading hai ya paragraph, phir content dikhata hai. Jab log tag aur element ko ek hi shabd bolte hain, toh woh qareeb hain, lekin element khud tukda hai aur tags file ke nishaan hain.

Ek paragraph element ka naam p hota hai. Aap likhte ho opening p tag, phir sentence, phir closing p tag. Opening tag mein naam angle brackets ke andar hota hai. Closing tag mein naam se pehle ek slash hota hai. Beech ka sentence content hai. Agar aap sirf tags likhoge aur content khali chhodoge, to element phir bhi maujood hota hai, bas visitor ko words nahi milte. Menu page pe h1 aaj ka title ho sakta hai aur p ek dish ka line ho sakta hai. Dono alag elements hain, isliye browser unhe alag treat karta hai.

### 1.2 Sabse chhota document

:::steps
title: Sabse chhota document
subtitle: Jaise Swiggy aur Sabse chhota document
nodes: Doctype | Head | Body
captions: mode | facts | visible
pill: ok | focus
step: 1. Ask for standards mode | Doctype browser se standards mode maangta hai. | focus: 0
step: 2. Keep facts in the head | Head mein title aur charset hote hain, jo body mein nahi dikhte. | focus: 1
step: 3. Put visible text in the body | Body mein woh elements hain jo visitor padhta hai. | focus: 2
:::

Ek khara document doctype se shuru hota hai. `<!DOCTYPE html>` browser se kehta hai ki yeh modern HTML hai aur standards mode use karo. Standards mode ka matlab hai ki CSS ke rules woh hain jo aaj ke spec mein hain. Purana quirks mode alag guesses karta hai, isliye doctype mat bhoolna. Uske baad root element html hota hai. Uske andar do bache hote hain: head aur body. Yeh order yaad rakho, kyunki har page yahi skeleton use karta hai, chahe woh menu ho ya ticket.

Head page ke baare mein facts rakhta hai, jo visitor ke main view mein nahi dikhte. `charset` utf-8 isliye hota hai taaki rupee sign aur kai languages ke letters sahi aayen. `title` browser tab ka text hota hai. Woh h1 nahi hai. h1 body mein hota hai aur page pe bada heading dikhta hai. Body mein visible elements aate hain. Neeche wali file yahi skeleton hai. Link tag ek CSS file ka naam deta hai. CSS alag file mein rehti hai taaki structure aur rang mix na ho jayein.

Yeh poora chhota document hai. Doctype, html, head, aur body ek saath dekho. Link tag alag CSS file ko bulata hai. Yeh file yahan run nahi hoti.

```html MenuPage.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Today's menu</title>
  <link rel="stylesheet" href="MenuPage.css">
</head>
<body>
  <h1>Today's menu</h1>
  <p>Idli, dosa, and filter coffee.</p>
</body>
</html>
```

## 2. Tags khulte aur band hote hain

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy jaisa menu page HTML elements se banta hai jo browser padh sake. Yeh Swiggy ka private design nahi hai, sirf seekhne ka public example hai.
en: A menu page like Swiggy is built from HTML elements a browser can read. This is a public teaching sketch, not a private design from Swiggy.
:::

:::steps
title: Tags khulte aur band hote hain
subtitle: Jaise Swiggy ek dish ka paragraph dikhaye
nodes: Open | Inside | Close
captions: start | content | end
pill: ok | focus
step: 1. Open the element | Start tag element ka type batata hai. | focus: 0
step: 2. Put content inside | Content start aur end ke beech hota hai. | focus: 1
step: 3. Close with a slash | End tag slash ke saath wahi naam dohrata hai. | focus: 2
:::

### 2.1 Start tag aur end tag

:::steps
title: Start tag aur end tag
subtitle: Jaise Swiggy aur Start tag aur end tag
nodes: Open | Inside | Close
captions: start | content | end
pill: ok | focus
step: 1. Open the element | Start tag element ka type batata hai. | focus: 0
step: 2. Put content inside | Content start aur end ke beech hota hai. | focus: 1
step: 3. Close with a slash | End tag slash ke saath wahi naam dohrata hai. | focus: 2
:::

Start tag element kholta hai. Usme tag ka naam hota hai, aur kabhi kabhi attributes bhi. End tag wahi naam slash ke saath dohrata hai aur element band karta hai. Paragraph ke liye start `<p>` hota hai aur end `</p>` hota hai. Heading ke liye `<h1>` aur `</h1>` hote hain. Naam same hona chahiye. Agar aap `<p>` kholkar `</h1>` band karoge to woh sahi paragraph nahi banta. Browser repair karne ki koshish karta hai, aur repair aapke soch se alag ho sakti hai.

Kuch elements void hote hain. Unka koi end tag nahi hota aur unke andar content nahi hota. `meta`, `link`, `img`, `input`, `br`, aur `hr` void hain. Aap unhe `<meta charset="utf-8">` ki tarah likhte ho. HTML mein end pe slash zaroori nahi hai. `<br>` ek line break hai, lekin naye paragraphs ke liye `br` ki line mat lagana. Naya vichaar naya `p` hota hai. Void element ko parent mat samajhna. Woh leaf hai, uske bacche nahi hote.

### 2.2 Parent aur child

:::steps
title: Parent aur child
subtitle: Jaise Swiggy aur Parent aur child
nodes: Parent | Child | Order
captions: outer | inner | close
pill: ok | focus
step: 1. Outer element | Parent woh element hai jo doosre ko hold karta hai. | focus: 0
step: 2. Inner element | Child parent ke start aur end ke beech hota hai. | focus: 1
step: 3. Close inside first | Pehle child band karo, phir parent. | focus: 2
:::

Jab ek element doosre ke andar hota hai, to bahar wala parent hota hai aur andar wala child. Body kai paragraphs ka parent ho sakta hai. Strong ek paragraph ka child ho sakta hai jab aap ek shabd ko bold meaning dena chahte ho. Nesting ka rule seedha hai: jo tag baad mein khula, woh pehle band hota hai. Sahi likhai `<p><strong>hot</strong></p>` hai. Galat likhai `<p><strong>hot</p></strong>` hai, kyunki strong abhi khula tha jab p band ho gaya. Browser is galati ko chhupane ki koshish karta hai, isliye screen theek dikh sakti hai aur tree phir bhi ajeeb hota hai.

Tree sochne ka tarika hai, picture nahi. Root html hai. Uske do bacche head aur body hain. Body ke bacche h1 aur p ho sakte hain. CSS baad mein isi tree pe selectors chalati hai. Agar nesting ulti hai, to selector us element ko nahi dhundhta jise aap soch rahe the. Isliye indent se apni file ko aankh se check karo. Indent browser ke liye nahi hota, kyunki extra spaces HTML text mein collapse ho jate hain. Indent aapke liye hota hai, taaki parent aur child dikh jayein.

## 3. Attribute ek fact hai

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy jaisa menu page HTML elements se banta hai jo browser padh sake. Yeh Swiggy ka private design nahi hai, sirf seekhne ka public example hai.
en: A menu page like Swiggy is built from HTML elements a browser can read. This is a public teaching sketch, not a private design from Swiggy.
:::

:::steps
title: Attribute ek fact hai
subtitle: Jaise Swiggy ek language fact dikhaye
nodes: Name | Value | Start tag
captions: key | fact | where
pill: ok | focus
step: 1. Write the name | Attribute ka naam batata hai ki fact kis baare mein hai. | focus: 0
step: 2. Write the value | Value fact khud hai, aksar quotes mein. | focus: 1
step: 3. Put it on the start tag | Attribute end tag pe nahi, start tag pe hota hai. | focus: 2
:::

### 3.1 Attribute kya hota hai

:::steps
title: Attribute kya hota hai
subtitle: Jaise Swiggy aur Attribute kya hota hai
nodes: Name | Value | Start tag
captions: key | fact | where
pill: ok | focus
step: 1. Write the name | Attribute ka naam batata hai ki fact kis baare mein hai. | focus: 0
step: 2. Write the value | Value fact khud hai, aksar quotes mein. | focus: 1
step: 3. Put it on the start tag | Attribute end tag pe nahi, start tag pe hota hai. | focus: 2
:::

Attribute element ke baare mein ek fact hota hai. Woh start tag ke andar likha jata hai, end tag pe nahi. Likhne ka shape `name="value"` hota hai. Naam batata hai ki fact kis cheez ke baare mein hai, aur value woh fact hai. `html` element pe `lang="en"` ka matlab hai ki page ki primary language English hai. `lang="hi"` Hindi ke liye hota hai. Yeh fact screen reader aur translation tools use karte hain. Attribute element ko naya element nahi banata. Woh usi element pe extra jaankari chipkata hai.

Kuch attributes boolean hote hain. Unka matlab haan ya na hota hai. `disabled` input pe likhoge to field band ho jati hai. HTML mein aap sirf naam likh sakte ho, `disabled`, bina value ke. Quotes mein value tab likho jab fact ek shabd ya sentence ho, jaise `href` ya `alt`. Value ko double quotes mein rakhna aasan rule hai. Agar value mein quote khud ho, to usse escape karna padta hai. Shuruat mein simple values rakho, jaise file name aur language code.

### 3.2 Jo attributes roz aayenge

:::steps
title: Jo attributes roz aayenge
subtitle: Jaise Swiggy aur Jo attributes roz aayenge
nodes: lang | href | alt
captions: language | address | text
pill: ok | focus
step: 1. Language | lang page ya ek tukde ki bhasha batata hai. | focus: 0
step: 2. Address | href link ko us address pe le jata hai. | focus: 1
step: 3. Text replacement | alt image ka text batata hai jab image nahi dikhti. | focus: 2
:::

`lang` language batata hai. Ise `html` tag pe lagao, taaki poora page ek language mein shuru ho. Agar ek paragraph doosri language mein hai, to us `p` pe alag `lang` de sakte ho. `href` anchor ka address hota hai. Bina `href` ke `a` tag kahin nahi le jata. `src` image ya doosri file ka address hota hai. `alt` image ka text alternative hota hai. Yeh caption nahi hai. Yeh woh words hain jo image ki jagah kaam aate hain jab image load nahi hoti ya koi screen reader use karta hai. Decorative image ka `alt` khali string hota hai, missing nahi.

`id` page pe ek element ka unique naam hota hai. Do elements ka same id mat do. `class` group ka naam hota hai, aur ek element pe kai classes ho sakti hain. CSS inhi attributes ko baad mein pakdegi. `rel` aur `href` link tag pe batate hain ki yeh stylesheet hai aur file ka naam kya hai. `charset` meta pe document ki encoding hai. Yeh sab attributes hain, naye elements nahi. Jab aap attribute bhoolte ho, element reh jata hai lekin fact gayab ho jata hai. Image bina alt ke element to hai, lekin uska text replacement nahi hai.

## 4. Browser ek tree banata hai

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy jaisa menu page HTML elements se banta hai jo browser padh sake. Yeh Swiggy ka private design nahi hai, sirf seekhne ka public example hai.
en: A menu page like Swiggy is built from HTML elements a browser can read. This is a public teaching sketch, not a private design from Swiggy.
:::

:::steps
title: Browser ek tree banata hai
subtitle: Jaise Swiggy ek parsed menu dikhaye
nodes: File | Parser | Tree
captions: text | read | nodes
pill: ok | focus
step: 1. Start from text | File sirf text hai jab tak parse na ho. | focus: 0
step: 2. Parser reads tags | Parser start, end, aur attributes nikalta hai. | focus: 1
step: 3. Tree is the result | Tree woh structure hai jise CSS baad mein select karegi. | focus: 2
:::

### 4.1 Tags se tree tak

:::steps
title: Tags se tree tak
subtitle: Jaise Swiggy aur Tags se tree tak
nodes: File | Parser | Tree
captions: text | read | nodes
pill: ok | focus
step: 1. Start from text | File sirf text hai jab tak parse na ho. | focus: 0
step: 2. Parser reads tags | Parser start, end, aur attributes nikalta hai. | focus: 1
step: 3. Tree is the result | Tree woh structure hai jise CSS baad mein select karegi. | focus: 2
:::

Browser HTML ko parse karke ek tree banata hai. File ka text input hai. Tree ka har node ek element, text, ya comment ho sakta hai. Comment `<!-- note -->` hota hai. Woh visitor ko nahi dikhta aur element nahi hota. Aap comments se khud ko yaad dilate ho, jaise yeh block menu ka title hai. Parser pehle doctype dekhta hai, phir html, phir uske bacche. Jo aapne indent kiya hai woh tree nahi hai. Tree woh hai jo tags ke open aur close se banta hai. Agar indent jhooth hai aur tags sahi hain, browser indent ko ignore karta hai.

Is tree ka naam baad mein DOM padhaya jayega, Document Object Model. Abhi itna kaafi hai ki HTML text ek structure ban jata hai jise aap element ke naam se dhoondh sakte ho. CSS selectors usi structure pe chalenge. JavaScript bhi baad mein isi structure ko padhega, lekin is course ke HTML chapters mein aap pehle file sahi likhna seekh rahe ho. Neeche CSS file un tags ko style karti hai jo upar wali HTML mein hain. Dono ko saath padho. `h1` rule sirf h1 element pe lagega, title element pe nahi.

Yeh CSS un elements ko style karti hai jo HTML mein hain. Browser is file ko yahan nahi chalata. Pehle HTML padho, phir socho yeh rules kis element pe lagenge.

```css MenuPage.css
body {
  margin: 0;
  font-family: Georgia, "Times New Roman", serif;
  color: #1c1917;
  background: #fffaf3;
}
h1 {
  font-size: 2rem;
  line-height: 1.2;
}
p {
  line-height: 1.5;
}
```

### 4.2 Tooti nesting ka asar

:::steps
title: Tooti nesting ka asar
subtitle: Jaise Swiggy aur Tooti nesting ka asar
nodes: Mistake | Repair | Check
captions: bad tags | guess | your eyes
pill: ok | focus
step: 1. A bad close | Galat end tag parser ko andaza karne pe majboor karta hai. | focus: 0
step: 2. The repair moves nodes | Repair ke baad element us parent mein nahi rehta jo aapne socha tha. | focus: 1
step: 3. Look at the tree | Screen theek ho sakti hai, isliye tags ko khud padho. | focus: 2
:::

Galat nesting ka sabse common roop hai ek tag kholna aur doosra band karna. Doosra roop hai end tag bhool jana. Browser HTML ko repair karta hai kyunki woh web pe purani tooti files bhi dikhata hai. Repair ka matlab hai ki woh tags ko apne rules se band karta hai. Aapka `strong` paragraph ke bahar nikal sakta hai. Aapka naya paragraph pehle wale ke andar ghus sakta hai. Screen pe text phir bhi dikhta hai, isliye aapko lagta hai sab theek hai. CSS jab aap parent ke through child ko select karoge, tab woh miss ho jayega.

Check karne ka seedha tarika hai har open ka close dhundhna, andar se bahar. Void tags ka close mat dhundhna. Phir `lang`, `title`, aur `charset` ek baar dekho. Phir body mein sirf woh elements rakho jo visitor ko chahiye. Head mein heading mat daalna. Title tab ke liye hai, h1 page ke liye. Yeh farak chhota lagta hai aur roz kaam aata hai. Jab aap agle chapter mein text aur links likhoge, yahi document unka ghar hoga. Structure abhi sahi hai to baad ki styling usi tree pe tikegi.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: An element is one piece of the document. | Element ka matlab, tag nahi.
line: An attribute is a fact on the start tag. | Attribute start tag pe hota hai.
line: The title sets the text of the tab. | title tab ke liye hai, h1 page ke liye.
line: A paragraph needs a start tag and an end tag. | p khulta hai aur band hota hai.
line: Close the inner tag before the outer tag. | Pehle child, phir parent.
line: The doctype asks the browser for standards mode. | Doctype standards mode mangta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Page ek document hai.** Element HTML document ka ek tukda hota hai. Heading ek element hai, paragraph ek element hai, aur link bhi ek element hai. Har element ka ek type hota hai, aur woh type tag name se likha jata hai. Zyadatar elements mein start tag, content, aur end tag hota hai. Browser tags ko screen pe nahi dikhata. Woh type padhkar faisla karta hai ki yeh tukda heading hai ya paragraph, phir content dikhata hai. Jab log tag aur element ko ek hi shabd bolte hain, toh woh qareeb hain, lekin element khud tukda hai aur tags file ke nishaan hain.
- **2. Tags khulte aur band hote hain.** Start tag element kholta hai. Usme tag ka naam hota hai, aur kabhi kabhi attributes bhi. End tag wahi naam slash ke saath dohrata hai aur element band karta hai. Paragraph ke liye start `<p>` hota hai aur end `</p>` hota hai. Heading ke liye `<h1>` aur `</h1>` hote hain. Naam same hona chahiye. Agar aap `<p>` kholkar `</h1>` band karoge to woh sahi paragraph nahi banta. Browser repair karne ki koshish karta hai, aur repair aapke soch se alag ho sakti hai.
- **3. Attribute ek fact hai.** Attribute element ke baare mein ek fact hota hai. Woh start tag ke andar likha jata hai, end tag pe nahi. Likhne ka shape `name="value"` hota hai. Naam batata hai ki fact kis cheez ke baare mein hai, aur value woh fact hai. `html` element pe `lang="en"` ka matlab hai ki page ki primary language English hai. `lang="hi"` Hindi ke liye hota hai. Yeh fact screen reader aur translation tools use karte hain. Attribute element ko naya element nahi banata. Woh usi element pe extra jaankari chipkata hai.
- **4. Browser ek tree banata hai.** Browser HTML ko parse karke ek tree banata hai. File ka text input hai. Tree ka har node ek element, text, ya comment ho sakta hai. Comment `<!-- note -->` hota hai. Woh visitor ko nahi dikhta aur element nahi hota. Aap comments se khud ko yaad dilate ho, jaise yeh block menu ka title hai. Parser pehle doctype dekhta hai, phir html, phir uske bacche. Jo aapne indent kiya hai woh tree nahi hai. Tree woh hai jo tags ke open aur close se banta hai. Agar indent jhooth hai aur tags sahi hain, browser indent ko ignore karta hai.

## Practice Questions

1. Element aur tag mein farak kya hai?

:::answer
**Jawab:** Element page ka tukda hai. Tags us tukde ke start aur end ke nishaan hain.

1. Element ka type tag name hota hai, jaise p ya h1.
2. Start tag kholta hai aur end tag band karta hai.
3. Content tags ke beech hota hai, tags khud screen pe nahi dikhte.

**Edges:** Void element ka end tag nahi hota, phir bhi woh element hota hai.
:::

2. Attribute kahan likha jata hai?

:::answer
**Jawab:** Attribute start tag ke andar `name="value"` ki tarah likha jata hai.

1. Naam fact ka type hai, value fact hai.
2. End tag pe attribute mat likho.
3. lang, href, src, aur alt roz ke examples hain.

**Edges:** Boolean attribute sirf naam se bhi likha ja sakta hai, jaise disabled.
:::

3. title aur h1 alag kyun hain?

:::answer
**Jawab:** title head mein hota hai aur browser tab ka text hai. h1 body mein visible heading hai.

1. Head ke facts main view mein nahi dikhte.
2. Body ke elements visitor padhta hai.
3. Dono ka text same ho sakta hai, lekin elements alag hain.

**Edges:** Agar title missing hai to tab khali ya file naam dikha sakta hai.
:::

4. `<p><strong>hot</p></strong>` mein kya galat hai?

:::answer
**Jawab:** strong abhi khula hai jab p band ho jata hai. Pehle inner tag band hona chahiye.

1. Jo tag baad mein khula, use pehle band karo.
2. Sahi order `<p><strong>hot</strong></p>` hai.
3. Browser repair karta hai, isliye screen theek dikh sakti hai.

**Edges:** Repair ke baad CSS galat parent dhundhti hai.
:::

5. Doctype kyun likhte hain?

:::answer
**Jawab:** `<!DOCTYPE html>` browser ko standards mode mein rakhta hai.

1. Standards mode aaj ke CSS rules use karta hai.
2. Doctype ke bina purana quirks mode lag sakta hai.
3. Ise file ki pehli line rakho.

**Edges:** Doctype element nahi hai. Uske andar content nahi hota.
:::

6. html tag pe lang ka kya kaam hai?

:::answer
**Jawab:** lang page ki primary language batata hai, jaise en ya hi.

1. Yeh attribute hai, naya element nahi.
2. Screen readers is fact ko use karte hain.
3. Ek alag paragraph pe alag lang ho sakta hai.

**Edges:** Galat lang translation aur pronunciation dono ko bhatka sakta hai.
:::

## Assignment

Ek file MenuPage.html banao jisme doctype, html lang, head, charset utf-8, title, aur body ho. Body mein ek h1 aur do p likho, jaise ek chhote menu ke do dishes. Ek p ke andar ek strong rakho, sahi nesting ke saath. Phir MenuPage.css mein body ka color aur h1 ka font-size likho, aur head mein link tag se CSS ko jodo. Browser mein file kholo aur tab ka title, heading, aur paragraph alag alag check karo. Attribute ka naam aur value quotes mein hai ya nahi, yeh bhi dekho.

## Q&A

:::qa
HTML element kya hota hai?
---
Element document ka ek tukda hota hai. Us ka type tag name hota hai, jaise p, h1, ya a. Zyadatar elements start tag se khulte hain aur end tag se band hote hain. Beech ka hissa content hota hai, jo text ho sakta hai ya doosre elements.

Tag us tukde ka nishaan hai, element khud tukda hai. Void elements jaise meta aur img ka end tag nahi hota. Browser tags ko screen pe print nahi karta. Woh type se decide karta hai ki tukde ka matlab kya hai.
:::

:::qa
Attribute aur element alag kaise hain?
---
Element ek tukda hota hai. Attribute us tukde par ek fact hota hai. Fact start tag ke andar `name="value"` ki shakal mein likha jata hai. `lang`, `href`, `src`, `alt`, `id`, aur `class` attributes hain.

Attribute naya box nahi banata aur uske bacche nahi hote. Agar aap attribute hata do, element reh sakta hai, lekin woh fact chala jata hai. Boolean attributes jaise disabled sirf naam se bhi kaam karte hain.
:::

:::qa
head aur body ka farak kya hai?
---
head page ke facts rakhta hai jo main view mein nahi dikhte. charset, title, aur stylesheet ka link head mein hote hain. title browser tab ka text hota hai.

body woh elements rakhta hai jo visitor padhta hai, jaise h1 aur p. Heading ko head mein mat daalo. Dono html ke bacche hain, aur dono ka kaam alag hai.
:::

:::qa
Void element kya hota hai?
---
Void element ke andar content nahi hota aur uska end tag nahi hota. meta, link, img, input, br, aur hr void hain. Aap unhe ek start tag ki tarah likhte ho.

HTML mein aakhir mein slash likhna zaroori nahi. br se fake paragraphs mat banao. Naya vichaar naya p hona chahiye. img ke saath alt attribute hona chahiye, kyunki image ka text replacement zaroori hai.
:::

:::qa
Browser tooti HTML ko kaise treat karta hai?
---
Browser HTML ko repair karta hai kyunki web pe purani files bhi khulni chahiye. Woh apne rules se tags band karta hai. Isliye galat nesting wali file bhi kuch text dikha deti hai.

Repair aapka irada nahi hota. Element galat parent mein chala jata hai. CSS phir us selector ko miss kar sakti hai. Isliye screen ko akela proof mat maano. Tags ko andar se bahar check karo.
:::

:::qa
Doctype likhne ka fayda kya hai?
---
`<!DOCTYPE html>` browser ko batata hai ki yeh modern HTML hai. Usse standards mode milta hai, jisme CSS ke aaj ke rules lagte hain. Doctype element nahi hai.

Bina doctype ke browser quirks mode mein ja sakta hai aur layout alag guess kar sakta hai. Ise file ki pehli line rakho, html tag se pehle. Baaki skeleton head aur body hai.
:::

