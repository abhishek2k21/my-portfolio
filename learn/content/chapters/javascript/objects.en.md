---
title: Objects
slug: objects
section: javascript
code: js
description: "Object literal, dot and bracket, a method, and this."
tags: [javascript, objects, this, methods]
---

## Introduction

An object is a group of fields. Each field has a key and a value. order.id reads with a dot. order["id"] reads with brackets, when the key is a variable. A method is a function stored inside the object. In cart.add(2), this is cart, because the call used a dot. If you pull the function off the dot, this is no longer cart. This chapter shows that difference with a print.

const does not allow reassignment of the object. It allows field changes. order.qty = 3 is valid. Keys are strings. A number key becomes a string too. A missing key gives undefined, not an error. A field can be a nested object or an array. A list of objects can pull price with map. The sample files run in Node. There is no browser here.

## 1. A literal

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy jaisa order id aur qty ko ek object mein rakh sakta hai. Yeh Swiggy ka private order nahi hai, sirf seekhne ka example hai.
en: An order like Swiggy can keep an id and a qty in one object. This is a teaching example, not a private order from Swiggy.
:::

:::steps
title: A literal
subtitle: Like Swiggy showing an order
nodes: Key | Value | Missing
captions: id | A1 | undefined
pill: ok | focus
step: 1. Key | id is the field name. | focus: 0
step: 2. Value | A1 is the value of that field. | focus: 1
step: 3. Missing | A key that is not there is undefined. | focus: 2
:::

### 1.1 Key and value

:::steps
title: Key and value
subtitle: Like Swiggy and Key and value
nodes: Key | Value | Missing
captions: id | A1 | undefined
pill: ok | focus
step: 1. Key | id is the field name. | focus: 0
step: 2. Value | A1 is the value of that field. | focus: 1
step: 3. Missing | A key that is not there is undefined. | focus: 2
:::

const order = { id: "A1", qty: 2 } is a literal. id and qty are keys. Quotes are required when the key has a space or a dash. { "pin code": "411001" } is read with brackets, not a dot, because a dot wants one token. Shorthand { id } works when a variable's name is the key. Method shorthand add(count) {} drops the function keyword. The sample method uses that shorthand. A trailing comma is allowed and keeps a git diff clean.

order.city is missing, so it is undefined. if (order.city) is falsy. If a city is empty on purpose, store null, separate from missing. The in operator checks the key, not the value: "id" in order is true, even if the value is an empty string. hasOwn is for a key on this object, not a key that arrived from somewhere else. That difference comes later. For now Object.hasOwn(order, "id") is true. Key order for string keys is insertion order. Do not hang logic on that order. If you need a list, keep an array.

Dot and bracket read the same field. After the update, qty is 3. id stays A1.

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

### 1.2 Brackets

:::steps
title: Brackets
subtitle: Like Swiggy and Brackets
nodes: Dot | Bracket | Variable
captions: order.id | order[key] | id
pill: ok | focus
step: 1. Dot | Dot when the name is written in the code. | focus: 0
step: 2. Bracket | Brackets when the key is an expression. | focus: 1
step: 3. Variable | When key is id, order[key] is order.id. | focus: 2
:::

order.id and order["id"] are the same field. Brackets are required when the key is a variable. const key = "id"; order[key] gives A1. order.key looks for a different field whose name is "key", not id. That is a common bug. The sample's second line, not the third, prints A1 through brackets. The first line is A1 through the dot. qty is 3 afterward. A computed key works in a literal too: { [key]: value }. When you build an object from a form name, brackets are the tool.

A number key becomes the string "2". order[2] and order["2"] are the same. That mixes array and object. Keep a list as an array and fields as an object. delete order.qty removes the key. Setting the value to undefined does not remove the key. "qty" in order stays true if the value is undefined and the key exists. After delete, in is false. The sample does not delete. In the assignment, delete and check in.

## 2. A method and this

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy jaisa order id aur qty ko ek object mein rakh sakta hai. Yeh Swiggy ka private order nahi hai, sirf seekhne ka example hai.
en: An order like Swiggy can keep an id and a qty in one object. This is a teaching example, not a private order from Swiggy.
:::

:::steps
title: A method and this
subtitle: Like Swiggy showing a cart
nodes: Object | Dot | this
captions: cart | add | same cart
pill: ok | focus
step: 1. Object | cart is the object that has the fields. | focus: 0
step: 2. Dot | cart.add(2) is a method call with a dot. | focus: 1
step: 3. this | this is cart in that call. | focus: 2
:::

### 2.1 A call with a dot

