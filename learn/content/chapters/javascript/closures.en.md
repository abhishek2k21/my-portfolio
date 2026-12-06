---
title: Closures
slug: closures
section: javascript
code: js
description: "A closure: a function that remembers variables from where it was created."
tags: [javascript, closures, scope, let]
---

## Introduction

A closure is a function tied to the variables from the place where it was created. It can read and change those variables later, even after the outer function has returned. count lives inside makeCounter. That function returns next. On a next() call, count increases. The memory is not a number written inside the function body. It is the let the outer function created.

Each call of makeCounter creates a new count. Two counters do not see each other. In a loop, var shares one i, so later every function sees 3. let gives each iteration its own i, so you get 0, 1, and 2. The sample files give these two prints: 11 then 12, and 0,1,2 then 3,3,3. Node runs them at once.

## 1. The memory

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp jaisa chat har window ka alag unread count ek closure mein rakh sakta hai. Yeh WhatsApp ka private counter nahi hai, sirf seekhne ka example hai.
en: A chat like WhatsApp can keep a separate unread count for each window in a closure. This is a teaching example, not a private counter from WhatsApp.
:::

:::steps
title: The memory
subtitle: Like WhatsApp showing an unread count
nodes: Outer | let | Inner
captions: makeCounter | count | next
pill: ok | focus
step: 1. Outer | makeCounter creates count and returns. | focus: 0
step: 2. The let | count is the private value of that call. | focus: 1
step: 3. Inner | next changes that count. | focus: 2
:::

### 1.1 Outer and inner

:::steps
title: Outer and inner
subtitle: Like WhatsApp and Outer and inner
nodes: Outer | let | Inner
captions: makeCounter | count | next
pill: ok | focus
step: 1. Outer | makeCounter creates count and returns. | focus: 0
step: 2. The let | count is the private value of that call. | focus: 1
step: 3. Inner | next changes that count. | focus: 2
:::

Read function makeCounter(start) { let count = start; return function next() { count += 1; return count; }; } from the inside. next uses count, which is not declared in its body. It is the outer let. When makeCounter returns, its local frame does not disappear while next is still alive. That is the closure. The sample starts at 10. The first next gives 11, the second 12. Both calls are the same next and the same count. If you put let count inside next, every call resets to 1.

A closure forms when the inner function refers to an outer variable. If the inner function uses only its own parameter, there is nothing to remember. The engine can still build a function, and the closure people mean in an interview is the one that holds an outer let. The sample holds it clearly. You call next twice and see that count did not vanish in between. Do not make count global. A global is visible to everyone. A closure is visible only to the functions created in that scope.

A closure means the next function still remembers count after makeCounter has returned. It starts at 10, then prints 11 and 12.

```js Counter.js run
// A closure keeps count after makeCounter returns
function makeCounter(start) {
  let count = start;
  return function next() {
    count += 1;
    return count;
  };
}
const next = makeCounter(10);
console.log(next());
console.log(next());
```

**Expected output**

```output
11
12
```

### 1.2 Two separate counters

:::steps
title: Two separate counters
subtitle: Like WhatsApp and Two separate counters
nodes: Call | Call | Apart
captions: first | second | no share
pill: ok | focus
step: 1. First call | makeCounter(0) creates one count. | focus: 0
step: 2. Second call | makeCounter(100) creates another count. | focus: 1
step: 3. Apart | One next does not touch the other count. | focus: 2
:::

const a = makeCounter(0); const b = makeCounter(100); a() gives 1, b() gives 101. The two next functions are different closures, even though the source code is the same. Each call of makeCounter creates a new let count. That is the factory pattern. An unread count for a chat window stays separate this way. One function definition, many private states. The sample shows one counter so the output stays small. In the assignment, build two and print that changing one does not change the other.

