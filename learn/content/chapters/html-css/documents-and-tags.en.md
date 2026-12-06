---
title: "Documents and tags"
slug: documents-and-tags
section: html-css
code: none
description: "What an HTML document is, what an element and an attribute mean, and how tags nest."
tags: [html, element, attribute, doctype]
---

## Introduction

HTML is the text where you name what each part of a page means, not what color it is. An element is one piece of that page, such as a heading or a paragraph. An attribute is one fact written on that piece, such as the language of the page. In this chapter you will build a small document from zero. You will see how tags open, how they close, and why a browser turns them into a tree. You do not need an old page to start.

A browser does not read your file as a picture. It looks for tags, notes each name, and keeps the content inside them. If you misspell a tag name, the browser guesses, and the guess often differs from what you meant. Learn the words first: element, tag, attribute, and document. Later CSS chapters will select these same pieces. For now, only the structure matters.

## 1. A page is a document

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy jaisa menu page HTML elements se banta hai jo browser padh sake. Yeh Swiggy ka private design nahi hai, sirf seekhne ka public example hai.
en: A menu page like Swiggy is built from HTML elements a browser can read. This is a public teaching sketch, not a private design from Swiggy.
:::

:::steps
title: A page is a document
subtitle: Like Swiggy showing a menu document
nodes: Element | Tags | Content
captions: piece | marks | text
pill: ok | focus
step: 1. Name the piece | An element is one piece of the page, such as a heading. | focus: 0
step: 2. Mark it in the file | Tags write the start and the end of that piece. | focus: 1
step: 3. Keep the words inside | The content is the text a visitor actually reads. | focus: 2
:::

### 1.1 What an element is

:::steps
title: What an element is
subtitle: Like Swiggy and What an element is
nodes: Element | Tags | Content
captions: piece | marks | text
pill: ok | focus
step: 1. Name the piece | An element is one piece of the page, such as a heading. | focus: 0
step: 2. Mark it in the file | Tags write the start and the end of that piece. | focus: 1
step: 3. Keep the words inside | The content is the text a visitor actually reads. | focus: 2
:::

An element is one piece of an HTML document. A heading is an element, a paragraph is an element, and a link is an element too. Every element has a type, and you write that type as a tag name. Most elements have a start tag, some content, and an end tag. The browser does not paint the tags on the screen. It reads the type, decides whether the piece is a heading or a paragraph, and then shows the content. People often use tag and element as one word. They are close, but the element is the piece itself and the tags are the marks in the file.

A paragraph element uses the name p. You write an opening p tag, then the sentence, then a closing p tag. The opening tag puts the name inside angle brackets. The closing tag puts a slash before the name. The sentence between them is the content. If you write only the tags and leave the content empty, the element still exists, but the visitor gets no words. On a menu page an h1 can be today's title and a p can be one dish line. They are different elements, so the browser treats them differently.

### 1.2 The smallest honest document

:::steps
title: The smallest honest document
subtitle: Like Swiggy and The smallest honest document
nodes: Doctype | Head | Body
captions: mode | facts | visible
pill: ok | focus
step: 1. Ask for standards mode | The doctype asks the browser for standards mode. | focus: 0
step: 2. Keep facts in the head | The head holds the title and the charset, which the body does not show. | focus: 1
step: 3. Put visible text in the body | The body holds the elements a visitor reads. | focus: 2
:::

A sound document starts with a doctype. `<!DOCTYPE html>` tells the browser that this is modern HTML and that it should use standards mode. Standards mode means CSS follows the rules in today's spec. Old quirks mode makes different guesses, so do not skip the doctype. After that, the root element is html. It has two children: head and body. Remember this order, because every page uses the same skeleton, whether it is a menu or a ticket.

The head stores facts about the page that do not show in the main view. The charset is utf-8 so a rupee sign and letters from many languages come through correctly. The title is the text of the browser tab. It is not the h1. The h1 lives in the body and shows as the large heading on the page. The body is where visible elements go. The file below is that skeleton. The link tag names a CSS file. CSS stays in its own file so structure and color do not get mixed together.

This is a whole small document. Read the doctype, the html element, the head, and the body together. The link tag points at a separate CSS file. This file is not executed here.

