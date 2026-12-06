---
title: "Interfaces and types"
slug: interfaces-and-types
section: typescript
code: js
description: "An interface names an object shape. A type alias can name a union. An optional field still needs a narrow."
tags: [typescript, interface, type-alias, optional]
---

## Introduction

One case you can retell is enough to show that you understand An interface. An interface is a name for an object shape, so the checker can see which fields are required before the program runs. An Uber rider can be described as a name string plus a numeric trip count, and a missing name is a compile-time mark. List the fields from memory, then look back. A field you forgot is the one the checker would mention. A type alias can also name a shape. Reach for a type alias when the name has to be a union, such as a ride or a reservation. When you speak, keep an interface separate from a type alias.

Write the wrong move down, then replace it. People expect the interface to still exist as a value when the page is running. The name is erased with the other annotations, so runtime only has the object you actually built. Use the interface for the check, and use a runtime guard when a field is optional or comes from outside. The rider sample prints a phone only after a string test, which is the runtime half of an optional field. An interface is a compile-time name for a shape. The object at runtime is a separate fact.

## 1. A name for a shape

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. In this lesson, it handles a rider name and the shape of a trip. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: A name for a shape
subtitle: Like Uber showing how a rider's fields get one name
nodes: Name | Trips | Shape
captions: string | number | both
pill: ok | focus
step: 1. Name | A rider name is a string. | focus: 0
step: 2. Trips | A trip count is a number. | focus: 1
step: 3. Shape | The two fields together are the shape. | focus: 2
:::

### 1.1 An interface

:::steps
title: An interface
subtitle: Like Uber and An interface
nodes: Name | Trips | Shape
captions: string | number | both
pill: ok | focus
step: 1. Name | A rider name is a string. | focus: 0
step: 2. Trips | A trip count is a number. | focus: 1
step: 3. Shape | The two fields together are the shape. | focus: 2
:::

Rider shape is the idea to name first. A rider interface can require name as a string and trips as a number, and that pair is the whole shape. An Uber card that forgets the name would be marked before any map is drawn, because the field is required. Remove the name in your head and watch where the mark would land. It lands on the object, not on the map. This check is compile time. The running app never sees the word interface, only the object that passed the check. When you speak, keep required fields separate from the running object.

Retire this slip before it becomes a habit. A rider is built with a name and the trips field is left off because zero felt optional. Zero is a real number. Omitting the field is a different fact from storing zero. Put trips on the object even when the count is zero, unless you marked the field optional on purpose. A new Uber rider with zero trips still has a trips field, so the card can show 0 instead of a blank. A required number field should be present even when the number is zero.

### 1.2 A type alias

:::steps
title: A type alias
subtitle: Like Uber and A type alias
nodes: Alias | Ride | Reserve
captions: name | km | slot
pill: ok | focus
step: 1. Alias | A type alias is a name for a shape or a union. | focus: 0
step: 2. Ride | The ride branch prints kilometres. | focus: 1
step: 3. Reserve | The reserve branch prints a time slot. | focus: 2
:::

Give the picture a name before you touch the tools. The name is A type alias. A type alias gives a name you can reuse, and unlike a plain interface it can name a union of two shapes. An Uber trip alias can be a ride with kilometres or a reserve with a slot, and the sample prints both narrowed lines. If the name must say or, choose a type alias. If the name is only fields, an interface is a clear choice. The kind test is runtime narrowing of that compile-time union. The print shows which member survived. When you speak, keep a field list separate from a union name.

Say the trap out loud so you can hear it. A ride and a reserve are forced into one interface that requires both km and slot. That is an and, not an or, so every trip looks like it must carry both facts. Make two shapes and a type alias for the union, then narrow on kind. A live ride prints kilometres, and a reservation prints a slot, which is what TripKind shows. If the value is one shape or another, I name a union with a type alias and narrow on a tag.

