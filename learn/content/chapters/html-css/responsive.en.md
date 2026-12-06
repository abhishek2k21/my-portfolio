---
title: "Responsive pages"
slug: responsive
section: html-css
code: none
description: "Viewport, media queries, relative units, and mobile-first layout."
tags: [css, responsive, viewport, media-query]
---

## Introduction

Responsive means the layout changes with the screen, without taking zoom away from the user. A mobile browser used to assume old sites were about 980 pixels wide and then shrink them. The viewport meta stops that and sets the width to the device width. After that, CSS media queries say when one column should become two. Write the layout that works on a small screen first. The large screen adds to it.

Units are part of responsive too. px is fixed. rem is a multiple of the root font size, so if the user enlarges the font, spacing can enlarge too. em is a multiple of the current element's font. A percent is relative to the containing block. Giving an image max-width: 100% and height: auto is the cheapest fluid fix. Turning zoom off with user-scalable=no breaks accessibility. Do not write it.

## 1. The viewport

:::company
name: Uber
url: https://www.uber.com
hi: Uber jaisa ride card chhoti screen pe ek column aur badi screen pe do columns ho sakta hai. Yeh Uber ka private screen nahi hai, sirf seekhne ka example hai.
en: A ride card like Uber can be one column on a small screen and two columns on a large one. This is a teaching example, not a private screen from Uber.
:::

:::steps
title: The viewport
subtitle: Like Uber showing a phone width
nodes: Meta | Width | Scale
captions: head | device | 1
pill: ok | focus
step: 1. In the head | The viewport meta lives in the head. | focus: 0
step: 2. Match the device | width=device-width matches layout width to the screen. | focus: 1
step: 3. Start at scale 1 | initial-scale=1 starts zoom at 100 percent. | focus: 2
:::

### 1.1 device-width

:::steps
title: device-width
subtitle: Like Uber and device-width
nodes: Meta | Width | Scale
captions: head | device | 1
pill: ok | focus
step: 1. In the head | The viewport meta lives in the head. | focus: 0
step: 2. Match the device | width=device-width matches layout width to the screen. | focus: 1
step: 3. Start at scale 1 | initial-scale=1 starts zoom at 100 percent. | focus: 2
:::

The meta tag with name viewport and content width=device-width, initial-scale=1 belongs in the head. Without it, a mobile browser keeps a layout viewport near 980px and shrinks the page to fit. The text stops being comfortable to read. device-width matches the layout width to the device's CSS pixels. initial-scale 1 is the starting zoom. Those two values belong on almost every page. Do not put them in the body. meta is a head element, and it is void, as the first chapter said.

CSS pixels and the device's physical pixels can differ. A phone screen might be 1170 physical pixels wide and 390 CSS pixels wide. You think in CSS pixels. Media queries also use CSS pixels or rem. Do not chase physical pixels. Do not set initial-scale to 0.5 to shrink everything. The user will pinch zoom if you do not block it. maximum-scale=1 and user-scalable=no block zoom. For a low vision user, that breaks the page. Do not write them.

The viewport meta gives a mobile browser the device width. Without it, the browser assumes about 980px and zooms out. This file is not run.

```html RideCard.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ride card</title>
  <link rel="stylesheet" href="RideCard.css">
</head>
<body>
  <article class="stack">
    <h1>Ride card</h1>
    <img src="map.png" alt="A simple map sketch of a short ride">
    <p>Teaching card, not a live trip.</p>
  </article>
</body>
</html>
```

### 1.2 Zoom should remain

:::steps
title: Zoom should remain
subtitle: Like Uber and Zoom should remain
nodes: Pinch | Rem | No lock
captions: user | font | do not block
pill: ok | focus
step: 1. Pinch zoom | The user should be able to pinch zoom. | focus: 0
step: 2. Font settings | rem can follow the user's root font. | focus: 1
step: 3. Do not lock | maximum-scale 1 locks zoom. | focus: 2
:::

Zoom is an accessibility feature, not an extra. Many people enlarge a page up to 200 percent. If you lock maximum-scale, that text does not grow. Write the layout so that, as far as you can, 200 percent does not force a horizontal scroll. That is the WCAG idea of reflow: at a width of 320 CSS pixels, the content should still be readable as one column. You do not need to memorize the number every time. One column on a small screen and more on a large one is the practical shape of that idea.