:::steps
title: A call with a dot
subtitle: Like Swiggy and A call with a dot
nodes: Object | Dot | this
captions: cart | add | same cart
pill: ok | focus
step: 1. Object | cart is the object that has the fields. | focus: 0
step: 2. Dot | cart.add(2) is a method call with a dot. | focus: 1
step: 3. this | this is cart in that call. | focus: 2
:::

add(count) { this.items += count; return this.items; } is a method. cart.add(2) adds 2 into items, which started at 0, and returns 2. The second call adds 1 and gives 3. Writing this.items is required. If you write only items, it looks for a parameter or an outer name, not the field. The sample prints 2 and 3. Method shorthand is not an arrow. If it were an arrow, this would not be cart. The functions chapter said this. Keep a method as a normal function.

const add = cart.add; add(1) has no dot. this is no longer cart. In Node that can throw or hit the global object. In a browser it differs too. So do not call a method naked. If you need a callback, wrap it in an arrow: () => cart.add(1). That holds cart, not this. Or bind: cart.add.bind(cart). bind gives a new function whose this is locked. At the start, write cart.add(1) directly. The sample does that.

The add method changes items on this cart through this. The first call is 2. The second is 3.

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

### 2.2 this gets lost

:::steps
title: this gets lost
subtitle: Like Swiggy and this gets lost
nodes: With dot | Without | Wrap
captions: safe | lost | arrow
pill: ok | focus
step: 1. With a dot | cart.add sets this to cart. | focus: 0
step: 2. Without | A naked call drops this. | focus: 1
step: 3. Wrap | An arrow wrapper keeps hold of cart. | focus: 2
:::

this comes from the call site, not from the definition. The same function can see a different this on two objects if both call with a dot. That is why you should not treat this like a parameter. A parameter stays what you sent. this changes with the style of the call. In debugging, look at the first line: is the dot on the object whose field you want. If you must hand the method to setTimeout or a button, write a wrapper. The DOM chapter will simulate a button. For now it is a plain object.

Inside a nested function, this can differ if that function is a normal function. const self = this inside a method is an old pattern. An inner arrow keeps the outer this, so self is less needed. An inner arrow locks this to the method's this. That is useful when you write a small helper inside a method. The sample has no inner function. One level is enough. When this confuses you, write the call back as cart.add(2).

## 3. Nesting

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy jaisa order id aur qty ko ek object mein rakh sakta hai. Yeh Swiggy ka private order nahi hai, sirf seekhne ka example hai.
en: An order like Swiggy can keep an id and a qty in one object. This is a teaching example, not a private order from Swiggy.
:::

:::steps
title: Nesting
subtitle: Like Swiggy showing an order and items
nodes: Order | Items | Price
captions: object | array | map
pill: ok | focus
step: 1. Order | The order is an object. | focus: 0
step: 2. Items | items is an array. | focus: 1
step: 3. Price | map reads each item.price. | focus: 2
:::

### 3.1 An array inside an object

:::steps
title: An array inside an object
subtitle: Like Swiggy and An array inside an object
nodes: Order | Items | Price
captions: object | array | map
pill: ok | focus
step: 1. Order | The order is an object. | focus: 0
step: 2. Items | items is an array. | focus: 1
step: 3. Price | map reads each item.price. | focus: 2
:::

const order = { id: "A1", items: [{ name: "idli", price: 40 }, { name: "dosa", price: 80 }] }. order.items is an array. order.items[0].price is 40. map: order.items.map((item) => item.price) gives [40, 80]. Optional chaining item?.price gives undefined on a missing item, and does not throw. ?. and ?? connect to the operators chapter. ?. stops on null or undefined. It does not stop on price 0, because 0 is not nullish. Remember the difference between ?? and ?. here too.

A deep copy JSON.parse(JSON.stringify(order)) works only on JSON-safe data. Functions, undefined, and symbols drop out. At the start, mutate carefully or build a new items list with slice. order.items = order.items.map(...) assigns a new array. The object stays the same. const order allows that assignment because the name order did not change. The bug in a nested update is a shared reference. Do not let two orders share one items array. Give each order its own array.

### 3.2 A list of objects

:::steps
title: A list of objects
subtitle: Like Swiggy and A list of objects
nodes: Array | find | Total
captions: many | one | sum
pill: ok | focus
step: 1. Many | An array holds many orders. | focus: 0
step: 2. find | find gives the first match. | focus: 1
step: 3. Total | reduce or a loop adds the prices. | focus: 2
:::

const orders = [{ id: "A1", qty: 2 }, { id: "B2", qty: 1 }]. find((row) => row.id === "B2") gives that object, not a copy. If you change its qty, it changes inside the array too. That is sometimes useful and sometimes a bug. If you want a new object, build it with spread: { ...row, qty: row.qty + 1 }. Spread is one level. A new list with map: orders.map((row) => row.id === "B2" ? { ...row, qty: row.qty + 1 } : row). Old row objects that do not match stay as they were.

