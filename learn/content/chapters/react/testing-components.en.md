---
title: "Testing components"
slug: testing-components
section: react
code: js
description: "A component test asserts that props produce the right text and that a click makes the expected call. The empty branch is a separate assert. The sample prints pass."
tags: [react, testing, assert, props]
---

## Introduction

A component test asserts what the user actually observes: given these props, the component renders this text, and given a click, the callback runs with the expected argument. A Zerodha quote of `50` rupees must read `Rs 50`, and clicking Pay must call `onPay` with `50`; our sample prints `pass` only when both assertions hold. If you change the text to `Rs 51`, the assertion throws and `pass` never prints. While a real testing library mounts components in a DOM environment, the assertions themselves follow the exact same ideas. Keep visible text assertions distinct from callback assertions.

Never assert against private variable names or internal CSS classes, because those are implementation details that break whenever styling changes even though the user still sees `Rs 50` and Pay still sends `50`. Assert visible text and callback arguments so a visual refactor leaves passing tests green.

## 1. Text and a click

### 1.1 The output text

Follow Arrange, Act, Assert: arrange the props, act by calling the component, and assert that the returned text matches what the user should see. Zerodha's `Price({ rupees: 50 })` must equal `"Rs 50"`, or the script throws before printing `pass`. Keep one expectation per assertion rather than hiding two checks inside one vague statement.

Do not merely check that the returned value is truthy. Both `"Rs 0"` and `"Rs 50"` are truthy strings, so a loose truthy check lets a zero-price bug slip straight through—always assert the exact text `"Rs 50"`.

This file is a concept model, not the real React or Next runtime. The test asserts that the text is Rs 50 and the click sends 50. Read the print as a stand-in for the screen, because CI does not start the framework.

```js PriceTest.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function Price(props) {
  return "Rs " + props.rupees;
}
function clickPay(props) {
  return props.onPay(props.rupees);
}
let paid = 0;
const text = Price({ rupees: 50 });
const result = clickPay({
  rupees: 50,
  onPay(n) {
    paid = n;
    return "sent";
  },
});
if (text !== "Rs 50") throw new Error("text");
if (result !== "sent") throw new Error("click");
if (paid !== 50) throw new Error("paid");
console.log("pass");
```

**Expected output**

```output
pass
```

### 1.2 The click assert

Pass a mock `onPay` function to the component, trigger the click, and assert both the argument it received and the return value. Our Zerodha sample records `paid = 50`, returns `"sent"`, and prints `pass`; if `paid` stayed `0`, the test throws. Using a mock keeps the test isolated at the component boundary without calling a real broker.

Never trigger a click in a test without asserting what `onPay` received. A broken button whose handler does nothing would still pass—record the argument and assert that a Zerodha Pay button actually invokes `onPay` with the right amount.

## 2. The empty branch

### 2.1 Two calls

A list component has at least two core branches—empty and ready—and each needs its own assertion. Zerodha's `label([])` returns `"empty"` and `label(["a"])` returns `"ready:1"`, and our sample prints `pass` only after verifying both. Loading and error states should also have their own separate assertions rather than being collapsed into empty.

Do not assert `"ready:0"` when the UI design specifies `"empty"` for zero items. Always assert the exact branch and wording the UI actually renders on a Zerodha watchlist.

This file is a concept model, not the real React or Next runtime. The test asserts both the empty and ready branches, then prints pass. Read the print as a stand-in for the screen, because CI does not start the framework.

```js EmptyTest.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function label(items) {
  if (!items || items.length === 0) return "empty";
  return "ready:" + items.length;
}
function assertEqual(actual, expected) {
  if (actual !== expected) throw new Error(String(actual) + "!=" + String(expected));
}
assertEqual(label([]), "empty");
assertEqual(label(["a"]), "ready:1");
console.log("pass");
```

**Expected output**

```output
pass
```

### 2.2 A throw means fail

A failing assertion throws an error and exits non-zero, so `pass` is printed only on the final line after every check succeeds. If `label([])` returned `"ready:0"`, `EmptyTest.js` would throw immediately and never print `pass`. CI treats an uncaught throw as a red test and a clean exit with `pass` as green.

Never wrap assertions in a `catch` block that still prints `pass` and exits `0`. A test suite that cannot fail protects nothing—let the throw escape so failures are loud and immediate.

