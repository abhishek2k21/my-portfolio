---
title: Performance
slug: performance
section: frontend-system-design
code: js
description: "The first paint waits on a late hero or a blocking script. Image and script lesson byte limits differ. A route split keeps checkout code off the home page. Let a third party and a font arrive later. The numbers are a lesson, not a shop score."
tags: [performance, lcp, bundle, split]
---

## Introduction

First paint is the idea to name first. The first paint is the moment the user can see the main content. A late hero image or a blocking script can hold that moment back. A Myntra product page prints hero:late, script:blocking, and ready. A byte budget is a lesson limit, not a published company size. 400000 bytes of image is large:image in this sample. Split a route so home does not download checkout. Defer a chat widget until the product is visible. When you speak, keep the hero separate from a widget.

Retire this slip before it becomes a habit. A chat widget is loaded in the head, so the product image waits on a script the shop does not own. The first paint was blocked by work that is not the product. Send the hero early. Load the widget after the product is visible. Myntra should show the product before a chat box. I protect the first paint. Third-party work comes later.

## 1. The first thing

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. In this lesson, it handles a product image shown early, and a checkout script kept off the home page. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: The first thing
subtitle: Like Myntra showing how the hero and a script hold the paint
nodes: Late | Block | Ready
captions: hero | script | both
pill: ok | focus
step: 1. Late | A late hero is hero:late. | focus: 0
step: 2. Block | A blocking script is script:blocking. | focus: 1
step: 3. Ready | When both are ready the result is ready. | focus: 2
:::

### 1.1 The hero

:::steps
title: The hero
subtitle: Like Myntra and The hero
nodes: Late | Block | Ready
captions: hero | script | both
pill: ok | focus
step: 1. Late | A late hero is hero:late. | focus: 0
step: 2. Block | A blocking script is script:blocking. | focus: 1
step: 3. Ready | When both are ready the result is ready. | focus: 2
:::

The hero is the idea to name first. The hero is the main image or block the user came to see. If it is late, the page feels empty even when other files arrived. Myntra prints hero:late when the product photo is late. A blocking script can delay the hero even when the image file is small. Ready means the hero is available and the script is not blocking. When you speak, keep the hero separate from a blocking script.

Retire this slip before it becomes a habit. The page waits for every script before it shows the product photo. The photo was the thing the shopper needed, and it was queued behind scripts. Prioritise the hero image and defer scripts that are not needed for that paint. A Myntra product photo should not wait on a reviews widget. I show the hero first. Scripts that are not required wait.

This file is plain Node. A late hero blocks the first paint. A blocking script does too. When both are ready the result is ready. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js FirstPaint.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function firstPaint(hero, script) {
  if (hero === "late") return "hero:late";
  if (script === "blocking") return "script:blocking";
  return "ready";
}
console.log(firstPaint("late", "defer"));
console.log(firstPaint("ready", "blocking"));
console.log(firstPaint("ready", "defer"));
```

**Expected output**

```output
hero:late
script:blocking
ready
```

### 1.2 A font

:::steps
title: A font
subtitle: Like Myntra and A font
nodes: Fallback | Swap | Blank
captions: now | later | avoid
pill: ok | focus
step: 1. Fallback | A fallback shows text immediately. | focus: 0
step: 2. Swap | A custom font can arrive later. | focus: 1
step: 3. Blank | Do not leave hero text invisible. | focus: 2
:::

Give the picture a name before you touch the tools. The name is A fallback font. A fallback font draws the text now. The custom font can replace it later. Invisible text is a blank first paint. A Myntra product name should be readable before the brand font finishes. A later swap can shift lines. Keep the fallback close in size. Do not hide the price while a font loads. When you speak, keep a fallback separate from invisible text.

Say the trap out loud so you can hear it. The price stays invisible until a custom font downloads on a slow phone. The shopper cannot decide without the price. Show the price in a fallback font immediately. A Myntra price should never be a blank gap. I show text with a fallback. I do not wait on a custom font.

## 2. Bytes

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. In this lesson, it handles a product image shown early, and a checkout script kept off the home page. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Bytes
subtitle: Like Myntra showing how a lesson limit catches a large file
nodes: Image | Small | Big
captions: large | ok | script
pill: ok | focus
step: 1. Image | A 400000 image is large:image. | focus: 0
step: 2. Small | An 80000 script is ok:script. | focus: 1
step: 3. Big | A 200000 script is large:script. | focus: 2
:::

### 2.1 Limits

:::steps
title: Limits
subtitle: Like Myntra and Limits
nodes: Image | Small | Big
captions: large | ok | script
pill: ok | focus
step: 1. Image | A 400000 image is large:image. | focus: 0
step: 2. Small | An 80000 script is ok:script. | focus: 1
step: 3. Big | A 200000 script is large:script. | focus: 2
:::

One case you can retell is enough to show that you understand A byte budget. A byte budget flags a file that is larger than a chosen lesson limit. The image limit and the script limit are different. Myntra's sample prints large:image, ok:script, and large:script. These numbers are not a company's published budget. They only teach the check. A large image needs a smaller file or a later load. A large script needs a split or a removal. When you speak, keep an image budget separate from a script budget.

Write the wrong move down, then replace it. The team treats 200000 as Myntra's official limit and quotes it in an interview. The number exists only so the sample can print large or ok. Say you would measure the real files. Do not quote the lesson number as a company fact. A Myntra answer can say the hero should be small without inventing their budget. The limits in the file are a lesson. I would measure the real bytes.

This file is plain Node. These are lesson limits, not a shop's real number. A big image and a big script get different labels. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js ByteBudget.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function budget(kind, bytes) {
  if (kind === "image" && bytes > 200000) return "large:image";
  if (kind === "script" && bytes > 150000) return "large:script";
  return "ok:" + kind;
}
console.log(budget("image", 400000));
console.log(budget("script", 80000));
console.log(budget("script", 200000));
```

