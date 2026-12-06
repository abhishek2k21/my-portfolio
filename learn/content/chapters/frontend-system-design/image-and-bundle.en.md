---
title: "Images and the bundle"
slug: image-and-bundle
section: frontend-system-design
code: js
description: "A small screen takes a small image file. The hero is eager, an image below is lazy, and another route is split. The box should have a height first so text does not jump. Lesson widths are not a company CDN size. Alt text is the product name."
tags: [image, lazy, bundle, layout]
---

## Introduction

The right file is the idea to name first. The right file is an image near the screen width, loaded early only if it is the hero, with space reserved so the page does not jump. A Flipkart product prints img-400, img-800, and img-1600 for three lesson widths. The hero is eager. An image below the fold is lazy. Another route's code is split, not downloaded on the product page. These widths are a lesson so the check can print a label. They are not a published CDN size. When you speak, keep the hero separate from a below-fold image.

Retire this slip before it becomes a habit. Every product photo is the 1600 file, including on a small phone. The phone downloaded pixels it would never show. Pick img-400 for a narrow width and keep the large file for a wide screen. Flipkart should not send the widest file to every phone. I send a size near the screen. I do not send the original to everyone.

## 1. Size

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles a product photo sent at screen size, and a checkout script kept off the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Size
subtitle: Like Flipkart showing how width picks the file name
nodes: Narrow | Mid | Wide
captions: 400 | 800 | 1600
pill: ok | focus
step: 1. Narrow | 360 is img-400. | focus: 0
step: 2. Mid | 700 is img-800. | focus: 1
step: 3. Wide | 1400 is img-1600. | focus: 2
:::

### 1.1 Three files

:::steps
title: Three files
subtitle: Like Flipkart and Three files
nodes: Narrow | Mid | Wide
captions: 400 | 800 | 1600
pill: ok | focus
step: 1. Narrow | 360 is img-400. | focus: 0
step: 2. Mid | 700 is img-800. | focus: 1
step: 3. Wide | 1400 is img-1600. | focus: 2
:::

A sized file is the idea to name first. Pick the smallest file that still looks sharp at that width. The three names are lesson buckets, not a company's CDN. Flipkart prints img-400, img-800, and img-1600. A high density screen may want the next bucket. It still should not want the original camera file. Say you would measure the built file. Do not invent a byte count. When you speak, keep a sized file separate from the original.

Retire this slip before it becomes a habit. The interview answer says Flipkart serves 1600 pixels because the sample's last bucket is 1600. The number exists so three widths print three labels. Say the rule: match the screen. Do not quote the lesson number as a fact. A Flipkart answer can be right without their real image width. I match the file to the screen. The sample widths are a lesson.

This file is plain Node. A small screen takes a small file. These widths are a lesson, not a shop's real CDN size. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js ImageSrc.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function src(width) {
  if (width <= 400) return "img-400";
  if (width <= 800) return "img-800";
  return "img-1600";
}
console.log(src(360));
console.log(src(700));
console.log(src(1400));
```

**Expected output**

```output
img-400
img-800
img-1600
```

### 1.2 Alt

:::steps
title: Alt
subtitle: Like Flipkart and Alt
nodes: Name | Decor | Repeat
captions: product | empty | skip
pill: ok | focus
step: 1. Name | Alt is the product name. | focus: 0
step: 2. Decor | Only a decorative image may have empty alt. | focus: 1
step: 3. Repeat | If the name is beside it, alt does not repeat a long essay. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Alt text. Alt text is the name a product photo needs when the image does not load or is read aloud. Decorative art can be empty. A Flipkart shoe photo can use the shoe name as alt. Do not put the word image or a file name in alt. If the visible title already says the name, alt can be shorter, but it should not be missing on a product photo. When you speak, keep a product photo separate from decoration.

Say the trap out loud so you can hear it. Every image alt is the file name IMG_2048. A file name is not what the shopper came to buy. Use the product name. Leave alt empty only for decoration. A Flipkart listing should not announce a camera file name. Product photos get a name. Decorative images get an empty alt.

## 2. When to load

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles a product photo sent at screen size, and a checkout script kept off the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: When to load
subtitle: Like Flipkart showing why hero, lazy, and split differ
nodes: Hero | Below | Route
captions: eager | lazy | split
pill: ok | focus
step: 1. Hero | The hero is eager. | focus: 0
step: 2. Below | An image below is lazy. | focus: 1
step: 3. Route | Another route is split. | focus: 2
:::

### 2.1 Eager or lazy

:::steps
title: Eager or lazy
subtitle: Like Flipkart and Eager or lazy
nodes: Hero | Below | Route
captions: eager | lazy | split
pill: ok | focus
step: 1. Hero | The hero is eager. | focus: 0
step: 2. Below | An image below is lazy. | focus: 1
step: 3. Route | Another route is split. | focus: 2
:::

One case you can retell is enough to show that you understand Eager, lazy, split. Eager loads the hero now. Lazy waits for images below. Split waits to download code until that route opens. Flipkart prints eager, lazy, and split. Only one hero should be eager. A gallery under the fold is lazy. A widget image is lazy even if the script arrives later. When you speak, keep eager separate from lazy.

Write the wrong move down, then replace it. The hero is lazy, so the product photo pops in after the title. The first paint waited on a hint meant for images nobody has scrolled to. Mark the hero eager and the rest lazy. A Flipkart product photo should be the eager one. The hero is eager. Everything below can wait.

This file is plain Node. The hero is eager. An image below is lazy. Code for another route is split. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js LoadKind.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function load(kind) {
  if (kind === "hero") return "eager";
  if (kind === "below") return "lazy";
  if (kind === "route") return "split";
  return "rejected";
}
console.log(load("hero"));
console.log(load("below"));
console.log(load("route"));
```

