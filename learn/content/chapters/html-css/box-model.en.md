---
title: "Box model"
slug: box-model
section: html-css
code: none
description: "Content, padding, border, margin, box-sizing, and margin collapse."
tags: [css, box-model, margin, padding]
---

## Introduction

Every element has a box, whether it is a paragraph or a div. From the inside out there are four layers: content, padding, border, and margin. Content is the text or the children you wrote. Padding is the empty space between the content and the border, and it sits inside the background. The border is the line. Margin is the empty space outside, and it is transparent. It keeps this box away from the next one. Mix these four up and the width math goes wrong.

By default, width is only the content. That is called content-box. In border-box, width also includes padding and border. Margin is never part of width. The second surprise is margin collapse. When two vertical margins touch, they do not add. If both are positive, the larger margin remains. Horizontal margins do not collapse. This chapter shows both surprises with straight numbers.

## 1. Four layers

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart jaisa product shelf har card ko padding aur margin deta hai. Yeh Flipkart ka private layout nahi hai, sirf seekhne ka example hai.
en: A product shelf like Flipkart gives every card padding and margin. This is a teaching example, not a private layout from Flipkart.
:::

:::steps
title: Four layers
subtitle: Like Flipkart showing a product card
nodes: Content | Padding | Margin
captions: words | inside | outside
pill: ok | focus
step: 1. The words | Content is the text or the children. | focus: 0
step: 2. Inside the line | Padding is inside the border and takes the background. | focus: 1
step: 3. Outside the line | Margin is transparent and sits outside the box. | focus: 2
:::

### 1.1 Inside to outside

:::steps
title: Inside to outside
subtitle: Like Flipkart and Inside to outside
nodes: Content | Padding | Margin
captions: words | inside | outside
pill: ok | focus
step: 1. The words | Content is the text or the children. | focus: 0
step: 2. Inside the line | Padding is inside the border and takes the background. | focus: 1
step: 3. Outside the line | Margin is transparent and sits outside the box. | focus: 2
:::

Content is the inner part of the box where the text sits. Padding can be on all four sides, or on one side. padding: 12px gives 12 pixels on every side. padding: 12px 16px is shorthand: first the top and bottom, then the left and right. Background color spreads through the padding, not through the margin. That is why a card's cream color covers the padding and not the margin. The border is outside the padding. border: 2px solid #fdba74 sets width, style, and color together. If the style is not solid, the border may not show, even with a width.

Margin shorthand follows the same order. margin: 24px 0 means 24px on the top and bottom, and 0 on the left and right. Auto on the left and right can center a block when the width is fixed. Margin can also be negative, which pulls the box, but keep it positive at the start. Margin collapse happens on this vertical margin. Padding never collapses. Border never collapses. Only the vertical part of margin, and only under some conditions. The next subsection has the numbers.

Two paragraphs sit inside a shelf div. Their vertical margins can collapse. This file is not run.

```html ShelfCard.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Shelf</title>
  <link rel="stylesheet" href="ShelfCard.css">
</head>
<body>
  <div class="shelf">
    <p class="item">Headphones</p>
    <p class="item">Case</p>
  </div>
</body>
</html>
```

### 1.2 How width is counted

:::steps
title: How width is counted
subtitle: Like Flipkart and How width is counted
nodes: Width | Plus | Outside
captions: content | pad and border | margin
pill: ok | focus
step: 1. Set a width | In content-box, width is only the content. | focus: 0
step: 2. Add the chrome | Padding and border are added outside it. | focus: 1
step: 3. Margin stays out | Margin stays outside the total. | focus: 2
:::

The default box-sizing is content-box. If you write width: 240px, padding: 12px, and border: 2px, the total width of the border edge is 240 + 12 + 12 + 2 + 2 = 268 pixels. Left and right both count. The surprise shows up when two cards are placed in a row as if they were 240 and the row overflows. Height uses the same math. Margin is not part of that 268. The 24 above and the 24 below take extra room, unless collapse makes them smaller.