**Expected output**

```output
large:image
ok:script
large:script
```

### 2.2 A split

:::steps
title: A split
subtitle: Like Myntra and A split
nodes: Home | Checkout | Shared
captions: now | later | small
pill: ok | focus
step: 1. Home | The home script arrives at the start. | focus: 0
step: 2. Checkout | The checkout script arrives on that route. | focus: 1
step: 3. Shared | The shared shell should stay small. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is A route split. A route split downloads a page's code when that page opens, so home does not carry checkout. A Myntra home page should not include the payment form script. Look at the shared bundle too. A split does not help if everything is shared. Load a widget after the split, not inside the first script. When you speak, keep home separate from checkout.

In review, hunt for this pattern first. Every page imports the payment library, so the split never removes it. The import was shared, so it stayed in the first download. Import the payment library only on the checkout route. Myntra home should open without the card form code. I split by route. Shared code is only what every page needs.

## 3. Later work

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. In this lesson, it handles a product image shown early, and a checkout script kept off the home page. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Later work
subtitle: Like Myntra showing how a widget and a font stay off the first paint
nodes: Product | Widget | Fail
captions: first | later | ok
pill: ok | focus
step: 1. Product | The product shows first. | focus: 0
step: 2. Widget | The widget loads later. | focus: 1
step: 3. Fail | The product stays if the widget fails. | focus: 2
:::

### 3.1 A third party

:::steps
title: A third party
subtitle: Like Myntra and A third party
nodes: Product | Widget | Fail
captions: first | later | ok
pill: ok | focus
step: 1. Product | The product shows first. | focus: 0
step: 2. Widget | The widget loads later. | focus: 1
step: 3. Fail | The product stays if the widget fails. | focus: 2
:::

A third party is the idea to name first. A third-party script is code you do not own. It should not block the product, and a failure should stay inside the widget. A Myntra chat box can load after the product photo. Ask what the widget sends. A tracker is a privacy choice, not only a speed choice. Put it after the first paint, not in the head. When you speak, keep the product separate from the widget.

Retire this slip before it becomes a habit. The widget throws during parse and the product page stays blank. The script was on the critical path. Load it later and catch its failure so the product remains. A Myntra dress page should survive a dead chat script. Third-party code loads after the product and cannot blank the page.

### 3.2 Measure

:::steps
title: Measure
subtitle: Like Myntra and Measure
nodes: Trace | Phone | Guess
captions: real | slow | no
pill: ok | focus
step: 1. Trace | A real trace shows the bytes. | focus: 0
step: 2. Phone | A phone can be slower than a laptop. | focus: 1
step: 3. Guess | Do not call a guess a metric. | focus: 2
:::

Give the picture a name before you touch the tools. The name is A trace. A trace shows which file blocked the paint on a real device. A guess is not that trace. For a Myntra page I would trace the hero image and the first script, not invent a score. Check a slow phone, not only a fast laptop. Published guidance such as a good LCP target lives in public docs. Do not attach a fake number to a company. When you speak, keep a trace separate from a guess.

