---
title: "Text and links"
slug: text-and-links
section: html-css
code: none
description: "Sound HTML for headings, paragraphs, lists, links, emphasis, and images."
tags: [html, headings, links, images]
---

## Introduction

You already have the skeleton of a document. This chapter puts words inside the body. A heading level says which title is the big topic and which title is a part inside it. A paragraph keeps one thought separate. A list keeps several short items in one group. A link takes a visitor to another address. An image comes with a text alternative, because not everyone can see the picture.

This chapter is written from zero, so each tag gets its own job. Looking bold on the screen and marking importance in HTML are not the same thing. b only looks bold. strong says the words matter. br breaks a line, but it does not start a new paragraph. If you hold these differences now, later CSS will change color, not meaning.

## 1. Headings and paragraphs

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato jaisa list page headings, links, aur images se banta hai. Yeh Zomato ka private page nahi hai, sirf seekhne ka example hai.
en: A list page like Zomato is built from headings, links, and images. This is a teaching example, not a private page from Zomato.
:::

:::steps
title: Headings and paragraphs
subtitle: Like Zomato showing a restaurant title
nodes: h1 | h2 | h3
captions: page | section | detail
pill: ok | focus
step: 1. One page title | h1 is the main title of the whole page. | focus: 0
step: 2. A section title | h2 is the title of one part of that page. | focus: 1
step: 3. A smaller title | h3 is a smaller title inside that part. | focus: 2
:::

### 1.1 Heading levels

:::steps
title: Heading levels
subtitle: Like Zomato and Heading levels
nodes: h1 | h2 | h3
captions: page | section | detail
pill: ok | focus
step: 1. One page title | h1 is the main title of the whole page. | focus: 0
step: 2. A section title | h2 is the title of one part of that page. | focus: 1
step: 3. A smaller title | h3 is a smaller title inside that part. | focus: 2
:::

Heading elements run from h1 through h6. The number is a level, not a font size. h1 is the top topic of the page. Keeping one h1 on a page is clear, so a screen reader can tell what the document is about. h2 names a large part of that topic, such as a cuisine. h3 is a subtopic inside that part, such as one restaurant. Do not skip a level. If you write h3 right after h1, one step is missing from the outline. CSS can change the size later, but the meaning of the level stays.

Do not put a whole paragraph inside a heading. A heading is a short title. The detail belongs in a p under it. People often treat h1 as only a big font and turn every bold line into an h1. That breaks the outline. If you only want a visual size, that is a CSS job, not a new heading level. On a menu page the h1 can be Open kitchens, the h2 can be South Indian, and each restaurant name can be an h3. That outline is readable for a visitor and for assistive tech.

This file has headings, paragraphs, a list, a link, and an image. It is not run. Read the order of the tags.

```html CityList.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Open kitchens</title>
</head>
<body>
  <h1>Open kitchens</h1>
  <p>Places serving lunch near you.</p>
  <h2>South Indian</h2>
  <ul>
    <li>Idli</li>
    <li>Dosa</li>
  </ul>
  <p>See the <a href="https://www.zomato.com">full list</a>.</p>
  <img src="plate.jpg" alt="A plate of idli with chutney">
</body>
</html>
```

### 1.2 Paragraphs and line breaks

:::steps
title: Paragraphs and line breaks
subtitle: Like Zomato and Paragraphs and line breaks
nodes: p | Space | br
captions: thought | collapse | rare
pill: ok | focus
step: 1. One thought | p makes one thought its own element. | focus: 0
step: 2. Spaces collapse | Several spaces in the source become one space on the screen. | focus: 1
step: 3. Break rarely | Use br only when the line break itself is the content. | focus: 2
:::

The p element is a paragraph. A new thought is a new p. A blank line you leave in the source file does not become a new paragraph for the browser unless you write a new p. In HTML text, many spaces and newlines collapse into one space. That is why you can indent the file and the visitor does not see the indent. If you use a pre element, spaces survive, but pre is for code or a poem, not for ordinary menu text.

