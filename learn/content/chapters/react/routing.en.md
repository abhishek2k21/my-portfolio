---
title: Routing
slug: routing
section: react
code: js
description: "The URL path chooses a component. A place id is a path param, and a search query is a filter. not-found is separate. Back works from a history entry."
tags: [react, routing, url, history]
---

## Introduction

A route is the idea to name first. A route is a rule that reads the URL and chooses which component to show, so the address bar matches the screen. Google Maps prints home for /, place:delhi for /place/delhi, and not-found for /nope. If you refresh the page, the URL should still open the same place. That is why the id lives in the path. This file is a concept-model of matching. A real router listens to the browser. CI only runs the pure function. When you speak, keep the URL separate from the component.

Retire this slip before it becomes a habit. The screen changes the place but the URL stays on /, so refresh loses Delhi. The component state was the only memory. The address bar did not know. Put the place id in the path and render from that path. A Google Maps link you can send must contain the place, which place:delhi stands for. The URL is the source for which screen is open. I render from the path.

## 1. The path

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps https://maps.google.com/ do jagah ke beech route dikhata hai. Is chapter ke numbers lesson values hain, Google Maps ka private data nahi.
en: Google Maps at https://maps.google.com/ shows a route between two places you type. In this lesson, it handles a place id taken from the URL to the screen. The numbers in this chapter are lesson values, not private data from Google Maps.
:::

:::steps
title: The path
subtitle: Like Google Maps showing how a place id comes out of the path
nodes: Home | Place | Miss
captions: slash | id | not-found
pill: ok | focus
step: 1. Home | A bare slash is home. | focus: 0
step: 2. Place | The id comes after place. | focus: 1
step: 3. Miss | An unknown path is not-found. | focus: 2
:::

### 1.1 Match

:::steps
title: Match
subtitle: Like Google Maps and Match
nodes: Home | Place | Miss
captions: slash | id | not-found
pill: ok | focus
step: 1. Home | A bare slash is home. | focus: 0
step: 2. Place | The id comes after place. | focus: 1
step: 3. Miss | An unknown path is not-found. | focus: 2
:::

Path match is the idea to name first. Split the path, ignore empty pieces, and return a name for the screen plus any id you found. Google Maps turns /place/delhi into place:delhi and leaves /nope as not-found. An empty id, such as /place or /place/, should not pretend to be a place. The function is pure. The same URL always returns the same screen name. When you speak, keep the path separate from the screen name.

Retire this slip before it becomes a habit. Every unknown URL is treated as home. The user cannot tell a broken link from the real home screen. Return not-found and render a clear missing page. A Google Maps typo should not silently show the default map as if the link worked. Unknown paths are not-found. Home is only the slash.

This file is a concept model, not the real React or Next runtime. The URL path chooses a component: home, a place id, or not-found. Read the print as a stand-in for the screen, because CI does not start the framework.

```js PlaceRoute.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function match(url) {
  if (url === "/") return "home";
  const parts = String(url || "").split("/").filter(Boolean);
  if (parts[0] === "place" && parts[1]) return "place:" + parts[1];
  return "not-found";
}
console.log(match("/"));
console.log(match("/place/delhi"));
console.log(match("/nope"));
```

**Expected output**

```output
home
place:delhi
not-found
```

### 1.2 A param

:::steps
title: A param
subtitle: Like Google Maps and A param
nodes: Segment | Id | Screen
captions: place | delhi | one
pill: ok | focus
step: 1. Segment | The place segment is the resource type. | focus: 0
step: 2. Id | delhi is the id of that resource. | focus: 1
step: 3. Screen | One component asks for data with that id. | focus: 2
:::

Give the picture a name before you touch the tools. The name is A path param. A path param is a segment that identifies one resource, such as delhi in /place/delhi. Google Maps can fetch the place screen using delhi, not using a hidden variable. Refresh and share both work when the id is in the path. Decode the segment before you display it, so encoded characters do not show as percent codes. When you speak, keep the segment separate from the resource.

Say the trap out loud so you can hear it. The id is read from a global that the previous click set, and the URL is ignored. A new tab or a refresh has no global. The URL is the memory that survives. Read the id from the match result every render. A Google Maps place page should open delhi from the link alone. The place id comes from the path on every render, not from a leftover global.

## 2. The query

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps https://maps.google.com/ do jagah ke beech route dikhata hai. Is chapter ke numbers lesson values hain, Google Maps ka private data nahi.
en: Google Maps at https://maps.google.com/ shows a route between two places you type. In this lesson, it handles a place id taken from the URL to the screen. The numbers in this chapter are lesson values, not private data from Google Maps.
:::