A browser text-size setting can change the root font. If you write html { font-size: 16px; }, you can override that setting. It is better not to touch the root font, or to keep font-size: 100%. Then 1rem equals the user's default, often 16px when the user changed nothing. Writing spacing in rem too lets the layout breathe with both zoom and the font setting. If only the font is rem and the margin is px, the text grows and the boxes do not. That gets tight.

## 2. Media queries

:::company
name: Uber
url: https://www.uber.com
hi: Uber jaisa ride card chhoti screen pe ek column aur badi screen pe do columns ho sakta hai. Yeh Uber ka private screen nahi hai, sirf seekhne ka example hai.
en: A ride card like Uber can be one column on a small screen and two columns on a large one. This is a teaching example, not a private screen from Uber.
:::

:::steps
title: Media queries
subtitle: Like Uber showing one breakpoint
nodes: Base | Query | Add
captions: small | 40rem | columns
pill: ok | focus
step: 1. Small first | The base CSS is for the small screen. | focus: 0
step: 2. The query | min-width matches when the viewport is that wide or wider. | focus: 1
step: 3. Add columns | Inside the query you add columns. You do not rewrite the base. | focus: 2
:::

### 2.1 min-width

:::steps
title: min-width
subtitle: Like Uber and min-width
nodes: Base | Query | Add
captions: small | 40rem | columns
pill: ok | focus
step: 1. Small first | The base CSS is for the small screen. | focus: 0
step: 2. The query | min-width matches when the viewport is that wide or wider. | focus: 1
step: 3. Add columns | Inside the query you add columns. You do not rewrite the base. | focus: 2
:::

A media query is a condition. @media (min-width: 40rem) is true when the viewport is 40rem wide or wider. 40rem is 40 times the root font. If the root is 16px, that is about 640px. If the root grows, the breakpoint grows too, which is a good thing. This pattern is called mobile-first. Base rules, outside any query, are for the small screen: one column and a gap of 12px. Inside the query, the only change is what the large screen adds: two columns. Do not hide the small screen inside the query.

max-width is the reverse pattern, desktop-first. You write the large screen and then undo it for the small one. That can work, but the undo gets long. min-width additions stay short. Keep queries in source order, from a smaller breakpoint toward a larger one, so a later query can beat an earlier one at the same specificity. A query does not change specificity. .stack inside the query weighs the same as .stack outside it. The one that comes later wins when both match.

### 2.2 How many breakpoints

:::steps
title: How many breakpoints
subtitle: Like Uber and How many breakpoints
nodes: Content | One | More
captions: when it breaks | 40rem | only if needed
pill: ok | focus
step: 1. Watch the content | Add a breakpoint when the content breaks, not for a device name. | focus: 0
step: 2. Start with one | One query is often enough. | focus: 1
step: 3. Add only if needed | A second query waits until a third layout is truly different. | focus: 2
:::

A breakpoint is not a device name. Writing iPhone is the wrong target, because the next phone will have a different width. Watch the content. When a line in one column becomes very long, that is when a two-column breakpoint arrives. When two columns get tight, a third one arrives. The sample keeps a single query, at 40rem. That is enough for a ride card. A dashboard might need two. Each component can have its own breakpoint. Do not force one global 768px onto everything.

prefers-reduced-motion is also a media query, but it is not about width. It is a user setting. The accessibility chapter covers it. Width queries are for layout. A print query, @media print, also exists, where you drop backgrounds and keep text. At the start, screen min-width is enough. Resize the browser and watch the query become true and false. The devtools device toolbar changes the width. Opening the page once on a real phone is better, because the toolbar does not show touch and font completely.

Small screens get one column. After 40rem there are two columns. max-width 100 percent keeps the image inside its parent.

```css RideCard.css
.stack {
  display: grid;
  gap: 12px;
}
img {
  max-width: 100%;
  height: auto;
}
@media (min-width: 40rem) {
  .stack {
    grid-template-columns: 1fr 1fr;
  }
}
```

## 3. Relative units

