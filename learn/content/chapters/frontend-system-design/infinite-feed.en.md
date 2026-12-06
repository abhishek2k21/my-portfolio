---
title: "Infinite feed"
slug: infinite-feed
section: frontend-system-design
code: js
description: "The feed asks for the next page with a cursor. The client keeps items, a cursor, a status, and a request id. An older request is stale. A first empty page is empty. A first error is an error, and a later error keeps the old rows. No next means the end."
tags: [feed, cursor, stale, pagination]
---

## Introduction

An infinite feed is the idea to name first. An infinite feed appends the next page when the user nears the end, using a cursor instead of a shifting offset. A LinkedIn feed prints stale for the older request, ok:2:c3 for the latest page, and empty when there are no rows and no cursor. Client state holds items, the next cursor, a status, and the latest request id. A view with zero items is loading, error, or empty. If items already exist, an error keeps them and offers retry. No next cursor means stop, not another spinner. When you speak, keep the cursor separate from an offset.

Retire this slip before it becomes a habit. A slow first response arrives after a newer page and replaces the list. The client applied a stale id. Keep the latest id and ignore every other response, including a stale error. LinkedIn should keep the page for c3 and drop the late page for the first id. I apply only the latest request. An older response is stale.

## 1. Requirements

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. In this lesson, it handles a next page of posts joined by cursor, and an older response ignored. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Requirements
subtitle: Like LinkedIn showing which cases a long list needs
nodes: Next | Stop | First
captions: page | end | empty
pill: ok | focus
step: 1. Next | The next page arrives near the end. | focus: 0
step: 2. Stop | Stop when there is no next. | focus: 1
step: 3. First | The first empty page is empty. | focus: 2
:::

### 1.1 Cases

:::steps
title: Cases
subtitle: Like LinkedIn and Cases
nodes: Next | Stop | First
captions: page | end | empty
pill: ok | focus
step: 1. Next | The next page arrives near the end. | focus: 0
step: 2. Stop | Stop when there is no next. | focus: 1
step: 3. First | The first empty page is empty. | focus: 2
:::

The requirements is the idea to name first. The feed must load the next page, stop at the end, show empty, show error, and ignore a stale request. Rows must not duplicate. A LinkedIn home feed is the picture: posts append, then they stop. Say these cases before you name a library. A fast scroll can overlap two requests. That is part of the requirement, not a surprise. When you speak, keep the next page separate from the end.

Retire this slip before it becomes a habit. The design only describes the happy scroll and never mentions empty or error. The first day with no posts, or a failed network, is a real screen. List empty, first-page error, later-page error, and the end as separate screens. A LinkedIn feed with no posts should not look like a crash. I cover next, end, empty, error, and stale before I talk about pixels.

### 1.2 Near the end

:::steps
title: Near the end
subtitle: Like LinkedIn and Near the end
nodes: Sentinel | Lock | End
captions: see | one | stop
pill: ok | focus
step: 1. Sentinel | Load when the bottom marker is visible. | focus: 0
step: 2. Lock | Do not send a second load while one is running. | focus: 1
step: 3. End | At the end the marker is not a spinner. | focus: 2
:::

Give the picture a name before you touch the tools. The name is The trigger. A sentinel near the bottom starts the next request. If a request is already running, do not start another. At the end, remove the spinner. LinkedIn can fetch the next posts when the last card is near the viewport. The lock is released when the latest request settles, not when a stale one settles. Do not use a timer that fires every second. Tie the load to the sentinel. When you speak, keep the sentinel separate from a timer.

Say the trap out loud so you can hear it. Every scroll event fires a request, so the same cursor is fetched many times. There was no in-flight lock. One request at a time for the next cursor, plus a latest id. A LinkedIn scroll should not download the same page five times. I load from a sentinel, one request at a time, and I stop at the end.

## 2. The API

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. In this lesson, it handles a next page of posts joined by cursor, and an older response ignored. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: The API
subtitle: Like LinkedIn showing what shape the cursor response has
nodes: Stale | Page | None
captions: old | next | empty
pill: ok | focus
step: 1. Stale | The older id is stale. | focus: 0
step: 2. Page | Two items and c3 are ok. | focus: 1
step: 3. None | Empty rows with no cursor are empty. | focus: 2
:::

### 2.1 A cursor

:::steps
title: A cursor
subtitle: Like LinkedIn and A cursor
nodes: Stale | Page | None
captions: old | next | empty
pill: ok | focus
step: 1. Stale | The older id is stale. | focus: 0
step: 2. Page | Two items and c3 are ok. | focus: 1
step: 3. None | Empty rows with no cursor are empty. | focus: 2
:::

