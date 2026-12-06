---
title: "Keyboard and focus"
slug: keyboard-and-focus
section: browser-a11y
code: js
description: "Tab is the next control, Enter activates, and Escape closes. Click is not a keyboard action. When a dialog closes, focus returns to the opener. The ring stays visible. A positive tabIndex breaks the order."
tags: [keyboard, focus, dialog, tabindex]
---

## Introduction

Keyboard focus is the idea to name first. Keyboard focus is the control that will receive the next key. Tab moves it, Enter activates it, and Escape closes a layer. An Ola booking screen prints next for tab, activate for enter, and rejected for click. When the dialog closes, focus returns to book. An open dialog stays inside. A missing opener is rejected. Keep the focus ring. Do not use a positive tabIndex to invent an order. A skip link can jump a long header. When you speak, keep tab separate from enter.

Retire this slip before it becomes a habit. Book is a div that only listens for click, and the dialog never returns focus. There is no keyboard path, and after close the user is lost. Use a button, trap tab inside the dialog, and return focus to book. Ola should let someone book a ride without a pointer. I move with tab, activate with enter, and return focus when a dialog closes.

## 1. Keys

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. In this lesson, it handles a dialog opened from book, closed with focus returned. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Keys
subtitle: Like Ola showing the difference between tab, enter, and click
nodes: Tab | Enter | Click
captions: next | go | no
pill: ok | focus
step: 1. Tab | Tab is the next control. | focus: 0
step: 2. Enter | Enter activates. | focus: 1
step: 3. Click | Click is rejected. | focus: 2
:::

### 1.1 Actions

:::steps
title: Actions
subtitle: Like Ola and Actions
nodes: Tab | Enter | Click
captions: next | go | no
pill: ok | focus
step: 1. Tab | Tab is the next control. | focus: 0
step: 2. Enter | Enter activates. | focus: 1
step: 3. Click | Click is rejected. | focus: 2
:::

The keys is the idea to name first. Tab and shift-tab move focus. Enter and Space activate a button. Escape closes. Click is a pointer event, not a key. Ola prints next, activate, and rejected. A control that only has a click listener is invisible to this path. Arrow keys belong inside a list, not as a replacement for tab across the page. When you speak, keep tab separate from click.

Retire this slip before it becomes a habit. The book control is a div with a click handler. Tab never lands there, and Enter does nothing. Use a button so tab and enter both work. Ola Book should be a real button. Tab moves. Enter activates. A click-only div is rejected.

This file is plain Node. Tab moves to the next control. Enter activates. Click is not a keyboard action. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js KeyAction.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function key(name) {
  if (name === "tab") return "next";
  if (name === "shift-tab") return "prev";
  if (name === "enter") return "activate";
  if (name === "esc") return "close";
  return "rejected";
}
console.log(key("tab"));
console.log(key("enter"));
console.log(key("click"));
```

**Expected output**

```output
next
activate
rejected
```

### 1.2 The ring

:::steps
title: The ring
subtitle: Like Ola and The ring
nodes: See | Keep | Contrast
captions: ring | style | clear
pill: ok | focus
step: 1. See | The ring shows where focus is. | focus: 0
step: 2. Keep | Style does not remove the ring. | focus: 1
step: 3. Contrast | The ring looks different from the background. | focus: 2
:::

Give the picture a name before you touch the tools. The name is The focus ring. The focus ring is the visible mark of keyboard focus. Styling it is fine. Removing it hides the position. Ola Book should show a ring when tab lands on it. A custom control does not get a ring for free. Draw one. Match contrast so the ring is visible on a yellow button too. When you speak, keep the ring separate from outline none.

Say the trap out loud so you can hear it. The stylesheet sets outline to none on every button. Keyboard users lose the only position mark. Keep a visible ring. An Ola button should not lose its ring for a cleaner look. I keep the focus ring. I do not set outline to none.

## 2. A dialog

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. In this lesson, it handles a dialog opened from book, closed with focus returned. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: A dialog
subtitle: Like Ola showing how focus stays inside a dialog
nodes: Back | Open | None
captions: book | inside | reject
pill: ok | focus
step: 1. Back | A closed dialog returns to book. | focus: 0
step: 2. Open | An open dialog is inside. | focus: 1
step: 3. None | Without an opener it is rejected. | focus: 2
:::

### 2.1 Return

:::steps
title: Return
subtitle: Like Ola and Return
nodes: Back | Open | None
captions: book | inside | reject
pill: ok | focus
step: 1. Back | A closed dialog returns to book. | focus: 0
step: 2. Open | An open dialog is inside. | focus: 1
step: 3. None | Without an opener it is rejected. | focus: 2
:::

One case you can retell is enough to show that you understand Focus return. Remember the opener. While the dialog is open, focus stays inside. On close, focus goes back to that opener. Ola prints back:book, inside, and rejected. Move focus into the dialog when it opens, not onto the page behind. Escape should close and then return focus. When you speak, keep inside separate from back.

Write the wrong move down, then replace it. The dialog closes and focus falls on the body, so the next tab starts at the logo. The opener was forgotten. Save book and focus it on close. Ola should return to Book, not to the top of the page. I trap focus while the dialog is open and I return it to the opener.

This file is plain Node. When the dialog closes, focus returns to book. An open dialog is inside. Without an opener it is rejected. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js FocusReturn.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function focusReturn(opened, closed) {
  if (!opened) return "rejected";
  if (!closed) return "inside";
  return "back:" + opened;
}
console.log(focusReturn("book", true));
console.log(focusReturn("book", false));
console.log(focusReturn("", true));
```

