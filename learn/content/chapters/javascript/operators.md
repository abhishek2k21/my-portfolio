---
title: Operators
slug: operators
section: javascript
code: js
description: "Arithmetic, strict equality, logical operators, aur nullish coalescing."
tags: [javascript, operators, equality, nullish]
---

## Introduction

Operator woh nishaan hai jo values ko jodta, compare karta, ya combine karta hai. Plus do numbers ko jodta hai aur do strings ko chipkaata bhi hai. Isi do kaam ki wajah se bug banta hai. Is chapter mein aap arithmetic, strict equality, logical and aur or, aur nullish coalescing dekhenge. Strict equality `===` type ko nahi badalti. Loose equality `==` badal deti hai. Roz ki file mein `===` rakho.

Nullish ka matlab null ya undefined hai. `??` sirf in dono pe fallback deta hai. `||` har falsy value pe fallback deta hai, jaise 0 aur khali string. Amount 0 valid ho sakti hai, isliye uspe `||` galat default laga deta hai. Sample file yahi farak print karti hai. Pehle hisaab, phir comparison. Dono files Node mein chalti hain aur output fixed hai.

## 1. Arithmetic

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay jaisa checkout bill aur tip ko numbers se jod sakta hai. Yeh Razorpay ka private formula nahi hai, sirf seekhne ka example hai.
en: A checkout like Razorpay can add a bill and a tip with numbers. This is a teaching example, not a private formula from Razorpay.
:::

:::steps
title: Arithmetic
subtitle: Jaise Razorpay ek bill aur tip dikhaye
nodes: Plus | Divide | Remainder
captions: 240 | 5 | 20
pill: ok | focus
step: 1. Add | bill plus tip 240 hai. | focus: 0
step: 2. Divide | 200 ko 40 se divide karne pe 5 aata hai. | focus: 1
step: 3. Remainder | 200 % 30 ka remainder 20 hai. | focus: 2
:::

### 1.1 Plus se remainder

:::steps
title: Plus se remainder
subtitle: Jaise Razorpay aur Plus se remainder
nodes: Plus | Divide | Remainder
captions: 240 | 5 | 20
pill: ok | focus
step: 1. Add | bill plus tip 240 hai. | focus: 0
step: 2. Divide | 200 ko 40 se divide karne pe 5 aata hai. | focus: 1
step: 3. Remainder | 200 % 30 ka remainder 20 hai. | focus: 2
:::

`+`, `-`, `*`, `/`, `%`, aur `**` arithmetic operators hain. `%` remainder hai, percentage nahi. `200 % 30` 20 hai, kyunki 30 * 6 = 180 aur 20 bachta hai. `**` power hai. `2 ** 3` 8 hai. Division kabhi integer divide nahi hoti. `5 / 2` 2.5 hai, 2 nahi. Sample mein 200 / 40 exact 5 hai, isliye decimal surprise nahi aata. Jab numbers divide evenly na hon, binary fraction wapas aa jata hai jo values chapter mein tha.

Sample file bill 200 aur tip 40 leti hai. Plus 240, minus 160, tip do guna 80, divide 5, aur 200 % 30 = 20. In paanch lines ko khud calculate karke file se match karo. Agar aap 200 / 40 ko 5.0 expect karte ho, print phir bhi 5 hota hai, kyunki trailing zero nahi dikhta. Remainder negative numbers pe sign dividend ka hota hai. Shuruat mein positive amounts rakho taaki sign ka rule baad mein aaye.

Yeh file bill aur tip pe plus, minus, multiply, divide, aur remainder print karti hai. 200 ko 40 se divide karne pe 5 aata hai.

```js Arithmetic.js run
// Arithmetic on two rupee amounts
const bill = 200;
const tip = 40;
console.log(bill + tip);
console.log(bill - tip);
console.log(tip * 2);
console.log(bill / tip);
console.log(bill % 30);
```

**Expected output**

```output
240
160
80
5
20
```

### 1.2 Plus string bhi chipkata hai

:::steps
title: Plus string bhi chipkata hai
subtitle: Jaise Razorpay aur Plus string bhi chipkata hai
nodes: Number | String | Convert
captions: add | join | Number
pill: ok | focus
step: 1. Two numbers | 40 + 2 number 42 hai. | focus: 0
step: 2. A string nearby | "40" + 2 string 402 ban jati hai. | focus: 1
step: 3. Convert on purpose | Number("40") se pehle number banao. | focus: 2
:::