If you keep count in an object, { count: start }, and next holds that object, that is still a closure, because the object reference is remembered. If two next functions hold one object, they share it. Privacy exists when the reference is separate. The module pattern was an older way: one function that returns public methods and hides a private let. A class will give syntax later. A closure is still the direct way to keep private state without a class.

## 2. The loop

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp jaisa chat har window ka alag unread count ek closure mein rakh sakta hai. Yeh WhatsApp ka private counter nahi hai, sirf seekhne ka example hai.
en: A chat like WhatsApp can keep a separate unread count for each window in a closure. This is a teaching example, not a private counter from WhatsApp.
:::

:::steps
title: The loop
subtitle: Like WhatsApp showing three saved functions
nodes: One i | Loop ends | All see 3
captions: shared | i is 3 | 3,3,3
pill: ok | focus
step: 1. One i | var i is one binding in the function. | focus: 0
step: 2. Loop ends | After the loop, i is 3. | focus: 1
step: 3. All see 3 | Later calls see 3. | focus: 2
:::

### 2.1 var is one i

:::steps
title: var is one i
subtitle: Like WhatsApp and var is one i
nodes: One i | Loop ends | All see 3
captions: shared | i is 3 | 3,3,3
pill: ok | focus
step: 1. One i | var i is one binding in the function. | focus: 0
step: 2. Loop ends | After the loop, i is 3. | focus: 1
step: 3. All see 3 | Later calls see 3. | focus: 2
:::

for (var i = 0; i < 3; i += 1) keeps changing one i. The functions you create inside the loop do not copy the current value of i. They hold that one binding. After the loop, i is 3, because the test fails when i is 3. Later fns[0]() also gives 3. The sample's second line is 3,3,3. This shows up when you do not call the function inside the loop, and you call it later. If you call it immediately inside the loop, i is the number at that moment, and the closure surprise does not appear.

The old fix was an IIFE: call a function at once and copy i into a parameter. After let arrived, that fix is not needed. Do not write var in new code. If an old file has a var loop and a function inside, read it expecting 3,3,3 first. The sample withVar shows that. withLet shows 0,1,2. Both are in one file so the difference shows in one run. join with a comma makes one line.

### 2.2 let each iteration

:::steps
title: let each iteration
subtitle: Like WhatsApp and let each iteration
nodes: New i | Save | Later
captions: per loop | function | 0,1,2
pill: ok | focus
step: 1. New i | let in a for loop creates a new i each iteration. | focus: 0
step: 2. Save | The function holds that iteration's i. | focus: 1
step: 3. Later | Later calls give 0, 1, and 2. | focus: 2
:::

for (let i = 0; i < 3; i += 1) creates a new binding on each turn. The inner function holds the binding from that iteration. After the loop, fns[0] still sees 0, fns[1] sees 1, and fns[2] sees 2. This special behavior of let is in the for loop header. One let i outside the loop, with assignment inside, shares like var. The header let is different. The sample withLet keeps let in the header. The output is 0,1,2.

forEach also gives each callback its own element, so the closure stays safe. array.forEach((value, index) => { fns.push(() => index); }) will hold a separate index. map will too. The old trap is classic for plus var. When you add a timer, the same trap shows, because the timer runs later. This course's file does not run a timer, so the output is immediate and fixed. Later a timer will follow the same var rule. Keep let in the header, timer or not.

let gives each iteration its own i, so 0,1,2. var has one i, which is 3 after the loop, so 3,3,3.

```js LoopBind.js run
// let keeps one i per iteration; var shares one i
function withLet() {
  const fns = [];
  for (let i = 0; i < 3; i += 1) {
    fns.push(function read() {
      return i;
    });
  }
  return fns.map((fn) => fn()).join(",");
}
function withVar() {
  const fns = [];
  for (var i = 0; i < 3; i += 1) {
    fns.push(function read() {
      return i;
    });
  }
  return fns.map((fn) => fn()).join(",");
}
console.log(withLet());
console.log(withVar());
```

**Expected output**

```output
0,1,2
3,3,3
```