:::company
name: Uber
url: https://www.uber.com
hi: Uber jaisa ride card chhoti screen pe ek column aur badi screen pe do columns ho sakta hai. Yeh Uber ka private screen nahi hai, sirf seekhne ka example hai.
en: A ride card like Uber can be one column on a small screen and two columns on a large one. This is a teaching example, not a private screen from Uber.
:::

:::steps
title: Relative units
subtitle: Like Uber showing a rem gap
nodes: rem | em | px
captions: root | local | fixed
pill: ok | focus
step: 1. Root | rem multiplies the html font size. | focus: 0
step: 2. Local | em multiplies the current element's font. | focus: 1
step: 3. Fixed | px grows with zoom but not with the root font setting. | focus: 2
:::

### 3.1 rem and em

:::steps
title: rem and em
subtitle: Like Uber and rem and em
nodes: rem | em | px
captions: root | local | fixed
pill: ok | focus
step: 1. Root | rem multiplies the html font size. | focus: 0
step: 2. Local | em multiplies the current element's font. | focus: 1
step: 3. Fixed | px grows with zoom but not with the root font setting. | focus: 2
:::

rem is the root em. 1.25rem is 1.25 times the root font. Writing heading and paragraph font-size, and a section gap, in rem builds one scale. em multiplies the current font. Padding of 0.5em inside a button grows with that button's own font. Nested em gets hard: a parent at 1.2em and a child at 1.2em become 1.44 together. So keep spacing that belongs to the page scale in rem. Keep spacing that belongs to this component's font in em.

px is fine when the thing really is fixed, such as a 1px hairline border. Locking a layout width in px breaks responsive. vw is 1 percent of the viewport width. 100vw sometimes creates a horizontal scroll because of the scrollbar, so 100% is better for a full page width. ch is the width of the zero character, which is useful for line length, such as max-width: 65ch to keep a paragraph readable. The sample gap is in px so the first example stays straight. In your assignment, switch it to rem.

### 3.2 Fluid images

:::steps
title: Fluid images
subtitle: Like Uber and Fluid images
nodes: img | max-width | height
captions: replaced | 100% | auto
pill: ok | focus
step: 1. The image | An img can display bigger than its container. | focus: 0
step: 2. Cap the width | max-width 100 percent keeps it inside the parent. | focus: 1
step: 3. Keep the ratio | height auto does not break the ratio. | focus: 2
:::

An image is a replaced element. Without CSS it displays at its intrinsic width, which can be bigger than the parent and can give the page a horizontal scroll. max-width: 100% stops it from growing past the parent's content box. height: auto keeps the height in ratio with the width. If you write only height 100%, the ratio can break. The sample does this. width and height attributes in HTML state the intrinsic ratio, so space is reserved before the image loads and the page does not jump. CSS makes them fluid.

srcset and sizes offer different file sizes, so a phone downloads a smaller file. That is the next step for performance. One src and max-width are enough for now. A CSS background-image is less predictable as a fluid image, because it is not content and it has no alt. An image that carries information should be an img. A decorative one can be a background. Responsive is where HTML and CSS meet: the viewport meta is HTML, the columns are CSS, and the image is both.

## 4. Mobile first

:::company
name: Uber
url: https://www.uber.com
hi: Uber jaisa ride card chhoti screen pe ek column aur badi screen pe do columns ho sakta hai. Yeh Uber ka private screen nahi hai, sirf seekhne ka example hai.
en: A ride card like Uber can be one column on a small screen and two columns on a large one. This is a teaching example, not a private screen from Uber.
:::

:::steps
title: Mobile first
subtitle: Like Uber showing from one column to two
nodes: One column | Readable | Then more
captions: default | line length | query
pill: ok | focus
step: 1. One column | The default is one column. | focus: 0
step: 2. Keep lines readable | Add a breakpoint before the line gets too long. | focus: 1
step: 3. Then more | The query only adds extra columns. | focus: 2
:::

### 4.1 The base is the small screen

:::steps
title: The base is the small screen
subtitle: Like Uber and The base is the small screen
nodes: One column | Readable | Then more
captions: default | line length | query
pill: ok | focus
step: 1. One column | The default is one column. | focus: 0
step: 2. Keep lines readable | Add a breakpoint before the line gets too long. | focus: 1
step: 3. Then more | The query only adds extra columns. | focus: 2
:::

