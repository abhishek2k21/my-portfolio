---
title: "Testing components"
slug: testing-components
section: react
code: js
description: "A component test asserts that props produce the right text and that a click makes the expected call. The empty branch is a separate assert. The sample prints pass."
tags: [react, testing, assert, props]
---

## Introduction

A component test is the idea to name first. A component test asserts what the user would notice: given these props, the text is this, and given a click, this callback runs with this argument. A Zerodha price of 50 rupees must read Rs 50, and Pay must call onPay with 50. The sample prints pass only when both hold. If you change the text to Rs 51, the throw fires and pass never prints. That is a failing test. This file is a concept-model. CI runs Node, not a browser. A real library renders the component, but the asserts are the same ideas. When you speak, keep the text separate from the click.

Retire this slip before it becomes a habit. The test asserts a private variable name or a CSS class, and breaks when the look changes but the price does not. Those are implementation details. The user sees Rs 50 and cares that Pay sends 50. Assert the visible text and the callback argument. A Zerodha refactor that renames a class should keep the pass line if Rs 50 and the click still hold. I assert what the user sees and what the click sends. I do not assert private names.

## 1. Text and a click

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. In this lesson, it handles a price component whose text and click are asserted. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Text and a click
subtitle: Like Zerodha showing how a price test makes two asserts
nodes: Props | Text | Pass
captions: 50 | Rs 50 | print
pill: ok | focus
step: 1. Props | Props rupees are 50. | focus: 0
step: 2. Text | The text should be Rs 50. | focus: 1
step: 3. Pass | When it holds, pass prints. | focus: 2
:::

### 1.1 The output text

:::steps
title: The output text
subtitle: Like Zerodha and The output text
nodes: Props | Text | Pass
captions: 50 | Rs 50 | print
pill: ok | focus
step: 1. Props | Props rupees are 50. | focus: 0
step: 2. Text | The text should be Rs 50. | focus: 1
step: 3. Pass | When it holds, pass prints. | focus: 2
:::

Arrange, act, assert is the idea to name first. Arrange the props, act by calling the component, and assert that the returned text is what the user should read. Zerodha's Price({ rupees: 50 }) must equal Rs 50, or the sample throws before pass. One assert, one fact. Do not hide two expectations in a single vague sentence. The concept-model returns a string. A real renderer would let you query that string on the screen. When you speak, keep arrange separate from assert.

Retire this slip before it becomes a habit. The test only checks that the function returns something truthy. Rs 0 and Rs 50 are both truthy strings. The bug slips through. Assert the exact text Rs 50. A Zerodha quote that shows Rs 0 would still pass a truthy check. I assert the exact text the user should see, not merely that a string exists.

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

:::steps
title: The click assert
subtitle: Like Zerodha and The click assert
nodes: Mock | Click | Paid
captions: onPay | 50 | same
pill: ok | focus
step: 1. Mock | The test supplies onPay. | focus: 0
step: 2. Click | The click sends 50. | focus: 1
step: 3. Paid | paid should be 50. | focus: 2
:::

Give the picture a name before you touch the tools. The name is A callback assert. Give the component a fake onPay, run the click, and assert the argument and that the handler returned sent. The Zerodha sample sets paid to 50 and returns sent, then prints pass. If paid stays 0, the click never called onPay. The test should throw. Do not call a real broker. The mock is the boundary. When you speak, keep the mock separate from the argument.

Say the trap out loud so you can hear it. The test clicks and then asserts nothing about onPay. A button that does nothing still lets the test reach pass. Record the argument and assert it. A Zerodha Pay control that forgets to call onPay must fail this test. A click test asserts that the callback ran with the right argument.

## 2. The empty branch

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. In this lesson, it handles a price component whose text and click are asserted. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: The empty branch
subtitle: Like Zerodha showing why the empty list has its own assert
nodes: Empty | Ready | Pass
captions: [] | 1 | both
pill: ok | focus
step: 1. Empty | An empty array gives the empty text. | focus: 0
step: 2. Ready | One item gives ready:1. | focus: 1
step: 3. Pass | pass comes after both. | focus: 2
:::

### 2.1 Two calls

:::steps
title: Two calls
subtitle: Like Zerodha and Two calls
nodes: Empty | Ready | Pass
captions: [] | 1 | both
pill: ok | focus
step: 1. Empty | An empty array gives the empty text. | focus: 0
step: 2. Ready | One item gives ready:1. | focus: 1
step: 3. Pass | pass comes after both. | focus: 2
:::

One case you can retell is enough to show that you understand Both branches. A list component has at least two interesting outputs: empty and ready. Each needs an assert. Zerodha's label([]) is empty and label(["a"]) is ready:1. The sample prints pass after both. A test that only uses one item never sees the empty sentence. Loading and error can be further asserts. Empty is not a stand-in for them. When you speak, keep empty separate from ready.

Write the wrong move down, then replace it. The empty assert expects the ready count 0. The product copy for zero items is the word empty, not ready:0, if that is the design. Assert the branch the UI actually renders. A Zerodha watchlist with no symbols should say empty, and the test should expect that word. I assert empty and ready separately, using the words the screen shows.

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

:::steps
title: A throw means fail
subtitle: Like Zerodha and A throw means fail
nodes: Compare | Throw | Pass
captions: equal | stop | only
pill: ok | focus
step: 1. Compare | actual should match expected. | focus: 0
step: 2. Throw | A mismatch throws and stops. | focus: 1
step: 3. Pass | pass is only at the end. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Fail loud. A failed assert throws. The process exits non-zero. pass is printed only after every assert. If Zerodha's label([]) returned ready:0, EmptyTest.js would throw and would not print pass. Do not catch the assert error and continue to console.log pass. CI treats a throw as a red test. Silence plus pass is green. When you speak, keep a throw separate from pass.

