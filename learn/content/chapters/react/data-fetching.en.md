---
title: "Data fetching"
slug: data-fetching
section: react
code: js
description: "A fetch screen has four states: loading, error, empty, and ready. An older request's answer is stale. Fetch lives in an effect."
tags: [react, fetch, loading, empty]
---

## Introduction

Start with the definition, then place it on a real screen. This definition is Four states. A data screen is loading while the request is out, error when it fails, empty when it succeeds with zero items, and ready when items are present. A PhonePe balance sample prints loading, error:network, empty, and ready:1 as four different lines. Do not treat an empty array as an error. The request worked. There was nothing to show. Fetch is an effect, because it talks to the network after paint. An event can start a refresh, and the effect or the handler then sets these states. When you speak, keep loading separate from empty.

In review, hunt for this pattern first. One boolean isLoading covers loading, empty, and error, so the screen cannot tell them apart. False can mean success with data, success with nothing, or a failure you forgot to store. Store a status string: loading, error, empty, or ready. A PhonePe screen that only has isLoading cannot show a retry that is different from an empty wallet. I model loading, error, empty, and ready as different states.

## 1. Four states

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a balance screen that shows loading, error, empty, or ready. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Four states
subtitle: Like PhonePe showing how a balance screen shows each state differently
nodes: Loading | Error | Ready
captions: wait | fail | rows
pill: ok | focus
step: 1. Loading | The request is out. | focus: 0
step: 2. Error | The network failed. | focus: 1
step: 3. Ready | Items mean ready, and zero means empty. | focus: 2
:::

### 1.1 Status

:::steps
title: Status
subtitle: Like PhonePe and Status
nodes: Loading | Error | Ready
captions: wait | fail | rows
pill: ok | focus
step: 1. Loading | The request is out. | focus: 0
step: 2. Error | The network failed. | focus: 1
step: 3. Ready | Items mean ready, and zero means empty. | focus: 2
:::

Status first is the idea to name first. Read status before length. Loading ignores the array. Error shows the message. Ready with length zero is empty. PhonePe prints loading, then error:network, then empty, then ready:1. If you check length first, a loading state with an empty initial array looks empty too soon. The sample is a concept-model of the branch, not a real fetch. CI does not call the network. When you speak, keep status separate from the length.

Retire this slip before it becomes a habit. The UI shows no transactions while status is still loading. The initial items array is empty, and the empty check ran before the status check. If status is loading, return loading. Only then consider error, empty, and ready. A PhonePe history page should spinner first, then either rows, an empty line, or a retry. I branch on status first. Empty is only a finished success with zero items.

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

:::steps
title: Error and empty
subtitle: Like PhonePe and Error and empty
nodes: Fail | None | Rows
captions: retry | calm | list
pill: ok | focus
step: 1. Fail | On error, show retry. | focus: 0
step: 2. None | On empty, show a calm message. | focus: 1
step: 3. Rows | On ready, show the list. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Different copy. Error copy offers a retry. Empty copy says there is nothing yet. Ready copy is the list. A PhonePe wallet with no transactions is empty. A failed request is error:network, which is not the same sentence. Read the two strings aloud. If they match, you collapsed two states. A retry button on an empty wallet teaches the user that nothing is a failure. When you speak, keep retry separate from a calm empty line.

Say the trap out loud so you can hear it. Both branches render the text Something went wrong. The user cannot tell whether to retry or whether the account is simply unused. Write a specific error message and a specific empty message. PhonePe can say Could not load balance, with retry, or No transactions yet, without retry. Error gets a retry. Empty gets a calm explanation. They are not one string.

## 2. A stale request

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a balance screen that shows loading, error, empty, or ready. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: A stale request
subtitle: Like PhonePe showing how an old answer does not write the new screen
nodes: First | Second | Apply
captions: old | new | latest
pill: ok | focus
step: 1. First | The first request is id 1. | focus: 0
step: 2. Second | The second request is id 2. | focus: 1
step: 3. Apply | Only the latest id writes the screen. | focus: 2
:::

### 2.1 The latest id

:::steps
title: The latest id
subtitle: Like PhonePe and The latest id
nodes: First | Second | Apply
captions: old | new | latest
pill: ok | focus
step: 1. First | The first request is id 1. | focus: 0
step: 2. Second | The second request is id 2. | focus: 1
step: 3. Apply | Only the latest id writes the screen. | focus: 2
:::

One case you can retell is enough to show that you understand A request id. Each fetch takes an id. When the response arrives, ignore it if a newer fetch has started. PhonePe prints stale for the first id and empty for the second, which asked for zero items. The slow response is not more true. The latest request is the one the user is waiting for. This is the same stale idea as an autocomplete. A balance refresh can race too. When you speak, keep an old id separate from the latest id.

Write the wrong move down, then replace it. Every response calls setState, so an older payload overwrites a newer one. The network does not return results in the order you sent them. Compare the response id with the latest id before you set state. A PhonePe filter that briefly shows yesterday's rows after a newer empty result lost the race. I ignore a response whose id is not the latest. That answer is stale.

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

:::steps
title: Fetch in an effect
subtitle: Like PhonePe and Fetch in an effect
nodes: Render | Effect | Set
captions: status | start | later
pill: ok | focus
step: 1. Render | Render shows the current status. | focus: 0
step: 2. Effect | The effect starts the request. | focus: 1
step: 3. Set | The response sets status later. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Fetch as an effect. Starting a request during render can fire on every render. An effect starts it after paint and can clean up. A PhonePe balance effect depends on the account id and sets loading, then ready or error. A click can also start a refresh. That handler sets loading and calls the same apply path. Cleanup can ignore the old id, which is the stale check in effect form. When you speak, keep render separate from the effect.

