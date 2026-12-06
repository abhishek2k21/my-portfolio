---
title: Autocomplete
slug: autocomplete-ui
section: frontend-system-design
code: js
description: "Autocomplete sends a trimmed query and shows the hits for the latest id. An older response is stale. Spaces alone are empty-query. Empty hits are empty. Null is an error. Arrow keys move the active item and escape closes the list."
tags: [autocomplete, debounce, stale, keyboard]
---

## Introduction

Autocomplete is the idea to name first. Autocomplete shows a short list of hits for what the user has typed, and it must ignore a response for an older query. Google Maps prints stale for the first id, ok:Delhi for the latest query, and empty-query for spaces. Client state is the query, the hits, the active index, a status, and the latest id. Enter commits. Escape closes. Empty query sends nothing. Empty hits mean the search found nothing. Null hits are an error, not an empty list. When you speak, keep the latest query separate from a stale response.

Retire this slip before it becomes a habit. The response for del arrives after the user has typed Delhi and replaces the list. The client painted a stale id. Keep the latest id. Drop every older payload, including an error. Google Maps should show Delhi's hits, not the late hits for del. I render only the latest query. An older response is stale.

## 1. Requirements

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps https://maps.google.com/ do jagah ke beech route dikhata hai. Is chapter ke numbers lesson values hain, Google Maps ka private data nahi.
en: Google Maps at https://maps.google.com/ shows a route between two places you type. In this lesson, it handles the latest hits for a place query, and an older city ignored. The numbers in this chapter are lesson values, not private data from Google Maps.
:::

:::steps
title: Requirements
subtitle: Like Google Maps showing which cases a suggest box needs
nodes: Type | Late | Keys
captions: query | stale | move
pill: ok | focus
step: 1. Type | Only a trimmed query goes out. | focus: 0
step: 2. Late | An older response is stale. | focus: 1
step: 3. Keys | Arrows and escape run the list. | focus: 2
:::

### 1.1 Cases

:::steps
title: Cases
subtitle: Like Google Maps and Cases
nodes: Type | Late | Keys
captions: query | stale | move
pill: ok | focus
step: 1. Type | Only a trimmed query goes out. | focus: 0
step: 2. Late | An older response is stale. | focus: 1
step: 3. Keys | Arrows and escape run the list. | focus: 2
:::

The requirements is the idea to name first. Cover typing, debounce, stale responses, empty query, empty hits, error, and keyboard. Do not fire on every key without a pause. Google Maps place search is the picture: a few letters, then a short list. Say the cases before you name a component library. A highlight is not a commit. Enter commits the active hit. When you speak, keep a highlight separate from a commit.

Retire this slip before it becomes a habit. The design only shows a happy list under the input. Fast typing, no results, and a failed network are the screens people hit. Name stale, empty-query, empty, and error as separate results. A Google Maps box should not look broken when a place is missing. I cover stale, empty, and error, not only the happy list.

### 1.2 Debounce

:::steps
title: Debounce
subtitle: Like Google Maps and Debounce
nodes: Pause | New | Skip
captions: wait | id | blank
pill: ok | focus
step: 1. Pause | The request goes after a short pause. | focus: 0
step: 2. New | A new query takes a new id. | focus: 1
step: 3. Skip | An empty query sends no request. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Debounce. Debounce waits a short pause after typing before it sends. Each send gets a new id. An empty query never sends. Google Maps should not call the server on every letter of Delhi. The pause is a lesson choice. Do not quote it as a company setting. If the user hits Enter during the pause, you may send immediately. When you speak, keep a pause separate from every key.

Say the trap out loud so you can hear it. Every keystroke sends, and the slowest response paints last. There was no pause and no latest id. Debounce, then keep the latest id. A Google Maps list should follow the last letters, not the slowest request. I debounce the query and I keep the latest id.

## 2. API and state

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps https://maps.google.com/ do jagah ke beech route dikhata hai. Is chapter ke numbers lesson values hain, Google Maps ka private data nahi.
en: Google Maps at https://maps.google.com/ shows a route between two places you type. In this lesson, it handles the latest hits for a place query, and an older city ignored. The numbers in this chapter are lesson values, not private data from Google Maps.
:::

