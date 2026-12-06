---
title: Forms
slug: forms
section: react
code: js
description: "A controlled input keeps its value in state and onChange updates it. Submit trims and checks empty. preventDefault stops the reload."
tags: [react, forms, controlled, submit]
---

## Introduction

Give the picture a name before you touch the tools. The name is A controlled input. A controlled input shows the value from state, and onChange writes the next value back into state, so React is the source of truth. An IRCTC name field prints narrowed:Asha and keeps Asha, and a submit event does not replace it. If the input ignores keystrokes, value is set and onChange is missing. Both are required. This file is a concept-model of that pair. A real input uses value={name} and onChange={(event) => setName(event.target.value)}. When you speak, keep state separate from the input.

Say the trap out loud so you can hear it. The input is controlled for value and also edited only in the DOM, so the two copies drift. React will reset the DOM to state on the next render if they disagree. Pick controlled: state plus onChange. Or pick uncontrolled and read the DOM on submit. Do not mix. An IRCTC name that jumps back to empty after a render was updated in the DOM while state stayed empty. A controlled input's value lives in state. onChange is the only writer.

## 1. Value and change

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a passenger name shown in an input from state. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Value and change
subtitle: Like IRCTC showing how the name goes into state on each keystroke
nodes: Change | Store | Ignore
captions: Asha | state | submit
pill: ok | focus
step: 1. Change | The change event brings Asha. | focus: 0
step: 2. Store | value becomes Asha. | focus: 1
step: 3. Ignore | A submit type does not touch the value. | focus: 2
:::

### 1.1 Controlled

:::steps
title: Controlled
subtitle: Like IRCTC and Controlled
nodes: Change | Store | Ignore
captions: Asha | state | submit
pill: ok | focus
step: 1. Change | The change event brings Asha. | focus: 0
step: 2. Store | value becomes Asha. | focus: 1
step: 3. Ignore | A submit type does not touch the value. | focus: 2
:::

The pair is the idea to name first. value shows state. onChange receives the event, narrows the type to change, and stores event.value. IRCTC prints narrowed:Asha, then Asha, then rejected, then Asha still. The fourth line proves the rejected event did not clear the name. In JSX the handler is (event) => setName(event.target.value). The model stores event.value the same way. When you speak, keep value separate from onChange.

Retire this slip before it becomes a habit. onChange logs the event and never calls the setter. State stays empty, so the next render puts the empty value back into the input. Set state to the next string from the event. An IRCTC field that cannot be typed is usually a value with no setter. value and onChange are a pair. Logging the event is not an update.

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

:::steps
title: Uncontrolled
subtitle: Like IRCTC and Uncontrolled
nodes: Dom | Submit | Live
captions: holds | read | harder
pill: ok | focus
step: 1. Dom | The DOM holds the value itself. | focus: 0
step: 2. Submit | Read it once on submit. | focus: 1
step: 3. Live | Validation in the middle is harder. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Uncontrolled. An uncontrolled input does not take value from state. You read the DOM when you submit. An IRCTC form that only needs the name at the end can be uncontrolled, and the sample's controlled path is the one that updates every change. If you need an error while typing, controlled is the simpler choice. Do not set value without onChange and also expect the DOM to keep letters. That is the frozen input. When you speak, keep controlled separate from uncontrolled.

Say the trap out loud so you can hear it. The input is switched from uncontrolled to controlled when the first change arrives. React warns because the source of truth changed mid-life. Choose one mode for the life of the field. An IRCTC name that starts empty in state should stay controlled, including the empty string. I pick controlled or uncontrolled and stay there. I do not switch after the first key.

## 2. Submit

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a passenger name shown in an input from state. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Submit
subtitle: Like IRCTC showing the difference between a blank name and Asha
nodes: Spaces | Trim | Ok
captions: empty | Asha | name
pill: ok | focus
step: 1. Spaces | Spaces alone are empty. | focus: 0
step: 2. Trim | Spaces around Asha come off. | focus: 1
step: 3. Ok | ok:Asha is success. | focus: 2
:::

### 2.1 Trim

:::steps
title: Trim
subtitle: Like IRCTC and Trim
nodes: Spaces | Trim | Ok
captions: empty | Asha | name
pill: ok | focus
step: 1. Spaces | Spaces alone are empty. | focus: 0
step: 2. Trim | Spaces around Asha come off. | focus: 1
step: 3. Ok | ok:Asha is success. | focus: 2
:::

One case you can retell is enough to show that you understand Trim then test. Trim the string, then treat an empty result as empty. A name with side spaces is still that name. IRCTC prints empty for spaces and ok:Asha for a padded Asha. Do not send the untrimmed string to the booking call. empty here is a field error, not a network error. When you speak, keep empty separate from ok.

Write the wrong move down, then replace it. The check is if (value) before trim, so spaces pass as a real name. A string of spaces is truthy enough to pass a loose check and still blank after display trim. Trim first, then test length. An IRCTC passenger named three spaces should not get a ticket. I trim, then I reject empty. Spaces are not a name.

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