## 3. What not to assert

### 3.1 What the user sees

Assert user-facing behaviour—visible text and action outcomes—and leave CSS class names and private fields alone unless they are part of the product contract. Zerodha's `pass` depends on `"Rs 50"` and `paid === 50`, not on a `price-lg` class, so behaviour tests remain green after visual refactors.

Do not query elements by generated CSS module hashes like `.btn_a1b2`, which break whenever the build changes. Query by visible text like `"Rs 50"` or by accessible role—find a Zerodha Pay button as a button, not by a hashed class name.

### 3.2 One thing

A focused test fails for one clear reason. Keeping price-and-click checks in `PriceTest.js` and empty-vs-ready checks in `EmptyTest.js` ensures each failure pinpoints the exact broken behaviour.

Avoid stuffing price, empty state, login, and colour checks into one giant test script where a failure hides in the middle. Keep each test focused on one behaviour, with clear actual-vs-expected error messages like `Rs 51!=Rs 50`.

## 4. A real library

### 4.1 The same ideas

A real testing library renders the component, queries `"Rs 50"`, clicks Pay, and inspects the mock—the exact same assertions our Node model expresses without a browser. When you move to a real test runner, only the rendering and click helpers change while the assertions stay identical.

Do not wait for a full browser lab before writing component assertions. You can define the core contract—props in, text out, click invokes callback—right away and port it to any runner.

### 4.2 What pass means

`pass` simply means every assertion in that test file held; it does not mean a human clicked through the entire app. `PriceTest.js` verifies `"Rs 50"` and the pay click, while `EmptyTest.js` verifies `"empty"` and `"ready:1"`.

Never trust a `pass` log without reading the assertions above it. `pass` is just the final output—the `if` statements and `assertEqual` calls above it are the actual specification.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A component test asserts the text and the click. | The user sees Rs 50 and Pay sends 50.
line: pass prints only after every assert holds. | A throw means the test failed.
line: I assert empty and ready as two branches. | An empty list is different text.
line: The mock records the argument. I do not call a real broker. | paid should be 50.
line: I do not assert generated class names. | Behaviour should stay green after a refactor.
line: This file is a concept-model that prints pass. | CI does not start a browser.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Text and a click.** Arrange, act, assert is the idea to name first. Arrange the props, act by calling the component, and assert that the returned text is what the user should read. Zerodha's Price({ rupees: 50 }) must equal Rs 50, or the sample throws before pass. One assert, one fact. Do not hide two expectations in a single vague sentence. The concept-model returns a string. A real renderer would let you query that string on the screen. When you speak, keep arrange separate from assert.
- **2. The empty branch.** One case you can retell is enough to show that you understand Both branches. A list component has at least two interesting outputs: empty and ready. Each needs an assert. Zerodha's label([]) is empty and label(["a"]) is ready:1. The sample prints pass after both. A test that only uses one item never sees the empty sentence. Loading and error can be further asserts. Empty is not a stand-in for them. When you speak, keep empty separate from ready.
- **3. What not to assert.** Behaviour is the idea to name first. Assert behaviour: visible text and the result of an action. Leave class names and private fields alone unless they are the product. Zerodha's pass line depends on Rs 50 and paid 50, not on a class called price-lg. After a visual refactor, behaviour tests should stay green. A snapshot of the whole tree fails on spacing. Prefer a text assert. When you speak, keep behaviour separate from a class name.
- **4. A real library.** One case you can retell is enough to show that you understand The same asserts. A real testing library renders, finds Rs 50, clicks Pay, and checks the mock. The ideas match this chapter. Zerodha's Node sample prints pass for those same two facts without starting a browser. When you move to a library, keep the asserts. Change only the way you render and click. CI here cannot mount React, so the concept-model stands in. When you speak, keep the asserts separate from the runner.
- **5. Edge.** Do not always assert an implementation detail such as a class name.

## Practice Questions

1. What does a component test assert?

:::answer
**Answer:** A component test asserts that given props produce the right output text, and that a click makes the expected call.

1. The text should be Rs 50.
2. The click should return sent and paid should be 50.
3. pass prints when all three asserts hold.

**Edges:** Do not always assert an implementation detail such as a class name.
:::

2. Why test the empty branch?

