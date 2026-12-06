---
title: "Flex layout"
slug: layout-flex
section: html-css
code: none
description: "Flex container, axes, grow shrink basis, and alignment from zero."
tags: [css, flexbox, layout, gap]
---

## Introduction

Flexbox is layout in one direction. You write display: flex on the container, and its direct children become flex items. They sit in a line on the main axis. The other direction is the cross axis, which is for alignment. This is different from block flow. Margins of flex items do not collapse. Gap always adds. That is why three things in a cart can sit in one row with an even gap, without floats.

The HTML inside a flex container stays what it was. A list is still a list, even if list-style: none removes the bullets. CSS changes the look, not the meaning of ul. The flex shorthand gives items a size: grow, shrink, and basis. flex: 1 means 1 1 0%, grow one, shrink one, basis zero. This chapter explains those three numbers separately, so you do not copy the shorthand blind.

## 1. The flex container

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon jaisa cart row items ko ek line mein flex se baithata hai. Yeh Amazon ka private layout nahi hai, sirf seekhne ka example hai.
en: A cart row like Amazon can seat items on one line with flex. This is a teaching example, not a private layout from Amazon.
:::

:::steps
title: The flex container
subtitle: Like Amazon showing a cart row
nodes: Container | Items | List
captions: flex | children | still a list
pill: ok | focus
step: 1. On the parent | display flex goes on the parent, not on the children. | focus: 0
step: 2. Direct children | Only direct children become flex items. | focus: 1
step: 3. Meaning stays | The ul stays a list. | focus: 2
:::

### 1.1 display flex

:::steps
title: display flex
subtitle: Like Amazon and display flex
nodes: Container | Items | List
captions: flex | children | still a list
pill: ok | focus
step: 1. On the parent | display flex goes on the parent, not on the children. | focus: 0
step: 2. Direct children | Only direct children become flex items. | focus: 1
step: 3. Meaning stays | The ul stays a list. | focus: 2
:::

display: flex turns that element into a flex container. Only its direct children become flex items. If you put a span inside an li, the span is not the flex item. The li is. The container's default direction is row, so items sit in one line from left to right, following the writing mode. flex-direction: column stacks them from top to bottom. The reverse values flip the visual order. Do not change the DOM order only with reverse, because a screen reader reads DOM order.

The default margin and padding of ul push the row inward. The sample sets them to zero and removes the bullets. That is only appearance. The list semantics remain. gap: 12px sits between the items. Gap is not margin. It does not collapse, not in flex and not in grid. You do not need to add each item's margin to its neighbor. Gap is a property of the container. justify-content: space-between also pushes items apart, but it shares extra space between them, not outside the edges. Gap still sits there too.

This is one row of three items, inside a list. CSS turns them into flex items. The file is not run.

```html CartRow.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Cart row</title>
  <link rel="stylesheet" href="CartRow.css">
</head>
<body>
  <ul class="row">
    <li>Phone</li>
    <li>Cover</li>
    <li>Cable</li>
  </ul>
</body>
</html>
```

### 1.2 Two axes

:::steps
title: Two axes
subtitle: Like Amazon and Two axes
nodes: Main | Cross | Direction
captions: line | across | row or column
pill: ok | focus
step: 1. Main axis | The main axis is the direction of the line. | focus: 0
step: 2. Cross axis | The cross axis is perpendicular to it. | focus: 1
step: 3. Direction swaps them | With column, the main axis becomes vertical. | focus: 2
:::

In a row, the main axis is horizontal and the cross axis is vertical. In a column, they swap. justify-content always works on the main axis. align-items always works on the cross axis, inside one line. So in a row, justify is left and right, and align is up and down. In a column, justify becomes up and down. People often assume align-items is horizontal. It is horizontal only when the main axis is vertical. The axis name follows the direction. The job of the property does not change.

Common values of justify-content: flex-start packs items at the start, center puts them in the middle, and flex-end packs them at the end. space-between pins the first and last items to the edges and shares leftover space between them. space-around gives space on both sides of each item, with half of that at the edges. space-evenly treats the edges as equal too. The sample uses space-between, and it also has gap. On a short row the two effects mix. Do not blindly add both for one job. Gap is fixed. space-between is about leftover space.

