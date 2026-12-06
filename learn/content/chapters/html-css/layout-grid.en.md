---
title: "Grid layout"
slug: layout-grid
section: html-css
code: none
description: "Grid tracks, lines, fr, minmax, and how it differs from flex."
tags: [css, grid, layout, fr]
---

## Introduction

Grid is layout in two directions. You define rows and columns together. Flex breaks one line. Grid makes tracks that stay straight on the next row too. display: grid goes on the container. Direct children become grid items. grid-template-columns is the list of columns. gap is the fixed distance between tracks, and it does not collapse. A board of shows can land in three columns this way.

1fr is one share of free space. Three 1fr columns share the leftover space equally, after gaps are taken out. minmax(0, 1fr) lets a column shrink toward zero, so a long text does not blow the row open. Lines sit between tracks and count from 1. Three columns have four lines. grid-column: span 2 gives an item two tracks. This chapter walks those numbers with the sample.

## 1. Tracks

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix jaisa shows ka board rows aur columns grid se bana sakta hai. Yeh Netflix ka private layout nahi hai, sirf seekhne ka example hai.
en: A board of shows like Netflix can be rows and columns made with grid. This is a teaching example, not a private layout from Netflix.
:::

:::steps
title: Tracks
subtitle: Like Netflix showing three show columns
nodes: grid | repeat | gap
captions: container | three tracks | 16px
pill: ok | focus
step: 1. Turn on grid | display grid goes on the parent. | focus: 0
step: 2. Name the tracks | repeat builds three identical columns. | focus: 1
step: 3. Space between | gap adds space between the tracks. | focus: 2
:::

### 1.1 Defining columns

:::steps
title: Defining columns
subtitle: Like Netflix and Defining columns
nodes: grid | repeat | gap
captions: container | three tracks | 16px
pill: ok | focus
step: 1. Turn on grid | display grid goes on the parent. | focus: 0
step: 2. Name the tracks | repeat builds three identical columns. | focus: 1
step: 3. Space between | gap adds space between the tracks. | focus: 2
:::

grid-template-columns: 1fr 1fr 1fr is three columns. repeat(3, 1fr) is the same thing, shorter. The first number in repeat is the count. The second is the track size. You can mix them: 200px 1fr 1fr keeps the first column fixed and lets the other two share free space. grid-template-rows does the same for rows. If you do not write rows, the grid builds implicit rows from the items. The sample writes only columns. Four items in three columns automatically continue on the next row.

Gap can apply to columns and rows. gap: 16px is 16px on both axes. column-gap and row-gap can differ. Gap is not part of the track size. It is added between tracks. That is why three 1fr columns do not eat the whole width when a gap is present. Free space removes the gaps first, then fr shares what remains. The sample zeros the list bullets and padding, as in the flex chapter. Turning on grid does not remove the list semantics of ul.

This is a list of four shows. The first item takes two columns through the feature class. The file is not run.

```html ShowGrid.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Shows</title>
  <link rel="stylesheet" href="ShowGrid.css">
</head>
<body>
  <ul class="shows">
    <li class="feature">Feature row</li>
    <li>Episode</li>
    <li>Episode</li>
    <li>Episode</li>
  </ul>
</body>
</html>
```

### 1.2 fr and minmax

:::steps
title: fr and minmax
subtitle: Like Netflix and fr and minmax
nodes: fr | minmax | 0
captions: share | range | allow shrink
pill: ok | focus
step: 1. A share | 1fr is one share of free space. | focus: 0
step: 2. A range | minmax is a minimum and a maximum track size. | focus: 1
step: 3. Allow shrink | minmax 0, 1fr lets the column shrink past the content minimum. | focus: 2
:::

fr is a fraction, not a pixel. If 1fr and 2fr share a row, the second column takes twice the free space of the first, once both are above their minimum. A fixed 200px takes its space first. The remaining width is what fr tracks share. Gap is removed first too. If the minimum content of the fr tracks is so large that free space would be negative, fr gives zero extra and the row overflows. That is why minmax(0, 1fr) exists. A minimum of 0 beats the default content minimum.

