---
title: Prototypes
slug: prototypes
section: javascript
code: js
description: "Prototype link, Object.create, lookup, aur own property."
tags: [javascript, prototype, object-create, hasOwn]
---

## Introduction

Har object ke paas ek andar ka link hota hai, prototype. Jab aap koi key padhte ho aur woh object pe nahi hoti, JavaScript us link pe ja kar dhoondhti hai. Object.create(parent) naya object banata hai jiska prototype parent hai. child.name apni key hai. child.city parent se aati hai. Object.hasOwn batata hai ki key isi object pe hai ya nahi. Sample false aur true print karti hai.

Apni property usi naam ko prototype pe chhupa deti hai. child.plan = "pro" ke baad read pro deta hai, parent.plan free rehta hai. Assignment se parent nahi badalta. Yeh class se pehle ka mechanism hai. class baad mein methods ko prototype pe rakhegi. Abhi Object.create aur hasOwn kaafi hain. Files Node mein chalti hain aur output fixed hai.

## 1. Link

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon jaisa account plan parent object se free le sakta hai aur child pe pro likh kar chhupa sakta hai. Yeh Amazon ka private object nahi hai, sirf seekhne ka example hai.
en: An account like Amazon can take a free plan from a parent object and hide it by writing pro on the child. This is a teaching example, not a private object from Amazon.
:::

:::steps
title: Link
subtitle: Jaise Amazon ek city dikhaye
nodes: parent | create | child
captions: city | link | name
pill: ok | focus
step: 1. Parent | parent ke paas city hai. | focus: 0
step: 2. Create | Object.create link lagata hai. | focus: 1
step: 3. Child | child apna name rakhta hai. | focus: 2
:::

### 1.1 Object.create

:::steps
title: Object.create
subtitle: Jaise Amazon aur Object.create
nodes: parent | create | child
captions: city | link | name
pill: ok | focus
step: 1. Parent | parent ke paas city hai. | focus: 0
step: 2. Create | Object.create link lagata hai. | focus: 1
step: 3. Child | child apna name rakhta hai. | focus: 2
:::

Object.create(parent) empty object nahi deta jo kahin se juda na ho. Woh object deta hai jiska prototype parent hai. {} ka prototype Object.prototype hota hai, jahan toString jaise methods hain. Object.create(null) ka koi prototype nahi hota. Woh dictionary ke liye safe hai, kyunki koi inherited key nahi aati. Sample parent { city: "Pune" } hai. child usse banta hai. child.name = "Asha" own key hai. Reads: Asha, phir Pune. Pune child pe stored nahi.

Object.getPrototypeOf(child) === parent true hai. __proto__ purana likhne ka tareeka hai. Nayi code mein getPrototypeOf aur Object.create rakho. Link ek hi object ki taraf hota hai, list nahi. Chain tab banti hai jab parent ka bhi prototype ho. Lookup tab tak chalti hai jab tak null na mile. Sample ki chain chhoti hai: child, parent, phir Object.prototype, phir null. city parent pe mil jati hai, aage nahi jana padta.

child ke paas city nahi hai, isliye lookup parent tak jati hai. hasOwn city pe false hai aur name pe true.

```js Lookup.js run
// Lookup walks to the prototype when the key is missing
const parent = { city: "Pune" };
const child = Object.create(parent);
child.name = "Asha";
console.log(child.name);
console.log(child.city);
console.log(Object.hasOwn(child, "city"));
console.log(Object.hasOwn(child, "name"));
```

**Expected output**

```output
Asha
Pune
false
true
```

### 1.2 hasOwn

:::steps
title: hasOwn
subtitle: Jaise Amazon aur hasOwn
nodes: Read | hasOwn | in
captions: walks | own only | chain
pill: ok | focus
step: 1. Read | child.city walk karke Pune deti hai. | focus: 0
step: 2. hasOwn | hasOwn city pe false hai. | focus: 1
step: 3. in | in operator chain dekhta hai. | focus: 2
:::

