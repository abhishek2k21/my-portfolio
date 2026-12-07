---
title: JSX
slug: jsx
section: react
code: js
description: "JSX is tags inside JavaScript. A compiler turns them into an element call. Curly braces hold an expression. This lesson shows that call in Node."
tags: [react, jsx, create-element, expression]
---

## Introduction

Give the picture a name before you touch the tools. The name is JSX. JSX is a syntax that looks like HTML tags inside JavaScript, and a compiler turns those tags into a function call that builds an element. A Myntra title can be written as `function Title(props) { return <h2>{props.name}</h2>; }`, which names an h2 and puts the product name inside it. The sample does not parse JSX. It calls createElement and prints h2 and Kurta, which is the shape of that compiled call. CI cannot run JSX, so the executable model is plain Node. The tag form stays in this paragraph as inline code, not as a fence the emitter would have to invent. When you speak, keep tags in the file separate from a function call.

Say the trap out loud so you can hear it. JSX is treated as a string of HTML that the browser will parse by itself. The browser receives JavaScript after the compile step, not the angle brackets from the source. Say that a compiler rewrites the tags, and show the createElement shape. A Myntra product page ships a bundle of calls, and the sample's print of h2 and Kurta is the teaching version of one call. JSX is syntax. The compiler turns it into a call. The browser runs the call.

## 1. Tags and a call

### 1.1 The syntax

The compiled call is the idea to name first. The compiled form is a call with a type and children, which the sample writes by hand as createElement. A Myntra heading written as an h2 around the word Kurta prints h2 and then Kurta. Match the inline example `function Title(props) { return <h2>{props.name}</h2>; }` with the print: the tag name is h2 and the text is the child. props can be null when the tag has no attributes, which is why the sample passes null. When you speak, keep the tag separate from the call.

Retire this slip before it becomes a habit. The angle brackets are pasted into a Node file and the run fails because Node does not parse JSX. JSX needs a compile step. This course's CI runs plain Node only. Keep the tag form in prose, and run the createElement model. The Myntra sample file is TitleElement.js, and it prints without any JSX syntax inside it. I describe JSX with inline tags, and I run a plain call that has the same shape.

This file is a concept model, not the real React or Next runtime. JSX tags compile into an element call, and this file writes that call directly. Read the print as a stand-in for the screen, because CI does not start the framework.

```js TitleElement.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function createElement(type, props, ...children) {
  return { type: type, props: props || {}, children: children };
}
const view = createElement("h2", null, "Kurta");
console.log(view.type);
console.log(view.children[0]);
```

**Expected output**

```output
h2
Kurta
```

### 1.2 Children

Give the picture a name before you touch the tools. The name is Children. Children are the values between the opening tag and the closing tag, and they become the children array on the element. A Myntra price line can have the text Rs and then the number, two children of one paragraph. The second sample joins children into Rs 799, which shows two pieces became one line. A single child can be text. Several children are still one element, because the parent tag is the return value. When you speak, keep the parent tag separate from the children.

Say the trap out loud so you can hear it. Two sibling tags are returned with a comma and no parent, which is not one value. A function returns one value. Two elements need a parent element or a fragment. Wrap them in one parent, or in a fragment that groups them without an extra DOM node in real React. A Myntra card can wrap the title and the price in one section, which is the single return. JSX returns one element. Siblings need a parent or a fragment.

## 2. Expressions

### 2.1 Curly braces

One case you can retell is enough to show that you understand An expression. Curly braces mark a JavaScript expression, such as a variable or a ternary, and the result becomes a child. A Myntra paragraph prints Rs 799, and a second line prints in stock because the price is greater than zero. You would write the price as `{price}` inside a tag. The model passes String(price) as a child instead. An expression is a value. It is not a place for a full if block or a for loop. When you speak, keep plain text separate from an expression.

