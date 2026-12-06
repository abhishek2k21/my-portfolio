---
title: "async and await"
slug: async-await
section: javascript
code: js
description: "An async function returns a promise. await reads its value."
tags: [javascript, async, await, promise]
---

## Introduction

An async function always returns a promise. await, inside that function, reads the promise's value. await Promise.resolve("confirmed") gives the string confirmed, not a promise object. It pauses only that function on that line. The rest of the file can still do sync work during that wait, until another await. The sample calls main() and confirmed prints. The promise chapter read this value in a then callback. await keeps it in a variable.

Two awaits, one after the other, run in source order. First ticket, then seat. Both are Promise.resolve, and the second still does not start until the first await finishes. try and catch take a rejection inside the function, instead of .catch. The sample is the success path. The error path is in the assignment. The files run in Node. await at the top level works only when the file is a module. We keep await inside an async function main.

## 1. An async function

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC jaisa ticket flow pehle ticket status phir seat status await kar sakta hai. Yeh IRCTC ka private booking code nahi hai, sirf seekhne ka example hai.
en: A ticket flow like IRCTC can await a ticket status and then a seat status. This is a teaching example, not private booking code from IRCTC.
:::

:::steps
title: An async function
subtitle: Like IRCTC showing a ticket status
nodes: async | return | caller
captions: mark | wraps | then
pill: ok | focus
step: 1. Mark | async marks the function. | focus: 0
step: 2. Return | return wraps the value in a promise. | focus: 1
step: 3. Caller | The caller can attach then. | focus: 2
:::

### 1.1 Always a promise

:::steps
title: Always a promise
subtitle: Like IRCTC and Always a promise
nodes: async | return | caller
captions: mark | wraps | then
pill: ok | focus
step: 1. Mark | async marks the function. | focus: 0
step: 2. Return | return wraps the value in a promise. | focus: 1
step: 3. Caller | The caller can attach then. | focus: 2
:::

If you call async function main() { return "confirmed"; }, you do not get a string. You get a promise. main().then((value) => console.log(value)) will print confirmed, after the current lines, as in the promise chapter. The sample uses await inside, and the print is inside too, so the output is only confirmed. From the outside, the return of main() is a promise that will fulfill. A throw inside an async function rejects that promise. The sample does not throw.

An async arrow also works: const main = async () => { ... }. The rule is the same. A class method can be async: async load() {}. this is still the instance, because this is not an arrow. The sample is a normal async function. Declare it first, then call main(). Without the call, the definition prints nothing. That is the same as the functions chapter: the definition is separate from the call.

### 1.2 await only inside

:::steps
title: await only inside
subtitle: Like IRCTC and await only inside
nodes: Inside | Outside | Module
captions: ok | syntax error | top await
pill: ok | focus
step: 1. Inside | await is valid inside an async function. | focus: 0
step: 2. Outside | await in a normal function is a syntax error. | focus: 1
step: 3. Module | await at the top of a file needs a module. | focus: 2
:::

Writing await outside an async function is a syntax error, unless the file is an ES module. The course .js files run as scripts, not modules, so there is no top-level await. We keep await inside main and call main() on the last line. If you write await in a normal function by mistake, the file will not start. That is why the sample starts with async function main, after the comment. The output confirmed appears when the call happens.

await also wraps a non-promise value with Promise.resolve. await 5 gives the number 5. await "ticket" gives the string ticket. The sample keeps Promise.resolve explicitly so you see a promise. In the assignment you can try await "ticket". The result is the same string. Even when it is not a promise, await behaves like a pause for the current function, so the order stays consistent. The second file shows two awaits.

Inside an async function, await reads the value of Promise.resolve and prints confirmed.

```js Await.js run
// await reads a resolved promise inside an async function
async function main() {
  const status = await Promise.resolve("confirmed");
  console.log(status);
}
main();
```

**Expected output**

```output
confirmed
```

## 2. Two awaits

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC jaisa ticket flow pehle ticket status phir seat status await kar sakta hai. Yeh IRCTC ka private booking code nahi hai, sirf seekhne ka example hai.
en: A ticket flow like IRCTC can await a ticket status and then a seat status. This is a teaching example, not private booking code from IRCTC.
:::

:::steps
title: Two awaits
subtitle: Like IRCTC showing ticket then seat
nodes: First | Second | Print
captions: ticket | seat | two lines
pill: ok | focus
step: 1. First | The first await gives ticket. | focus: 0
step: 2. Second | The second await gives seat after that. | focus: 1
step: 3. Print | Both prints are in that order. | focus: 2
:::