:::steps
title: API and state
subtitle: Like Google Maps showing how the query, the hits, and the id stay together
nodes: Old | Hit | Blank
captions: stale | Delhi | query
pill: ok | focus
step: 1. Old | The first id is stale. | focus: 0
step: 2. Hit | The latest id is ok:Delhi. | focus: 1
step: 3. Blank | Spaces are empty-query. | focus: 2
:::

### 2.1 The response

:::steps
title: The response
subtitle: Like Google Maps and The response
nodes: Old | Hit | Blank
captions: stale | Delhi | query
pill: ok | focus
step: 1. Old | The first id is stale. | focus: 0
step: 2. Hit | The latest id is ok:Delhi. | focus: 1
step: 3. Blank | Spaces are empty-query. | focus: 2
:::

One case you can retell is enough to show that you understand The response. A hit list returns ok with the first label. An empty list is empty. Null is an error. A blank query never becomes a search. Google Maps prints stale, ok:Delhi, and empty-query. Do not treat an empty list as a network error. Keep the server order. The first hit is the server's first hit. When you speak, keep empty hits separate from an error.

Write the wrong move down, then replace it. No matches shows a red error, so the user thinks the network died. Empty and error were the same screen. Show a quiet empty line for no matches, and a retry for a real error. Google Maps should say nothing matched, not that the search crashed. Empty hits are not an error. Null hits are an error.

This file is plain Node. An older query is stale. The latest query's first hit is ok. Spaces alone are empty-query. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js PlaceSearch.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
let latest = 0;
function begin() { latest += 1; return latest; }
function search(id, q, hits) {
  if (id !== latest) return "stale";
  const query = String(q).trim();
  if (!query) return "empty-query";
  if (hits === null) return "error";
  if (!hits.length) return "empty";
  return "ok:" + hits[0];
}
const first = begin();
const second = begin();
console.log(search(first, "del", ["Delhi"]));
console.log(search(second, "del", ["Delhi"]));
console.log(search(second, "  ", ["Delhi"]));
```

**Expected output**

```output
stale
ok:Delhi
empty-query
```

### 2.2 The fields

:::steps
title: The fields
subtitle: Like Google Maps and The fields
nodes: Query | Hits | Index
captions: text | list | keys
pill: ok | focus
step: 1. Query | The query is the input text. | focus: 0
step: 2. Hits | Hits are the latest response. | focus: 1
step: 3. Index | The active index belongs to the keyboard. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Five fields. Keep query, hits, active index, status, and latest id. The input changes the query. Enter writes the active hit back into the query. Google Maps can highlight Delhi and commit it only on Enter. Reset the active index to 0 when a new hit list arrives. A status of error does not clear the query the user typed. When you speak, keep the query separate from the active hit.

In review, hunt for this pattern first. Moving the highlight rewrites the input on every arrow, so the user cannot see what they typed. Highlight and commit were the same write. Change the index on arrows. Write the input on Enter. A Google Maps arrow should not erase the letters already typed. Arrows move the highlight. Enter commits it.

## 3. Keyboard

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps https://maps.google.com/ do jagah ke beech route dikhata hai. Is chapter ke numbers lesson values hain, Google Maps ka private data nahi.
en: Google Maps at https://maps.google.com/ shows a route between two places you type. In this lesson, it handles the latest hits for a place query, and an older city ignored. The numbers in this chapter are lesson values, not private data from Google Maps.
:::

:::steps
title: Keyboard
subtitle: Like Google Maps showing how arrows move the list apart from the input
nodes: Down | Up | Esc
captions: next | stop | close
pill: ok | focus
step: 1. Down | Down is active:1. | focus: 0
step: 2. Up | Up stops at active:0. | focus: 1
step: 3. Esc | Escape is closed. | focus: 2
:::

### 3.1 Keys

:::steps
title: Keys
subtitle: Like Google Maps and Keys
nodes: Down | Up | Esc
captions: next | stop | close
pill: ok | focus
step: 1. Down | Down is active:1. | focus: 0
step: 2. Up | Up stops at active:0. | focus: 1
step: 3. Esc | Escape is closed. | focus: 2
:::

The keys is the idea to name first. Down moves forward and stops at the last item. Up stops at zero. Escape closes the list and leaves the query as typed. Google Maps prints active:1, active:0, and closed. An empty list returns empty for any arrow. Enter on a closed list can submit the raw query. Enter on an open list commits the active hit. When you speak, keep escape separate from enter.

Retire this slip before it becomes a habit. Escape clears the whole input, so the user loses the place name. Close and clear were the same action. Escape closes the list. A separate clear control empties the query. Google Maps escape should hide suggestions and keep the typed text. Escape closes the list. It does not delete the query.

This file is plain Node. Down moves to the next item. Up does not go above zero. Escape closes the list. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js SuggestKeys.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function move(index, key, len) {
  if (!len) return "empty";
  if (key === "down") return "active:" + Math.min(index + 1, len - 1);
  if (key === "up") return "active:" + Math.max(index - 1, 0);
  if (key === "esc") return "closed";
  return "active:" + index;
}
console.log(move(0, "down", 3));
console.log(move(0, "up", 3));
console.log(move(1, "esc", 3));
```

