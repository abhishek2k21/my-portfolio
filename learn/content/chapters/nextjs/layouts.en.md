---
title: Layouts
slug: layouts
section: nextjs
code: js
description: "layout.js is the UI outside the child page and stays mounted when the page changes. A nested layout holds section chrome. The root layout holds html and body."
tags: [nextjs, layout, children, nested]
---

## Introduction

A layout is the idea to name first. A layout is a component that wraps a child page and stays mounted when you navigate between pages inside it. An Amazon shop header stays shop-header while the child changes from orders to order:9. If the header flashes on every click, it was copied into each page instead of living in a layout. The children prop is the slot for the current page. This file is a concept-model of that wrap, not a running Next server. When you speak, keep the layout separate from the page.

Retire this slip before it becomes a habit. The header is pasted into every page.js so each route looks finished. Copies drift, and navigation remounts the header and clears its state. Put the header in layout.js once and render children beside it. Amazon should not paste the logo into both the list page and the detail page. A layout wraps pages and stays mounted. I do not copy the header into every page.

## 1. The wrap

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a shop header kept on both the orders list and an order detail. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: The wrap
subtitle: Like Amazon showing how the header stays while the child changes
nodes: Header | List | Detail
captions: shop | orders | order
pill: ok | focus
step: 1. Header | The header stays shop-header. | focus: 0
step: 2. List | The first child is orders. | focus: 1
step: 3. Detail | The second child is order:9. | focus: 2
:::

### 1.1 The same header

:::steps
title: The same header
subtitle: Like Amazon and The same header
nodes: Header | List | Detail
captions: shop | orders | order
pill: ok | focus
step: 1. Header | The header stays shop-header. | focus: 0
step: 2. List | The first child is orders. | focus: 1
step: 3. Detail | The second child is order:9. | focus: 2
:::

Shared chrome is the idea to name first. Shared chrome belongs in the layout. The page file holds only what changes with the route. Amazon prints shop-header+orders and shop-header+order:9. The header string does not include the order id. The child does. Because the layout stays mounted, a search box in the header can keep its text. When you speak, keep chrome separate from the page.

Retire this slip before it becomes a habit. The order id is stored in the root layout because it was convenient. That state then survives into unrelated pages and shows the wrong order. Keep the id in the page, from the URL. Keep the header in the layout. An Amazon header should not remember order 9 after you leave that page. The layout holds chrome. The page holds the route's own data.

This file is a concept model, not the real React or Next runtime. The layout header stays the same when the child page changes. Read the print as a stand-in for the screen, because CI does not start the framework.

```js LayoutWrap.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function layout(header, child) {
  return { header: header, child: child };
}
function render(path) {
  const page = path === "/orders/9" ? "order:9" : "orders";
  return layout("shop-header", page);
}
const home = render("/orders");
const detail = render("/orders/9");
console.log(home.header + "+" + home.child);
console.log(detail.header + "+" + detail.child);
```

**Expected output**

```output
shop-header+orders
shop-header+order:9
```

### 1.2 children

:::steps
title: children
subtitle: Like Amazon and children
nodes: Slot | Around | Must
captions: page | chrome | render
pill: ok | focus
step: 1. Slot | children is the slot for the current page. | focus: 0
step: 2. Around | The layout is around that slot. | focus: 1
step: 3. Must | You must render children. | focus: 2
:::

Give the picture a name before you touch the tools. The name is children. The layout receives children and must render them. That is how the page appears inside the chrome. Amazon's object keeps header and child together. Dropping child would drop orders. A blank content area usually means the layout forgot children. children here is the same idea as the React children prop, filled by the router. When you speak, keep the slot separate from the chrome.

Say the trap out loud so you can hear it. The layout renders a hardcoded orders list and ignores children. The detail route never appears, because the slot is unused. Render children where the page should show. An Amazon layout that always shows the list cannot open order 9. I render children in the layout. That slot is the current page.

## 2. Nested

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a shop header kept on both the orders list and an order detail. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Nested
subtitle: Like Amazon showing how an account nav stays inside the root
nodes: Root | Section | Page
captions: shop | account | changes
pill: ok | focus
step: 1. Root | root is the outermost. | focus: 0
step: 2. Section | account is the section in the middle. | focus: 1
step: 3. Page | the page goes from orders to order:9. | focus: 2
:::

### 2.1 Two layers

:::steps
title: Two layers
subtitle: Like Amazon and Two layers
nodes: Root | Section | Page
captions: shop | account | changes
pill: ok | focus
step: 1. Root | root is the outermost. | focus: 0
step: 2. Section | account is the section in the middle. | focus: 1
step: 3. Page | the page goes from orders to order:9. | focus: 2
:::