A percent width is relative to the parent's content box, not the padding box, in the standard case. That detail matters later. For now, think in pixels so the addition stays clear. max-width: 100% keeps an image from spilling out of the parent, which the text chapter already used. The box model is where that connects. When you build a small card, first decide whether width means the content or the whole border edge. The next section's border-box is the second choice, and most layouts want it.

## 2. box-sizing

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart jaisa product shelf har card ko padding aur margin deta hai. Yeh Flipkart ka private layout nahi hai, sirf seekhne ka example hai.
en: A product shelf like Flipkart gives every card padding and margin. This is a teaching example, not a private layout from Flipkart.
:::

:::steps
title: box-sizing
subtitle: Like Flipkart showing a 240px card
nodes: Width | Padding | Border
captions: includes | inside | inside
pill: ok | focus
step: 1. Width is the edge | In border-box, width reaches the border edge. | focus: 0
step: 2. Padding is inside | Padding shrinks the content from inside that width. | focus: 1
step: 3. Border is inside | The border is inside that same width too. | focus: 2
:::

### 2.1 border-box

:::steps
title: border-box
subtitle: Like Flipkart and border-box
nodes: Width | Padding | Border
captions: includes | inside | inside
pill: ok | focus
step: 1. Width is the edge | In border-box, width reaches the border edge. | focus: 0
step: 2. Padding is inside | Padding shrinks the content from inside that width. | focus: 1
step: 3. Border is inside | The border is inside that same width too. | focus: 2
:::

box-sizing: border-box makes width and height include content, padding, and border. width: 240px is now the whole border edge. Padding of 12px on the left and right shrinks the content, and a 2px border on both sides shrinks it more. The content width is 240 - 24 - 4 = 212 pixels. You let the browser do that subtraction. You write the number you actually want the card to occupy. Margin is still outside. A 240px card still has extra left and right margin.

Most teams want border-box on the whole page. A common reset is *, *::before, *::after { box-sizing: border-box; }. The universal selector and the pseudo-elements give every box the same math. Specificity is zero, so a later class can override this one property if you ever need content-box. Write the reset first. The sample CSS does that, then keeps the shelf and the item at 240px. The item's padding is inside the border, so the text does not spill past 240.

### 2.2 When content-box stays

:::steps
title: When content-box stays
subtitle: Like Flipkart and When content-box stays
nodes: Default | Reset | Check
captions: browser | your file | devtools
pill: ok | focus
step: 1. Browser default | Without a reset, you get content-box. | focus: 0
step: 2. Your reset | Write the reset at the top of the file. | focus: 1
step: 3. Check the box | Devtools can show the computed box. | focus: 2
:::

content-box is not wrong. It is the initial value. It is useful when you want the text width to stay fixed and the padding to grow outside, such as a line of code whose readable width is 60 characters. For everyday cards, buttons, and inputs, border-box gives fewer surprises. If you mix both on one page, the meaning of width keeps changing. Keep one meaning with one reset. If one component needs content-box, write it on that class explicitly, so a reader can see it is on purpose.

Browser devtools show a box model diagram: content, padding, border, and margin in different colors. When a number differs from what you expected, look at box-sizing first, then add both left and right, then think about margin collapse. Do not design a row by looking only at the width property. In the sample, the item width is 240 and the shelf width is also 240. The item's horizontal margin is 0, so it is as wide as the shelf. The vertical margin is a different story, and it collapses in the next section.

border-box includes padding and border in the width. The item margin is 24px. The gap between the two items is 24px, not 48px, because vertical margins collapse.

```css ShelfCard.css
*,
*::before,
*::after {
  box-sizing: border-box;
}
.shelf {
  width: 240px;
  background: #fff7ed;
}
.item {
  width: 240px;
  margin: 24px 0;
  padding: 12px;
  border: 2px solid #fdba74;
}
```

## 3. Margin collapse

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart jaisa product shelf har card ko padding aur margin deta hai. Yeh Flipkart ka private layout nahi hai, sirf seekhne ka example hai.
en: A product shelf like Flipkart gives every card padding and margin. This is a teaching example, not a private layout from Flipkart.
:::

