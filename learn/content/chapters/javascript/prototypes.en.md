---
title: Prototypes
slug: prototypes
section: javascript
code: js
description: "The prototype link, Object.create, lookup, and an own property."
tags: [javascript, prototype, object-create, hasOwn]
---

## Introduction

Every object has an internal link, its prototype. When you read a key and it is not on the object, JavaScript follows that link and looks there. Object.create(parent) builds a new object whose prototype is parent. child.name is its own key. child.city comes from the parent. Object.hasOwn says whether the key is on this object. The sample prints false and true.

An own property hides the same name on the prototype. After child.plan = "pro", a read gives pro, and parent.plan stays free. Assignment does not change the parent. This is the mechanism before class. A class will later put methods on the prototype. For now Object.create and hasOwn are enough. The files run in Node and the output is fixed.

## 1. The link

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon jaisa account plan parent object se free le sakta hai aur child pe pro likh kar chhupa sakta hai. Yeh Amazon ka private object nahi hai, sirf seekhne ka example hai.
en: An account like Amazon can take a free plan from a parent object and hide it by writing pro on the child. This is a teaching example, not a private object from Amazon.
:::

:::steps
title: The link
subtitle: Like Amazon showing a city
nodes: parent | create | child
captions: city | link | name
pill: ok | focus
step: 1. Parent | parent has city. | focus: 0
step: 2. Create | Object.create sets the link. | focus: 1
step: 3. Child | child keeps its own name. | focus: 2
:::

### 1.1 Object.create

:::steps
title: Object.create
subtitle: Like Amazon and Object.create
nodes: parent | create | child
captions: city | link | name
pill: ok | focus
step: 1. Parent | parent has city. | focus: 0
step: 2. Create | Object.create sets the link. | focus: 1
step: 3. Child | child keeps its own name. | focus: 2
:::

Object.create(parent) does not give an empty object with no link. It gives an object whose prototype is parent. {} has Object.prototype as its prototype, where methods such as toString live. Object.create(null) has no prototype. That is safe for a dictionary, because no inherited key arrives. The sample parent is { city: "Pune" }. child is built from it. child.name = "Asha" is an own key. The reads are Asha, then Pune. Pune is not stored on child.

Object.getPrototypeOf(child) === parent is true. __proto__ is an old way to write it. In new code, keep getPrototypeOf and Object.create. The link points at one object, not a list. A chain appears when the parent also has a prototype. Lookup continues until it hits null. The sample chain is short: child, parent, then Object.prototype, then null. city is found on parent, so it does not need to go further.

child has no city, so lookup walks to the parent. hasOwn is false for city and true for name.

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
subtitle: Like Amazon and hasOwn
nodes: Read | hasOwn | in
captions: walks | own only | chain
pill: ok | focus
step: 1. Read | child.city walks and gives Pune. | focus: 0
step: 2. hasOwn | hasOwn is false for city. | focus: 1
step: 3. in | The in operator looks at the chain. | focus: 2
:::

Object.hasOwn(child, "city") is false, even though child.city gives Pune. Read and ownership are different. Object.hasOwn(child, "name") is true. The old child.hasOwnProperty("name") also works, and it can break if someone stored a hasOwnProperty key. Object.hasOwn is safe. The in operator looks at the chain: "city" in child is true. The sample's hasOwn lines are false and true. in is not in the sample. In the assignment, print both.

for...in can also bring inherited keys. Object.keys gives only own enumerable keys. city will not appear in the child's keys. name will. So when you copy and want only your fields, use Object.keys, not for...in. The sample does not print keys. You can see ["name"] from Object.keys(child). The parent's keys are separate. The two objects are not the same identity. child === parent is false.

## 2. Shadow

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon jaisa account plan parent object se free le sakta hai aur child pe pro likh kar chhupa sakta hai. Yeh Amazon ka private object nahi hai, sirf seekhne ka example hai.
en: An account like Amazon can take a free plan from a parent object and hide it by writing pro on the child. This is a teaching example, not a private object from Amazon.
:::

:::steps
title: Shadow
subtitle: Like Amazon showing a plan
nodes: Read free | Assign | Parent
captions: from parent | pro | still free
pill: ok | focus
step: 1. Read free | At first plan comes from the parent. | focus: 0
step: 2. Assign | child.plan = pro creates an own key. | focus: 1
step: 3. Parent stays | parent.plan stays free. | focus: 2
:::

### 2.1 An own property wins