### 2.1 Source order

:::steps
title: Source order
subtitle: Like IRCTC and Source order
nodes: First | Second | Print
captions: ticket | seat | two lines
pill: ok | focus
step: 1. First | The first await gives ticket. | focus: 0
step: 2. Second | The second await gives seat after that. | focus: 1
step: 3. Print | Both prints are in that order. | focus: 2
:::

Sequence.js awaits ticket, then seat, then prints both. The output is ticket, seat. The second await does not reach its line early. That is sequential flow. If you want both to start together, build both promises first, then await: const a = Promise.resolve("ticket"); const b = Promise.resolve("seat"); then await a; await b. On already resolved promises the difference is small. On real slow work, starting first saves time. The sample is already resolved, so showing the order is enough.

If you put console.log between the awaits, the first print happens before the second await. The sample prints after both awaits, so the two lines arrive together, ticket then seat. In the assignment, put a log in the middle and look. The ticket value is still first. await pauses the function, not the arguments. In one line, await a + await b does a first, then b. Left to right. The sample keeps separate lines so reading is easy.

Two awaits in one function run in source order. First ticket, then seat.

```js Sequence.js run
// Two awaits in one function print in source order
async function main() {
  const first = await Promise.resolve("ticket");
  const second = await Promise.resolve("seat");
  console.log(first);
  console.log(second);
}
main();
```

**Expected output**

```output
ticket
seat
```

### 2.2 Start together

:::steps
title: Start together
subtitle: Like IRCTC and Start together
nodes: Build | Await | Both
captions: two promises | later | already running
pill: ok | focus
step: 1. Build | Build both promises first. | focus: 0
step: 2. Await | Then await. | focus: 1
step: 3. Both | Both are already running. | focus: 2
:::

It is the wrong picture that work starts only when you write await, if the promise was built earlier. Work starts when the promise is created. await is only the wait for the value. So const p = fetch(url) starts it, and a later await reads the result. This course has no fetch, because a network output is not fixed. Promise.resolve gives the value at once. Keep the picture: start is separate, wait is separate. The sample shows the wait. The start already happened inside resolve.

Promise.all([a, b]) gives both results in one await, as an array. If one rejects, all rejects. The sample does not use all. It shows two awaits. When order matters, use separate awaits. When you need both and order does not matter, use all. A seat means nothing without a ticket, so sequence is right. Two independent prices can use all. That is a design question, not a syntax question.

## 3. try and catch

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC jaisa ticket flow pehle ticket status phir seat status await kar sakta hai. Yeh IRCTC ka private booking code nahi hai, sirf seekhne ka example hai.
en: A ticket flow like IRCTC can await a ticket status and then a seat status. This is a teaching example, not private booking code from IRCTC.
:::

:::steps
title: try and catch
subtitle: Like IRCTC showing a declined ticket
nodes: try | await | catch
captions: wrap | may reject | message
pill: ok | focus
step: 1. try | Keep await inside try. | focus: 0
step: 2. await | A rejected promise behaves like a throw. | focus: 1
step: 3. catch | catch can read the message. | focus: 2
:::

### 3.1 A rejection inside

:::steps
title: A rejection inside
subtitle: Like IRCTC and A rejection inside
nodes: try | await | catch
captions: wrap | may reject | message
pill: ok | focus
step: 1. try | Keep await inside try. | focus: 0
step: 2. await | A rejected promise behaves like a throw. | focus: 1
step: 3. catch | catch can read the message. | focus: 2
:::

async function main() { try { await Promise.reject(new Error("declined")); } catch (error) { console.log(error.message); } } will print declined. await on a rejected promise goes to catch like a throw. It is the same reason as .catch, with syntax inside the function. The sample is success. This pattern is for the assignment. Without try, the rejection rejects the promise of main(). The caller needs catch. The sample does not attach a caller catch, so it keeps the success path.

After catch, the function can continue. You can return a default. The sample does not. finally is for cleanup, such as releasing a lock. Do not return from finally, as in the promise chapter. One try can hold many awaits. The first reject skips the rest of the awaits. In a sequence, if the ticket rejects, the seat await does not run. That is what you want when the second depends on the first.

### 3.2 The caller can see it too

:::steps
title: The caller can see it too
subtitle: Like IRCTC and The caller can see it too
nodes: main | promise | catch
captions: returns | rejects | outside
pill: ok | focus
step: 1. main | main() returns a promise. | focus: 0
step: 2. Promise | An inner rejection rejects that promise. | focus: 1
step: 3. Catch | An outside .catch can take it too. | focus: 2
:::

