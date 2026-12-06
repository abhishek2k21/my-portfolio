---
title: "The critical rendering path"
slug: critical-rendering-path
section: browser-a11y
code: js
description: "The critical rendering path is the work before the first paint. Without the DOM and CSS, paint stays blocked or rejected. display-none is outside the render tree. Layout finds size, and paint fills pixels. Critical CSS should stay small."
tags: [crp, render-tree, layout, paint]
---

## Introduction

The critical rendering path is the idea to name first. The critical rendering path is the work the browser must finish before the first paint: HTML into a DOM, CSS into a CSSOM, a render tree, layout, then paint. An Amazon product page prints paint when both exist, blocked without CSS, and rejected without a DOM. display-none stays out of the render tree. An image can stay in and still jump layout if its box has no size. A colour change is often paint only. A width change runs layout again. Do not invent a company paint time. When you speak, keep layout separate from paint.

Retire this slip before it becomes a habit. A huge stylesheet and a blocking script sit on the path, so the product title waits. The first paint needed files that were not the title. Keep critical CSS small and defer scripts that can wait. Amazon should paint the product title without waiting on a reviews widget. I shorten the path to the first paint. Extra files wait.

## 1. Up to paint

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a product page painted after CSS arrives, and a hidden node kept out of the tree. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Up to paint
subtitle: Like Amazon showing how css and the dom unlock paint
nodes: Ready | Wait | None
captions: paint | css | dom
pill: ok | focus
step: 1. Ready | When both exist the result is paint. | focus: 0
step: 2. Wait | Without CSS it is blocked. | focus: 1
step: 3. None | Without the DOM it is rejected. | focus: 2
:::

### 1.1 The gate

:::steps
title: The gate
subtitle: Like Amazon and The gate
nodes: Ready | Wait | None
captions: paint | css | dom
pill: ok | focus
step: 1. Ready | When both exist the result is paint. | focus: 0
step: 2. Wait | Without CSS it is blocked. | focus: 1
step: 3. None | Without the DOM it is rejected. | focus: 2
:::

The gate is the idea to name first. Paint needs a DOM and CSS. Missing CSS is blocked. Missing DOM is rejected because there is nothing to show. Amazon prints paint, blocked, and rejected. The browser waits on CSS so it does not paint a broken page and then jump. Critical CSS is the part of that wait you can shrink. When you speak, keep blocked separate from paint.

Retire this slip before it becomes a habit. The page paints with no CSS, then the real rules arrive and every box jumps. The gate was skipped. Keep CSS render-blocking for the first screen, and keep that file small. An Amazon title should not flash unstyled and then jump. I wait for CSS, and I keep that CSS small.

This file is plain Node. When both the DOM and CSS exist the result is paint. Without CSS it is blocked. Without the DOM it is rejected. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js PaintGate.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function frame(css, dom) {
  if (!dom) return "rejected";
  if (!css) return "blocked";
  return "paint";
}
console.log(frame(true, true));
console.log(frame(false, true));
console.log(frame(true, false));
```

**Expected output**

```output
paint
blocked
rejected
```

### 1.2 A shorter path

:::steps
title: A shorter path
subtitle: Like Amazon and A shorter path
nodes: CSS | Script | Hero
captions: small | defer | early
pill: ok | focus
step: 1. CSS | Critical CSS stays small. | focus: 0
step: 2. Script | An extra script is deferred. | focus: 1
step: 3. Hero | The hero arrives early. | focus: 2
:::

Give the picture a name before you touch the tools. The name is A shorter path. Shrink the files that sit before paint. Defer what is not on the first screen. Send the hero early. Amazon can paint the product with a small stylesheet and a deferred reviews script. Calling every file critical makes the path longer, not safer. One preload for the hero is enough. When you speak, keep critical CSS separate from a deferred script.

Say the trap out loud so you can hear it. The reviews widget is in the critical CSS and a blocking script. The first paint waited on a section below the product. Move that widget off the path. An Amazon product title should not wait on reviews. The path is only what the first paint needs.

## 2. The render tree

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a product page painted after CSS arrives, and a hidden node kept out of the tree. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: The render tree
subtitle: Like Amazon showing how a hidden node stays out of the tree
nodes: Show | Hide | Image
captions: h1 | none | img
pill: ok | focus
step: 1. Show | h1 stays in the tree. | focus: 0
step: 2. Hide | display-none is outside. | focus: 1
step: 3. Image | img can be in the tree. | focus: 2
:::

### 2.1 Visible

:::steps
title: Visible
subtitle: Like Amazon and Visible
nodes: Show | Hide | Image
captions: h1 | none | img
pill: ok | focus
step: 1. Show | h1 stays in the tree. | focus: 0
step: 2. Hide | display-none is outside. | focus: 1
step: 3. Image | img can be in the tree. | focus: 2
:::

One case you can retell is enough to show that you understand The render tree. The render tree keeps nodes that can be shown. display-none is removed. An empty visible list is empty. Amazon prints html>body>h1, empty, and html>body>img. visibility hidden is still in the tree and still takes space. display none does not. The accessibility tree is a different tree. This one is about pixels. When you speak, keep the render tree separate from the DOM.

Write the wrong move down, then replace it. A hidden banner uses visibility hidden and still pushes the product down. The box was still in the render tree. Use display none when the box should not take space. An Amazon promo that is closed should not leave a gap above the product. display none leaves the render tree. visibility hidden keeps the box.

This file is plain Node. display-none is outside the render tree. If everything is hidden the result is empty. An image can stay in the tree. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js RenderTree.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function render(nodes) {
  const visible = nodes.filter((node) => node !== "display-none");
  if (!visible.length) return "empty";
  return visible.join(">");
}
console.log(render(["html", "body", "display-none", "h1"]));
console.log(render(["display-none"]));
console.log(render(["html", "body", "img"]));
```

