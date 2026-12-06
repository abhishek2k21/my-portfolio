---
title: "Basic types"
slug: basic-types
section: typescript
code: js
description: "string, number, boolean, null, undefined, arrays, and objects. any turns the check off, and unknown asks you to narrow first."
tags: [typescript, string, number, unknown]
---

## Introduction

A basic type is the idea to name first. A basic type is a small label, such as string or number, that tells the checker what kind of value a name may hold. A Zomato dish needs a string name, a number price, and a boolean veg flag, and those three labels are already a useful file. Point at one field and say its label before you read the sample output. The labels are compile-time notes. The sample still uses typeof at runtime because the emitted JavaScript only has values. When you speak, keep the label separate from the value.

Retire this slip before it becomes a habit. null and undefined get treated as the same kind of empty. Both print in a confusing way, but a missing field and an explicit empty are different facts. Use undefined for a field that was never set, and null only when you chose an empty on purpose. A dish with no photo has an undefined photo, while a photo that was cleared on purpose can be null. undefined means missing. null means present and empty, and I narrow both before I read them.

## 1. Everyday types

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. In this lesson, it handles a menu item with a name, a price, and a veg flag. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Everyday types
subtitle: Like Zomato showing how a name, a price, and a veg flag keep different labels
nodes: string | number | boolean
captions: name | price | veg
pill: ok | focus
step: 1. string | A name is text, such as idli. | focus: 0
step: 2. number | A price is a number, such as 40. | focus: 1
step: 3. boolean | A veg flag is true or false. | focus: 2
:::

### 1.1 string, number, boolean

:::steps
title: string, number, boolean
subtitle: Like Zomato and string, number, boolean
nodes: string | number | boolean
captions: name | price | veg
pill: ok | focus
step: 1. string | A name is text, such as idli. | focus: 0
step: 2. number | A price is a number, such as 40. | focus: 1
step: 3. boolean | A veg flag is true or false. | focus: 2
:::

Three labels is the idea to name first. string is text, number is a numeric value, and boolean is only true or false. A Zomato card shows idli as text, 40 as a number of rupees, and true when the dish is vegetarian. The sample prints narrowed:string, narrowed:number, and narrowed:boolean on three lines. A checker would flag a call that passes text where a number is required, before Node runs the file. When you speak, keep text separate from a number.

Retire this slip before it becomes a habit. A price is stored as the string 40 because the input box returned text. The label on the screen and the type in the file are easy to confuse when both look like digits. Keep the raw field as text at the edge, then narrow it to a number before any arithmetic. A menu editor can show 40 in a box and still keep the saved price as a number after the guard. Digits on a screen are still text until a guard narrows them to a number.

