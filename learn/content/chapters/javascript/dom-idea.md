---
title: "DOM ka idea"
slug: dom-idea
section: javascript
code: js
description: "DOM tree kya hai, aur plain objects se uska chhota model."
tags: [javascript, dom, tree, concept-model]
---

## Introduction

DOM ka matlab Document Object Model hai. Yeh woh live tree hai jo browser aapki HTML file se banata hai. Yeh file ka text nahi hai. Har element ek node ban jata hai, uske attributes aur children ke saath. JavaScript us tree ko padh aur badal sakta hai, aur page update hota hai. Is chapter ki runnable files browser nahi chalti. Woh plain objects ki list hain, taaki Node mein wahi idea print ho sake.

Asli browser mein document.querySelector("#cart") node dhoondhta hai. textContent text badalta hai. createElement naya node banata hai aur append use parent mein lagata hai. Yahan hum objects.find se id dhoondhte hain aur text field badalte hain. Comment // concept-model batata hai ki yeh stand-in hai. Jab aap browser khologe, yahi steps document ke methods ban jayenge. Pehle idea, phir API.

## 1. Tree

:::company
name: Google
url: https://www.google.com
hi: Google jaisa results page browser ke DOM tree se heading aur links dikha sakta hai. Yeh Google ka private DOM nahi hai, sirf seekhne ka example hai.
en: A results page like Google can show a heading and links from the browser DOM tree. This is a teaching example, not a private DOM from Google.
:::

:::steps
title: Tree
subtitle: Jaise Google ek menu heading dikhaye
nodes: File | Parse | Nodes
captions: text | browser | tree
pill: ok | focus
step: 1. File | HTML text file hai. | focus: 0
step: 2. Parse | Browser use parse karke tree banata hai. | focus: 1
step: 3. Nodes | Har element ek node hai. | focus: 2
:::

### 1.1 HTML se nodes

:::steps
title: HTML se nodes
subtitle: Jaise Google aur HTML se nodes
nodes: File | Parse | Nodes
captions: text | browser | tree
pill: ok | focus
step: 1. File | HTML text file hai. | focus: 0
step: 2. Parse | Browser use parse karke tree banata hai. | focus: 1
step: 3. Nodes | Har element ek node hai. | focus: 2
:::

Jab browser MenuPage.html kholta hai, woh tags padh kar nodes banata hai. html node ke bacche head aur body hain. body ke bacche h1 aur p ho sakte hain. Yeh wahi tree hai jo HTML chapters mein nesting se bana tha. Ab us tree ke har node ka object hai jiske properties hain: tag name, attributes, children, aur text. Aap source text badlo to tree tab banega jab browser file phir se padhe. Aap node badlo to page turant badal sakta hai, file ke bina.

Document object tree ka root access hai. document.documentElement html node hai. document.body body hai. document.getElementById("cart") id se dhoondhta hai. querySelector CSS selector leta hai, jaise "#cart" ya ".price". querySelectorAll saari matches ki list deta hai, ek node nahi. Sample mein nodes array hai aur find id se chalata hai. Woh querySelector ka model hai, wahi method nahi. Output cart aur 0 hai. Id galat ho to find undefined deta hai aur .text throw karega. Asli querySelector bhi null deta hai.

Yeh concept-model hai, browser DOM nahi. Plain objects ki list mein id se node dhoondh kar text print hota hai.

```js FindNode.js run
// concept-model: find a node in a plain list, not a browser query
const nodes = [
  { id: "title", text: "Menu" },
  { id: "cart", text: "0" },
];
const found = nodes.find((node) => node.id === "cart");
console.log(found.id);
console.log(found.text);
```

**Expected output**

```output
cart
0
```

### 1.2 Text aur attributes

:::steps
title: Text aur attributes
subtitle: Jaise Google aur Text aur attributes
nodes: textContent | Attribute | innerHTML
captions: text | fact | avoid
pill: ok | focus
step: 1. textContent | textContent text badalta hai, tags nahi banata. | focus: 0
step: 2. Attribute | setAttribute fact badalta hai, jaise href. | focus: 1
step: 3. Avoid innerHTML | innerHTML string ko HTML bana deta hai. | focus: 2
:::

