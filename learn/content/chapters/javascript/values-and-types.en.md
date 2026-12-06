---
title: "Values and types"
slug: values-and-types
section: javascript
code: js
description: "JavaScript values, primitives, typeof, and let versus const."
tags: [javascript, types, typeof, const]
---

## Introduction

A JavaScript program works with values. A value is the data sitting on a variable name, such as 40 or "idli". Every value has a type. The type says what kind of value it is: text, a number, or yes and no. You do not write the type the way Java does. JavaScript reads the type from the value. In this chapter you learn primitives, typeof, and let and const. The browser document does not appear here. The files run in Node.

A primitive is a value that is not an object. string, number, boolean, undefined, null, bigint, and symbol are primitives. null means intentionally empty. undefined means no value was given yet. typeof null says "object". That is an old mistake that stayed in the language. Remember it so you do not write the null check the wrong way. The other types are direct. A number can be a decimal, and it is not an exact fraction.

## 1. What a value is

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe jaisa payment screen amount ko number aur status ko string mein rakh sakta hai. Yeh PhonePe ka private code nahi hai, sirf seekhne ka example hai.
en: A payment screen like PhonePe can keep an amount as a number and a status as a string. This is a teaching example, not private code from PhonePe.
:::

:::steps
title: What a value is
subtitle: Like PhonePe showing an amount
nodes: Name | Value | Type
captions: dish | idli | string
pill: ok | focus
step: 1. The name | const creates the name. | focus: 0
step: 2. The value | The value is on the right of equals. | focus: 1
step: 3. The type | The type comes with the value. You do not declare it apart. | focus: 2
:::

### 1.1 Name and value

:::steps
title: Name and value
subtitle: Like PhonePe and Name and value
nodes: Name | Value | Type
captions: dish | idli | string
pill: ok | focus
step: 1. The name | const creates the name. | focus: 0
step: 2. The value | The value is on the right of equals. | focus: 1
step: 3. The type | The type comes with the value. You do not declare it apart. | focus: 2
:::

The statement const dish = "idli" binds the name dish to the string idli. You choose the name. The value is the data. Text inside quotes is a string. 40 without quotes is a number. true and false are booleans, yes and no. Do not put them in quotes, or they become strings. const price = 40 is a number. const price = "40" is a string. They can look alike when printed, and the types differ. The operators chapter will catch that difference with ===.

Keep names in camelCase, such as upiId, and do not put spaces in them. A name cannot start with a number. const and let are keywords, so do not use them as names. If the name was never declared and you read it, strict mode throws. You do not have to write use strict at the top when the file is a module, and assigning to an undeclared name is still a bad habit. Create the name, then give the value, then print. Those three steps are the skeleton of every small file.

This file prints three values: a string, a number, and a boolean. Node runs it, not a browser.

```js Values.js run
// Print a string, a number, and a boolean
const dish = "idli";
const price = 40;
const available = true;
console.log(dish);
console.log(price);
console.log(available);
```

**Expected output**

```output
idli
40
true
```

### 1.2 Printing

:::steps
title: Printing
subtitle: Like PhonePe and Printing
nodes: console | log | Line
captions: object | method | one value
pill: ok | focus
step: 1. console | console exists in Node and in the browser. | focus: 0
step: 2. log | log writes the value to stdout. | focus: 1
step: 3. One line | Each log goes on its own line. | focus: 2
:::

console.log prints a value and moves to the next line. Three separate logs make three lines. One log can take several values separated by commas, on one line, with spaces. The files in this course keep one value per line so the output is easy to match. console.log is not the browser alert. It is text in the terminal or in the devtools console. A comment at the top of the file starts with //. A comment does not run. It is a note for you.

Values.js prints three lines: idli, 40, and true. A number prints without quotes, and a string also shows without quotes in the output. The output has no quotes, so you cannot see the type from that text alone. That is why the next program runs typeof. If you remove console.log, the file ends quietly and the test fails, because the expected output is not empty. Every runnable file has its output written ahead of time.

## 2. Primitives

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe jaisa payment screen amount ko number aur status ko string mein rakh sakta hai. Yeh PhonePe ka private code nahi hai, sirf seekhne ka example hai.
en: A payment screen like PhonePe can keep an amount as a number and a status as a string. This is a teaching example, not private code from PhonePe.
:::

:::steps
title: Primitives
subtitle: Like PhonePe showing a status
nodes: string | number | boolean
captions: text | amount | yes or no
pill: ok | focus
step: 1. Text | A string lives inside quotes. | focus: 0
step: 2. Amount | A number has no quotes. | focus: 1
step: 3. Yes or no | A boolean is true or false. | focus: 2
:::