This file is plain Node. Each value takes its own branch, and a missing photo is undefined. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js MenuKinds.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function describe(value) {
  if (typeof value === "string") return "narrowed:string:" + value;
  if (typeof value === "number") return "narrowed:number:" + value;
  if (typeof value === "boolean") return "narrowed:boolean:" + value;
  if (value === null) return "narrowed:null";
  if (value === undefined) return "narrowed:undefined";
  return "rejected";
}
const dish = { name: "idli", price: 40, veg: true };
console.log(describe(dish.name));
console.log(describe(dish.price));
console.log(describe(dish.veg));
console.log(describe(dish.photo));
console.log(describe(null));
```

**Expected output**

```output
narrowed:string:idli
narrowed:number:40
narrowed:boolean:true
narrowed:undefined
narrowed:null
```

### 1.2 null and undefined

:::steps
title: null and undefined
subtitle: Like Zomato and null and undefined
nodes: Missing | Empty | Guard
captions: undefined | null | both
pill: ok | focus
step: 1. Missing | A field that was never set is undefined. | focus: 0
step: 2. Empty | A value cleared on purpose is null. | focus: 1
step: 3. Guard | Each one needs its own test before you read it. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Empty values. undefined means the value was never provided, and null means someone stored an explicit empty. A Zomato dish with no photo reads undefined, and the sample prints narrowed:undefined for that missing field. Access a key that is not on the object. If the result is undefined, the key was absent. null is a real value you assigned. A checker can require a null check just as it requires an undefined check. When you speak, keep missing separate from explicit empty.

Say the trap out loud so you can hear it. Code calls a method on a photo that might be null. The happy path always had a photo in testing, so the empty path never ran. Narrow away null and undefined before you read a property on that value. A menu card should show a placeholder when the photo is null, and the image tag only when a string remains. I narrow null and undefined before I read a property, because the method is not there on empty.

## 2. Groups

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. In this lesson, it handles a menu item with a name, a price, and a veg flag. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Groups
subtitle: Like Zomato showing how many dishes and one dish's fields are typed
nodes: List | Index | Empty
captions: dishes | zero | length
pill: ok | focus
step: 1. List | An array is a line of values of one kind. | focus: 0
step: 2. Index | The first item sits at index zero. | focus: 1
step: 3. Empty | An empty list has a length of zero. | focus: 2
:::

### 2.1 Arrays

:::steps
title: Arrays
subtitle: Like Zomato and Arrays
nodes: List | Index | Empty
captions: dishes | zero | length
pill: ok | focus
step: 1. List | An array is a line of values of one kind. | focus: 0
step: 2. Index | The first item sits at index zero. | focus: 1
step: 3. Empty | An empty list has a length of zero. | focus: 2
:::

One case you can retell is enough to show that you understand An array type. An array type says that every item shares one label, such as an array of strings for topping names. A Zomato customisation list can be an array of strings, and a price list should not sneak into that same array. Read the first item and ask whether its label matches the array's label. An empty array still has the type. Emptiness is a length of zero, which you handle at runtime. When you speak, keep the item label separate from the length.

Write the wrong move down, then replace it. A list is typed as any array, so a number can sit beside a dish name. The brackets look like a type even when the item label was never written. Write the item label, such as string array, and reject a push that does not match. A toppings list that accepts only strings will not store a rupee amount by mistake. An array type names the item. The length is a separate runtime fact.

### 2.2 Objects

:::steps
title: Objects
subtitle: Like Zomato and Objects
nodes: Field | Key | Shape
captions: name | price | whole
pill: ok | focus
step: 1. Field | Each field has its own type. | focus: 0
step: 2. Key | A key is how you reach that field. | focus: 1
step: 3. Shape | The whole object is the shape of those fields. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is An object type. An object type lists field names and the type of each field, which together are the shape. A Zomato dish shape can require name as string, price as number, and veg as boolean. Cover one field and say its type from memory. Then uncover and compare. A missing key is undefined at runtime. The checker can also say the key is not part of the shape. When you speak, keep a field separate from the whole shape.

In review, hunt for this pattern first. A new key is read, such as calories, even though the shape never listed it. JavaScript returns undefined for an unknown key, so the code looks like it works. Add the field to the shape if it is real, or stop reading a key the shape does not have. A menu card that reads calories on every dish should put calories on the shape, even if it is optional. If I read a key, that key belongs on the shape, or I am guessing.

## 3. Annotations

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. In this lesson, it handles a menu item with a name, a price, and a veg flag. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Annotations
subtitle: Like Zomato showing how a type is written on a variable and a return
nodes: Name | Colon | Value
captions: price | number | 40
pill: ok | focus
step: 1. Name | The variable name can be price. | focus: 0
step: 2. Colon | The type is written after the colon. | focus: 1
step: 3. Value | The value has to match that type. | focus: 2
:::

### 3.1 A variable annotation

:::steps
title: A variable annotation
subtitle: Like Zomato and A variable annotation
nodes: Name | Colon | Value
captions: price | number | 40
pill: ok | focus
step: 1. Name | The variable name can be price. | focus: 0
step: 2. Colon | The type is written after the colon. | focus: 1
step: 3. Value | The value has to match that type. | focus: 2
:::

A variable annotation is the idea to name first. A variable annotation is a colon and a type written beside the name, so the checker can test the first assignment. A Zomato price can be written as a number, and the text forty would then be a compile-time mismatch. Change the assigned value to text in your head. If the checker would mark it, the annotation is doing its job. Inference can also see that 40 is a number. An annotation is still useful when the first value is empty or delayed. When you speak, keep inference separate from an annotation.

Retire this slip before it becomes a habit. The annotation says number, and the value is still the string 40 from a form. The annotation checks the source expression. A form read that is typed loosely still needs a guard. Annotate the saved price as a number, and narrow the form text before you assign it. A menu form can keep the input as string and assign a number only after the parse succeeds. The annotation checks the expression I assign. Input from a form still needs a runtime narrow.

### 3.2 A return annotation

:::steps
title: A return annotation
subtitle: Like Zomato and A return annotation
nodes: Function | Return | Body
captions: priceOf | number | match
pill: ok | focus
step: 1. Function | The function can be named priceOf. | focus: 0
step: 2. Return | The return type is written after the colon. | focus: 1
step: 3. Body | The body has to return that same type. | focus: 2
:::

Give the picture a name before you touch the tools. The name is A return annotation. A return annotation tells the checker what the function must give back, separate from what it accepts. A Zomato helper that reads a dish should return a number price, not the whole dish, if that is the promise. Imagine the body returns the name string. The checker would mark that return if the annotation says number. Callers then trust the label. They should not need to re-check a return that the annotation already fixed. When you speak, keep parameters separate from the return.

Say the trap out loud so you can hear it. The function sometimes returns undefined when the dish is missing, but the annotation says number. The happy return was a number, so the missing-dish path was left untyped in the author's head. Either return a number in every path, or change the annotation to include undefined and handle it at the call. A price lookup for a sold-out dish must not pretend that undefined is a number of rupees. Every return path has to match the annotation, including the path where the dish is missing.

## 4. Loose and strict

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. In this lesson, it handles a menu item with a name, a price, and a veg flag. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Loose and strict
subtitle: Like Zomato showing how any and unknown change the check
nodes: any | Misuse | Search
captions: silent | passes | hits
pill: ok | focus
step: 1. any | The checker goes quiet on any. | focus: 0
step: 2. Misuse | A misuse passes through with no mark. | focus: 1
step: 3. Search | Searching the file for any is the first review. | focus: 2
:::

### 4.1 any turns the check off

:::steps
title: any turns the check off
subtitle: Like Zomato and any turns the check off
nodes: any | Misuse | Search
captions: silent | passes | hits
pill: ok | focus
step: 1. any | The checker goes quiet on any. | focus: 0
step: 2. Misuse | A misuse passes through with no mark. | focus: 1
step: 3. Search | Searching the file for any is the first review. | focus: 2
:::

One case you can retell is enough to show that you understand any. any is an escape that disables checking for that value, so later lines may misuse it. A Zomato topping typed as any can be a number, and the editor will not mark a call that expects text. Count the any hits in a file. A large count means the checker is absent on those lines. This is still compile time. any does not throw at runtime. It only refuses to warn you. When you speak, keep a warning separate from silence.

Write the wrong move down, then replace it. any is used on a whole dish to finish the file quickly. The red marks disappear, which feels like progress, but the mismatches are still in the source. Type the fields you know, and leave only the truly unknown part for a later narrow. A dish can have a typed name and price even when one extra blob from the server is not shaped yet. any removes warnings. It does not fix the value, and it does not run any code.

### 4.2 unknown asks for a narrow

:::steps
title: unknown asks for a narrow
subtitle: Like Zomato and unknown asks for a narrow
nodes: Hold | Test | Name
captions: unknown | string | podi
pill: ok | focus
step: 1. Hold | unknown lets you hold the value. | focus: 0
step: 2. Test | A string test happens before use. | focus: 1
step: 3. Name | Only a non-empty string becomes a name. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is unknown. unknown means the checker will store the value and refuse to let you use it until you narrow it. A Zomato topping from a loose payload prints narrowed:podi for text, and rejected for a number or an empty string. Try to read a property before the if. In a real checker that line would be marked. The sample is the runtime version of that idea. The print is the branch that survived the test. When you speak, keep holding a value separate from using a value.

In review, hunt for this pattern first. The narrow tests typeof string and then uses an empty string as a topping name. Empty text is still a string, so the type test passes and the product name becomes blank. Require a string and a length greater than zero before you accept the name. The sample prints rejected for an empty string, which keeps a blank topping off the dish. unknown forces a narrow, and the narrow should also reject an empty string when a name is required.

This file is plain Node. A value in the unknown position becomes a name only when it is a non-empty string. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js UnknownTopping.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function toppingName(value) {
  if (typeof value === "string" && value.length > 0) return "narrowed:" + value;
  return "rejected";
}
console.log(toppingName("podi"));
console.log(toppingName(3));
console.log(toppingName(""));
```

