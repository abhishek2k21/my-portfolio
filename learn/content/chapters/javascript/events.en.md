---
title: Events
slug: events
section: javascript
code: js
description: "A model of an event, a listener, the event object, and bubbling."
tags: [javascript, events, listener, bubbling]
---

## Introduction

An event is a signal that something happened: a click, a submit, or a keydown. A listener is the function that runs on that signal. In a real browser, button.addEventListener("click", fn) attaches the listener. The event object has a type and a target. The target is the node where the signal started. This chapter's files run that idea with plain objects. The first line is // concept-model. There is no document here.

Bubbling means the signal goes from the target up through the parents. A click on a child button can also be heard by the parent card. stopPropagation stops that chain. In the model, a parent field and a while loop are that chain. The output is buy, then card. In the real DOM the order is the same: the target, then the ancestors. The capture phase is the reverse, and you do not use it at the start. Learn bubble first.

## 1. The signal

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato jaisa order button click signal sun sakta hai. Yeh Zomato ka private handler nahi hai, sirf seekhne ka example hai.
en: An order button like Zomato can listen for a click signal. This is a teaching example, not a private handler from Zomato.
:::

:::steps
title: The signal
subtitle: Like Zomato showing an order click
nodes: Signal | Type | Target
captions: click | name | node
pill: ok | focus
step: 1. Signal | Something happened, and the page reported it. | focus: 0
step: 2. Type | type is click or submit. | focus: 1
step: 3. Target | target is the node where the signal started. | focus: 2
:::

### 1.1 What an event is

:::steps
title: What an event is
subtitle: Like Zomato and What an event is
nodes: Signal | Type | Target
captions: click | name | node
pill: ok | focus
step: 1. Signal | Something happened, and the page reported it. | focus: 0
step: 2. Type | type is click or submit. | focus: 1
step: 3. Target | target is the node where the signal started. | focus: 2
:::

The browser builds many signals. click from a mouse or a keyboard on a button. submit before a form sends. keydown on one key. input when a field changes. You can build a signal yourself, and at the start the browser's signals are enough. Each signal's type is a string. "click" and "Click" differ, because the name is case-sensitive. The sample keeps type in lowercase. The target is the element the user clicked, not its parent, until bubble arrives.

The event object also gives details: target, currentTarget, and sometimes key. currentTarget is the node whose listener is running now. During bubble, target can stay the child and currentTarget can be the parent. In the model, targetId is always the starting node and here is the node now. In Listen.js both are order, because the listener is on the button. The output is click and order. Remember those two fields. Other fields, such as clientX, can wait.

### 1.2 The default action

:::steps
title: The default action
subtitle: Like Zomato and The default action
nodes: Browser | prevent | Form
captions: also runs | stop default | submit
pill: ok | focus
step: 1. Browser also runs | After the click the browser also does its own job. | focus: 0
step: 2. preventDefault | preventDefault stops that job. | focus: 1
step: 3. Form | The default of submit is a page reload. | focus: 2
:::

Some events have a default action. A link's click navigates. A form's submit reloads or navigates. preventDefault() stops that default, not the listener. You can then do your own fetch or validation. The model has no default action, so there is no print of preventDefault. Remember in the prose: the listener running and the browser's default are two jobs. Stopping both takes two calls. preventDefault alone does not stop bubble.

return false used to stop the default in old jQuery. In addEventListener, return false does not mean that. Write preventDefault. Do not think of the listener as async yet. It runs in the same turn the signal arrives. A long calculation makes the listener slow and the page can stall. Keep the listener small and do long work later. The sample only does two console.log calls. It finishes at once.

## 2. The listener

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato jaisa order button click signal sun sakta hai. Yeh Zomato ka private handler nahi hai, sirf seekhne ka example hai.
en: An order button like Zomato can listen for a click signal. This is a teaching example, not a private handler from Zomato.
:::