In review, hunt for this pattern first. fetch is called in the component body so the description can include the balance. Render must stay pure. The request is a side effect and will repeat. Render the status you already have. Start fetch in an effect. A PhonePe page that requests on every keystroke in an unrelated field fetched during render. I render the state I have. I start the request in an effect or a click.

## 3. Old data

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a balance screen that shows loading, error, empty, or ready. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Old data
subtitle: Like PhonePe showing why a refresh does not wipe the whole screen
nodes: None | Keep | Busy
captions: spinner | rows | small
pill: ok | focus
step: 1. None | When there are no items, show a spinner. | focus: 0
step: 2. Keep | When items exist, keep them. | focus: 1
step: 3. Busy | A small busy flag shows the refresh. | focus: 2
:::

### 3.1 The first load

:::steps
title: The first load
subtitle: Like PhonePe and The first load
nodes: None | Keep | Busy
captions: spinner | rows | small
pill: ok | focus
step: 1. None | When there are no items, show a spinner. | focus: 0
step: 2. Keep | When items exist, keep them. | focus: 1
step: 3. Busy | A small busy flag shows the refresh. | focus: 2
:::

Keep previous data is the idea to name first. The first load has nothing to show, so a loading screen is right. A refresh can keep the previous rows and mark busy. A PhonePe balance that already shows rows should not flash a blank page when the user pulls to refresh. If items.length is greater than zero, do not replace the list with a full-screen spinner. An error during refresh can keep the rows and show a small message, or replace them if the data is now untrustworthy. When you speak, keep the first load separate from a refresh.

Retire this slip before it becomes a habit. Every loading true clears items, so the list blinks on each refresh. Loading was stored as the only state, and the rows were thrown away to match it. Keep items unless this is the first load. Store a separate refreshing flag. PhonePe can show the last balance with a small spinner instead of an empty page. I clear the list on the first load. On refresh I keep the rows and show a small busy flag.

### 3.2 Retry

:::steps
title: Retry
subtitle: Like PhonePe and Retry
nodes: Fail | Button | Id
captions: show | retry | latest
pill: ok | focus
step: 1. Fail | Show the error message. | focus: 0
step: 2. Button | Retry starts a new fetch. | focus: 1
step: 3. Id | The new id becomes the latest. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Retry. Retry starts a new request and a new id, sets loading or refreshing, and ignores any older response. A PhonePe retry after error:network should not let the failed response land after the new one. The button is an event. The request still uses the stale-id check. Disable the button while the new request is the latest and still loading, so two retries do not pile up blindly. When you speak, keep the button separate from the request id.

Say the trap out loud so you can hear it. Retry reuses the old request id, so its response is treated as stale and ignored. The id did not move, and a previous newer id is still latest. Call start again so latest increases, then apply only that id. A PhonePe retry that does nothing was applying a response the stale check correctly dropped. Retry starts a new id. I apply the response only when that id is still latest.

## 4. How to say it

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. In this lesson, it handles a balance screen that shows loading, error, empty, or ready. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: How to say it
subtitle: Like PhonePe showing how to keep the four states and stale in one answer
nodes: Loading | Error | Empty
captions: wait | retry | zero
pill: ok | focus
step: 1. Loading | Name loading first. | focus: 0
step: 2. Error | Then error and retry. | focus: 1
step: 3. Empty | Then empty and ready. | focus: 2
:::

### 4.1 Four names

:::steps
title: Four names
subtitle: Like PhonePe and Four names
nodes: Loading | Error | Empty
captions: wait | retry | zero
pill: ok | focus
step: 1. Loading | Name loading first. | focus: 0
step: 2. Error | Then error and retry. | focus: 1
step: 3. Empty | Then empty and ready. | focus: 2
:::

One case you can retell is enough to show that you understand The four names. Say loading, error, empty, and ready before you mention libraries. The states are the design. A PhonePe balance answer can use the four printed lines as the example. If you only say useEffect and fetch, you skipped what the user sees. Then add one sentence about a stale response if they ask about fast filters. When you speak, keep the four states separate from the library.

Write the wrong move down, then replace it. The answer jumps to a data library and never names empty. The library does not remove the need to render four states. Name the states, then say a library can store them. PhonePe still needs an empty wallet sentence no matter which fetch helper you pick. I name loading, error, empty, and ready. A helper can store them, but the screen still branches.

### 4.2 The model

:::steps
title: The model
subtitle: Like PhonePe and The model
nodes: No net | Branch | Real
captions: ci | print | effect
pill: ok | focus
step: 1. No net | CI does not call the network. | focus: 0
step: 2. Branch | The print is the branch name. | focus: 1
step: 3. Real | A real app fetches in an effect. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The stand-in. The stand-in prints branch names. It does not perform HTTP. The comment marks it as a concept-model. BalanceView.js and StaleFetch.js are the PhonePe pictures of the four states and the race. Do not add a real URL to the sample. The lesson is the branch, not a live balance. In the app, set the same status strings from the effect when the response arrives. When you speak, keep the print separate from a live request.

In review, hunt for this pattern first. The sample is treated as proof that a company endpoint returned these strings. The strings are lesson labels. They are not a private API. Say the screen could look like this. Do not claim a private metric or payload. PhonePe is only the everyday picture of a balance screen, not a quoted internal design. The prints are lesson labels for loading, error, empty, ready, and stale.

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