**Expected output**

```output
html>body>h1
empty
html>body>img
```

### 2.2 An image

:::steps
title: An image
subtitle: Like Amazon and An image
nodes: In | Box | Jump
captions: tree | ratio | layout
pill: ok | focus
step: 1. In | An image can be part of the tree. | focus: 0
step: 2. Box | A ratio reserves space first. | focus: 1
step: 3. Jump | Without a size, layout runs again. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is An image box. An image in the render tree still needs a box size. Without it, the file's arrival runs layout again and moves the text. An Amazon price should stay still while the product photo loads. A late hero can mean paint already happened and the photo is still missing. Give the ratio in the box, not after the download. When you speak, keep the box separate from the file.

In review, hunt for this pattern first. The buy button slides down the page when the product photo finally arrives. Layout did not know the height of the image box ahead of time. Reserve the aspect ratio on the box before the file downloads. Amazon checkout should not jump because a photo had no size. I reserve the image box so layout does not run again when the file arrives.

## 3. Layout and paint

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a product page painted after CSS arrives, and a hidden node kept out of the tree. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Layout and paint
subtitle: Like Amazon showing why size and colour are different work
nodes: Layout | Paint | Cheap
captions: size | pixels | colour
pill: ok | focus
step: 1. Layout | Layout finds size and place. | focus: 0
step: 2. Paint | Paint fills pixels. | focus: 1
step: 3. Cheap | Colour is often only paint. | focus: 2
:::

### 3.1 Two phases

:::steps
title: Two phases
subtitle: Like Amazon and Two phases
nodes: Layout | Paint | Cheap
captions: size | pixels | colour
pill: ok | focus
step: 1. Layout | Layout finds size and place. | focus: 0
step: 2. Paint | Paint fills pixels. | focus: 1
step: 3. Cheap | Colour is often only paint. | focus: 2
:::

Layout and paint is the idea to name first. Layout computes boxes. Paint fills them. Changing width runs layout. Changing colour often does not. Amazon can recolour a badge without moving the product title. Reading layout in a loop, such as offsetWidth during scroll, forces extra layout. Prefer transform for motion so the boxes stay put. When you speak, keep layout separate from paint.

Retire this slip before it becomes a habit. A scroll handler reads the box size and writes it back, so the page stutters. Layout was forced on every scroll. Read once, or animate with transform. An Amazon gallery scroll should not measure every card on each tick. I avoid layout on scroll. Colour can repaint. Size should not change every frame.

### 3.2 Measure

:::steps
title: Measure
subtitle: Like Amazon and Measure
nodes: Step | Trace | Guess
captions: name | real | no
pill: ok | focus
step: 1. Step | Name the step first. | focus: 0
step: 2. Trace | A real time comes from a trace. | focus: 1
step: 3. Guess | A guess is not a metric. | focus: 2
:::

Give the picture a name before you touch the tools. The name is A trace. A trace shows whether you waited on HTML, CSS, layout, or the hero. A guessed millisecond is not a trace. For an Amazon page I would trace the stylesheet and the hero, not invent a paint time. Public docs describe the path. They do not give this shop a private number. Say blocked versus paint, then what you would remove from the path. When you speak, keep a trace separate from a guess.

Say the trap out loud so you can hear it. The answer says the product paints in 90 milliseconds. That number was not measured here. Name the gate: DOM, CSS, tree, layout, paint. An Amazon explanation is clearer as blocked versus paint. I name the phase. I do not invent a paint time.