One case you can retell is enough to show that you understand Nested layouts. A nested layout wraps only the routes inside its folder, inside the root layout. Amazon prints root>account>orders and root>account>order:9. The root and the section stay. Only the last segment changes. You do not need a layout in every folder. Add one when that section has chrome. When you speak, keep root separate from the section.

Write the wrong move down, then replace it. The nested layout repeats the html and body tags. Only the root layout owns the document shell. A second html tag is invalid. Nested layouts return a fragment or a div plus children, not a new document. An Amazon account layout should be a nav plus children, not another html tag. Only the root layout has html and body. Nested layouts are inner chrome.

This file is a concept model, not the real React or Next runtime. A nested layout keeps root and section outside the page. Read the print as a stand-in for the screen, because CI does not start the framework.

```js NestedLayout.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function nest(root, section, page) {
  return root + ">" + section + ">" + page;
}
console.log(nest("root", "account", "orders"));
console.log(nest("root", "account", "order:9"));
```

**Expected output**

```output
root>account>orders
root>account>order:9
```

### 2.2 Where state lives

:::steps
title: Where state lives
subtitle: Like Amazon and Where state lives
nodes: Header | Page | Reset
captions: lives | own | template
pill: ok | focus
step: 1. Header | Shop search can be layout state. | focus: 0
step: 2. Page | An order draft is page state. | focus: 1
step: 3. Reset | If you need a reset, think about a template. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is State lifetime. State in a layout survives navigation under that layout. State in a page resets when you leave the page. An Amazon search in the header can keep the word shoes while you open a product. A draft address should not live in the root layout or it will appear on the next order. A template remounts on navigation if you truly want the draft to clear. When you speak, keep layout state separate from page state.

In review, hunt for this pattern first. The checkout draft is stored in the root layout so it is easy to reach. Leaving checkout and coming back still shows the old card number field. Keep the draft in the page, or in a template that remounts. Amazon checkout should not keep a half-typed card in the site header. Layout state survives navigation. Page state should reset when you leave.

## 3. The root

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a shop header kept on both the orders list and an order detail. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: The root
subtitle: Like Amazon showing why the html tag is only in the root
nodes: One | Html | Inner
captions: root | body | div
pill: ok | focus
step: 1. One | There is one root layout. | focus: 0
step: 2. Html | html and body are in that file. | focus: 1
step: 3. Inner | Inner layouts are a div or a fragment. | focus: 2
:::

### 3.1 The document

:::steps
title: The document
subtitle: Like Amazon and The document
nodes: One | Html | Inner
captions: root | body | div
pill: ok | focus
step: 1. One | There is one root layout. | focus: 0
step: 2. Html | html and body are in that file. | focus: 1
step: 3. Inner | Inner layouts are a div or a fragment. | focus: 2
:::

Root layout is the idea to name first. The root layout is the document shell: html and body, fonts, and children. It wraps every route. Amazon's root can hold the skip link and the html lang, while account chrome stays nested. A second html tag in a nested layout is invalid markup. lang on the html element is an accessibility detail the root can set once. When you speak, keep the root separate from a nested layout.

Retire this slip before it becomes a habit. Each section layout copies html and body so it looks like a full document. The browser then sees nested documents, which breaks outline and styles. Write html and body only in the root layout. An Amazon account folder should not ship its own html tag. html and body live only in the root layout.

### 3.2 How to say it

:::steps
title: How to say it
subtitle: Like Amazon and How to say it
nodes: Wrap | Child | Root
captions: stay | changes | shell
pill: ok | focus
step: 1. Wrap | A layout wraps and stays. | focus: 0
step: 2. Child | The child page changes. | focus: 1
step: 3. Root | The root is the document shell. | focus: 2
:::

Give the picture a name before you touch the tools. The name is The sentence. A layout wraps the page and stays mounted. Nested layouts add section chrome. Only the root has html and body. Amazon's two prints show the header staying and the nest root, account, then page. Mention children or the slot is missing from the answer. If they ask about state, say layout state survives and page state resets. When you speak, keep the wrap separate from the shell.

Say the trap out loud so you can hear it. The answer says a layout is just a CSS file. A layout is a React component with children, not a stylesheet. Say component, children, and mounted. Amazon's header is a component that stays, not a css class name alone. A layout is a component that wraps children and stays mounted across those pages.

