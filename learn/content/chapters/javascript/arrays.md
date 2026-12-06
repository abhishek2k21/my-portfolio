---
title: Arrays
slug: arrays
section: javascript
code: js
description: "Index, length, push, map, aur filter."
tags: [javascript, arrays, map, filter]
---

## Introduction

Array ordered list hai. Pehla item index 0 pe hota hai, 1 pe nahi. length items ki ginti hai. Aakhri index length - 1 hai. Aap push se aakhir mein jodte ho. map har item pe function chala kar naya array banata hai. filter sirf un items ko rakhta hai jo test pass karen. Purana array map aur filter se nahi badalta.

typeof [] object hota hai. Array check Array.isArray se hota hai. for...in array pe mat lagao. for...of values deta hai. Index chahiye ho to classic for. Sample Stops.js cities print karti hai. Prices.js tax aur filter print karti hai. Dono Node mein chalti hain. List ko string samajhna galat hai. String ke characters array nahi hote jab tak aap split na karo.

## 1. Banana aur padhna

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart jaisa order kai prices ki list rakh sakta hai aur unpe map chala sakta hai. Yeh Flipkart ka private cart nahi hai, sirf seekhne ka example hai.
en: An order like Flipkart can keep a list of prices and run map over them. This is a teaching example, not a private cart from Flipkart.
:::

:::steps
title: Banana aur padhna
subtitle: Jaise Flipkart teen stops dikhaye
nodes: 0 | length | last
captions: Pune | 3 | Goa
pill: ok | focus
step: 1. First | stops[0] Pune hai. | focus: 0
step: 2. Count | length 3 hai push se pehle. | focus: 1
step: 3. Last | push ke baad aakhri item Goa hai. | focus: 2
:::

### 1.1 Index 0

:::steps
title: Index 0
subtitle: Jaise Flipkart aur Index 0
nodes: 0 | length | last
captions: Pune | 3 | Goa
pill: ok | focus
step: 1. First | stops[0] Pune hai. | focus: 0
step: 2. Count | length 3 hai push se pehle. | focus: 1
step: 3. Last | push ke baad aakhri item Goa hai. | focus: 2
:::

const stops = ["Pune", "Satara", "Kolhapur"] teen strings ka array hai. Square brackets literal hain. stops[0] pehla item hai. stops[1] doosra. stops[3] push se pehle undefined hai, kyunki length 3 hai aur valid indexes 0, 1, 2 hain. Aakhri item stops[stops.length - 1] hai. Number index mat likho jab length badal sakti ho. length property hai, method nahi. stops.length() error hai. Sample pehle Pune aur 3 print karti hai.

push aakhir mein jodta hai aur nayi length return karta hai. Sample return ko ignore karke item print karti hai. push("Goa") ke baad length 4 hai aur aakhri Goa hai. pop aakhri hata kar use return karta hai. shift pehla hataata hai. unshift pehle jodta hai. shift aur unshift baaki indexes ko khiskaate hain, isliye badi list pe mehenge hain. Aakhir se kaam karo jab tak order pehle se na ho. Assignment mein pop karke length wapas 3 dikhao.

Index 0 pehli city hai. push aakhir mein jodta hai. length 3 se 4 ho jati hai.

```js Stops.js run
// Index 0 is the first item
const stops = ["Pune", "Satara", "Kolhapur"];
console.log(stops[0]);
console.log(stops.length);
stops.push("Goa");
console.log(stops[stops.length - 1]);
console.log(stops.length);
```

**Expected output**

```output
Pune
3
Goa
4
```

### 1.2 Copy aur same array

:::steps
title: Copy aur same array
subtitle: Jaise Flipkart aur Copy aur same array
nodes: Assign | Slice | Same
captions: name | copy | mutate
pill: ok | focus
step: 1. Two names | const b = a same array ke do naam hain. | focus: 0
step: 2. Slice | slice naya array deta hai. | focus: 1
step: 3. Mutate | push usi array ko badalta hai. | focus: 2
:::

