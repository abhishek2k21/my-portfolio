---
title: Classes
slug: classes
section: javascript
code: js
description: "class, constructor, methods, aur extends."
tags: [javascript, class, extends, super]
---

## Introduction

class ek syntax hai jo prototype wale pattern ko chhota likhti hai. constructor naye object pe fields set karta hai. Method class body mein likhte ho, aur woh Cart.prototype pe ek baar rehta hai. new Cart("Asha") instance banata hai. this us instance pe hota hai. Sample owner Asha print karti hai, phir add se 2 aur 3. Yeh objects aur prototypes ka agla kadam hai, naya magic nahi.

extends subclass ko parent se jodta hai. Captain extends Rider ka matlab Captain.prototype ki chain Rider.prototype se milti hai. super(name) parent constructor chalata hai. super.label() parent method. Bina super() ke this use karna error hai. Sample Ravi / bike print karti hai. Class declaration let ki tarah pehle use nahi ho sakti. Function declaration jaisa hoist nahi hota.

## 1. constructor

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra jaisa bag class se owner aur item count rakh sakta hai. Yeh Myntra ka private cart class nahi hai, sirf seekhne ka example hai.
en: A bag like Myntra can keep an owner and an item count with a class. This is a teaching example, not a private cart class from Myntra.
:::

:::steps
title: constructor
subtitle: Jaise Myntra ek cart dikhaye
nodes: new | this | return
captions: object | fields | instance
pill: ok | focus
step: 1. new | new naya object banata hai. | focus: 0
step: 2. this | constructor this pe fields likhta hai. | focus: 1
step: 3. return | Default return wahi naya object hai. | focus: 2
:::

### 1.1 new kya karta hai

:::steps
title: new kya karta hai
subtitle: Jaise Myntra aur new kya karta hai
nodes: new | this | return
captions: object | fields | instance
pill: ok | focus
step: 1. new | new naya object banata hai. | focus: 0
step: 2. this | constructor this pe fields likhta hai. | focus: 1
step: 3. return | Default return wahi naya object hai. | focus: 2
:::

class Cart { constructor(owner) { this.owner = owner; this.count = 0; } } new ke andar chalti hai. Agar aap Cart("Asha") bina new ke chalao, this instance nahi banta aur error aa sakta hai. hamesha new likho. constructor kuch return na kare to instance return hota hai. Agar aap object return kar do, wahi bahar aata hai aur this wala instance kho sakta hai. Aisa mat karo. Sample constructor sirf fields set karta hai. Output ki pehli line Asha hai.

Fields yahan own properties hain. count prototype pe nahi. Har cart ka apna count hota hai. Method add prototype pe hai, isliye cart.add === Cart.prototype.add true hai. Do carts do add functions nahi rakhte. Sample ek cart dikhati hai. Assignment mein do carts banao aur ek ka count badalne se doosra 0 dikhao. Yeh prototype chapter ka data-on-child rule hai, class syntax ke saath.

constructor owner aur count set karta hai. add do baar chalne pe 2 phir 3 return karta hai.

```js CartClass.js run
// A class constructor sets fields on the new object
class Cart {
  constructor(owner) {
    this.owner = owner;
    this.count = 0;
  }
  add(n) {
    this.count += n;
    return this.count;
  }
}
const cart = new Cart("Asha");
console.log(cart.owner);
console.log(cart.add(2));
console.log(cart.add(1));
```

**Expected output**

```output
Asha
2
3
```

### 1.2 Method

:::steps
title: Method
subtitle: Jaise Myntra aur Method
nodes: prototype | this | return
captions: once | instance | number
pill: ok | focus
step: 1. On the prototype | add ek baar prototype pe hai. | focus: 0
step: 2. this | cart.add mein this cart hai. | focus: 1
step: 3. Return | add naya count return karti hai. | focus: 2
:::

add(n) { this.count += n; return this.count; } class method hai. Yeh arrow nahi hai. Arrow this instance se nahi leti. Class field arrow, jaise add = (n) => ..., har instance pe naya function banati hai aur this lexical rakhti hai. Woh kabhi useful hai, lekin shuruat mein prototype method rakho. Sample wahi rakhti hai. Pehli add(2) 2 deti hai. Doosri add(1) 3. count badhta rehta hai kyunki this.count wahi own field hai.

Private fields #count syntax baad ki hai. Shuruat mein naam se private mat samjho. _count convention hai, bachaav nahi. Bahar se cart.count = 99 ho sakta hai. Closure se private count class se pehle bhi tha. Class convenience hai, hard wall nahi, jab tak # na ho. Sample public fields rakhti hai taaki print seedha ho. Interview mein bolo: method shared hai, field own hai, private # alag syntax hai.

