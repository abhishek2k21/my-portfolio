---
title: JSX
slug: jsx
section: react
code: js
description: "JSX JavaScript ke andar tags hain. Compiler unhe element call banata hai. Curly braces expression ke liye hain. Yeh lesson call ko Node mein dikhata hai."
tags: [react, jsx, create-element, expression]
---

## Introduction

Tools se pehle picture ka naam lo. Naam JSX hai. JSX woh syntax hai jo JavaScript ke andar HTML jaisi tags dikhati hai, aur compiler un tags ko function call banata hai jo element banati hai. Myntra title ko aise likha ja sakta hai: `function Title(props) { return <h2>{props.name}</h2>; }`, jo h2 ka naam leta hai aur product ka naam andar rakhta hai. Sample JSX parse nahi karta. Woh createElement call karta hai aur h2 aur Kurta print karta hai, jo us compiled call ki shape hai. CI JSX nahi chala sakti, isliye executable model plain Node hai. Tag wala roop is paragraph mein inline code hai, aisi fence nahi jise emitter ko invent karna pade. Bolte waqt file ki tags ko function call se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. JSX ko HTML ki string maan liya jaata hai jise browser khud parse kar lega. Browser ko compile step ke baad JavaScript milti hai, source ke angle brackets nahi. Kaho ki compiler tags ko rewrite karta hai, aur createElement ki shape dikhao. Myntra product page calls ka bundle ship karti hai, aur sample ka h2 aur Kurta wala print ek call ka teaching version hai. JSX syntax hai. Compiler use call banata hai. Browser call chalata hai.

## 1. Tags aur call

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. In this lesson, it handles a product title shown as a tag and text. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Tags aur call
subtitle: Jaise Myntra h2 tag element call kaise banti hai dikhaye
nodes: Tag | Text | Call
captions: h2 | Kurta | print
pill: ok | focus
step: 1. Tag | h2 tag type hai. | focus: 0
step: 2. Text | Kurta child text hai. | focus: 1
step: 3. Call | Print h2 aur Kurta hai. | focus: 2
:::

### 1.1 Syntax

:::steps
title: Syntax
subtitle: Jaise Myntra aur Syntax
nodes: Tag | Text | Call
captions: h2 | Kurta | print
pill: ok | focus
step: 1. Tag | h2 tag type hai. | focus: 0
step: 2. Text | Kurta child text hai. | focus: 1
step: 3. Call | Print h2 aur Kurta hai. | focus: 2
:::

The compiled call woh idea hai jiska naam pehle lena chahiye. Compiled form ek call hai jisme type aur children hain, jise sample haath se createElement ke roop mein likhta hai. Myntra heading jo h2 ke andar Kurta shabd ho, h2 print karti hai aur phir Kurta. Inline example `function Title(props) { return <h2>{props.name}</h2>; }` ko print se milao: tag ka naam h2 hai aur text child hai. props null ho sakte hain jab tag pe koi attribute na ho, isliye sample null pass karta hai. Bolte waqt tag ko call se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Angle brackets Node file mein paste kar diye jaate hain aur run fail ho jaata hai kyunki Node JSX parse nahi karta. JSX ko compile step chahiye. Is course ki CI sirf plain Node chalati hai. Tag wala roop prose mein rakho, aur createElement model chalao. Myntra sample file TitleElement.js hai, aur uske andar JSX syntax ke bina print hota hai. Main JSX ko inline tags se describe karta hoon, aur wahi shape wali plain call chalata hoon.