One case you can retell is enough to show that you understand The response. The response is items plus an optional next cursor. Null rows are an error. No rows and no cursor on the first page is empty. No cursor after rows is the end. LinkedIn prints stale, ok:2:c3, and empty. An offset skips or repeats posts when a new post is inserted at the top. The cursor is opaque. The client stores it and sends it back. It does not parse it. When you speak, keep a cursor separate from an offset.

Write the wrong move down, then replace it. The client uses page=2 after a new post lands, so one post is skipped. The offset assumed the list did not change. Ask for the next cursor the server returned. A LinkedIn feed should not skip a post because someone published above it. The API returns items and a next cursor. I do not page by offset.

This file is plain Node. An older request is stale. A new page is ok when a next cursor exists. Empty rows and no cursor are empty. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js FeedPage.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
let latest = 0;
function begin() { latest += 1; return latest; }
function apply(id, rows, next) {
  if (id !== latest) return "stale";
  if (rows === null) return "error";
  if (!rows.length && !next) return "empty";
  if (!next) return "end:" + rows.length;
  return "ok:" + rows.length + ":" + next;
}
const first = begin();
const second = begin();
console.log(apply(first, ["p"], "c2"));
console.log(apply(second, ["p", "q"], "c3"));
console.log(apply(second, [], null));
```

**Expected output**

```output
stale
ok:2:c3
empty
```

### 2.2 Ids

:::steps
title: Ids
subtitle: Like LinkedIn and Ids
nodes: Id | Merge | Order
captions: key | one | server
pill: ok | focus
step: 1. Id | Each post has a stable id. | focus: 0
step: 2. Merge | The same id stays one row. | focus: 1
step: 3. Order | The order is the server's. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Stable ids. Each item has an id. Append by merging ids so a post that appears twice is shown once. Keep the server order. A LinkedIn post should not render twice if two pages overlap. Do not use the array index as the id. The index changes when you prepend. If the server sends no id, ask for one. Do not invent a random id per response. When you speak, keep the id separate from the index.

In review, hunt for this pattern first. Each response mints new keys, so the same post remounts and loses its open comment box. The key was not stable. Key the row by the server id. A LinkedIn comment box should stay open if the next page arrives. I key posts by server id and I merge duplicates.

## 3. Client state

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. In this lesson, it handles a next page of posts joined by cursor, and an older response ignored. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Client state
subtitle: Like LinkedIn showing how items, cursor, status, and id stay together
nodes: Wait | Keep | None
captions: loading | error | empty
pill: ok | focus
step: 1. Wait | Zero items are loading. | focus: 0
step: 2. Keep | Error with items is error-keep. | focus: 1
step: 3. None | Ok with zero is empty. | focus: 2
:::

### 3.1 The view

:::steps
title: The view
subtitle: Like LinkedIn and The view
nodes: Wait | Keep | None
captions: loading | error | empty
pill: ok | focus
step: 1. Wait | Zero items are loading. | focus: 0
step: 2. Keep | Error with items is error-keep. | focus: 1
step: 3. None | Ok with zero is empty. | focus: 2
:::

The view state is the idea to name first. Status plus count picks the screen: loading, error, error-keep, empty, or ready. Empty is a successful page with no items. LinkedIn prints loading, error-keep, and empty. Do not show an empty illustration while the first request is still loading. error-keep leaves the posts on screen and puts retry under the list. When you speak, keep empty separate from error.

Retire this slip before it becomes a habit. The first load shows empty, then the posts pop in, so the user thinks there was nothing. Loading and empty were the same screen. Show loading until the first response, then empty only if the count is still zero. A LinkedIn feed should not flash an empty state before posts arrive. Loading, empty, and error are different. I do not reuse one picture.

This file is plain Node. The first load is loading. An error with items keeps them. Zero items are empty. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js FeedView.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function view(status, count) {
  if (status === "loading" && count === 0) return "loading";
  if (status === "error" && count === 0) return "error";
  if (status === "error" && count > 0) return "error-keep";
  if (count === 0) return "empty";
  return "ready:" + count;
}
console.log(view("loading", 0));
console.log(view("error", 2));
console.log(view("ok", 0));
```

**Expected output**

```output
loading
error-keep
empty
```

### 3.2 The fields

:::steps
title: The fields
subtitle: Like LinkedIn and The fields
nodes: Items | Cursor | Id
captions: list | next | latest
pill: ok | focus
step: 1. Items | Items are the posts so far. | focus: 0
step: 2. Cursor | The cursor is the key for the next request. | focus: 1
step: 3. Id | The request id is the latest call. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Four fields. Keep items, next cursor, status, and latest request id. That is enough to append, stop, retry, and ignore stale work. A LinkedIn client can append c3's posts only if the id matches. Do not store a separate copy of items inside each card. Retry uses the same cursor and a new request id. When you speak, keep the cursor separate from the request id.

