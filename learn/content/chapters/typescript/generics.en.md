---
title: Generics
slug: generics
section: typescript
code: js
description: "A type parameter remembers the caller's type. It is different from any. A constraint asks for a minimum shape, and the type is erased at runtime."
tags: [typescript, generics, constraint, erasure]
---

## Introduction

Start with the definition, then place it on a real screen. This definition is A generic. A generic is a type parameter, often called T, that lets one function keep the caller's type instead of falling back to any. A Flipkart helper can return the first SKU string or the first numeric price, and the checker still knows which call is which. If you can replace the parameter with any and lose no safety, you did not need the generic. If the calls disagree, you did. The parameter is compile time. After erasure the JavaScript only has values, so a list from the network still needs a runtime guard. When you speak, keep the caller's type separate from any.

In review, hunt for this pattern first. A generic is added to every function so the file looks advanced. A single concrete type is easier to read, and a useless parameter becomes noise. Write the real type first. Introduce T only when a second call needs a different type and the link between input and output matters. A Flipkart formatter that only accepts SKU strings should say string, not a type parameter with one use. A generic links an input type to an output type. If there is only one type, I write that type.

## 1. Instead of any

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles the first item of a product list and a lookup by id. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Instead of any
subtitle: Like Flipkart showing how one helper remembers the type of many lists
nodes: List | any | Bug
captions: items | open | later
pill: ok | focus
step: 1. List | The list might be strings or numbers. | focus: 0
step: 2. any | any leaves both open. | focus: 1
step: 3. Bug | A misuse slips out later with no mark. | focus: 2
:::

### 1.1 The problem with any

:::steps
title: The problem with any
subtitle: Like Flipkart and The problem with any
nodes: List | any | Bug
captions: items | open | later
pill: ok | focus
step: 1. List | The list might be strings or numbers. | focus: 0
step: 2. any | any leaves both open. | focus: 1
step: 3. Bug | A misuse slips out later with no mark. | focus: 2
:::

any loses the link is the idea to name first. If first is typed as returning any, a SKU string and a price number become the same unknown mush after the call. A Flipkart row that prints a SKU and a row that adds a price cannot share an any result without extra checks. Assign the result to a string variable in your head. any allows it even when the list was numbers. That is the bug any hides at compile time. No runtime exception is required for the types to be wrong. When you speak, keep a linked type separate from any.

Retire this slip before it becomes a habit. The helper is annotated any because the author wanted it to accept both lists today. Acceptance was the goal, and the loss of the return type was not noticed until a later line. Use a type parameter so the return matches the item, and keep any off the helper. A catalogue helper should hand a string SKU back to a string caller and a number back to a number caller. any accepts every list and forgets the item. A generic accepts the list and remembers the item.

### 1.2 A type parameter

:::steps
title: A type parameter
subtitle: Like Flipkart and A type parameter
nodes: T | Return | Empty
captions: item | same | reject
pill: ok | focus
step: 1. T | T is the type of the list item. | focus: 0
step: 2. Return | The return is also T. | focus: 1
step: 3. Empty | An empty list prints rejected. | focus: 2
:::

Give the picture a name before you touch the tools. The name is T. T stands for the item type of this call. On a string list T is string, and on a number list T is number. The Flipkart sample prints narrowed:sku-a for a string list and narrowed:2 for a number list. The empty list prints rejected, because there is no first item whose type you could return. A checker uses T at compile time. The sample uses a runtime length test so the print matches the safe branch. When you speak, keep T on this call separate from the value that prints.

Say the trap out loud so you can hear it. first returns items[0] even when the length is zero, and the caller treats undefined as a SKU. The type parameter does not invent an item. An empty list has no T to hand back. Check the length, return a clear empty case, and only then read index zero. The sample's third line is rejected, which keeps a blank SKU off the product row. A generic first still has an empty-list case. T does not mean an item exists.