:::steps
title: An own property wins
subtitle: Like Amazon and An own property wins
nodes: Read free | Assign | Parent
captions: from parent | pro | still free
pill: ok | focus
step: 1. Read free | At first plan comes from the parent. | focus: 0
step: 2. Assign | child.plan = pro creates an own key. | focus: 1
step: 3. Parent stays | parent.plan stays free. | focus: 2
:::

When the key is missing, assignment creates an own key. It does not update the prototype. Shadow.js prints free, then pro, then the parent's free. Remember the three lines. If you set parent.plan = "pro", every child without an own plan will show pro. Those that already have an own plan will not change. A shared prototype is good for methods and bad for per-user data. Keep data on the child. Keep a method on the prototype.

delete child.plan removes the own key, and the next read comes from the parent again. delete parent.plan also removes the inherited read for children. delete carefully. If a property on the prototype is read-only, assignment can fail in strict mode. In the sample everything is writable. A getter is a later topic. For now, data properties. Shadow means hide, not erase. The parent's value stays until someone deletes it.

At first plan comes from the parent. After child.plan = pro, the child shows its own value. parent.plan stays free.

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

### 2.2 Sharing a method

:::steps
title: Sharing a method
subtitle: Like Amazon and Sharing a method
nodes: One function | Many | this
captions: on parent | children | the child
pill: ok | focus
step: 1. One function | Put the method on the parent once. | focus: 0
step: 2. Many | Many children look up that same function. | focus: 1
step: 3. this | In child.method(), this is the child. | focus: 2
:::

parent.total = function () { return this.qty * this.price; } is one function. child.total() finds the function by lookup, and this is child, because the dot was on child. That is the this from the objects chapter, now with a prototype. Each child does not keep its own copy of the function. The memory is one function. If qty and price are on the child, total gives the right number. If qty is only on the parent, total uses the parent's qty. Keep data on the child so it is not shared.

Do not make an arrow the method on the prototype. An arrow does not take this from the call. Use a normal function. A class will later put that same kind of normal method on the prototype. You can write this pattern without a class. The Shadow sample does not show a method, only a data shadow. In the assignment, put total on the parent, give two children different qty, and print two different totals. parent.total should stay one function. child.total === parent.total is true until the child has an own total.

## 3. Function.prototype

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon jaisa account plan parent object se free le sakta hai aur child pe pro likh kar chhupa sakta hai. Yeh Amazon ka private object nahi hai, sirf seekhne ka example hai.
en: An account like Amazon can take a free plan from a parent object and hide it by writing pro on the child. This is a teaching example, not a private object from Amazon.
:::

:::steps
title: Function.prototype
subtitle: Like Amazon showing a constructor
nodes: function | prototype | new
captions: Cart | object | instance
pill: ok | focus
step: 1. Function | function Cart is a function. | focus: 0
step: 2. prototype | Cart.prototype is an object. | focus: 1
step: 3. new | new Cart links that object. | focus: 2
:::

### 3.1 new and the prototype property

:::steps
title: new and the prototype property
subtitle: Like Amazon and new and the prototype property
nodes: function | prototype | new
captions: Cart | object | instance
pill: ok | focus
step: 1. Function | function Cart is a function. | focus: 0
step: 2. prototype | Cart.prototype is an object. | focus: 1
step: 3. new | new Cart links that object. | focus: 2
:::

A function's prototype property and an object's internal prototype are different names. Cart.prototype is the object that becomes the internal prototype of an instance from new Cart(). You write Cart.prototype.total = function () {}. total is not own on the instance. Lookup goes to Cart.prototype. new first builds a new object, sets this to it, and if the constructor does not return an object, that new object is returned. class hides these steps. The sample in this chapter does not use new. Object.create is direct.

If you replace the whole object with Cart.prototype = { total() {} }, old instances stay linked to the old object. New instances link to the new one. So add methods. Do not replace the prototype object unless you know that. By default Cart.prototype.constructor === Cart. If you overwrite it, instanceof can get confused. The sample does not touch this property. The class chapter will build a chain with extends.

### 3.2 instanceof

:::steps
title: instanceof
subtitle: Like Amazon and instanceof
nodes: Chain | Yes | Object.create
captions: walk | match | not a class
pill: ok | focus
step: 1. Chain | instanceof looks at the prototype chain. | focus: 0
step: 2. Yes | If the link is found, true. | focus: 1
step: 3. Object.create | Object.create does not build a class. | focus: 2
:::

value instanceof Cart is true when Cart.prototype appears in value's chain. That is a link, not a type name. If your object came from another file and the chain is missing, it is false even when the fields match. Object.create(parent) is not a class check with instanceof. The sample does not use a class. hasOwn and a read are enough. instanceof is useful when objects are built with new or class. On null, instanceof is false. It does not throw. Check the value first.

