---
title: Functions
slug: functions
section: javascript
code: js
description: "Function declare karna, parameters, return, scope, aur arrow."
tags: [javascript, functions, return, arrow]
---

## Introduction

Function ek naam wala kaam hai jo aap call karte ho. Aap use ek baar likhte ho aur kai numbers ke saath chala sakte ho. area(4, 5) 20 deta hai. area(2, 2) 4 deta hai. Wahi body, alag inputs. Is chapter mein declaration, parameters, return, aur arrow function hain. Return woh value hai jo call ke jagah aa jati hai. Bina return ke function undefined deti hai.

Parameter woh naam hai jo call ki value pakadta hai. width aur height parameters hain. 4 aur 5 arguments hain. Argument woh value hai jo aap bhejte ho. Default parameter tab lagta hai jab aap argument chhod do. Arrow function chhota syntax hai. Uska apna this nahi hota. this woh object hai jiske aage dot laga kar method call hota hai. Objects chapter isko poora karega. Abhi arrow ko return ke liye use karo.

## 1. Declare aur call

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha jaisa screen ek chhote function se quantity aur price ka amount nikal sakta hai. Yeh Zerodha ka private formula nahi hai, sirf seekhne ka example hai.
en: A screen like Zerodha can get an amount from a small function of quantity and price. This is a teaching example, not a private formula from Zerodha.
:::

:::steps
title: Declare aur call
subtitle: Jaise Zerodha ek area function dikhaye
nodes: Name | Params | Body
captions: area | width height | return
pill: ok | focus
step: 1. Name | function area naam banata hai. | focus: 0
step: 2. Parameters | Parentheses inputs ke naam hain. | focus: 1
step: 3. Body | Curly braces ke andar kaam hai. | focus: 2
:::

### 1.1 Declaration

:::steps
title: Declaration
subtitle: Jaise Zerodha aur Declaration
nodes: Name | Params | Body
captions: area | width height | return
pill: ok | focus
step: 1. Name | function area naam banata hai. | focus: 0
step: 2. Parameters | Parentheses inputs ke naam hain. | focus: 1
step: 3. Body | Curly braces ke andar kaam hai. | focus: 2
:::

function area(width, height) { return width * height; } ek declaration hai. Naam area file mein function ban jata hai. Declaration hoist hoti hai: aap use line se pehle bhi call kar sakte ho, kyunki poora function upar chala jata hai. Function expression const area = function () {} aise hoist nahi hota. Use pehle call karna error hai, let ki tarah. Nayi file mein declaration ya const arrow rakho. Naam verb rakho jab kaam ho, jaise area ya total. Noun tab jab value ban rahi ho.

Call area(4, 5) body chalati hai. width 4 hai, height 5 hai, return 20 hai. console.log us 20 ko print karta hai. Doosri call naye numbers deti hai aur purane numbers ko yaad nahi rakhti. Har call apni parameters leti hai. Sample Area.js 20 aur 4 print karti hai. Agar aap return hata do, print undefined hoga. Function chalta rahega, value nahi dega. Return ke baad ki lines nahi chalti. Return ko body ke aakhir mein rakho jab tak early exit na chahiye.

area width aur height ko multiply karke return karti hai. 4 by 5 = 20, 2 by 2 = 4.

```js Area.js run
// A function returns a value to the caller
function area(width, height) {
  return width * height;
}
console.log(area(4, 5));
console.log(area(2, 2));
```

**Expected output**

```output
20
4
```

### 1.2 Kitne arguments

:::steps
title: Kitne arguments
subtitle: Jaise Zerodha aur Kitne arguments
nodes: Fewer | More | Rest
captions: undefined | ignored | array
pill: ok | focus
step: 1. Fewer | Kam arguments missing parameter ko undefined dete hain. | focus: 0
step: 2. More | Extra arguments chup chap ignore hote hain. | focus: 1
step: 3. Rest | Teen dots extra arguments ko array mein rakhte hain. | focus: 2
:::

