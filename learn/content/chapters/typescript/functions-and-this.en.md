---
title: "Functions and this"
slug: functions-and-this
section: typescript
code: js
description: "A function type writes parameters and a return. An optional tip has a default. this comes from the call style, not from the annotation."
tags: [typescript, functions, this, optional]
---

## Introduction

A function type is the idea to name first. A function type names the arguments and the return, so the checker can reject a bad call before the fare is computed. An Ola fare that expects kilometres as a number should reject the text 3, which the sample prints as rejected. Read the signature before the body. If you cannot tell what comes out, the type is not finished. The signature is compile time and it is erased. The typeof test inside the sample is the runtime partner that actually branches. When you speak, keep the signature separate from the runtime guard.

Retire this slip before it becomes a habit. this is treated as a compile-time value that will be correct no matter how the function is called. The annotation can describe the expected this, but the call expression is what binds it at runtime. Call methods as methods, or bind them, and use an arrow when you mean the surrounding value. The Ola sample prints method:5, then TypeError for a bare call, then bound:6, then arrow:6. A function type checks the arguments. this is decided by the way the function is called.

## 1. The shape of a function

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. In this lesson, it handles a ride fare and a method that tracks kilometres. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: The shape of a function
subtitle: Like Ola showing how kilometres and a tip meet a fare
nodes: km | Tip | Out
captions: number | optional | total
pill: ok | focus
step: 1. km | Kilometres should be a number. | focus: 0
step: 2. Tip | The tip is optional and may be a number. | focus: 1
step: 3. Out | The return is a narrowed total. | focus: 2
:::

### 1.1 Parameters and return

:::steps
title: Parameters and return
subtitle: Like Ola and Parameters and return
nodes: km | Tip | Out
captions: number | optional | total
pill: ok | focus
step: 1. km | Kilometres should be a number. | focus: 0
step: 2. Tip | The tip is optional and may be a number. | focus: 1
step: 3. Out | The return is a narrowed total. | focus: 2
:::

Fare signature is the idea to name first. The fare signature says kilometres is a number, the tip may be absent, and the successful return is a number. Three Ola kilometres with no tip print narrowed:30, and the same ride with a tip of 5 prints narrowed:35. Pass the text 3. The sample prints rejected, which is the branch that refused to multiply text. A checker would mark that text call if the parameter were number. The guard is what remains after erasure. When you speak, keep parameters separate from the return.

Retire this slip before it becomes a habit. The tip is optional, so any value including text is accepted and then added. Optional means the argument may be missing. It does not mean the argument may be any type. Default only the undefined case to zero, and reject a tip that is not a number. A text tip on an Ola fare should not become a quiet zero, or the rider is undercharged without a trace. Optional means absent or present. Present still has to match the type.