minmax(12rem, 1fr) means the track is at least 12rem and can grow to 1fr when free space exists. That is the base of responsive columns without a media query, when you write repeat(auto-fit, minmax(12rem, 1fr)). auto-fit drops empty tracks so the items stretch. auto-fill keeps the empty tracks. The difference shows when there are few items and lots of room. The sample keeps a fixed three columns for now, so the span math stays clear. auto-fit waits for the responsive chapter.

## 2. Lines and placement

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix jaisa shows ka board rows aur columns grid se bana sakta hai. Yeh Netflix ka private layout nahi hai, sirf seekhne ka example hai.
en: A board of shows like Netflix can be rows and columns made with grid. This is a teaching example, not a private layout from Netflix.
:::

:::steps
title: Lines and placement
subtitle: Like Netflix showing a feature that takes two columns
nodes: Line 1 | Track | Line 4
captions: start | column | end
pill: ok | focus
step: 1. First line | The first line is number 1, not zero. | focus: 0
step: 2. A track | One column sits between two lines. | focus: 1
step: 3. Last line | Three columns end at line 4. | focus: 2
:::

### 2.1 Line numbers

:::steps
title: Line numbers
subtitle: Like Netflix and Line numbers
nodes: Line 1 | Track | Line 4
captions: start | column | end
pill: ok | focus
step: 1. First line | The first line is number 1, not zero. | focus: 0
step: 2. A track | One column sits between two lines. | focus: 1
step: 3. Last line | Three columns end at line 4. | focus: 2
:::

Grid lines are the edges of tracks. Three columns have lines 1, 2, 3, and 4. Line 1 is the far left in a left-to-right writing mode. grid-column: 1 / 3 places the item from line 1 to line 3, which is the first two columns. The end line is exclusive, like a range. span 2 is those same two tracks without writing a start line. Auto-placement picks the start itself. The sample feature uses span 2, so it takes two columns of the first row and the next item sits in the third column.

grid-row does the same job on rows. grid-column: 1 / -1 stretches the item from the first line to the last line. -1 is the last line, however many columns you have. That is useful for a full-bleed row. A wrong line number does not throw the item out of the grid. It can create implicit tracks. If you write grid-column: 1 / 5 when you only have three columns, the grid can behave as if it had four. Keep span inside the template unless you want an extra track on purpose.

### 2.2 Auto placement

:::steps
title: Auto placement
subtitle: Like Netflix and Auto placement
nodes: Sparse | Next cell | Dense
captions: default | skip | backfill
pill: ok | focus
step: 1. In order | The default places items in source order. | focus: 0
step: 2. Skip a hole | A large item can move to the next row and leave a hole. | focus: 1
step: 3. Dense fills holes | dense can pull a later small item back into a hole. | focus: 2
:::

Auto-placement puts items into empty cells in source order. A feature with span 2 uses two cells of the first row. One cell remains, so the next episode sits there. Then a new row starts. If an item is too big for the remaining cell, the default algorithm moves it to the next row and can leave a hole behind. That is sparse behavior. grid-auto-flow: dense can fill that hole with a later small item.

dense can separate visual order from source order. A small item that is later in HTML jumps into an earlier hole on the screen. The keyboard still follows HTML order. That is the same mismatch as the flex order property. Use dense when item order does not matter, such as a gallery with no sequence. For a list of shows where episode 1 should stay before episode 2, the sparse default is better. Remove a hole by reducing a span, not by turning on dense.

## 3. Alignment

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix jaisa shows ka board rows aur columns grid se bana sakta hai. Yeh Netflix ka private layout nahi hai, sirf seekhne ka example hai.
en: A board of shows like Netflix can be rows and columns made with grid. This is a teaching example, not a private layout from Netflix.
:::

:::steps
title: Alignment
subtitle: Like Netflix showing text inside a cell
nodes: stretch | place-items | Tracks
captions: default | shorthand | the grid
pill: ok | focus
step: 1. Stretch the item | By default the item fills its cell. | focus: 0
step: 2. Place both axes | place-items writes align and justify together. | focus: 1
step: 3. The tracks stay | Alignment does not remove the track. | focus: 2
:::

