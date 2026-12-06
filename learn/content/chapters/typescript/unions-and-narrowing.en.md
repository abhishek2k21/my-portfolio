---
title: "Unions and narrowing"
slug: unions-and-narrowing
section: typescript
code: js
description: "One value can have several shapes. typeof, equality, and the in operator leave one shape. That is narrowing."
tags: [typescript, union, narrowing, discriminant]
---

## Introduction

Give the picture a name before you touch the tools. The name is A union. A union means a value may be one of several types, and the checker keeps every possibility until you narrow it. A PhonePe amount might be a number of rupees or a UPI object, and both stay possible until a test runs. Before the if, name every shape you still believe. After the if, only one name should remain. The union is a compile-time list. The if is a runtime test. The sample prints the shape that the test kept. When you speak, keep the list of shapes separate from the branch you kept.

Say the trap out loud so you can hear it. Code reads a UPI id on a value that might still be a plain number. The field exists on only one member of the union, so the other members do not have it. Narrow with typeof or in, and read the field only inside the matching branch. The sample prints rejected for the string cash, because cash matches neither a number nor a known object shape. I narrow a union before I read a field that belongs to only one member.

## 1. Several shapes

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a payment status that is paid, failed, or pending. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Several shapes
subtitle: Like PhonePe showing how one payment can be several shapes
nodes: Or | Both | One
captions: two types | open | after
pill: ok | focus
step: 1. Or | A union means one type or another. | focus: 0
step: 2. Both | Both shapes stay open before a test. | focus: 1
step: 3. One | One shape remains after the test. | focus: 2
:::

### 1.1 What a union means

:::steps
title: What a union means
subtitle: Like PhonePe and What a union means
nodes: Or | Both | One
captions: two types | open | after
pill: ok | focus
step: 1. Or | A union means one type or another. | focus: 0
step: 2. Both | Both shapes stay open before a test. | focus: 1
step: 3. One | One shape remains after the test. | focus: 2
:::

Union syntax is the idea to name first. You can think of a union as a list joined by or, such as number or a payment object. A PhonePe screen can receive 80 as a number or an object that carries a UPI id. If a line reads a field that only the object has, that line must sit under a test. At compile time the checker remembers the whole list. At runtime only the actual value exists, which is why the test is still required. When you speak, keep the whole list separate from the actual value.

Retire this slip before it becomes a habit. A union is treated as an intersection, so the code expects every field of every member at once. The word or got replaced in the reader's head by and, and then every shape looks required. Say or out loud. A value is one member at a time, never the sum of all members. A payment is not a number and a UPI id together. It is a number or an object that has the id. A union is or. Only one member is present, so I narrow before I use a member's field.

### 1.2 A literal status

:::steps
title: A literal status
subtitle: Like PhonePe and A literal status
nodes: paid | failed | pending
captions: id | reason | wait
pill: ok | focus
step: 1. paid | The paid branch prints the payment id. | focus: 0
step: 2. failed | The failed branch prints the reason. | focus: 1
step: 3. pending | The pending branch prints only a wait label. | focus: 2
:::

Give the picture a name before you touch the tools. The name is A literal union. A literal union lists exact values, such as paid, failed, and pending, instead of every possible string. A PhonePe result with kind paid prints narrowed:paid:p9, and kind failed prints the bank reason. Pass a kind that is not in the list only in your head. A checker would mark that call before a run. Equality on kind is the narrow. Inside the paid branch the id is safe to read, and the reason is not part of that shape. When you speak, keep any string separate from three literals.

Say the trap out loud so you can hear it. The pending branch still reads a reason field that only the failed shape has. All three objects were stored in one mental bag, so every field looked available. Read id only when kind is paid, and read reason only when kind is failed. The sample's pending line prints narrowed:pending and does not touch an id or a reason. A literal kind narrows the object. I only read the fields that belong to that kind.

