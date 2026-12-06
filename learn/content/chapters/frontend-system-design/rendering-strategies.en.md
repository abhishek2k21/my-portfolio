---
title: "Rendering strategies"
slug: rendering-strategies
section: frontend-system-design
code: js
description: "SSR means the server builds HTML before the browser draws. CSR starts from an empty shell. Hydration attaches handlers to that HTML. Static HTML is built ahead of time. Streaming sends a slow part later. Personal HTML does not go into a shared cache."
tags: [ssr, csr, hydration, static]
---

## Introduction

SSR is the idea to name first. Server-side rendering, or SSR, means the server builds HTML before the browser draws it. A Netflix public title can print html:server, while a client-only shell prints html:empty. Hydration means the browser attaches handlers and state to that HTML. Without HTML, hydration is rejected. CSR means the browser builds the HTML itself, so the first paint can be empty. Static HTML is built once for many people. When you speak, keep SSR separate from CSR.

Retire this slip before it becomes a habit. A personal account page is cached as one SSR file and the next person sees the first name. The HTML contained one user and the cache was shared. SSR the public title. Keep the account page per user and out of the shared cache. Netflix can send a public title from the server and still refuse to share an account page. I use SSR for public first paint. I do not share personal HTML.

## 1. The first paint

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles the first HTML of a public show built on the server, and an account page kept apart. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: The first paint
subtitle: Like Netflix showing the difference between server HTML and an empty shell
nodes: Server | Client | Missing
captions: html | empty | reject
pill: ok | focus
step: 1. Server | SSR returns HTML that was already built. | focus: 0
step: 2. Client | CSR starts from an empty shell. | focus: 1
step: 3. Missing | SSR without HTML is rejected. | focus: 2
:::

### 1.1 SSR

:::steps
title: SSR
subtitle: Like Netflix and SSR
nodes: Server | Client | Missing
captions: html | empty | reject
pill: ok | focus
step: 1. Server | SSR returns HTML that was already built. | focus: 0
step: 2. Client | CSR starts from an empty shell. | focus: 1
step: 3. Missing | SSR without HTML is rejected. | focus: 2
:::

The first bytes is the idea to name first. SSR sends HTML the server already built. CSR sends a shell and builds the HTML in the browser. Netflix prints html:server, html:empty, and rejected. Pick SSR when the first screen is public content. Pick CSR when the screen is private and empty is acceptable. A rejected SSR call means you claimed server HTML without building it. When you speak, keep server HTML separate from an empty shell.

Retire this slip before it becomes a habit. Every page is CSR because it was easier, so the public title flashes blank. The first paint had nothing to show. SSR the public title. Leave CSR for the private area. A Netflix title page should not open as a blank box. I send HTML for the public first screen. I do not start that screen blank.

This file is plain Node. SSR returns server HTML only when the body was built first. CSR starts from an empty shell. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js PaintMode.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function paint(mode, hasHtml) {
  if (mode === "ssr" && hasHtml) return "html:server";
  if (mode === "csr") return "html:empty";
  return "rejected";
}
console.log(paint("ssr", true));
console.log(paint("csr", false));
console.log(paint("ssr", false));
```

**Expected output**

```output
html:server
html:empty
rejected
```

### 1.2 Static

:::steps
title: Static
subtitle: Like Netflix and Static
nodes: Build | Request | Same
captions: once | each | many
pill: ok | focus
step: 1. Build | Static HTML is built once. | focus: 0
step: 2. Request | SSR can be built on each request. | focus: 1
step: 3. Same | Static is the same for many people. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Static HTML. Static HTML is produced at build time and reused. SSR can run again on the request when the data depends on that moment. A Netflix help article can be static. A row of titles that changes today can be SSR. Both can still hydrate if the page has buttons. Do not rebuild the whole site for one title if a tag or a request-time read can refresh that part. When you speak, keep static separate from request SSR.

Say the trap out loud so you can hear it. A title list is static for a month, so a new show stays invisible. The HTML was frozen longer than the content changes. Rebuild or revalidate when the list changes, or render that list on the request. A Netflix row should not wait a month to show a new title. Static is for content that can wait. Fresh rows are request-time or revalidated.

## 2. Hydration

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles the first HTML of a public show built on the server, and an account page kept apart. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Hydration
subtitle: Like Netflix showing how server HTML starts to hear a click
nodes: Ready | Still | None
captions: both | html | reject
pill: ok | focus
step: 1. Ready | HTML and handlers together are hydrated. | focus: 0
step: 2. Still | Without handlers it stays html-only. | focus: 1
step: 3. None | An empty string is rejected. | focus: 2
:::

### 2.1 Handlers

:::steps
title: Handlers
subtitle: Like Netflix and Handlers
nodes: Ready | Still | None
captions: both | html | reject
pill: ok | focus
step: 1. Ready | HTML and handlers together are hydrated. | focus: 0
step: 2. Still | Without handlers it stays html-only. | focus: 1
step: 3. None | An empty string is rejected. | focus: 2
:::

One case you can retell is enough to show that you understand Hydration. Hydration is the step where the browser attaches handlers and state to HTML that already arrived. Netflix prints hydrated, html-only, and rejected. The visible text should match what the server sent, or the attach step can fail. html-only is fine for a page with no buttons. A play button needs handlers. When you speak, keep hydrated separate from html-only.

Write the wrong move down, then replace it. The server prints a local time and the browser prints a different time, so hydration warns. The two HTML strings were not the same. Render the time only on the client, or send one agreed string from the server. A Netflix row should not change its text between server and browser. I hydrate only when the HTML matches. I do not render two different texts.

This file is plain Node. Without HTML, hydrate is rejected. Without handlers the page stays html-only. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js HydrateStep.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function hydrate(html, handlers) {
  if (!html) return "rejected";
  return handlers ? "hydrated" : "html-only";
}
console.log(hydrate("<p>show</p>", true));
console.log(hydrate("<p>show</p>", false));
console.log(hydrate("", true));
```