**Expected output**

```output
back:book
inside
rejected
```

### 2.2 Skip

:::steps
title: Skip
subtitle: Like Ola and Skip
nodes: First | Main | Focus
captions: skip | go | show
pill: ok | focus
step: 1. First | Skip can be the first tab stop. | focus: 0
step: 2. Main | The target is the main content. | focus: 1
step: 3. Focus | The link appears on focus. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is A skip link. A skip link is an early tab stop that moves focus to main, so a long header is not repeated on every page. Ola can offer skip to the booking form before the city list in the header. The target must be focusable, or the jump lands nowhere. The link can be visually hidden until it receives focus. When you speak, keep the skip link separate from the header.

In review, hunt for this pattern first. The skip target is a div that cannot take focus, so the key seems to do nothing. Focus had nowhere to land. Make main focusable or point at the first control. An Ola skip should land in the booking form. A skip link jumps to a focusable main. It does not jump into nothing.

## 3. Order

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. In this lesson, it handles a dialog opened from book, closed with focus returned. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Order
subtitle: Like Ola showing the difference between source order and tabIndex
nodes: Match | Zero | Plus
captions: visual | ok | avoid
pill: ok | focus
step: 1. Match | Source matches visual order. | focus: 0
step: 2. Zero | tabIndex 0 is sometimes fine. | focus: 1
step: 3. Plus | Avoid a positive tabIndex. | focus: 2
:::

### 3.1 Source

:::steps
title: Source
subtitle: Like Ola and Source
nodes: Match | Zero | Plus
captions: visual | ok | avoid
pill: ok | focus
step: 1. Match | Source matches visual order. | focus: 0
step: 2. Zero | tabIndex 0 is sometimes fine. | focus: 1
step: 3. Plus | Avoid a positive tabIndex. | focus: 2
:::

Source order is the idea to name first. Focus follows source order. Make that order match the screen. A positive tabIndex creates a second, surprising order. Ola should tab from pickup to drop to Book, in that visual order. tabIndex 0 only adds an element that is not focusable by default, such as a custom control you could not avoid. CSS order and flex reversal can split visual order from tab order. Fix the source. When you speak, keep source order separate from a positive tabIndex.

Retire this slip before it becomes a habit. Book has tabIndex 1 so it is first, before the fields the user must fill. The positive index jumped the queue. Put Book after the fields in the source and remove the positive index. Ola should not focus Book before pickup is reachable. Tab follows the visual source order. I do not use a positive tabIndex.

### 3.2 Lost focus

:::steps
title: Lost focus
subtitle: Like Ola and Lost focus
nodes: Remove | Keep | Error
captions: move | page | field
pill: ok | focus
step: 1. Remove | When a node leaves, focus moves on. | focus: 0
step: 2. Keep | Focus should not vanish from the page. | focus: 1
step: 3. Error | On error, focus can move to the field. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Lost focus. If the focused node disappears, move focus somewhere sensible. Do not leave it nowhere. On a form error, move to the first field. If Ola removes a car option that had focus, focus should land on the next car. Sending focus to the top on every update is as bad as losing it. A validation error should move focus or announce the message. When you speak, keep the next control separate from nowhere.

Say the trap out loud so you can hear it. The list rerenders and focus jumps to the logo. The focused node was destroyed and nothing caught focus. Restore focus to the same item id, or to the next item. An Ola car list should not throw focus to the header on refresh. When a focused node leaves, I move focus on purpose.