node.textContent = "Dinner" us node ka text replace karta hai. Agar string mein <b> ho to woh text dikhega, tag nahi banega. Yahi safe default hai. innerHTML string ko parse karke nodes bana deta hai. User ka text innerHTML mein daalna XSS hai: woh script chipka sakta hai. Jab tak aap trusted template na bana rahe ho, textContent rakho. Sample title.text = "Dinner" yahi idea hai. Output Dinner aur length 1 hai. List ki length nahi badli, sirf field badli.

Attributes getAttribute aur setAttribute se padhte hain. input.value form field ki current value hai, attribute ki shuruati value se alag ho sakti hai. id aur classList class ke liye hain. classList.add("open") class string ko todta nahi. className poori string replace kar deta hai. Sample mein class nahi hai. Jab aap browser mein jao, pehle textContent, phir classList. innerHTML ko tab tak chhodo jab tak sanitizer na ho. Concept-model mein text field hi kaafi hai.

## 2. Dhoondhna

:::company
name: Google
url: https://www.google.com
hi: Google jaisa results page browser ke DOM tree se heading aur links dikha sakta hai. Yeh Google ka private DOM nahi hai, sirf seekhne ka example hai.
en: A results page like Google can show a heading and links from the browser DOM tree. This is a teaching example, not a private DOM from Google.
:::

:::steps
title: Dhoondhna
subtitle: Jaise Google ek cart node dikhaye
nodes: Selector | Find | Null
captions: #cart | match | missing
pill: ok | focus
step: 1. Selector | Asli API CSS selector leti hai. | focus: 0
step: 2. Find | Model mein find id se chalata hai. | focus: 1
step: 3. Null | Na mile to null ya undefined. | focus: 2
:::

### 2.1 Ek node

:::steps
title: Ek node
subtitle: Jaise Google aur Ek node
nodes: Selector | Find | Null
captions: #cart | match | missing
pill: ok | focus
step: 1. Selector | Asli API CSS selector leti hai. | focus: 0
step: 2. Find | Model mein find id se chalata hai. | focus: 1
step: 3. Null | Na mile to null ya undefined. | focus: 2
:::

querySelector pehla match deta hai, document order mein. "p.price" pehla price paragraph hai. "#hero .price" id ke andar ka price hai, specificity nahi, selector hai. Yeh CSS chapter ka selector yahan kaam karta hai. Model itna samajhdar nahi. Woh sirf id === "cart" karta hai. Jab aap model likho, comment mein likho ki asli call kya hoti. Sample ka pehla comment yahi karta hai. Output se pehle socho: cart node ka text "0" hai. Agar aap title dhoondo, text Menu hoga.

querySelectorAll NodeList deta hai, array nahi. forEach hota hai, map purane browser mein nahi. Array.from(list) array bana deta hai. Model mein nodes pehle se array hai, isliye map seedha hai. Ek node ko baar baar query mat karo loop ke andar agar woh same hai. Ek baar dhoondo, variable mein rakho. Sample find ek baar karti hai. Live NodeList kuch collections mein update hoti rehti hai. querySelectorAll static hai. Yeh detail baad mein. Abhi ek find, ek variable.

### 2.2 Parent aur children

:::steps
title: Parent aur children
subtitle: Jaise Google aur Parent aur children
nodes: parent | children | Walk
captions: up | down | model
pill: ok | focus
step: 1. Parent | parentNode upar wala node hai. | focus: 0
step: 2. Children | children element bacche hain. | focus: 1
step: 3. Walk | Model mein parent field se upar chalo. | focus: 2
:::

