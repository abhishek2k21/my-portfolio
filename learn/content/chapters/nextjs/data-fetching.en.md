---
title: "Data fetching"
slug: data-fetching
section: nextjs
code: js
description: "A server component reads the menu and sends HTML. loading, error, empty, and ready are separate. A secret does not reach the browser. A client fetch is for when the user types."
tags: [nextjs, data, loading, server]
---

## Introduction

Give the picture a name before you touch the tools. The name is Server data. In the app router a server component can read data on the server and include it in the HTML, which is SSR of that content. A Swiggy menu can print ready:idli from the server, while loading, error:timeout, and empty stay different screens. Do not fetch the public menu only in useEffect if you want it in the first HTML. loading.js covers the wait. error.js covers failure. The page itself renders empty or the list. This file is a concept-model. When you speak, keep the server read separate from the four screens.

Say the trap out loud so you can hear it. An empty menu and a timeout share one error string. The user cannot tell whether to retry or whether the kitchen has no dishes. Keep loading, error, empty, and ready as four results. Swiggy's sample prints four different lines so the branches stay obvious. I read the menu on the server, and I render loading, error, empty, and ready as different UI.

## 1. Read on the server

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a menu read on the server and sent in the first HTML. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Read on the server
subtitle: Like Swiggy showing how the menu arrives in the first HTML
nodes: Server | Client | Secret
captions: read | ui | no
pill: ok | focus
step: 1. Server | The catalogue is read:server. | focus: 0
step: 2. Client | Client is for when UI state is needed. | focus: 1
step: 3. Secret | A secret in the browser is rejected. | focus: 2
:::

### 1.1 A server component

:::steps
title: A server component
subtitle: Like Swiggy and A server component
nodes: Server | Client | Secret
captions: read | ui | no
pill: ok | focus
step: 1. Server | The catalogue is read:server. | focus: 0
step: 2. Client | Client is for when UI state is needed. | focus: 1
step: 3. Secret | A secret in the browser is rejected. | focus: 2
:::

Where to read is the idea to name first. Read the public menu in a server component so the HTML includes the dishes. Keep tokens on the server. Swiggy prints read:server, read:client, and rejected for a browser secret. If the dishes pop in after a spinner that waits for the browser, the read was on the client. SSR here means that menu HTML exists before hydration. The click handlers still hydrate later. When you speak, keep server read separate from a client secret.

Retire this slip before it becomes a habit. The database password is imported into a client search box so the box can query directly. The client bundle can be read by anyone who loads the page. Query on the server and send dish names only. A Swiggy search box should receive names, not a connection string. I read data on the server and pass plain results to client components.

This file is a concept model, not the real React or Next runtime. Reading the menu on the server is read:server, and a secret in the browser is rejected. Read the print as a stand-in for the screen, because CI does not start the framework.

```js ReadPlace.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function readPlace(kind) {
  if (kind === "server") return "read:server";
  if (kind === "client") return "read:client";
  return "rejected";
}
console.log(readPlace("server"));
console.log(readPlace("client"));
console.log(readPlace("browser-secret"));
```

**Expected output**

```output
read:server
read:client
rejected
```

### 1.2 Four results

:::steps
title: Four results
subtitle: Like Swiggy and Four results
nodes: Wait | Fail | Done
captions: loading | timeout | list
pill: ok | focus
step: 1. Wait | loading is while the request runs. | focus: 0
step: 2. Fail | timeout is the error. | focus: 1
step: 3. Done | zero is empty, and idli is ready. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Four results. Branch on status before length. loading, error, empty, and ready are four different descriptions. Swiggy prints loading, error:timeout, empty, and ready:idli. An initial empty array during loading must not look like an empty kitchen. loading.js can show the wait. The empty sentence belongs in the page after success. When you speak, keep status separate from length.

Say the trap out loud so you can hear it. Timeout and zero dishes both render Could not load menu. One string hides whether a retry makes sense. Retry on error. A calm empty line on zero dishes. A Swiggy kitchen with no dishes is not a timeout. Error gets a retry. Empty means the request worked and the list is zero.

This file is a concept model, not the real React or Next runtime. A server data screen shows loading, error, empty, and ready as different results. Read the print as a stand-in for the screen, because CI does not start the framework.

```js MenuView.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function view(state) {
  if (state.status === "loading") return "loading";
  if (state.status === "error") return "error:" + state.message;
  if (!state.items || state.items.length === 0) return "empty";
  return "ready:" + state.items.join(",");
}
console.log(view({ status: "loading", items: [] }));
console.log(view({ status: "error", message: "timeout", items: [] }));
console.log(view({ status: "ready", items: [] }));
console.log(view({ status: "ready", items: ["idli"] }));
```

