---
title: "Conditional render"
slug: conditional-render
section: react
code: js
description: "if and a ternary choose this render's description. loading, empty, and ready are separate. count && label can show 0 for zero."
tags: [react, conditional, ternary, empty]
---

## Introduction

One case you can retell is enough to show that you understand Conditional render. Conditional render means this function returns a different description depending on state, using if or a ternary. An Amazon cart prints loading while the request is out, empty when ready with no item, and ready:Kindle when the item exists. Read status before you read the item. A null item during loading is not an empty cart. && is only safe when the left side is a real boolean. A count of 0 is falsy and can render as 0. When you speak, keep if separate from &&.

Write the wrong move down, then replace it. The screen uses count && <Badge /> and shoppers see a lone 0 when the cart is empty. && returns the left value when it is falsy, and React will render the number 0. Write count > 0 && badge, or an if that returns empty. The Amazon sample prints 0 for raw(0) and empty for fixed(0). I use && only on a boolean. A count of zero needs a comparison.

## 1. Three branches

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a cart shown as loading, empty, or an item. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Three branches
subtitle: Like Amazon showing how a cart chooses loading, empty, or an item
nodes: Loading | Empty | Item
captions: wait | none | Kindle
pill: ok | focus
step: 1. Loading | loading stays loading even when the item is null. | focus: 0
step: 2. Empty | ready and null is empty. | focus: 1
step: 3. Item | Kindle prints as ready. | focus: 2
:::

### 1.1 Status first

:::steps
title: Status first
subtitle: Like Amazon and Status first
nodes: Loading | Empty | Item
captions: wait | none | Kindle
pill: ok | focus
step: 1. Loading | loading stays loading even when the item is null. | focus: 0
step: 2. Empty | ready and null is empty. | focus: 1
step: 3. Item | Kindle prints as ready. | focus: 2
:::

Status then item is the idea to name first. Branch on status first. Only a ready state with no item is empty. A present item is ready plus the name. Amazon prints loading, empty, and ready:Kindle in that order for the three objects. If the first line were empty, the loading check was skipped. This matches the data-fetching chapter. Conditional render is how those states become UI. When you speak, keep status separate from the item.

Retire this slip before it becomes a habit. The code returns empty whenever item is null, including while loading. null is the initial value and also the empty value. Status tells them apart. Return loading before you look at the item. An Amazon cart spinner should not say your cart is empty during the request. I check loading before empty. A null item is not enough.

This file is a concept model, not the real React or Next runtime. Loading, empty, and ready are three separate branches. Read the print as a stand-in for the screen, because CI does not start the framework.

```js CartBranch.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function show(state) {
  if (state.status === "loading") return "loading";
  if (!state.item) return "empty";
  return "ready:" + state.item;
}
console.log(show({ status: "loading", item: null }));
console.log(show({ status: "ready", item: null }));
console.log(show({ status: "ready", item: "Kindle" }));
```

**Expected output**

```output
loading
empty
ready:Kindle
```

### 1.2 if or ternary

:::steps
title: if or ternary
subtitle: Like Amazon and if or ternary
nodes: Two | Three | Return
captions: short | if | one
pill: ok | focus
step: 1. Two | Two short branches can be a ternary. | focus: 0
step: 2. Three | Three states want if. | focus: 1
step: 3. Return | Each branch returns one description. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Pick a shape. A ternary is readable for two outcomes. Three or more outcomes belong in if statements with early returns. Amazon can show Sign in or the account name with a ternary, and use if for loading, empty, and the cart. If you need a comment to parse the ternary, it is too nested. Each return is still one description, the same rule as one parent in JSX. When you speak, keep a ternary separate from if returns.

Say the trap out loud so you can hear it. A nested ternary handles loading, error, empty, and the item in one line. The question marks pile up and a missing colon changes the wrong branch. Use early returns, one state per block. An Amazon cart function that returns loading, then empty, then the item is easier to test. Two branches can be a ternary. Three branches are if returns.

## 2. Zero and &&

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a cart shown as loading, empty, or an item. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Zero and &&
subtitle: Like Amazon showing why an empty count shows as 0
nodes: Zero | Two | Fix
captions: 0 | items | empty
pill: ok | focus
step: 1. Zero | raw(0) prints 0. | focus: 0
step: 2. Two | raw(2) prints items:2. | focus: 1
step: 3. Fix | fixed(0) prints empty. | focus: 2
:::

### 2.1 A falsy left side

