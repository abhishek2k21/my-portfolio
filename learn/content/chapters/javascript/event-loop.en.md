---
title: "The event loop"
slug: event-loop
section: javascript
code: js
description: "The call stack first, then a microtask. The line after await runs later."
tags: [javascript, event-loop, microtask, call-stack]
---

## Introduction

The call stack is the list of functions that are running right now. The function on top is the one executing. When it returns, it leaves the stack. A microtask is a small job that runs after the current stack is empty, before timers. The code after await, and a then callback, are microtasks. Order.js prints sync first, then microtask. The stack finishes first. The queue runs after.

JavaScript runs your code on one call stack. The next line starts when the function above has returned, or when it has paused at await. await takes the function off the stack and makes the rest a microtask. That is why Around.js prints before, start, after, later. before and after are sync. start is also sync, before the await. later is a microtask. This order is stable without a timer.

## 1. The call stack

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps jaisa pan pehle screen ka sync update dikha sakta hai aur baad mein ek resolved promise ka result. Yeh Google Maps ka private scheduler nahi hai, sirf seekhne ka example hai.
en: A map like Google Maps can show a sync update first and a resolved promise result after. This is a teaching example, not a private scheduler from Google Maps.
:::

:::steps
title: The call stack
subtitle: Like Google Maps showing a sync log
nodes: Push | Run | Pop
captions: call | top | return
pill: ok | focus
step: 1. Push | A call puts the function on the stack. | focus: 0
step: 2. Run | The one on top executes. | focus: 1
step: 3. Pop | Return takes it off. | focus: 2
:::

### 1.1 The function on top

:::steps
title: The function on top
subtitle: Like Google Maps and The function on top
nodes: Push | Run | Pop
captions: call | top | return
pill: ok | focus
step: 1. Push | A call puts the function on the stack. | focus: 0
step: 2. Run | The one on top executes. | focus: 1
step: 3. Pop | Return takes it off. | focus: 2
:::

When main() is called, main goes on the stack. console.log("sync") also goes on the stack, prints, and returns. Then await Promise.resolve() is reached. The promise is already fulfilled, and await still pauses the function here and makes the rest of the body a microtask. main leaves the stack. In Order.js there is no sync line after main(), so the next work is the microtask. The output is sync, microtask. Two lines, two phases.

A nested call is also the stack. In console.log(area(4, 5)), area is on top, it returns, then log runs. The functions chapter saw that order. The name now is the call stack. A long recursion fills the stack and throws. The sample does not recurse. One async function and one await are enough. An empty stack means no sync function is running. Then it is the turn of the microtasks.

The call stack prints sync first. The line after await is a microtask, so the output is sync then microtask.

```js Order.js run
// Sync logs run on the call stack before the microtask after await
async function main() {
  console.log("sync");
  await Promise.resolve();
  console.log("microtask");
}
main();
```

**Expected output**

```output
sync
microtask
```

### 1.2 One stack

:::steps
title: One stack
subtitle: Like Google Maps and One stack
nodes: One | Block | Later
captions: your code | long loop | queue
pill: ok | focus
step: 1. One | Your JS code is on one stack. | focus: 0
step: 2. Block | A long loop blocks other work. | focus: 1
step: 3. Later | A microtask waits until then. | focus: 2
:::

The browser UI follows the same rule: a click handler does not start until the stack is empty. A long for loop stalls the page. A microtask also does not jump into the middle of that loop. The sample is short, so it does not stall. In a design, keep long work in small pieces. Here the goal is only the order. One stack does not mean the whole world is one thread. A network and a timer can run outside. Your JS takes their result onto the stack later.

Node also runs your script on one stack. That is why the sample order is the same in the browser and in Node, as long as there is no timer. We do not add a timer. Comparing the output is easy. If you add while (true), the microtask never runs and the process stalls. Kill it and remove the loop. The call stack has to become empty. That is the reason later arrives after after in Around.js.

## 2. The microtask

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps jaisa pan pehle screen ka sync update dikha sakta hai aur baad mein ek resolved promise ka result. Yeh Google Maps ka private scheduler nahi hai, sirf seekhne ka example hai.
en: A map like Google Maps can show a sync update first and a resolved promise result after. This is a teaching example, not a private scheduler from Google Maps.
:::

:::steps
title: The microtask
subtitle: Like Google Maps showing a later log
nodes: await | leave | resume
captions: pause | stack empty | microtask
pill: ok | focus
step: 1. await | await pauses the function. | focus: 0
step: 2. Leave | The function leaves the stack. | focus: 1
step: 3. Resume | The rest runs as a microtask. | focus: 2
:::

