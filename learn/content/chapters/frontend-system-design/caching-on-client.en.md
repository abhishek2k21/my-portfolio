---
title: "Caching on the client"
slug: caching-on-client
section: frontend-system-design
code: js
description: "A memory hit exists while the body has not expired. Stale is the old body. A miss means the key was absent. A draft can stay in local storage. A token and a password do not. The menu key should include the city. A personal cart is not the menu cache."
tags: [cache, memory, local-storage, stale]
---

## Introduction

A client cache is the idea to name first. A client cache keeps a response in the browser so the next read can skip the network until it expires. A Swiggy menu prints hit:idli at time 5, stale at time 10, and miss for a cart that was never stored. A draft can sit in local storage. A token stays in memory. A password is rejected. Stale-while-revalidate shows the old menu and fetches a new one. Do not cache an order post as success. When you speak, keep a hit separate from a miss.

Retire this slip before it becomes a habit. The payment token is written to local storage so the tab can reopen faster. Any script on the origin can read local storage. Keep the token in memory. Keep only a non-secret draft in local storage. Swiggy prints local for a draft, memory for a token, and rejected for a password. I cache the menu. I do not put a token or a password in local storage.

## 1. Memory

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a menu kept in memory for a short time, and a token kept out of local storage. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Memory
subtitle: Like Swiggy showing how a menu goes from hit to stale
nodes: Hit | Stale | Miss
captions: idli | old | cart
pill: ok | focus
step: 1. Hit | Time 5 is hit:idli. | focus: 0
step: 2. Stale | Time 10 is stale. | focus: 1
step: 3. Miss | The cart is a miss. | focus: 2
:::

### 1.1 Three results

:::steps
title: Three results
subtitle: Like Swiggy and Three results
nodes: Hit | Stale | Miss
captions: idli | old | cart
pill: ok | focus
step: 1. Hit | Time 5 is hit:idli. | focus: 0
step: 2. Stale | Time 10 is stale. | focus: 1
step: 3. Miss | The cart is a miss. | focus: 2
:::

Hit, stale, miss is the idea to name first. A hit is a stored body before expires. Stale means the clock passed expires. A miss means the key is absent. Swiggy's menu is idli at time 5 and stale at time 10. now >= expires is stale in this model, so time 10 does not count as a hit. Show stale data only with a refresh, or hide it if a wrong price is worse than a spinner. When you speak, keep a hit separate from stale.

Retire this slip before it becomes a habit. The stale menu is shown as live, so a closed restaurant still looks open. The clock had passed and the UI did not say so. Mark it stale and refresh, or show a clear empty state if the refresh fails. A Swiggy menu should not pretend a closed kitchen is open. A hit is fresh enough. A stale row must refresh or be labeled.

This file is plain Node. At time 5 the menu is a hit, at time 10 it is stale, and the cart is a miss because it was never stored. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js MenuMemory.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
const mem = new Map();
function read(key, now) {
  const row = mem.get(key);
  if (!row) return "miss";
  if (now >= row.expires) return "stale";
  return "hit:" + row.body;
}
mem.set("menu", { body: "idli", expires: 10 });
console.log(read("menu", 5));
console.log(read("menu", 10));
console.log(read("cart", 5));
```

**Expected output**

```output
hit:idli
stale
miss
```

### 1.2 The key

:::steps
title: The key
subtitle: Like Swiggy and The key
nodes: City | User | Wide
captions: part | out | waste
pill: ok | focus
step: 1. City | The city is part of the key. | focus: 0
step: 2. User | A user id is not in the public menu key. | focus: 1
step: 3. Wide | Too many different keys waste the cache. | focus: 2
:::

Give the picture a name before you touch the tools. The name is The cache key. The key includes the facts that change the body, such as the city. It does not include a user id for a public menu. Swiggy in two cities should not share one menu body. If you add every filter, almost every read is a miss. Logout should drop keys that include a user, even if the menu key does not. When you speak, keep the city separate from a user id.

Say the trap out loud so you can hear it. The key is only the word menu, so Delhi's list shows in another city. The body depended on the city and the key ignored it. Put the city in the key. A Swiggy menu for one city is not the menu for another. The key includes what changes the body. A public menu key has no user id.

## 2. Where to keep it

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a menu kept in memory for a short time, and a token kept out of local storage. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Where to keep it
subtitle: Like Swiggy showing why a draft, a token, and a password differ
nodes: Draft | Token | Secret
captions: local | memory | reject
pill: ok | focus
step: 1. Draft | A draft is local. | focus: 0
step: 2. Token | A token is memory. | focus: 1
step: 3. Secret | A password is rejected. | focus: 2
:::

### 2.1 Local or memory

:::steps
title: Local or memory
subtitle: Like Swiggy and Local or memory
nodes: Draft | Token | Secret
captions: local | memory | reject
pill: ok | focus
step: 1. Draft | A draft is local. | focus: 0
step: 2. Token | A token is memory. | focus: 1
step: 3. Secret | A password is rejected. | focus: 2
:::

One case you can retell is enough to show that you understand The store. Local storage survives a reload and any script on the origin can read it. Memory dies with the page and is the place for a token. A password is not stored. Swiggy prints local, memory, and rejected. A draft address is acceptable in local storage. A card number is not. Session storage is still readable by scripts on the page. It is not a secret box. When you speak, keep local storage separate from memory.

Write the wrong move down, then replace it. The card number is saved in local storage so checkout is faster next time. A stored card number is a secret on disk in the browser. Reject it. Let the payment host remember the card if the user asks. Swiggy checkout should not keep a card number in local storage. Drafts can be local. Tokens stay in memory. Passwords and card numbers are rejected.

This file is plain Node. A draft can stay in local storage. A token stays in memory. A password is rejected. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js StorePlace.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function place(kind) {
  if (kind === "draft") return "local";
  if (kind === "token") return "memory";
  if (kind === "menu") return "memory";
  return "rejected";
}
console.log(place("draft"));
console.log(place("token"));
console.log(place("password"));
```

