---
title: Props
slug: props
section: react
code: js
description: "Props are the input a parent passes to a child. The child reads them and does not change them. A default for a missing field is written on purpose."
tags: [react, props, parent, default]
---

## Introduction

Props are the input object a parent passes into a component, and the component reads those fields to build its UI description. A Swiggy dish card receives a name, a price, and a `veg` flag, and our sample prints `Idli:40:veg`. In JSX, `name="Idli"` becomes `props.name`, while a number needs curly braces like `price={40}` so it stays a number rather than text. The child must treat `props` as read-only, because mutating them would surprise the parent that still holds the same object. Always keep the parent's ownership separate from the child's read-only view.

Never let a child write `props.price = 0` when a price is missing, because that mutates the parent's shared object and leaks the change outside the child. Instead, read into a local variable and apply a default there without writing back onto `props`. The fallback sample prints `Idli:0:no-note` without mutating the object that was passed in.

## 1. The input object

### 1.1 Reading props

The child function receives a single object, conventionally named `props`, and uses its fields in the returned description. A Swiggy card for `Idli` prints `veg` and a card for `Omlette` prints `not-veg` because the flag differs; if you flip `veg` to `false` for `Idli`, the third part becomes `not-veg`. This works just like a plain function input, and React calls your component again whenever the parent passes new props. Keep the `props` object itself distinct from the individual fields you read from it.

Do not write a component expecting separate positional arguments like `(name, price)`, because React always passes one `props` object. Read `props.name` and `props.price`—or destructure that single object in the parameter list. The Swiggy sample would print `undefined` prices if it tried to read a second argument that nobody passed.

This file is a concept model, not the real React or Next runtime. Props are the input object from the parent, and the child reads them. Read the print as a stand-in for the screen, because CI does not start the framework.

```js DishCard.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function DishCard(props) {
  return props.name + ":" + props.price + ":" + (props.veg ? "veg" : "not-veg");
}
console.log(DishCard({ name: "Idli", price: 40, veg: true }));
console.log(DishCard({ name: "Omlette", price: 60, veg: false }));
```

**Expected output**

```output
Idli:40:veg
Omlette:60:not-veg
```

### 1.2 From attribute to field

A quoted JSX attribute becomes a string prop, whereas an attribute in curly braces is a JavaScript expression that keeps numbers, booleans, and objects intact. A Swiggy menu writes `name="Idli"` and `price={40}`, matching the object our sample passes by hand. If a price ever prints with a trailing zero glued on like text, the attribute was probably passed as a string. Our Node model skips JSX and passes the object directly, which is why the comment marks it as a `concept-model`.

Avoid writing `price="40"` with quotes when the child expects a number, because later arithmetic will concatenate strings instead of adding numbers. A Swiggy total that adds a string price can show `4010` instead of `50`. Always use curly braces like `price={40}` to pass a numeric value.

## 2. Read only

### 2.1 Do not write back

Props are read-only from the child's point of view because the parent owns the object and may share it elsewhere. A Swiggy cart row and a dish card can both reference the same price object, so mutating it in the card would corrupt the cart. The fallback sample computes `price` in a local `const` and never assigns to `props.price`. If a component needs values that change over time, that belongs in state (covered in the next chapter)—props are purely the values for this render.

Never push a topping directly into `props.toppings` assuming the array is private. Because arrays are objects, `.push()` mutates the parent's array. Copy or build a new array if you need a derived list, and leave `props.toppings` untouched—a Swiggy customisation preview should copy toppings for display rather than mutating the cart's array.

### 2.2 A default

A default is a local fallback value used when a prop is missing, without writing that value back onto the `props` object. The Swiggy sample prints `Dosa:80:crisp` when both fields exist, and `Idli:0:no-note` when they are omitted. Notice that checking `typeof props.price === "number"` preserves a real price of `0`, whereas a loose truthy check like `if (props.price)` would mistakenly treat `0` as missing. Keep a missing prop distinct from a legitimate zero.

In code reviews, watch out for `if (props.note)` or `if (props.price)` patterns that lump empty strings, `0`, and `undefined` into the same branch. Test the exact condition you mean: `undefined` for absence, and `typeof` or `length` for the value. A free Swiggy item with price `0` should still display `0`, not the fallback meant for a missing field.

This file is a concept model, not the real React or Next runtime. A missing price becomes zero and a missing note becomes no-note. Read the print as a stand-in for the screen, because CI does not start the framework.

```js DishFallback.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function DishCard(props) {
  const price = typeof props.price === "number" ? props.price : 0;
  const noteText = props.note ? props.note : "no-note";
  return props.name + ":" + price + ":" + noteText;
}
console.log(DishCard({ name: "Dosa", price: 80, note: "crisp" }));
console.log(DishCard({ name: "Idli" }));
```