If there is no try, main().catch((error) => console.log(error.message)) can take declined from outside. Do not attach catch in both places or you handle it twice. Either try inside, or catch outside. The sample does neither, because it is success. In the assignment, keep try inside and print the message. Remove an outside catch. An unhandled rejection is the same warning as in the promise chapter.

The return value of an async function goes inside the promise. return await promise and return promise often give the caller the same result. return await inside try is useful because the rejection is caught by that try. return promise does not let that try catch a rejection that happens outside. The sample does not return. It prints. When you want to give the value out, keep return await inside the try.

## 4. A small file

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC jaisa ticket flow pehle ticket status phir seat status await kar sakta hai. Yeh IRCTC ka private booking code nahi hai, sirf seekhne ka example hai.
en: A ticket flow like IRCTC can await a ticket status and then a seat status. This is a teaching example, not private booking code from IRCTC.
:::

:::steps
title: A small file
subtitle: Like IRCTC showing one main
nodes: Comment | async | call
captions: first line | function | last line
pill: ok | focus
step: 1. Comment | The first line is a comment. | focus: 0
step: 2. async | The function is async and await is inside. | focus: 1
step: 3. Call | The last line is main(). | focus: 2
:::

### 4.1 One main

:::steps
title: One main
subtitle: Like IRCTC and One main
nodes: Comment | async | call
captions: first line | function | last line
pill: ok | focus
step: 1. Comment | The first line is a comment. | focus: 0
step: 2. async | The function is async and await is inside. | focus: 1
step: 3. Call | The last line is main(). | focus: 2
:::

Every sample has this shape. A comment, async function main, await Promise.resolve inside, console.log, then main(). That keeps the output stable. If you add an extra log in the middle, the expected output changes. Run the course file as it is, then experiment in a copy. Await.js gives confirmed. Sequence.js gives ticket and seat. Both are success only. Try the error in a separate copy so the expected file does not break.

One async function can await another. Inside main(), await load() when load is also async. That is still one chain. The sample keeps one function. Two functions are for when the jobs differ: one ticket, one seat. In the assignment you can build a separate function and await it from main. Keep the output the same. The split makes reading easier. It does not change the order.

### 4.2 The name in the next chapter

:::steps
title: The name in the next chapter
subtitle: Like IRCTC and The name in the next chapter
nodes: Pause | Rest of file | Name
captions: this function | can continue | later
pill: ok | focus
step: 1. Pause | await pauses this function. | focus: 0
step: 2. Rest of file | Other sync code can run in between. | focus: 1
step: 3. Name | The name of that queue is in the next chapter. | focus: 2
:::

The lines after await are the later lines of that function. Other lines in the file, written after the main() call, can run first. The sample has no line after main(), so you only see the print inside. The next chapter will put logs before and after main() and the order will look different. For now, learn the order inside one function: first await, then the second, then the print. Interleaving with the outside is the next page.

async/await does not remove promises. It reads the same promise. then still works if you attach it from outside. Both styles live in one codebase. Write await in a new function. Leave an old chain until you have read it. The sample keeps await. The promise chapter kept then. Both outputs are deterministic. Remember the three strings confirmed, ticket, and seat.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: An async function always returns a promise. | An async function always returns a promise.
line: await reads the value, not the promise object. | await reads the value, not the promise object.
line: await pauses that function, not the whole file. | await pauses that function, not the whole file.
line: Two awaits run in source order. | Two awaits run in source order.
line: A rejected await goes to catch like a throw. | A rejected await goes to catch like a throw.
line: Start the promise before you await it if you want work to overlap. | Build the promise first, then await, if work should overlap.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. An async function.** If you call async function main() { return "confirmed"; }, you do not get a string. You get a promise. main().then((value) => console.log(value)) will print confirmed, after the current lines, as in the promise chapter. The sample uses await inside, and the print is inside too, so the output is only confirmed. From the outside, the return of main() is a promise that will fulfill. A throw inside an async function rejects that promise. The sample does not throw.
- **2. Two awaits.** Sequence.js awaits ticket, then seat, then prints both. The output is ticket, seat. The second await does not reach its line early. That is sequential flow. If you want both to start together, build both promises first, then await: const a = Promise.resolve("ticket"); const b = Promise.resolve("seat"); then await a; await b. On already resolved promises the difference is small. On real slow work, starting first saves time. The sample is already resolved, so showing the order is enough.
- **3. try and catch.** async function main() { try { await Promise.reject(new Error("declined")); } catch (error) { console.log(error.message); } } will print declined. await on a rejected promise goes to catch like a throw. It is the same reason as .catch, with syntax inside the function. The sample is success. This pattern is for the assignment. Without try, the rejection rejects the promise of main(). The caller needs catch. The sample does not attach a caller catch, so it keeps the success path.
- **4. A small file.** Every sample has this shape. A comment, async function main, await Promise.resolve inside, console.log, then main(). That keeps the output stable. If you add an extra log in the middle, the expected output changes. Run the course file as it is, then experiment in a copy. Await.js gives confirmed. Sequence.js gives ticket and seat. Both are success only. Try the error in a separate copy so the expected file does not break.