Agar plus ke kisi ek side string hai, JavaScript doosri side ko string bana kar chipka deta hai. `"40" + 2` string `"402"` hai, number 42 nahi. `2 + 2 + "px"` pehle 4 number banata hai, phir `"4px"`. Order matter karta hai. `"px" + 2 + 2` `"px22"` hai, kyunki pehli string baaki ko string bana deti hai. Yeh bug form ke input se aata hai, kyunki input ki value hamesha string hoti hai. Amount jodne se pehle `Number(value)` karo.

`Number("")` 0 hai. `Number(" ")` bhi 0 hai. `Number("12px")` NaN hai. NaN kisi se bhi `===` nahi hota, khud se bhi nahi. `Number.isNaN(value)` use karo, `value === NaN` mat likho. `Number.isFinite` infinity aur NaN dono ko hataata hai. Form se aayi string ko is tarah check karo, phir jodo. Minus operator string ko number banane ki koshish karta hai: `"40" - 2` 38 hai. Plus chipkata hai, minus nahi. Is asymmetry ko yaad rakho.

## 2. Comparison

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay jaisa checkout bill aur tip ko numbers se jod sakta hai. Yeh Razorpay ka private formula nahi hai, sirf seekhne ka example hai.
en: A checkout like Razorpay can add a bill and a tip with numbers. This is a teaching example, not a private formula from Razorpay.
:::

:::steps
title: Comparison
subtitle: Jaise Razorpay ek strict check dikhaye
nodes: === | == | null
captions: no coerce | coerces | special
pill: ok | focus
step: 1. Strict | === type aur value dono dekhta hai. | focus: 0
step: 2. Loose | == pehle type badalta hai. | focus: 1
step: 3. One exception | null == undefined true hai, === false hai. | focus: 2
:::

### 2.1 === aur ==

:::steps
title: === aur ==
subtitle: Jaise Razorpay aur === aur ==
nodes: === | == | null
captions: no coerce | coerces | special
pill: ok | focus
step: 1. Strict | === type aur value dono dekhta hai. | focus: 0
step: 2. Loose | == pehle type badalta hai. | focus: 1
step: 3. One exception | null == undefined true hai, === false hai. | focus: 2
:::

`===` strict equality hai. `2 === 2` true hai. `2 === "2"` false hai, kyunki number aur string alag hain. `0 === false` false hai. `==` loose equality pehle coerce karti hai, isliye `2 == "2"` true ho jata hai aur `0 == false` bhi true. Yeh surprises hain. Roz ki comparison `===` aur `!==` honi chahiye. `!=` bhi loose hai. Sirf ek jagah `==` common hai: `value == null` null aur undefined dono ko pakadta hai. Sample file in lines ko label ke saath print karti hai.

`<`, `>`, `<=`, `>=` numbers pe seedhe hain. Strings pe woh dictionary order hain, character codes se. `"9" > "10"` true ho sakta hai kyunki pehla character 9, 1 se bada hai. Amount ko string compare mat karo. Pehle Number. Objects ko `===` se compare karna identity hai, andar ka data nahi. Do alag `{ amount: 1 }` kabhi `===` nahi hote. Andar ka data dekhna objects chapter ka kaam hai. Abhi primitives pe raho.

### 2.2 Relational edge

:::steps
title: Relational edge
subtitle: Jaise Razorpay aur Relational edge
nodes: NaN | String | Sort
captions: unordered | codes | numbers
pill: ok | focus
step: 1. NaN | NaN kisi comparison mein nahi jeetta. | focus: 0
step: 2. String codes | String compare pehle character se hota hai. | focus: 1
step: 3. Sort numbers | Sort se pehle numbers banao. | focus: 2
:::

NaN har relational comparison mein false deta hai. `NaN < 1` false hai aur `NaN > 1` bhi false hai. Isse aap if condition mein NaN ko chhota maan loge. Pehle `Number.isNaN` se hatao. Infinity number hai. `1 / 0` Infinity hai JavaScript mein, error nahi. `-1 / 0` -Infinity hai. Inhe UI pe raw mat dikhao. Finite check `Number.isFinite` se karo. Sample arithmetic file in edges ko print nahi karti, kyunki woh clean integers pe hai. Edges yahan prose mein hain taaki aap unhe alag se yaad rakho.