br is a void element that breaks a line. It can be right for separate lines inside an address. Stacking ten br tags between two dishes is wrong. Those should be a list or two paragraphs. CSS margin controls the gap between paragraphs, not br. When you build a gap from br, a screen reader hears useless breaks and it becomes hard to change the gap with CSS. Let a paragraph stay a paragraph.

## 2. Lists

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato jaisa list page headings, links, aur images se banta hai. Yeh Zomato ka private page nahi hai, sirf seekhne ka example hai.
en: A list page like Zomato is built from headings, links, and images. This is a teaching example, not a private page from Zomato.
:::

:::steps
title: Lists
subtitle: Like Zomato showing a dish list
nodes: ul | ol | li
captions: bullets | numbers | item
pill: ok | focus
step: 1. Unordered | ul is for items whose order does not matter. | focus: 0
step: 2. Ordered | ol is for when first, second, and third matter. | focus: 1
step: 3. Each item | li is one item, not the list itself. | focus: 2
:::

### 2.1 ul and ol

:::steps
title: ul and ol
subtitle: Like Zomato and ul and ol
nodes: ul | ol | li
captions: bullets | numbers | item
pill: ok | focus
step: 1. Unordered | ul is for items whose order does not matter. | focus: 0
step: 2. Ordered | ol is for when first, second, and third matter. | focus: 1
step: 3. Each item | li is one item, not the list itself. | focus: 2
:::

ul is an unordered list. The order of items does not carry meaning, such as the sides on a plate. ol is an ordered list. Order does carry meaning, such as the steps of a recipe. The children of both are li elements, list items. Do not write bare text inside a ul. Each item needs its own li. The browser gives ul bullets and ol numbers from the user agent stylesheet. Those numbers are not part of your content. CSS can remove them, but the list remains a list for assistive tech.

A nested list means another list inside one li. Write the item text first, then the inner ul. The inner list is a child of that item, not a sibling of it. Bad nesting breaks the tree here too. On a menu, a cuisine can be a ul and one of its li elements can hold a ul of dishes. This is different from headings. A heading builds an outline. A list builds a group of items. Both can sit on one page: an h2 names the section, and a ul under it holds the dishes.

### 2.2 Description lists

:::steps
title: Description lists
subtitle: Like Zomato and Description lists
nodes: dl | dt | dd
captions: pairs | name | detail
pill: ok | focus
step: 1. The pair list | dl is a group of names and their details. | focus: 0
step: 2. The name | dt is the term, such as a dish name. | focus: 1
step: 3. The detail | dd is the explanation of that term. | focus: 2
:::

dl is a description list. It is not for bullets. It is for pairs of a name and its meaning. dt is the description term, such as Idli. dd is the description detail, such as steamed rice cakes. One dt can be followed by one or more dd elements. On a restaurant page, hours, price, and address can use this shape when they are details of one term. If you only have a column of names, ul is enough. Choose dl when each name has an explanation.

Do not turn a dl into a table. A table is for data in rows and columns when you have header cells. Putting two words side by side can be a CSS job, but in HTML the relationship is clear with dt and dd. A screen reader can announce a description list. If you fake a definition with divs, that relationship disappears. At the start, remember three tags: dl is the group, dt is the name, and dd is the detail.

## 3. Links

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato jaisa list page headings, links, aur images se banta hai. Yeh Zomato ka private page nahi hai, sirf seekhne ka example hai.
en: A list page like Zomato is built from headings, links, and images. This is a teaching example, not a private page from Zomato.
:::

:::steps
title: Links
subtitle: Like Zomato showing a restaurant link
nodes: a | href | Text
captions: element | address | label
pill: ok | focus
step: 1. The anchor | The a element is a link when it has href. | focus: 0
step: 2. The address | href is an absolute or a relative address. | focus: 1
step: 3. The visible words | The link text should say where the click goes. | focus: 2
:::

### 3.1 The href attribute

