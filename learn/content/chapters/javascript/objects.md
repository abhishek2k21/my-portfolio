---
title: Objects
slug: objects
section: javascript
code: js
description: "Object literal, dot aur bracket, method, aur this."
tags: [javascript, objects, this, methods]
---

## Introduction

Object fields ka group hai. Har field ka key aur value hota hai. order.id dot se padhta hai. order["id"] bracket se, jab key variable ho. Method ek function hai jo object ke andar rakha ho. cart.add(2) mein this cart hai, kyunki call dot se hui. Agar aap function ko dot se alag kar do, this cart nahi rehta. Yeh chapter wahi farak print karke dikhata hai.

const object ko reassign nahi karne deta, fields ko badalne deta hai. order.qty = 3 valid hai. Keys strings hoti hain. Number key bhi string ban jati hai. Missing key undefined deti hai, error nahi. Nested object ya array field ho sakta hai. List of objects map se price nikal sakti hai. Sample files Node mein chalti hain. Browser yahan nahi hai.

## 1. Literal

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy jaisa order id aur qty ko ek object mein rakh sakta hai. Yeh Swiggy ka private order nahi hai, sirf seekhne ka example hai.
en: An order like Swiggy can keep an id and a qty in one object. This is a teaching example, not a private order from Swiggy.
:::

:::steps
title: Literal
subtitle: Jaise Swiggy ek order dikhaye
nodes: Key | Value | Missing
captions: id | A1 | undefined
pill: ok | focus
step: 1. Key | id field ka naam hai. | focus: 0
step: 2. Value | A1 us field ki value hai. | focus: 1
step: 3. Missing | Jo key nahi hai woh undefined hai. | focus: 2
:::

### 1.1 Key aur value

:::steps
title: Key aur value
subtitle: Jaise Swiggy aur Key aur value
nodes: Key | Value | Missing
captions: id | A1 | undefined
pill: ok | focus
step: 1. Key | id field ka naam hai. | focus: 0
step: 2. Value | A1 us field ki value hai. | focus: 1
step: 3. Missing | Jo key nahi hai woh undefined hai. | focus: 2
:::

const order = { id: "A1", qty: 2 } literal hai. id aur qty keys hain. Quotes tab chahiye jab key mein space ya dash ho. { "pin code": "411001" } bracket se padha jata hai, dot se nahi, kyunki dot ek token maangta hai. Shorthand { id } tab hai jab variable ka naam key ho. Method shorthand add(count) {} function keyword hata deta hai. Sample method yahi shorthand use karti hai. Trailing comma allowed hai aur git diff saaf rakhta hai.

order.city missing hai, isliye undefined. if (order.city) falsy hai. City jaan boojh kar khali ho to null rakho, missing se alag. "in" operator key check karta hai, value nahi: "id" in order true hai, chahe value khali string ho. hasOwn se sirf isi object ki key, kahin aur se aayi key nahi. Woh farak baad mein aayega. Abhi Object.hasOwn(order, "id") true hai. Keys ka order string keys ke liye insertion order hai. Us order pe logic mat tikao. List chahiye to array rakho.

Dot aur bracket same field padhte hain. qty update ke baad 3 hai. id A1 rehta hai.

```js OrderFields.js run
// Dot and bracket read fields
const order = { id: "A1", qty: 2 };
console.log(order.id);
order.qty = 3;
const key = "id";
console.log(order[key]);
console.log(order.qty);
```

**Expected output**

```output
A1
A1
3
```

### 1.2 Bracket

:::steps
title: Bracket
subtitle: Jaise Swiggy aur Bracket
nodes: Dot | Bracket | Variable
captions: order.id | order[key] | id
pill: ok | focus
step: 1. Dot | Dot tab jab naam code mein likha ho. | focus: 0
step: 2. Bracket | Bracket tab jab key expression ho. | focus: 1
step: 3. Variable | key id ho to order[key] order.id hai. | focus: 2
:::

order.id aur order["id"] same field hain. Bracket tab zaroori hai jab key variable ho. const key = "id"; order[key] A1 deta hai. order.key alag field dhundhta hai jiska naam "key" hai, id nahi. Yeh common bug hai. Sample teesri line nahi, doosri line bracket se A1 print karti hai. Pehli line dot se A1 hai. qty baad mein 3 hai. Computed key literal mein bhi hai: { [key]: value }. Form ke name se object banate waqt bracket hi kaam aata hai.

Number key "2" string ban jati hai. order[2] aur order["2"] same hain. Isse array aur object mix ho jata hai. List ho to array rakho, fields hon to object. delete order.qty key hataata hai. Value undefined set karna key nahi hataata. "qty" in order true rehta hai agar value undefined ho aur key maujood ho. delete ke baad in false hai. Sample delete nahi karti. Assignment mein delete karke in check karo.

