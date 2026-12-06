---
title: "CSS selectors"
slug: css-selectors
section: html-css
code: none
description: "Selector, declaration, cascade, and specificity from zero."
tags: [css, selector, cascade, specificity]
---

## Introduction

CSS is the language that changes how HTML elements look. It does not change their meaning. A selector says which elements a rule applies to. A selector is a pattern that matches nodes in the tree. In this chapter you will learn type, class, and id selectors, then the cascade and specificity. The cascade is the process the browser uses to pick one winner when several rules set the same property. Specificity is one part of that choice, not the whole cascade.

The browser already brings a user agent stylesheet. That is why an h1 looks large and a link looks blue even when you wrote no CSS. Your file overrides those defaults when your selector matches and you set the same property. If you do not set color, another rule does not win color. Each property is decided on its own. Hold that idea now so flex and grid do not confuse it later.

## 1. What a selector is

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra jaisa product card CSS selectors se price ko alag dikha sakta hai. Yeh Myntra ka private stylesheet nahi hai, sirf seekhne ka example hai.
en: A product card like Myntra can make a price look different with CSS selectors. This is a teaching example, not a private stylesheet from Myntra.
:::

:::steps
title: What a selector is
subtitle: Like Myntra showing a price rule
nodes: Selector | Property | Value
captions: who | what | how
pill: ok | focus
step: 1. Who matches | The selector chooses elements. | focus: 0
step: 2. Which property | The property is the thing that changes, such as color. | focus: 1
step: 3. The value | The value is the new setting. | focus: 2
:::

### 1.1 Parts of a rule

:::steps
title: Parts of a rule
subtitle: Like Myntra and Parts of a rule
nodes: Selector | Property | Value
captions: who | what | how
pill: ok | focus
step: 1. Who matches | The selector chooses elements. | focus: 0
step: 2. Which property | The property is the thing that changes, such as color. | focus: 1
step: 3. The value | The value is the new setting. | focus: 2
:::

