---
title: Events
slug: events
section: react
code: js
description: "An event handler runs on the user's click or submit. Pass a function to onClick. Do not call it there. preventDefault on a form stops the reload."
tags: [react, events, onClick, preventDefault]
---

## Introduction

Give the picture a name before you touch the tools. The name is An event handler. An event handler is a function React calls when the user does something, such as a click or a submit, after the screen has already been described. A Paytm pay button passes a click event, and the sample prints narrowed:click:pay only when the type is click. Write onClick={pay} to pass the function. onClick={pay()} calls it while rendering, which is too early. This is not an effect. An effect syncs after paint. A handler waits for the user. The file is a concept-model of that wait. When you speak, keep a handler separate from an effect.

Say the trap out loud so you can hear it. The pay function is called in the JSX attribute, so the payment starts during render. Braces run the expression now. Parentheses call the function now. Pass pay, or pass () => pay(amount) when you need to include a value. A Paytm button that charges on every render was written as onClick={pay()} instead of onClick={pay}. I pass a function to onClick. I do not call it in the attribute.

## 1. A click

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. In this lesson, it handles a pay button click caught by a handler. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: A click
subtitle: Like Paytm showing how a pay button accepts only a click
nodes: Event | Id | Other
captions: type | pay | reject
pill: ok | focus
step: 1. Event | The event type should be click. | focus: 0
step: 2. Id | The id pay is printed. | focus: 1
step: 3. Other | Submit is rejected by this handler. | focus: 2
:::

### 1.1 The handler

:::steps
title: The handler
subtitle: Like Paytm and The handler
nodes: Event | Id | Other
captions: type | pay | reject
pill: ok | focus
step: 1. Event | The event type should be click. | focus: 0
step: 2. Id | The id pay is printed. | focus: 1
step: 3. Other | Submit is rejected by this handler. | focus: 2
:::

onClick is the idea to name first. onClick receives a function. React calls that function with an event when the user clicks. The Paytm sample prints narrowed:click:pay for a click and rejected for a submit. Narrow on event.type before you trust the id. A different type is not this button's action. The model is a plain object. Real React passes a synthetic event with a similar type field. When you speak, keep the function separate from the event.

Retire this slip before it becomes a habit. The handler ignores the type and always pays. The same function might be reused, and a non-click would still move money. Return early unless event.type is click. A Paytm control that shares a function between click and keyboard should still check the type it claims to handle. I narrow the event type before I act. A click handler handles click.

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

:::steps
title: Pass a function
subtitle: Like Paytm and Pass a function
nodes: Pass | Call | Arrow
captions: pay | now | later
pill: ok | focus
step: 1. Pass | onClick={pay} gives the function. | focus: 0
step: 2. Call | onClick={pay()} runs now. | focus: 1
step: 3. Arrow | () => pay(50) is for the later click. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Pass, do not call. The attribute needs a function value. Calling the function in the attribute runs it during render. A Paytm amount button should be onClick={() => pay(50)} when 50 must be included, not onClick={pay(50)}. If the payment fires when the page appears, look for parentheses in the onClick expression. This is the same braces rule as JSX expressions. The expression's result is what you pass, and that result must be a function. When you speak, keep a function value separate from a call.

Say the trap out loud so you can hear it. onClick={pay(id)} is used inside a list, so every row pays during render. Each row evaluates the call while React is building the description. Write onClick={() => pay(id)} so the id is captured and the call waits. A Paytm list of bills should charge the bill you click, not every bill on screen. I pass () => pay(id) when the handler needs an id. I never write onClick={pay(id)}.

## 2. Submit

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. In this lesson, it handles a pay button click caught by a handler. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Submit
subtitle: Like Paytm showing how preventDefault stops a form reload
nodes: Submit | Prevent | Amount
captions: type | flag | 50
pill: ok | focus
step: 1. Submit | The type should be submit. | focus: 0
step: 2. Prevent | preventDefault sets the flag true. | focus: 1
step: 3. Amount | The amount 50 is printed. | focus: 2
:::

### 2.1 The default action

:::steps
title: The default action
subtitle: Like Paytm and The default action
nodes: Submit | Prevent | Amount
captions: type | flag | 50
pill: ok | focus
step: 1. Submit | The type should be submit. | focus: 0
step: 2. Prevent | preventDefault sets the flag true. | focus: 1
step: 3. Amount | The amount 50 is printed. | focus: 2
:::

One case you can retell is enough to show that you understand preventDefault. preventDefault stops the browser's built-in action for that event. On submit, the built-in action is a full page navigation. The Paytm sample prints narrowed:submit:50 and prevented:true, then rejected for a click. If the page flashes white after pay, the default submit still ran. Call preventDefault on the submit event, then run your own payment state update. When you speak, keep the browser default separate from your handler.

Write the wrong move down, then replace it. preventDefault is called on a click and the team thinks that also stops every link on the page. It only cancels the default of the event you received. Use it on the submit event of the form you handle. A Paytm form should prevent its own submit. A nearby help link can still navigate. preventDefault stops this event's default action, such as a form reload.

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

:::steps
title: Take the amount now
subtitle: Like Paytm and Take the amount now
nodes: Read | Local | Later
captions: now | keep | use
pill: ok | focus
step: 1. Read | Read the amount from the event now. | focus: 0
step: 2. Local | Keep it in a local variable. | focus: 1
step: 3. Later | A later async call uses the local. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Read now. Read the fields you need from the event immediately, and keep them in locals before any await. A Paytm handler can copy amount 50 into a local, then await a request, and still know the amount. Older React pooled events and cleared them. Copying first is still a clear habit. The sample reads event.amount only after the type has been narrowed to submit. When you speak, keep a local copy separate from the event later.

