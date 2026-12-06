---
title: "Accessibility in CSS"
slug: accessibility-in-css
section: html-css
code: none
description: "Contrast, focus, reduced motion, target size, and visually hidden."
tags: [css, accessibility, focus, contrast]
---

## Introduction

Accessibility in CSS means the look does not leave someone out. If color contrast is weak, the text cannot be read. If you remove the focus ring, a keyboard user cannot tell where they are. If motion is strong, some people want it off. A tiny button is easy to miss with a finger. This chapter fixes those four things in CSS. The HTML name should already be right. CSS cannot repair a missing name.

The numbers here come from the spec, not from a guess. The contrast aim is 4.5 to 1 for normal text and 3 to 1 for large text. The AA minimum target size is 24 by 24 CSS pixels. For focus, use :focus-visible and do not set outline to none unless another ring is there. prefers-reduced-motion reads the user's setting. A visually-hidden class takes text off the screen and keeps it in the accessibility tree. display: none removes it from the tree too.

## 1. Contrast and color

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn jaisa action button contrast, focus ring, aur bada target use kar sakta hai. Yeh LinkedIn ka private screen nahi hai, sirf seekhne ka example hai.
en: An action button like LinkedIn can use contrast, a focus ring, and a large target. This is a teaching example, not a private screen from LinkedIn.
:::

:::steps
title: Contrast and color
subtitle: Like LinkedIn showing a white on blue button
nodes: Text | Background | Measure
captions: white | navy | checker
pill: ok | focus
step: 1. The text color | color is the foreground. | focus: 0
step: 2. The fill | background sits behind it. | focus: 1
step: 3. Measure the pair | Measure the ratio with a checker, not with your eyes. | focus: 2
:::

### 1.1 4.5 to 1

:::steps
title: 4.5 to 1
subtitle: Like LinkedIn and 4.5 to 1
nodes: Text | Background | Measure
captions: white | navy | checker
pill: ok | focus
step: 1. The text color | color is the foreground. | focus: 0
step: 2. The fill | background sits behind it. | focus: 1
step: 3. Measure the pair | Measure the ratio with a checker, not with your eyes. | focus: 2
:::

Contrast is the difference between the text color and the color behind it. WCAG AA asks for at least 4.5 to 1 for normal text. Large text, about 24px or bold above roughly 18.5px, can use 3 to 1. Non-text contrast for a component border or an icon is also 3 to 1. The sample button uses #ffffff text on a #0b3d91 background. That pair is often strong, and you still measure it in a checker. Saying it looks dark enough is not enough. On a gradient, measure the weakest spot.

A faint gray placeholder often fails. That is one reason a placeholder cannot be the label, which the forms chapter already said. A disabled button also drops in contrast. If a button is disabled, give a separate message, not only a fade. A link's color should differ from body text by more than hue when it has no underline. Without an underline, a color-blind user can miss the link. The sample is a button, not a link. The text Connect itself names the action.

The button text is white on a deep blue background. The focus ring is in the CSS. This is not a private LinkedIn screen, and the file is not run.

```html ProfileAction.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Profile action</title>
  <link rel="stylesheet" href="ProfileAction.css">
</head>
<body>
  <button class="action" type="button">Connect</button>
  <p class="visually-hidden">Opens a request on this page, not a new profile.</p>
</body>
</html>
```

### 1.2 Not color alone

:::steps
title: Not color alone
subtitle: Like LinkedIn and Not color alone
nodes: Color | Text | Icon
captions: one signal | words | second signal
pill: ok | focus
step: 1. Color is extra | Color alone does not state the status. | focus: 0
step: 2. Add words | Write the error as text. | focus: 1
step: 3. A second signal | An icon or an underline is a second signal. | focus: 2
:::

If an error is only a red border, a person who does not see red does not see the error. Write the text: UPI id is missing. Color can sit with that text. For success, do not leave only a green dot. Write Request sent. On a required field, do not leave only a red star unless text explains the star. This is a CSS rule too, because people signal state with border-color. A state class, such as .is-error, should reveal text, not only change a color.

In a chart or a status pill, keep a pattern or a label with the color. Changing background in CSS does not finish the job. A focus ring is also a color signal, but that is the next section and its shape is an outline, not only a color change. High contrast mode, forced-colors, can replace your colors. An outline often still shows in that mode. Do not put text on a background image without a solid fallback. If the image does not load, the text disappears.