This file is plain Node. A type alias can name a union, and the kind branch is what gets printed. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js TripKind.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function trip(value) {
  if (value.kind === "ride") return "narrowed:ride:" + value.km;
  if (value.kind === "reserve") return "narrowed:reserve:" + value.slot;
  return "rejected";
}
console.log(trip({ kind: "ride", km: 4 }));
console.log(trip({ kind: "reserve", slot: "18:00" }));
```

**Expected output**

```output
narrowed:ride:4
narrowed:reserve:18:00
```

## 2. Fields

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. In this lesson, it handles a rider name and the shape of a trip. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Fields
subtitle: Like Uber showing how an optional phone and a copy rule work
nodes: Mark | Absent | Present
captions: question | missing | digits
pill: ok | focus
step: 1. Mark | A question mark makes the field optional. | focus: 0
step: 2. Absent | When the phone is absent the sample prints missing. | focus: 1
step: 3. Present | Only a non-empty string becomes the phone. | focus: 2
:::

### 2.1 An optional phone

:::steps
title: An optional phone
subtitle: Like Uber and An optional phone
nodes: Mark | Absent | Present
captions: question | missing | digits
pill: ok | focus
step: 1. Mark | A question mark makes the field optional. | focus: 0
step: 2. Absent | When the phone is absent the sample prints missing. | focus: 1
step: 3. Present | Only a non-empty string becomes the phone. | focus: 2
:::

One case you can retell is enough to show that you understand An optional field. An optional field may be left out, so its type is the declared type or a missing value, and you narrow before use. An Uber card prints narrowed:Asha:90000 when the phone is present, and narrowed:Ravi:missing when the field is absent. Call the function once with a phone and once without. Two different prints mean the narrow saw both shapes. The question mark is compile time. The typeof test is runtime. You need both when the value can arrive half-filled from a form. When you speak, keep the question mark separate from the runtime test.

Write the wrong move down, then replace it. An empty string is shown as a phone number because it passed a loose truthy feeling. Empty text is still a string, so a test that only checks the type will accept a blank. Require a string and a length above zero before you treat the field as a dialable phone. The sample's condition rejects a blank phone the same way it rejects a missing one, by printing missing. Optional means it may be absent. A present string can still be empty, so I check the length.

This file is plain Node. An optional phone prints only when it is a non-empty string. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js RiderCard.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function card(rider) {
  const phone = typeof rider.phone === "string" && rider.phone.length > 0 ? rider.phone : "missing";
  return "narrowed:" + rider.name + ":" + phone;
}
console.log(card({ name: "Asha", phone: "90000" }));
console.log(card({ name: "Ravi" }));
```

**Expected output**

```output
narrowed:Asha:90000
narrowed:Ravi:missing
```

### 2.2 Copy instead of mutate

:::steps
title: Copy instead of mutate
subtitle: Like Uber and Copy instead of mutate
nodes: Old | Copy | const
captions: shared | new | binding
pill: ok | focus
step: 1. Old | Two screens can share the old object. | focus: 0
step: 2. Copy | The change is written on a new object. | focus: 1
step: 3. const | const only stops a new binding, not the fields. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is A readonly habit. A readonly habit means you do not change fields on a shared object. You copy it and change the copy. An Uber profile that gains one trip should return a new rider object, so a receipt screen still sees the old count until it refreshes. If two variables point at one object, a field write shows up in both. A copy keeps the other view stable. const does not give you this. It stops you from rebinding the name, and the fields inside remain writable in plain JavaScript. When you speak, keep const separate from a new object.

In review, hunt for this pattern first. A function updates rider.trips on the object it received, because that felt shorter. The caller still holds that object, so a hidden write changes a screen the function did not mention. Return a new object with the new count, and leave the argument as it arrived. A trip counter that returns a copy lets the map and the receipt update on purpose, not by surprise. I copy a shared rider before I change a field, because const alone does not protect the inside.

## 3. Which name to pick

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. In this lesson, it handles a rider name and the shape of a trip. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Which name to pick
subtitle: Like Uber showing an interface for an object and a type for a union
nodes: Fields | Read | Check
captions: list | easy | required
pill: ok | focus
step: 1. Fields | When you only have fields, an interface is clear. | focus: 0
step: 2. Read | A reader sees the shape in one place. | focus: 1
step: 3. Check | A missing required field gets marked. | focus: 2
:::

### 3.1 An interface for an object