## 2. extends

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra jaisa bag class se owner aur item count rakh sakta hai. Yeh Myntra ka private cart class nahi hai, sirf seekhne ka example hai.
en: A bag like Myntra can keep an owner and an item count with a class. This is a teaching example, not a private cart class from Myntra.
:::

:::steps
title: extends
subtitle: Jaise Myntra ek captain dikhaye
nodes: extends | super | this
captions: link | parent | then fields
pill: ok | focus
step: 1. extends | extends prototype chain jodta hai. | focus: 0
step: 2. super | super parent constructor chalata hai. | focus: 1
step: 3. this after | this super ke baad likho. | focus: 2
:::

### 2.1 super constructor

:::steps
title: super constructor
subtitle: Jaise Myntra aur super constructor
nodes: extends | super | this
captions: link | parent | then fields
pill: ok | focus
step: 1. extends | extends prototype chain jodta hai. | focus: 0
step: 2. super | super parent constructor chalata hai. | focus: 1
step: 3. this after | this super ke baad likho. | focus: 2
:::

class Captain extends Rider { constructor(name, vehicle) { super(name); this.vehicle = vehicle; } }. super(name) Rider constructor chalata hai, jo this.name set karta hai. Usse pehle this.vehicle likhna error hai. JavaScript derived constructor mein this tab tak ready nahi karta. Sample vehicle bike hai aur name Ravi. label() super.label() + " / " + this.vehicle return karti hai. Parent label sirf name deti hai. Child use extend karti hai. Output Ravi / bike hai.

Agar child constructor likho hi nahi, default constructor super(...args) jaisa hota hai. Jaise hi aap apna constructor likhte ho, super aapki zimmedari hai. Parent ke fields child pe own ho jayenge kyunki parent ne this pe assign kiya. name Ravi ka own field hai, Rider.prototype pe nahi. Method label Rider.prototype pe hai aur Captain.prototype.label use shadow karti hai. super.label parent wali ko pakadti hai, this phir bhi captain rehta hai.

### 2.2 super.method

:::steps
title: super.method
subtitle: Jaise Myntra aur super.method
nodes: Shadow | super | this
captions: child method | parent method | same instance
pill: ok | focus
step: 1. Shadow | Child method parent method ko chhupati hai. | focus: 0
step: 2. super | super.label parent body chalati hai. | focus: 1
step: 3. this | this captain hi rehta hai. | focus: 2
:::

super.label() lookup ko parent prototype se shuru karta hai, child se nahi, isliye recursion nahi hoti. this captain rehta hai, isliye parent body this.name padhe to Ravi milta hai, Rider ka koi alag object nahi. Yeh alag hai Object.create wale parent data se. Inheritance of methods hai, copy of data nahi. Sample ek string jodti hai. Agar aap label ko phir se child mein na likho, captain.label() seedha parent wali chalegi aur sirf Ravi degi. Override tab likho jab aap extra chahte ho.

instanceof Captain aur instanceof Rider dono true hain, kyunki chain mein dono prototypes hain. Rider ka instance instanceof Captain false hai. Yeh prototypes chapter ka instanceof hai. Sample ise print nahi karti. Aap assignment mein print kar sakte ho. Multiple inheritance JavaScript mein nahi hai. Ek extends. Doosra behavior composition se, object andar rakh kar. Class sab kuch ke liye nahi. Chhota data object literal se theek hai.

extends parent methods share karta hai. super constructor aur super.label parent ko call karte hain.

```js Extend.js run
// extends shares methods and super calls the parent constructor
class Rider {
  constructor(name) {
    this.name = name;
  }
  label() {
    return this.name;
  }
}
class Captain extends Rider {
  constructor(name, vehicle) {
    super(name);
    this.vehicle = vehicle;
  }
  label() {
    return super.label() + " / " + this.vehicle;
  }
}
const captain = new Captain("Ravi", "bike");
console.log(captain.label());
```

**Expected output**

```output
Ravi / bike
```

## 3. Kab class

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra jaisa bag class se owner aur item count rakh sakta hai. Yeh Myntra ka private cart class nahi hai, sirf seekhne ka example hai.
en: A bag like Myntra can keep an owner and an item count with a class. This is a teaching example, not a private cart class from Myntra.
:::

