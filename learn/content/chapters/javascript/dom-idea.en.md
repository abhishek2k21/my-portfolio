---
title: "The idea of the DOM"
slug: dom-idea
section: javascript
code: js
description: "What the DOM tree is, and a small model of it with plain objects."
tags: [javascript, dom, tree, concept-model]
---

## Introduction

DOM means Document Object Model. It is the live tree the browser builds from your HTML file. It is not the text of the file. Each element becomes a node, with its attributes and children. JavaScript can read and change that tree, and the page updates. The runnable files in this chapter do not run in a browser. They are a list of plain objects, so Node can print the same idea.

In a real browser, document.querySelector("#cart") finds a node. textContent changes the text. createElement builds a new node and append puts it on a parent. Here we find an id with objects.find and change a text field. The comment // concept-model says this is a stand-in. When you open a browser, these steps become methods on document. The idea first, then the API.

## 1. The tree

:::company
name: Google
url: https://www.google.com
hi: Google jaisa results page browser ke DOM tree se heading aur links dikha sakta hai. Yeh Google ka private DOM nahi hai, sirf seekhne ka example hai.
en: A results page like Google can show a heading and links from the browser DOM tree. This is a teaching example, not a private DOM from Google.
:::

:::steps
title: The tree
subtitle: Like Google showing a menu heading
nodes: File | Parse | Nodes
captions: text | browser | tree
pill: ok | focus
step: 1. File | HTML is a text file. | focus: 0
step: 2. Parse | The browser parses it into a tree. | focus: 1
step: 3. Nodes | Each element is a node. | focus: 2
:::

### 1.1 From HTML to nodes

:::steps
title: From HTML to nodes
subtitle: Like Google and From HTML to nodes
nodes: File | Parse | Nodes
captions: text | browser | tree
pill: ok | focus
step: 1. File | HTML is a text file. | focus: 0
step: 2. Parse | The browser parses it into a tree. | focus: 1
step: 3. Nodes | Each element is a node. | focus: 2
:::

When a browser opens MenuPage.html, it reads the tags and builds nodes. The html node has children head and body. body can have children h1 and p. That is the same tree the HTML chapters built from nesting. Now each node in that tree is an object with properties: tag name, attributes, children, and text. If you change the source text, the tree is built again when the browser reads the file. If you change a node, the page can change at once, without a new file.

The document object is access to the root of the tree. document.documentElement is the html node. document.body is body. document.getElementById("cart") finds by id. querySelector takes a CSS selector, such as "#cart" or ".price". querySelectorAll gives a list of all matches, not one node. In the sample, nodes is an array and find runs by id. That is a model of querySelector, not the method itself. The output is cart and 0. A wrong id makes find return undefined, and .text will throw. A real querySelector returns null too.

This is a concept model, not the browser DOM. It finds a node by id in a list of plain objects and prints the text.

```js FindNode.js run
// concept-model: find a node in a plain list, not a browser query
const nodes = [
  { id: "title", text: "Menu" },
  { id: "cart", text: "0" },
];
const found = nodes.find((node) => node.id === "cart");
console.log(found.id);
console.log(found.text);
```

**Expected output**

```output
cart
0
```

### 1.2 Text and attributes

:::steps
title: Text and attributes
subtitle: Like Google and Text and attributes
nodes: textContent | Attribute | innerHTML
captions: text | fact | avoid
pill: ok | focus
step: 1. textContent | textContent changes text. It does not build tags. | focus: 0
step: 2. Attribute | setAttribute changes a fact, such as href. | focus: 1
step: 3. Avoid innerHTML | innerHTML turns a string into HTML. | focus: 2
:::

node.textContent = "Dinner" replaces that node's text. If the string contains <b>, it shows as text. It does not become a tag. That is the safe default. innerHTML parses a string into nodes. Putting a user's text into innerHTML is XSS: they can stick a script in. Keep textContent unless you are building a trusted template. The sample title.text = "Dinner" is that idea. The output is Dinner and length 1. The list length did not change. Only the field did.