:::steps
title: Margin collapse
subtitle: Like Flipkart showing the gap between two cards
nodes: Touch | Max | Not sum
captions: vertical | larger | 24 not 48
pill: ok | focus
step: 1. They touch | Two vertical margins touch when nothing sits between them. | focus: 0
step: 2. Take the max | If both are positive, the larger one remains. | focus: 1
step: 3. Do not add | 24 and 24 do not become 48. | focus: 2
:::

### 3.1 The larger margin remains

:::steps
title: The larger margin remains
subtitle: Like Flipkart and The larger margin remains
nodes: Touch | Max | Not sum
captions: vertical | larger | 24 not 48
pill: ok | focus
step: 1. They touch | Two vertical margins touch when nothing sits between them. | focus: 0
step: 2. Take the max | If both are positive, the larger one remains. | focus: 1
step: 3. Do not add | 24 and 24 do not become 48. | focus: 2
:::

Margin collapse means two vertical margins become one margin. In the sample, every .item has margin: 24px 0. The first item's bottom is 24 and the second item's top is 24. They touch, because no padding, border, or gap sits between them. Both are positive, so the used gap is 24px, not 48px. If one margin is 24 and the other is 8, the gap is 24. The larger one wins. Horizontal margins never collapse. A left of 16 and a neighbor's right of 16 stay 32.

The rule for a negative margin is different, and you should use it only on purpose. If one margin is negative, the result is the largest positive minus the most negative. If both are negative, the more negative one wins. At the start, remember the max of positive vertical margins. Collapse does not happen when padding or a border sits between them. The gap property in flex and grid does not collapse. It always adds. When you want a fixed gap, think about gap instead of margin, in the next chapters.

### 3.2 Parent and child

:::steps
title: Parent and child
subtitle: Like Flipkart and Parent and child
nodes: Child | Parent | Fix
captions: top margin | escapes | padding
pill: ok | focus
step: 1. Child margin | The first child's top margin can escape the parent. | focus: 0
step: 2. Parent has no edge | This happens when the parent has no padding or border. | focus: 1
step: 3. Add padding | A little padding on the parent stops the collapse. | focus: 2
:::

Collapse is not only for siblings. The parent's top margin and the first in-flow child's top margin can also collapse, when the parent has no border-top, no padding-top, and overflow is visible. The sample .shelf is in that state. The item's 24px top margin can escape the shelf's background. The cream color does not cover that gap. The last child can also collapse with the parent's bottom margin. It looks like a bug, and it is normal behavior in the spec.

A direct way to stop it is to give the parent padding or a border. Even padding-top: 1px breaks the collapse, because the margins no longer touch. overflow: auto or hidden also stops parent-child collapse, because anything other than overflow visible forms a new block formatting context. overflow hidden can clip content, so padding is the more direct fix. Flex items and grid items do not collapse margins with each other or with the container. When you set display flex, this surprise goes away. Until then, expect collapse in normal block flow.

## 4. Display and overflow

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart jaisa product shelf har card ko padding aur margin deta hai. Yeh Flipkart ka private layout nahi hai, sirf seekhne ka example hai.
en: A product shelf like Flipkart gives every card padding and margin. This is a teaching example, not a private layout from Flipkart.
:::

:::steps
title: Display and overflow
subtitle: Like Flipkart showing a card that spills
nodes: block | inline | none
captions: new line | in the line | no box
pill: ok | focus
step: 1. Block | A block starts on a new line and takes a width. | focus: 0
step: 2. Inline | inline stays inside the line. | focus: 1
step: 3. None | display none removes the box. | focus: 2
:::

### 4.1 block and inline

:::steps
title: block and inline
subtitle: Like Flipkart and block and inline
nodes: block | inline | none
captions: new line | in the line | no box
pill: ok | focus
step: 1. Block | A block starts on a new line and takes a width. | focus: 0
step: 2. Inline | inline stays inside the line. | focus: 1
step: 3. None | display none removes the box. | focus: 2
:::

display says how the box participates. block starts on a new line and takes the available width, unless you set a width. p and div are block by default. inline sits inside the line, like strong and a. On an inline box, width, height, and vertical margin normally do not apply. inline-block stays in the line but respects width and height. display: none removes the box from layout and from the accessibility tree. No gap remains. visibility: hidden makes the box invisible but keeps its space.