**Expected output**

```output
loading
error:timeout
empty
ready:idli
```

## 2. loading.js

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a menu read on the server and sent in the first HTML. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: loading.js
subtitle: Like Swiggy showing how only the orders folder has its own wait UI
nodes: File | Page | Shell
captions: loading | ready | stay
pill: ok | focus
step: 1. File | loading.js is that folder's wait. | focus: 0
step: 2. Page | page.js is ready or empty. | focus: 1
step: 3. Shell | The outer layout stays visible. | focus: 2
:::

### 2.1 The segment

:::steps
title: The segment
subtitle: Like Swiggy and The segment
nodes: File | Page | Shell
captions: loading | ready | stay
pill: ok | focus
step: 1. File | loading.js is that folder's wait. | focus: 0
step: 2. Page | page.js is ready or empty. | focus: 1
step: 3. Shell | The outer layout stays visible. | focus: 2
:::

One case you can retell is enough to show that you understand A segment wait. loading.js wraps the wait for that segment so the rest of the layout can stay on screen. A Swiggy header can stay while app/orders/loading.js shows a small wait for the list. Do not put a full-page blank in the root loading file if only one segment is slow. The page then replaces the loading UI when the server read finishes. When you speak, keep the segment separate from the layout.

Write the wrong move down, then replace it. The root loading.js replaces the whole shop on every order click. The wait was placed too high, so the header unmounts. Put loading.js next to the slow page.js. Swiggy orders can wait inside the account layout without hiding the logo. I put loading.js beside the slow segment, not over the whole app.

### 2.2 error.js

:::steps
title: error.js
subtitle: Like Swiggy and error.js
nodes: Fail | Retry | Miss
captions: timeout | again | not
pill: ok | focus
step: 1. Fail | A timeout goes to error.js. | focus: 0
step: 2. Retry | Retry runs the request again. | focus: 1
step: 3. Miss | A missing dish is not-found. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is error.js. error.js is the UI for an unexpected failure in that segment, with a way to retry. Swiggy can show error:timeout with a retry, and not-found when the dish id does not exist. A retry that cannot succeed, such as a missing id, should not be the only action. Empty is still the page, not error.js. When you speak, keep error.js separate from not-found.

In review, hunt for this pattern first. Every thrown not-found is caught and shown as a timeout. The user retries a dish that was never there. Use not-found for a missing id and error.js for timeout. A Swiggy dish 999 that does not exist should not look like a network timeout. Timeout is error.js with retry. A missing dish is not-found. Zero dishes is empty.

## 3. A client filter

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a menu read on the server and sent in the first HTML. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: A client filter
subtitle: Like Swiggy showing the first list on the server and typing on the client
nodes: First | Type | Secret
captions: server | client | stay
pill: ok | focus
step: 1. First | The first list is server HTML. | focus: 0
step: 2. Type | Typing can be a client request. | focus: 1
step: 3. Secret | The secret stays on the server. | focus: 2
:::

### 3.1 Two places

:::steps
title: Two places
subtitle: Like Swiggy and Two places
nodes: First | Type | Secret
captions: server | client | stay
pill: ok | focus
step: 1. First | The first list is server HTML. | focus: 0
step: 2. Type | Typing can be a client request. | focus: 1
step: 3. Secret | The secret stays on the server. | focus: 2
:::

Split the read is the idea to name first. The first menu can be a server read. A live filter can be a client fetch that calls your own route, not the database. Swiggy can show idli in the first HTML and then filter as the rider types, without shipping a password. The client calls a URL you control. That route reads on the server. Do not reload the whole server page on each letter. When you speak, keep the first HTML separate from the live filter.

Retire this slip before it becomes a habit. Each keystroke navigates to a new server page and loses the input focus. A full navigation remounts the form. Keep the input in a client component and request suggestions without leaving the page. A Swiggy search box should keep the caret while results update. The first list is server HTML. Live typing stays on the page and calls a safe route.

### 3.2 A stale filter

:::steps
title: A stale filter
subtitle: Like Swiggy and A stale filter
nodes: Old | New | Ignore
captions: slow | latest | stale
pill: ok | focus
step: 1. Old | The older request can be slow. | focus: 0
step: 2. New | The newer request is latest. | focus: 1
step: 3. Ignore | Ignore the older answer. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Latest filter. If two filters are in flight, only the latest response may update the list. The older one is stale. A Swiggy filter for dosa that returns after a newer empty filter must not replace the empty truth. Compare a request id before setState, the same idea as the React data chapter. Empty can be the correct latest result. Do not prefer the slower non-empty payload. When you speak, keep the latest id separate from a stale payload.

