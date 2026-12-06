---
title: "How the browser loads a page"
slug: how-the-browser-loads
section: browser-a11y
code: js
description: "The browser walks DNS, connection, request, then HTML. CSS can block paint. A script without defer can block parse. Defer runs later. After the DOM and CSSOM come the render tree, layout, and paint."
tags: [browser, dns, css, defer]
---

## Introduction

A page load is the idea to name first. A page load is the path from a name to HTML: find the address, connect, request, then read the document. A Google results page prints step:1:dns, step:4:html, and rejected for paint. CSS can block paint. A parser-blocking script stops HTML. Defer runs after the document is read. The DOM and CSSOM come after those bytes. Paint is a later step, which is why it is rejected in the load list. When you speak, keep HTML separate from paint.

Retire this slip before it becomes a habit. A large script sits in the head without defer, so the browser stops reading HTML. The parser waits for the script to download and run. Defer the script, or put it after the document if it can wait. Google should not hold the results HTML for a widget script. I let HTML finish. Scripts that can wait use defer.

## 1. From the name to HTML

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. In this lesson, it handles a search page moving from the name to HTML, and defer keeping parse open. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: From the name to HTML
subtitle: Like Google showing how a request reaches HTML
nodes: Name | Doc | Later
captions: dns | html | paint
pill: ok | focus
step: 1. Name | DNS is the first step. | focus: 0
step: 2. Doc | HTML is the fourth step. | focus: 1
step: 3. Later | Paint is not in this list. | focus: 2
:::

### 1.1 The order

:::steps
title: The order
subtitle: Like Google and The order
nodes: Name | Doc | Later
captions: dns | html | paint
pill: ok | focus
step: 1. Name | DNS is the first step. | focus: 0
step: 2. Doc | HTML is the fourth step. | focus: 1
step: 3. Later | Paint is not in this list. | focus: 2
:::

Four steps is the idea to name first. DNS finds the address, connect opens the socket, request asks for the URL, and HTML is the document that comes back. Google prints step:1:dns, step:4:html, and rejected. A cache can skip DNS or the body. The story is still name, then document, then paint. Paint is rejected here because it is not a network step. When you speak, keep the request separate from paint.

Retire this slip before it becomes a habit. The team optimises paint colours while the document is still stuck on a redirect. HTML had not arrived, so paint could not start. Remove extra hops so step:4 happens sooner. A Google link should land on the final URL. I get HTML first. Paint comes after the document.

This file is plain Node. DNS is the first step. HTML is the fourth step. Paint is not in this list, so it is rejected. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js LoadOrder.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function step(name) {
  const order = ["dns", "connect", "request", "html"];
  const index = order.indexOf(name);
  if (index < 0) return "rejected";
  return "step:" + (index + 1) + ":" + name;
}
console.log(step("dns"));
console.log(step("html"));
console.log(step("paint"));
```

**Expected output**

```output
step:1:dns
step:4:html
rejected
```

### 1.2 Redirect and cache

:::steps
title: Redirect and cache
subtitle: Like Google and Redirect and cache
nodes: Hop | Fresh | Private
captions: again | skip | out
pill: ok | focus
step: 1. Hop | A redirect asks for a new request. | focus: 0
step: 2. Fresh | A fresh cache can skip the network. | focus: 1
step: 3. Private | Private HTML does not go into a shared cache. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Hops and cache. Each redirect is another trip before HTML. A cache can skip a trip, and a shared cache must not hold a private page. A Google results URL should not bounce through extra hops, and a signed-in page should not be a shared file. Stale HTML needs a revalidate or the user sees yesterday. Logout should drop a private cached document. When you speak, keep a redirect separate from a fresh cache.

Say the trap out loud so you can hear it. A signed-in results page is stored in a shared cache. The next person can receive the first person's page. Keep private HTML out of the shared cache. Google should not share one person's results HTML. Public files can be cached. Private HTML cannot be shared.

## 2. Files that block

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. In this lesson, it handles a search page moving from the name to HTML, and defer keeping parse open. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Files that block
subtitle: Like Google showing what css, script, and defer do differently
nodes: CSS | Script | Defer
captions: paint | parse | later
pill: ok | focus
step: 1. CSS | CSS can block paint. | focus: 0
step: 2. Script | A script can block parse. | focus: 1
step: 3. Defer | Defer runs later. | focus: 2
:::

### 2.1 Three kinds

:::steps
title: Three kinds
subtitle: Like Google and Three kinds
nodes: CSS | Script | Defer
captions: paint | parse | later
pill: ok | focus
step: 1. CSS | CSS can block paint. | focus: 0
step: 2. Script | A script can block parse. | focus: 1
step: 3. Defer | Defer runs later. | focus: 2
:::

One case you can retell is enough to show that you understand Blocking. CSS is needed before a correct paint. A classic script pauses the parser. Defer lets the parser finish and runs the script after. Google prints blocks:paint, blocks:parse, and later. Async can run as soon as it arrives, which may be before the document ends. Defer keeps order. A script that writes document.write in the middle is the costly kind. When you speak, keep defer separate from a blocking script.

Write the wrong move down, then replace it. Three widgets are parser-blocking scripts in the head. HTML cannot finish until each widget arrives. Defer them, and drop the ones that are not needed for the first screen. A Google page should read the document before a chat widget. CSS can block paint. Extra scripts should defer.

This file is plain Node. CSS can block paint. A script can block parse. Defer runs later. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js ParserBlock.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function block(kind) {
  if (kind === "css") return "blocks:paint";
  if (kind === "script") return "blocks:parse";
  if (kind === "defer") return "later";
  return "rejected";
}
console.log(block("css"));
console.log(block("script"));
console.log(block("defer"));
```