Changing display does not change the HTML meaning. If you set a to display: block, it becomes a block box, but it stays a link. Turning a div into flex is the next chapter. display: flex makes the children flex items, and their margins do not collapse. While display is block, collapse is possible. Do not use none or hidden to hide content a screen reader should still reach. That pattern is the visually hidden class in the accessibility chapter, which takes the box off the screen and keeps it in the accessibility tree.

### 4.2 overflow

:::steps
title: overflow
subtitle: Like Flipkart and overflow
nodes: visible | hidden | auto
captions: spill | clip | scroll
pill: ok | focus
step: 1. Spill | visible is the default and content can paint outside. | focus: 0
step: 2. Clip | hidden clips the extra content. | focus: 1
step: 3. Scroll if needed | auto adds a scrollbar only when the content is bigger. | focus: 2
:::

overflow matters when the content is bigger than the box. The default visible lets content paint outside. It does not grow the layout height, so text can sit on top of the next card. hidden clips the extra. scroll always reserves scroll room. auto shows a scrollbar only when it is needed. One overflow property sets both axes. overflow-x and overflow-y can differ. If one axis is not visible, the other can effectively become auto too. Remember that when you mix visible and hidden.

A side effect of overflow hidden is that it stops parent-child margin collapse. That is sometimes useful and sometimes a surprise. If you added hidden only to fix collapse and a dropdown got clipped, padding was the better fix. text-overflow is a different property. text-overflow: ellipsis works when overflow is hidden, white-space is nowrap, and the width is limited. It is not a way to cut a whole paragraph. Let a paragraph keep its height. The point of the box model is to predict the number, not to hide the content.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The four layers are content, padding, border, and margin. | Four layers, in that order.
line: Margin is outside and transparent. | Margin is outside and transparent.
line: border-box counts padding and border inside the width. | border-box includes padding and border in the width.
line: Two positive vertical margins collapse to the larger one. | The larger of two positive vertical margins remains.
line: Horizontal margins do not collapse. | Horizontal margins do not collapse.
line: A little padding on the parent stops the child's margin from escaping. | A little padding on the parent keeps the child margin inside.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Four layers.** Content is the inner part of the box where the text sits. Padding can be on all four sides, or on one side. padding: 12px gives 12 pixels on every side. padding: 12px 16px is shorthand: first the top and bottom, then the left and right. Background color spreads through the padding, not through the margin. That is why a card's cream color covers the padding and not the margin. The border is outside the padding. border: 2px solid #fdba74 sets width, style, and color together. If the style is not solid, the border may not show, even with a width.
- **2. box-sizing.** box-sizing: border-box makes width and height include content, padding, and border. width: 240px is now the whole border edge. Padding of 12px on the left and right shrinks the content, and a 2px border on both sides shrinks it more. The content width is 240 - 24 - 4 = 212 pixels. You let the browser do that subtraction. You write the number you actually want the card to occupy. Margin is still outside. A 240px card still has extra left and right margin.
- **3. Margin collapse.** Margin collapse means two vertical margins become one margin. In the sample, every .item has margin: 24px 0. The first item's bottom is 24 and the second item's top is 24. They touch, because no padding, border, or gap sits between them. Both are positive, so the used gap is 24px, not 48px. If one margin is 24 and the other is 8, the gap is 24. The larger one wins. Horizontal margins never collapse. A left of 16 and a neighbor's right of 16 stay 32.
- **4. Display and overflow.** display says how the box participates. block starts on a new line and takes the available width, unless you set a width. p and div are block by default. inline sits inside the line, like strong and a. On an inline box, width, height, and vertical margin normally do not apply. inline-block stays in the line but respects width and height. display: none removes the box from layout and from the accessibility tree. No gap remains. visibility: hidden makes the box invisible but keeps its space.

## Practice Questions

1. What is the difference between padding and margin?

:::answer
**Answer:** Padding is inside the border and takes the background. Margin is outside and transparent.

1. Content is the innermost layer.
2. The border is outside the padding.
3. Margin can collapse. Padding cannot.

