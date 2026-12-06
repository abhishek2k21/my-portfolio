---
title: "App router"
slug: app-router
section: nextjs
code: js
description: "A page.js file in the app folder becomes a URL. [id] is a dynamic segment. loading.js and error.js are separate UI. A folder without page.js is not a route."
tags: [nextjs, app-router, page, routing]
---

## Introduction

One case you can retell is enough to show that you understand The app router. The app router turns folders under app into URLs. A page.js file is the screen for that folder's path. A Myntra shop maps app/page.js to /, app/orders/page.js to /orders, and app/orders/[id]/page.js to /orders/:id. A folder with no page.js does not become its own URL. It can still hold helpers. loading.js and error.js are special files beside the page, not extra routes. This lesson models the map in Node because Next.js does not run in CI. When you speak, keep a folder separate from a URL.

Write the wrong move down, then replace it. Every file in the folder is treated as a public URL. Only the conventions, such as page.js, create routes. A component file is private to the folder. Name the screen page.js. Name helpers something else. A Myntra OrderCard.js next to page.js should not open as /orders/OrderCard. page.js makes the route. Other files in the folder do not.

## 1. Folder to URL

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. In this lesson, it handles an orders URL built from app/orders/page. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Folder to URL
subtitle: Like Myntra showing how the orders page comes from a file
nodes: Root | Orders | Id
captions: slash | list | one
pill: ok | focus
step: 1. Root | app/page.js is the home URL. | focus: 0
step: 2. Orders | orders/page.js is the list URL. | focus: 1
step: 3. Id | [id]/page.js is one order's URL. | focus: 2
:::

### 1.1 page.js

:::steps
title: page.js
subtitle: Like Myntra and page.js
nodes: Root | Orders | Id
captions: slash | list | one
pill: ok | focus
step: 1. Root | app/page.js is the home URL. | focus: 0
step: 2. Orders | orders/page.js is the list URL. | focus: 1
step: 3. Id | [id]/page.js is one order's URL. | focus: 2
:::

File as route is the idea to name first. The path of the folder, plus page.js, is the URL. You do not also register the route in a separate list. Myntra's three prints are /, /orders, and /orders/:id. Rename the folder and the URL changes. The component name inside the file does not set the URL. The concept-model comment means we are not booting Next. We are printing the map. When you speak, keep the folder separate from the URL.

Retire this slip before it becomes a habit. A route table in another file duplicates the folders and drifts. Two sources of truth disagree after a rename. Let the folder be the route. Do not keep a second handwritten list. A Myntra orders path should change only when the folder changes. The app folder is the route table. page.js marks the screen.

This file is a concept model, not the real React or Next runtime. A file in the app folder becomes a URL: home, orders, and an id. Read the print as a stand-in for the screen, because CI does not start the framework.

```js AppRoutes.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function route(file) {
  if (file === "app/page.js") return "/";
  if (file === "app/orders/page.js") return "/orders";
  if (file === "app/orders/[id]/page.js") return "/orders/:id";
  return "not-found";
}
console.log(route("app/page.js"));
console.log(route("app/orders/page.js"));
console.log(route("app/orders/[id]/page.js"));
```

**Expected output**

```output
/
/orders
/orders/:id
```

### 1.2 A dynamic id

:::steps
title: A dynamic id
subtitle: Like Myntra and A dynamic id
nodes: Bracket | Name | Value
captions: param | id | later
pill: ok | focus
step: 1. Bracket | Square brackets show a param. | focus: 0
step: 2. Name | id is the name of that param. | focus: 1
step: 3. Value | The real order id arrives on the request. | focus: 2
:::

Give the picture a name before you touch the tools. The name is A segment. A folder named [id] is one dynamic segment. The URL fills it with a real id such as 1042. Myntra maps that folder to the pattern /orders/:id. The page receives params.id. Do not parse the whole URL string by hand if the framework already gives params. The next routing chapter reads that id. This chapter only shows where the file lives. When you speak, keep the folder name separate from the real id.

Say the trap out loud so you can hear it. The folder is named id without brackets, so only the literal path /orders/id exists. Without brackets the name is fixed text, not a param. Name the folder [id]. A Myntra order 1042 would 404 if the folder were a literal id. Square brackets make a param. A plain folder name is literal.

## 2. Special files

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. In this lesson, it handles an orders URL built from app/orders/page. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Special files
subtitle: Like Myntra showing how loading and error stay apart from the page
nodes: Wait | Fail | Ok
captions: loading | error | page
pill: ok | focus
step: 1. Wait | loading.js is the wait UI. | focus: 0
step: 2. Fail | error.js is the failure UI. | focus: 1
step: 3. Ok | page.js is the successful screen. | focus: 2
:::

### 2.1 loading and error