Write the wrong move down, then replace it. An if statement is pasted inside the braces, and the compile fails. Braces want an expression that produces a value, and a statement does not produce one you can place there. Use a ternary or compute the text before the return. The sample chooses in stock with a ternary, which is an expression, and prints that word. Braces hold an expression. I use a ternary there, not a statement.

This file is a concept model, not the real React or Next runtime. An expression sits inside curly braces, and here both the price and the ternary print. Read the print as a stand-in for the screen, because CI does not start the framework.

```js PriceText.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function createElement(type, props, ...children) {
  return { type: type, children: children };
}
const price = 799;
const view = createElement("p", null, "Rs ", String(price));
console.log(view.children.join(""));
const empty = createElement("p", null, price > 0 ? "in stock" : "sold out");
console.log(empty.children[0]);
```

**Expected output**

```output
Rs 799
in stock
```

### 2.2 className

Start with the definition, then place it on a real screen. This definition is className. className is the JSX name for the HTML class attribute, because class is already a keyword in JavaScript. A Myntra sale badge can carry className sale, which becomes the class attribute on the real element. If you write class in JSX, treat it as a mistake and rename it to className. Other names also change, such as htmlFor on a label, because for is a keyword too. When you speak, keep class separate from className.

In review, hunt for this pattern first. A copied HTML snippet keeps class, and the style never attaches. The compiler does not treat class as the CSS hook in JSX. Replace class with className when the snippet enters a component. A Myntra card copied from a static page needs className on the badge before the sale colour appears. In JSX I write className, because class is a JavaScript keyword.

## 3. Text stays text

### 3.1 Escape

Escaped text is the idea to name first. Text placed in braces is escaped, so characters that look like tags show up as characters, not as elements. A Myntra review that contains a less-than sign stays visible text instead of opening a new tag. The model puts String(price) in the children, which is text, not a snippet of HTML. This is a reason JSX is safer than stitching HTML strings by hand. When you speak, keep escaped text separate from a real tag.

Retire this slip before it becomes a habit. A review string is inserted as raw HTML so bold tags from the user work. Raw HTML can also carry a script. The convenience and the risk arrive together. Show user text as an expression. Reach for raw HTML only with a reviewed, sanitised source. A Myntra review body should be a text child, not a blob of markup from the shopper. I put user text in braces so it stays text. I do not inject raw HTML by default.

### 3.2 One parent

Give the picture a name before you touch the tools. The name is One parent. JSX must produce one value, so adjacent tags are wrapped in a parent element or a fragment. A Myntra card returns one article that contains the image and the price, instead of returning both as siblings. If the compile error says adjacent elements, add a wrapper. A fragment is the wrapper you use when you do not want an extra box in the layout. When you speak, keep one return separate from two siblings.

Say the trap out loud so you can hear it. An array of elements is returned without a key plan, and the list later misbehaves. An array can be one value, but list children still need stable identity, which is the keys chapter. Wrap a fixed pair in a parent now, and learn keys before you map a long list. A Myntra card's title and price are a fixed pair. A list of products is a later problem. I return one parent for adjacent tags. A mapped list also needs keys.

## 4. Reading it daily

### 4.1 Reading a line

One case you can retell is enough to show that you understand Three parts. Read a JSX line as a name, then props, then children. That is the same order as the compiled call. A Myntra button with a label has the component name, maybe a className prop, and the label as a child. Point at each part on `function Title(props) { return <h2>{props.name}</h2>; }` : Title is the name, props.name is the expression, h2 is the tag. If the name is capital, it is your component. If it is lowercase, it is a host tag. When you speak, keep the name separate from the children.

Write the wrong move down, then replace it. A long JSX block is read as HTML only, so a curly expression is missed. The tags are familiar, and the braces are the part that is actually JavaScript. Find the braces first when you debug a wrong number on the screen. A Myntra price that shows blank often has an empty expression, not a broken tag name. I read JSX as name, props, children, and I look at the braces when a value is wrong.

### 4.2 Limit of the model