**Expected output**

```output
local
memory
rejected
```

### 2.2 Logout

:::steps
title: Logout
subtitle: Like Swiggy and Logout
nodes: Drop | Keep | Next
captions: user | public | empty
pill: ok | focus
step: 1. Drop | Logout drops personal keys. | focus: 0
step: 2. Keep | A public menu can stay. | focus: 1
step: 3. Next | The next user sees an empty cart. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Logout. Logout removes keys that belong to the user. A public menu can stay. The next person must not see the previous cart. Swiggy can keep a city menu and still clear the cart on logout. Clear memory tokens too, not only local storage. A shared computer is the case that makes this obvious. When you speak, keep the cart separate from the public menu.

In review, hunt for this pattern first. Logout only hides the button and leaves the cart in memory. The next login on that tab can read the old list. Delete personal keys and tokens on logout. A Swiggy cart must be empty for the next person on a shared phone. Logout clears personal cache and tokens. The public menu can remain.

## 3. Showing stale

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a menu kept in memory for a short time, and a token kept out of local storage. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Showing stale
subtitle: Like Swiggy showing when the old menu is safe to show
nodes: Show | Fetch | Fail
captions: old | new | keep
pill: ok | focus
step: 1. Show | The old menu can show immediately. | focus: 0
step: 2. Fetch | A fresh read runs alongside. | focus: 1
step: 3. Fail | On failure the old menu can stay with a label. | focus: 2
:::

### 3.1 Refresh

:::steps
title: Refresh
subtitle: Like Swiggy and Refresh
nodes: Show | Fetch | Fail
captions: old | new | keep
pill: ok | focus
step: 1. Show | The old menu can show immediately. | focus: 0
step: 2. Fetch | A fresh read runs alongside. | focus: 1
step: 3. Fail | On failure the old menu can stay with a label. | focus: 2
:::

Stale while revalidate is the idea to name first. Show the cached body, fetch a new one, and replace or label the result. A failed refresh should not pretend to be new. Swiggy can show the last menu and then swap in today's prices. If a wrong price is harmful, show a spinner instead of stale. Tell the user a refresh is running when the old price might matter. When you speak, keep the old menu separate from a fresh read.

Retire this slip before it becomes a habit. The stale price is shown with no label and the user orders the wrong amount. The UI treated expired data as current. Label it or block the order until the fresh price arrives. A Swiggy checkout should not charge from a stale menu price. I can show stale data for a list. I do not charge from it.

### 3.2 Writes

:::steps
title: Writes
subtitle: Like Swiggy and Writes
nodes: Read | Post | Fake
captions: ok | server | no
pill: ok | focus
step: 1. Read | A menu read can be cached. | focus: 0
step: 2. Post | An order post goes to the server. | focus: 1
step: 3. Fake | A cached post is not success. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Reads and writes. A service worker can replay a cached read. A write such as placing an order must reach the server. A cached post is not an order. Swiggy can show a cached menu offline and still refuse to mark an order as placed. If the network is down, the order stays pending or fails. It does not become success from cache. An old cached shell can mismatch a new API. Plan a version. When you speak, keep a cached read separate from a post.

Say the trap out loud so you can hear it. The offline button says the order is placed because the post was cached. The kitchen never received it. Show pending or failed until the server accepts the post. A Swiggy order is real only after the server says so. I cache reads. I do not treat a cached write as success.