**Expected output**

```output
eager
lazy
split
```

### 2.2 Priority

:::steps
title: Priority
subtitle: Like Flipkart and Priority
nodes: One | Rest | All
captions: hero | wait | none
pill: ok | focus
step: 1. One | One image gets priority. | focus: 0
step: 2. Rest | The rest wait. | focus: 1
step: 3. All | Giving it to all gives it to none. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is One priority. Priority is scarce. Mark the first-screen photo and leave the gallery alone. Flipkart's first product image can be eager while the colour thumbnails stay lazy. Do not also eager-load a banner, a widget, and every thumbnail. The same idea applies to scripts: one critical file, the rest later. When you speak, keep one hero separate from every image.

In review, hunt for this pattern first. The team marks every image eager so none of them feel slow. The browser then has no signal for what matters first. Pick the one photo on the first screen. A Flipkart gallery should not compete with the main photo. Priority is one image. The rest are lazy.

## 3. Layout and the bundle

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles a product photo sent at screen size, and a checkout script kept off the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Layout and the bundle
subtitle: Like Flipkart showing how to stop a jump and an extra script
nodes: Ratio | Text | Crop
captions: first | still | ok
pill: ok | focus
step: 1. Ratio | The ratio reserves space first. | focus: 0
step: 2. Text | The text does not jump. | focus: 1
step: 3. Crop | A wrong ratio can crop, not jump. | focus: 2
:::

### 3.1 The box

:::steps
title: The box
subtitle: Like Flipkart and The box
nodes: Ratio | Text | Crop
captions: first | still | ok
pill: ok | focus
step: 1. Ratio | The ratio reserves space first. | focus: 0
step: 2. Text | The text does not jump. | focus: 1
step: 3. Crop | A wrong ratio can crop, not jump. | focus: 2
:::

Reserved space is the idea to name first. Give the image box a width and a height, or an aspect ratio, before the file arrives. Then the text below stays put. A Flipkart price should not jump down when the shoe photo arrives. CSS width without a height still lets the box grow later. A wrong ratio may crop. That is better than moving the buy button. When you speak, keep a reserved box separate from a jump.

Retire this slip before it becomes a habit. The photo has no height, so the add button slides down as the image loads. The layout did not know the box size. Set the aspect ratio on the box. A Flipkart buy button should stay still while the photo loads. I reserve the box. The page does not jump when the file arrives.

### 3.2 The split

:::steps
title: The split
subtitle: Like Flipkart and The split
nodes: Here | Later | Share
captions: product | checkout | small
pill: ok | focus
step: 1. Here | The product page takes its own code. | focus: 0
step: 2. Later | Checkout code arrives later. | focus: 1
step: 3. Share | The shared bundle stays small. | focus: 2
:::

Give the picture a name before you touch the tools. The name is A route split. A route split downloads checkout when checkout opens. The product page does not pay for that code up front. Flipkart product should open without the payment form script. If every page imports the payment library, the split does nothing. Images and scripts are both bytes. Fix the one that blocks the first paint first. When you speak, keep the product page separate from checkout.

Say the trap out loud so you can hear it. The product page imports the card form so the button can preload it, and the bundle grows. The import put checkout into the first download. Load that module on the checkout route only. A Flipkart product view should not carry the card form. I split checkout off the product page. Shared code stays small.

