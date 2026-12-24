---
title: "Conditional render"
slug: conditional-render
section: react
code: js
description: "if and a ternary choose this render's description. loading, empty, and ready are separate. count && label can show 0 for zero."
tags: [react, conditional, ternary, empty]
---

## Introduction

Conditional rendering means a component returns a different UI description depending on current state, using `if` statements or a ternary expression. An Amazon cart prints `loading` while the request is in flight, `empty` when ready with no item, and `ready:Kindle` when an item exists. Always check `status` before reading `item`, because a `null` item during loading is not an empty cart. Similarly, `&&` is only safe when its left-hand side is a true boolean, because a count of `0` is falsy and renders as a literal `0`. Keep `if` branches distinct from `&&` shortcuts.

Never write `count && <Badge />`, or shoppers will see a stray `0` beside the icon when the cart is empty. Because `&&` returns the left-hand value whenever it is falsy, React renders the number `0`. Write `count > 0 && <Badge />`, or use an `if` that returns `empty`—as our Amazon sample shows by printing `0` for `raw(0)` and `empty` for `fixed(0)`.

## 1. Three branches

### 1.1 Status first

Always branch on `status` first: only a ready state with no item is truly empty, whereas a present item produces `ready` plus the item name. Our Amazon sample prints `loading`, `empty`, and `ready:Kindle` in order for the three input objects; if the first line had printed `empty`, the loading check was skipped. This pairs directly with the data-fetching chapter, turning those request states into UI.

Do not return `empty` whenever `item` is `null`, including while still loading. Because `null` is both the initial value and the empty value, `status` is what tells them apart—check for `loading` before looking at `item` so an Amazon cart spinner never tells shoppers their cart is empty mid-request.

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

A ternary expression is clean and readable for two outcomes, whereas three or more outcomes belong in `if` statements with early returns. An Amazon header can toggle between "Sign in" and the account name with a ternary, while `loading`, `empty`, and the cart view belong in `if` blocks. If you need a comment to untangle a ternary, it is nested too deeply—keep every return a single clear UI description.

Avoid chaining nested ternaries to handle `loading`, `error`, `empty`, and the item all on one line. Question marks pile up quickly and a misplaced colon silently breaks the wrong branch; use early `if` returns with one state per block so the Amazon cart logic stays easy to read and test.

## 2. Zero and &&

### 2.1 A falsy left side

The `&&` operator does not always return `true` or `false`: whenever the left side is falsy, it returns that left-hand value directly. In our Amazon sample, `raw(0)` returns `0`—which React renders on screen—whereas `fixed(0)` returns `"empty"`. Numbers like `0`, empty strings, and `NaN` are the usual culprits, while `null` and `undefined` render nothing and hide the bug.

Never write `count && <span>{count}</span>` on a badge, because `0` is both a valid count and a falsy value, so `&&` leaks `0` into the UI. Compare explicitly with `count > 0 && <span>{count}</span>` so an Amazon cart badge disappears at zero instead of showing `0` beside the icon.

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

When the left side of `&&` is a true boolean (`true` or `false`), `&&` either skips the right side or returns it without leaking `0`. Our Amazon `fixed` path prints `empty` or `items:2`, never a stray digit. Even `Boolean(count)` can be misleading if you actually want a positive check—write `count > 0` so the code matches the plain-English rule: show the badge when the count is greater than zero.

In code reviews, watch out for `count !== 0 && badge`, which accidentally shows a badge if a bug produces a negative count. Always write the exact comparison that matches the product requirement: `count > 0` for items in an Amazon cart.

## 3. Before the hooks

### 3.1 Order

You may return early for a `loading` state, but only after every hook in the component has been called so hook order remains identical across renders. An Amazon cart can call `useState` for a coupon at the top, return early while `loading`, and return the items on a later render. Any hook placed below an early `return` is skipped during loading, shifting the hook slots and breaking React's state tracking.

Never place `useEffect` after `if (loading) return` thinking the fetch should only run when data is ready. Skipping the hook on the loading render changes the hook order—always call `useEffect` unconditionally above any early returns, and put the condition inside the effect itself.

### 3.2 One return

Return `null` when a region should render nothing at all, return a clear message when the user needs to see an empty state, and never return a bare `0`. An Amazon component can return `null` for a hidden badge while returning a clear "empty" message for an empty cart page—pick the return value that matches that region's job.

Do not return `null` for an entire empty cart page, leaving the user staring at a blank white screen with no explanation. `null` hides a region, which works for an optional decorative badge, whereas an empty Amazon cart page needs words telling the shopper their cart is empty.

## 4. How to say it

### 4.1 Two examples

Two concrete examples from our Amazon files cover the whole topic cleanly: `loading` vs `empty` vs `Kindle`, and `raw(0)` vs `empty`. Lead with checking `status` first, then explain why `&&` requires a boolean left-hand side, and add that early returns must come after all hook calls if asked about hooks.

Avoid saying "we use `&&` everywhere because it is shorter." Brevity is not helpful when `0` leaks onto the screen—show the `0` case first, then show the `count > 0` comparison that fixes it.

### 4.2 The model

The Node stand-in prints the chosen branch rather than rendering JSX tags, focusing on which description your logic selects. `CartBranch.js` and `ZeroAnd.js` are Amazon-themed teaching files, not a private cart API; in a real app, you return JSX from the exact same `if` structure.

Do not mistake the `0` in `ZeroAnd.js`'s output for a business metric—it is simply the falsy JavaScript value that `&&` returns when `count` is zero.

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
- **5. Edge.** Stuffing three states into one ternary makes it hard to read.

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

