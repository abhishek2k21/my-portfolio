---
title: Promises
slug: promises
section: javascript
code: js
description: "A promise: an object for a later value or a failure. then and catch."
tags: [javascript, promise, then, catch]
---

## Introduction

A promise is an object that represents a later success value or a failure reason. It starts pending, then becomes fulfilled or rejected. Promise.resolve("paid") gives a promise that is already fulfilled. then attaches a callback to that value. The callback runs after the current synchronous lines finish, not in the middle of them. That is why the sample prints placed first, then paid. This is not a timer delay.

Promise.reject(new Error("declined")) is a rejected promise. catch takes that reason. Without catch, the rejection can stay unhandled. The sample prints the message declined. Both then and catch return a new promise. The next chapter will read the same promise value with await. For now, the callback style. Both files are deterministic in Node.

## 1. The state

:::company
name: Paytm
url: https://paytm.com
hi: Paytm jaisa payment baad mein paid ya declined ho sakta hai. Yeh Paytm ka private payment state nahi hai, sirf seekhne ka example hai.
en: A payment like Paytm can later be paid or declined. This is a teaching example, not a private payment state from Paytm.
:::

:::steps
title: The state
subtitle: Like Paytm showing a payment
nodes: pending | fulfilled | rejected
captions: waiting | value | reason
pill: ok | focus
step: 1. pending | The value has not arrived yet. | focus: 0
step: 2. fulfilled | The success value is locked. | focus: 1
step: 3. rejected | The failure reason is locked. | focus: 2
:::

### 1.1 Three states

:::steps
title: Three states
subtitle: Like Paytm and Three states
nodes: pending | fulfilled | rejected
captions: waiting | value | reason
pill: ok | focus
step: 1. pending | The value has not arrived yet. | focus: 0
step: 2. fulfilled | The success value is locked. | focus: 1
step: 3. rejected | The failure reason is locked. | focus: 2
:::

A promise settles once. After fulfilled it does not reject, and after rejected it does not fulfill. Promise.resolve is fulfilled immediately, and then still does not run now. It runs after the synchronous part of the current function. In the sample, console.log("placed") is after the then registration, and it still prints first. The output is placed, then paid. If you think a resolved callback jumps into the middle at once, the sample shows the opposite.

A pending promise appears when you write new Promise((resolve, reject) => { ... }) and do not call resolve yet. The files in this course do not wait, because the output should not sit on a timer. Already settled promises make the order clear. A real network comes later. The then rule stays the same: the callback runs after the current lines. The sample does no network. The string paid is enough.

The promise is already fulfilled. The then callback runs after the current lines, so placed prints first and paid prints after.

```js Then.js run
// then runs after the synchronous log because the promise is already resolved
const ready = Promise.resolve("paid");
ready.then((value) => {
  console.log(value);
});
console.log("placed");
```

**Expected output**

```output
placed
paid
```

### 1.2 The value once

:::steps
title: The value once
subtitle: Like Paytm and The value once
nodes: resolve | then | again
captions: lock | read | same
pill: ok | focus
step: 1. resolve | resolve locks the value. | focus: 0
step: 2. then | then reads that value. | focus: 1
step: 3. again | A second then reads the same value. | focus: 2
:::

If you call resolve twice, the second call is ignored. The first value stays. You can attach then as many times as you want. Each gets the same value, each time after the current lines. The sample keeps one then. You can attach two and see paid twice, and placed once, because placed is synchronous. The order is: all synchronous lines, then the callbacks in the order you attached then. That is stable. A timer is not required.

Promise.resolve(promise) adopts that promise, and it does not wrap again when the value is already a promise. Promise.resolve(5) turns a number into a fulfilled promise. then always gives one argument, the value, not an error, on fulfillment. The error goes to catch. The sample success path prints only the value. A number and a string are both valid values. undefined is also a valid fulfillment. Do not fear an empty then. Look at what the value is.

## 2. then and catch

:::company
name: Paytm
url: https://paytm.com
hi: Paytm jaisa payment baad mein paid ya declined ho sakta hai. Yeh Paytm ka private payment state nahi hai, sirf seekhne ka example hai.
en: A payment like Paytm can later be paid or declined. This is a teaching example, not a private payment state from Paytm.
:::

:::steps
title: then and catch
subtitle: Like Paytm showing a declined payment
nodes: callback | return | next
captions: runs later | value | chain
pill: ok | focus
step: 1. Callback | The callback runs later. | focus: 0
step: 2. Return | The callback's return is the next then value. | focus: 1
step: 3. Next | The chain runs the second after the first. | focus: 2
:::