:::steps
title: An interface for an object
subtitle: Like Uber and An interface for an object
nodes: Fields | Read | Check
captions: list | easy | required
pill: ok | focus
step: 1. Fields | When you only have fields, an interface is clear. | focus: 0
step: 2. Read | A reader sees the shape in one place. | focus: 1
step: 3. Check | A missing required field gets marked. | focus: 2
:::

Prefer an interface is the idea to name first. Prefer an interface when you are naming a single object shape that other code will fill in field by field. An Uber rider, a driver, and a car can each be an interface, because each one is a bag of fields rather than an or. If you can point at fields and you never need the word or, the interface is the simpler name. Two interface blocks with the same name merge in TypeScript. Beginners should still keep one block so the shape stays easy to read. When you speak, keep one block separate from a merged surprise.

Retire this slip before it becomes a habit. The same interface name is opened in two files, and a field appears that nobody meant to require. Declaration merging combines the blocks, so a casual second block changes the shape for every user of the name. Keep one interface block per name until you deliberately want merging, and review new fields as required. A rider interface that quietly gains a required badge field will mark every card that does not know about badges. I keep one interface block so a new field is a decision, not a merge I did not see.

### 3.2 A type for a union

:::steps
title: A type for a union
subtitle: Like Uber and A type for a union
nodes: Or | Tag | Read
captions: alias | kind | inside
pill: ok | focus
step: 1. Or | When there is an or, a type alias is the name. | focus: 0
step: 2. Tag | A tag is how you pick the member. | focus: 1
step: 3. Read | A member's field is read inside the branch. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Union needs a type. When the value is one shape or another, a type alias is the tool that can name that union in one place. An Uber trip that is a live ride or a reservation is a type alias, and the sample narrows it with kind. Try to write that or inside an interface. You will want a type alias as soon as the word or appears. You can still use interfaces for the two members. The alias only names the choice between them. When you speak, keep member interfaces separate from the union alias.

Say the trap out loud so you can hear it. The union is left unnamed, and the same or is copied at every function boundary. A copied union drifts. One function adds a member and the others keep the old list. Name the union once with a type alias and reuse that name at each boundary. Ride or reserve should be one alias so a new delivery member is added in a single place. I name a union once. Copying the or at every function is how a member gets forgotten.

## 4. Extra and missing

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. In this lesson, it handles a rider name and the shape of a trip. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Extra and missing
subtitle: Like Uber showing how a missing field and an extra field show up
nodes: Need | Mark | Run
captions: name | editor | later
pill: ok | focus
step: 1. Need | A required field has to be there. | focus: 0
step: 2. Mark | The gap is marked in the editor. | focus: 1
step: 3. Run | At runtime an absent key is undefined. | focus: 2
:::

### 4.1 A missing field

:::steps
title: A missing field
subtitle: Like Uber and A missing field
nodes: Need | Mark | Run
captions: name | editor | later
pill: ok | focus
step: 1. Need | A required field has to be there. | focus: 0
step: 2. Mark | The gap is marked in the editor. | focus: 1
step: 3. Run | At runtime an absent key is undefined. | focus: 2
:::

One case you can retell is enough to show that you understand A missing field. A missing required field is a compile-time error on the object you are building, before any screen renders. An Uber rider object without a name is marked in the editor, so the map never has to guess a title. Compare that with a key the type never mentioned. At runtime JavaScript still returns undefined for it. The checker saves you from the missing required field. It cannot see a key that a server adds after the build. When you speak, keep a required gap separate from a late key.

Write the wrong move down, then replace it. The code reads rider.city because some payloads had a city, even though the interface has no city. JavaScript returns undefined instead of throwing, so the blank city looks like an empty string waiting to happen. Add city to the shape if you mean to show it, or stop reading it. A pickup card that wants a city should put city on the rider or on the trip, as an optional field with a narrow. If I render a field, that field is on the shape. Undefined from a guess is not a city name.

### 4.2 An extra field