## 4. How to say it

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a product page painted after CSS arrives, and a hidden node kept out of the tree. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: How to say it
subtitle: Like Amazon showing how to say the path in three points
nodes: Gate | Tree | Phase
captions: css | hide | two
pill: ok | focus
step: 1. Gate | Paint needs the DOM and CSS. | focus: 0
step: 2. Tree | display none is outside the tree. | focus: 1
step: 3. Phase | Layout and paint are different. | focus: 2
:::

### 4.1 Three points

:::steps
title: Three points
subtitle: Like Amazon and Three points
nodes: Gate | Tree | Phase
captions: css | hide | two
pill: ok | focus
step: 1. Gate | Paint needs the DOM and CSS. | focus: 0
step: 2. Tree | display none is outside the tree. | focus: 1
step: 3. Phase | Layout and paint are different. | focus: 2
:::

One case you can retell is enough to show that you understand Three points. Say the gate, say what leaves the render tree, and say layout versus paint. Amazon's two files show the gate and the visible path. Mention a reserved image box if they ask about jump. Do not quote a millisecond. When you speak, keep the path separate from a number.

Write the wrong move down, then replace it. The answer names a tool and never says why CSS blocks paint. The reason is the unstyled jump. Say blocked until CSS, then a small critical file. An Amazon answer should mention the product title waiting on CSS. Paint waits for CSS. I keep that CSS small. Layout is not the same as paint.

### 4.2 The model

:::steps
title: The model
subtitle: Like Amazon and The model
nodes: Labels | Browser | Comment
captions: gate | real | node
pill: ok | focus
step: 1. Labels | The model prints the gate and the tree. | focus: 0
step: 2. Browser | A real layout engine is separate. | focus: 1
step: 3. Comment | The comment says plain Node. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The model. The files print paint or blocked, and which nodes stay visible. They do not lay out pixels. PaintGate.js and RenderTree.js are the Amazon lesson. html>body>h1 is a lesson path, not a real DOM dump. In a browser the same rules decide the first paint. When you speak, keep the label separate from a pixel.

In review, hunt for this pattern first. blocked is described as Amazon's production paint status. It is a lesson label. Say the gate. Do not invent their trace. Amazon is the picture of a product page that should paint after a small CSS file. The prints are lesson labels for the rendering path, not a live trace.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The critical path is HTML, CSS, the render tree, layout, then paint. | Without CSS, paint stays blocked.
line: display none leaves the render tree. visibility hidden keeps the box. | The two ways of hiding are different.
line: Layout finds size. Paint fills pixels. | When width changes, layout runs again.
line: I keep critical CSS small and I defer extra scripts. | Not every file is critical.
line: An image needs a box size or the text jumps. | A late hero can mean paint already happened.
line: I name the phase. I do not invent a paint time. | A guessed millisecond is not a trace.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Up to paint.** The gate is the idea to name first. Paint needs a DOM and CSS. Missing CSS is blocked. Missing DOM is rejected because there is nothing to show. Amazon prints paint, blocked, and rejected. The browser waits on CSS so it does not paint a broken page and then jump. Critical CSS is the part of that wait you can shrink. When you speak, keep blocked separate from paint.
- **2. The render tree.** One case you can retell is enough to show that you understand The render tree. The render tree keeps nodes that can be shown. display-none is removed. An empty visible list is empty. Amazon prints html>body>h1, empty, and html>body>img. visibility hidden is still in the tree and still takes space. display none does not. The accessibility tree is a different tree. This one is about pixels. When you speak, keep the render tree separate from the DOM.
- **3. Layout and paint.** Layout and paint is the idea to name first. Layout computes boxes. Paint fills them. Changing width runs layout. Changing colour often does not. Amazon can recolour a badge without moving the product title. Reading layout in a loop, such as offsetWidth during scroll, forces extra layout. Prefer transform for motion so the boxes stay put. When you speak, keep layout separate from paint.
- **4. How to say it.** One case you can retell is enough to show that you understand Three points. Say the gate, say what leaves the render tree, and say layout versus paint. Amazon's two files show the gate and the visible path. Mention a reserved image box if they ask about jump. Do not quote a millisecond. When you speak, keep the path separate from a number.

## Practice Questions

1. What is the critical rendering path?

:::answer
**Answer:** The critical rendering path is the work before the first paint: HTML, CSS, the render tree, layout, then paint.

1. DOM and CSS together become paint.
2. Without CSS it is blocked.
3. Without the DOM it is rejected.

**Edges:** Extra CSS makes this path longer.
:::

2. How is the render tree different from the DOM?