Start with the definition, then place it on a real screen. This definition is Two views. You see the tag syntax in the lesson text, and you run the call in Node, because those are the two things this site can teach safely. A Myntra title is described as `function Title(props) { return <h2>{props.name}</h2>; }`, and TitleElement.js prints h2 and Kurta. Do not paste the angle brackets into the js file and expect CI to compile them. The concept-model comment marks the file as a stand-in for the compiled output, not as a JSX parser. When you speak, keep the prose separate from the Node file.

In review, hunt for this pattern first. The lesson is skipped because the sample does not contain angle brackets. The brackets are syntax sugar. The call is the idea that runs. Read the inline tags, then run the file, and say both out loud. A Myntra engineer still writes tags in the app, and still understands they become calls. JSX is the syntax I write. createElement is the shape I can run here.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: JSX is syntax. A compiler turns the tags into a call. | The browser does not read the angle brackets directly.
line: Curly braces hold an expression, not a statement. | An if block is not written inside the braces.
line: In JSX I write className, not class. | class is a JavaScript keyword.
line: Adjacent tags need one parent or a fragment. | A function returns one value.
line: User text in braces stays text. | Raw HTML is not the default path.
line: I read a line as name, props, and children. | A capital name is a component.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Tags and a call.** The compiled call is the idea to name first. The compiled form is a call with a type and children, which the sample writes by hand as createElement. A Myntra heading written as an h2 around the word Kurta prints h2 and then Kurta. Match the inline example `function Title(props) { return <h2>{props.name}</h2>; }` with the print: the tag name is h2 and the text is the child. props can be null when the tag has no attributes, which is why the sample passes null. When you speak, keep the tag separate from the call.
- **2. Expressions.** One case you can retell is enough to show that you understand An expression. Curly braces mark a JavaScript expression, such as a variable or a ternary, and the result becomes a child. A Myntra paragraph prints Rs 799, and a second line prints in stock because the price is greater than zero. You would write the price as `{price}` inside a tag. The model passes String(price) as a child instead. An expression is a value. It is not a place for a full if block or a for loop. When you speak, keep plain text separate from an expression.
- **3. Text stays text.** Escaped text is the idea to name first. Text placed in braces is escaped, so characters that look like tags show up as characters, not as elements. A Myntra review that contains a less-than sign stays visible text instead of opening a new tag. The model puts String(price) in the children, which is text, not a snippet of HTML. This is a reason JSX is safer than stitching HTML strings by hand. When you speak, keep escaped text separate from a real tag.
- **4. Reading it daily.** One case you can retell is enough to show that you understand Three parts. Read a JSX line as a name, then props, then children. That is the same order as the compiled call. A Myntra button with a label has the component name, maybe a className prop, and the label as a child. Point at each part on `function Title(props) { return <h2>{props.name}</h2>; }` : Title is the name, props.name is the expression, h2 is the tag. If the name is capital, it is your component. If it is lowercase, it is a host tag. When you speak, keep the name separate from the children.
- **5. Edge.** The browser does not understand JSX directly.

## Practice Questions

1. What is JSX?

:::answer
**Answer:** JSX is syntax that lets you write HTML-like tags inside JavaScript, and a compiler turns them into a function call.

1. A Title function returns an h2.
2. The model prints h2 and Kurta through createElement.
3. CI does not run a JSX file.

**Edges:** The browser does not understand JSX directly.
:::

2. What do curly braces do in JSX?

:::answer
**Answer:** Inside curly braces you put a JavaScript expression, such as a price or a ternary.

1. Rs 799 is built by joining the children.
2. price greater than 0 chooses in stock.
3. Outside the braces a name stays plain text.

**Edges:** You do not write a whole if statement inside the braces.
:::

3. Why is className different from the HTML class attribute?

:::answer
**Answer:** class is a JavaScript keyword, so JSX uses the className attribute for styling.

1. HTML uses class.
2. JSX uses className.
3. The model can keep className on the props object.