**Expected output**

```output
Dosa:80:crisp
Idli:0:no-note
```

## 3. children

### 3.1 Content inside

`props.children` is whatever content sits between a component's opening and closing tags, passed automatically like any other prop. A Swiggy button written with `Pay` between its tags receives `"Pay"` as `props.children`. Because `children` can be text, a single element, or an array of elements, never assume it is always one string—and keep attributes separate from `children`.

Do not write a wrapper component that renders a hardcoded label and ignores `props.children`, or the parent's content between the tags will silently disappear. Always place `props.children` where the inner content should appear so a Swiggy button component works equally well for `Pay` and `Track`.

### 3.2 Only known fields

A child component should read only the fields it understands, leaving any extra fields on the object ignored. A Swiggy card can ignore a tracking token on the dish object and still print just the name and price. If a card ever starts leaking internal fields onto the DOM, it is usually spreading `{...props}` onto a host tag. Pass only the named fields the next component actually needs.

Avoid spreading `{...props}` blindly onto a DOM node, because non-standard fields become stray HTML attributes. Pick `name` and `price` explicitly when building the description so a Swiggy dish node receives a title and price rather than the entire server payload.

## 4. A new render

### 4.1 Called again

When the parent has new data, React calls the child again with a fresh `props` object—the function does not retain old props on its own. Calling `DishCard` with `Idli` and later with `Dosa` are two independent calls whose output depends solely on that call's argument. Remembering values across renders is the job of state, not props, so never stash props in an outer variable to fake memory.

Do not save the last props in a module-level variable to compare against the previous price. That variable is shared across every card on the page, so two Swiggy cards would overwrite each other's `lastPrice`. Let each render read only its own `props`.

### 4.2 Read by name

Reading `props.name` and `props.price` explicitly by name makes the component's contract immediately obvious to any reader. A Swiggy reviewer can see at a glance what the card needs without tracing a spread. If you see `props[key]` with a dynamic key from the network, pause and verify whether that field actually belongs on the card.

In reviews, watch out for debug dumps that print the entire `props` object onto the card and get left behind. A payload can carry a phone number or auth token that should never appear on a dish card—always print only the named fields you intend to show.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Props are the input object from the parent. | The child reads them and builds the description.
line: Quotes make a string. Braces pass an expression. | A number needs braces.
line: I do not assign back onto props. | The parent's object is shared.
line: A missing price can default to zero. A real zero stays zero. | A truthy check treats zero as missing.
line: props.children is the content between the tags. | The wrapper is supposed to show that content.
line: Each call receives its own props. | A shared outer variable makes two cards fight.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The input object.** Reading props is the idea to name first. The child function receives one object, conventionally named props, and uses its fields in the returned description. A Swiggy card for Idli prints veg, and a card for Omlette prints not-veg, because the flag was different. Change veg to false in your head for Idli. The third piece of the line should become not-veg. This is the same input idea as a plain function. React will call your component again when the parent passes new props. When you speak, keep the object separate from the fields.
- **2. Read only.** One case you can retell is enough to show that you understand Read-only props. Props are read-only from the child's point of view, because the parent owns the object and may use it elsewhere. A Swiggy cart row and a dish card can both see the same price object, so a write in the card would change the cart. The fallback sample computes price in a local const and never assigns props.price. If the screen must change, that is state, which the next chapter covers. Props are the values for this render. When you speak, keep props separate from state.
- **3. children.** props.children is the idea to name first. props.children is the content between the opening and closing tags, passed like any other prop. A Swiggy button written with the word Pay between its tags receives Pay as props.children. A wrapper that forgets to place children renders an empty button even though the parent wrote a label. children can be text or elements. Do not assume it is always one string. When you speak, keep attributes separate from children.
- **4. A new render.** One case you can retell is enough to show that you understand A new call. When the parent has new data, React calls the child again with new props. The function does not keep the old props by itself. A Swiggy card called with Idli and later with Dosa is two calls, and each description matches that call's object. There is no hidden box inside DishCard in the sample. The text comes only from the argument. Remembering a value across calls is state, not props. Do not stash props in a variable outside the function to fake memory. When you speak, keep this call's props separate from the next call.
- **5. Edge.** The child should not treat props as its private state.

## Practice Questions

1. What are props?

:::answer
**Answer:** Props are the input object a parent gives a child, and the child builds its description from them.

1. DishCard reads name, price, and veg.
2. The Idli line prints veg.
3. The Omlette line prints not-veg.

