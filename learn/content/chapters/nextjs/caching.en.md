---
title: Caching
slug: caching
section: nextjs
code: js
description: "A public catalogue can be cached until the ttl ends. A cart and a token are not cached. revalidate stops an old price from lasting forever. The router cache makes back feel fast."
tags: [nextjs, cache, revalidate, static]
---

## Introduction

A cache is the idea to name first. A cache stores a result for a time so the next request can reuse it instead of reading the source again. A Flipkart catalogue prints miss:menu-v1, then hit:menu-v1 while the ttl holds, then miss:menu-v2 after it expires. A hit can be slightly old. That is the trade for speed. Do not cache a cart or a token. revalidate is how long you accept that old copy. This file is a concept-model of the clock, not Next's full cache. When you speak, keep a hit separate from a miss.

Retire this slip before it becomes a habit. The cart HTML is cached like the catalogue and shown to the next shopper. A shared cache does not know the cart belongs to one person unless you refuse to store it. Cache the public catalogue. Mark the cart as cache:no. Flipkart prints cache:yes for the catalogue and cache:no for the cart. I cache public pages. I do not cache a cart, a balance, or a token.

## 1. Hit and miss

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles a public menu cached for a short time, and a cart that is not. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Hit and miss
subtitle: Like Flipkart showing how the menu comes from the store the second time
nodes: Miss | Hit | Expire
captions: v1 | same | v2
pill: ok | focus
step: 1. Miss | The first call runs the loader. | focus: 0
step: 2. Hit | Time 5 returns the old body. | focus: 1
step: 3. Expire | Time 11 loads a new body. | focus: 2
:::

### 1.1 TTL

:::steps
title: TTL
subtitle: Like Flipkart and TTL
nodes: Miss | Hit | Expire
captions: v1 | same | v2
pill: ok | focus
step: 1. Miss | The first call runs the loader. | focus: 0
step: 2. Hit | Time 5 returns the old body. | focus: 1
step: 3. Expire | Time 11 loads a new body. | focus: 2
:::

Time to live is the idea to name first. TTL is how long the stored body stays valid. Inside that window the call is a hit. After it, the call is a miss and runs the loader. Flipkart's menu is menu-v1 at time 0 and 5, and menu-v2 at time 11. expires is now plus ttl. A later now that is greater or equal should miss. The sample uses a Map. A real host may use a CDN or the framework cache. The clock idea is the same. When you speak, keep a hit separate from a miss.

Retire this slip before it becomes a habit. The ttl is a year, so a price change stays wrong for months. A long window favours speed and hides updates. Pick a short revalidate for prices, or invalidate the tag when the price is saved. A Flipkart sale price should not wait a year to appear. A hit is fast and can be slightly old. I choose the ttl on purpose.

This file is a concept model, not the real React or Next runtime. The first call is a miss, time 5 is a hit, and after the ttl there is a new miss. Read the print as a stand-in for the screen, because CI does not start the framework.

```js MenuCache.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
const store = new Map();
function fetchCached(key, loader, now, ttl) {
  const hit = store.get(key);
  if (hit && now < hit.expires) return "hit:" + hit.body;
  const body = loader();
  store.set(key, { body: body, expires: now + ttl });
  return "miss:" + body;
}
const load = () => "menu-v1";
console.log(fetchCached("menu", load, 0, 10));
console.log(fetchCached("menu", load, 5, 10));
console.log(fetchCached("menu", () => "menu-v2", 11, 10));
```

**Expected output**

```output
miss:menu-v1
hit:menu-v1
miss:menu-v2
```

### 1.2 revalidate

:::steps
title: revalidate
subtitle: Like Flipkart and revalidate
nodes: Window | Fresh | Zero
captions: ttl | after | always
pill: ok | focus
step: 1. Window | revalidate is the length of the window. | focus: 0
step: 2. Fresh | After the window there is a fresh read. | focus: 1
step: 3. Zero | Zero can keep every request fresh. | focus: 2
:::