Attributes are read with getAttribute and setAttribute. input.value is the current value of a form field, and it can differ from the attribute's starting value. id and classList are for class. classList.add("open") does not smash the class string. className replaces the whole string. The sample has no class. When you move to a browser, use textContent first, then classList. Leave innerHTML until you have a sanitizer. In the concept model, the text field is enough.

## 2. Finding

:::company
name: Google
url: https://www.google.com
hi: Google jaisa results page browser ke DOM tree se heading aur links dikha sakta hai. Yeh Google ka private DOM nahi hai, sirf seekhne ka example hai.
en: A results page like Google can show a heading and links from the browser DOM tree. This is a teaching example, not a private DOM from Google.
:::

:::steps
title: Finding
subtitle: Like Google showing a cart node
nodes: Selector | Find | Null
captions: #cart | match | missing
pill: ok | focus
step: 1. Selector | The real API takes a CSS selector. | focus: 0
step: 2. Find | In the model, find runs by id. | focus: 1
step: 3. Null | If it is missing, null or undefined. | focus: 2
:::

### 2.1 One node

:::steps
title: One node
subtitle: Like Google and One node
nodes: Selector | Find | Null
captions: #cart | match | missing
pill: ok | focus
step: 1. Selector | The real API takes a CSS selector. | focus: 0
step: 2. Find | In the model, find runs by id. | focus: 1
step: 3. Null | If it is missing, null or undefined. | focus: 2
:::

querySelector gives the first match, in document order. "p.price" is the first price paragraph. "#hero .price" is the price inside that id. That is a selector, not specificity. The selector from the CSS chapter works here. The model is not that smart. It only does id === "cart". When you write a model, write in a comment what the real call would be. The sample's first comment does that. Think before the output: the cart node's text is "0". If you find title, the text is Menu.

querySelectorAll gives a NodeList, not an array. It has forEach. map was missing in old browsers. Array.from(list) builds an array. In the model, nodes is already an array, so map is direct. Do not query the same node again and again inside a loop. Find it once and keep it in a variable. The sample calls find once. A live NodeList keeps updating for some collections. querySelectorAll is static. That detail can wait. For now, one find and one variable.

### 2.2 Parent and children

:::steps
title: Parent and children
subtitle: Like Google and Parent and children
nodes: parent | children | Walk
captions: up | down | model
pill: ok | focus
step: 1. Parent | parentNode is the node above. | focus: 0
step: 2. Children | children are the element children. | focus: 1
step: 3. Walk | In the model, walk up with a parent field. | focus: 2
:::

A real node has parentNode, children, and nextElementSibling. children is only element children. childNodes also keeps text nodes, such as spaces. So children is often cleaner. In the model we can keep a children array and a parent field. The events chapter will use the parent field for bubbling. In the DOM chapter, find is on a list, not a tree walk. When you need the tree, you write a recursion from the root through children. Recursion stops when children is empty. That is the same stop the functions chapter asked for.

closest("article") gives the first match walking upward. matches(".price") says whether this node fits the selector. That is how you run CSS selectors on a node. In the model, closest is a while loop: while there is a parent, check id or class. The sample does not run that loop yet. You will see bubble in the events chapter, which is the parent chain. The DOM idea is these three: tree, find, and text change. The other methods sit on top of those three.

## 3. Change and create

:::company
name: Google
url: https://www.google.com
hi: Google jaisa results page browser ke DOM tree se heading aur links dikha sakta hai. Yeh Google ka private DOM nahi hai, sirf seekhne ka example hai.
en: A results page like Google can show a heading and links from the browser DOM tree. This is a teaching example, not a private DOM from Google.
:::