## 4. How to say it

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. In this lesson, it handles a product photo sent at screen size, and a checkout script kept off the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: How to say it
subtitle: Like Flipkart showing how to say size, eager, and split
nodes: Size | When | Code
captions: screen | hero | split
pill: ok | focus
step: 1. Size | The file is near the screen. | focus: 0
step: 2. When | Only the hero is eager. | focus: 1
step: 3. Code | Another route is split. | focus: 2
:::

### 4.1 Three points

:::steps
title: Three points
subtitle: Like Flipkart and Three points
nodes: Size | When | Code
captions: screen | hero | split
pill: ok | focus
step: 1. Size | The file is near the screen. | focus: 0
step: 2. When | Only the hero is eager. | focus: 1
step: 3. Code | Another route is split. | focus: 2
:::

One case you can retell is enough to show that you understand Three points. Say the size rule, say eager versus lazy, and say which code waits for its route. Mention the reserved box if they ask about jump. Flipkart's two files cover the width label and the load label. Add alt for the product photo if they ask about the name. Do not quote a byte size for the company. When you speak, keep the rule separate from a byte count.

Write the wrong move down, then replace it. The answer lists image formats and never says what the shopper sees first. The first photo and the jump are the design. Start with the hero size, then lazy, then the box, then the split. A Flipkart shopper came for the product photo, not for a format name. The hero is sized and eager. The rest waits. The box does not jump.

### 4.2 The model

:::steps
title: The model
subtitle: Like Flipkart and The model
nodes: Labels | CDN | Comment
captions: file | real | node
pill: ok | focus
step: 1. Labels | The model prints a file label and a load label. | focus: 0
step: 2. CDN | A real CDN is a different system. | focus: 1
step: 3. Comment | The comment says plain Node. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The model. The files pick a lesson file name and a load kind. They do not upload an image. ImageSrc.js and LoadKind.js are the Flipkart lesson. img-400 is a label, not a real asset. In the app you would point src at a sized URL and set eager only on the hero. When you speak, keep the label separate from a CDN.

In review, hunt for this pattern first. img-1600 is described as Flipkart's production asset name. It is a lesson bucket. Say match the screen. Do not invent their file names. Flipkart is the picture of a product photo and a checkout route. The prints are lesson labels for size and loading, not a live CDN.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A small screen gets a small file. The sample widths are a lesson. | The original does not go to every phone.
line: The hero is eager. Images below are lazy. | Marking every image eager ends the priority.
line: I reserve width and height so the text does not jump. | CSS width alone lets the height arrive later.
line: Checkout code stays off the product page. | A shared import can waste the split.
line: A product photo alt is the product name. | A file name is not the alt.
line: I would measure the built file. I do not invent a byte count. | A lesson bucket is not the company CDN.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Size.** A sized file is the idea to name first. Pick the smallest file that still looks sharp at that width. The three names are lesson buckets, not a company's CDN. Flipkart prints img-400, img-800, and img-1600. A high density screen may want the next bucket. It still should not want the original camera file. Say you would measure the built file. Do not invent a byte count. When you speak, keep a sized file separate from the original.
- **2. When to load.** One case you can retell is enough to show that you understand Eager, lazy, split. Eager loads the hero now. Lazy waits for images below. Split waits to download code until that route opens. Flipkart prints eager, lazy, and split. Only one hero should be eager. A gallery under the fold is lazy. A widget image is lazy even if the script arrives later. When you speak, keep eager separate from lazy.
- **3. Layout and the bundle.** Reserved space is the idea to name first. Give the image box a width and a height, or an aspect ratio, before the file arrives. Then the text below stays put. A Flipkart price should not jump down when the shoe photo arrives. CSS width without a height still lets the box grow later. A wrong ratio may crop. That is better than moving the buy button. When you speak, keep a reserved box separate from a jump.
- **4. How to say it.** One case you can retell is enough to show that you understand Three points. Say the size rule, say eager versus lazy, and say which code waits for its route. Mention the reserved box if they ask about jump. Flipkart's two files cover the width label and the load label. Add alt for the product photo if they ask about the name. Do not quote a byte size for the company. When you speak, keep the rule separate from a byte count.

## Practice Questions

1. How does screen width choose the image file?

:::answer
**Answer:** A smaller width takes a smaller file. 360 is img-400, 700 is img-800, and 1400 is img-1600. These are lesson sizes.

1. 360 is img-400.
2. 700 is img-800.
3. 1400 is img-1600.