A CSS rule starts with a selector and holds declarations inside curly braces. A declaration is property: value;. p { color: #222222; } means the text color of every paragraph is that dark gray. The selector is p, the property is color, and the value is #222222. The semicolon ends the declaration. One rule can hold several declarations. They do not win or lose together. Color is decided separately from margin. That is why half of one rule can apply if another property is stronger somewhere else.

A selector works only when some element in the tree matches. A wrong name, such as a class prize instead of price, matches nobody and does not shout an error. The browser skips it. So the class in HTML and the selector in CSS need the same spelling. In HTML documents, CSS is case-sensitive for classes and ids. .Price and .price are different. Comments look like /* like this */. A double slash comment does not work in CSS.

### 1.2 Where the CSS lives

:::steps
title: Where the CSS lives
subtitle: Like Myntra and Where the CSS lives
nodes: File | link | style
captions: sheet | head | avoid
pill: ok | focus
step: 1. A separate file | Most CSS lives in its own file. | focus: 0
step: 2. Link it | A link tag in the head connects that file. | focus: 1
step: 3. Avoid inline | Think of the style attribute only for a small spot. | focus: 2
:::

The clearest place is a separate .css file. In the HTML head, link rel="stylesheet" href="ShirtCard.css" connects that file. The browser parses the HTML, sees the link, and applies the CSS. One file can be shared by many pages. A style block in the head also works, but on a large site it gets mixed up. The style attribute is an inline declaration on the element. It is not a selector. It is stronger than normal author selectors, so it is harder to override later. Keep a separate file at the start.

The user agent stylesheet is the first layer. Your author stylesheet comes after it. When both set the same property and your selector matches, your normal declaration beats the user agent's normal declaration. That is how a link's blue color gets overridden. If you write nothing, the user agent rule shows. This is the first practical part of the cascade: origin. The author origin is your CSS. The user agent origin is the browser default.

This is a product card with an id, a class, and two paragraphs. The CSS file selects these. It is not run.

```html ShirtCard.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Linen shirt</title>
  <link rel="stylesheet" href="ShirtCard.css">
</head>
<body>
  <article id="hero" class="card">
    <h1>Linen shirt</h1>
    <p class="price">₹999</p>
    <p>Teaching price, not a live offer.</p>
  </article>
</body>
</html>
```

## 2. Type, class, and id

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra jaisa product card CSS selectors se price ko alag dikha sakta hai. Yeh Myntra ka private stylesheet nahi hai, sirf seekhne ka example hai.
en: A product card like Myntra can make a price look different with CSS selectors. This is a teaching example, not a private stylesheet from Myntra.
:::

:::steps
title: Type, class, and id
subtitle: Like Myntra showing a shirt card
nodes: Name | All | Broad
captions: p | every | careful
pill: ok | focus
step: 1. The tag name | A type selector matches the element name. | focus: 0
step: 2. Every match | p applies to every paragraph. | focus: 1
step: 3. Often too broad | Write a page-wide p only when they really are the same. | focus: 2
:::

### 2.1 The type selector

:::steps
title: The type selector
subtitle: Like Myntra and The type selector
nodes: Name | All | Broad
captions: p | every | careful
pill: ok | focus
step: 1. The tag name | A type selector matches the element name. | focus: 0
step: 2. Every match | p applies to every paragraph. | focus: 1
step: 3. Often too broad | Write a page-wide p only when they really are the same. | focus: 2
:::

A type selector is the tag name: p, h1, article, a. It matches every element of that name, anywhere on the page, unless you narrow it with a combinator. p { color: #222222; } applies to the price paragraph in the hero card and also to the teaching line under it. That is fine when every paragraph shares a base color. It is wrong when you only wanted to change the price. A class is for that. A type selector is the lightest kind in specificity.

The universal selector * matches every element. Its specificity weight is zero, like combinators. * { box-sizing: border-box; } is a common reset, which the next chapter will use. Do not use it to set color, because it will color buttons and inputs too. An attribute selector also exists, such as a[href], which matches only anchors that have an href. It weighs the same as a class. Work with type and class for now, and remember the attribute selector when you need to select by input type.

### 2.2 class and id

:::steps
title: class and id
subtitle: Like Myntra and class and id
nodes: class | id | Many
captions: group | one | reuse
pill: ok | focus
step: 1. A group | A class can sit on many elements. | focus: 0
step: 2. One name | An id should belong to one element on the page. | focus: 1
step: 3. Reuse the class | A new look is a new class, not a new id. | focus: 2
:::

A class selector is written with a dot: .price. It matches every element whose class list includes price. In HTML, class="card price" is two classes. In CSS, .card and .price are different selectors. One element can take many classes. An id selector is written with a hash: #hero. An id should be unique on the page. Giving two elements the same id is an HTML mistake, even if CSS still grabs the first. Prefer a class for styling. Keep an id when the page needs to jump to that one place, such as href="#hero".

A class name should say the job, not the color. .price is fine. .green breaks the day the design turns brown. One class should do one job. If the price is both bold and green, those can live in one component class when they always arrive together. An id selector is very strong. To override #hero p you need another id or !important, and both are expensive. Select the parts inside a card with classes, not the whole tree with an id.

## 3. Combinators

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra jaisa product card CSS selectors se price ko alag dikha sakta hai. Yeh Myntra ka private stylesheet nahi hai, sirf seekhne ka example hai.
en: A product card like Myntra can make a price look different with CSS selectors. This is a teaching example, not a private stylesheet from Myntra.
:::

:::steps
title: Combinators
subtitle: Like Myntra showing a p inside a card
nodes: Space | Child | Group
captions: inside | direct | comma
pill: ok | focus
step: 1. Anywhere inside | A space is a descendant, at any depth. | focus: 0
step: 2. Direct child only | A greater-than sign is only a direct child. | focus: 1
step: 3. Same declarations | A comma gives several selectors one rule. | focus: 2
:::

### 3.1 Descendant and child

:::steps
title: Descendant and child
subtitle: Like Myntra and Descendant and child
nodes: Space | Child | Group
captions: inside | direct | comma
pill: ok | focus
step: 1. Anywhere inside | A space is a descendant, at any depth. | focus: 0
step: 2. Direct child only | A greater-than sign is only a direct child. | focus: 1
step: 3. Same declarations | A comma gives several selectors one rule. | focus: 2
:::

article p is a descendant combinator. The space means the p can be anywhere inside the article. article > p is a child combinator. It is only a p that is a direct child of the article, not a grandchild. In the card, the price paragraph is a direct child, so both match. If you wrap the price in a div, article > p misses it and article p still finds it. A combinator does not add specificity by itself. The weight belongs to the selectors on either side.

h1, h2 { font-family: Georgia, serif; } is grouping. The comma means those declarations apply to both selectors. It is not one selector that requires both an h1 and an h2 together. Each part matches on its own. The adjacent sibling h1 + p is a p that comes immediately after an h1. The general sibling h1 ~ p is a p that comes after an h1, with other things allowed between them. These help when you do not want to add a class. A class is often clearer. Sibling selectors break when the structure breaks.

### 3.2 Pseudo-classes

:::steps
title: Pseudo-classes
subtitle: Like Myntra and Pseudo-classes
nodes: :hover | :focus-visible | Weight
captions: pointer | keyboard | like a class
pill: ok | focus
step: 1. Pointer | :hover matches while the pointer is over the element. | focus: 0
step: 2. Keyboard focus | :focus-visible matches keyboard focus. | focus: 1
step: 3. Same weight as a class | A pseudo-class counts the same as a class. | focus: 2
:::

A pseudo-class names a state or a position of an element. :hover matches while a pointer is over the element. :focus-visible matches when the element is focused from the keyboard and the browser should show a ring. The accessibility chapter goes deeper. For now, know that :focus-visible has the same specificity as a class. a:hover is one type plus one pseudo-class, so it adds one in the class column. The pseudo-element ::before counts in the type column. Do not mix them up. One colon is a pseudo-class. Two colons are a pseudo-element.

:first-child matches when the element is the first child of its parent. That is the first element, not the first p. If the first child of the article is an h1, p:first-child does not match. p:first-of-type is the first p. That difference creates bugs. Do not use state selectors to do layout. Do not change size so much on hover that the page jumps. And :hover alone is unreliable on a phone, because a touch can leave hover stuck. Do not replace keyboard focus with hover.

## 4. Cascade and specificity

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra jaisa product card CSS selectors se price ko alag dikha sakta hai. Yeh Myntra ka private stylesheet nahi hai, sirf seekhne ka example hai.
en: A product card like Myntra can make a price look different with CSS selectors. This is a teaching example, not a private stylesheet from Myntra.
:::

:::steps
title: Cascade and specificity
subtitle: Like Myntra showing one color winner
nodes: Origin | Specificity | Order
captions: layer | tuple | later
pill: ok | focus
step: 1. Origin and importance | First see which layer it is, author or user agent. | focus: 0
step: 2. Specificity | Then compare the tuple of the matching rules. | focus: 1
step: 3. Source order | If the tuple ties, the later rule wins. | focus: 2
:::

### 4.1 The cascade picks a winner

:::steps
title: The cascade picks a winner
subtitle: Like Myntra and The cascade picks a winner
nodes: Origin | Specificity | Order
captions: layer | tuple | later
pill: ok | focus
step: 1. Origin and importance | First see which layer it is, author or user agent. | focus: 0
step: 2. Specificity | Then compare the tuple of the matching rules. | focus: 1
step: 3. Source order | If the tuple ties, the later rule wins. | focus: 2
:::

The cascade means one winner for one property on one element. Several declarations can match. The browser sorts them. First comes origin and importance. Your normal author style beats the user agent's normal style. !important changes importance. It is not a specificity point. An !important in an author stylesheet can even beat a normal inline style. That is why you keep !important rare. It locks the next file out. A normal inline style attribute beats normal selectors. Do not write inline styles at the start.

When origin and importance are the same, specificity is compared. When that also ties, the declaration that comes later in the stylesheet wins. The order of link tags is source order too. A file linked later beats an earlier file at the same specificity. Each property runs its own cascade. In the sample CSS, .price sets color and #hero .price sets letter-spacing. The id rule does not change the color winner, because it never declares color. A property you did not write is not in the race.

### 4.2 Specificity is a tuple

:::steps
title: Specificity is a tuple
subtitle: Like Myntra and Specificity is a tuple
nodes: Id | Class | Type
captions: first | second | third
pill: ok | focus
step: 1. Count ids | The first number is the count of id selectors. | focus: 0
step: 2. Count classes | The second number counts classes, attributes, and pseudo-classes. | focus: 1
step: 3. Count types | The third number counts types and pseudo-elements. | focus: 2
:::

Specificity is a tuple of three numbers, compared from the left, not added into one score. The first number counts id selectors. The second counts class selectors, attribute selectors, and pseudo-classes. The third counts type selectors and pseudo-elements. p is (0, 0, 1). .price is (0, 1, 0). #hero .price is (1, 1, 0). One id beats any number of classes. Eleven classes do not beat one id. That is why you should not learn it as 100, 10, and 1 points. That base-ten sum becomes wrong.

In the sample, both p and .price set color on the price paragraph. .price wins, so the text is green, not gray. article p sets margin. Its specificity is (0, 0, 2), two type selectors. It is not in the color race. Inheritance is a separate step. color inherits. margin does not. If no color declaration matches the child, the parent's color can show. The parent's selector specificity is not added onto the child. A rule that does not match is not specificity zero. It is not in the list.

These rules use type, class, and id selectors. Color comes only from declarations that set color. This file is not executed.

```css ShirtCard.css
p {
  color: #222222;
}
.price {
  color: #0a7a28;
  font-weight: 700;
}
#hero .price {
  letter-spacing: 0.02em;
}
article p {
  margin-bottom: 0.5rem;
}
```

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A selector is a pattern that matches elements. | A selector is a pattern.
line: A declaration sets one property. | A declaration sets one property.
line: The cascade picks one winner for each property. | The cascade picks one winner per property.
line: Specificity is a tuple, not a pile of points. | Specificity is a tuple, not points.
line: One id beats any number of classes. | One id beats any number of classes.
line: If specificity ties, the later rule wins. | A tie goes to the later rule.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. What a selector is.** A CSS rule starts with a selector and holds declarations inside curly braces. A declaration is property: value;. p { color: #222222; } means the text color of every paragraph is that dark gray. The selector is p, the property is color, and the value is #222222. The semicolon ends the declaration. One rule can hold several declarations. They do not win or lose together. Color is decided separately from margin. That is why half of one rule can apply if another property is stronger somewhere else.
- **2. Type, class, and id.** A type selector is the tag name: p, h1, article, a. It matches every element of that name, anywhere on the page, unless you narrow it with a combinator. p { color: #222222; } applies to the price paragraph in the hero card and also to the teaching line under it. That is fine when every paragraph shares a base color. It is wrong when you only wanted to change the price. A class is for that. A type selector is the lightest kind in specificity.
- **3. Combinators.** article p is a descendant combinator. The space means the p can be anywhere inside the article. article > p is a child combinator. It is only a p that is a direct child of the article, not a grandchild. In the card, the price paragraph is a direct child, so both match. If you wrap the price in a div, article > p misses it and article p still finds it. A combinator does not add specificity by itself. The weight belongs to the selectors on either side.
- **4. Cascade and specificity.** The cascade means one winner for one property on one element. Several declarations can match. The browser sorts them. First comes origin and importance. Your normal author style beats the user agent's normal style. !important changes importance. It is not a specificity point. An !important in an author stylesheet can even beat a normal inline style. That is why you keep !important rare. It locks the next file out. A normal inline style attribute beats normal selectors. Do not write inline styles at the start.

## Practice Questions

1. What is the difference between a selector and a declaration?

:::answer
**Answer:** A selector chooses elements. A declaration is one property and its value.

1. A rule can hold several declarations.
2. Each property cascades on its own.
3. The semicolon ends the declaration.

**Edges:** A property you did not write is not in the race.
:::

2. Which do you prefer for styling, class or id?

:::answer
**Answer:** Prefer a class. An id is very strong and should be unique on the page.

1. One element can have many classes.
2. The same id on two elements is an HTML mistake.
3. Keep an id for a jump, such as #hero.

**Edges:** .Price and .price are different selectors.
:::

3. What is the difference between article p and article > p?

:::answer
**Answer:** A space is a descendant anywhere inside. > is only a direct child.

1. The combinator itself adds no weight.
2. A div in between can break a child selector.
3. A comma groups different selectors onto one rule.

**Edges:** h1 + p grabs only the immediate next sibling.
:::

4. What is compared first in the cascade?

:::answer
**Answer:** First origin and importance, then specificity, then source order.

1. Author normal beats user agent normal.
2. !important is importance, not a specificity point.
3. On the same tuple, the later rule wins.

**Edges:** A normal inline style beats normal selectors.
:::

5. If both .price and p set color, which wins?

:::answer
**Answer:** .price wins because a class is stronger than a type.

1. The specificity of p is (0, 0, 1).
2. The specificity of .price is (0, 1, 0).
3. Compare from the left. Do not add points.

**Edges:** If #hero .price does not set color, it is not in the color race.
:::

6. Why does one id not lose to eleven classes?

:::answer
**Answer:** Specificity is a tuple. The id count is compared first, so a pile of classes does not pass it.

1. The first number is ids.
2. The second number is classes.
3. Base-ten 100 plus 10 is the wrong model.

**Edges:** * and combinators keep a weight of zero.
:::

## Assignment

In ShirtCard.html put an article with id hero and class card. Inside it put an h1, a p.price, and a normal p. In ShirtCard.css set p to a dark gray color, set .price to green and font-weight 700, and set a margin-bottom on article p. Use #hero .price only for letter-spacing, not for color. In a browser, check that the price is green and the other paragraph is gray. Then move .price above p and note whether it stays green. Write the specificity tuple as three numbers, not as points.

## Q&A

:::qa
What is a CSS selector?
---
A selector is a pattern that matches elements in the HTML tree. The rest of the rule is declarations, a property and a value. The selector chooses where the declaration applies.

If no element matches, the rule is skipped quietly. The spelling of a class must match in HTML and CSS. A wrong selector often gives no loud error.
:::

:::qa
Why does the user agent stylesheet show?
---
The browser arrives with a default CSS. That is why an h1 is large and a link is blue. That is the user agent origin. Your file is the author origin.

When you set the same property and the selector matches, your normal declaration beats that default. If you write nothing, the default shows.
:::

:::qa
In what order does the cascade decide?
---
First origin and importance, then specificity, then source order. !important changes importance. It is not an extra specificity point. A normal inline style is stronger than normal selectors.

At the same specificity, the declaration that comes later wins. The order of linked files is part of that. Each property has its own race.
:::

:::qa
Why should you not treat specificity as points?
---
It is a tuple of three numbers: ids, then classes, then types. The left number is compared first. One id beats any number of classes.

The 100, 10, and 1 sum makes eleven classes look bigger than one id, which is wrong. * and combinators add no weight.
:::

:::qa
How is inheritance different from the cascade?
---
The cascade picks a winner among matching declarations. Inheritance happens when the element has no declaration for that property and the property inherits. color inherits. margin does not.

The specificity of the parent's selector is not added onto the child. If the child has its own declaration, the parent's inherited color is not used. In the sample, .price wins its own color.
:::

:::qa
Why does #hero .price not win color when it sets letter-spacing?
---
That rule does not declare color. The cascade only looks at declarations that set that property. The letter-spacing race is separate.

In the color race, p and .price are the entries. A class is stronger than a type, so green wins. The id selector enters that race only if it writes color.
:::

