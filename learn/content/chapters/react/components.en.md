---
title: Components
slug: components
section: react
code: js
description: "A component is a function that takes input and returns a description of one part of the screen. Small functions together make the page."
tags: [react, component, tree, render]
---

## Introduction

A component is the idea to name first. A component is a function that takes input and returns a description of one piece of the screen, not a painted pixel. A Netflix row can be a function that receives a title and returns a description of that title card. The sample prints p and Hello Asha, which is the description, not a browser window. React, the library, later turns descriptions into the screen. This lesson uses a Node stand-in because CI does not run React. When you speak, keep a function separate from a description.

Retire this slip before it becomes a habit. People say a component is an HTML file, or a class that always touches the DOM. The function's job is to describe. Painting is a later step that this model does not do. Say the definition with function and description, then show the returned object. A Netflix title card function returns text and a type. It does not call a browser API in this lesson. A component is a function that returns a description of a piece of the screen.

## 1. One function

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles a show title split into small screen pieces. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: One function
subtitle: Like Netflix showing how a title card function returns a description
nodes: Input | Function | Out
captions: name | Greeting | text
pill: ok | focus
step: 1. Input | The name arrives through props. | focus: 0
step: 2. Function | Greeting is the component. | focus: 1
step: 3. Out | The text Hello Asha is the description. | focus: 2
:::

### 1.1 The definition

:::steps
title: The definition
subtitle: Like Netflix and The definition
nodes: Input | Function | Out
captions: name | Greeting | text
pill: ok | focus
step: 1. Input | The name arrives through props. | focus: 0
step: 2. Function | Greeting is the component. | focus: 1
step: 3. Out | The text Hello Asha is the description. | focus: 2
:::

Greeting is the idea to name first. Greeting takes props and returns an object whose text is Hello plus the name, which stands in for a paragraph on screen. A Netflix greeting for Asha prints p and then Hello Asha, so you can see the description without a browser. Change the name in your head to Ravi. The text should become Hello Ravi and the type should stay p. The comment in the file says concept-model, which means this is not the real React renderer. When you speak, keep props separate from the returned object.

Retire this slip before it becomes a habit. The function writes straight to a global string instead of returning a description. A hidden write is hard to test, and a second call can overwrite the first view. Return the object. Let the caller print it or let React render it. The sample prints the returned fields, so a test can read them without a global. A component returns a description. It does not hide the view in a global.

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

:::steps
title: A capital name
subtitle: Like Netflix and A capital name
nodes: Name | Tag | Read
captions: Greeting | p | type
pill: ok | focus
step: 1. Name | A component name starts with a capital letter. | focus: 0
step: 2. Tag | p is a lowercase built-in tag. | focus: 1
step: 3. Read | In the model the type is the string p. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Capital versus lower. React treats a capital name as your component and a lowercase name as a host tag such as p or div. A Netflix card component might be named TitleCard, while the paragraph inside it is still the lowercase tag p. If you rename Greeting to greeting, a real JSX file would look for a tag, not your function. Our model uses a string type for the tag and a function for the component, which is the same split. When you speak, keep a capital name separate from a lowercase tag.

Say the trap out loud so you can hear it. A new component is named card, and the team wonders why React does not call it. Lowercase means tag. The function sits unused because the name never looked like a component. Rename it to Card, and call Card from the parent. A Netflix row of cards should be named Card or TitleCard, not card. I start component names with a capital letter so they are not read as tags.

## 2. A tree

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles a show title split into small screen pieces. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: A tree
subtitle: Like Netflix showing how lines sit inside a list
nodes: Parent | Child | Tree
captions: ShowList | Line | ul
pill: ok | focus
step: 1. Parent | ShowList takes the labels. | focus: 0
step: 2. Child | Line is the item for one label. | focus: 1
step: 3. Tree | The print is ul and Idli,Dosa. | focus: 2
:::

### 2.1 Parent and child

:::steps
title: Parent and child
subtitle: Like Netflix and Parent and child
nodes: Parent | Child | Tree
captions: ShowList | Line | ul
pill: ok | focus
step: 1. Parent | ShowList takes the labels. | focus: 0
step: 2. Child | Line is the item for one label. | focus: 1
step: 3. Tree | The print is ul and Idli,Dosa. | focus: 2
:::

One case you can retell is enough to show that you understand A tree. A parent component calls child components, and the return values nest into a tree of descriptions. A Netflix list of two titles prints ul and then Idli,Dosa, which is the parent holding two children. Count the children array. It should match the number of labels you passed in. Data goes down through arguments. The child does not reach into the parent's local variables. When you speak, keep the parent separate from the child.

Write the wrong move down, then replace it. The child imports a secret list from the parent file instead of receiving labels. The child then only works next to that one parent, and a test must build the secret. Pass labels as props, and keep the child usable on its own. Line can render a Netflix title or a help label, as long as it receives the text. Parents pass data down. Children do not import the parent's secrets.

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

:::steps
title: One job
subtitle: Like Netflix and One job
nodes: Job | List | Reuse
captions: label | many | again
pill: ok | focus
step: 1. Job | Line only shows a label. | focus: 0
step: 2. List | ShowList joins many lines. | focus: 1
step: 3. Reuse | Line can also run inside another list. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is One job. A component that does one job can be reused, and a component that does five jobs becomes a page you cannot move. A Netflix play button can be its own component, used on the hero and on a row, instead of copied twice. If you cannot name the job in three words, the function is probably doing too much. Splitting without a second use is also noise. Wait for a repeated piece or a test that wants a small function. When you speak, keep one job separate from a whole page.