```html MenuPage.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Today's menu</title>
  <link rel="stylesheet" href="MenuPage.css">
</head>
<body>
  <h1>Today's menu</h1>
  <p>Idli, dosa, and filter coffee.</p>
</body>
</html>
```

## 2. Tags open and close

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy jaisa menu page HTML elements se banta hai jo browser padh sake. Yeh Swiggy ka private design nahi hai, sirf seekhne ka public example hai.
en: A menu page like Swiggy is built from HTML elements a browser can read. This is a public teaching sketch, not a private design from Swiggy.
:::

:::steps
title: Tags open and close
subtitle: Like Swiggy showing one dish paragraph
nodes: Open | Inside | Close
captions: start | content | end
pill: ok | focus
step: 1. Open the element | The start tag names the type of the element. | focus: 0
step: 2. Put content inside | Content sits between the start and the end. | focus: 1
step: 3. Close with a slash | The end tag repeats the same name with a slash. | focus: 2
:::

### 2.1 Start tag and end tag

:::steps
title: Start tag and end tag
subtitle: Like Swiggy and Start tag and end tag
nodes: Open | Inside | Close
captions: start | content | end
pill: ok | focus
step: 1. Open the element | The start tag names the type of the element. | focus: 0
step: 2. Put content inside | Content sits between the start and the end. | focus: 1
step: 3. Close with a slash | The end tag repeats the same name with a slash. | focus: 2
:::

A start tag opens an element. It holds the tag name and, sometimes, attributes. An end tag repeats that name with a slash and closes the element. For a paragraph the start is `<p>` and the end is `</p>`. For a top heading the tags are `<h1>` and `</h1>`. The names must match. If you open a p and close an h1, you did not write a clean paragraph. The browser tries to repair the file, and the repair can differ from what you had in mind.

Some elements are void. They have no end tag and they hold no content. meta, link, img, input, br, and hr are void. You write them like `<meta charset="utf-8">`. In HTML the slash at the end is optional, not required. A br is a line break, but do not stack br tags to fake paragraphs. A new thought is a new p. Do not treat a void element as a parent. It is a leaf, so it has no children.

### 2.2 Parents and children

:::steps
title: Parents and children
subtitle: Like Swiggy and Parents and children
nodes: Parent | Child | Order
captions: outer | inner | close
pill: ok | focus
step: 1. Outer element | The parent is the element that holds another. | focus: 0
step: 2. Inner element | The child sits between the parent's start and end. | focus: 1
step: 3. Close inside first | Close the child first, then the parent. | focus: 2
:::

When one element sits inside another, the outer one is the parent and the inner one is the child. The body can be the parent of many paragraphs. A strong element can be the child of a paragraph when you want one word to carry strong importance. The nesting rule is simple: the tag that opened later closes first. The sound version is `<p><strong>hot</strong></p>`. The broken version is `<p><strong>hot</p></strong>`, because strong was still open when p closed. Browsers try to hide that mistake, so the screen can look fine while the tree is still odd.

A tree is a way of thinking, not a picture you draw first. The root is html. Its two children are head and body. The children of body might be an h1 and a p. CSS later runs selectors on this same tree. If the nesting is backwards, a selector may miss the element you thought you wrote. Check the file with your eyes by indenting. Indentation is not for the browser, because extra spaces in HTML text collapse. Indentation is for you, so parent and child stay visible.

## 3. An attribute is a fact

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy jaisa menu page HTML elements se banta hai jo browser padh sake. Yeh Swiggy ka private design nahi hai, sirf seekhne ka public example hai.
en: A menu page like Swiggy is built from HTML elements a browser can read. This is a public teaching sketch, not a private design from Swiggy.
:::

:::steps
title: An attribute is a fact
subtitle: Like Swiggy showing a language fact
nodes: Name | Value | Start tag
captions: key | fact | where
pill: ok | focus
step: 1. Write the name | The attribute name says what the fact is about. | focus: 0
step: 2. Write the value | The value is the fact itself, usually in quotes. | focus: 1
step: 3. Put it on the start tag | An attribute belongs on the start tag, not the end tag. | focus: 2
:::

### 3.1 What an attribute is