### 3.1 Items and tracks

:::steps
title: Items and tracks
subtitle: Like Netflix and Items and tracks
nodes: stretch | place-items | Tracks
captions: default | shorthand | the grid
pill: ok | focus
step: 1. Stretch the item | By default the item fills its cell. | focus: 0
step: 2. Place both axes | place-items writes align and justify together. | focus: 1
step: 3. The tracks stay | Alignment does not remove the track. | focus: 2
:::

A grid item stretches to fill its cell by default, on both axes, when the size is auto. justify-items places the item inside the cell on the inline axis. align-items does it on the block axis. place-items: center centers both. The shorthand order is align first, then justify. place-self is the version for one item. Write start or center to turn stretch off. The sample lets items keep stretching and uses padding to bring the text inward. The background is the whole cell, so the stretch is visible.

justify-content and align-content distribute the tracks inside the container when the grid is smaller than the container. They do not slide the item inside the cell. That is place-items. If the total width of the columns is less than the container, justify-content: space-between pushes the tracks apart. fr columns often fill the container, so content alignment does not show. It shows with fixed 120px columns. First decide whether you are moving the item in the cell or the tracks in the container.

### 3.2 Flex inside a cell

:::steps
title: Flex inside a cell
subtitle: Like Netflix and Flex inside a cell
nodes: Grid | Cell | Flex
captions: page | one show | icon and title
pill: ok | focus
step: 1. Page grid | Grid is the tracks of the whole board. | focus: 0
step: 2. One cell | Each item is one cell. | focus: 1
step: 3. Inner row | Flex inside the cell can be one row. | focus: 2
:::

Grid and flex are not enemies. The board is grid. Putting a poster and a title in a row inside one show card is flex. The cell itself is a grid item and can become a flex container inside. Put display: flex on that item. The outer grid still counts it as one item. A nested grid is also possible: display: grid on the item, with its own small columns. One level is enough at the start. The whole page is grid. The card header is flex. That combination covers most product screens.

HTML order is still the reading order here. Grid areas and line numbers give a visual place. Do not use them to reverse the source. grid-template-areas writes the layout as named strings, such as header header and main aside. That is easy to read when there are few areas. A wrong name or a missing cell breaks the area. The sample does not use areas, because span and repeat are enough for a small board. Bring areas in when the page has large regions.

## 4. Grid or flex

:::company
name: Netflix
url: https://www.netflix.com
hi: Netflix jaisa shows ka board rows aur columns grid se bana sakta hai. Yeh Netflix ka private layout nahi hai, sirf seekhne ka example hai.
en: A board of shows like Netflix can be rows and columns made with grid. This is a teaching example, not a private layout from Netflix.
:::

:::steps
title: Grid or flex
subtitle: Like Netflix showing a board and a row
nodes: Directions | Align | Pick
captions: one or two | columns | tool
pill: ok | focus
step: 1. How many directions | One direction means flex. | focus: 0
step: 2. Do columns line up | If the next row must sit under the one above, use grid. | focus: 1
step: 3. Pick one | Do not stack both tools on the same job. | focus: 2
:::

### 4.1 Two questions

:::steps
title: Two questions
subtitle: Like Netflix and Two questions
nodes: Directions | Align | Pick
captions: one or two | columns | tool
pill: ok | focus
step: 1. How many directions | One direction means flex. | focus: 0
step: 2. Do columns line up | If the next row must sit under the one above, use grid. | focus: 1
step: 3. Pick one | Do not stack both tools on the same job. | focus: 2
:::

First question: does this group have only one direction? A navbar, a cart row, a card's title row: flex. Second question: must the items on the next line sit under the columns of the line above? A board of shows: grid. Flex wrap sends items to the next line, but their left edges do not share a column line unless the basis is so fixed that they happen to match. Grid promises the columns. If you want the promise, write grid. If you only want one line, write flex.