Agar aap area(4) call karo, height undefined hai aur return NaN hai, kyunki number * undefined NaN hota hai. Default parameter yeh rokta hai: height = 1. Tab area(4) 4 hota hai. Extra argument area(4, 5, 9) mein 9 ignore hota hai jab tak aap rest na likho. function sum(...nums) saare arguments ek array nums mein rakhta hai. Rest aakhri parameter hona chahiye. Shuruat mein fixed do parameters rakho, jaise width aur height. Rest tab jab count pata na ho.

Arguments object purana hai aur arrow function mein hota hi nahi. Rest use karo. Default aur rest ek saath ho sakte hain, lekin default rest se pehle aata hai. Parameter ka naam body ke bahar nahi dikhta. Woh local hai. Bahar koi width ho to andar wala width use chhupa deta hai. Is chhupane ko shadowing kehte hain. Shadowing se bachne ke liye alag naam rakho. Sample ke parameters width aur height file ke kisi aur naam se nahi takrate.

## 2. Return

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha jaisa screen ek chhote function se quantity aur price ka amount nikal sakta hai. Yeh Zerodha ka private formula nahi hai, sirf seekhne ka example hai.
en: A screen like Zerodha can get an amount from a small function of quantity and price. This is a teaching example, not a private formula from Zerodha.
:::

:::steps
title: Return
subtitle: Jaise Zerodha ek product dikhaye
nodes: return | undefined | Use
captions: sends | forgot | caller
pill: ok | focus
step: 1. Send it back | return value ko caller ko deta hai. | focus: 0
step: 2. Forgot | Bina return ke result undefined hai. | focus: 1
step: 3. Use it | Caller us value ko variable mein rakh sakta hai. | focus: 2
:::

### 2.1 Value wapas

:::steps
title: Value wapas
subtitle: Jaise Zerodha aur Value wapas
nodes: return | undefined | Use
captions: sends | forgot | caller
pill: ok | focus
step: 1. Send it back | return value ko caller ko deta hai. | focus: 0
step: 2. Forgot | Bina return ke result undefined hai. | focus: 1
step: 3. Use it | Caller us value ko variable mein rakh sakta hai. | focus: 2
:::

return function ko wahin rok deta hai aur value bahar bhejta hai. const result = area(4, 5) result ko 20 banata hai. Agar aap sirf area(4, 5) likho aur use save na karo, value calculate hokar drop ho jati hai. Print ke liye console.log(area(4, 5)) theek hai. Do cheezein return nahi kar sakte. Ek object return karo: return { width, height, area: width * height }. Arrays chapter list return karega. Abhi ek number ya ek string kaafi hai. Early return if ke andar ho sakta hai: if (width <= 0) return 0.

console.log return nahi hai. Woh side effect hai, screen pe text. Function jo sirf print kare testing mein kam useful hai, kyunki aap value ko aage nahi le ja sakte. Sample print karti hai taaki course output match kar sake. Asli function return kare, aur print caller kare. Yeh split baad mein test ko easy banata hai. Side effect aur value ko ek body mein mix karna shuruat mein common hai. Jaise hi function doosri jagah chahiye, print ko bahar nikalo.

### 2.2 Scope

:::steps
title: Scope
subtitle: Jaise Zerodha aur Scope
nodes: Inside | Outside | Block
captions: local | visible | braces
pill: ok | focus
step: 1. Inside | Parameter aur andar ka let body tak rehte hain. | focus: 0
step: 2. Outside | Bahar ka const andar dikhta hai. | focus: 1
step: 3. Block | if ke andar ka let if ke bahar nahi dikhta. | focus: 2
:::

Function ka body ek scope hai. Uske andar ka let bahar nahi dikhta. Bahar ka const andar dikhta hai, jab tak andar wahi naam shadow na kare. Parameter bhi andar ka let jaisa hai. Do calls ke parameters ek dusre ko nahi dekhte. Pehli call ka width 4 doosri call mein nahi bachta. Yahi wajah hai ki area pure hai: same inputs, same output, bahar ki changing value pe depend nahi. Bahar ki let ko andar se badalna chalega, lekin woh function ko padhne mein mushkil banata hai. Input parameter se lo, output return se do.