### 2.1 string, number, and boolean

:::steps
title: string, number, and boolean
subtitle: Like PhonePe and string, number, and boolean
nodes: string | number | boolean
captions: text | amount | yes or no
pill: ok | focus
step: 1. Text | A string lives inside quotes. | focus: 0
step: 2. Amount | A number has no quotes. | focus: 1
step: 3. Yes or no | A boolean is true or false. | focus: 2
:::

A string can be written in double quotes, single quotes, or backticks. Backticks are a template literal and allow an insert such as ${price}. A number can be an integer or a decimal. 0.1 + 0.1 + 0.1 is not 0.3, because a number is a binary fraction. Comparisons surprise you there. Keeping money as integer paise, such as 100 rupees as 10000 paise, avoids that surprise. A boolean is only true or false. The string "yes" is not a boolean.

Use a template literal when you want to place a value inside text. Paid ${price} joins price into the text, and the result is a string, not a number. Joining changes the type. If you need to calculate later, convert the string with Number, and check for NaN. NaN means not a number, and it is still the number type. typeof NaN is number. That is another odd corner that typeof alone does not explain.

### 2.2 null and undefined

:::steps
title: null and undefined
subtitle: Like PhonePe and null and undefined
nodes: undefined | null | Check
captions: missing | empty | not typeof
pill: ok | focus
step: 1. Missing | undefined means no value was given. | focus: 0
step: 2. Empty on purpose | null means empty on purpose. | focus: 1
step: 3. Check directly | Check null with === null, not with typeof. | focus: 2
:::

If you declare a variable and give no value, let status is undefined. A function that does not return gives back undefined. A missing property also gives undefined, in the objects chapter. You write null yourself when there is no amount and that emptiness is on purpose. Do not treat the two as the same. null == undefined is true, because of loose equality. null === undefined is false. Always use ===. typeof null is "object", so typeof value === "object" also catches null. For null, write value === null.

You can think of a small helper: is the value null or undefined. value == null catches both, because loose equality treats them as the same. That is one place where == is used on purpose. Everywhere else, keep ===. Optional chaining and nullish coalescing are in the next operators chapter. For now it is enough that missing and empty are different words. If a payment status is missing, look for a bug. If the status is null, the user has not paid yet, and that can be a valid state.

## 3. typeof

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe jaisa payment screen amount ko number aur status ko string mein rakh sakta hai. Yeh PhonePe ka private code nahi hai, sirf seekhne ka example hai.
en: A payment screen like PhonePe can keep an amount as a number and a status as a string. This is a teaching example, not private code from PhonePe.
:::

:::steps
title: typeof
subtitle: Like PhonePe showing a type check
nodes: Operator | String | null
captions: typeof | name | object
pill: ok | focus
step: 1. An operator | typeof sits in front of a value. | focus: 0
step: 2. A string name | The result is always a string, such as number. | focus: 1
step: 3. null lies | typeof null is object. | focus: 2
:::

### 3.1 What typeof says

:::steps
title: What typeof says
subtitle: Like PhonePe and What typeof says
nodes: Operator | String | null
captions: typeof | name | object
pill: ok | focus
step: 1. An operator | typeof sits in front of a value. | focus: 0
step: 2. A string name | The result is always a string, such as number. | focus: 1
step: 3. null lies | typeof null is object. | focus: 2
:::

typeof is an operator, not a function call. typeof 40 is the string "number". typeof "idli" is "string". typeof true is "boolean". typeof undefined is "undefined". A function reports "function", even though a function is an object. An array reports "object". You check an array with Array.isArray, not with typeof. Learn these limits so you do not treat typeof as the answer to every question. It gives one name, not the whole story.

Typeof.js prints five lines: string, number, boolean, undefined, and object. The last line is null. If you say in an interview that typeof null is null, that is wrong. The right line is: null is a primitive and typeof returns object for it. The sample file shows exactly that. Match yourself to the output, not to memory. When the result is object, ask the next question: is this null, an array, or actually an object.

typeof returns a string name. On null it says object. That is an old language mistake, not yours.

```js Typeof.js run
// typeof reports a string name for a value
console.log(typeof "idli");
console.log(typeof 40);
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null);
```

**Expected output**

```output
string
number
boolean
undefined
object
```

### 3.2 bigint and symbol

:::steps
title: bigint and symbol
subtitle: Like PhonePe and bigint and symbol
nodes: bigint | symbol | Later
captions: huge | unique key | rare at first
pill: ok | focus
step: 1. Huge integers | A bigint is written like 20n. | focus: 0
step: 2. Unique key | A symbol is a unique name. | focus: 1
step: 3. Later | At the start, string and number are enough. | focus: 2
:::