:::steps
title: An extra field
subtitle: Like Uber and An extra field
nodes: Fresh | Wider | Keep
captions: object | variable | known
pill: ok | focus
step: 1. Fresh | An extra key shows up early on a fresh object. | focus: 0
step: 2. Wider | A wider variable can sometimes be assigned. | focus: 1
step: 3. Keep | Keep a key off the shape until you know what it means. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is An extra field. An extra field on a fresh object is often a typo, so the checker can mark a key that the shape did not list. An Uber rider written as a fresh object with a misspelled tripps field can be marked before that typo becomes a blank count. A variable that already has a wider type can sometimes be passed where the smaller shape is expected, because the known fields match. Do not memorise every assignability rule on day one. Remember that a fresh typo is the case you want the checker to catch. When you speak, keep a fresh typo separate from a wider variable.

In review, hunt for this pattern first. Every server key is copied onto the interface so the checker stays quiet. The shape then documents accident keys, and the UI starts depending on fields nobody promised. Map the payload into the small shape you mean to use, and leave unknown keys behind. A rider card needs name and trips. A tracking blob can stay outside that interface until a screen truly needs it. I map outside data into the shape I render. I do not grow the interface to silence the checker.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: An interface names the fields of an object. | This is the compile-time name of a shape.
line: A union gets a type alias, then I narrow on kind. | A name that says or wants a type alias.
line: An optional phone can be missing, so I narrow it. | A test still follows the question mark.
line: const does not freeze the fields inside an object. | The binding stops, and the inner fields do not.
line: A required field should be present even when the number is zero. | Zero and a missing field are different things.
line: I map outside data into the shape I render. | The shape should not grow just to quiet the checker.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. A name for a shape.** Rider shape is the idea to name first. A rider interface can require name as a string and trips as a number, and that pair is the whole shape. An Uber card that forgets the name would be marked before any map is drawn, because the field is required. Remove the name in your head and watch where the mark would land. It lands on the object, not on the map. This check is compile time. The running app never sees the word interface, only the object that passed the check. When you speak, keep required fields separate from the running object.
- **2. Fields.** One case you can retell is enough to show that you understand An optional field. An optional field may be left out, so its type is the declared type or a missing value, and you narrow before use. An Uber card prints narrowed:Asha:90000 when the phone is present, and narrowed:Ravi:missing when the field is absent. Call the function once with a phone and once without. Two different prints mean the narrow saw both shapes. The question mark is compile time. The typeof test is runtime. You need both when the value can arrive half-filled from a form. When you speak, keep the question mark separate from the runtime test.
- **3. Which name to pick.** Prefer an interface is the idea to name first. Prefer an interface when you are naming a single object shape that other code will fill in field by field. An Uber rider, a driver, and a car can each be an interface, because each one is a bag of fields rather than an or. If you can point at fields and you never need the word or, the interface is the simpler name. Two interface blocks with the same name merge in TypeScript. Beginners should still keep one block so the shape stays easy to read. When you speak, keep one block separate from a merged surprise.
- **4. Extra and missing.** One case you can retell is enough to show that you understand A missing field. A missing required field is a compile-time error on the object you are building, before any screen renders. An Uber rider object without a name is marked in the editor, so the map never has to guess a title. Compare that with a key the type never mentioned. At runtime JavaScript still returns undefined for it. The checker saves you from the missing required field. It cannot see a key that a server adds after the build. When you speak, keep a required gap separate from a late key.

## Practice Questions

1. What does an interface name?

:::answer
**Answer:** An interface is a name for an object shape, and each field has its own type.

1. A name is a string and a trip count is a number.
2. A missing required field is marked at compile time.
3. A missing key is undefined at runtime.

**Edges:** A key you read without putting it on the shape is a guess.
:::

2. Why do you want a type alias for a union?

:::answer
**Answer:** An interface is enough for an object shape, and a union needs a type alias as its name.

1. An interface lists fields.
2. A type alias gives ride or reserve one name.
3. A kind test picks a branch inside that name.

**Edges:** An interface does not directly become an or-union.
:::

3. What does an optional field mean?

:::answer
**Answer:** An optional field may be absent, so you narrow it before you read it as text.

1. A question mark lets the field stay not required.
2. The sample prints missing for Ravi.
3. Do not treat an empty string as a usable phone.

**Edges:** Optional does not mean the value is always a string.
:::

4. What does readonly mean in practice?