## 2. Grow, shrink, and basis

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon jaisa cart row items ko ek line mein flex se baithata hai. Yeh Amazon ka private layout nahi hai, sirf seekhne ka example hai.
en: A cart row like Amazon can seat items on one line with flex. This is a teaching example, not a private layout from Amazon.
:::

:::steps
title: Grow, shrink, and basis
subtitle: Like Amazon showing three equal tiles
nodes: Basis | Grow | Shrink
captions: start size | extra | squeeze
pill: ok | focus
step: 1. Start size | basis is the starting main size. | focus: 0
step: 2. Extra space | grow is the share of leftover space. | focus: 1
step: 3. Squeeze | shrink is how much it gives up when space is tight. | focus: 2
:::

### 2.1 Three numbers

:::steps
title: Three numbers
subtitle: Like Amazon and Three numbers
nodes: Basis | Grow | Shrink
captions: start size | extra | squeeze
pill: ok | focus
step: 1. Start size | basis is the starting main size. | focus: 0
step: 2. Extra space | grow is the share of leftover space. | focus: 1
step: 3. Squeeze | shrink is how much it gives up when space is tight. | focus: 2
:::

The flex shorthand takes three values: grow, shrink, and basis. flex: 1 1 0% means grow 1, shrink 1, and basis 0%. Basis is the size the flex algorithm starts from, before the item's content, in this shorthand. Grow says what share of extra free space the item takes. If three items all have grow 1, the extra space is shared equally. Shrink runs when the items' total is bigger than the container. Shrink 0 means the item will not squeeze. flex: none is 0 0 auto, no grow, no shrink, basis auto.

flex: 1 is one number, so the spec reads it as 1 1 0%. People treat it as only grow and assume basis auto. That other one is flex: auto, which is 1 1 auto. Basis auto starts from the item's width or its content size. Basis 0% gives every item the same start, then grow pulls them equal. For cart tiles, flex: 1 or the full 1 1 0% is right when you want equal columns. When the size should follow the content, think basis auto.

### 2.2 min-width auto

:::steps
title: min-width auto
subtitle: Like Amazon and min-width auto
nodes: Content | min-width | 0
captions: long word | default stop | allow shrink
pill: ok | focus
step: 1. Long content | A long word can make the item wider than the container. | focus: 0
step: 2. Default minimum | min-width auto stops shrink from going below the content. | focus: 1
step: 3. Allow shrink | min-width 0 lets the item shrink. | focus: 2
:::

A flex item's default min-width is auto. That means the item does not want to be smaller than its content, even with shrink 1. A long URL, or one word with no spaces, makes the row overflow. The sample sets min-width: 0 for that reason. Now shrink can actually work. Cutting the text still needs overflow: hidden separately. min-width 0 only removes the minimum. This bug is very common when the row still spills after you wrote flex: 1. Look at the minimum first, then the basis.

On the height side, min-height: auto does the same job when the main axis is vertical, or when align stretch changes the height. In a column layout, long content will refuse to shrink the column. min-height: 0 is the fix there when you want a scroll inside the box. Understand this minimum before you replace flex with grid. Grid also overflows from minmax and from min-width auto. The pattern is the same: the default minimum protects the content, and you set it to zero when the container should win.

display flex goes on the container. gap adds 12px and does not collapse. flex 1 1 0% shares leftover space across the items.

```css CartRow.css
.row {
  display: flex;
  gap: 12px;
  justify-content: space-between;
  align-items: center;
  list-style: none;
  margin: 0;
  padding: 0;
}
.row > li {
  flex: 1 1 0%;
  min-width: 0;
  padding: 12px;
  background: #f3f4f6;
}
```

## 3. Alignment and wrap

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon jaisa cart row items ko ek line mein flex se baithata hai. Yeh Amazon ka private layout nahi hai, sirf seekhne ka example hai.
en: A cart row like Amazon can seat items on one line with flex. This is a teaching example, not a private layout from Amazon.
:::