:::steps
title: A falsy left side
subtitle: Like Amazon and A falsy left side
nodes: Zero | Two | Fix
captions: 0 | items | empty
pill: ok | focus
step: 1. Zero | raw(0) prints 0. | focus: 0
step: 2. Two | raw(2) prints items:2. | focus: 1
step: 3. Fix | fixed(0) prints empty. | focus: 2
:::

One case you can retell is enough to show that you understand && returns a value. && does not always return true or false. If the left side is falsy, it returns that left value. Amazon's raw(0) is 0, which React can paint. fixed(0) is the word empty. 0, an empty string, and NaN are the usual surprises. null and undefined render nothing, which hides the bug. The sample prints the raw value so you can see the 0 before it reaches a screen. When you speak, keep the left value separate from a boolean.

Write the wrong move down, then replace it. The badge uses count && <span>{count}</span> and an empty cart shows 0. 0 is a valid count and also falsy, so && leaks it into the tree. Compare first: count > 0 && <span>{count}</span>. An Amazon cart badge should disappear at 0, not print 0 beside the icon. I do not put a number on the left of &&. I compare it first.

This file is a concept model, not the real React or Next runtime. count && label shows 0 for zero, and if count > 0 keeps empty. Read the print as a stand-in for the screen, because CI does not start the framework.

```js ZeroAnd.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function raw(count) {
  const value = count && ("items:" + count);
  return String(value);
}
function fixed(count) {
  if (count > 0) return "items:" + count;
  return "empty";
}
console.log(raw(0));
console.log(raw(2));
console.log(fixed(0));
console.log(fixed(2));
```

**Expected output**

```output
0
items:2
empty
items:2
```

### 2.2 Make a boolean

:::steps
title: Make a boolean
subtitle: Like Amazon and Make a boolean
nodes: Compare | And | Else
captions: > 0 | safe | empty
pill: ok | focus
step: 1. Compare | count > 0 is a boolean. | focus: 0
step: 2. And | && on that boolean is safe. | focus: 1
step: 3. Else | Otherwise give the empty text. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is A boolean left side. When the left side is true or false, && either skips the right side or returns it. It does not leak 0. Amazon's fixed path prints empty or items:2, never the digit alone. Boolean(count) is still wrong for this badge, because Boolean(0) is false and you may have wanted a different sentence. count > 0 says the real question. Say the condition in words: show the badge when the count is greater than zero. When you speak, keep a comparison separate from a raw number.

In review, hunt for this pattern first. The code uses count !== 0 && badge, and a negative bug still shows a badge. Not zero includes negatives. The product question was greater than zero. Write the comparison that matches the sentence you would say. An Amazon badge for items in the cart should use count > 0. The left side of && is a boolean that matches the sentence, such as count > 0.

## 3. Before the hooks

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a cart shown as loading, empty, or an item. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Before the hooks
subtitle: Like Amazon showing why an early return comes after the hooks
nodes: Hooks | Return | Same
captions: top | after | count
pill: ok | focus
step: 1. Hooks | Hooks are at the top of the function. | focus: 0
step: 2. Return | The loading return comes after them. | focus: 1
step: 3. Same | The hook count stays the same every render. | focus: 2
:::

### 3.1 Order

:::steps
title: Order
subtitle: Like Amazon and Order
nodes: Hooks | Return | Same
captions: top | after | count
pill: ok | focus
step: 1. Hooks | Hooks are at the top of the function. | focus: 0
step: 2. Return | The loading return comes after them. | focus: 1
step: 3. Same | The hook count stays the same every render. | focus: 2
:::

Return after hooks is the idea to name first. You may return early for loading, but only after every hook has been called, so the order stays stable. An Amazon cart can call useState for a coupon, then return loading, then later return the items. A hook below the loading return disappears on the loading render and shifts the slots. This is the rules-of-hooks chapter applied to conditional UI. When you speak, keep hooks separate from the early return.

Retire this slip before it becomes a habit. useEffect is placed after if (loading) return so the fetch only exists when data is ready. On the loading render that hook is skipped. The order changes. Call the effect every time, and start the request inside it when you need to. An Amazon page should not move useEffect below a loading return. Hooks stay above any conditional return. The condition can live inside the effect.

### 3.2 One return

:::steps
title: One return
subtitle: Like Amazon and One return
nodes: Branch | Null | Text
captions: one | nothing | word
pill: ok | focus
step: 1. Branch | Each branch is one description. | focus: 0
step: 2. Null | null paints nothing. | focus: 1
step: 3. Text | empty is a word the user can read. | focus: 2
:::

Give the picture a name before you touch the tools. The name is What you return. Return null to paint nothing. Return a sentence when the user needs to understand empty. Do not return a bare 0. Amazon can return null for a hidden badge and the word empty for an empty cart page. A cart page that returns null looks broken. A badge that returns null looks absent, which may be right. Pick the return that matches the job of that region of the screen. When you speak, keep null separate from a sentence.