### 2.1 After await

:::steps
title: After await
subtitle: Like Google Maps and After await
nodes: await | leave | resume
captions: pause | stack empty | microtask
pill: ok | focus
step: 1. await | await pauses the function. | focus: 0
step: 2. Leave | The function leaves the stack. | focus: 1
step: 3. Resume | The rest runs as a microtask. | focus: 2
:::

await Promise.resolve() schedules a microtask even on an already fulfilled promise. That is the spec, not an optimization, so the order stays the same. Even when the promise is already ready, the code after await does not stay sync. That is why Order.js has two separate lines, sync and microtask. If there were no await, both logs would be sync and there would be no queue. One await is enough for this difference. A second await adds another microtask, after the first.

A then callback is also a microtask. In the promise chapter, placed then paid was this rule, without the name. Now it has a name. await is syntax for that same queue. The sample does not write then. It writes await, so the link to the async chapter is clear. If you mix both in one file, sync runs first, then the microtasks in the order they were scheduled. In the assignment, keep both then and await and count the lines.

### 2.2 A timer is later

:::steps
title: A timer is later
subtitle: Like Google Maps and A timer is later
nodes: Stack | Micro | Timer
captions: first | second | third
pill: ok | focus
step: 1. Stack | Sync first. | focus: 0
step: 2. Micro | Microtasks after that, all of them. | focus: 1
step: 3. Timer | setTimeout after that. | focus: 2
:::

setTimeout(fn, 0) goes to the timer queue. It runs after microtasks, even when the delay is 0. The sample does not use it, because output with two queues gets long and 0 ms can still depend on the environment. Remember the rule: the stack, then all microtasks, then one timer. If a microtask schedules another microtask, that one also runs before timers. A long microtask chain can starve a timer. The sample keeps one microtask.

A browser paint also comes after microtasks. That is why a DOM update after then or await can land in the same turn, before paint. That detail is for UI. Our files do not touch the DOM. Only the console. The order is fixed. When you write UI, do not put long work in a microtask. Do not fill the stack either. You can put small pieces on a timer, knowing they will be after microtasks.

## 3. Around the call

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps jaisa pan pehle screen ka sync update dikha sakta hai aur baad mein ek resolved promise ka result. Yeh Google Maps ka private scheduler nahi hai, sirf seekhne ka example hai.
en: A map like Google Maps can show a sync update first and a resolved promise result after. This is a teaching example, not a private scheduler from Google Maps.
:::

:::steps
title: Around the call
subtitle: Like Google Maps showing before and after
nodes: before | start | after
captions: sync | sync in main | sync again
pill: ok | focus
step: 1. before | Sync before main(). | focus: 0
step: 2. start | Sync inside main, before await. | focus: 1
step: 3. after | Sync after main() returns. | focus: 2
:::

### 3.1 Four lines

:::steps
title: Four lines
subtitle: Like Google Maps and Four lines
nodes: before | start | after
captions: sync | sync in main | sync again
pill: ok | focus
step: 1. before | Sync before main(). | focus: 0
step: 2. start | Sync inside main, before await. | focus: 1
step: 3. after | Sync after main() returns. | focus: 2
:::

Around.js has three sync logs and one microtask. before is first, because it is before main(). main() prints start, then hits await. At that point main returns a promise to the caller, and the rest of the body is a microtask. The caller runs console.log("after"). The stack is empty. Then the microtask prints later. The output is before, start, after, later. Those four lines stay in that order. If you expect later before after, that is wrong. await pauses the function, not the caller.

The return of an async function gives the caller a promise at once, and the value later. So const p = main(); console.log("after") puts after before later, even if p does not look fulfilled yet. The sample does not save p. The call and after are enough. If you attach p.then, that is also a microtask, after later or in that queue by schedule order. In the assignment, add one then and look at a fifth line. Do not change the first four lines.

The lines around main() are sync. The line after await is a microtask. The order is before, start, after, later.

```js Around.js run
// Lines around the call stay synchronous and code after await is a microtask
async function main() {
  console.log("start");
  await Promise.resolve();
  console.log("later");
}
console.log("before");
main();
console.log("after");
```

**Expected output**

```output
before
start
after
later
```

### 3.2 The wrong order

:::steps
title: The wrong order
subtitle: Like Google Maps and The wrong order
nodes: Guess | Run | Fix
captions: later first | file | stack then micro
pill: ok | focus
step: 1. Guess | People often assume later is early. | focus: 0
step: 2. Run | The file gives before, start, after, later. | focus: 1
step: 3. Fix | Empty the stack, then the microtask. | focus: 2
:::