**Expected output**

```output
blocks:paint
blocks:parse
later
```

### 2.2 Preload

:::steps
title: Preload
subtitle: Like Google and Preload
nodes: Hero | One | Steal
captions: early | only | bad
pill: ok | focus
step: 1. Hero | The hero is discovered early. | focus: 0
step: 2. One | Only the required file is preloaded. | focus: 1
step: 3. Steal | The wrong preload takes bandwidth from CSS. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Preload. Preload names a file the browser should fetch early, such as the hero image, instead of discovering it late. A Google page can preload the first result image and not every icon. Preload is a hint. Too many hints compete with CSS. Do not preload a file the route will not use. When you speak, keep one preload separate from every file.

In review, hunt for this pattern first. Every script and image is preloaded, so CSS waits. The hint no longer said what was first. Preload the hero only. A Google results hero should not compete with a dozen preloads. I preload the one early file. I do not preload everything.

## 3. After the document

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. In this lesson, it handles a search page moving from the name to HTML, and defer keeping parse open. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: After the document
subtitle: Like Google showing how the dom and cssom are built before paint
nodes: DOM | CSSOM | Both
captions: html | css | tree
pill: ok | focus
step: 1. DOM | HTML becomes the DOM. | focus: 0
step: 2. CSSOM | CSS becomes the CSSOM. | focus: 1
step: 3. Both | Together they make the render tree. | focus: 2
:::

### 3.1 Two trees

:::steps
title: Two trees
subtitle: Like Google and Two trees
nodes: DOM | CSSOM | Both
captions: html | css | tree
pill: ok | focus
step: 1. DOM | HTML becomes the DOM. | focus: 0
step: 2. CSSOM | CSS becomes the CSSOM. | focus: 1
step: 3. Both | Together they make the render tree. | focus: 2
:::

DOM and CSSOM is the idea to name first. The DOM is the document tree. The CSSOM is the style tree. The render tree is what can be laid out and painted. A Google page cannot paint the title correctly until both trees exist. Display none can leave a node out of the render tree even though it is in the DOM. This chapter stops at the bytes and the trees. The next chapter is the critical path to paint. When you speak, keep the DOM separate from the CSSOM.

Retire this slip before it becomes a habit. A huge CSS file is discovered at the bottom, so the first paint waits. The CSSOM was late. Put critical CSS early. Defer the rest if it is not needed for the first screen. A Google results title should not wait on a late stylesheet. I build the DOM and the CSSOM early enough to paint.

### 3.2 Which step

:::steps
title: Which step
subtitle: Like Google and Which step
nodes: Net | Tree | Paint
captions: first | next | last
pill: ok | focus
step: 1. Net | Network steps go up to HTML. | focus: 0
step: 2. Tree | Trees are built after HTML. | focus: 1
step: 3. Paint | Paint is after the trees. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Where you look. If HTML is late, look at DNS, redirects, and the server. If HTML is early and paint is late, look at CSS and blocking scripts. A slow Google page is either waiting for HTML or waiting to paint it. Do not start with a colour tweak when the document has not arrived. Say which step you would measure. Do not invent a company time. When you speak, keep waiting for HTML separate from waiting to paint.

Say the trap out loud so you can hear it. The answer says the site is slow by 1.2 seconds without saying which step. The number was invented and the step was missing. Name DNS, HTML, CSS, or a blocking script. A Google explanation can be useful without a fake millisecond. I name the step that waits. I do not invent a timing.