Overlap is possible in grid. You can give two items the same cell and pick the upper one with z-index. Flex does not overlap naturally. Putting a caption on top of a poster is a job for grid or for absolute positioning. Absolute removes the element from being a grid item, so use it carefully. Do not overlap at the start. The sample feature spans. It does not overlap. Put two items in one cell only when one is decorative and the reading order stays intact. Otherwise you hide source order under the visual.

### 4.2 A short checklist

:::steps
title: A short checklist
subtitle: Like Netflix and A short checklist
nodes: Reset | Tracks | Span
captions: list padding | minmax | feature
pill: ok | focus
step: 1. Reset the list | Remove bullets and padding. Do not remove the meaning. | focus: 0
step: 2. Write tracks | Write columns with repeat and minmax. | focus: 1
step: 3. Span on purpose | Give the feature a span. Leave the rest on auto. | focus: 2
:::

Checklist: display grid on the container. Columns with repeat and minmax. Gap as one number. List padding at zero. span 2 on the feature. Do not write placement on the other items, so auto-placement keeps source order. Widen the browser and look at three columns. Narrow it and see that minmax 0 saves the row from overflow. If it still overflows, check min-width auto on an item. A grid item has the same kind of minimum flex had. minmax(0, 1fr) is often enough. min-width: 0 on the item is extra backup.

The dark background in the CSS sample is only there so the tiles show up. It is not a Netflix color and it should not pretend to be one. You can keep a neutral color of your own. The meaning is in the grid properties, not in the palette. The next chapter uses the viewport and media queries to turn these columns into one column on a small screen. Grid stops here: tracks, lines, fr, span, and the difference from flex. Without those, responsive is only making the screen smaller, not a layout.

repeat 3, minmax 0 and 1fr makes three columns. feature uses grid-column span 2 to take two tracks. gap adds 16px.

```css ShowGrid.css
.shows {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.shows > li {
  padding: 12px;
  background: #111827;
  color: #f9fafb;
}
.feature {
  grid-column: span 2;
}
```

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Grid defines rows and columns together. | Grid builds rows and columns together.
line: 1fr is one share of free space. | 1fr is a share of free space.
line: Three columns have four grid lines. | Three columns mean four lines.
line: span 2 takes two tracks. | span 2 takes two tracks.
line: auto-fit drops empty tracks. | auto-fit removes empty tracks.
line: Use flex for one line and grid for a board. | One line is flex. A board is grid.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Tracks.** grid-template-columns: 1fr 1fr 1fr is three columns. repeat(3, 1fr) is the same thing, shorter. The first number in repeat is the count. The second is the track size. You can mix them: 200px 1fr 1fr keeps the first column fixed and lets the other two share free space. grid-template-rows does the same for rows. If you do not write rows, the grid builds implicit rows from the items. The sample writes only columns. Four items in three columns automatically continue on the next row.
- **2. Lines and placement.** Grid lines are the edges of tracks. Three columns have lines 1, 2, 3, and 4. Line 1 is the far left in a left-to-right writing mode. grid-column: 1 / 3 places the item from line 1 to line 3, which is the first two columns. The end line is exclusive, like a range. span 2 is those same two tracks without writing a start line. Auto-placement picks the start itself. The sample feature uses span 2, so it takes two columns of the first row and the next item sits in the third column.
- **3. Alignment.** A grid item stretches to fill its cell by default, on both axes, when the size is auto. justify-items places the item inside the cell on the inline axis. align-items does it on the block axis. place-items: center centers both. The shorthand order is align first, then justify. place-self is the version for one item. Write start or center to turn stretch off. The sample lets items keep stretching and uses padding to bring the text inward. The background is the whole cell, so the stretch is visible.
- **4. Grid or flex.** First question: does this group have only one direction? A navbar, a cart row, a card's title row: flex. Second question: must the items on the next line sit under the columns of the line above? A board of shows: grid. Flex wrap sends items to the next line, but their left edges do not share a column line unless the basis is so fixed that they happen to match. Grid promises the columns. If you want the promise, write grid. If you only want one line, write flex.

## Practice Questions

1. Why is 1fr not a pixel?

:::answer
**Answer:** fr is a share of free space left after gaps and fixed tracks.

