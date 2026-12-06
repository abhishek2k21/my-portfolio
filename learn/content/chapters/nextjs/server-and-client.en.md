---
title: "Server and client"
slug: server-and-client
section: nextjs
code: js
description: "SSR means the server builds the HTML first. Hydration attaches clicks to that HTML. use client marks the file for state and events. A server component does not hold browser state."
tags: [nextjs, ssr, hydration, use-client]
---

## Introduction

Start with the definition, then place it on a real screen. This definition is SSR. Server-side rendering, shortened to SSR, means the server builds the HTML for the page before the browser draws it. A Netflix menu can arrive as HTML that already says Menu, which the sample marks as kind server. Hydration is the later step where the browser attaches event handlers and state to that server HTML so clicks start working. The sample then prints hydrated and true. A server component cannot call useState. A file with use client can. This is a concept-model, not a running Next server. When you speak, keep SSR separate from hydration.

In review, hunt for this pattern first. SSR is described as the server handling every click. The server sent HTML. The click runs in the browser after hydration. Say SSR for the first HTML, and hydration for making it interactive. A Netflix play button does nothing until hydration, even though the title was already in the HTML. SSR builds the HTML. Hydration attaches the clicks.

## 1. The first HTML

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles a menu whose first HTML is sent from the server and then receives clicks. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: The first HTML
subtitle: Like Netflix showing how the menu arrives from the server
nodes: Server | Send | Live
captions: html | browser | clicks
pill: ok | focus
step: 1. Server | The server builds an HTML string. | focus: 0
step: 2. Send | The browser shows that HTML first. | focus: 1
step: 3. Live | Hydration sets clicks to true. | focus: 2
:::

### 1.1 SSR

:::steps
title: SSR
subtitle: Like Netflix and SSR
nodes: Server | Send | Live
captions: html | browser | clicks
pill: ok | focus
step: 1. Server | The server builds an HTML string. | focus: 0
step: 2. Send | The browser shows that HTML first. | focus: 1
step: 3. Live | Hydration sets clicks to true. | focus: 2
:::

First HTML is the idea to name first. SSR sends real HTML, so the first paint can include the menu title before the client JavaScript finishes. Netflix prints server, then hydrated, then true. An empty div that waits for a client fetch is not SSR. The title was not in the first HTML. The model stores a string. A real server streams HTML. The idea is the same: HTML first, clicks after. When you speak, keep HTML separate from clicks.

Retire this slip before it becomes a habit. The page is called SSR because Next is installed, while the menu still loads only in useEffect. The first HTML is empty. The user waits for the client. Read the menu on the server and put it in the HTML. A Netflix title that pops in late was not in the server HTML. SSR means the first HTML already has the content. The framework name alone is not enough.

This file is a concept model, not the real React or Next runtime. The server builds HTML, and hydration attaches clicks. Read the print as a stand-in for the screen, because CI does not start the framework.

```js ServerHtml.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function serverPage() {
  return { kind: "server", html: "<h1>Menu</h1>" };
}
function hydrate(html) {
  return { kind: "hydrated", html: html, clicks: true };
}
const page = serverPage();
const live = hydrate(page.html);
console.log(page.kind);
console.log(live.kind);
console.log(String(live.clicks));
```

**Expected output**

```output
server
hydrated
true
```

### 1.2 Hydration

:::steps
title: Hydration
subtitle: Like Netflix and Hydration
nodes: Same | Attach | Click
captions: html | handlers | works
pill: ok | focus
step: 1. Same | The client expects the same HTML. | focus: 0
step: 2. Attach | Handlers attach to that HTML. | focus: 1
step: 3. Click | After that the click works. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Hydration. Hydration is the browser walking the server HTML and attaching the client components so events and state work. The Netflix sample keeps the same html string and sets clicks to true. Before hydration, the title is visible and the button may not respond. If the client render does not match the server HTML, React warns. That is a hydration mismatch. When you speak, keep visible HTML separate from working clicks.

Say the trap out loud so you can hear it. The server prints one time and the client prints Date.now(), so the text differs. Hydration expects the same tree. A clock during render breaks that. Keep the first render deterministic, or render the clock only after mount on the client. A Netflix row that mismatches on a timestamp will warn in the console. Hydration needs the same HTML the server sent. I do not render a fresh clock on both sides.

## 2. Two kinds of components

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles a menu whose first HTML is sent from the server and then receives clicks. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Two kinds of components
subtitle: Like Netflix showing why the server does not hold state
nodes: Server | Client | Other
captions: no | yes | reject
pill: ok | focus
step: 1. Server | The server is state:no. | focus: 0
step: 2. Client | The client is state:yes. | focus: 1
step: 3. Other | An unknown kind is rejected. | focus: 2
:::

### 2.1 Server