:::steps
title: loading and error
subtitle: Like Myntra and loading and error
nodes: Wait | Fail | Ok
captions: loading | error | page
pill: ok | focus
step: 1. Wait | loading.js is the wait UI. | focus: 0
step: 2. Fail | error.js is the failure UI. | focus: 1
step: 3. Ok | page.js is the successful screen. | focus: 2
:::

One case you can retell is enough to show that you understand Special files. loading.js shows while the segment waits. error.js shows when that segment fails. page.js is the success UI. Myntra prints loading-ui, error-ui, and page for the three file names. Empty orders are not loading.js. Empty is a finished page with zero rows. error.js is for an unexpected failure, with a retry. A missing order can be not-found instead. When you speak, keep loading.js separate from page.js.

Write the wrong move down, then replace it. The empty list is rendered from loading.js, so a finished empty cart still spins. loading.js means in progress. Zero rows means done. Put the empty message in page.js after the data arrives. A Myntra orders page with no orders should say the cart is empty, not keep the loading file up. loading.js is in progress. An empty result belongs on the page.

This file is a concept model, not the real React or Next runtime. loading.js and error.js are separate UI for the page, and page.js is the route itself. Read the print as a stand-in for the screen, because CI does not start the framework.

```js SpecialFiles.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function kind(file) {
  if (file.endsWith("loading.js")) return "loading-ui";
  if (file.endsWith("error.js")) return "error-ui";
  if (file.endsWith("page.js")) return "page";
  return "other";
}
console.log(kind("app/orders/loading.js"));
console.log(kind("app/orders/error.js"));
console.log(kind("app/orders/page.js"));
```

**Expected output**

```output
loading-ui
error-ui
page
```

### 2.2 Private files

:::steps
title: Private files
subtitle: Like Myntra and Private files
nodes: Helper | Page | Name
captions: no url | url | careful
pill: ok | focus
step: 1. Helper | OrderCard.js does not make a URL. | focus: 0
step: 2. Page | page.js makes the URL. | focus: 1
step: 3. Name | Choose special names on purpose. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Colocation. Helpers can sit next to page.js without becoming routes, because the file name is not a convention. A Myntra OrderCard.js is imported by the page and has no URL of its own. If a helper suddenly has a URL, you named it page.js by mistake. Route groups with parentheses can organise folders without adding a URL segment. That is optional structure, not a new public path. When you speak, keep a helper separate from page.js.

In review, hunt for this pattern first. A private component is placed in app and named page.js so it is easy to find. That name publishes a route. Name it for the job, such as OrderCard.js. Myntra should not expose an internal card as a public URL. Only convention names become routes. I name helpers for their job.

## 3. A missing order

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. In this lesson, it handles an orders URL built from app/orders/page. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: A missing order
subtitle: Like Myntra showing how a bad id stays different from a blank page
nodes: Look | Miss | Home
captions: id | none | no
pill: ok | focus
step: 1. Look | Look up the id. | focus: 0
step: 2. Miss | If it is missing, not-found. | focus: 1
step: 3. Home | Do not send it to home. | focus: 2
:::

### 3.1 not-found

:::steps
title: not-found
subtitle: Like Myntra and not-found
nodes: Look | Miss | Home
captions: id | none | no
pill: ok | focus
step: 1. Look | Look up the id. | focus: 0
step: 2. Miss | If it is missing, not-found. | focus: 1
step: 3. Home | Do not send it to home. | focus: 2
:::

not-found is the idea to name first. A missing order is a not-found screen with a sentence, not a redirect that pretends the link worked. Myntra can say this order does not exist when the id is unknown, instead of opening the home sale. not-found is not the same file as error.js. error.js is for a crash or a failed render. not-found is a missing resource. Call the not-found helper from the page when the lookup returns nothing. When you speak, keep not-found separate from error.js.

Retire this slip before it becomes a habit. A missing id throws and lands on error.js with a retry that will never succeed. Retry repeats a lookup that is correctly empty. Use not-found for a missing id, and error.js for a failure you might retry. A Myntra order that was never created should not offer a retry as if the network blinked. A missing order is not-found. A failed load is error.js with a retry.

### 3.2 Layouts come next

:::steps
title: Layouts come next
subtitle: Like Myntra and Layouts come next
nodes: Page | Layout | Next
captions: screen | wrap | chapter
pill: ok | focus
step: 1. Page | page.js is the screen. | focus: 0
step: 2. Layout | layout.js will wrap that screen. | focus: 1
step: 3. Next | The wrap is in the next chapter. | focus: 2
:::

Give the picture a name before you touch the tools. The name is What is next. A layout wraps pages and stays mounted when the child page changes. This chapter only maps files to URLs. Myntra's header can live in a layout while /orders and /orders/:id swap inside it. Do not put the header in every page.js if a layout can hold it once. Server and client components come after layouts. The file map does not decide that yet. When you speak, keep page.js separate from layout.js.

