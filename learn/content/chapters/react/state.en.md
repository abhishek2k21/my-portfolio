---
title: State
slug: state
section: react
code: js
description: "A hook is a function whose name starts with use. useState gives a value and a setter. React runs the render again after the setter. Hook order stays at the top level."
tags: [react, state, useState, hook]
---

## Introduction

A hook is a function whose name starts with `use`. It lets a component remember a value across renders or connect to something outside render, and React relies on the exact call order of these hooks. A Zomato quantity control uses `useState` so the count survives from one render to the next; our sample prints `1`, then `2`, then `3`, modelling that getter-and-setter pair. Always call hooks at the top level of your component, never inside an `if`, because React uses call order as its memory. Keep hooks distinct from ordinary helper functions.

Never treat `useState` like a plain variable you can reassign with `qty = 2` and expect the screen to update. A local variable assignment disappears as soon as the function returns; only calling the setter (`setQty`) asks React to remember the new value and render again.

## 1. A hook

### 1.1 A name that starts with use

React stores hook data in an internal list ordered by hook calls, so the first `useState` always maps to the first slot. A Zomato card that always calls `useState` for quantity first can rely on that slot holding the count. If a hook is placed inside an `if`, the list shifts and subsequent hooks read the wrong slots. Always call hooks at the top level, in the exact same order on every render.

Do not skip calling `useState` when the quantity text is hidden, or a later hook will slide into the quantity slot. Because React identifies hooks by position rather than by name, call the hook unconditionally every render and use its value to decide what to display.

### 1.2 Value and setter

`useState` returns a pair: the current value and a setter function. Calling the setter tells React to store the next value and schedule a re-render. Our Zomato sample prints `1`, then `2` after `setQty(2)`, and then `3` after the updater function. The Node model uses a box object so you can observe the pair, whereas real React also re-runs the component function—which is why the `concept-model` comment marks the difference between the box and React's renderer.

Never update `qty` by direct assignment instead of calling `setQty`. Assigning a local variable only changes this render's binding and never schedules a re-render, leaving a Zomato plus button stuck on the old quantity. Always call the setter with the next value or with a function of the previous value.

This file is a concept model, not the real React or Next runtime. useState gives a value and a setter. Real React runs the render again. This model only shows the pair. Read the print as a stand-in for the screen, because CI does not start the framework.

```js QtyState.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function useState(initial) {
  const box = { current: initial };
  function setState(next) {
    box.current = typeof next === "function" ? next(box.current) : next;
  }
  return [() => box.current, setState];
}
const pair = useState(1);
const getQty = pair[0];
const setQty = pair[1];
console.log(getQty());
setQty(2);
console.log(getQty());
setQty((n) => n + 1);
console.log(getQty());
```

**Expected output**

```output
1
2
3
```

## 2. Two values

### 2.1 Separate slots

Two `useState` calls create two independent slots, so updating one does not overwrite the other. The Zomato sample prints `2:mild` and then `2:hot`, showing that `qty` stayed `2` while `spice` changed. Storing fields in a single object works fine when they always change together, whereas separate hooks are cleaner when they update independently. Keep `qty` and `spice` conceptually separate when they change on different user actions.

Avoid updating a single state object with `setOrder({ qty: 2 })`, because React's `useState` setter replaces the state value rather than merging fields. Any field you omit—like `spice`—simply disappears unless you spread the previous object inside a function setter or split them into two separate hooks.

This file is a concept model, not the real React or Next runtime. Two state values are separate, and changing one does not change the other. Read the print as a stand-in for the screen, because CI does not start the framework.

```js TwoStates.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function makeState(initial) {
  const box = { current: initial };
  return {
    get() { return box.current; },
    set(next) { box.current = next; },
  };
}
const qtyState = makeState(1);
const spice = makeState("mild");
qtyState.set(2);
console.log(qtyState.get() + ":" + spice.get());
spice.set("hot");
console.log(qtyState.get() + ":" + spice.get());
```

**Expected output**

```output
2:mild
2:hot
```

### 2.2 A function setter

When you pass an updater function to the setter, React calls it with the latest queued state and uses its return value as the next state. Our quantity sample moves from `2` to `3` via `setQty((n) => n + 1)`, avoiding any stale closure over an old `n`. While `setQty(qty + 1)` works for a single click, the updater function is the safe habit whenever the next value depends on the previous one.

Watch out for rapid double-clicks where two handlers both compute from the same `qty` captured during render, causing two clicks to add only `1`. Passing `n => n + 1` ensures each update reads the latest value so a Zomato stepper never lags behind after a quick double tap.

## 3. Props and state

### 3.1 Who remembers

