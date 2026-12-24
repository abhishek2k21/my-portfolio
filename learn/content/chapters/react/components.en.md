---
title: Components
slug: components
section: react
code: js
description: "A component is a function that takes input and returns a description of one part of the screen. Small functions together make the page."
tags: [react, component, tree, render]
---

## Introduction

A component is a function that takes input and returns a description of one piece of the screen, rather than painting pixels directly. For example, a Netflix row can be a function that receives a title and returns a description of that title card. The sample below prints `p` and `Hello Asha`—that returned object is the description, not a browser window. React later turns those descriptions into the actual screen, while this lesson uses a plain Node stand-in because CI does not run React. Keep the component function distinct from the description it returns.

Avoid thinking of a component as an HTML file or a class that directly mutates the DOM. The function's job is purely to describe the UI; painting is a separate, later step that this model does not perform. A Netflix title card function simply returns text and a type without calling any browser API.

## 1. One function

### 1.1 The definition

`Greeting` takes `props` and returns an object whose text is `"Hello "` plus the name, standing in for a paragraph on screen. A Netflix greeting for Asha prints `p` and `Hello Asha`, letting you inspect the description without a browser. If you swap the name to Ravi, the text becomes `Hello Ravi` while the type stays `p`. The `concept-model` comment marks this file as a teaching stand-in rather than the real React renderer. Keep `props` (the input) separate from the returned description object.

Do not let a component write straight to a global variable instead of returning a description. Hidden side-effect writes are hard to test, and a second call can overwrite the first view. Always return the description object so the caller can print it or React can render it. Our sample prints the returned fields so a test can verify them without relying on any global state.

This file is a concept model, not the real React or Next runtime. A component is a function that returns a description of the screen. Read the print as a stand-in for the screen, because CI does not start the framework.

```js GreetingView.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function Greeting(props) {
  return { type: "p", text: "Hello " + props.name };
}
const view = Greeting({ name: "Asha" });
console.log(view.type);
console.log(view.text);
```

**Expected output**

```output
p
Hello Asha
```

### 1.2 A capital name

React treats a capitalised name as your own component and a lowercase name as a built-in host tag such as `p` or `div`. A Netflix card component might be named `TitleCard`, while the paragraph inside it remains the lowercase tag `p`. If you rename `Greeting` to `greeting`, a real JSX compiler would look for a host tag instead of calling your function. Our model mirrors that split by using a string `type` for host tags and a function for components.

A common mistake is naming a new component `card` and wondering why React never calls it. Because lowercase means a host tag, the function sits unused. Rename it to `Card` and call `Card` from the parent—a Netflix row of cards should use `Card` or `TitleCard`, never `card`.

## 2. A tree

### 2.1 Parent and child

A parent component calls child components, and their return values nest into a tree of descriptions. A Netflix list of two titles prints `ul` followed by `Idli,Dosa`, representing a parent holding two child items. The `children` array length matches the number of labels passed in. Data flows downward through arguments, so the child never reaches into the parent's local variables.

Avoid having a child component import a private list directly from the parent file instead of receiving `labels` as props. Doing so couples the child to that single parent and forces tests to set up hidden module state. Pass `labels` as props so the child stays reusable—`Line` can render either a Netflix title or a help label as long as it receives the text.

This file is a concept model, not the real React or Next runtime. A larger component builds a tree by calling smaller components. Read the print as a stand-in for the screen, because CI does not start the framework.

```js ShowList.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function Line(props) {
  return { type: "li", text: props.label };
}
function ShowList(props) {
  return { type: "ul", children: props.labels.map((label) => Line({ label })) };
}
const view = ShowList({ labels: ["Idli", "Dosa"] });
console.log(view.type);
console.log(view.children.map((item) => item.text).join(","));
```

**Expected output**

```output
ul
Idli,Dosa
```

### 2.2 One job

A component that does one job can be reused cleanly, whereas one that does five jobs becomes rigid and hard to maintain. A Netflix play button works well as its own component, shared across both the hero banner and a row instead of being duplicated. If you cannot summarise a component's job in a few words, it is probably doing too much. At the same time, splitting prematurely without a second use case creates unnecessary noise—wait for a repeated piece or a clear testing boundary.

In code reviews, watch out for turning every `div` into its own component on the first draft. Over-splitting makes the tree deep and forces readers to jump across files just to trace one title. Extract a component when a piece repeats, has a clear name, or needs its own test: a Netflix title and its play button may be two components, while the spacing `div` between them can stay inline.

## 3. Same input