Block scope if aur for ke andar bhi hai. function ke andar for (let i = 0...) ka i function ke baad nahi, loop ke baad bhi nahi dikhta. var dikhta. Isliye loop ke andar bhi let. Nested function baad ke chapter mein apna scope lakar aayegi. Abhi ek function, uske parameters, aur return. Global let, file ke top pe, har function ko dikhti hai. Use kam rakho. Sample files mein global sirf woh const hai jo function ko hold karti hai, jaise greet. Numbers function ke andar aate hain.

## 3. Arrow

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha jaisa screen ek chhote function se quantity aur price ka amount nikal sakta hai. Yeh Zerodha ka private formula nahi hai, sirf seekhne ka example hai.
en: A screen like Zerodha can get an amount from a small function of quantity and price. This is a teaching example, not a private formula from Zerodha.
:::

:::steps
title: Arrow
subtitle: Jaise Zerodha ek greeting dikhaye
nodes: Const | Arrow | Return
captions: name | => | value
pill: ok | focus
step: 1. Bind the name | const greet naam ko function se jodta hai. | focus: 0
step: 2. The arrow | => parameters ko body se jodata hai. | focus: 1
step: 3. Return | Body mein return value bhejta hai. | focus: 2
:::

### 3.1 Syntax

:::steps
title: Syntax
subtitle: Jaise Zerodha aur Syntax
nodes: Const | Arrow | Return
captions: name | => | value
pill: ok | focus
step: 1. Bind the name | const greet naam ko function se jodta hai. | focus: 0
step: 2. The arrow | => parameters ko body se jodata hai. | focus: 1
step: 3. Return | Body mein return value bhejta hai. | focus: 2
:::

const greet = (name = "guest") => { return "Hello " + name; } ek arrow hai. Ek parameter ho to parentheses optional hain: name => name. Zero ya kai parameters pe parentheses zaroori hain. Body ek expression ho to braces aur return hata sakte ho: (name = "guest") => "Hello " + name. Dono forms same value dete hain. Braces wali form tab chahiye jab body mein do lines hon. Sample braces rakhti hai taaki return dikhe. Default guest tab lagta hai jab greet() bina argument ke chale.

Arrow function declaration ki tarah hoist nahi hoti. const ki line se pehle greet call karna error hai. Ise function declaration se pehle mat likho agar aap upar se call karte ho. Sample pehle const greet likhti hai, phir calls. Output Hello Asha aur Hello guest hai. Template literal bhi chalega: `Hello ${name}`. Plus wala form operators chapter se juda hai, isliye sample plus rakhti hai. Arrow ka matlab chhota function hai. Har cheez ko arrow mat banao. Method objects chapter mein normal function rahega, kyunki this chahiye.

Arrow function default parameter guest use karti hai jab naam na diya ho. Pehli call Asha print karti hai, doosri guest.

```js Greet.js run
// An arrow function with a default parameter
const greet = (name = "guest") => {
  return "Hello " + name;
};
console.log(greet("Asha"));
console.log(greet());
```

**Expected output**

```output
Hello Asha
Hello guest
```

### 3.2 this briefly

:::steps
title: this briefly
subtitle: Jaise Zerodha aur this briefly
nodes: Dot | Method | Arrow
captions: object | own this | outer this
pill: ok | focus
step: 1. The dot | obj.method() mein this obj hai. | focus: 0
step: 2. A method | Normal function call se apna this leti hai. | focus: 1
step: 3. An arrow | Arrow bahar wala this rakhti hai. | focus: 2
:::

