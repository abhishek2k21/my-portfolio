---
title: "Values aur types"
slug: values-and-types
section: javascript
code: js
description: "JavaScript values, primitives, typeof, aur let versus const."
tags: [javascript, types, typeof, const]
---

## Introduction

JavaScript program values ke saath kaam karta hai. Value woh data hai jo variable ke naam pe pada ho, jaise 40 ya "idli". Har value ka ek type hota hai. Type batata hai value kis tarah ki hai: text, number, ya haan/na. Aap type likhte nahi ho jaise Java mein. JavaScript type ko value se nikalta hai. Is chapter mein aap primitives, typeof, aur let aur const seekhoge. Browser ka document yahan nahi aayega. Files Node mein chalti hain.

Primitive ek aisi value hai jo object nahi hai. string, number, boolean, undefined, null, bigint, aur symbol primitives hain. null ka matlab jaan boojh kar khali hai. undefined ka matlab abhi value di hi nahi. typeof null "object" bolta hai. Yeh purani galti hai jo language mein reh gayi. Ise yaad rakho taaki aap null check galat na likho. Baaki types seedhe hain. Number decimal bhi ho sakta hai, aur woh exact fraction nahi hota.

## 1. Value kya hai

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe jaisa payment screen amount ko number aur status ko string mein rakh sakta hai. Yeh PhonePe ka private code nahi hai, sirf seekhne ka example hai.
en: A payment screen like PhonePe can keep an amount as a number and a status as a string. This is a teaching example, not private code from PhonePe.
:::

:::steps
title: Value kya hai
subtitle: Jaise PhonePe ek amount dikhaye
nodes: Name | Value | Type
captions: dish | idli | string
pill: ok | focus
step: 1. The name | const naam banata hai. | focus: 0
step: 2. The value | Equals ke right pe value hai. | focus: 1
step: 3. The type | Type value ke saath aata hai, alag se declare nahi hota. | focus: 2
:::

### 1.1 Naam aur value

:::steps
title: Naam aur value
subtitle: Jaise PhonePe aur Naam aur value
nodes: Name | Value | Type
captions: dish | idli | string
pill: ok | focus
step: 1. The name | const naam banata hai. | focus: 0
step: 2. The value | Equals ke right pe value hai. | focus: 1
step: 3. The type | Type value ke saath aata hai, alag se declare nahi hota. | focus: 2
:::

Ek statement `const dish = "idli"` naam dish ko string idli se jodti hai. Naam aap choose karte ho. Value data hai. Quotes ke andar ka text string hai. Bina quotes ke 40 number hai. true aur false boolean hain, haan aur na. Unhe quotes mein mat likho, warna woh string ban jayenge. `const price = 40` number hai. `const price = "40"` string hai. Dono print hone pe milte se lagte hain, lekin type alag hai. Baad ke operators chapter mein `===` yeh farak pakdega.

Naam camelCase mein rakho, jaise upiId, aur space mat daalo. Naam number se shuru nahi ho sakta. const aur let keywords hain, unhe naam mat banao. Agar naam declare hi na ho aur aap use padho, to strict mode mein error aata hai. File ke upar 'use strict' likhna zaroori nahi jab code module ho, lekin assignment to undeclared name phir bhi galat habit hai. Pehle naam banao, phir value do, phir print karo. Yahi teen kadam har chhoti file ka skeleton hai.

Yeh file teen values print karti hai: string, number, aur boolean. Node ise chalata hai, browser nahi.

```js Values.js run
// Print a string, a number, and a boolean
const dish = "idli";
const price = 40;
const available = true;
console.log(dish);
console.log(price);
console.log(available);
```

**Expected output**

```output
idli
40
true
```

### 1.2 Print karna

:::steps
title: Print karna
subtitle: Jaise PhonePe aur Print karna
nodes: console | log | Line
captions: object | method | one value
pill: ok | focus
step: 1. console | console Node aur browser dono mein hota hai. | focus: 0
step: 2. log | log value ko stdout pe likhta hai. | focus: 1
step: 3. One line | Har log ek nayi line pe jata hai. | focus: 2
:::

