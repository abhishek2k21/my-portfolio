---
title: "The accessibility tree"
slug: accessibility-tree
section: browser-a11y
code: js
description: "The accessibility tree is a simplified tree the browser builds from the DOM for assistive technology. A node has a role, a name, and a state. A hidden node is absent. Without a role it is generic. A div does not become a button. The render tree is for pixels, and this tree is for the name."
tags: [a11y, tree, role, name]
---

## Introduction

The accessibility tree is the idea to name first. The accessibility tree is a simplified tree the browser builds from the DOM for assistive technology. Each node has a role, a name, and a state. A WhatsApp send control prints button:Send:enabled, nameless when the name is empty, and rejected for a div. A hidden node is absent. A visible node with no role is generic. The render tree is a different tree used for pixels. Prefer a native button so the role arrives with the element. An icon still needs a name. When you speak, keep the role separate from the name.

Retire this slip before it becomes a habit. Send is a div with a click and a paper-plane icon, and no name. The tree gets neither a button role nor a name. Use a button named Send, with state enabled or disabled. WhatsApp should reject a div that only looks like send. A control needs a role, a name, and a state. A div is not enough.

## 1. Three parts

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. In this lesson, it handles a send button given a role, a name, and an enabled state. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: Three parts
subtitle: Like WhatsApp showing how the send node is built in the tree
nodes: Full | Blank | Div
captions: send | name | no
pill: ok | focus
step: 1. Full | Role, name, and state are together. | focus: 0
step: 2. Blank | An empty name is nameless. | focus: 1
step: 3. Div | A div is rejected. | focus: 2
:::

### 1.1 The node

:::steps
title: The node
subtitle: Like WhatsApp and The node
nodes: Full | Blank | Div
captions: send | name | no
pill: ok | focus
step: 1. Full | Role, name, and state are together. | focus: 0
step: 2. Blank | An empty name is nameless. | focus: 1
step: 3. Div | A div is rejected. | focus: 2
:::

Role, name, state is the idea to name first. Role is what it is. Name is what to call it. State is what it is doing now, such as enabled. WhatsApp prints button:Send:enabled, nameless, and rejected. If any part is missing, the node is not ready. State is not a colour. Grey without disabled is only a style. When you speak, keep the name separate from the state.

Retire this slip before it becomes a habit. The icon has no text, so the node is nameless. A picture is not a name. Give the button the accessible name Send. A WhatsApp paper plane should still be named Send. I set role, name, and state. An icon is not a name.

This file is plain Node. The button has role, the name Send, and state enabled. An empty name is nameless. A div is rejected. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js A11yNode.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function node(role, name, state) {
  if (!role || role === "div") return "rejected";
  if (!name) return "nameless";
  return role + ":" + name + ":" + (state || "none");
}
console.log(node("button", "Send", "enabled"));
console.log(node("button", "", "enabled"));
console.log(node("div", "Send", "enabled"));
```

**Expected output**

```output
button:Send:enabled
nameless
rejected
```

### 1.2 Native

:::steps
title: Native
subtitle: Like WhatsApp and Native
nodes: Button | Div | Match
captions: role | extra | text
pill: ok | focus
step: 1. Button | A button element brings the role. | focus: 0
step: 2. Div | A div needs both a role and a keyboard. | focus: 1
step: 3. Match | Visible text and the name should match. | focus: 2
:::

Give the picture a name before you touch the tools. The name is A native control. A native button brings the role and the keyboard. A div needs both added by hand, and it is easy to forget one. WhatsApp Send should be a button whose text is Send. If you set aria-label, it can replace the visible text as the name. Keep them aligned. Do not name two different buttons Send. When you speak, keep a native button separate from a div.

Say the trap out loud so you can hear it. aria-label says OK while the button text says Send. The tree name and the visible word disagree. Use one phrase in both places. WhatsApp should not call the same control OK and Send. The visible text and the accessible name match.

## 2. Who is in the tree

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. In this lesson, it handles a send button given a role, a name, and an enabled state. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: Who is in the tree
subtitle: Like WhatsApp showing the difference between hidden and generic nodes
nodes: Show | Hide | Plain
captions: role | absent | generic
pill: ok | focus
step: 1. Show | A visible button is present. | focus: 0
step: 2. Hide | A hidden node is absent. | focus: 1
step: 3. Plain | Without a role it is generic. | focus: 2
:::

### 2.1 Present

:::steps
title: Present
subtitle: Like WhatsApp and Present
nodes: Show | Hide | Plain
captions: role | absent | generic
pill: ok | focus
step: 1. Show | A visible button is present. | focus: 0
step: 2. Hide | A hidden node is absent. | focus: 1
step: 3. Plain | Without a role it is generic. | focus: 2
:::

One case you can retell is enough to show that you understand Present or absent. Hidden nodes are absent. Visible nodes with a role are present. Visible nodes with no role are generic. WhatsApp prints present:button, absent, and generic. A closed dialog should be absent, not merely moved off screen. Colour contrast does not remove a node. It is still present. When you speak, keep present separate from absent.

Write the wrong move down, then replace it. A closed emoji panel is only shifted off screen, so the reader still finds those buttons. The nodes were present. Hide the panel so its nodes are absent until it opens. WhatsApp should not leave a closed picker in the tree. Closed UI is absent. Open UI is present with a role.

This file is plain Node. A visible button is present. A hidden node is absent. Without a role it is generic. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js TreeExpose.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function expose(hidden, role) {
  if (hidden) return "absent";
  if (!role) return "generic";
  return "present:" + role;
}
console.log(expose(false, "button"));
console.log(expose(true, "button"));
console.log(expose(false, ""));
```