:::steps
title: The query
subtitle: Like Google Maps showing how search text stays apart from the path
nodes: None | Cafe | Space
captions: empty | query | empty
pill: ok | focus
step: 1. None | With no q, the result is empty. | focus: 0
step: 2. Cafe | cafe is query:cafe. | focus: 1
step: 3. Space | A space alone is empty. | focus: 2
:::

### 2.1 q

:::steps
title: q
subtitle: Like Google Maps and q
nodes: None | Cafe | Space
captions: empty | query | empty
pill: ok | focus
step: 1. None | With no q, the result is empty. | focus: 0
step: 2. Cafe | cafe is query:cafe. | focus: 1
step: 3. Space | A space alone is empty. | focus: 2
:::

One case you can retell is enough to show that you understand A query. A query string holds optional filters. q is the search text. Trim it, and treat blank as empty. Google Maps prints empty, query:cafe, and empty for a space. Do not fire a search request when the trimmed query is empty. The path can stay /place/delhi while q changes. They answer different questions. When you speak, keep the path separate from the query.

Write the wrong move down, then replace it. The code searches for the raw q including spaces and percent signs. URLSearchParams already decodes. You still need trim so a space is not a query. Trim, then branch to empty. A Google Maps box with only a space should not request suggestions. I trim the query. Blank means empty, not a search.

This file is a concept model, not the real React or Next runtime. A search query is empty or query text after trim. Read the print as a stand-in for the screen, because CI does not start the framework.

```js SearchQuery.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function read(search) {
  const params = new URLSearchParams(search || "");
  const q = params.get("q") || "";
  if (!q.trim()) return "empty";
  return "query:" + q.trim();
}
console.log(read(""));
console.log(read("?q=cafe"));
console.log(read("?q=%20"));
```

**Expected output**

```output
empty
query:cafe
empty
```

### 2.2 Filter versus id

:::steps
title: Filter versus id
subtitle: Like Google Maps and Filter versus id
nodes: Id | Filter | Share
captions: path | query | both
pill: ok | focus
step: 1. Id | The id stays in the path. | focus: 0
step: 2. Filter | The filter stays in the query. | focus: 1
step: 3. Share | Together they are the full link. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Two jobs. Identity belongs in the path. Optional filters belong in the query so they can be absent. Google Maps can share /place/delhi?q=cafe as one link: which place, and which text. If removing q still opens the place, q was a filter. If removing a segment breaks the place, it was identity. Do not put the only id in a query if a missing query should be an error. Use the path. When you speak, keep identity separate from a filter.

In review, hunt for this pattern first. The place id is only ?id=delhi, and an empty search page looks like a missing place. Queries are easy to drop. The path is the stable identity. Keep delhi in the path. A Google Maps share link should still name the place when the search text is cleared. The path names the place. The query holds optional search text.

## 3. History

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps https://maps.google.com/ do jagah ke beech route dikhata hai. Is chapter ke numbers lesson values hain, Google Maps ka private data nahi.
en: Google Maps at https://maps.google.com/ shows a route between two places you type. In this lesson, it handles a place id taken from the URL to the screen. The numbers in this chapter are lesson values, not private data from Google Maps.
:::

:::steps
title: History
subtitle: Like Google Maps showing how the back button opens the previous place
nodes: Push | Replace | Back
captions: new | fix | pop
pill: ok | focus
step: 1. Push | A new place is a new history entry. | focus: 0
step: 2. Replace | Replace when you are fixing the URL. | focus: 1
step: 3. Back | Back opens the previous entry. | focus: 2
:::

### 3.1 push and replace

:::steps
title: push and replace
subtitle: Like Google Maps and push and replace
nodes: Push | Replace | Back
captions: new | fix | pop
pill: ok | focus
step: 1. Push | A new place is a new history entry. | focus: 0
step: 2. Replace | Replace when you are fixing the URL. | focus: 1
step: 3. Back | Back opens the previous entry. | focus: 2
:::

History entries is the idea to name first. pushState adds an entry the back button can return to. replaceState overwrites the current entry. Google Maps should push when you open delhi from home, so back returns home. If back leaves the app, you never pushed and the browser did a full load. On popstate, read the new URL and match again. Do not keep the old place in state alone. When you speak, keep push separate from replace.

Retire this slip before it becomes a habit. Every keystroke in search replace-pushes a new entry. Back then walks through cafe, caf, ca, instead of leaving the search. Push when the place changes. Update the query with replace, or debounce a single push. A Google Maps search box should not create ten back steps for one word. I push for a new place. I do not push on every keystroke.

### 3.2 A link

:::steps
title: A link
subtitle: Like Google Maps and A link
nodes: Click | Url | Match
captions: prevent | push | render
pill: ok | focus
step: 1. Click | preventDefault on an in-app link. | focus: 0
step: 2. Url | Then push the URL. | focus: 1
step: 3. Match | Render the new screen from match. | focus: 2
:::