This file is plain Node. The kind field picks the branch, and the print is that branch's result. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js StatusLabel.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function read(result) {
  if (result.kind === "paid") return "narrowed:paid:" + result.id;
  if (result.kind === "failed") return "narrowed:failed:" + result.reason;
  return "narrowed:pending";
}
console.log(read({ kind: "paid", id: "p9" }));
console.log(read({ kind: "failed", reason: "bank" }));
console.log(read({ kind: "pending" }));
```

**Expected output**

```output
narrowed:paid:p9
narrowed:failed:bank
narrowed:pending
```

## 2. Tools for narrowing

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a payment status that is paid, failed, or pending. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Tools for narrowing
subtitle: Like PhonePe showing how typeof and equality pick a branch
nodes: Value | typeof | Math
captions: in | tag | inside
pill: ok | focus
step: 1. Value | The value might be a number or an object. | focus: 0
step: 2. typeof | typeof reports the tag at runtime. | focus: 1
step: 3. Math | The math lives only inside the number branch. | focus: 2
:::

### 2.1 typeof

:::steps
title: typeof
subtitle: Like PhonePe and typeof
nodes: Value | typeof | Math
captions: in | tag | inside
pill: ok | focus
step: 1. Value | The value might be a number or an object. | focus: 0
step: 2. typeof | typeof reports the tag at runtime. | focus: 1
step: 3. Math | The math lives only inside the number branch. | focus: 2
:::

One case you can retell is enough to show that you understand typeof narrowing. typeof narrowing uses a runtime tag, such as number or string, to choose the branch that may use the value. A PhonePe amount of 80 prints narrowed:number:80, which means the numeric branch was the one that ran. Move the arithmetic above the if in your mind. That version can concatenate or throw, so it does not belong there. typeof sees the value, not the erased annotation. It is the runtime partner of a compile-time union. When you speak, keep the tag separate from the annotation.

Write the wrong move down, then replace it. typeof object is treated as proof that the value has a upi field. Arrays and many other values also report object, so the tag is wider than one shape. After typeof object, test a specific field with in, or test a kind literal. A card object and a UPI object are both objects, so a second test has to split them. typeof number is a tight narrow. typeof object still needs a second test.

### 2.2 The in operator

:::steps
title: The in operator
subtitle: Like PhonePe and The in operator
nodes: Object | in | Read
captions: maybe | field | after
pill: ok | focus
step: 1. Object | First learn whether the value is an object. | focus: 0
step: 2. in | in reports that the field is on that object. | focus: 1
step: 3. Read | Read the field only in that branch. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is in narrowing. The in operator asks whether a property name exists on an object, which narrows to the shape that has that property. A PhonePe value with upi prints narrowed:upi:asha@bank, and a value with last4 prints the card branch. Read upi only after in confirms it. The sample's rejected line is the string that has neither field. This is still runtime. A checker uses the same test to drop the other members of the union for the lines inside the block. When you speak, keep a property test separate from a field read.

In review, hunt for this pattern first. in is used on a number, or the result is ignored and the field is read anyway. The test and the read got separated, so the narrow does not cover the line that needs it. Confirm the value is an object, use in, and keep the property read inside that block. The string cash is rejected in the sample because it fails the object tests before any field is read. I use in only on objects, and I read the field inside the true branch.

This file is plain Node. typeof and the in operator give different shapes different prints. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js PayShape.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function route(value) {
  if (typeof value === "number") return "narrowed:number:" + value;
  if (value && typeof value === "object" && "upi" in value) return "narrowed:upi:" + value.upi;
  if (value && typeof value === "object" && "last4" in value) return "narrowed:card:" + value.last4;
  return "rejected";
}
console.log(route(80));
console.log(route({ upi: "asha@bank" }));
console.log(route({ last4: "4242" }));
console.log(route("cash"));
```

**Expected output**

```output
narrowed:number:80
narrowed:upi:asha@bank
narrowed:card:4242
rejected
```

## 3. A tagged union

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a payment status that is paid, failed, or pending. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: A tagged union
subtitle: Like PhonePe showing how a kind field selects the whole shape
nodes: Tag | Paid | Failed
captions: kind | id | reason
pill: ok | focus
step: 1. Tag | kind is the tag that names the shape. | focus: 0
step: 2. Paid | The paid shape has an id. | focus: 1
step: 3. Failed | The failed shape has a reason. | focus: 2
:::

### 3.1 The discriminant