**Expected output**

```output
hydrated
html-only
rejected
```

### 2.2 Streaming

:::steps
title: Streaming
subtitle: Like Netflix and Streaming
nodes: Shell | Slow | Fail
captions: early | later | part
pill: ok | focus
step: 1. Shell | The shell can go first. | focus: 0
step: 2. Slow | The slow row comes later. | focus: 1
step: 3. Fail | A failure stays in that part. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Streaming. Streaming sends the shell first and fills a slow part later, so one slow query does not blank the page. A Netflix header can show while a recommendations row is still loading. The slow part needs its own loading and error state. Streaming is still SSR. It just does not wait for every byte. When you speak, keep the shell separate from the slow part.

In review, hunt for this pattern first. The slow row throws and the whole title page becomes an error. The failure was not contained. Catch that part and show a retry there. Keep the shell. A Netflix title should stay visible if one row fails. I stream the slow part. A failure there does not blank the shell.

## 3. What not to share

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles the first HTML of a public show built on the server, and an account page kept apart. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: What not to share
subtitle: Like Netflix showing how an account page stays out of shared HTML
nodes: Public | Name | Cookie
captions: share | user | out
pill: ok | focus
step: 1. Public | A public title can be shared. | focus: 0
step: 2. Name | A page with a name is per user. | focus: 1
step: 3. Cookie | Reading a cookie takes it out of a shared cache. | focus: 2
:::

### 3.1 Personal

:::steps
title: Personal
subtitle: Like Netflix and Personal
nodes: Public | Name | Cookie
captions: share | user | out
pill: ok | focus
step: 1. Public | A public title can be shared. | focus: 0
step: 2. Name | A page with a name is per user. | focus: 1
step: 3. Cookie | Reading a cookie takes it out of a shared cache. | focus: 2
:::

Shared or private is the idea to name first. Share SSR HTML only when every viewer can see the same bytes. A name, a list of continues, or a cookie makes it private. Netflix can cache a public title page and still render the continue row per user. If you are unsure, do not put that HTML in a shared cache. CSR after login is a valid choice for a fully private screen. When you speak, keep a public title separate from an account page.

Retire this slip before it becomes a habit. The continue-watching row is baked into the cached title HTML. The next viewer receives someone else's list. Keep that row out of the shared document. Load it per user. A Netflix title cache must not include another person's continue list. I cache the public page. I load personal rows per user.

### 3.2 Choose

:::steps
title: Choose
subtitle: Like Netflix and Choose
nodes: Public | Rare | Private
captions: ssr | static | csr
pill: ok | focus
step: 1. Public | A public first paint can be SSR. | focus: 0
step: 2. Rare | What changes rarely can be static. | focus: 1
step: 3. Private | A private screen can be CSR. | focus: 2
:::

Give the picture a name before you touch the tools. The name is A choice. Choose from the first paint you need: SSR for public content, static for rare changes, CSR for a private screen. Netflix can mix a static help page, an SSR title, and a CSR account. Say the choice and the reason. Do not say one mode for the whole product. Streaming is an SSR option when one part is slower than the shell. When you speak, keep the mode separate from the reason.

