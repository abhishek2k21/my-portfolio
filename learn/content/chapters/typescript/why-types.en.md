---
title: "Why Types"
slug: why-types
section: typescript
code: js
description: "Compile time and runtime are different moments. TypeScript checks first, and the browser later runs plain JavaScript."
tags: [typescript, compile-time, runtime, narrowing]
---

## Introduction

Compile time is the idea to name first. Compile time is the moment a checker reads the file and reports a mismatch, while the program is still stopped. A Swiggy cart can mark a text price before any delivery fee is added on a customer phone. Save the file and look at the editor first, because the terminal should still be empty. TypeScript adds those checks to JavaScript, and a build step then emits plain JavaScript for the browser. When you speak, keep the check separate from the run.

Retire this slip before it becomes a habit. People treat a red underline as if the browser had already crashed. Both events feel like failure, so the check and the run get merged into one story. Ask whether any code has run yet. An empty terminal means you are still in the check. A cart page can show an editor mark while the live site is still serving yesterday's bundle. Types are checked before the program runs, and the running file is plain JavaScript.

## 1. Two moments

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a cart price that should stay a number. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Two moments
subtitle: Like Swiggy showing how a check sits ahead of a run
nodes: File | Checker | Mark
captions: source | before run | editor
pill: ok | focus
step: 1. File | Types are written in the source file. | focus: 0
step: 2. Checker | The checker looks for a mismatch while the program is stopped. | focus: 1
step: 3. Mark | The editor shows a mark and the console stays empty. | focus: 2
:::

### 1.1 What compile time is

:::steps
title: What compile time is
subtitle: Like Swiggy and What compile time is
nodes: File | Checker | Mark
captions: source | before run | editor
pill: ok | focus
step: 1. File | Types are written in the source file. | focus: 0
step: 2. Checker | The checker looks for a mismatch while the program is stopped. | focus: 1
step: 3. Mark | The editor shows a mark and the console stays empty. | focus: 2
:::

The checker is the idea to name first. The checker is a program that reads annotations and compares them with the way each value is used. In a Swiggy cart file, a price parameter marked as a number cannot be passed a text coupon by accident. If the mark appears on save, you have seen compile time with your own eyes. Nothing has been added to a total yet, so a customer cannot see a wrong fee from this failure. When you speak, keep an annotation separate from a running total.

Retire this slip before it becomes a habit. A learner waits for a console message before they believe the type is wrong. JavaScript taught them that failures show up only after a run, so silence feels like success. Read the editor mark as the result. The absence of a print is expected at this stage. A cart total file can be rejected by the checker while the food app is still open and quiet. Compile time has a result even when the terminal prints nothing.

### 1.2 What runtime is

:::steps
title: What runtime is
subtitle: Like Swiggy and What runtime is
nodes: JavaScript | Run | Branch
captions: emitted | node | narrowed
pill: ok | focus
step: 1. JavaScript | Plain JavaScript remains after the build. | focus: 0
step: 2. Run | Node or the browser runs that file. | focus: 1
step: 3. Branch | A guard keeps one branch, and that branch is what gets printed. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Runtime. Runtime is the later moment when Node or the browser executes the JavaScript that the build emitted. A Swiggy total then appears on screen, and a bad value can throw or show the wrong rupees. A stack trace, a printed line, or a changed screen is evidence that runtime has started. The sample guard uses typeof, which is a runtime test, and it prints the branch that remains. When you speak, keep a thrown error separate from a type mark.

Say the trap out loud so you can hear it. People expect the checker to catch a price that arrives later from a text field. The checker saw the source, not the keystrokes a customer will type tomorrow. Narrow at the boundary. Read the field, test the type, then do the math. A coupon box on a cart returns text, so the fee math must reject it until it becomes a number. Values that enter from the outside need a runtime narrowing, because the checker never saw them.