:::answer
**Answer:** The empty branch shows different text, so both an empty array and one item should be asserted.

1. label of an empty array is empty.
2. label of one item is ready:1.
3. After both, pass prints.

**Edges:** Do not turn a loading state into the empty test.
:::

3. What is a mock click?

:::answer
**Answer:** A mock is a function the test supplies so you can see which number the child sent.

1. The paid variable starts at 0.
2. onPay sets it to 50.
3. The assert is paid === 50.

**Edges:** Do not call the real payment API in the test.
:::

4. How does a failing test show up?

:::answer
**Answer:** Wrong text throws, so pass does not print and the command fails.

1. assertEqual compares actual and expected.
2. The throw message contains both values.
3. CI is red when the exit code is not zero.

**Edges:** Catching the error and still printing pass makes the test a lie.
:::

5. What is the difference between user behaviour and style?

:::answer
**Answer:** The text a user sees and the click they make stay stable. A class name can change in a refactor.

1. Rs 50 is what the user sees.
2. The click sends 50.
3. A CSS class assert is brittle.

**Edges:** A snapshot can break on every HTML change.
:::

6. Why is this model not a real React test library?

:::answer
**Answer:** CI does not render React, so a Node function takes props, returns text, and prints pass.

1. The concept-model comment is in the file.
2. The asserts are the same ideas a library checks.
3. pass means the asserts held.

**Edges:** Treating this file as a browser test is wrong.
:::

## Assignment

Write one small file yourself today and run it. Write a small test that asserts the text Rs 50 and that a click sets paid to 50, then print pass. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Zerodha. It is your practice, so do not invent a private number.

## Q&A

:::qa
How does a test check what the user would see?
---
The direct answer is this. A component test asserts that given props produce the right output text, and that a click makes the expected call. The text should be Rs 50. A small Zerodha scene makes the point concrete. The click should return sent and paid should be 50. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not always assert an implementation detail such as a class name. It matters because a later review gets stuck on this part. pass prints when all three asserts hold. If that part is missing, the happy path still sounds fine and the review fails later. When you write a price component, assert both the text and the click.
:::

:::qa
Why is testing only the happy list not enough?
---
The direct answer is this. The empty branch shows different text, so both an empty array and one item should be asserted. label of an empty array is empty. A small Zerodha scene makes the point concrete. label of one item is ready:1. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not turn a loading state into the empty test. It matters because a later review gets stuck on this part. After both, pass prints. If that part is missing, the happy path still sounds fine and the review fails later. When there is a list component, write both empty and ready.
:::

:::qa
How do you see onPay in a test?
---
The direct answer is this. A mock is a function the test supplies so you can see which number the child sent. The paid variable starts at 0. A small Zerodha scene makes the point concrete. onPay sets it to 50. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not call the real payment API in the test. It matters because a later review gets stuck on this part. The assert is paid === 50. If that part is missing, the happy path still sounds fine and the review fails later. When there is a button, give the handler a mock and assert the argument.
:::

:::qa
What should happen when the text is wrong?
---
The direct answer is this. Wrong text throws, so pass does not print and the command fails. assertEqual compares actual and expected. A small Zerodha scene makes the point concrete. The throw message contains both values. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Catching the error and still printing pass makes the test a lie. It matters because a later review gets stuck on this part. CI is red when the exit code is not zero. If that part is missing, the happy path still sounds fine and the review fails later. When an assert fails, let it throw.
:::

:::qa
Which assert still holds after a refactor?
---
The direct answer is this. The text a user sees and the click they make stay stable. A class name can change in a refactor. Rs 50 is what the user sees. A small Zerodha scene makes the point concrete. The click sends 50. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A snapshot can break on every HTML change. It matters because a later review gets stuck on this part. A CSS class assert is brittle. If that part is missing, the happy path still sounds fine and the review fails later. When you write the test, stay on the text and the callback.
:::

:::qa
How does the component test run in CI?
---
The direct answer is this. CI does not render React, so a Node function takes props, returns text, and prints pass. The concept-model comment is in the file. A small Zerodha scene makes the point concrete. The asserts are the same ideas a library checks. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Treating this file as a browser test is wrong. It matters because a later review gets stuck on this part. pass means the asserts held. If that part is missing, the happy path still sounds fine and the review fails later. When you have a real app, write the same asserts with a testing library.
:::