Give the picture a name before you touch the tools. The name is A client link. An in-app link prevents the browser navigation, updates history, and lets the same JavaScript render the next screen. Google Maps can go from home to /place/delhi without throwing away the whole page state that should survive. A normal <a href> without prevention loads a new document. External links should stay normal anchors so the browser leaves the app. When you speak, keep an in-app link separate from an external link.

Say the trap out loud so you can hear it. Every anchor is prevented, including links to other sites. The user cannot leave. The click dies inside the router. Prevent only links that match your own routes. A Google Maps credit link to another site should navigate normally. I intercept in-app links. External links stay with the browser.

## 4. Render

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps https://maps.google.com/ do jagah ke beech route dikhata hai. Is chapter ke numbers lesson values hain, Google Maps ka private data nahi.
en: Google Maps at https://maps.google.com/ shows a route between two places you type. In this lesson, it handles a place id taken from the URL to the screen. The numbers in this chapter are lesson values, not private data from Google Maps.
:::

:::steps
title: Render
subtitle: Like Google Maps showing how the match result chooses a component
nodes: Name | Place | Missing
captions: home | id | page
pill: ok | focus
step: 1. Name | home is the home component. | focus: 0
step: 2. Place | place is the component with an id. | focus: 1
step: 3. Missing | not-found is a separate page. | focus: 2
:::

### 4.1 The screen

:::steps
title: The screen
subtitle: Like Google Maps and The screen
nodes: Name | Place | Missing
captions: home | id | page
pill: ok | focus
step: 1. Name | home is the home component. | focus: 0
step: 2. Place | place is the component with an id. | focus: 1
step: 3. Missing | not-found is a separate page. | focus: 2
:::

One case you can retell is enough to show that you understand Render from match. The render reads the match result and returns one component. It does not guess from a previous click. Google Maps shows the place screen only when the result starts with place: and has an id. not-found is a real screen with a sentence, not a blank div. The place component can then fetch that id, using the loading and error states from the data chapter. When you speak, keep the match separate from the component.

Write the wrong move down, then replace it. The place component renders even when match is not-found, with an undefined id. The fetch then runs with a bad id and shows an error that looks like a network bug. Only render the place component for a place match. Google Maps should not request a place named undefined. I render the place screen only when the match includes an id.

### 4.2 The model

:::steps
title: The model
subtitle: Like Google Maps and The model
nodes: Pure | Browser | Comment
captions: fn | later | model
pill: ok | focus
step: 1. Pure | match is a pure function. | focus: 0
step: 2. Browser | Browser history attaches later. | focus: 1
step: 3. Comment | The comment says concept-model. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The stand-in. The stand-in is a pure match. It does not listen to popstate. A real router would. PlaceRoute.js and SearchQuery.js print the Google Maps cases without a browser. The lesson labels are not a private maps payload. In the app, call the same match on the real location and on popstate. When you speak, keep the function separate from the browser.

In review, hunt for this pattern first. The sample is described as the company's routing table. It is a tiny lesson function with three paths. Say a map app could match a place id this way. Google Maps is the picture, not an internal spec. The function shows home, a place id, and not-found. It is a lesson, not a private table.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The URL chooses the screen, so refresh keeps the place. | The id should stay in the path.
line: Unknown paths are not-found, not home. | A broken link is not home.
line: The path is identity. The query is a filter. | Do not search when q is blank.
line: I push history for a new place, not for every keystroke. | Back opens the previous place.
line: I preventDefault only for in-app links. | An external link stays with the browser.
line: I render the place component only when the match has an id. | Do not fetch an undefined id.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The path.** Path match is the idea to name first. Split the path, ignore empty pieces, and return a name for the screen plus any id you found. Google Maps turns /place/delhi into place:delhi and leaves /nope as not-found. An empty id, such as /place or /place/, should not pretend to be a place. The function is pure. The same URL always returns the same screen name. When you speak, keep the path separate from the screen name.
- **2. The query.** One case you can retell is enough to show that you understand A query. A query string holds optional filters. q is the search text. Trim it, and treat blank as empty. Google Maps prints empty, query:cafe, and empty for a space. Do not fire a search request when the trimmed query is empty. The path can stay /place/delhi while q changes. They answer different questions. When you speak, keep the path separate from the query.
- **3. History.** History entries is the idea to name first. pushState adds an entry the back button can return to. replaceState overwrites the current entry. Google Maps should push when you open delhi from home, so back returns home. If back leaves the app, you never pushed and the browser did a full load. On popstate, read the new URL and match again. Do not keep the old place in state alone. When you speak, keep push separate from replace.
- **4. Render.** One case you can retell is enough to show that you understand Render from match. The render reads the match result and returns one component. It does not guess from a previous click. Google Maps shows the place screen only when the result starts with place: and has an id. not-found is a real screen with a sentence, not a blank div. The place component can then fetch that id, using the loading and error states from the data chapter. When you speak, keep the match separate from the component.