Say the trap out loud so you can hear it. Retry reuses the old request id, so its success is treated as stale. The id did not move forward. Mint a new id for the retry and ignore anything older. A LinkedIn retry should be allowed to update the list. Retry gets a new request id and the same cursor.

## 4. Edges

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. In this lesson, it handles a next page of posts joined by cursor, and an older response ignored. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: Edges
subtitle: Like LinkedIn showing how stale, empty, and error stay apart
nodes: Old | New | Err
captions: drop | keep | ignore
pill: ok | focus
step: 1. Old | The older id is dropped. | focus: 0
step: 2. New | The latest id changes the list. | focus: 1
step: 3. Err | A stale error does not touch the latest. | focus: 2
:::

### 4.1 Stale

:::steps
title: Stale
subtitle: Like LinkedIn and Stale
nodes: Old | New | Err
captions: drop | keep | ignore
pill: ok | focus
step: 1. Old | The older id is dropped. | focus: 0
step: 2. New | The latest id changes the list. | focus: 1
step: 3. Err | A stale error does not touch the latest. | focus: 2
:::

One case you can retell is enough to show that you understand A stale response. A stale response is any reply whose id is not latest. Drop it whether it is data or an error. LinkedIn drops the first id once the second request has started. Compare ids. Do not compare arrival time alone if you already stored the latest id. A filter change should bump the id and clear items, or you will append the new filter under the old posts. When you speak, keep the latest id separate from a late reply.

Write the wrong move down, then replace it. Changing the filter appends the new posts under the old ones. Items were not cleared and the old cursor was reused. Reset items and the cursor, then start a new id. A LinkedIn filter should not mix two feeds into one scroll. A new filter resets the list and the cursor. Only the latest id may write.

### 4.2 Empty and error

:::steps
title: Empty and error
subtitle: Like LinkedIn and Empty and error
nodes: Empty | Boom | Keep
captions: ok | first | later
pill: ok | focus
step: 1. Empty | Empty is a successful zero. | focus: 0
step: 2. Boom | The first error is the whole screen. | focus: 1
step: 3. Keep | A later error keeps the rows. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Empty versus error. Empty means the server succeeded and there are no items. Error means the request failed. If items exist, keep them and retry the next page only. LinkedIn shows loading, then empty, or error-keep if posts were already on screen. The end of a non-empty list is not empty. It is the end marker. A retry button on the first error starts a new id with no cursor. When you speak, keep empty separate from the end.

In review, hunt for this pattern first. A later page error clears the posts the user already read. The error replaced the whole state instead of the in-flight page. Keep items and show retry under the list. A LinkedIn reader should not lose the first posts because page two failed. The first failure is a full error. A later failure keeps the posts.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The feed needs next, end, empty, error, and a stale request. | The happy scroll alone is not the design.
line: The API returns items and a next cursor. I do not use an offset. | A new post can shift an offset.
line: Client state is items, cursor, status, and the latest request id. | The same id stays one row.
line: I ignore a response that is not the latest id. | A stale error does not touch the latest page.
line: Empty is a successful zero. Loading is still waiting. | The first error and a later error are different.
line: No next cursor means stop. I do not keep a spinner. | Changing the filter resets the list.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Requirements.** The requirements is the idea to name first. The feed must load the next page, stop at the end, show empty, show error, and ignore a stale request. Rows must not duplicate. A LinkedIn home feed is the picture: posts append, then they stop. Say these cases before you name a library. A fast scroll can overlap two requests. That is part of the requirement, not a surprise. When you speak, keep the next page separate from the end.
- **2. The API.** One case you can retell is enough to show that you understand The response. The response is items plus an optional next cursor. Null rows are an error. No rows and no cursor on the first page is empty. No cursor after rows is the end. LinkedIn prints stale, ok:2:c3, and empty. An offset skips or repeats posts when a new post is inserted at the top. The cursor is opaque. The client stores it and sends it back. It does not parse it. When you speak, keep a cursor separate from an offset.
- **3. Client state.** The view state is the idea to name first. Status plus count picks the screen: loading, error, error-keep, empty, or ready. Empty is a successful page with no items. LinkedIn prints loading, error-keep, and empty. Do not show an empty illustration while the first request is still loading. error-keep leaves the posts on screen and puts retry under the list. When you speak, keep empty separate from error.
- **4. Edges.** One case you can retell is enough to show that you understand A stale response. A stale response is any reply whose id is not latest. Drop it whether it is data or an error. LinkedIn drops the first id once the second request has started. Compare ids. Do not compare arrival time alone if you already stored the latest id. A filter change should bump the id and clear items, or you will append the new filter under the old posts. When you speak, keep the latest id separate from a late reply.

## Practice Questions

1. What requirements does the feed need?

:::answer
**Answer:** The feed must cover the next page, the end, empty, error, and a stale request. The user should not see duplicate posts.