:::steps
title: Change and create
subtitle: Like Google showing a new item
nodes: Find | Set | Same
captions: node | Dinner | length 1
pill: ok | focus
step: 1. Find | Find the node first. | focus: 0
step: 2. Set | Set the text field or textContent. | focus: 1
step: 3. Same list | The length does not change. | focus: 2
:::

### 3.1 Changing text

:::steps
title: Changing text
subtitle: Like Google and Changing text
nodes: Find | Set | Same
captions: node | Dinner | length 1
pill: ok | focus
step: 1. Find | Find the node first. | focus: 0
step: 2. Set | Set the text field or textContent. | focus: 1
step: 3. Same list | The length does not change. | focus: 2
:::

ChangeText.js finds title, sets text to Dinner, and prints Dinner and 1. nodes[0].text is also Dinner, because find gives that same object, not a copy. That was the find point in the objects chapter. In the DOM, querySelector also gives the node that is in the tree. Setting textContent updates the tree and the browser paints. The model does not paint. The print is the proof. If you assign a new object title = { text: "Dinner" }, the old Menu stays inside the list. Set the field. Do not build a new object unless you also change the list.

If you must change text on many nodes, loop querySelectorAll or the model list. Set textContent on each node. Do not build everything as one string with innerHTML. A loop is clear and stays away from XSS. An empty string removes the text, not the node. remove() is how a node leaves. The sample does not remove. Length stays 1. Showing length 2 by adding a second node is a different step, in the next subsection.

This is also a concept model. Changing the text field changes that same object in the list. The browser does not paint here.

```js ChangeText.js run
// concept-model: changing text on a plain object, not a live DOM node
const nodes = [{ id: "title", text: "Menu" }];
const title = nodes.find((node) => node.id === "title");
title.text = "Dinner";
console.log(title.text);
console.log(nodes.length);
```

**Expected output**

```output
Dinner
1
```

### 3.2 A new node

:::steps
title: A new node
subtitle: Like Google and A new node
nodes: Create | Text | Append
captions: element | words | parent
pill: ok | focus
step: 1. Create | createElement builds a tag. | focus: 0
step: 2. Text | textContent puts words in it. | focus: 1
step: 3. Append | append puts it in the parent's children. | focus: 2
:::

const li = document.createElement("li"); li.textContent = "Dosa"; list.append(li). Three steps: create, set text, put it on the parent. append puts it at the end. prepend puts it at the start. insertBefore puts it in the middle. In the model, nodes.push({ id: "item", text: "Dosa" }) is the third step. Create is a separate object. The ChangeText sample does not push. You can push yourself and print length 2. In the real DOM, push is an array method and append is a node method. Do not treat them as one. The model keeps them close and writes the difference in a comment.

A DocumentFragment appends many nodes at once so the browser does not paint between them. One node is enough at the start. cloneNode(true) is a deep copy, with children. cloneNode(false) is only itself. Copied ids become duplicate ids, which breaks the HTML rule. Change the id after a clone. In the model, spread { ...node, id: "new" } is a one-level copy. Children can stay shared. The runnable part of the DOM chapter stops at find and text. Create stays in the prose so you can write all three steps in a browser.

## 4. The model and the real DOM

:::company
name: Google
url: https://www.google.com
hi: Google jaisa results page browser ke DOM tree se heading aur links dikha sakta hai. Yeh Google ka private DOM nahi hai, sirf seekhne ka example hai.
en: A results page like Google can show a heading and links from the browser DOM tree. This is a teaching example, not a private DOM from Google.
:::

:::steps
title: The model and the real DOM
subtitle: Like Google showing a stand-in
nodes: Find | Change | Same object
captions: id | text | not a copy
pill: ok | focus
step: 1. Find | An id finds one node. | focus: 0
step: 2. Change | The text field changes. | focus: 1
step: 3. Same object | Find does not give a copy. | focus: 2
:::

### 4.1 What is the same