:::steps
title: The discriminant
subtitle: Like PhonePe and The discriminant
nodes: Tag | Paid | Failed
captions: kind | id | reason
pill: ok | focus
step: 1. Tag | kind is the tag that names the shape. | focus: 0
step: 2. Paid | The paid shape has an id. | focus: 1
step: 3. Failed | The failed shape has a reason. | focus: 2
:::

A discriminant is the idea to name first. A discriminant is a shared field, often called kind, whose literal value picks the rest of the object. PhonePe paid carries an id, failed carries a reason, and pending carries neither, which the sample prints as three different lines. Look at one object and cover the other fields. The kind alone should tell you which fields remain. This is easier to narrow than a union of unrelated objects, because one equality test selects the whole shape. When you speak, keep the tag separate from the other fields.

Retire this slip before it becomes a habit. Two shapes share the field name status, but one uses paid and the other uses success for the same idea. The narrow compares exact literals, so a synonym never enters the paid branch. Pick one literal per state and use it in every shape and every check. If a server sends success while the code checks paid, the payment falls through to the wrong branch. A discriminant works when every writer and every reader share the same literals.

### 3.2 The leftover case

:::steps
title: The leftover case
subtitle: Like PhonePe and The leftover case
nodes: Cases | Else | Log
captions: three | leftover | seen
pill: ok | focus
step: 1. Cases | Handle the three cases by name. | focus: 0
step: 2. Else | Else is where an unexpected value arrives. | focus: 1
step: 3. Log | Do not drop an unexpected value in silence. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Exhaustiveness. Exhaustiveness means every member of the union has a branch, so a forgotten status cannot pass in silence. A PhonePe handler that names paid, failed, and pending has no quiet path left for those three literals. Add a fourth status in your head, such as refunded. A careful checker marks the missing branch at compile time. At runtime a default branch can still log an unexpected value, because the network may send a literal you have never listed. When you speak, keep listed members separate from a surprise from outside.

Say the trap out loud so you can hear it. The default branch returns success so the UI never looks stuck. A quiet success hides a new status, and the user sees paid when the payment is something else. Make the default visible. Log it, show a pending state, or return an error the UI can explain. A refunded payment that falls into a fake paid branch would tell the user the money has settled. Handle every known literal, and make the unknown leftover visible instead of calling it success.

## 4. A narrow that does not count

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a payment status that is paid, failed, or pending. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: A narrow that does not count
subtitle: Like PhonePe showing which test actually shrinks the branch
nodes: Look | Keep | Move
captions: shape | branch | inside
pill: ok | focus
step: 1. Look | Look at the test and ask whether the shapes got fewer. | focus: 0
step: 2. Keep | Read a field only after the list has shrunk. | focus: 1
step: 3. Move | If the read is outside, move it inside. | focus: 2
:::

### 4.1 A test that does not narrow

:::steps
title: A test that does not narrow
subtitle: Like PhonePe and A test that does not narrow
nodes: Look | Keep | Move
captions: shape | branch | inside
pill: ok | focus
step: 1. Look | Look at the test and ask whether the shapes got fewer. | focus: 0
step: 2. Keep | Read a field only after the list has shrunk. | focus: 1
step: 3. Move | If the read is outside, move it inside. | focus: 2
:::

One case you can retell is enough to show that you understand A real narrow. A real narrow removes at least one member of the union for the lines that follow the test. A PhonePe check for kind paid removes failed and pending from the next lines, so id is the field that remains. Count the shapes before the if and after it. If the count does not drop, you did not narrow. A comment that says we know this is paid does not change the union. Only a test the checker understands can do that. When you speak, keep a comment separate from a test.

Write the wrong move down, then replace it. The code assigns the value to a new name and hopes the new name has a smaller type. A new binding copies the same union unless a test stands between them. Put the test first, then use the value in that block, or assign from inside the block. Copying a payment into current does not make current paid. The kind test is what does that. Renaming a value does not narrow it. A test that removes a member does.

### 4.2 Safe work stays inside

:::steps
title: Safe work stays inside
subtitle: Like PhonePe and Safe work stays inside
nodes: If | Body | After
captions: test | safe | wide
pill: ok | focus
step: 1. If | The test is written above the work. | focus: 0
step: 2. Body | The safe read sits inside the body. | focus: 1
step: 3. After | After the block the union can be wide again. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Scope of a narrow. A narrow lasts for the block it guards, and the lines after the block see the wide union again. A PhonePe receipt may format an id inside the paid block, and it must not format that id after the block ends. Draw a box around the if body. Every field read that needs the narrow has to sit inside the box. This is the same rule as the price addition from the first chapter. The safe work lives inside the branch that proved the type. When you speak, keep inside the block separate from after the block.