This file is plain Node. The guard sends a number and a string down different branches. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js KindBranch.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function kind(value) {
  if (typeof value === "number") return "narrowed:number:" + value;
  if (typeof value === "string") return "narrowed:string:" + value;
  return "rejected";
}
console.log(kind(199));
console.log(kind("199"));
console.log(kind(null));
```

**Expected output**

```output
narrowed:number:199
narrowed:string:199
rejected
```

## 2. A text price

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a cart price that should stay a number. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: A text price
subtitle: Like Swiggy showing how text plus a number builds a wrong total
nodes: Text | Plus | Total
captions: 199 | concat | wrong
pill: ok | focus
step: 1. Text | The price arrives as text. | focus: 0
step: 2. Plus | JavaScript glues a number onto the text. | focus: 1
step: 3. Total | The total can become 19920 instead of 219. | focus: 2
:::

### 2.1 String plus number

:::steps
title: String plus number
subtitle: Like Swiggy and String plus number
nodes: Text | Plus | Total
captions: 199 | concat | wrong
pill: ok | focus
step: 1. Text | The price arrives as text. | focus: 0
step: 2. Plus | JavaScript glues a number onto the text. | focus: 1
step: 3. Total | The total can become 19920 instead of 219. | focus: 2
:::

One case you can retell is enough to show that you understand Concatenation. When one side of plus is text, JavaScript concatenates instead of doing arithmetic. A Swiggy fee of 20 glued onto the text 199 becomes the text 19920, which is not a payable total. Print the result and look at its length. A four-digit string from a three-digit price is a clue. The program did not crash. A wrong total can look calm, which is why the bug survives. When you speak, keep arithmetic separate from concatenation.

Write the wrong move down, then replace it. A learner writes price + fee and trusts the plus sign to mean addition. The same symbol does two jobs, and the text job wins as soon as one side is a string. Convert with an explicit number parse, or reject the text before the plus sign runs. A cart row that shows 19920 rupees came from a calm concatenation, not from a thrown error. Plus concatenates when either side is text, so I narrow both sides before I add.

### 2.2 Narrow before you add

:::steps
title: Narrow before you add
subtitle: Like Swiggy and Narrow before you add
nodes: Input | Test | Sum
captions: unknown | typeof | 219
pill: ok | focus
step: 1. Input | The price might be a number or text, and that is not known yet. | focus: 0
step: 2. Test | A typeof test picks a branch at runtime. | focus: 1
step: 3. Sum | Only the number branch turns 199 and 20 into 219. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Narrowing. Narrowing is a check that leaves one possible shape and throws away the others for the lines that follow. A Swiggy total function returns rejected for the text 199, and it returns 219 only after both inputs are numbers. Read the printed word narrowed. That word is the proof that the math sat inside the safe branch. The checker would refuse the bad call if the parameter type were number. The sample shows the same idea with a runtime test. When you speak, keep the rejected branch separate from the number branch.

In review, hunt for this pattern first. A guard that always returns true does not narrow anything. The branch structure looks safe, but both shapes still reach the plus sign. Test typeof against the string number, and keep the addition inside that block. A fee line that sits outside the if still concatenates, even when another line inside the if is careful. The safe math has to live inside the narrowed branch, not beside it.

This file is plain Node. Addition runs only after both values have been narrowed to numbers. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js PriceSum.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function total(price, fee) {
  if (typeof price !== "number" || typeof fee !== "number") return "rejected";
  return "narrowed:" + (price + fee);
}
console.log(total("199", 20));
console.log(total(199, 20));
```

**Expected output**

```output
rejected
narrowed:219
```

## 3. What still ships

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a cart price that should stay a number. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: What still ships
subtitle: Like Swiggy showing which file runs after types are erased
nodes: Annotation | Erase | Ship
captions: source | build | browser
pill: ok | focus
step: 1. Annotation | The annotation exists only in the source. | focus: 0
step: 2. Erase | The build removes the annotation and leaves JavaScript. | focus: 1
step: 3. Ship | The browser does not receive the name of the type. | focus: 2
:::

### 3.1 Types are erased

:::steps
title: Types are erased
subtitle: Like Swiggy and Types are erased
nodes: Annotation | Erase | Ship
captions: source | build | browser
pill: ok | focus
step: 1. Annotation | The annotation exists only in the source. | focus: 0
step: 2. Erase | The build removes the annotation and leaves JavaScript. | focus: 1
step: 3. Ship | The browser does not receive the name of the type. | focus: 2
:::

