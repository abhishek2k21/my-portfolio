---
title: "Semantics and ARIA"
slug: semantics-and-aria
section: browser-a11y
code: js
description: "Use a native button first, then ARIA. A role does not bring the keyboard. An error is assertive, a status is polite, and decoration is off. Landmarks and headings are the outline. A label is not a placeholder. A wrong role can be worse than a real control."
tags: [aria, semantics, live-region, landmark]
---

## Introduction

Semantics is the idea to name first. Semantics means the element says what it is. A button is a button. ARIA is extra information for the accessibility tree when native HTML is not enough. A Paytm pay control prints native:button, aria:button for a div with a role, and rejected for a plain div. An error is assertive, a quiet status is polite, and decoration is off. A role does not add keyboard behaviour. Use one main landmark and a real heading outline. Tie a label to the amount field. Do not use a placeholder as the name. When you speak, keep native HTML separate from ARIA.

Retire this slip before it becomes a habit. Pay is a div with role button and no keyboard, and every balance tick is assertive. The role did not add keys, and assertive speech never stops. Use a native button. Keep errors assertive and ordinary updates polite. Paytm should pay from a real button and should not shout every balance change. I use native controls first. ARIA fills a gap, and live regions stay quiet unless it is an error.

## 1. HTML first

### 1.1 Three results

Native first is the idea to name first. Use the HTML element that already has the role and the keys. Add ARIA only when that element does not exist. Paytm prints native:button, aria:button, and rejected. aria:button still needs Enter, Space, and a visible focus ring written by you. A wrong role is worse than no role, because it lies to the tree. When you speak, keep a native button separate from a role on a div.

Retire this slip before it becomes a habit. The pay control is a div with role button and a click handler only. The role promised a button the keyboard cannot use. Replace it with a button element. Paytm Pay should be a native button. I reach for a button element before I reach for a role.

This file is plain Node. A real button is native. A div with a role is aria. A div without a role is rejected. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js NativeOrAria.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function control(tag, aria) {
  if (tag === "button") return "native:button";
  if (tag === "div" && aria === "button") return "aria:button";
  if (tag === "div") return "rejected";
  return "rejected";
}
console.log(control("button", ""));
console.log(control("div", "button"));
console.log(control("div", ""));
```

**Expected output**

```output
native:button
aria:button
rejected
```

### 1.2 Headings

Give the picture a name before you touch the tools. The name is An outline. Headings form an outline: one h1, then h2, then h3. Do not skip a level to get a font size. A Paytm page can use h1 for the title and h2 for Payment method. A bold div is not a heading, even if it looks large. Two h1 elements compete. Pick one. When you speak, keep a heading separate from a bold div.

Say the trap out loud so you can hear it. The amount is an h4 because the designer wanted it small, and there is no h2. The outline skipped levels. Use the next level and set the size in CSS. A Paytm section should not jump from h1 to h4. Headings follow levels. Size is CSS.

## 2. Live regions

### 2.1 Three modes

One case you can retell is enough to show that you understand A live region. A live region announces a change. Assertive interrupts. Polite waits. Off means do not announce. Paytm prints assertive, polite, and off. A payment failure is assertive. A balance refresh is polite. A decorative icon is off. Do not put assertive on a region that updates on a timer. When you speak, keep assertive separate from polite.

Write the wrong move down, then replace it. Every rupee change is assertive, so the page talks over itself the whole time. Ordinary balance updates used the interrupting mode instead of a quiet one. Reserve assertive for real errors. Use polite for an ordinary status. Paytm should not shout each balance tick at the person paying. Errors interrupt the user. Status waits its turn. Decoration stays silent.

This file is plain Node. An error is assertive. A status is polite. Decoration is off. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js LiveMode.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function live(kind) {
  if (kind === "error") return "assertive";
  if (kind === "status") return "polite";
  if (kind === "decor") return "off";
  return "rejected";
}
console.log(live("error"));
console.log(live("status"));
console.log(live("decor"));
```

**Expected output**

```output
assertive
polite
off
```

### 2.2 A form

Start with the definition, then place it on a real screen. This definition is A labeled field. Connect a visible label to the input. Put the error text on that field. A placeholder disappears and is not the name. Paytm Amount should keep its label after the first digit. Announce the error, and do not rely on a red border. Two fields need two labels. When you speak, keep a label separate from a placeholder.

In review, hunt for this pattern first. The only hint is the placeholder Amount, so it vanishes when the user types. The name left at the moment it was needed. Keep a label and use the placeholder only as an example. A Paytm amount field should still say Amount. The label stays. The error is text on the field.