### 2.1 then returns a new promise

:::steps
title: then returns a new promise
subtitle: Like Paytm and then returns a new promise
nodes: callback | return | next
captions: runs later | value | chain
pill: ok | focus
step: 1. Callback | The callback runs later. | focus: 0
step: 2. Return | The callback's return is the next then value. | focus: 1
step: 3. Next | The chain runs the second after the first. | focus: 2
:::

ready.then((value) => value + " ok") gives a new promise whose value will be "paid ok". The first promise stays on paid. then does not mutate it. That is why you can chain without losing the old value. If the callback returns a promise, the next then waits for that one to settle. The sample does not chain that far. One then and one sync log are enough to show the order. In the assignment you can chain and print paid ok, and placed is still first.

A throw inside the callback rejects the next promise. Attach catch after that. throw new Error("bad") and Promise.reject are both rejections in the chain. The sample shows reject in a separate file. One file has then, the other has catch, so the outputs do not mix. If you put both in one file the order is still deterministic, and two files are clearer to read. Success order first, then the failure message.

### 2.2 catch

:::steps
title: catch
subtitle: Like Paytm and catch
nodes: reject | catch | message
captions: reason | handler | declined
pill: ok | focus
step: 1. reject | reject locks the reason. | focus: 0
step: 2. catch | catch takes that reason. | focus: 1
step: 3. message | error.message is declined. | focus: 2
:::

Promise.reject(new Error("declined")) uses an Error object as the reason. catch((error) => console.log(error.message)) prints only the message, not a full stack. The output is declined. An Error object is better than a string, because it has a message and a name. The sample uses new Error. Without catch, Node can warn about an unhandled rejection. Always take the reason in catch or in a try around a later await. The sample takes it, so there is no warn.

If you attach then after catch, it runs when catch did not throw. catch can recover: return "retry". Then the next then sees "retry". The sample does not recover. It shows the message and stops. finally runs when the promise settles, success or failure. Keep it for cleanup, not for changing the value. A return inside finally can replace the value, so do not return a value from finally. The sample does not use finally.

reject builds an error. catch prints its message. declined is the only line.

```js Catch.js run
// catch receives the rejection reason
Promise.reject(new Error("declined")).catch((error) => {
  console.log(error.message);
});
```

**Expected output**

```output
declined
```

## 3. Mistakes

:::company
name: Paytm
url: https://paytm.com
hi: Paytm jaisa payment baad mein paid ya declined ho sakta hai. Yeh Paytm ka private payment state nahi hai, sirf seekhne ka example hai.
en: A payment like Paytm can later be paid or declined. This is a teaching example, not a private payment state from Paytm.
:::

:::steps
title: Mistakes
subtitle: Like Paytm showing a forgotten catch
nodes: reject | no catch | warn
captions: reason | lost | node
pill: ok | focus
step: 1. reject | A rejection happens. | focus: 0
step: 2. No catch | There is no catch. | focus: 1
step: 3. Warn | Node can warn. | focus: 2
:::

### 3.1 Unhandled

:::steps
title: Unhandled
subtitle: Like Paytm and Unhandled
nodes: reject | no catch | warn
captions: reason | lost | node
pill: ok | focus
step: 1. reject | A rejection happens. | focus: 0
step: 2. No catch | There is no catch. | focus: 1
step: 3. Warn | Node can warn. | focus: 2
:::

Promise.reject without catch does not always crash the process, and a warning appears, and a future Node can turn that into an error. The sample attaches catch. If you remove catch in an experiment, a warning shows on stderr and stdout can be empty. The course's expected output is only declined, not the warning. So keep catch. The second argument of then also takes a rejection: then(onOk, onErr). A separate catch is clearer to read. The sample keeps a separate catch.

Throwing the wrong way around a callback is a different bug. There is no await yet. A throw inside then reaches catch. A throw outside, before the promise exists, is synchronous and catch will not take it. try { Promise.reject(...) } catch does not take that rejection, because it does not throw now. It settles later. That is why a promise has a catch method. The sample does not use try. It uses the catch method.

### 3.2 The order is stable

:::steps
title: The order is stable
subtitle: Like Paytm and The order is stable
nodes: sync | then | no timer
captions: placed | paid | fixed
pill: ok | focus
step: 1. Sync | placed is in the current lines. | focus: 0
step: 2. then | paid is in the callback. | focus: 1
step: 3. No timer | There is no setTimeout here. | focus: 2
:::