Writing mobile-first does not mean fixing the phone later. It means writing the CSS that looks right with no query first. One column, a font someone can read, buttons a finger can press. Then a min-width query uses the space a large screen gives. If you design on a desktop and then build the phone with max-width, you often hide things. Hiding with display: none can remove content from the accessibility tree. In mobile-first you add. You do not remove.

When you test, start at 320 CSS pixels, then 768, then 1200. Those three widths show most bugs. Look for a horizontal scroll. If it is there, some fixed px width, some 100vw, or some image without max-width is the cause. Look for overlapping text. If it is there, a height is locked. Leave height to the content unless an animation asks for it. The sample article is a grid. On a small screen the rows stack. After 40rem there are two columns. The h1 and the image can become different cells. That is layout, not a zoom lock.

### 4.2 auto-fit without a query

:::steps
title: auto-fit without a query
subtitle: Like Uber and auto-fit without a query
nodes: minmax | auto-fit | Query still
captions: 12rem | drop empty | when layout changes
pill: ok | focus
step: 1. A minimum | minmax of 12rem keeps the track from getting smaller than that. | focus: 0
step: 2. Drop empty | auto-fit drops empty tracks and stretches the items. | focus: 1
step: 3. Query still exists | A query is still needed when the kind of layout changes, not only the column count. | focus: 2
:::

repeat(auto-fit, minmax(12rem, 1fr)) builds as many columns as fit. Each column wants at least 12rem and takes leftover space as 1fr. A 30rem container gets one or two columns. A 70rem container gets more. auto-fit collapses empty tracks. auto-fill keeps them. This pattern changes the column count without a media query. It is right when every item is the same kind, such as cards. It is wrong when a large screen needs a sidebar and a small screen needs a stack. That change of kind needs a query.

The sample uses a query on purpose, so you can read @media. You can try auto-fit in the assignment. Both tools can live on one page: page regions from a query, a card grid from auto-fit. The goal of responsive is not to cover a list of devices. The goal is that the content can be read at any width, with zoom, without a horizontal scroll. The viewport, one min-width query, rem, and a fluid image start that goal.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The viewport meta sets the width to the device width. | The viewport meta sets device width.
line: Do not turn zoom off. | Leave zoom on.
line: Write the small screen first, then min-width. | Small screen first, then min-width.
line: A rem follows the root font size. | rem follows the root font.
line: A fluid image uses max-width 100 percent and height auto. | Fluid image: max-width 100 percent, height auto.
line: Add a breakpoint when the content breaks. | Add a breakpoint when the content breaks.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The viewport.** The meta tag with name viewport and content width=device-width, initial-scale=1 belongs in the head. Without it, a mobile browser keeps a layout viewport near 980px and shrinks the page to fit. The text stops being comfortable to read. device-width matches the layout width to the device's CSS pixels. initial-scale 1 is the starting zoom. Those two values belong on almost every page. Do not put them in the body. meta is a head element, and it is void, as the first chapter said.
- **2. Media queries.** A media query is a condition. @media (min-width: 40rem) is true when the viewport is 40rem wide or wider. 40rem is 40 times the root font. If the root is 16px, that is about 640px. If the root grows, the breakpoint grows too, which is a good thing. This pattern is called mobile-first. Base rules, outside any query, are for the small screen: one column and a gap of 12px. Inside the query, the only change is what the large screen adds: two columns. Do not hide the small screen inside the query.
- **3. Relative units.** rem is the root em. 1.25rem is 1.25 times the root font. Writing heading and paragraph font-size, and a section gap, in rem builds one scale. em multiplies the current font. Padding of 0.5em inside a button grows with that button's own font. Nested em gets hard: a parent at 1.2em and a child at 1.2em become 1.44 together. So keep spacing that belongs to the page scale in rem. Keep spacing that belongs to this component's font in em.
- **4. Mobile first.** Writing mobile-first does not mean fixing the phone later. It means writing the CSS that looks right with no query first. One column, a font someone can read, buttons a finger can press. Then a min-width query uses the space a large screen gives. If you design on a desktop and then build the phone with max-width, you often hide things. Hiding with display: none can remove content from the accessibility tree. In mobile-first you add. You do not remove.