## 2. Method aur this

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy jaisa order id aur qty ko ek object mein rakh sakta hai. Yeh Swiggy ka private order nahi hai, sirf seekhne ka example hai.
en: An order like Swiggy can keep an id and a qty in one object. This is a teaching example, not a private order from Swiggy.
:::

:::steps
title: Method aur this
subtitle: Jaise Swiggy ek cart dikhaye
nodes: Object | Dot | this
captions: cart | add | same cart
pill: ok | focus
step: 1. Object | cart woh object hai jiske fields hain. | focus: 0
step: 2. Dot | cart.add(2) dot se method call hai. | focus: 1
step: 3. this | this us call mein cart hai. | focus: 2
:::

### 2.1 Dot call

:::steps
title: Dot call
subtitle: Jaise Swiggy aur Dot call
nodes: Object | Dot | this
captions: cart | add | same cart
pill: ok | focus
step: 1. Object | cart woh object hai jiske fields hain. | focus: 0
step: 2. Dot | cart.add(2) dot se method call hai. | focus: 1
step: 3. this | this us call mein cart hai. | focus: 2
:::

add(count) { this.items += count; return this.items; } method hai. cart.add(2) pehle items 0 mein 2 jodta hai aur 2 return karta hai. Doosri call 1 jod kar 3 deti hai. this.items likhna zaroori hai. Sirf items likhoge to woh parameter ya bahar ka naam dhundhega, field nahi. Sample 2 aur 3 print karti hai. Method shorthand arrow nahi hai. Arrow hota to this cart na hota. Functions chapter ne yahi kaha tha. Method ko normal function rakho.

const add = cart.add; add(1) mein dot nahi hai. this cart nahi rehta. Node mein woh error ya global pe ja sakta hai. Browser mein bhi alag. Isliye method ko nanga call mat karo. Agar callback chahiye, arrow se wrap karo: () => cart.add(1). Woh cart ko band karke rakhta hai, this ko nahi. Ya bind: cart.add.bind(cart). bind naya function deta hai jiska this lock hai. Shuruat mein seedha cart.add(1) likho. Sample wahi karti hai.

add method this se isi cart ka items badalta hai. Pehli call 2, doosri 3.

```js CartMethod.js run
// A method gets this from the object before the dot
const cart = {
  items: 0,
  add(count) {
    this.items += count;
    return this.items;
  },
};
console.log(cart.add(2));
console.log(cart.add(1));
```

**Expected output**

```output
2
3
```

### 2.2 this kho jata hai

:::steps
title: this kho jata hai
subtitle: Jaise Swiggy aur this kho jata hai
nodes: With dot | Without | Wrap
captions: safe | lost | arrow
pill: ok | focus
step: 1. With a dot | cart.add this ko cart banata hai. | focus: 0
step: 2. Without | Nangi call this ko hata deti hai. | focus: 1
step: 3. Wrap | Arrow wrapper cart ko pakde rehta hai. | focus: 2
:::

this call site se aata hai, definition se nahi. Wahi function do objects pe alag this de sakti hai agar dono se dot call ho. Isi liye this ko parameter ki tarah mat samjho. Parameter hamesha wahi rehta hai jo aap bhejo. this call ke style se badalta hai. Debugging mein pehli line yeh dekho: kya dot us object pe hai jiska field chahiye. Agar method ko setTimeout ya button ko dena ho, wrapper likho. DOM chapter button ko simulate karega. Abhi plain object hai.

Nested function ke andar this alag ho sakta hai agar woh normal function ho. Method ke andar const self = this purana pattern hai. Arrow inner function bahar wala this rakhti hai, isliye self ki zarurat kam hai. Inner arrow this ko method ke this pe lock karti hai. Yeh tab useful hai jab aap method ke andar ek chhota helper likho. Sample mein inner function nahi hai. Ek level kaafi hai. Jab this confuse kare, call ko cart.add(2) ke roop mein wapas likho.

## 3. Nesting

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy jaisa order id aur qty ko ek object mein rakh sakta hai. Yeh Swiggy ka private order nahi hai, sirf seekhne ka example hai.
en: An order like Swiggy can keep an id and a qty in one object. This is a teaching example, not a private order from Swiggy.
:::

:::steps
title: Nesting
subtitle: Jaise Swiggy ek order aur items dikhaye
nodes: Order | Items | Price
captions: object | array | map
pill: ok | focus
step: 1. Order | Order object hai. | focus: 0
step: 2. Items | items array hai. | focus: 1
step: 3. Price | map har item.price padhta hai. | focus: 2
:::

