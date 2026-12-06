---
title: "Conditions aur loops"
slug: conditions-and-loops
section: javascript
code: js
description: "if, switch, for, while, break, aur continue."
tags: [javascript, if, switch, loops]
---

## Introduction

Program seedhi line mein nahi chalta jab faisla ya repeat hota hai. if ek branch chunta hai. Loop ek kaam ko tab tak dohrata hai jab tak condition true rahe. Is chapter mein aap if, else if, switch, for, aur while likhoge. Break loop ko turant rokta hai. Continue sirf is iteration ko chhod kar agli pe chala jata hai. Sample files fare aur fares ki list pe yeh dono dikhati hain.

Condition ko boolean chahiye, lekin JavaScript koi bhi value ko truthy ya falsy maan leta hai. 0, khali string, null, undefined, NaN, aur false falsy hain. Baaki values truthy hain, khali array bhi. Isliye if (fare) tab galat hai jab fare 0 valid ho. if (fare > 0) likho. Switch strict equality use karta hai. For loop ka index let hona chahiye, var nahi, taaki block har iteration ka apna ho.

## 1. if aur else

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola jaisa fare screen amount ke hisaab se short, city, ya long branch chun sakta hai. Yeh Ola ka private rule nahi hai, sirf seekhne ka example hai.
en: A fare screen like Ola can choose a short, city, or long branch from the amount. This is a teaching example, not a private rule from Ola.
:::

:::steps
title: if aur else
subtitle: Jaise Ola ek fare band dikhaye
nodes: if | else if | else
captions: first test | next test | fallback
pill: ok | focus
step: 1. First test | Pehli true condition jeetti hai. | focus: 0
step: 2. Next test | else if tab chalta hai jab upar wali false ho. | focus: 1
step: 3. Fallback | else tab chalta hai jab koi test true na ho. | focus: 2
:::

### 1.1 Ek branch

:::steps
title: Ek branch
subtitle: Jaise Ola aur Ek branch
nodes: if | else if | else
captions: first test | next test | fallback
pill: ok | focus
step: 1. First test | Pehli true condition jeetti hai. | focus: 0
step: 2. Next test | else if tab chalta hai jab upar wali false ho. | focus: 1
step: 3. Fallback | else tab chalta hai jab koi test true na ho. | focus: 2
:::

if ke baad parentheses mein test hota hai aur curly braces mein body. Fare 120 pe pehla test fare < 100 false hai. else if fare < 200 true hai, isliye city print hota hai aur else skip ho jata hai. Sirf ek branch chalti hai. Tests ko upar se neeche likho, chhote se bade, taaki pehli jeet sahi ho. Agar aap bada test pehle likhoge, chhota kabhi nahi pahunchega. Sample IfElse.js yahi teen bands dikhati hai: short, city, long.

Braces hamesha lagao, chahe body ek line ho. Bina braces ke agla statement if se bahar ho sakta hai aur aap sochte ho woh andar hai. Nested if tab likho jab do alag sawal hon, jaise fare > 0 aur city === "Pune". Unhe ek hi test mein && se jodna aksar saaf hota hai. Dono tareeke chalenge. Padhne wale ke liye ek test ek sawal rakho. Assignment mein teen fares try karo: 80, 120, aur 250, aur teen labels match karo.

Fare 120 hai. 100 se chhota nahi, 200 se chhota hai, isliye city print hota hai.

```js IfElse.js run
// if chooses one branch from a fare
const fare = 120;
if (fare < 100) {
  console.log("short");
} else if (fare < 200) {
  console.log("city");
} else {
  console.log("long");
}
```

**Expected output**

```output
city
```

### 1.2 Truthy ka jaal

:::steps
title: Truthy ka jaal
subtitle: Jaise Ola aur Truthy ka jaal
nodes: 0 | Empty array | Compare
captions: falsy | truthy | write the test
pill: ok | focus
step: 1. Zero is falsy | if (0) andar nahi jata. | focus: 0
step: 2. Empty array is truthy | if ([]) andar chala jata hai. | focus: 1
step: 3. Write the real test | Number ke liye > 0 ya === 0 likho. | focus: 2
:::