## Practice Questions

1. What is a client route?

:::answer
**Answer:** A client route reads the URL and shows the matching component without a full page reload.

1. / prints home.
2. /place/delhi prints place:delhi.
3. /nope is not-found.

**Edges:** Loading the whole document on every click is not a client route.
:::

2. How are a path param and a query different?

:::answer
**Answer:** A path param is the identity of a resource, such as a place id. A query is a filter, such as search text.

1. place:delhi is identity.
2. query:cafe is a filter.
3. Spaces alone are empty.

**Edges:** Stuffing every filter into the path makes URLs heavy.
:::

3. When do you show not-found?

:::answer
**Answer:** Show not-found when the path does not match, so the user knows the link is broken.

1. /nope is not-found.
2. Home is a different route.
3. An empty place id should not match either.

**Edges:** Sending every unknown path to home misleads the user.
:::

4. Why does a link click not reload?

:::answer
**Answer:** A client link prevents the default navigation, changes history, and the same app renders the new path.

1. preventDefault stops the full load.
2. pushState changes the URL.
3. match chooses the new component.

**Edges:** Without preventDefault the browser requests a whole page.
:::

5. What should the back button do?

:::answer
**Answer:** Each client navigation should be a history entry, so back returns to the previous place.

1. pushState creates a new entry.
2. replaceState is for when you should replace the entry.
3. On popstate, run match again.

**Edges:** Using only replaceState means back does not work.
:::

6. When is a query empty?

:::answer
**Answer:** A query that is empty after trim is empty, and the cafe text becomes query:cafe.

1. With no q, the result is empty.
2. cafe remains after trim.
3. A space alone is empty.

**Edges:** Do not turn an encoded space into a real search.
:::

## Assignment

Write one small file yourself today and run it. Write a match function that prints home, place:delhi, and not-found for /, /place/delhi, and /nope. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Google Maps. It is your practice, so do not invent a private number.

## Q&A

:::qa
How does the URL connect to a component?
---
The direct answer is this. A client route reads the URL and shows the matching component without a full page reload. / prints home. A small Google Maps scene makes the point concrete. /place/delhi prints place:delhi. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Loading the whole document on every click is not a client route. It matters because a later review gets stuck on this part. /nope is not-found. If that part is missing, the happy path still sounds fine and the review fails later. When a place opens, keep the id in the URL.
:::

:::qa
Why is delhi in the path and cafe in the query?
---
The direct answer is this. A path param is the identity of a resource, such as a place id. A query is a filter, such as search text. place:delhi is identity. A small Google Maps scene makes the point concrete. query:cafe is a filter. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Stuffing every filter into the path makes URLs heavy. It matters because a later review gets stuck on this part. Spaces alone are empty. If that part is missing, the happy path still sounds fine and the review fails later. When there is a search, keep q in the query.
:::

:::qa
Why not send a bad URL to home?
---
The direct answer is this. Show not-found when the path does not match, so the user knows the link is broken. /nope is not-found. A small Google Maps scene makes the point concrete. Home is a different route. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Sending every unknown path to home misleads the user. It matters because a later review gets stuck on this part. An empty place id should not match either. If that part is missing, the happy path still sounds fine and the review fails later. When the id is missing, return not-found.
:::

:::qa
How does the route change with the history API?
---
The direct answer is this. A client link prevents the default navigation, changes history, and the same app renders the new path. preventDefault stops the full load. A small Google Maps scene makes the point concrete. pushState changes the URL. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Without preventDefault the browser requests a whole page. It matters because a later review gets stuck on this part. match chooses the new component. If that part is missing, the happy path still sounds fine and the review fails later. When the link stays inside the app, use client navigation.
:::

:::qa
How does the history stack connect to routes?
---
The direct answer is this. Each client navigation should be a history entry, so back returns to the previous place. pushState creates a new entry. A small Google Maps scene makes the point concrete. replaceState is for when you should replace the entry. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Using only replaceState means back does not work. It matters because a later review gets stuck on this part. On popstate, run match again. If that part is missing, the happy path still sounds fine and the review fails later. When a new place opens, push.
:::

:::qa
Why not treat q=%20 as a search?
---
The direct answer is this. A query that is empty after trim is empty, and the cafe text becomes query:cafe. With no q, the result is empty. A small Google Maps scene makes the point concrete. cafe remains after trim. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not turn an encoded space into a real search. It matters because a later review gets stuck on this part. A space alone is empty. If that part is missing, the happy path still sounds fine and the review fails later. When q is empty, do not request suggestions.
:::