Object.hasOwn(child, "city") false hai, chahe child.city Pune de. Read aur ownership alag hain. Object.hasOwn(child, "name") true hai. Purana child.hasOwnProperty("name") bhi chalega, lekin agar kisi ne hasOwnProperty key rakh di ho to woh toot sakta hai. Object.hasOwn safe hai. in operator chain dekhta hai: "city" in child true hai. Sample hasOwn ki do lines false aur true hain. in sample mein nahi hai. Assignment mein dono print karo.

for...in inherited keys bhi la sakta hai. Object.keys sirf own enumerable keys deta hai. city child.keys mein nahi aayegi. name aayegi. Isliye copy karte waqt Object.keys use karo, for...in nahi, jab aap sirf apni fields chahte ho. Sample keys print nahi karti. Aap Object.keys(child) se ["name"] dekh sakte ho. Parent ki keys alag hain. Dono objects ki identity alag hai. child === parent false hai.

## 2. Shadow

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon jaisa account plan parent object se free le sakta hai aur child pe pro likh kar chhupa sakta hai. Yeh Amazon ka private object nahi hai, sirf seekhne ka example hai.
en: An account like Amazon can take a free plan from a parent object and hide it by writing pro on the child. This is a teaching example, not a private object from Amazon.
:::

:::steps
title: Shadow
subtitle: Jaise Amazon ek plan dikhaye
nodes: Read free | Assign | Parent
captions: from parent | pro | still free
pill: ok | focus
step: 1. Read free | Pehle plan parent se aata hai. | focus: 0
step: 2. Assign | child.plan = pro own key banati hai. | focus: 1
step: 3. Parent stays | parent.plan free rehta hai. | focus: 2
:::

### 2.1 Own property jeetti hai

:::steps
title: Own property jeetti hai
subtitle: Jaise Amazon aur Own property jeetti hai
nodes: Read free | Assign | Parent
captions: from parent | pro | still free
pill: ok | focus
step: 1. Read free | Pehle plan parent se aata hai. | focus: 0
step: 2. Assign | child.plan = pro own key banati hai. | focus: 1
step: 3. Parent stays | parent.plan free rehta hai. | focus: 2
:::

Jab key missing ho, assignment own key bana deti hai. Woh prototype ko update nahi karti. Shadow.js pehle free print karti hai, phir pro, phir parent ka free. Teen lines yaad rakho. Agar aap parent.plan = "pro" karo, to saare children jinpe own plan nahi, pro dikhayenge. Jinke paas own plan hai, woh nahi badlenge. Shared prototype isliye methods ke liye achha hai aur per-user data ke liye kharab. Data child pe rakho. Method prototype pe.

delete child.plan own key hata deta hai aur agla read phir parent se aata hai. delete parent.plan children ka inherited read bhi hata deta hai. delete carefully. Read-only property prototype pe ho to assignment fail ho sakti hai strict mode mein. Sample mein sab writable hai. Getter baad ka topic hai. Abhi data properties. Shadow ka matlab chhupana hai, mitana nahi. Parent ki value tab tak hai jab tak use koi delete na kare.

Pehle plan parent se aata hai. child.plan = pro ke baad child apni value dikhata hai. parent.plan free rehta hai.

```js Shadow.js run
// An own property hides the same name on the prototype
const parent = { plan: "free" };
const child = Object.create(parent);
console.log(child.plan);
child.plan = "pro";
console.log(child.plan);
console.log(parent.plan);
```

**Expected output**

```output
free
pro
free
```

### 2.2 Method share

:::steps
title: Method share
subtitle: Jaise Amazon aur Method share
nodes: One function | Many | this
captions: on parent | children | the child
pill: ok | focus
step: 1. One function | Method parent pe ek baar rakho. | focus: 0
step: 2. Many | Kai children usi function ko dhoondhte hain. | focus: 1
step: 3. this | Call child.method() mein this child hai. | focus: 2
:::