## 4. A skip link

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a shop header kept on both the orders list and an order detail. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: A skip link
subtitle: Like Amazon showing how the root layout lets a keyboard user reach the content
nodes: Root | Target | Stay
captions: once | main | nav
pill: ok | focus
step: 1. Root | The skip link is once in the root layout. | focus: 0
step: 2. Target | The target is the main area of the page. | focus: 1
step: 3. Stay | The nav stays with the layout. | focus: 2
:::

### 4.1 The first control

:::steps
title: The first control
subtitle: Like Amazon and The first control
nodes: Root | Target | Stay
captions: once | main | nav
pill: ok | focus
step: 1. Root | The skip link is once in the root layout. | focus: 0
step: 2. Target | The target is the main area of the page. | focus: 1
step: 3. Stay | The nav stays with the layout. | focus: 2
:::

One case you can retell is enough to show that you understand A skip link. A skip link is the first control in the root layout. It jumps focus to the main content so a keyboard user can pass a long nav. An Amazon header with many links can still offer skip to the order list, and the link lives once in the root. The target should be the main element that wraps children, not a random div. Because the layout stays mounted, the skip link does not have to be copied into every page. When you speak, keep the skip link separate from the main slot.

Write the wrong move down, then replace it. The skip link is inside a nested layout that is not on every route. Some pages then have no way past the root nav. Put the skip link in the root layout, before the nav. An Amazon checkout page should still offer skip even if it hides the account nav. The skip link lives once in the root layout and points at main.

### 4.2 Do not steal focus

:::steps
title: Do not steal focus
subtitle: Like Amazon and Do not steal focus
nodes: Stay | Page | Focus
captions: header | swaps | keep
pill: ok | focus
step: 1. Stay | The header stays mounted. | focus: 0
step: 2. Page | Only the child page swaps. | focus: 1
step: 3. Focus | Do not move focus to the header without a reason. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Focus. Because the layout does not remount, focus can stay where the user left it, unless you deliberately move it to the new page heading. An Amazon shopper tabbing the header should not be thrown back to the logo every time an order opens. Move focus to the new heading only when the navigation is a full context change, and do it on purpose. A layout that remounts by mistake resets focus and looks like a full reload. When you speak, keep stable focus separate from a stolen focus.

In review, hunt for this pattern first. Every navigation runs headerRef.focus() so the user starts over. The header did not change. Stealing focus makes the keyboard path longer. Leave focus unless the new page needs an announcement at its heading. Opening an Amazon order can move focus to the order title, not to the site logo. A stable layout should not steal focus on every child navigation.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A layout wraps the page and stays mounted. | The header should not flash on every click.
line: I render children. That slot is the current page. | Forgetting children leaves the page empty.
line: Nested layouts add section chrome inside the root. | The html tag lives only in the root.
line: Layout state survives navigation. Page state resets when you leave. | Do not hide a draft in the header.
line: I do not copy the header into every page file. | A copy drifts.
line: A template remounts when I want state to reset. | A layout does not reset.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The wrap.** Shared chrome is the idea to name first. Shared chrome belongs in the layout. The page file holds only what changes with the route. Amazon prints shop-header+orders and shop-header+order:9. The header string does not include the order id. The child does. Because the layout stays mounted, a search box in the header can keep its text. When you speak, keep chrome separate from the page.
- **2. Nested.** One case you can retell is enough to show that you understand Nested layouts. A nested layout wraps only the routes inside its folder, inside the root layout. Amazon prints root>account>orders and root>account>order:9. The root and the section stay. Only the last segment changes. You do not need a layout in every folder. Add one when that section has chrome. When you speak, keep root separate from the section.
- **3. The root.** Root layout is the idea to name first. The root layout is the document shell: html and body, fonts, and children. It wraps every route. Amazon's root can hold the skip link and the html lang, while account chrome stays nested. A second html tag in a nested layout is invalid markup. lang on the html element is an accessibility detail the root can set once. When you speak, keep the root separate from a nested layout.
- **4. A skip link.** One case you can retell is enough to show that you understand A skip link. A skip link is the first control in the root layout. It jumps focus to the main content so a keyboard user can pass a long nav. An Amazon header with many links can still offer skip to the order list, and the link lives once in the root. The target should be the main element that wraps children, not a random div. Because the layout stays mounted, the skip link does not have to be copied into every page. When you speak, keep the skip link separate from the main slot.

## Practice Questions

1. What is a layout?

:::answer
**Answer:** A layout is the UI that stays outside the child page, such as a header, and stays mounted when the page changes.

