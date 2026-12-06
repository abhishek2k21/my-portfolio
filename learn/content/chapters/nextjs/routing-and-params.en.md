---
title: "Routing and params"
slug: routing-and-params
section: nextjs
code: js
description: "params.id is the train identity from the path. searchParams is a filter and may be an array. A blank id is not-found. A client receives the id as a prop."
tags: [nextjs, params, searchParams, not-found]
---

## Introduction

One case you can retell is enough to show that you understand params. params is the object of dynamic path segments for this page, such as id from the folder [id]. An IRCTC page prints train:12001 for a real id, and not-found when the id is blank or missing. searchParams is separate. It holds optional filters such as q, and the first value is the one you trim. The server page can read both and pass a string id into a client button. This file is a concept-model of that read. When you speak, keep params separate from searchParams.

Write the wrong move down, then replace it. The train number is read from a query only, so a shared link without the query opens the wrong page. Identity belongs in the path. A query is easy to drop. Keep 12001 in params.id and keep the station text in searchParams. IRCTC can share /train/12001?q=delhi as the train plus an optional station filter. The path id is the train. The query is an optional filter.

## 1. The path id

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a train number taken from the URL into the page. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: The path id
subtitle: Like IRCTC showing how 12001 travels from the segment to the page
nodes: Id | Blank | Missing
captions: 12001 | space | none
pill: ok | focus
step: 1. Id | 12001 is train:12001. | focus: 0
step: 2. Blank | Spaces alone are not-found. | focus: 1
step: 3. Missing | Missing id is also not-found. | focus: 2
:::

### 1.1 params.id

:::steps
title: params.id
subtitle: Like IRCTC and params.id
nodes: Id | Blank | Missing
captions: 12001 | space | none
pill: ok | focus
step: 1. Id | 12001 is train:12001. | focus: 0
step: 2. Blank | Spaces alone are not-found. | focus: 1
step: 3. Missing | Missing id is also not-found. | focus: 2
:::

Read the id is the idea to name first. Read params.id as a string, trim it, and refuse a blank. That string is the train you look up. IRCTC prints train:12001, not-found, and not-found. Do not Number() the id if leading zeros or long codes matter. Keep the string. A missing train after a real lookup is still not-found, not a timeout. When you speak, keep the string id separate from not-found.

Retire this slip before it becomes a habit. params.id is used without a type check, and an array sneaks in from a bad link. Calling trim on a non-string throws. Accept only a non-empty string. An IRCTC page should not crash because the id was not a string. I trim a string id. Anything else is not-found.

This file is a concept model, not the real React or Next runtime. A train id must be a string, and a blank id is not-found. Read the print as a stand-in for the screen, because CI does not start the framework.

```js TrainParams.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function readParams(params) {
  const id = params && params.id;
  if (typeof id !== "string" || !id.trim()) return "not-found";
  return "train:" + id.trim();
}
console.log(readParams({ id: "12001" }));
console.log(readParams({ id: "  " }));
console.log(readParams({}));
```

**Expected output**

```output
train:12001
not-found
not-found
```

### 1.2 The page gets the id

:::steps
title: The page gets the id
subtitle: Like IRCTC and The page gets the id
nodes: Server | Prop | Fetch
captions: read | down | id
pill: ok | focus
step: 1. Server | The server page reads params. | focus: 0
step: 2. Prop | The client gets a string prop. | focus: 1
step: 3. Fetch | The lookup uses that string. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Pass the id. The server page reads params and passes the id into a client child that needs a button. The child does not parse the URL. An IRCTC book button can receive train 12001 as a prop and still be a client component. If the button reads window.location, it is doing the router's job twice. Hydration then attaches the click. The id was already in the server render. When you speak, keep the server read separate from the client prop.

Say the trap out loud so you can hear it. The client component imports params itself and the build complains. The server owns the request params. The client receives what you pass. Read on the server, pass a string prop. An IRCTC client button should not re-parse /train/12001. The server reads params.id and passes a string to the client.

## 2. The query

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a train number taken from the URL into the page. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: The query
subtitle: Like IRCTC showing how station text stays apart from the id
nodes: None | One | Many
captions: empty | delhi | first
pill: ok | focus
step: 1. None | With no q, the result is empty. | focus: 0
step: 2. One | delhi is q:delhi. | focus: 1
step: 3. Many | The first array value wins. | focus: 2
:::

### 2.1 The first value

:::steps
title: The first value
subtitle: Like IRCTC and The first value
nodes: None | One | Many
captions: empty | delhi | first
pill: ok | focus
step: 1. None | With no q, the result is empty. | focus: 0
step: 2. One | delhi is q:delhi. | focus: 1
step: 3. Many | The first array value wins. | focus: 2
:::