parent.total = function () { return this.qty * this.price; } ek function hai. child.total() lookup se function milti hai, lekin this child hai, kyunki dot child pe thi. Yahi objects chapter ka this hai, ab prototype ke saath. Har child apni copy of function nahi rakhta. Memory ek function ki hai. Data qty aur price child pe hon to total sahi number deta hai. Agar qty parent pe ho aur child pe na ho, total parent ki qty use karega. Data ko child pe rakho taaki share na ho.

Arrow function prototype pe method mat banao. Arrow this call se nahi leti. Normal function lo. class baad mein yahi normal method prototype pe rakhegi. Aap class ke bina bhi yahi pattern likh sakte ho. Sample Shadow method nahi dikhati, sirf data shadow. Assignment mein total parent pe rakho, do children alag qty do, aur do alag totals print karo. parent.total ek hi function rehni chahiye. child.total === parent.total true hoga jab tak child pe own total na ho.

## 3. Function.prototype

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon jaisa account plan parent object se free le sakta hai aur child pe pro likh kar chhupa sakta hai. Yeh Amazon ka private object nahi hai, sirf seekhne ka example hai.
en: An account like Amazon can take a free plan from a parent object and hide it by writing pro on the child. This is a teaching example, not a private object from Amazon.
:::

:::steps
title: Function.prototype
subtitle: Jaise Amazon ek constructor dikhaye
nodes: function | prototype | new
captions: Cart | object | instance
pill: ok | focus
step: 1. Function | function Cart ek function hai. | focus: 0
step: 2. prototype | Cart.prototype ek object hai. | focus: 1
step: 3. new | new Cart us object ko link karta hai. | focus: 2
:::

### 3.1 new aur prototype property

:::steps
title: new aur prototype property
subtitle: Jaise Amazon aur new aur prototype property
nodes: function | prototype | new
captions: Cart | object | instance
pill: ok | focus
step: 1. Function | function Cart ek function hai. | focus: 0
step: 2. prototype | Cart.prototype ek object hai. | focus: 1
step: 3. new | new Cart us object ko link karta hai. | focus: 2
:::

Function ka prototype property aur object ka internal prototype alag naam hain. Cart.prototype woh object hai jo new Cart() ke instance ka internal prototype banega. Aap Cart.prototype.total = function () {} likhte ho. Instance pe total own nahi hota. Lookup Cart.prototype pe jati hai. new pehle naya object banata hai, this uspe set karta hai, aur agar constructor object return na kare to woh naya object return hota hai. class yahi steps chhupati hai. Sample is chapter mein new use nahi karti. Object.create seedha hai.

Agar aap Cart.prototype = { total() {} } se poora object replace kar do, purane instances purane object se jude rehte hain. Naye instances naye se. Isliye methods add karo, prototype object replace mat karo, jab tak aap jaan na lo. constructor property default mein Cart.prototype.constructor === Cart hota hai. Ise overwrite kar doge to instanceof confuse ho sakta hai. Sample is property ko nahi chhedti. Class chapter extends ke saath chain banayegi.

### 3.2 instanceof

:::steps
title: instanceof
subtitle: Jaise Amazon aur instanceof
nodes: Chain | Yes | Object.create
captions: walk | match | not a class
pill: ok | focus
step: 1. Chain | instanceof prototype chain dekhta hai. | focus: 0
step: 2. Yes | Link mile to true. | focus: 1
step: 3. Object.create | Object.create class nahi banata. | focus: 2
:::

value instanceof Cart true hai jab value ki chain mein Cart.prototype mile. Yeh type ka naam nahi, link hai. Aapka object dusri file se aaya ho aur chain na ho, to false hoga chahe fields same hon. Object.create(parent) instanceof se class check nahi hai. Sample class use nahi karti. hasOwn aur read kaafi hain. instanceof tab useful hai jab new ya class se objects bante hon. Null pe instanceof false hota hai, throw nahi. Pehle value check karo.