**Expected output**

```output
present:button
absent
generic
```

### 2.2 Generic

:::steps
title: Generic
subtitle: Like WhatsApp and Generic
nodes: Role | None | Keys
captions: job | text | too
pill: ok | focus
step: 1. Role | The role says the job. | focus: 0
step: 2. None | Without a role the node is like text. | focus: 1
step: 3. Keys | A role still needs a keyboard. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Generic. Generic means the tree has no useful role. A clickable div is generic unless you add a role and the keys that role expects. WhatsApp Send should not be a generic div. Adding role button without Enter and Space is incomplete. Native elements avoid this gap. When you speak, keep generic separate from a button.

In review, hunt for this pattern first. The div has role button and still ignores the keyboard. The role was only a label. The behaviour was missing. Use a real button, which has both. WhatsApp Send should activate from the keyboard. A role without the keyboard is incomplete. I prefer a native button.

## 3. Two trees

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. In this lesson, it handles a send button given a role, a name, and an enabled state. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: Two trees
subtitle: Like WhatsApp showing why pixels and the name are different trees
nodes: Render | Access | Both
captions: pixels | name | dom
pill: ok | focus
step: 1. Render | The render tree is for pixels. | focus: 0
step: 2. Access | The accessibility tree is for the name. | focus: 1
step: 3. Both | Both are built from the DOM. | focus: 2
:::

### 3.1 Pixels or the name

:::steps
title: Pixels or the name
subtitle: Like WhatsApp and Pixels or the name
nodes: Render | Access | Both
captions: pixels | name | dom
pill: ok | focus
step: 1. Render | The render tree is for pixels. | focus: 0
step: 2. Access | The accessibility tree is for the name. | focus: 1
step: 3. Both | Both are built from the DOM. | focus: 2
:::

Two trees is the idea to name first. The render tree decides what is painted. The accessibility tree decides what assistive tech can name. Both start from the DOM. A WhatsApp bubble can be painted and still be nameless if the control has no name. Fixing contrast does not fix a missing name. A node can leave both trees when it is display none. When you speak, keep the render tree separate from the accessibility tree.

Retire this slip before it becomes a habit. The team checks the screenshot and calls the button done. The screenshot is the render tree, not the name. Also check role, name, and state. A WhatsApp send icon can look finished and still be nameless. I check pixels and the accessibility tree. A screenshot is only half.

### 3.2 State

:::steps
title: State
subtitle: Like WhatsApp and State
nodes: Now | Off | Colour
captions: enabled | disabled | extra
pill: ok | focus
step: 1. Now | State is the current condition. | focus: 0
step: 2. Off | An off button is disabled. | focus: 1
step: 3. Colour | Colour is not a substitute for state. | focus: 2
:::

Give the picture a name before you touch the tools. The name is State. State tells assistive tech if the control is enabled, disabled, checked, or pressed. Colour can agree with it, not replace it. WhatsApp Send can be enabled while a message exists and disabled when the box is empty. Prefer the real disabled attribute so the control is also removed from tab order. aria-disabled alone may leave the button focusable. When you speak, keep disabled separate from a grey style.

Say the trap out loud so you can hear it. The button turns grey and still accepts Enter from the keyboard. The state never became disabled in the accessibility tree. Set disabled, and show the grey colour only as an extra cue. WhatsApp should not send an empty message from a grey button. Disabled is state, not only a colour.