1. 2fr takes twice the free space of 1fr.
2. Gap is removed first.
3. When free space would be negative, fr adds no extra.

**Edges:** minmax 0, 1fr can beat the content minimum.
:::

2. How many lines do three columns have?

:::answer
**Answer:** Four. Lines start at 1 and sit on the edges of tracks.

1. grid-column 1 / 3 is the first two columns.
2. The end line is not included in the range.
3. span 2 is those same two tracks.

**Edges:** -1 is the last line, independent of the column count.
:::

3. What is the difference between auto-fit and auto-fill?

:::answer
**Answer:** auto-fit drops empty tracks. auto-fill keeps them.

1. Both show up in repeat with minmax.
2. The difference shows when there are few items.
3. The sample keeps a fixed repeat of 3.

**Edges:** With few items and extra room, auto-fit shows the stretch.
:::

4. When should you avoid dense placement?

:::answer
**Answer:** When source order matters, such as episode 1 before episode 2.

1. dense fills a hole with a later item.
2. The keyboard stays in HTML order.
3. If there is a sequence, keep the sparse default.

**Edges:** A gallery with no order can be fine with dense.
:::

5. How are place-items and justify-content different?

:::answer
**Answer:** place-items places the item inside the cell. justify-content distributes tracks in the container.

1. The default stretch fills the cell.
2. place-items center centers both axes.
3. If fr columns fill the container, content alignment does not show.

**Edges:** place-self treats one item differently.
:::

6. When do you put flex inside a grid cell?

:::answer
**Answer:** When the inside of the cell is one row, such as a poster and a title.

1. The outside stays one grid item.
2. display flex goes on that item.
3. The page is grid. The small row is flex.

**Edges:** Absolute removes the item from the grid.
:::

## Assignment

In ShowGrid.html build a ul and four li elements. Put class feature on the first li. In CSS set display grid, repeat 3 of minmax 0 and 1fr, gap 16px, and zero list padding. On feature set grid-column span 2. In the browser, check that the first row has the feature and one episode, and the next row has two episodes. Then remove the span and note that the four items auto-place in a straight run. Finally write grid-column 1 / 3 and compare it with span 2. Draw lines 1 through 4 in a short note.

## Q&A

:::qa
How is grid different from flex?
---
Flex is a line in one direction. Grid is tracks of rows and columns that stay straight on the next row. Both turn direct children into items and both use gap.

If the next line must sit under the columns above, choose grid. If it is only a navbar or a cart row, choose flex. The two can nest.
:::

:::qa
How does 1fr share free space?
---
Fixed tracks and gaps take their space first. The remaining width is shared by fr tracks in the ratio of their numbers. 2fr takes twice 1fr.

If the content minimum is bigger than the free space, the row overflows. minmax(0, 1fr) lowers that minimum toward zero and reduces the overflow.
:::

:::qa
What does grid-column 1 / 3 mean?
---
The item runs from line 1 to line 3. Three columns have lines 1, 2, 3, and 4. 1 / 3 is the first two columns. The end line is not included.

span 2 is those same two tracks when the start is auto. -1 is the last line. A wrong end can create implicit tracks.
:::

:::qa
What does auto-fit do with empty tracks?
---
auto-fit drops them so the remaining items stretch. auto-fill keeps the empty tracks, so the items stay packed to one side.

Both appear in the repeat(auto-fit or auto-fill, minmax(...)) pattern. The difference shows when there are few items and the container is wide.
:::

:::qa
How does dense change keyboard order?
---
dense fills visual holes with later items. The keyboard and a screen reader stay in HTML order. The item that looks first can be later in focus.

Keep the sparse default for a list that has a sequence. dense is for a gallery where order does not matter. Fix a hole by changing the span.
:::

:::qa
Why does flex inside a grid item not break the outer grid?
---
The outer element stays one grid item. display flex inside it only turns its children into flex items. The outer grid still counts the whole item as one cell.

Keep the page as grid and the small row in the card as flex. A nested grid is allowed too, but start with one level. Keep the reading order in the HTML.
:::