:::steps
title: What an attribute is
subtitle: Like Swiggy and What an attribute is
nodes: Name | Value | Start tag
captions: key | fact | where
pill: ok | focus
step: 1. Write the name | The attribute name says what the fact is about. | focus: 0
step: 2. Write the value | The value is the fact itself, usually in quotes. | focus: 1
step: 3. Put it on the start tag | An attribute belongs on the start tag, not the end tag. | focus: 2
:::

An attribute is one fact about an element. You write it inside the start tag, not on the end tag. The shape is `name="value"`. The name says what kind of fact it is, and the value is the fact. On the html element, `lang="en"` means the primary language of the page is English. `lang="hi"` is the value for Hindi. Screen readers and translation tools use that fact. An attribute does not create a new element. It sticks extra information onto the element you already have.

Some attributes are boolean. Their meaning is yes or no. If you put disabled on an input, the field is switched off. In HTML you can write only the name, disabled, with no value. Write a quoted value when the fact is a word or a sentence, such as href or alt. Keeping values in double quotes is an easy rule. If the value itself contains a quote, you must escape it. At the start, keep values simple, such as a file name and a language code.

### 3.2 Attributes you will type often

:::steps
title: Attributes you will type often
subtitle: Like Swiggy and Attributes you will type often
nodes: lang | href | alt
captions: language | address | text
pill: ok | focus
step: 1. Language | lang states the language of the page or of one piece. | focus: 0
step: 2. Address | href sends a link to that address. | focus: 1
step: 3. Text replacement | alt is the text for an image when the image is not seen. | focus: 2
:::

lang names a language. Put it on the html tag so the whole page starts in one language. If one paragraph is in another language, you can give that p its own lang. href is the address of an anchor. An a tag with no href does not take anyone anywhere. src is the address of an image or another file. alt is the text alternative of an image. It is not a caption. It is the words that stand in for the image when the image does not load, or when a screen reader is in use. A decorative image gets an empty alt string, not a missing alt.

id is a unique name for one element on the page. Do not give two elements the same id. class is a group name, and one element can carry several classes. CSS will grab these attributes later. On a link tag, rel and href say that this is a stylesheet and what the file name is. charset on meta is the encoding of the document. All of these are attributes, not new elements. When you forget an attribute, the element remains, but the fact is gone. An image with no alt is still an element, yet it has no text replacement.

## 4. The browser builds a tree

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy jaisa menu page HTML elements se banta hai jo browser padh sake. Yeh Swiggy ka private design nahi hai, sirf seekhne ka public example hai.
en: A menu page like Swiggy is built from HTML elements a browser can read. This is a public teaching sketch, not a private design from Swiggy.
:::

:::steps
title: The browser builds a tree
subtitle: Like Swiggy showing a parsed menu
nodes: File | Parser | Tree
captions: text | read | nodes
pill: ok | focus
step: 1. Start from text | The file is only text until it is parsed. | focus: 0
step: 2. Parser reads tags | The parser pulls out starts, ends, and attributes. | focus: 1
step: 3. Tree is the result | The tree is the structure CSS will select later. | focus: 2
:::

### 4.1 From tags to a tree

:::steps
title: From tags to a tree
subtitle: Like Swiggy and From tags to a tree
nodes: File | Parser | Tree
captions: text | read | nodes
pill: ok | focus
step: 1. Start from text | The file is only text until it is parsed. | focus: 0
step: 2. Parser reads tags | The parser pulls out starts, ends, and attributes. | focus: 1
step: 3. Tree is the result | The tree is the structure CSS will select later. | focus: 2
:::

A browser parses HTML into a tree. The text of the file is the input. Each node in the tree can be an element, a piece of text, or a comment. A comment looks like `<!-- note -->`. It is not shown to the visitor and it is not an element. You use comments as notes to yourself, such as a reminder that a block is the menu title. The parser sees the doctype first, then html, then its children. The indentation you typed is not the tree. The tree is whatever the open and close tags build. If the indent is a lie and the tags are right, the browser ignores the indent.

This tree is what a later chapter will call the DOM, the Document Object Model. For now it is enough to know that HTML text becomes a structure you can find by element name. CSS selectors will run on that structure. JavaScript will read it later too, but in the HTML chapters you are first learning to write the file correctly. The CSS file below styles the tags in the HTML above. Read them together. An h1 rule lands on the h1 element, not on the title element.

