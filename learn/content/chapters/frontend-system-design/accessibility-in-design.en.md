---
title: "Accessibility in design"
slug: accessibility-in-design
section: frontend-system-design
code: js
description: "The accessibility tree is a simplified tree the browser builds from the DOM for assistive technology, with a role, a name, and a state. A button has a name. A div is not a button. Tab skips what is hidden. Error text is separate from colour. The focus ring stays."
tags: [a11y, focus, label, keyboard]
---

## Introduction

The accessibility tree is the idea to name first. The accessibility tree is a simplified tree the browser builds from the DOM for assistive technology. Each node has a role, a name, and a state. An IRCTC search prints button:Search, nameless for an empty label, and rejected for a div. Tab order visits visible controls only. from, hidden, search becomes from,search. An error needs text, not only a red border. The focus ring stays so a keyboard user can see the position. When you speak, keep the role separate from the name.

Retire this slip before it becomes a habit. Search is a div with a click handler and no name. The accessibility tree does not get a button role or a name, and the keyboard may never reach it. Use a button named Search, in tab order after the fields. IRCTC should reject a div that pretends to be Search. A control has a role and a name. A div with a click is not a button.

## 1. Role and name

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a train search given a button name and a top-to-bottom tab order. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Role and name
subtitle: Like IRCTC showing how the search button appears in the tree
nodes: Name | Empty | Div
captions: Search | none | reject
pill: ok | focus
step: 1. Name | The button name is Search. | focus: 0
step: 2. Empty | An empty label is nameless. | focus: 1
step: 3. Div | A div is rejected. | focus: 2
:::

### 1.1 A button

:::steps
title: A button
subtitle: Like IRCTC and A button
nodes: Name | Empty | Div
captions: Search | none | reject
pill: ok | focus
step: 1. Name | The button name is Search. | focus: 0
step: 2. Empty | An empty label is nameless. | focus: 1
step: 3. Div | A div is rejected. | focus: 2
:::

Role and name is the idea to name first. The role says what the control is. The name says what it does. A button named Search has both. A div does not. IRCTC prints button:Search, nameless, and rejected. An icon button still needs a name, even if the picture seems obvious. State, such as disabled or pressed, is the third part of the node. When you speak, keep the role separate from the name.

Retire this slip before it becomes a habit. The search icon has no text, so the tree node is nameless. A picture is not automatically a name. Give the button an accessible name such as Search trains. An IRCTC icon should still say Search. Every control has a role and a name. An icon is not a name by itself.

This file is plain Node. The button name is Search. An empty label is nameless. A div is not a button, so it is rejected. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js ControlName.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function control(kind, label) {
  if (kind === "div") return "rejected";
  if (!label) return "nameless";
  return kind + ":" + label;
}
console.log(control("button", "Search"));
console.log(control("button", ""));
console.log(control("div", "Search"));
```

**Expected output**

```output
button:Search
nameless
rejected
```

### 1.2 A label

:::steps
title: A label
subtitle: Like IRCTC and A label
nodes: Stay | Hint | Pair
captions: visible | gone | unique
pill: ok | focus
step: 1. Stay | The label stays visible while typing. | focus: 0
step: 2. Hint | A placeholder vanishes as soon as someone writes. | focus: 1
step: 3. Pair | From and To are different names. | focus: 2
:::

Give the picture a name before you touch the tools. The name is A label. A label is the visible name of a field and it remains while the user types. A placeholder is only an example. IRCTC From and To should keep their labels after the user types a station. Tie the error text to the same field, not to a banner far away. Two fields must not share one name. When you speak, keep a label separate from a placeholder.

Say the trap out loud so you can hear it. The only hint is the placeholder From, so it disappears when the user types. The name left at the moment the user needed to check it. Keep a label above the field. Use the placeholder only as an example. An IRCTC station field should still say From after the first letter. The label stays. The placeholder is not the name.

## 2. Keyboard

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a train search given a button name and a top-to-bottom tab order. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Keyboard
subtitle: Like IRCTC showing how tab skips what is hidden
nodes: Skip | None | Path
captions: hidden | empty | fields
pill: ok | focus
step: 1. Skip | Hidden is outside tab. | focus: 0
step: 2. None | All hidden is empty. | focus: 1
step: 3. Path | from,to,search is the order. | focus: 2
:::

### 2.1 Order

:::steps
title: Order
subtitle: Like IRCTC and Order
nodes: Skip | None | Path
captions: hidden | empty | fields
pill: ok | focus
step: 1. Skip | Hidden is outside tab. | focus: 0
step: 2. None | All hidden is empty. | focus: 1
step: 3. Path | from,to,search is the order. | focus: 2
:::

One case you can retell is enough to show that you understand Tab order. Tab order is the sequence of visible controls. Hidden items are skipped. The sequence should match the visual top to bottom. IRCTC prints from,search, empty, and from,to,search. Do not use a positive tab index to force a clever order. Fix the source order. A dialog should trap tab until it closes, then return focus to the button that opened it. When you speak, keep visual order separate from tab order.

Write the wrong move down, then replace it. The search button is first in the DOM and the fields come after, so tab hits Search too soon. The source order did not match the visual order. Put From, then To, then Search in the source. An IRCTC form should tab through the stations before the button. Tab follows the visual order. Hidden controls are skipped.

This file is plain Node. A hidden item is not in the tab order. If everything is hidden the result is empty. From, to, and search keep their sequence. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js TabOrder.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function tabOrder(items) {
  const visible = items.filter((item) => item !== "hidden");
  if (!visible.length) return "empty";
  return visible.join(",");
}
console.log(tabOrder(["from", "hidden", "search"]));
console.log(tabOrder(["hidden"]));
console.log(tabOrder(["from", "to", "search"]));
```

