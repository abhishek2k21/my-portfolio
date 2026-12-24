---
title: "Lists and keys"
slug: lists-and-keys
section: react
code: js
description: "map builds an element for each item. The key should be a stable id, not the index, when the list reorders. A random key wipes state."
tags: [react, list, key, map]
---

## Introduction

A list in React is an array of elements—usually built with `.map()`—where each element needs a `key` so React can match the same item across renders. A Flipkart cart containing `Idli` and `Dosa` prints `a:Idli,b:Dosa`, and after reversing the list, those IDs still travel with the same product names. The `key` is not displayed on screen; it is an internal hint to React, so if you need the ID visible, pass it as a normal prop as well. Never call hooks inside `.map()`, because hooks belong at the top level—instead, give each row its own component if it needs local hooks.

Never use the array index as a `key` on a list that can sort, filter, or reorder, or a quantity input can jump to the wrong product. React reuses component state by key, and the index tracks position rather than the product itself. As our index sample shows by printing `0:Idli` and then `0:Dosa` after reversing, position `0` changed identity—always use a stable ID from the data unless the list never reorders, inserts in the middle, or deletes items.

## 1. map

### 1.1 One array

`.map()` walks an array and returns a new array of UI descriptions—one per item—which React renders as children. Flipkart prints `a:Idli,b:Dosa` and then `b:Dosa,a:Idli`, showing that identity stays attached to the product. You still need a single parent element wrapping the mapped list. In real JSX, this looks like `items.map((item) => <Row key={item.id} name={item.name} />)`, keeping the raw data array distinct from the mapped element array.

Do not use `.map()` for side effects like pushing into an external array while ignoring its return value. `.map()` is for building a new array (use `forEach` for side effects outside render), so always return each row element from the `.map()` callback.

This file is a concept model, not the real React or Next runtime. A stable id stays with the name when the list is reversed. Read the print as a stand-in for the screen, because CI does not start the framework.

```js StableKeys.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function line(items) {
  return items.map((item) => item.id + ":" + item.name).join(",");
}
const items = [{ id: "a", name: "Idli" }, { id: "b", name: "Dosa" }];
console.log(line(items));
console.log(line([items[1], items[0]]));
```

**Expected output**

```output
a:Idli,b:Dosa
b:Dosa,a:Idli
```

### 1.2 No hook inside map

Calling a hook inside `.map()` changes how many hooks run whenever the list length changes, which breaks the rules of hooks. A Flipkart page should call `useState` for a filter at the top of the component, then map over products without calling `useState` inside the callback. If each row needs its own quantity state, extract a `Row` component and let each `Row` call `useState` once—every component instance maintains its own hook list, whereas a `.map()` callback is not a component.

Never call `useState` inside `.map()` hoping each product will remember its quantity inside the parent function. Adding or removing a product changes the hook count and breaks React's slot matching—move per-item state into a child `Row` component rendered once per item.

## 2. A stable key

### 2.1 An id key

A stable key is an ID that stays with the item even when its position changes, allowing React to preserve that row's state. Flipkart's stable sample moves `b:Dosa` to the front while its key remains `b`. Keys should come from the data (like `item.id`) rather than a loop counter, and they only need to be unique among siblings—two separate lists can each use their own IDs.

Avoid using `item.name` as a key, because duplicate names collide—two `Dosa` items or two Flipkart rows both named `Case` would trigger warnings and cause React to reuse the wrong row. Always pick a unique, stable sibling ID such as a SKU or database ID.

### 2.2 An index key

Using the array index as a key tells React that whatever sits at position `0` is the same item even after the data reorders. Our Flipkart index sample prints `0:Idli,1:Dosa` and then `0:Dosa,1:Idli`: position `0` swapped products. If a quantity typed on the first row stays stuck on the first row after sorting, the list is keyed by index. Reserve index keys strictly for static or append-only lists whose rows hold no local state.

In code reviews, watch out for `key={index}` copied from a tutorial onto a sortable cart. Because the tutorial list never reordered, the bug stayed hidden—replace `index` with `item.id` before the list supports sorting, filtering, or deleting.

This file is a concept model, not the real React or Next runtime. An index key is tied to the position, so the same index remains when the name moves. Read the print as a stand-in for the screen, because CI does not start the framework.

```js IndexKeys.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function line(items) {
  return items.map((item, index) => index + ":" + item.name).join(",");
}
const items = [{ id: "a", name: "Idli" }, { id: "b", name: "Dosa" }];
console.log(line(items));
console.log(line([items[1], items[0]]));
```