`console.log` value ko print karta hai aur cursor ko agli line pe le jata hai. Teen alag log teen lines dete hain. Ek log mein comma se kai values ek hi line pe aa sakti hain, space ke saath. Is course ki files ek value per line rakhti hain taaki output seedha match ho. `console.log` browser ka alert nahi hai. Yeh terminal ya devtools console mein text hai. Aapki file ke upar comment `//` se shuru hota hai. Comment run nahi hota. Woh aapke liye note hai.

Values.js teen lines print karti hai: idli, 40, aur true. Number bina quotes ke print hota hai, string bina quotes ke dikhti hai output mein. Output mein quotes nahi aati, isliye aap type wahan se nahi pehchan sakte. Isliye agla program typeof chalata hai. Agar aap console.log ko hata doge to file chup chap khatam ho jayegi aur test fail hoga, kyunki expected output khali nahi hai. Har runnable file ka output pehle se likha hai.

## 2. Primitives

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe jaisa payment screen amount ko number aur status ko string mein rakh sakta hai. Yeh PhonePe ka private code nahi hai, sirf seekhne ka example hai.
en: A payment screen like PhonePe can keep an amount as a number and a status as a string. This is a teaching example, not private code from PhonePe.
:::

:::steps
title: Primitives
subtitle: Jaise PhonePe ek status dikhaye
nodes: string | number | boolean
captions: text | amount | yes or no
pill: ok | focus
step: 1. Text | string quotes ke andar hoti hai. | focus: 0
step: 2. Amount | number quotes ke bina hota hai. | focus: 1
step: 3. Yes or no | boolean true ya false hai. | focus: 2
:::

### 2.1 string number boolean

:::steps
title: string number boolean
subtitle: Jaise PhonePe aur string number boolean
nodes: string | number | boolean
captions: text | amount | yes or no
pill: ok | focus
step: 1. Text | string quotes ke andar hoti hai. | focus: 0
step: 2. Amount | number quotes ke bina hota hai. | focus: 1
step: 3. Yes or no | boolean true ya false hai. | focus: 2
:::

string double quotes, single quotes, ya backticks mein likhi ja sakti hai. Backticks template literal kehte hain aur `${price}` jaisa insert allow karte hain. Number integer ya decimal ho sakta hai. `0.1 + 0.1 + 0.1` 0.3 nahi hota, kyunki number binary fraction hai. Comparison mein isse surprise hota hai. Paise ko integer paise mein rakhna, jaise 100 rupees ko 10000 paise, is surprise se bachata hai. boolean sirf true ya false hai. Koi "yes" string boolean nahi hai.

Template literal tab use karo jab aap string ke beech value ghusana chahte ho. `Paid ${price}` price ko text mein jod deta hai, aur result string hota hai, number nahi. Jodne se type badal jata hai. Agar aapko baad mein hisaab karna hai to string ko Number se convert karo, aur NaN check karo. NaN ka matlab not a number hai, aur woh bhi number type hai. typeof NaN number hota hai. Yeh aur ek ajeeb corner hai jo typeof akela nahi samjhata.

### 2.2 null aur undefined

:::steps
title: null aur undefined
subtitle: Jaise PhonePe aur null aur undefined
nodes: undefined | null | Check
captions: missing | empty | not typeof
pill: ok | focus
step: 1. Missing | undefined ka matlab value di nahi gayi. | focus: 0
step: 2. Empty on purpose | null ka matlab jaan boojh kar khali hai. | focus: 1
step: 3. Check directly | null ko === null se check karo, typeof se nahi. | focus: 2
:::

Agar aap variable declare karke value na do, `let status` undefined hai. Function jo return na kare undefined return karti hai. Missing property bhi undefined deti hai, objects chapter mein. null aap khud likhte ho jab koi amount nahi hai aur yeh jaan boojh kar hai. Dono ko ek mat samjho. `null == undefined` true hai, loose equality ki wajah se. `null === undefined` false hai. Hamesha `===` use karo. typeof null "object" hai, isliye `typeof value === "object"` null ko bhi pakad leta hai. null ke liye `value === null` likho.