A total: orders.reduce((sum, row) => sum + row.qty, 0). The starting 0 is required on an empty array, or reduce throws. for...of is fine too. Do not turn an object into an array only because a loop feels easier. Object.keys(order) gives an array of keys. Object.values gives values. Object.entries gives pairs. You can loop an object with those. Do not depend on key order when there is logic. The sample files do not use entries. Dot and a method are enough for this chapter's output.

## 4. Names and structure

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy jaisa order id aur qty ko ek object mein rakh sakta hai. Yeh Swiggy ka private order nahi hai, sirf seekhne ka example hai.
en: An order like Swiggy can keep an id and a qty in one object. This is a teaching example, not a private order from Swiggy.
:::

:::steps
title: Names and structure
subtitle: Like Swiggy showing a clear field
nodes: Noun | One | Same
captions: id | job | everywhere
pill: ok | focus
step: 1. Noun | A field is a noun, such as qty. | focus: 0
step: 2. One job | One field, one value. | focus: 1
step: 3. Same spelling | Keep the HTML name and the key the same when it comes from a form. | focus: 2
:::

### 4.1 A field name

:::steps
title: A field name
subtitle: Like Swiggy and A field name
nodes: Noun | One | Same
captions: id | job | everywhere
pill: ok | focus
step: 1. Noun | A field is a noun, such as qty. | focus: 0
step: 2. One job | One field, one value. | focus: 1
step: 3. Same spelling | Keep the HTML name and the key the same when it comes from a form. | focus: 2
:::

Keep short nouns such as id, qty, and price. Do not keep data, info, or temp. They say nothing. A boolean field should be isPaid or paid, not flag. A method should be a verb: add, total, rename. The difference between a field and a method shows in the call: order.id is a value, cart.add(1) is a job. Do not give them the same kind of name. In the sample, cart.items is a field and add is a method. A reader understands right after the dot. That naming becomes constructor fields in the class chapter.

JSON.stringify(order) makes a string that can go over the network. Function fields drop. A Date becomes a string. undefined fields disappear. JSON.parse gives an object back, without methods. So do not save a method with the data. Keep the data object separate and the behavior in the method. The sample keeps data fields and one method. It does not stringify. When you send an API, send only data. The method is written again on the server. It does not travel in JSON.

### 4.2 A small object

:::steps
title: A small object
subtitle: Like Swiggy and A small object
nodes: Few fields | Method | Return
captions: id qty | add | number
pill: ok | focus
step: 1. Few fields | Start with two or three fields. | focus: 0
step: 2. Method | One method changes one field. | focus: 1
step: 3. Return | The method returns the new number. | focus: 2
:::

A large object holds everything and cannot be read. id, qty, and items are enough on an order. An address can be its own object: order.address.city. One level of depth is fine. Three levels, order.user.address.city, get hard. Optional chaining saves a crash there and can also hide missing data. Keep the structure clear first. The sample cart has only items and add. An object that small explains the whole chapter. In the assignment, add a price field and write a total method.

The objects chapter stops here. Ahead, the DOM is a tree you will think of like objects, but it belongs to the browser. The runnable files will still be plain objects. this stays the same: the object behind the dot. An array of objects will run through map and find. A class will later give this method a syntax. For now a literal and a method are enough. The sample outputs are A1, A1, 3 and 2, 3. The first file has three lines, the second two. Predict them, then run.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: An object is a group of keys and values. | An object groups keys and values.
line: Use brackets when the key is a variable. | Brackets when the key is a variable.
line: const blocks the name, not the fields. | const blocks the name, not the fields.
line: In a method call, this is the object before the dot. | this is the object before the dot.
line: A naked call drops this. | A naked call drops this.
line: find returns the same object, not a copy. | find returns the same object, not a copy.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. A literal.** const order = { id: "A1", qty: 2 } is a literal. id and qty are keys. Quotes are required when the key has a space or a dash. { "pin code": "411001" } is read with brackets, not a dot, because a dot wants one token. Shorthand { id } works when a variable's name is the key. Method shorthand add(count) {} drops the function keyword. The sample method uses that shorthand. A trailing comma is allowed and keeps a git diff clean.
- **2. A method and this.** add(count) { this.items += count; return this.items; } is a method. cart.add(2) adds 2 into items, which started at 0, and returns 2. The second call adds 1 and gives 3. Writing this.items is required. If you write only items, it looks for a parameter or an outer name, not the field. The sample prints 2 and 3. Method shorthand is not an arrow. If it were an arrow, this would not be cart. The functions chapter said this. Keep a method as a normal function.
- **3. Nesting.** const order = { id: "A1", items: [{ name: "idli", price: 40 }, { name: "dosa", price: 80 }] }. order.items is an array. order.items[0].price is 40. map: order.items.map((item) => item.price) gives [40, 80]. Optional chaining item?.price gives undefined on a missing item, and does not throw. ?. and ?? connect to the operators chapter. ?. stops on null or undefined. It does not stop on price 0, because 0 is not nullish. Remember the difference between ?? and ?. here too.
- **4. Names and structure.** Keep short nouns such as id, qty, and price. Do not keep data, info, or temp. They say nothing. A boolean field should be isPaid or paid, not flag. A method should be a verb: add, total, rename. The difference between a field and a method shows in the call: order.id is a value, cart.add(1) is a job. Do not give them the same kind of name. In the sample, cart.items is a field and add is a method. A reader understands right after the dot. That naming becomes constructor fields in the class chapter.

