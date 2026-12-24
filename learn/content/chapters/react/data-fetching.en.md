---
title: "Data fetching"
slug: data-fetching
section: react
code: js
description: "A fetch screen has four states: loading, error, empty, and ready. An older request's answer is stale. Fetch lives in an effect."
tags: [react, fetch, loading, empty]
---

## Introduction

A data-fetching screen has four distinct states: `loading` while the request is in flight, `error` when it fails, `empty` when it succeeds with zero items, and `ready` when items are present. Our PhonePe balance sample prints `loading`, `error:network`, `empty`, and `ready:1` as four separate outputs. Never treat an empty array as an error—the request succeeded, there is just nothing to show. Because fetching talks to the network after paint, it belongs in `useEffect` (or an event handler for manual refreshes). Keep `loading` distinct from `empty`.

Do not use a single `isLoading` boolean to cover loading, empty, and error states. When `isLoading` is `false`, the UI cannot tell whether the request succeeded with data, succeeded with an empty wallet, or failed—store an explicit `status` string (`loading`, `error`, `empty`, or `ready`) so a PhonePe screen can show a retry button for errors without showing it for an empty wallet.

## 1. Four states

### 1.1 Status

Always inspect `status` before checking `items.length`. When `status` is `"loading"`, ignore the array; when `"error"`, show the error message; only when `"ready"` with `length === 0` is the screen `"empty"`. PhonePe prints `loading`, `error:network`, `empty`, and `ready:1`. Checking `length` first makes an initial empty array look `"empty"` while the request is still loading.

Do not render "no transactions" while `status` is still `"loading"` just because the initial `items` array starts empty. Check `status === "loading"` first, then handle `error`, `empty`, and `ready` in order so a PhonePe history page shows a spinner before deciding between rows, an empty message, or a retry prompt.

This file is a concept model, not the real React or Next runtime. The screen is four different lines: loading, error, empty, and ready. Read the print as a stand-in for the screen, because CI does not start the framework.

```js BalanceView.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function view(state) {
  if (state.status === "loading") return "loading";
  if (state.status === "error") return "error:" + state.message;
  if (!state.items || state.items.length === 0) return "empty";
  return "ready:" + state.items.length;
}
console.log(view({ status: "loading", items: [] }));
console.log(view({ status: "error", message: "network", items: [] }));
console.log(view({ status: "ready", items: [] }));
console.log(view({ status: "ready", items: ["a"] }));
```

**Expected output**

```output
loading
error:network
empty
ready:1
```

### 1.2 Error and empty

Error copy and empty copy serve two different jobs: errors offer a retry action, whereas empty states calmly explain there is nothing yet. A PhonePe wallet with no transactions is `"empty"`, while a failed request is `"error:network"`. Showing a retry button on an empty wallet misleads the user into thinking nothingness is a failure.

Avoid rendering a generic "Something went wrong" for both branches, leaving the user unsure whether to retry or whether their account simply has no activity. Use specific copy—such as "Could not load balance" with a Retry button for errors, and "No transactions yet" without a retry button for empty states.

## 2. A stale request

### 2.1 The latest id

Assign each fetch a monotonically increasing ID, and when a response arrives, ignore it if a newer fetch has already started. Our PhonePe sample prints `stale` for the first request ID and `empty` for the second (which asked for zero items). Network responses do not always arrive in the order they were sent, and the user is only waiting for the latest request.

Never let every incoming response call `setState` unconditionally, or a slow older response will overwrite a newer result. Compare the response's `id` against `latest` before updating state so a PhonePe filter never flashes yesterday's rows on top of a newer empty result.

This file is a concept model, not the real React or Next runtime. An older request's answer is stale, and the newer request can show empty. Read the print as a stand-in for the screen, because CI does not start the framework.

```js StaleFetch.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
let latest = 0;
function start() {
  latest += 1;
  return latest;
}
function apply(id, status, count) {
  if (id !== latest) return "stale";
  if (status === "error") return "error";
  if (count === 0) return "empty";
  return "ready:" + count;
}
const first = start();
const second = start();
console.log(apply(first, "ready", 3));
console.log(apply(second, "ready", 0));
```

**Expected output**

```output
stale
empty
```

### 2.2 Fetch in an effect

Starting a network request during render can fire on every render; instead, start it inside `useEffect` after paint (with cleanup to ignore stale responses) or from a click handler for manual refreshes. A PhonePe balance effect depends on the account ID, sets `loading`, and transitions to `ready` or `error` when the response arrives.

