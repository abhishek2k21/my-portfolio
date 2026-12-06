---
title: "Lifting state"
slug: lifting-state
section: react
code: js
description: "A shared value lives in the parent's state. The child receives the value and the setter as props. Do not store again what you can calculate."
tags: [react, lifting-state, props, shared]
---

## Introduction

Start with the definition, then place it on a real screen. This definition is Lifting state. Lifting state means moving the useState call to the closest parent that must share the value with more than one child. An Uber pickup starts at Home and becomes Airport in the parent, and the child label reads whichever the parent holds. If two components show different pickups after one edit, each one kept its own state. The child does not own the memory. It receives the value and the setter as props. This file is a concept-model of that ownership. When you speak, keep the parent separate from the child.

In review, hunt for this pattern first. Each widget copies the pickup into its own useState, so the map and the form disagree. Two pieces of state are two memories. An edit in one does not write the other. Keep one pickup in the parent and pass it down. Uber's sample would be wrong if Home and Airport lived in different functions with no shared variable. I lift state to the parent that shares it. Children receive value and setter.

## 1. The parent remembers

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. In this lesson, it handles a pickup given to both a map and a form from one piece of state. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: The parent remembers
subtitle: Like Uber showing how pickup stays in one place
nodes: Home | Set | Read
captions: start | Airport | child
pill: ok | focus
step: 1. Home | The start is Home. | focus: 0
step: 2. Set | The setter writes Airport. | focus: 1
step: 3. Read | The child reads that same string. | focus: 2
:::

### 1.1 One variable

:::steps
title: One variable
subtitle: Like Uber and One variable
nodes: Home | Set | Read
captions: start | Airport | child
pill: ok | focus
step: 1. Home | The start is Home. | focus: 0
step: 2. Set | The setter writes Airport. | focus: 1
step: 3. Read | The child reads that same string. | focus: 2
:::

Single source is the idea to name first. One variable in the parent is the source of truth. Children read it. They do not keep a second copy. Uber prints pickup:Home and then pickup:Airport from the same function's variable. If you search the child and find useState for pickup, it is not lifted. Real React re-renders the parent after setState so every child sees the new prop. When you speak, keep one variable separate from two copies.

Retire this slip before it becomes a habit. The child stores props.pickup in state on mount and ignores later props. That copy is the initial value only. The parent's later Airport never arrives. Render props.pickup directly. An Uber pin that stays on Home after the form chose Airport copied the prop once. I render the lifted value from props. I do not copy it into child state.

This file is a concept model, not the real React or Next runtime. State lives in the parent, and the child only reads the current pickup. Read the print as a stand-in for the screen, because CI does not start the framework.

```js LiftPickup.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function screen() {
  let pickup = "Home";
  function setPickup(next) { pickup = next; }
  function label() { return "pickup:" + pickup; }
  const before = label();
  setPickup("Airport");
  const after = label();
  return [before, after];
}
const lines = screen();
console.log(lines[0]);
console.log(lines[1]);
```

**Expected output**

```output
pickup:Home
pickup:Airport
```

### 1.2 A setter prop

:::steps
title: A setter prop
subtitle: Like Uber and A setter prop
nodes: Parent | Prop | Child
captions: owns | down | calls
pill: ok | focus
step: 1. Parent | The parent creates the setter. | focus: 0
step: 2. Prop | The setter goes down as a prop. | focus: 1
step: 3. Child | The child calls it. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Pass the setter. The parent passes setPickup down. The child calls it with the next place. The parent keeps the variable. An Uber text field can call the prop when the rider types, and the map reads the same pickup. The child should not invent a second setter that writes a different variable. This is still props. Lifting does not replace props. It chooses who owns the state. When you speak, keep ownership separate from the prop.

Say the trap out loud so you can hear it. The child receives the setter and also calls a local setState, so only the child updates. The local update never reaches the sibling. Call only the setter from props for the shared field. An Uber form that updates itself but not the map used a local setter. For a shared field I call the parent's setter, not a local one.

## 2. Two readers

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. In this lesson, it handles a pickup given to both a map and a form from one piece of state. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Two readers
subtitle: Like Uber showing how one name shows in two places
nodes: Set | From | Note
captions: Asha | same | same
pill: ok | focus
step: 1. Set | setText writes Asha. | focus: 0
step: 2. From | The from field shows Asha. | focus: 1
step: 3. Note | The note field also shows Asha. | focus: 2
:::

### 2.1 The same text

