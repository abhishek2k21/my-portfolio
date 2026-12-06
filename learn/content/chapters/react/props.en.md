---
title: Props
slug: props
section: react
code: js
description: "Props are the input a parent passes to a child. The child reads them and does not change them. A default for a missing field is written on purpose."
tags: [react, props, parent, default]
---

## Introduction

One case you can retell is enough to show that you understand Props. Props are the input object a parent passes into a component, and the component reads those fields to build its description. A Swiggy dish card receives a name, a price, and a veg flag, and the sample prints Idli:40:veg. In JSX, name="Idli" becomes props.name. A number needs braces, such as price={40}, or it would stay text. The child treats props as read-only. Changing them would surprise the parent that still holds the same object. When you speak, keep the parent separate from the child.

Write the wrong move down, then replace it. The child writes props.price = 0 when the price is missing, mutating the parent's object. The same object is shared, so the write is visible outside the child. Read into a local variable, and use a default there without writing back onto props. The fallback sample prints Idli:0:no-note without assigning onto the object that was passed in. Props come from the parent. I read them. I do not assign back onto them.

## 1. The input object

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a dish card that receives a name and a price from its parent. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: The input object
subtitle: Like Swiggy showing how a dish card reads a name and a price
nodes: Parent | Child | Line
captions: passes | reads | print
pill: ok | focus
step: 1. Parent | The parent sends an object. | focus: 0
step: 2. Child | The child reads props.name. | focus: 1
step: 3. Line | The print is Idli:40:veg. | focus: 2
:::

### 1.1 Reading props

:::steps
title: Reading props
subtitle: Like Swiggy and Reading props
nodes: Parent | Child | Line
captions: passes | reads | print
pill: ok | focus
step: 1. Parent | The parent sends an object. | focus: 0
step: 2. Child | The child reads props.name. | focus: 1
step: 3. Line | The print is Idli:40:veg. | focus: 2
:::

Reading props is the idea to name first. The child function receives one object, conventionally named props, and uses its fields in the returned description. A Swiggy card for Idli prints veg, and a card for Omlette prints not-veg, because the flag was different. Change veg to false in your head for Idli. The third piece of the line should become not-veg. This is the same input idea as a plain function. React will call your component again when the parent passes new props. When you speak, keep the object separate from the fields.

Retire this slip before it becomes a habit. The component expects separate arguments, name then price, but React always passes one props object. The call shape is fixed: one object in. A second positional argument is not how JSX attributes arrive. Read props.name and props.price, or destructure that one object at the top of the function. The Swiggy sample would print undefined prices if it read a second argument that nobody passed. A component takes one props object. I read fields on that object.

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

:::steps
title: From attribute to field
subtitle: Like Swiggy and From attribute to field
nodes: Name | Number | Field
captions: string | braces | props
pill: ok | focus
step: 1. Name | An attribute in quotes is a string. | focus: 0
step: 2. Number | A number sits inside braces. | focus: 1
step: 3. Field | Both become fields on props. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Attributes. A quoted attribute is a string prop. An attribute in braces is a JavaScript expression, which is how a number stays a number. A Swiggy menu would write name="Idli" and price={40}, matching the object the sample passes by hand. If the price prints with a trailing zero glued on like text, the attribute was probably a string. The model skips JSX and passes the object directly, which is why the comment says concept-model. When you speak, keep a quoted string separate from an expression.

Say the trap out loud so you can hear it. price="40" is written with quotes, and later arithmetic concatenates instead of adding. Quotes make a string, even when the characters are digits. Write price={40} when the child expects a number. A Swiggy total that adds a string price can show 4010 instead of 50, the same bug as the TypeScript chapter. Quotes mean string. Braces mean an expression, which is how I pass a number.

## 2. Read only

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a dish card that receives a name and a price from its parent. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Read only
subtitle: Like Swiggy showing why the child does not change the parent's object
nodes: Read | Local | Parent
captions: field | copy | same
pill: ok | focus
step: 1. Read | The child reads a field. | focus: 0
step: 2. Local | The default sits on a local variable. | focus: 1
step: 3. Parent | The parent's object stays as it was. | focus: 2
:::

### 2.1 Do not write back

:::steps
title: Do not write back
subtitle: Like Swiggy and Do not write back
nodes: Read | Local | Parent
captions: field | copy | same
pill: ok | focus
step: 1. Read | The child reads a field. | focus: 0
step: 2. Local | The default sits on a local variable. | focus: 1
step: 3. Parent | The parent's object stays as it was. | focus: 2
:::

One case you can retell is enough to show that you understand Read-only props. Props are read-only from the child's point of view, because the parent owns the object and may use it elsewhere. A Swiggy cart row and a dish card can both see the same price object, so a write in the card would change the cart. The fallback sample computes price in a local const and never assigns props.price. If the screen must change, that is state, which the next chapter covers. Props are the values for this render. When you speak, keep props separate from state.

Write the wrong move down, then replace it. The child pushes a topping into props.toppings, thinking the array is private. Arrays are objects. A push mutates the parent's array. Build a new array if you need a derived list, and leave props.toppings untouched. A Swiggy customisation preview should copy toppings for display instead of pushing into the cart's array. I do not mutate props, including arrays and objects inside them.

### 2.2 A default

:::steps
title: A default
subtitle: Like Swiggy and A default
nodes: Missing | Default | Note
captions: price | zero | text
pill: ok | focus
step: 1. Missing | The price may be absent. | focus: 0
step: 2. Default | The local price becomes zero. | focus: 1
step: 3. Note | A missing note becomes no-note. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is A default. A default is a local value you use when a prop is missing, without writing that value back onto the props object. The Swiggy sample prints Dosa:80:crisp when both fields exist, and Idli:0:no-note when they do not. Pass a price of 0 on purpose. A check that uses typeof number keeps 0, while a truthy check would treat 0 as missing. That is why the sample tests typeof, not a loose if (props.price). When you speak, keep missing separate from a real zero.