:::steps
title: Server
subtitle: Like Netflix and Server
nodes: Server | Client | Other
captions: no | yes | reject
pill: ok | focus
step: 1. Server | The server is state:no. | focus: 0
step: 2. Client | The client is state:yes. | focus: 1
step: 3. Other | An unknown kind is rejected. | focus: 2
:::

One case you can retell is enough to show that you understand Server component. A server component renders on the server. It can read data there. It cannot use useState, effects, or browser events. A Netflix catalogue list can be a server component that prints titles into HTML. state:no is the sample's way to say useState does not belong there. Secrets used to read data can stay on the server if the component never ships them to the client. When you speak, keep server data separate from browser state.

Write the wrong move down, then replace it. A server component imports a client-only chart library and the build fails. That library expects window. The server render has no window. Move the chart into a client component and pass it plain data from the server parent. A Netflix graph of watch time can be a client child under a server page. Server components render and read data. They do not touch window or useState.

This file is a concept model, not the real React or Next runtime. A server component does not hold state, and a client component does. Read the print as a stand-in for the screen, because CI does not start the framework.

```js ClientBoundary.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function canUseState(kind) {
  if (kind === "client") return "state:yes";
  if (kind === "server") return "state:no";
  return "rejected";
}
console.log(canUseState("server"));
console.log(canUseState("client"));
console.log(canUseState("edge"));
```

**Expected output**

```output
state:no
state:yes
rejected
```

### 2.2 use client

:::steps
title: use client
subtitle: Like Netflix and use client
nodes: Directive | State | Small
captions: top | yes | leaf
pill: ok | focus
step: 1. Directive | The directive is at the top of the file. | focus: 0
step: 2. State | State is allowed in that file. | focus: 1
step: 3. Small | Keep the directive on a small leaf file. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Client component. A client component is a file marked with the use client directive. It can use state, effects, and event handlers. A Netflix play button is a client component. The page around it can stay a server component. state:yes in the sample is that boundary. The string edge is rejected because it is neither. A client component is still part of the first HTML when the page is server-rendered, and then it hydrates. When you speak, keep use client separate from a server file.

In review, hunt for this pattern first. The root layout is marked use client so every page becomes a client bundle. Imports of a client file pull their tree into the browser. The server benefit shrinks. Mark the leaf that needs state, and keep parents as server components. A Netflix layout should not be client just because one button needs useState. I put use client on the smallest file that needs state or events.

## 3. Data and secrets

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles a menu whose first HTML is sent from the server and then receives clicks. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Data and secrets
subtitle: Like Netflix showing why a token does not reach the browser
nodes: Read | Html | Secret
captions: server | public | stay
pill: ok | focus
step: 1. Read | Read the catalogue on the server. | focus: 0
step: 2. Html | Keep only public text in the HTML. | focus: 1
step: 3. Secret | A secret should stay on the server. | focus: 2
:::

### 3.1 Read on the server

:::steps
title: Read on the server
subtitle: Like Netflix and Read on the server
nodes: Read | Html | Secret
captions: server | public | stay
pill: ok | focus
step: 1. Read | Read the catalogue on the server. | focus: 0
step: 2. Html | Keep only public text in the HTML. | focus: 1
step: 3. Secret | A secret should stay on the server. | focus: 2
:::

Server data is the idea to name first. A server component can read data next to the database and render HTML, without shipping the query secret to the browser. A Netflix row of titles can be HTML. The connection string never appears in the client bundle. If a token shows up in the browser sources, a client component imported it. Pass only the titles as props into a client button, not the secret. When you speak, keep the secret separate from the public title.

Retire this slip before it becomes a habit. The server component is marked use client so it can also hold a hover state, and the secret import follows. The directive moves the module graph to the browser. Split the hover button into a client file that receives the title as a prop. A Netflix card can be server HTML plus a small client play button. I read secrets in server components. Client files receive only the props they render.

### 3.2 A browser API

:::steps
title: A browser API
subtitle: Like Netflix and A browser API
nodes: Window | Server | Split
captions: client | none | file
pill: ok | focus
step: 1. Window | window exists only on the client. | focus: 0
step: 2. Server | The server render has no window. | focus: 1
step: 3. Split | Keep browser code in a client file. | focus: 2
:::

Give the picture a name before you touch the tools. The name is No window. Server render has no window, document, or localStorage. Code that touches them belongs in a client component. A Netflix volume slider that reads localStorage is a client component under a server page. A crash that says window is not defined happened during server render. Do not guard it with if (window) in a server file if the import itself pulls browser code. When you speak, keep server render separate from a client file.

Say the trap out loud so you can hear it. localStorage is read at the top of a shared module imported by a server page. The import runs on the server, and the top-level read throws. Move the read into a client component, inside an effect or a handler. A Netflix preference module should not touch localStorage until the client file runs. Browser APIs live in client components, inside effects or handlers, not at server import time.

