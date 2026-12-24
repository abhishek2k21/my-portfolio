---
title: Forms
slug: forms
section: react
code: js
description: "A controlled input keeps its value in state and onChange updates it. Submit trims and checks empty. preventDefault stops the reload."
tags: [react, forms, controlled, submit]
---

## Introduction

A controlled input displays its value from React state and writes every keystroke back into state via `onChange`, making React the single source of truth. Our IRCTC name field prints `narrowed:Asha` and keeps `Asha`, while a stray `submit` event does not overwrite it. If an input ignores keystrokes, `value` is set without an `onChange` handler—both are required together. In real JSX, you write `value={name}` and `onChange={(event) => setName(event.target.value)}`, which our Node model represents cleanly.

Never mix controlled and uncontrolled modes by setting `value` while also editing the input only in the DOM. Whenever the DOM and React state disagree, React resets the DOM back to state on the next render—choose controlled (`state` + `onChange`) or uncontrolled (read the DOM on submit), and stick with it.

## 1. Value and change

### 1.1 Controlled

In a controlled pair, `value` reads from state while `onChange` receives the event, narrows `event.type` to `"change"`, and stores `event.value`. Our IRCTC sample prints `narrowed:Asha`, `Asha`, `rejected`, and `Asha` again—proving the rejected submit event did not clear the stored name. In JSX, the handler is `(event) => setName(event.target.value)`. Keep `value` (the display) distinct from `onChange` (the state writer).

Do not write an `onChange` handler that only logs the event without calling the setter. State remains empty, so the next render immediately wipes the input back to empty—an IRCTC field that refuses typing almost always has a `value` prop with no setter wired up.

This file is a concept model, not the real React or Next runtime. A controlled input stores the value on change, and a submit type is rejected. Read the print as a stand-in for the screen, because CI does not start the framework.

```js NameInput.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
let value = "";
function onChange(event) {
  if (!event || event.type !== "change") return "rejected";
  value = event.value;
  return "narrowed:" + value;
}
console.log(onChange({ type: "change", value: "Asha" }));
console.log(value);
console.log(onChange({ type: "submit", value: "X" }));
console.log(value);
```

**Expected output**

```output
narrowed:Asha
Asha
rejected
Asha
```

### 1.2 Uncontrolled

An uncontrolled input does not bind `value` to React state; instead, you read the DOM element directly when the form is submitted. An IRCTC form that only needs the passenger's name at the very end can be uncontrolled, whereas if you need live validation while typing, controlled is the simpler choice. Never set `value` without `onChange`, or you create a frozen input.

Do not switch an input from uncontrolled to controlled when the first keystroke arrives. React warns whenever an input's source of truth changes mid-lifecycle—start `name` as an empty string `""` in state so the field stays controlled from its very first render.

## 2. Submit

### 2.1 Trim

Trim whitespace from the submitted string first, and treat an empty result as a validation error. Our IRCTC sample prints `empty` for `"  "` and `ok:Asha` for `" Asha "`. Never send an untrimmed string to a booking API, and keep a client-side `empty` validation error distinct from a network error.

Do not write `if (value)` before trimming, because a string of spaces is truthy and slips past a loose check. Trim first and then test length so an IRCTC passenger named three spaces cannot submit a blank ticket.

This file is a concept model, not the real React or Next runtime. A blank name is empty, and Asha after trim is ok. Read the print as a stand-in for the screen, because CI does not start the framework.

```js NameSubmit.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function submit(value) {
  const name = String(value || "").trim();
  if (!name) return "empty";
  return "ok:" + name;
}
console.log(submit("  "));
console.log(submit(" Asha "));
```

**Expected output**

```output
empty
ok:Asha
```

### 2.2 Stop the reload

Attach `onSubmit` to the `<form>` element, call `preventDefault()`, and then run your trim check. Both pressing Enter and clicking the submit button hit that single handler, preventing an IRCTC booking form from reloading the page and wiping the typed name.

Never put `preventDefault()` only on the button's `onClick` handler. Pressing Enter submits the `<form>` directly without necessarily firing the button's click handler—always handle `onSubmit` on the form itself so Enter and the button share one safe path.