**Expected output**

```output
0:Idli,1:Dosa
0:Dosa,1:Idli
```

## 3. Bad keys

### 3.1 Random

An unstable key changes on every render even when the item did not, forcing React to destroy the row and create a brand-new one. A Flipkart search box inside a row would lose its typed text on every keystroke if its key were `Math.random()`. A key must stay identical for the same item across renders—`Math.random()` and `Date.now()` are unstable, whereas an API ID is stable.

Never add `key={Math.random()}` just to silence a missing-key console warning. The warning disappears while far worse state-loss bugs begin—give the data a real ID and use that instead.

### 3.2 key is not a prop

React uses `key` internally for reconciliation and does not pass it into your component as `props.key`. A Flipkart row that needs to display its SKU must receive both `key={item.id}` and a separate prop like `sku={item.id}`; reading `props.key` inside the row returns `undefined`. Keep `key` on the outermost element returned directly inside the `.map()` callback.

Do not place `key` on an inner `div` inside `Row` while leaving `<Row />` in the `.map()` without a key. React checks the key on the outermost element of the mapped array, so the missing-key warning remains until you write `<Row key={item.id} />`.

## 4. An empty list

### 4.1 Empty is separate

An empty list is a successful response with zero items—it is neither a loading state nor an error. A Flipkart filter that matches nothing should display "no products" rather than leaving a spinner spinning or claiming the network failed. Check `status` first before checking `length`: `.map()` over an empty array renders nothing on its own, so wrap it with a condition that renders your empty message when `status` is ready and `length === 0`.

Do not lump `items === null` and `items.length === 0` into the same branch. `null` typically means not loaded yet, whereas `[]` means loaded with zero results—mixing them makes a Flipkart page say "no products" while the request is still in flight.

### 4.2 How to say it

You can summarise lists and keys clearly in one sentence: map items to elements and key them with a stable ID so component state stays attached to the item when the list reorders. Flipkart's stable vs. index outputs illustrate the point cleanly, and you can add that `key` is not `props.key` and hooks never go inside `.map()`.

Avoid stopping at "keys make the list faster." Performance is a secondary detail—the primary job of keys is preserving state identity across reorders. A Flipkart quantity jumping rows is an identity bug, not a slow render.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: I map items to elements and key them with a stable id. | The id stays with the name.
line: An index key sticks state to a position. | After a sort the quantity can sit on the wrong row.
line: I do not use Math.random as a key. | A new key every render wipes state.
line: The key is not props.key. I pass a separate prop to display the id. | React does not pass the key inward.
line: I do not call hooks inside map. | A row component can have its own hooks.
line: Empty means zero items after a finished load. | Loading and error are different states.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. map.** map is the idea to name first. map walks the array and returns a new array of descriptions, one per item, which React uses as children. Flipkart prints a:Idli,b:Dosa and then b:Dosa,a:Idli, so the identity moved with the product. The parent is one element. The children are the mapped array. You still need one parent around the list. This file is a concept-model. Real JSX looks like `items.map((item) => <Row key={item.id} name={item.name} />)`. When you speak, keep the data array separate from the element array.
- **2. A stable key.** One case you can retell is enough to show that you understand A stable key. A stable key is an id that does not change when the item moves, so React can keep that row's state. Flipkart's stable print moves b:Dosa to the front and the id is still b. The key should come from the data, like item.id, not from the loop counter. Keys must be unique among siblings, not unique in the whole app. Two lists can both use their own ids. When you speak, keep item.id separate from the index.
- **3. Bad keys.** Unstable key is the idea to name first. An unstable key changes even when the item did not, so React destroys the row and creates another. A Flipkart search box inside a row would lose its typed text if the key were Math.random(). A key should be the same string for the same item on the next render. Math.random and Date.now are unstable. An id from the API is stable. When you speak, keep a stable id separate from a random key.
- **4. An empty list.** One case you can retell is enough to show that you understand Empty. An empty list is a successful response with zero items. It is not the loading state and not an error. A Flipkart filter that matches nothing should say no products, not keep a spinner, and not say the network failed. Check status first. If status is loading, do not look at length. If status is ready and length is 0, show empty. map of an empty array renders nothing. You add the message with a condition around it. When you speak, keep loading separate from empty.
- **5. Edge.** Calling a hook inside map breaks the rules.

## Practice Questions

1. How do you show a list with map?