1. Ask for the next page near the end.
2. Do not send another request at the end.
3. Show empty when the first page is empty.

**Edges:** A fast scroll can send two requests at once.
:::

2. What is the API shape?

:::answer
**Answer:** The response has items and a next cursor. No next means the end. An offset can shift the page when a new post arrives.

1. ok:2:c3 means two items and next c3.
2. No next means the end.
3. Null rows are an error.

**Edges:** An expired cursor may need a restart from the first page.
:::

3. What lives in client state?

:::answer
**Answer:** The client keeps items, the next cursor, a status, and the latest request id. A new page joins the end of items, with duplicates removed by id.

1. loading is when the count is 0.
2. error-keep holds the old items.
3. ready shows the count.

**Edges:** If the same id arrives in two pages, show one row.
:::

4. What is a stale request?

:::answer
**Answer:** A request that is not the latest id is stale. Ignore it so an old page does not write over the new cursor.

1. The first id prints stale once the second has started.
2. The latest id is applied.
3. A stale error is ignored too.

**Edges:** A stale error should not turn the latest page into an error.
:::

5. How do empty and error look different?

:::answer
**Answer:** Count 0 with error is a full-screen error. Error with a count keeps the old rows and shows retry below. Count 0 ready is empty.

1. loading is an empty screen.
2. error-keep keeps the rows.
3. ok with 0 is empty.

**Edges:** Do not call empty an error.
:::

6. How do you stop at the end of the list?

:::answer
**Answer:** When there is no next, no further request goes out. The user can see a small end marker, not a spinner.

1. end arrives with a count.
2. The spinner stops.
3. Scroll does not fetch again.

**Edges:** Do not treat the end as empty if items are already there.
:::

## Assignment

Write one small file yourself today and run it. Write two overlapping requests. The older one should be stale, the newer one ok, and an empty page empty. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from LinkedIn. It is your practice, so do not invent a private number.

## Q&A

:::qa
Which cases should an infinite list cover first?
---
The direct answer is this. The feed must cover the next page, the end, empty, error, and a stale request. The user should not see duplicate posts. Ask for the next page near the end. A small LinkedIn scene makes the point concrete. Do not send another request at the end. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A fast scroll can send two requests at once. It matters because a later review gets stuck on this part. Show empty when the first page is empty. If that part is missing, the happy path still sounds fine and the review fails later. When the list is long, keep a cursor and a request id.
:::

:::qa
Why a cursor instead of an offset?
---
The direct answer is this. The response has items and a next cursor. No next means the end. An offset can shift the page when a new post arrives. ok:2:c3 means two items and next c3. A small LinkedIn scene makes the point concrete. No next means the end. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. An expired cursor may need a restart from the first page. It matters because a later review gets stuck on this part. Null rows are an error. If that part is missing, the happy path still sounds fine and the review fails later. When the list keeps receiving inserts, use a cursor.
:::

:::qa
How do you join pages into one list?
---
The direct answer is this. The client keeps items, the next cursor, a status, and the latest request id. A new page joins the end of items, with duplicates removed by id. loading is when the count is 0. A small LinkedIn scene makes the point concrete. error-keep holds the old items. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. If the same id arrives in two pages, show one row. It matters because a later review gets stuck on this part. ready shows the count. If that part is missing, the happy path still sounds fine and the review fails later. When you append, merge by id.
:::

:::qa
Why must an old response not change the new list?
---
The direct answer is this. A request that is not the latest id is stale. Ignore it so an old page does not write over the new cursor. The first id prints stale once the second has started. A small LinkedIn scene makes the point concrete. The latest id is applied. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A stale error should not turn the latest page into an error. It matters because a later review gets stuck on this part. A stale error is ignored too. If that part is missing, the happy path still sounds fine and the review fails later. When two loads overlap, keep the latest id.
:::

:::qa
Why is the first failure not the same as a failure in the middle?
---
The direct answer is this. Count 0 with error is a full-screen error. Error with a count keeps the old rows and shows retry below. Count 0 ready is empty. loading is an empty screen. A small LinkedIn scene makes the point concrete. error-keep keeps the rows. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not call empty an error. It matters because a later review gets stuck on this part. ok with 0 is empty. If that part is missing, the happy path still sounds fine and the review fails later. When the first page fails, show retry. When a later page fails, keep the list.
:::

:::qa
What does scroll do when there is no next cursor?
---
The direct answer is this. When there is no next, no further request goes out. The user can see a small end marker, not a spinner. end arrives with a count. A small LinkedIn scene makes the point concrete. The spinner stops. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not treat the end as empty if items are already there. It matters because a later review gets stuck on this part. Scroll does not fetch again. If that part is missing, the happy path still sounds fine and the review fails later. When next is null, stop loading.
:::