Props are owned by the parent for the current render, whereas state is owned by the component itself across renders. A Zomato dish name comes from the menu as a prop, while the quantity a guest picks is local state. If a value needs to reset whenever the parent switches dishes, it belongs in props or under a new `key`, not in stale state. When the parent also needs to own the quantity, you lift state up (covered in a later chapter).

Do not copy a prop like `dishName` into state on the first render and expect it to stay in sync when the parent switches dishes. State initialises only once; render incoming facts directly from `props` and reserve state for values this component actually changes.

### 3.2 The first value

The argument passed to `useState` is the initial state: React uses it only when creating the slot on the first render, not as a reset on every render. A Zomato quantity starting at `1` stays at `3` after plus clicks even though the code still reads `useState(1)`. If you need an expensive computation for the initial value, pass a function like `useState(() => expensive())` so React calls it only once.

Never write `useState(props.qty)` expecting it to act as a live binding to parent updates. If the parent owns the quantity, do not copy it into state—receive it as a prop along with a change callback instead.

## 4. The screen update

### 4.1 A new render

After calling the setter, React renders the component again so the returned UI description reflects the new value. You never push the updated number into the DOM yourself; you simply return it in the description on the next render. Our Node model updates a box without re-running a component body, so keep that limitation in mind.

Never call a state setter unconditionally during the render body itself. Calling `setState` during render schedules another render immediately, creating an infinite loop. Always call setters from event handlers (the next chapter) or from effects when syncing with external data—a Zomato plus button's `onClick` is the right place for `setQty`.

### 4.2 Limit of the model

The Node stand-in shows the `[value, setter]` pair and updates, without implementing React's hook list, batching, or re-rendering. You can still follow `1`, `2`, `3` in `QtyState.js` without a browser, as long as you read the `concept-model` comment before writing real app code.

Do not treat the sample's `box` as a global store shared across every dish card. In real React, each component instance has its own isolated hook slots, so two Zomato cards maintain two separate quantities rather than sharing one module-level number.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A hook is a function whose name starts with use. | React remembers the order of these calls.
line: useState gives me the value and a setter. | Assignment does not ask for the next render.
line: I call hooks at the top level, in the same order. | A hook inside an if shifts the slot.
line: Two useState calls are two slots. | Changing quantity does not change spice.
line: If the next value depends on the previous one, I pass a function. | Fast clicks can read an old copy.
line: Props come from the parent. State is what this component remembers. | The name is a prop. The quantity is state.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. A hook.** Hook order is the idea to name first. React stores hook data in a list that follows the order of hook calls, so the first useState is always the same slot. A Zomato card that always calls useState for quantity first can trust that slot to be the count. If a hook moves inside an if, the list shifts and the next hook reads the wrong slot. That is why the rule is simple: call hooks at the top level, every render, in the same order. Details continue in the effects chapter. When you speak, keep the call order separate from the memory slot.
- **2. Two values.** One case you can retell is enough to show that you understand Two hooks. Two useState calls are two slots. Updating one does not rewrite the other. The Zomato sample prints 2:mild and then 2:hot, so quantity stayed 2 while spice changed. If both numbers changed together, you stored them in one object and replaced the whole object. One object is fine when the fields always change together. Separate hooks are clearer when they do not. When you speak, keep quantity separate from spice.
- **3. Props and state.** Ownership is the idea to name first. Props are owned by the parent for this render. State is owned by this component across renders. A Zomato dish name can be a prop from the menu, while the quantity the guest picks is state. If the value should reset whenever the parent passes a new dish, it might be better as a prop or a key, not as forgotten state. Lifting state, a later chapter, is what you do when a parent must own the quantity too. When you speak, keep props separate from state.
- **4. The screen update.** One case you can retell is enough to show that you understand Re-render. After setState, React renders the component again so the description uses the new value. A Zomato quantity label shows the number from this render. The next render shows the number the setter stored. The Node model updates a box without re-running a component body. Say that out loud so the limit is clear. You do not push the number into the DOM yourself. You return it in the description on the next render. When you speak, keep the setter separate from the next description.
- **5. Edge.** A hook should not be called inside an if.

## Practice Questions

1. What is a hook?

:::answer
**Answer:** A hook is a function whose name starts with use, and it lets a component remember a value or connect outside the render.

1. useState is a hook.
2. React remembers the order of these calls.
3. The full rules of hooks are in the effects chapter.

**Edges:** A hook should not be called inside an if.
:::

2. What does useState return?

:::answer
**Answer:** useState returns the current value and a setter, and the sample prints 1, then 2, then 3.