Ek chhota helper soch sakte ho: value null ya undefined hai ya nahi. `value == null` dono ko pakadta hai, kyunki loose equality unhe milati hai. Yeh ek woh jagah hai jahan == jaan boojh kar use hota hai. Baaki jagah === rakho. Optional chaining aur nullish coalescing agle operators chapter mein hain. Abhi itna kaafi hai ki missing aur empty alag shabd hain. Payment status missing ho to aap bug dhundo. Status null ho to user ne abhi pay nahi kiya, yeh valid state ho sakti hai.

## 3. typeof

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe jaisa payment screen amount ko number aur status ko string mein rakh sakta hai. Yeh PhonePe ka private code nahi hai, sirf seekhne ka example hai.
en: A payment screen like PhonePe can keep an amount as a number and a status as a string. This is a teaching example, not private code from PhonePe.
:::

:::steps
title: typeof
subtitle: Jaise PhonePe ek type check dikhaye
nodes: Operator | String | null
captions: typeof | name | object
pill: ok | focus
step: 1. An operator | typeof value ke aage lagta hai. | focus: 0
step: 2. A string name | Result hamesha string hai, jaise number. | focus: 1
step: 3. null lies | typeof null object hai. | focus: 2
:::

### 3.1 typeof kya bolta hai

:::steps
title: typeof kya bolta hai
subtitle: Jaise PhonePe aur typeof kya bolta hai
nodes: Operator | String | null
captions: typeof | name | object
pill: ok | focus
step: 1. An operator | typeof value ke aage lagta hai. | focus: 0
step: 2. A string name | Result hamesha string hai, jaise number. | focus: 1
step: 3. null lies | typeof null object hai. | focus: 2
:::

`typeof` operator hai, function call nahi. `typeof 40` string "number" hai. `typeof "idli"` "string" hai. `typeof true` "boolean" hai. `typeof undefined` "undefined" hai. Function pe "function" aata hai, chahe function object hi ho. Array pe "object" aata hai. Array ko `Array.isArray` se check karte hain, typeof se nahi. Yeh limits jaan lo taaki aap typeof ko har sawal ka jawab na maan lo. Woh ek naam deta hai, poori story nahi.

Typeof.js paanch lines print karti hai: string, number, boolean, undefined, aur object. Aakhri line null ki hai. Agar aap interview mein bolo ki typeof null null hota hai, to woh galat hai. Sahi line yeh hai: null primitive hai aur typeof uspe object return karta hai. Sample file yahi dikhati hai. Apne aap ko output se match karo, yaad se nahi. Jab result object aaye, agla sawal yeh pucho: kya yeh null hai, array hai, ya sach mein object hai.

typeof ek string naam return karta hai. null pe woh object bolta hai. Yeh purani language ki galti hai, aapki nahi.

```js Typeof.js run
// typeof reports a string name for a value
console.log(typeof "idli");
console.log(typeof 40);
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null);
```

**Expected output**

```output
string
number
boolean
undefined
object
```

### 3.2 bigint aur symbol

:::steps
title: bigint aur symbol
subtitle: Jaise PhonePe aur bigint aur symbol
nodes: bigint | symbol | Later
captions: huge | unique key | rare at first
pill: ok | focus
step: 1. Huge integers | bigint 20n ki tarah likha jata hai. | focus: 0
step: 2. Unique key | symbol ek unique naam hai. | focus: 1
step: 3. Later | Shuruat mein string aur number kaafi hain. | focus: 2
:::

