---
title: "Performance and INP"
slug: performance-and-inp
section: browser-a11y
code: js
description: "INP, Interaction to Next Paint, is the time from a tap to the paint that shows the result. Public guidance calls 200 milliseconds or less good, up to 500 needs-work, and above that poor. The delay can be input, the handler, or paint. Lesson numbers are not an app score."
tags: [inp, main-thread, input, paint]
---

## Introduction

INP is the idea to name first. INP, Interaction to Next Paint, is the time from a tap or a key until the next paint that shows the result. Public guidance calls 200 milliseconds or less good. A PhonePe pay tap in this lesson prints good for 180 and for 200, and poor for 600. The delay can be a long task before the handler, work inside the handler, or the paint after it. These milliseconds are lesson inputs, not a measured company score. Show a small pressed state quickly. Move heavy sorting off the tap. Do not blame the network when the main thread is busy. When you speak, keep input delay separate from paint.

Retire this slip before it becomes a habit. The pay handler sorts a huge list before it paints a pressed state, and the tap feels dead. The handler delay sat in front of the paint. Paint the pressed state first. Do the heavy work after, in small pieces. PhonePe should show the tap immediately, even if the receipt takes longer. I paint feedback first. Heavy work does not sit inside the tap.

## 1. The band

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a pay tap split into input delay, the handler, and paint. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: The band
subtitle: Like PhonePe showing how lesson inputs become good or poor
nodes: Good | Mid | Poor
captions: 200 | 500 | 600
pill: ok | focus
step: 1. Good | Up to 200 is good. | focus: 0
step: 2. Mid | Up to 500 is needs-work. | focus: 1
step: 3. Poor | 600 is poor. | focus: 2
:::

### 1.1 The edge

:::steps
title: The edge
subtitle: Like PhonePe and The edge
nodes: Good | Mid | Poor
captions: 200 | 500 | 600
pill: ok | focus
step: 1. Good | Up to 200 is good. | focus: 0
step: 2. Mid | Up to 500 is needs-work. | focus: 1
step: 3. Poor | 600 is poor. | focus: 2
:::

The bands is the idea to name first. Public guidance: 200 milliseconds or less is good, above that and up to 500 needs work, and above 500 is poor. The lesson prints good, good, and poor for 180, 200, and 600. 200 itself is still good in this check because the test is less than or equal. Say the source is public guidance. Do not attach the sample to a company dashboard. When you speak, keep good separate from poor.

Retire this slip before it becomes a habit. The answer says PhonePe's INP is 180 milliseconds. 180 is only an input that falls in the good band. Say the public bands, and say you would measure a real trace. A PhonePe explanation can use the bands without quoting their score. 200 milliseconds or less is the public good band. I do not invent an app score.

This file is plain Node. 180 and 200 are lesson inputs and they are good. 600 is poor. This is not a measured INP for any app. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js InpBand.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function inp(ms) {
  if (ms < 0) return "rejected";
  if (ms <= 200) return "good";
  if (ms <= 500) return "needs-work";
  return "poor";
}
console.log(inp(180));
console.log(inp(200));
console.log(inp(600));
```

**Expected output**

```output
good
good
poor
```

### 1.2 Feedback

:::steps
title: Feedback
subtitle: Like PhonePe and Feedback
nodes: Press | Work | Receipt
captions: now | later | after
pill: ok | focus
step: 1. Press | The pressed state shows immediately. | focus: 0
step: 2. Work | Heavy work happens later. | focus: 1
step: 3. Receipt | The receipt can arrive after that feedback. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Early feedback. The next paint does not have to be the finished receipt. A pressed or pending state counts as the interaction's response. PhonePe can paint Pay as pending before the server answers. Pending must disable a second tap so the user does not pay twice. The server wait is not INP if the pending paint already happened. When you speak, keep pending paint separate from the receipt.

Say the trap out loud so you can hear it. The button stays still until the server returns, so the tap feels ignored. The next paint waited on the network. Paint pending on the tap, then update when the server replies. PhonePe Pay should change on the tap, not only when the receipt arrives. I paint a response on the tap. The receipt can follow.

## 2. Three delays

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a pay tap split into input delay, the handler, and paint. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Three delays
subtitle: Like PhonePe showing how input, the handler, and paint differ
nodes: Input | Handler | Other
captions: task | work | no
pill: ok | focus
step: 1. Input | A long task is input delay. | focus: 0
step: 2. Handler | The handler has its own delay. | focus: 1
step: 3. Other | layout is rejected in this list. | focus: 2
:::

### 2.1 Causes

:::steps
title: Causes
subtitle: Like PhonePe and Causes
nodes: Input | Handler | Other
captions: task | work | no
pill: ok | focus
step: 1. Input | A long task is input delay. | focus: 0
step: 2. Handler | The handler has its own delay. | focus: 1
step: 3. Other | layout is rejected in this list. | focus: 2
:::

One case you can retell is enough to show that you understand Three parts. Input delay is a busy main thread before your code runs. Handler delay is your click function. Presentation delay is the paint after that. PhonePe prints delay:input, delay:handler, and rejected for layout. Layout can be part of the handler if you read box sizes inside the click. It is not a fourth mystery. Name which part you would trace. When you speak, keep input delay separate from handler delay.

Write the wrong move down, then replace it. A long filter loop runs on the main thread, so the pay tap cannot even start. That is input delay from a long task. Break the loop into small slices so the tap can run. PhonePe should not freeze Pay behind a list filter. A long task is input delay. I slice that work.

This file is plain Node. A long task is input delay. A handler is its own delay. layout is not in this list, so it is rejected. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js InpCause.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function cause(kind) {
  if (kind === "long-task") return "delay:input";
  if (kind === "handler") return "delay:handler";
  if (kind === "paint") return "delay:paint";
  return "rejected";
}
console.log(cause("long-task"));
console.log(cause("handler"));
console.log(cause("layout"));
```