:::steps
title: Alignment and wrap
subtitle: Like Amazon showing a wrapped row
nodes: stretch | center | start
captions: default | middle | top
pill: ok | focus
step: 1. Stretch | The default stretch fills the cross size. | focus: 0
step: 2. Center | center puts the item in the middle of the cross axis. | focus: 1
step: 3. Start | flex-start puts the item at the cross start. | focus: 2
:::

### 3.1 align-items

:::steps
title: align-items
subtitle: Like Amazon and align-items
nodes: stretch | center | start
captions: default | middle | top
pill: ok | focus
step: 1. Stretch | The default stretch fills the cross size. | focus: 0
step: 2. Center | center puts the item in the middle of the cross axis. | focus: 1
step: 3. Start | flex-start puts the item at the cross start. | focus: 2
:::

align-items is cross-axis alignment inside one line. The default is stretch. If the item's cross size is auto, it takes the full height of the line, in a row. The sample uses center, so the text stays vertically in the middle when the line is tall. flex-start keeps it at the top, in the row case. baseline lines up the text baseline, which helps with different font sizes. To treat one item differently, write align-self on that item. It overrides the container's align-items for that one item.

align-content works when there are several lines. It distributes the lines on the container's cross axis. On a single line, align-content has nothing to show. Do not mix up justify-content and align-items. Write the direction first, then ask which axis is the main axis. Then justify is on that axis and align is on the other. Centering an icon and text inside a card is align-items: center when the direction is row. Centering a page vertically is the same idea if the container is as tall as the viewport. Without a height, center does not show, because there is no extra cross space.

### 3.2 flex-wrap

:::steps
title: flex-wrap
subtitle: Like Amazon and flex-wrap
nodes: nowrap | wrap | New line
captions: default | allow | still one direction
pill: ok | focus
step: 1. One line | nowrap is the default and items stay on one line. | focus: 0
step: 2. Allow wrap | wrap lets items move to the next line. | focus: 1
step: 3. Still one-dimensional | After wrap, each line is still one flex line. | focus: 2
:::

The default flex-wrap is nowrap. Items stay on one line and shrink. wrap sends them to the next line when space runs out. Each line is its own flex line. align-items works inside each line. align-content works between the lines. Wrap does not turn flex into a two-dimensional grid. You do not control rows and columns together. You only break lines of one direction. When the design really is rows and columns, such as a poster grid of shows, the next chapter is grid.

With wrap, basis matters. flex: 1 1 160px means the item wants to stay near 160px, then grow, and wrap when 160 does not fit. That is a simple responsive row without a media query. If you want exactly three equal columns even on a small screen, do not wrap. Let them shrink, and keep min-width at 0. Media queries are in the responsive chapter. Flex first solves one row or one column. A whole page can be grid, and a row inside it can be flex. You can nest both.

## 4. Order and padding

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon jaisa cart row items ko ek line mein flex se baithata hai. Yeh Amazon ka private layout nahi hai, sirf seekhne ka example hai.
en: A cart row like Amazon can seat items on one line with flex. This is a teaching example, not a private layout from Amazon.
:::

:::steps
title: Order and padding
subtitle: Like Amazon showing source order
nodes: DOM | order | Focus
captions: source | visual only | follows DOM
pill: ok | focus
step: 1. Source order | DOM order is the order in the HTML. | focus: 0
step: 2. order property | The order property changes only the visual position. | focus: 1
step: 3. Focus stays | Keyboard focus follows DOM order. | focus: 2
:::

### 4.1 Visual order

:::steps
title: Visual order
subtitle: Like Amazon and Visual order
nodes: DOM | order | Focus
captions: source | visual only | follows DOM
pill: ok | focus
step: 1. Source order | DOM order is the order in the HTML. | focus: 0
step: 2. order property | The order property changes only the visual position. | focus: 1
step: 3. Focus stays | Keyboard focus follows DOM order. | focus: 2
:::