## 4. How to say it

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. In this lesson, it handles a menu kept in memory for a short time, and a token kept out of local storage. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: How to say it
subtitle: Like Swiggy showing how to say the hit, the store, and the write
nodes: Clock | Secret | Write
captions: stale | memory | server
pill: ok | focus
step: 1. Clock | Hit, stale, and miss come from the clock. | focus: 0
step: 2. Secret | A secret does not go into local storage. | focus: 1
step: 3. Write | A write reaches the server. | focus: 2
:::

### 4.1 Three points

:::steps
title: Three points
subtitle: Like Swiggy and Three points
nodes: Clock | Secret | Write
captions: stale | memory | server
pill: ok | focus
step: 1. Clock | Hit, stale, and miss come from the clock. | focus: 0
step: 2. Secret | A secret does not go into local storage. | focus: 1
step: 3. Write | A write reaches the server. | focus: 2
:::

One case you can retell is enough to show that you understand Three points. Say hit versus stale versus miss, say where a secret must not live, and say a write is not a cached success. Swiggy's two files show the clock and the store. Mention the city in the key if the menu changes by city. Do not quote a hit rate. When you speak, keep a read separate from a write.

Write the wrong move down, then replace it. The answer says we cache everything in local storage for speed. Everything includes the token and the order post. Name the menu, the draft, and the things you reject. A Swiggy answer fails if the token is in local storage. I cache public reads. I keep secrets out of local storage. Writes go to the server.

### 4.2 The model

:::steps
title: The model
subtitle: Like Swiggy and The model
nodes: Map | Browser | Comment
captions: clock | real | node
pill: ok | focus
step: 1. Map | The model is a Map and a clock. | focus: 0
step: 2. Browser | Real storage is a different API. | focus: 1
step: 3. Comment | The comment says plain Node. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The model. The files print hit, stale, miss, and where a value may live. They are not the browser storage API. MenuMemory.js and StorePlace.js are the Swiggy lesson. idli is a label, not a live menu. In the app you would use memory, local storage, or a worker with the same rules. When you speak, keep the label separate from a live menu.

In review, hunt for this pattern first. expires 10 is described as Swiggy's real cache setting. It is a small clock so the three prints fit. Say the rule. Do not quote the lesson number as a company fact. Swiggy is the picture of a menu versus a cart. The prints are lesson labels for a client cache, not a live menu.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A hit is fresh. Stale means the clock passed. A miss means no key. | At time 10 the menu is stale.
line: A draft can be local. A token stays in memory. | A password does not go into local storage.
line: The key includes the city when the menu changes by city. | A user id is not part of a public menu key.
line: I can show a stale list and refresh it. I do not charge from it. | A wrong price can be worse than a spinner.
line: Logout clears personal keys. A public menu can stay. | The next user does not see the old cart.
line: A cached read can be offline. A cached post is not an order. | An order is real only when the server says so.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Memory.** Hit, stale, miss is the idea to name first. A hit is a stored body before expires. Stale means the clock passed expires. A miss means the key is absent. Swiggy's menu is idli at time 5 and stale at time 10. now >= expires is stale in this model, so time 10 does not count as a hit. Show stale data only with a refresh, or hide it if a wrong price is worse than a spinner. When you speak, keep a hit separate from stale.
- **2. Where to keep it.** One case you can retell is enough to show that you understand The store. Local storage survives a reload and any script on the origin can read it. Memory dies with the page and is the place for a token. A password is not stored. Swiggy prints local, memory, and rejected. A draft address is acceptable in local storage. A card number is not. Session storage is still readable by scripts on the page. It is not a secret box. When you speak, keep local storage separate from memory.
- **3. Showing stale.** Stale while revalidate is the idea to name first. Show the cached body, fetch a new one, and replace or label the result. A failed refresh should not pretend to be new. Swiggy can show the last menu and then swap in today's prices. If a wrong price is harmful, show a spinner instead of stale. Tell the user a refresh is running when the old price might matter. When you speak, keep the old menu separate from a fresh read.
- **4. How to say it.** One case you can retell is enough to show that you understand Three points. Say hit versus stale versus miss, say where a secret must not live, and say a write is not a cached success. Swiggy's two files show the clock and the store. Mention the city in the key if the menu changes by city. Do not quote a hit rate. When you speak, keep a read separate from a write.

## Practice Questions

1. What are a memory hit, a stale row, and a miss?

:::answer
**Answer:** A hit returns the stored body until it expires. Stale means the time has passed. A miss means the key was never stored.

1. time 5 is hit:idli.
2. time 10 is stale.
3. cart is a miss.