**Expected output**

```output
delay:input
delay:handler
rejected
```

### 2.2 The handler

:::steps
title: The handler
subtitle: Like PhonePe and The handler
nodes: First | Later | Read
captions: paint | sort | avoid
pill: ok | focus
step: 1. First | Make a small UI change first. | focus: 0
step: 2. Later | Run the sort later. | focus: 1
step: 3. Read | Do not read layout inside the click. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The handler. Keep the click function short. Paint feedback, then schedule heavy work. Do not read layout in the same turn. PhonePe can mark the button pending and sort history after the paint. A handler that builds a thousand rows before returning will be delay:handler. Yield between chunks so input can get in. When you speak, keep a short handler separate from a sort.

In review, hunt for this pattern first. The click computes a full statement before it changes the button label. The next paint waited on all of that handler work. Update the button first, then compute the heavy statement. PhonePe Pay should not wait on a full statement build before feedback. The handler paints feedback first and does the heavy work after that paint.

## 3. Paint

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a pay tap split into input delay, the handler, and paint. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Paint
subtitle: Like PhonePe showing how the screen is still late after the handler
nodes: After | Small | Whole
captions: handler | part | slow
pill: ok | focus
step: 1. After | Paint comes after the handler. | focus: 0
step: 2. Small | A small part paints quickly. | focus: 1
step: 3. Whole | A style change on the whole page is slow. | focus: 2
:::

### 3.1 Presentation

:::steps
title: Presentation
subtitle: Like PhonePe and Presentation
nodes: After | Small | Whole
captions: handler | part | slow
pill: ok | focus
step: 1. After | Paint comes after the handler. | focus: 0
step: 2. Small | A small part paints quickly. | focus: 1
step: 3. Whole | A style change on the whole page is slow. | focus: 2
:::

Presentation delay is the idea to name first. Presentation delay is the wait from the end of the handler to the paint. A huge style change makes that wait long. PhonePe can change the button colour without restyling the whole wallet page. delay:paint is that part. It is not the network. Prefer a small update the browser can paint fast. When you speak, keep a small paint separate from a full restyle.

Retire this slip before it becomes a habit. The tap toggles a class on the document and every history card restyles. Presentation work covered the whole page instead of one control. Change the button colour, not the document element. PhonePe should not restyle every history row for one pay tap. I keep the response paint small.

### 3.2 A trace

:::steps
title: A trace
subtitle: Like PhonePe and A trace
nodes: Part | Measure | Guess
captions: name | trace | no
pill: ok | focus
step: 1. Part | Name the part first. | focus: 0
step: 2. Measure | A real number comes from a trace. | focus: 1
step: 3. Guess | A guess is not a company score. | focus: 2
:::

Give the picture a name before you touch the tools. The name is A trace. A trace shows input delay, handler time, and paint. The bands are public. The app's number is whatever the trace says, not a guess. For a PhonePe tap I would trace the three parts and compare them with the public bands. A slow phone matters more than a fast laptop for this check. If the thread is busy, do not start by blaming the network. When you speak, keep a trace separate from a guess.

Say the trap out loud so you can hear it. The answer says the pay button is poor because 600 was in the sample. 600 was a lesson input to show the poor band. Say you would measure, and say which delay you would cut. A PhonePe answer is stronger as pending paint plus sliced work. I use the public bands and a trace. I do not invent the app's INP.