## 2. Focus

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn jaisa action button contrast, focus ring, aur bada target use kar sakta hai. Yeh LinkedIn ka private screen nahi hai, sirf seekhne ka example hai.
en: An action button like LinkedIn can use contrast, a focus ring, and a large target. This is a teaching example, not a private screen from LinkedIn.
:::

:::steps
title: Focus
subtitle: Like LinkedIn showing a keyboard ring
nodes: :focus-visible | outline | offset
captions: keyboard | ring | space
pill: ok | focus
step: 1. Keyboard focus | :focus-visible matches keyboard focus. | focus: 0
step: 2. Draw a ring | outline is a ring that does not shift layout. | focus: 1
step: 3. A small gap | outline-offset separates the ring from the element. | focus: 2
:::

### 2.1 focus-visible

:::steps
title: focus-visible
subtitle: Like LinkedIn and focus-visible
nodes: :focus-visible | outline | offset
captions: keyboard | ring | space
pill: ok | focus
step: 1. Keyboard focus | :focus-visible matches keyboard focus. | focus: 0
step: 2. Draw a ring | outline is a ring that does not shift layout. | focus: 1
step: 3. A small gap | outline-offset separates the ring from the element. | focus: 2
:::

:focus matches every focus, including a mouse click. :focus-visible matches when the browser should show a ring, usually from the keyboard. A mouse user does not need a ring on every click. A keyboard user needs a ring on every stop. So put the ring on :focus-visible. The sample sets outline to 3px solid #0b57d0 and outline-offset to 2px. Outline paints outside the box and does not change the width. A border does change it, so changing border width on focus shifts the layout.

Write outline none or outline 0 only when the same rule has another visible ring. Many resets put that line on every element and leave a keyboard user in the dark. The browser's default outline is better than a bare none. Your own ring should pass contrast against the background too. A light ring on a dark button, a dark ring on a light page. The specificity of :focus-visible is the same as a class, because it is a pseudo-class. A later .action rule can beat it if that rule sets outline none afterward. Watch the order.

### 2.2 Focus order

:::steps
title: Focus order
subtitle: Like LinkedIn and Focus order
nodes: Tab | DOM | Skip
captions: keyboard | source | do not
pill: ok | focus
step: 1. Tab moves | Tab moves focus to the next control. | focus: 0
step: 2. DOM order | That order is the HTML order. | focus: 1
step: 3. Do not skip | A positive tabindex breaks that order. | focus: 2
:::

Keyboard focus follows HTML source order, not the flex order property. Changing visual order in CSS does not change focus. The flex and grid chapters already said that. The rule here is the same: keep reading order and visual order close. tabindex="0" puts an element in the tab order when it is not naturally focusable. A button and a link do not need it. tabindex="-1" removes it from tab and lets a script focus it. Positive numbers such as tabindex="5" break the order. Do not write them.

If you remove a focusable element with display none or the hidden attribute, it leaves the tab order. That is right when the control is truly not available. It is wrong when you only want to hide it visually and still have a screen reader speak it. That job is visually-hidden, not none. An overlay that traps focus, such as a dialog, is an advanced pattern. At the start, leave native buttons and links on their default focus and only keep the ring visible.

## 3. Reduced motion

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn jaisa action button contrast, focus ring, aur bada target use kar sakta hai. Yeh LinkedIn ka private screen nahi hai, sirf seekhne ka example hai.
en: An action button like LinkedIn can use contrast, a focus ring, and a large target. This is a teaching example, not a private screen from LinkedIn.
:::

:::steps
title: Reduced motion
subtitle: Like LinkedIn showing a calm button
nodes: Setting | Query | None
captions: user | media | stop
pill: ok | focus
step: 1. The user setting | The operating system can ask to reduce motion. | focus: 0
step: 2. The query | The media query reads that setting. | focus: 1
step: 3. Stop the motion | Write transition none or animation none. | focus: 2
:::

### 3.1 prefers-reduced-motion