bigint bahut bade integer ke liye hai. `20n` ek bigint hai. Use normal number se mix nahi kar sakte bina convert kiye. symbol ek unique key hai jo property name ban sakti hai aur doosri symbol se kabhi equal nahi hoti. Dono real hain aur shuruati pages pe rare hain. Unhe yaad rakho taaki `typeof` ki poori list adhuri na lage: string, number, bigint, boolean, undefined, symbol, object, aur function. null us list mein object ke neeche chhupa hai. Woh alag type hai jiska typeof jhoot bolta hai.

bigint tab chahiye jab integer 2^53 se bada ho, jaise kuch scientific ids. Payment amounts us range mein nahi aate, isliye number ya integer paise kaafi hain. symbol tab chahiye jab aap ek property chahte ho jo doosri file ke string key se takraaye nahi. Dono ko pehli file mein force mat karo. Unka naam jaan lo, sample mein unhe chhod do, aur jab koi purani code unhe use kare to pehchaan lo. typeof 20n bigint hota hai. typeof Symbol() symbol hota hai.

## 4. let aur const

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe jaisa payment screen amount ko number aur status ko string mein rakh sakta hai. Yeh PhonePe ka private code nahi hai, sirf seekhne ka example hai.
en: A payment screen like PhonePe can keep an amount as a number and a status as a string. This is a teaching example, not private code from PhonePe.
:::

:::steps
title: let aur const
subtitle: Jaise PhonePe ek fixed id dikhaye
nodes: const | let | Block
captions: fixed binding | new value | scope
pill: ok | focus
step: 1. Fixed binding | const naam ko nayi value nahi de sakta. | focus: 0
step: 2. New value | let naam ko nayi value de sakta hai. | focus: 1
step: 3. Block scope | Dono curly braces ke andar simte hain. | focus: 2
:::

### 4.1 const reassign nahi hota

:::steps
title: const reassign nahi hota
subtitle: Jaise PhonePe aur const reassign nahi hota
nodes: const | let | Block
captions: fixed binding | new value | scope
pill: ok | focus
step: 1. Fixed binding | const naam ko nayi value nahi de sakta. | focus: 0
step: 2. New value | let naam ko nayi value de sakta hai. | focus: 1
step: 3. Block scope | Dono curly braces ke andar simte hain. | focus: 2
:::

`const` binding ko dobara assign nahi kar sakte. `const id = "UPI1"; id = "UPI2"` error hai. `let id = "UPI1"; id = "UPI2"` chalega. const ka matlab value hamesha frozen nahi hai. Agar value object ya array ho, uske andar ke fields badal sakte hain. `const cart = { count: 1 }; cart.count = 2` valid hai. Naam cart ab bhi wahi object hai. Sirf field badli. Freeze chahiye ho to `Object.freeze` alag se hai, aur woh bhi gehra freeze nahi karta. Shuruat mein const rakho jab tak reassign ki zarurat na ho.

Block ek pair of curly braces hai, jaise if ya for ke andar. const us block ke bahar nahi dikhta. Do blocks mein same naam ho sakta hai, aur woh alag bindings hain. Yeh var se bada farak hai. Loop ke andar const tab kaam karta hai jab har iteration nayi binding banaye, jaise for loop ka apna index let se. const index = i har iteration pe naya const nahi banata agar woh loop ke bahar hai. Index ke liye let rakho. Fixed config ke liye const rakho.

### 4.2 var purana hai

:::steps
title: var purana hai
subtitle: Jaise PhonePe aur var purana hai
nodes: var | Function | let
captions: old | wide scope | prefer
pill: ok | focus
step: 1. Old keyword | var function ke scope mein hota hai. | focus: 0
step: 2. Wide | Block ke bahar bhi var dikhta hai. | focus: 1
step: 3. Prefer let | Nayi file mein let ya const likho. | focus: 2
:::

`var` purana keyword hai. Woh function scope leta hai, block scope nahi. `if` ke andar `var x = 1` function ke baaki hisse mein bhi dikhta hai. `let` aur `const` sirf us block mein dikhte hain jahan woh likhe gaye. var hoist hota hai, matlab declaration upar chali jati hai aur value tab tak undefined rehti hai. let bhi hoist hota hai, lekin line se pehle use karna error hai. Is area ko temporal dead zone kehte hain. Nayi code mein var mat likho. Purani file mein var dikhe to usse let samajh kar mat padho.

