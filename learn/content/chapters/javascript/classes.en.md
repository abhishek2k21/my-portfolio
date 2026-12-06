---
title: Classes
slug: classes
section: javascript
code: js
description: "class, constructor, methods, and extends."
tags: [javascript, class, extends, super]
---

## Introduction

class is syntax that writes the prototype pattern in a shorter way. The constructor sets fields on the new object. You write a method in the class body, and it lives once on Cart.prototype. new Cart("Asha") builds an instance. this is that instance. The sample prints owner Asha, then 2 and 3 from add. This is the next step after objects and prototypes, not a new kind of magic.

extends joins a subclass to a parent. Captain extends Rider means the chain of Captain.prototype meets Rider.prototype. super(name) runs the parent constructor. super.label() runs the parent method. Using this before super() is an error. The sample prints Ravi / bike. A class declaration cannot be used earlier, the way let cannot. It is not hoisted like a function declaration.

## 1. The constructor

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra jaisa bag class se owner aur item count rakh sakta hai. Yeh Myntra ka private cart class nahi hai, sirf seekhne ka example hai.
en: A bag like Myntra can keep an owner and an item count with a class. This is a teaching example, not a private cart class from Myntra.
:::

:::steps
title: The constructor
subtitle: Like Myntra showing a cart
nodes: new | this | return
captions: object | fields | instance
pill: ok | focus
step: 1. new | new builds a new object. | focus: 0
step: 2. this | The constructor writes fields on this. | focus: 1
step: 3. return | The default return is that new object. | focus: 2
:::

### 1.1 What new does

:::steps
title: What new does
subtitle: Like Myntra and What new does
nodes: new | this | return
captions: object | fields | instance
pill: ok | focus
step: 1. new | new builds a new object. | focus: 0
step: 2. this | The constructor writes fields on this. | focus: 1
step: 3. return | The default return is that new object. | focus: 2
:::

class Cart { constructor(owner) { this.owner = owner; this.count = 0; } } runs inside new. If you call Cart("Asha") without new, this is not the instance and you can get an error. Always write new. If the constructor returns nothing, the instance is returned. If you return an object, that object comes out and the this instance can be lost. Do not do that. The sample constructor only sets fields. The first line of output is Asha.

Fields here are own properties. count is not on the prototype. Each cart has its own count. The method add is on the prototype, so cart.add === Cart.prototype.add is true. Two carts do not keep two add functions. The sample shows one cart. In the assignment, build two carts and show that changing one's count leaves the other at 0. That is the data-on-child rule from the prototype chapter, with class syntax.

The constructor sets owner and count. add returns 2 and then 3.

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

### 1.2 The method

:::steps
title: The method
subtitle: Like Myntra and The method
nodes: prototype | this | return
captions: once | instance | number
pill: ok | focus
step: 1. On the prototype | add lives once on the prototype. | focus: 0
step: 2. this | In cart.add, this is cart. | focus: 1
step: 3. Return | add returns the new count. | focus: 2
:::

add(n) { this.count += n; return this.count; } is a class method. It is not an arrow. An arrow does not take this from the instance. A class-field arrow, such as add = (n) => ..., builds a new function on every instance and keeps lexical this. That is sometimes useful, and at the start keep a prototype method. The sample does that. The first add(2) gives 2. The second add(1) gives 3. count keeps growing because this.count is that same own field.

Private field syntax #count comes later. At the start, do not treat a name as private. _count is a convention, not a wall. From outside, cart.count = 99 is possible. A closure could keep count private before classes. A class is convenience, not a hard wall, until you use #. The sample keeps public fields so the print is direct. In an interview, say: the method is shared, the field is own, and private # is a separate syntax.

## 2. extends

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra jaisa bag class se owner aur item count rakh sakta hai. Yeh Myntra ka private cart class nahi hai, sirf seekhne ka example hai.
en: A bag like Myntra can keep an owner and an item count with a class. This is a teaching example, not a private cart class from Myntra.
:::

:::steps
title: extends
subtitle: Like Myntra showing a captain
nodes: extends | super | this
captions: link | parent | then fields
pill: ok | focus
step: 1. extends | extends joins the prototype chain. | focus: 0
step: 2. super | super runs the parent constructor. | focus: 1
step: 3. this after | Write this after super. | focus: 2
:::

### 2.1 super in the constructor