Array sort default strings ki tarah sort karta hai. `[10, 9, 2].sort()` aapko `10, 2, 9` de sakta hai. Number sort ke liye `(a, b) => a - b` dena padta hai. Yeh arrays chapter se pehle ka warning hai. Operators ka rule yahi hai: jis type pe aap soch rahe ho, value usi type ki ho. Coercion chup chap type badal deta hai. `===` coercion nahi karta, isliye woh aapko sach dikhata hai. Loose operators aapko haan dikhate hain jab type alag ho.

## 3. Logical aur ??

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay jaisa checkout bill aur tip ko numbers se jod sakta hai. Yeh Razorpay ka private formula nahi hai, sirf seekhne ka example hai.
en: A checkout like Razorpay can add a bill and a tip with numbers. This is a teaching example, not a private formula from Razorpay.
:::

:::steps
title: Logical aur ??
subtitle: Jaise Razorpay ek zero amount dikhaye
nodes: And | Or | Falsy
captions: both | either | 0 and empty
pill: ok | focus
step: 1. And | And operator pehli falsy value return karta hai. | focus: 0
step: 2. Or | Or operator pehli truthy value return karta hai. | focus: 1
step: 3. Falsy list | 0, khali string, null, undefined, NaN, false falsy hain. | focus: 2
:::

### 3.1 && aur ||

:::steps
title: && aur ||
subtitle: Jaise Razorpay aur && aur ||
nodes: And | Or | Falsy
captions: both | either | 0 and empty
pill: ok | focus
step: 1. And | And operator pehli falsy value return karta hai. | focus: 0
step: 2. Or | Or operator pehli truthy value return karta hai. | focus: 1
step: 3. Falsy list | 0, khali string, null, undefined, NaN, false falsy hain. | focus: 2
:::

`&&` aur `||` sirf true ya false return nahi karte. Woh operands mein se ek value return karte hain. `&&` pehli falsy value, ya aakhri value agar sab truthy hon. `||` pehli truthy value, ya aakhri agar sab falsy hon. `true && false` false hai. `false || true` true hai. Short-circuit ka matlab hai doosra side chalta hi nahi jab pehla faisla kar de. `false && risky()` risky ko call nahi karega. Falsy list chhoti hai: false, 0, "", null, undefined, NaN. Khali array truthy hai.

`!` value ko boolean mein ulta karta hai. `!0` true hai. `!!value` value ko sachche boolean mein badalta hai. Ise kabhi kabhi flag ke liye use karte hain. `!` ki jagah comparison zyada clear hoti hai: `count === 0`. Logical operators ko amount ke default ke liye `||` mat banao. 0 falsy hai, isliye `amount || 100` zero amount ko 100 bana dega. Woh agla operator `??` ka kaam hai. Sample file and aur or ko alag lines pe print karti hai.

### 3.2 ?? sirf nullish

:::steps
title: ?? sirf nullish
subtitle: Jaise Razorpay aur ?? sirf nullish
nodes: 0 | Empty | null
captions: kept | kept | guest
pill: ok | focus
step: 1. Zero stays | 0 ?? 5 zero hi rehta hai. | focus: 0
step: 2. Empty stays | Khali string ?? guest khali string rehti hai. | focus: 1
step: 3. null falls through | null ?? guest guest ban jata hai. | focus: 2
:::

`??` nullish coalescing hai. Woh sirf null aur undefined ko replace karta hai. `0 ?? 5` 0 hai. `"" ?? "guest"` khali string hai. `null ?? "guest"` "guest" hai. Yeh `||` se alag hai, kyunki `||` 0 aur khali string ko bhi replace kar deta. Amount, count, aur score ke default ke liye `??` use karo. Name ke default ke liye socho: khali string ko guest banana hai ya nahi. Agar khali string bhi missing maani jaye, to pehle trim karke check karo, `??` akela kaafi nahi.