In review, hunt for this pattern first. if (props.note) treats an empty string as missing and also treats the number 0 as missing when used on a price. A truthy test mixes empty, zero, and absent into one branch. Test the condition you mean: undefined for absence, and a length or typeof for the value. A free Swiggy item with price 0 should still show 0, not the default meant for a missing field. I default only the missing case. Zero is a real price and stays zero.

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

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a dish card that receives a name and a price from its parent. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: children
subtitle: Like Swiggy showing how the label inside a button becomes a prop
nodes: Open | Middle | Use
captions: tag | children | place
pill: ok | focus
step: 1. Open | Opening-tag attributes are props. | focus: 0
step: 2. Middle | The content in the middle is children. | focus: 1
step: 3. Use | The wrapper places that content in the description. | focus: 2
:::

### 3.1 Content inside

:::steps
title: Content inside
subtitle: Like Swiggy and Content inside
nodes: Open | Middle | Use
captions: tag | children | place
pill: ok | focus
step: 1. Open | Opening-tag attributes are props. | focus: 0
step: 2. Middle | The content in the middle is children. | focus: 1
step: 3. Use | The wrapper places that content in the description. | focus: 2
:::

props.children is the idea to name first. props.children is the content between the opening and closing tags, passed like any other prop. A Swiggy button written with the word Pay between its tags receives Pay as props.children. A wrapper that forgets to place children renders an empty button even though the parent wrote a label. children can be text or elements. Do not assume it is always one string. When you speak, keep attributes separate from children.

Retire this slip before it becomes a habit. The wrapper renders a fixed label and ignores props.children. The parent believes the text between the tags will show, and the screen shows something else. Put props.children in the description where the label should appear. A Swiggy button component used as Pay and as Track must show the word the parent wrote. If I write a wrapper, I render props.children. That is the content between the tags.

### 3.2 Only known fields

:::steps
title: Only known fields
subtitle: Like Swiggy and Only known fields
nodes: Known | Extra | Leak
captions: name | ignore | careful
pill: ok | focus
step: 1. Known | The card knows name and price. | focus: 0
step: 2. Extra | An unknown field does not have to be rendered. | focus: 1
step: 3. Leak | Sending every prop downward can leak. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Known fields. A child should read the fields it understands. An extra field can sit on the object without being shown. A Swiggy card can ignore a tracking token on the dish object and still print the name and the price. If the card starts printing secrets, it is spreading props onto a DOM tag. Pass only the fields the next component needs, by name. When you speak, keep known fields separate from a spread of everything.

Say the trap out loud so you can hear it. The card does {...props} onto a DOM node, and a non-standard field becomes an attribute. Spreading is convenient and also copies fields that were never meant for the DOM. Pick name and price explicitly when you build the description. A Swiggy dish node should receive a title and a price, not the whole server payload. I pass named fields. I do not spread an unknown object onto the DOM.

## 4. A new render

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a dish card that receives a name and a price from its parent. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: A new render
subtitle: Like Swiggy showing how the function runs again with new props
nodes: Old | New | No store
captions: Idli | Dosa | props
pill: ok | focus
step: 1. Old | The first call shows Idli. | focus: 0
step: 2. New | The second call uses new props. | focus: 1
step: 3. No store | Props are not stored inside the function. | focus: 2
:::

### 4.1 Called again

:::steps
title: Called again
subtitle: Like Swiggy and Called again
nodes: Old | New | No store
captions: Idli | Dosa | props
pill: ok | focus
step: 1. Old | The first call shows Idli. | focus: 0
step: 2. New | The second call uses new props. | focus: 1
step: 3. No store | Props are not stored inside the function. | focus: 2
:::

One case you can retell is enough to show that you understand A new call. When the parent has new data, React calls the child again with new props. The function does not keep the old props by itself. A Swiggy card called with Idli and later with Dosa is two calls, and each description matches that call's object. There is no hidden box inside DishCard in the sample. The text comes only from the argument. Remembering a value across calls is state, not props. Do not stash props in a variable outside the function to fake memory. When you speak, keep this call's props separate from the next call.

Write the wrong move down, then replace it. A module-level variable saves the last props so the component can remember the previous price. That variable is shared by every card, so one dish overwrites another. Let each call use only its props. Use state later if one component must remember. Two Swiggy cards on one page would fight over a shared lastPrice variable. Each render gets its own props. I do not store them in a shared outer variable.

### 4.2 Read by name

:::steps
title: Read by name
subtitle: Like Swiggy and Read by name
nodes: Name | Type | Default
captions: field | check | local
pill: ok | focus
step: 1. Name | The field name should be visible in the code. | focus: 0
step: 2. Type | Check a number with typeof. | focus: 1
step: 3. Default | Keep the default local. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Named reads. Reading props.name and props.price by name makes the contract obvious to the next reader. A Swiggy reviewer can see that the card needs a name and a price without reading a spread. If a line uses props[key] with a key from the network, stop and ask whether that field is part of the card. Names are also how you talk in an interview: the parent passes a price, the child reads props.price. When you speak, keep a named field separate from a mystery key.

In review, hunt for this pattern first. The whole props object is printed on the card for debugging and left there. A payload can contain a phone number or a token that should not be on a dish card. Print the named fields you mean to show, and remove debug dumps. A Swiggy dish card shows Idli and 40, not the raw object from the menu API. I read props by name. I do not render the whole object.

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