The output of Then.js is always placed, then paid. The promise is already resolved, and the callback is still later. Remember that rule. People think resolved means now. It means the value is ready, and the callback is after the current lines. The output of Catch.js is only declined, because there is no sync log. If you write console.log("start") before catch, start comes first and declined after. Same order. Add that line in the assignment and look.

setTimeout of 0 also runs after this callback. We do not bring it here, so two queues do not mix. Later chapters will use await and then give that queue a name. For now the rule without the name: sync first, the promise callback after. The sample files stand on that rule. Run them. Do not say the order from memory. If you write paid first, the test fails. placed is first.

## 4. A small design

:::company
name: Paytm
url: https://paytm.com
hi: Paytm jaisa payment baad mein paid ya declined ho sakta hai. Yeh Paytm ka private payment state nahi hai, sirf seekhne ka example hai.
en: A payment like Paytm can later be paid or declined. This is a teaching example, not a private payment state from Paytm.
:::

:::steps
title: A small design
subtitle: Like Paytm showing a result
nodes: Value | Reason | Never mix
captions: paid | declined | two files
pill: ok | focus
step: 1. Value | Fulfillment is a value. | focus: 0
step: 2. Reason | Rejection is a reason. | focus: 1
step: 3. Never mix | Do not fold both into one string. | focus: 2
:::

### 4.1 Success and failure apart

:::steps
title: Success and failure apart
subtitle: Like Paytm and Success and failure apart
nodes: Value | Reason | Never mix
captions: paid | declined | two files
pill: ok | focus
step: 1. Value | Fulfillment is a value. | focus: 0
step: 2. Reason | Rejection is a reason. | focus: 1
step: 3. Never mix | Do not fold both into one string. | focus: 2
:::

Do not make paid the string "error". A failure should be an Error object. Success should be data. then reads data. catch reads error.message. The sample splits them that way. A function that sometimes returns a string and sometimes throws is hard for the caller. In a promise, the split is in the state. You know by the state, not by a type tag. typeof promise is object. The state is not visible. then and catch are the ways in. So do not read a promise like a sync value.

Promise.all waits for many promises and rejects if one rejects. Promise.allSettled gives every result, even if one rejects. Those are later tools. The sample keeps one promise. Understand one, then many. race takes the first to settle. You do not need all at the start. One payment, one result. The two files have separate output. Do not mix them into one expected string.

### 4.2 await in the next chapter

:::steps
title: await in the next chapter
subtitle: Like Paytm and await in the next chapter
nodes: then | await | same
captions: callback | pause | value
pill: ok | focus
step: 1. then | Now it is the callback style. | focus: 0
step: 2. await | The next chapter reads the value directly. | focus: 1
step: 3. same | The state is the same promise. | focus: 2
:::

await Promise.resolve("paid") will give the same value as then, inside a function, after the current lines. The syntax will differ. The state machine stays. Finish this chapter with the callback so you can see why the callback runs later. Await will write that wait inside the function. Learn both. An interview question is the order of then: sync first or the callback. The answer is sync first. The sample placed, paid is that answer.

A promise is not a class you extend every day. You use Promise.resolve and then. Do not build your own subclass. An Error subclass is possible, and a promise subclass is not for the start. The sample uses the built-in promise. Keep the output small. paid and declined are two different results. Do not hide them with an if inside one then. If the state is different, the handler is different.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A promise is an object for a later value or a failure. | A promise is an object for a later value or a failure.
line: It settles once, fulfilled or rejected. | It settles once, fulfilled or rejected.
line: The then callback runs after the current synchronous lines. | The then callback runs after the current synchronous lines.
line: placed prints before paid. | placed prints before paid.
line: catch takes the rejection reason. | catch takes the rejection reason.
line: then returns a new promise. | then returns a new promise.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The state.** A promise settles once. After fulfilled it does not reject, and after rejected it does not fulfill. Promise.resolve is fulfilled immediately, and then still does not run now. It runs after the synchronous part of the current function. In the sample, console.log("placed") is after the then registration, and it still prints first. The output is placed, then paid. If you think a resolved callback jumps into the middle at once, the sample shows the opposite.
- **2. then and catch.** ready.then((value) => value + " ok") gives a new promise whose value will be "paid ok". The first promise stays on paid. then does not mutate it. That is why you can chain without losing the old value. If the callback returns a promise, the next then waits for that one to settle. The sample does not chain that far. One then and one sync log are enough to show the order. In the assignment you can chain and print paid ok, and placed is still first.
- **3. Mistakes.** Promise.reject without catch does not always crash the process, and a warning appears, and a future Node can turn that into an error. The sample attaches catch. If you remove catch in an experiment, a warning shows on stderr and stdout can be empty. The course's expected output is only declined, not the warning. So keep catch. The second argument of then also takes a rejection: then(onOk, onErr). A separate catch is clearer to read. The sample keeps a separate catch.
- **4. A small design.** Do not make paid the string "error". A failure should be an Error object. Success should be data. then reads data. catch reads error.message. The sample splits them that way. A function that sometimes returns a string and sometimes throws is hard for the caller. In a promise, the split is in the state. You know by the state, not by a type tag. typeof promise is object. The state is not visible. then and catch are the ways in. So do not read a promise like a sync value.