:::steps
title: The href attribute
subtitle: Like Zomato and The href attribute
nodes: a | href | Text
captions: element | address | label
pill: ok | focus
step: 1. The anchor | The a element is a link when it has href. | focus: 0
step: 2. The address | href is an absolute or a relative address. | focus: 1
step: 3. The visible words | The link text should say where the click goes. | focus: 2
:::

The a element is an anchor. When it has an href attribute, it becomes a link. The value of href is an address. An absolute address starts with https:// and names the full place. A relative address can be another file on the same site, such as menu.html or places/pune.html. A value of #lunch jumps to an id on the same page, when some element has id lunch. An a with no href does not navigate. Do not write click here as the visible text. Write Full list or Pune restaurants, so the text still makes sense alone.

Check link text by reading it apart from the sentence around it. A screen reader sometimes reads a list of only the links. Here and more are useless in that list. Two links with the same words should not go to different places. If there are two restaurants, put the name on each link. Do not start href with javascript:. That is not an address. It is an old pattern that hurts both keyboard use and security. Keep a real page address in href.

### 3.2 New tabs and rel

:::steps
title: New tabs and rel
subtitle: Like Zomato and New tabs and rel
nodes: Same tab | target | rel
captions: default | blank | noopener
pill: ok | focus
step: 1. Stay by default | With no target, the link opens in the same tab. | focus: 0
step: 2. New tab is a choice | target _blank asks for a new tab. | focus: 1
step: 3. Add rel | rel noopener keeps that new tab safer. | focus: 2
:::

The default is that a link opens in the same tab. The visitor can return with the back button. target="_blank" asks for a new tab. Do not put that on every link. A new tab is reasonable when the visitor should not lose the current page, such as external help in the middle of a payment step. When you use _blank, also write rel="noopener". noopener stops the new page from controlling the old page through window.opener. Modern browsers often add that protection on _blank themselves, and writing rel is still clear.

The rel attribute names a relationship. A stylesheet link uses rel="stylesheet", which is different from an anchor. An anchor can also use noreferrer, which drops the referrer header. For a start, keep same-tab links until the reason for a new tab is clear. Do not treat a link as a button. If a click does not open a new address and only runs an action on the page, that is a button, which the semantic chapter covers. Here, a is only navigation.

## 4. Emphasis and images

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato jaisa list page headings, links, aur images se banta hai. Yeh Zomato ka private page nahi hai, sirf seekhne ka example hai.
en: A list page like Zomato is built from headings, links, and images. This is a teaching example, not a private page from Zomato.
:::

:::steps
title: Emphasis and images
subtitle: Like Zomato showing a plate image
nodes: strong | em | Not style
captions: important | stress | css
pill: ok | focus
step: 1. Importance | strong means importance. | focus: 0
step: 2. Stress | em means stress, like emphasis in speech. | focus: 1
step: 3. Style is separate | Making text look bold is a CSS job. | focus: 2
:::

### 4.1 strong and em

:::steps
title: strong and em
subtitle: Like Zomato and strong and em
nodes: strong | em | Not style
captions: important | stress | css
pill: ok | focus
step: 1. Importance | strong means importance. | focus: 0
step: 2. Stress | em means stress, like emphasis in speech. | focus: 1
step: 3. Style is separate | Making text look bold is a CSS job. | focus: 2
:::

The strong element marks strong importance. A warning such as Kitchen closed can live in it. The em element marks stress, the part of a sentence you would say more firmly. Browsers often show strong as bold and em as italic, but that is default style, not the meaning. The b element is the older way to ask for a bold look without importance. The i element is for italic, such as a taxonomic name, without stress. When the meaning is importance, write strong. When you only want color or weight, write CSS.

Do not wrap a whole paragraph in emphasis. If everything is strong, nothing is strong. One or two words are enough. A heading already carries importance, so strong inside it is often extra. A screen reader can give strong and em a different voice. If you bold a span with CSS, the look may match, but importance will not be announced. First ask whether this is meaning or only appearance. If it is meaning, use strong or em. If it is appearance, use CSS.