:::steps
title: The listener
subtitle: Like Zomato showing a handler
nodes: on | List | emit
captions: register | store | run
pill: ok | focus
step: 1. Register | on or addEventListener stores the function. | focus: 0
step: 2. List | Several listeners can sit on one type. | focus: 1
step: 3. Run | emit or the browser calls them. | focus: 2
:::

### 2.1 addEventListener

:::steps
title: addEventListener
subtitle: Like Zomato and addEventListener
nodes: on | List | emit
captions: register | store | run
pill: ok | focus
step: 1. Register | on or addEventListener stores the function. | focus: 0
step: 2. List | Several listeners can sit on one type. | focus: 1
step: 3. Run | emit or the browser calls them. | focus: 2
:::

The real call is button.addEventListener("click", fn). You can write fn as an arrow or a function. In the model, on(node, type, fn) pushes { type, fn } into the listeners array. That is a small account of addEventListener. removeEventListener wants the same function reference. You cannot remove an anonymous arrow because the reference is gone. If you must remove it, keep the function in a const. The sample does not remove. One listener is enough. If there are several, they run in registration order.

The old onclick = fn keeps only one function and drops the previous one. addEventListener adds. Do not write the onclick property in new code. Do not write an HTML onclick attribute either. It mixes HTML and JS and the quoting gets hard. Attach the listener in script. The model's on shows that discipline: a separate function, a separate list. The sample prints only after emit. If you emit before on, nothing prints. The order is: listen first, then the signal.

This is a concept model. The listener sits in a list, and emit prints the type and the id on a click. There is no browser here.

```js Listen.js run
// concept-model: store a listener and emit a click on a plain object
const button = { id: "order", listeners: [] };
function on(node, type, fn) {
  node.listeners.push({ type, fn });
}
function emit(node, type) {
  for (const row of node.listeners) {
    if (row.type === type) row.fn({ type, targetId: node.id });
  }
}
on(button, "click", (event) => {
  console.log(event.type);
  console.log(event.targetId);
});
emit(button, "click");
```

**Expected output**

```output
click
order
```

### 2.2 The event object

:::steps
title: The event object
subtitle: Like Zomato and The event object
nodes: type | target | here
captions: click | start | now
pill: ok | focus
step: 1. type | The name of the signal. | focus: 0
step: 2. target | Where the signal started. | focus: 1
step: 3. here | Whose listener is running now. | focus: 2
:::

The listener receives the event object as the first argument. You can name it event or e. e is short and harder to read. Keep event. The model builds { type, targetId }. In the real object, target is a node, not an id string. You can read event.target.id. The model prints targetId directly so the output stays small. Listen.js prints click and order. If you write the type wrong, "Click", no listener matches and the output is empty. Keep the name exact.

Do not mix event.target and event.currentTarget. If a span sits inside a button and the click is on the span, target can be the span and currentTarget the button, when the listener is on the button. So find the button with closest, and do not trust target.tagName blindly. In the model, the child is one object and the parent is another. The bubble file prints here, which is the model of currentTarget. targetId stays buy in that file, because emit is on the child. The sample prints here so the chain shows.

## 3. Bubbling

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato jaisa order button click signal sun sakta hai. Yeh Zomato ka private handler nahi hai, sirf seekhne ka example hai.
en: An order button like Zomato can listen for a click signal. This is a teaching example, not a private handler from Zomato.
:::

:::steps
title: Bubbling
subtitle: Like Zomato showing a button inside a card
nodes: Child | Parent | Stop
captions: buy | card | optional
pill: ok | focus
step: 1. Child first | The target's listener first. | focus: 0
step: 2. Parent next | Then the parent's listener. | focus: 1
step: 3. Stop | stopPropagation stops the chain. | focus: 2
:::

### 3.1 The chain upward