One case you can retell is enough to show that you understand searchParams. searchParams holds the query. A key can be a string or an array if it was repeated. Take the first, then trim. IRCTC prints empty, q:delhi, and q:delhi when q is repeated. Do not render the array object. Render the string you chose. Blank after trim is empty, so you do not search for spaces. When you speak, keep a string separate from an array.

Write the wrong move down, then replace it. The code calls trim on searchParams.q without checking for an array. An array has no trim, so the page throws. If it is an array, use the first item, then trim the string. A repeated IRCTC station query should not crash the results page. I normalise q to one trimmed string before I search.

This file is a concept model, not the real React or Next runtime. A query can be a string or an array, and the first value is trimmed. Read the print as a stand-in for the screen, because CI does not start the framework.

```js TrainSearch.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function readSearch(searchParams) {
  const raw = searchParams && searchParams.q;
  const text = Array.isArray(raw) ? raw[0] : raw || "";
  if (!String(text).trim()) return "empty";
  return "q:" + String(text).trim();
}
console.log(readSearch({}));
console.log(readSearch({ q: "delhi" }));
console.log(readSearch({ q: ["delhi", "mumbai"] }));
```

**Expected output**

```output
empty
q:delhi
q:delhi
```

### 2.2 Filter versus train

:::steps
title: Filter versus train
subtitle: Like IRCTC and Filter versus train
nodes: Train | Station | Drop
captions: path | query | ok
pill: ok | focus
step: 1. Train | 12001 is path identity. | focus: 0
step: 2. Station | delhi is a query filter. | focus: 1
step: 3. Drop | The train should remain if q is removed. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Two objects. params names the train. searchParams names optional filters. Removing the filter must not remove the train. IRCTC can show train 12001 with or without q=delhi. If clearing the search box changes the train id, the id was stored in the query by mistake. A date filter can sit beside q. It is still not the train id. When you speak, keep the train separate from the filter.

In review, hunt for this pattern first. The only identifier is ?train=12001, and a bare /train page looks like a missing train. Queries are optional. The path should be required identity. Put 12001 in the path. An IRCTC share link should name the train even after the station filter is cleared. The train id is a path param. Station text is a search param.

## 3. Build time

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a train number taken from the URL into the page. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Build time
subtitle: Like IRCTC showing why some trains already have HTML
nodes: List | Build | Rest
captions: ids | html | request
pill: ok | focus
step: 1. List | Make a list of popular ids. | focus: 0
step: 2. Build | The build can make HTML for them. | focus: 1
step: 3. Rest | The other ids can be built on request. | focus: 2
:::

### 3.1 Known ids

:::steps
title: Known ids
subtitle: Like IRCTC and Known ids
nodes: List | Build | Rest
captions: ids | html | request
pill: ok | focus
step: 1. List | Make a list of popular ids. | focus: 0
step: 2. Build | The build can make HTML for them. | focus: 1
step: 3. Rest | The other ids can be built on request. | focus: 2
:::

generateStaticParams is the idea to name first. generateStaticParams returns the ids you want built ahead of time. Other ids can still render when requested. IRCTC might prebuild a few busy trains and still open 12001 on demand if it was not in the list. Do not try to list every possible train number. The build would be huge. This is a build-time choice. The runtime page still checks the id and can return not-found. When you speak, keep ahead of time separate from on request.

Retire this slip before it becomes a habit. An unknown id is assumed to exist because the build succeeded. The build only covered the listed ids. A typo still needs not-found. Look up the id at request time and call not-found when it is missing. IRCTC train 00000 should not show a blank coach list. Prebuilding some ids does not skip the not-found check for a bad id.

### 3.2 The link to cache

:::steps
title: The link to cache
subtitle: Like IRCTC and The link to cache
nodes: Html | Fresh | Chapter
captions: ready | later | cache
pill: ok | focus
step: 1. Html | HTML built ahead can be ready. | focus: 0
step: 2. Fresh | Data can refresh later. | focus: 1
step: 3. Chapter | The cache chapter will cover that refresh. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Static and fresh. A page built ahead is fast, and it can still revalidate later so a cancelled train does not stay listed forever. IRCTC can serve 12001 quickly and still update the coach status on a later request. Do not treat build-time HTML as a promise that the train never changes. The caching chapter names revalidate. Here, only remember that params still identify the train. When you speak, keep a built page separate from a later refresh.

