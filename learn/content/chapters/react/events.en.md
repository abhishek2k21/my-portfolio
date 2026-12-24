---
title: Events
slug: events
section: react
code: js
description: "An event handler runs on the user's click or submit. Pass a function to onClick. Do not call it there. preventDefault on a form stops the reload."
tags: [react, events, onClick, preventDefault]
---

## Introduction

An event handler is a function React calls when the user performs an action—such as a click or a form submit—after the UI has already been described. A Paytm pay button receives a click event, and our sample prints `narrowed:click:pay` only when `event.type` is `"click"`. Pass the function reference as `onClick={pay}` rather than calling it with `onClick={pay()}`, which would execute immediately during render. Unlike an effect that syncs after paint, an event handler simply waits for user input, and this file models that check. Keep event handlers distinct from effects.

Never call `pay()` inside the JSX attribute, because curly braces evaluate their expression immediately during render and parentheses invoke the function right away. Instead, pass `pay`, or wrap it in an arrow function like `() => pay(amount)` whenever you need to pass arguments. A Paytm button that charges on every render was written as `onClick={pay()}` instead of `onClick={pay}`.

## 1. A click

### 1.1 The handler

`onClick` expects a function, which React invokes with an event object when the user clicks. Our Paytm sample prints `narrowed:click:pay` for a click and `rejected` for a submit. Narrow on `event.type` before trusting `event.id`, because a different event type is not this button's action. While our model passes a plain object, real React passes a synthetic event with a matching `type` field. Keep the handler function distinct from the event object it receives.

Do not let a shared handler ignore `event.type` and proceed unconditionally. If the same function is reused across click and keyboard handlers, a non-click could still trigger a payment. Return early unless `event.type === "click"` so a click handler handles only clicks.

This file is a concept model, not the real React or Next runtime. The click handler lets only a click type continue. Read the print as a stand-in for the screen, because CI does not start the framework.

```js PayClick.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function onClick(event) {
  if (!event || event.type !== "click") return "rejected";
  return "narrowed:click:" + event.id;
}
console.log(onClick({ type: "click", id: "pay" }));
console.log(onClick({ type: "submit", id: "pay" }));
```

**Expected output**

```output
narrowed:click:pay
rejected
```

### 1.2 Pass a function

Event attributes require a function value, because calling a function inside the attribute runs it during render. A Paytm amount button that needs to pass `50` should be written as `onClick={() => pay(50)}`, never `onClick={pay(50)}`. If a payment fires the moment the page loads, look for stray parentheses inside the `onClick` braces—the expression's result is what gets passed, and that result must be a function.

Never write `onClick={pay(id)}` inside a list, or every row will fire `pay(id)` while React is building the description. Write `onClick={() => pay(id)}` so each row captures its own `id` and waits until the user actually clicks that Paytm bill.

## 2. Submit

### 2.1 The default action

`preventDefault` cancels the browser's built-in action for a specific event—for a form `submit`, that built-in action is a full page reload. Our Paytm sample prints `narrowed:submit:50` and `prevented:true`, then `rejected` for a click. If the page flashes white after submitting payment, the default form submission still ran. Call `preventDefault()` on the submit event first, then run your own payment state update.

Do not assume calling `preventDefault()` on a click or submit stops every link on the page; it only cancels the default behaviour of the specific event you received. Call it on the form's `submit` event so the Paytm form does not reload while a nearby help link can still navigate normally.

This file is a concept model, not the real React or Next runtime. On submit, preventDefault stops the browser from reloading the form. Read the print as a stand-in for the screen, because CI does not start the framework.

```js PaySubmit.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function onSubmit(event) {
  if (!event || event.type !== "submit") return "rejected";
  if (typeof event.preventDefault === "function") event.preventDefault();
  return "narrowed:submit:" + event.amount;
}
let prevented = false;
const event = {
  type: "submit",
  amount: 50,
  preventDefault() { prevented = true; },
};
console.log(onSubmit(event));
console.log(prevented ? "prevented:true" : "prevented:false");
console.log(onSubmit({ type: "click", amount: 50, preventDefault() {} }));
```

**Expected output**

```output
narrowed:submit:50
prevented:true
rejected
```

### 2.2 Take the amount now

Read the event fields you need immediately at the top of the handler and store them in local variables before any `await`. A Paytm handler can copy `amount` (`50`) into a local variable first, then `await` a network request without losing track of it. While older React versions pooled and cleared events, copying fields upfront remains a clean habit. Notice our sample reads `event.amount` only after narrowing the type to `"submit"`.