## 4. How to say it

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a pay tap split into input delay, the handler, and paint. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: How to say it
subtitle: Like PhonePe showing how to say inp as three delays
nodes: Name | Band | Split
captions: inp | public | three
pill: ok | focus
step: 1. Name | Say INP as tap to paint. | focus: 0
step: 2. Band | 200ms is the public good band. | focus: 1
step: 3. Split | Split the delay into three parts. | focus: 2
:::

### 4.1 Three points

:::steps
title: Three points
subtitle: Like PhonePe and Three points
nodes: Name | Band | Split
captions: inp | public | three
pill: ok | focus
step: 1. Name | Say INP as tap to paint. | focus: 0
step: 2. Band | 200ms is the public good band. | focus: 1
step: 3. Split | Split the delay into three parts. | focus: 2
:::

One case you can retell is enough to show that you understand Three points. Define INP, cite the public good band, and name input, handler, and paint. PhonePe's two files show the bands and the delay labels. Add early pending paint if they ask what the user should see. Stop before you quote a company millisecond. When you speak, keep the band separate from an app score.

Write the wrong move down, then replace it. The answer says we will optimise INP and never says which delay. The three parts are the design. Pick input, handler, or paint and say the fix. A PhonePe tap answer should say pending paint and sliced work. INP is tap to next paint. I name which delay I would cut.

### 4.2 The model

:::steps
title: The model
subtitle: Like PhonePe and The model
nodes: Labels | Trace | Comment
captions: band | real | node
pill: ok | focus
step: 1. Labels | The model prints the band and the cause. | focus: 0
step: 2. Trace | A real trace is separate work. | focus: 1
step: 3. Comment | The comment says plain Node. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The model. The files classify a lesson millisecond and a delay kind. They do not record a phone. InpBand.js and InpCause.js are the PhonePe lesson. good for 180 means the input is inside the public band. In a real check you would trace a slow phone and compare with 200 milliseconds. When you speak, keep the label separate from a trace.

In review, hunt for this pattern first. poor is described as PhonePe's live status. It is the label for a lesson input of 600. Say the bands are public and the inputs are a lesson. PhonePe is the picture of a pay tap that should paint feedback fast. The prints are lesson labels for INP bands, not a live score.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: INP is the time from a tap or a key to the paint that shows the result. | 200 milliseconds or less is the public good band.
line: A long task on the main thread is input delay. | The loop should be cut into pieces.
line: The handler should paint feedback before heavy work. | Layout is not read inside the click.
line: Presentation delay is the paint after the handler. | A style change on the whole page is expensive.
line: Pending paint is the response. The receipt can arrive later. | A second tap should be off while pending.
line: I compare a trace with the public bands. I do not invent an app score. | 600 is only a lesson input.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The band.** The bands is the idea to name first. Public guidance: 200 milliseconds or less is good, above that and up to 500 needs work, and above 500 is poor. The lesson prints good, good, and poor for 180, 200, and 600. 200 itself is still good in this check because the test is less than or equal. Say the source is public guidance. Do not attach the sample to a company dashboard. When you speak, keep good separate from poor.
- **2. Three delays.** One case you can retell is enough to show that you understand Three parts. Input delay is a busy main thread before your code runs. Handler delay is your click function. Presentation delay is the paint after that. PhonePe prints delay:input, delay:handler, and rejected for layout. Layout can be part of the handler if you read box sizes inside the click. It is not a fourth mystery. Name which part you would trace. When you speak, keep input delay separate from handler delay.
- **3. Paint.** Presentation delay is the idea to name first. Presentation delay is the wait from the end of the handler to the paint. A huge style change makes that wait long. PhonePe can change the button colour without restyling the whole wallet page. delay:paint is that part. It is not the network. Prefer a small update the browser can paint fast. When you speak, keep a small paint separate from a full restyle.
- **4. How to say it.** One case you can retell is enough to show that you understand Three points. Define INP, cite the public good band, and name input, handler, and paint. PhonePe's two files show the bands and the delay labels. Add early pending paint if they ask what the user should see. Stop before you quote a company millisecond. When you speak, keep the band separate from an app score.

## Practice Questions

1. What does INP measure?

:::answer
**Answer:** INP, Interaction to Next Paint, is the time from a tap or a key to the paint that shows the result. Public guidance calls 200 milliseconds or less good.

1. 180 is good.
2. 200 is also good.
3. 600 is poor.

**Edges:** These numbers are lesson inputs, not an app's score.
:::

2. What is input delay?