Never call `fetch` directly inside the component body just to include the balance in the returned description. Render must stay pure—render the status you already have in state, and trigger `fetch` inside `useEffect` or an event handler.

## 3. Old data

### 3.1 The first load

On the very first load there is nothing to display yet, so a full loading screen is appropriate; on a subsequent refresh, keep the previous rows visible and show a small busy indicator instead. A PhonePe balance that already displays transactions should not flash a blank screen when the user pulls to refresh.

Do not clear `items` to `[]` every time `loading` becomes `true`, or the list will flicker on every refresh. Keep existing `items` unless this is the initial load, and track a separate `refreshing` flag so PhonePe can display the last balance alongside a subtle spinner.

### 3.2 Retry

A retry starts a new request with a fresh ID, sets `loading` or `refreshing`, and ignores any older in-flight responses. Disable the retry button while that latest request is still loading so repeated taps do not stack up blindly.

Never reuse the old request ID on a retry, or the stale check will treat the retry's response as outdated and discard it. Always call `start()` to increment `latest`, then apply the response only when its ID still matches `latest`.

## 4. How to say it

### 4.1 Four names

Lead with the four UI states—`loading`, `error`, `empty`, and `ready`—before naming any fetching library. PhonePe's four output lines make a crisp example, and you can add a sentence on ignoring stale responses if asked about rapid filter changes.

Avoid jumping straight to a data-fetching library without mentioning `empty`. Even with a helper library caching your requests, your UI still needs to branch cleanly across all four states—including a calm empty-wallet message.

### 4.2 The model

The Node stand-in prints branch labels (`loading`, `error:network`, `empty`, `ready:1`, `stale`) without performing real HTTP calls. `BalanceView.js` and `StaleFetch.js` model the four states and race-condition guard; in a real app, `useEffect` sets those same status values when responses arrive.

Do not present these lesson labels as a real PhonePe API response format. They are simply teaching labels used to illustrate state transitions on a balance screen.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Loading, error, empty, and ready are four different states. | An empty list is not an error.
line: I read status before I read the length. | Do not show empty while loading.
line: An older response is stale if a newer request started. | A slow network can bring old data later.
line: I start fetch in an effect, not during render. | Render should stay pure.
line: On refresh I keep the old rows and show a small busy flag. | A full-screen spinner feels like a jump.
line: Retry starts a new id, and only that id may write the screen. | The old id should be ignored.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Four states.** Status first is the idea to name first. Read status before length. Loading ignores the array. Error shows the message. Ready with length zero is empty. PhonePe prints loading, then error:network, then empty, then ready:1. If you check length first, a loading state with an empty initial array looks empty too soon. The sample is a concept-model of the branch, not a real fetch. CI does not call the network. When you speak, keep status separate from the length.
- **2. A stale request.** One case you can retell is enough to show that you understand A request id. Each fetch takes an id. When the response arrives, ignore it if a newer fetch has started. PhonePe prints stale for the first id and empty for the second, which asked for zero items. The slow response is not more true. The latest request is the one the user is waiting for. This is the same stale idea as an autocomplete. A balance refresh can race too. When you speak, keep an old id separate from the latest id.
- **3. Old data.** Keep previous data is the idea to name first. The first load has nothing to show, so a loading screen is right. A refresh can keep the previous rows and mark busy. A PhonePe balance that already shows rows should not flash a blank page when the user pulls to refresh. If items.length is greater than zero, do not replace the list with a full-screen spinner. An error during refresh can keep the rows and show a small message, or replace them if the data is now untrustworthy. When you speak, keep the first load separate from a refresh.
- **4. How to say it.** One case you can retell is enough to show that you understand The four names. Say loading, error, empty, and ready before you mention libraries. The states are the design. A PhonePe balance answer can use the four printed lines as the example. If you only say useEffect and fetch, you skipped what the user sees. Then add one sentence about a stale response if they ask about fast filters. When you speak, keep the four states separate from the library.
- **5. Edge.** Do not call an empty array an error.

## Practice Questions

1. Why are loading, error, and empty different?

:::answer
**Answer:** Loading means data is arriving, error means failure, empty means success with zero items, and ready means items exist.

1. The first line is loading.
2. error:network is separate.
3. empty and ready:1 are different.