Avoid awaiting a network call first and reading `event.amount` afterward. The event object represents a snapshot of the user's action, so extract `const amount = event.amount` at the top before awaiting so a Paytm pay call always sends the exact submitted amount.

## 3. Connect to state

### 3.1 Setter in the handler

To update the UI after an event, the handler calls a state setter; React stores the new value and re-renders so the description reflects it. A Paytm amount moving from `50` to `60` happens inside `onClick`, never in the component body. If a value changes without user interaction, check for an accidental `setState` during render—and use the updater function form whenever the next amount depends on the previous one.

Never use `querySelector` inside an event handler to write the amount directly into the DOM. React will overwrite that manual edit on the next render from unchanged state. Call `setAmount` in the handler and let JSX render the amount from state.

### 3.2 Bubbling

A click on a child element also travels up the tree to parent handlers, a behaviour known as bubbling. A clickable Paytm row that opens details and a pay button nested inside it will both receive the same click unless you stop it. Remember that `stopPropagation()` stops the event from bubbling up to parents, whereas `preventDefault()` stops the browser's built-in default action.

Do not call `stopPropagation()` blindly on every button, or document-level shortcuts and analytics listeners will miss clicks. Stop propagation only when a parent handler would do the wrong thing—such as a Paytm pay button inside a clickable row that should not also open the row details.

## 4. How to say it

### 4.1 Two sentences

You can explain handlers clearly in two sentences: an event handler runs because the user acted (so you pass the function rather than calling it), whereas an effect syncs with external systems after paint. Paytm's pay button illustrates the first; a live balance subscription illustrates the second. If an explanation jumps straight to `useEffect`, it misses how buttons actually work.

Never put a payment call inside `useEffect` just so it "runs once." Running once on mount is not a user click—a Paytm checkout that pays on mount would surprise anyone who merely opened the page. Payment belongs in the `onClick` or `onSubmit` handler (after `preventDefault`), while effects are for syncing.

### 4.2 The model

The Node stand-in narrows `event.type` and calls `preventDefault` without a real browser. `PayClick.js` and `PaySubmit.js` print the branches a Paytm handler takes using plain event objects, whereas in a real app JSX wires that same function to the button.

Do not copy the sample's literal event object into a real `onClick` expecting it to replace React's event. React supplies its own event argument at runtime—learn the branching logic here, and read the event object React passes to `onClick={(event) => ...}` in your app.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: I pass a function to onClick. I do not call it there. | Parentheses call it during render.
line: I narrow the event type before I act. | Submit is not the click handler's job.
line: preventDefault stops the form from reloading. | It stops only this event's default.
line: I copy event fields before I await. | The amount should live in a local variable.
line: A click is a handler. A socket is an effect. | Pay should not happen just because the page opened.
line: I update state in the handler and let the next render show it. | Do not write the DOM by hand.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. A click.** onClick is the idea to name first. onClick receives a function. React calls that function with an event when the user clicks. The Paytm sample prints narrowed:click:pay for a click and rejected for a submit. Narrow on event.type before you trust the id. A different type is not this button's action. The model is a plain object. Real React passes a synthetic event with a similar type field. When you speak, keep the function separate from the event.
- **2. Submit.** One case you can retell is enough to show that you understand preventDefault. preventDefault stops the browser's built-in action for that event. On submit, the built-in action is a full page navigation. The Paytm sample prints narrowed:submit:50 and prevented:true, then rejected for a click. If the page flashes white after pay, the default submit still ran. Call preventDefault on the submit event, then run your own payment state update. When you speak, keep the browser default separate from your handler.
- **3. Connect to state.** Handler updates state is the idea to name first. The handler calls the setter. React stores the value and renders again so the description shows it. A Paytm amount that goes from 50 to 60 does it in onClick, not in the component body. If the number changes without a click, look for a setState during render. Use the function form when the next amount depends on the previous amount. When you speak, keep the click separate from the next render.
- **4. How to say it.** One case you can retell is enough to show that you understand Two sentences. One sentence: a handler runs because the user acted, and I pass the function instead of calling it. Another sentence: an effect syncs after paint. Paytm pay is the first sentence. A balance subscription is the second. If your answer only says useEffect, you have not described the button. The samples show the narrowed type and preventDefault. They do not open a socket. When you speak, keep the handler separate from the effect.
- **5. Edge.** Calling the handler in the render body runs it immediately.

## Practice Questions

1. What is an event handler?

:::answer
**Answer:** An event handler is the function that runs when the user acts, such as a click on a Paytm pay button.

1. A click type prints narrowed:click:pay.
2. A submit type is rejected.
3. The handler runs on the action, not during render.

**Edges:** Calling the handler in the render body runs it immediately.
:::