:::steps
title: What is the same
subtitle: Like Google and What is the same
nodes: Find | Change | Same object
captions: id | text | not a copy
pill: ok | focus
step: 1. Find | An id finds one node. | focus: 0
step: 2. Change | The text field changes. | focus: 1
step: 3. Same object | Find does not give a copy. | focus: 2
:::

Both the model and the DOM find and change. In both, a node is an object. In both, a wrong id gives you undefined or null, and a field on that throws. In both, changing text changes the node that is in the tree or the list. Those three points are enough in an interview when the question is the idea. The API names differ: find versus querySelector, text versus textContent. Remember the names when you write in a browser. The idea comes first.

The model does not paint, does not have events, and does not apply CSS. The output is only the console. In the real DOM, after textContent the browser lays out and paints. That can be slow if you read style again and again inside a loop. Keep a layout read, such as offsetHeight, outside the loop. That is a later performance topic. For now: find once, write once. Both sample files call find once. The second file does one assignment.

### 4.2 What is different

:::steps
title: What is different
subtitle: Like Google and What is different
nodes: Browser | Node | Comment
captions: live tree | plain list | concept-model
pill: ok | focus
step: 1. Browser | The real DOM comes from document. | focus: 0
step: 2. Node | These files are plain objects in Node. | focus: 1
step: 3. Comment | The first line says concept-model. | focus: 2
:::

document and window are not in this chapter's files. They are browser globals. In Node, document is a ReferenceError. That is why the model is plain objects. When you put a script tag in an HTML page, document exists. If the script is in the head, body may not exist yet. Wait for DOMContentLoaded, or put the script at the end of body. That timing is part of a real page. The model has no timing, because the list already exists. In an interview, say: I practiced the idea with objects, and in the browser the call is querySelector.

Events are the next chapter. That is a model too: a listener list, an emit function, and a parent chain. The real addEventListener is in the prose there. Do not mix the DOM chapter with events. First find a node and change text. Then listen for a click. Together they make a page interactive. Remember the sample outputs: cart, 0 and Dinner, 1. If you see Menu instead of Dinner, the assignment went to a new object, not the field. That bug is the same in objects and in the DOM.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The DOM is the live tree the browser builds from HTML. | The DOM is the tree built from HTML.
line: querySelector finds the first matching node. | querySelector finds the first match.
line: textContent changes text and does not build tags. | textContent changes text, not tags.
line: A find gives the same object, not a copy. | find gives the same object.
line: Create, set text, then append. | Create, set text, then append.
line: These files are a concept model, not the browser. | These files are a concept model, not the browser.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The tree.** When a browser opens MenuPage.html, it reads the tags and builds nodes. The html node has children head and body. body can have children h1 and p. That is the same tree the HTML chapters built from nesting. Now each node in that tree is an object with properties: tag name, attributes, children, and text. If you change the source text, the tree is built again when the browser reads the file. If you change a node, the page can change at once, without a new file.
- **2. Finding.** querySelector gives the first match, in document order. "p.price" is the first price paragraph. "#hero .price" is the price inside that id. That is a selector, not specificity. The selector from the CSS chapter works here. The model is not that smart. It only does id === "cart". When you write a model, write in a comment what the real call would be. The sample's first comment does that. Think before the output: the cart node's text is "0". If you find title, the text is Menu.
- **3. Change and create.** ChangeText.js finds title, sets text to Dinner, and prints Dinner and 1. nodes[0].text is also Dinner, because find gives that same object, not a copy. That was the find point in the objects chapter. In the DOM, querySelector also gives the node that is in the tree. Setting textContent updates the tree and the browser paints. The model does not paint. The print is the proof. If you assign a new object title = { text: "Dinner" }, the old Menu stays inside the list. Set the field. Do not build a new object unless you also change the list.
- **4. The model and the real DOM.** Both the model and the DOM find and change. In both, a node is an object. In both, a wrong id gives you undefined or null, and a field on that throws. In both, changing text changes the node that is in the tree or the list. Those three points are enough in an interview when the question is the idea. The API names differ: find versus querySelector, text versus textContent. Remember the names when you write in a browser. The idea comes first.