Erasure is the idea to name first. Erasure means the emitted JavaScript no longer contains the type annotations that the checker used. A Swiggy bundle in the browser is JavaScript, so a customer phone never executes the word number as a type. Open the emitted file and search for the annotation. A missing annotation is erasure, not a broken build. This is why a type error cannot appear later as a special browser message with the type's name. When you speak, keep the source separate from the bundle.

Retire this slip before it becomes a habit. A learner tries to read a type with typeof at runtime and expects the annotation to answer. typeof reports the JavaScript value's tag, which is a different fact from the erased annotation. Use the checker for the annotation, and use typeof only for the value that really exists at runtime. A price of 199 has typeof number at runtime even if the source annotation was wider and then erased. Annotations are for the checker. Runtime tests see values, because the annotations have been erased.

### 3.2 any is an escape hatch

:::steps
title: any is an escape hatch
subtitle: Like Swiggy and any is an escape hatch
nodes: any | unknown | Choice
captions: off | on | habit
pill: ok | focus
step: 1. any | any turns the check off for that value. | focus: 0
step: 2. unknown | unknown demands a check before the value is used. | focus: 1
step: 3. Choice | The everyday choice is unknown when the shape is not known yet. | focus: 2
:::

Give the picture a name before you touch the tools. The name is any. any tells the checker to stop comparing that value, so a later misuse is allowed through. A Swiggy price typed as any can be added to a fee as text, and the editor stays quiet. Search the file for the word any. Each hit is a place where the checker was asked to look away. unknown is the stricter neighbour. You may hold the value, and you must narrow it before you read a field or add it. When you speak, keep any separate from unknown.

Say the trap out loud so you can hear it. A file full of any still feels typed because the filename ends in ts. The tool is present, but the escape hatch is open on the lines that matter. Replace any with unknown at boundaries, then narrow, and leave any only for a documented bridge. A cart payload from JSON is a strong place for unknown, because the network can send almost anything. any disables the check. unknown keeps the value and forces a narrowing before use.

## 4. How to say it

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a cart price that should stay a number. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: How to say it
subtitle: Like Swiggy showing how to name the two moments in an interview
nodes: Check | Erase | Run
captions: first | middle | last
pill: ok | focus
step: 1. Check | Name the check first. | focus: 0
step: 2. Erase | In the middle, say that types are erased. | focus: 1
step: 3. Run | At the end, say that JavaScript runs. | focus: 2
:::

### 4.1 One sentence

:::steps
title: One sentence
subtitle: Like Swiggy and One sentence
nodes: Check | Erase | Run
captions: first | middle | last
pill: ok | focus
step: 1. Check | Name the check first. | focus: 0
step: 2. Erase | In the middle, say that types are erased. | focus: 1
step: 3. Run | At the end, say that JavaScript runs. | focus: 2
:::

One case you can retell is enough to show that you understand The sentence. A useful interview sentence names the check, the erasure, and the run, in that order. You can say that a Swiggy price is checked in the editor, erased in the bundle, and added only after a runtime guard. Say the sentence once without looking. If you skip erasure, the story is still half missing. You do not need a private metric or a company diagram. The order of the three words is the answer. When you speak, keep check separate from run.

Write the wrong move down, then replace it. A long speech about every TypeScript flag hides the three-step story. The interviewer asked where the failure lives, and a flag list answers a different question. Give the three-step sentence first. Offer a flag name only if they ask what strict mode changes. A cart bug story stays clear when you say check, erase, then run, and stop. Checked first, erased in the bundle, and run later as JavaScript.

### 4.2 The wrong picture

:::steps
title: The wrong picture
subtitle: Like Swiggy and The wrong picture
nodes: Picture | Split | Habit
captions: one clock | two clocks | boundary
pill: ok | focus
step: 1. Picture | The wrong picture has only one clock. | focus: 0
step: 2. Split | The right picture keeps the check and the run apart. | focus: 1
step: 3. Habit | Keep the habit of a guard on every value that arrives from outside. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The wrong picture. The wrong picture says that a type error and a thrown exception are the same event at the same time. A Swiggy interview answer that blames the browser for an editor underline is using that wrong picture. If your sentence has only one verb, run, you probably skipped the checker. Draw two boxes on paper, label them check and run, and put erasure on the arrow between them. When you speak, keep one clock separate from two clocks.