bigint is for very large integers. 20n is a bigint. You cannot mix it with a normal number without converting. A symbol is a unique key that can be a property name and is never equal to another symbol. Both are real and rare on a first page. Remember them so the typeof list is not incomplete: string, number, bigint, boolean, undefined, symbol, object, and function. null hides under object in that list. It is a separate type whose typeof tells a lie.

You want bigint when an integer is bigger than 2 to the 53, such as some scientific ids. Payment amounts are not in that range, so a number or integer paise is enough. You want a symbol when you need a property that will not collide with a string key from another file. Do not force either into the first file. Know the names, leave them out of the sample, and recognize them when old code uses them. typeof 20n is bigint. typeof Symbol() is symbol.

## 4. let and const

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe jaisa payment screen amount ko number aur status ko string mein rakh sakta hai. Yeh PhonePe ka private code nahi hai, sirf seekhne ka example hai.
en: A payment screen like PhonePe can keep an amount as a number and a status as a string. This is a teaching example, not private code from PhonePe.
:::

:::steps
title: let and const
subtitle: Like PhonePe showing a fixed id
nodes: const | let | Block
captions: fixed binding | new value | scope
pill: ok | focus
step: 1. Fixed binding | const cannot give the name a new value. | focus: 0
step: 2. New value | let can give the name a new value. | focus: 1
step: 3. Block scope | Both stay inside the curly braces. | focus: 2
:::

### 4.1 const is not reassigned

:::steps
title: const is not reassigned
subtitle: Like PhonePe and const is not reassigned
nodes: const | let | Block
captions: fixed binding | new value | scope
pill: ok | focus
step: 1. Fixed binding | const cannot give the name a new value. | focus: 0
step: 2. New value | let can give the name a new value. | focus: 1
step: 3. Block scope | Both stay inside the curly braces. | focus: 2
:::

You cannot assign a const binding again. const id = "UPI1"; id = "UPI2" is an error. let id = "UPI1"; id = "UPI2" works. const does not mean the value is frozen forever. If the value is an object or an array, fields inside it can change. const cart = { count: 1 }; cart.count = 2 is valid. The name cart is still that same object. Only the field changed. If you want a freeze, Object.freeze is separate, and it does not freeze deeply. At the start, use const until you actually need to reassign.

A block is a pair of curly braces, such as the inside of if or for. const is not visible outside that block. The same name can exist in two blocks, and those are different bindings. That is the big difference from var. const inside a loop works when each iteration creates a new binding, which is what let does for a for index. const index = i does not make a new const each iteration if it sits outside the loop. Keep let for an index. Keep const for fixed config.

### 4.2 var is the old one

:::steps
title: var is the old one
subtitle: Like PhonePe and var is the old one
nodes: var | Function | let
captions: old | wide scope | prefer
pill: ok | focus
step: 1. Old keyword | var lives in function scope. | focus: 0
step: 2. Wide | var is visible outside the block too. | focus: 1
step: 3. Prefer let | In a new file, write let or const. | focus: 2
:::

var is the old keyword. It uses function scope, not block scope. var x = 1 inside an if is visible in the rest of the function. let and const are visible only in the block where they were written. var is hoisted, which means the declaration moves up and the value stays undefined until the line. let is hoisted too, but using it before the line is an error. That area is called the temporal dead zone. Do not write var in new code. When an old file shows var, do not read it as if it were let.

A small example: after if (false) { var leaked = 1 }, leaked is undefined, not an error, because var was hoisted in the function. After if (false) { let hidden = 1 }, reading hidden is an error. That difference creates bugs when you copy an old file. A later chapter will show another cost of var, one shared binding. For now only this: new files use let or const, read old files carefully, and confirm a value's name with typeof.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A value has a type that comes with it. | The type comes with the value.
line: Quotes make a string. A bare number is a number. | Quotes make a string.
line: null means empty on purpose. undefined means missing. | null is on purpose. undefined is missing.
line: typeof null says object, and that is a bug. | typeof null says object. That is a bug.
line: Use triple equals, not double equals. | Use triple equals.
line: const blocks a new assignment. It does not freeze fields. | const blocks reassignment, not fields.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. What a value is.** The statement const dish = "idli" binds the name dish to the string idli. You choose the name. The value is the data. Text inside quotes is a string. 40 without quotes is a number. true and false are booleans, yes and no. Do not put them in quotes, or they become strings. const price = 40 is a number. const price = "40" is a string. They can look alike when printed, and the types differ. The operators chapter will catch that difference with ===.
- **2. Primitives.** A string can be written in double quotes, single quotes, or backticks. Backticks are a template literal and allow an insert such as ${price}. A number can be an integer or a decimal. 0.1 + 0.1 + 0.1 is not 0.3, because a number is a binary fraction. Comparisons surprise you there. Keeping money as integer paise, such as 100 rupees as 10000 paise, avoids that surprise. A boolean is only true or false. The string "yes" is not a boolean.
- **3. typeof.** typeof is an operator, not a function call. typeof 40 is the string "number". typeof "idli" is "string". typeof true is "boolean". typeof undefined is "undefined". A function reports "function", even though a function is an object. An array reports "object". You check an array with Array.isArray, not with typeof. Learn these limits so you do not treat typeof as the answer to every question. It gives one name, not the whole story.
- **4. let and const.** You cannot assign a const binding again. const id = "UPI1"; id = "UPI2" is an error. let id = "UPI1"; id = "UPI2" works. const does not mean the value is frozen forever. If the value is an object or an array, fields inside it can change. const cart = { count: 1 }; cart.count = 2 is valid. The name cart is still that same object. Only the field changed. If you want a freeze, Object.freeze is separate, and it does not freeze deeply. At the start, use const until you actually need to reassign.