## Practice Questions

1. Why does Then.js print placed first?

:::answer
**Answer:** The then callback runs after the current synchronous lines.

1. The promise is already fulfilled.
2. paid is still later.
3. This is not a timer.

**Edges:** Two thens run in registration order.
:::

2. Why does a promise settle only once?

:::answer
**Answer:** A second resolve is ignored. The first value stays.

1. After fulfilled it does not become rejected.
2. Many thens see the same value.
3. The sample keeps one then.

**Edges:** undefined can be a valid fulfillment.
:::

3. What does catch print in the sample?

:::answer
**Answer:** declined, which is error.message.

1. The reason is an Error object.
2. Without catch there can be a warning.
3. The second argument of then can also take a rejection.

**Edges:** A sync try does not catch Promise.reject.
:::

4. Why does then not change the old promise?

:::answer
**Answer:** It returns a new promise. The first value stays paid.

1. The callback's return is the next then value.
2. If the callback returns a promise, the next one waits.
3. A throw rejects the next one.

**Edges:** Do not return a value from finally.
:::

5. Why is setTimeout 0 not before this callback?

:::answer
**Answer:** The promise callback runs before a timer. The sample does not use a timer.

1. Sync first.
2. The promise callback after.
3. A timer is after that too.

**Edges:** The name arrives in later chapters.
:::

6. Why not one string for success and failure?

:::answer
**Answer:** A failure is an Error. Success is data. then and catch are separate.

1. typeof promise is object.
2. The state is not visible directly.
3. The sample keeps two files.

**Edges:** Promise.all stops on one reject.
:::

## Assignment

Run Then.js and match placed, paid. Attach a second then and show paid twice, with placed once. Chain and print paid ok. Run Catch.js and match declined. Remove catch, see the warning, then put catch back. Add a start log before catch and show that start is first. In a note, write that a resolved callback runs after the current lines, without a timer, and that reject needs catch.

## Q&A

:::qa
What is a promise?
---
A promise is an object that represents a later success value or a failure reason. The state is pending, then fulfilled or rejected. It settles once.

Promise.resolve is already fulfilled. The then callback still runs after the current synchronous lines. The sample prints placed then paid. This is not a timer.
:::

:::qa
Why is then ordered after sync?
---
The callback does not jump into the middle of the current lines. A ready value does not mean the callback runs now. All sync lines, then the then callbacks in registration order.

setTimeout 0 comes even after that. The sample does not add a timer. Writing placed first is the correct expected output.
:::

:::qa
What does catch take?
---
The rejection reason. The sample prints the Error message declined. Without catch, an unhandled rejection warning can appear.

try { Promise.reject } does not catch that rejection synchronously. The catch method does. The second argument of then can too. A separate catch is clearer.
:::

:::qa
Why does then give a new promise?
---
So a chain does not change the old value. The callback's return is the next then value. If you return a promise, the next one waits for it. A throw rejects.

finally is for cleanup. Do not return a value from it. The sample does not chain. It shows the order.
:::

:::qa
What happens to two resolve calls?
---
The second is ignored. The first value stays locked. Many thens see that same value later.

undefined is also a valid value. The state does not show through typeof. Read it with then and catch. Do not build a subclass.
:::

:::qa
Why is await not in this chapter?
---
The callback order should be clear first. await in the next chapter will read the same promise value inside a function. The state is the same.

The interview question is sync versus then. The answer is placed then paid. Do not mix in a timer until a later chapter names the queue.
:::

