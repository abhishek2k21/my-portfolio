---
title: "Lifting state"
slug: lifting-state
section: react
code: js
description: "A shared value lives in the parent's state. The child receives the value and the setter as props. Do not store again what you can calculate."
tags: [react, lifting-state, props, shared]
---

## Introduction

Lifting state means moving a `useState` call up to the closest parent component that needs to share that value with multiple children. In an Uber trip flow, `pickup` starts at `"Home"` and updates to `"Airport"` in the parent, while the child label simply reads whatever the parent currently holds. If two sibling components ever display different pickups after a single edit, each one is holding its own separate state. The child does not own the memory—it receives the value and the setter as props from the parent.

Never let each widget copy `pickup` into its own `useState`, or the map and the booking form will drift out of sync. Two separate `useState` calls create two independent memories; keep one `pickup` in the shared parent and pass both the value and its setter down.

## 1. The parent remembers

### 1.1 One variable

A single variable in the parent acts as the single source of truth: children read it rather than keeping a second copy. Our Uber sample prints `pickup:Home` and then `pickup:Airport` from the same outer variable. If you look inside a child and see its own `useState` for `pickup`, that state has not been lifted. In real React, calling `setState` re-renders the parent so every child receives the updated prop.

Do not copy `props.pickup` into child state on mount and ignore later prop updates. That initial copy only runs once, so the parent's later `"Airport"` update never reaches the child—render `props.pickup` directly instead.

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

The parent passes `setPickup` down as a prop, and the child calls it with the next location while the parent holds the state. An Uber text field calls that setter prop as the rider types, and the map reads the exact same `pickup`. Lifting state does not replace props—it simply decides which component owns the state.

Avoid calling a local `setState` inside the child alongside or instead of the parent's setter prop. A local update never reaches sibling components—for any shared field, always call the parent's setter prop so both the Uber form and the map stay in sync.

## 2. Two readers

### 2.1 The same text

Two fields that must stay identical should read from the same variable, updated once by a single setter. Our Uber sample prints `from:Asha` and `note:Asha`, then `from:Ravi` after one `setText` call. Only share state when the product genuinely treats both fields as the same underlying fact.

Do not merge unrelated fields like a rider's name and a promo code into one shared state just because both happen to be strings. Same data type does not mean same fact—editing the rider name would wipe the promo code. Lift and share state only when two places must display the exact same fact.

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

If a label is simply `"pickup:"` plus the current place, compute it directly during render instead of storing it in a second `useState`. Our Uber `label()` function returns `"pickup:" + pickup` on the fly with no extra state variable. Stored derived state easily goes stale—compute it during render unless the calculation is expensive enough to need memoisation later.

In code reviews, delete any `useEffect` that copies `pickup` into a separate `label` state after every change. That pattern is a sync bug waiting to lag behind an update—an Uber subtitle should be computed directly during render rather than synced via an effect.

## 3. How far up

### 3.1 The closest parent

Lift state only to the closest common parent of the children that need it; lifting any higher widens unnecessary re-renders. An Uber `pickup` belongs in the trip screen rather than the app root if only the map and form use it. Passing props down one or two levels is completely normal, while Context is reserved for values read by many distant branches.

Do not put every piece of state in the root `App` component on day one, or a single keystroke in one form will re-render the entire component tree. Start local, and lift to the closest parent only when a second child actually needs the value.

### 3.2 Drilling

Prop drilling means passing a prop through intermediate components that do not use it themselves just to reach a deeper child. Uber might pass `setPickup` through a layout wrapper that only positions the form, and one or two extra hops are completely fine—a handful of explicit props is often clearer than Context, which is covered in the next chapter.

Avoid reaching for Context just for one `pickup` shared by two siblings under a nearby parent. Context hides the explicit data flow when a parent can already see both children—pass props for short hops, and save Context for many distant readers.

## 4. How to say it

### 4.1 Home to Airport

You can explain lifting state cleanly with the Uber example: `pickup` lives in the parent, the form calls `setPickup`, and the map reads `pickup`—one variable, two views. Add that derived labels are computed during render rather than stored, and that state is lifted only to the closest common parent.

Do not jump straight to "we use Redux for any two components." Two sibling children only need a shared parent passing value and setter props—external libraries are optional.

### 4.2 The model

The Node stand-in keeps `pickup` in an outer function variable, whereas real React uses `useState` inside the parent component—the ownership model is identical. `LiftPickup.js` and `ShareText.js` model parent-owned state without a browser.

Never copy a module-level `let` into a real React app expecting it to act like component state, or every trip screen on the page will share one global `pickup`. Real `useState` isolates state per parent component instance.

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
- **5. Edge.** If each child keeps a copy, they do not stay in sync.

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