This file is plain Node. The first item prints only when the list is not empty. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js FirstItem.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function first(items) {
  if (!Array.isArray(items) || items.length === 0) return "rejected";
  return "narrowed:" + items[0];
}
console.log(first(["sku-a", "sku-b"]));
console.log(first([2, 4]));
console.log(first([]));
```

**Expected output**

```output
narrowed:sku-a
narrowed:2
rejected
```

## 2. A box

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles the first item of a product list and a lookup by id. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: A box
subtitle: Like Flipkart showing how a wrapper remembers the type inside
nodes: In | Hold | Out
captions: value | box | same
pill: ok | focus
step: 1. In | The value that goes in has type T. | focus: 0
step: 2. Hold | The box holds that type. | focus: 1
step: 3. Out | On the way out the type stays the same. | focus: 2
:::

### 2.1 Wrap and read

:::steps
title: Wrap and read
subtitle: Like Flipkart and Wrap and read
nodes: In | Hold | Out
captions: value | box | same
pill: ok | focus
step: 1. In | The value that goes in has type T. | focus: 0
step: 2. Hold | The box holds that type. | focus: 1
step: 3. Out | On the way out the type stays the same. | focus: 2
:::

One case you can retell is enough to show that you understand A generic box. A generic box stores T and returns T, so a string in a box does not come out as a number. A Flipkart cart line can box a SKU string, and the code that opens the box still sees a string. If the get method is typed as any, the box forgot its promise. If it is typed as T, the promise holds. This is a compile-time promise. At runtime the box is just an object holding a value. When you speak, keep the value in separate from the value out.

Write the wrong move down, then replace it. The box is reused to store a number after it was created for a string SKU. One variable cannot honestly be both promises unless the type was any. Make a new box for the number, or type the box as a union on purpose if both are legal. A SKU box and a price box on a Flipkart card should be two values, not one overwritten slot. A box of T returns T. If I need another type, I use another box.

### 2.2 A list helper

:::steps
title: A list helper
subtitle: Like Flipkart and A list helper
nodes: Input | Output | Link
captions: T array | T | same
pill: ok | focus
step: 1. Input | The input is an array of T. | focus: 0
step: 2. Output | The output is one T. | focus: 1
step: 3. Link | The link between them is the generic. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The link. The useful part of a generic helper is the link: the output type is decided by the input type of this call. A Flipkart search that maps products to ids should return an array of the id type, not a fresh any array. Cover the function body and look only at the signature. You should still know what comes out. If the signature says any, the body can still be careful and the caller remains unsafe. When you speak, keep the signature separate from the call site.

In review, hunt for this pattern first. The input is T and the output is hard-coded as string, so a number list pretends to return text. The link was broken on purpose, and the parameter no longer describes the return. Return T, or return a different named parameter if the output is a transformed type. Mapping a product to its id string is a transformation. Name the input type and the output type separately if they differ. A generic earns its place when the signature shows how input and output are tied.

## 3. A constraint

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles the first item of a product list and a lookup by id. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: A constraint
subtitle: Like Flipkart showing how a helper gets a minimum shape with an id
nodes: Need | Found | Miss
captions: id | sku-2 | missing
pill: ok | focus
step: 1. Need | The helper needs at least an id. | focus: 0
step: 2. Found | A found id prints as narrowed. | focus: 1
step: 3. Miss | A miss prints missing. | focus: 2
:::

### 3.1 extends a shape

:::steps
title: extends a shape
subtitle: Like Flipkart and extends a shape
nodes: Need | Found | Miss
captions: id | sku-2 | missing
pill: ok | focus
step: 1. Need | The helper needs at least an id. | focus: 0
step: 2. Found | A found id prints as narrowed. | focus: 1
step: 3. Miss | A miss prints missing. | focus: 2
:::

A constraint is the idea to name first. A constraint such as extends a shape with id says T may be richer, but it must have the fields you read. The Flipkart sample finds sku-2 because that object has a matching id, and it prints narrowed:sku-2. Pass a string where an array is required. The sample prints rejected, which is the runtime form of a failed constraint. At compile time the constraint stops you from calling find on items that have no id. any would have allowed the call. When you speak, keep the minimum shape separate from a richer product.

Retire this slip before it becomes a habit. The constraint demands the entire product, including price and title, when the helper only compares id. Callers with a small id object then cannot use a helper that would have worked. Constrain only the fields you read. Let the rest of the product stay flexible. A wishlist row and a cart row can both be found by id if both have an id, even when their other fields differ. A constraint should be the smallest shape I actually read, not the biggest object in the app.

This file is plain Node. A constraint-style check reads id only when the item is an object. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js FindById.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function findById(items, id) {
  if (!Array.isArray(items)) return "rejected";
  for (const item of items) {
    if (item && typeof item === "object" && item.id === id) return "narrowed:" + item.id;
  }
  return "missing";
}
console.log(findById([{ id: "sku-1" }, { id: "sku-2" }], "sku-2"));
console.log(findById([{ id: "sku-1" }], "sku-9"));
console.log(findById("nope", "sku-1"));
```