The order property changes a flex item's visual position. The default is 0. order: 1 shows the item later. It does not change the DOM. A screen reader and keyboard focus stay in HTML order. If you visually pull the price first while it is third in HTML, a keyboard user reaches it third and sees it first. That mismatch is bad. Keep order for a small layout tweak, such as an icon at the end, when focus order does not matter. Keep the reading order right in the HTML.

A flex item's padding is inside it. Gap is outside it. The sample gives each li 12px of padding and the row 12px of gap. The two add. border-box is useful here too if you set a width on the item. Flex basis follows that width when box-sizing is border-box. On the default content-box, basis adds padding separately. That is why a box-sizing reset before the flex chapter keeps you calm. The sample removes list-style, sets padding to zero, then turns flex on.

### 4.2 When to choose flex

:::steps
title: When to choose flex
subtitle: Like Amazon and When to choose flex
nodes: One line | Nest | Not a page grid
captions: row or column | inside | use grid
pill: ok | focus
step: 1. One direction | Flex is for one row or one column. | focus: 0
step: 2. Nest it | Flex inside a grid cell is fine. | focus: 1
step: 3. Not the whole page | When rows and columns exist together, use grid. | focus: 2
:::

Choose flex when one group is a line or a stack: links in a navbar, an icon and a title inside a card, items in a cart. Choose grid when there are tracks in both directions: a page header and a sidebar, or three columns of shows that wrap into rows while a feature spans two columns. Flex wrap can look similar, but the columns do not line up from row to row. Grid columns stay straight. If you want the items on the second line to sit under the items on the first line, that is grid.

The sample CSS puts flex, gap, justify, and align on the container. On the item it puts flex 1 1 0% and min-width 0. Three words become equal tiles. If a long text arrives, min-width 0 lets it shrink. The HTML stays a list. The next chapter opens grid the same way, with numbers: tracks, fr, and span. It is fine to stop flex here. Extra properties, such as every value of align-content, can wait until you truly need multiple lines. You can write one row with confidence now.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: display flex goes on the container. | flex goes on the parent.
line: justify-content follows the main axis. | justify is on the main axis.
line: flex 1 means grow 1, shrink 1, basis 0 percent. | flex 1 is 1 1 0%.
line: min-width auto can stop a flex item from shrinking. | min-width auto can stop shrink.
line: Gap adds space and does not collapse. | gap adds and does not collapse.
line: The order property does not change keyboard focus. | order does not change focus.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The flex container.** display: flex turns that element into a flex container. Only its direct children become flex items. If you put a span inside an li, the span is not the flex item. The li is. The container's default direction is row, so items sit in one line from left to right, following the writing mode. flex-direction: column stacks them from top to bottom. The reverse values flip the visual order. Do not change the DOM order only with reverse, because a screen reader reads DOM order.
- **2. Grow, shrink, and basis.** The flex shorthand takes three values: grow, shrink, and basis. flex: 1 1 0% means grow 1, shrink 1, and basis 0%. Basis is the size the flex algorithm starts from, before the item's content, in this shorthand. Grow says what share of extra free space the item takes. If three items all have grow 1, the extra space is shared equally. Shrink runs when the items' total is bigger than the container. Shrink 0 means the item will not squeeze. flex: none is 0 0 auto, no grow, no shrink, basis auto.
- **3. Alignment and wrap.** align-items is cross-axis alignment inside one line. The default is stretch. If the item's cross size is auto, it takes the full height of the line, in a row. The sample uses center, so the text stays vertically in the middle when the line is tall. flex-start keeps it at the top, in the row case. baseline lines up the text baseline, which helps with different font sizes. To treat one item differently, write align-self on that item. It overrides the container's align-items for that one item.
- **4. Order and padding.** The order property changes a flex item's visual position. The default is 0. order: 1 shows the item later. It does not change the DOM. A screen reader and keyboard focus stay in HTML order. If you visually pull the price first while it is third in HTML, a keyboard user reaches it third and sees it first. That mismatch is bad. Keep order for a small layout tweak, such as an icon at the end, when focus order does not matter. Keep the reading order right in the HTML.

## Practice Questions

1. Where do you write display flex?

:::answer
**Answer:** On the container. Only direct children become flex items.