:::steps
title: super in the constructor
subtitle: Like Myntra and super in the constructor
nodes: extends | super | this
captions: link | parent | then fields
pill: ok | focus
step: 1. extends | extends joins the prototype chain. | focus: 0
step: 2. super | super runs the parent constructor. | focus: 1
step: 3. this after | Write this after super. | focus: 2
:::

class Captain extends Rider { constructor(name, vehicle) { super(name); this.vehicle = vehicle; } }. super(name) runs the Rider constructor, which sets this.name. Writing this.vehicle before that is an error. JavaScript does not make this ready in a derived constructor until then. The sample vehicle is bike and the name is Ravi. label() returns super.label() + " / " + this.vehicle. The parent label returns only the name. The child extends it. The output is Ravi / bike.

If you do not write a child constructor, the default is like super(...args). As soon as you write your own constructor, super is your job. The parent's fields become own on the child because the parent assigned them on this. name Ravi is an own field, not on Rider.prototype. The method label is on Rider.prototype, and Captain.prototype.label shadows it. super.label grabs the parent one, and this is still the captain.

### 2.2 super.method

:::steps
title: super.method
subtitle: Like Myntra and super.method
nodes: Shadow | super | this
captions: child method | parent method | same instance
pill: ok | focus
step: 1. Shadow | The child method hides the parent method. | focus: 0
step: 2. super | super.label runs the parent body. | focus: 1
step: 3. this | this stays the captain. | focus: 2
:::

super.label() starts lookup at the parent prototype, not at the child, so it does not recurse. this stays the captain, so if the parent body reads this.name it gets Ravi, not some separate Rider object. That differs from parent data with Object.create. This is inheritance of methods, not a copy of data. The sample joins one string. If you do not write label again on the child, captain.label() runs the parent one and returns only Ravi. Write an override when you want something extra.

instanceof Captain and instanceof Rider are both true, because both prototypes are in the chain. A Rider instance is not instanceof Captain. That is instanceof from the prototypes chapter. The sample does not print it. You can print it in the assignment. JavaScript has no multiple inheritance. One extends. A second behavior comes from composition, by holding an object inside. A class is not for everything. A small data object is fine as a literal.

extends shares parent methods. super calls the parent constructor and super.label calls the parent method.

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

## 3. When to use a class

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra jaisa bag class se owner aur item count rakh sakta hai. Yeh Myntra ka private cart class nahi hai, sirf seekhne ka example hai.
en: A bag like Myntra can keep an owner and an item count with a class. This is a teaching example, not a private cart class from Myntra.
:::

:::steps
title: When to use a class
subtitle: Like Myntra showing an instance
nodes: Many | One method | Literal
captions: carts | add | one object
pill: ok | focus
step: 1. Many | A class fits when there are many carts. | focus: 0
step: 2. One method | add is shared on all of them. | focus: 1
step: 3. Literal | One object is enough as a literal. | focus: 2
:::

### 3.1 Many objects, one method

:::steps
title: Many objects, one method
subtitle: Like Myntra and Many objects, one method
nodes: Many | One method | Literal
captions: carts | add | one object
pill: ok | focus
step: 1. Many | A class fits when there are many carts. | focus: 0
step: 2. One method | add is shared on all of them. | focus: 1
step: 3. Literal | One object is enough as a literal. | focus: 2
:::

Write a class when you want many instances and shared methods. A class is extra for one config object. const config = { tax: 18 } is direct. new Config() once has little benefit. A cart will be built for many users, so a class fits. The sample shows one instance because the output is small. Think of two in the design. If methods use this and each object has its own data, a class or a factory closure both work. A class is familiar to read.

Do not send a class over JSON. Methods will drop. Send data fields, and build again with new on the other side. instanceof can be false after the network. Keep a type field as a string, such as kind: "captain", and check that. The sample does not print kind. The label string is enough. Do not make inheritance deep. Rider and Captain are two levels. Do not add a third VehicleUser until the difference is clear. Flat classes are clearer.

### 3.2 Not hoisted

:::steps
title: Not hoisted
subtitle: Like Myntra and Not hoisted
nodes: Later | TDZ | Function
captions: after class | error before | different
pill: ok | focus
step: 1. After the class | Write new after the class. | focus: 0
step: 2. TDZ | Using it earlier is an error. | focus: 1
step: 3. Function differs | A function declaration is hoisted. | focus: 2
:::