:::steps
title: The chain upward
subtitle: Like Zomato and The chain upward
nodes: Child | Parent | Stop
captions: buy | card | optional
pill: ok | focus
step: 1. Child first | The target's listener first. | focus: 0
step: 2. Parent next | Then the parent's listener. | focus: 1
step: 3. Stop | stopPropagation stops the chain. | focus: 2
:::

Bubble.js emits a click on the child. The child's listener prints buy. Then the loop goes to the parent and prints card. The output is buy, then card. In the real DOM the order is the same: after the target phase, bubble goes through the ancestors. If some node in the middle has no listener, that node is a skip. The chain does not break. The model while runs until parent is missing. The card has no parent, so there are two lines. A third wrapper would be a third line.

stopPropagation() keeps the rest of the ancestors from hearing. Use it when a parent listener would do the wrong job, such as both the card click and the button click running. Most of the time you keep one listener on the parent and recognize the button from the target. That is delegation. One listener for many buttons. In the model, the parent's listener can read event.targetId. The sample keeps separate listeners so the order shows. You can try delegation in the assignment: on only on the parent, and print targetId.

This concept model is bubbling. An emit on the child reaches the parent. First buy, then card.

```js Bubble.js run
// concept-model: a child event also notifies the parent in this list
const parent = { id: "card", listeners: [] };
const child = { id: "buy", parent, listeners: [] };
function on(node, type, fn) {
  node.listeners.push({ type, fn });
}
function emit(node, type) {
  let current = node;
  while (current) {
    for (const row of current.listeners) {
      if (row.type === type) row.fn({ type, targetId: node.id, here: current.id });
    }
    current = current.parent;
  }
}
on(child, "click", (event) => console.log(event.here));
on(parent, "click", (event) => console.log(event.here));
emit(child, "click");
```

**Expected output**

```output
buy
card
```

### 3.2 Delegation

:::steps
title: Delegation
subtitle: Like Zomato and Delegation
nodes: Parent | Target | One
captions: listens | says who | handler
pill: ok | focus
step: 1. Parent listens | One listener on the parent. | focus: 0
step: 2. Target says who | target says which child. | focus: 1
step: 3. One handler | New buttons do not each need a register. | focus: 2
:::

If a list has a hundred buttons, a hundred listeners are expensive and you forget them on a new button. Keep one click listener on the parent ul. Get the button with event.target.closest("button"). closest is the upward walk from the DOM chapter. In the model, targetId is direct. Delegation breaks when something in the middle calls stopPropagation. stop is right when an inner widget must stay apart from the parent. Otherwise let the chain live. The sample lets the chain live and gives two prints.

The capture phase runs from the parent down to the target first. The third argument true on addEventListener asks for capture. At the start, pass false, or skip the argument, so you get bubble. The two phases confuse people together. In an interview, say: the default is bubble, upward from the target. Capture is for when you need the parent before the target, which is rare. The model is only bubble. Do not turn it into capture unless you write why the output order changed. buy then card is bubble. card then buy would be capture.

## 4. Form and keyboard

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato jaisa order button click signal sun sakta hai. Yeh Zomato ka private handler nahi hai, sirf seekhne ka example hai.
en: An order button like Zomato can listen for a click signal. This is a teaching example, not a private handler from Zomato.
:::

:::steps
title: Form and keyboard
subtitle: Like Zomato showing a submit
nodes: submit | prevent | Read
captions: form | no reload | values
pill: ok | focus
step: 1. submit | Listen for submit on the form, not on the button. | focus: 0
step: 2. prevent | preventDefault stops the reload. | focus: 1
step: 3. Read | Read values with FormData. | focus: 2
:::

### 4.1 The submit event

:::steps
title: The submit event
subtitle: Like Zomato and The submit event
nodes: submit | prevent | Read
captions: form | no reload | values
pill: ok | focus
step: 1. submit | Listen for submit on the form, not on the button. | focus: 0
step: 2. prevent | preventDefault stops the reload. | focus: 1
step: 3. Read | Read values with FormData. | focus: 2
:::