Say the trap out loud so you can hear it. Every response writes the menu, so an old idli list covers a newer empty search. Arrival order is not start order. Ignore a response whose id is not latest. Swiggy should show the filter the user typed last. Only the latest filter response may update the list.

## 4. How to say it

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a menu read on the server and sent in the first HTML. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: How to say it
subtitle: Like Swiggy showing how to say the server read and the four states
nodes: Read | States | Client
captions: server | four | type
pill: ok | focus
step: 1. Read | First say the server read. | focus: 0
step: 2. States | Then say the four states. | focus: 1
step: 3. Client | Call typing a client filter. | focus: 2
:::

### 4.1 Two sentences

:::steps
title: Two sentences
subtitle: Like Swiggy and Two sentences
nodes: Read | States | Client
captions: server | four | type
pill: ok | focus
step: 1. Read | First say the server read. | focus: 0
step: 2. States | Then say the four states. | focus: 1
step: 3. Client | Call typing a client filter. | focus: 2
:::

One case you can retell is enough to show that you understand Two sentences. One sentence: the menu is read on the server so HTML has it. Another: loading, error, empty, and ready are different. Swiggy's four prints are the second sentence, and read:server is the first. Mention that a secret stays on the server. If they ask about typing, add the client filter and the stale id. When you speak, keep the server read separate from the four states.

Write the wrong move down, then replace it. The answer only names a data library and skips empty. The screen still has to render four results. Name the states, then the place you read. A Swiggy menu with no dishes still needs an empty sentence. I read on the server, and I render loading, error, empty, and ready separately.

### 4.2 The model

:::steps
title: The model
subtitle: Like Swiggy and The model
nodes: No | Print | App
captions: server | branch | same
pill: ok | focus
step: 1. No | CI does not start a Next server. | focus: 0
step: 2. Print | The print is the branch name. | focus: 1
step: 3. App | A real app uses those same branches. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The stand-in. The stand-in prints where you read and which screen you show. It does not call a kitchen API. MenuView.js and ReadPlace.js are the Swiggy lesson files. The words timeout and idli are lesson labels, not a private menu. In the app, the server component returns the ready list or the empty message, and loading.js covers the wait. When you speak, keep the print separate from a live menu.

In review, hunt for this pattern first. The sample is quoted as Swiggy's internal timeout string. It is a lesson word so the branch is visible. Say a menu screen could show these four results. Swiggy is the picture of a menu, not a quoted payload. The prints are lesson labels for a server menu and its four screens.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: I read the public menu on the server so the first HTML has it. | Loading the menu in useEffect leaves the first paint empty.
line: Loading, error, empty, and ready are four screens. | An empty kitchen is not a timeout.
line: loading.js waits for one segment. The layout can stay. | A root spinner is heavy on every click.
line: A missing dish is not-found. A timeout can retry. | An empty list is not the error file.
line: Live typing can call a route. The secret stays on the server. | A password does not go into the client box.
line: Only the latest filter response may update the list. | A slow answer is not more correct.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Read on the server.** Where to read is the idea to name first. Read the public menu in a server component so the HTML includes the dishes. Keep tokens on the server. Swiggy prints read:server, read:client, and rejected for a browser secret. If the dishes pop in after a spinner that waits for the browser, the read was on the client. SSR here means that menu HTML exists before hydration. The click handlers still hydrate later. When you speak, keep server read separate from a client secret.
- **2. loading.js.** One case you can retell is enough to show that you understand A segment wait. loading.js wraps the wait for that segment so the rest of the layout can stay on screen. A Swiggy header can stay while app/orders/loading.js shows a small wait for the list. Do not put a full-page blank in the root loading file if only one segment is slow. The page then replaces the loading UI when the server read finishes. When you speak, keep the segment separate from the layout.
- **3. A client filter.** Split the read is the idea to name first. The first menu can be a server read. A live filter can be a client fetch that calls your own route, not the database. Swiggy can show idli in the first HTML and then filter as the rider types, without shipping a password. The client calls a URL you control. That route reads on the server. Do not reload the whole server page on each letter. When you speak, keep the first HTML separate from the live filter.
- **4. How to say it.** One case you can retell is enough to show that you understand Two sentences. One sentence: the menu is read on the server so HTML has it. Another: loading, error, empty, and ready are different. Swiggy's four prints are the second sentence, and read:server is the first. Mention that a secret stays on the server. If they ask about typing, add the client filter and the stale id. When you speak, keep the server read separate from the four states.

## Practice Questions

1. Where does a server component read data?

:::answer
**Answer:** A server component can read data on the server and send it in the HTML, so the first paint is not empty.