**Expected output**

```output
active:1
active:0
closed
```

### 3.2 Announce

:::steps
title: Announce
subtitle: Like Google Maps and Announce
nodes: Count | Active | Busy
captions: say | name | wait
pill: ok | focus
step: 1. Count | The count can be announced when the list opens. | focus: 0
step: 2. Active | The active item's name can be announced. | focus: 1
step: 3. Busy | Do not call loading a result. | focus: 2
:::

Give the picture a name before you touch the tools. The name is A status. Tell assistive tech how many hits arrived and which one is active. Loading is not a result. Google Maps can announce three places, then the active name as arrows move. The listbox role and the active option belong together. A plain div list is not enough. Do not steal arrow keys from the input until the list is open. When you speak, keep the count separate from loading.

Say the trap out loud so you can hear it. The list is a div of clicks, so arrows do nothing and there is no name. The control was not a list the keyboard could use. Use a list with names, an active index, and escape to close. A Google Maps suggestion should be reachable without a pointer. The list has names and a keyboard path. Loading is not a hit.

## 4. Edges

:::company
name: Google Maps
url: https://maps.google.com
hi: Google Maps https://maps.google.com/ do jagah ke beech route dikhata hai. Is chapter ke numbers lesson values hain, Google Maps ka private data nahi.
en: Google Maps at https://maps.google.com/ shows a route between two places you type. In this lesson, it handles the latest hits for a place query, and an older city ignored. The numbers in this chapter are lesson values, not private data from Google Maps.
:::

:::steps
title: Edges
subtitle: Like Google Maps showing how stale, empty, and error differ in suggest
nodes: Id | Drop | Keep
captions: new | old | type
pill: ok | focus
step: 1. Id | Each send is a new id. | focus: 0
step: 2. Drop | The older id is dropped. | focus: 1
step: 3. Keep | An error does not erase the query. | focus: 2
:::

### 4.1 Stale

:::steps
title: Stale
subtitle: Like Google Maps and Stale
nodes: Id | Drop | Keep
captions: new | old | type
pill: ok | focus
step: 1. Id | Each send is a new id. | focus: 0
step: 2. Drop | The older id is dropped. | focus: 1
step: 3. Keep | An error does not erase the query. | focus: 2
:::

One case you can retell is enough to show that you understand Stale hits. Only the latest id may replace hits. An older error must not clear a newer list, and a newer error must not delete the typed query. Google Maps drops del once Delhi's request is latest. Compare ids, not which response happened to arrive last. If the user clears the box, cancel the meaning of older ids by moving latest forward and showing empty-query. When you speak, keep the latest id separate from arrival order.