Give the picture a name before you touch the tools. The name is revalidate. revalidate is the number of seconds you will serve the cached copy before asking for a new one. Flipkart can revalidate the catalogue every few minutes and revalidate a price page sooner. revalidate 0 means you do not want a long-lived shared copy. This is not the same as the browser's back-button cache. That is the router cache. When you speak, keep revalidate separate from the router cache.

Say the trap out loud so you can hear it. Every page sets revalidate to a huge number because it made the demo fast. The demo hid the cost: stale prices and stale stock. Set revalidate per page from how fast that data changes. A Flipkart stock count should refresh sooner than a help article. revalidate matches how fast the data changes. One giant number is not a default.

## 2. What not to cache

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles a public menu cached for a short time, and a cart that is not. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: What not to cache
subtitle: Like Flipkart showing how the cart stays apart from the catalogue
nodes: Public | Cart | Token
captions: yes | no | reject
pill: ok | focus
step: 1. Public | The catalogue is cache:yes. | focus: 0
step: 2. Cart | The cart is cache:no. | focus: 1
step: 3. Token | A token is rejected. | focus: 2
:::

### 2.1 Private data

:::steps
title: Private data
subtitle: Like Flipkart and Private data
nodes: Public | Cart | Token
captions: yes | no | reject
pill: ok | focus
step: 1. Public | The catalogue is cache:yes. | focus: 0
step: 2. Cart | The cart is cache:no. | focus: 1
step: 3. Token | A token is rejected. | focus: 2
:::

One case you can retell is enough to show that you understand Public only. Cache a response that is the same for many people. Do not cache a cart, a balance, or a token. Flipkart prints cache:yes, cache:no, and rejected. If the HTML contains a person's name, it is probably not a shared cache entry. Cookies and authorisation headers usually make a page dynamic. When you speak, keep public separate from private.

Write the wrong move down, then replace it. The cart page is cached because it was fast in a test with one user. The next user can receive the first user's items. Force the cart to be dynamic and uncached. A Flipkart cart must never be a shared HTML file. I cache the catalogue. I do not cache the cart.

This file is a concept model, not the real React or Next runtime. A catalogue can be cached. A cart and a token cannot. Read the print as a stand-in for the screen, because CI does not start the framework.

```js CacheKind.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function cacheable(kind) {
  if (kind === "catalogue") return "cache:yes";
  if (kind === "cart") return "cache:no";
  return "rejected";
}
console.log(cacheable("catalogue"));
console.log(cacheable("cart"));
console.log(cacheable("token"));
```

**Expected output**

```output
cache:yes
cache:no
rejected
```

### 2.2 A tag

:::steps
title: A tag
subtitle: Like Flipkart and A tag
nodes: Group | Save | Next
captions: menu | price | miss
pill: ok | focus
step: 1. Group | A tag groups menu pages. | focus: 0
step: 2. Save | Saving a price expires that tag. | focus: 1
step: 3. Next | The next request is a miss. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is A cache tag. A tag names a group of cached entries. Revalidating the tag drops them so the next read is fresh. Flipkart can tag the catalogue as menu and revalidate menu when a price is saved. Use a narrow tag. A tag named all will clear the whole site. The ttl still exists. The tag is an early end to that window. When you speak, keep the tag separate from the ttl.

In review, hunt for this pattern first. Every product shares one tag, so one price edit rebuilds the entire catalogue at once. The group was too wide. Tag a section, such as shoes, or one product id. A Flipkart shoe price should not force every book page to miss. I revalidate a narrow tag when that data changes.

## 3. The router cache

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles a public menu cached for a short time, and a cart that is not. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: The router cache
subtitle: Like Flipkart showing how the back button is a different cache from the server
nodes: Visit | Back | Refresh
captions: store | fast | server
pill: ok | focus
step: 1. Visit | A visit can keep a payload in the browser. | focus: 0
step: 2. Back | Back can show immediately. | focus: 1
step: 3. Refresh | A refresh can fetch anew from the server. | focus: 2
:::