In review, hunt for this pattern first. A helper is called with the wide union, and the helper assumes the value is already paid. The narrow was proved in the caller, but it was not passed down as a paid-only argument. Call the helper from inside the paid branch, or give the helper its own kind test. A receipt helper that reads id must be called only when kind is paid, or it must check kind itself. A narrow does not leak into a helper. The helper needs the test, or the call sits inside the branch.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A union means or, not every field at once. | One member is present. The fields do not all arrive together.
line: I compare kind before I read id or reason. | The kind is checked first, and the field comes after.
line: typeof number is tight, and typeof object needs a second test. | The object tag is very wide.
line: I use in only on objects, inside the true branch. | Read the field when the test is true.
line: Every known status gets a branch. | A hidden status should not slip through review.
line: A comment does not narrow a value. | Only a test removes a member. A comment does not.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Several shapes.** Union syntax is the idea to name first. You can think of a union as a list joined by or, such as number or a payment object. A PhonePe screen can receive 80 as a number or an object that carries a UPI id. If a line reads a field that only the object has, that line must sit under a test. At compile time the checker remembers the whole list. At runtime only the actual value exists, which is why the test is still required. When you speak, keep the whole list separate from the actual value.
- **2. Tools for narrowing.** One case you can retell is enough to show that you understand typeof narrowing. typeof narrowing uses a runtime tag, such as number or string, to choose the branch that may use the value. A PhonePe amount of 80 prints narrowed:number:80, which means the numeric branch was the one that ran. Move the arithmetic above the if in your mind. That version can concatenate or throw, so it does not belong there. typeof sees the value, not the erased annotation. It is the runtime partner of a compile-time union. When you speak, keep the tag separate from the annotation.
- **3. A tagged union.** A discriminant is the idea to name first. A discriminant is a shared field, often called kind, whose literal value picks the rest of the object. PhonePe paid carries an id, failed carries a reason, and pending carries neither, which the sample prints as three different lines. Look at one object and cover the other fields. The kind alone should tell you which fields remain. This is easier to narrow than a union of unrelated objects, because one equality test selects the whole shape. When you speak, keep the tag separate from the other fields.
- **4. A narrow that does not count.** One case you can retell is enough to show that you understand A real narrow. A real narrow removes at least one member of the union for the lines that follow the test. A PhonePe check for kind paid removes failed and pending from the next lines, so id is the field that remains. Count the shapes before the if and after it. If the count does not drop, you did not narrow. A comment that says we know this is paid does not change the union. Only a test the checker understands can do that. When you speak, keep a comment separate from a test.

## Practice Questions

1. Does a union mean or, or does it mean and?

:::answer
**Answer:** A union means or, and the value is only one member at a time.

1. Say the word or out loud.
2. Do not expect every field on every member.
3. Read a field when a test has selected that member.

**Edges:** A number and a UPI id are not required at the same time.
:::

2. How is a literal union different from string?

:::answer
**Answer:** A literal union is a list of exact values, such as paid, failed, and pending.

1. Write the three status names.
2. Send a kind from outside the list in your head. The checker would mark it.
3. Read only the id inside the paid branch.

**Edges:** The pending branch does not have a reason.
:::

3. What else is required after typeof object?

:::answer
**Answer:** After typeof object you still need another test, because many values are objects.

1. Confirm the object tag first.
2. Then use in to look for a specific field.
3. Keep the field read inside that same block.

**Edges:** An array also reports typeof object.
:::

4. What question does the in operator ask?

:::answer
**Answer:** The in operator asks whether a property of the given name exists on that object.

1. Do not use in on a number.
2. Confirm an object, then test the field name.
3. Read the field only inside the true branch.

**Edges:** The string cash has neither upi nor last4.
:::

5. Why is a discriminant easier to narrow?

:::answer
**Answer:** One equality test selects the whole shape, because the tag decides the other fields.

1. Keep kind as the shared field.
2. Choose one literal for each state.
3. Read id on paid and reason on failed.