:::answer
**Answer:** The render tree is the nodes that can show. display-none can stay in the DOM and still be outside the tree.

1. html>body>h1 is the visible path.
2. Only display-none is empty.
3. img can stay in the tree.

**Edges:** visibility hidden reserves space, and display none does not.
:::

3. What is the difference between layout and paint?

:::answer
**Answer:** Layout finds the size and place of boxes. Paint fills those boxes with pixels. When a size changes, layout runs again.

1. First the tree, then layout, then paint.
2. A colour change is often only paint.
3. A width change causes layout.

**Edges:** Layout on every scroll is expensive.
:::

4. Why is CSS render-blocking?

:::answer
**Answer:** Without CSS the paint would look wrong and then jump. That is why the result stays blocked until CSS arrives.

1. A frame with css false is blocked.
2. Critical CSS should be small.
3. CSS for a lower page can arrive later.

**Edges:** A very large CSS file holds the first paint.
:::

5. What does an image do in the render tree?

:::answer
**Answer:** An image can be in the tree. If the box has no height yet, layout runs again when the file arrives and the text jumps.

1. html>body>img keeps the image in the tree.
2. A ratio reserves the space first.
3. A jump can move the buy button.

**Edges:** If the hero image is late, paint can happen and the photo still cannot.
:::

6. How do you shorten the path?

:::answer
**Answer:** Keep critical CSS small, remove a blocking script, and send the hero early. What is not on the first screen arrives later.

1. That is the gap between blocked and paint.
2. A defer script keeps parse open.
3. One hero preload is enough.

**Edges:** Calling everything critical makes the path longer.
:::

## Assignment

Write one small file yourself today and run it. Print the labels for CSS true, CSS false, and a missing DOM. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Amazon. It is your practice, so do not invent a private number.

## Q&A

:::qa
Which files are required before paint?
---
The direct answer is this. The critical rendering path is the work before the first paint: HTML, CSS, the render tree, layout, then paint. DOM and CSS together become paint. A small Amazon scene makes the point concrete. Without CSS it is blocked. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Extra CSS makes this path longer. It matters because a later review gets stuck on this part. Without the DOM it is rejected. If that part is missing, the happy path still sounds fine and the review fails later. When the first paint is late, look at the files on this path.
:::

:::qa
Why does a display none node not paint?
---
The direct answer is this. The render tree is the nodes that can show. display-none can stay in the DOM and still be outside the tree. html>body>h1 is the visible path. A small Amazon scene makes the point concrete. Only display-none is empty. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. visibility hidden reserves space, and display none does not. It matters because a later review gets stuck on this part. img can stay in the tree. If that part is missing, the happy path still sounds fine and the review fails later. When you hide a node, know whether it keeps its space.
:::

:::qa
What runs again when a size changes?
---
The direct answer is this. Layout finds the size and place of boxes. Paint fills those boxes with pixels. When a size changes, layout runs again. First the tree, then layout, then paint. A small Amazon scene makes the point concrete. A colour change is often only paint. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Layout on every scroll is expensive. It matters because a later review gets stuck on this part. A width change causes layout. If that part is missing, the happy path still sounds fine and the review fails later. When you animate, avoid layout and consider a transform.
:::

:::qa
Why does the browser hold paint without CSS?
---
The direct answer is this. Without CSS the paint would look wrong and then jump. That is why the result stays blocked until CSS arrives. A frame with css false is blocked. A small Amazon scene makes the point concrete. Critical CSS should be small. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A very large CSS file holds the first paint. It matters because a later review gets stuck on this part. CSS for a lower page can arrive later. If that part is missing, the happy path still sounds fine and the review fails later. When the first screen has its own rules, send those early.
:::

:::qa
How does an image without a size move layout?
---
The direct answer is this. An image can be in the tree. If the box has no height yet, layout runs again when the file arrives and the text jumps. html>body>img keeps the image in the tree. A small Amazon scene makes the point concrete. A ratio reserves the space first. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. If the hero image is late, paint can happen and the photo still cannot. It matters because a later review gets stuck on this part. A jump can move the buy button. If that part is missing, the happy path still sounds fine and the review fails later. When there is a product photo, give the size first.
:::

:::qa
Which file do you remove for the first paint?
---
The direct answer is this. Keep critical CSS small, remove a blocking script, and send the hero early. What is not on the first screen arrives later. That is the gap between blocked and paint. A small Amazon scene makes the point concrete. A defer script keeps parse open. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Calling everything critical makes the path longer. It matters because a later review gets stuck on this part. One hero preload is enough. If that part is missing, the happy path still sounds fine and the review fails later. When a file is not on the first paint, take it off the path.
:::