**Expected output**

```output
from,search
empty
from,to,search
```

### 2.2 The ring

:::steps
title: The ring
subtitle: Like IRCTC and The ring
nodes: See | Contrast | Return
captions: ring | clear | back
pill: ok | focus
step: 1. See | The ring shows where focus is. | focus: 0
step: 2. Contrast | The ring looks different from the background. | focus: 1
step: 3. Return | Focus returns when a dialog closes. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The focus ring. The focus ring is the visible mark of keyboard focus. Removing it hides the user's position. IRCTC Search should show a ring when tab lands on it. If you draw a custom ring, it still needs contrast against the button. After a dialog closes, move focus back to the control that opened it. When you speak, keep the ring separate from the mouse.

In review, hunt for this pattern first. The stylesheet sets outline to none so the page looks cleaner. Keyboard users lose the only mark of position. Keep a visible ring. Style it if you want, but do not remove it. An IRCTC button should not lose its ring to a visual cleanup. I keep the focus ring. I do not remove it to make the page look clean.

## 3. Errors

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a train search given a button name and a top-to-bottom tab order. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Errors
subtitle: Like IRCTC showing how a bad station is not told by red alone
nodes: Say | Tie | Colour
captions: what | field | extra
pill: ok | focus
step: 1. Say | The text says what is wrong. | focus: 0
step: 2. Tie | The text is tied to that field. | focus: 1
step: 3. Colour | Colour is extra, not the only signal. | focus: 2
:::

### 3.1 Text

:::steps
title: Text
subtitle: Like IRCTC and Text
nodes: Say | Tie | Colour
captions: what | field | extra
pill: ok | focus
step: 1. Say | The text says what is wrong. | focus: 0
step: 2. Tie | The text is tied to that field. | focus: 1
step: 3. Colour | Colour is extra, not the only signal. | focus: 2
:::

An error message is the idea to name first. An error message is text tied to the field. Colour can support it. Colour cannot be the only signal. IRCTC should say the station was not found, not only turn the box red. Move focus to the first error or announce it, so the user does not hunt. Do not put the only message in a placeholder. When you speak, keep text separate from colour.

Retire this slip before it becomes a habit. The box turns red and there is no sentence, so the user does not know what to fix. Colour was the only channel. Write the sentence next to the field and link it. An IRCTC date error should say the date is in the past. Errors are text tied to the field. Colour is extra.

### 3.2 Keyboard first

:::steps
title: Keyboard first
subtitle: Like IRCTC and Keyboard first
nodes: Reach | Press | Leave
captions: tab | enter | esc
pill: ok | focus
step: 1. Reach | Every task is reachable by tab. | focus: 0
step: 2. Press | The button runs from Enter. | focus: 1
step: 3. Leave | There is a way out of a dialog. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Keyboard first. Design the flow so tab, enter, and escape complete it. A mouse-only path is incomplete. IRCTC search should work with tab to the fields and enter on Search. A custom dropdown needs arrow keys, not only a click. Test with a keyboard before you call the screen done. When you speak, keep the keyboard separate from the mouse.

Say the trap out loud so you can hear it. The date picker opens only on click and trap the user with no escape. There was no keyboard path and no way out. Open it from the keyboard and close it with escape, returning focus. An IRCTC date control should not trap the keyboard. The flow works from the keyboard, including a way out.