## 3. Landmarks

### 3.1 Parts

Landmarks is the idea to name first. Landmarks name the large parts of a page so a reader can jump. One main, a nav if there are links, and a form if there is a payment form. Paytm can mark the pay form as the main task and the footer links as nav. Do not wrap every card in a landmark. Too many jumps is noise. Name a nav if there are two, such as primary and footer. When you speak, keep main separate from every card.

Retire this slip before it becomes a habit. The page has three main elements, one per card. The jump list no longer has one place for the task. Keep a single main around the payment. Paytm should have one main, not one per offer card. One main holds the task. I do not landmark every card.

### 3.2 The last choice

Give the picture a name before you touch the tools. The name is ARIA last. ARIA does not repair a div that should have been a button. Use it when you build something HTML does not have, and then implement the keyboard. A Paytm custom keypad still needs arrow keys if it is not real buttons. Copying a role from a blog without the keys is how broken widgets happen. If you are unsure, stop and use the native element. When you speak, keep a gap separate from a decoration.

Say the trap out loud so you can hear it. role application is added to the whole page so the author can control every key. That role removes the browser's normal reading. Do not put that role on a payment page. Paytm should let the browser read the form. ARIA is a small patch. It is not a layer over the whole page.

## 4. How to say it

### 4.1 Three points

One case you can retell is enough to show that you understand Three points. Prefer native HTML, pick the live mode, and name the outline. Paytm's two files show native versus aria and the three live modes. Mention the label if they ask about the amount field. Do not quote an accessibility score. When you speak, keep native HTML separate from a score.

Write the wrong move down, then replace it. The answer lists ARIA attributes before it says the control is a button. The native element was the answer. Start with button, label, and heading. Add ARIA only for the gap. A Paytm pay button does not need a role if it is a button. I say the HTML element first. ARIA is only the leftover gap.

### 4.2 The model

Start with the definition, then place it on a real screen. This definition is The model. The files label native versus aria and assertive versus polite. They do not speak. NativeOrAria.js and LiveMode.js are the Paytm lesson. aria:button is a warning label, not a recommendation. In the app, use a button and set the live mode on the message. When you speak, keep the label separate from speech.

In review, hunt for this pattern first. assertive is described as Paytm's production setting for every update. It is a lesson label for errors only. Say errors interrupt and status waits. Paytm is the picture of a pay button and a payment error. The prints are lesson labels for semantics, not a live reader.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: I use a native button before I add a role. | A role does not bring the keyboard by itself.
line: An error is assertive. A status is polite. Decoration is off. | Assertive on every tick is noise.
line: One main landmark holds the task. | Every card is not a landmark.
line: Headings follow levels. Size comes from CSS. | A bold div is not a heading.
line: The label stays on the field. A placeholder is not the name. | A red border alone is not the error.
line: ARIA fills a gap. It is not a layer on the whole page. | A wrong role lies to the tree.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. HTML first.** Native first is the idea to name first. Use the HTML element that already has the role and the keys. Add ARIA only when that element does not exist. Paytm prints native:button, aria:button, and rejected. aria:button still needs Enter, Space, and a visible focus ring written by you. A wrong role is worse than no role, because it lies to the tree. When you speak, keep a native button separate from a role on a div.
- **2. Live regions.** One case you can retell is enough to show that you understand A live region. A live region announces a change. Assertive interrupts. Polite waits. Off means do not announce. Paytm prints assertive, polite, and off. A payment failure is assertive. A balance refresh is polite. A decorative icon is off. Do not put assertive on a region that updates on a timer. When you speak, keep assertive separate from polite.
- **3. Landmarks.** Landmarks is the idea to name first. Landmarks name the large parts of a page so a reader can jump. One main, a nav if there are links, and a form if there is a payment form. Paytm can mark the pay form as the main task and the footer links as nav. Do not wrap every card in a landmark. Too many jumps is noise. Name a nav if there are two, such as primary and footer. When you speak, keep main separate from every card.
- **4. How to say it.** One case you can retell is enough to show that you understand Three points. Prefer native HTML, pick the live mode, and name the outline. Paytm's two files show native versus aria and the three live modes. Mention the label if they ask about the amount field. Do not quote an accessibility score. When you speak, keep native HTML separate from a score.
- **5. Edge.** An ARIA role does not add the keyboard.

## Practice Questions

1. What is the difference between a native button and an aria button?

:::answer
**Answer:** A native button brings the role and the keyboard. Putting a role on a div can stay incomplete. A div without a role is rejected.