## 4. How to say it

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. In this lesson, it handles a send button given a role, a name, and an enabled state. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: How to say it
subtitle: Like WhatsApp showing how to define the tree
nodes: Define | Hide | Native
captions: tree | absent | button
pill: ok | focus
step: 1. Define | Define the tree with role, name, and state. | focus: 0
step: 2. Hide | Hidden is absent. | focus: 1
step: 3. Native | A native button is better than a div. | focus: 2
:::

### 4.1 Three points

:::steps
title: Three points
subtitle: Like WhatsApp and Three points
nodes: Define | Hide | Native
captions: tree | absent | button
pill: ok | focus
step: 1. Define | Define the tree with role, name, and state. | focus: 0
step: 2. Hide | Hidden is absent. | focus: 1
step: 3. Native | A native button is better than a div. | focus: 2
:::

One case you can retell is enough to show that you understand Three points. Define the accessibility tree, say hidden nodes are absent, and prefer a native control. WhatsApp's two files show the node parts and present versus absent. Mention that the render tree is for pixels if they mix the two. Do not quote an accessibility score. When you speak, keep the definition separate from a score.

Write the wrong move down, then replace it. The answer says the app is accessible because it uses semantic tags somewhere. One header does not name the send button. Talk about this control's role, name, and state. A WhatsApp send button still needs its own name. I define the tree and I name the control. Tags elsewhere are not enough.

### 4.2 The model

:::steps
title: The model
subtitle: Like WhatsApp and The model
nodes: Labels | Reader | Comment
captions: node | real | node
pill: ok | focus
step: 1. Labels | The model prints the node and the expose result. | focus: 0
step: 2. Reader | A real screen reader is a different tool. | focus: 1
step: 3. Comment | The comment says plain Node. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The model. The files label role, name, state, and whether a node is present. They do not run assistive technology. A11yNode.js and TreeExpose.js are the WhatsApp lesson. button:Send:enabled is a lesson string. In the app a real button and a real name produce the same three parts. When you speak, keep the label separate from a screen reader.

In review, hunt for this pattern first. present:button is described as WhatsApp's internal tree dump. It is a lesson label. Say role, name, and state. Do not invent their tree. WhatsApp is the picture of a send button that needs a name. The prints are lesson labels for the accessibility tree, not a live reader.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The accessibility tree is a simplified tree with role, name, and state. | A div is not treated as a button.
line: A hidden node is absent. A node with no role is generic. | A closed dialog should not stay in the tree.
line: The name comes from visible text or an accessible name, not a placeholder. | An icon alone is not a name.
line: Disabled is state, not only a grey colour. | A real disabled also leaves the tab order.
line: The render tree is for pixels. This tree is for the name. | A screenshot is only half the check.
line: I prefer a native button so the role and the keyboard arrive together. | A role without the keyboard is incomplete.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Three parts.** Role, name, state is the idea to name first. Role is what it is. Name is what to call it. State is what it is doing now, such as enabled. WhatsApp prints button:Send:enabled, nameless, and rejected. If any part is missing, the node is not ready. State is not a colour. Grey without disabled is only a style. When you speak, keep the name separate from the state.
- **2. Who is in the tree.** One case you can retell is enough to show that you understand Present or absent. Hidden nodes are absent. Visible nodes with a role are present. Visible nodes with no role are generic. WhatsApp prints present:button, absent, and generic. A closed dialog should be absent, not merely moved off screen. Colour contrast does not remove a node. It is still present. When you speak, keep present separate from absent.
- **3. Two trees.** Two trees is the idea to name first. The render tree decides what is painted. The accessibility tree decides what assistive tech can name. Both start from the DOM. A WhatsApp bubble can be painted and still be nameless if the control has no name. Fixing contrast does not fix a missing name. A node can leave both trees when it is display none. When you speak, keep the render tree separate from the accessibility tree.
- **4. How to say it.** One case you can retell is enough to show that you understand Three points. Define the accessibility tree, say hidden nodes are absent, and prefer a native control. WhatsApp's two files show the node parts and present versus absent. Mention that the render tree is for pixels if they mix the two. Do not quote an accessibility score. When you speak, keep the definition separate from a score.

## Practice Questions

1. What is the accessibility tree?

:::answer
**Answer:** The accessibility tree is a simplified tree the browser builds from the DOM for assistive technology. Each node has a role, a name, and a state.

1. button:Send:enabled shows all three parts.
2. An empty name is nameless.
3. A div is rejected.

**Edges:** Text hidden with CSS may or may not become a name, and it depends on the role.
:::

2. Why is a hidden node not in the tree?

:::answer
**Answer:** A node that is hidden is absent. A visible node with a role is present. Without a role it is generic.