:::steps
title: Kab class
subtitle: Jaise Myntra ek instance dikhaye
nodes: Many | One method | Literal
captions: carts | add | one object
pill: ok | focus
step: 1. Many | Kai carts hon to class theek hai. | focus: 0
step: 2. One method | add sab pe shared hai. | focus: 1
step: 3. Literal | Ek object ho to literal kaafi hai. | focus: 2
:::

### 3.1 Kai objects, ek method

:::steps
title: Kai objects, ek method
subtitle: Jaise Myntra aur Kai objects, ek method
nodes: Many | One method | Literal
captions: carts | add | one object
pill: ok | focus
step: 1. Many | Kai carts hon to class theek hai. | focus: 0
step: 2. One method | add sab pe shared hai. | focus: 1
step: 3. Literal | Ek object ho to literal kaafi hai. | focus: 2
:::

Class tab likho jab aap kai instances banana chahte ho aur methods share karni hon. Ek config object ke liye class extra hai. const config = { tax: 18 } seedha hai. new Config() sirf ek baar ho to fayda kam hai. Cart kai users ke liye banega, isliye class fit hai. Sample ek instance dikhati hai kyunki output chhota hai. Design mein do socho. Methods mein this use ho aur data har object ka alag ho, to class ya factory closure dono chalenge. Class padhne mein familiar hai.

Class ko JSON mein mat bhejo. Methods gir jayengi. Data fields bhejo, dusri taraf new se phir banao. instanceof network ke baad false ho sakta hai. Type field string rakho, jaise kind: "captain", aur usse check karo. Sample kind print nahi karti. label string kaafi hai. Inheritance gehra mat karo. Rider aur Captain do level hain. Teesra VehicleUser mat jodo jab tak farq saaf na ho. Flat classes zyada clear hoti hain.

### 3.2 Hoist nahi

:::steps
title: Hoist nahi
subtitle: Jaise Myntra aur Hoist nahi
nodes: Later | TDZ | Function
captions: after class | error before | different
pill: ok | focus
step: 1. After the class | new class ke baad likho. | focus: 0
step: 2. TDZ | Pehle use karna error hai. | focus: 1
step: 3. Function differs | function declaration hoist hoti hai. | focus: 2
:::

class Cart {} let ki tarah temporal dead zone mein hai jab tak line na aa jaye. Upar new Cart() error hai. function Cart() {} upar se chal sakti hai. Is farak se copy-paste toot-ta hai. Sample class pehle likhti hai, phir new. Export karte waqt bhi order yahi rakho. Class expression const Cart = class {} bhi line se pehle nahi milti. Ek style rakho: declaration class, file ke top ke paas, phir uses.

Static method instance pe nahi, constructor pe hota hai. Cart.from(data) new ke bina class se call hota hai. this static mein class hota hai, instance nahi. Sample static use nahi karti. Janiye ki add instance method hai. Galat call Cart.add(1) this ko class bana sakta hai aur count set nahi karega jaisa aap sochte ho. Hamesha instance se call karo. Sample cart.add karti hai, Cart.add nahi.

## 4. Chhoti class

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra jaisa bag class se owner aur item count rakh sakta hai. Yeh Myntra ka private cart class nahi hai, sirf seekhne ka example hai.
en: A bag like Myntra can keep an owner and an item count with a class. This is a teaching example, not a private cart class from Myntra.
:::

:::steps
title: Chhoti class
subtitle: Jaise Myntra do fields dikhaye
nodes: Fields | Method | new
captions: owner count | add | once
pill: ok | focus
step: 1. Fields | constructor mein do assignments. | focus: 0
step: 2. Method | ek kaam, ek return. | focus: 1
step: 3. new | ek line mein instance. | focus: 2
:::

### 4.1 Do fields, ek method

:::steps
title: Do fields, ek method
subtitle: Jaise Myntra aur Do fields, ek method
nodes: Fields | Method | new
captions: owner count | add | once
pill: ok | focus
step: 1. Fields | constructor mein do assignments. | focus: 0
step: 2. Method | ek kaam, ek return. | focus: 1
step: 3. new | ek line mein instance. | focus: 2
:::

Chhoti class padhi jati hai. Owner aur count kaafi hain. add sirf count badalti hai. Discount, tax, aur print ek hi class mein mat ghuso. Print caller kare, jaise functions chapter mein return aur console.log alag the. Sample class return karti hai aur bahar console.log hai. Yeh test ke liye better hai. Aap add ka result variable mein rakh sakte ho. Side effect constructor mein mat daalo. Constructor sirf fields. Method kaam.