**Edges:** The child should not treat props as its private state.
:::

2. How does a parent send props?

:::answer
**Answer:** A JSX attribute becomes a key on the props object, so name="Idli" is props.name inside the child.

1. The attribute name is the field name.
2. The attribute value is the field value.
3. The model passes that same object directly.

**Edges:** A string attribute and an expression attribute are different.
:::

3. Why does the child not change props?

:::answer
**Answer:** Props belong to the parent, so if the child changes them the parent's view can change quietly too.

1. The child only reads.
2. If you need a new object, build a new one.
3. State is the topic of the next chapter.

**Edges:** Pushing into an object prop is still a change.
:::

4. When does a default value apply?

:::answer
**Answer:** A default applies when the field is absent, and the sample turns a missing price into 0 and a missing note into no-note.

1. Dosa has both a price and a note.
2. Idli is missing both.
3. A typeof number check can stop a bad string from becoming zero by accident.

**Edges:** Zero can be a real price, different from missing.
:::

5. What is the children prop?

:::answer
**Answer:** children is the prop that receives the content inside a tag, such as the label of a button.

1. The child sits between the opening and closing tags.
2. The parent reads that content from props.children.
3. It is an ordinary prop, not a magic store.

**Edges:** Do not always assume children is a string. It can be an element too.
:::

6. Is an extra prop ignored?

:::answer
**Answer:** The child should read the fields it knows, and it does not have to render an extra field just because it arrived.

1. The known fields are name and price.
2. An extra tracking id does not belong on the card.
3. The parent should send an extra field when the child is meant to show it.

**Edges:** Sending every extra prop downward with rest syntax can leak data.
:::

## Assignment

Write one small file yourself today and run it. Write a DishCard function that prints name and price, and writes 0 when the price is missing. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Swiggy. It is your practice, so do not invent a private number.

## Q&A

:::qa
How would you define props in an interview?
---
The direct answer is this. Props are the input object a parent gives a child, and the child builds its description from them. DishCard reads name, price, and veg. A small Swiggy scene makes the point concrete. The Idli line prints veg. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. The child should not treat props as its private state. It matters because a later review gets stuck on this part. The Omlette line prints not-veg. If that part is missing, the happy path still sounds fine and the review fails later. When data goes down, send it in the form of props.
:::

:::qa
What is the link between a JSX attribute and the props object?
---
The direct answer is this. A JSX attribute becomes a key on the props object, so name="Idli" is props.name inside the child. The attribute name is the field name. A small Swiggy scene makes the point concrete. The attribute value is the field value. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A string attribute and an expression attribute are different. It matters because a later review gets stuck on this part. The model passes that same object directly. If that part is missing, the happy path still sounds fine and the review fails later. When you send a number, keep it inside braces.
:::

:::qa
Why are props treated as read-only?
---
The direct answer is this. Props belong to the parent, so if the child changes them the parent's view can change quietly too. The child only reads. A small Swiggy scene makes the point concrete. If you need a new object, build a new one. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Pushing into an object prop is still a change. It matters because a later review gets stuck on this part. State is the topic of the next chapter. If that part is missing, the happy path still sounds fine and the review fails later. When a list must change, give the parent new data.
:::

:::qa
How would you show a missing price as zero?
---
The direct answer is this. A default applies when the field is absent, and the sample turns a missing price into 0 and a missing note into no-note. Dosa has both a price and a note. A small Swiggy scene makes the point concrete. Idli is missing both. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Zero can be a real price, different from missing. It matters because a later review gets stuck on this part. A typeof number check can stop a bad string from becoming zero by accident. If that part is missing, the happy path still sounds fine and the review fails later. Apply the default only when the price is not a number.
:::

:::qa
Why is the content between tags called props.children?
---
The direct answer is this. children is the prop that receives the content inside a tag, such as the label of a button. The child sits between the opening and closing tags. A small Swiggy scene makes the point concrete. The parent reads that content from props.children. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not always assume children is a string. It can be an element too. It matters because a later review gets stuck on this part. It is an ordinary prop, not a magic store. If that part is missing, the happy path still sounds fine and the review fails later. When you write a wrapper, place children in the description.
:::

:::qa
What should a child do when it receives an unknown field?
---
The direct answer is this. The child should read the fields it knows, and it does not have to render an extra field just because it arrived. The known fields are name and price. A small Swiggy scene makes the point concrete. An extra tracking id does not belong on the card. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Sending every extra prop downward with rest syntax can leak data. It matters because a later review gets stuck on this part. The parent should send an extra field when the child is meant to show it. If that part is missing, the happy path still sounds fine and the review fails later. When a field should be visible, read it by name.
:::