this ek parameter nahi hai jo aap parentheses mein likhte ho. Woh call ke tareeke se set hota hai. obj.add() mein this obj hai, add ke andar. const fn = obj.add; fn() mein this obj nahi rehta, kyunki dot hat gayi. Yeh objects chapter ka main example hoga. Arrow function apna this set nahi karti. Woh bahar wale function ka this use karti hai. Isliye object ka method arrow mat banao agar use this chahiye. Callback jo sirf value return kare, arrow theek hai. greet ko this ki zarurat nahi, isliye arrow sahi hai.

arguments, super, aur new bhi arrow pe alag hain. new greet() error hai. Aap arrow se constructor nahi banate. Classes chapter constructor dikhayegi. Abhi itna kaafi hai ki arrow chhota function hai, default parameter le sakti hai, aur this ko call se nahi leti. Sample do calls se yeh sabit karti hai: argument ho to wahi naam, na ho to guest. Functions ka agla rukna yahan theek hai. Arrays agle chapter mein list ke upar yahi functions chalayenge, jaise map jo har item pe ek function call karta hai.

## 4. Ek chhota design

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha jaisa screen ek chhote function se quantity aur price ka amount nikal sakta hai. Yeh Zerodha ka private formula nahi hai, sirf seekhne ka example hai.
en: A screen like Zerodha can get an amount from a small function of quantity and price. This is a teaching example, not a private formula from Zerodha.
:::

:::steps
title: Ek chhota design
subtitle: Jaise Zerodha ek pure function dikhaye
nodes: In | Work | Out
captions: args | math | return
pill: ok | focus
step: 1. Inputs | Saara data parameters se aaye. | focus: 0
step: 2. Work | Body sirf hisaab kare. | focus: 1
step: 3. Output | return value de, print nahi. | focus: 2
:::

### 4.1 Pure rakho

:::steps
title: Pure rakho
subtitle: Jaise Zerodha aur Pure rakho
nodes: In | Work | Out
captions: args | math | return
pill: ok | focus
step: 1. Inputs | Saara data parameters se aaye. | focus: 0
step: 2. Work | Body sirf hisaab kare. | focus: 1
step: 3. Output | return value de, print nahi. | focus: 2
:::

Pure function bahar ki let ko nahi badalti aur same arguments pe same value deti hai. area aisi hai. Aise function ko test karna seedha hai: do calls, do numbers. Impure function console.log karti hai ya global total badalti hai. Woh bhi zaroori hai, lekin use kinare rakho. Sample course ke liye print karti hai kyunki output file ka hissa hai. Aap assignment mein area ko return pe chhod kar print ko bahar rakh sakte ho. Yeh split padhne mein madad karta hai. Ek function ek kaam kare. area discount bhi na nikale.

Naam itna lamba rakho ki call padh kar kaam samajh aaye. a(4, 5) kuch nahi kehta. area(4, 5) kehta hai. Parameters bhi. w aur h se width aur height better hain jab tak formula book ka ek letter na ho. Magic numbers ko const naam do function ke bahar ya parameter banao. 18 ko tax rate mat chhodo. const taxRate = 18 parameter ya const ho. Function body mein sirf woh number jo us call ka hai. Yeh chhoti aadatein baad ke bade code ko padhne layak rakhti hain.

### 4.2 Ek call doosri ka wait karti hai

:::steps
title: Ek call doosri ka wait karti hai
subtitle: Jaise Zerodha aur Ek call doosri ka wait karti hai
nodes: Caller | Callee | Back
captions: log | area | 20
pill: ok | focus
step: 1. Caller | console.log function ko call karta hai. | focus: 0
step: 2. Callee | area chalti hai aur return karti hai. | focus: 1
step: 3. Back | log ko 20 milta hai aur woh print hota hai. | focus: 2
:::

Jab ek function doosri ko call karti hai, pehli rukti hai jab tak doosri return na kare. console.log(area(4, 5)) pehle area chalti hai, 20 deti hai, phir log us 20 ko print karta hai. Yahi order hai. Aap ise andar se bahar padh sakte ho: sabse andar ka call pehle finish hota hai. Baad ka chapter is list ko ek naam dega. Abhi order yaad rakho. Area ke andar phir se area call karna recursion hai. Shuruat mein recursion mat likho jab tak rukne ki condition saaf na ho. Warna wahi infinite loop hai, function ke roop mein.