**Expected output**

```output
narrowed:podi
rejected
rejected
```

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A name is text, a price is a number, and veg is true or false. | Three labels stay apart. That is the base of a menu item.
line: undefined means missing, and null means empty on purpose. | Both look empty, and the meanings differ.
line: An array type names the item, and the length is separate. | Do not merge the item type with the length.
line: If I read a key, that key belongs on the shape. | A key you read should be part of the shape.
line: Every return path has to match the annotation. | The happy path alone does not make the annotation true.
line: unknown makes me narrow before I use the value. | any turns the check off. unknown does not.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Everyday types.** Three labels is the idea to name first. string is text, number is a numeric value, and boolean is only true or false. A Zomato card shows idli as text, 40 as a number of rupees, and true when the dish is vegetarian. The sample prints narrowed:string, narrowed:number, and narrowed:boolean on three lines. A checker would flag a call that passes text where a number is required, before Node runs the file. When you speak, keep text separate from a number.
- **2. Groups.** One case you can retell is enough to show that you understand An array type. An array type says that every item shares one label, such as an array of strings for topping names. A Zomato customisation list can be an array of strings, and a price list should not sneak into that same array. Read the first item and ask whether its label matches the array's label. An empty array still has the type. Emptiness is a length of zero, which you handle at runtime. When you speak, keep the item label separate from the length.
- **3. Annotations.** A variable annotation is the idea to name first. A variable annotation is a colon and a type written beside the name, so the checker can test the first assignment. A Zomato price can be written as a number, and the text forty would then be a compile-time mismatch. Change the assigned value to text in your head. If the checker would mark it, the annotation is doing its job. Inference can also see that 40 is a number. An annotation is still useful when the first value is empty or delayed. When you speak, keep inference separate from an annotation.
- **4. Loose and strict.** One case you can retell is enough to show that you understand any. any is an escape that disables checking for that value, so later lines may misuse it. A Zomato topping typed as any can be a number, and the editor will not mark a call that expects text. Count the any hits in a file. A large count means the checker is absent on those lines. This is still compile time. any does not throw at runtime. It only refuses to warn you. When you speak, keep a warning separate from silence.