### 3.1 In the browser

:::steps
title: In the browser
subtitle: Like Flipkart and In the browser
nodes: Visit | Back | Refresh
captions: store | fast | server
pill: ok | focus
step: 1. Visit | A visit can keep a payload in the browser. | focus: 0
step: 2. Back | Back can show immediately. | focus: 1
step: 3. Refresh | A refresh can fetch anew from the server. | focus: 2
:::

Router cache is the idea to name first. The router cache keeps a recent page in the browser so back and forward can feel instant. It is not the server CDN cache. A Flipkart shopper who opens a product and presses back can see the list from the router cache. A full refresh should still be allowed to hit the server. Do not rely on the router cache for a cart total. It can be stale in the tab. When you speak, keep the router cache separate from the server cache.

Retire this slip before it becomes a habit. A private order page stays in the router cache and the next person on the shared computer sees it. The payload was personal and the cache lived in the browser. Keep private pages out of a long router cache, and still avoid shared server cache. A Flipkart order confirmation should not linger as a back-button surprise. The router cache is in the browser. I do not leave private pages there for long.

### 3.2 Static or dynamic

:::steps
title: Static or dynamic
subtitle: Like Flipkart and Static or dynamic
nodes: Same | User | Cookie
captions: html | request | dynamic
pill: ok | focus
step: 1. Same | Static HTML is the same for many people. | focus: 0
step: 2. User | Dynamic HTML is built per request for that user. | focus: 1
step: 3. Cookie | Reading a cookie can make the page dynamic. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Static or dynamic. A static page is one HTML for many users. A dynamic page is built for the request, often because it reads cookies or a cart. Flipkart's catalogue can be static. The cart page is dynamic. If you read cookies in a layout, you may force many pages to be dynamic. Put cookie reads in the pages that need them, not in the root layout by habit. When you speak, keep static separate from dynamic.

Say the trap out loud so you can hear it. The root layout reads the session cookie, so the whole shop becomes dynamic. Every page under that layout now depends on the user. Read the session only on pages that show private data. A Flipkart help article should stay static even if the cart is dynamic. I keep public pages static. I read cookies only where the page is personal.

## 4. How to say it

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles a public menu cached for a short time, and a cart that is not. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: How to say it
subtitle: Like Flipkart showing how to say hit, miss, and private data
nodes: Hit | Private | Tag
captions: fast | no | fresh
pill: ok | focus
step: 1. Hit | A hit is fast and can be slightly old. | focus: 0
step: 2. Private | The cart is not cached. | focus: 1
step: 3. Tag | A tag can make it fresh early. | focus: 2
:::

### 4.1 Three points

:::steps
title: Three points
subtitle: Like Flipkart and Three points
nodes: Hit | Private | Tag
captions: fast | no | fresh
pill: ok | focus
step: 1. Hit | A hit is fast and can be slightly old. | focus: 0
step: 2. Private | The cart is not cached. | focus: 1
step: 3. Tag | A tag can make it fresh early. | focus: 2
:::

One case you can retell is enough to show that you understand Three points. Say hit versus miss, say what you refuse to cache, and say how you revalidate. Flipkart's two files cover the clock and the yes or no. Do not quote a company hit rate. You do not have one. Mention the router cache only as the browser back button, separate from the server. When you speak, keep the server cache separate from the router cache.

Write the wrong move down, then replace it. The answer says we cache everything for speed. Everything includes the cart and the token. Name the public catalogue and the private cart. A Flipkart interview fails if the cart is cached to look fast. I cache public data for a chosen time. I do not cache private data.

### 4.2 The model