Do not make the prototype chain long. After three links, lookup is hard to read. Child, parent, and Object.prototype are enough. Keep methods on one level. Keep data on the child. Understand this design before class extends. The next chapter will write code such as class Cart extends Rider, and it will build this chain without showing Object.create. You will still know the method is not own. It is shared. The sample outputs are Asha, Pune, false, true and free, pro, free.

## 4. A wrong expectation

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon jaisa account plan parent object se free le sakta hai aur child pe pro likh kar chhupa sakta hai. Yeh Amazon ka private object nahi hai, sirf seekhne ka example hai.
en: An account like Amazon can take a free plan from a parent object and hide it by writing pro on the child. This is a teaching example, not a private object from Amazon.
:::

:::steps
title: A wrong expectation
subtitle: Like Amazon showing a shared plan
nodes: Shared | Own | Check
captions: follows | hides | hasOwn
pill: ok | focus
step: 1. Shared | Without an own key, the child follows the parent. | focus: 0
step: 2. Own | An own key stops the follow. | focus: 1
step: 3. Check | Find out with hasOwn. | focus: 2
:::

### 4.1 If the parent changes, the children

:::steps
title: If the parent changes, the children
subtitle: Like Amazon and If the parent changes, the children
nodes: Shared | Own | Check
captions: follows | hides | hasOwn
pill: ok | focus
step: 1. Shared | Without an own key, the child follows the parent. | focus: 0
step: 2. Own | An own key stops the follow. | focus: 1
step: 3. Check | Find out with hasOwn. | focus: 2
:::

People think Object.create copied city. It did not. It is a link. After parent.city = "Mumbai", child.city becomes Mumbai unless child.city was assigned. This is a live lookup, not a snapshot. A closure also did not snapshot an array. Here too it is a reference. If you want a copy, { ...parent } copies own keys, not the prototype link. After spread, changing parent.city does not change the child. The sample shows the link, not spread.

An array's prototype is Array.prototype, which is why map and push exist on every array. They are not own methods. Object.prototype methods exist on objects. If you set Object.prototype.foo = 1, every object will show foo. That is global pollution. Do not do it. The sample parent is a separate object, not Object.prototype. Your experiment stays on that parent. Do not touch a built-in prototype in homework.

### 4.2 Read and write differ

:::steps
title: Read and write differ
subtitle: Like Amazon and Read and write differ
nodes: Read | Write | Delete
captions: walks | own key | unhide
pill: ok | focus
step: 1. Read | A read walks the chain. | focus: 0
step: 2. Write | A write creates an own key. | focus: 1
step: 3. Delete | Delete removes the own key and brings the chain back. | focus: 2
:::

These three rules are the whole chapter. A read of a missing key goes upward. A write of a missing key creates an own key and does not touch the parent. Delete removes the own key, not the parent's key, unless you delete on the parent. Shadow.js shows the first part of all three: read free, write pro, parent stays free. Do delete in the assignment and show free again. hasOwn will be false, then true, then false. Those three prints lock the idea.

A prototype is not a closure. A closure is a function's variable binding. A prototype is an object's link. Both can share, and neither is a snapshot. Define them separately in an interview. This chapter's output is Asha, Pune, false, true and free, pro, free. The next chapter gives these rules a class syntax. When you write a class method, remember it lives once on the prototype and this is the instance. That is the next page.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A missing key is looked up on the prototype. | A missing key is looked up on the prototype.
line: Object.create sets that link. | Object.create sets that link.
line: hasOwn is false when the key is only on the parent. | hasOwn is false when the key is only on the parent.
line: Assignment creates an own key and does not change the parent. | Assignment creates an own key and does not change the parent.
line: A shared method still uses this from the dot. | A shared method still takes this from the dot.
line: A prototype is a link, not a closure. | A prototype is a link, not a closure.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The link.** Object.create(parent) does not give an empty object with no link. It gives an object whose prototype is parent. {} has Object.prototype as its prototype, where methods such as toString live. Object.create(null) has no prototype. That is safe for a dictionary, because no inherited key arrives. The sample parent is { city: "Pune" }. child is built from it. child.name = "Asha" is an own key. The reads are Asha, then Pune. Pune is not stored on child.
- **2. Shadow.** When the key is missing, assignment creates an own key. It does not update the prototype. Shadow.js prints free, then pro, then the parent's free. Remember the three lines. If you set parent.plan = "pro", every child without an own plan will show pro. Those that already have an own plan will not change. A shared prototype is good for methods and bad for per-user data. Keep data on the child. Keep a method on the prototype.
- **3. Function.prototype.** A function's prototype property and an object's internal prototype are different names. Cart.prototype is the object that becomes the internal prototype of an instance from new Cart(). You write Cart.prototype.total = function () {}. total is not own on the instance. Lookup goes to Cart.prototype. new first builds a new object, sets this to it, and if the constructor does not return an object, that new object is returned. class hides these steps. The sample in this chapter does not use new. Object.create is direct.
- **4. A wrong expectation.** People think Object.create copied city. It did not. It is a link. After parent.city = "Mumbai", child.city becomes Mumbai unless child.city was assigned. This is a live lookup, not a snapshot. A closure also did not snapshot an array. Here too it is a reference. If you want a copy, { ...parent } copies own keys, not the prototype link. After spread, changing parent.city does not change the child. The sample shows the link, not spread.