## Practice Questions

1. What is the difference between string, number, and boolean?

:::answer
**Answer:** string is text, number is a numeric value, and boolean is only true or false.

1. Keep a name as string, because it is text.
2. Keep a price as a number, not as a string of digits.
3. Keep a veg flag as boolean, because it has only two values.

**Edges:** Showing 40 on a screen is not proof that the value is a number.
:::

2. Why are null and undefined different?

:::answer
**Answer:** undefined means missing, and null means an empty value stored on purpose.

1. A key that is not on the object is undefined.
2. Write null when emptiness is a decision.
3. Narrow both before you call a method on them.

**Edges:** Having a photo on the happy path does not test the empty path.
:::

3. What does an array type say?

:::answer
**Answer:** An array type says that every item shares one label, and the length is separate.

1. Write the item label, such as string.
2. Do not push a value of a different type.
3. Handle a length of zero separately at runtime.

**Edges:** An empty array still has its type.
:::

4. What is an object shape?

:::answer
**Answer:** An object shape is the list of field names and the type of each field.

1. Put every key you read onto the shape.
2. A missing key returns undefined at runtime.
3. Add a new field such as calories to the shape.

**Edges:** JavaScript keeps running and returns undefined for an unknown key.
:::

5. What does a return annotation check?

:::answer
**Answer:** A return annotation looks at every path and demands the type that was written.

1. Look at both the happy return and the missing return.
2. If undefined is possible, write it in the annotation.
3. The caller has to handle that extra case.