This file is plain Node. A missing optional tip counts as zero, and text kilometres are rejected. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js FareTip.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function fare(km, tip) {
  const extra = tip === undefined ? 0 : tip;
  if (typeof km !== "number" || typeof extra !== "number") return "rejected";
  return "narrowed:" + (km * 10 + extra);
}
console.log(fare(3));
console.log(fare(3, 5));
console.log(fare("3", 5));
```

**Expected output**

```output
narrowed:30
narrowed:35
rejected
```

### 1.2 Default versus a wrong type

:::steps
title: Default versus a wrong type
subtitle: Like Ola and Default versus a wrong type
nodes: Absent | Number | Text
captions: zero | add | stop
pill: ok | focus
step: 1. Absent | When the tip is absent, the extra is zero. | focus: 0
step: 2. Number | A number tip is added into the total. | focus: 1
step: 3. Text | A text tip is rejected. | focus: 2
:::

Give the picture a name before you touch the tools. The name is A default. A default fills the missing argument. It should not quietly rewrite a present value of the wrong type. An Ola caller who omits the tip pays 10 per kilometre. A caller who passes 5 pays that extra on purpose. Compare undefined with a string. Only undefined should take the default in this lesson. That comparison is runtime. The question mark on the parameter is the compile-time way to say the argument may be absent. When you speak, keep absent separate from the wrong type.

Say the trap out loud so you can hear it. Number(tip) is used on everything, so the text five becomes NaN and the total becomes NaN. A conversion that cannot fail loudly hides a bad tip inside a quiet not-a-number result. Test typeof number, or parse and reject NaN, and print rejected for the bad tip. A rider should see a clear error on a bad tip, not a fare of NaN on the Ola receipt. I default only undefined. A present value that is not a number is rejected.

## 2. this

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. In this lesson, it handles a ride fare and a method that tracks kilometres. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: this
subtitle: Like Ola showing the difference between a method call and a bare call
nodes: Call | Bare | Bind
captions: method | throw | back
pill: ok | focus
step: 1. Call | ride.add() sets this to the ride. | focus: 0
step: 2. Bare | A detached function throws in strict mode. | focus: 1
step: 3. Bind | bind brings the object back. | focus: 2
:::

### 2.1 A method call

:::steps
title: A method call
subtitle: Like Ola and A method call
nodes: Call | Bare | Bind
captions: method | throw | back
pill: ok | focus
step: 1. Call | ride.add() sets this to the ride. | focus: 0
step: 2. Bare | A detached function throws in strict mode. | focus: 1
step: 3. Bind | bind brings the object back. | focus: 2
:::

One case you can retell is enough to show that you understand Method this. When you call a function as a method, this is the object before the dot. That is a runtime rule. The Ola ride starts at 4 km. ride.add() prints method:5 because this was the ride. Copy the function to fn and call fn(). The sample prints lost:TypeError under strict mode. bind fixes that call. The next line prints bound:6, which means this was the ride again and the kilometre increased. When you speak, keep a method call separate from a bare call.

Write the wrong move down, then replace it. A this: Ride annotation is trusted to keep this correct inside a timer callback. The annotation is erased. The timer calls the function without the ride in front of the dot. Pass a bound function, or an arrow that reads the ride from the surrounding scope. An Ola meter callback that was not bound throws or updates the wrong target, even if the source mentioned this: Ride. A this annotation helps the checker. bind or an arrow decides the runtime target.

This file is plain Node. A method call sets this, a bare call throws, and bind and an arrow are different fixes. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js RideThis.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
const ride = {
  km: 4,
  add() {
    this.km += 1;
    return this.km;
  },
};
console.log("method:" + ride.add());
let lost = "ok";
try {
  const fn = ride.add;
  fn();
} catch (error) {
  lost = error.name;
}
console.log("lost:" + lost);
console.log("bound:" + ride.add.bind(ride)());
const arrow = () => "arrow:" + ride.km;
console.log(arrow());
```

**Expected output**

```output
method:5
lost:TypeError
bound:6
arrow:6
```

### 2.2 An arrow

:::steps
title: An arrow
subtitle: Like Ola and An arrow
nodes: Outer | Move | Method
captions: ride | same | own
pill: ok | focus
step: 1. Outer | The arrow captures the ride outside it. | focus: 0
step: 2. Move | Putting it in another variable does not change the kilometres it sees. | focus: 1
step: 3. Method | Pulling a method away breaks this. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is An arrow. An arrow does not receive this from the call. It uses the this, or the variables, of the place where it was written. The sample arrow prints arrow:6 because it reads ride.km from the outer variable after the bound call. Pass the arrow to another variable and call it. The printed kilometres stay tied to ride, not to the new variable. That is why arrows are a poor fit for object methods that need their own this, and a good fit for callbacks that need an outer ride. When you speak, keep an arrow callback separate from a method.

In review, hunt for this pattern first. An object method is written as an arrow, then this.km is read and the object is not the target. The arrow closed over the outer this, which is not the ride you hoped to update. Write object methods as methods. Use arrows for callbacks that should see the outer ride variable. An Ola ride object should use add() as a method, and a button callback can be an arrow that calls ride.add(). Methods get this from the call. Arrows keep the surrounding binding.

## 3. Callbacks

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. In this lesson, it handles a ride fare and a method that tracks kilometres. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Callbacks
subtitle: Like Ola showing giving a handler a number and leaving the return alone
nodes: Arg | void | Call
captions: number | ignore | site
pill: ok | focus
step: 1. Arg | The handler receives a fare number. | focus: 0
step: 2. void | void means ignore the return. | focus: 1
step: 3. Call | The call site does not assign the return. | focus: 2
:::