## 4. How to say it

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a train search given a button name and a top-to-bottom tab order. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: How to say it
subtitle: Like IRCTC showing how to say the tree, the name, and tab
nodes: Tree | Order | Error
captions: node | tab | text
pill: ok | focus
step: 1. Tree | A node has a role, a name, and a state. | focus: 0
step: 2. Order | Tab follows the visual order. | focus: 1
step: 3. Error | An error is text, not colour alone. | focus: 2
:::

### 4.1 Three points

:::steps
title: Three points
subtitle: Like IRCTC and Three points
nodes: Tree | Order | Error
captions: node | tab | text
pill: ok | focus
step: 1. Tree | A node has a role, a name, and a state. | focus: 0
step: 2. Order | Tab follows the visual order. | focus: 1
step: 3. Error | An error is text, not colour alone. | focus: 2
:::

One case you can retell is enough to show that you understand Three points. Define the accessibility tree, say the tab order, and say errors are text. IRCTC's two files show the name and the tab sequence. Mention the focus ring if they ask what not to remove. Do not quote a company accessibility score. When you speak, keep the tree separate from a score.

Write the wrong move down, then replace it. The answer says the page is accessible because it uses a framework. A framework does not name your button or order your tabs. Talk about role, name, order, and error text. An IRCTC form still needs a Search name even in a modern framework. I name the control, I order the tabs, and I write the error.

### 4.2 The model

:::steps
title: The model
subtitle: Like IRCTC and The model
nodes: Labels | Reader | Comment
captions: name | real | node
pill: ok | focus
step: 1. Labels | The model prints the name and the order. | focus: 0
step: 2. Reader | A real screen reader is a different tool. | focus: 1
step: 3. Comment | The comment says plain Node. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The model. The files print a name and a tab sequence. They do not run a screen reader. ControlName.js and TabOrder.js are the IRCTC lesson. button:Search is a lesson label for role plus name. In the app, a real button element supplies the role, and the label supplies the name. When you speak, keep the label separate from a screen reader.

In review, hunt for this pattern first. from,search is described as IRCTC's real tab index list. It is a lesson sequence. Say hidden items are skipped and the visual order wins. IRCTC is the picture of a train search form. The prints are lesson labels for name and tab order, not a live form.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The accessibility tree gives each control a role, a name, and a state. | A button without a name is nameless.
line: A div with a click is not a button. | The keyboard does not reach that div.
line: Tab follows the visual order and skips hidden items. | Do not fix the order with a positive tab index.
line: The label stays while the user types. A placeholder does not. | From and To should have different names.
line: An error is text tied to the field. Colour is extra. | A red border alone is not enough.
line: I keep the focus ring so keyboard users can see where they are. | Focus comes back when a dialog closes.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Role and name.** Role and name is the idea to name first. The role says what the control is. The name says what it does. A button named Search has both. A div does not. IRCTC prints button:Search, nameless, and rejected. An icon button still needs a name, even if the picture seems obvious. State, such as disabled or pressed, is the third part of the node. When you speak, keep the role separate from the name.
- **2. Keyboard.** One case you can retell is enough to show that you understand Tab order. Tab order is the sequence of visible controls. Hidden items are skipped. The sequence should match the visual top to bottom. IRCTC prints from,search, empty, and from,to,search. Do not use a positive tab index to force a clever order. Fix the source order. A dialog should trap tab until it closes, then return focus to the button that opened it. When you speak, keep visual order separate from tab order.
- **3. Errors.** An error message is the idea to name first. An error message is text tied to the field. Colour can support it. Colour cannot be the only signal. IRCTC should say the station was not found, not only turn the box red. Move focus to the first error or announce it, so the user does not hunt. Do not put the only message in a placeholder. When you speak, keep text separate from colour.
- **4. How to say it.** One case you can retell is enough to show that you understand Three points. Define the accessibility tree, say the tab order, and say errors are text. IRCTC's two files show the name and the tab sequence. Mention the focus ring if they ask what not to remove. Do not quote a company accessibility score. When you speak, keep the tree separate from a score.

## Practice Questions

1. What is the accessibility tree?

:::answer
**Answer:** The accessibility tree is a simplified tree the browser builds from the DOM for assistive technology. Each node has a role, a name, and a state.

1. A button's role is button.
2. The name is Search.
3. Do not turn a div into a button.

**Edges:** A node without a name stays nameless.
:::

2. What does tab order skip?