## 4. How to say it

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. In this lesson, it handles a search page moving from the name to HTML, and defer keeping parse open. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: How to say it
subtitle: Like Google showing how to say the load order
nodes: Order | Block | After
captions: html | kind | trees
pill: ok | focus
step: 1. Order | Say the order from the name to HTML. | focus: 0
step: 2. Block | CSS and script block different things. | focus: 1
step: 3. After | The trees come before paint. | focus: 2
:::

### 4.1 Three points

:::steps
title: Three points
subtitle: Like Google and Three points
nodes: Order | Block | After
captions: html | kind | trees
pill: ok | focus
step: 1. Order | Say the order from the name to HTML. | focus: 0
step: 2. Block | CSS and script block different things. | focus: 1
step: 3. After | The trees come before paint. | focus: 2
:::

One case you can retell is enough to show that you understand Three points. Say the four network steps, say what CSS and script block, and say paint comes after the trees. Google's two files show the step labels and the block labels. Mention defer if they ask where a widget script should go. Do not quote a load time. When you speak, keep the step separate from a timing.

Write the wrong move down, then replace it. The answer jumps to a framework before it says how the browser gets HTML. The browser path is the question. Start with DNS through HTML, then blocking files. A Google answer can stay on the browser and still be complete. I walk from the name to HTML, then I say what blocks paint.

### 4.2 The model

:::steps
title: The model
subtitle: Like Google and The model
nodes: Labels | Browser | Comment
captions: step | real | node
pill: ok | focus
step: 1. Labels | The model prints the step and the block. | focus: 0
step: 2. Browser | A real browser is a different program. | focus: 1
step: 3. Comment | The comment says plain Node. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The model. The files label an order and a blocking kind. They do not open a network. LoadOrder.js and ParserBlock.js are the Google lesson. step:1:dns is a lesson label. In a real trace you would see the same order with real times. When you speak, keep the label separate from a trace.

In review, hunt for this pattern first. step:4:html is described as Google's real waterfall. It is a lesson label. Say the order. Do not invent their trace. Google is the picture of a page that must arrive as HTML before it can paint. The prints are lesson labels for load order, not a live waterfall.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The browser finds the name, connects, requests, then reads HTML. | Paint is not a step in that list.
line: CSS can block paint. A script can block parse. Defer runs later. | A widget in the head without defer can stop HTML.
line: The DOM and the CSSOM combine into the render tree. | Display none can leave a node out of the render tree.
line: A redirect is another hop before HTML. | A private page does not go into a shared cache.
line: I preload one hero, not every file. | Too many preloads can take bandwidth from CSS.
line: I name the step that waits. I do not invent a timing. | If HTML is late, look at the network.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. From the name to HTML.** Four steps is the idea to name first. DNS finds the address, connect opens the socket, request asks for the URL, and HTML is the document that comes back. Google prints step:1:dns, step:4:html, and rejected. A cache can skip DNS or the body. The story is still name, then document, then paint. Paint is rejected here because it is not a network step. When you speak, keep the request separate from paint.
- **2. Files that block.** One case you can retell is enough to show that you understand Blocking. CSS is needed before a correct paint. A classic script pauses the parser. Defer lets the parser finish and runs the script after. Google prints blocks:paint, blocks:parse, and later. Async can run as soon as it arrives, which may be before the document ends. Defer keeps order. A script that writes document.write in the middle is the costly kind. When you speak, keep defer separate from a blocking script.
- **3. After the document.** DOM and CSSOM is the idea to name first. The DOM is the document tree. The CSSOM is the style tree. The render tree is what can be laid out and painted. A Google page cannot paint the title correctly until both trees exist. Display none can leave a node out of the render tree even though it is in the DOM. This chapter stops at the bytes and the trees. The next chapter is the critical path to paint. When you speak, keep the DOM separate from the CSSOM.
- **4. How to say it.** One case you can retell is enough to show that you understand Three points. Say the four network steps, say what CSS and script block, and say paint comes after the trees. Google's two files show the step labels and the block labels. Mention defer if they ask where a widget script should go. Do not quote a load time. When you speak, keep the step separate from a timing.

## Practice Questions

1. What are the early steps of a page load?

:::answer
**Answer:** The browser finds the name, opens a connection, sends the request, then reads HTML. Paint is not a step in that list.

1. dns is step:1.
2. html is step:4.
3. paint is rejected.

**Edges:** A cache can skip a connection, and the idea of the order remains.
:::

2. What do CSS and a script block differently?