## Practice Questions

1. What does the viewport meta fix?

:::answer
**Answer:** It tells a mobile browser to use the device width instead of a 980px layout viewport.

1. Write it in the head.
2. width=device-width and initial-scale=1 are enough.
3. CSS pixels are not physical pixels.

**Edges:** user-scalable=no blocks zoom. Do not write it.
:::

2. Why is a min-width query mobile-first?

:::answer
**Answer:** The base CSS is the small screen. The query only adds for a wider screen.

1. 40rem is 40 times the root font.
2. Specificity does not change inside a query.
3. A later query wins at the same weight.

**Edges:** max-width is desktop-first and makes the undo long.
:::

3. What is the difference between rem and em?

:::answer
**Answer:** rem multiplies the root font. em multiplies the current element's font.

1. Nested em compounds.
2. Keep page spacing in rem.
3. html font-size 16px can override the user setting.

**Edges:** A 1px border is fine. Do not lock layout width in px.
:::

4. How do you keep an image fluid?

:::answer
**Answer:** max-width 100 percent and height auto.

1. Without it, the intrinsic width can cause a scroll.
2. HTML width and height reserve the ratio.
3. An informational image is an img, not a background.

**Edges:** height 100 percent alone can break the ratio.
:::

5. When can auto-fit replace a query?

:::answer
**Answer:** When the items are the same kind and only the column count changes.

1. minmax sets the minimum.
2. auto-fit drops empty tracks.
3. A sidebar versus a stack still needs a query.

**Edges:** auto-fill keeps empty tracks.
:::

6. What is the first suspect for a horizontal scroll?

:::answer
**Answer:** A fixed px width, 100vw, or an image without max-width.

1. Check at 320, 768, and 1200.
2. A locked height can overlap.
3. Also try zoom at 200 percent.

**Edges:** Hiding content with display none can remove it from the tree.
:::

## Assignment

In RideCard.html add the viewport meta with width device-width and initial-scale 1, and no maximum-scale. Inside an article.stack put a heading, an image, and a paragraph. In CSS make the base grid one column with a gap of 0.75rem. At min-width 40rem switch to two columns. On the image set max-width 100 percent and height auto. Look at the browser at 320px and at 800px. Then zoom the page to 200 percent and look for a horizontal scroll. In the assignment note, write why the breakpoint is in rem and why you did not write user-scalable no.

## Q&A

:::qa
How does a phone show a page without the viewport meta?
---
It assumes a layout viewport near 980px and shrinks the page. The text becomes small. width=device-width matches the layout to the device's CSS pixels.

initial-scale 1 is the starting zoom. maximum-scale or user-scalable no block zoom. Do not write them. The meta belongs in the head.
:::

:::qa
What is the order of mobile-first CSS?
---
First write the rules that are right on a small screen with no query. Then min-width queries add things for a wider screen. Undoing with max-width is desktop-first.

A query does not change specificity. If the selector is the same, the later declaration wins. Write queries from smaller toward larger.
:::

:::qa
Why not lock 40rem into px?
---
rem grows with the root font. If the user enlarges the font, the breakpoint grows too, so the layout stays with it. 640px matches only when the root is 16px.

font-size 16px on html can override the user's setting. Leave the root at 100 percent. Keep only a hairline border in px.
:::

:::qa
What are the two CSS properties for a fluid image?
---
max-width 100 percent keeps the image inside the parent. height auto saves the ratio. The HTML width and height attributes reserve space before the load.

srcset is the next step for different file sizes. A picture that carries information should be an img, not a background, because that is where alt lives.
:::

:::qa
How do you choose between auto-fit and a media query?
---
auto-fit changes the column count of same-kind cards to fit the container. minmax gives the minimum. auto-fit drops empty tracks.

When the kind of layout changes, such as a sidebar appearing, you need a media query. Both can live together on one page.
:::

:::qa
How do you hunt a horizontal scroll?
---
Look at 320, 768, and 1200 CSS pixels, and also at 200 percent zoom. The suspects are a fixed width, 100vw, and an image without max-width.

The suspect for overlap is a locked height. Do not remove content with display none only for the small screen, because it leaves the accessibility tree.
:::