### 4.2 img and alt

:::steps
title: img and alt
subtitle: Like Zomato and img and alt
nodes: src | alt | Empty alt
captions: file | words | decorative
pill: ok | focus
step: 1. Point at the file | src is the address of the image file. | focus: 0
step: 2. Write the alternative | alt is the text that can stand in for the image. | focus: 1
step: 3. Decorative is empty | If it is only decoration, alt is an empty string. | focus: 2
:::

img is a void element. The src attribute is the file address, relative or absolute. The alt attribute is the text alternative. It is not a caption. A caption belongs in a separate p, or in figure and figcaption. alt is the words that show when the image does not load, and the words a screen reader speaks. A plate of idli with chutney is a sound alt when that is what the picture shows. image, photo, or the file name is a poor alt, because it adds no information. Do not repeat the alt if the same fact is already in the paragraph beside it.

If the image is only decoration and adds no information, write alt="". An empty alt means a screen reader should skip it. Do not leave the alt attribute out. A missing alt and an empty alt are different. With a missing alt, some tools read the file name. width and height attributes can state the size early so the page does not jump while loading. In CSS, max-width: 100% and height: auto let the image shrink on a small screen. That CSS is below. Get alt right in the HTML first.

This CSS gives separate rules to headings, links, and images. The browser does not execute this file here.

```css CityList.css
h1 {
  font-size: 2rem;
  line-height: 1.2;
}
h2 {
  font-size: 1.4rem;
}
a {
  color: #0b57d0;
}
img {
  max-width: 100%;
  height: auto;
}
```

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A heading level is an outline, not a font size. | h1 is outline. Size is CSS.
line: A new thought is a new paragraph. | A new thought is a new p.
line: Use a list when you have several items. | Several items belong in a list.
line: Link text should name the destination. | The link text should name the place.
line: Strong means importance, not just bold. | strong is importance.
line: Every image needs an alt, even if it is empty. | Every img needs alt. Empty is fine for decoration.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Headings and paragraphs.** Heading elements run from h1 through h6. The number is a level, not a font size. h1 is the top topic of the page. Keeping one h1 on a page is clear, so a screen reader can tell what the document is about. h2 names a large part of that topic, such as a cuisine. h3 is a subtopic inside that part, such as one restaurant. Do not skip a level. If you write h3 right after h1, one step is missing from the outline. CSS can change the size later, but the meaning of the level stays.
- **2. Lists.** ul is an unordered list. The order of items does not carry meaning, such as the sides on a plate. ol is an ordered list. Order does carry meaning, such as the steps of a recipe. The children of both are li elements, list items. Do not write bare text inside a ul. Each item needs its own li. The browser gives ul bullets and ol numbers from the user agent stylesheet. Those numbers are not part of your content. CSS can remove them, but the list remains a list for assistive tech.
- **3. Links.** The a element is an anchor. When it has an href attribute, it becomes a link. The value of href is an address. An absolute address starts with https:// and names the full place. A relative address can be another file on the same site, such as menu.html or places/pune.html. A value of #lunch jumps to an id on the same page, when some element has id lunch. An a with no href does not navigate. Do not write click here as the visible text. Write Full list or Pune restaurants, so the text still makes sense alone.
- **4. Emphasis and images.** The strong element marks strong importance. A warning such as Kitchen closed can live in it. The em element marks stress, the part of a sentence you would say more firmly. Browsers often show strong as bold and em as italic, but that is default style, not the meaning. The b element is the older way to ask for a bold look without importance. The i element is for italic, such as a taxonomic name, without stress. When the meaning is importance, write strong. When you only want color or weight, write CSS.

## Practice Questions

1. What is the difference between h1 and h2?

:::answer
**Answer:** h1 is the main title of the page. h2 is the title of a large part inside it.

1. The number is a level, not a font size.
2. Do not skip a level.
3. CSS can change size. It does not change the outline.