## 4. How to say it

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. In this lesson, it handles a dialog opened from book, closed with focus returned. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: How to say it
subtitle: Like Ola showing how to say the keyboard flow
nodes: Keys | Dialog | Ring
captions: tab | back | keep
pill: ok | focus
step: 1. Keys | Tab moves, Enter activates. | focus: 0
step: 2. Dialog | A dialog returns focus. | focus: 1
step: 3. Ring | The ring stays. | focus: 2
:::

### 4.1 Three points

:::steps
title: Three points
subtitle: Like Ola and Three points
nodes: Keys | Dialog | Ring
captions: tab | back | keep
pill: ok | focus
step: 1. Keys | Tab moves, Enter activates. | focus: 0
step: 2. Dialog | A dialog returns focus. | focus: 1
step: 3. Ring | The ring stays. | focus: 2
:::

One case you can retell is enough to show that you understand Three points. Say how tab and enter differ, say focus returns from a dialog, and say the ring stays. Ola's two files show the key labels and the return label. Mention a skip link if the header is long. Do not say the page is keyboard ready because it has buttons somewhere. When you speak, keep the path separate from a click handler.

Write the wrong move down, then replace it. The answer says users can click, so the keyboard is covered. Click was rejected as a keyboard action. Walk tab, enter, escape, and focus return. An Ola booking should be possible with keys alone. I describe the keyboard path. Click is not that path.

### 4.2 The model

:::steps
title: The model
subtitle: Like Ola and The model
nodes: Labels | Browser | Comment
captions: key | real | node
pill: ok | focus
step: 1. Labels | The model prints the key and the return. | focus: 0
step: 2. Browser | A real focus engine is separate. | focus: 1
step: 3. Comment | The comment says plain Node. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The model. The files label a key and where focus returns. They do not move a real caret. KeyAction.js and FocusReturn.js are the Ola lesson. back:book is a lesson label. In the app, save the opener element and focus it on close. When you speak, keep the label separate from a caret.

In review, hunt for this pattern first. back:book is described as Ola's real focus manager in production. It is only a lesson label for where focus returns. Say the rule about returning focus. Do not invent their code. Ola is the picture of a booking dialog that returns focus. The prints are lesson labels for keyboard focus, not a live dialog.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Tab moves focus. Enter activates. Click is not a key. | A click-only div does not run from tab.
line: A dialog keeps focus inside and returns it to the opener. | Leaving focus on the body throws the user to the start.
line: I keep a visible focus ring. | Outline none harms a keyboard user.
line: A skip link jumps to a focusable main. | If the target cannot take focus, skip arrives nowhere.
line: Source order matches the screen. I avoid a positive tabIndex. | tabIndex 1 lands on the button before the fields.
line: If the focused node disappears, I move focus on purpose. | Focus is not sent to the top on every update.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Keys.** The keys is the idea to name first. Tab and shift-tab move focus. Enter and Space activate a button. Escape closes. Click is a pointer event, not a key. Ola prints next, activate, and rejected. A control that only has a click listener is invisible to this path. Arrow keys belong inside a list, not as a replacement for tab across the page. When you speak, keep tab separate from click.
- **2. A dialog.** One case you can retell is enough to show that you understand Focus return. Remember the opener. While the dialog is open, focus stays inside. On close, focus goes back to that opener. Ola prints back:book, inside, and rejected. Move focus into the dialog when it opens, not onto the page behind. Escape should close and then return focus. When you speak, keep inside separate from back.
- **3. Order.** Source order is the idea to name first. Focus follows source order. Make that order match the screen. A positive tabIndex creates a second, surprising order. Ola should tab from pickup to drop to Book, in that visual order. tabIndex 0 only adds an element that is not focusable by default, such as a custom control you could not avoid. CSS order and flex reversal can split visual order from tab order. Fix the source. When you speak, keep source order separate from a positive tabIndex.
- **4. How to say it.** One case you can retell is enough to show that you understand Three points. Say how tab and enter differ, say focus returns from a dialog, and say the ring stays. Ola's two files show the key labels and the return label. Mention a skip link if the header is long. Do not say the page is keyboard ready because it has buttons somewhere. When you speak, keep the path separate from a click handler.

## Practice Questions

1. What do Tab and Enter do differently?

:::answer
**Answer:** Tab moves to the next control. Enter activates the current control. Click is not in the list, so it is rejected.

1. tab is next.
2. enter is activate.
3. click is rejected.

**Edges:** A div that only listens for click does not run from tab.
:::

2. Where does focus return?

:::answer
**Answer:** Focus should return to the button that opened the dialog when it closes. An open dialog stays inside. Without an opener it is rejected.

