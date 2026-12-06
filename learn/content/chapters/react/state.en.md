---
title: State
slug: state
section: react
code: js
description: "A hook is a function whose name starts with use. useState gives a value and a setter. React runs the render again after the setter. Hook order stays at the top level."
tags: [react, state, useState, hook]
---

## Introduction

Start with the definition, then place it on a real screen. This definition is A hook. A hook is a function whose name starts with use. It lets a component remember a value, or connect to something outside the render, and React relies on the order of these calls. A Zomato quantity control uses the useState hook so the count survives from one render to the next. The sample prints 1, then 2, then 3. That pair of getter and setter is the teaching model of useState. Call hooks at the top level of the component, not inside an if. The effects chapter walks the full rules, because the order is the memory. When you speak, keep a hook separate from an ordinary helper.

In review, hunt for this pattern first. useState is described as a variable that you assign, like qty = 2, and the screen is expected to update. A local assignment disappears when the function returns. The setter is what asks React to remember and render again. Call the setter. Do not assign the state variable. A Zomato plus button must call setQty. A line that only does qty = qty + 1 changes nothing on the next render. A hook's name starts with use. useState remembers a value, and I change it with the setter.

## 1. A hook

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. In this lesson, it handles a dish quantity the screen remembers. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: A hook
subtitle: Like Zomato showing how useState remembers a quantity
nodes: use | Order | Memory
captions: name | top | list
pill: ok | focus
step: 1. use | The name starts with use. | focus: 0
step: 2. Order | The call stays at the top level. | focus: 1
step: 3. Memory | React ties memory to that order. | focus: 2
:::

### 1.1 A name that starts with use

:::steps
title: A name that starts with use
subtitle: Like Zomato and A name that starts with use
nodes: use | Order | Memory
captions: name | top | list
pill: ok | focus
step: 1. use | The name starts with use. | focus: 0
step: 2. Order | The call stays at the top level. | focus: 1
step: 3. Memory | React ties memory to that order. | focus: 2
:::

Hook order is the idea to name first. React stores hook data in a list that follows the order of hook calls, so the first useState is always the same slot. A Zomato card that always calls useState for quantity first can trust that slot to be the count. If a hook moves inside an if, the list shifts and the next hook reads the wrong slot. That is why the rule is simple: call hooks at the top level, every render, in the same order. Details continue in the effects chapter. When you speak, keep the call order separate from the memory slot.

Retire this slip before it becomes a habit. useState is skipped when quantity is hidden, so a later hook slides into the quantity slot. React does not name the slots in the model of hooks. It uses position. Call the hook every time, and use the value to decide what to show. A Zomato card can hide the quantity text and still call useState so the count is not forgotten. I call hooks at the top level in the same order every render.

### 1.2 Value and setter

:::steps
title: Value and setter
subtitle: Like Zomato and Value and setter
nodes: Start | Set | Plus
captions: 1 | 2 | 3
pill: ok | focus
step: 1. Start | The first value is 1. | focus: 0
step: 2. Set | The setter writes 2. | focus: 1
step: 3. Plus | The function form builds 3. | focus: 2
:::

Give the picture a name before you touch the tools. The name is useState. useState returns the current value and a setter. Calling the setter asks React to remember the next value and render again. The Zomato sample prints 1, then 2 after setQty(2), then 3 after the function updater. The model keeps a box so you can see the pair. Real React also re-runs the component, which this file does not do. The concept-model comment is there so you do not confuse the box with React's renderer. When you speak, keep the value separate from the setter.

Say the trap out loud so you can hear it. The code changes qty by assignment and never calls setQty. The local name is the value from this render. Assigning it does not schedule the next render. Call the setter with the next number, or with a function of the previous number. A Zomato plus control that only assigns a local stays on the old quantity on screen. I change state by calling the setter. Assignment does not render.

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

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. In this lesson, it handles a dish quantity the screen remembers. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Two values
subtitle: Like Zomato showing how quantity and spice stay apart
nodes: Qty | Spice | Hot
captions: 2 | mild | later
pill: ok | focus
step: 1. Qty | Quantity becomes 2. | focus: 0
step: 2. Spice | Spice is still mild. | focus: 1
step: 3. Hot | Later the spice becomes hot. | focus: 2
:::