:::answer
**Answer:** CSS can block paint until the rules arrive. A script without defer can block parse. Defer runs later.

1. css is blocks:paint.
2. script is blocks:parse.
3. defer is later.

**Edges:** A script in the middle of the document leaves HTML half read.
:::

3. What does the browser build after HTML?

:::answer
**Answer:** HTML becomes the DOM, CSS becomes the CSSOM, they combine into a render tree, then layout and paint. That work comes after the load list.

1. The DOM is built from HTML.
2. The CSSOM is built from CSS.
3. Paint happens when there is a render tree.

**Edges:** Without CSS, paint can be incomplete or blocked.
:::

4. How does a redirect make the load longer?

:::answer
**Answer:** A redirect asks for another request before HTML arrives. Each extra hop pushes step:4 later.

1. The first response can give a new URL.
2. The browser connects again.
3. HTML arrives after that.

**Edges:** A chain of redirects costs more on a phone.
:::

5. How does a cache change the load?

:::answer
**Answer:** A cache can skip a connection or a file. Old HTML can show the wrong page until it is revalidated.

1. A fresh cache can skip the network.
2. Stale HTML can ask for a new request.
3. Personal HTML does not go into a shared cache.

**Edges:** Old private HTML should not remain after logout.
:::

6. What is the idea of preload?

:::answer
**Answer:** Preload tells the browser which file is needed early, so it does not discover it halfway through HTML.

1. The hero image can start early.
2. A font can be preloaded too.
3. Preloading every file ruins the signal.

**Edges:** The wrong preload steals bandwidth from CSS that is required.
:::

## Assignment

Write one small file yourself today and run it. Print the labels for dns, html, and paint. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Google. It is your practice, so do not invent a private number.

## Q&A

:::qa
What does the browser do before HTML?
---
The direct answer is this. The browser finds the name, opens a connection, sends the request, then reads HTML. Paint is not a step in that list. dns is step:1. A small Google scene makes the point concrete. html is step:4. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A cache can skip a connection, and the idea of the order remains. It matters because a later review gets stuck on this part. paint is rejected. If that part is missing, the happy path still sounds fine and the review fails later. When a page is slow, first see whether HTML arrived.
:::

:::qa
Why can a defer script be fine in the head?
---
The direct answer is this. CSS can block paint until the rules arrive. A script without defer can block parse. Defer runs later. css is blocks:paint. A small Google scene makes the point concrete. script is blocks:parse. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A script in the middle of the document leaves HTML half read. It matters because a later review gets stuck on this part. defer is later. If that part is missing, the happy path still sounds fine and the review fails later. When a script does not need to change the DOM immediately, use defer.
:::

:::qa
How do bytes become a screen?
---
The direct answer is this. HTML becomes the DOM, CSS becomes the CSSOM, they combine into a render tree, then layout and paint. That work comes after the load list. The DOM is built from HTML. A small Google scene makes the point concrete. The CSSOM is built from CSS. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Without CSS, paint can be incomplete or blocked. It matters because a later review gets stuck on this part. Paint happens when there is a render tree. If that part is missing, the happy path still sounds fine and the review fails later. When the first paint is late, look at CSS and the hero.
:::

:::qa
Why does an extra hop sit before HTML?
---
The direct answer is this. A redirect asks for another request before HTML arrives. Each extra hop pushes step:4 later. The first response can give a new URL. A small Google scene makes the point concrete. The browser connects again. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A chain of redirects costs more on a phone. It matters because a later review gets stuck on this part. HTML arrives after that. If that part is missing, the happy path still sounds fine and the review fails later. When the link is public, give the final URL directly.
:::

:::qa
Why is cached HTML not always fresh?
---
The direct answer is this. A cache can skip a connection or a file. Old HTML can show the wrong page until it is revalidated. A fresh cache can skip the network. A small Google scene makes the point concrete. Stale HTML can ask for a new request. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Old private HTML should not remain after logout. It matters because a later review gets stuck on this part. Personal HTML does not go into a shared cache. If that part is missing, the happy path still sounds fine and the review fails later. When the page is private, keep it out of a shared cache.
:::

:::qa
Why name the hero file early in HTML?
---
The direct answer is this. Preload tells the browser which file is needed early, so it does not discover it halfway through HTML. The hero image can start early. A small Google scene makes the point concrete. A font can be preloaded too. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. The wrong preload steals bandwidth from CSS that is required. It matters because a later review gets stuck on this part. Preloading every file ruins the signal. If that part is missing, the happy path still sounds fine and the review fails later. When there is one hero, preload only that.
:::