**Edges:** Margin is not included in width.
:::

2. In content-box, what is the border-edge total for 240px width, 12px padding, and a 2px border?

:::answer
**Answer:** 268 pixels. 240 + 12 + 12 + 2 + 2.

1. Width is only the content.
2. Both left and right padding are added.
3. Both left and right borders are added.

**Edges:** Margin is not in that total.
:::

3. In border-box, what does that same width measure?

:::answer
**Answer:** Width is the whole border edge. Padding and border shrink the content from the inside.

1. 240 is now the outer size of the card.
2. Content is 240 minus padding minus border.
3. Margin still stays outside.

**Edges:** The universal reset has zero specificity.
:::

4. What is the gap from two 24px vertical margins?

:::answer
**Answer:** 24px, when they touch and both are positive. The sum is not 48.

1. Only vertical margins collapse.
2. The larger margin remains.
3. Padding between them stops the collapse.

**Edges:** Horizontal 16 and 16 stay 32.
:::

5. Why does the parent background not cover the child's top margin?

:::answer
**Answer:** The child's top margin collapses through the parent and escapes when the parent has no padding or border.

1. overflow needs to be visible for this collapse.
2. Even padding-top of 1px breaks it.
3. Flex and grid items do not collapse this way.

**Edges:** overflow hidden stops the collapse and can also clip content.
:::

6. What is the difference between display none and visibility hidden?

:::answer
**Answer:** none removes the box. hidden keeps the box's space.

1. none also removes it from the accessibility tree.
2. Vertical margin does not apply on an inline box.
3. Changing display does not change the HTML name.

**Edges:** Content a screen reader should reach uses a different visually hidden pattern.
:::

## Assignment

In ShelfCard.html build a shelf div and two item paragraphs. In CSS write a universal border-box reset. Give the shelf a width of 240px and a light background, and do not give it padding. Give each item a width of 240px, margin 24px 0, padding 12px, and a 2px border. Measure the gap in browser devtools: between the items it should be 24, not 48. Then add padding-top 16px on the shelf and see the first item's margin move inside the background. Write the numbers in a short note: what the content-box total would have been without the reset.

## Q&A

:::qa
What are the four layers of the box model?
---
From the inside out: content, padding, border, and margin. Content is the text. Padding is empty space inside the background. The border is the line. Margin is the transparent space outside.

Padding and border do not collapse. Only vertical margin collapses in some cases. In the width math, margin always stays outside.
:::

:::qa
What is the difference between content-box and border-box?
---
content-box is the default. width is only the content, and padding and border are added outside. In border-box, width is the whole border edge, and padding and border shrink the content from the inside.

In both, margin is not part of width. For everyday UI, border-box gives fewer surprises. A reset of * { box-sizing: border-box; } makes the whole page use one math.
:::

:::qa
How does margin collapse work?
---
Two adjoining vertical margins become one. If both are positive, the larger one remains, not the sum. The gap from 24 and 24 is 24. Horizontal margins add. They do not collapse.

A parent's top margin and the first child's top margin can also collapse when the parent has no padding-top, no border-top, and overflow is visible. Padding or a border between them stops the collapse.
:::

:::qa
Why is there no margin collapse in flex or grid?
---
Flex items and grid items do not collapse vertical margins with their container or with a neighbor. That is a different formatting context. So margin adds there.

The gap property does not collapse either. When you want fixed spacing, gap is more predictable. Expect collapse in block flow, and that rule leaves as soon as you turn on flex.
:::

:::qa
What does display none remove?
---
display none removes the box from layout and from the accessibility tree. No empty space remains. visibility hidden only stops it from being seen. The space stays.

Changing display does not change the HTML meaning of the tag. A link stays a link even as a block. Do not use none for content a screen reader should still reach.
:::

:::qa
Why does overflow hidden not only clip?
---
hidden clips extra content, and it also stops parent-child margin collapse, because overflow other than visible creates a new block formatting context.

If you used it only to fix collapse, a dropdown can get clipped. Padding is the direct fix for collapse. An ellipsis asks for separate properties: hidden, nowrap, and a limited width.
:::