Sample ki aakhri teen lines yahi hain: nullish zero 0, nullish empty "", nullish null guest. Khali string JSON.stringify se dikhayi gayi hai, kyunki console.log khali line chhod deta hai aur padhne wale ko lagta hai line gayab hai. `??` ki precedence kam hai. `"label " + (0 ?? 5)` likho, bina parentheses ke plus pehle judta hai. `&&` aur `||` ko `??` ke saath bina parentheses ke mix karna syntax error hai. Parentheses lagao. Yeh operator naya hai aur purane `||` defaults ko replace karta hai jahan 0 valid ho.

Yeh file strict equality, loose equality, logical operators, aur nullish coalescing print karti hai. Khali string nullish nahi hai, isliye wohi rehti hai.

```js Compare.js run
// Labels make coercion and nullish results easy to read
console.log("strict same " + (2 === 2));
console.log("strict text " + (2 === "2"));
console.log("strict bool " + (0 === false));
console.log("loose null " + (null == undefined));
console.log("strict null " + (null === undefined));
console.log("and " + (true && false));
console.log("or " + (false || true));
console.log("nullish zero " + (0 ?? 5));
console.log("nullish empty " + JSON.stringify("" ?? "guest"));
console.log("nullish null " + String(null ?? "guest"));
```

**Expected output**

```output
strict same true
strict text false
strict bool false
loose null true
strict null false
and false
or true
nullish zero 0
nullish empty ""
nullish null guest
```

## 4. Assignment

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay jaisa checkout bill aur tip ko numbers se jod sakta hai. Yeh Razorpay ka private formula nahi hai, sirf seekhne ka example hai.
en: A checkout like Razorpay can add a bill and a tip with numbers. This is a teaching example, not a private formula from Razorpay.
:::

:::steps
title: Assignment
subtitle: Jaise Razorpay ek counter dikhaye
nodes: = | += | ++
captions: bind | add | one
pill: ok | focus
step: 1. Bind | = nayi value naam pe rakhta hai. | focus: 0
step: 2. Add to it | += purani value mein jodta hai. | focus: 1
step: 3. Plus one | ++ ek se badhata hai. | focus: 2
:::

### 4.1 += aur ++

:::steps
title: += aur ++
subtitle: Jaise Razorpay aur += aur ++
nodes: = | += | ++
captions: bind | add | one
pill: ok | focus
step: 1. Bind | = nayi value naam pe rakhta hai. | focus: 0
step: 2. Add to it | += purani value mein jodta hai. | focus: 1
step: 3. Plus one | ++ ek se badhata hai. | focus: 2
:::

`=` assignment hai, equality nahi. `count = 1` naam ko 1 banata hai. `count = count + 1` purani value padh kar ek jodta hai. `count += 1` wahi short form hai. `count++` bhi ek jodta hai. Prefix `++count` pehle jodta hai phir value deta hai. Postfix `count++` pehle purani value deta hai phir jodta hai. Ek line mein `console.log(count++)` purana number print karega. Is confusion se bachne ke liye alag line pe `count += 1` likho, phir print. Sample files increment ko alag rakhte hue seedha result dikhati hain.

`const` pe `+=` error hai, kyunki woh reassignment hai. Counter `let` hona chahiye. `*=`, `-=`, `/=` bhi hain. Inhe ek hi line mein chain mat karo jab tak padhna mushkil na ho. Assignment expression value bhi return karti hai, isliye `let a = b = 1` dono ko 1 karti hai aur b pehle declare hona chahiye. Yeh style avoid karo. Ek naam, ek assignment. Operators chapter ka end yahi hai: hisaab `+` se, check `===` se, default `??` se, update `+=` se.

### 4.2 Precedence

:::steps
title: Precedence
subtitle: Jaise Razorpay aur Precedence
nodes: * | + | Paren
captions: first | second | force
pill: ok | focus
step: 1. Multiply first | * plus se pehle chalta hai. | focus: 0
step: 2. Plus second | Plus baad mein jodta hai. | focus: 1
step: 3. Parentheses | Parentheses order force karte hain. | focus: 2
:::