**Edges:** Do not call an empty array an error.
:::

2. What is a stale response?

:::answer
**Answer:** A stale response is the answer from an older request after a newer request has already started.

1. The first id prints stale.
2. The second id prints empty.
3. Only the latest id writes the screen.

**Edges:** A slow network can deliver old data later.
:::

3. Why does fetch live in an effect?

:::answer
**Answer:** Fetch belongs in an effect because it syncs with the outside world, not during render.

1. Render should return a description.
2. The effect should start the request.
3. Cleanup or a latest id can ignore the old request.

**Edges:** A fetch during render can send a request on every render.
:::

4. What should an error message show?

:::answer
**Answer:** An error should offer a retry, and empty should say the data arrived and there was nothing.

1. error:network is the failure.
2. empty is zero items.
3. Show retry only on error.

**Edges:** A generic something-went-wrong line also covers empty, which hides the truth.
:::

5. When is it fine to keep old data while loading?

:::answer
**Answer:** On the first load show loading, and on a refresh keep the old data and show a small busy flag.

1. status loading with empty items is the first load.
2. If items exist, do not hide them.
3. If an error arrives, old data can stay and a message can show.

**Edges:** A full-screen spinner on every refresh feels like a jump.
:::

6. What is the race in a list fetch?

:::answer
**Answer:** The request that started last should win, and the one that started earlier is stale.

1. start increases the id.
2. The older id returns stale.
3. The newer id writes the screen status.

**Edges:** Response time order is not start order.
:::

## Assignment

Write one small file yourself today and run it. Write a view function that prints loading, error:network, empty, and ready:1. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from PhonePe. It is your practice, so do not invent a private number.

## Q&A

:::qa
What are the four states of a fetch screen?
---
The direct answer is this. Loading means data is arriving, error means failure, empty means success with zero items, and ready means items exist. The first line is loading. A small PhonePe scene makes the point concrete. error:network is separate. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not call an empty array an error. It matters because a later review gets stuck on this part. empty and ready:1 are different. If that part is missing, the happy path still sounds fine and the review fails later. When there is no balance row and the request finished, show empty.
:::

:::qa
Why must an older request not write the newer screen?
---
The direct answer is this. A stale response is the answer from an older request after a newer request has already started. The first id prints stale. A small PhonePe scene makes the point concrete. The second id prints empty. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A slow network can deliver old data later. It matters because a later review gets stuck on this part. Only the latest id writes the screen. If that part is missing, the happy path still sounds fine and the review fails later. When the user fetches again, ignore the older answer.
:::

:::qa
What goes wrong if you fetch during render?
---
The direct answer is this. Fetch belongs in an effect because it syncs with the outside world, not during render. Render should return a description. A small PhonePe scene makes the point concrete. The effect should start the request. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A fetch during render can send a request on every render. It matters because a later review gets stuck on this part. Cleanup or a latest id can ignore the old request. If that part is missing, the happy path still sounds fine and the review fails later. When the balance id changes, run the effect again and ignore the old one.
:::

:::qa
Why are a network failure and an empty account not the same?
---
The direct answer is this. An error should offer a retry, and empty should say the data arrived and there was nothing. error:network is the failure. A small PhonePe scene makes the point concrete. empty is zero items. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A generic something-went-wrong line also covers empty, which hides the truth. It matters because a later review gets stuck on this part. Show retry only on error. If that part is missing, the happy path still sounds fine and the review fails later. When the message is network, give a retry button.
:::

:::qa
Why should a refresh spinner not wipe the whole screen?
---
The direct answer is this. On the first load show loading, and on a refresh keep the old data and show a small busy flag. status loading with empty items is the first load. A small PhonePe scene makes the point concrete. If items exist, do not hide them. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A full-screen spinner on every refresh feels like a jump. It matters because a later review gets stuck on this part. If an error arrives, old data can stay and a message can show. If that part is missing, the happy path still sounds fine and the review fails later. When the balance refreshes, keep the old rows.
:::

:::qa
Which of two requests should win?
---
The direct answer is this. The request that started last should win, and the one that started earlier is stale. start increases the id. A small PhonePe scene makes the point concrete. The older id returns stale. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Response time order is not start order. It matters because a later review gets stuck on this part. The newer id writes the screen status. If that part is missing, the happy path still sounds fine and the review fails later. When a second fetch starts, ignore the apply from the first.
:::