if (value) tabhi theek hai jab aap sach mein presence pooch rahe ho aur 0 ya khali string valid na ho. Fare 0 free ride ho sakta hai. if (fare) use skip kar dega. if (fare !== undefined) presence poochta hai aur 0 ko andar aane deta hai. Khali array truthy hai, isliye if (items) khali cart ko bhi haan maanta hai. Length check karo: items.length > 0. Khali object bhi truthy hai. In defaults ko yaad rakho taaki condition ka matlab aapke dimagh ke boolean se milta rahe.

NaN falsy hai aur comparisons mein bhi false hai. if (NaN < 0) andar nahi jata, if (NaN > 0) bhi nahi. Number.isFinite se pehle check karo. String "0" truthy hai, kyunki woh khali nahi. Form se aaya "0" if ("0") mein andar jayega aur number 0 nahi banega jab tak aap Number na karo. Condition se pehle type theek karo. Operators chapter ka conversion yahan kaam aata hai. Galat type pe sahi test bhi galat faisla karta hai.

## 2. switch

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola jaisa fare screen amount ke hisaab se short, city, ya long branch chun sakta hai. Yeh Ola ka private rule nahi hai, sirf seekhne ka example hai.
en: A fare screen like Ola can choose a short, city, or long branch from the amount. This is a teaching example, not a private rule from Ola.
:::

:::steps
title: switch
subtitle: Jaise Ola ek city code dikhaye
nodes: case | break | default
captions: match | stop | fallback
pill: ok | focus
step: 1. Match | case value === se match hota hai. | focus: 0
step: 2. Stop | break agle case mein girne se rokta hai. | focus: 1
step: 3. Fallback | default tab chalta hai jab koi case na mile. | focus: 2
:::

### 2.1 case aur break

:::steps
title: case aur break
subtitle: Jaise Ola aur case aur break
nodes: case | break | default
captions: match | stop | fallback
pill: ok | focus
step: 1. Match | case value === se match hota hai. | focus: 0
step: 2. Stop | break agle case mein girne se rokta hai. | focus: 1
step: 3. Fallback | default tab chalta hai jab koi case na mile. | focus: 2
:::

switch ek value ko kai cases se compare karta hai, strict equality se. switch (city) { case "Pune": ... break; } tabhi chalta hai jab city exactly "Pune" ho. "pune" match nahi karega. break na likho to execution agle case mein girti hai. Kabhi yeh jaan boojh kar hota hai, jaise do cases ek hi body share karen. Zyadatar yeh bug hai. Har case ke end pe break likho jab tak aap fall-through comment se na mark karo. default aakhri hota hai aur unknown city ke liye hai.

switch ranges ke liye kamzor hai. fare < 100 ko case se nahi likh sakte, kyunki case ek value hai, test nahi. Ranges if else if mein rakho. switch tab saaf hai jab ek string ya number ki fixed list ho: "card", "upi", "cash". Har case ek block ho sakta hai, curly braces ke saath, taaki let us case ke andar simta rahe. Bina block ke let agle case se takra sakta hai. Fixed list ho to switch, range ho to if. Dono ko ek dusre pe mat thopo.

### 2.2 Kab if better hai

:::steps
title: Kab if better hai
subtitle: Jaise Ola aur Kab if better hai
nodes: Range | List | Read
captions: if | switch | pick
pill: ok | focus
step: 1. Range | Chhota bada if ka kaam hai. | focus: 0
step: 2. List | Fixed names switch ka kaam hai. | focus: 1
step: 3. Pick for the reader | Jo padhne mein chhota ho wahi chuno. | focus: 2
:::

Fare bands if hain, kyunki woh comparisons hain. Payment method switch ho sakta hai, kyunki woh teen strings hain. Agar list lambi ho jaye, object lookup bhi hota hai, jaise methods["upi"], jo objects chapter mein aayega. Abhi if aur switch kaafi hain. Ek function mein paanch nested if se bachna. Har if ek sawal. Agar aap else ke andar phir if likh rahe ho teen baar, else if chain ya switch socho. Padhne wala teen level tak comfortably jaata hai, uske baad woh branch miss karta hai.