1. back:book is a closed dialog.
2. inside is an open dialog.
3. An empty opener is rejected.

**Edges:** Leaving focus on the body throws the user back to the start.
:::

3. Why does the focus ring stay?

:::answer
**Answer:** The ring shows where keyboard focus is. Removing it means a tab user cannot tell whether focus is on Book.

1. The ring should be visible.
2. A custom control needs a ring you add.
3. Removing the ring for a mouse user harms a keyboard user.

**Edges:** A ring that matches the background is not visible.
:::

4. How does tab stay inside a dialog?

:::answer
**Answer:** While a dialog is open, tab cycles inside it. The page behind should not take focus. Escape closes it and focus returns.

1. inside means focus is in the dialog.
2. Escape is close.
3. On close the result is back:book.

**Edges:** The first focus should be inside the dialog, not on the page.
:::

5. What does a skip link do?

:::answer
**Answer:** A skip link can be the first tab stop and jump to the main content, so the header is not counted every time.

1. The first tab can be skip.
2. The main landmark is its target.
3. A mouse user can keep this link hidden until it is focused.

**Edges:** If the target is not focusable, skip arrives nowhere.
:::

6. How does focus order match visual order?

:::answer
**Answer:** Source order should match visual order. A positive tabIndex breaks the order and sends later controls to a strange place.

1. Tab should run from top to bottom.
2. tabIndex 0 is sometimes fine.
3. Avoid a positive tabIndex.

**Edges:** Changing order with CSS makes the keyboard take a different path.
:::

## Assignment

Write one small file yourself today and run it. Print the labels for tab, enter, and click. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Ola. It is your practice, so do not invent a private number.

## Q&A

:::qa
Why is click not a keyboard action?
---
The direct answer is this. Tab moves to the next control. Enter activates the current control. Click is not in the list, so it is rejected. tab is next. A small Ola scene makes the point concrete. enter is activate. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A div that only listens for click does not run from tab. It matters because a later review gets stuck on this part. click is rejected. If that part is missing, the happy path still sounds fine and the review fails later. When it is a button, run it from both Enter and Space.
:::

:::qa
Why does focus return to the opener when a dialog closes?
---
The direct answer is this. Focus should return to the button that opened the dialog when it closes. An open dialog stays inside. Without an opener it is rejected. back:book is a closed dialog. A small Ola scene makes the point concrete. inside is an open dialog. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Leaving focus on the body throws the user back to the start. It matters because a later review gets stuck on this part. An empty opener is rejected. If that part is missing, the happy path still sounds fine and the review fails later. When a dialog closes, remember the opener.
:::

:::qa
What harm does outline none do?
---
The direct answer is this. The ring shows where keyboard focus is. Removing it means a tab user cannot tell whether focus is on Book. The ring should be visible. A small Ola scene makes the point concrete. A custom control needs a ring you add. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A ring that matches the background is not visible. It matters because a later review gets stuck on this part. Removing the ring for a mouse user harms a keyboard user. If that part is missing, the happy path still sounds fine and the review fails later. When you change CSS, keep the ring.
:::

:::qa
Why should tab not reach the page behind?
---
The direct answer is this. While a dialog is open, tab cycles inside it. The page behind should not take focus. Escape closes it and focus returns. inside means focus is in the dialog. A small Ola scene makes the point concrete. Escape is close. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. The first focus should be inside the dialog, not on the page. It matters because a later review gets stuck on this part. On close the result is back:book. If that part is missing, the happy path still sounds fine and the review fails later. When it is a modal, keep tab inside.
:::

:::qa
Why is passing the header on every page tiring?
---
The direct answer is this. A skip link can be the first tab stop and jump to the main content, so the header is not counted every time. The first tab can be skip. A small Ola scene makes the point concrete. The main landmark is its target. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. If the target is not focusable, skip arrives nowhere. It matters because a later review gets stuck on this part. A mouse user can keep this link hidden until it is focused. If that part is missing, the happy path still sounds fine and the review fails later. When the header is long, keep a skip link.
:::

:::qa
Why does tabIndex 5 cause harm?
---
The direct answer is this. Source order should match visual order. A positive tabIndex breaks the order and sends later controls to a strange place. Tab should run from top to bottom. A small Ola scene makes the point concrete. tabIndex 0 is sometimes fine. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Changing order with CSS makes the keyboard take a different path. It matters because a later review gets stuck on this part. Avoid a positive tabIndex. If that part is missing, the happy path still sounds fine and the review fails later. When you change the layout, change the source order too.
:::