Say the trap out loud so you can hear it. The header is copied into every page file so each route looks complete. A copy drifts, and navigation remounts the header. Wait for the layout chapter and put the header there. A Myntra logo should not be pasted into both the list page and the detail page. This chapter maps page.js to a URL. Shared chrome belongs in a layout.

## 4. Share and refresh

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. In this lesson, it handles an orders URL built from app/orders/page. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Share and refresh
subtitle: Like Myntra showing why the file map still opens the same screen after refresh
nodes: File | Refresh | Screen
captions: page | same | again
pill: ok | focus
step: 1. File | page.js is the source of the URL. | focus: 0
step: 2. Refresh | Refresh asks for the same path. | focus: 1
step: 3. Screen | The same page.js runs again. | focus: 2
:::

### 4.1 The URL remembers

:::steps
title: The URL remembers
subtitle: Like Myntra and The URL remembers
nodes: File | Refresh | Screen
captions: page | same | again
pill: ok | focus
step: 1. File | page.js is the source of the URL. | focus: 0
step: 2. Refresh | Refresh asks for the same path. | focus: 1
step: 3. Screen | The same page.js runs again. | focus: 2
:::

One case you can retell is enough to show that you understand Refresh. Because the route is the folder, a refresh requests that URL again and the same page.js answers. A Myntra shopper who refreshes /orders still gets the orders page, not a blank client shell that forgot the path. If refresh always opens home, the screen was stored only in memory and not in the URL. The dynamic id is part of that URL, so /orders/1042 still names 1042 after refresh. When you speak, keep the folder separate from the refresh.

Write the wrong move down, then replace it. The open order is kept in a module variable, and the URL stays on /. A new tab has no module memory. The URL is what you can send and refresh. Let the folder path be the order id, and read it in page.js. A Myntra link in a chat should open that order without a previous click. The file path is the URL, so refresh and share open the same page.

### 4.2 Limit of the model

:::steps
title: Limit of the model
subtitle: Like Myntra and Limit of the model
nodes: Map | Next | Comment
captions: print | real | model
pill: ok | focus
step: 1. Map | The model prints a URL from a file. | focus: 0
step: 2. Next | A real Next server does not run here. | focus: 1
step: 3. Comment | The comment says concept-model. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The stand-in. The stand-in is a pure map from file name to URL. It does not start Next or compile JSX. AppRoutes.js and SpecialFiles.js print the Myntra paths and the special file kinds. Do not paste JSX into these files and expect CI to run it. In a real app the same folders exist and Next serves them. The lesson is the map. When you speak, keep the map separate from a live server.

In review, hunt for this pattern first. The printed paths are described as Myntra's private route list. They are lesson labels for home, orders, and an id. Say a shop could map folders this way. Myntra is the picture of an orders URL, not an internal diagram. The prints are a lesson map from page.js files to URLs.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A page.js file in a folder becomes that folder's URL. | The component name is not the URL.
line: Square brackets make a dynamic segment. | Without brackets the name is literal.
line: loading.js means in progress. Empty belongs on the page. | An empty cart is not a spinner.
line: A helper file next to page.js is not a route. | A wrong name becomes a route.
line: A missing order is not-found. A failed load can retry. | They are not one file.
line: The folder is the route table. | A second handwritten list drifts.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Folder to URL.** File as route is the idea to name first. The path of the folder, plus page.js, is the URL. You do not also register the route in a separate list. Myntra's three prints are /, /orders, and /orders/:id. Rename the folder and the URL changes. The component name inside the file does not set the URL. The concept-model comment means we are not booting Next. We are printing the map. When you speak, keep the folder separate from the URL.
- **2. Special files.** One case you can retell is enough to show that you understand Special files. loading.js shows while the segment waits. error.js shows when that segment fails. page.js is the success UI. Myntra prints loading-ui, error-ui, and page for the three file names. Empty orders are not loading.js. Empty is a finished page with zero rows. error.js is for an unexpected failure, with a retry. A missing order can be not-found instead. When you speak, keep loading.js separate from page.js.
- **3. A missing order.** not-found is the idea to name first. A missing order is a not-found screen with a sentence, not a redirect that pretends the link worked. Myntra can say this order does not exist when the id is unknown, instead of opening the home sale. not-found is not the same file as error.js. error.js is for a crash or a failed render. not-found is a missing resource. Call the not-found helper from the page when the lookup returns nothing. When you speak, keep not-found separate from error.js.
- **4. Share and refresh.** One case you can retell is enough to show that you understand Refresh. Because the route is the folder, a refresh requests that URL again and the same page.js answers. A Myntra shopper who refreshes /orders still gets the orders page, not a blank client shell that forgot the path. If refresh always opens home, the screen was stored only in memory and not in the URL. The dynamic id is part of that URL, so /orders/1042 still names 1042 after refresh. When you speak, keep the folder separate from the refresh.