## Practice Questions

1. Why are order.id and order["id"] the same?

:::answer
**Answer:** Both read the id field. Brackets are for when the key is a variable.

1. order.key looks for a field named key, not id.
2. The sample's second line is A1 through brackets.
3. A missing key is undefined.

**Edges:** A key with a space is not read with a dot.
:::

2. Why does const order allow field changes?

:::answer
**Answer:** const blocks the name. order.qty = 3 does not change the name.

1. order = {} is an error.
2. delete removes the key.
3. Setting undefined does not remove the key.

**Edges:** The in operator checks the key, not the value.
:::

3. What is this in cart.add(2)?

:::answer
**Answer:** cart, because the call used a dot.

1. this.items is the field.
2. The first call returns 2.
3. The second call returns 3.

**Edges:** A naked call does not leave this as cart.
:::

4. Why not an arrow method?

:::answer
**Answer:** An arrow does not take this from the call. A method needs a normal function.

1. Shorthand add(count) {} is a normal function.
2. A wrapper () => cart.add(1) holds cart.
3. bind locks this.

**Edges:** An inner arrow keeps the method's this.
:::

5. Why does find not give a copy of the object?

:::answer
**Answer:** It returns the same object that is in the array. Change qty and it changes inside the array too.

1. Build a new object with spread.
2. map can build a new list.
3. Do not give two orders one items array.

**Edges:** A JSON deep copy drops functions.
:::

6. Why does ?. not stop on price 0?

:::answer
**Answer:** 0 is not nullish. ?. stops only on null and undefined.

1. item?.price is undefined when item is missing.
2. ?? does not replace 0 either.
3. || does replace 0.

**Edges:** A three-level chain can hide missing data.
:::

## Assignment

Run OrderFields.js and match A1, A1, and 3. Then print the difference between order.key and order[key] when key is id. Run CartMethod.js and match 2 and 3. Pull add off with const add = cart.add, call it naked, and note the error or the wrong this. Show a correct call with the wrapper () => cart.add(1). Build an orders array, find B2, change qty with spread, and show the old object's qty unchanged. In a note, write that this comes from the dot.

## Q&A

:::qa
When do dot and bracket differ?
---
When the key is written in the code, dot is fine. When the key is a variable, has a space, or is a number, you need brackets. order.key looks for a field named key, not the variable key.

The sample's first line is A1 by dot and the second is A1 by brackets. The qty update is 3. A missing key gives undefined. It does not throw.
:::

:::qa
Who sets this in a method call?
---
The call site. cart.add(2) sets this to cart. The definition does not. A naked call drops this. That is why this is not a parameter.

An arrow method does not take this. Use normal shorthand. For a callback, use () => cart.add(1) or bind. The sample calls cart.add directly.
:::

:::qa
Why does const not freeze an object?
---
const blocks the binding. Fields can change. order = {} is an error. order.qty = 3 is valid. delete removes a key. Setting undefined does not remove the key.

A shared reference shows one array to two names. Build a new object with spread when the old one must stay safe. A JSON copy drops methods.
:::

:::qa
How does optional chaining treat 0?
---
?. stops on null and undefined. It does not stop on 0, because 0 is not nullish. ??. || replaces 0. Do not put || on an amount.

item?.price is undefined on a missing item and does not throw. A long chain can hide missing data. Keep the structure clear first.
:::

:::qa
Why is find not a copy?
---
find gives the same object that sits inside the array. Change a field and it changes inside the list too. A new object is { ...row, qty: row.qty + 1 }.

map can build a new list and give a new object only to the matched row. Two orders should not share one items array.
:::

:::qa
Why does JSON not carry methods?
---
stringify drops functions, undefined, and symbols. parse gives a data object, not methods. Behavior is written again on the server.

Do not make one blob of data and methods. The sample keeps data fields and one method. It does not stringify. Send only data on an API.
:::