Prototype chain lambi mat banao. Teen links ke baad lookup mushkil ho jati hai padhne mein. Child, parent, Object.prototype kaafi hai. Methods ek level pe rakho. Data child pe. Yeh design class ke extends se pehle samajh lo. Agle chapter mein class Cart extends Rider jaisa code isi chain ko likhega, bina Object.create dikhaye. Aap phir bhi jaanoge ki method own nahi, shared hai. Sample outputs: Asha, Pune, false, true aur free, pro, free.

## 4. Galat expectation

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon jaisa account plan parent object se free le sakta hai aur child pe pro likh kar chhupa sakta hai. Yeh Amazon ka private object nahi hai, sirf seekhne ka example hai.
en: An account like Amazon can take a free plan from a parent object and hide it by writing pro on the child. This is a teaching example, not a private object from Amazon.
:::

:::steps
title: Galat expectation
subtitle: Jaise Amazon ek shared plan dikhaye
nodes: Shared | Own | Check
captions: follows | hides | hasOwn
pill: ok | focus
step: 1. Shared | Bina own key ke child parent ko follow karta hai. | focus: 0
step: 2. Own | Own key follow karna band karti hai. | focus: 1
step: 3. Check | hasOwn se pata karo. | focus: 2
:::

### 4.1 Parent badlega to bachche

:::steps
title: Parent badlega to bachche
subtitle: Jaise Amazon aur Parent badlega to bachche
nodes: Shared | Own | Check
captions: follows | hides | hasOwn
pill: ok | focus
step: 1. Shared | Bina own key ke child parent ko follow karta hai. | focus: 0
step: 2. Own | Own key follow karna band karti hai. | focus: 1
step: 3. Check | hasOwn se pata karo. | focus: 2
:::

Log sochte hain Object.create ne city copy kar di. Nahi. Woh link hai. parent.city = "Mumbai" ke baad child.city Mumbai ho jayegi jab tak child.city assign na hui ho. Yeh live lookup hai, snapshot nahi. Closure array ko bhi snapshot nahi maanti thi. Yahan bhi reference hai. Copy chahiye ho to { ...parent } spread own keys copy karta hai, prototype link nahi. Spread ke baad parent.city badalne se child nahi badlega. Sample link dikhati hai, spread nahi.

Array ka prototype Array.prototype hai, isliye map aur push sab arrays pe milte hain. Woh own methods nahi. Object.prototype methods objects pe milte hain. Agar aap Object.prototype.foo = 1 kar do, har object foo dikhayega. Yeh global pollution hai. Mat karo. Sample parent alag object hai, Object.prototype nahi. Aapka experiment usi parent tak rehta hai. Built-in prototype ko homework mein mat chhedo.

### 4.2 Read aur write alag hain

:::steps
title: Read aur write alag hain
subtitle: Jaise Amazon aur Read aur write alag hain
nodes: Read | Write | Delete
captions: walks | own key | unhide
pill: ok | focus
step: 1. Read | Read chain chalati hai. | focus: 0
step: 2. Write | Write own key banati hai. | focus: 1
step: 3. Delete | Delete own key hata kar chain wapas laati hai. | focus: 2
:::

Yeh teen rules poora chapter hain. Read missing key pe upar jati hai. Write missing key pe own key banati hai, parent ko nahi chhedti. Delete own key hataati hai, parent ki key nahi, jab tak aap parent pe delete na karo. Shadow.js teeno ka pehla hissa dikhati hai: read free, write pro, parent free. Delete assignment mein karo aur phir se free dikhao. hasOwn beech mein false, phir true, phir false hoga. Yeh teen prints concept ko lock karte hain.