### 3.1 A callback type

:::steps
title: A callback type
subtitle: Like Ola and A callback type
nodes: Arg | void | Call
captions: number | ignore | site
pill: ok | focus
step: 1. Arg | The handler receives a fare number. | focus: 0
step: 2. void | void means ignore the return. | focus: 1
step: 3. Call | The call site does not assign the return. | focus: 2
:::

A callback type is the idea to name first. A callback type says which argument the handler will receive and whether anyone will use what it returns. An Ola pay button can pass a number fare into a handler, and the button does not need a value back. If the handler type says void, a line that stores the call's result is using a value the type told you to ignore. void does not mean the function is forbidden from returning. It means the caller must not depend on that return. When you speak, keep the argument separate from an ignored return.

Retire this slip before it becomes a habit. The click handler is typed as returning a fare number, and the button uses that return to update the screen. Event handlers are usually void. Depending on the return couples the button to a value it may not receive. Let the handler update state itself, or return a result only when the type says the caller will use it. An Ola button can call a void handler with the fare, and the handler sets the receipt without handing a number back. If the callback type is void, I do not read the return. The argument type is the part I rely on.

### 3.2 Call style

:::steps
title: Call style
subtitle: Like Ola and Call style
nodes: Dot | Bare | Fix
captions: method | loose | bind
pill: ok | focus
step: 1. Dot | A call with a dot is method style. | focus: 0
step: 2. Bare | A call without a dot is bare style. | focus: 1
step: 3. Fix | bind makes a bare call behave like a method. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Call style. Call style is the runtime shape of the call: object dot method, or a bare function call, and this follows that shape. An Ola timer that stores ride.add and calls it later is a bare call unless you stored the bound function. Look for a dot at the call, not in the function's birthplace. The call site decides this. TypeScript can check a this parameter at compile time, and that check is erased before the timer runs. When you speak, keep the call site separate from the annotation.

Say the trap out loud so you can hear it. The function is correct in a unit test that calls ride.add(), and it breaks in the button that passes ride.add. The test used method style. The button used bare style. The source text of add did not change. Test the bare call too, and pass ride.add.bind(ride) or a small arrow that calls ride.add(). An Ola pay button should receive a function that still updates the ride when the button calls it with no dot. I test both the method call and the bare call, because this follows the call site.

## 4. How to say it

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. In this lesson, it handles a ride fare and a method that tracks kilometres. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: How to say it
subtitle: Like Ola showing how to put the signature and this in different sentences
nodes: Args | This | Guard
captions: first | second | third
pill: ok | focus
step: 1. Args | First say the arguments and the return. | focus: 0
step: 2. This | Then tie this to the call style. | focus: 1
step: 3. Guard | At the end, name the runtime guard. | focus: 2
:::

### 4.1 Two sentences

:::steps
title: Two sentences
subtitle: Like Ola and Two sentences
nodes: Args | This | Guard
captions: first | second | third
pill: ok | focus
step: 1. Args | First say the arguments and the return. | focus: 0
step: 2. This | Then tie this to the call style. | focus: 1
step: 3. Guard | At the end, name the runtime guard. | focus: 2
:::

One case you can retell is enough to show that you understand Two sentences. One sentence covers the function type. A second sentence covers this, because they fail in different places. You can say an Ola fare takes a number and returns a number, and then say a meter method needs a method call or bind. If your answer only mentions types, add the call-style sentence before you stop. The sample is the evidence: rejected for text kilometres, TypeError for a bare method, and a number after bind. When you speak, keep the function type separate from the call style.

Write the wrong move down, then replace it. A single sentence says TypeScript fixes this, so the interview answer stops there. The checker can warn about a this parameter. It does not sit inside the timer at runtime. Say the checker warns, and say bind or an arrow is what the running callback needs. An Ola callback story is unfinished if you never mention how the button will call the function. Types check the arguments. The call site decides this.

### 4.2 A wrong this