**Edges:** success and paid are different literals, so a synonym never enters the branch.
:::

6. Why should the default branch not return success?

:::answer
**Answer:** A quiet success hides a new status and can show the user the wrong state.

1. Handle the known literals by name.
2. Log an unexpected value or show pending.
3. Do not turn it into paid.

**Edges:** The network can send a literal you never listed.
:::

## Assignment

Write one small file yourself today and run it. Write a function that prints a different line for kind paid, failed, and pending. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from PhonePe. It is your practice, so do not invent a private number.

## Q&A

:::qa
How would you define a union in an interview?
---
The direct answer is this. A union is a value that is one of several types, and you narrow it before using a member's fields. Before the test every member is possible, and after a real test only one remains for the next lines. A small PhonePe scene makes the point concrete. A payment can be the number 80 or an object with a UPI id, not both at once. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Reading a field that only one member has, without a test, is the bug the checker is there to mark. It matters because a later review gets stuck on this part. The compile-time list is wider than the single value that exists at runtime. If that part is missing, the happy path still sounds fine and the review fails later. When you explain it, say or, then show the if that leaves one shape.
:::

:::qa
How does a kind field narrow a value?
---
The direct answer is this. Comparing kind to a literal selects the object shape that belongs to that literal. Paid carries an id, failed carries a reason, and pending carries neither. A small PhonePe scene makes the point concrete. The sample prints narrowed:paid:p9, narrowed:failed:bank, and narrowed:pending. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A synonym such as success does not enter the paid branch, because the compare is exact. It matters because a later review gets stuck on this part. Every writer and every reader has to share the same literals or the narrow misses. If that part is missing, the happy path still sounds fine and the review fails later. When a new status appears, add one literal and one branch, and do not reuse a nearby word.
:::

:::qa
What is the difference between typeof and in?
---
The direct answer is this. typeof reads a runtime tag such as number, and in asks whether an object has a named property. typeof object is too wide, because arrays and other values share that tag. A small PhonePe scene makes the point concrete. The sample uses typeof for 80 and in for upi and last4, and it rejects the string cash. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Using in on a number, or reading the field outside the block, drops the protection. It matters because a later review gets stuck on this part. The test only narrows the lines it actually guards. If that part is missing, the happy path still sounds fine and the review fails later. When the tag is object, add an in test before you read upi or last4.
:::

:::qa
What does exhaustiveness mean?
---
The direct answer is this. Exhaustiveness means every known member has a branch, so a listed status cannot pass in silence. A checker can mark a missing branch at compile time when you add a new literal and forget the case. A small PhonePe scene makes the point concrete. Naming paid, failed, and pending leaves no quiet path for those three PhonePe states. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. The network can still send an unlisted literal, so a runtime default should be visible. It matters because a later review gets stuck on this part. A default that returns success hides the surprise and can show paid for a refunded payment. If that part is missing, the happy path still sounds fine and the review fails later. When the value is unexpected, log it or show pending, and do not call it paid.
:::

:::qa
Why does a comment not narrow a union?
---
The direct answer is this. A comment does not remove a member. Only a test the checker understands changes the lines that follow. Renaming the value copies the same union when no test stands between the names. A small PhonePe scene makes the point concrete. Copying a payment into current does not make it paid. A kind test does. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A helper that assumes paid, while the caller still holds the wide union, reads the wrong fields. It matters because a later review gets stuck on this part. The proof does not leak into another function unless the call sits inside the branch or the helper tests again. If that part is missing, the happy path still sounds fine and the review fails later. When you call a receipt helper, do it inside the paid branch or pass a value you already tested.
:::

:::qa
Why does a narrow end outside its block?
---
The direct answer is this. The test guards its block. After the block, the checker again sees every member of the union. A field that was safe inside can be missing on the other members once you leave the block. A small PhonePe scene makes the point concrete. A receipt may format a payment id inside the paid block and must stop when the block ends. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Work that sits under the if, but outside the braces, is not protected. It matters because a later review gets stuck on this part. The safe region is the region the test controls, which is the same rule as adding a price inside a number check. If that part is missing, the happy path still sounds fine and the review fails later. When you review, draw a box around the block and move every risky read into that box.
:::