:::answer
**Answer:** Tab order keeps only visible controls. A hidden item is outside the sequence. If everything is hidden the result is empty.

1. from,search skips hidden.
2. Only hidden is empty.
3. from,to,search is the full order.

**Edges:** The user gets lost when visual order and tab order differ.
:::

3. Why is colour not enough for an error?

:::answer
**Answer:** Many people do not perceive colour. An error needs text that is tied to the field.

1. The text says what is wrong.
2. The field stays linked to that text.
3. A red border alone is not enough.

**Edges:** A placeholder is not the error text.
:::

4. Why do you not remove the focus ring?

:::answer
**Answer:** The focus ring shows where keyboard focus is. Removing it means a tab user cannot tell whether focus is on Search.

1. The ring should stay visible.
2. The colour contrast should differ from the background.
3. Focus should not vanish after a click.

**Edges:** A custom control needs a ring you draw yourself.
:::

5. How does the name come from a label?

:::answer
**Answer:** A label is the field name and it stays visible while someone types. A placeholder disappears as soon as the user writes.

1. The From field's label is From.
2. A placeholder is an example, not the name.
3. The button name is Search.

**Edges:** Two fields with the same name are confusing.
:::

6. Why does keyboard come first in the design?

:::answer
**Answer:** Work that happens with a mouse should also happen with a keyboard, because many people do not use a pointer.

1. The search button is a button.
2. Tab order runs from from to search.
3. There should be a way to escape or clear.

**Edges:** A div that only listens to click does not work from the keyboard.
:::

## Assignment

Write one small file yourself today and run it. Print the labels for a Search button, an empty button, and a div. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from IRCTC. It is your practice, so do not invent a private number.

## Q&A

:::qa
What does a screen reader read instead of the raw DOM?
---
The direct answer is this. The accessibility tree is a simplified tree the browser builds from the DOM for assistive technology. Each node has a role, a name, and a state. A button's role is button. A small IRCTC scene makes the point concrete. The name is Search. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A node without a name stays nameless. It matters because a later review gets stuck on this part. Do not turn a div into a button. If that part is missing, the happy path still sounds fine and the review fails later. When you show a control, give it both a role and a name.
:::

:::qa
Why does a hidden field not take focus?
---
The direct answer is this. Tab order keeps only visible controls. A hidden item is outside the sequence. If everything is hidden the result is empty. from,search skips hidden. A small IRCTC scene makes the point concrete. Only hidden is empty. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. The user gets lost when visual order and tab order differ. It matters because a later review gets stuck on this part. from,to,search is the full order. If that part is missing, the happy path still sounds fine and the review fails later. When there is a form, run tab from top to bottom.
:::

:::qa
Why is a red border alone not the message?
---
The direct answer is this. Many people do not perceive colour. An error needs text that is tied to the field. The text says what is wrong. A small IRCTC scene makes the point concrete. The field stays linked to that text. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A placeholder is not the error text. It matters because a later review gets stuck on this part. A red border alone is not enough. If that part is missing, the happy path still sounds fine and the review fails later. When the form fails, show a text error.
:::

:::qa
How does removing the ring for a mouse user harm a keyboard user?
---
The direct answer is this. The focus ring shows where keyboard focus is. Removing it means a tab user cannot tell whether focus is on Search. The ring should stay visible. A small IRCTC scene makes the point concrete. The colour contrast should differ from the background. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A custom control needs a ring you draw yourself. It matters because a later review gets stuck on this part. Focus should not vanish after a click. If that part is missing, the happy path still sounds fine and the review fails later. When you restyle, do not erase the ring.
:::

:::qa
Why is a placeholder not the name?
---
The direct answer is this. A label is the field name and it stays visible while someone types. A placeholder disappears as soon as the user writes. The From field's label is From. A small IRCTC scene makes the point concrete. A placeholder is an example, not the name. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Two fields with the same name are confusing. It matters because a later review gets stuck on this part. The button name is Search. If that part is missing, the happy path still sounds fine and the review fails later. When there is an input, show a label.
:::

:::qa
Why is a mouse-only flow not enough?
---
The direct answer is this. Work that happens with a mouse should also happen with a keyboard, because many people do not use a pointer. The search button is a button. A small IRCTC scene makes the point concrete. Tab order runs from from to search. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A div that only listens to click does not work from the keyboard. It matters because a later review gets stuck on this part. There should be a way to escape or clear. If that part is missing, the happy path still sounds fine and the review fails later. When you build a new control, run it from the keyboard first.
:::