**Expected output**

```output
narrowed:sku-2
missing
rejected
```

### 3.2 A bad value stays out

:::steps
title: A bad value stays out
subtitle: Like Flipkart and A bad value stays out
nodes: Call | Guard | Id
captions: check | runtime | narrow
pill: ok | focus
step: 1. Call | A bad call stops at compile time. | focus: 0
step: 2. Guard | An outside list still needs a runtime guard. | focus: 1
step: 3. Id | Read id only when the item is an object. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Two gates. The constraint is the compile-time gate, and a runtime guard is the second gate for data the checker never saw. FindById rejects the string nope before it loops, and it returns missing when the id is simply not in the list. Those are different results. rejected means the container was wrong. missing means the container was right and the id was absent. A generic cannot replace that second gate, because erasure removed T before the JSON arrived. When you speak, keep rejected separate from missing.

Say the trap out loud so you can hear it. A missing id and a bad container both return null, so the caller cannot tell them apart. One empty result hides two causes, and the UI shows the same blank for both. Use different results, such as rejected and missing, and handle each one on the screen. A Flipkart search should say the query was malformed, or say the SKU is not in the catalogue. Those are different sentences. I keep rejected and missing apart, because a bad container and an absent id are different events.

## 4. When to write one

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles the first item of a product list and a lookup by id. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: When to write one
subtitle: Like Flipkart showing write a generic when the link is real
nodes: Identity | First | Link
captions: same | item | T
pill: ok | focus
step: 1. Identity | Identity gives the same value back. | focus: 0
step: 2. First | first gives the first item back. | focus: 1
step: 3. Link | In both, the output is tied to the input. | focus: 2
:::

### 4.1 Identity and first

:::steps
title: Identity and first
subtitle: Like Flipkart and Identity and first
nodes: Identity | First | Link
captions: same | item | T
pill: ok | focus
step: 1. Identity | Identity gives the same value back. | focus: 0
step: 2. First | first gives the first item back. | focus: 1
step: 3. Link | In both, the output is tied to the input. | focus: 2
:::

One case you can retell is enough to show that you understand Small generics. Identity and first are the small generics worth knowing, because each one has an obvious link from input to output. A Flipkart debug helper that echoes a SKU should return that SKU's type, which is identity in miniature. If you cannot say the link in one sentence, the generic is probably early. You will meet the same idea in array map. The callback's return becomes the output item type. When you speak, keep identity separate from first.

Write the wrong move down, then replace it. A beginner copies a generic signature from a library page without a second call site. The signature is legal and unused, so it adds words without a second type to justify them. Wait until two call sites need the link. Then lift the concrete type into T. One Flipkart page that only lists SKU strings does not need a generic catalogue helper yet. I add a generic when a second type appears and the output must follow the input.

### 4.2 When not to add one