## 4. Mismatch

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix ki public site https://www.netflix.com/ titles aur title page pe play control dikhati hai. Is chapter ke numbers lesson values hain, Netflix ka private data nahi.
en: Netflix's public site at https://www.netflix.com/ shows titles and a play control on a title page. In this lesson, it handles a menu whose first HTML is sent from the server and then receives clicks. The numbers in this chapter are lesson values, not private data from Netflix.
:::

:::steps
title: Mismatch
subtitle: Like Netflix showing how to keep server and client text the same
nodes: Server | Client | Warn
captions: text | same | diff
pill: ok | focus
step: 1. Server | The server writes one text. | focus: 0
step: 2. Client | The client renders that same text. | focus: 1
step: 3. Warn | A difference makes hydration warn. | focus: 2
:::

### 4.1 The same tree

:::steps
title: The same tree
subtitle: Like Netflix and The same tree
nodes: Server | Client | Warn
captions: text | same | diff
pill: ok | focus
step: 1. Server | The server writes one text. | focus: 0
step: 2. Client | The client renders that same text. | focus: 1
step: 3. Warn | A difference makes hydration warn. | focus: 2
:::

One case you can retell is enough to show that you understand Mismatch. A hydration mismatch is a difference between the server HTML and the client's first render, in text or in structure. A Netflix row that prints a locale time only on the client will not match the server HTML. Invalid nesting, such as a div inside a p, also breaks hydration. Fix the source so both sides render the same thing. Do not suppress the warning as the fix. When you speak, keep server HTML separate from the client render.

Write the wrong move down, then replace it. Math.random() in render picks a different featured title on each side. The server and the client do not share that random draw. Choose the featured title on the server and pass it down. A Netflix hero that flickers to a second title was a mismatch. The first client render must match the server HTML. I do not use random or a clock there.

### 4.2 How to say it

:::steps
title: How to say it
subtitle: Like Netflix and How to say it
nodes: SSR | Hydrate | Client
captions: html | clicks | state
pill: ok | focus
step: 1. SSR | SSR is the first HTML. | focus: 0
step: 2. Hydrate | Hydration attaches clicks. | focus: 1
step: 3. Client | use client is for state and events. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Three names. Say SSR, hydration, and use client as three different names. They are not synonyms. Netflix's prints server, hydrated, true, and state:no versus state:yes are the picture. If you use one word for all three, the answer is muddy. Add the mismatch rule if they ask why a warning appears. When you speak, keep three names separate from one vague word.

In review, hunt for this pattern first. The answer says the whole app is client-rendered because there is a use client button. One client leaf does not move the server HTML. The page can still be SSR. Say the page is server-rendered and the button hydrates. A Netflix page can send title HTML and hydrate only the play button. SSR is the HTML. Hydration makes it clickable. use client marks the interactive file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: SSR means the server builds the HTML before the browser draws. | The first paint is not an empty shell.
line: Hydration attaches event handlers to that HTML. | The title shows first, and the click works later.
line: A server component cannot use useState. | state:no is for the server file.
line: use client marks the smallest file that needs state or events. | The directive on the whole layout removes the benefit.
line: Secrets stay in server components. Client files get plain props. | A token should not enter the browser bundle.
line: The first client render must match the server HTML. | A random title becomes a hydration warning.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The first HTML.** First HTML is the idea to name first. SSR sends real HTML, so the first paint can include the menu title before the client JavaScript finishes. Netflix prints server, then hydrated, then true. An empty div that waits for a client fetch is not SSR. The title was not in the first HTML. The model stores a string. A real server streams HTML. The idea is the same: HTML first, clicks after. When you speak, keep HTML separate from clicks.
- **2. Two kinds of components.** One case you can retell is enough to show that you understand Server component. A server component renders on the server. It can read data there. It cannot use useState, effects, or browser events. A Netflix catalogue list can be a server component that prints titles into HTML. state:no is the sample's way to say useState does not belong there. Secrets used to read data can stay on the server if the component never ships them to the client. When you speak, keep server data separate from browser state.
- **3. Data and secrets.** Server data is the idea to name first. A server component can read data next to the database and render HTML, without shipping the query secret to the browser. A Netflix row of titles can be HTML. The connection string never appears in the client bundle. If a token shows up in the browser sources, a client component imported it. Pass only the titles as props into a client button, not the secret. When you speak, keep the secret separate from the public title.
- **4. Mismatch.** One case you can retell is enough to show that you understand Mismatch. A hydration mismatch is a difference between the server HTML and the client's first render, in text or in structure. A Netflix row that prints a locale time only on the client will not match the server HTML. Invalid nesting, such as a div inside a p, also breaks hydration. Fix the source so both sides render the same thing. Do not suppress the warning as the fix. When you speak, keep server HTML separate from the client render.