:::steps
title: The model
subtitle: Like Flipkart and The model
nodes: Map | Next | Comment
captions: clock | more | model
pill: ok | focus
step: 1. Map | The model is a Map and a clock. | focus: 0
step: 2. Next | The real Next cache is larger than this. | focus: 1
step: 3. Comment | The comment says concept-model. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The stand-in. The stand-in shows hit, miss, and what must not be stored. It is not the framework's full cache. MenuCache.js and CacheKind.js are the Flipkart lesson. menu-v1 is a label, not a live catalogue. In the app, set revalidate or a tag on the public fetch and keep the cart dynamic. When you speak, keep the model separate from the framework cache.

In review, hunt for this pattern first. The ttl of 10 is described as Flipkart's real setting. It is a small number so the three prints fit in one example. Say the window is a choice. Do not quote a company number. Flipkart is the picture of a catalogue versus a cart. The numbers in the sample are lesson clocks, not a company's cache settings.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A hit reuses the stored body until the ttl ends. | After that a miss loads a new body.
line: I cache the public catalogue. I do not cache the cart. | A token does not go into the cache.
line: revalidate is how long the old copy is acceptable. | The window should be short for a price.
line: A tag can end the window early when the data is saved. | A very wide tag can drop the whole site.
line: The router cache is the browser back button, not the server CDN. | A private page should not stay there for long.
line: A static page is the same HTML for many people. | Reading a cookie can make the page dynamic.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Hit and miss.** Time to live is the idea to name first. TTL is how long the stored body stays valid. Inside that window the call is a hit. After it, the call is a miss and runs the loader. Flipkart's menu is menu-v1 at time 0 and 5, and menu-v2 at time 11. expires is now plus ttl. A later now that is greater or equal should miss. The sample uses a Map. A real host may use a CDN or the framework cache. The clock idea is the same. When you speak, keep a hit separate from a miss.
- **2. What not to cache.** One case you can retell is enough to show that you understand Public only. Cache a response that is the same for many people. Do not cache a cart, a balance, or a token. Flipkart prints cache:yes, cache:no, and rejected. If the HTML contains a person's name, it is probably not a shared cache entry. Cookies and authorisation headers usually make a page dynamic. When you speak, keep public separate from private.
- **3. The router cache.** Router cache is the idea to name first. The router cache keeps a recent page in the browser so back and forward can feel instant. It is not the server CDN cache. A Flipkart shopper who opens a product and presses back can see the list from the router cache. A full refresh should still be allowed to hit the server. Do not rely on the router cache for a cart total. It can be stale in the tab. When you speak, keep the router cache separate from the server cache.
- **4. How to say it.** One case you can retell is enough to show that you understand Three points. Say hit versus miss, say what you refuse to cache, and say how you revalidate. Flipkart's two files cover the clock and the yes or no. Do not quote a company hit rate. You do not have one. Mention the router cache only as the browser back button, separate from the server. When you speak, keep the server cache separate from the router cache.

## Practice Questions

1. What are a cache hit and a miss?

:::answer
**Answer:** A miss runs the loader and stores the body. A hit returns that stored body until it expires.

1. time 0 is miss:menu-v1.
2. time 5 is hit:menu-v1.
3. time 11 is miss:menu-v2.

**Edges:** A hit can show the old menu until the ttl ends.
:::

2. Why is the cart not cached?

:::answer
**Answer:** The catalogue is public so it can be cached. The cart belongs to one user, and a shared cache could show it to someone else.

1. catalogue is cache:yes.
2. cart is cache:no.
3. token is rejected.

**Edges:** A user id in the query makes the page private.
:::

3. What does revalidate mean?

:::answer
**Answer:** revalidate says how long until a fresh read, so a price does not stay old forever.

1. A ttl of 10 is a hit at time 5.
2. time 11 takes a new body.
3. A price change can show late inside that window.

**Edges:** revalidate 0 can mean every request is fresh.
:::

4. What is the idea of the router cache?

:::answer
**Answer:** The router cache can keep a previous page payload in the browser, so back can show immediately.