Say the trap out loud so you can hear it. The train page is cached forever, so a cancelled service still looks bookable. The id is stable. The availability is not. Keep the id in the path and allow the data to refresh. IRCTC should not sell a coach that was cancelled yesterday because an old HTML page said it was open. The param is stable. The data behind it can still refresh.

## 4. How to say it

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. In this lesson, it handles a train number taken from the URL into the page. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: How to say it
subtitle: Like IRCTC showing how to put the id and the query in different sentences
nodes: Path | Query | Client
captions: id | filter | prop
pill: ok | focus
step: 1. Path | params is the train id. | focus: 0
step: 2. Query | searchParams is the filter. | focus: 1
step: 3. Client | Give the client a string prop. | focus: 2
:::

### 4.1 Two objects

:::steps
title: Two objects
subtitle: Like IRCTC and Two objects
nodes: Path | Query | Client
captions: id | filter | prop
pill: ok | focus
step: 1. Path | params is the train id. | focus: 0
step: 2. Query | searchParams is the filter. | focus: 1
step: 3. Client | Give the client a string prop. | focus: 2
:::

One case you can retell is enough to show that you understand Two objects. Say params for the train and searchParams for the filter, then say the client receives a string. IRCTC's prints train:12001 and q:delhi are the two objects. Mention not-found for a blank id. If they ask about build time, mention a short list of ids, not every number. When you speak, keep params separate from searchParams.

Write the wrong move down, then replace it. The answer says both objects are just props and stops. They arrive from the URL, and identity versus filter is the point. Name the path and the query separately. An IRCTC link without 12001 is not the same as a link without delhi. params.id is the train. searchParams is the optional filter.

### 4.2 The model

:::steps
title: The model
subtitle: Like IRCTC and The model
nodes: Pure | Router | Comment
captions: read | real | model
pill: ok | focus
step: 1. Pure | The functions read objects. | focus: 0
step: 2. Router | A real router builds the objects from the URL. | focus: 1
step: 3. Comment | The comment says concept-model. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The stand-in. The stand-in reads plain objects. Next fills params and searchParams from the request. CI does not run Next. TrainParams.js and TrainSearch.js print the IRCTC cases. 12001 is a lesson id, not a live train status. In the app, the same checks run on the real params object. When you speak, keep the model separate from the request.

In review, hunt for this pattern first. The sample id is described as IRCTC's private train feed. It is a short lesson string. Say a booking page could read an id this way. IRCTC is the picture of a train number in the URL. The prints show a string id, a blank id, and a query. They are lesson labels.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: params.id is the train number from the path. | A blank id is not-found.
line: searchParams is an optional filter, and I take the first value. | You do not call trim directly on an array.
line: I pass the id as a string prop into the client button. | The client does not parse the URL itself.
line: I might prebuild a few ids, and I still check not-found. | Not every number goes into the build.
line: The id can stay stable while the data refreshes. | A cancelled coach should not stay bookable on old HTML.
line: Clearing the station filter does not remove the train id. | Identity stays in the path.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The path id.** Read the id is the idea to name first. Read params.id as a string, trim it, and refuse a blank. That string is the train you look up. IRCTC prints train:12001, not-found, and not-found. Do not Number() the id if leading zeros or long codes matter. Keep the string. A missing train after a real lookup is still not-found, not a timeout. When you speak, keep the string id separate from not-found.
- **2. The query.** One case you can retell is enough to show that you understand searchParams. searchParams holds the query. A key can be a string or an array if it was repeated. Take the first, then trim. IRCTC prints empty, q:delhi, and q:delhi when q is repeated. Do not render the array object. Render the string you chose. Blank after trim is empty, so you do not search for spaces. When you speak, keep a string separate from an array.
- **3. Build time.** generateStaticParams is the idea to name first. generateStaticParams returns the ids you want built ahead of time. Other ids can still render when requested. IRCTC might prebuild a few busy trains and still open 12001 on demand if it was not in the list. Do not try to list every possible train number. The build would be huge. This is a build-time choice. The runtime page still checks the id and can return not-found. When you speak, keep ahead of time separate from on request.
- **4. How to say it.** One case you can retell is enough to show that you understand Two objects. Say params for the train and searchParams for the filter, then say the client receives a string. IRCTC's prints train:12001 and q:delhi are the two objects. Mention not-found for a blank id. If they ask about build time, mention a short list of ids, not every number. When you speak, keep params separate from searchParams.

## Practice Questions

1. What is params.id?

:::answer
**Answer:** params.id comes from the [id] segment of the URL, and the page looks up the train with it.

1. 12001 is train:12001.
2. Spaces alone are not-found.
3. A missing id is also not-found.