`2 + 3 * 4` 14 hai, 20 nahi, kyunki multiply pehle hota hai. Parentheses se `(2 + 3) * 4` 20 ban jata hai. Comparison plus ke baad hoti hai, isliye `2 + 2 === 4` true hai. `&&` `||` se pehle chalti hai. `??` bahut kam precedence rakhta hai aur `&&` se bina parentheses ke mix nahi hota. Jab doubt ho, parentheses likho. Unse koi cost nahi, sirf clarity hai. Sample compare file har expression ko parentheses mein rakhti hai taaki label ke plus se `??` mix na ho.

Unary plus `+value` string ko number banane ki koshish karta hai, `Number(value)` jaisa. Yeh chhota aur chhupne wala hai. `Number(value)` padhne mein saaf hai. Unary minus sign badalta hai. `typeof` bhi unary operator hai aur uski precedence unary plus jaisi hai. `typeof 40 + 2` string "number" pe plus lagakar "number2" bana deta hai. `typeof (40 + 2)` "number" hai. Parentheses yahan bhi bachate hain. Operators ko ek ek karke padho, ek line mein paanch mat ghuma do.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Percent sign means remainder, not percent. | % remainder hai.
line: Plus sticks strings when one side is text. | Plus string chipkaata hai.
line: Use triple equals so types stay as they are. | === types ko nahi badalta.
line: Double question mark replaces only null or undefined. | ?? sirf null ya undefined ko badalta hai.
line: Zero is falsy, so or is the wrong default for an amount. | 0 falsy hai, amount ke liye or operator galat hai.
line: Multiply happens before plus. | Multiply plus se pehle hota hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Arithmetic.** `+`, `-`, `*`, `/`, `%`, aur `**` arithmetic operators hain. `%` remainder hai, percentage nahi. `200 % 30` 20 hai, kyunki 30 * 6 = 180 aur 20 bachta hai. `**` power hai. `2 ** 3` 8 hai. Division kabhi integer divide nahi hoti. `5 / 2` 2.5 hai, 2 nahi. Sample mein 200 / 40 exact 5 hai, isliye decimal surprise nahi aata. Jab numbers divide evenly na hon, binary fraction wapas aa jata hai jo values chapter mein tha.
- **2. Comparison.** `===` strict equality hai. `2 === 2` true hai. `2 === "2"` false hai, kyunki number aur string alag hain. `0 === false` false hai. `==` loose equality pehle coerce karti hai, isliye `2 == "2"` true ho jata hai aur `0 == false` bhi true. Yeh surprises hain. Roz ki comparison `===` aur `!==` honi chahiye. `!=` bhi loose hai. Sirf ek jagah `==` common hai: `value == null` null aur undefined dono ko pakadta hai. Sample file in lines ko label ke saath print karti hai.
- **3. Logical aur ??.** `&&` aur `||` sirf true ya false return nahi karte. Woh operands mein se ek value return karte hain. `&&` pehli falsy value, ya aakhri value agar sab truthy hon. `||` pehli truthy value, ya aakhri agar sab falsy hon. `true && false` false hai. `false || true` true hai. Short-circuit ka matlab hai doosra side chalta hi nahi jab pehla faisla kar de. `false && risky()` risky ko call nahi karega. Falsy list chhoti hai: false, 0, "", null, undefined, NaN. Khali array truthy hai.
- **4. Assignment.** `=` assignment hai, equality nahi. `count = 1` naam ko 1 banata hai. `count = count + 1` purani value padh kar ek jodta hai. `count += 1` wahi short form hai. `count++` bhi ek jodta hai. Prefix `++count` pehle jodta hai phir value deta hai. Postfix `count++` pehle purani value deta hai phir jodta hai. Ek line mein `console.log(count++)` purana number print karega. Is confusion se bachne ke liye alag line pe `count += 1` likho, phir print. Sample files increment ko alag rakhte hue seedha result dikhati hain.

## Practice Questions

1. 200 % 30 kya hai?

:::answer
**Jawab:** 20. Yeh remainder hai, percent nahi.

1. 30 * 6 = 180.
2. 200 - 180 = 20.
3. Sample ki aakhri line yahi hai.

**Edges:** 5 / 2 JavaScript mein 2.5 hai.
:::

2. "40" + 2 kya banata hai?

:::answer
**Jawab:** String 402. Plus string ko chipkaata hai.

1. Input ki value string hoti hai.
2. Number() se pehle convert karo.
3. "40" - 2 number 38 hai.

