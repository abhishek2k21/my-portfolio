---
title: JSX
slug: jsx
section: react
code: js
description: "JSX is tags inside JavaScript. A compiler turns them into an element call. Curly braces hold an expression. This lesson shows that call in Node."
tags: [react, jsx, create-element, expression]
---

## Introduction

JSX is a syntax that lets you write HTML-like tags inside JavaScript, and a compiler turns those tags into a function call that builds an element. A Myntra title can be written as `function Title(props) { return <h2>{props.name}</h2>; }`, which declares an `h2` element and places the product name inside it. The runnable sample below does not parse JSX directly; instead, it calls `createElement` and prints `h2` and `Kurta`, which is the exact shape of that compiled call. Because CI runs plain Node without a JSX compiler, the executable model uses plain JavaScript while the tag syntax stays in prose as inline code. When explaining this, always distinguish the tags you write in source files from the function call they compile into.

A common misconception is treating JSX as a string of HTML that the browser parses on its own. In reality, the browser receives compiled JavaScript, never the raw angle brackets from your source file. Always state clearly that a compiler rewrites the tags into `createElement` calls before the code ever ships. A Myntra product page delivers a bundle of these calls, and our sample's output of `h2` and `Kurta` is a simplified model of one such call.

## 1. Tags and a call

### 1.1 The syntax

The compiled form of JSX is a function call with a tag type and children, which our sample writes by hand using `createElement`. A Myntra heading written as an `h2` around the word `Kurta` prints `h2` followed by `Kurta`. Match the inline example `function Title(props) { return <h2>{props.name}</h2>; }` with the output: the tag name is `h2` and the text is its child. When a tag has no attributes, `props` can be `null`, which is why the sample passes `null` as the second argument. Keep the source tag syntax distinct from the underlying function call.

Avoid pasting JSX angle brackets directly into a plain Node file, because Node cannot parse JSX without a compile step. Since this course's CI runs plain Node only, keep the tag syntax in prose and run the `createElement` model in code. The Myntra sample file `TitleElement.js` runs and prints without any JSX syntax inside it, letting you describe JSX with inline tags while running a plain call of the same shape.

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

Children are the values placed between an opening tag and a closing tag, and they become the `children` array on the compiled element. For example, a Myntra price line can contain the text `"Rs "` followed by the number, giving one paragraph two children. The second sample joins those children into `Rs 799`, showing how multiple pieces combine into one line. A single child can be plain text, and multiple children still belong to one element because the parent tag is the single return value. Keep the parent tag separate from its children when describing the structure.

Do not return two sibling tags separated by a comma without a wrapper, because a JavaScript function can only return one value. Two adjacent elements need a single parent element or a fragment, which groups them in real React without adding an extra DOM node. A Myntra card can wrap its title and price inside one `section`, giving the component a single return value.

## 2. Expressions

### 2.1 Curly braces

Curly braces mark a JavaScript expression—such as a variable or a ternary—whose evaluated result becomes a child. In our model, a Myntra paragraph prints `Rs 799` and a second line prints `in stock` because `price` is greater than zero. In JSX you would write `{price}` inside the tag, whereas the Node model passes `String(price)` as a child. Remember that curly braces hold an expression that produces a value, not a full `if` block or `for` loop, so keep plain text distinct from dynamic expressions.

Pasting an `if` statement inside curly braces will fail to compile because statements do not evaluate to a value you can place in an element. Instead, use a ternary expression or compute the text in a variable before the `return` statement. The sample below uses a ternary to pick `"in stock"` and prints that word.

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

`className` is the JSX equivalent of the HTML `class` attribute, because `class` is already a reserved keyword in JavaScript. A Myntra sale badge uses `className="sale"`, which becomes the `class` attribute on the rendered DOM element. Other HTML attributes that clash with JavaScript keywords also change—for example, `for` on a `<label>` becomes `htmlFor`—so always keep HTML attribute names separate from their JSX prop equivalents.

When reviewing code, watch out for HTML snippets copied into a component with `class` left intact, which prevents styles from attaching properly. The compiler does not treat `class` as the CSS hook in JSX, so rename `class` to `className` whenever HTML enters a component. A Myntra card copied from a static page needs `className` on its badge before the sale colour appears.

## 3. Text stays text

### 3.1 Escape

Text placed inside curly braces is escaped automatically, so characters that look like HTML tags render as literal characters rather than new elements. A Myntra shopper review containing a less-than sign stays visible text instead of opening a tag. Our model puts `String(price)` into `children` as plain text, not raw HTML markup, which is why JSX is much safer than stitching HTML strings together by hand.

Avoid inserting a review string as raw HTML just so user-typed bold tags will render, because raw HTML can also smuggle in executable scripts. Convenience and security risk arrive together, so render user text as a normal expression and reserve raw HTML for reviewed, sanitised sources. A Myntra review body should always be a text child rather than raw markup from a shopper.

### 3.2 One parent

Because a JSX expression must evaluate to a single value, adjacent tags must be wrapped in one parent element or a fragment. A Myntra card returns a single `article` containing both the image and the price rather than returning them as ungrouped siblings. If the compiler complains about adjacent JSX elements, add a wrapper—using a fragment when you do not want an extra box in the layout.

Returning an array of elements without a key strategy can also cause trouble later when the list updates. Even though an array is a single value, list children still need stable identity, which we cover in the keys chapter. Wrap fixed pairs like a Myntra card's title and price in a parent now, and plan for keys before mapping over a list of products.

## 4. Reading it daily

### 4.1 Reading a line

Read a JSX line in the same order as the compiled call: name, then props, then children. A Myntra button has a component name, perhaps a `className` prop, and its label as a child. On `function Title(props) { return <h2>{props.name}</h2>; }`, `Title` is the component name, `h2` is the host tag, and `props.name` is the expression child. Capitalised names refer to your own components, while lowercase names refer to built-in host tags.

Do not skim a long JSX block as if it were plain HTML, or you will miss the curly-brace expressions where the JavaScript actually runs. When debugging a wrong number on screen, look at the braces first. A Myntra price showing blank usually points to an empty or undefined expression rather than a broken tag name.

### 4.2 Limit of the model

You see JSX tag syntax in the lesson text and run the compiled `createElement` call in Node, because those are the two layers this environment can teach safely. A Myntra title is shown as `function Title(props) { return <h2>{props.name}</h2>; }` in prose, while `TitleElement.js` prints `h2` and `Kurta`. Do not paste angle brackets into the `.js` file expecting CI to compile them; the `concept-model` comment marks the file as a stand-in for compiled output, not a JSX parser.

Do not skip a lesson just because the runnable sample lacks angle brackets. The brackets are syntax sugar, while the function call is the concept that actually executes. Read the inline tags, run the Node file, and understand how every tag you write in an app becomes a call under the hood.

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