Say the trap out loud so you can hear it. The empty cart returns null, so the page is blank with no explanation. null means render nothing. The user needed a sentence. Return the empty message for the page, and null only for a decorative badge. An Amazon cart page should say your cart is empty, not show a white page. null hides a region. A page that is empty still needs words.

## 4. How to say it

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a cart shown as loading, empty, or an item. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: How to say it
subtitle: Like Amazon showing how to explain status and the zero &&
nodes: Cart | Zero | Fix
captions: states | 0 | compare
pill: ok | focus
step: 1. Cart | Say the cart's three lines. | focus: 0
step: 2. Zero | raw zero shows 0. | focus: 1
step: 3. Fix | The fix uses a comparison. | focus: 2
:::

### 4.1 Two examples

:::steps
title: Two examples
subtitle: Like Amazon and Two examples
nodes: Cart | Zero | Fix
captions: states | 0 | compare
pill: ok | focus
step: 1. Cart | Say the cart's three lines. | focus: 0
step: 2. Zero | raw zero shows 0. | focus: 1
step: 3. Fix | The fix uses a comparison. | focus: 2
:::

One case you can retell is enough to show that you understand Two examples. One example is loading versus empty versus Kindle. The other is raw 0 versus empty. Amazon's two files are enough for the interview answer. Say status first, then say && needs a boolean. If they ask about hooks, add that returns come after the hook calls. When you speak, keep the cart separate from the zero.

Write the wrong move down, then replace it. The answer says we use && everywhere because it is shorter. Short is not the goal when 0 becomes visible. Show the 0 print, then the comparison. An Amazon badge story is incomplete if you never mention zero. I branch on status, and I compare a count before I use &&.

### 4.2 The model

:::steps
title: The model
subtitle: Like Amazon and The model
nodes: Print | JSX | Comment
captions: branch | later | model
pill: ok | focus
step: 1. Print | The print is the branch name. | focus: 0
step: 2. JSX | Real JSX returns that same branch. | focus: 1
step: 3. Comment | The comment says concept-model. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The stand-in. The stand-in prints the branch. It does not render tags. The idea is which description you choose. CartBranch.js and ZeroAnd.js are the Amazon lesson files. Do not claim these strings are a private cart API. In the app, return JSX from the same if structure. When you speak, keep the print separate from the JSX.

In review, hunt for this pattern first. The 0 in the output is described as a company metric. It is the JavaScript value && returns, a lesson, not a sales number. Call it the falsy left side. Amazon is only the picture of a cart badge. The 0 in the sample is what && returns, not a metric.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: I check loading before I call the cart empty. | A null item during loading is not empty.
line: A ternary is for two branches. Three branches use if. | A nested ternary is hard to read.
line: count && label can render the number 0. | Zero is falsy and can show on the screen.
line: I compare count > 0 before I use &&. | The left side should be a boolean.
line: Hooks stay above any early return. | A hook below the return breaks the order.
line: null hides a badge. An empty page still needs a sentence. | A blank cart page tells the user nothing.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Three branches.** Status then item is the idea to name first. Branch on status first. Only a ready state with no item is empty. A present item is ready plus the name. Amazon prints loading, empty, and ready:Kindle in that order for the three objects. If the first line were empty, the loading check was skipped. This matches the data-fetching chapter. Conditional render is how those states become UI. When you speak, keep status separate from the item.
- **2. Zero and &&.** One case you can retell is enough to show that you understand && returns a value. && does not always return true or false. If the left side is falsy, it returns that left value. Amazon's raw(0) is 0, which React can paint. fixed(0) is the word empty. 0, an empty string, and NaN are the usual surprises. null and undefined render nothing, which hides the bug. The sample prints the raw value so you can see the 0 before it reaches a screen. When you speak, keep the left value separate from a boolean.
- **3. Before the hooks.** Return after hooks is the idea to name first. You may return early for loading, but only after every hook has been called, so the order stays stable. An Amazon cart can call useState for a coupon, then return loading, then later return the items. A hook below the loading return disappears on the loading render and shifts the slots. This is the rules-of-hooks chapter applied to conditional UI. When you speak, keep hooks separate from the early return.
- **4. How to say it.** One case you can retell is enough to show that you understand Two examples. One example is loading versus empty versus Kindle. The other is raw 0 versus empty. Amazon's two files are enough for the interview answer. Say status first, then say && needs a boolean. If they ask about hooks, add that returns come after the hook calls. When you speak, keep the cart separate from the zero.