Functions chapter yahin khatam hota hai. Aap declaration, return, default, scope, aur arrow likh sakte ho. this ka pura hisaab objects mein hai. List pe function chalana arrays mein hai. Ek function jo doosri function ko yaad rakhe, woh baad mein aayega, abhi naam nahi. Sample files Node mein chalti hain. Browser ka button abhi nahi. Jab aap area ko sahi se return karwa loge, aage ke chapters usi function ko list ke har item pe laga denge. Pehle ek call, phir kai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A function returns a value to the caller. | Function caller ko value deti hai.
line: A parameter is the name. An argument is the value. | Parameter naam hai. Argument value hai.
line: Without return, the function gives undefined. | Bina return ke undefined milta hai.
line: A default parameter fills a skipped argument. | Default chhode gaye argument ko bharta hai.
line: An arrow does not take this from the call. | Arrow this call se nahi leti.
line: A pure function depends only on its arguments. | Pure function sirf arguments pe depend karti hai.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Declare aur call.** function area(width, height) { return width * height; } ek declaration hai. Naam area file mein function ban jata hai. Declaration hoist hoti hai: aap use line se pehle bhi call kar sakte ho, kyunki poora function upar chala jata hai. Function expression const area = function () {} aise hoist nahi hota. Use pehle call karna error hai, let ki tarah. Nayi file mein declaration ya const arrow rakho. Naam verb rakho jab kaam ho, jaise area ya total. Noun tab jab value ban rahi ho.
- **2. Return.** return function ko wahin rok deta hai aur value bahar bhejta hai. const result = area(4, 5) result ko 20 banata hai. Agar aap sirf area(4, 5) likho aur use save na karo, value calculate hokar drop ho jati hai. Print ke liye console.log(area(4, 5)) theek hai. Do cheezein return nahi kar sakte. Ek object return karo: return { width, height, area: width * height }. Arrays chapter list return karega. Abhi ek number ya ek string kaafi hai. Early return if ke andar ho sakta hai: if (width <= 0) return 0.
- **3. Arrow.** const greet = (name = "guest") => { return "Hello " + name; } ek arrow hai. Ek parameter ho to parentheses optional hain: name => name. Zero ya kai parameters pe parentheses zaroori hain. Body ek expression ho to braces aur return hata sakte ho: (name = "guest") => "Hello " + name. Dono forms same value dete hain. Braces wali form tab chahiye jab body mein do lines hon. Sample braces rakhti hai taaki return dikhe. Default guest tab lagta hai jab greet() bina argument ke chale.
- **4. Ek chhota design.** Pure function bahar ki let ko nahi badalti aur same arguments pe same value deti hai. area aisi hai. Aise function ko test karna seedha hai: do calls, do numbers. Impure function console.log karti hai ya global total badalti hai. Woh bhi zaroori hai, lekin use kinare rakho. Sample course ke liye print karti hai kyunki output file ka hissa hai. Aap assignment mein area ko return pe chhod kar print ko bahar rakh sakte ho. Yeh split padhne mein madad karta hai. Ek function ek kaam kare. area discount bhi na nikale.

## Practice Questions

1. area(4, 5) kya return karta hai?

:::answer
**Jawab:** 20. width 4 aur height 5 ka product.

1. return body ko rok deta hai.
2. Doosri call 2, 2 se 4 deti hai.
3. Bina return ke undefined aata hai.

**Edges:** area(4) height undefined hone se NaN de sakta hai.
:::

2. Parameter aur argument mein farak kya hai?

:::answer
**Jawab:** Parameter function ki definition ka naam hai. Argument call ki value hai.

1. width parameter hai.
2. 4 argument hai.
3. Extra argument ignore hota hai jab tak rest na ho.

**Edges:** Rest aakhri parameter hona chahiye.
:::