Asli node pe parentNode, children, nextElementSibling hain. children sirf element bacche hai. childNodes text nodes bhi rakhta hai, jaise spaces. Isliye children aksar saaf hai. Model mein hum children array rakh sakte hain aur parent field. Bubble wala events chapter parent field use karega. DOM chapter mein find list pe hai, tree walk nahi. Jab tree chahiye, root se children ki recursion likhi jati hai. Recursion tab rukti hai jab children khali hon. Yeh wahi rukna hai jo functions chapter ne manga tha.

closest("article") upar ki taraf pehla match deta hai. matches(".price") batata hai ki yeh node selector pe fit hai ya nahi. Yeh CSS selectors ko node pe chalane ka tareeka hai. Model mein closest ek while loop hai: jab tak parent ho, id ya class check karo. Sample abhi woh loop nahi chalti. Aap events chapter mein bubble dekho ge, jo parent chain hai. DOM ka idea yahi hai: tree, find, text change. Baaki methods in teen ke upar hain.

## 3. Badalna aur banana

:::company
name: Google
url: https://www.google.com
hi: Google jaisa results page browser ke DOM tree se heading aur links dikha sakta hai. Yeh Google ka private DOM nahi hai, sirf seekhne ka example hai.
en: A results page like Google can show a heading and links from the browser DOM tree. This is a teaching example, not a private DOM from Google.
:::

:::steps
title: Badalna aur banana
subtitle: Jaise Google ek naya item dikhaye
nodes: Find | Set | Same
captions: node | Dinner | length 1
pill: ok | focus
step: 1. Find | Pehle node dhoondo. | focus: 0
step: 2. Set | text field ya textContent set karo. | focus: 1
step: 3. Same list | length nahi badalti. | focus: 2
:::

### 3.1 text badalna

:::steps
title: text badalna
subtitle: Jaise Google aur text badalna
nodes: Find | Set | Same
captions: node | Dinner | length 1
pill: ok | focus
step: 1. Find | Pehle node dhoondo. | focus: 0
step: 2. Set | text field ya textContent set karo. | focus: 1
step: 3. Same list | length nahi badalti. | focus: 2
:::

ChangeText.js title dhoondhti hai, text ko Dinner karti hai, aur Dinner aur 1 print karti hai. nodes[0].text bhi Dinner hai, kyunki find wahi object deta hai, copy nahi. Objects chapter ka find wahi baat thi. DOM mein bhi querySelector wahi node deta hai jo tree mein hai. textContent set karna tree ko update karta hai aur browser paint karta hai. Model mein paint nahi hota. Print hi proof hai. Agar aap naya object assign karoge title = { text: "Dinner" }, list ke andar purana Menu reh jayega. Field set karo, naya object mat banao jab tak list ko bhi na badlo.

Kai nodes ka text ek saath badalna ho to querySelectorAll ya model ki list pe loop. Har node pe textContent set karo. innerHTML se ek string mein sab mat banao. Loop saaf hai aur XSS se door hai. Empty string text hata deti hai, node nahi. Node hatane ke liye remove() hai. Sample remove nahi karti. Length 1 rehti hai. Assignment mein doosra node add karke length 2 dikhana alag step hai, agla subsection.

Yeh bhi concept-model hai. text field badalne se list ka wahi object badalta hai. Browser yahan paint nahi karta.

```js ChangeText.js run
// concept-model: changing text on a plain object, not a live DOM node
const nodes = [{ id: "title", text: "Menu" }];
const title = nodes.find((node) => node.id === "title");
title.text = "Dinner";
console.log(title.text);
console.log(nodes.length);
```

**Expected output**

```output
Dinner
1
```

### 3.2 Naya node

:::steps
title: Naya node
subtitle: Jaise Google aur Naya node
nodes: Create | Text | Append
captions: element | words | parent
pill: ok | focus
step: 1. Create | createElement tag banata hai. | focus: 0
step: 2. Text | textContent usme words dalta hai. | focus: 1
step: 3. Append | append parent ke children mein lagata hai. | focus: 2
:::