### 3.1 Object ke andar array

:::steps
title: Object ke andar array
subtitle: Jaise Swiggy aur Object ke andar array
nodes: Order | Items | Price
captions: object | array | map
pill: ok | focus
step: 1. Order | Order object hai. | focus: 0
step: 2. Items | items array hai. | focus: 1
step: 3. Price | map har item.price padhta hai. | focus: 2
:::

const order = { id: "A1", items: [{ name: "idli", price: 40 }, { name: "dosa", price: 80 }] }. order.items array hai. order.items[0].price 40 hai. map: order.items.map((item) => item.price) [40, 80] deta hai. Optional chaining item?.price missing item pe undefined deti hai, throw nahi. ?. aur ?? operators chapter se jude hain. ?. null ya undefined pe ruk jata hai. price 0 pe rukta nahi, kyunki 0 nullish nahi. Yahan bhi ?? aur ?. ka farak yaad rakho.

Deep copy JSON.parse(JSON.stringify(order)) sirf JSON-safe data pe chalega. Function, undefined, aur symbol gir jayenge. Shuruat mein mutate carefully karo ya slice se items ki nayi list banao. order.items = order.items.map(...) naya array assign karta hai, object wahi rehta hai. const order is assignment ko allow karta hai kyunki order naam nahi badla. Nested update ka bug shared reference hai. Do orders ek hi items array share na karen. Har order ko apna array do.

### 3.2 List of objects

:::steps
title: List of objects
subtitle: Jaise Swiggy aur List of objects
nodes: Array | find | Total
captions: many | one | sum
pill: ok | focus
step: 1. Many | Array kai orders rakhta hai. | focus: 0
step: 2. find | find pehla match deta hai. | focus: 1
step: 3. Total | reduce ya loop prices jodta hai. | focus: 2
:::

const orders = [{ id: "A1", qty: 2 }, { id: "B2", qty: 1 }]. find((row) => row.id === "B2") woh object deta hai, copy nahi. Aap us object ka qty badloge to array ke andar bhi badlega. Yeh kabhi useful hai, kabhi bug. Naya object chahiye to { ...row, qty: row.qty + 1 } spread se banao. Spread ek level ka hai. Array map se nayi list: orders.map((row) => row.id === "B2" ? { ...row, qty: row.qty + 1 } : row). Purane row objects jo match nahi karte wahi rehte hain.

Total: orders.reduce((sum, row) => sum + row.qty, 0). Shuruati 0 zaroori hai khali array pe, warna reduce throw karta hai. for...of bhi theek hai. Object ko array mat banao sirf isliye ki loop aasan hai. Object.keys(order) keys ki array deta hai. Object.values values. Object.entries pairs. Inse aap object pe loop kar sakte ho. Order of keys pe depend mat karo jab logic ho. Sample files entries use nahi karti. Dot aur method kaafi hain is chapter ka output.

## 4. Naam aur structure

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy jaisa order id aur qty ko ek object mein rakh sakta hai. Yeh Swiggy ka private order nahi hai, sirf seekhne ka example hai.
en: An order like Swiggy can keep an id and a qty in one object. This is a teaching example, not a private order from Swiggy.
:::

:::steps
title: Naam aur structure
subtitle: Jaise Swiggy ek saaf field dikhaye
nodes: Noun | One | Same
captions: id | job | everywhere
pill: ok | focus
step: 1. Noun | Field noun hai, jaise qty. | focus: 0
step: 2. One job | Ek field ek value. | focus: 1
step: 3. Same spelling | HTML name aur key same rakho jab form se aaye. | focus: 2
:::

### 4.1 Field ka naam

:::steps
title: Field ka naam
subtitle: Jaise Swiggy aur Field ka naam
nodes: Noun | One | Same
captions: id | job | everywhere
pill: ok | focus
step: 1. Noun | Field noun hai, jaise qty. | focus: 0
step: 2. One job | Ek field ek value. | focus: 1
step: 3. Same spelling | HTML name aur key same rakho jab form se aaye. | focus: 2
:::

id, qty, price jaise chhote nouns rakho. data, info, temp mat rakho. Woh kuch nahi kehte. Boolean field isPaid ya paid rakho, flag nahi. Method verb rakho: add, total, rename. Field aur method ka farak call se dikhta hai: order.id value hai, cart.add(1) kaam hai. Dono ko ek jaise naam mat do. Sample cart.items field hai aur add method hai. Padhne wala dot ke baad turant samajh jata hai. Yahi naming baad ke class chapter mein constructor ke fields banegi.