**Edges:** An annotation can be a lie if only the happy path returns a number.
:::

6. Why is unknown safer than any?

:::answer
**Answer:** unknown holds the value and forces a narrowing before use, while any turns the check off.

1. Search for any. Those lines have no warning.
2. Keep a loose payload as unknown.
3. Do not turn an empty string into a name.

**Edges:** A typeof string test can pass and the name can still be blank.
:::

## Assignment

Write one small file yourself today and run it. Build one dish object and print the name, price, veg flag, a missing photo, and null on separate lines. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Zomato. It is your practice, so do not invent a private number.

## Q&A

:::qa
Which basic types fit a menu item?
---
The direct answer is this. A name is a string, a price is a number, and a veg flag is a boolean. Those three labels let the checker reject a text price before any total is computed. A small Zomato scene makes the point concrete. The sample prints narrowed lines for idli, 40, and true, which are the three labels. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A form can still hand you the digits as text, so the saved number needs a guard. It matters because a later review gets stuck on this part. The screen and the type are different facts even when both look like the digits 40. If that part is missing, the happy path still sounds fine and the review fails later. When the box returns text, narrow it to a number before you store the price.
:::

:::qa
Should a missing photo be null or undefined?
---
The direct answer is this. Use undefined when the photo was never set, and null when it was cleared on purpose. They are different facts, and a method call is unsafe on both until you narrow. A small Zomato scene makes the point concrete. A dish object with no photo key prints narrowed:undefined in the sample. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Calling a method on null throws at runtime even if the happy dishes all had photos. It matters because a later review gets stuck on this part. Tests that only build full dishes never enter the empty path. If that part is missing, the happy path still sounds fine and the review fails later. When the photo is null, show a placeholder, and render an image only for a string.
:::

:::qa
What is the difference between an array type and its length?
---
The direct answer is this. The array type names the item, and the length is a runtime count that can be zero. An empty list is still that type. Emptiness does not erase the item label. A small Zomato scene makes the point concrete. Topping names can be an array of strings, and a rupee amount does not belong in that list. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Writing any array keeps the brackets and loses the item label. It matters because a later review gets stuck on this part. The code looks typed because of the brackets, while any has turned the item check off. If that part is missing, the happy path still sounds fine and the review fails later. When you push, the new item has to match the item label, or you reject the push.
:::

:::qa
What happens when you read a key that is not on the shape?
---
The direct answer is this. JavaScript returns undefined at runtime, and a checker can mark the read if the key is not on the shape. Undefined looks like a quiet success, so the bug hides until the UI shows a blank. A small Zomato scene makes the point concrete. Reading calories on every dish means calories belongs on the shape, even as an optional field. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. An optional field can be missing, and you still narrow it before you format it. It matters because a later review gets stuck on this part. Optional means the key may be absent. It does not mean the missing value is a ready string. If that part is missing, the happy path still sounds fine and the review fails later. When the field is missing, show a fallback, and format the value only after it is present.
:::

:::qa
What should you do when the return type is number and the dish can be missing?
---
The direct answer is this. Either every path returns a number, or the annotation includes undefined and the caller handles it. A single happy return does not describe the path where the lookup finds nothing. A small Zomato scene makes the point concrete. A sold-out dish must not pretend that undefined is a price in rupees. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. The caller that forgets the undefined case will format a blank into the menu card. It matters because a later review gets stuck on this part. The annotation is a promise to the caller. A hidden undefined breaks that promise. If that part is missing, the happy path still sounds fine and the review fails later. When the dish is missing, return a clear empty case and let the card show a sold-out line.
:::

:::qa
How would you separate any and unknown in one sentence?
---
The direct answer is this. any turns the check off, and unknown holds the value until you narrow it. Both can appear at a loose boundary, but only unknown keeps the checker involved. A small Zomato scene makes the point concrete. The topping sample accepts podi and rejects a number and an empty string. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A string test alone still accepts blank text, so a name should also require length. It matters because a later review gets stuck on this part. The type string includes the empty string, which is a poor topping name. If that part is missing, the happy path still sounds fine and the review fails later. When the payload is loose, store it as unknown, then narrow to a non-empty string.
:::