const li = document.createElement("li"); li.textContent = "Dosa"; list.append(li). Teen steps: banao, text do, parent mein lagao. append aakhir mein lagata hai. prepend shuru mein. insertBefore beech mein. Model mein nodes.push({ id: "item", text: "Dosa" }) teesra step hai. Create alag object hai. Sample ChangeText push nahi karti. Aap khud push karke length 2 print kar sakte ho. Asli DOM mein push array method hai, append node method. Dono ko ek mat samjho. Model dono ko pass-paas rakhte hue farak comment mein likhta hai.

DocumentFragment kai nodes ko ek saath append karta hai taaki browser beech mein baar baar paint na kare. Shuruat mein ek node kaafi hai. cloneNode(true) deep copy hai, children ke saath. cloneNode(false) sirf khud. Ids copy hone pe duplicate id ban jati hai, jo HTML rule todti hai. Clone ke baad id badalna. Model mein spread { ...node, id: "new" } ek level copy hai. Children share ho sakte hain. DOM chapter ka runnable hissa find aur text tak hai. Create prose mein hai taaki aap browser mein teeno steps likh sako.

## 4. Model aur asli DOM

:::company
name: Google
url: https://www.google.com
hi: Google jaisa results page browser ke DOM tree se heading aur links dikha sakta hai. Yeh Google ka private DOM nahi hai, sirf seekhne ka example hai.
en: A results page like Google can show a heading and links from the browser DOM tree. This is a teaching example, not a private DOM from Google.
:::

:::steps
title: Model aur asli DOM
subtitle: Jaise Google ek stand-in dikhaye
nodes: Find | Change | Same object
captions: id | text | not a copy
pill: ok | focus
step: 1. Find | Id se ek node milta hai. | focus: 0
step: 2. Change | Text field badalta hai. | focus: 1
step: 3. Same object | Find copy nahi deta. | focus: 2
:::

### 4.1 Kya same hai

:::steps
title: Kya same hai
subtitle: Jaise Google aur Kya same hai
nodes: Find | Change | Same object
captions: id | text | not a copy
pill: ok | focus
step: 1. Find | Id se ek node milta hai. | focus: 0
step: 2. Change | Text field badalta hai. | focus: 1
step: 3. Same object | Find copy nahi deta. | focus: 2
:::

Model aur DOM dono mein dhoondhna aur badalna hai. Dono mein node ek object hai. Dono mein galat id pe aap undefined ya null paate ho aur uske field pe throw. Dono mein text badalne se wahi node badalta hai jo tree ya list mein hai. Yeh teen baatein interview mein kaafi hain jab sawal idea ka ho. API ke naam alag hain: find versus querySelector, text versus textContent. Naam yaad rakhna tab jab aap browser mein likho. Idea pehle.

Model mein paint nahi hota, events nahi hote, aur CSS apply nahi hoti. Output sirf console hai. Asli DOM mein textContent ke baad browser layout aur paint karta hai. Yeh slow ho sakta hai agar aap loop mein baar baar style padho. Layout read, jaise offsetHeight, loop ke bahar rakho. Yeh performance ka baad ka topic hai. Abhi itna: ek baar dhoondo, ek baar likho. Sample dono files ek hi find karti hain. Doosri file ek assignment karti hai.

### 4.2 Kya alag hai

:::steps
title: Kya alag hai
subtitle: Jaise Google aur Kya alag hai
nodes: Browser | Node | Comment
captions: live tree | plain list | concept-model
pill: ok | focus
step: 1. Browser | Asli DOM document se milta hai. | focus: 0
step: 2. Node | Yeh files Node mein plain objects hain. | focus: 1
step: 3. Comment | Pehli line concept-model kehti hai. | focus: 2
:::

document aur window is chapter ki files mein nahi hain. Woh browser globals hain. Node mein document ReferenceError hai. Isliye model plain objects hai. Jab aap HTML page mein script tag lagao, tab document milta hai. Script head mein ho to body abhi na bani ho. DOMContentLoaded ka wait karo, ya script ko body ke end mein rakho. Yeh timing asli page ka hissa hai. Model mein timing nahi hai, kyunki list pehle se bani hai. Interview mein bolo: maine idea objects se practice kiya, browser mein querySelector use hoga.