const copy = stops assignment copy nahi hai. Dono naam ek hi array ko dekhte hain. copy.push("X") stops ko bhi badalta hai. Naya array slice se banta hai: stops.slice() poora copy, stops.slice(0, 2) pehle do items. slice purane ko nahi chhedta. spread [...stops] bhi naya array hai, ek level ka. Andar ke objects ab bhi share hote hain. Shuruat mein strings ki list hai, isliye spread kaafi hai. Nested objects baad mein. const array ko reassign nahi karne deta, push karne deta hai.

Array.isArray(stops) true hai. Array.isArray("Pune") false hai. typeof dono pe object ya string alag hai, lekin array aur object dono ka typeof object hai. Isliye Array.isArray. Khali array [] truthy hai, jo conditions chapter mein tha. Length 0 se khali check karo. Sparse array, jaise [1, , 3], hole rakhta hai aur map us hole ko skip karta hai. Aise holes mat banao. Dense list rakho. Delete operator index pe hole banata hai. pop ya splice use karo.

## 2. map aur filter

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart jaisa order kai prices ki list rakh sakta hai aur unpe map chala sakta hai. Yeh Flipkart ka private cart nahi hai, sirf seekhne ka example hai.
en: An order like Flipkart can keep a list of prices and run map over them. This is a teaching example, not a private cart from Flipkart.
:::

:::steps
title: map aur filter
subtitle: Jaise Flipkart ek price list dikhaye
nodes: Each | Return | Old
captions: price | plus 2 | same
pill: ok | focus
step: 1. Each item | map har price pe function chalata hai. | focus: 0
step: 2. Return | Function ki return naya item hai. | focus: 1
step: 3. Old stays | prices same rehta hai. | focus: 2
:::

### 2.1 map naya array

:::steps
title: map naya array
subtitle: Jaise Flipkart aur map naya array
nodes: Each | Return | Old
captions: price | plus 2 | same
pill: ok | focus
step: 1. Each item | map har price pe function chalata hai. | focus: 0
step: 2. Return | Function ki return naya item hai. | focus: 1
step: 3. Old stays | prices same rehta hai. | focus: 2
:::

prices.map((price) => price + 2) naya array banata hai. 10, 25, 5, 40 ban ke 12, 27, 7, 42 hote hain. Arrow functions chapter wali hai. map return ki value rakhta hai. Agar arrow braces use kare aur return bhool jaye, naya array undefined se bharta hai. Expression form return likhe bina value deti hai. Sample expression form use karti hai. map original ko nahi badalta. prices.join(",") aakhir mein wahi 10,25,5,40 dikhata hai. Yeh proof hai.

map index bhi de sakta hai: (price, index) => ... Doosra parameter index hai. Use tab jab position matter kare. Warna ek parameter rakho. map har item ke liye ek result rakhta hai. Length same rehti hai. Agar aap kuch items hatana chahte ho, map mat use karo. filter use karo. Dono ko chain kar sakte ho: prices.filter(...).map(...). Pehle chhota karo, phir badlo, taaki map kam items pe chale. Chain naya array har step pe banati hai.

### 2.2 filter test

:::steps
title: filter test
subtitle: Jaise Flipkart aur filter test
nodes: Test | Keep | Join
captions: >= 20 | 25 and 40 | comma
pill: ok | focus
step: 1. Test | Test true ho to item rehta hai. | focus: 0
step: 2. Keep | 25 aur 40 pass hote hain. | focus: 1
step: 3. Join | join comma se ek string banata hai. | focus: 2
:::

filter naye array mein wohi items rakhta hai jinke liye function true return kare. price >= 20 pe 25 aur 40 rehte hain. 10 aur 5 nahi. Test boolean hona chahiye. Return price khud karoge to truthy rule lagta hai: 0 hat jayega, kyunki 0 falsy hai. Hamesha comparison return karo. filter bhi original nahi badalta. Sample teesri line purana array hai. find pehla match return karta hai, array nahi. some true/false deta hai agar koi match kare. every tab true hai jab sab match karen.

