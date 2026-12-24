---
title: Routing
slug: routing
section: react
code: js
description: "The URL path chooses a component. A place id is a path param, and a search query is a filter. not-found is separate. Back works from a history entry."
tags: [react, routing, url, history]
---

## Introduction

A route is a rule that reads the URL and decides which component to display so the address bar always matches the screen. Google Maps prints `home` for `/`, `place:delhi` for `/place/delhi`, and `not-found` for `/nope`. Placing the ID in the URL path ensures that refreshing or sharing the page opens the exact same place. While a real router listens to browser navigation events, our Node model runs the pure matching function so CI can test it. Keep the URL distinct from the component it renders.

Never change the screen's place using only local component state while leaving the URL stuck on `/`. If the address bar does not know about `delhi`, refreshing the page loses the place—treat the URL as the source of truth for which screen is open.

## 1. The path

### 1.1 Match

To match a route, split the URL path, drop empty segments, and return the screen name along with any extracted ID. Google Maps turns `/place/delhi` into `place:delhi` and returns `not-found` for `/nope`. An incomplete path like `/place` or `/place/` has no ID and should not pretend to be a valid place. Because the matcher is pure, the same URL always yields the same screen name.

Do not fall back to `home` for every unknown URL, or users cannot tell a broken link apart from the real home screen. Return `not-found` and render a clear missing-page message so a typo in a Google Maps link never silently shows the default map.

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

A path param is a URL segment that identifies a specific resource, such as `delhi` in `/place/delhi`. Google Maps fetches the place screen using `delhi` directly from the URL rather than a hidden variable, which is why both refresh and link-sharing work. Remember to decode URL-encoded segments before displaying them so `%20` does not appear literally on screen.

Never read the place ID from a global variable set by the previous click while ignoring the URL. A fresh tab or page reload has no leftover global—read the ID from the route match on every render.

## 2. The query

### 2.1 q

A query string holds optional filters such as `q` for search text; trim it first and treat a blank result as empty. Google Maps prints `empty`, `query:cafe`, and `empty` for `"%20"` (a single space). Never fire a search request when the trimmed query is empty, and notice that the path can stay `/place/delhi` while `q` changes.

Do not search using raw `q` values without trimming. Even though `URLSearchParams` decodes `%20` into a space, you still need `.trim()` so a space-only Google Maps search box does not fire unnecessary suggestion requests.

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

Resource identity belongs in the path, while optional filters belong in the query string so they can be omitted cleanly. Google Maps shares `/place/delhi?q=cafe` as a single link encoding both which place to open and what to search inside it. If removing a part leaves the place intact, it is a filter; if removing it breaks the page, it is identity.

In code reviews, watch out for placing the primary place ID only in `?id=delhi`. Query parameters are easy to clear or drop, making an empty search look like a missing place—keep `delhi` in the path so clearing the search text still keeps the place open.

## 3. History

### 3.1 push and replace

`pushState` adds a new history entry so the browser's Back button can return to the previous screen, whereas `replaceState` overwrites the current entry. Google Maps pushes a new entry when navigating from home to `delhi` so Back returns home. On `popstate`, read the updated URL and re-run your route matcher rather than relying on stale local state.

Do not push a new history entry on every single keystroke in a search box, or hitting Back will step backward through `cafe`, `caf`, and `ca` instead of leaving the search. Push when the place changes, and use `replaceState` (or a debounced update) for search query edits.

### 3.2 A link

An in-app client link intercepts the click, prevents full browser navigation, updates history, and lets your JavaScript render the next screen—letting Google Maps move from `/` to `/place/delhi` without losing app state. External links, on the other hand, should remain normal `<a href>` anchors so the browser navigates away normally.

Never intercept every `<a>` click indiscriminately, including links to external websites, or users will be trapped inside your router. Intercept only links that match your own app routes and let external links navigate through the browser as usual.

## 4. Render

### 4.1 The screen

Your render function reads the route match result and returns the corresponding component directly—never guessing from a previous click. Google Maps renders the place screen only when the match starts with `place:` and carries a valid ID, while `not-found` renders a clear message rather than a blank `div`.

Do not render the place component when the match is `not-found` with an `undefined` ID. Doing so fires a fetch for `undefined` and displays an error that looks like a network bug—only mount the place screen when the match includes a valid ID.

### 4.2 The model

The Node stand-in is a pure matching function that does not listen to `popstate`, whereas a real router subscribes to browser history events. `PlaceRoute.js` and `SearchQuery.js` demonstrate Google Maps routing cases without a browser, and in a real app you call the exact same `match` logic on the live location and `popstate`.

Do not describe these tiny teaching functions (`home`, `place:delhi`, `not-found`) as Google Maps' private routing table. They are simply a minimal model showing how URL paths and query parameters map to screens.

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
- **5. Edge.** Loading the whole document on every click is not a client route.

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