## Practice Questions

1. What is conditional render?

:::answer
**Answer:** Conditional render uses if or a ternary to decide which description this render returns.

1. loading is the first line.
2. empty is when the item is null and status is ready.
3. ready:Kindle is when the item exists.

**Edges:** Stuffing three states into one ternary makes it hard to read.
:::

2. What does count && label show for zero?

:::answer
**Answer:** Zero is falsy, so count && label returns the number 0, which can show as 0 on the screen.

1. raw(0) is the string 0.
2. raw(2) is items:2.
3. fixed(0) is empty.

**Edges:** Boolean false can also print the word false.
:::

3. How do you keep loading and empty apart?

:::answer
**Answer:** Read status first. If it is loading, show a spinner. If it is ready and there is no item, show empty.

1. The loading line stays loading even with a null item.
2. ready and null is empty.
3. Kindle is ready.

**Edges:** A check of only !item turns loading into empty.
:::

4. When is a ternary clear?

:::answer
**Answer:** A ternary is clear for two branches, such as a name when logged in and sign in otherwise.

1. The condition should be one question.
2. Both branches should be short.
3. When a third state appears, write if.

**Edges:** A nested ternary breaks reading.
:::

5. What does an early return do?

:::answer
**Answer:** An early return ends that branch, so later code does not run for that state.

1. The loading return is the spinner.
2. Code after that is for ready.
3. Each return is one description.

**Edges:** Putting a hook after an early return breaks the rules.
:::

6. How do you hide 0 on the screen?

:::answer
**Answer:** count > 0 is a boolean, so && does not leave 0. && on a number can leave 0.

1. raw shows zero.
2. fixed shows empty.
3. items:2 is ready in both.

**Edges:** The string 0 is another case.
:::

## Assignment

Write one small file yourself today and run it. Write a show function that prints loading, empty, and ready:Kindle, and print empty for a count of 0. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Amazon. It is your practice, so do not invent a private number.

## Q&A

:::qa
How does one return show different UI?
---
The direct answer is this. Conditional render uses if or a ternary to decide which description this render returns. loading is the first line. A small Amazon scene makes the point concrete. empty is when the item is null and status is ready. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Stuffing three states into one ternary makes it hard to read. It matters because a later review gets stuck on this part. ready:Kindle is when the item exists. If that part is missing, the happy path still sounds fine and the review fails later. When there are more than two states, use if statements.
:::

:::qa
When does && become the wrong tool?
---
The direct answer is this. Zero is falsy, so count && label returns the number 0, which can show as 0 on the screen. raw(0) is the string 0. A small Amazon scene makes the point concrete. raw(2) is items:2. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Boolean false can also print the word false. It matters because a later review gets stuck on this part. fixed(0) is empty. If that part is missing, the happy path still sounds fine and the review fails later. When zero is valid, write if count > 0.
:::

:::qa
Can a null item mean both loading and empty?
---
The direct answer is this. Read status first. If it is loading, show a spinner. If it is ready and there is no item, show empty. The loading line stays loading even with a null item. A small Amazon scene makes the point concrete. ready and null is empty. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A check of only !item turns loading into empty. It matters because a later review gets stuck on this part. Kindle is ready. If that part is missing, the happy path still sounds fine and the review fails later. While the cart is loading, do not call it an empty cart.
:::

:::qa
Why is a ternary fine for two branches?
---
The direct answer is this. A ternary is clear for two branches, such as a name when logged in and sign in otherwise. The condition should be one question. A small Amazon scene makes the point concrete. Both branches should be short. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A nested ternary breaks reading. It matters because a later review gets stuck on this part. When a third state appears, write if. If that part is missing, the happy path still sounds fine and the review fails later. When there are only two UIs, keep a ternary.
:::

:::qa
Why does ready code not run after a loading return?
---
The direct answer is this. An early return ends that branch, so later code does not run for that state. The loading return is the spinner. A small Amazon scene makes the point concrete. Code after that is for ready. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Putting a hook after an early return breaks the rules. It matters because a later review gets stuck on this part. Each return is one description. If that part is missing, the happy path still sounds fine and the review fails later. When loading, return after the hooks.
:::

:::qa
When is a boolean condition better than &&?
---
The direct answer is this. count > 0 is a boolean, so && does not leave 0. && on a number can leave 0. raw shows zero. A small Amazon scene makes the point concrete. fixed shows empty. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. The string 0 is another case. It matters because a later review gets stuck on this part. items:2 is ready in both. If that part is missing, the happy path still sounds fine and the review fails later. When there is a badge, write count > 0 && badge.
:::