join(",") array ko string banata hai. Default comma hai. join("") chipka deta hai. split ulta hai: "a,b".split(",") array banata hai. Print ke liye join sample mein hai taaki ek line mein list dikhe. console.log(array) bhi chalega, lekin spaces ka format Node version pe same rehna chahiye. join format lock karta hai. Sort numbers ke liye (a, b) => a - b chahiye, warna 10, 9 string order mein aate hain. Sample sort nahi karti. Order wahi hai jo literal mein hai.

map naya array banata hai, har price mein 2 jod kar. filter 20 se bade rakhta hai. Purana array same rehta hai.

```js Prices.js run
// map and filter return new arrays
const prices = [10, 25, 5, 40];
const withTax = prices.map((price) => price + 2);
const costly = prices.filter((price) => price >= 20);
console.log(withTax.join(","));
console.log(costly.join(","));
console.log(prices.join(","));
```

**Expected output**

```output
12,27,7,42
25,40
10,25,5,40
```

## 3. Loops aur methods

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart jaisa order kai prices ki list rakh sakta hai aur unpe map chala sakta hai. Yeh Flipkart ka private cart nahi hai, sirf seekhne ka example hai.
en: An order like Flipkart can keep a list of prices and run map over them. This is a teaching example, not a private cart from Flipkart.
:::

:::steps
title: Loops aur methods
subtitle: Jaise Flipkart ek total dikhaye
nodes: of | Index | in
captions: value | for | avoid
pill: ok | focus
step: 1. Values | for...of har value deta hai. | focus: 0
step: 2. Index | Index chahiye ho to classic for. | focus: 1
step: 3. Avoid in | for...in keys deta hai, values nahi. | focus: 2
:::

### 3.1 for...of

:::steps
title: for...of
subtitle: Jaise Flipkart aur for...of
nodes: of | Index | in
captions: value | for | avoid
pill: ok | focus
step: 1. Values | for...of har value deta hai. | focus: 0
step: 2. Index | Index chahiye ho to classic for. | focus: 1
step: 3. Avoid in | for...in keys deta hai, values nahi. | focus: 2
:::

for (const price of prices) har number deta hai, index nahi. Total banane ke liye yeh kaafi hai. let total = 0 loop se bahar, andar total += price. const price isliye kyunki loop variable ko andar reassign nahi karna. Index chahiye ho to for (let i = 0; i < prices.length; i += 1) aur prices[i]. for...in mat use karo. Woh "0", "1" strings aur kabhi extra keys deta hai. Conditions chapter mein yahi warning thi. Array methods map aur filter loop ko chhupate hain. Jab total ek number ho, for...of seedha hai.

reduce ek number ya object jama karta hai. prices.reduce((sum, price) => sum + price, 0) total deta hai. Doosra argument 0 shuruati sum hai. reduce powerful hai aur padhne mein bhaari. Shuruat mein for...of se total likho jab tak reduce ki seedh na dikhe. forEach sirf side effect ke liye hai aur naya array nahi banata. map ki jagah forEach mat likho. Sample map aur filter dikhati hai, forEach nahi. Jab aapko list wapas chahiye, map ya filter. Jab ek number, loop ya reduce.

### 3.2 splice aur slice

:::steps
title: splice aur slice
subtitle: Jaise Flipkart aur splice aur slice
nodes: slice | splice | Copy
captions: safe | mutates | prefer slice
pill: ok | focus
step: 1. slice | slice naya array deta hai aur purana chhodta hai. | focus: 0
step: 2. splice | splice usi array mein se kaat-ta hai. | focus: 1
step: 3. Prefer slice | Jab tak mutate na karna ho slice rakho. | focus: 2
:::