**Edges:** value === NaN kabhi true nahi hota.
:::

3. 2 === "2" kyun false hai?

:::answer
**Jawab:** Types alag hain aur === coerce nahi karta.

1. 2 == "2" true hai, loose hai.
2. 0 === false false hai.
3. Roz === likho.

**Edges:** null == undefined true hai.
:::

4. 0 || 5 aur 0 ?? 5 mein farak kya hai?

:::answer
**Jawab:** || 5 deta hai kyunki 0 falsy hai. ?? 0 rakhta hai kyunki 0 nullish nahi.

1. Falsy list mein 0 aur khali string hain.
2. Nullish sirf null aur undefined hai.
3. Amount ke default ke liye ?? use karo.

**Edges:** Khali string ?? guest khali string rehti hai.
:::

5. count++ print mein purana number kyun dikhata hai?

:::answer
**Jawab:** Postfix pehle purani value deta hai, phir ek jodta hai.

1. ++count pehle jodta hai.
2. Alag line pe += 1 likho.
3. const pe += error hai.

**Edges:** Assignment bhi ek value return karti hai.
:::

6. 2 + 3 * 4 kitna hai?

:::answer
**Jawab:** 14. Multiply plus se pehle hota hai.

1. (2 + 3) * 4 = 20.
2. typeof 40 + 2 string number2 hai.
3. ?? ko parentheses chahiye.

**Edges:** && aur ?? bina parentheses ke syntax error hai.
:::

## Assignment

Arithmetic.js chalao aur paanch lines khud calculate karke match karo. Phir ek nayi file mein "40" + 2 aur Number("40") + 2 print karo. Compare.js chalao aur likho ki 0 ?? 5 zero kyun rakhta hai aur 0 || 5 paanch kyun banata hai. Aakhir mein let count = 0 rakho, ek line mein console.log(count++) karo, phir alag line mein count += 1 karke print karo. Note mein postfix aur += ka farak likho. const pe += try karke error bhi note karo.

## Q&A

:::qa
% operator kya karta hai?
---
Yeh remainder deta hai, percent nahi. 200 % 30 = 20, kyunki 30 * 6 = 180 aur 20 bachta hai. Division integer nahi hoti. 5 / 2 = 2.5.

Power ** hai. 2 ** 3 = 8. Negative remainder ka sign dividend ka hota hai. Shuruat mein positive numbers pe practice karo.
:::

:::qa
Plus kab string chipkata hai?
---
Jab koi ek side string ho. "40" + 2 string 402 hai. Order matter karta hai. "px" + 2 + 2 px22 hai, 2 + 2 + "px" 4px hai.

Form input hamesha string deta hai. Number() se convert karo. Number("12px") NaN hai, aur NaN === NaN false hai. Number.isNaN use karo.
:::

:::qa
=== aur == mein kaun sa roz likhna chahiye?
---
===. Woh type nahi badalta. 2 === "2" false hai. == coerce karke true bana deta hai. 0 == false bhi true hai.

Ek jaani hui jagah value == null hai, jo null aur undefined dono pakadta hai. Baaki comparisons === aur !== rakho.
:::

:::qa
|| amount 0 ko kyun kharab karta hai?
---
0 falsy hai. amount || 100 zero ko 100 bana deta hai. Khali string bhi falsy hai. && aur || value return karte hain, sirf boolean nahi.

?? sirf null aur undefined ko replace karta hai. 0 ?? 5 zero rakhta hai. Amount, count, aur score ke liye ?? use karo.
:::

:::qa
Postfix ++ print ko kaise dhokha deta hai?
---
count++ purani value return karta hai aur baad mein ek jodta hai. console.log(count++) purana number dikhata hai. ++count pehle jodta hai.

Seedha tareeka count += 1 alag line pe hai, phir print. const pe += error hai. Counter let hona chahiye.
:::

:::qa
Operator precedence mein parentheses kab lagate ho?
---
Jab order clear na ho. 2 + 3 * 4 = 14 hai, multiply pehle. typeof 40 + 2 string number2 bana deta hai. ?? ki precedence kam hai.

&& aur ?? bina parentheses ke syntax error hai. Parentheses saste hain. Unary plus ki jagah Number() likho, woh padhne mein saaf hai.
:::