1. read:server is for the catalogue.
2. A browser secret is rejected.
3. Client is for when you need interaction.

**Edges:** Loading the menu in useEffect removes the SSR benefit.
:::

2. What is the difference between loading, error, empty, and ready?

:::answer
**Answer:** loading is the wait, error is the failure, empty is a success with zero items, and ready means items exist.

1. The first line is loading.
2. error:timeout is the failure.
3. empty and ready:idli are different.

**Edges:** Do not turn loading.js into the empty message.
:::

3. When does loading.js show?

:::answer
**Answer:** loading.js shows while that segment's server work is still running, waiting for page.js to finish.

1. The wait UI is a separate file.
2. The ready UI is page.js.
3. Empty lives inside page.js.

**Edges:** A whole-site spinner on every navigation feels heavy.
:::

4. What does retry on error.js do?

:::answer
**Answer:** error.js is an unexpected failure with a retry. A missing dish is not-found, and an empty list is zero dishes.

1. timeout is the error line.
2. Retry runs that request again.
3. not-found does not become success by retry alone.

**Edges:** Do not turn every empty list into an error.
:::

5. When is a client fetch fine?

:::answer
**Answer:** Data that changes as the user types can be a client fetch, while the first list can stay on the server.

1. The first menu is read:server.
2. A filter while typing can be client.
3. A secret should not reach the browser in either case.

**Edges:** Reloading the whole server page on each keystroke is heavy.
:::

6. What is a stale menu response?

:::answer
**Answer:** The request that started later should win, and the earlier one is stale.

1. The user applies a new filter.
2. The older answer is ignored.
3. Empty can be the new truth.

**Edges:** A slow response is not more correct.
:::

## Assignment

Write one small file yourself today and run it. Write a view function that prints loading, error:timeout, empty, and ready:idli. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Swiggy. It is your practice, so do not invent a private number.

## Q&A

:::qa
When is a menu fetch better than a client effect?
---
The direct answer is this. A server component can read data on the server and send it in the HTML, so the first paint is not empty. read:server is for the catalogue. A small Swiggy scene makes the point concrete. A browser secret is rejected. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Loading the menu in useEffect removes the SSR benefit. It matters because a later review gets stuck on this part. Client is for when you need interaction. If that part is missing, the happy path still sounds fine and the review fails later. When the list is public, read it in a server component.
:::

:::qa
Why is an empty menu not an error?
---
The direct answer is this. loading is the wait, error is the failure, empty is a success with zero items, and ready means items exist. The first line is loading. A small Swiggy scene makes the point concrete. error:timeout is the failure. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not turn loading.js into the empty message. It matters because a later review gets stuck on this part. empty and ready:idli are different. If that part is missing, the happy path still sounds fine and the review fails later. When items are zero and the request finished, write empty.
:::

:::qa
What is the link between a suspense boundary and a loading file?
---
The direct answer is this. loading.js shows while that segment's server work is still running, waiting for page.js to finish. The wait UI is a separate file. A small Swiggy scene makes the point concrete. The ready UI is page.js. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A whole-site spinner on every navigation feels heavy. It matters because a later review gets stuck on this part. Empty lives inside page.js. If that part is missing, the happy path still sounds fine and the review fails later. When only orders are slow, put loading.js in that folder.
:::

:::qa
How do you keep a timeout apart from not-found?
---
The direct answer is this. error.js is an unexpected failure with a retry. A missing dish is not-found, and an empty list is zero dishes. timeout is the error line. A small Swiggy scene makes the point concrete. Retry runs that request again. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not turn every empty list into an error. It matters because a later review gets stuck on this part. not-found does not become success by retry alone. If that part is missing, the happy path still sounds fine and the review fails later. When the server times out, show error.js.
:::

:::qa
Why not bind a search box only to the server page?
---
The direct answer is this. Data that changes as the user types can be a client fetch, while the first list can stay on the server. The first menu is read:server. A small Swiggy scene makes the point concrete. A filter while typing can be client. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Reloading the whole server page on each keystroke is heavy. It matters because a later review gets stuck on this part. A secret should not reach the browser in either case. If that part is missing, the happy path still sounds fine and the review fails later. When search is live, keep a client request and leave the first list on the server.
:::

:::qa
Why not show the older list when two requests are in flight?
---
The direct answer is this. The request that started later should win, and the earlier one is stale. The user applies a new filter. A small Swiggy scene makes the point concrete. The older answer is ignored. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A slow response is not more correct. It matters because a later review gets stuck on this part. Empty can be the new truth. If that part is missing, the happy path still sounds fine and the review fails later. When a second request starts, do not apply the first.
:::