In review, hunt for this pattern first. Strict mode is described as a magic switch that finds every bug, including bad server data. Strict mode changes the checker. It does not watch the network after the page has shipped. Say that strict mode catches more mismatches in the source, and boundary guards catch outside values. A cart still needs a runtime test for a typed coupon even when the project uses strict settings. Strict mode strengthens the check. It does not replace a runtime guard at the boundary.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Types are checked before the program runs. | This line gives the order of the check and the run.
line: The running file is plain JavaScript. | Annotations are gone from the bundle. That is erasure.
line: A red underline is not a stack trace. | An editor mark is not a console failure.
line: I narrow a string before I add it. | Text has to be narrowed before it is added.
line: any turns the check off for that value. | any tells the checker to step away from that value.
line: unknown forces a check before use. | unknown demands a check before the value is used.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Two moments.** The checker is the idea to name first. The checker is a program that reads annotations and compares them with the way each value is used. In a Swiggy cart file, a price parameter marked as a number cannot be passed a text coupon by accident. If the mark appears on save, you have seen compile time with your own eyes. Nothing has been added to a total yet, so a customer cannot see a wrong fee from this failure. When you speak, keep an annotation separate from a running total.
- **2. A text price.** One case you can retell is enough to show that you understand Concatenation. When one side of plus is text, JavaScript concatenates instead of doing arithmetic. A Swiggy fee of 20 glued onto the text 199 becomes the text 19920, which is not a payable total. Print the result and look at its length. A four-digit string from a three-digit price is a clue. The program did not crash. A wrong total can look calm, which is why the bug survives. When you speak, keep arithmetic separate from concatenation.
- **3. What still ships.** Erasure is the idea to name first. Erasure means the emitted JavaScript no longer contains the type annotations that the checker used. A Swiggy bundle in the browser is JavaScript, so a customer phone never executes the word number as a type. Open the emitted file and search for the annotation. A missing annotation is erasure, not a broken build. This is why a type error cannot appear later as a special browser message with the type's name. When you speak, keep the source separate from the bundle.
- **4. How to say it.** One case you can retell is enough to show that you understand The sentence. A useful interview sentence names the check, the erasure, and the run, in that order. You can say that a Swiggy price is checked in the editor, erased in the bundle, and added only after a runtime guard. Say the sentence once without looking. If you skip erasure, the story is still half missing. You do not need a private metric or a company diagram. The order of the three words is the answer. When you speak, keep check separate from run.

## Practice Questions

1. What does compile time mean?

:::answer
**Answer:** Compile time is the moment a checker reads the file and the program has not run.

1. See whether the terminal is still empty.
2. Treat the editor mark as the result of the check.
3. Do not call this mark a stack trace, because that comes later.

**Edges:** A value from the network does not exist at this moment.
:::

2. When does runtime start?

:::answer
**Answer:** Runtime starts when Node or the browser actually executes the emitted JavaScript.

1. Look at the file after the build, where the types are gone.
2. A print or a stack trace is evidence that the run has started.
3. Treat typeof as a runtime test, not as an annotation.

**Edges:** A thrown exception is runtime, not compile time.
:::

3. What does adding the text 199 and the number 20 do?

:::answer
**Answer:** JavaScript does not make 219. It can build the text 19920 instead.

1. Plus concatenates when one side is text.
2. Look at the length of the result, because that is a clue.
3. Do not wait for a crash, because a wrong total can stay calm.

**Edges:** When both sides are numbers, the result is 219.
:::

4. What does narrowing mean?

:::answer
**Answer:** Narrowing is a check that leaves one shape for the lines that follow.

1. Pick a branch with typeof, which happens at runtime.
2. Keep the math inside that same branch.
3. Treat the word narrowed in the print as the proof.

**Edges:** A guard that always returns true does not narrow anything.
:::

5. What does erasure mean?

:::answer
**Answer:** Erasure means the emitted JavaScript no longer contains the type annotations at all.

1. See the annotation in the source. It is for the checker.
2. Search the bundle for that annotation. It will be missing.
3. Do not try to recover the annotation with typeof.

**Edges:** The browser does not execute the name of the type.
:::

6. What is the difference between any and unknown?