In review, hunt for this pattern first. Every div becomes a component on the first draft. The tree gets deep, and a reader jumps through files to see one title. Extract a component when the piece repeats, has a name, or needs its own test. A Netflix title and its play button may be two components. The spacing div between them can stay inline. I extract a component for a repeated job, not for every tag.

## 3. Same input

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles a show title split into small screen pieces. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Same input
subtitle: Like Netflix showing why the same props should give the same description
nodes: Props | Same | Guess
captions: in | out | no
pill: ok | focus
step: 1. Props | The input is props. | focus: 0
step: 2. Same | The same props should give the same text. | focus: 1
step: 3. Guess | The screen should not have to guess. | focus: 2
:::

### 3.1 A pure render

:::steps
title: A pure render
subtitle: Like Netflix and A pure render
nodes: Props | Same | Guess
captions: in | out | no
pill: ok | focus
step: 1. Props | The input is props. | focus: 0
step: 2. Same | The same props should give the same text. | focus: 1
step: 3. Guess | The screen should not have to guess. | focus: 2
:::

Pure render is the idea to name first. A pure render means the same props produce the same description, with no hidden read of the clock or the network. A Netflix card for the title Wednesday should return that title every time those props are passed. Call the function twice with Asha. Both texts should be Hello Asha. React can skip work when it trusts this rule. A surprise write during render breaks that trust. When you speak, keep props separate from the description.

Retire this slip before it becomes a habit. The component reads the current time during render so the greeting feels fresh. Two calls with the same name now differ, and a test cannot know the text. Pass the time in as a prop if you truly need it, or update it outside render. A Netflix continue-watching label can receive a progress number as a prop instead of reading storage during render. Same props, same description. I pass extra facts in instead of reading them during render.

### 3.2 Description, not paint

:::steps
title: Description, not paint
subtitle: Like Netflix and Description, not paint
nodes: Return | React | CI
captions: object | later | node
pill: ok | focus
step: 1. Return | The function returns an object. | focus: 0
step: 2. React | React builds the screen later. | focus: 1
step: 3. CI | CI only runs the Node model. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Render versus paint. Render here means running the function to get a description. Paint is the later step that puts pixels on the screen. A Netflix page render can produce a tree of title cards, and the browser paints that tree afterwards. Our prints are the description. There is no window in CI, and the comment marks the file as a concept model. Keeping those words apart stops you from putting DOM calls inside the component function. When you speak, keep render separate from paint.

Say the trap out loud so you can hear it. The component calls a DOM method to set text during the function body. The description and the paint get mixed, and a test needs a fake document. Return the text in the description, and let the renderer apply it. The Greeting sample returns Hello Asha. It never looks up a document. The component returns a description. React paints. My Node file only models the return.

## 4. How to say it

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles a show title split into small screen pieces. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: How to say it
subtitle: Like Netflix showing how to say the definition in an interview
nodes: Function | Input | Out
captions: is | props | description
pill: ok | focus
step: 1. Function | Say function first. | focus: 0
step: 2. Input | Then say input or props. | focus: 1
step: 3. Out | End with description. | focus: 2
:::

### 4.1 One sentence

:::steps
title: One sentence
subtitle: Like Netflix and One sentence
nodes: Function | Input | Out
captions: is | props | description
pill: ok | focus
step: 1. Function | Say function first. | focus: 0
step: 2. Input | Then say input or props. | focus: 1
step: 3. Out | End with description. | focus: 2
:::

One case you can retell is enough to show that you understand The sentence. The sentence is: a component is a function that takes input and returns a description of a piece of the screen. You can add that a Netflix title card is one such function, and a row is a parent of many cards. Say it once without the word HTML. If HTML is the whole answer, the definition is missing. Then mention the capital name and the tree if they ask how pieces fit. When you speak, keep function separate from description.

Write the wrong move down, then replace it. The answer starts with virtual DOM and never says function. A beginner listener needed the definition, and the jargon skipped it. Give the function sentence first. Add virtual DOM only if they ask what React does next. A Netflix interview can still be answered with the Greeting model: input name, output Hello Asha. A component is a function that returns a description. I say that before any jargon.

### 4.2 The limit of the model

:::steps
title: The limit of the model
subtitle: Like Netflix and The limit of the model
nodes: Node | React | Mark
captions: runs | real | comment
pill: ok | focus
step: 1. Node | Node prints an object. | focus: 0
step: 2. React | Real React builds elements. | focus: 1
step: 3. Mark | The comment says concept-model. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The stand-in. The stand-in is a plain Node function that returns an object, so you can see the idea without installing React. A Netflix lesson in CI prints Hello Asha from Greeting and Idli,Dosa from ShowList. Open the file and find the concept-model comment before you treat the object as a real React element. The shape is teaching shape: function in, description out. The library's exact object is not required to learn that. When you speak, keep the model separate from the library.

In review, hunt for this pattern first. A reader copies the returned object into a real app and expects React to accept it. The model is a picture. Real elements come from React's own functions. Learn the definition here, and in a real app return JSX from a capitalised function. A Netflix app would use JSX for a title, which the next chapter shows as text, while this chapter's program stays plain Node. This file models a component. A real app uses React, and the idea is still function in, description out.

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