:::steps
title: The same text
subtitle: Like Uber and The same text
nodes: Set | From | Note
captions: Asha | same | same
pill: ok | focus
step: 1. Set | setText writes Asha. | focus: 0
step: 2. From | The from field shows Asha. | focus: 1
step: 3. Note | The note field also shows Asha. | focus: 2
:::

One case you can retell is enough to show that you understand Two readers. Two fields that must match should read one variable. A setter changes that variable once. Uber prints from:Asha, note:Asha, then from:Ravi after one setText. If the note stayed Asha while from became Ravi, they were not sharing. Share only when the product says they are the same fact. When you speak, keep one fact separate from two labels.

Write the wrong move down, then replace it. The rider name and the promo code share one state because both are strings. The same type is not the same fact. Editing the name would wipe the code. Lift a value only if two places must show that same fact. Uber should not store a promo in the pickup variable. I share state when it is one fact in two places, not when two strings happen to exist.

This file is a concept model, not the real React or Next runtime. One piece of state gives two fields the same text, and the setter changes both. Read the print as a stand-in for the screen, because CI does not start the framework.

```js ShareText.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
let text = "";
function setText(next) { text = next; }
function field(label) { return label + ":" + text; }
setText("Asha");
console.log(field("from"));
console.log(field("note"));
setText("Ravi");
console.log(field("from"));
```

**Expected output**

```output
from:Asha
note:Asha
from:Ravi
```

### 2.2 Derived text

:::steps
title: Derived text
subtitle: Like Uber and Derived text
nodes: Source | Label | No copy
captions: pickup | compute | state
pill: ok | focus
step: 1. Source | Pickup is the source. | focus: 0
step: 2. Label | The label is built during render. | focus: 1
step: 3. No copy | There is no separate state for the label. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Derive it. If the label is only Pickup: plus the place, compute it while rendering. Do not store it. Uber's label function returns pickup: plus the variable. There is no second useState. A stored label that still says Home after setPickup to Airport is a stale copy. Derive during render unless the calculation is expensive enough to memoize, which is a later concern. When you speak, keep the source separate from a derived label.

In review, hunt for this pattern first. An effect copies pickup into label state after every change. That effect is a sync bug waiting to miss one update. Delete the effect and the extra state. Compute the label. An Uber subtitle that lags one place behind the pin was stored state. I compute derived text during render. I do not sync it with an effect.

## 3. How far up

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. In this lesson, it handles a pickup given to both a map and a form from one piece of state. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: How far up
subtitle: Like Uber showing lift state only as far as needed
nodes: Need | Parent | Stop
captions: share | near | there
pill: ok | focus
step: 1. Need | First see who shares it. | focus: 0
step: 2. Parent | Choose their closest parent. | focus: 1
step: 3. Stop | Do not take it higher than that. | focus: 2
:::

### 3.1 The closest parent

:::steps
title: The closest parent
subtitle: Like Uber and The closest parent
nodes: Need | Parent | Stop
captions: share | near | there
pill: ok | focus
step: 1. Need | First see who shares it. | focus: 0
step: 2. Parent | Choose their closest parent. | focus: 1
step: 3. Stop | Do not take it higher than that. | focus: 2
:::

Closest parent is the idea to name first. Lift only to the closest parent of the children that need the value. Higher than that widens every update. Uber can keep pickup in the trip screen, not in the whole app, if only the map and the form need it. If a settings page re-renders when the pickup changes, the state was lifted too far. Props through one or two levels are normal. Context is for a value many distant branches read. When you speak, keep the closest parent separate from the app root.

Retire this slip before it becomes a habit. Every piece of state is placed in the root component on day one. The root then renders the whole tree for a keystroke in one form. Start local. Lift when a second component needs the value. An Uber promo field can stay inside its form until the receipt must show it. I lift to the closest parent, and only when a second child needs the value.

### 3.2 Drilling

:::steps
title: Drilling
subtitle: Like Uber and Drilling
nodes: Pass | Two | Many
captions: through | ok | context
pill: ok | focus
step: 1. Pass | A middle component passes the prop on. | focus: 0
step: 2. Two | Two levels are fine. | focus: 1
step: 3. Many | Many levels are a place to think about context. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Prop drilling. Prop drilling is passing a prop through components that do not use it, only so a deeper child can. Uber might pass setPickup through a layout that only places the form. That one extra hop is still fine. Count the hops. A handful of props is clearer than a context nobody can trace. The context chapter is the next tool when many branches read the same user or theme. When you speak, keep a few props separate from context.