Prototype closure nahi hai. Closure function ke variable ki binding hai. Prototype object ka link hai. Dono share kar sakte hain aur dono snapshot nahi hain. Interview mein alag define karo. Is chapter ka output Asha Pune false true aur free pro free hai. Agle chapter class inhi rules ko syntax degi. Jab aap class method likho, yaad rakho woh prototype pe ek baar hai aur this instance hai. Woh agla page hai.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A missing key is looked up on the prototype. | Missing key prototype pe dhoondhi jati hai.
line: Object.create sets that link. | Object.create woh link lagata hai.
line: hasOwn is false when the key is only on the parent. | hasOwn false hai jab key sirf parent pe ho.
line: Assignment creates an own key and does not change the parent. | Assignment own key banati hai, parent nahi badalti.
line: A shared method still uses this from the dot. | Shared method bhi this dot se leti hai.
line: A prototype is a link, not a closure. | Prototype link hai, closure nahi.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. Link.** Object.create(parent) empty object nahi deta jo kahin se juda na ho. Woh object deta hai jiska prototype parent hai. {} ka prototype Object.prototype hota hai, jahan toString jaise methods hain. Object.create(null) ka koi prototype nahi hota. Woh dictionary ke liye safe hai, kyunki koi inherited key nahi aati. Sample parent { city: "Pune" } hai. child usse banta hai. child.name = "Asha" own key hai. Reads: Asha, phir Pune. Pune child pe stored nahi.
- **2. Shadow.** Jab key missing ho, assignment own key bana deti hai. Woh prototype ko update nahi karti. Shadow.js pehle free print karti hai, phir pro, phir parent ka free. Teen lines yaad rakho. Agar aap parent.plan = "pro" karo, to saare children jinpe own plan nahi, pro dikhayenge. Jinke paas own plan hai, woh nahi badlenge. Shared prototype isliye methods ke liye achha hai aur per-user data ke liye kharab. Data child pe rakho. Method prototype pe.
- **3. Function.prototype.** Function ka prototype property aur object ka internal prototype alag naam hain. Cart.prototype woh object hai jo new Cart() ke instance ka internal prototype banega. Aap Cart.prototype.total = function () {} likhte ho. Instance pe total own nahi hota. Lookup Cart.prototype pe jati hai. new pehle naya object banata hai, this uspe set karta hai, aur agar constructor object return na kare to woh naya object return hota hai. class yahi steps chhupati hai. Sample is chapter mein new use nahi karti. Object.create seedha hai.
- **4. Galat expectation.** Log sochte hain Object.create ne city copy kar di. Nahi. Woh link hai. parent.city = "Mumbai" ke baad child.city Mumbai ho jayegi jab tak child.city assign na hui ho. Yeh live lookup hai, snapshot nahi. Closure array ko bhi snapshot nahi maanti thi. Yahan bhi reference hai. Copy chahiye ho to { ...parent } spread own keys copy karta hai, prototype link nahi. Spread ke baad parent.city badalne se child nahi badlega. Sample link dikhati hai, spread nahi.

## Practice Questions

1. child.city Pune kyun hai jab key child pe nahi?

:::answer
**Jawab:** Lookup prototype pe jati hai. parent.city Pune hai.

1. Object.create link lagata hai.
2. hasOwn city pe false hai.
3. name own hai, hasOwn true.

**Edges:** Object.create(null) pe koi inherited key nahi.
:::

2. child.plan = pro parent ko kyun nahi badalta?

:::answer
**Jawab:** Assignment own key banati hai. parent.plan free rehta hai.

1. Pehli read free hai.
2. Doosri read pro hai.
3. Teesri line parent ka free hai.

**Edges:** delete own key hata kar parent wapas laata hai.
:::

3. hasOwn aur in mein farak kya hai?

:::answer
**Jawab:** hasOwn sirf own key. in poori chain.