Events agla chapter hai. Woh bhi model hai: listener list, emit function, parent chain. Asli addEventListener wahan prose mein hai. DOM chapter ko events se mat mila do. Pehle node dhoondo aur text badlo. Phir click suno. Dono milkar page interaktif hota hai. Sample outputs yaad rakho: cart, 0 aur Dinner, 1. Agar Dinner ki jagah Menu aaye, assignment naye object pe hui, field pe nahi. Woh bug objects aur DOM dono mein same hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The DOM is the live tree the browser builds from HTML. | DOM woh tree hai jo browser HTML se banata hai.
line: querySelector finds the first matching node. | querySelector pehla match dhoondhta hai.
line: textContent changes text and does not build tags. | textContent text badalta hai, tags nahi banata.
line: A find gives the same object, not a copy. | find wahi object deta hai.
line: Create, set text, then append. | Banao, text do, phir append.
line: These files are a concept model, not the browser. | Yeh files concept model hain, browser nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Tree.** Jab browser MenuPage.html kholta hai, woh tags padh kar nodes banata hai. html node ke bacche head aur body hain. body ke bacche h1 aur p ho sakte hain. Yeh wahi tree hai jo HTML chapters mein nesting se bana tha. Ab us tree ke har node ka object hai jiske properties hain: tag name, attributes, children, aur text. Aap source text badlo to tree tab banega jab browser file phir se padhe. Aap node badlo to page turant badal sakta hai, file ke bina.
- **2. Dhoondhna.** querySelector pehla match deta hai, document order mein. "p.price" pehla price paragraph hai. "#hero .price" id ke andar ka price hai, specificity nahi, selector hai. Yeh CSS chapter ka selector yahan kaam karta hai. Model itna samajhdar nahi. Woh sirf id === "cart" karta hai. Jab aap model likho, comment mein likho ki asli call kya hoti. Sample ka pehla comment yahi karta hai. Output se pehle socho: cart node ka text "0" hai. Agar aap title dhoondo, text Menu hoga.
- **3. Badalna aur banana.** ChangeText.js title dhoondhti hai, text ko Dinner karti hai, aur Dinner aur 1 print karti hai. nodes[0].text bhi Dinner hai, kyunki find wahi object deta hai, copy nahi. Objects chapter ka find wahi baat thi. DOM mein bhi querySelector wahi node deta hai jo tree mein hai. textContent set karna tree ko update karta hai aur browser paint karta hai. Model mein paint nahi hota. Print hi proof hai. Agar aap naya object assign karoge title = { text: "Dinner" }, list ke andar purana Menu reh jayega. Field set karo, naya object mat banao jab tak list ko bhi na badlo.
- **4. Model aur asli DOM.** Model aur DOM dono mein dhoondhna aur badalna hai. Dono mein node ek object hai. Dono mein galat id pe aap undefined ya null paate ho aur uske field pe throw. Dono mein text badalne se wahi node badalta hai jo tree ya list mein hai. Yeh teen baatein interview mein kaafi hain jab sawal idea ka ho. API ke naam alag hain: find versus querySelector, text versus textContent. Naam yaad rakhna tab jab aap browser mein likho. Idea pehle.

## Practice Questions

1. DOM HTML file se kaise alag hai?

:::answer
**Jawab:** DOM live tree hai jo browser parse karke banata hai. File text hai.

1. Node badalne se page badal sakta hai bina nayi file ke.
2. Source badalne se tree phir se banta hai.
3. Model plain objects hai.

**Edges:** document Node mein nahi hota.
:::

2. querySelector null kyun de sakta hai?

:::answer
**Jawab:** Jab koi node selector se match na kare. Uske baad .textContent throw karega.

1. Model mein find undefined deta hai.
2. Ek baar check karo, phir field padho.
3. querySelector pehla match hai.

**Edges:** querySelectorAll khali list de sakta hai, null nahi.
:::