Ternary `fare < 100 ? "short" : "city"` ek expression hai, statement nahi. Yeh chhote do-way choice ke liye theek hai. Teen branches mein ternary nest mat karo. if padhne mein saaf rehta hai. Ternary ko assignment mein rakho: const label = fare < 100 ? "short" : "city". Use statement ki jagah side effect ke liye mat chalao. Sample if use karti hai kyunki teen branches hain. Aap ternary ko do branches pe khud try kar sakte ho aur output same rakh sakte ho.

## 3. Loops

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola jaisa fare screen amount ke hisaab se short, city, ya long branch chun sakta hai. Yeh Ola ka private rule nahi hai, sirf seekhne ka example hai.
en: A fare screen like Ola can choose a short, city, or long branch from the amount. This is a teaching example, not a private rule from Ola.
:::

:::steps
title: Loops
subtitle: Jaise Ola ek fare list dikhaye
nodes: Init | Test | Update
captions: let i | i < length | i += 1
pill: ok | focus
step: 1. Init | let i = 0 loop se pehle ek baar chalta hai. | focus: 0
step: 2. Test | i < length har iteration se pehle check hota hai. | focus: 1
step: 3. Update | i += 1 body ke baad chalta hai. | focus: 2
:::

### 3.1 for aur while

:::steps
title: for aur while
subtitle: Jaise Ola aur for aur while
nodes: Init | Test | Update
captions: let i | i < length | i += 1
pill: ok | focus
step: 1. Init | let i = 0 loop se pehle ek baar chalta hai. | focus: 0
step: 2. Test | i < length har iteration se pehle check hota hai. | focus: 1
step: 3. Update | i += 1 body ke baad chalta hai. | focus: 2
:::

for ke teen hisse hain: init, test, update. `for (let i = 0; i < fares.length; i += 1)` index 0 se length se ek kam tak chalta hai. Aakhri index length - 1 hai, kyunki arrays 0 se shuru hote hain. Test false hote hi loop rukta hai. Update body ke baad hota hai. while sirf test rakhta hai. `while (left > 0)` tab tak chalta hai jab tak aap left ko andar kam karo. Agar kam karna bhool jao, loop kabhi nahi rukta. for mein update slot dikhta hai, isliye index loop ke liye for safer hai.

Sample mein fares [40, 0, 15] hain. continue 0 ko skip karta hai. total 40 + 15 = 55 hai. Phir while left 3 se 1 tak print karta hai, kyunki test pehle hota hai aur 0 pe ruk jata hai. Output 55, 3, 2, 1 hai. for...of values deta hai, index nahi: for (const fare of fares). Jab index chahiye ho tab classic for rakho. for...in keys deta hai aur arrays pe use mat karo, kyunki woh index string aur extra keys la sakta hai. Values ke liye for...of, index ke liye for.

for total mein sirf non-zero fares jodta hai, continue zero ko chhodta hai. while 3, 2, 1 print karta hai.

```js Loops.js run
// for adds fares and continue skips a zero
const fares = [40, 0, 15];
let total = 0;
for (let i = 0; i < fares.length; i += 1) {
  if (fares[i] === 0) {
    continue;
  }
  total += fares[i];
}
console.log(total);
let left = 3;
while (left > 0) {
  console.log(left);
  left -= 1;
}
```

**Expected output**

```output
55
3
2
1
```

### 3.2 Kab loop rukta hai

:::steps
title: Kab loop rukta hai
subtitle: Jaise Ola aur Kab loop rukta hai
nodes: Test | break | Infinite
captions: false | early | bug
pill: ok | focus
step: 1. Test fails | Test false hote hi loop khatam. | focus: 0
step: 2. break | break andar se turant nikalta hai. | focus: 1
step: 3. Infinite | Update bhoolna infinite loop hai. | focus: 2
:::