Ek chhota example: if (false) { var leaked = 1 } ke baad leaked undefined hota hai, error nahi, kyunki var function mein hoist ho chuka hai. Wahi if (false) { let hidden = 1 } ke baad hidden padhna error hai. Yeh farak bugs banata hai jab koi purani file copy karte ho. Baad ke ek chapter mein var ka ek aur nuksan dikhega, ek hi binding. Abhi sirf itna: nayi file let ya const, purani file ko carefully padho, aur typeof se value ka naam confirm karo.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A value has a type that comes with it. | Value ke saath type aata hai.
line: Quotes make a string. A bare number is a number. | Quotes string banate hain.
line: null means empty on purpose. undefined means missing. | null jaan boojh kar khali hai. undefined missing hai.
line: typeof null says object, and that is a bug. | typeof null object bolta hai, yeh bug hai.
line: Use triple equals, not double equals. | === use karo, == nahi.
line: const blocks a new assignment. It does not freeze fields. | const nayi assignment rokta hai, fields nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Value kya hai.** Ek statement `const dish = "idli"` naam dish ko string idli se jodti hai. Naam aap choose karte ho. Value data hai. Quotes ke andar ka text string hai. Bina quotes ke 40 number hai. true aur false boolean hain, haan aur na. Unhe quotes mein mat likho, warna woh string ban jayenge. `const price = 40` number hai. `const price = "40"` string hai. Dono print hone pe milte se lagte hain, lekin type alag hai. Baad ke operators chapter mein `===` yeh farak pakdega.
- **2. Primitives.** string double quotes, single quotes, ya backticks mein likhi ja sakti hai. Backticks template literal kehte hain aur `${price}` jaisa insert allow karte hain. Number integer ya decimal ho sakta hai. `0.1 + 0.1 + 0.1` 0.3 nahi hota, kyunki number binary fraction hai. Comparison mein isse surprise hota hai. Paise ko integer paise mein rakhna, jaise 100 rupees ko 10000 paise, is surprise se bachata hai. boolean sirf true ya false hai. Koi "yes" string boolean nahi hai.
- **3. typeof.** `typeof` operator hai, function call nahi. `typeof 40` string "number" hai. `typeof "idli"` "string" hai. `typeof true` "boolean" hai. `typeof undefined` "undefined" hai. Function pe "function" aata hai, chahe function object hi ho. Array pe "object" aata hai. Array ko `Array.isArray` se check karte hain, typeof se nahi. Yeh limits jaan lo taaki aap typeof ko har sawal ka jawab na maan lo. Woh ek naam deta hai, poori story nahi.
- **4. let aur const.** `const` binding ko dobara assign nahi kar sakte. `const id = "UPI1"; id = "UPI2"` error hai. `let id = "UPI1"; id = "UPI2"` chalega. const ka matlab value hamesha frozen nahi hai. Agar value object ya array ho, uske andar ke fields badal sakte hain. `const cart = { count: 1 }; cart.count = 2` valid hai. Naam cart ab bhi wahi object hai. Sirf field badli. Freeze chahiye ho to `Object.freeze` alag se hai, aur woh bhi gehra freeze nahi karta. Shuruat mein const rakho jab tak reassign ki zarurat na ho.

## Practice Questions

1. string aur number print mein milte hue bhi alag kyun hain?

:::answer
**Jawab:** "40" string hai. 40 number hai. Quotes type badal dete hain.

1. typeof "40" string hai.
2. typeof 40 number hai.
3. === inhe equal nahi maanta.

**Edges:** true quotes mein string ban jata hai.
:::

2. null aur undefined mein farak kya hai?

:::answer
**Jawab:** undefined missing hai. null jaan boojh kar khali hai.

1. let bina value ke undefined hai.
2. null aap khud likhte ho.
3. === unhe alag rakhta hai.