A common wrong guess: the line after await runs at once because the promise is resolved. Both Order.js and Around.js prove that wrong. Resolved means the value is ready. Microtask means the job is after the stack. Both are true together. In an interview, saying the order of Around.js is enough. Do not say it from memory. Run the file. If you remove a line, the order changes and you trace again. The rule comes from where the line sits, not from its name.

The second mistake is while (true) or a very long sync loop. The microtask starves. The third mistake is thinking two async functions mean two stacks. They do not. They share one stack. When one pauses at await, the other can start sync work. The sample keeps one main. If there are two mains, the logs before their awaits are in sync order, then the microtasks. First make the order of one function solid.

## 4. The whole picture

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps jaisa pan pehle screen ka sync update dikha sakta hai aur baad mein ek resolved promise ka result. Yeh Google Maps ka private scheduler nahi hai, sirf seekhne ka example hai.
en: A map like Google Maps can show a sync update first and a resolved promise result after. This is a teaching example, not a private scheduler from Google Maps.
:::

:::steps
title: The whole picture
subtitle: Like Google Maps showing three queues
nodes: Stack | Microtasks | Timers
captions: now | after | later still
pill: ok | focus
step: 1. Stack | The sync functions right now. | focus: 0
step: 2. Microtasks | await and then. | focus: 1
step: 3. Timers | setTimeout and outside work. | focus: 2
:::

### 4.1 Three steps

:::steps
title: Three steps
subtitle: Like Google Maps and Three steps
nodes: Stack | Microtasks | Timers
captions: now | after | later still
pill: ok | focus
step: 1. Stack | The sync functions right now. | focus: 0
step: 2. Microtasks | await and then. | focus: 1
step: 3. Timers | setTimeout and outside work. | focus: 2
:::

The event loop repeats these three steps. Run the stack until it is empty. Then microtasks until they are empty. Then one timer or IO callback, then microtasks again. The sample shows only the first two steps, because the third is a timer and we do not want one. That is enough for a frontend interview when the question is the order of await. Keep UI paint near timers in your head, after microtasks. Leave the exact paint timing to the browser. The console order here is solid.

The promise chapter, the async chapter, and this chapter are one story. A then callback is a microtask. The code after await is a microtask. Both are after the stack. The four lines of Around.js are the poster of that story. Write them on a board and match the file. A map like Google Maps can also think sync first and data later, and this is not their private scheduler. Your rule belongs to the language.

### 4.2 What to remember

:::steps
title: What to remember
subtitle: Like Google Maps and What to remember
nodes: Order.js | Around.js | No timer
captions: two lines | four lines | stable
pill: ok | focus
step: 1. Order.js | sync then microtask. | focus: 0
step: 2. Around.js | before, start, after, later. | focus: 1
step: 3. No timer | No timer in this course file. | focus: 2
:::

Remember two outputs and confirm by running. Order.js: sync, microtask. Around.js: before, start, after, later. The call stack is the current functions. A microtask is the small job after the stack, await and then. A timer is after that. One stack. A long sync loop blocks the microtask. This is the base of a frontend async question. The DOM and events were separate. Those were signals. Here the topic is order, not a signal.

When you write the next code, do not treat the part after await as sync. The caller's next line can run before it. The sample shows that. When the order looks wrong, make two columns, stack and microtask, and put each line in one column. Read the sync column first. Then the microtask column. That is the trace. The files are short so the trace takes a minute. A large app starts from these same two columns.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The call stack is the list of functions running now. | The call stack is the functions running now.
line: A microtask runs after the stack is empty and before timers. | A microtask runs after the stack and before timers.
line: The code after await is a microtask. | The code after await is a microtask.
line: A resolved promise does not make await synchronous. | A resolved promise does not make await sync.
line: Order is sync, then microtask. | The order is sync, then microtask.
line: Around the call, the order is before, start, after, later. | Around the call: before, start, after, later.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The call stack.** When main() is called, main goes on the stack. console.log("sync") also goes on the stack, prints, and returns. Then await Promise.resolve() is reached. The promise is already fulfilled, and await still pauses the function here and makes the rest of the body a microtask. main leaves the stack. In Order.js there is no sync line after main(), so the next work is the microtask. The output is sync, microtask. Two lines, two phases.
- **2. The microtask.** await Promise.resolve() schedules a microtask even on an already fulfilled promise. That is the spec, not an optimization, so the order stays the same. Even when the promise is already ready, the code after await does not stay sync. That is why Order.js has two separate lines, sync and microtask. If there were no await, both logs would be sync and there would be no queue. One await is enough for this difference. A second await adds another microtask, after the first.
- **3. Around the call.** Around.js has three sync logs and one microtask. before is first, because it is before main(). main() prints start, then hits await. At that point main returns a promise to the caller, and the rest of the body is a microtask. The caller runs console.log("after"). The stack is empty. Then the microtask prints later. The output is before, start, after, later. Those four lines stay in that order. If you expect later before after, that is wrong. await pauses the function, not the caller.
- **4. The whole picture.** The event loop repeats these three steps. Run the stack until it is empty. Then microtasks until they are empty. Then one timer or IO callback, then microtasks again. The sample shows only the first two steps, because the third is a timer and we do not want one. That is enough for a frontend interview when the question is the order of await. Keep UI paint near timers in your head, after microtasks. Leave the exact paint timing to the browser. The console order here is solid.