1. A span inside an li does not become the item.
2. The default direction is row.
3. The ul stays a list.

**Edges:** flex-direction column makes the main axis vertical.
:::

2. Which axis do justify-content and align-items use?

:::answer
**Answer:** justify-content is on the main axis. align-items is on the cross axis.

1. In a row, the main axis is horizontal.
2. In a column, they swap.
3. align-self treats one item differently.

**Edges:** Without extra cross space, center does not show.
:::

3. What does flex: 1 fully mean?

:::answer
**Answer:** It is 1 1 0%: grow 1, shrink 1, basis 0%.

1. flex: auto is 1 1 auto.
2. flex: none is 0 0 auto.
3. Basis 0% gives the items the same start.

**Edges:** Three items with grow 1 share extra space equally.
:::

4. Why does min-width auto cause overflow?

:::answer
**Answer:** The item refuses to get smaller than its content, so shrink stops.

1. A long word or a URL is the trigger.
2. min-width 0 allows shrink.
3. Cutting the text still needs overflow hidden.

**Edges:** In a column, min-height auto plays the same role.
:::

5. What is the difference between gap and margin collapse in flex?

:::answer
**Answer:** Margins of flex items do not collapse. gap always adds.

1. gap is a property of the container.
2. space-between shares leftover space.
3. They can be used together, but the jobs differ.

**Edges:** Horizontal margins add in flex too.
:::

6. Why does the order property not change focus?

:::answer
**Answer:** order changes only the visual position. The keyboard follows DOM order.

1. A screen reader also reads HTML order.
2. Keep the reading order right in the HTML.
3. Keep order for a small visual tweak.

**Edges:** flex-direction reverse is also a visual order.
:::

## Assignment

In CartRow.html build a ul.row and three li elements: Phone, Cover, and Cable. In CSS set the ul margin and padding to zero, remove the list style, and set display flex, gap 12px, and align-items center. On each li set flex 1 1 0%, min-width 0, and padding 12px. Make the browser wide and narrow and check that the three tiles stay equal. Then change flex: 1 to flex: auto and note that the content size becomes the basis. Finally use the order property to show Cable first visually, tab with the keyboard, and write down that focus still follows HTML order.

## Q&A

:::qa
What becomes a flex item?
---
The direct children of a display flex container become flex items. Elements inside them do not become items. The default direction is row. column stacks them.

A list keeps its semantics when you remove the bullets. Gap adds between items and does not collapse. Margins on flex items do not collapse either.
:::

:::qa
What decides the main axis and the cross axis?
---
flex-direction decides. In a row the main axis is horizontal and the cross axis is vertical. In a column they swap. justify-content is on the main axis. align-items is on the cross axis.

The axis name changes. The job of the property does not. Do not assume align-items is always horizontal. Write the direction first, then the axis.
:::

:::qa
What is the difference between flex: 1 and flex: auto?
---
flex: 1 means 1 1 0%. The basis is zero, so grow pulls the items equal. flex: auto means 1 1 auto. The basis starts from the content or the width.

flex: none is 0 0 auto, no grow and no shrink. flex: 1 is right for equal cart tiles. For a content-sized chip, think basis auto.
:::

:::qa
Why does a flex item overflow even with shrink 1?
---
The default min-width auto stops the item from becoming smaller than its content. A long word or a URL becomes the minimum. Shrink does not go below that minimum.

min-width 0 removes the minimum, and then shrink works. Cutting the text is a separate job for overflow hidden. In a column, min-height 0 is the same fix.
:::

:::qa
Why is flex-wrap not a grid?
---
wrap breaks lines of one direction. Each line is its own flex line. Items on the second line do not align to the columns of the first line.

Grid keeps tracks in both directions. A layout that asks for rows and columns together is grid. Flex is one row, one navbar, or a stack inside a card.
:::

:::qa
How does the order property affect accessibility?
---
order changes the visual position, not the DOM. The keyboard and a screen reader stay in HTML order. First on screen and third in focus is a mismatch.

Keep the reading order in the HTML. Use order only for a small tweak where focus does not matter. flex-direction reverse is the same kind of visual flip.
:::