Naam PascalCase rakho: Cart, Rider, Captain. Instance camelCase: cart, captain. File ka naam class se mil sakta hai. Sample CartClass.js aur Extend.js hain. Ek file mein do classes tab theek hain jab ek doosri ko extend kare, jaise Rider aur Captain. Warna ek file ek class. Output Asha, 2, 3 aur Ravi / bike yaad rakho. Space slash space sample ki string hai. Apni string badloge to output badlega.

### 4.2 Galat new

:::steps
title: Galat new
subtitle: Jaise Myntra aur Galat new
nodes: Forgot new | Forgot super | Arrow
captions: error | error | no this
pill: ok | focus
step: 1. Forgot new | Bina new ke constructor galat this pakadta hai. | focus: 0
step: 2. Forgot super | Derived class mein super se pehle this error hai. | focus: 1
step: 3. Arrow | Arrow method har instance pe alag function hai. | focus: 2
:::

Teen galtiyan common hain. new bhoolna. super bhoolna. Method ko arrow bana dena aur sochna ki woh prototype pe ek hai. Teesri galtiyan memory badhati hai aur kabhi bind karti hai, kabhi nahi. Sample seedha method rakhti hai. Agar add === nahi mile do instances pe, dekho kahin arrow field to nahi. cart.add === other.add true hona chahiye prototype method ke liye. Arrow field pe false hoga. Yeh check assignment mein kar sakte ho.

Class chapter yahin khatam. Aap new, constructor, prototype method, extends, aur super likh sakte ho. Agle chapter promise hai: ek object jo baad ki value ya failure ko represent karta hai. Class usse alag hai. Class abhi ka object hai. Promise baad ka result hai. Dono ko ek sentence mein mat jodo. Sample outputs deterministic hain, koi delay nahi. Pehle class chalao, phir promise.

## Speak it

Shadowing ka matlab hai line suno aur uske saath bolo, awaaz se thoda peeche. Poora paragraph khatam hone ka wait mat karo. Paanch se dus line ek sitting hai. Agar freeze ho to pehle 0.75×, phir 1×.

:::speak
voice: en-US
line: A class method lives on the prototype. | Class method prototype pe rehti hai.
line: new builds the instance and the constructor sets fields. | new instance banata hai aur constructor fields set karta hai.
line: Always write new in front of the class. | Class ke aage hamesha new likho.
line: Call super before you use this in a subclass. | Subclass mein this se pehle super call karo.
line: super.method keeps this as the child instance. | super.method this ko child instance rakhti hai.
line: Use a class when you need many instances. | Class tab jab kai instances chahiye.
:::

Is drill ki checklist: pace race nahi, comma pe pause, important word pe stress, lamba umm nahi, aur woh sound jo aap aksar badal dete ho. Phone pe ek note kaafi hai. Phir ruk jao.

## Summary

- **1. constructor.** class Cart { constructor(owner) { this.owner = owner; this.count = 0; } } new ke andar chalti hai. Agar aap Cart("Asha") bina new ke chalao, this instance nahi banta aur error aa sakta hai. hamesha new likho. constructor kuch return na kare to instance return hota hai. Agar aap object return kar do, wahi bahar aata hai aur this wala instance kho sakta hai. Aisa mat karo. Sample constructor sirf fields set karta hai. Output ki pehli line Asha hai.
- **2. extends.** class Captain extends Rider { constructor(name, vehicle) { super(name); this.vehicle = vehicle; } }. super(name) Rider constructor chalata hai, jo this.name set karta hai. Usse pehle this.vehicle likhna error hai. JavaScript derived constructor mein this tab tak ready nahi karta. Sample vehicle bike hai aur name Ravi. label() super.label() + " / " + this.vehicle return karti hai. Parent label sirf name deti hai. Child use extend karti hai. Output Ravi / bike hai.
- **3. Kab class.** Class tab likho jab aap kai instances banana chahte ho aur methods share karni hon. Ek config object ke liye class extra hai. const config = { tax: 18 } seedha hai. new Config() sirf ek baar ho to fayda kam hai. Cart kai users ke liye banega, isliye class fit hai. Sample ek instance dikhati hai kyunki output chhota hai. Design mein do socho. Methods mein this use ho aur data har object ka alag ho, to class ya factory closure dono chalenge. Class padhne mein familiar hai.
- **4. Chhoti class.** Chhoti class padhi jati hai. Owner aur count kaafi hain. add sirf count badalti hai. Discount, tax, aur print ek hi class mein mat ghuso. Print caller kare, jaise functions chapter mein return aur console.log alag the. Sample class return karti hai aur bahar console.log hai. Yeh test ke liye better hai. Aap add ka result variable mein rakh sakte ho. Side effect constructor mein mat daalo. Constructor sirf fields. Method kaam.