:::answer
**Answer:** Input delay is the time until a long task on the main thread finishes. A long task is delay:input.

1. long-task is delay:input.
2. The handler runs after that.
3. Small pieces of work open the thread in between.

**Edges:** One long loop makes the button feel deaf.
:::

3. What is handler delay?

:::answer
**Answer:** Handler delay is the work inside the click function, such as sorting a large list immediately. That is delay:handler.

1. handler is delay:handler.
2. Update the screen first.
3. Run heavy work later.

**Edges:** Reading layout inside the handler holds paint even longer.
:::

4. What is presentation delay?

:::answer
**Answer:** Presentation delay is the time to paint after the handler has finished. Style or an image can hold that paint. That is delay:paint.

1. paint is delay:paint.
2. A large style change makes paint heavy.
3. Show a small piece of feedback first.

**Edges:** Changing a class on the whole page makes one click expensive.
:::

5. What do 200 and 500 mean?

:::answer
**Answer:** Public guidance calls good 200 milliseconds or less. Up to 500 is needs-work. Above that is poor. This is not a company number.

1. 200 is the edge of good.
2. Poor starts after 500 in this sample.
3. 600 prints poor.

**Edges:** Do not call a sample input PhonePe's INP.
:::

6. How do you break down a slow tap?

:::answer
**Answer:** Look at input delay, then the handler, then paint. Do not force a rejected kind into this list. Show feedback early.

1. A long task blocks input.
2. The handler blocks on its own work.
3. Paint is the last part.

**Edges:** Blaming only the network can be wrong when the thread is busy.
:::

## Assignment

Write one small file yourself today and run it. Print the INP labels for 180, 200, and 600 milliseconds. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from PhonePe. It is your practice, so do not invent a private number.

## Q&A

:::qa
What does the user wait for after a click?
---
The direct answer is this. INP, Interaction to Next Paint, is the time from a tap or a key to the paint that shows the result. Public guidance calls 200 milliseconds or less good. 180 is good. A small PhonePe scene makes the point concrete. 200 is also good. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. These numbers are lesson inputs, not an app's score. It matters because a later review gets stuck on this part. 600 is poor. If that part is missing, the happy path still sounds fine and the review fails later. When a button feels slow, find which part of INP it is.
:::

:::qa
Why does the click handler not start?
---
The direct answer is this. Input delay is the time until a long task on the main thread finishes. A long task is delay:input. long-task is delay:input. A small PhonePe scene makes the point concrete. The handler runs after that. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. One long loop makes the button feel deaf. It matters because a later review gets stuck on this part. Small pieces of work open the thread in between. If that part is missing, the happy path still sounds fine and the review fails later. When you filter a list, split the work into pieces.
:::

:::qa
What inside the click can be expensive?
---
The direct answer is this. Handler delay is the work inside the click function, such as sorting a large list immediately. That is delay:handler. handler is delay:handler. A small PhonePe scene makes the point concrete. Update the screen first. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Reading layout inside the handler holds paint even longer. It matters because a later review gets stuck on this part. Run heavy work later. If that part is missing, the happy path still sounds fine and the review fails later. When there is a click, show the visual change first.
:::

:::qa
Why is the screen still late after the handler?
---
The direct answer is this. Presentation delay is the time to paint after the handler has finished. Style or an image can hold that paint. That is delay:paint. paint is delay:paint. A small PhonePe scene makes the point concrete. A large style change makes paint heavy. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Changing a class on the whole page makes one click expensive. It matters because a later review gets stuck on this part. Show a small piece of feedback first. If that part is missing, the happy path still sounds fine and the review fails later. When there is feedback, paint a small part first.
:::

:::qa
Where is the needs-work band?
---
The direct answer is this. Public guidance calls good 200 milliseconds or less. Up to 500 is needs-work. Above that is poor. This is not a company number. 200 is the edge of good. A small PhonePe scene makes the point concrete. Poor starts after 500 in this sample. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not call a sample input PhonePe's INP. It matters because a later review gets stuck on this part. 600 prints poor. If that part is missing, the happy path still sounds fine and the review fails later. When you state a band, say it is public guidance.
:::

:::qa
Which of the three delays do you look at first?
---
The direct answer is this. Look at input delay, then the handler, then paint. Do not force a rejected kind into this list. Show feedback early. A long task blocks input. A small PhonePe scene makes the point concrete. The handler blocks on its own work. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Blaming only the network can be wrong when the thread is busy. It matters because a later review gets stuck on this part. Paint is the last part. If that part is missing, the happy path still sounds fine and the review fails later. When a tap is slow, name the three parts separately.
:::