Say the trap out loud so you can hear it. The answer says the shop's largest paint is 1.2 seconds because it sounds precise. The number was invented. Say what you would measure and what you would move off the first paint. A Myntra answer is stronger when it names the hero and the widget. I measure with a trace. I do not invent a company timing.

## 4. How to say it

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. In this lesson, it handles a product image shown early, and a checkout script kept off the home page. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: How to say it
subtitle: Like Myntra showing how to say the hero, the budget, and the split
nodes: Hero | Budget | Split
captions: first | lesson | route
pill: ok | focus
step: 1. Hero | The hero comes first. | focus: 0
step: 2. Budget | The budget is a lesson limit. | focus: 1
step: 3. Split | A different route is a different script. | focus: 2
:::

### 4.1 Three points

:::steps
title: Three points
subtitle: Like Myntra and Three points
nodes: Hero | Budget | Split
captions: first | lesson | route
pill: ok | focus
step: 1. Hero | The hero comes first. | focus: 0
step: 2. Budget | The budget is a lesson limit. | focus: 1
step: 3. Split | A different route is a different script. | focus: 2
:::

One case you can retell is enough to show that you understand Three points. Say what the first paint needs, say the budget is a lesson, and say which code waits for its route. Myntra's two files cover the paint labels and the byte labels. Mention the fallback font and the deferred widget if the interviewer asks what else waits. Stop before you invent a score. When you speak, keep the hero separate from a score.

Write the wrong move down, then replace it. The answer lists tools and never says what the user should see first. Performance is about the first thing on the screen. Start with the product image, then the bytes, then the split. A Myntra shopper came for the product, not for the widget. The product shows first. Extra scripts and widgets wait.

### 4.2 The model

:::steps
title: The model
subtitle: Like Myntra and The model
nodes: Labels | Trace | Comment
captions: check | real | node
pill: ok | focus
step: 1. Labels | The model prints labels. | focus: 0
step: 2. Trace | A real trace is separate work. | focus: 1
step: 3. Comment | The comment says plain Node. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The model. The files classify a hero and a byte size. They do not open a browser trace. FirstPaint.js and ByteBudget.js are the Myntra lesson. 200000 is a lesson cutoff so the print can say large. In a real check you would look at the built files and a phone trace. When you speak, keep the label separate from a trace.

In review, hunt for this pattern first. large:script is described as Myntra's production bundle name. It is a lesson label. Say the rule: big shared script waits, hero does not. Myntra is the picture of a product page, not a quoted bundle size. The prints are lesson labels for paint and bytes, not a live trace.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The hero should show before a widget. | A blocking script can hold the paint.
line: A fallback font shows the price now. | Invisible text is an empty paint.
line: The byte numbers are a lesson limit, not a company budget. | The image limit and the script limit differ.
line: Checkout code should not download on the home page. | A shared import can waste the split.
line: A third-party script loads after the product. | The page should remain if the widget fails.
line: I would measure with a trace. I do not invent a timing. | A phone and a laptop can differ.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The first thing.** The hero is the idea to name first. The hero is the main image or block the user came to see. If it is late, the page feels empty even when other files arrived. Myntra prints hero:late when the product photo is late. A blocking script can delay the hero even when the image file is small. Ready means the hero is available and the script is not blocking. When you speak, keep the hero separate from a blocking script.
- **2. Bytes.** One case you can retell is enough to show that you understand A byte budget. A byte budget flags a file that is larger than a chosen lesson limit. The image limit and the script limit are different. Myntra's sample prints large:image, ok:script, and large:script. These numbers are not a company's published budget. They only teach the check. A large image needs a smaller file or a later load. A large script needs a split or a removal. When you speak, keep an image budget separate from a script budget.
- **3. Later work.** A third party is the idea to name first. A third-party script is code you do not own. It should not block the product, and a failure should stay inside the widget. A Myntra chat box can load after the product photo. Ask what the widget sends. A tracker is a privacy choice, not only a speed choice. Put it after the first paint, not in the head. When you speak, keep the product separate from the widget.
- **4. How to say it.** One case you can retell is enough to show that you understand Three points. Say what the first paint needs, say the budget is a lesson, and say which code waits for its route. Myntra's two files cover the paint labels and the byte labels. Mention the fallback font and the deferred widget if the interviewer asks what else waits. Stop before you invent a score. When you speak, keep the hero separate from a score.

## Practice Questions

1. What blocks the first paint?

:::answer
**Answer:** A late hero blocks the first large thing. A blocking script can also hold the paint until the file arrives.

1. A late hero is hero:late.
2. A blocking script is script:blocking.
3. When both are ready the result is ready.