Say the trap out loud so you can hear it. The answer is we SSR everything, including the account and the help page. One mode ignores privacy and ignores content that never changes. Split the screens and name a mode for each. A Netflix interview wants the split, not one word for every page. I pick SSR, static, or CSR per screen, and I say why.

## 4. How to say it

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles the first HTML of a public show built on the server, and an account page kept apart. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: How to say it
subtitle: Like Netflix showing how to say the mode and hydration
nodes: Mode | Hydrate | Share
captions: why | match | public
pill: ok | focus
step: 1. Mode | Say the mode and the reason together. | focus: 0
step: 2. Hydrate | Talk about hydrate when the HTML matches. | focus: 1
step: 3. Share | Share only public HTML. | focus: 2
:::

### 4.1 Three points

:::steps
title: Three points
subtitle: Like Netflix and Three points
nodes: Mode | Hydrate | Share
captions: why | match | public
pill: ok | focus
step: 1. Mode | Say the mode and the reason together. | focus: 0
step: 2. Hydrate | Talk about hydrate when the HTML matches. | focus: 1
step: 3. Share | Share only public HTML. | focus: 2
:::

One case you can retell is enough to show that you understand The sentence. Name the mode, say what hydration does, and say what must not be shared. Netflix's two files show the paint label and the hydrate label. Define SSR as server HTML before the browser draws, the first time you say it. Do not invent a company's render time. When you speak, keep the mode separate from a metric.

Write the wrong move down, then replace it. The answer quotes a render time for Netflix that was never published in the lesson. A made-up number is not a design. Talk about blank paint, matching HTML, and private cache. A Netflix design answer can be clear without a millisecond. I explain the mode and the risk. I do not invent a timing number.

### 4.2 The model

:::steps
title: The model
subtitle: Like Netflix and The model
nodes: Labels | Browser | Comment
captions: only | real | node
pill: ok | focus
step: 1. Labels | The model prints labels. | focus: 0
step: 2. Browser | A real browser is a different system. | focus: 1
step: 3. Comment | The comment says plain Node. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The model. The files print labels for a mode and a hydrate step. They are not a browser and not a server. PaintMode.js and HydrateStep.js are the Netflix lesson. html:server is a label, not a real document. In an app, the server would return the HTML and the browser would attach the handlers. When you speak, keep the label separate from a live page.

In review, hunt for this pattern first. html:server is described as a real Netflix payload. It is a lesson string. Say the rule. Do not pretend the print is production HTML. Netflix is the picture of a public title versus an account page. The prints are lesson labels for rendering choices, not a live page.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: SSR means the server builds HTML before the browser draws. | CSR starts from an empty shell.
line: Hydration attaches handlers to HTML that already arrived. | The text on both sides should match.
line: Static HTML is built once. Request SSR can run again. | Do not leave a daily change static for a month.
line: Streaming sends the shell first and the slow part later. | A slow failure does not take down the whole page.
line: I cache a public title. I do not cache a personal row. | HTML that contains a name is not shared.
line: I pick the mode per screen and I say why. | One mode is not enough for the whole site.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The first paint.** The first bytes is the idea to name first. SSR sends HTML the server already built. CSR sends a shell and builds the HTML in the browser. Netflix prints html:server, html:empty, and rejected. Pick SSR when the first screen is public content. Pick CSR when the screen is private and empty is acceptable. A rejected SSR call means you claimed server HTML without building it. When you speak, keep server HTML separate from an empty shell.
- **2. Hydration.** One case you can retell is enough to show that you understand Hydration. Hydration is the step where the browser attaches handlers and state to HTML that already arrived. Netflix prints hydrated, html-only, and rejected. The visible text should match what the server sent, or the attach step can fail. html-only is fine for a page with no buttons. A play button needs handlers. When you speak, keep hydrated separate from html-only.
- **3. What not to share.** Shared or private is the idea to name first. Share SSR HTML only when every viewer can see the same bytes. A name, a list of continues, or a cookie makes it private. Netflix can cache a public title page and still render the continue row per user. If you are unsure, do not put that HTML in a shared cache. CSR after login is a valid choice for a fully private screen. When you speak, keep a public title separate from an account page.
- **4. How to say it.** One case you can retell is enough to show that you understand The sentence. Name the mode, say what hydration does, and say what must not be shared. Netflix's two files show the paint label and the hydrate label. Define SSR as server HTML before the browser draws, the first time you say it. Do not invent a company's render time. When you speak, keep the mode separate from a metric.

## Practice Questions

1. What does SSR mean?

:::answer
**Answer:** SSR means the server builds HTML before the browser draws, so the first screen is not blank.

1. ssr with hasHtml is html:server.
2. csr is html:empty.
3. ssr without HTML is rejected.