## Practice Questions

1. Why is child.city Pune when the key is not on child?

:::answer
**Answer:** Lookup walks to the prototype. parent.city is Pune.

1. Object.create sets the link.
2. hasOwn is false for city.
3. name is own, so hasOwn is true.

**Edges:** Object.create(null) has no inherited key.
:::

2. Why does child.plan = pro not change the parent?

:::answer
**Answer:** Assignment creates an own key. parent.plan stays free.

1. The first read is free.
2. The second read is pro.
3. The third line is the parent's free.

**Edges:** delete removes the own key and brings the parent back.
:::

3. What is the difference between hasOwn and in?

:::answer
**Answer:** hasOwn is only an own key. in is the whole chain.

1. child.city reads and hasOwn is still false.
2. Object.hasOwn is safer than hasOwnProperty.
3. Object.keys gives own keys.

**Edges:** for...in can bring inherited keys.
:::

4. Who is this when the method is on the prototype?

:::answer
**Answer:** this is the object the dot is on, even when the function lives on the parent.

1. One function is shared by many children.
2. Keep data on the child.
3. Do not make the method an arrow.

**Edges:** An own method shadows and hides the shared one.
:::

5. How are Cart.prototype and the internal prototype different?

:::answer
**Answer:** Cart.prototype is the object that becomes the internal prototype of a new instance.

1. new builds a new object and sets the link.
2. class hides these steps.
3. Do not replace the prototype object.

**Edges:** Overwriting constructor can confuse instanceof.
:::

6. Why does spread not copy the prototype link?

:::answer
**Answer:** Spread copies own keys. The link is set with Object.create.

1. Changing parent.city changes a linked child.
2. After spread, it does not change.
3. This is a live lookup, not a snapshot.

**Edges:** Do not change Object.prototype.
:::

## Assignment

Run Lookup.js and match Asha, Pune, false, and true. Print both "city" in child and Object.hasOwn. Run Shadow.js and match free, pro, and free. After delete child.plan, show free again and show hasOwn false. Change parent.city and show that a child with no own key follows. Then copy with spread and show that the copy does not follow a later parent change. In a note, write the three rules: read walks, write owns, delete unhides.

## Q&A

:::qa
What does the prototype link do?
---
When a key is not on the object, JavaScript looks on the prototype, then on that prototype, until null. Object.create(parent) sets this link.

child.city can be Pune when city is on the parent. hasOwn is still false. Read and ownership are different. The sample prints Asha, Pune, false, true.
:::

:::qa
Why does assignment not update the prototype?
---
A write of a missing key creates an own property. child.plan = pro leaves parent.plan free. Shadow means hide.

delete removes the own key and the next read comes from the parent. If you change parent.plan, only children without an own plan change.
:::

:::qa
What do hasOwn, in, and Object.keys look at?
---
hasOwn is only an own key. in is the whole chain. Object.keys is an array of own enumerable keys. for...in can also bring inherited keys.

hasOwnProperty can be overwritten. Object.hasOwn is safer. city does not appear in the child's keys. name does.
:::

:::qa
After a method is shared on the prototype, who is this?
---
this is the object before the dot, not the place where the function is stored. In child.total(), this is child even when total lives on the parent.

Keep data on the child or every child will share the parent's qty. Do not make the method an arrow. Keep a normal function.
:::

:::qa
How does new connect to Cart.prototype?
---
new builds a new object and sets its internal prototype to Cart.prototype. Methods are written there. They are not own on the instance.

Do not replace the whole prototype object. Old instances stay linked to the old one. class hides these steps and arrives in the next chapter.
:::

:::qa
Why is a prototype different from a closure?
---
A closure is a function's variable binding. A prototype is an object's link. Neither is a snapshot. One holds a variable. The other looks up a missing key.

Spread copies own keys, not the link. Do not pollute Object.prototype. The sample uses a separate parent.
:::