**Edges:** The hero can still be late even when a small text is ready.
:::

2. What does a byte budget check?

:::answer
**Answer:** A budget calls a file large when it passes a lesson limit. Image and script have different limits because their jobs differ.

1. A 400000 image is large:image.
2. An 80000 script is ok:script.
3. A 200000 script is large:script.

**Edges:** These numbers are a lesson, not a published shop size.
:::

3. Why split by route?

:::answer
**Answer:** Loading every route script at the start makes home heavy. A split brings that file when the route opens.

1. Home needs the home script.
2. The checkout script can arrive later.
3. The shared shell should stay small.

**Edges:** A shared library can still be large after the split.
:::

4. What is the risk of a third-party script?

:::answer
**Answer:** A third-party script is not yours and can block paint. Load it later, after the main job is visible.

1. The product image should come first.
2. The widget can come later.
3. If the widget fails, the product should not stop.

**Edges:** A widget can also send private data.
:::

5. How can a font block paint?

:::answer
**Answer:** If text stays invisible while a font loads, the user sees a blank gap. Show a fallback font first.

1. A fallback shows text immediately.
2. A custom font can swap in later.
3. Do not leave hero text invisible.

**Edges:** A swap can shift the layout a little.
:::

6. What does measure mean here?

:::answer
**Answer:** Measure means looking at a real trace. A lesson limit is a check, not a published score for a shop.

1. Look at the hero and the script separately first.
2. Then confirm with a trace.
3. Do not invent a company number.

**Edges:** A laptop can be fast while a phone is still slow.
:::

## Assignment

Write one small file yourself today and run it. Write three budget calls: a large image, a small script, and a large script. The labels should be large:image, ok:script, and large:script. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Myntra. It is your practice, so do not invent a private number.

## Q&A

:::qa
Why does the screen stay empty when the hero image is late?
---
The direct answer is this. A late hero blocks the first large thing. A blocking script can also hold the paint until the file arrives. A late hero is hero:late. A small Myntra scene makes the point concrete. A blocking script is script:blocking. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. The hero can still be late even when a small text is ready. It matters because a later review gets stuck on this part. When both are ready the result is ready. If that part is missing, the happy path still sounds fine and the review fails later. When the hero is the product, send it early and at the right size.
:::

:::qa
Why treat a large image and a large script as different?
---
The direct answer is this. A budget calls a file large when it passes a lesson limit. Image and script have different limits because their jobs differ. A 400000 image is large:image. A small Myntra scene makes the point concrete. An 80000 script is ok:script. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. These numbers are a lesson, not a published shop size. It matters because a later review gets stuck on this part. A 200000 script is large:script. If that part is missing, the happy path still sounds fine and the review fails later. When a file is over the limit, shrink it or load it later.
:::

:::qa
Why is the checkout script not needed on the home page?
---
The direct answer is this. Loading every route script at the start makes home heavy. A split brings that file when the route opens. Home needs the home script. A small Myntra scene makes the point concrete. The checkout script can arrive later. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A shared library can still be large after the split. It matters because a later review gets stuck on this part. The shared shell should stay small. If that part is missing, the happy path still sounds fine and the review fails later. When one page's code does not run on another page, split it.
:::

:::qa
Why not put a chat widget in the head?
---
The direct answer is this. A third-party script is not yours and can block paint. Load it later, after the main job is visible. The product image should come first. A small Myntra scene makes the point concrete. The widget can come later. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A widget can also send private data. It matters because a later review gets stuck on this part. If the widget fails, the product should not stop. If that part is missing, the happy path still sounds fine and the review fails later. When the widget is not required, defer it.
:::

:::qa
When is invisible text not acceptable?
---
The direct answer is this. If text stays invisible while a font loads, the user sees a blank gap. Show a fallback font first. A fallback shows text immediately. A small Myntra scene makes the point concrete. A custom font can swap in later. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A swap can shift the layout a little. It matters because a later review gets stuck on this part. Do not leave hero text invisible. If that part is missing, the happy path still sounds fine and the review fails later. When the font is late, show a fallback.
:::

:::qa
Why is a guessed number not a metric?
---
The direct answer is this. Measure means looking at a real trace. A lesson limit is a check, not a published score for a shop. Look at the hero and the script separately first. A small Myntra scene makes the point concrete. Then confirm with a trace. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A laptop can be fast while a phone is still slow. It matters because a later review gets stuck on this part. Do not invent a company number. If that part is missing, the happy path still sounds fine and the review fails later. When you claim a result, say how you would trace it, and do not invent the number.
:::