:::steps
title: When not to add one
subtitle: Like Flipkart and When not to add one
nodes: One | Two | Guard
captions: type | calls | still
pill: ok | focus
step: 1. One | When there is one type, write it directly. | focus: 0
step: 2. Two | Think about T when two calls bring different types. | focus: 1
step: 3. Guard | Still write a guard for network data. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Skip the parameter. Skip the type parameter when the function's types are concrete and stable, because the reader should see string or number directly. A Flipkart label that always formats a rupee number should say number in, string out, with no T in the signature. Read the signature aloud. If T appears once and never changes the story, delete it. Generics are a compile-time tool. They do not validate JSON, and they do not replace the empty-list check. When you speak, keep a concrete signature separate from a decorative T.

In review, hunt for this pattern first. Three type parameters are added so a simple price formatter looks like a library. Each extra parameter is a question the caller must answer, even when only one answer exists. Delete parameters that have only one real choice, and keep a constraint only on fields you read. A rupee formatter with three parameters forces every Flipkart call site to pass noise. I use a generic to keep a real link. I do not use it as decoration.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A generic remembers the caller's type, and any forgets it. | any turns the check off. A generic does not.
line: An empty list has no first item to return. | T does not invent an item.
line: A box of T returns T. | What went in should be what comes out.
line: A constraint is the smallest shape I read. | If you only need an id, do not demand the whole product.
line: rejected and missing are different results. | A bad container and an absent id are different.
line: I add a generic when a second type needs the same link. | When there is one type, write it directly.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Instead of any.** any loses the link is the idea to name first. If first is typed as returning any, a SKU string and a price number become the same unknown mush after the call. A Flipkart row that prints a SKU and a row that adds a price cannot share an any result without extra checks. Assign the result to a string variable in your head. any allows it even when the list was numbers. That is the bug any hides at compile time. No runtime exception is required for the types to be wrong. When you speak, keep a linked type separate from any.
- **2. A box.** One case you can retell is enough to show that you understand A generic box. A generic box stores T and returns T, so a string in a box does not come out as a number. A Flipkart cart line can box a SKU string, and the code that opens the box still sees a string. If the get method is typed as any, the box forgot its promise. If it is typed as T, the promise holds. This is a compile-time promise. At runtime the box is just an object holding a value. When you speak, keep the value in separate from the value out.
- **3. A constraint.** A constraint is the idea to name first. A constraint such as extends a shape with id says T may be richer, but it must have the fields you read. The Flipkart sample finds sku-2 because that object has a matching id, and it prints narrowed:sku-2. Pass a string where an array is required. The sample prints rejected, which is the runtime form of a failed constraint. At compile time the constraint stops you from calling find on items that have no id. any would have allowed the call. When you speak, keep the minimum shape separate from a richer product.
- **4. When to write one.** One case you can retell is enough to show that you understand Small generics. Identity and first are the small generics worth knowing, because each one has an obvious link from input to output. A Flipkart debug helper that echoes a SKU should return that SKU's type, which is identity in miniature. If you cannot say the link in one sentence, the generic is probably early. You will meet the same idea in array map. The callback's return becomes the output item type. When you speak, keep identity separate from first.

## Practice Questions

1. How is a generic different from any?

:::answer
**Answer:** A generic is a type parameter that remembers the caller's type, while any turns the check off.

1. first keeps a string on strings and a number on numbers.
2. any collapses both into one open type.
3. Reject an empty list as its own case.

**Edges:** A generic does not bring the type back at runtime.
:::

2. What does a first function promise?

:::answer
**Answer:** first keeps the same type as the list item, provided the list is not empty.

1. sku-a is the first item of a string list.
2. 2 is the first item of a number list.
3. An empty list prints rejected.

**Edges:** Without a length check the first item can be undefined.
:::

3. What does a generic box mean?

:::answer
**Answer:** A box remembers a type parameter, so the value that comes out keeps the type that went in.

1. If a string went in, a string should come out.
2. A box of any does not remember that.
3. That memory is compile time, and runtime only has the value.

**Edges:** Changing the type inside the box breaks the promise.
:::

4. What does a constraint stop?

:::answer
**Answer:** A constraint says the type parameter has at least an id, so find is allowed to read that field.