## 3. Errors

### 3.1 Next to the field

A field error belongs right next to its input as visible text—never rely on a red border alone. An IRCTC box can display "Enter a passenger name" underneath when submit returns `empty`, and in real markup you link it with a `<label>` and an error ID for screen readers.

Avoid signalling an error solely with a red outline and a hover tooltip. Keyboard and screen-reader users may never see a tooltip—keep error messages visible as plain text next to the field.

### 3.2 Double submit

Disable submit while the booking request is in flight so a second click cannot create a duplicate ticket. An IRCTC pay click should submit one booking, then re-enable the button on both success and error—keeping `busy` status distinct from clearing the user's input.

Never leave the submit button permanently disabled after an error because `busy` was set to `true` and never cleared on the error branch. Always reset `busy` in both the `ok` and `error` paths so the user can fix and retry without retyping their name.

## 4. How to say it

### 4.1 Three parts

A controlled form has three clear parts: state holds the value, `onChange` updates it, and the form's `onSubmit` calls `preventDefault()`, trims the input, and rejects empty strings. Mention labels and visible text errors when asked about accessibility.

Do not say "we just use a `<form>` tag." A `<form>` tag without controlled state and `preventDefault()` still reloads the page on submit—name all three parts together.

### 4.2 The model

The Node stand-in stores a string and trims a submission without mounting a real DOM input. `NameInput.js` and `NameSubmit.js` model the state and validation logic in plain JavaScript, whereas real JSX pairs `value={name}` with `onChange`.

Do not present the sample strings (`narrowed`, `empty`, `ok`) as an official IRCTC validation spec. They are simply teaching labels illustrating how a controlled passenger-name field behaves.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A controlled input keeps its value in state. | onChange is the writer.
line: I pass value and onChange together. | Without one of them the input can freeze.
line: I trim the name and then reject empty. | Spaces are not a passenger name.
line: I call preventDefault on the form submit. | Enter hits that same handler.
line: A field error is text next to the input. | A red border alone is not enough.
line: I disable submit only while the request runs. | After an error the button should open again.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Value and change.** The pair is the idea to name first. value shows state. onChange receives the event, narrows the type to change, and stores event.value. IRCTC prints narrowed:Asha, then Asha, then rejected, then Asha still. The fourth line proves the rejected event did not clear the name. In JSX the handler is (event) => setName(event.target.value). The model stores event.value the same way. When you speak, keep value separate from onChange.
- **2. Submit.** One case you can retell is enough to show that you understand Trim then test. Trim the string, then treat an empty result as empty. A name with side spaces is still that name. IRCTC prints empty for spaces and ok:Asha for a padded Asha. Do not send the untrimmed string to the booking call. empty here is a field error, not a network error. When you speak, keep empty separate from ok.
- **3. Errors.** Field error is the idea to name first. A field error is about that input. Show text next to it. Do not rely on a red border alone. IRCTC can say Enter a passenger name under the box when submit returns empty. A screen reader needs the text, not only a colour. Tie the message to the input with a label and an error id when you build the real markup. When you speak, keep text separate from colour alone.
- **4. How to say it.** One case you can retell is enough to show that you understand Three parts. State holds the name, onChange updates it, and submit trims and rejects empty after preventDefault. IRCTC's two samples are the change path and the submit path. Say controlled if React state is the source of truth. Mention the label and the text error if they ask about accessibility. When you speak, keep state separate from submit.
- **5. Edge.** A value without onChange freezes the input.

## Practice Questions

1. What is a controlled input?

:::answer
**Answer:** A controlled input takes its value from state, and every change updates that state through the setter.

1. A change of Asha prints narrowed.
2. value becomes Asha.
3. A submit type does not change the value.

**Edges:** A value without onChange freezes the input.
:::

2. What should an empty submit do?

:::answer
**Answer:** A name that is empty after trim is empty, and Asha is ok.

1. Submitting spaces prints empty.
2. Spaces around Asha are trimmed.
3. ok:Asha is success.

**Edges:** Sending spaces to the server can create a bad passenger.
:::

3. When is an input uncontrolled?