## Practice Questions

1. In what order are the two lines of Order.js?

:::answer
**Answer:** sync then microtask. The line after await runs after the stack.

1. The promise is already resolved.
2. The microtask is still later.
3. There is no timer.

**Edges:** A second await adds another microtask.
:::

2. What is the order of Around.js?

:::answer
**Answer:** before, start, after, later.

1. before and after are sync.
2. start is sync, before await.
3. later is a microtask.

**Edges:** await does not pause the caller.
:::

3. What is the call stack?

:::answer
**Answer:** The list of functions running now. The one on top is executing. It leaves on return.

1. One stack runs your JS code.
2. A long loop does not let it empty.
3. A nested call is on this same stack.

**Edges:** while true starves the microtask.
:::

4. What is a microtask?

:::answer
**Answer:** A small job that runs after the stack is empty and before timers.

1. The code after await is a microtask.
2. A then callback is also a microtask.
3. A new microtask runs before timers.

**Edges:** setTimeout 0 is after microtasks.
:::

5. Why does a resolved promise not make await sync?

:::answer
**Answer:** The spec always puts the callback after the stack, so the order stays the same.

1. The value is ready.
2. The job is still a microtask.
3. Order.js shows that.

**Edges:** Without await, both logs would be sync.
:::

6. Why are two async functions not two stacks?

:::answer
**Answer:** They share one stack. If one pauses at await, the other can start sync work.

1. The sample keeps one main.
2. Logs before await are in sync order.
3. Microtasks are after.

**Edges:** A network can run outside. JS takes the result onto the stack later.
:::

## Assignment

Run Order.js and match sync, microtask. Run Around.js and match before, start, after, later. Remove the await and see that the second line of Order.js becomes sync too, then put the await back. In Around.js, add a then immediately after main() and write the order of the fifth line, without changing the first four. In a note, write the definitions of the call stack and a microtask, and keep a timer as the third step. Do not add while true.

## Q&A

:::qa
What is the call stack?
---
The call stack is the list of functions running now. The one on top is executing. On return it leaves. JavaScript runs your code on one stack.

A long loop does not let the stack empty, so both a microtask and a click wait. The sample is short. A nested call, such as inside area, is on this same stack.
:::

:::qa
What is a microtask?
---
A microtask is a small job that runs after the current stack is empty and before timers. The code after await and a then callback are microtasks.

A resolved promise still does not make the part after await sync. Order.js prints sync then microtask. A new microtask runs before timers.
:::

:::qa
Why is Around.js before, start, after, later?
---
before is sync before main. start is sync before await. main pauses at await and returns a promise. after is sync after that. later is a microtask.

await does not pause the caller. That is why later does not come before after. The four lines stay in that order. There is no timer in this file.
:::

:::qa
Why is setTimeout 0 not before a microtask?
---
The timer queue is after microtasks, even at delay 0. The loop is: stack, all microtasks, then one timer. The sample adds no timer so the output stays the stack and one microtask.

A new microtask scheduled inside a microtask also runs before a timer. A long chain can starve a timer. One microtask is enough.
:::

:::qa
What does one stack mean?
---
Your JavaScript does not execute two functions at the same time. The next starts when the first returns or pauses at await. Two async functions are not two stacks.

A network can run outside. The result comes onto the stack later. while true never gives the microtask a turn. Do not add it.
:::

:::qa
Why are then and await one queue?
---
Both are microtasks. The promise chapter's placed then paid was the same rule. await is syntax for that queue. Sync first, then those jobs in schedule order.

Around.js is the four-line poster. Order.js is the two-line one. Both are stable without a timer. Trace with two columns: the stack, then the microtask.
:::