JSON.stringify(order) string banata hai jo network pe ja sake. Function fields gir jate hain. Date string ban jati hai. undefined fields hat jate hain. JSON.parse wapas object deta hai, methods ke bina. Isliye method ko data ke saath save mat karo. Data object alag, behavior method alag. Sample sirf data fields aur ek method rakhti hai, stringify nahi karti. Jab aap API bhejo, sirf data bhejo. Method server pe phir se likhi hoti hai, JSON mein nahi jati.

### 4.2 Chhota object

:::steps
title: Chhota object
subtitle: Jaise Swiggy aur Chhota object
nodes: Few fields | Method | Return
captions: id qty | add | number
pill: ok | focus
step: 1. Few fields | Do ya teen fields se shuru karo. | focus: 0
step: 2. Method | Ek method ek field badle. | focus: 1
step: 3. Return | Method naya number return kare. | focus: 2
:::

Bada object sab kuch rakh leta hai aur padha nahi jata. Order mein id, qty, aur items kaafi hain. Address alag object ho sakta hai: order.address.city. Ek level gehra theek hai. Teen level order.user.address.city mushkil ho jata hai. Optional chaining wahan crash bachati hai aur missing data chhupa bhi deti hai. Pehle structure saaf rakho. Sample cart mein sirf items aur add hain. Itna chhota object poora chapter samjha deta hai. Assignment mein ek aur field price add karo aur total method likho.

Objects chapter yahin tak hai. Aage DOM ek tree hai jise aap object ki tarah sochoge, lekin woh browser ka hai. Runnable files phir bhi plain objects rahengi. this wahi rahega: dot ke peeche wala object. Array of objects map aur find se chalega. Class baad mein isi method ko syntax degi. Abhi literal aur method kaafi hain. Sample outputs A1, A1, 3 aur 2, 3 hain. Pehli file teen lines, doosri do. Inhe predict karke chalao.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: An object is a group of keys and values. | Object keys aur values ka group hai.
line: Use brackets when the key is a variable. | Key variable ho to bracket.
line: const blocks the name, not the fields. | const naam rokta hai, fields nahi.
line: In a method call, this is the object before the dot. | Method call mein this dot se pehle wala object hai.
line: A naked call drops this. | Nangi call this gira deti hai.
line: find returns the same object, not a copy. | find wahi object deta hai, copy nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Literal.** const order = { id: "A1", qty: 2 } literal hai. id aur qty keys hain. Quotes tab chahiye jab key mein space ya dash ho. { "pin code": "411001" } bracket se padha jata hai, dot se nahi, kyunki dot ek token maangta hai. Shorthand { id } tab hai jab variable ka naam key ho. Method shorthand add(count) {} function keyword hata deta hai. Sample method yahi shorthand use karti hai. Trailing comma allowed hai aur git diff saaf rakhta hai.
- **2. Method aur this.** add(count) { this.items += count; return this.items; } method hai. cart.add(2) pehle items 0 mein 2 jodta hai aur 2 return karta hai. Doosri call 1 jod kar 3 deti hai. this.items likhna zaroori hai. Sirf items likhoge to woh parameter ya bahar ka naam dhundhega, field nahi. Sample 2 aur 3 print karti hai. Method shorthand arrow nahi hai. Arrow hota to this cart na hota. Functions chapter ne yahi kaha tha. Method ko normal function rakho.
- **3. Nesting.** const order = { id: "A1", items: [{ name: "idli", price: 40 }, { name: "dosa", price: 80 }] }. order.items array hai. order.items[0].price 40 hai. map: order.items.map((item) => item.price) [40, 80] deta hai. Optional chaining item?.price missing item pe undefined deti hai, throw nahi. ?. aur ?? operators chapter se jude hain. ?. null ya undefined pe ruk jata hai. price 0 pe rukta nahi, kyunki 0 nullish nahi. Yahan bhi ?? aur ?. ka farak yaad rakho.
- **4. Naam aur structure.** id, qty, price jaise chhote nouns rakho. data, info, temp mat rakho. Woh kuch nahi kehte. Boolean field isPaid ya paid rakho, flag nahi. Method verb rakho: add, total, rename. Field aur method ka farak call se dikhta hai: order.id value hai, cart.add(1) kaam hai. Dono ko ek jaise naam mat do. Sample cart.items field hai aur add method hai. Padhne wala dot ke baad turant samajh jata hai. Yahi naming baad ke class chapter mein constructor ke fields banegi.

## Practice Questions

1. order.id aur order["id"] same kyun hain?

:::answer
**Jawab:** Dono id field padhte hain. Bracket tab jab key variable ho.