:::steps
title: A wrong this
subtitle: Like Ola and A wrong this
nodes: Test | Button | Both
captions: dot | bare | check
pill: ok | focus
step: 1. Test | A test can pass when it uses a dot. | focus: 0
step: 2. Button | A button can fail when it has no dot. | focus: 1
step: 3. Both | Check both call styles. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The mismatch. The common mismatch is a method that works in a direct test and fails when a button calls the same function later. An Ola pay button that receives ride.add without bind will hit the TypeError path the sample prints as lost:TypeError. Reproduce the button's call in the test: take the function off the object, then call it. Fix it before the button exists. Store the bound function, or store an arrow that calls the method with a dot. When you speak, keep the direct test separate from the button call.

In review, hunt for this pattern first. The catch block hides the TypeError and the screen shows a successful payment. Swallowing the error makes the wrong this look like a completed fare. Let the bare call fail in development, and pass a bound function so the production button does not throw. An Ola receipt should update kilometres only after a call that had the right this, not after a swallowed exception. I do not hide a lost this. I bind the function or call the method with a dot.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A function type names the arguments and the return. | The signature is the compile-time check.
line: Optional means the argument may be absent, not that it may be any type. | The tip may be absent, and it should not be text.
line: A method call sets this to the object before the dot. | A bare call throws in strict mode.
line: An arrow keeps the surrounding binding. | An arrow does not build its own this.
line: If the callback is void, I do not read the return. | The argument is used, and the return is not.
line: I test the method call and the bare call. | A button often calls without a dot.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The shape of a function.** Fare signature is the idea to name first. The fare signature says kilometres is a number, the tip may be absent, and the successful return is a number. Three Ola kilometres with no tip print narrowed:30, and the same ride with a tip of 5 prints narrowed:35. Pass the text 3. The sample prints rejected, which is the branch that refused to multiply text. A checker would mark that text call if the parameter were number. The guard is what remains after erasure. When you speak, keep parameters separate from the return.
- **2. this.** One case you can retell is enough to show that you understand Method this. When you call a function as a method, this is the object before the dot. That is a runtime rule. The Ola ride starts at 4 km. ride.add() prints method:5 because this was the ride. Copy the function to fn and call fn(). The sample prints lost:TypeError under strict mode. bind fixes that call. The next line prints bound:6, which means this was the ride again and the kilometre increased. When you speak, keep a method call separate from a bare call.
- **3. Callbacks.** A callback type is the idea to name first. A callback type says which argument the handler will receive and whether anyone will use what it returns. An Ola pay button can pass a number fare into a handler, and the button does not need a value back. If the handler type says void, a line that stores the call's result is using a value the type told you to ignore. void does not mean the function is forbidden from returning. It means the caller must not depend on that return. When you speak, keep the argument separate from an ignored return.
- **4. How to say it.** One case you can retell is enough to show that you understand Two sentences. One sentence covers the function type. A second sentence covers this, because they fail in different places. You can say an Ola fare takes a number and returns a number, and then say a meter method needs a method call or bind. If your answer only mentions types, add the call-style sentence before you stop. The sample is the evidence: rejected for text kilometres, TypeError for a bare method, and a number after bind. When you speak, keep the function type separate from the call style.

## Practice Questions

1. What does a function type write down?

:::answer
**Answer:** A function type writes the parameter types and the return type, so a call cannot pass the wrong value.

1. Kilometres should be a number.
2. The return should also be a number when the fare is a number.
3. Text kilometres are rejected in the sample.

**Edges:** If the signature is any, the body can be careful while the caller stays unsafe.
:::

2. What does an optional parameter mean?

:::answer
**Answer:** An optional parameter may be omitted, and the function needs a clear default for that case.

1. When the tip is omitted, the extra amount is zero.
2. When the tip is 5, the total is 35 for three kilometres.
3. A default and a wrong type are not the same thing.

**Edges:** Treating a text tip as zero is a hidden bug.
:::

3. What is this during a method call?

:::answer
**Answer:** A method call sets this to that object, and a bare call throws in strict mode.

1. The first ride.add call prints method:5.
2. The detached function throws a TypeError.
3. bind hands that same object back.

**Edges:** this is not set automatically by a compile-time annotation.
:::

4. Where does an arrow function get this?