slice(start, end) end ko shamil nahi karta. slice(1, 3) index 1 aur 2 leta hai. Negative index aakhir se hai. slice(-1) aakhri item ka naya array hai. splice(start, deleteCount) usi array ko badalta hai aur hataye gaye items return karta hai. splice(1, 1) index 1 hataata hai. Yeh dangerous hai jab do naam ek array share karte hon. Sample splice use nahi karti. Aap assignment mein slice se pehle do prices ka naya array banao aur purana join same dikhao.

includes value === se dhoondhta hai. prices.includes(25) true hai. indexOf pehla index deta hai, na mile to -1. find item return karta hai, findIndex index. Objects ki list pe includes identity dekhta hai, andar ka data nahi. { id: 1 } do alag objects includes mein nahi milte. Tab find((item) => item.id === 1) likho. Yeh objects chapter se judta hai. Abhi numbers aur strings pe includes kaafi hai. Sort se pehle copy banao, kyunki sort original ko badalta hai.

## 4. Galat index

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart jaisa order kai prices ki list rakh sakta hai aur unpe map chala sakta hai. Yeh Flipkart ka private cart nahi hai, sirf seekhne ka example hai.
en: An order like Flipkart can keep a list of prices and run map over them. This is a teaching example, not a private cart from Flipkart.
:::

:::steps
title: Galat index
subtitle: Jaise Flipkart ek off-by-one dikhaye
nodes: length | Last | Past
captions: count | minus 1 | undefined
pill: ok | focus
step: 1. Count | length items ki ginti hai. | focus: 0
step: 2. Last index | Aakhri index length - 1 hai. | focus: 1
step: 3. Past the end | stops[length] undefined hai. | focus: 2
:::

### 4.1 length - 1

:::steps
title: length - 1
subtitle: Jaise Flipkart aur length - 1
nodes: length | Last | Past
captions: count | minus 1 | undefined
pill: ok | focus
step: 1. Count | length items ki ginti hai. | focus: 0
step: 2. Last index | Aakhri index length - 1 hai. | focus: 1
step: 3. Past the end | stops[length] undefined hai. | focus: 2
:::

Teen items ki length 3 hai aur aakhri index 2 hai. stops[3] undefined hai. Loop i < length isi liye hai, i <= length nahi. i <= length ek extra iteration mein undefined padhta hai aur total NaN ho sakta hai agar aap use jod do. Sample aakhri item length - 1 se leti hai, number 2 likh kar nahi. Push ke baad woh index 3 ho jata hai. Hard-coded 2 purani length pe atka rehta hai. Jab bhi list badle, length se index nikalo.

Negative index bracket se undefined hai. stops[-1] undefined hai, slice(-1) nahi. Bracket sirf 0 aur usse bade indexes maanta hai, string keys ko alag. slice negative samajhta hai. Dono ko mix mat karo. Khali array pe [0] undefined hai aur length 0 hai. Uspe loop nahi chalta, jo sahi hai. Ek item ho to index 0 hi pehla aur aakhri hai. Tests mein length 0, 1, aur kai items teeno rakho. Off-by-one yahi teen pe dikhta hai.

### 4.2 List hai, string nahi

:::steps
title: List hai, string nahi
subtitle: Jaise Flipkart aur List hai, string nahi
nodes: Array | String | Split
captions: items | chars | when needed
pill: ok | focus
step: 1. Array | Array items rakhta hai. | focus: 0
step: 2. String | String characters rakhti hai. | focus: 1
step: 3. Split | split tab jab aap string se array banao. | focus: 2
:::

stops.push city jodta hai. stops + "Goa" array ko string bana kar chipka deta hai, kyunki plus coerce karta hai. Result comma-separated string hai, array nahi. Is bug ko push se bachao. Template mein array daaloge to bhi string banegi. join tab jab aap jaan boojh kar string chahte ho. Sample join sirf print ke liye hai. Calculation array pe rehti hai. String methods jaise toUpperCase array pe nahi hain. Item string ho to item.toUpperCase() item pe karo, array pe nahi.

