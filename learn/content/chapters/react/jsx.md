---
title: JSX
slug: jsx
section: react
code: js
description: "JSX JavaScript ke andar tags hain. Compiler unhe element call banata hai. Curly braces expression ke liye hain. Yeh lesson call ko Node mein dikhata hai."
tags: [react, jsx, create-element, expression]
---

## Introduction

JSX ek aisi syntax hai jo JavaScript ke andar HTML jaise tags likhne deti hai, aur compiler un tags ko ek function call mein badal deta hai jo element banata hai. Myntra title ko aise likha ja sakta hai: `function Title(props) { return <h2>{props.name}</h2>; }`, jo ek `h2` element banata hai aur product ka naam uske andar rakhta hai. Neeche diya gaya sample JSX parse nahi karta, balki seedha `createElement` call karta hai aur `h2` aur `Kurta` print karta hai—yahi compiled call ki asli shape hai. Kyunki CI bina JSX compiler ke plain Node chalati hai, executable model plain JavaScript mein hai aur tag syntax prose mein inline code ke roop mein rakha gaya hai. Samjhate waqt source file ke tags aur unse banne wale function call ko hamesha alag-alag samjho.

Ek common galatfehmi yeh hai ki JSX ko HTML ki string maan liya jaata hai jise browser khud parse kar lega. Asal mein browser ko compile step ke baad JavaScript milti hai, source ke raw angle brackets nahi. Hamesha clear rakho ki compiler tags ko `createElement` calls mein rewrite karta hai. Myntra product page aise calls ka bundle ship karta hai, aur sample ka `h2` aur `Kurta` wala print ek call ka simplified model hai.

## 1. Tags aur call

### 1.1 Syntax

JSX ka compiled form ek function call hai jisme tag ka type aur children hote hain, jise hamara sample haath se `createElement` ke zariye likhta hai. Myntra heading jo `h2` ke andar `Kurta` likhti hai, pehle `h2` aur phir `Kurta` print karti hai. Inline example `function Title(props) { return <h2>{props.name}</h2>; }` ko output se milao: tag ka naam `h2` hai aur text uska child hai. Jab tag pe koi attribute na ho, to `props` `null` ho sakta hai—isliye sample doosre argument mein `null` pass karta hai. Bolte waqt tag syntax aur compiled call ko alag rakho.

Angle brackets ko seedha plain Node file mein paste mat karo, kyunki Node bina compile step ke JSX parse nahi kar sakta. Is course ki CI sirf plain Node chalati hai, isliye tag syntax prose mein rakho aur code mein `createElement` model chalao. Myntra sample file `TitleElement.js` bina kisi JSX syntax ke run aur print hoti hai, taaki aap inline tags se JSX samjha sako aur usi shape ki plain call chala sako.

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

Children woh values hain jo opening tag aur closing tag ke beech likhi jaati hain, aur yeh compiled element ka `children` array ban jaati hain. Myntra ki price line mein pehle `"Rs "` text aur phir number ho sakta hai, yani ek paragraph ke do children. Doosra sample in children ko jodkar `Rs 799` banata hai, jo dikhata hai ki do hisse milkar ek line bante hain. Ek single child plain text ho sakta hai, aur kai children bhi milkar ek hi element ke andar rehte hain kyunki parent tag hi return value hota hai. Structure samjhate waqt parent tag aur uske children ko alag rakho.

Do sibling tags ko bina parent ke comma lagakar return mat karo, kyunki JavaScript function sirf ek hi value return kar sakta hai. Do bagal-bagal ke elements ko ek parent element ya fragment mein wrap karna padta hai—real React mein fragment bina extra DOM node add kiye unhe group kar deta hai. Myntra card apne title aur price ko ek `section` mein wrap kar sakta hai, taaki component ek hi value return kare.

## 2. Expressions

### 2.1 Curly braces

Curly braces ke andar JavaScript expression likha jaata hai—jaise koi variable ya ternary—aur uska result element ka child ban jaata hai. Hamare model mein Myntra paragraph `Rs 799` print karta hai, aur doosri line `in stock` print karti hai kyunki `price` zero se zyada hai. JSX mein aap tag ke andar `{price}` likhoge, jabki Node model uski jagah `String(price)` child pass karta hai. Yaad rakho ki curly braces ek expression ke liye hain jo value deta hai, poore `if` block ya `for` loop ke liye nahi—isliye plain text aur dynamic expression ko alag rakho.

Agar aap braces ke andar `if` statement paste kar doge to compile fail ho jayega, kyunki statement koi aisi value nahi deta jise element mein rakha ja sake. Uski jagah ternary expression use karo ya `return` se pehle variable mein text nikaal lo. Neeche diya gaya sample ternary se `"in stock"` chunta hai aur use print karta hai.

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