1. button is native:button.
2. a div with role button is aria:button.
3. a plain div is rejected.

**Edges:** An ARIA role does not add the keyboard.
:::

2. When is a live region assertive?

:::answer
**Answer:** An error is assertive because it must be heard now. A status is polite so it does not cut off speech. Decoration is off.

1. error is assertive.
2. status is polite.
3. decor is off.

**Edges:** If every update is assertive, the reader keeps shouting.
:::

3. What does a landmark do?

:::answer
**Answer:** A landmark names a part of the page, such as main, nav, or a form. A reader can jump between them.

1. There should be one main.
2. Nav is the group of links.
3. Two main landmarks are confusing.

**Edges:** Do not turn every div into a landmark.
:::

4. Why does heading order matter?

:::answer
**Answer:** Headings are an outline. From h1 to h2, then h3. Skipping a level for size breaks the outline.

1. The page has one h1.
2. A section is an h2.
3. Change size with CSS, not with the level.

**Edges:** A bold div is not a heading.
:::

5. How does a form field get its name?

:::answer
**Answer:** A label stays tied to the field while the user types. A placeholder disappears. An error is text tied to that same field.

1. The label stays visible.
2. Error text sits by the field.
3. A red border alone is not enough.

**Edges:** Two fields should not share one label.
:::

6. When is ARIA the last choice?

:::answer
**Answer:** If a button or a link does the job, do not add ARIA. ARIA is for when no native element exists, and then you also write the keyboard.

1. Look for a native control first.
2. Add a role only when the element does not exist.
3. Write the keys along with the role.

**Edges:** A wrong role can be worse than a real button.
:::

## Assignment

Write one small file yourself today and run it. Print the labels for a button, a div with a role, and a plain div. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Paytm. It is your practice, so do not invent a private number.

## Q&A

:::qa
Why choose a native control first?
---
The direct answer is this. A native button brings the role and the keyboard. Putting a role on a div can stay incomplete. A div without a role is rejected. button is native:button. A small Paytm scene makes the point concrete. a div with role button is aria:button. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. An ARIA role does not add the keyboard. It matters because a later review gets stuck on this part. a plain div is rejected. If that part is missing, the happy path still sounds fine and the review fails later. When an HTML element does the job, use it.
:::

:::qa
Why not make every status assertive?
---
The direct answer is this. An error is assertive because it must be heard now. A status is polite so it does not cut off speech. Decoration is off. error is assertive. A small Paytm scene makes the point concrete. status is polite. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. If every update is assertive, the reader keeps shouting. It matters because a later review gets stuck on this part. decor is off. If that part is missing, the happy path still sounds fine and the review fails later. When a payment fails, use assertive. Keep a balance change polite.
:::

:::qa
Why are main and nav different?
---
The direct answer is this. A landmark names a part of the page, such as main, nav, or a form. A reader can jump between them. There should be one main. A small Paytm scene makes the point concrete. Nav is the group of links. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not turn every div into a landmark. It matters because a later review gets stuck on this part. Two main landmarks are confusing. If that part is missing, the happy path still sounds fine and the review fails later. When the page is long, keep main and nav.
:::

:::qa
Why not skip h1 for style?
---
The direct answer is this. Headings are an outline. From h1 to h2, then h3. Skipping a level for size breaks the outline. The page has one h1. A small Paytm scene makes the point concrete. A section is an h2. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A bold div is not a heading. It matters because a later review gets stuck on this part. Change size with CSS, not with the level. If that part is missing, the happy path still sounds fine and the review fails later. When there is a title, use a heading element.
:::

:::qa
Why is a placeholder not a label?
---
The direct answer is this. A label stays tied to the field while the user types. A placeholder disappears. An error is text tied to that same field. The label stays visible. A small Paytm scene makes the point concrete. Error text sits by the field. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Two fields should not share one label. It matters because a later review gets stuck on this part. A red border alone is not enough. If that part is missing, the happy path still sounds fine and the review fails later. When there is an amount input, keep the label Amount.
:::

:::qa
Why HTML first, then ARIA?
---
The direct answer is this. If a button or a link does the job, do not add ARIA. ARIA is for when no native element exists, and then you also write the keyboard. Look for a native control first. A small Paytm scene makes the point concrete. Add a role only when the element does not exist. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A wrong role can be worse than a real button. It matters because a later review gets stuck on this part. Write the keys along with the role. If that part is missing, the happy path still sounds fine and the review fails later. When you are unsure, keep the native element.
:::