:::steps
title: Stop the reload
subtitle: Like IRCTC and Stop the reload
nodes: Enter | Prevent | Check
captions: submit | first | name
pill: ok | focus
step: 1. Enter | Enter submits the form. | focus: 0
step: 2. Prevent | preventDefault runs first. | focus: 1
step: 3. Check | Then the name is checked. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is onSubmit. Handle submit on the form, call preventDefault, then run the trim check. Enter and the button both hit that handler. An IRCTC booking form should not reload the page and lose the name the user typed. If a full navigation happens, preventDefault was missing or not on the form event. The events chapter showed the same call. Here it protects the controlled state. When you speak, keep the form event separate from your check.

In review, hunt for this pattern first. preventDefault is only on the button click, and Enter still reloads. Enter submits the form. It does not click the button in every browser the way you hope. Put the handler on the form's onSubmit. An IRCTC user who presses Enter should see empty or ok, not a refreshed blank page. I preventDefault on the form submit so Enter and the button share one path.

## 3. Errors

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a passenger name shown in an input from state. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Errors
subtitle: Like IRCTC showing how a field error and a network error stay apart
nodes: Empty | Text | Net
captions: name | near | other
pill: ok | focus
step: 1. Empty | A blank name is a field error. | focus: 0
step: 2. Text | The text shows next to the input. | focus: 1
step: 3. Net | The network is a different message. | focus: 2
:::

### 3.1 Next to the field

:::steps
title: Next to the field
subtitle: Like IRCTC and Next to the field
nodes: Empty | Text | Net
captions: name | near | other
pill: ok | focus
step: 1. Empty | A blank name is a field error. | focus: 0
step: 2. Text | The text shows next to the input. | focus: 1
step: 3. Net | The network is a different message. | focus: 2
:::

Field error is the idea to name first. A field error is about that input. Show text next to it. Do not rely on a red border alone. IRCTC can say Enter a passenger name under the box when submit returns empty. A screen reader needs the text, not only a colour. Tie the message to the input with a label and an error id when you build the real markup. When you speak, keep text separate from colour alone.

Retire this slip before it becomes a habit. The only signal is a red outline, and the message is a tooltip. Keyboard and screen-reader users may never see the tooltip. Put the sentence in the page, next to the field. An IRCTC name error should be readable without hovering. Field errors are visible text next to the input, not only a colour.

### 3.2 Double submit

:::steps
title: Double submit
subtitle: Like IRCTC and Double submit
nodes: First | Busy | Done
captions: start | off | on
pill: ok | focus
step: 1. First | The first click starts the request. | focus: 0
step: 2. Busy | The button is off while busy. | focus: 1
step: 3. Done | After ok or error the button opens. | focus: 2
:::

Give the picture a name before you touch the tools. The name is One booking. Disable submit while the request runs so a second click does not create a second ticket. An IRCTC pay click should send one booking, not two because the button stayed active. Enable the button again on ok and on error, or the user is stuck. busy is a status, like the data-fetching chapter. It is not a reason to clear the name. When you speak, keep busy separate from a second ticket.

Say the trap out loud so you can hear it. The button stays disabled after an error, so the user cannot retry. busy was set true and never cleared on the error branch. Clear busy in both the ok path and the error path. An IRCTC error should leave the name in the box and the button clickable. I disable submit only while the request runs, then I enable it again.

## 4. How to say it

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a passenger name shown in an input from state. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: How to say it
subtitle: Like IRCTC showing how to explain a controlled form in one paragraph
nodes: State | Change | Submit
captions: value | set | check
pill: ok | focus
step: 1. State | State holds the value. | focus: 0
step: 2. Change | onChange writes state. | focus: 1
step: 3. Submit | Submit trims and checks empty. | focus: 2
:::

### 4.1 Three parts

:::steps
title: Three parts
subtitle: Like IRCTC and Three parts
nodes: State | Change | Submit
captions: value | set | check
pill: ok | focus
step: 1. State | State holds the value. | focus: 0
step: 2. Change | onChange writes state. | focus: 1
step: 3. Submit | Submit trims and checks empty. | focus: 2
:::

One case you can retell is enough to show that you understand Three parts. State holds the name, onChange updates it, and submit trims and rejects empty after preventDefault. IRCTC's two samples are the change path and the submit path. Say controlled if React state is the source of truth. Mention the label and the text error if they ask about accessibility. When you speak, keep state separate from submit.

Write the wrong move down, then replace it. The answer only says we use a form tag. A form tag without controlled state and without preventDefault still reloads. Name the three parts. An IRCTC form tag alone does not keep Asha in React state. Controlled means state, onChange, and a submit that trims and prevents the reload.

### 4.2 The model

:::steps
title: The model
subtitle: Like IRCTC and The model
nodes: Node | JSX | App
captions: prints | prose | real
pill: ok | focus
step: 1. Node | Node prints the branches. | focus: 0
step: 2. JSX | JSX stays inline in the prose. | focus: 1
step: 3. App | A real app uses an input element. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The stand-in. The stand-in stores a string and trims a submit. It does not mount an input element. NameInput.js and NameSubmit.js are the IRCTC lesson, marked concept-model. The inline JSX value={name} is the real attribute pair. The file models the result. CI runs the prints, not a browser form. When you speak, keep the model separate from the input element.

In review, hunt for this pattern first. The sample strings are described as a private IRCTC validation rule. They are lesson labels: narrowed, empty, and ok. Say a form could work like this. Do not invent a company rule. IRCTC is the picture of a passenger name, not a quoted spec. The prints are lesson results for a controlled name field.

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