JSX mein HTML ke `class` attribute ki jagah `className` likha jaata hai, kyunki `class` JavaScript mein pehle se ek reserved keyword hai. Myntra sale badge pe `className="sale"` likhne se rendered DOM element pe `class` attribute lag jaata hai. Iske alawa kuch aur attributes bhi badalte hain—jaise `<label>` pe `for` ki jagah `htmlFor`—isliye HTML attributes aur unke JSX prop naamon ko hamesha alag dhyan mein rakho.

Code review mein sabse pehle yeh check karo ki kahin static HTML se copy kiye gaye snippet mein `class` to nahi reh gaya, warna CSS style kabhi nahi lagegi. Compiler JSX mein `class` ko CSS hook nahi maanta, isliye snippet ko component mein laate hi `class` ko `className` se badal do. Static page se copy kiye gaye Myntra card ke badge pe `className` lagane ke baad hi sale colour dikhega.

## 3. Text safe rehta hai

### 3.1 Escape

Curly braces mein rakha gaya text automatically escape hota hai, isliye tags jaise dikhne wale characters naye elements banne ki bajaye plain characters ki tarah dikhte hain. Agar kisi Myntra review mein less-than sign (`<`) ho, to woh naya tag kholne ke bajaye screen par text ki tarah hi dikhega. Hamara model `String(price)` ko `children` mein plain text ki tarah rakhta hai, HTML markup ki tarah nahi—yahi wajah hai ki JSX haath se HTML strings jodne se zyada safe hai.

User ke bold tags chalane ke chakkar mein review string ko raw HTML ki tarah inject mat karo, kyunki raw HTML ke saath malicious script bhi aa sakta hai. Aasani aur security risk saath aate hain, isliye user text ko normal expression ki tarah dikhao aur raw HTML sirf reviewed aur sanitised source ke liye hi rakho. Myntra review ka body hamesha ek text child hona chahiye, shopper ka raw markup nahi.

### 3.2 Ek parent

Kyunki JSX ko ek hi value return karni hoti hai, bagal-bagal ke tags ko ek parent element ya fragment mein wrap karna zaroori hai. Myntra card image aur price ko alag-alag siblings ki tarah return karne ki jagah ek `article` ke andar return karta hai. Agar compile error adjacent elements ke baare mein bole, to ek wrapper jodo—aur jab layout mein extra box nahi chahiye to fragment use karo.

Bina key plan ke elements ka array return karna bhi baad mein list update hone par gadbad kar sakta hai. Bhale hi array ek value ho, list children ko stable identity chahiye hoti hai, jise hum keys wale chapter mein padhenge. Myntra card ke title aur price jaise fixed pair ko abhi ek parent mein wrap karo, aur products ki list map karne se pehle keys samjho.

## 4. Roz ka padhna

### 4.1 Line padhna

JSX line ko compiled call ke order mein padho: pehle naam, phir props, aur phir children. Label wale Myntra button mein component ka naam hota hai, shayad `className` prop, aur label uska child hota hai. `function Title(props) { return <h2>{props.name}</h2>; }` mein `Title` component ka naam hai, `h2` host tag hai, aur `props.name` expression child hai. Capital naam aapke apne component ko batata hai, jabki lowercase naam built-in host tag ko.

Lambe JSX block ko sirf HTML samajh kar mat padho, warna curly braces wale expressions nazarandaaz ho jayenge jahan asal JavaScript chal rahi hoti hai. Screen par galat number dikhne par debug karte waqt sabse pehle braces dekho. Agar Myntra price blank dikh raha hai, to aksar wajah khaali ya undefined expression hoti hai, toota hua tag naam nahi.

### 4.2 Model ki seema

Aap lesson text mein JSX tag syntax dekhte ho aur Node mein compiled `createElement` call chalate ho, kyunki is environment mein yahi do cheezein safely sikhayi ja sakti hain. Myntra title prose mein `function Title(props) { return <h2>{props.name}</h2>; }` ki tarah likha hai, jabki `TitleElement.js` `h2` aur `Kurta` print karta hai. Angle brackets ko `.js` file mein paste karke yeh expect mat karo ki CI unhe compile karegi; `concept-model` comment file ko compiled output ka stand-in batata hai, JSX parser nahi.

Sirf isliye lesson mat chhodo kyunki runnable sample mein angle brackets nahi hain. Brackets syntax sugar hain, jabki function call woh asli idea hai jo run hota hai. Inline tags padho, Node file chalao, aur samjho ki app mein likha har tag neeche jaakar ek call hi banta hai.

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
- **5. Edge.** Browser JSX ko seedha nahi samajhta.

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