Write the wrong move down, then replace it. The last packet to arrive wins, so a slow del overwrites Delhi. Arrival order is not query order. Store the id with the request and ignore mismatches. Google Maps must not show del's cities after the user finished Delhi. I match the response to the latest id. Arrival time does not decide.

### 4.2 Empty and error

:::steps
title: Empty and error
subtitle: Like Google Maps and Empty and error
nodes: Blank | Zero | Fail
captions: close | quiet | retry
pill: ok | focus
step: 1. Blank | An empty query closes the list. | focus: 0
step: 2. Zero | Zero hits are a quiet empty. | focus: 1
step: 3. Fail | An error offers retry. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Three empties. Empty query means do not search. Empty hits mean nothing matched. Error means the request failed and retry is fair. Google Maps closes on spaces, says nothing matched for an empty list, and retries on null. Do not leave a spinner up after empty or error. Retry uses a new id and the same trimmed query. When you speak, keep empty-query separate from empty hits.

In review, hunt for this pattern first. A failed request shows no matches, so the user picks a different spelling for no reason. Error was dressed as empty. Show retry for error and a quiet line for no matches. Google Maps should not blame the spelling when the network failed. Empty query, no matches, and error are three different screens.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Autocomplete must handle stale, empty query, empty hits, and error. | The happy list alone is not the requirement.
line: I debounce, then I send the trimmed query with a new id. | A request should not go on every letter.
line: Only the latest id may replace the hits. | A slow packet does not overwrite Delhi.
line: Empty hits are not an error. Null hits are an error. | No matches does not get a retry.
line: Arrows move the highlight. Enter commits. Escape closes. | Escape does not delete the query.
line: I announce the count and the active name. | Loading is not called a result.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Requirements.** The requirements is the idea to name first. Cover typing, debounce, stale responses, empty query, empty hits, error, and keyboard. Do not fire on every key without a pause. Google Maps place search is the picture: a few letters, then a short list. Say the cases before you name a component library. A highlight is not a commit. Enter commits the active hit. When you speak, keep a highlight separate from a commit.
- **2. API and state.** One case you can retell is enough to show that you understand The response. A hit list returns ok with the first label. An empty list is empty. Null is an error. A blank query never becomes a search. Google Maps prints stale, ok:Delhi, and empty-query. Do not treat an empty list as a network error. Keep the server order. The first hit is the server's first hit. When you speak, keep empty hits separate from an error.
- **3. Keyboard.** The keys is the idea to name first. Down moves forward and stops at the last item. Up stops at zero. Escape closes the list and leaves the query as typed. Google Maps prints active:1, active:0, and closed. An empty list returns empty for any arrow. Enter on a closed list can submit the raw query. Enter on an open list commits the active hit. When you speak, keep escape separate from enter.
- **4. Edges.** One case you can retell is enough to show that you understand Stale hits. Only the latest id may replace hits. An older error must not clear a newer list, and a newer error must not delete the typed query. Google Maps drops del once Delhi's request is latest. Compare ids, not which response happened to arrive last. If the user clears the box, cancel the meaning of older ids by moving latest forward and showing empty-query. When you speak, keep the latest id separate from arrival order.

## Practice Questions

1. What requirements does autocomplete need?

:::answer
**Answer:** The box must cover typing, a stale response, an empty query, empty hits, an error, and the keyboard. It should not send a request on every keystroke.

1. An empty query after trim is not a search.
2. Only the latest id changes the list.
3. Arrow keys move inside the list.

**Edges:** Very fast typing can show an older city.
:::

2. What is the API shape?

:::answer
**Answer:** The request sends the trimmed query. The response is a list of hits or an error. The first hit shows only when the list is not empty.

1. ok:Delhi is the first hit.
2. An empty list is empty.
3. Null hits are an error.

**Edges:** Do not sort the server rank again on the client without a reason.
:::

3. What is in client state?

:::answer
**Answer:** The client keeps the query, the hits, the active index, a status, and the latest id. The input text is not the selection until the user chooses.