Arrays chapter ka core: index 0, length - 1, push, map naya array, filter selection, original safe. Agle chapter objects hain, jahan list of objects aati hai. Tab map item.price karega. Abhi items khud numbers aur strings hain. Sample outputs yaad rakho: Pune, 3, Goa, 4 aur 12,27,7,42 phir 25,40 phir purani list. Inhe predict karke file chalao. Agar teesri line badal jaye, to kisi ne original ko mutate kiya. map aur filter aisa nahi karte.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: The first item is at index zero. | Pehla item index zero pe hai.
line: The last index is length minus one. | Aakhri index length minus one hai.
line: push adds at the end of the same array. | push usi array ke aakhir mein jodta hai.
line: map returns a new array and leaves the old one. | map naya array deta hai.
line: filter keeps items whose test is true. | filter true test wale items rakhta hai.
line: Do not use for in on an array. | Array pe for in mat lagao.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Banana aur padhna.** const stops = ["Pune", "Satara", "Kolhapur"] teen strings ka array hai. Square brackets literal hain. stops[0] pehla item hai. stops[1] doosra. stops[3] push se pehle undefined hai, kyunki length 3 hai aur valid indexes 0, 1, 2 hain. Aakhri item stops[stops.length - 1] hai. Number index mat likho jab length badal sakti ho. length property hai, method nahi. stops.length() error hai. Sample pehle Pune aur 3 print karti hai.
- **2. map aur filter.** prices.map((price) => price + 2) naya array banata hai. 10, 25, 5, 40 ban ke 12, 27, 7, 42 hote hain. Arrow functions chapter wali hai. map return ki value rakhta hai. Agar arrow braces use kare aur return bhool jaye, naya array undefined se bharta hai. Expression form return likhe bina value deti hai. Sample expression form use karti hai. map original ko nahi badalta. prices.join(",") aakhir mein wahi 10,25,5,40 dikhata hai. Yeh proof hai.
- **3. Loops aur methods.** for (const price of prices) har number deta hai, index nahi. Total banane ke liye yeh kaafi hai. let total = 0 loop se bahar, andar total += price. const price isliye kyunki loop variable ko andar reassign nahi karna. Index chahiye ho to for (let i = 0; i < prices.length; i += 1) aur prices[i]. for...in mat use karo. Woh "0", "1" strings aur kabhi extra keys deta hai. Conditions chapter mein yahi warning thi. Array methods map aur filter loop ko chhupate hain. Jab total ek number ho, for...of seedha hai.
- **4. Galat index.** Teen items ki length 3 hai aur aakhri index 2 hai. stops[3] undefined hai. Loop i < length isi liye hai, i <= length nahi. i <= length ek extra iteration mein undefined padhta hai aur total NaN ho sakta hai agar aap use jod do. Sample aakhri item length - 1 se leti hai, number 2 likh kar nahi. Push ke baad woh index 3 ho jata hai. Hard-coded 2 purani length pe atka rehta hai. Jab bhi list badle, length se index nikalo.

## Practice Questions

1. Teen items ka aakhri index kya hai?

:::answer
**Jawab:** 2. length 3 hai aur aakhri index length - 1 hai.

1. Index 0 se shuru hota hai.
2. stops[3] undefined hai push se pehle.
3. Hard-coded 2 push ke baad galat ho sakta hai.

**Edges:** stops[-1] undefined hai. slice(-1) nahi.
:::

2. const copy = stops copy kyun nahi hai?

:::answer
**Jawab:** Dono naam ek hi array dekhte hain. push dono pe dikhta hai.

1. slice() naya array deta hai.
2. spread bhi naya array hai, ek level.
3. const push ko nahi rokta.

**Edges:** Andar ke objects spread ke baad bhi share hote hain.
:::

3. map original ko kyun nahi badalta?

:::answer
**Jawab:** Woh naya array return karta hai. prices.join aakhir mein purani list dikhata hai.