3. textContent innerHTML se safer kyun hai?

:::answer
**Jawab:** textContent tags nahi banata. innerHTML user ki string ko HTML bana sakta hai.

1. User text ko innerHTML mein mat daalo.
2. Sample text field set karti hai.
3. classList class string ko todta nahi.

**Edges:** Empty string text hataati hai, node nahi.
:::

4. Find copy kyun nahi hai?

:::answer
**Jawab:** Wahi object list mein rehta hai. title.text badlega to nodes[0].text bhi Dinner hai.

1. Naya object assign karoge to list purani reh sakti hai.
2. Field set karo.
3. Output Dinner aur 1 hai.

**Edges:** Yeh objects chapter wahi bug hai.
:::

5. Naya element kaun se teen steps hain?

:::answer
**Jawab:** createElement, textContent, append.

1. append aakhir mein lagata hai.
2. Model mein push us teesre step ka stand-in hai.
3. push aur append ek method nahi hain.

**Edges:** clone ke baad id badalna, duplicate na ho.
:::

6. Script ko body ke end mein kyun rakhte hain?

:::answer
**Jawab:** Taaki body ke nodes ban chuke hon. Head mein DOMContentLoaded ka wait karo.

1. Model mein list pehle se bani hai.
2. document browser global hai.
3. Node mein document error hai.

**Edges:** Loop mein offsetHeight baar baar mat padho.
:::

## Assignment

FindNode.js aur ChangeText.js chalao. Outputs cart, 0 aur Dinner, 1 hone chahiye. Phir title = { text: "Dinner" } karke dekho ki list ka text Menu reh jata hai. Field assignment wapas lao. nodes.push se doosra object jodo aur length 2 print karo. Note mein likho ki querySelector, textContent, aur append in teen model steps ke asli naam hain. document ya window file mein mat likhna. Comment concept-model rehna chahiye.

## Q&A

:::qa
DOM kya hai?
---
Document Object Model woh live tree hai jo browser HTML se banata hai. Yeh file ka text nahi hai. Har element node hai. JavaScript node badal kar page update kar sakta hai.

document se aap tree tak pahunchte ho. querySelector pehla match deta hai. Yeh chapter ki files Node mein plain objects hain, kyunki document wahan nahi hota.
:::

:::qa
Concept-model asli DOM se kya share karta hai?
---
Dhoondhna, text badalna, aur wahi object list mein rehna. Galat id pe undefined ya null, phir field pe throw. Find copy nahi hai.

Naam alag hain: find aur querySelector, text aur textContent. Paint, events, aur CSS model mein nahi hain. Comment concept-model yahi batata hai.
:::

:::qa
innerHTML kab kharab hai?
---
Jab string user se aaye. Woh HTML parse hoti hai aur script lag sakti hai. textContent tags ko text hi rakhta hai.

Trusted template alag baat hai. Shuruat mein textContent aur classList. Empty string node nahi hataati. remove() hataata hai.
:::

:::qa
querySelector aur querySelectorAll mein farak kya hai?
---
querySelector pehla match ya null. querySelectorAll saari matches ki static list. Woh array nahi hai. Array.from se array banta hai.

Selector wahi CSS selector hai. #cart id hai, .price class. Model sirf id === se find karta hai aur comment mein asli call likhta hai.
:::

:::qa
Naya node tree mein kaise aata hai?
---
createElement se banao, textContent set karo, parent pe append. prepend shuru mein lagata hai. Model mein push append ka stand-in hai, wahi method nahi.

cloneNode ids copy karta hai. Baad mein id badlo. Fragment kai nodes ko ek saath lagata hai. Shuruat mein ek node kaafi hai.
:::

:::qa
Script head mein ho to kya rukna padta hai?
---
Body abhi na bani ho to querySelector null dega. DOMContentLoaded ka wait karo, ya script body ke end mein rakho.

Model mein yeh timing nahi hai, list pehle se hai. document ko Node file mein mat likho. Browser page pe likho.
:::