**Edges:** A stale menu can show an old price.
:::

2. Why do a draft and a token use different stores?

:::answer
**Answer:** A draft note can stay in local storage because it is not a secret. A token stays in memory so a script cannot read it after you treat the page as closed.

1. draft is local.
2. token is memory.
3. password is rejected.

**Edges:** Any script on that origin can read local storage.
:::

3. What is stale-while-revalidate?

:::answer
**Answer:** Show the stale body first so the screen is not empty, then run a fresh read and replace it when it arrives.

1. The first paint can use the old menu.
2. The fresh read runs in the background.
3. If the fresh read fails, the old menu can stay.

**Edges:** Tell the user when a refresh is in progress.
:::

4. Why is the cart not the same as the menu cache?

:::answer
**Answer:** A menu can be the same for many people. A cart belongs to one user, so it is not stored under the menu key.

1. menu can be a hit.
2. cart stays a miss when it was not stored.
3. When the user changes, the cart key changes too.

**Edges:** The wrong key can show the previous cart to the next user.
:::

5. What is the idea of a service worker?

:::answer
**Answer:** A service worker can catch requests in the browser and return a response it already kept, so a shell can show without a network.

1. The shell can be cached.
2. An order post does not succeed from the cache.
3. An old shell can cause a version mismatch.

**Edges:** Do not treat a cached post as an order.
:::

6. What goes into a cache key?

:::answer
**Answer:** The key should include whatever changes the body, such as the city. The word menu alone is not enough when the city differs.

1. The same city can share a body.
2. Another city is another key.
3. A user id does not belong on a public menu key.

**Edges:** A very long key makes the cache useless.
:::

## Assignment

Write one small file yourself today and run it. Store a menu with expires 10. Print the labels for time 5, time 10, and a missing cart. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Swiggy. It is your practice, so do not invent a private number.

## Q&A

:::qa
Why does the menu not ask the network the second time?
---
The direct answer is this. A hit returns the stored body until it expires. Stale means the time has passed. A miss means the key was never stored. time 5 is hit:idli. A small Swiggy scene makes the point concrete. time 10 is stale. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A stale menu can show an old price. It matters because a later review gets stuck on this part. cart is a miss. If that part is missing, the happy path still sounds fine and the review fails later. When you show the menu, refresh a stale row.
:::

:::qa
Why not keep a token in local storage?
---
The direct answer is this. A draft note can stay in local storage because it is not a secret. A token stays in memory so a script cannot read it after you treat the page as closed. draft is local. A small Swiggy scene makes the point concrete. token is memory. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Any script on that origin can read local storage. It matters because a later review gets stuck on this part. password is rejected. If that part is missing, the happy path still sounds fine and the review fails later. When the value is a secret, do not put it in local storage.
:::

:::qa
How do you show the old menu and still fetch a new one?
---
The direct answer is this. Show the stale body first so the screen is not empty, then run a fresh read and replace it when it arrives. The first paint can use the old menu. A small Swiggy scene makes the point concrete. The fresh read runs in the background. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Tell the user when a refresh is in progress. It matters because a later review gets stuck on this part. If the fresh read fails, the old menu can stay. If that part is missing, the happy path still sounds fine and the review fails later. When the menu should appear fast and slightly old is acceptable.
:::

:::qa
Why not treat a personal list as the shared menu cache?
---
The direct answer is this. A menu can be the same for many people. A cart belongs to one user, so it is not stored under the menu key. menu can be a hit. A small Swiggy scene makes the point concrete. cart stays a miss when it was not stored. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. The wrong key can show the previous cart to the next user. It matters because a later review gets stuck on this part. When the user changes, the cart key changes too. If that part is missing, the happy path still sounds fine and the review fails later. When the user logs out, drop the personal cache.
:::

:::qa
How can a menu show while offline?
---
The direct answer is this. A service worker can catch requests in the browser and return a response it already kept, so a shell can show without a network. The shell can be cached. A small Swiggy scene makes the point concrete. An order post does not succeed from the cache. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not treat a cached post as an order. It matters because a later review gets stuck on this part. An old shell can cause a version mismatch. If that part is missing, the happy path still sounds fine and the review fails later. When the action is only a read, a cache is fine. A write goes to the server.
:::

:::qa
Why is the old menu wrong when the city changes?
---
The direct answer is this. The key should include whatever changes the body, such as the city. The word menu alone is not enough when the city differs. The same city can share a body. A small Swiggy scene makes the point concrete. Another city is another key. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A very long key makes the cache useless. It matters because a later review gets stuck on this part. A user id does not belong on a public menu key. If that part is missing, the happy path still sounds fine and the review fails later. When something changes the body, put it in the key.
:::