**Edges:** Server HTML can still be late when the data is slow.
:::

2. When is CSR a fit?

:::answer
**Answer:** CSR builds HTML in the browser, so the first paint can be an empty shell when the data is private.

1. csr prints html:empty.
2. A private dashboard is often CSR.
3. For a public poster, CSR can leave the first paint empty.

**Edges:** A search engine does not get a title from an empty shell.
:::

3. What is hydration?

:::answer
**Answer:** Hydration means the browser attaches handlers and state to the HTML the server sent.

1. HTML plus handlers is hydrated.
2. Without handlers it is html-only.
3. Empty HTML is rejected.

**Edges:** Hydration can break when server text and client text differ.
:::

4. How is a static page different from SSR?

:::answer
**Answer:** Static HTML is built once and stays the same for many people. SSR can be built on each request.

1. A help article can be static.
2. Today's row can be SSR per request.
3. Both can hydrate in the browser.

**Edges:** A static page can show an old list until a rebuild.
:::

5. What is the idea of streaming?

:::answer
**Answer:** Streaming sends the shell first and the slow part later, so the header does not sit on a blank wait.

1. The shell can arrive early.
2. The slow row arrives later.
3. An error can stay inside that part.

**Edges:** If the slow part fails, do not take down the whole page.
:::

6. Why is SSR risky for a personal page?

:::answer
**Answer:** If SSR HTML is cached and it contains one user's name, the next user can see that name.

1. A public poster can be cached.
2. An account page should be per user.
3. A shared cache does not keep personal HTML.

**Edges:** Reading a cookie can take the page out of a shared cache.
:::

## Assignment

Write one small file yourself today and run it. Write three calls: ssr with HTML, csr, and ssr without HTML. The labels should be html:server, html:empty, and rejected. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Netflix. It is your practice, so do not invent a private number.

## Q&A

:::qa
Why does the server build HTML before the browser?
---
The direct answer is this. SSR means the server builds HTML before the browser draws, so the first screen is not blank. ssr with hasHtml is html:server. A small Netflix scene makes the point concrete. csr is html:empty. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Server HTML can still be late when the data is slow. It matters because a later review gets stuck on this part. ssr without HTML is rejected. If that part is missing, the happy path still sounds fine and the review fails later. When the first screen content is public, consider SSR.
:::

:::qa
When is an empty shell acceptable?
---
The direct answer is this. CSR builds HTML in the browser, so the first paint can be an empty shell when the data is private. csr prints html:empty. A small Netflix scene makes the point concrete. A private dashboard is often CSR. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A search engine does not get a title from an empty shell. It matters because a later review gets stuck on this part. For a public poster, CSR can leave the first paint empty. If that part is missing, the happy path still sounds fine and the review fails later. When the page is after login, CSR can be a fit.
:::

:::qa
How does server HTML start listening to clicks?
---
The direct answer is this. Hydration means the browser attaches handlers and state to the HTML the server sent. HTML plus handlers is hydrated. A small Netflix scene makes the point concrete. Without handlers it is html-only. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Hydration can break when server text and client text differ. It matters because a later review gets stuck on this part. Empty HTML is rejected. If that part is missing, the happy path still sounds fine and the review fails later. When you use SSR, keep the HTML the same on both sides.
:::

:::qa
How is build-time HTML different from request-time HTML?
---
The direct answer is this. Static HTML is built once and stays the same for many people. SSR can be built on each request. A help article can be static. A small Netflix scene makes the point concrete. Today's row can be SSR per request. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A static page can show an old list until a rebuild. It matters because a later review gets stuck on this part. Both can hydrate in the browser. If that part is missing, the happy path still sounds fine and the review fails later. When the content changes rarely, keep it static.
:::

:::qa
Why does the whole HTML not have to wait together?
---
The direct answer is this. Streaming sends the shell first and the slow part later, so the header does not sit on a blank wait. The shell can arrive early. A small Netflix scene makes the point concrete. The slow row arrives later. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. If the slow part fails, do not take down the whole page. It matters because a later review gets stuck on this part. An error can stay inside that part. If that part is missing, the happy path still sounds fine and the review fails later. When one widget is slow, stream it apart.
:::

:::qa
Why not put a user's name in shared HTML?
---
The direct answer is this. If SSR HTML is cached and it contains one user's name, the next user can see that name. A public poster can be cached. A small Netflix scene makes the point concrete. An account page should be per user. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Reading a cookie can take the page out of a shared cache. It matters because a later review gets stuck on this part. A shared cache does not keep personal HTML. If that part is missing, the happy path still sounds fine and the review fails later. When a name is on the page, do not put it in a shared SSR cache.
:::