## Practice Questions

1. What does SSR mean?

:::answer
**Answer:** SSR, server-side rendering, means the server builds the page HTML before the browser draws it.

1. The first print is server.
2. The HTML string is the menu heading.
3. The browser does not start from an empty shell.

**Edges:** SSR does not mean the click runs on the server.
:::

2. What is hydration?

:::answer
**Answer:** Hydration is the step where the browser attaches event handlers and state to the server HTML so clicks start working.

1. The kind is hydrated.
2. clicks is true.
3. The HTML stays what the server sent.

**Edges:** Hydration warns when the server HTML and the client render disagree.
:::

3. Why does a server component not hold state?

:::answer
**Answer:** A server component renders on the server, so it has no browser state and no click handler.

1. state:no is for the server.
2. state:yes is for the client.
3. edge is rejected.

**Edges:** Writing useState in a server file is a build error.
:::

4. What does use client do?

:::answer
**Answer:** use client marks the file as a client boundary, where state, effects, and events are allowed.

1. The directive sits at the top of the file.
2. Imports of that file can also enter the client bundle.
3. A server parent can render a client child.

**Edges:** Putting use client on the whole app removes the server benefit.
:::

5. Where does a server component read data?

:::answer
**Answer:** A server component can read data on the server, and a secret does not have to reach the browser.

1. Only data you mean to show should be in the HTML.
2. Do not send a token into the client bundle.
3. Give the client only UI state.

**Edges:** A server component cannot read a browser API.
:::

6. What is a hydration mismatch?

:::answer
**Answer:** A mismatch happens when what the client renders differs in text or structure from the server HTML.

1. Date.now during render can differ.
2. Invalid HTML also becomes a mismatch.
3. Keep the same text on both sides.

**Edges:** A browser-only check without a guard can break on the server.
:::

## Assignment

Write one small file yourself today and run it. Build a server page that returns HTML, then hydrate it and print the kind and clicks. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Netflix. It is your practice, so do not invent a private number.

## Q&A

:::qa
How would you say server-side rendering in one line?
---
The direct answer is this. SSR, server-side rendering, means the server builds the page HTML before the browser draws it. The first print is server. A small Netflix scene makes the point concrete. The HTML string is the menu heading. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. SSR does not mean the click runs on the server. It matters because a later review gets stuck on this part. The browser does not start from an empty shell. If that part is missing, the happy path still sounds fine and the review fails later. When the first HTML comes from the server, call it SSR.
:::

:::qa
How does the HTML become interactive?
---
The direct answer is this. Hydration is the step where the browser attaches event handlers and state to the server HTML so clicks start working. The kind is hydrated. A small Netflix scene makes the point concrete. clicks is true. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Hydration warns when the server HTML and the client render disagree. It matters because a later review gets stuck on this part. The HTML stays what the server sent. If that part is missing, the happy path still sounds fine and the review fails later. When a button clicks after the server HTML, call that hydration.
:::

:::qa
Why does useState not run in a server file?
---
The direct answer is this. A server component renders on the server, so it has no browser state and no click handler. state:no is for the server. A small Netflix scene makes the point concrete. state:yes is for the client. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Writing useState in a server file is a build error. It matters because a later review gets stuck on this part. edge is rejected. If that part is missing, the happy path still sounds fine and the review fails later. When you need a click, make a client component.
:::

:::qa
Why is the directive at the top of the file?
---
The direct answer is this. use client marks the file as a client boundary, where state, effects, and events are allowed. The directive sits at the top of the file. A small Netflix scene makes the point concrete. Imports of that file can also enter the client bundle. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Putting use client on the whole app removes the server benefit. It matters because a later review gets stuck on this part. A server parent can render a client child. If that part is missing, the happy path still sounds fine and the review fails later. When only a button needs state, keep the directive on that file.
:::

:::qa
When is a database call better than a client call?
---
The direct answer is this. A server component can read data on the server, and a secret does not have to reach the browser. Only data you mean to show should be in the HTML. A small Netflix scene makes the point concrete. Do not send a token into the client bundle. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A server component cannot read a browser API. It matters because a later review gets stuck on this part. Give the client only UI state. If that part is missing, the happy path still sounds fine and the review fails later. When the catalogue is on the server, read it from a server component.
:::

:::qa
What happens when the server HTML and the client tree differ?
---
The direct answer is this. A mismatch happens when what the client renders differs in text or structure from the server HTML. Date.now during render can differ. A small Netflix scene makes the point concrete. Invalid HTML also becomes a mismatch. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A browser-only check without a guard can break on the server. It matters because a later review gets stuck on this part. Keep the same text on both sides. If that part is missing, the happy path still sounds fine and the review fails later. When the first paint comes from the server, let the client render that same text.
:::