Say the trap out loud so you can hear it. A context is added for one pickup shared by two siblings. Context hides the data flow. The parent already can see both children. Lift to that parent and pass props. An Uber trip screen does not need an app-wide pickup context. I pass props for a short hop. I reach for context when many distant readers need the same value.

## 4. How to say it

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. In this lesson, it handles a pickup given to both a map and a form from one piece of state. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: How to say it
subtitle: Like Uber showing how to explain a lift with one example
nodes: Own | Pass | One
captions: parent | props | truth
pill: ok | focus
step: 1. Own | The parent owns the state. | focus: 0
step: 2. Pass | The value and the setter are props. | focus: 1
step: 3. One | There is one source of truth. | focus: 2
:::

### 4.1 Home to Airport

:::steps
title: Home to Airport
subtitle: Like Uber and Home to Airport
nodes: Own | Pass | One
captions: parent | props | truth
pill: ok | focus
step: 1. Own | The parent owns the state. | focus: 0
step: 2. Pass | The value and the setter are props. | focus: 1
step: 3. One | There is one source of truth. | focus: 2
:::

One case you can retell is enough to show that you understand The example. Say: the pickup lives in the parent, the form calls setPickup, and the map reads pickup. One variable, two views. Uber's prints Home then Airport are that story. Add that a derived label is computed, not stored. If they ask how far, say the closest parent. When you speak, keep one variable separate from two views.

Write the wrong move down, then replace it. The answer says we use Redux for any two components. A parent is enough for two children. A library is optional. Show the lift first. An Uber interview can be answered with Home and Airport and no library name. Two children share a parent variable. I pass the value and the setter down.

### 4.2 The model

:::steps
title: The model
subtitle: Like Uber and The model
nodes: Variable | React | Comment
captions: let | state | model
pill: ok | focus
step: 1. Variable | The model is one let variable. | focus: 0
step: 2. React | Real React is useState. | focus: 1
step: 3. Comment | The comment says concept-model. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The stand-in. The stand-in uses a variable in an outer function. React uses useState in the parent component. The ownership story matches. LiftPickup.js and ShareText.js are the Uber models. Do not copy the let into a module scope for a real app. That would share one pickup across every trip. Each parent instance should own its state, which real useState does. When you speak, keep the model separate from useState.

In review, hunt for this pattern first. The sample variable is described as a global store for the company. It is a lesson variable inside one function. Call it the parent's state. Uber here is a picture of a pickup shared by two views. The variable stands in for parent state. It is not a global store.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: I lift state to the parent that shares it with both children. | The map and the form read one pickup.
line: The child calls the setter it received as a prop. | The child does not keep its own copy.
line: I compute a label from pickup instead of storing it. | A second piece of state can break the sync.
line: I lift only as far as the closest parent. | Keeping it at the root can render a lot on each keystroke.
line: A short prop hop is fine. Context is for many distant readers. | Context is not required for two siblings.
line: Two strings are not one fact just because both are text. | The name and the promo should stay apart.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The parent remembers.** Single source is the idea to name first. One variable in the parent is the source of truth. Children read it. They do not keep a second copy. Uber prints pickup:Home and then pickup:Airport from the same function's variable. If you search the child and find useState for pickup, it is not lifted. Real React re-renders the parent after setState so every child sees the new prop. When you speak, keep one variable separate from two copies.
- **2. Two readers.** One case you can retell is enough to show that you understand Two readers. Two fields that must match should read one variable. A setter changes that variable once. Uber prints from:Asha, note:Asha, then from:Ravi after one setText. If the note stayed Asha while from became Ravi, they were not sharing. Share only when the product says they are the same fact. When you speak, keep one fact separate from two labels.
- **3. How far up.** Closest parent is the idea to name first. Lift only to the closest parent of the children that need the value. Higher than that widens every update. Uber can keep pickup in the trip screen, not in the whole app, if only the map and the form need it. If a settings page re-renders when the pickup changes, the state was lifted too far. Props through one or two levels are normal. Context is for a value many distant branches read. When you speak, keep the closest parent separate from the app root.
- **4. How to say it.** One case you can retell is enough to show that you understand The example. Say: the pickup lives in the parent, the form calls setPickup, and the map reads pickup. One variable, two views. Uber's prints Home then Airport are that story. Add that a derived label is computed, not stored. If they ask how far, say the closest parent. When you speak, keep one variable separate from two views.

## Practice Questions

1. What does it mean to lift state?

:::answer
**Answer:** Lifting means keeping state in the parent that wants to give that value to both children.

1. At first pickup is Home.
2. The setter changes it to Airport.
3. The child reads the new label.