:::answer
**Answer:** Readonly means you build a new object for a change and you leave the old one untouched.

1. Changing a shared object can surprise another screen.
2. Change the name on a copy, and leave the original.
3. This habit stops a bug from hiding inside a shared value.

**Edges:** const stops a new binding, and it does not freeze the fields inside.
:::

5. Why can an extra field bother the checker?

:::answer
**Answer:** On a fresh object an unknown field shows up early, because you may have typed it by mistake.

1. A missing required field is also marked.
2. A wider variable can sometimes be assigned when the shape matches.
3. Put every field you read onto the shape.

**Edges:** JavaScript keeps an extra key quietly at runtime.
:::

6. How would you describe an interface in one interview line?

:::answer
**Answer:** An interface names the fields of an object, and a type alias is for a union or a mix.

1. Say the shape first, then the optional field.
2. When there is a union, name a type alias.
3. Mention the runtime guard separately, because it is not erased.

**Edges:** Saying only interface does not cover a trip that is a union.
:::

## Assignment

Write one small file yourself today and run it. Build one rider object with a phone and one without, and print both. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Uber. It is your practice, so do not invent a private number.

## Q&A

:::qa
What is the relationship between an interface and an object shape?
---
The direct answer is this. An interface is a name for an object shape, and each field has its own type. A name is a string and a trip count is a number. A small Uber scene makes the point concrete. A missing required field is marked at compile time. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A key you read without putting it on the shape is a guess. It matters because a later review gets stuck on this part. A missing key is undefined at runtime. If that part is missing, the happy path still sounds fine and the review fails later. When you build a card, write the required fields and narrow the optional ones.
:::

:::qa
What is the everyday difference between an interface and a type alias?
---
The direct answer is this. An interface is enough for an object shape, and a union needs a type alias as its name. An interface lists fields. A small Uber scene makes the point concrete. A type alias gives ride or reserve one name. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. An interface does not directly become an or-union. It matters because a later review gets stuck on this part. A kind test picks a branch inside that name. If that part is missing, the happy path still sounds fine and the review fails later. When you have two trip shapes, make a type alias and narrow with kind.
:::

:::qa
How do you read a phone field that is optional?
---
The direct answer is this. An optional field may be absent, so you narrow it before you read it as text. A question mark lets the field stay not required. A small Uber scene makes the point concrete. The sample prints missing for Ravi. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Optional does not mean the value is always a string. It matters because a later review gets stuck on this part. Do not treat an empty string as a usable phone. If that part is missing, the happy path still sounds fine and the review fails later. When the phone is absent, show missing on the card and do not show a call button.
:::

:::qa
Why avoid mutating a rider object directly?
---
The direct answer is this. Readonly means you build a new object for a change and you leave the old one untouched. Changing a shared object can surprise another screen. A small Uber scene makes the point concrete. Change the name on a copy, and leave the original. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. const stops a new binding, and it does not freeze the fields inside. It matters because a later review gets stuck on this part. This habit stops a bug from hiding inside a shared value. If that part is missing, the happy path still sounds fine and the review fails later. When the trip count grows, return a new object that carries the new count.
:::

:::qa
What is the difference between a fresh object and a wider variable?
---
The direct answer is this. On a fresh object an unknown field shows up early, because you may have typed it by mistake. A missing required field is also marked. A small Uber scene makes the point concrete. A wider variable can sometimes be assigned when the shape matches. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. JavaScript keeps an extra key quietly at runtime. It matters because a later review gets stuck on this part. Put every field you read onto the shape. If that part is missing, the happy path still sounds fine and the review fails later. When the server sends an extra key, keep it off the shape until you know what it means.
:::

:::qa
When would you choose an interface, and when a type?
---
The direct answer is this. An interface names the fields of an object, and a type alias is for a union or a mix. Say the shape first, then the optional field. A small Uber scene makes the point concrete. When there is a union, name a type alias. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Saying only interface does not cover a trip that is a union. It matters because a later review gets stuck on this part. Mention the runtime guard separately, because it is not erased. If that part is missing, the happy path still sounds fine and the review fails later. When they ask, show a rider interface and a ride-or-reserve type.
:::