:::answer
**Answer:** An arrow does not create its own this. It uses the binding from the surrounding scope.

1. The sample arrow reads ride.km.
2. Storing it in another variable does not change the target.
3. Pulling a method away breaks the target.

**Edges:** Binding an arrow later does not give it a new this.
:::

5. What does a callback type check?

:::answer
**Answer:** A callback type says what the argument will be and whether the return will be used.

1. A click handler can receive a fare number.
2. void means the return is ignored.
3. Do not assign the return when the type is void.

**Edges:** A void function may still return a value, and the caller should not read it.
:::

6. What happens to this at compile time?

:::answer
**Answer:** A this annotation informs the checker, but the real this is created at runtime by the call style.

1. ride.add() is method style.
2. fn() is bare style and throws in strict mode.
3. The annotation is erased, and the call style remains.

**Edges:** A correct annotation does not save a wrong call at runtime.
:::

## Assignment

Write one small file yourself today and run it. Write a fare function that turns 3 km into 30 when the tip is omitted, and into 35 when the tip is 5. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Ola. It is your practice, so do not invent a private number.

## Q&A

:::qa
Why keep parameters and the return as separate parts of the type?
---
The direct answer is this. A function type writes the parameter types and the return type, so a call cannot pass the wrong value. Kilometres should be a number. A small Ola scene makes the point concrete. The return should also be a number when the fare is a number. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. If the signature is any, the body can be careful while the caller stays unsafe. It matters because a later review gets stuck on this part. Text kilometres are rejected in the sample. If that part is missing, the happy path still sounds fine and the review fails later. When you write a fare function, keep kilometres as a number and stop text before the math.
:::

:::qa
What should fare do when the caller omits the tip?
---
The direct answer is this. An optional parameter may be omitted, and the function needs a clear default for that case. When the tip is omitted, the extra amount is zero. A small Ola scene makes the point concrete. When the tip is 5, the total is 35 for three kilometres. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Treating a text tip as zero is a hidden bug. It matters because a later review gets stuck on this part. A default and a wrong type are not the same thing. If that part is missing, the happy path still sounds fine and the review fails later. When a tip arrives, narrow it to a number, or return rejected.
:::

:::qa
Why does this break when you pull a function off its object?
---
The direct answer is this. A method call sets this to that object, and a bare call throws in strict mode. The first ride.add call prints method:5. A small Ola scene makes the point concrete. The detached function throws a TypeError. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. this is not set automatically by a compile-time annotation. It matters because a later review gets stuck on this part. bind hands that same object back. If that part is missing, the happy path still sounds fine and the review fails later. When you need a callback, use bind or an arrow that closes over the ride.
:::

:::qa
What is the difference in this between an arrow and a method?
---
The direct answer is this. An arrow does not create its own this. It uses the binding from the surrounding scope. The sample arrow reads ride.km. A small Ola scene makes the point concrete. Storing it in another variable does not change the target. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Binding an arrow later does not give it a new this. It matters because a later review gets stuck on this part. Pulling a method away breaks the target. If that part is missing, the happy path still sounds fine and the review fails later. When you write an object method, use a normal method. When you need an outer value, use an arrow.
:::

:::qa
Why should you not take a value from a callback typed as void?
---
The direct answer is this. A callback type says what the argument will be and whether the return will be used. A click handler can receive a fare number. A small Ola scene makes the point concrete. void means the return is ignored. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A void function may still return a value, and the caller should not read it. It matters because a later review gets stuck on this part. Do not assign the return when the type is void. If that part is missing, the happy path still sounds fine and the review fails later. When a button builds a fare, pass the handler a number and do not capture its return.
:::

:::qa
Why is a this annotation different from runtime this?
---
The direct answer is this. A this annotation informs the checker, but the real this is created at runtime by the call style. ride.add() is method style. A small Ola scene makes the point concrete. fn() is bare style and throws in strict mode. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A correct annotation does not save a wrong call at runtime. It matters because a later review gets stuck on this part. The annotation is erased, and the call style remains. If that part is missing, the happy path still sounds fine and the review fails later. When you register a callback, use bind so the call style stays like a method.
:::