Yeh file ek concept model hai, asli React ya Next runtime nahi. JSX tags compile hokar element call bante hain, yahan woh call seedha likhi hai. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js TitleElement.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function createElement(type, props, ...children) {
  return { type: type, props: props || {}, children: children };
}
const view = createElement("h2", null, "Kurta");
console.log(view.type);
console.log(view.children[0]);
```

**Expected output**

```output
h2
Kurta
```

### 1.2 Children

:::steps
title: Children
subtitle: Jaise Myntra aur Children
nodes: One | Many | Empty
captions: text | array | none
pill: ok | focus
step: 1. One | Ek child text ho sakta hai. | focus: 0
step: 2. Many | Kai children array mein rehte hain. | focus: 1
step: 3. Empty | Bina children ke tag bhi ban sakta hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam Children hai. Children woh values hain jo opening tag aur closing tag ke beech hoti hain, aur woh element ki children array ban jaati hain. Myntra ki price line mein text Rs aur phir number ho sakta hai, ek paragraph ke do children. Doosra sample children ko Rs 799 mein jodta hai, jo dikhata hai do tukde ek line bane. Ek child text ho sakta hai. Kai children phir bhi ek element hain, kyunki parent tag hi return value hai. Bolte waqt parent tag ko children se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Do sibling tags comma ke saath bina parent ke return kar diye jaate hain, jo ek value nahi hai. Function ek value return karti hai. Do elements ko parent element ya fragment chahiye. Unhe ek parent mein lapeto, ya fragment mein jo real React mein bina extra DOM node ke jodta hai. Myntra card title aur price ko ek section mein lapet sakta hai, jo single return hai. JSX ek element return karti hai. Siblings ko parent ya fragment chahiye.

## 2. Expressions

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. In this lesson, it handles a product title shown as a tag and text. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Expressions
subtitle: Jaise Myntra price aur stock text mein kaise aate hain dikhaye
nodes: Text | Expr | Join
captions: Rs | 799 | line
pill: ok | focus
step: 1. Text | Rs seedha text hai. | focus: 0
step: 2. Expr | Price expression 799 hai. | focus: 1
step: 3. Join | Join se Rs 799 banta hai. | focus: 2
:::

### 2.1 Curly braces

:::steps
title: Curly braces
subtitle: Jaise Myntra aur Curly braces
nodes: Text | Expr | Join
captions: Rs | 799 | line
pill: ok | focus
step: 1. Text | Rs seedha text hai. | focus: 0
step: 2. Expr | Price expression 799 hai. | focus: 1
step: 3. Join | Join se Rs 799 banta hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki An expression kya hai. Curly braces JavaScript expression ko mark karti hain, jaise variable ya ternary, aur result child ban jaata hai. Myntra paragraph Rs 799 print karta hai, aur doosri line in stock print karti hai kyunki price zero se badi hai. Aap price ko tag ke andar `{price}` likhoge. Model uski jagah String(price) child banata hai. Expression ek value hai. Yeh poore if block ya for loop ki jagah nahi hai. Bolte waqt plain text ko expression se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. if statement braces ke andar paste kar diya jaata hai, aur compile fail ho jaata hai. Braces aisi expression chahti hain jo value de, aur statement wahan rakhne layak value nahi deti. Ternary use karo, ya return se pehle text compute karo. Sample in stock ko ternary se chunta hai, jo expression hai, aur woh shabd print karta hai. Braces expression rakhti hain. Main wahan ternary rakhta hoon, statement nahi.

Yeh file ek concept model hai, asli React ya Next runtime nahi. Curly braces ke andar expression hota hai, yahan price aur ternary dono print hote hain. Print ko screen ka stand-in samajh kar padho, kyunki CI mein framework nahi chalta.

```js PriceText.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function createElement(type, props, ...children) {
  return { type: type, children: children };
}
const price = 799;
const view = createElement("p", null, "Rs ", String(price));
console.log(view.children.join(""));
const empty = createElement("p", null, price > 0 ? "in stock" : "sold out");
console.log(empty.children[0]);
```

**Expected output**

```output
Rs 799
in stock
```

### 2.2 className

:::steps
title: className
subtitle: Jaise Myntra aur className
nodes: HTML | JS | JSX
captions: class | keyword | className
pill: ok | focus
step: 1. HTML | HTML attribute class hota hai. | focus: 0
step: 2. JS | class JavaScript ka keyword hai. | focus: 1
step: 3. JSX | JSX mein className likhte hain. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition className hai. className JSX ka naam hai HTML class attribute ke liye, kyunki class JavaScript mein pehle se keyword hai. Myntra sale badge className sale le sakta hai, jo asli element pe class attribute ban jaata hai. Agar aap JSX mein class likho, use galti maano aur className kar do. Aur naam bhi badalte hain, jaise label pe htmlFor, kyunki for bhi keyword hai. Bolte waqt class ko className se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Copy kiya hua HTML snippet class rakhta hai, aur style kabhi nahi lagti. Compiler JSX mein class ko CSS ka hook nahi maanta. Jab snippet component mein aaye, class ko className se badal do. Static page se copy kiya Myntra card badge pe className maangta hai, tab sale colour aata hai. JSX mein main className likhta hoon, kyunki class JavaScript ka keyword hai.

## 3. Text safe rehta hai

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. In this lesson, it handles a product title shown as a tag and text. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Text safe rehta hai
subtitle: Jaise Myntra user ke text ko tag banne se kaise rokें dikhaye
nodes: User | Child | Raw
captions: text | escaped | avoid
pill: ok | focus
step: 1. User | User ka text string hai. | focus: 0
step: 2. Child | Expression text ki tarah escape hoti hai. | focus: 1
step: 3. Raw | Raw HTML alag aur khatarnak rasta hai. | focus: 2
:::

### 3.1 Escape

:::steps
title: Escape
subtitle: Jaise Myntra aur Escape
nodes: User | Child | Raw
captions: text | escaped | avoid
pill: ok | focus
step: 1. User | User ka text string hai. | focus: 0
step: 2. Child | Expression text ki tarah escape hoti hai. | focus: 1
step: 3. Raw | Raw HTML alag aur khatarnak rasta hai. | focus: 2
:::

Escaped text woh idea hai jiska naam pehle lena chahiye. Braces mein rakha text escape hota hai, isliye jo characters tags jaise lagen woh elements nahi, characters bankar dikhte hain. Jo Myntra review mein less-than sign ho woh naye tag ke bajaye dikhta hua text rehta hai. Model String(price) ko children mein rakhta hai, jo text hai, HTML ka tukda nahi. Yahi wajah hai JSX haath se HTML strings jodne se safer hai. Bolte waqt escaped text ko asli tag se alag rakho, kyunki yeh dono ek cheez nahi hote.

Is slip ko pehle chhod do, warna yeh aadat ban sakti hai. Review string raw HTML ki tarah daal di jaati hai taaki user ke bold tags kaam karein. Raw HTML script bhi le kar aa sakta hai. Aasani aur risk saath aate hain. User text ko expression ki tarah dikhao. Raw HTML sirf reviewed aur sanitised source ke saath lo. Myntra review ka body text child hona chahiye, shopper ka markup blob nahi. Main user text braces mein rakhta hoon taaki woh text rahe. Default mein raw HTML inject nahi karta.

### 3.2 Ek parent

:::steps
title: Ek parent
subtitle: Jaise Myntra aur Ek parent
nodes: Return | Wrap | Fragment
captions: one | parent | group
pill: ok | focus
step: 1. Return | Return ek value hoti hai. | focus: 0
step: 2. Wrap | Do tags ek parent maangte hain. | focus: 1
step: 3. Fragment | Fragment extra node ke bina group karta hai. | focus: 2
:::

Tools se pehle picture ka naam lo. Naam One parent hai. JSX ko ek value deni hoti hai, isliye bagal ki tags parent element ya fragment mein lapeti jaati hain. Myntra card ek article return karta hai jisme image aur price hon, dono ko siblings ki tarah return karne ki jagah. Agar compile error adjacent elements kahe, to wrapper jodo. Fragment woh wrapper hai jab aap layout mein extra box nahi chahte. Bolte waqt ek return ko do siblings se alag rakho, kyunki yeh dono ek cheez nahi hote.

Trap ko zor se bolo taaki aap sun sako. Yeh trap hai. Elements ki array bina key plan ke return kar di jaati hai, aur list baad mein bigadti hai. Array ek value ho sakti hai, lekin list children ko stable identity chahiye, jo keys wala chapter hai. Fixed pair ko ab parent mein lapeto, aur lambi list map karne se pehle keys seekho. Myntra card ka title aur price fixed pair hai. Products ki list baad ki problem hai. Main adjacent tags ke liye ek parent return karta hoon. Mapped list ko keys bhi chahiye.

## 4. Roz ka padhna

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. In this lesson, it handles a product title shown as a tag and text. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Roz ka padhna
subtitle: Jaise Myntra JSX line ko call ki tarah kaise padhein dikhaye
nodes: Name | Attrs | Body
captions: tag | props | children
pill: ok | focus
step: 1. Name | Pehle tag ya component ka naam dekho. | focus: 0
step: 2. Attrs | Attributes props hain. | focus: 1
step: 3. Body | Beech ka hissa children hai. | focus: 2
:::

### 4.1 Line padhna

:::steps
title: Line padhna
subtitle: Jaise Myntra aur Line padhna
nodes: Name | Attrs | Body
captions: tag | props | children
pill: ok | focus
step: 1. Name | Pehle tag ya component ka naam dekho. | focus: 0
step: 2. Attrs | Attributes props hain. | focus: 1
step: 3. Body | Beech ka hissa children hai. | focus: 2
:::

Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three parts kya hai. JSX line ko naam, phir props, phir children ki tarah padho. Yahi order compiled call ka hai. Label wala Myntra button mein component ka naam hota hai, shayad className prop, aur label child hota hai. `function Title(props) { return <h2>{props.name}</h2>; }` pe har hissa dikhao: Title naam hai, props.name expression hai, h2 tag hai. Agar naam capital ho to yeh aapka component hai. Agar chhota ho to yeh host tag hai. Bolte waqt naam ko children se alag rakho, kyunki yeh dono ek cheez nahi hote.

Galat move likh lo, phir use badal do. Yeh isliye karo. Lamba JSX block sirf HTML ki tarah pada jaata hai, isliye curly expression chhoot jaati hai. Tags jaani pehchani hain, aur braces wahi hissa hai jo asal mein JavaScript hai. Jab screen pe galat number ho, debug karte waqt pehle braces dhoondo. Jo Myntra price blank dikhe usme aksar khaali expression hoti hai, toota hua tag naam nahi. Main JSX ko naam, props, children ki tarah padhta hoon, aur value galat ho to braces dekhta hoon.

### 4.2 Model ki seema

:::steps
title: Model ki seema
subtitle: Jaise Myntra aur Model ki seema
nodes: Prose | Node | Real
captions: tags | call | compile
pill: ok | focus
step: 1. Prose | Tags prose mein inline hain. | focus: 0
step: 2. Node | Node sirf call chalata hai. | focus: 1
step: 3. Real | Asli app compiler use karti hai. | focus: 2
:::

Pehle definition rakho, phir use asli screen pe baithao. Yeh definition Two views hai. Aap tag syntax lesson ke text mein dekhte ho, aur call Node mein chalate ho, kyunki yahi do cheezein yeh site surakshit tareeke se sikha sakti hai. Myntra title `function Title(props) { return <h2>{props.name}</h2>; }` ki tarah describe hoti hai, aur TitleElement.js h2 aur Kurta print karta hai. Angle brackets ko js file mein paste karke yeh expect mat karo ki CI unhe compile karegi. concept-model comment file ko compiled output ka stand-in batata hai, JSX parser nahi. Bolte waqt prose ko Node file se alag rakho, kyunki yeh dono ek cheez nahi hote.

Review mein pehle yahi pattern dhoondo, kyunki yahin se bug nikalta hai. Lesson chhod di jaati hai kyunki sample mein angle brackets nahi hain. Brackets syntax sugar hain. Call wahi idea hai jo chalti hai. Inline tags padho, phir file chalao, aur dono ko zor se bolo. Myntra engineer app mein tags likhta hai, aur yeh bhi samajhta hai ki woh calls ban jaati hain. JSX woh syntax hai jo main likhta hoon. createElement woh shape hai jo main yahan chala sakta hoon.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: JSX is syntax. A compiler turns the tags into a call. | Browser angle brackets seedha nahi padhta.
line: Curly braces hold an expression, not a statement. | if block braces ke andar nahi likhte.
line: In JSX I write className, not class. | class JavaScript ka keyword hai.
line: Adjacent tags need one parent or a fragment. | Function ek hi value return karti hai.
line: User text in braces stays text. | Raw HTML default rasta nahi hai.
line: I read a line as name, props, and children. | Capital naam component hota hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Tags aur call.** The compiled call woh idea hai jiska naam pehle lena chahiye. Compiled form ek call hai jisme type aur children hain, jise sample haath se createElement ke roop mein likhta hai. Myntra heading jo h2 ke andar Kurta shabd ho, h2 print karti hai aur phir Kurta. Inline example `function Title(props) { return <h2>{props.name}</h2>; }` ko print se milao: tag ka naam h2 hai aur text child hai. props null ho sakte hain jab tag pe koi attribute na ho, isliye sample null pass karta hai. Bolte waqt tag ko call se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **2. Expressions.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki An expression kya hai. Curly braces JavaScript expression ko mark karti hain, jaise variable ya ternary, aur result child ban jaata hai. Myntra paragraph Rs 799 print karta hai, aur doosri line in stock print karti hai kyunki price zero se badi hai. Aap price ko tag ke andar `{price}` likhoge. Model uski jagah String(price) child banata hai. Expression ek value hai. Yeh poore if block ya for loop ki jagah nahi hai. Bolte waqt plain text ko expression se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **3. Text safe rehta hai.** Escaped text woh idea hai jiska naam pehle lena chahiye. Braces mein rakha text escape hota hai, isliye jo characters tags jaise lagen woh elements nahi, characters bankar dikhte hain. Jo Myntra review mein less-than sign ho woh naye tag ke bajaye dikhta hua text rehta hai. Model String(price) ko children mein rakhta hai, jo text hai, HTML ka tukda nahi. Yahi wajah hai JSX haath se HTML strings jodne se safer hai. Bolte waqt escaped text ko asli tag se alag rakho, kyunki yeh dono ek cheez nahi hote.
- **4. Roz ka padhna.** Agar aap ek case dobara suna sako to samajh aa gaya hai ki Three parts kya hai. JSX line ko naam, phir props, phir children ki tarah padho. Yahi order compiled call ka hai. Label wala Myntra button mein component ka naam hota hai, shayad className prop, aur label child hota hai. `function Title(props) { return <h2>{props.name}</h2>; }` pe har hissa dikhao: Title naam hai, props.name expression hai, h2 tag hai. Agar naam capital ho to yeh aapka component hai. Agar chhota ho to yeh host tag hai. Bolte waqt naam ko children se alag rakho, kyunki yeh dono ek cheez nahi hote.

## Practice Questions

1. JSX kya hai?

:::answer
**Jawab:** JSX woh syntax hai jo JavaScript ke andar HTML jaisi tags likhne deti hai, aur compiler use function call banata hai.

1. Title function h2 return karti hai.
2. Model createElement se h2 aur Kurta print karta hai.
3. CI JSX file nahi chalata.

**Edges:** Browser JSX ko seedha nahi samajhta.
:::

2. Curly braces kya karti hain?

:::answer
**Jawab:** Curly braces ke andar JavaScript expression hota hai, jaise price ya ternary.

1. Rs 799 children join se banta hai.
2. price > 0 in stock chunta hai.
3. Brace ke bahar naam text rehta hai.

**Edges:** Brace ke andar poora statement if nahi likhte.
:::

3. className HTML class se alag kyun hai?

:::answer
**Jawab:** class JavaScript ka keyword hai, isliye JSX styling ke liye className attribute use karti hai.

1. HTML mein class hota hai.
2. JSX mein className hota hai.
3. Model props object mein className rakh sakta hai.

**Edges:** class likh dena compile error ya galat attribute ban sakta hai.
:::

4. Ek parent kyun chahiye?

:::answer
**Jawab:** Function ek value return karti hai, isliye do tags ko ek parent ya fragment ke andar hona chahiye.

1. createElement ek object return karta hai.
2. Do siblings children array mein reh sakte hain.
3. Fragment unhe bina extra tag ke jodta hai.

**Edges:** Do return values JavaScript mein legal nahi hoti.
:::

5. JSX injection safe kaise rehti hai?

:::answer
**Jawab:** Curly expression text ki tarah escape hota hai, isliye user ka markup tag nahi banta.

1. Name children mein string rehti hai.
2. HTML string ko seedha mat ghusaao.
3. Model String(price) se text banata hai.

**Edges:** dangerouslySetInnerHTML raw HTML daalta hai.
:::

6. Compiler JSX ko kya banata hai?

:::answer
**Jawab:** Compiler tags ko createElement jaisi call mein badalta hai, jo type aur children rakhti hai.

1. h2 type hai.
2. Kurta pehla child hai.
3. Props null ho sakte hain.

**Edges:** Call ko haath se likhna roz zaroori nahi.
:::

## Assignment

Aaj ek chhoti file khud likho aur chalao. Ek createElement call likho jo h2 aur ek product naam print kare. Output ko chapter ke sample se milao. Agar line alag aaye to pehle check dekho, phir value. Yeh Myntra ka interview task nahi hai, sirf aapki practice hai, isliye koi private number guess mat karo.

## Q&A

:::qa
JSX HTML se kaise alag hai?
---
Seedha jawab yeh hai. JSX woh syntax hai jo JavaScript ke andar HTML jaisi tags likhne deti hai, aur compiler use function call banata hai. Title function h2 return karti hai. Myntra jaisa chhota scene yeh point pakad leta hai. Model createElement se h2 aur Kurta print karta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Browser JSX ko seedha nahi samajhta. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. CI JSX file nahi chalata. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab poochein, bolo tags compile hokar element call banati hain.
:::

:::qa
Tag ke andar variable kaise dikhate hain?
---
Seedha jawab yeh hai. Curly braces ke andar JavaScript expression hota hai, jaise price ya ternary. Rs 799 children join se banta hai. Myntra jaisa chhota scene yeh point pakad leta hai. price > 0 in stock chunta hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Brace ke andar poora statement if nahi likhte. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Brace ke bahar naam text rehta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab text aur number milana ho, expression ko braces mein rakho.
:::

:::qa
JSX mein class kyun nahi likhte?
---
Seedha jawab yeh hai. class JavaScript ka keyword hai, isliye JSX styling ke liye className attribute use karti hai. HTML mein class hota hai. Myntra jaisa chhota scene yeh point pakad leta hai. JSX mein className hota hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. class likh dena compile error ya galat attribute ban sakta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Model props object mein className rakh sakta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab style lagao, className bolo.
:::

:::qa
Do tags ko bina wrapper ke return karna kya karta hai?
---
Seedha jawab yeh hai. Function ek value return karti hai, isliye do tags ko ek parent ya fragment ke andar hona chahiye. createElement ek object return karta hai. Myntra jaisa chhota scene yeh point pakad leta hai. Do siblings children array mein reh sakte hain. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Do return values JavaScript mein legal nahi hoti. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Fragment unhe bina extra tag ke jodta hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab do tags hon, unhe ek parent do.
:::

:::qa
User ka text HTML kyun nahi ban jaata?
---
Seedha jawab yeh hai. Curly expression text ki tarah escape hota hai, isliye user ka markup tag nahi banta. Name children mein string rehti hai. Myntra jaisa chhota scene yeh point pakad leta hai. HTML string ko seedha mat ghusaao. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. dangerouslySetInnerHTML raw HTML daalta hai. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Model String(price) se text banata hai. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab user text dikhao, use expression ki tarah rakho.
:::

:::qa
createElement aur JSX ka rishta kya hai?
---
Seedha jawab yeh hai. Compiler tags ko createElement jaisi call mein badalta hai, jo type aur children rakhti hai. h2 type hai. Myntra jaisa chhota scene yeh point pakad leta hai. Kurta pehla child hai. Agar interviewer sir hila de to yahin ruk jao, aur example tab do jab woh ek case maange.

Edge bhi bolo. Call ko haath se likhna roz zaroori nahi. Yeh isliye matter karta hai kyunki baad ka review isi pe atakta hai. Props null ho sakte hain. Agar yeh hissa chhoot gaya to happy path sahi lagega aur review baad mein fail hoga. Jab debug karo, socho compiler ne kaun si call banayi.
:::