Loop tab rukta hai jab test false ho ya break mil jaye. break poore loop se bahar nikalta hai, sirf is iteration se nahi. continue sirf is iteration ko chhodta hai. Sample continue use karti hai taaki 0 total mein na jude aur loop aage badhe. break tab likho jab aapko pehli match mil gayi aur aage dekhna bekaar hai. Dono ko if ke andar rakho. Bina if ke break pehli iteration pe hi loop khatam kar dega. Label wale break nested loops ke liye hain. Shuruat mein ek loop, ek break.

Infinite loop Node process ko atka deta hai. Is course ki files mein while ka counter kam hota hai, isliye woh rukta hai. Agar aap khud likho aur file return na kare, process ko kill karo aur update line dhundo. for ki update line `i += 1` honi chahiye, `i + 1` nahi. `i + 1` value calculate karke phenk deta hai, i nahi badalta. Yeh common bug hai. `i += 1` likho. Off-by-one bhi common hai: `i <= length` aakhri index se ek aage chala jata hai aur undefined padhta hai. `< length` rakho.

## 4. break aur continue

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola jaisa fare screen amount ke hisaab se short, city, ya long branch chun sakta hai. Yeh Ola ka private rule nahi hai, sirf seekhne ka example hai.
en: A fare screen like Ola can choose a short, city, or long branch from the amount. This is a teaching example, not a private rule from Ola.
:::

:::steps
title: break aur continue
subtitle: Jaise Ola ek zero fare dikhaye
nodes: See 0 | Skip | Add
captions: fare | continue | total
pill: ok | focus
step: 1. See zero | Loop 0 ko dekhta hai. | focus: 0
step: 2. Skip the body | continue baaki body ko is baar nahi chalne deta. | focus: 1
step: 3. Add the rest | 40 aur 15 total mein jaate hain. | focus: 2
:::

### 4.1 continue skip karta hai

:::steps
title: continue skip karta hai
subtitle: Jaise Ola aur continue skip karta hai
nodes: See 0 | Skip | Add
captions: fare | continue | total
pill: ok | focus
step: 1. See zero | Loop 0 ko dekhta hai. | focus: 0
step: 2. Skip the body | continue baaki body ko is baar nahi chalne deta. | focus: 1
step: 3. Add the rest | 40 aur 15 total mein jaate hain. | focus: 2
:::

continue loop ko todta nahi. Woh update pe jump karta hai, for mein, aur agli iteration shuru hoti hai. while mein woh test pe wapas jata hai, isliye while ke andar continue se pehle update karna bhoolna infinite loop bana sakta hai. for mein update slot apne aap chalta hai, isliye continue safe hai. Sample isi liye for ke andar continue rakhti hai. 0 skip, 40 aur 15 add, total 55. Agar aap continue ki jagah break likhoge, total sirf 40 hoga aur 15 kabhi nahi dikhega. Dono keywords ka farak output se saaf hai.

Filter baad mein arrays chapter mein array.filter se hoga, jo naya array banata hai. Loop abhi tab hai jab aap total jaisa ek number bana rahe ho. Dono seekho. Loop zyada control deta hai: break, continue, index. filter kam lines mein selection deta hai. Total ke liye loop seedha hai. Selection ke liye filter baad mein saaf hoga. Abhi loop ko itna likho ki aap index, test, aur update teenon ko ungli pe gin sako. Phir sample ka output band karke khud predict karo.

### 4.2 Ek loop kaafi hai

:::steps
title: Ek loop kaafi hai
subtitle: Jaise Ola aur Ek loop kaafi hai
nodes: Read | Decide | Update
captions: value | if | total
pill: ok | focus
step: 1. Read | Har iteration ek value padhti hai. | focus: 0
step: 2. Decide | if us value ko rakhe ya chhode. | focus: 1
step: 3. Update | Total ya counter badalta hai. | focus: 2
:::

Ek loop ke andar ek if kaafi hota hai shuruat mein. Nested loop tab jab do dimensions hon, jaise rows aur columns. Fare list ek dimension hai. Doosra loop mat lagao jab tak pehla saaf na ho. Variable total ko loop se bahar let karo, andar const nahi, kyunki woh badalta hai. Index let i loop ke header mein hai. Body mein naye naam clear rakho: fare, not x. Names batate hain ki number kya hai. x aur temp bugs chhupate hain. Sample ke naam fares, total, aur left yahi discipline dikhate hain.