1. The first print is the initial 1.
2. setQty(2) sets the value to 2.
3. A function setter builds the next number from the old value.

**Edges:** The model does not run the render again. Real React does.
:::

3. How do two pieces of state stay separate?

:::answer
**Answer:** Each useState keeps its own value, so spice stays mild when quantity becomes 2 until you set spice.

1. The first line is 2:mild.
2. After spice.set to hot, the line is 2:hot.
3. Keeping both in one object is sometimes useful and sometimes not.

**Edges:** If you keep two fields in one state, you update them together.
:::

4. Why pass a function to the setter?

:::answer
**Answer:** A function setter builds the next number from the latest value, so you do not add using a stale copy.

1. The sample's third print is 3.
2. If a stale qty is 1, qty plus 1 can wrongly produce 2.
3. Use the function form for plus one.

**Edges:** Two fast clicks can both read the old value.
:::

5. How is state different from props?

:::answer
**Answer:** Props come from the parent, while state is what the component remembers and changes with a setter.

1. The dish name can be a prop.
2. The quantity can be state.
3. A state change leads to a new render.

**Edges:** Copying a prop into state and leaving it there can break the sync.
:::

6. Why is the initial value used only the first time?

:::answer
**Answer:** The initial value is applied on the first call, and later renders keep the state you already have.

1. The first print of 1 is the initial value.
2. After the setter, 2 stays.
3. The model shows this with a box. React uses its own list.

**Edges:** The initial expression can run on every render, and the value still stays the first one.
:::

## Assignment

Write one small file yourself today and run it. Write a small useState model that starts at 1, sets 2, then adds one, and prints three lines. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Zomato. It is your practice, so do not invent a private number.

## Q&A

:::qa
What do you call a function whose name starts with use?
---
The direct answer is this. A hook is a function whose name starts with use, and it lets a component remember a value or connect outside the render. useState is a hook. A small Zomato scene makes the point concrete. React remembers the order of these calls. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A hook should not be called inside an if. It matters because a later review gets stuck on this part. The full rules of hooks are in the effects chapter. If that part is missing, the happy path still sounds fine and the review fails later. When a name starts with use, keep the call at the top level.
:::

:::qa
Why is the return a pair of value and setter?
---
The direct answer is this. useState returns the current value and a setter, and the sample prints 1, then 2, then 3. The first print is the initial 1. A small Zomato scene makes the point concrete. setQty(2) sets the value to 2. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. The model does not run the render again. Real React does. It matters because a later review gets stuck on this part. A function setter builds the next number from the old value. If that part is missing, the happy path still sounds fine and the review fails later. When the quantity changes, call the setter and let React render again.
:::

:::qa
Why does changing quantity leave spice alone?
---
The direct answer is this. Each useState keeps its own value, so spice stays mild when quantity becomes 2 until you set spice. The first line is 2:mild. A small Zomato scene makes the point concrete. After spice.set to hot, the line is 2:hot. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. If you keep two fields in one state, you update them together. It matters because a later review gets stuck on this part. Keeping both in one object is sometimes useful and sometimes not. If that part is missing, the happy path still sounds fine and the review fails later. When the values are independent, keep separate useState calls.
:::

:::qa
When is setQty(n => n + 1) better than setQty(qty + 1)?
---
The direct answer is this. A function setter builds the next number from the latest value, so you do not add using a stale copy. The sample's third print is 3. A small Zomato scene makes the point concrete. If a stale qty is 1, qty plus 1 can wrongly produce 2. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Two fast clicks can both read the old value. It matters because a later review gets stuck on this part. Use the function form for plus one. If that part is missing, the happy path still sounds fine and the review fails later. When the next value depends on the previous one, pass a function to the setter.
:::

:::qa
Which value does the parent pass, and which value does the component remember?
---
The direct answer is this. Props come from the parent, while state is what the component remembers and changes with a setter. The dish name can be a prop. A small Zomato scene makes the point concrete. The quantity can be state. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Copying a prop into state and leaving it there can break the sync. It matters because a later review gets stuck on this part. A state change leads to a new render. If that part is missing, the happy path still sounds fine and the review fails later. When the value belongs only to this component, use useState.
:::

:::qa
Why does useState(1) not reset to 1 on every render?
---
The direct answer is this. The initial value is applied on the first call, and later renders keep the state you already have. The first print of 1 is the initial value. A small Zomato scene makes the point concrete. After the setter, 2 stays. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. The initial expression can run on every render, and the value still stays the first one. It matters because a later review gets stuck on this part. The model shows this with a box. React uses its own list. If that part is missing, the happy path still sounds fine and the review fails later. When the initial value is expensive, use the lazy function form.
:::