1. present:button is a visible role.
2. hidden is absent.
3. An empty role is generic.

**Edges:** Hiding with colour alone does not make the node absent.
:::

3. Where does the name come from?

:::answer
**Answer:** The name comes from a label, button text, or an accessible name. A placeholder is not the name. An empty name is nameless.

1. The text Send is the name.
2. An icon needs a name of its own.
3. Two controls with the same name are confusing.

**Edges:** An aria-label can fight the visible text.
:::

4. What does state mean on a node?

:::answer
**Answer:** State says what the control is right now, such as enabled, disabled, or pressed. Grey colour alone is not state.

1. enabled is the sample state.
2. Disabled should be in the state.
3. Colour alone is not enough.

**Edges:** aria-disabled and a real disabled attribute can differ.
:::

5. Why is a generic node weak?

:::answer
**Answer:** A node without a role is generic. The reader cannot tell a button from text. That is why a div is rejected when it tries to be a button.

1. generic is without a role.
2. A button role says the job.
3. A native button brings the role itself.

**Edges:** After you add a role you still have to provide the keyboard.
:::

6. What is the difference between this tree and the render tree?

:::answer
**Answer:** The render tree is for pixels. The accessibility tree is for role, name, and state. Both come from the DOM and their jobs differ.

1. A paint-hidden node can leave the render tree.
2. That same node can also be absent from the accessibility tree.
3. The name is a separate check from pixels.

**Edges:** Visible text is not enough when the name is missing.
:::

## Assignment

Write one small file yourself today and run it. Print the node labels for a Send button, an empty button, and a div. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from WhatsApp. It is your practice, so do not invent a private number.

## Q&A

:::qa
Why does a screen reader not read a full copy of the DOM?
---
The direct answer is this. The accessibility tree is a simplified tree the browser builds from the DOM for assistive technology. Each node has a role, a name, and a state. button:Send:enabled shows all three parts. A small WhatsApp scene makes the point concrete. An empty name is nameless. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Text hidden with CSS may or may not become a name, and it depends on the role. It matters because a later review gets stuck on this part. A div is rejected. If that part is missing, the happy path still sounds fine and the review fails later. When there is a control, check role, name, and state.
:::

:::qa
Why does a display none button not reach a screen reader?
---
The direct answer is this. A node that is hidden is absent. A visible node with a role is present. Without a role it is generic. present:button is a visible role. A small WhatsApp scene makes the point concrete. hidden is absent. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Hiding with colour alone does not make the node absent. It matters because a later review gets stuck on this part. An empty role is generic. If that part is missing, the happy path still sounds fine and the review fails later. When a dialog is closed, remove it from the tree.
:::

:::qa
Who gives an icon button its name?
---
The direct answer is this. The name comes from a label, button text, or an accessible name. A placeholder is not the name. An empty name is nameless. The text Send is the name. A small WhatsApp scene makes the point concrete. An icon needs a name of its own. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. An aria-label can fight the visible text. It matters because a later review gets stuck on this part. Two controls with the same name are confusing. If that part is missing, the happy path still sounds fine and the review fails later. When there is visible text, let that stay the name.
:::

:::qa
How does a disabled button show in the tree?
---
The direct answer is this. State says what the control is right now, such as enabled, disabled, or pressed. Grey colour alone is not state. enabled is the sample state. A small WhatsApp scene makes the point concrete. Disabled should be in the state. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. aria-disabled and a real disabled attribute can differ. It matters because a later review gets stuck on this part. Colour alone is not enough. If that part is missing, the happy path still sounds fine and the review fails later. When the button is off, keep the state disabled.
:::

:::qa
What does a clickable div tell a screen reader?
---
The direct answer is this. A node without a role is generic. The reader cannot tell a button from text. That is why a div is rejected when it tries to be a button. generic is without a role. A small WhatsApp scene makes the point concrete. A button role says the job. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. After you add a role you still have to provide the keyboard. It matters because a later review gets stuck on this part. A native button brings the role itself. If that part is missing, the happy path still sounds fine and the review fails later. When the job is a button, use a button element.
:::

:::qa
Why is the pixel tree not what assistive tech uses?
---
The direct answer is this. The render tree is for pixels. The accessibility tree is for role, name, and state. Both come from the DOM and their jobs differ. A paint-hidden node can leave the render tree. A small WhatsApp scene makes the point concrete. That same node can also be absent from the accessibility tree. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Visible text is not enough when the name is missing. It matters because a later review gets stuck on this part. The name is a separate check from pixels. If that part is missing, the happy path still sounds fine and the review fails later. When you build UI, think about both trees.
:::