2. Why do you need preventDefault?

:::answer
**Answer:** The browser reloads the page on form submit, and preventDefault stops that default action.

1. The submit event returns narrowed:submit:50.
2. The flag becomes prevented:true.
3. A click type is rejected by this handler.

**Edges:** preventDefault stops that event's default, not every navigation.
:::

3. What is the idea of a synthetic event?

:::answer
**Answer:** React gives a wrapper event with a type and preventDefault, so browsers feel alike.

1. The type field picks the branch.
2. preventDefault can be a function.
3. The model uses a plain object.

**Edges:** Reading the event later in an async callback could be empty in older React.
:::

4. Why is onClick={pay()} wrong?

:::answer
**Answer:** onClick={pay()} runs pay during render. onClick={pay} gives the function to run later on the click.

1. Braces evaluate the expression immediately.
2. pay() is a call.
3. pay or () => pay(50) is a function.

**Edges:** Passing an argument without an arrow can also call it immediately.
:::

5. What is the difference between an event and an effect?

:::answer
**Answer:** A click happens because of the user. An effect is for sync after paint, not for the user's decision.

1. The pay button is a handler.
2. A socket is an effect.
3. The handler can set payment state.

**Edges:** Paying from an effect can send money when the page merely opens.
:::

6. How does a handler change state?

:::answer
**Answer:** The handler calls the setter, React remembers the new value, and the component renders again.

1. The setter belongs in the handler, not in the render body.
2. You can use the function form for plus.
3. The description shows the new amount on the next render.

**Edges:** Writing the DOM directly inside the handler fights React.
:::

## Assignment

Write one small file yourself today and run it. Write an onClick that prints narrowed for type click and id pay, and rejects submit. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Paytm. It is your practice, so do not invent a private number.

## Q&A

:::qa
What does onClick do inside a component?
---
The direct answer is this. An event handler is the function that runs when the user acts, such as a click on a Paytm pay button. A click type prints narrowed:click:pay. A small Paytm scene makes the point concrete. A submit type is rejected. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Calling the handler in the render body runs it immediately. It matters because a later review gets stuck on this part. The handler runs on the action, not during render. If that part is missing, the happy path still sounds fine and the review fails later. When you write a button, pass a function to onClick. Do not call it there.
:::

:::qa
Why does a form submit reload the page?
---
The direct answer is this. The browser reloads the page on form submit, and preventDefault stops that default action. The submit event returns narrowed:submit:50. A small Paytm scene makes the point concrete. The flag becomes prevented:true. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. preventDefault stops that event's default, not every navigation. It matters because a later review gets stuck on this part. A click type is rejected by this handler. If that part is missing, the happy path still sounds fine and the review fails later. When React handles the form, call preventDefault on submit.
:::

:::qa
How does a React event relate to the browser event?
---
The direct answer is this. React gives a wrapper event with a type and preventDefault, so browsers feel alike. The type field picks the branch. A small Paytm scene makes the point concrete. preventDefault can be a function. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Reading the event later in an async callback could be empty in older React. It matters because a later review gets stuck on this part. The model uses a plain object. If that part is missing, the happy path still sounds fine and the review fails later. When you need the amount, copy it into a local variable immediately.
:::

:::qa
What is the difference between passing a function and calling it?
---
The direct answer is this. onClick={pay()} runs pay during render. onClick={pay} gives the function to run later on the click. Braces evaluate the expression immediately. A small Paytm scene makes the point concrete. pay() is a call. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Passing an argument without an arrow can also call it immediately. It matters because a later review gets stuck on this part. pay or () => pay(50) is a function. If that part is missing, the happy path still sounds fine and the review fails later. When you must pass an id, write () => pay(id).
:::

:::qa
Why not put a pay click inside useEffect?
---
The direct answer is this. A click happens because of the user. An effect is for sync after paint, not for the user's decision. The pay button is a handler. A small Paytm scene makes the point concrete. A socket is an effect. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Paying from an effect can send money when the page merely opens. It matters because a later review gets stuck on this part. The handler can set payment state. If that part is missing, the happy path still sounds fine and the review fails later. When the user pressed the button, write a handler.
:::

:::qa
What does setState inside a click do?
---
The direct answer is this. The handler calls the setter, React remembers the new value, and the component renders again. The setter belongs in the handler, not in the render body. A small Paytm scene makes the point concrete. You can use the function form for plus. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Writing the DOM directly inside the handler fights React. It matters because a later review gets stuck on this part. The description shows the new amount on the next render. If that part is missing, the happy path still sounds fine and the review fails later. When the amount changes, call the setter and let JSX show the new value.
:::