:::answer
**Answer:** An uncontrolled input keeps the value in the DOM. Controlled treats state as the source of truth.

1. Controlled updates state on each keystroke.
2. Uncontrolled reads once on submit.
3. Controlled is easier when you validate as the user types.

**Edges:** Mixing both can make the value jump.
:::

4. Why is preventDefault on the form?

:::answer
**Answer:** A form's default is a reload, and preventDefault lets your state-based submit run instead.

1. The onSubmit handler receives the event.
2. preventDefault is called first.
3. Then trim and the empty check run.

**Edges:** Stopping it only on a button click sometimes misses the form.
:::

5. Where should one field's error show?

:::answer
**Answer:** A field error shows next to that input, and a page error stays separate for the network.

1. empty is the field error for the name.
2. network is a different status.
3. They should not be one string.

**Edges:** Only turning the border red does not tell a screen reader.
:::

6. When do you disable submit?

:::answer
**Answer:** Disable submit while the request is running, so a second click does not send a second booking.

1. The first click starts the request.
2. The button is off while busy.
3. After error or ok, the button comes back.

**Edges:** A button that stays disabled forever traps the user.
:::

## Assignment

Write one small file yourself today and run it. Write an onChange that stores Asha and rejects a submit type, then print empty for a blank string. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from IRCTC. It is your practice, so do not invent a private number.

## Q&A

:::qa
Why do value and onChange travel together?
---
The direct answer is this. A controlled input takes its value from state, and every change updates that state through the setter. A change of Asha prints narrowed. A small IRCTC scene makes the point concrete. value becomes Asha. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A value without onChange freezes the input. It matters because a later review gets stuck on this part. A submit type does not change the value. If that part is missing, the happy path still sounds fine and the review fails later. When you write a name field, wire both value and onChange.
:::

:::qa
Why is a name of only spaces not valid?
---
The direct answer is this. A name that is empty after trim is empty, and Asha is ok. Submitting spaces prints empty. A small IRCTC scene makes the point concrete. Spaces around Asha are trimmed. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Sending spaces to the server can create a bad passenger. It matters because a later review gets stuck on this part. ok:Asha is success. If that part is missing, the happy path still sounds fine and the review fails later. When the form submits, trim and then check empty.
:::

:::qa
How is reading a value from a ref different from controlled?
---
The direct answer is this. An uncontrolled input keeps the value in the DOM. Controlled treats state as the source of truth. Controlled updates state on each keystroke. A small IRCTC scene makes the point concrete. Uncontrolled reads once on submit. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Mixing both can make the value jump. It matters because a later review gets stuck on this part. Controlled is easier when you validate as the user types. If that part is missing, the happy path still sounds fine and the review fails later. When you show a live error, keep the input controlled.
:::

:::qa
How do you stop submit from reloading?
---
The direct answer is this. A form's default is a reload, and preventDefault lets your state-based submit run instead. The onSubmit handler receives the event. A small IRCTC scene makes the point concrete. preventDefault is called first. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Stopping it only on a button click sometimes misses the form. It matters because a later review gets stuck on this part. Then trim and the empty check run. If that part is missing, the happy path still sounds fine and the review fails later. When Enter is pressed, keep preventDefault on the form onSubmit.
:::

:::qa
How do you keep a name error separate from a page error?
---
The direct answer is this. A field error shows next to that input, and a page error stays separate for the network. empty is the field error for the name. A small IRCTC scene makes the point concrete. network is a different status. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Only turning the border red does not tell a screen reader. It matters because a later review gets stuck on this part. They should not be one string. If that part is missing, the happy path still sounds fine and the review fails later. When the name is blank, write a text error next to the input.
:::

:::qa
Why can a double click create two tickets?
---
The direct answer is this. Disable submit while the request is running, so a second click does not send a second booking. The first click starts the request. A small IRCTC scene makes the point concrete. The button is off while busy. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A button that stays disabled forever traps the user. It matters because a later review gets stuck on this part. After error or ok, the button comes back. If that part is missing, the happy path still sounds fine and the review fails later. While the booking is running, disable the button and enable it again afterwards.
:::