1. order.key naam key dhundhta hai, id nahi.
2. Sample ki doosri line bracket se A1 hai.
3. Missing key undefined hai.

**Edges:** Space wali key dot se nahi padhi jati.
:::

2. const order fields ko badalne kyun deta hai?

:::answer
**Jawab:** const naam ko rokta hai. order.qty = 3 naam nahi badalta.

1. order = {} error hai.
2. delete key hataata hai.
3. undefined set karna key nahi hataata.

**Edges:** in operator key check karta hai, value nahi.
:::

3. cart.add(2) mein this kya hai?

:::answer
**Jawab:** cart, kyunki call dot se hui.

1. this.items field hai.
2. Pehli call 2 return karti hai.
3. Doosri call 3.

**Edges:** Nangi call this ko cart nahi chhodti.
:::

4. Method arrow kyun nahi?

:::answer
**Jawab:** Arrow this call se nahi leti. Method ko normal function chahiye.

1. Shorthand add(count) {} normal function hai.
2. Wrapper () => cart.add(1) cart ko pakadta hai.
3. bind this lock karta hai.

**Edges:** Inner arrow method ke this ko rakhti hai.
:::

5. find object ki copy kyun nahi deta?

:::answer
**Jawab:** Woh wahi object return karta hai jo array mein hai. qty badloge to array ke andar bhi badlega.

1. Naya object spread se banao.
2. map nayi list bana sakti hai.
3. Do orders ko ek items array mat do.

**Edges:** JSON deep copy functions gira deti hai.
:::

6. ?. price 0 pe kyun nahi rukta?

:::answer
**Jawab:** 0 nullish nahi hai. ?. sirf null aur undefined pe rukta hai.

1. item?.price missing pe undefined hai.
2. ?? bhi 0 ko replace nahi karta.
3. || 0 ko replace kar deta hai.

**Edges:** Teen level ki chain missing data chhupa sakti hai.
:::

## Assignment

OrderFields.js chalao aur A1, A1, 3 match karo. Phir order.key aur order[key] ka farak print karo jab key id ho. CartMethod.js chalao aur 2, 3 match karo. add ko const add = cart.add karke nanga call karo aur error ya galat this note karo. Wrapper () => cart.add(1) se sahi call dikhao. Ek orders array banao, find se B2 nikalo, spread se qty badlao, aur purane object ka qty same dikhao. Note mein likho ki this dot se aata hai.

## Q&A

:::qa
Dot aur bracket kab alag hain?
---
Jab key code mein likha ho, dot theek hai. Jab key variable ho, space ho, ya number ho, bracket chahiye. order.key field key dhundhta hai, variable key nahi.

Sample pehli line dot se A1 hai aur doosri bracket se A1. qty update 3 hai. Missing key undefined deti hai, throw nahi.
:::

:::qa
this method call mein kaun set karta hai?
---
Call site. cart.add(2) this ko cart banata hai. Definition nahi. Nangi call this ko hata deti hai. Isliye this parameter nahi hai.

Arrow method this nahi leti. Normal shorthand lo. Callback ke liye () => cart.add(1) ya bind. Sample seedha cart.add karti hai.
:::

:::qa
const object ko freeze kyun nahi karta?
---
const binding ko rokta hai. Fields badal sakte hain. order = {} error hai. order.qty = 3 valid hai. delete key hataata hai. undefined set karna key nahi hataata.

Shared reference do naam ko ek array dikhati hai. Naya object spread se banao jab purana safe rakhna ho. JSON copy methods gira deti hai.
:::

:::qa
Optional chaining 0 ko kaise treat karti hai?
---
?. null aur undefined pe rukti hai. 0 pe nahi, kyunki 0 nullish nahi. ??. || 0 ko replace kar deta hai. Amount pe || mat lagao.

item?.price missing item pe undefined hai aur throw nahi karti. Lambi chain missing data chhupa sakti hai. Pehle structure saaf rakho.
:::

:::qa
find copy kyun nahi hai?
---
find wahi object deta hai jo array ke andar hai. Field badloge to list ke andar bhi badlega. Naya object { ...row, qty: row.qty + 1 } hai.

map nayi list bana kar sirf matched row ko naya object de sakti hai. Do orders ko ek items array share nahi karni chahiye.
:::

:::qa
JSON methods ko kyun nahi le jata?
---
stringify functions, undefined, aur symbol gira deta hai. parse data object deta hai, methods nahi. Behavior server pe alag likha jata hai.

Data aur method ko ek blob mat banao. Sample data fields aur ek method rakhti hai, stringify nahi karti. API pe sirf data bhejo.
:::