1. 10, 25, 5, 40 par plus 2 se 12, 27, 7, 42.
2. Braces mein return bhoolne se undefined bharta hai.
3. Length same rehti hai.

**Edges:** Items hatane ke liye filter hai, map nahi.
:::

4. filter 0 ko kyun hata sakta hai?

:::answer
**Jawab:** Agar aap price return karo to 0 falsy hai. Comparison return karo.

1. price >= 20 boolean hai.
2. 25 aur 40 pass hote hain.
3. find pehla item deta hai, array nahi.

**Edges:** some aur every boolean dete hain.
:::

5. for...in array pe kyun nahi?

:::answer
**Jawab:** Woh keys deta hai, kabhi extra, aur indexes strings hote hain.

1. Values ke liye for...of.
2. Index ke liye classic for.
3. forEach map ki jagah nahi hai.

**Edges:** reduce total jama karta hai aur padhne mein bhaari hai.
:::

6. sort original ko kyun badalta hai?

:::answer
**Jawab:** sort mutate karta hai. Pehle slice se copy banao.

1. Number sort (a, b) => a - b maangta hai.
2. Default sort string order hai.
3. splice bhi mutate karta hai. slice nahi.

**Edges:** includes objects pe identity dekhta hai.
:::

## Assignment

Stops.js chalao aur Pune, 3, Goa, 4 match karo. Phir pop karke length 3 dikhao. const copy = stops karke push karo aur dono length same dikhao. slice() se alag copy banao. Prices.js chalao. Teesri line 10,25,5,40 honi chahiye. Map ke arrow mein braces aur bina return ke chalao aur undefined dekho, phir expression form wapas lao. filter ka test price >= 20 hi rehne do. Note mein likho ki index 0 se hai aur map original nahi badalta.

## Q&A

:::qa
Array index 0 se kyun shuru hota hai?
---
Pehla item index 0 hai. Teen items ke indexes 0, 1, 2 hain. length 3 hai. Aakhri index length - 1 hai. stops[length] undefined hai.

Loop i < length rakho. Hard-coded index push ke baad toot jata hai. Negative bracket undefined hai. slice negative samajhta hai.
:::

:::qa
push aur plus mein farak kya hai?
---
push array mein item jodta hai aur length badalta hai. Plus array ko string bana kar chipka deta hai. Calculation ke liye push ya concat use karo.

concat naya array deta hai. push usi ko badalta hai. const reassignment rokta hai, push nahi. pop aakhri item hataata hai.
:::

:::qa
map aur filter original ko kaise chhodte hain?
---
Dono naya array return karte hain. map har item ka naya value rakhta hai, length same. filter sirf true tests rakhta hai. Sample ki teesri line purani prices hai.

Braces wale arrow mein return zaroori hai. Test boolean hona chahiye, warna 0 falsy hokar gir jata hai. Chain pehle filter, phir map.
:::

:::qa
Array.isArray typeof se better kyun hai?
---
typeof [] object hai, plain object ka bhi object. Array.isArray([]) true hai aur Array.isArray({}) false. String pe false hai.

Khali array truthy hai. Khali check length === 0 se karo. for...in array pe keys deta hai. for...of values deta hai.
:::

:::qa
slice aur splice kaun mutate karta hai?
---
splice usi array ko kaat-ta hai. slice naya array deta hai aur purana chhodta hai. End index slice mein shamil nahi hota.

sort bhi original badalta hai. Pehle slice se copy karo. Do naam ek array share karte hon to splice dono ko nuksan karta hai.
:::

:::qa
Number sort default kyun ulta lagta hai?
---
Default sort strings ki tarah character codes se karta hai. 10, 9 mein 1 pehle aa sakta hai. Number sort (a, b) => a - b hai.

sort original ko badalta hai. Display ke liye slice().sort(...) rakho. Sample sort nahi karti, literal ka order rakhti hai.
:::