:::steps
title: prefers-reduced-motion
subtitle: Like LinkedIn and prefers-reduced-motion
nodes: Setting | Query | None
captions: user | media | stop
pill: ok | focus
step: 1. The user setting | The operating system can ask to reduce motion. | focus: 0
step: 2. The query | The media query reads that setting. | focus: 1
step: 3. Stop the motion | Write transition none or animation none. | focus: 2
:::

@media (prefers-reduced-motion: reduce) matches when the user has asked the system for less motion. Many people with vestibular disorders feel sick from parallax and bouncy animation. You can honor that choice in CSS. The sample sets the button's transition to none. If you slid a hero with @keyframes, write animation: none inside that query. Keep the query later in the file so it can beat the earlier animation at the same specificity. This is the same cascade as a width query.

Turning motion fully off is not always required. A fade that does not move layout can be fine, but none is the clear choice at the start. animation-duration of a tiny fraction of a millisecond is an old trick so a JavaScript animationend event still fires. While you are learning CSS only, none is direct. Essential motion, such as a progress indicator that shows work, can stay, and it should still be small. Turn decorative motion off inside the query. The user set the preference because they do not want that decoration.

### 3.2 Autoplay and scroll

:::steps
title: Autoplay and scroll
subtitle: Like LinkedIn and Autoplay and scroll
nodes: Auto | Pause | Scroll
captions: carousels | control | no hijack
pill: ok | focus
step: 1. Do not autoplay | A carousel should not advance by itself. | focus: 0
step: 2. Give a pause | If it advances, give a pause control. | focus: 1
step: 3. Leave scroll alone | Do not hijack scrolling with smooth motion. | focus: 2
:::

Giving a carousel an infinite animation from CSS is risky even before reduced motion. The user cannot read. If there is an animation, give a pause button and set animation to none under reduced motion. scroll-behavior: smooth feels fine for a short jump and is still a problem on a long page when the user asked for less motion. Set that property back to auto inside the same query. Video autoplay is the HTML autoplay attribute. Do not run it without muted, and do not hide the controls.

A large transform on hover, such as a card lifting, is motion too. Remove a small hover inside the query, or keep the scale at 1. Do not animate the focus ring. The ring should appear at once. The sample sets transition to none, so no hover slide survives when the setting is on. In your component, ask whether the motion carries information or is only style. Style motion turns off inside the query. Information motion, such as loading, can stay small.

## 4. Target size and hiding

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn jaisa action button contrast, focus ring, aur bada target use kar sakta hai. Yeh LinkedIn ka private screen nahi hai, sirf seekhne ka example hai.
en: An action button like LinkedIn can use contrast, a focus ring, and a large target. This is a teaching example, not a private screen from LinkedIn.
:::

:::steps
title: Target size and hiding
subtitle: Like LinkedIn showing a large connect button
nodes: 24 | 44 | Hit area
captions: minimum | kinder | padding
pill: ok | focus
step: 1. The minimum | The AA target is at least 24 by 24 CSS pixels. | focus: 0
step: 2. Kinder touch | Around 44 pixels is comfortable for touch. | focus: 1
step: 3. Use padding | Padding grows the hit area without growing the text. | focus: 2
:::

### 4.1 24 CSS pixels

:::steps
title: 24 CSS pixels
subtitle: Like LinkedIn and 24 CSS pixels
nodes: 24 | 44 | Hit area
captions: minimum | kinder | padding
pill: ok | focus
step: 1. The minimum | The AA target is at least 24 by 24 CSS pixels. | focus: 0
step: 2. Kinder touch | Around 44 pixels is comfortable for touch. | focus: 1
step: 3. Use padding | Padding grows the hit area without growing the text. | focus: 2
:::

The WCAG 2.2 target size minimum at AA is 24 by 24 CSS pixels, with some exceptions such as inline links inside a sentence. The sample sets min-height and min-width to 2.75rem. If the root is 16px, that is 44px, which is comfortable for touch and larger than 24. Padding grows the hit area. Growing only the font-size grows the text, not the click outside the letters. An icon-only button needs min-width, because the icon itself might be 16px. A button with text often gets its height from padding.

Leave a little space between targets. If two buttons touch, the wrong one gets pressed. Gap helps here. Do not turn an inline link into a 44px block, or the line height breaks. That is the exception. A navbar link, which is its own control, should follow the target size. pointer-events: none kills the hit area. Use it when the element is decorative and the control under it should receive the click. Do not put it on a button.