Jab loop khatam ho, total ek hi baar print karo, har iteration pe nahi, jab tak aap debug na kar rahe ho. Sample pehle total print karti hai, phir while alag se countdown. Do loops ek file mein ho sakte hain jab unka kaam alag ho. Unhe ek dusre ke variables se mat uljhao. left aur i alag hain. Functions chapter agla hai, jahan aap is loop ko ek function mein daaloge taaki fare list badalne pe bhi wahi total function kaam kare. Abhi loop ko file ke top level pe chalana theek hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: Only the first true branch runs. | Pehli true branch chalti hai.
line: Zero is falsy, so test the number directly. | 0 falsy hai, number ko seedha test karo.
line: switch matches with triple equals. | switch triple equals se match karta hai.
line: Write break at the end of a case. | case ke end pe break likho.
line: A for loop updates the index after the body. | for index ko body ke baad badalta hai.
line: continue skips this pass. break leaves the loop. | continue is pass ko chhodta hai. break loop chhodta hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. if aur else.** if ke baad parentheses mein test hota hai aur curly braces mein body. Fare 120 pe pehla test fare < 100 false hai. else if fare < 200 true hai, isliye city print hota hai aur else skip ho jata hai. Sirf ek branch chalti hai. Tests ko upar se neeche likho, chhote se bade, taaki pehli jeet sahi ho. Agar aap bada test pehle likhoge, chhota kabhi nahi pahunchega. Sample IfElse.js yahi teen bands dikhati hai: short, city, long.
- **2. switch.** switch ek value ko kai cases se compare karta hai, strict equality se. switch (city) { case "Pune": ... break; } tabhi chalta hai jab city exactly "Pune" ho. "pune" match nahi karega. break na likho to execution agle case mein girti hai. Kabhi yeh jaan boojh kar hota hai, jaise do cases ek hi body share karen. Zyadatar yeh bug hai. Har case ke end pe break likho jab tak aap fall-through comment se na mark karo. default aakhri hota hai aur unknown city ke liye hai.
- **3. Loops.** for ke teen hisse hain: init, test, update. `for (let i = 0; i < fares.length; i += 1)` index 0 se length se ek kam tak chalta hai. Aakhri index length - 1 hai, kyunki arrays 0 se shuru hote hain. Test false hote hi loop rukta hai. Update body ke baad hota hai. while sirf test rakhta hai. `while (left > 0)` tab tak chalta hai jab tak aap left ko andar kam karo. Agar kam karna bhool jao, loop kabhi nahi rukta. for mein update slot dikhta hai, isliye index loop ke liye for safer hai.
- **4. break aur continue.** continue loop ko todta nahi. Woh update pe jump karta hai, for mein, aur agli iteration shuru hoti hai. while mein woh test pe wapas jata hai, isliye while ke andar continue se pehle update karna bhoolna infinite loop bana sakta hai. for mein update slot apne aap chalta hai, isliye continue safe hai. Sample isi liye for ke andar continue rakhti hai. 0 skip, 40 aur 15 add, total 55. Agar aap continue ki jagah break likhoge, total sirf 40 hoga aur 15 kabhi nahi dikhega. Dono keywords ka farak output se saaf hai.

## Practice Questions

1. Fare 120 pe kaun si branch chalti hai?

:::answer
**Jawab:** city. 120 < 100 false hai aur 120 < 200 true hai.

1. Sirf ek branch chalti hai.
2. else skip ho jata hai.
3. 80 short hota, 250 long.

**Edges:** Bina braces ke agla line if se bahar ho sakti hai.
:::

2. if (fare) zero fare ko kyun chhodta hai?

:::answer
**Jawab:** 0 falsy hai. Presence ke liye !== undefined likho, ya > 0 jab zero invalid ho.