## Practice Questions

1. What does await Promise.resolve("confirmed") give?

:::answer
**Answer:** The string confirmed, not a promise object.

1. It must be inside an async function.
2. The sample prints confirmed.
3. Without the main() call there is no print.

**Edges:** await 5 also gives the number 5.
:::

2. What does an async function give the caller?

:::answer
**Answer:** Always a promise, even if you return a string.

1. A throw rejects that promise.
2. You can attach then outside.
3. The sample keeps the print inside.

**Edges:** Without async, await is a syntax error.
:::

3. Why do the two awaits in the sample not start together?

:::answer
**Answer:** The second await is on the next line. That line runs only after the first finishes.

1. The output is ticket then seat.
2. Build both promises first if you want them to start together.
3. Promise.all stops on one reject.

**Edges:** On an already resolved promise the difference is small.
:::

4. How does a rejected await reach catch?

:::answer
**Answer:** It goes into that try like a throw.

1. try wraps the await.
2. error.message can be declined.
3. Without try, the caller's promise rejects.

**Edges:** Catch in two places is a double handle.
:::

5. Why keep return await inside try?

:::answer
**Answer:** So the rejection arrives in that try's catch. A plain return of the promise rejects outside that try.

1. The sample does not return.
2. Do not return from finally.
3. The first reject skips the remaining awaits.

**Edges:** Top-level await needs a module.
:::

6. When does a line after main() run?

:::answer
**Answer:** If it is sync, it can run before the part after await inside. The sample has no such line.

1. await pauses only that function.
2. The next chapter will show that order.
3. For now the inside order is ticket then seat.

**Edges:** An extra log changes the expected output.
:::

## Assignment

Run Await.js and match confirmed. Run Sequence.js and match ticket, seat. Put a console.log in the middle and see that the first value can print before the second await, then put the file back like the sample. In a separate copy, put await Promise.reject(new Error("declined")) in try catch and print declined. Without try, attach a caller catch and then remove it to see the warning. In a note, write that async always returns a promise and await pauses that function.

## Q&A

:::qa
What does an async function return?
---
Always a promise. return "confirmed" does not give the caller a string. The promise fulfills with that string. A throw rejects that promise.

The sample awaits inside and prints, so the output is confirmed. From the outside, the result of main() is a promise. Without the call, nothing prints.
:::

:::qa
Why does await not give the promise object?
---
await pulls the value out. await of Promise.resolve("confirmed") is the string confirmed. A non-promise is also wrapped with Promise.resolve and becomes the value.

This is valid only inside an async function, not at the top of a script file. The sample keeps it inside main. Top-level await needs a module.
:::

:::qa
What is the order of two awaits?
---
Source order. First ticket, then seat. The second line does not run early. The output is ticket, seat.

If you want them to start together, build the promises first, then await, or use Promise.all. If the seat depends on the ticket, sequence is right.
:::

:::qa
How do you catch a rejection from await?
---
await inside try, error.message in catch. It is like a throw. Without try, the async function's promise rejects and the caller attaches catch.

Do not handle it in two places. Do not return from finally. The first reject skips the remaining awaits when they are in that same try.
:::

:::qa
Why does await not pause the whole file?
---
It pauses only that async function on that line. Sync lines after the main() call can run first. The sample has no such line.

The next chapter will show that order with logs. The inside order for now is ticket then seat. An extra log changes the expected output.
:::

:::qa
Does async/await replace promises?
---
No. await reads the same promise's value. You can still attach then outside. The async function itself returns a promise.

Write await in new code. Read an old then chain and leave it. The sample prints the three strings confirmed, ticket, and seat.
:::