A form can submit from the button's click, and also from Enter. So put the listener on the form's submit, not on the button's click, when you want to stop the send. event.preventDefault() stops the reload. Then read fields with new FormData(form). That connects to the name attribute from the forms chapter. A field with no name does not appear in FormData. The model has no form. The rule lives in the prose. The click sample is separate. It shows a button action. Do not mix both events in one handler.

The input event runs on every change. change sometimes runs on blur. input is right for a search box, and you should not do a heavy call on every key. Debounce is a later pattern. For now: the event type must be right. The sample is click. submit is a different type. On the wrong type the listener stays quiet. Print event.type in the console and look. The model's emit type must be the same string as in on. Listen.js keeps "click" in both places.

### 4.2 The keyboard

:::steps
title: The keyboard
subtitle: Like Zomato and The keyboard
nodes: Tab | Enter | key
captions: focus | activate | name
pill: ok | focus
step: 1. Tab | Tab moves focus. It is not a click. | focus: 0
step: 2. Enter | Enter activates a button. | focus: 1
step: 3. key | event.key is the name of the key that was pressed. | focus: 2
:::

A button receives a click listener and the keyboard activates it too, because a button is focusable. If you put click on a div, Tab will not reach it. That is the button rule from the semantic chapter. The events chapter connects it to the signal. On keydown, event.key is "Enter" or "Escape". event.keyCode is an old number. Use key. The model does not run a keyboard. If you emit(button, "keydown") and the listener is on click, nothing happens. The type must match.

Focus events are separate: focus and blur. They do not bubble. focusin and focusout do bubble. If you want to hear focus on a parent, use focusin. That detail waits until you have a dropdown. At the start, click, submit, and keydown. The two sample files show click: one node, then the parent chain. The outputs are click, order and buy, card. Remember those four words in order. The first file is on the target. The second file is the chain.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: An event is a signal. A listener is the function. | An event is a signal. A listener is a function.
line: Listen first, then emit the signal. | Listen first, then the signal.
line: The target is where the signal started. | The target is where the signal started.
line: Bubbling goes from the target up to the parents. | Bubble goes from the target up to the parents.
line: preventDefault stops the browser default, not the bubble. | preventDefault stops the default, not the bubble.
line: One parent listener can cover many buttons. | One parent listener can cover many buttons.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The signal.** The browser builds many signals. click from a mouse or a keyboard on a button. submit before a form sends. keydown on one key. input when a field changes. You can build a signal yourself, and at the start the browser's signals are enough. Each signal's type is a string. "click" and "Click" differ, because the name is case-sensitive. The sample keeps type in lowercase. The target is the element the user clicked, not its parent, until bubble arrives.
- **2. The listener.** The real call is button.addEventListener("click", fn). You can write fn as an arrow or a function. In the model, on(node, type, fn) pushes { type, fn } into the listeners array. That is a small account of addEventListener. removeEventListener wants the same function reference. You cannot remove an anonymous arrow because the reference is gone. If you must remove it, keep the function in a const. The sample does not remove. One listener is enough. If there are several, they run in registration order.
- **3. Bubbling.** Bubble.js emits a click on the child. The child's listener prints buy. Then the loop goes to the parent and prints card. The output is buy, then card. In the real DOM the order is the same: after the target phase, bubble goes through the ancestors. If some node in the middle has no listener, that node is a skip. The chain does not break. The model while runs until parent is missing. The card has no parent, so there are two lines. A third wrapper would be a third line.
- **4. Form and keyboard.** A form can submit from the button's click, and also from Enter. So put the listener on the form's submit, not on the button's click, when you want to stop the send. event.preventDefault() stops the reload. Then read fields with new FormData(form). That connects to the name attribute from the forms chapter. A field with no name does not appear in FormData. The model has no form. The rule lives in the prose. The click sample is separate. It shows a button action. Do not mix both events in one handler.