## Practice Questions

1. What creates a route in the app router?

:::answer
**Answer:** A page.js file inside the app folder turns that folder path into a URL.

1. app/page.js is the slash.
2. app/orders/page.js is /orders.
3. A folder named [id] is a dynamic segment.

**Edges:** A folder without page.js is not a route.
:::

2. What does loading.js show?

:::answer
**Answer:** loading.js is the UI while a request runs, error.js is the failure UI, and page.js is the successful screen.

1. loading-ui is the first line.
2. error-ui is the second.
3. page is the third.

**Edges:** Do not use loading.js as the empty state.
:::

3. What is a dynamic segment?

:::answer
**Answer:** A folder in square brackets is a param, such as an order id, not a fixed name.

1. /orders/:id is the pattern.
2. A real URL puts an id such as delhi in that spot.
3. page.js lives inside that segment.

**Edges:** Forgetting the brackets makes the id a literal folder name.
:::

4. What does colocation mean here?

:::answer
**Answer:** A file that is not page.js does not become a route, so helpers can live in the same folder.

1. page.js makes the URL.
2. OrderCard.js does not make a URL.
3. The special names loading and error do different jobs.

**Edges:** A misnamed file can suddenly become a route.
:::

5. When does a not-found file run?

:::answer
**Answer:** When the id is missing, show the not-found UI so the user knows the order is gone.

1. not-found when the match fails.
2. A blank page confuses the user.
3. Home is a different route.

**Edges:** Do not call every error not-found.
:::

6. How is the app router different from the pages router?

:::answer
**Answer:** The app router builds routes from folders and keeps layouts, loading, and error files in that same tree.

1. page.js is the screen.
2. loading.js is the wait UI.
3. A layout is the next chapter's topic.

**Edges:** Do not apply this chapter's rule to an old pages folder.
:::

## Assignment

Write one small file yourself today and run it. Print /, /orders, and /orders/:id for the three file paths. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Myntra. It is your practice, so do not invent a private number.

## Q&A

:::qa
How does a page.js file connect to a URL?
---
The direct answer is this. A page.js file inside the app folder turns that folder path into a URL. app/page.js is the slash. A small Myntra scene makes the point concrete. app/orders/page.js is /orders. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A folder without page.js is not a route. It matters because a later review gets stuck on this part. A folder named [id] is a dynamic segment. If that part is missing, the happy path still sounds fine and the review fails later. When there is a new screen, put page.js in its folder.
:::

:::qa
Why is error.js separate from page.js?
---
The direct answer is this. loading.js is the UI while a request runs, error.js is the failure UI, and page.js is the successful screen. loading-ui is the first line. A small Myntra scene makes the point concrete. error-ui is the second. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not use loading.js as the empty state. It matters because a later review gets stuck on this part. page is the third. If that part is missing, the happy path still sounds fine and the review fails later. When orders load, keep the loading file separate.
:::

:::qa
How is an [id] folder different from an ordinary folder?
---
The direct answer is this. A folder in square brackets is a param, such as an order id, not a fixed name. /orders/:id is the pattern. A small Myntra scene makes the point concrete. A real URL puts an id such as delhi in that spot. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Forgetting the brackets makes the id a literal folder name. It matters because a later review gets stuck on this part. page.js lives inside that segment. If that part is missing, the happy path still sounds fine and the review fails later. When each order has its own URL, make an [id] folder.
:::

:::qa
Why keep a route's components in the same folder?
---
The direct answer is this. A file that is not page.js does not become a route, so helpers can live in the same folder. page.js makes the URL. A small Myntra scene makes the point concrete. OrderCard.js does not make a URL. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A misnamed file can suddenly become a route. It matters because a later review gets stuck on this part. The special names loading and error do different jobs. If that part is missing, the happy path still sounds fine and the review fails later. When you write a helper, do not name it page.js.
:::

:::qa
Why not leave a bad order id as a blank page?
---
The direct answer is this. When the id is missing, show the not-found UI so the user knows the order is gone. not-found when the match fails. A small Myntra scene makes the point concrete. A blank page confuses the user. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not call every error not-found. It matters because a later review gets stuck on this part. Home is a different route. If that part is missing, the happy path still sounds fine and the review fails later. When the order id is invalid, show not-found.
:::

:::qa
Why do new projects use the folder-based app directory?
---
The direct answer is this. The app router builds routes from folders and keeps layouts, loading, and error files in that same tree. page.js is the screen. A small Myntra scene makes the point concrete. loading.js is the wait UI. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not apply this chapter's rule to an old pages folder. It matters because a later review gets stuck on this part. A layout is the next chapter's topic. If that part is missing, the happy path still sounds fine and the review fails later. When the app is new, use the app directory.
:::