### 3.1 A pure render

A pure render means the same props always produce the same description, without hidden reads of the clock, storage, or network. A Netflix card for *Wednesday* should return the exact same title every time those props are passed; calling `Greeting` twice with `"Asha"` always yields `Hello Asha`. React can safely skip redundant work when it trusts this rule, whereas an unexpected side effect during render breaks that trust.

Do not read the current time or local storage inside the render body just to make a greeting feel dynamic. Two calls with the same props would then return different results, making tests unpredictable. Pass time or progress in as a prop instead—for example, a Netflix continue-watching label should receive its progress number via props rather than reading storage during render.

### 3.2 Description, not paint

Render here means running the component function to get a UI description, while paint is the later browser step that puts pixels on the screen. A Netflix page render produces a tree of title cards, and the browser paints that tree afterward. Our sample output represents the description; there is no browser window in CI, and the `concept-model` comment marks the file accordingly. Keeping these two phases separate prevents you from placing DOM calls inside a component function.

Never call a DOM method to set text inside the component body. Mixing description and painting forces tests to mock a fake document. Instead, return the text in the description and let the renderer apply it—`Greeting` returns `Hello Asha` and never touches a document.

## 4. How to say it

### 4.1 One sentence

You can summarise a component in one clear sentence: it is a function that takes input and returns a description of a piece of the screen. Adding a concrete example—like a Netflix title card function inside a row of cards—makes it immediately clear. Avoid defining a component as "HTML", and only bring in capitalised names and the component tree when asked how pieces fit together.

Do not start an explanation with "virtual DOM" before stating that a component is a function. A listener needs the core definition first, and jargon without context skips over it. Lead with the `Greeting` model—input `name`, output `Hello Asha`—and mention the virtual DOM only when asked what React does next.

### 4.2 The limit of the model

The stand-in is a plain Node function returning an object so you can see how components work without installing React. In CI, `Greeting` prints `Hello Asha` and `ShowList` prints `Idli,Dosa`. Check the `concept-model` comment before treating that returned object as a real React element; the shape teaches the core flow—function in, description out—without needing the library's internal object format.

Do not copy the returned plain object into a real React app expecting React to render it directly. This model is a teaching picture, while real elements come from JSX or React's own functions. Learn the flow here, and in a real Netflix app return JSX from a capitalised function—the core idea remains function in, description out.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A component is a function that returns a description of a piece of the screen. | This definition says both function and description.
line: A capital name is my component. A lowercase name is a tag. | The name card becomes a tag.
line: Parents pass data down through props. | A child does not read the parent's secret variables.
line: Same props should return the same description. | Do not read the clock during render.
line: Render builds a description. Paint comes later. | A DOM call inside the function is the wrong place.
line: This file is a stand-in. Real React builds the elements. | The comment says concept-model.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. One function.** Greeting is the idea to name first. Greeting takes props and returns an object whose text is Hello plus the name, which stands in for a paragraph on screen. A Netflix greeting for Asha prints p and then Hello Asha, so you can see the description without a browser. Change the name in your head to Ravi. The text should become Hello Ravi and the type should stay p. The comment in the file says concept-model, which means this is not the real React renderer. When you speak, keep props separate from the returned object.
- **2. A tree.** One case you can retell is enough to show that you understand A tree. A parent component calls child components, and the return values nest into a tree of descriptions. A Netflix list of two titles prints ul and then Idli,Dosa, which is the parent holding two children. Count the children array. It should match the number of labels you passed in. Data goes down through arguments. The child does not reach into the parent's local variables. When you speak, keep the parent separate from the child.
- **3. Same input.** Pure render is the idea to name first. A pure render means the same props produce the same description, with no hidden read of the clock or the network. A Netflix card for the title Wednesday should return that title every time those props are passed. Call the function twice with Asha. Both texts should be Hello Asha. React can skip work when it trusts this rule. A surprise write during render breaks that trust. When you speak, keep props separate from the description.
- **4. How to say it.** One case you can retell is enough to show that you understand The sentence. The sentence is: a component is a function that takes input and returns a description of a piece of the screen. You can add that a Netflix title card is one such function, and a row is a parent of many cards. Say it once without the word HTML. If HTML is the whole answer, the definition is missing. Then mention the capital name and the tree if they ask how pieces fit. When you speak, keep function separate from description.
- **5. Edge.** A component does not paint the screen by itself.

## Practice Questions

1. What is the definition of a component?

:::answer
**Answer:** A component is a function that takes input and returns a description of one piece of the screen.