## Practice Questions

1. Why does the listener attach before the signal?

:::answer
**Answer:** If on is missing before emit, no function runs. The output stays empty.

1. addEventListener adds. It does not replace.
2. onclick drops the previous one.
3. The sample prints click and order.

**Edges:** An anonymous function is hard to remove.
:::

2. What is the difference between target and currentTarget?

:::answer
**Answer:** target is where the signal started. currentTarget is whose listener is running now.

1. The model has targetId and here.
2. The bubble file prints here.
3. A click on a span can make target the span.

**Edges:** Find the real button with closest.
:::

3. Why is Bubble.js output buy then card?

:::answer
**Answer:** Target first, then the parent. That is bubble.

1. emit is on the child.
2. The while runs up to the parent.
3. Capture would be the reverse.

**Edges:** A middle node with no listener does not break the chain.
:::

4. Why does preventDefault not stop bubble?

:::answer
**Answer:** It only stops the browser's default action, such as a form reload. The chain stops with stopPropagation.

1. A link's default is navigate.
2. return false is not enough in addEventListener.
3. The model has no default action.

**Edges:** Delegation can break if something in the middle stops.
:::

5. Why not a hundred listeners for a hundred buttons?

:::answer
**Answer:** Keep one listener on the parent and recognize the button from the target. That is delegation.

1. It is easy to forget a new button.
2. closest("button") is the upward walk.
3. The sample uses separate listeners to show order.

**Edges:** stopPropagation can block delegation.
:::

6. Why not put the form listener on the button click?

:::answer
**Answer:** Enter also submits. The listener should be on the form's submit.

1. preventDefault stops the reload.
2. FormData reads fields that have a name.
3. click and submit are different types.

**Edges:** On the wrong type the listener stays quiet.
:::

## Assignment

Run Listen.js and match click, order. Then emit before on, see the empty output, and fix the order. Run Bubble.js and match buy, card. Remove the parent listener and only buy should remain. Then keep a listener only on the parent and print targetId, which should be buy. In a note, write that addEventListener, target, currentTarget, and stopPropagation are the real names of these model pieces. Do not write document.

## Q&A

:::qa
What is the difference between an event and a listener?
---
An event is a signal, such as click. A listener is the function that runs on that signal. addEventListener joins the function to the type. In the model, on does that job.

emit or the browser calls the listeners. Register first, then the signal. The type spelling must be exact. The sample prints click and order.
:::

:::qa
In what order does bubbling run?
---
The target first, then the ancestors upward. Bubble.js prints buy then card. A middle node with no listener does not break the chain.

Capture is the reverse and is not the default. stopPropagation stops the remaining ancestors. preventDefault only stops the browser default.
:::

:::qa
When is currentTarget different from target?
---
When the listener is on the parent and the click is on a child or a span. target is the starting node. currentTarget is whose listener is running.

In the model, here is currentTarget and targetId is the starting id. If a span is inside a button, take the button with closest. Do not stop at tagName.
:::

:::qa
What does delegation save?
---
One listener on the parent instead of a hundred on a hundred buttons. A new button is covered on its own. You recognize it from the target.

If stopPropagation sits in the middle, the parent does not hear. The sample keeps separate listeners so buy then card shows. Delegation is the assignment variant.
:::

:::qa
Why not write onclick?
---
The onclick property keeps one function and drops the old one. An HTML attribute mixes HTML and JS. addEventListener adds.

Removing needs the same function reference. An anonymous arrow does not remove. Keep it in a const if you must remove it.
:::

:::qa
How does the keyboard reach a button?
---
A button is focusable. Tab reaches it and Enter activates it. A click on a div is not reached by Tab. On keydown, read event.key, not keyCode.

focus and blur do not bubble. focusin does. The sample does not run a keyboard. If the type does not match, emit stays quiet.
:::