## 3. What leaks

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp jaisa chat har window ka alag unread count ek closure mein rakh sakta hai. Yeh WhatsApp ka private counter nahi hai, sirf seekhne ka example hai.
en: A chat like WhatsApp can keep a separate unread count for each window in a closure. This is a teaching example, not a private counter from WhatsApp.
:::

:::steps
title: What leaks
subtitle: Like WhatsApp showing a held array
nodes: Hold | Mutate | See
captions: array | push | later
pill: ok | focus
step: 1. Hold | The inner function holds the array. | focus: 0
step: 2. Mutate | push changes that same array. | focus: 1
step: 3. See later | A later call sees the new item. | focus: 2
:::

### 3.1 The reference

:::steps
title: The reference
subtitle: Like WhatsApp and The reference
nodes: Hold | Mutate | See
captions: array | push | later
pill: ok | focus
step: 1. Hold | The inner function holds the array. | focus: 0
step: 2. Mutate | push changes that same array. | focus: 1
step: 3. See later | A later call sees the new item. | focus: 2
:::

A closure holds the binding, not a copy of the value. If the binding's value is an object or an array, a later push still shows. function hold(list) { return () => list.length; } remembers list. If you list.push(1) outside, the inner length changes. That is a bug when you thought the function took a snapshot. If you want a snapshot, hold list.slice(), or copy a number into a const. A let i binding is new, and an object can still be the same one. The sample holds numbers, not an array, so this is extra.

The memory stays while the inner function is saved somewhere. If you drop next from the variable and no reference remains, count can go too. Holding a large list in a closure can keep memory. Hold only the variable you need. Do not hold a whole request object if you only need an id. const id = req.id; return () => id. That small habit matters on a long-running page. The sample is small. count is one number.

### 3.2 A call inside the loop

:::steps
title: A call inside the loop
subtitle: Like WhatsApp and A call inside the loop
nodes: Now | Later | Choose
captions: sees i | sees end | let
pill: ok | focus
step: 1. Now | An immediate call sees the current i. | focus: 0
step: 2. Later | A later call sees 3 with var. | focus: 1
step: 3. Choose let | let in the header keeps the later call right too. | focus: 2
:::

for (var i = 0; i < 3; i += 1) { console.log(i); } prints 0, 1, 2, because log runs immediately. The surprise is when you save the function and run it after the loop. That is what an interviewer asks. The sample runs afterward, so var is 3,3,3. If you mix both, the immediate logs are 0, 1, 2 and the saved calls are 3. Separate that difference when you read the output. It is a difference of time, not of separate i, until you use let.

setTimeout inside a loop also runs later. We do not use it in this file, because the wait slows the output and a timer is not needed for the order. The let result shows without a timer. When you add a timer, the same rule as LoopBind.js applies. var is one i, let is a separate i. The closure test is this: run the function later and see whether it sees the variable from its old place or the final value.

## 4. Everyday use

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp jaisa chat har window ka alag unread count ek closure mein rakh sakta hai. Yeh WhatsApp ka private counter nahi hai, sirf seekhne ka example hai.
en: A chat like WhatsApp can keep a separate unread count for each window in a closure. This is a teaching example, not a private counter from WhatsApp.
:::

:::steps
title: Everyday use
subtitle: Like WhatsApp showing a handler
nodes: id | return | click
captions: saved | function | later
pill: ok | focus
step: 1. Save id | The outer function holds the id parameter. | focus: 0
step: 2. Return | The inner function returns so it can run later. | focus: 1
step: 3. Later click | On the click, that same id prints. | focus: 2
:::

### 4.1 A handler that remembers an id

:::steps
title: A handler that remembers an id
subtitle: Like WhatsApp and A handler that remembers an id
nodes: id | return | click
captions: saved | function | later
pill: ok | focus
step: 1. Save id | The outer function holds the id parameter. | focus: 0
step: 2. Return | The inner function returns so it can run later. | focus: 1
step: 3. Later click | On the click, that same id prints. | focus: 2
:::