3. Default parameter kab lagta hai?

:::answer
**Jawab:** Jab argument chhod diya jaye. greet() guest use karti hai.

1. greet("Asha") Asha use karti hai.
2. undefined argument bhi default lagata hai.
3. Default rest se pehle aata hai.

**Edges:** Arrow mein arguments object nahi hota.
:::

4. Function expression hoist kyun nahi hoti?

:::answer
**Jawab:** const ki line se pehle naam use karna error hai. Declaration poora function upar le jati hai.

1. const greet pehle likho, phir call.
2. function area upar se call ho sakti hai.
3. Nayi file mein dono mein se ek style rakho.

**Edges:** let ki tarah temporal dead zone yahan bhi hai.
:::

5. Arrow method kyun nahi banani chahiye jab this chahiye?

:::answer
**Jawab:** Arrow apna this call se nahi leti. Woh bahar wala this rakhti hai.

1. obj.method() mein this obj hai.
2. Dot hataoge to this obj nahi rehta.
3. greet ko this nahi chahiye, isliye arrow theek hai.

**Edges:** new arrow pe error hai.
:::

6. Pure function kya hai?

:::answer
**Jawab:** Same arguments pe same value, aur bahar ki let ko nahi chhedti.

1. Input parameters se lo.
2. Output return se do.
3. Print caller kare.

**Edges:** console.log return nahi hai.
:::

## Assignment

Area.js chalao aur 20 aur 4 match karo. Phir return hata kar undefined dekho aur return wapas lao. height = 1 default lagao aur area(4) chalao. Greet.js chalao. Phir greet ko line se pehle call karke error dekho. Arrow ko expression form mein likho bina braces ke aur output same rakho. Note mein likho ki parameter aur argument alag hain, aur this method ke saath objects chapter mein aayega. new greet() try karke error bhi likho.

## Q&A

:::qa
Function declaration call se pehle kyun chal jati hai?
---
Declaration hoist hoti hai. Poora function upar chala jata hai. const wala expression ya arrow nahi. Use pehle call karna error hai.

Nayi file mein ek style rakho. Naam verb rakho. Body mein return rakho agar caller ko value chahiye.
:::

:::qa
Return aur console.log alag kyun hain?
---
return value caller ko deta hai aur function rokta hai. console.log screen pe text dalta hai aur undefined return karta hai. Print karna value dena nahi hai.

const result = area(4, 5) tabhi 20 pakadta hai jab return ho. Bina return ke result undefined hai. Sample print isliye hai kyunki output match karna hai.
:::

:::qa
Default parameter undefined se kaise alag hai?
---
Bina default ke missing argument undefined hai aur multiply NaN de sakta hai. Default tab lagta hai jab argument skip ho ya undefined ho.

greet() guest use karti hai. greet("Asha") default ko nahi chalti. Rest extra arguments ka array hai aur aakhri hona chahiye.
:::

:::qa
Scope function ke andar kya chhupata hai?
---
Parameter aur andar ka let bahar nahi dikhte. Bahar ka const andar dikhta hai jab tak shadow na ho. Do calls ek dusre ke parameters nahi dekhte.

Bahar ki let ko andar se badalna function ko mushkil banata hai. Input parameter, output return. Global let kam rakho.
:::

:::qa
Arrow function this ko kaise treat karti hai?
---
Arrow apna this call se set nahi karti. Woh bahar wale function ka this rakhti hai. Isliye method jo this use kare arrow nahi hona chahiye.

obj.method() mein normal function ka this obj hota hai. Dot hataoge to this hat jata hai. greet ko this nahi chahiye, isliye arrow theek hai. new arrow pe error hai.
:::

:::qa
Pure function test mein kyun seedhi hai?
---
Same arguments, same return, koi outer let change nahi. area(4, 5) hamesha 20. Aap do calls compare kar sakte ho.

console.log side effect hai. Use caller pe rakho jab function doosri jagah chahiye. Ek function ek kaam kare.
:::