:::answer
**Answer:** any turns the check off, and unknown demands a narrowing before use.

1. Search for any. The checker looked away at each hit.
2. Keep unknown at a JSON boundary, because that is safer.
3. Apply typeof before use, and only then do the math.

**Edges:** A ts filename does not help if any has turned the check off.
:::

## Assignment

Write one small file yourself today and run it. Write a function that rejects a text price and prints a fee added only to a numeric price. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Swiggy. It is your practice, so do not invent a private number.

## Q&A

:::qa
What is the difference between compile time and runtime?
---
The direct answer is this. Compile time is the check, and runtime is the later moment when JavaScript actually runs. A type mark can exist while the terminal is still empty, so the two failures are not the same event. A small Swiggy scene makes the point concrete. A text price is marked in the editor before any customer sees a wrong fee on the cart. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A thrown exception is a runtime event, even when the checker had already accepted the source. It matters because a later review gets stuck on this part. The checker cannot see a value that arrives only after a network call or a keystroke. If that part is missing, the happy path still sounds fine and the review fails later. When the price comes from a text field, narrow it at that boundary before you add a fee.
:::

:::qa
Does the browser run TypeScript?
---
The direct answer is this. The browser runs the JavaScript that a build emits, not the annotations in the source. Annotations are erased, so the phone never executes the word number as a type. A small Swiggy scene makes the point concrete. A cart bundle can add two numbers only because the emitted code still has the values, not the types. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A runtime typeof test is still needed for text that a customer types after the page loads. It matters because a later review gets stuck on this part. Erasure removes the checker's knowledge, and fresh input was never in the source. If that part is missing, the happy path still sounds fine and the review fails later. When you debug a live cart, search the bundle for values and guards, not for type names.
:::

:::qa
Why is plus with a string and a number so dangerous?
---
The direct answer is this. Plus concatenates when either side is text, so 199 and 20 can become the text 19920. The program does not throw, and a calm wrong total is easy to miss in review. A small Swiggy scene makes the point concrete. A delivery fee glued onto a text price shows a huge rupee figure that nobody ordered. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A guard that sits beside the plus, instead of around it, still lets the text through. It matters because a later review gets stuck on this part. Only the lines inside the narrowed branch are protected by the test. If that part is missing, the happy path still sounds fine and the review fails later. When a field might be text, reject it or parse it before the plus sign runs.
:::

:::qa
Why do people avoid any?
---
The direct answer is this. any asks the checker to look away, so a misuse of that value is allowed. The file can still end in ts and feel typed while the important lines are unchecked. A small Swiggy scene makes the point concrete. A price marked any can concatenate with a fee and the editor will stay quiet. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. unknown is not the same escape. It holds the value and demands a narrowing before use. It matters because a later review gets stuck on this part. A JSON payload can contain almost anything, so the boundary should not be any. If that part is missing, the happy path still sounds fine and the review fails later. When you must cross from untyped JavaScript, document the bridge and keep it small.
:::

:::qa
What does strict mode catch, and what does it leave alone?
---
The direct answer is this. Strict mode makes the checker reject more mismatches in the source you wrote. It does not watch keystrokes or network payloads after the bundle has shipped. A small Swiggy scene makes the point concrete. A cart project can be strict and still need a guard on a coupon box that returns text. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Calling strict mode a finder of every bug, including bad server data, is the wrong picture. It matters because a later review gets stuck on this part. The checker and the runtime see different facts, and strict mode only strengthens the first one. If that part is missing, the happy path still sounds fine and the review fails later. When a value crosses a boundary, add a runtime narrowing even if strict mode is on.
:::

:::qa
How would you explain types in one interview line?
---
The direct answer is this. Types are checked first, erased from the bundle, and the browser later runs plain JavaScript. That order answers where a failure lives without a tour of every compiler flag. A small Swiggy scene makes the point concrete. A cart price is marked in the editor, missing from the bundle, and added only after a guard. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A speech that only says run misses the checker, and a speech that only says check misses fresh input. It matters because a later review gets stuck on this part. Outside values still need a runtime test, because erasure removed the annotations. If that part is missing, the happy path still sounds fine and the review fails later. When they ask for a case, walk text 199 plus a fee of 20, and show 19920 against 219.
:::