**Edges:** == unhe equal dikhata hai. Use mat karo.
:::

3. typeof null kya bolta hai aur kyun?

:::answer
**Jawab:** Woh object bolta hai. Yeh purani language ki galti hai.

1. null check === null se karo.
2. typeof object array ko bhi object kehta hai.
3. Array.isArray array ke liye hai.

**Edges:** typeof function function kehta hai.
:::

4. 0.1 teen baar jodne pe 0.3 kyun nahi milta?

:::answer
**Jawab:** number binary fraction hai, exact decimal nahi.

1. Paise ko integer mein rakho.
2. Display ke time rupee mein divide karo.
3. Direct === 0.3 pe bharosa mat karo.

**Edges:** bigint decimal ke liye nahi hai.
:::

5. const object ke field ko badalne deta hai?

:::answer
**Jawab:** Haan. const naam ko nayi value nahi dene deta. Andar ka field badal sakta hai.

1. const cart = { count: 1 } valid hai.
2. cart.count = 2 valid hai.
3. cart = {} error hai.

**Edges:** Object.freeze alag se hai aur gehra nahi hota.
:::

6. var ko nayi file mein kyun nahi likhte?

:::answer
**Jawab:** var function scope leta hai aur block ke bahar dikhta hai. let block mein rehta hai.

1. if ke andar var bahar leak hota hai.
2. let line se pehle use karna error hai.
3. const tab jab reassign na karna ho.

**Edges:** Purani file ka var let nahi hai.
:::

## Assignment

Values.js jaisa ek file banao jo ek string status, ek number amount, aur ek boolean paid print kare. Dusri file mein typeof un teen ka aur typeof null print karo. null ka result object aayega, use note mein likho ki yeh bug hai. Phir const id banao aur use reassign karke error dekho. Uske baad const order = { amount: 100 } banao aur order.amount badlo. Note mein likho ki naam nahi badla, field badli. var use mat karna.

## Q&A

:::qa
JavaScript value ka type kaise tay karta hai?
---
Type value ke saath aata hai. Aap alag se int ya string declare nahi karte. Quotes hon to string, number literal ho to number, true ya false ho to boolean.

Naam sirf binding hai. const price = "40" number nahi banata. typeof dekh kar confirm karo. Print aksar dono ko milta jaisa dikhata hai.
:::

:::qa
Primitive kaun se hain?
---
string, number, bigint, boolean, undefined, symbol, aur null. null primitive hai chahe typeof object bole. Function aur array objects hain.

undefined missing hai. null jaan boojh kar khali hai. == unhe milata hai, === nahi. Check ke liye === rakho.
:::

:::qa
typeof ke bharose ki limit kya hai?
---
Woh ek string naam deta hai. null pe object, array pe object, function pe function. Array ke liye Array.isArray use karo. null ke liye === null.

Yeh operator hai, function call nahi. Isse poora type system mat banao. Yeh pehli jaankari hai.
:::

:::qa
Decimal number exact kyun nahi hota?
---
JavaScript number IEEE-754 binary fraction hai. 0.1 teen baar jodne se 0.3 nahi banta. Paise ko integer paise mein rakho.

Display ke time divide karo. bigint bade integers ke liye hai, paise ke hisaab ka shortcut nahi. === ko decimal pe andha mat chalao.
:::

:::qa
const aur let mein practical farak kya hai?
---
const binding ko reassign nahi karne deta. let karta hai. Dono block scope hain. const object ke fields ko freeze nahi karta.

Pehle const likho. Jab loop counter ya badalta total ho, let use karo. var function scope leak karta hai, isliye nayi file mein mat likho.
:::

:::qa
Temporal dead zone kya hai?
---
let aur const hoist hote hain, lekin line se pehle unhe padhna error hai. Us gap ko temporal dead zone kehte hain. var us gap mein undefined deta hai.

Isliye declaration ko upar rakho aur use baad mein. var ko is behavior ka replacement mat samjho. Naya code let ya const hai.
:::