### 4.2 visually hidden

:::steps
title: visually hidden
subtitle: Like LinkedIn and visually hidden
nodes: Screen | Tree | none
captions: off screen | still there | removed
pill: ok | focus
step: 1. Off the screen | 1px and clip keep the text from showing. | focus: 0
step: 2. Still in the tree | A screen reader can still read it. | focus: 1
step: 3. none is different | display none removes it from the tree. | focus: 2
:::

Sometimes text should not show on the screen and a screen reader should still get it. The button's visible text is Connect, and an extra line says it does not open a new profile. The sample puts that extra line in visually-hidden. The pattern: position absolute takes it out of flow. width and height 1px, padding 0, margin -1px, overflow hidden, clip-path inset 50 percent, white-space nowrap, border 0. That shrinks the box until it does not show, and it stays in the accessibility tree. When you copy it, do not drop one property.

display: none, visibility: hidden, and the HTML hidden attribute remove content from the tree. They are right when the content is for nobody. aria-hidden="true" is the opposite: it shows, and a screen reader skips it. That is fine on a decorative icon. Do not put it on the button text. Do not swap visually-hidden and aria-hidden. The first is spoken. The second is not. Do not set everything to none in CSS and then try to bring it back with aria. What is not in the tree does not come back.

The focus ring uses outline, not border, so the layout does not shift. Reduced motion removes the animation. visually-hidden takes the text off the screen and keeps it in the accessibility tree.

```css ProfileAction.css
.action {
  background: #0b3d91;
  color: #ffffff;
  min-height: 2.75rem;
  min-width: 2.75rem;
  padding: 0.5rem 0.75rem;
}
.action:focus-visible {
  outline: 3px solid #0b57d0;
  outline-offset: 2px;
}
@media (prefers-reduced-motion: reduce) {
  .action {
    transition: none;
  }
}
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
```

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Normal text should aim for 4.5 to 1 contrast. | Normal text aims for 4.5 to 1.
line: Do not use color as the only signal. | Do not signal state by color alone.
line: Keep a visible ring on focus-visible. | Keep a ring on focus-visible.
line: Do not remove the outline unless another ring replaces it. | Remove outline only when another ring exists.
line: Honor prefers-reduced-motion. | Honor prefers-reduced-motion.
line: A target should be at least 24 by 24 CSS pixels. | A target is at least 24 by 24 CSS pixels.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Contrast and color.** Contrast is the difference between the text color and the color behind it. WCAG AA asks for at least 4.5 to 1 for normal text. Large text, about 24px or bold above roughly 18.5px, can use 3 to 1. Non-text contrast for a component border or an icon is also 3 to 1. The sample button uses #ffffff text on a #0b3d91 background. That pair is often strong, and you still measure it in a checker. Saying it looks dark enough is not enough. On a gradient, measure the weakest spot.
- **2. Focus.** :focus matches every focus, including a mouse click. :focus-visible matches when the browser should show a ring, usually from the keyboard. A mouse user does not need a ring on every click. A keyboard user needs a ring on every stop. So put the ring on :focus-visible. The sample sets outline to 3px solid #0b57d0 and outline-offset to 2px. Outline paints outside the box and does not change the width. A border does change it, so changing border width on focus shifts the layout.
- **3. Reduced motion.** @media (prefers-reduced-motion: reduce) matches when the user has asked the system for less motion. Many people with vestibular disorders feel sick from parallax and bouncy animation. You can honor that choice in CSS. The sample sets the button's transition to none. If you slid a hero with @keyframes, write animation: none inside that query. Keep the query later in the file so it can beat the earlier animation at the same specificity. This is the same cascade as a width query.
- **4. Target size and hiding.** The WCAG 2.2 target size minimum at AA is 24 by 24 CSS pixels, with some exceptions such as inline links inside a sentence. The sample sets min-height and min-width to 2.75rem. If the root is 16px, that is 44px, which is comfortable for touch and larger than 24. Padding grows the hit area. Growing only the font-size grows the text, not the click outside the letters. An icon-only button needs min-width, because the icon itself might be 16px. A button with text often gets its height from padding.

## Practice Questions

1. What is the contrast aim for normal text?