### 2.1 Separate slots

:::steps
title: Separate slots
subtitle: Like Zomato and Separate slots
nodes: Qty | Spice | Hot
captions: 2 | mild | later
pill: ok | focus
step: 1. Qty | Quantity becomes 2. | focus: 0
step: 2. Spice | Spice is still mild. | focus: 1
step: 3. Hot | Later the spice becomes hot. | focus: 2
:::

One case you can retell is enough to show that you understand Two hooks. Two useState calls are two slots. Updating one does not rewrite the other. The Zomato sample prints 2:mild and then 2:hot, so quantity stayed 2 while spice changed. If both numbers changed together, you stored them in one object and replaced the whole object. One object is fine when the fields always change together. Separate hooks are clearer when they do not. When you speak, keep quantity separate from spice.

Write the wrong move down, then replace it. A single state object is updated with setOrder({ qty: 2 }) and the spice field disappears. The setter replaces the state value. It does not merge fields unless you merge them. Spread the previous object inside a function setter, or use two hooks. A Zomato order that loses spice when quantity changes forgot to copy the other field. Replacing an object state drops fields I do not copy. Separate hooks avoid that.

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

:::steps
title: A function setter
subtitle: Like Zomato and A function setter
nodes: Old | Next | Stale
captions: value | plus | avoid
pill: ok | focus
step: 1. Old | The setter receives the previous value. | focus: 0
step: 2. Next | The function returns the next number. | focus: 1
step: 3. Stale | Adding from an outside stale copy can be wrong. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Updater function. If you pass a function to the setter, React calls it with the latest state and uses the return value as the next state. The quantity sample goes from 2 to 3 with setQty((n) => n + 1), which does not close over an old n. Use this form when the next value depends on the previous one, such as plus or minus. setQty(qty + 1) can be fine in a simple click if qty is from this render. The function form is the safe habit for rapid updates. When you speak, keep the latest value separate from a stale copy.

In review, hunt for this pattern first. Two plus clicks both compute from the same qty they saw at render, so two clicks add only one. Each handler closed over the same number, and neither saw the other's update. Pass n => n + 1 so each update reads the latest value. A Zomato stepper that lags by one after a double tap was adding a stale quantity. When the next state depends on the previous state, I pass a function to the setter.

## 3. Props and state

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. In this lesson, it handles a dish quantity the screen remembers. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Props and state
subtitle: Like Zomato showing the name is a prop and the quantity is state
nodes: Props | State | Render
captions: parent | self | again
pill: ok | focus
step: 1. Props | The parent gives the name. | focus: 0
step: 2. State | This component keeps the quantity. | focus: 1
step: 3. Render | The setter asks for a new render. | focus: 2
:::

### 3.1 Who remembers

:::steps
title: Who remembers
subtitle: Like Zomato and Who remembers
nodes: Props | State | Render
captions: parent | self | again
pill: ok | focus
step: 1. Props | The parent gives the name. | focus: 0
step: 2. State | This component keeps the quantity. | focus: 1
step: 3. Render | The setter asks for a new render. | focus: 2
:::

Ownership is the idea to name first. Props are owned by the parent for this render. State is owned by this component across renders. A Zomato dish name can be a prop from the menu, while the quantity the guest picks is state. If the value should reset whenever the parent passes a new dish, it might be better as a prop or a key, not as forgotten state. Lifting state, a later chapter, is what you do when a parent must own the quantity too. When you speak, keep props separate from state.