**Edges:** Do not turn a lesson width into a company CDN fact.
:::

2. Why do the hero and an image below load differently?

:::answer
**Answer:** The hero is eager because it is the first paint. An image below is lazy so the first download stays smaller.

1. hero is eager.
2. below is lazy.
3. route is split.

**Edges:** A lazy hero shows the first photo late.
:::

3. How do width and height save the layout?

:::answer
**Answer:** If the box has no size yet, text below jumps when the image arrives. Width and height reserve the space.

1. The box takes a height first.
2. The text stays in place.
3. A wrong ratio can crop, not jump.

**Edges:** Width in CSS alone still lets height arrive later.
:::

4. What does a route split remove from the bundle?

:::answer
**Answer:** A split brings another route's code when that route opens. The product page does not take the checkout script at the start.

1. route prints split.
2. Shared code is only what every page uses.
3. An image is a separate decision from the split.

**Edges:** A shared import wastes the split.
:::

5. What is the format decision?

:::answer
**Answer:** The original is often larger than the display. A display size and a modern format make a smaller file. The lesson is the rule, not a company byte count.

1. Pick a file near the display width.
2. Compress the hero. Do not blur it.
3. Alt text is the product name.

**Edges:** An empty alt is fine only when the image is decorative.
:::

6. What does priority mean here?

:::answer
**Answer:** Priority goes only to the image on the first screen. The rest stay lazy, or eager stops meaning anything.

1. One hero is eager.
2. A gallery below is lazy.
3. A widget image can be lazy too.

**Edges:** Giving every image priority gives none of them priority.
:::

## Assignment

Write one small file yourself today and run it. Print the image labels for widths 360, 700, and 1400. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Flipkart. It is your practice, so do not invent a private number.

## Q&A

:::qa
Why not send the large file to a phone?
---
The direct answer is this. A smaller width takes a smaller file. 360 is img-400, 700 is img-800, and 1400 is img-1600. These are lesson sizes. 360 is img-400. A small Flipkart scene makes the point concrete. 700 is img-800. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not turn a lesson width into a company CDN fact. It matters because a later review gets stuck on this part. 1400 is img-1600. If that part is missing, the happy path still sounds fine and the review fails later. When you send a product image, pick a size near the screen.
:::

:::qa
Why does lazy hurt the hero?
---
The direct answer is this. The hero is eager because it is the first paint. An image below is lazy so the first download stays smaller. hero is eager. A small Flipkart scene makes the point concrete. below is lazy. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A lazy hero shows the first photo late. It matters because a later review gets stuck on this part. route is split. If that part is missing, the happy path still sounds fine and the review fails later. When the image is in the viewport, keep it eager. The rest can be lazy.
:::

:::qa
Why does the page jump down when an image arrives?
---
The direct answer is this. If the box has no size yet, text below jumps when the image arrives. Width and height reserve the space. The box takes a height first. A small Flipkart scene makes the point concrete. The text stays in place. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Width in CSS alone still lets height arrive later. It matters because a later review gets stuck on this part. A wrong ratio can crop, not jump. If that part is missing, the happy path still sounds fine and the review fails later. When you place an image, give the aspect ratio first.
:::

:::qa
Why does the product page not need checkout code?
---
The direct answer is this. A split brings another route's code when that route opens. The product page does not take the checkout script at the start. route prints split. A small Flipkart scene makes the point concrete. Shared code is only what every page uses. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A shared import wastes the split. It matters because a later review gets stuck on this part. An image is a separate decision from the split. If that part is missing, the happy path still sounds fine and the review fails later. When code belongs to one route, keep it there.
:::

:::qa
Why not send the original photo as-is?
---
The direct answer is this. The original is often larger than the display. A display size and a modern format make a smaller file. The lesson is the rule, not a company byte count. Pick a file near the display width. A small Flipkart scene makes the point concrete. Compress the hero. Do not blur it. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. An empty alt is fine only when the image is decorative. It matters because a later review gets stuck on this part. Alt text is the product name. If that part is missing, the happy path still sounds fine and the review fails later. When it is a product photo, put the name in alt.
:::

:::qa
Why not mark every image eager?
---
The direct answer is this. Priority goes only to the image on the first screen. The rest stay lazy, or eager stops meaning anything. One hero is eager. A small Flipkart scene makes the point concrete. A gallery below is lazy. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Giving every image priority gives none of them priority. It matters because a later review gets stuck on this part. A widget image can be lazy too. If that part is missing, the happy path still sounds fine and the review fails later. When only one photo is the first paint, keep that one eager.
:::