1. child.city read hoti hai phir bhi hasOwn false.
2. Object.hasOwn hasOwnProperty se safer hai.
3. Object.keys own keys deti hai.

**Edges:** for...in inherited keys la sakta hai.
:::

4. Method prototype pe this kaun hai?

:::answer
**Jawab:** Dot jis object pe hai, this wahi hai. Function parent pe ho tab bhi.

1. Ek function kai children share karte hain.
2. Data child pe rakho.
3. Arrow method mat banao.

**Edges:** Own method shadow kar de to shared wala chhup jata hai.
:::

5. Cart.prototype aur internal prototype alag kaise hain?

:::answer
**Jawab:** Cart.prototype woh object hai jo new instance ka internal prototype banega.

1. new naya object banata hai aur link lagata hai.
2. class yeh steps chhupati hai.
3. Prototype object replace mat karo.

**Edges:** constructor overwrite instanceof ko confuse kar sakta hai.
:::

6. Spread prototype link kyun copy nahi karta?

:::answer
**Jawab:** Spread own keys copy karta hai. Link Object.create se lagta hai.

1. parent.city badalne se linked child badalta hai.
2. Spread ke baad nahi badalta.
3. Yeh snapshot nahi, live lookup hai.

**Edges:** Object.prototype ko mat badlo.
:::

## Assignment

Lookup.js chalao aur Asha, Pune, false, true match karo. "city" in child aur Object.hasOwn dono print karo. Shadow.js chalao aur free, pro, free match karo. delete child.plan ke baad phir free dikhao aur hasOwn false dikhao. parent.city badal kar dikhao ki bina own key ke child follow karta hai. Phir spread se copy banao aur dikhao ki ab parent badalne se copy nahi badalti. Note mein teen rules likho: read walks, write owns, delete unhides.

## Q&A

:::qa
Prototype link kya karti hai?
---
Jab key object pe nahi hoti, JavaScript prototype pe dhoondhti hai, phir uske prototype pe, jab tak null na mile. Object.create(parent) yahi link lagata hai.

child.city Pune ho sakti hai jab city parent pe ho. hasOwn phir bhi false hai. Read aur ownership alag hain. Sample Asha, Pune, false, true print karti hai.
:::

:::qa
Assignment prototype ko update kyun nahi karti?
---
Missing key pe write own property bana deti hai. child.plan = pro parent.plan ko free chhodta hai. Shadow ka matlab chhupana hai.

delete own key hata kar agla read parent se laata hai. parent.plan badloge to sirf woh children badlenge jinpe own plan nahi.
:::

:::qa
hasOwn, in, aur Object.keys alag kya dekhte hain?
---
hasOwn sirf own key. in poori chain. Object.keys own enumerable keys ki array. for...in inherited keys bhi la sakta hai.

hasOwnProperty overwrite ho sakta hai. Object.hasOwn safer hai. city child ki keys mein nahi aati. name aati hai.
:::

:::qa
Method prototype pe share hone ke baad this kaun hai?
---
this dot wale object pe hota hai, function jahan store hai wahan nahi. child.total() mein this child hai chahe total parent pe ho.

Data child pe rakho warna sab children parent ki qty share karenge. Arrow ko method mat banao. Normal function rakho.
:::

:::qa
new Cart.prototype se kaise judta hai?
---
new naya object banata hai aur uska internal prototype Cart.prototype set karta hai. Methods wahan likhe jate hain. Instance pe woh own nahi hote.

Poora prototype object replace mat karo, purane instances purane se jude rehte hain. class yeh steps chhupa kar agle chapter mein aayegi.
:::

:::qa
Prototype closure se alag kyun hai?
---
Closure function ki variable binding hai. Prototype object ka link hai. Dono snapshot nahi hain. Ek variable pakadta hai, doosra missing key dhoondhta hai.

Spread own keys copy karta hai, link nahi. Object.prototype ko pollute mat karo. Sample alag parent use karti hai.
:::