:::answer
**Answer:** At least 4.5 to 1. Large text can use 3 to 1.

1. Measure the pair in a checker.
2. Measure the weakest spot of a gradient.
3. Placeholder gray often fails.

**Edges:** Non-text contrast for a UI border is 3 to 1.
:::

2. When can you write outline none?

:::answer
**Answer:** Only when the same rule has another visible ring.

1. :focus-visible is for the keyboard ring.
2. outline does not shift the layout.
3. Border width on focus does shift it.

**Edges:** A later rule with outline none can beat an earlier ring.
:::

3. Why not a positive tabindex?

:::answer
**Answer:** It breaks source order. A button and a link do not need a tabindex.

1. tabindex 0 brings a non-focusable element into the order.
2. tabindex -1 removes it from tab and allows script focus.
3. Visual order is not focus order.

**Edges:** display none takes a focusable control out of the tab order.
:::

4. What does prefers-reduced-motion read?

:::answer
**Answer:** The user's system setting, when they asked for less motion.

1. Inside the query, write animation none or transition none.
2. Keep the query later in the file.
3. Turn decorative motion off.

**Edges:** The tiny duration trick is only for an animationend event.
:::

5. What is the AA minimum target size?

:::answer
**Answer:** 24 by 24 CSS pixels. Around 44 is more comfortable for touch.

1. Build the area with min-width, min-height, or padding.
2. An icon-only button needs min-width.
3. Inline links inside a sentence are an exception.

**Edges:** pointer-events none removes the hit area.
:::

6. What is the difference between visually-hidden and display none?

:::answer
**Answer:** visually-hidden takes it off the screen and keeps it in the tree. none removes it from the tree too.

1. The pattern uses clip and a 1px size.
2. aria-hidden is seen and not spoken.
3. Do not swap the two.

**Edges:** The hidden attribute also removes it from the tree.
:::

## Assignment

In ProfileAction.html build a button of type button with the text Connect. In CSS keep a dark background and white text, and confirm at least 4.5 to 1 in a checker. Set min-height and min-width to 2.75rem. On :focus-visible add a 3px outline and an outline-offset. Do not write outline none anywhere. Under prefers-reduced-motion reduce, set transition to none. Write a visually-hidden paragraph that adds the button's extra meaning. Press Tab on the keyboard and look at the ring. Then replace that paragraph with display none and note that leaving the tree and leaving the screen are different.

## Q&A

:::qa
What is the AA number for text contrast?
---
4.5 to 1 for normal text. Large text, about 24px or bold 18.5px, can use 3 to 1. Non-text UI parts also use 3 to 1. Measure the ratio with a checker.

Placeholder gray often fails. On a gradient, measure the weakest spot. Put text with the color, not only a red border.
:::

:::qa
Why outline for a focus ring?
---
outline paints outside the box and does not change the layout width. Border width does change, so neighbors shift. :focus-visible keeps the ring for the keyboard.

outline none only when another ring is in the same rule. The default outline is better than a bare none. Measure the ring's contrast against the background too.
:::

:::qa
What does a positive tabindex break?
---
It breaks source order and inserts its own. Buttons and links are already focusable. Do not put tabindex on them.

0 brings a non-focusable element into the order. -1 removes it from tab and allows script focus. The CSS order property also does not move focus off HTML order.
:::

:::qa
Where do you write the reduced motion query?
---
After the animation in the file, so none can win at the same specificity. Inside, set animation or transition to none. Turn decorative hover off too.

A tiny duration is only for when JavaScript is listening for animationend. While learning CSS, none is direct. Essential loading can stay small.
:::

:::qa
What is the difference between a 24px and a 44px target?
---
24 by 24 CSS pixels is the AA minimum. 2.75rem, 44px when the root is 16px, is more comfortable for touch. Build either with padding or min-width.

Inline links inside a sentence are an exception. A separate navbar link is not. pointer-events none erases the hit area.
:::

:::qa
How is visually-hidden different from display none?
---
visually-hidden clips to 1px, takes the text off the screen, and keeps it in the accessibility tree. display none, visibility hidden, and the hidden attribute remove it from the tree.

aria-hidden keeps the visual and removes the speech. Put it on a decorative icon, not on the button text. Do not swap the two patterns.
:::