## Practice Questions

1. new Cart bina new ke kyun nahi?

:::answer
**Jawab:** this instance nahi banta. hamesha new likho.

1. constructor fields this pe likhta hai.
2. Object return mat karo constructor se.
3. Pehli output line Asha hai.

**Edges:** count own field hai, prototype pe nahi.
:::

2. add prototype pe hai ya instance pe?

:::answer
**Jawab:** Prototype pe ek baar. cart.add === Cart.prototype.add true hai.

1. this cart hai jab cart.add chale.
2. Do carts ek hi add function share karte hain.
3. Arrow field har instance pe naya function hai.

**Edges:** #count baad ka private syntax hai.
:::

3. super() se pehle this kyun error hai?

:::answer
**Jawab:** Derived constructor mein this tab tak ready nahi jab tak parent constructor na chale.

1. super(name) name set karta hai.
2. Phir this.vehicle likho.
3. Default constructor tab hai jab aap apna na likho.

**Edges:** name own field ban jata hai.
:::

4. super.label this ko captain kyun rakhta hai?

:::answer
**Jawab:** Lookup parent se shuru hota hai, this dot wala object rehta hai.

1. Parent body this.name padhe to Ravi milta hai.
2. Output Ravi / bike hai.
3. Bina override ke sirf Ravi milta.

**Edges:** instanceof dono classes pe true ho sakta hai.
:::

5. Ek config object ke liye class kyun extra hai?

:::answer
**Jawab:** Literal seedha hai. Class tab jab kai instances aur shared methods hon.

1. Cart kai users ke liye fit hai.
2. JSON methods nahi le jata.
3. kind string se type check karo.

**Edges:** Gehra extends mushkil ho jata hai.
:::

6. class hoist kyun nahi hoti?

:::answer
**Jawab:** Woh let ki tarah TDZ mein hai. function declaration hoist hoti hai.

1. new ko class ke baad likho.
2. Class expression bhi pehle nahi milti.
3. Cart.add galat this de sakta hai.

**Edges:** Static method instance pe nahi hota.
:::

## Assignment

CartClass.js chalao aur Asha, 2, 3 match karo. Do carts banao, ek pe add karo, doosre ka count 0 dikhao. cart.add === other.add true hona chahiye. Extend.js chalao aur Ravi / bike match karo. super se pehle this.vehicle likh kar error dekho, phir sahi order wapas lao. instanceof Captain aur Rider print karo. Note mein likho ki field own hai, method prototype pe hai, aur super se pehle this nahi.

## Q&A

:::qa
class prototype se kaise judi hai?
---
Method class body se prototype pe chala jata hai, ek baar. new instance banata hai aur fields this pe own hote hain. cart.add === Cart.prototype.add true hai.

Yeh naya memory model nahi hai. Object.create wala lookup ab syntax mein hai. Data child pe, method shared. Sample Asha, 2, 3 print karti hai.
:::

:::qa
constructor se object return kyun nahi karte?
---
Agar constructor object return kare, wahi bahar aata hai aur this wala instance kho sakta hai. Kuch return na karo. new apna object dega.

Bina new ke call this ko instance nahi banati. Hamesha new likho. Fields own hain. Do carts alag count rakhte hain.
:::

:::qa
extends aur super kya karte hain?
---
extends prototype chain jodta hai. super() parent constructor chalata hai. super.method() parent method, this child hi rehta hai. super se pehle this error hai.

Override na ho to parent method seedha chalti hai. Sample Ravi / bike print karti hai, name aur vehicle jod kar. instanceof dono pe true ho sakta hai.
:::

:::qa
Arrow class method kyun avoid karte hain shuruat mein?
---
Woh har instance pe naya function banati hai, prototype pe ek shared method nahi. this lexical hota hai, call se nahi.

cart.add === other.add prototype method pe true hai aur arrow field pe false. Sample normal method rakhti hai.
:::

:::qa
Class ko JSON mein kyun nahi bhejte?
---
Methods stringify mein gir jate hain. Dusri taraf sirf data milta hai. new se phir banao. instanceof network ke baad bharosa nahi.

kind string rakho. Gehra extends mat karo. Ek config ke liye literal better hai. Class kai instances ke liye hai.
:::

:::qa
class hoist na hone se kya toot-ta hai?
---
new ko class line se pehle likhna TDZ error hai. function declaration chalegi, class nahi. Sample class pehle, new baad mein rakhti hai.

Static method par this class hota hai. Instance method ko Cart.add se mat chalao. cart.add sahi hai.
:::