class Cart {} is in the temporal dead zone, like let, until the line runs. new Cart() above it is an error. function Cart() {} can run from above. Copy-paste breaks on that difference. The sample writes the class first, then new. Keep that order when you export too. A class expression const Cart = class {} is also missing before the line. Keep one style: a class declaration, near the top of the file, then the uses.

A static method is on the constructor, not on the instance. Cart.from(data) is called on the class without a particular new at the call. this inside static is the class, not an instance. The sample does not use static. Know that add is an instance method. The wrong call Cart.add(1) can set this to the class and will not update count the way you think. Always call from the instance. The sample calls cart.add, not Cart.add.

## 4. A small class

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra jaisa bag class se owner aur item count rakh sakta hai. Yeh Myntra ka private cart class nahi hai, sirf seekhne ka example hai.
en: A bag like Myntra can keep an owner and an item count with a class. This is a teaching example, not a private cart class from Myntra.
:::

:::steps
title: A small class
subtitle: Like Myntra showing two fields
nodes: Fields | Method | new
captions: owner count | add | once
pill: ok | focus
step: 1. Fields | Two assignments in the constructor. | focus: 0
step: 2. Method | One job, one return. | focus: 1
step: 3. new | The instance in one line. | focus: 2
:::

### 4.1 Two fields, one method

:::steps
title: Two fields, one method
subtitle: Like Myntra and Two fields, one method
nodes: Fields | Method | new
captions: owner count | add | once
pill: ok | focus
step: 1. Fields | Two assignments in the constructor. | focus: 0
step: 2. Method | One job, one return. | focus: 1
step: 3. new | The instance in one line. | focus: 2
:::

A small class can be read. Owner and count are enough. add only changes count. Do not push discount, tax, and print into one class. Let the caller print, the way the functions chapter kept return and console.log apart. The sample class returns, and console.log is outside. That is better for a test. You can keep the result of add in a variable. Do not put a side effect in the constructor. The constructor is only fields. The method is the job.

Keep names in PascalCase: Cart, Rider, Captain. Keep the instance in camelCase: cart, captain. The file name can match the class. The samples are CartClass.js and Extend.js. Two classes in one file are fine when one extends the other, such as Rider and Captain. Otherwise one file, one class. Remember the output Asha, 2, 3 and Ravi / bike. The sample string has spaces around the slash. If you change the string, the output changes.

### 4.2 A wrong new

:::steps
title: A wrong new
subtitle: Like Myntra and A wrong new
nodes: Forgot new | Forgot super | Arrow
captions: error | error | no this
pill: ok | focus
step: 1. Forgot new | Without new, the constructor gets the wrong this. | focus: 0
step: 2. Forgot super | In a derived class, this before super is an error. | focus: 1
step: 3. Arrow | An arrow method is a different function on each instance. | focus: 2
:::

Three mistakes are common. Forgetting new. Forgetting super. Turning the method into an arrow and thinking it is one function on the prototype. The third mistake grows memory and sometimes binds, sometimes not. The sample keeps a plain method. If add is not === across two instances, look for an arrow field. cart.add === other.add should be true for a prototype method. It is false for an arrow field. You can make that check in the assignment.

The class chapter ends here. You can write new, a constructor, a prototype method, extends, and super. The next chapter is a promise: an object that stands for a later value or a failure. A class is separate from that. A class is an object now. A promise is a result later. Do not join them in one sentence. The sample outputs are deterministic, with no delay. Run the class first, then the promise.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A class method lives on the prototype. | A class method lives on the prototype.
line: new builds the instance and the constructor sets fields. | new builds the instance. The constructor sets fields.
line: Always write new in front of the class. | Always write new in front of the class.
line: Call super before you use this in a subclass. | Call super before this in a subclass.
line: super.method keeps this as the child instance. | super.method keeps this as the child.
line: Use a class when you need many instances. | Use a class for many instances.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The constructor.** class Cart { constructor(owner) { this.owner = owner; this.count = 0; } } runs inside new. If you call Cart("Asha") without new, this is not the instance and you can get an error. Always write new. If the constructor returns nothing, the instance is returned. If you return an object, that object comes out and the this instance can be lost. Do not do that. The sample constructor only sets fields. The first line of output is Asha.
- **2. extends.** class Captain extends Rider { constructor(name, vehicle) { super(name); this.vehicle = vehicle; } }. super(name) runs the Rider constructor, which sets this.name. Writing this.vehicle before that is an error. JavaScript does not make this ready in a derived constructor until then. The sample vehicle is bike and the name is Ravi. label() returns super.label() + " / " + this.vehicle. The parent label returns only the name. The child extends it. The output is Ravi / bike.
- **3. When to use a class.** Write a class when you want many instances and shared methods. A class is extra for one config object. const config = { tax: 18 } is direct. new Config() once has little benefit. A cart will be built for many users, so a class fits. The sample shows one instance because the output is small. Think of two in the design. If methods use this and each object has its own data, a class or a factory closure both work. A class is familiar to read.
- **4. A small class.** A small class can be read. Owner and count are enough. add only changes count. Do not push discount, tax, and print into one class. Let the caller print, the way the functions chapter kept return and console.log apart. The sample class returns, and console.log is outside. That is better for a test. You can keep the result of add in a variable. Do not put a side effect in the constructor. The constructor is only fields. The method is the job.