In review, hunt for this pattern first. The catch block prints pass so the script always exits 0. The test can no longer fail, so it protects nothing. Let the throw escape. Print pass only on the last line. A Zerodha suite that always prints pass is not a suite. pass means every assert held. A throw means the test failed.

## 3. What not to assert

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. In this lesson, it handles a price component whose text and click are asserted. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: What not to assert
subtitle: Like Zerodha showing how a class name makes a test brittle
nodes: See | Do | Skip
captions: text | click | class
pill: ok | focus
step: 1. See | The user sees Rs 50. | focus: 0
step: 2. Do | The user clicks Pay. | focus: 1
step: 3. Skip | The class name is not the user's job. | focus: 2
:::

### 3.1 What the user sees

:::steps
title: What the user sees
subtitle: Like Zerodha and What the user sees
nodes: See | Do | Skip
captions: text | click | class
pill: ok | focus
step: 1. See | The user sees Rs 50. | focus: 0
step: 2. Do | The user clicks Pay. | focus: 1
step: 3. Skip | The class name is not the user's job. | focus: 2
:::

Behaviour is the idea to name first. Assert behaviour: visible text and the result of an action. Leave class names and private fields alone unless they are the product. Zerodha's pass line depends on Rs 50 and paid 50, not on a class called price-lg. After a visual refactor, behaviour tests should stay green. A snapshot of the whole tree fails on spacing. Prefer a text assert. When you speak, keep behaviour separate from a class name.

Retire this slip before it becomes a habit. The test queries a div by a generated class and breaks when CSS modules hash it. The hash is an implementation detail of the build. Query by the text Rs 50 or by a role you would give a real button. A Zerodha button named Pay can be found as a button, not as .btn_a1b2. I assert text and actions. I do not assert generated class names.

### 3.2 One thing

:::steps
title: One thing
subtitle: Like Zerodha and One thing
nodes: One | Name | Pass
captions: fact | says | end
pill: ok | focus
step: 1. One | One test should hold one behaviour. | focus: 0
step: 2. Name | The name should say what will break. | focus: 1
step: 3. Pass | pass comes only after that behaviour. | focus: 2
:::

Give the picture a name before you touch the tools. The name is One behaviour. A focused test fails for one reason. The price text and the empty list can be two tests, as in the two files. PriceTest.js prints pass for the quote and the click. EmptyTest.js prints pass for the branches. If a failure could mean three things, split the test. The samples are small on purpose so the assert is obvious. When you speak, keep one test separate from one reason.

Say the trap out loud so you can hear it. One script asserts price, empty, login, and colour, and the throw does not say which broke. A long script hides the failed fact in the middle. Keep each file to one behaviour, with the throw message naming actual and expected. A Zerodha failure that only says pass did not print is weaker than a message Rs 51!=Rs 50. One test, one behaviour, and a message that shows actual and expected.

## 4. A real library

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. In this lesson, it handles a price component whose text and click are asserted. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: A real library
subtitle: Like Zerodha showing the difference between Node pass and a browser test
nodes: Render | Query | Click
captions: library | text | mock
pill: ok | focus
step: 1. Render | A library renders the component. | focus: 0
step: 2. Query | A query looks for the text. | focus: 1
step: 3. Click | The click calls the mock. | focus: 2
:::

### 4.1 The same ideas

:::steps
title: The same ideas
subtitle: Like Zerodha and The same ideas
nodes: Render | Query | Click
captions: library | text | mock
pill: ok | focus
step: 1. Render | A library renders the component. | focus: 0
step: 2. Query | A query looks for the text. | focus: 1
step: 3. Click | The click calls the mock. | focus: 2
:::

One case you can retell is enough to show that you understand The same asserts. A real testing library renders, finds Rs 50, clicks Pay, and checks the mock. The ideas match this chapter. Zerodha's Node sample prints pass for those same two facts without starting a browser. When you move to a library, keep the asserts. Change only the way you render and click. CI here cannot mount React, so the concept-model stands in. When you speak, keep the asserts separate from the runner.

Write the wrong move down, then replace it. The team waits for a full browser lab before writing any assert. The behaviour can be stated now: props in, text out, click calls back. Write the plain asserts in the model, then port them. A Zerodha price rule does not need a phone to be true. The assert is props, text, and click. The runner can change.

### 4.2 What pass means

:::steps
title: What pass means
subtitle: Like Zerodha and What pass means
nodes: Held | Print | Limit
captions: all | pass | node
pill: ok | focus
step: 1. Held | Every assert held. | focus: 0
step: 2. Print | Then pass prints. | focus: 1
step: 3. Limit | This is not a browser screenshot. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is pass. pass means the asserts in that file all held. It does not mean the whole app was clicked by a person. PriceTest.js prints pass for Rs 50 and the pay click. EmptyTest.js prints pass for empty and ready. Read the asserts above the print. The word pass alone is not the specification. The concept-model comment tells you the limit: no React renderer, no browser. When you speak, keep the asserts separate from the word pass.

In review, hunt for this pattern first. A chapter is trusted because it says pass, without reading which facts were checked. pass is the result. The asserts are the meaning. Read the if statements. They are the test. Zerodha's pass line is only true because Rs 50, sent, and paid 50 were checked. pass means the asserts held. I can point at each assert.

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

