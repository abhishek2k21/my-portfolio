---
title: "Lists and keys"
slug: lists-and-keys
section: react
code: js
description: "map builds an element for each item. The key should be a stable id, not the index, when the list reorders. A random key wipes state."
tags: [react, list, key, map]
---

## Introduction

One case you can retell is enough to show that you understand A list. A list in React is an array of elements, usually built with map, and each element needs a key so React can match the same item across renders. A Flipkart cart of Idli and Dosa prints a:Idli,b:Dosa, and after a reverse the ids still sit on the same names. The key is not shown on screen. It is a hint to React. If you need the id visible, pass it as a normal prop too. Do not call a hook inside map. Hooks stay at the top level. The row component can have its own hooks because each row is a component. When you speak, keep the array separate from the key.

Write the wrong move down, then replace it. The key is the array index, and a sort makes a quantity jump to another product. React reuses the component at that index. The index is not the product. Use a stable id from the data. Use the index only for a list that never reorders, inserts in the middle, or deletes. The index sample prints 0:Idli then 0:Dosa after a reverse, so position 0 changed identity. I key list items with a stable id. An index key breaks when the order changes.

## 1. map

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles product rows remembered by a stable id. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: map
subtitle: Like Flipkart showing how each product becomes a row
nodes: Item | Map | Order
captions: id | row | same
pill: ok | focus
step: 1. Item | Each item has an id and a name. | focus: 0
step: 2. Map | map builds a line for each item. | focus: 1
step: 3. Order | In the reversed list the id stays with the name. | focus: 2
:::

### 1.1 One array

:::steps
title: One array
subtitle: Like Flipkart and One array
nodes: Item | Map | Order
captions: id | row | same
pill: ok | focus
step: 1. Item | Each item has an id and a name. | focus: 0
step: 2. Map | map builds a line for each item. | focus: 1
step: 3. Order | In the reversed list the id stays with the name. | focus: 2
:::

map is the idea to name first. map walks the array and returns a new array of descriptions, one per item, which React uses as children. Flipkart prints a:Idli,b:Dosa and then b:Dosa,a:Idli, so the identity moved with the product. The parent is one element. The children are the mapped array. You still need one parent around the list. This file is a concept-model. Real JSX looks like `items.map((item) => <Row key={item.id} name={item.name} />)`. When you speak, keep the data array separate from the element array.

Retire this slip before it becomes a habit. map is used for a side effect, such as pushing into another array, and the return is ignored. map is for building a new array. forEach is for side effects, and neither belongs in a sneaky form. Return the element from map. Do not use map only to loop. A Flipkart render should return rows, not push DOM nodes during map. map builds the list of elements. I return each row from the callback.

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

:::steps
title: No hook inside map
subtitle: Like Flipkart and No hook inside map
nodes: Top | Map | Row
captions: once | data | own
pill: ok | focus
step: 1. Top | Hooks are at the top of the parent. | focus: 0
step: 2. Map | map only walks data. | focus: 1
step: 3. Row | A row component can have its own hooks. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Hooks and lists. A hook inside map changes how many hooks run when the list length changes, which breaks the rules of hooks. A Flipkart page should call useState for a filter at the top, then map products without calling useState in the callback. If each row needs quantity state, make a Row component and let each Row call useState once. That works because each component instance has its own hook list. The map callback is not a component. When you speak, keep the parent hooks separate from a row component.

Say the trap out loud so you can hear it. useState is called inside the map so each product remembers a quantity in the parent function. Adding a product changes the number of hook calls, and React cannot match the old slots. Move the state into a child component that is rendered once per item. A Flipkart cart row component can keep its own quantity. The parent only maps rows. I do not call hooks inside map. A child component can call them.

## 2. A stable key

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles product rows remembered by a stable id. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: A stable key
subtitle: Like Flipkart showing how an id stays with the name after a reorder
nodes: Id | Move | Same
captions: a | front | name
pill: ok | focus
step: 1. Id | Id a belongs with Idli. | focus: 0
step: 2. Move | After reverse, b comes first. | focus: 1
step: 3. Same | b is still Dosa. | focus: 2
:::

### 2.1 An id key

:::steps
title: An id key
subtitle: Like Flipkart and An id key
nodes: Id | Move | Same
captions: a | front | name
pill: ok | focus
step: 1. Id | Id a belongs with Idli. | focus: 0
step: 2. Move | After reverse, b comes first. | focus: 1
step: 3. Same | b is still Dosa. | focus: 2
:::

One case you can retell is enough to show that you understand A stable key. A stable key is an id that does not change when the item moves, so React can keep that row's state. Flipkart's stable print moves b:Dosa to the front and the id is still b. The key should come from the data, like item.id, not from the loop counter. Keys must be unique among siblings, not unique in the whole app. Two lists can both use their own ids. When you speak, keep item.id separate from the index.

Write the wrong move down, then replace it. The key is item.name, and two Dosas collide. Names repeat. React warns and may reuse the wrong row. Use an id that is unique among the siblings. Two Flipkart rows both named Case need different sku keys. The key is a stable unique id among siblings, usually the data id.

### 2.2 An index key

:::steps
title: An index key
subtitle: Like Flipkart and An index key
nodes: Before | After | State
captions: 0 Idli | 0 Dosa | stuck
pill: ok | focus
step: 1. Before | Index 0 is Idli. | focus: 0
step: 2. After | After reverse, index 0 is Dosa. | focus: 1
step: 3. State | State for a position can stick to the old index. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Index as key. Using the index as the key tells React that the item at position 0 is the same item after the data moves. The Flipkart index sample prints 0:Idli,1:Dosa and then 0:Dosa,1:Idli. Position 0 changed product. If a quantity typed on the first row stays on the first row after a sort, the key was the index. An index is acceptable only when the list is static or append-only and rows have no state. When you speak, keep position separate from identity.