## Practice Questions

1. Why not call Cart without new?

:::answer
**Answer:** this is not the instance. Always write new.

1. The constructor writes fields on this.
2. Do not return an object from the constructor.
3. The first output line is Asha.

**Edges:** count is an own field, not on the prototype.
:::

2. Is add on the prototype or on the instance?

:::answer
**Answer:** Once on the prototype. cart.add === Cart.prototype.add is true.

1. this is cart when cart.add runs.
2. Two carts share one add function.
3. An arrow field is a new function on each instance.

**Edges:** #count is later private syntax.
:::

3. Why is this before super() an error?

:::answer
**Answer:** In a derived constructor, this is not ready until the parent constructor runs.

1. super(name) sets name.
2. Then write this.vehicle.
3. The default constructor exists when you do not write your own.

**Edges:** name becomes an own field.
:::

4. Why does super.label keep this as the captain?

:::answer
**Answer:** Lookup starts at the parent, and this stays the object of the dot.

1. If the parent body reads this.name, it gets Ravi.
2. The output is Ravi / bike.
3. Without an override you get only Ravi.

**Edges:** instanceof can be true for both classes.
:::

5. Why is a class extra for one config object?

:::answer
**Answer:** A literal is direct. A class is for many instances and shared methods.

1. A cart fits many users.
2. JSON does not carry methods.
3. Check type with a kind string.

**Edges:** Deep extends gets hard.
:::

6. Why is a class not hoisted?

:::answer
**Answer:** It is in the TDZ like let. A function declaration is hoisted.

1. Write new after the class.
2. A class expression is also missing earlier.
3. Cart.add can give the wrong this.

**Edges:** A static method is not on the instance.
:::

## Assignment

Run CartClass.js and match Asha, 2, and 3. Build two carts, add on one, and show the other count stays 0. cart.add === other.add should be true. Run Extend.js and match Ravi / bike. Write this.vehicle before super, see the error, then put the right order back. Print instanceof Captain and Rider. In a note, write that a field is own, a method is on the prototype, and this is not available before super.

## Q&A

:::qa
How does a class connect to a prototype?
---
A method in the class body goes onto the prototype, once. new builds an instance and fields on this are own. cart.add === Cart.prototype.add is true.

This is not a new memory model. The Object.create lookup is now in the syntax. Data on the child, method shared. The sample prints Asha, 2, 3.
:::

:::qa
Why not return an object from the constructor?
---
If the constructor returns an object, that object comes out and the this instance can be lost. Do not return anything. new will give its object.

A call without new does not make this the instance. Always write new. Fields are own. Two carts keep separate counts.
:::

:::qa
What do extends and super do?
---
extends joins the prototype chain. super() runs the parent constructor. super.method() runs the parent method, and this stays the child. this before super is an error.

If there is no override, the parent method runs directly. The sample prints Ravi / bike, joining name and vehicle. instanceof can be true for both.
:::

:::qa
Why avoid an arrow class method at the start?
---
It builds a new function on every instance, not one shared method on the prototype. this is lexical, not from the call.

cart.add === other.add is true for a prototype method and false for an arrow field. The sample keeps a normal method.
:::

:::qa
Why not send a class in JSON?
---
Methods drop in stringify. The other side gets only data. Build again with new. instanceof is not reliable after the network.

Keep a kind string. Do not make extends deep. A literal is better for one config. A class is for many instances.
:::

:::qa
What breaks because a class is not hoisted?
---
Writing new before the class line is a TDZ error. A function declaration would run. A class would not. The sample keeps the class first and new after.

On a static method, this is the class. Do not run an instance method as Cart.add. cart.add is right.
:::