1. Both lines start with shop-header.
2. The child changes from orders to order:9.
3. The header does not mount again.

**Edges:** Copying the header into every page.js is not a layout.
:::

2. What is the children prop in a layout?

:::answer
**Answer:** children is the slot where the current page renders, and the layout is the chrome around that slot.

1. The header is chrome.
2. orders or order:9 is the child.
3. The layout does not replace the child. It holds it.

**Edges:** Ignoring children makes a blank page.
:::

3. When do you want a nested layout?

:::answer
**Answer:** A nested layout keeps section chrome inside the root, such as an account nav that stays on both orders and detail.

1. root>account>orders is the first line.
2. On detail, root and account stay the same.
3. Only the page segment changes.

**Edges:** You do not need layout.js in every folder.
:::

4. Why does layout state not reset?

:::answer
**Answer:** The layout does not remount when the child page changes, so its state survives.

1. The header string stays the same.
2. The child changes.
3. If state lives in the header, it stays too.

**Edges:** Putting page state in the layout can share it by mistake.
:::

5. How is a template different from a layout?

:::answer
**Answer:** A template mounts fresh on each navigation, and a layout does not. Choose it when you want state to reset.

1. The layout header stays.
2. A template is a new instance.
3. An order form might want a template if the old draft should go.

**Edges:** Treating a template as a layout keeps state in the wrong place.
:::

6. What must the root layout hold?

:::answer
**Answer:** The root layout holds the document html and body, and other layouts hold only inner chrome.

1. There is one root layout.
2. A nested layout does not write html again.
3. children exists inside the root too.

**Edges:** Putting an html tag in a nested layout makes an invalid document.
:::

## Assignment

Write one small file yourself today and run it. Write a layout function that prints shop-header with orders and with order:9. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Amazon. It is your practice, so do not invent a private number.

## Q&A

:::qa
How is layout.js different from page.js?
---
The direct answer is this. A layout is the UI that stays outside the child page, such as a header, and stays mounted when the page changes. Both lines start with shop-header. A small Amazon scene makes the point concrete. The child changes from orders to order:9. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Copying the header into every page.js is not a layout. It matters because a later review gets stuck on this part. The header does not mount again. If that part is missing, the happy path still sounds fine and the review fails later. When the header is shared, put it in layout.js.
:::

:::qa
Where does the layout put the child page?
---
The direct answer is this. children is the slot where the current page renders, and the layout is the chrome around that slot. The header is chrome. A small Amazon scene makes the point concrete. orders or order:9 is the child. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Ignoring children makes a blank page. It matters because a later review gets stuck on this part. The layout does not replace the child. It holds it. If that part is missing, the happy path still sounds fine and the review fails later. When you write a layout, put children in the slot.
:::

:::qa
Why is an account section header different from the root?
---
The direct answer is this. A nested layout keeps section chrome inside the root, such as an account nav that stays on both orders and detail. root>account>orders is the first line. A small Amazon scene makes the point concrete. On detail, root and account stay the same. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. You do not need layout.js in every folder. It matters because a later review gets stuck on this part. Only the page segment changes. If that part is missing, the happy path still sounds fine and the review fails later. When a section has its own nav, make a nested layout.
:::

:::qa
Why does a search box not clear when the page changes?
---
The direct answer is this. The layout does not remount when the child page changes, so its state survives. The header string stays the same. A small Amazon scene makes the point concrete. The child changes. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Putting page state in the layout can share it by mistake. It matters because a later review gets stuck on this part. If state lives in the header, it stays too. If that part is missing, the happy path still sounds fine and the review fails later. When search belongs to the whole shop, keep it in the layout.
:::

:::qa
When should UI remount on every navigation?
---
The direct answer is this. A template mounts fresh on each navigation, and a layout does not. Choose it when you want state to reset. The layout header stays. A small Amazon scene makes the point concrete. A template is a new instance. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Treating a template as a layout keeps state in the wrong place. It matters because a later review gets stuck on this part. An order form might want a template if the old draft should go. If that part is missing, the happy path still sounds fine and the review fails later. When a draft should reset, think about a template.
:::

:::qa
Where do the html and body tags live?
---
The direct answer is this. The root layout holds the document html and body, and other layouts hold only inner chrome. There is one root layout. A small Amazon scene makes the point concrete. A nested layout does not write html again. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Putting an html tag in a nested layout makes an invalid document. It matters because a later review gets stuck on this part. children exists inside the root too. If that part is missing, the happy path still sounds fine and the review fails later. When you write the root, keep html and body in that file.
:::