In review, hunt for this pattern first. key={index} is copied from a tutorial and left on a sortable cart. The tutorial list never reordered, so the bug stayed hidden. Replace index with item.id before the list can sort, filter, or delete. A Flipkart cart that sorts by price should not keep the typed quantity on the wrong sku. An index key ties state to a position. I use it only when the order never changes.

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

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles product rows remembered by a stable id. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Bad keys
subtitle: Like Flipkart showing how a random key wipes state
nodes: New | New item | Wipe
captions: every | looks | state
pill: ok | focus
step: 1. New | Every render builds a new random key. | focus: 0
step: 2. New item | React thinks the item is new. | focus: 1
step: 3. Wipe | The row's state is wiped. | focus: 2
:::

### 3.1 Random

:::steps
title: Random
subtitle: Like Flipkart and Random
nodes: New | New item | Wipe
captions: every | looks | state
pill: ok | focus
step: 1. New | Every render builds a new random key. | focus: 0
step: 2. New item | React thinks the item is new. | focus: 1
step: 3. Wipe | The row's state is wiped. | focus: 2
:::

Unstable key is the idea to name first. An unstable key changes even when the item did not, so React destroys the row and creates another. A Flipkart search box inside a row would lose its typed text if the key were Math.random(). A key should be the same string for the same item on the next render. Math.random and Date.now are unstable. An id from the API is stable. When you speak, keep a stable id separate from a random key.

Retire this slip before it becomes a habit. key={Math.random()} is added to silence a missing-key warning. The warning goes away and the state bugs begin, which is a worse trade. Give the data an id, and use that id. Do not invent a new key each render. A Flipkart filter row that loses the checkbox on each keystroke had a random key. I never use Math.random as a key. I use a stable id.

### 3.2 key is not a prop

:::steps
title: key is not a prop
subtitle: Like Flipkart and key is not a prop
nodes: Hint | Prop | Both
captions: react | id | same
pill: ok | focus
step: 1. Hint | The key is a hint for React. | focus: 0
step: 2. Prop | Pass an id prop when you need to show it. | focus: 1
step: 3. Both | Both values can be the same. | focus: 2
:::

Give the picture a name before you touch the tools. The name is key versus prop. React uses key for matching and does not pass it into the component as props.key. A Flipkart row that must show the sku should receive sku={item.id} and key={item.id}. Reading props.key inside the row gives undefined. Read props.sku or props.id. The key still has to be on the element in the map, on the outermost element returned from the callback. When you speak, keep the key separate from a visible prop.

Say the trap out loud so you can hear it. The key is placed on a div inside Row, while Row itself has no key in the map. React looks at the key on the element in the array, not on a tag buried inside. Put key on <Row key={item.id} /> in the map. A Flipkart list warning stays until the key is on the mapped component, not on an inner div. I put the key on the element in the map. I pass a separate prop if the child must display the id.

## 4. An empty list

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles product rows remembered by a stable id. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: An empty list
subtitle: Like Flipkart showing how zero items is called empty
nodes: Load | Empty | Error
captions: wait | zero | fail
pill: ok | focus
step: 1. Load | Loading means the data is still arriving. | focus: 0
step: 2. Empty | Empty means loading finished and length is zero. | focus: 1
step: 3. Error | An error is a separate failure. | focus: 2
:::

### 4.1 Empty is separate

:::steps
title: Empty is separate
subtitle: Like Flipkart and Empty is separate
nodes: Load | Empty | Error
captions: wait | zero | fail
pill: ok | focus
step: 1. Load | Loading means the data is still arriving. | focus: 0
step: 2. Empty | Empty means loading finished and length is zero. | focus: 1
step: 3. Error | An error is a separate failure. | focus: 2
:::

One case you can retell is enough to show that you understand Empty. An empty list is a successful response with zero items. It is not the loading state and not an error. A Flipkart filter that matches nothing should say no products, not keep a spinner, and not say the network failed. Check status first. If status is loading, do not look at length. If status is ready and length is 0, show empty. map of an empty array renders nothing. You add the message with a condition around it. When you speak, keep loading separate from empty.

Write the wrong move down, then replace it. The code treats items === null and items.length === 0 as the same branch. null may mean not loaded yet. An empty array means loaded and none. Use a status field, or treat null as loading and [] as empty. A Flipkart page that says no products while the request is still out is mixing loading and empty. Empty means a finished request with zero items. Loading and error are different.

### 4.2 How to say it

:::steps
title: How to say it
subtitle: Like Flipkart and How to say it
nodes: Map | Key | Index
captions: rows | id | careful
pill: ok | focus
step: 1. Map | map builds the rows. | focus: 0
step: 2. Key | The key is a stable id. | focus: 1
step: 3. Index | The index is only for a static list. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The sentence. I map items to elements and key them with a stable id so state stays on the item when the list reorders. Flipkart's two prints, stable and index, are the picture you can draw on a whiteboard. Mention that key is not props.key, and that hooks are not inside the map. If they ask about empty, separate loading, empty, and error in one extra sentence. When you speak, keep map separate from the key.

In review, hunt for this pattern first. The answer says keys make the list faster and stops there. Speed is a side story. The main story is identity of state. Talk about reorder first. Mention reuse only after the identity is clear. A Flipkart quantity that jumps rows is an identity bug, not a slow render. Keys tell React which item is which. I use a stable id so state survives a reorder.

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