1. Greeting takes a name from props.
2. The return object has type p and the text Hello Asha.
3. This is a concept model, not the React runtime.

**Edges:** A component does not paint the screen by itself.
:::

2. Why is a small component different from a large page?

:::answer
**Answer:** A small component does one job, so it is easier to reuse and easier to test.

1. Line returns only one label.
2. ShowList joins lines into a list.
3. The names Idli and Dosa stay separate items.

**Edges:** Too many tiny components split a file without a reason.
:::

3. How does the return value become a screen?

:::answer
**Answer:** The function returns a description, and React is what puts that description on the screen.

1. Our model returns an object.
2. Real React builds elements.
3. CI does not start the framework.

**Edges:** Calling a DOM method inside the return is the wrong place.
:::

4. Why does a component name start with a capital letter?

:::answer
**Answer:** A capital name says this is your component, and a lowercase name is read like a built-in tag.

1. Greeting is capitalised.
2. p is a lowercase tag.
3. In the model, type p is a string.

**Edges:** A lowercase name by mistake turns your component into a tag.
:::

5. What does it mean for a component to behave like a pure function?

:::answer
**Answer:** For the same props, a component should return the same description, so the screen does not have to guess.

1. Asha should always give Hello Asha.
2. Do not read a random time inside the render.
3. Let the data come from props.

**Edges:** A network call during render can change the screen on every pass.
:::

6. What does the component tree mean?

:::answer
**Answer:** The component that calls another one is the parent, and the one that is called is the child.

1. ShowList is the parent.
2. Line is the child.
3. Both labels sit in the children array.

**Edges:** A child does not receive the parent's private variables directly.
:::

## Assignment

Write one small file yourself today and run it. Write a function that takes a name and returns an object with Hello plus that name, then print it. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Netflix. It is your practice, so do not invent a private number.

## Q&A

:::qa
How would you define a component in one interview line?
---
The direct answer is this. A component is a function that takes input and returns a description of one piece of the screen. Greeting takes a name from props. A small Netflix scene makes the point concrete. The return object has type p and the text Hello Asha. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A component does not paint the screen by itself. It matters because a later review gets stuck on this part. This is a concept model, not the React runtime. If that part is missing, the happy path still sounds fine and the review fails later. When they ask, use the words function and description.
:::

:::qa
Why not write the whole page in one function?
---
The direct answer is this. A small component does one job, so it is easier to reuse and easier to test. Line returns only one label. A small Netflix scene makes the point concrete. ShowList joins lines into a list. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Too many tiny components split a file without a reason. It matters because a later review gets stuck on this part. The names Idli and Dosa stay separate items. If that part is missing, the happy path still sounds fine and the review fails later. Make a new component when the same piece appears in a second place.
:::

:::qa
Who paints the description that React receives?
---
The direct answer is this. The function returns a description, and React is what puts that description on the screen. Our model returns an object. A small Netflix scene makes the point concrete. Real React builds elements. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Calling a DOM method inside the return is the wrong place. It matters because a later review gets stuck on this part. CI does not start the framework. If that part is missing, the happy path still sounds fine and the review fails later. When paint comes up, say React matches the description to the screen.
:::

:::qa
What changes between a lowercase name and a capital name in React?
---
The direct answer is this. A capital name says this is your component, and a lowercase name is read like a built-in tag. Greeting is capitalised. A small Netflix scene makes the point concrete. p is a lowercase tag. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A lowercase name by mistake turns your component into a tag. It matters because a later review gets stuck on this part. In the model, type p is a string. If that part is missing, the happy path still sounds fine and the review fails later. When you create a component, keep the first letter capital.
:::

:::qa
Why is a different output for the same input a problem?
---
The direct answer is this. For the same props, a component should return the same description, so the screen does not have to guess. Asha should always give Hello Asha. A small Netflix scene makes the point concrete. Do not read a random time inside the render. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A network call during render can change the screen on every pass. It matters because a later review gets stuck on this part. Let the data come from props. If that part is missing, the happy path still sounds fine and the review fails later. When you need outside data, keep that work outside the render itself.
:::

:::qa
How do you recognise a parent and a child?
---
The direct answer is this. The component that calls another one is the parent, and the one that is called is the child. ShowList is the parent. A small Netflix scene makes the point concrete. Line is the child. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A child does not receive the parent's private variables directly. It matters because a later review gets stuck on this part. Both labels sit in the children array. If that part is missing, the happy path still sounds fine and the review fails later. When data must go down, send it through props.
:::