function onBuy(id) { return () => console.log(id); } gives each button its own id. const handler = onBuy("A1"); handler() prints A1, even if an outer id changes, because the parameter belongs to that call. The listener from the events chapter can be this inner function. In the model, on(button, "click", onBuy("A1")) can put a different id on a different button. The sample files do not click. They show the counter and the loop. The idea is the same: the function runs later and holds the variable from when it was created.

An arrow is fine here because you do not need this, only the id. If you also need a method's this, the arrow keeps the outer this, from the objects chapter. A closure and this are different. A closure holds variables. this comes from the call, and in an arrow it comes from outside. Both can sit in one function and confuse you. This chapter has no this. Only let and parameters. The sample next and read do not use this.

### 4.2 A mistake the output shows

:::steps
title: A mistake the output shows
subtitle: Like WhatsApp and A mistake the output shows
nodes: Expect | See | Fix
captions: 0,1,2 | 3,3,3 | let
pill: ok | focus
step: 1. Expect | You expect 0, 1, 2. | focus: 0
step: 2. See | var gives 3, 3, 3. | focus: 1
step: 3. Fix | Write let in the header. | focus: 2
:::

The most common bug is a loop plus var plus a later call. You see 3,3,3 and think the function is broken. The function is fine. The binding is one. The fix is let, not a copy by hand. The second bug is a global count, where two counters share because count sits outside the function. Keep let inside makeCounter. The third bug is thinking you have a snapshot when the array is shared. Take a copy with slice. The sample and the assignment cover these three.

An interview test of a closure is these two questions: does the counter increase twice, and is the loop var or let. You should be able to say 11, 12 and 0,1,2 versus 3,3,3. The files print exactly that. Do not say it from memory. Run them. The next chapter is the prototype, which remembers another object, not a function. Both involve looking something up later, but a closure holds a variable and a prototype looks up a key. Do not treat them as the same.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A closure remembers variables from where it was created. | A closure remembers variables from where it was created.
line: The counter still changes after the outer function returns. | The counter still changes after the outer return.
line: Each call of makeCounter creates a new count. | Each makeCounter call creates a new count.
line: var in a loop shares one i. | var in a loop shares one i.
line: let in the for header gives each iteration its own i. | let in the for header gives each iteration its own i.
line: A closure holds the binding, not a snapshot of an array. | A closure holds the binding, not an array snapshot.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The memory.** Read function makeCounter(start) { let count = start; return function next() { count += 1; return count; }; } from the inside. next uses count, which is not declared in its body. It is the outer let. When makeCounter returns, its local frame does not disappear while next is still alive. That is the closure. The sample starts at 10. The first next gives 11, the second 12. Both calls are the same next and the same count. If you put let count inside next, every call resets to 1.
- **2. The loop.** for (var i = 0; i < 3; i += 1) keeps changing one i. The functions you create inside the loop do not copy the current value of i. They hold that one binding. After the loop, i is 3, because the test fails when i is 3. Later fns[0]() also gives 3. The sample's second line is 3,3,3. This shows up when you do not call the function inside the loop, and you call it later. If you call it immediately inside the loop, i is the number at that moment, and the closure surprise does not appear.
- **3. What leaks.** A closure holds the binding, not a copy of the value. If the binding's value is an object or an array, a later push still shows. function hold(list) { return () => list.length; } remembers list. If you list.push(1) outside, the inner length changes. That is a bug when you thought the function took a snapshot. If you want a snapshot, hold list.slice(), or copy a number into a const. A let i binding is new, and an object can still be the same one. The sample holds numbers, not an array, so this is extra.
- **4. Everyday use.** function onBuy(id) { return () => console.log(id); } gives each button its own id. const handler = onBuy("A1"); handler() prints A1, even if an outer id changes, because the parameter belongs to that call. The listener from the events chapter can be this inner function. In the model, on(button, "click", onBuy("A1")) can put a different id on a different button. The sample files do not click. They show the counter and the loop. The idea is the same: the function runs later and holds the variable from when it was created.