**Edges:** Several h1 elements on one page scatter the outline.
:::

2. When do you choose ul or ol?

:::answer
**Answer:** Choose ul when order does not matter. Choose ol when the order of steps matters.

1. Items of both live in li elements.
2. Bullets and numbers are the browser default.
3. A nested list should sit inside an li.

**Edges:** If you have only a name and a detail, consider dl, not ul.
:::

3. What should the visible text of a link be?

:::answer
**Answer:** The text alone should say where the click goes. Click here is not enough.

1. href is the address.
2. Relative and absolute addresses are both valid.
3. Two links with the same words should not have different destinations.

**Edges:** An a without href does not navigate.
:::

4. What should you write with target _blank?

:::answer
**Answer:** Write rel="noopener" so the new page cannot control the old page.

1. The default is the same tab.
2. Do not open a new tab for every link.
3. noopener is the name of the relationship.

**Edges:** Modern browsers often add this protection themselves, and rel is still clear.
:::

5. What is the difference between strong and b?

:::answer
**Answer:** strong is importance. b is the older way to look bold.

1. em is stress. Italic as a default is only style.
2. Do not make a whole paragraph strong.
3. If you only want weight, use CSS.

**Edges:** A screen reader can announce strong, not a span that is only bold.
:::

6. When is alt empty?

:::answer
**Answer:** When the image is only decoration and adds no information, alt is an empty string.

1. The alt of an informative image describes the scene.
2. A missing alt and an empty alt are different.
3. alt is not a caption.

**Edges:** A file name, or only the word photo, is a poor alt.
:::

## Assignment

Build CityList.html. Include one h1, two h2 elements, a ul with two li elements under each h2, and a paragraph with an absolute link. The link text should name the destination, not click here. Add an img whose alt describes a plate, and one decorative img whose alt is empty. In CityList.css give h1 and h2 different font sizes, give the link a color, and set img max-width to 100 percent. Open it in a browser and check the heading outline, including what a missing image should say.

## Q&A

:::qa
Is a heading level about size or about outline?
---
The level is about the outline. h1 is the top topic of the page, h2 is a part of it, and h3 is a detail of that part. A browser may show a higher number in a smaller font by default, but that is style.

Use CSS when you want a different size. Do not skip a level, or the outline gets a gap. Keeping a single h1 keeps the page clear.
:::

:::qa
How does HTML treat spaces?
---
In normal text, many spaces and newlines collapse into one space. Indentation is only for you to read. A blank line does not become a new paragraph by itself.

A new thought should be a new p. Use br only when the break itself is content, such as separate lines of an address. pre keeps spaces, but it is for code or a poem.
:::

:::qa
What jobs do ul, ol, and dl do?
---
ul is for unordered items, where order carries no meaning. ol is for ordered steps. The children of both are li elements. dl is for name and detail pairs, with dt and dd.

Bullets and numbers are user agent style. Removing them with CSS does not remove the meaning of the list. Put a nested list inside an li.
:::

:::qa
What makes link text good?
---
Good link text names the destination when read alone. Pune restaurants is good. Click here is poor, because it becomes useless in a list of links. href holds an absolute or relative address.

The same tab is the default. With target _blank, write rel noopener. Do not use a javascript: href. If the click does not navigate, think about a button instead of a.
:::

:::qa
How are strong and em different from CSS?
---
strong marks importance. em marks stress. A browser may show them as bold and italic, but the meaning is not the style. b and i are mostly appearance.

If you only want weight or color, use CSS. Do not make a whole line strong. A screen reader can treat strong and em differently, and it will not do that for a span that is only bold.
:::

:::qa
How do you write alt text for an image?
---
alt is a text alternative, not a caption. Write, in short words, what is informational in the picture. A plate of idli with chutney is right when that is the scene. photo or a file name is not.

A decorative image gets an empty alt string, so a screen reader skips it. Do not remove the attribute. figure and figcaption are for a caption when you want one that is visible.
:::