**Edges:** Assuming the id is a number can break the string 12001.
:::

2. What is searchParams q?

:::answer
**Answer:** searchParams is an optional filter. q may be a string or an array, and you use the first value.

1. With no q, the result is empty.
2. delhi is q:delhi.
3. The first of two values wins.

**Edges:** Do not paste the whole array straight into the UI.
:::

3. How do params and searchParams live together?

:::answer
**Answer:** The train id is path identity. A filter such as a date stays in searchParams and may be absent.

1. Without 12001 the page is not-found.
2. Without q the search is empty, and the train can remain.
3. They are two different objects.

**Edges:** Turning the date into the only id breaks the link.
:::

4. What is generateStaticParams a hint for?

:::answer
**Answer:** generateStaticParams lists ids you can build pages for at build time, and the rest can be built on request.

1. Known trains can have HTML ahead of time.
2. A new id can be built on request.
3. This connects to the caching chapter.

**Edges:** Putting every possible id in the build makes the build heavy.
:::

5. What should you show for a bad id?

:::answer
**Answer:** A blank or unknown id is not-found. A server failure is error.js with a retry.

1. Spaces are not-found.
2. A timeout can ask for a retry.
3. Do not redirect to home.

**Edges:** Do not call an unknown train a timeout.
:::

6. How does a client component receive params?

:::answer
**Answer:** The server page reads params and passes the id as a prop to a client child, so the client does not parse the URL itself.

1. The server reads params.id.
2. The client receives a string prop.
3. The click button stays in the client file.

**Edges:** Reading the id from window.location in the client can be wrong before refresh settles.
:::

## Assignment

Write one small file yourself today and run it. Write readParams that turns 12001 into train:12001 and a blank id into not-found. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from IRCTC. It is your practice, so do not invent a private number.

## Q&A

:::qa
How does a dynamic segment give the page an id?
---
The direct answer is this. params.id comes from the [id] segment of the URL, and the page looks up the train with it. 12001 is train:12001. A small IRCTC scene makes the point concrete. Spaces alone are not-found. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Assuming the id is a number can break the string 12001. It matters because a later review gets stuck on this part. A missing id is also not-found. If that part is missing, the happy path still sounds fine and the review fails later. When you open a train, read params.id and trim it.
:::

:::qa
Why can a query arrive as an array?
---
The direct answer is this. searchParams is an optional filter. q may be a string or an array, and you use the first value. With no q, the result is empty. A small IRCTC scene makes the point concrete. delhi is q:delhi. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not paste the whole array straight into the UI. It matters because a later review gets stuck on this part. The first of two values wins. If that part is missing, the happy path still sounds fine and the review fails later. When there is a station search, trim the first q.
:::

:::qa
Why is the train id in the path and the date in the query?
---
The direct answer is this. The train id is path identity. A filter such as a date stays in searchParams and may be absent. Without 12001 the page is not-found. A small IRCTC scene makes the point concrete. Without q the search is empty, and the train can remain. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Turning the date into the only id breaks the link. It matters because a later review gets stuck on this part. They are two different objects. If that part is missing, the happy path still sounds fine and the review fails later. When the date is optional, keep it in the query.
:::

:::qa
How can many train pages exist at build time?
---
The direct answer is this. generateStaticParams lists ids you can build pages for at build time, and the rest can be built on request. Known trains can have HTML ahead of time. A small IRCTC scene makes the point concrete. A new id can be built on request. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Putting every possible id in the build makes the build heavy. It matters because a later review gets stuck on this part. This connects to the caching chapter. If that part is missing, the happy path still sounds fine and the review fails later. When some trains are popular, list those ids.
:::

:::qa
What is the difference between not-found and error.js?
---
The direct answer is this. A blank or unknown id is not-found. A server failure is error.js with a retry. Spaces are not-found. A small IRCTC scene makes the point concrete. A timeout can ask for a retry. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not call an unknown train a timeout. It matters because a later review gets stuck on this part. Do not redirect to home. If that part is missing, the happy path still sounds fine and the review fails later. When the id is empty after trim, show not-found.
:::

:::qa
Why does a use client page need the id as a prop?
---
The direct answer is this. The server page reads params and passes the id as a prop to a client child, so the client does not parse the URL itself. The server reads params.id. A small IRCTC scene makes the point concrete. The client receives a string prop. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Reading the id from window.location in the client can be wrong before refresh settles. It matters because a later review gets stuck on this part. The click button stays in the client file. If that part is missing, the happy path still sounds fine and the review fails later. When a button needs the train id, pass it as a prop.
:::