## Practice Questions

1. What does a closure remember?

:::answer
**Answer:** The outer function's binding, such as count, even after return.

1. next does not declare count in its body.
2. The first call gives 11.
3. The second call gives 12.

**Edges:** An inner let count resets every call.
:::

2. Why do two makeCounter calls not share?

:::answer
**Answer:** Each call creates a new let count.

1. makeCounter(0) and makeCounter(100) are separate.
2. The source code can be the same.
3. A global count would share.

**Edges:** If you hold one object, you share it.
:::

3. Why does a var loop give 3 later?

:::answer
**Answer:** There is one i and after the loop i is 3. The functions hold that binding.

1. An immediate call can give 0, 1, 2.
2. A saved call gives 3.
3. The sample's second line is 3,3,3.

**Edges:** An IIFE is the old fix. New code uses let.
:::

4. What is special about let in the for header?

:::answer
**Answer:** Each iteration creates a new i. Later calls see 0, 1, and 2.

1. One let outside the loop shares.
2. The sample's first line is 0,1,2.
3. forEach also gives a separate binding.

**Edges:** A timer runs later. The rule is the same.
:::

5. Why is an array in a closure not a snapshot?

:::answer
**Answer:** The binding's reference is that same array. A later push shows up.

1. Hold a copy with slice.
2. A number can be copied into a const.
3. The sample holds a number.

**Edges:** A large list can keep memory.
:::

6. Are a closure and this the same thing?

:::answer
**Answer:** No. A closure holds variables. this comes from the call.

1. An arrow can hold an id.
2. An arrow takes this from outside.
3. The sample does not use this.

**Edges:** A prototype looks up a key, not a variable.
:::

## Assignment

Run Counter.js and match 11 and 12. Build two counters, one from 0 and one from 100, increase one twice and the other once, and show with a print that they do not share. Run LoopBind.js and match 0,1,2 then 3,3,3. Change withVar to console.log(i) immediately and see 0, 1, 2, then put the saved calls back. In a note, write that a closure holds the binding, not a copy of the value, and that let in the for header gives a separate i.

## Q&A

:::qa
What is the definition of a closure?
---
A closure is a function tied to the variables from where it was created. It can read and change them even after the outer function returns. count is not declared in the body of next.

Each makeCounter call creates a new count. The sample prints 11 then 12. An inner let resets every call. A global count shares.
:::

:::qa
Why does a var loop give 3,3,3?
---
var keeps one i. The functions do not copy the value. They hold the binding. After the loop i is 3, so later calls see 3.

An immediate console.log gives 0, 1, 2. The surprise is the saved call. let in the for header creates a new i each iteration, and the output is 0,1,2.
:::

:::qa
Why is let outside the loop not enough?
---
If one let i is outside and the inside only assigns, the binding stays one, like var. A separate i is the special rule of the for header.

forEach and map give each callback its own argument. Classic for plus var is the old trap. A timer also runs later, and the rule is the same.
:::

:::qa
Why does a closure not copy an array?
---
It holds the binding. The array stays the same reference. An outside push changes the inner length. For a snapshot, hold slice.

You can copy a number into a const. Do not hold a whole large list. Hold only the id. The sample count is a number.
:::

:::qa
What is the factory pattern here?
---
One function that, on each call, gives new private state and an inner function. makeCounter can build a separate count for each chat.

If two next functions hold one object, the privacy is gone. A class will give syntax later. A closure is private state without a class.
:::

:::qa
How are a closure and a prototype different?
---
A closure holds a variable that was in scope when the function was created. A prototype is another object where a missing key is looked up.

Both matter later, and one is a function's memory and the other is a lookup. The next chapter will print a lookup. Here the numbers are 11, 12, and the loop.
:::