This CSS styles the elements named in the HTML. The browser does not run the file here. Read the HTML first, then decide which element each rule would touch.

```css MenuPage.css
body {
  margin: 0;
  font-family: Georgia, "Times New Roman", serif;
  color: #1c1917;
  background: #fffaf3;
}
h1 {
  font-size: 2rem;
  line-height: 1.2;
}
p {
  line-height: 1.5;
}
```

### 4.2 What broken nesting does

:::steps
title: What broken nesting does
subtitle: Like Swiggy and What broken nesting does
nodes: Mistake | Repair | Check
captions: bad tags | guess | your eyes
pill: ok | focus
step: 1. A bad close | A wrong end tag forces the parser to guess. | focus: 0
step: 2. The repair moves nodes | After the repair, the element may not stay in the parent you planned. | focus: 1
step: 3. Look at the tree | The screen can look fine, so read the tags yourself. | focus: 2
:::

The most common broken nesting is opening one tag and closing another. The next most common is forgetting an end tag. Browsers repair HTML because they still have to show old broken files on the web. Repair means they close tags by their own rules. Your strong element can end up outside the paragraph. Your next paragraph can fall inside the previous one. The text still shows on the screen, so it feels fine. CSS will miss the element later when you select a child through the parent you thought you wrote.

A direct way to check is to find a close for every open, from the inside out. Do not look for a close on void tags. Then look once at lang, title, and charset. Then keep in the body only the elements a visitor needs. Do not put a heading in the head. The title is for the tab, and the h1 is for the page. The difference looks small and it matters every day. When you write text and links in the next chapter, this document is their home. If the structure is right now, later styling can trust the same tree.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: An element is one piece of the document. | The meaning of element, not tag.
line: An attribute is a fact on the start tag. | An attribute sits on the start tag.
line: The title sets the text of the tab. | title is for the tab. h1 is for the page.
line: A paragraph needs a start tag and an end tag. | p opens and then closes.
line: Close the inner tag before the outer tag. | Child first, then parent.
line: The doctype asks the browser for standards mode. | The doctype requests standards mode.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. A page is a document.** An element is one piece of an HTML document. A heading is an element, a paragraph is an element, and a link is an element too. Every element has a type, and you write that type as a tag name. Most elements have a start tag, some content, and an end tag. The browser does not paint the tags on the screen. It reads the type, decides whether the piece is a heading or a paragraph, and then shows the content. People often use tag and element as one word. They are close, but the element is the piece itself and the tags are the marks in the file.
- **2. Tags open and close.** A start tag opens an element. It holds the tag name and, sometimes, attributes. An end tag repeats that name with a slash and closes the element. For a paragraph the start is `<p>` and the end is `</p>`. For a top heading the tags are `<h1>` and `</h1>`. The names must match. If you open a p and close an h1, you did not write a clean paragraph. The browser tries to repair the file, and the repair can differ from what you had in mind.
- **3. An attribute is a fact.** An attribute is one fact about an element. You write it inside the start tag, not on the end tag. The shape is `name="value"`. The name says what kind of fact it is, and the value is the fact. On the html element, `lang="en"` means the primary language of the page is English. `lang="hi"` is the value for Hindi. Screen readers and translation tools use that fact. An attribute does not create a new element. It sticks extra information onto the element you already have.
- **4. The browser builds a tree.** A browser parses HTML into a tree. The text of the file is the input. Each node in the tree can be an element, a piece of text, or a comment. A comment looks like `<!-- note -->`. It is not shown to the visitor and it is not an element. You use comments as notes to yourself, such as a reminder that a block is the menu title. The parser sees the doctype first, then html, then its children. The indentation you typed is not the tree. The tree is whatever the open and close tags build. If the indent is a lie and the tags are right, the browser ignores the indent.

## Practice Questions

1. What is the difference between an element and a tag?

:::answer
**Answer:** An element is the piece of the page. Tags are the marks for its start and end.

1. The element type is the tag name, such as p or h1.
2. The start tag opens it and the end tag closes it.
3. Content sits between the tags. The tags themselves are not shown.