Retire this slip before it becomes a habit. The dish name is copied into state on the first render and never updated when the parent changes dishes. State initialises once. It does not follow later props unless you write that sync on purpose. Render the name from props. Keep state for the quantity the user changes. A Zomato page that still shows Idli after the parent switched to Dosa copied the name into state. I render incoming facts from props. I use state for what this component changes.

### 3.2 The first value

:::steps
title: The first value
subtitle: Like Zomato and The first value
nodes: First | Later | Lazy
captions: once | kept | function
pill: ok | focus
step: 1. First | The initial value applies only the first time. | focus: 0
step: 2. Later | A later render keeps the old value. | focus: 1
step: 3. Lazy | An expensive initial value can be built once with a function. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Initial state. The argument to useState is the initial state. React uses it when the slot is created, not as a reset on every render. A Zomato quantity that starts at 1 stays at 3 after plus clicks, even though the source still says useState(1). If you need a reset when the dish id changes, set a key on the component or call the setter when the id changes. Do not expect the initial argument to rerun the memory. Passing a function, useState(() => expensive()), means React calls it only for the initial value. When you speak, keep the initial argument separate from the remembered value.

Say the trap out loud so you can hear it. useState(props.qty) is used as a live binding, and a parent update never appears. The prop is read for the initial value only. If the parent owns the quantity, do not copy it. Take it as a prop and a change callback. A Zomato cart that owns quantity should pass the number down, which is lifting state, not a one-time useState. useState(initial) uses initial once. Later values come from the setter.

## 4. The screen update

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. In this lesson, it handles a dish quantity the screen remembers. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: The screen update
subtitle: Like Zomato showing how the setter asks for a render
nodes: Set | Remember | Run
captions: call | slot | again
pill: ok | focus
step: 1. Set | The button calls the setter. | focus: 0
step: 2. Remember | React stores the new value in the slot. | focus: 1
step: 3. Run | The component runs again. | focus: 2
:::

### 4.1 A new render

:::steps
title: A new render
subtitle: Like Zomato and A new render
nodes: Set | Remember | Run
captions: call | slot | again
pill: ok | focus
step: 1. Set | The button calls the setter. | focus: 0
step: 2. Remember | React stores the new value in the slot. | focus: 1
step: 3. Run | The component runs again. | focus: 2
:::

One case you can retell is enough to show that you understand Re-render. After setState, React renders the component again so the description uses the new value. A Zomato quantity label shows the number from this render. The next render shows the number the setter stored. The Node model updates a box without re-running a component body. Say that out loud so the limit is clear. You do not push the number into the DOM yourself. You return it in the description on the next render. When you speak, keep the setter separate from the next description.

Write the wrong move down, then replace it. The setter is called during render to keep the value corrected, which loops. A set during render schedules another render, and doing it unconditionally never stops. Call the setter from an event, which is the next chapter, or from an effect when you are syncing outside data. A Zomato plus button's onClick is the right place for setQty, not the body of the component. The setter schedules a render. I call it from an event, not from the render body.

### 4.2 Limit of the model

:::steps
title: Limit of the model
subtitle: Like Zomato and Limit of the model
nodes: Box | React | Comment
captions: local | list | mark
pill: ok | focus
step: 1. Box | The model is a local box. | focus: 0
step: 2. React | React keeps an ordered list. | focus: 1
step: 3. Comment | The comment says concept-model. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The stand-in. The stand-in shows the pair and the updates. It does not implement React's list, batching, or re-render. A Zomato lesson can still learn 1 then 2 then 3 from QtyState.js without a browser. Read the concept-model comment before you copy the box into an app. In a real component you call useState from React and return JSX that reads the value. When you speak, keep the model separate from React.

In review, hunt for this pattern first. The box is treated as a global store shared by every dish card. Each component instance has its own hook slots. A shared box would couple every card. Remember that real useState memory belongs to the component instance that called it. Two Zomato cards need two quantities, not one module-level number. The file models one pair. Real state belongs to each component instance.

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