## Practice Questions

1. How is the DOM different from the HTML file?

:::answer
**Answer:** The DOM is the live tree the browser builds by parsing. The file is text.

1. Changing a node can change the page without a new file.
2. Changing the source builds the tree again.
3. The model is plain objects.

**Edges:** document does not exist in Node.
:::

2. Why can querySelector return null?

:::answer
**Answer:** When no node matches the selector. After that, .textContent throws.

1. In the model, find returns undefined.
2. Check once, then read the field.
3. querySelector is the first match.

**Edges:** querySelectorAll can give an empty list, not null.
:::

3. Why is textContent safer than innerHTML?

:::answer
**Answer:** textContent does not build tags. innerHTML can turn a user's string into HTML.

1. Do not put user text in innerHTML.
2. The sample sets a text field.
3. classList does not smash the class string.

**Edges:** An empty string removes the text, not the node.
:::

4. Why is find not a copy?

:::answer
**Answer:** The same object stays in the list. If title.text changes, nodes[0].text is Dinner too.

1. If you assign a new object, the list can keep the old one.
2. Set the field.
3. The output is Dinner and 1.

**Edges:** This is the same bug as in the objects chapter.
:::

5. What are the three steps for a new element?

:::answer
**Answer:** createElement, textContent, append.

1. append puts it at the end.
2. In the model, push is a stand-in for that third step.
3. push and append are not one method.

**Edges:** Change the id after a clone so it is not a duplicate.
:::

6. Why put a script at the end of body?

:::answer
**Answer:** So the body's nodes already exist. In the head, wait for DOMContentLoaded.

1. In the model, the list already exists.
2. document is a browser global.
3. In Node, document is an error.

**Edges:** Do not read offsetHeight again and again inside a loop.
:::

## Assignment

Run FindNode.js and ChangeText.js. The outputs should be cart, 0 and Dinner, 1. Then set title = { text: "Dinner" } and see that the list text stays Menu. Put the field assignment back. Push a second object onto nodes and print length 2. In a note, write that querySelector, textContent, and append are the real names of these three model steps. Do not write document or window in the file. The concept-model comment should stay.

## Q&A

:::qa
What is the DOM?
---
The Document Object Model is the live tree a browser builds from HTML. It is not the text of the file. Each element is a node. JavaScript can update the page by changing a node.

You reach the tree from document. querySelector gives the first match. This chapter's files are plain objects in Node, because document is not there.
:::

:::qa
What does the concept model share with the real DOM?
---
Finding, changing text, and the same object staying in the list. A wrong id gives undefined or null, then a field throws. Find is not a copy.

The names differ: find and querySelector, text and textContent. Paint, events, and CSS are not in the model. The concept-model comment says that.
:::

:::qa
When is innerHTML a bad idea?
---
When the string comes from a user. It is parsed as HTML and a script can be attached. textContent keeps tags as text.

A trusted template is a different case. At the start, use textContent and classList. An empty string does not remove the node. remove() does.
:::

:::qa
What is the difference between querySelector and querySelectorAll?
---
querySelector is the first match or null. querySelectorAll is a static list of all matches. It is not an array. Array.from builds an array.

The selector is the same CSS selector. #cart is an id, .price is a class. The model only finds with id === and writes the real call in a comment.
:::

:::qa
How does a new node enter the tree?
---
Create it with createElement, set textContent, and append it on the parent. prepend puts it at the start. In the model, push is a stand-in for append, not the same method.

cloneNode copies ids. Change the id afterward. A fragment attaches many nodes at once. One node is enough at the start.
:::

:::qa
What do you wait for if the script is in the head?
---
If body does not exist yet, querySelector returns null. Wait for DOMContentLoaded, or put the script at the end of body.

The model has no such timing. The list already exists. Do not write document in a Node file. Write it on a browser page.
:::