**Edges:** Writing class can become a compile error or the wrong attribute.
:::

4. Why does JSX want one parent?

:::answer
**Answer:** A function returns one value, so two tags need one parent or a fragment around them.

1. createElement returns one object.
2. Two siblings can live in a children array.
3. A fragment groups them without an extra tag.

**Edges:** Two return values are not legal JavaScript.
:::

5. How does JSX stay safe with text?

:::answer
**Answer:** A curly expression is escaped as text, so a user's markup does not become a tag.

1. The name stays a string in the children.
2. Do not drop a raw HTML string in.
3. The model builds text with String(price).

**Edges:** dangerouslySetInnerHTML inserts raw HTML.
:::

6. What does the compiler turn JSX into?

:::answer
**Answer:** The compiler turns tags into a call like createElement, which keeps a type and children.

1. h2 is the type.
2. Kurta is the first child.
3. Props can be null.

**Edges:** Writing the call by hand is not required every day.
:::

## Assignment

Write one small file yourself today and run it. Write a createElement call that prints h2 and one product name. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Myntra. It is your practice, so do not invent a private number.

## Q&A

:::qa
How is JSX different from HTML?
---
The direct answer is this. JSX is syntax that lets you write HTML-like tags inside JavaScript, and a compiler turns them into a function call. A Title function returns an h2. A small Myntra scene makes the point concrete. The model prints h2 and Kurta through createElement. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. The browser does not understand JSX directly. It matters because a later review gets stuck on this part. CI does not run a JSX file. If that part is missing, the happy path still sounds fine and the review fails later. When they ask, say the tags compile into an element call.
:::

:::qa
How do you show a variable inside a tag?
---
The direct answer is this. Inside curly braces you put a JavaScript expression, such as a price or a ternary. Rs 799 is built by joining the children. A small Myntra scene makes the point concrete. price greater than 0 chooses in stock. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. You do not write a whole if statement inside the braces. It matters because a later review gets stuck on this part. Outside the braces a name stays plain text. If that part is missing, the happy path still sounds fine and the review fails later. When you mix text and a number, keep the expression in braces.
:::

:::qa
Why do you not write class in JSX?
---
The direct answer is this. class is a JavaScript keyword, so JSX uses the className attribute for styling. HTML uses class. A small Myntra scene makes the point concrete. JSX uses className. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Writing class can become a compile error or the wrong attribute. It matters because a later review gets stuck on this part. The model can keep className on the props object. If that part is missing, the happy path still sounds fine and the review fails later. When you attach a style, say className.
:::

:::qa
What happens if you return two tags with no wrapper?
---
The direct answer is this. A function returns one value, so two tags need one parent or a fragment around them. createElement returns one object. A small Myntra scene makes the point concrete. Two siblings can live in a children array. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Two return values are not legal JavaScript. It matters because a later review gets stuck on this part. A fragment groups them without an extra tag. If that part is missing, the happy path still sounds fine and the review fails later. When you have two tags, give them one parent.
:::

:::qa
Why does a user's text not become HTML?
---
The direct answer is this. A curly expression is escaped as text, so a user's markup does not become a tag. The name stays a string in the children. A small Myntra scene makes the point concrete. Do not drop a raw HTML string in. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. dangerouslySetInnerHTML inserts raw HTML. It matters because a later review gets stuck on this part. The model builds text with String(price). If that part is missing, the happy path still sounds fine and the review fails later. When you show user text, keep it as an expression.
:::

:::qa
What is the relationship between createElement and JSX?
---
The direct answer is this. The compiler turns tags into a call like createElement, which keeps a type and children. h2 is the type. A small Myntra scene makes the point concrete. Kurta is the first child. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Writing the call by hand is not required every day. It matters because a later review gets stuck on this part. Props can be null. If that part is missing, the happy path still sounds fine and the review fails later. When you debug, think about which call the compiler built.
:::