1. sku-2 is found because the object has an id.
2. A missing id prints missing.
3. A string input is rejected because it is not an array.

**Edges:** Reading id without a constraint becomes as open as any.
:::

5. When should you skip a generic?

:::answer
**Answer:** If a helper always takes a string, write string directly and do not add a type parameter.

1. A parameter is useful when two calls bring different types.
2. The name T on a single type tires the reader.
3. Write a concrete type first, and make it generic when a second type appears.

**Edges:** A generic does not make a file serious. A need does.
:::

6. Where is a generic at runtime?

:::answer
**Answer:** A generic lives at compile time, and the emitted JavaScript does not contain the type parameter.

1. The checker stops a bad push in the source.
2. At runtime the list has values, not T.
3. A list from outside still needs a guard.

**Edges:** A JSON array can break the promise a generic made.
:::

## Assignment

Write one small file yourself today and run it. Write a first function that prints the first item of a string list and a number list, and rejects an empty list. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Flipkart. It is your practice, so do not invent a private number.

## Q&A

:::qa
What is the interview definition of a generic?
---
The direct answer is this. A generic is a type parameter that remembers the caller's type, while any turns the check off. first keeps a string on strings and a number on numbers. A small Flipkart scene makes the point concrete. any collapses both into one open type. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A generic does not bring the type back at runtime. It matters because a later review gets stuck on this part. Reject an empty list as its own case. If that part is missing, the happy path still sounds fine and the review fails later. When one helper runs on many lists, use a generic and do not write any.
:::

:::qa
What does an empty list do to a generic helper?
---
The direct answer is this. first keeps the same type as the list item, provided the list is not empty. sku-a is the first item of a string list. A small Flipkart scene makes the point concrete. 2 is the first item of a number list. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Without a length check the first item can be undefined. It matters because a later review gets stuck on this part. An empty list prints rejected. If that part is missing, the happy path still sounds fine and the review fails later. When the list is empty, show a placeholder and do not format an item.
:::

:::qa
How can one box work for both a string and a number?
---
The direct answer is this. A box remembers a type parameter, so the value that comes out keeps the type that went in. If a string went in, a string should come out. A small Flipkart scene makes the point concrete. A box of any does not remember that. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Changing the type inside the box breaks the promise. It matters because a later review gets stuck on this part. That memory is compile time, and runtime only has the value. If that part is missing, the happy path still sounds fine and the review fails later. When you write a wrapper, tie the input type and the output type to the same parameter.
:::

:::qa
What does a constraint that extends a shape with id mean?
---
The direct answer is this. A constraint says the type parameter has at least an id, so find is allowed to read that field. sku-2 is found because the object has an id. A small Flipkart scene makes the point concrete. A missing id prints missing. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Reading id without a constraint becomes as open as any. It matters because a later review gets stuck on this part. A string input is rejected because it is not an array. If that part is missing, the happy path still sounds fine and the review fails later. When you only need an id, do not demand the entire product shape.
:::

:::qa
Why is a generic extra when there is only one type?
---
The direct answer is this. If a helper always takes a string, write string directly and do not add a type parameter. A parameter is useful when two calls bring different types. A small Flipkart scene makes the point concrete. The name T on a single type tires the reader. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A generic does not make a file serious. A need does. It matters because a later review gets stuck on this part. Write a concrete type first, and make it generic when a second type appears. If that part is missing, the happy path still sounds fine and the review fails later. When you only have SKU strings, give the function an array of strings.
:::

:::qa
How do you explain a generic together with erasure?
---
The direct answer is this. A generic lives at compile time, and the emitted JavaScript does not contain the type parameter. The checker stops a bad push in the source. A small Flipkart scene makes the point concrete. At runtime the list has values, not T. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A JSON array can break the promise a generic made. It matters because a later review gets stuck on this part. A list from outside still needs a guard. If that part is missing, the happy path still sounds fine and the review fails later. When data comes from the network, keep it unknown and narrow the id.
:::