## Practice Questions

1. Why are a string and a number different even when they print alike?

:::answer
**Answer:** "40" is a string. 40 is a number. Quotes change the type.

1. typeof "40" is string.
2. typeof 40 is number.
3. === does not treat them as equal.

**Edges:** true inside quotes becomes a string.
:::

2. What is the difference between null and undefined?

:::answer
**Answer:** undefined is missing. null is empty on purpose.

1. let with no value is undefined.
2. You write null yourself.
3. === keeps them apart.

**Edges:** == shows them as equal. Do not use it.
:::

3. What does typeof null say, and why?

:::answer
**Answer:** It says object. That is an old language mistake.

1. Check null with === null.
2. typeof object also calls an array object.
3. Array.isArray is for an array.

**Edges:** typeof on a function says function.
:::

4. Why does adding 0.1 three times not give 0.3?

:::answer
**Answer:** A number is a binary fraction, not an exact decimal.

1. Keep paise as an integer.
2. Divide into rupees only when you display.
3. Do not trust a direct === 0.3.

**Edges:** bigint is not for decimals.
:::

5. Does const allow a field on an object to change?

:::answer
**Answer:** Yes. const refuses a new value for the name. A field inside can change.

1. const cart = { count: 1 } is valid.
2. cart.count = 2 is valid.
3. cart = {} is an error.

**Edges:** Object.freeze is separate and is not deep.
:::

6. Why do you not write var in a new file?

:::answer
**Answer:** var uses function scope and is visible outside the block. let stays in the block.

1. var inside if leaks outside.
2. Using let before its line is an error.
3. const when you do not need to reassign.

**Edges:** var in an old file is not let.
:::

## Assignment

Build a file like Values.js that prints a string status, a number amount, and a boolean paid. In a second file print typeof of those three and typeof null. The null result will be object. Write in a note that this is a bug. Then make a const id and reassign it so you see the error. After that make const order = { amount: 100 } and change order.amount. Write that the name did not change and the field did. Do not use var.

## Q&A

:::qa
How does JavaScript decide a value's type?
---
The type comes with the value. You do not declare a separate int or string. Quotes make a string, a number literal makes a number, and true or false makes a boolean.

The name is only a binding. const price = "40" does not make a number. Confirm with typeof. A print often makes the two look alike.
:::

:::qa
Which values are primitives?
---
string, number, bigint, boolean, undefined, symbol, and null. null is a primitive even though typeof says object. Functions and arrays are objects.

undefined is missing. null is empty on purpose. == treats them as the same. === does not. Keep === for checks.
:::

:::qa
What is the limit of trusting typeof?
---
It gives one string name. object for null, object for an array, function for a function. Use Array.isArray for an array. Use === null for null.

It is an operator, not a function call. Do not build a whole type system on it. It is a first piece of information.
:::

:::qa
Why is a decimal number not exact?
---
A JavaScript number is an IEEE-754 binary fraction. Adding 0.1 three times does not make 0.3. Keep paise as integer paise.

Divide only when you display. bigint is for large integers, not a shortcut for paise math. Do not run === blind on a decimal.
:::

:::qa
What is the practical difference between const and let?
---
const does not let you reassign the binding. let does. Both are block scoped. const does not freeze fields of an object.

Write const first. When you have a loop counter or a changing total, use let. var leaks with function scope, so do not write it in a new file.
:::

:::qa
What is the temporal dead zone?
---
let and const are hoisted, but reading them before the line is an error. That gap is the temporal dead zone. var gives undefined in that gap.

So keep the declaration above the use. Do not treat var as the replacement for this behavior. New code is let or const.
:::