In review, hunt for this pattern first. The handler awaits first and then reads event.amount. The event object is a snapshot of the action. Delaying the read makes the flow harder to trust. const amount = event.amount at the top, then await. A Paytm pay call should send the amount the user submitted, not a field read after a slow network hop. I copy event fields before I await. The type is already narrowed.

## 3. Connect to state

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. In this lesson, it handles a pay button click caught by a handler. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Connect to state
subtitle: Like Paytm showing how a click calls the setter
nodes: Click | Set | Show
captions: user | next | next render
pill: ok | focus
step: 1. Click | The user presses the button. | focus: 0
step: 2. Set | The handler calls the setter. | focus: 1
step: 3. Show | The next render shows the new amount. | focus: 2
:::

### 3.1 Setter in the handler

:::steps
title: Setter in the handler
subtitle: Like Paytm and Setter in the handler
nodes: Click | Set | Show
captions: user | next | next render
pill: ok | focus
step: 1. Click | The user presses the button. | focus: 0
step: 2. Set | The handler calls the setter. | focus: 1
step: 3. Show | The next render shows the new amount. | focus: 2
:::

Handler updates state is the idea to name first. The handler calls the setter. React stores the value and renders again so the description shows it. A Paytm amount that goes from 50 to 60 does it in onClick, not in the component body. If the number changes without a click, look for a setState during render. Use the function form when the next amount depends on the previous amount. When you speak, keep the click separate from the next render.

Retire this slip before it becomes a habit. The handler writes the amount into the DOM with a query selector. React will overwrite that node on the next render from state that never changed. setAmount in the handler, and render the amount from state. A Paytm label should read the state value in JSX, not a node the handler edited by hand. Handlers call setters. The next render shows the value. I do not edit the DOM by hand.

### 3.2 Bubbling

:::steps
title: Bubbling
subtitle: Like Paytm and Bubbling
nodes: Child | Parent | Stop
captions: button | row | when
pill: ok | focus
step: 1. Child | The button runs its handler first. | focus: 0
step: 2. Parent | The event can reach the parent. | focus: 1
step: 3. Stop | stopPropagation when the parent should not hear it. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Bubbling. A click on a child can also be heard by parent handlers, because the event travels up the tree. A Paytm row that opens details and a pay button inside it can both hear the same click unless you stop it. If a pay click also navigates the row, the event bubbled. stopPropagation stops the travel. preventDefault stops the browser action. They are different. When you speak, keep stopPropagation separate from preventDefault.

Say the trap out loud so you can hear it. Every button calls stopPropagation, so a document-level shortcut never sees the click. Stopping the bubble by habit hides clicks from parents that needed them. Stop propagation only when a parent handler would do the wrong thing. A Paytm pay button inside a clickable row should stop the bubble so the row does not also open. I stop propagation only to keep a parent from handling the same click.

## 4. How to say it

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. In this lesson, it handles a pay button click caught by a handler. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: How to say it
subtitle: Like Paytm showing how to put the handler and the effect in different sentences
nodes: User | Pass | Effect
captions: click | function | other
pill: ok | focus
step: 1. User | First say the user's action. | focus: 0
step: 2. Pass | Then say you pass a function. | focus: 1
step: 3. Effect | Give the effect a separate sentence. | focus: 2
:::

### 4.1 Two sentences

:::steps
title: Two sentences
subtitle: Like Paytm and Two sentences
nodes: User | Pass | Effect
captions: click | function | other
pill: ok | focus
step: 1. User | First say the user's action. | focus: 0
step: 2. Pass | Then say you pass a function. | focus: 1
step: 3. Effect | Give the effect a separate sentence. | focus: 2
:::

One case you can retell is enough to show that you understand Two sentences. One sentence: a handler runs because the user acted, and I pass the function instead of calling it. Another sentence: an effect syncs after paint. Paytm pay is the first sentence. A balance subscription is the second. If your answer only says useEffect, you have not described the button. The samples show the narrowed type and preventDefault. They do not open a socket. When you speak, keep the handler separate from the effect.

Write the wrong move down, then replace it. The interview answer puts the payment inside useEffect so it runs once. Once on mount is still not a click. The user did not press pay. Say the button's onClick calls pay after preventDefault on a form. A Paytm checkout that pays on mount would scare a user who only opened the page. Pay belongs in the click handler. The effect is for sync, not for the payment.

### 4.2 The model

:::steps
title: The model
subtitle: Like Paytm and The model
nodes: Object | React | Comment
captions: event | wrapper | model
pill: ok | focus
step: 1. Object | The event is a plain object. | focus: 0
step: 2. React | Real React gives a wrapper. | focus: 1
step: 3. Comment | The comment says concept-model. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The stand-in. The stand-in is a function that narrows event.type and calls preventDefault. It is not a browser. PayClick.js and PaySubmit.js print the branches a Paytm handler would take. There is no real click in CI. The object is the event. In an app, the JSX attribute wires the same function to the button. When you speak, keep the model separate from the button.

In review, hunt for this pattern first. The sample object is copied into a real onClick and expected to replace React's event. React will pass its own event. Your handler should read type and preventDefault on whatever it receives. Learn the branches here, and in the app read the event argument React gives you. A Paytm onClick={(event) => ...} uses React's event, not the sample literal. The file models the branches. The app receives React's event.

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