1. This is separate from the server data cache.
2. Do not keep a personal page for long.
3. A refresh can still bring new data from the server.

**Edges:** The router cache can show an old cart.
:::

5. How do you break a cache with a tag?

:::answer
**Answer:** A cache can be grouped by a tag, and saving a price revalidates that tag so the next read is fresh.

1. The menu tag names the catalogue.
2. After save, the tag expires.
3. The next request becomes a miss and loads a new body.

**Edges:** The wrong tag can drop every page at once.
:::

6. What is the difference between a static and a dynamic page?

:::answer
**Answer:** A static page is the same HTML for many users. A dynamic page is built per request for that user.

1. The catalogue can be static.
2. The cart is dynamic.
3. A page that reads cookies is often dynamic.

**Edges:** Reading a cookie can take the page out of the cache.
:::

## Assignment

Write one small file yourself today and run it. Write a small cache that prints a miss, then a hit, then a new miss after the ttl. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Flipkart. It is your practice, so do not invent a private number.

## Q&A

:::qa
Where does the second call get data while the TTL is still valid?
---
The direct answer is this. A miss runs the loader and stores the body. A hit returns that stored body until it expires. time 0 is miss:menu-v1. A small Flipkart scene makes the point concrete. time 5 is hit:menu-v1. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A hit can show the old menu until the ttl ends. It matters because a later review gets stuck on this part. time 11 is miss:menu-v2. If that part is missing, the happy path still sounds fine and the review fails later. When the catalogue should be fast, keep a short ttl.
:::

:::qa
Why not put personal data in a shared cache?
---
The direct answer is this. The catalogue is public so it can be cached. The cart belongs to one user, and a shared cache could show it to someone else. catalogue is cache:yes. A small Flipkart scene makes the point concrete. cart is cache:no. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A user id in the query makes the page private. It matters because a later review gets stuck on this part. token is rejected. If that part is missing, the happy path still sounds fine and the review fails later. When the data belongs to one user, keep cache:no.
:::

:::qa
Why will old HTML not serve forever?
---
The direct answer is this. revalidate says how long until a fresh read, so a price does not stay old forever. A ttl of 10 is a hit at time 5. A small Flipkart scene makes the point concrete. time 11 takes a new body. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. revalidate 0 can mean every request is fresh. It matters because a later review gets stuck on this part. A price change can show late inside that window. If that part is missing, the happy path still sounds fine and the review fails later. When the price changes quickly, keep a short revalidate.
:::

:::qa
Why can the back button feel instant?
---
The direct answer is this. The router cache can keep a previous page payload in the browser, so back can show immediately. This is separate from the server data cache. A small Flipkart scene makes the point concrete. Do not keep a personal page for long. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. The router cache can show an old cart. It matters because a later review gets stuck on this part. A refresh can still bring new data from the server. If that part is missing, the happy path still sounds fine and the review fails later. When the page is private, do not leave it in the router cache for long.
:::

:::qa
How do you drop the old menu after a price update?
---
The direct answer is this. A cache can be grouped by a tag, and saving a price revalidates that tag so the next read is fresh. The menu tag names the catalogue. A small Flipkart scene makes the point concrete. After save, the tag expires. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. The wrong tag can drop every page at once. It matters because a later review gets stuck on this part. The next request becomes a miss and loads a new body. If that part is missing, the happy path still sounds fine and the review fails later. When the price changes, revalidate only the menu tag.
:::

:::qa
Why can a cart page not be static?
---
The direct answer is this. A static page is the same HTML for many users. A dynamic page is built per request for that user. The catalogue can be static. A small Flipkart scene makes the point concrete. The cart is dynamic. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Reading a cookie can take the page out of the cache. It matters because a later review gets stuck on this part. A page that reads cookies is often dynamic. If that part is missing, the happy path still sounds fine and the review fails later. When the HTML is the same for everyone, keep it static.
:::