**Edges:** If each child keeps a copy, they do not stay in sync.
:::

2. How does the child change state?

:::answer
**Answer:** The parent passes the setter as a prop, the child calls it, and the state stays with the parent.

1. The child does not keep the pickup variable.
2. setPickup is the parent's function.
3. Both prints come from one variable.

**Edges:** Do not give the child a setter for the whole object if it should change only one field.
:::

3. How do two fields share one text?

:::answer
**Answer:** When both must always show the same text, one piece of state is enough and the setter updates both.

1. from:Asha and note:Asha happen together.
2. setText to Ravi changes both.
3. Keep separate state when they should differ.

**Edges:** Tying two unrelated things to one setter is the wrong lift.
:::

4. What is prop drilling?

:::answer
**Answer:** Prop drilling means middle components pass props onward that only a deeper child uses.

1. The parent holds the state.
2. The middle component does not read it.
3. The leaf calls the setter.

**Edges:** Very deep drilling can be a signal for context.
:::

5. When should state stay local?

:::answer
**Answer:** Keep a value local when nobody else needs it. Lift only a value that is shared.

1. Whether one dropdown is open can be local.
2. Pickup is shared by two widgets.
3. Extra lifting makes the parent heavy.

**Edges:** Keeping all state in the parent can re-render a large tree on each keystroke.
:::

6. Why is a derived value not state?

:::answer
**Answer:** If a value can be calculated from pickup, compute it during render. A second piece of state can fall out of sync.

1. The label is built from the pickup string.
2. A separate label state can show the old place.
3. Keep one source of truth.

**Edges:** Two setters for one fact are a common bug.
:::

## Assignment

Write one small file yourself today and run it. Change a parent variable from Home to Airport and show both prints, then give one text to two labels. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Uber. It is your practice, so do not invent a private number.

## Q&A

:::qa
Why move state into the parent?
---
The direct answer is this. Lifting means keeping state in the parent that wants to give that value to both children. At first pickup is Home. A small Uber scene makes the point concrete. The setter changes it to Airport. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. If each child keeps a copy, they do not stay in sync. It matters because a later review gets stuck on this part. The child reads the new label. If that part is missing, the happy path still sounds fine and the review fails later. When two widgets show one pickup, keep the state in the parent.
:::

:::qa
Why pass the setter as a prop?
---
The direct answer is this. The parent passes the setter as a prop, the child calls it, and the state stays with the parent. The child does not keep the pickup variable. A small Uber scene makes the point concrete. setPickup is the parent's function. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not give the child a setter for the whole object if it should change only one field. It matters because a later review gets stuck on this part. Both prints come from one variable. If that part is missing, the happy path still sounds fine and the review fails later. When the child types, call the parent's setter.
:::

:::qa
Why are from and note not separate state?
---
The direct answer is this. When both must always show the same text, one piece of state is enough and the setter updates both. from:Asha and note:Asha happen together. A small Uber scene makes the point concrete. setText to Ravi changes both. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Tying two unrelated things to one setter is the wrong lift. It matters because a later review gets stuck on this part. Keep separate state when they should differ. If that part is missing, the happy path still sounds fine and the review fails later. When the values are truly one fact, keep one piece of state.
:::

:::qa
Why do middle components pass the setter onward?
---
The direct answer is this. Prop drilling means middle components pass props onward that only a deeper child uses. The parent holds the state. A small Uber scene makes the point concrete. The middle component does not read it. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Very deep drilling can be a signal for context. It matters because a later review gets stuck on this part. The leaf calls the setter. If that part is missing, the happy path still sounds fine and the review fails later. When there are only two levels, props are fine.
:::

:::qa
Why not lift every input into the parent?
---
The direct answer is this. Keep a value local when nobody else needs it. Lift only a value that is shared. Whether one dropdown is open can be local. A small Uber scene makes the point concrete. Pickup is shared by two widgets. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Keeping all state in the parent can re-render a large tree on each keystroke. It matters because a later review gets stuck on this part. Extra lifting makes the parent heavy. If that part is missing, the happy path still sounds fine and the review fails later. When only this component reads it, keep useState here.
:::

:::qa
Why not keep the full address in separate state?
---
The direct answer is this. If a value can be calculated from pickup, compute it during render. A second piece of state can fall out of sync. The label is built from the pickup string. A small Uber scene makes the point concrete. A separate label state can show the old place. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Two setters for one fact are a common bug. It matters because a later review gets stuck on this part. Keep one source of truth. If that part is missing, the happy path still sounds fine and the review fails later. When the text is only a view of pickup, compute it.
:::