1. Khali array truthy hai.
2. Khali string falsy hai.
3. String "0" truthy hai.

**Edges:** NaN comparisons mein false hota hai.
:::

3. switch case ke baad break kyun hai?

:::answer
**Jawab:** Bina break ke agla case bhi chal padta hai.

1. Match === se hota hai.
2. default unknown value ke liye hai.
3. Range ke liye if rakho.

**Edges:** Fall-through tab hi jab comment se mark ho.
:::

4. for loop ka aakhri index kya hota hai?

:::answer
**Jawab:** length - 1. Test i < length hona chahiye.

1. Index 0 se shuru hota hai.
2. Update i += 1 hai, i + 1 nahi.
3. i <= length undefined padh leta hai.

**Edges:** for...in arrays pe extra keys la sakta hai.
:::

5. continue aur break mein farak kya hai?

:::answer
**Jawab:** continue is iteration ko chhodta hai. break poora loop chhodta hai.

1. Sample continue se total 55 hai.
2. break hota to 15 add nahi hota.
3. while mein continue se pehle update karo.

**Edges:** Bina if ke break pehli baar hi rukta hai.
:::

6. Infinite loop ka sabse common reason kya hai?

:::answer
**Jawab:** Update nahi hota. i + 1 i ko nahi badalta. while mein counter kam nahi hota.

1. i += 1 likho.
2. while ke andar left -= 1 likho.
3. Atka hua process kill karo.

**Edges:** for ka update slot continue ke baad bhi chalta hai.
:::

## Assignment

IfElse.js ko 80, 120, aur 250 pe alag alag chalao aur short, city, long match karo. Braces hata kar dekho ki agla console.log galat branch mein chala jata hai ya nahi, phir braces wapas lao. Loops.js chalao aur total 55 kyun hai, yeh likho. Phir continue ko break se badlo aur naya output likho. Aakhir mein i + 1 wali galti ek copy mein karo, process ko kill karo, aur note mein likho ki += kyun zaroori hai. for...in use mat karna.

## Q&A

:::qa
if else if mein sirf ek branch kyun chalti hai?
---
Pehli true test jeet ti hai aur baaki skip ho jate hain. Fare 120 pe < 100 false hai, < 200 true hai, isliye city chalti hai aur long nahi.

Tests ko chhote se bade likho. Braces hamesha lagao. Bina braces ke agla statement if ke bahar ho sakta hai.
:::

:::qa
Truthy aur boolean mein farak kya hai?
---
if kisi bhi value ko truthy ya falsy maan leta hai. Falsy list chhoti hai: false, 0, khali string, null, undefined, NaN. Khali array truthy hai.

0 valid ho to if (fare) mat likho. if (fare > 0) ya !== undefined likho. String "0" truthy hai, number nahi.
:::

:::qa
switch strict kyun hota hai?
---
case === se match hota hai. "Pune" aur "pune" alag hain. break na ho to agla case bhi chal jata hai. default unknown ke liye hai.

Range case nahi ban sakti. fare < 100 if mein rakho. Fixed string list switch mein saaf hoti hai. Case block mein let rakho.
:::

:::qa
for ke teen hisse kya hain?
---
Init ek baar, test har iteration se pehle, update body ke baad. i 0 se length - 1 tak jaata hai jab test i < length ho.

i + 1 update nahi hai. i += 1 hai. i <= length undefined padhta hai. for...of values deta hai. for...in arrays pe mat lagao.
:::

:::qa
continue total ko kaise badalta hai?
---
Woh is iteration ki baaki body skip karta hai. Sample mein 0 add nahi hota, 40 aur 15 hote hain, total 55. break hota to 15 reh jata.

for mein update continue ke baad bhi chalta hai. while mein update continue se pehle hona chahiye, warna infinite loop.
:::

:::qa
Loop kab infinite ho jata hai?
---
Jab test kabhi false na ho. while mein counter na ghate, ya for mein i += 1 ki jagah i + 1 ho. Process atak jata hai.

Kill karke update line dekho. Off-by-one alag bug hai: i <= length ek extra undefined padhta hai. < length rakho.
:::