:::answer
**Answer:** map returns an element for each item, and that array becomes the children.

1. Idli and Dosa are separate items.
2. Each item's id stays with its name.
3. The parent is one list.

**Edges:** Calling a hook inside map breaks the rules.
:::

2. Why is a key needed?

:::answer
**Answer:** A key tells React which item is the same item when the list changes, so state stays on the right row.

1. The stable print leads with b:Dosa when the list reverses.
2. The id travels with the name.
3. Without a key React guesses from position.

**Edges:** The key is not text on the screen.
:::

3. When does an index key break?

:::answer
**Answer:** An index key treats position as identity, so after a sort the state can stay on the old position.

1. The first line is 0:Idli,1:Dosa.
2. The reversed list is 0:Dosa,1:Idli.
3. Index 0 is now a different name.

**Edges:** An index can work for a list that only appends.
:::

4. Why is Math.random a bad key?

:::answer
**Answer:** A new key on every render makes React think the item is new, so state and focus are wiped.

1. The key should be stable between renders.
2. Random changes every time.
3. An id from the server is a stable value.

**Edges:** Random is not better than an index.
:::

5. Why do you not read the key prop?

:::answer
**Answer:** The key is for React and does not arrive in the component props, so also pass id if the child must show it.

1. The key is for list reconciliation.
2. The id prop is for the text.
3. Both can be the same value.

**Edges:** props.key is undefined.
:::

6. What should an empty list show?

:::answer
**Answer:** An empty array maps to empty children, so you should show a separate empty message.

1. Check for length zero.
2. Do not leave map in place of an empty message.
3. An error is a different state.

**Edges:** Do not call loading empty.
:::

## Assignment

Write one small file yourself today and run it. Print a two-item list with ids, reverse it, print again, and see that the id stays with the name. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Flipkart. It is your practice, so do not invent a private number.

## Q&A

:::qa
What does map return?
---
The direct answer is this. map returns an element for each item, and that array becomes the children. Idli and Dosa are separate items. A small Flipkart scene makes the point concrete. Each item's id stays with its name. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Calling a hook inside map breaks the rules. It matters because a later review gets stuck on this part. The parent is one list. If that part is missing, the happy path still sounds fine and the review fails later. When you have products, build rows with map and give the key from the id.
:::

:::qa
What does React recognise with a key?
---
The direct answer is this. A key tells React which item is the same item when the list changes, so state stays on the right row. The stable print leads with b:Dosa when the list reverses. A small Flipkart scene makes the point concrete. The id travels with the name. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. The key is not text on the screen. It matters because a later review gets stuck on this part. Without a key React guesses from position. If that part is missing, the happy path still sounds fine and the review fails later. When a row has its own quantity, the key should be the id.
:::

:::qa
What does an index key do when you sort?
---
The direct answer is this. An index key treats position as identity, so after a sort the state can stay on the old position. The first line is 0:Idli,1:Dosa. A small Flipkart scene makes the point concrete. The reversed list is 0:Dosa,1:Idli. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. An index can work for a list that only appends. It matters because a later review gets stuck on this part. Index 0 is now a different name. If that part is missing, the happy path still sounds fine and the review fails later. When the list reorders or deletes, use an id key.
:::

:::qa
What does a new key on every render do?
---
The direct answer is this. A new key on every render makes React think the item is new, so state and focus are wiped. The key should be stable between renders. A small Flipkart scene makes the point concrete. Random changes every time. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Random is not better than an index. It matters because a later review gets stuck on this part. An id from the server is a stable value. If that part is missing, the happy path still sounds fine and the review fails later. When there is no id, add a stable id in the data. Do not use random.
:::

:::qa
Why does React not pass key through to the component?
---
The direct answer is this. The key is for React and does not arrive in the component props, so also pass id if the child must show it. The key is for list reconciliation. A small Flipkart scene makes the point concrete. The id prop is for the text. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. props.key is undefined. It matters because a later review gets stuck on this part. Both can be the same value. If that part is missing, the happy path still sounds fine and the review fails later. When you show a sku, pass a sku prop and also use sku as the key.
:::

:::qa
What does map do on an empty array?
---
The direct answer is this. An empty array maps to empty children, so you should show a separate empty message. Check for length zero. A small Flipkart scene makes the point concrete. Do not leave map in place of an empty message. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not call loading empty. It matters because a later review gets stuck on this part. An error is a different state. If that part is missing, the happy path still sounds fine and the review fails later. When items length is zero and loading is finished, write empty.
:::