**Edges:** A void element has no end tag, and it is still an element.
:::

2. Where do you write an attribute?

:::answer
**Answer:** You write an attribute inside the start tag, in the shape name="value".

1. The name is the kind of fact, and the value is the fact.
2. Do not put the attribute on the end tag.
3. lang, href, src, and alt are everyday examples.

**Edges:** A boolean attribute can be written as only the name, such as disabled.
:::

3. Why are title and h1 different?

:::answer
**Answer:** title lives in the head and is the browser tab text. h1 is the visible heading in the body.

1. Facts in the head do not show in the main view.
2. The visitor reads the elements in the body.
3. The two texts can match, but the elements are different.

**Edges:** If title is missing, the tab can look empty or show a file name.
:::

4. What is wrong with `<p><strong>hot</p></strong>`?

:::answer
**Answer:** strong is still open when p closes. The inner tag should close first.

1. Close the tag that opened later.
2. The sound order is `<p><strong>hot</strong></p>`.
3. The browser repairs it, so the screen can still look fine.

**Edges:** After the repair, CSS looks for the wrong parent.
:::

5. Why do you write a doctype?

:::answer
**Answer:** `<!DOCTYPE html>` keeps the browser in standards mode.

1. Standards mode uses today's CSS rules.
2. Without a doctype, old quirks mode can apply.
3. Keep it as the first line of the file.

**Edges:** The doctype is not an element. It does not hold content.
:::

6. What does lang on the html tag do?

:::answer
**Answer:** lang states the primary language of the page, such as en or hi.

1. It is an attribute, not a new element.
2. Screen readers use this fact.
3. One different paragraph can carry its own lang.

**Edges:** A wrong lang can mislead both translation and pronunciation.
:::

## Assignment

Create MenuPage.html with a doctype, html with lang, a head, charset utf-8, a title, and a body. In the body write one h1 and two p elements, like two dishes on a small menu. Put a strong inside one p, with sound nesting. In MenuPage.css set a color on body and a font-size on h1, and connect the CSS with a link tag in the head. Open the file in a browser and check the tab title, the heading, and the paragraphs as separate things. Also check that each attribute has a name and a quoted value.

## Q&A

:::qa
What is an HTML element?
---
An element is one piece of a document. Its type is a tag name, such as p, h1, or a. Most elements open with a start tag and close with an end tag. The part between them is the content, which can be text or other elements.

The tag is the mark for that piece. The element is the piece. Void elements such as meta and img have no end tag. The browser does not print the tags on the screen. It uses the type to decide what the piece means.
:::

:::qa
How is an attribute different from an element?
---
An element is a piece. An attribute is a fact about that piece. You write the fact inside the start tag in the shape name="value". lang, href, src, alt, id, and class are attributes.

An attribute does not create a new box and it has no children. If you remove the attribute, the element can remain, but the fact is gone. Boolean attributes such as disabled can work as a name alone.
:::

:::qa
What is the difference between head and body?
---
The head stores facts about the page that do not show in the main view. charset, title, and the stylesheet link belong in the head. The title is the text of the browser tab.

The body stores the elements a visitor reads, such as h1 and p. Do not put the visible heading in the head. Both are children of html, and they do different jobs.
:::

:::qa
What is a void element?
---
A void element holds no content and has no end tag. meta, link, img, input, br, and hr are void. You write them as a single start tag.

In HTML you do not need a slash at the end. Do not build fake paragraphs out of br. A new thought should be a new p. An img should carry an alt attribute, because an image needs a text replacement.
:::

:::qa
How does a browser treat broken HTML?
---
A browser repairs HTML because old files on the web still have to open. It closes tags by its own rules. A file with bad nesting can still show some text.

The repair is not your intention. An element can move under the wrong parent. CSS can then miss the selector. Do not treat the screen as the only proof. Check the tags from the inside out.
:::

:::qa
What do you gain by writing a doctype?
---
`<!DOCTYPE html>` tells the browser that this is modern HTML. You get standards mode, where today's CSS rules apply. The doctype is not an element.

Without a doctype, a browser can enter quirks mode and guess layout differently. Keep it as the first line of the file, before the html tag. The rest of the skeleton is head and body.
:::