1. The query on screen is the input.
2. The active index belongs to the keyboard.
3. Choose writes the hit into the input.

**Edges:** The highlight and the committed value are different.
:::

4. What does a stale suggest do?

:::answer
**Answer:** An id that is not latest is stale. An older city is not written over the newer query.

1. The first id is stale.
2. The second id is ok:Delhi.
3. A stale error does not clear the list.

**Edges:** A slow network is where this bug shows up.
:::

5. What is the difference between an empty query and empty hits?

:::answer
**Answer:** A query that is empty after trim is empty-query and no request goes out. Empty hits mean the search ran and found nothing.

1. Spaces are empty-query.
2. Empty hits are empty.
3. Error is a different screen.

**Edges:** Do not write empty as an error.
:::

6. How does the keyboard move the list?

:::answer
**Answer:** Down is the next item, up stops at zero, and escape closes the list. Enter commits the active hit.

1. active:1 is down.
2. active:0 is the limit of up.
3. closed is escape.

**Edges:** Arrows stay empty when the list is empty.
:::

## Assignment

Write one small file yourself today and run it. Overlap two queries. The older one should be stale, the newer one ok:Delhi, and spaces should be empty-query. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Google Maps. It is your practice, so do not invent a private number.

## Q&A

:::qa
Which cases should a suggest box cover first?
---
The direct answer is this. The box must cover typing, a stale response, an empty query, empty hits, an error, and the keyboard. It should not send a request on every keystroke. An empty query after trim is not a search. A small Google Maps scene makes the point concrete. Only the latest id changes the list. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Very fast typing can show an older city. It matters because a later review gets stuck on this part. Arrow keys move inside the list. If that part is missing, the happy path still sounds fine and the review fails later. When there are suggestions, keep a debounce and a request id.
:::

:::qa
What arrives in a suggest response?
---
The direct answer is this. The request sends the trimmed query. The response is a list of hits or an error. The first hit shows only when the list is not empty. ok:Delhi is the first hit. A small Google Maps scene makes the point concrete. An empty list is empty. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not sort the server rank again on the client without a reason. It matters because a later review gets stuck on this part. Null hits are an error. If that part is missing, the happy path still sounds fine and the review fails later. When you send a query, trim it and keep the latest id.
:::

:::qa
Why do the input and the list stay apart?
---
The direct answer is this. The client keeps the query, the hits, the active index, a status, and the latest id. The input text is not the selection until the user chooses. The query on screen is the input. A small Google Maps scene makes the point concrete. The active index belongs to the keyboard. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. The highlight and the committed value are different. It matters because a later review gets stuck on this part. Choose writes the hit into the input. If that part is missing, the happy path still sounds fine and the review fails later. Commit the value only when the user presses Enter.
:::

:::qa
Why should the response for del not show after Delhi?
---
The direct answer is this. An id that is not latest is stale. An older city is not written over the newer query. The first id is stale. A small Google Maps scene makes the point concrete. The second id is ok:Delhi. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A slow network is where this bug shows up. It matters because a later review gets stuck on this part. A stale error does not clear the list. If that part is missing, the happy path still sounds fine and the review fails later. When the query changes, keep a new id.
:::

:::qa
Why does the list close when the user types only spaces?
---
The direct answer is this. A query that is empty after trim is empty-query and no request goes out. Empty hits mean the search ran and found nothing. Spaces are empty-query. A small Google Maps scene makes the point concrete. Empty hits are empty. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not write empty as an error. It matters because a later review gets stuck on this part. Error is a different screen. If that part is missing, the happy path still sounds fine and the review fails later. When the query is empty, close the list.
:::

:::qa
Why are the arrow keys separate from the input cursor?
---
The direct answer is this. Down is the next item, up stops at zero, and escape closes the list. Enter commits the active hit. active:1 is down. A small Google Maps scene makes the point concrete. active:0 is the limit of up. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Arrows stay empty when the list is empty. It matters because a later review gets stuck on this part. closed is escape. If that part is missing, the happy path still sounds fine and the review fails later. When the list is open, keep the arrows on it.
:::

