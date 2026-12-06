---
title: "Semantic HTML"
slug: semantic-html
section: html-css
code: none
description: "The right name instead of div: landmarks, article, and button versus link."
tags: [html, semantic, landmarks, button]
---

## Introduction

Semantic means the tag name matches the job. A div is an empty box. It makes a block, but it does not say whether this is navigation or a train row. When you choose the right name, a browser, search tools, and a screen reader can recognize the part. CSS can color that part, but color does not create the name. In this chapter you will learn landmarks and a few smaller content tags.

A wrong name still shows a page, but the page does not explain itself. A link painted to look like a button is still a link if it has an href. A div with a click listener does not become a button until you write a button. At the start, remember the landmarks: header, nav, main, and footer, plus aside when you need it. Then learn how article and section differ. The name comes first. The class comes later.

## 1. Why the name matters

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC jaisa board header, main, aur article se train ki row dikha sakta hai. Yeh IRCTC ka private timetable nahi hai, sirf seekhne ka example hai.
en: A board like IRCTC can show a train row with header, main, and article. This is a teaching example, not a private timetable from IRCTC.
:::

:::steps
title: Why the name matters
subtitle: Like IRCTC showing a train row
nodes: div | span | Name
captions: block box | inline box | meaning
pill: ok | focus
step: 1. Generic block | div has no meaning of its own. | focus: 0
step: 2. Generic inline | span is an empty piece inside a line. | focus: 1
step: 3. Prefer a real name | When a semantic tag fits, do not choose div. | focus: 2
:::

### 1.1 div and span

:::steps
title: div and span
subtitle: Like IRCTC and div and span
nodes: div | span | Name
captions: block box | inline box | meaning
pill: ok | focus
step: 1. Generic block | div has no meaning of its own. | focus: 0
step: 2. Generic inline | span is an empty piece inside a line. | focus: 1
step: 3. Prefer a real name | When a semantic tag fits, do not choose div. | focus: 2
:::

div is a generic block container. It has no built-in meaning. span is a generic inline container, for a small piece inside a sentence. Both are fine when no semantic element fits, such as a wrapper that exists only for layout. If the piece is navigation, write nav. If the piece is the primary content of the page, write main. Style with a class. Do not invent the meaning with a class. A div with class nav does not become a navigation landmark for a screen reader.

Turning everything into a div is easy and costs you later. You forget which box was which. CSS selectors get long. Assistive tech finds no landmarks to jump to. So the first question is: does this piece already have a name in HTML? If yes, use that tag. If no, then use div or span. Semantic tags are not extra decoration. They make the document readable without any script.

### 1.2 Headings are still levels

:::steps
title: Headings are still levels
subtitle: Like IRCTC and Headings are still levels
nodes: section | h2 | Order
captions: group | name | no skip
pill: ok | focus
step: 1. Group with section | section is a group for one topic. | focus: 0
step: 2. Name it with a heading | That group should contain a heading. | focus: 1
step: 3. Keep the order | Browsers do not build an outline from section alone. | focus: 2
:::

The old HTML5 outline algorithm imagined that section nesting would create heading levels for you. Browsers did not implement it. So you still write h1, h2, and h3 in document order and you do not skip a level. section is a thematic group, and it usually contains a heading. The heading is the name of the group. A section with no heading becomes much like a div, only the tag name differs. Do not open a section only to get a border.

An article should also contain a heading that titles that article. The page h1 is often the main topic. If the page has several articles, each article title can be an h2 and the page h1 can name the board. That is a practical pattern. Dropping a fresh h1 into every article does not create a nested outline for browsers, because they do not derive levels from nesting. Write ranked headings. Use section only as the group.

## 2. Landmarks

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC jaisa board header, main, aur article se train ki row dikha sakta hai. Yeh IRCTC ka private timetable nahi hai, sirf seekhne ka example hai.
en: A board like IRCTC can show a train row with header, main, and article. This is a teaching example, not a private timetable from IRCTC.
:::

:::steps
title: Landmarks
subtitle: Like IRCTC showing a board header
nodes: header | main | footer
captions: top | primary | end
pill: ok | focus
step: 1. Top of the page | The body header can be a banner landmark. | focus: 0
step: 2. Primary content | main is the primary part of the page, once. | focus: 1
step: 3. End matter | The body footer can be contentinfo. | focus: 2
:::

### 2.1 header, nav, main, and footer

:::steps
title: header, nav, main, and footer
subtitle: Like IRCTC and header, nav, main, and footer
nodes: header | main | footer
captions: top | primary | end
pill: ok | focus
step: 1. Top of the page | The body header can be a banner landmark. | focus: 0
step: 2. Primary content | main is the primary part of the page, once. | focus: 1
step: 3. End matter | The body footer can be contentinfo. | focus: 2
:::

header is introductory content. A header that is a direct part of body is often the banner of the page: the site name and the navigation. A header inside an article belongs to that article, not to the banner of the whole page. nav is a block of major navigation links. Do not turn every small list of links into a nav. footer is content at the end, such as a short note. A body footer can become the contentinfo landmark. A footer inside an article belongs to that article, not to a copyright block for the whole site.

main is the dominant content of the page. Keep one visible main on a page. Do not put main inside header, nav, footer, article, or aside. The spec forbids that. Articles can sit inside main. A screen reader user can jump straight to main from a list of landmarks, without hearing the whole header. That is why you build banner, navigation, main, and contentinfo with the real tags. Divs do not create those jumps.

This is a small board of landmark tags: header, nav, main, article, time, and footer. It is not a real IRCTC page, and it is not run here.

```html TrainBoard.html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Train board</title>
</head>
<body>
  <header>
    <p>Public train board</p>
    <nav>
      <a href="#trains">Trains</a>
    </nav>
  </header>
  <main id="trains">
    <article>
      <h1>12627 Karnataka Express</h1>
      <p>A teaching row, not a live timetable.</p>
      <p>Departs <time datetime="2026-12-06T20:00">6 Dec, 8:00 pm</time>.</p>
    </article>
  </main>
  <footer>
    <p>Times on a public board can change.</p>
  </footer>
</body>
</html>
```

### 2.2 aside

:::steps
title: aside
subtitle: Like IRCTC and aside
nodes: Main point | aside | Related
captions: primary | side | not required
pill: ok | focus
step: 1. The primary point | Write the primary content first. | focus: 0
step: 2. The side note | aside is related, but it is not the main point. | focus: 1
step: 3. Keep it optional | If you remove aside, the article should still make sense. | focus: 2
:::

aside is tangentially related content. A note beside a train row, such as platform can change, can be an aside. If you remove that note and the article still makes sense, aside was the right choice. If the article is incomplete without the note, it is part of the article, not an aside. A page-level aside can become a complementary landmark. An aside inside an article is a side note for that article. Do not use it only to build a sidebar layout. Layout is a CSS job. The meaning of aside is a side note.

Do not nest landmarks inside each other without a reason. main does not go inside nav. A second page banner does not go inside footer. On a small teaching page, keep the structure straight: a header with nav, then main, then footer. Extra wrappers make the landmark list noisy. Two nav elements are fine when one is primary and one is footer links, but they need different accessible names or a screen reader calls both navigation. That name comes from aria-label, which is a deeper topic. One nav is enough for now.

## 3. article and section

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC jaisa board header, main, aur article se train ki row dikha sakta hai. Yeh IRCTC ka private timetable nahi hai, sirf seekhne ka example hai.
en: A board like IRCTC can show a train row with header, main, and article. This is a teaching example, not a private timetable from IRCTC.
:::

:::steps
title: article and section
subtitle: Like IRCTC showing a train article
nodes: Whole | article | Heading
captions: reusable | one item | title
pill: ok | focus
step: 1. Could stand alone | An article should still make sense alone. | focus: 0
step: 2. One item | One train row can be one article. | focus: 1
step: 3. Give it a title | Keep a heading inside the article. | focus: 2
:::

### 3.1 When to use article

:::steps
title: When to use article
subtitle: Like IRCTC and When to use article
nodes: Whole | article | Heading
captions: reusable | one item | title
pill: ok | focus
step: 1. Could stand alone | An article should still make sense alone. | focus: 0
step: 2. One item | One train row can be one article. | focus: 1
step: 3. Give it a title | Keep a heading inside the article. | focus: 2
:::

article is a self-contained composition. Someone could read it on its own, such as one train row, one news item, or one comment. The whole page is not an article unless the page itself is that composition. In a list of trains, each row can be an article because each row has its own number and time. A div of text in the middle of a page is not an article unless it could be distributed alone. An article can contain a header, a p, and a footer. Their meaning is limited to that article.

section is a thematic group that is less independent than an article. Inside one article, timings and coach position can be two sections, each with its own heading. Do not call a section an article only because you wanted a new box. The question is: could this piece go alone in a feed? If yes, use article. If it is only a group inside this page, use section. If it has no name at all, use div. Those three questions cover most choices.

### 3.2 time and address

:::steps
title: time and address
subtitle: Like IRCTC and time and address
nodes: time | datetime | address
captions: human | machine | contact
pill: ok | focus
step: 1. Human text | The text inside time is what you read. | focus: 0
step: 2. Machine value | The datetime attribute is the machine-readable time. | focus: 1
step: 3. Contact only | address is only for contact information. | focus: 2
:::

The time element is a time or a date. The text inside is for a person, such as 6 Dec, 8:00 pm. The datetime attribute is for a machine, such as 2026-12-06T20:00. The two can differ. The browser shows the text. Scripts and tools can read datetime. Do not wrap every number in time. A train number is not a time. A platform number is not a time. A departure time is a time. If you do not know an exact machine value, you can skip datetime and keep the text, but write the attribute when you know the value.

The address element is contact information for that article or page. A help email or a phone number can live in it. It is not for every postal address. A passenger's home address is form data, not an address tag. The spec says not to put arbitrary postal addresses in this element unless they are the relevant contact. A small contact in the footer is fine. The location of a coach is not an address tag. The right tag is small, and the wrong place does real damage.

## 4. Button and link

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC jaisa board header, main, aur article se train ki row dikha sakta hai. Yeh IRCTC ka private timetable nahi hai, sirf seekhne ka example hai.
en: A board like IRCTC can show a train row with header, main, and article. This is a teaching example, not a private timetable from IRCTC.
:::

:::steps
title: Button and link
subtitle: Like IRCTC showing a search action
nodes: URL | a | href
captions: place | element | address
pill: ok | focus
step: 1. A new place | If the click changes the URL, it is navigation. | focus: 0
step: 2. Use a | Write a for navigation. | focus: 1
step: 3. Keep href | Without href, a is not a link. | focus: 2
:::

### 4.1 Navigation is a link

:::steps
title: Navigation is a link
subtitle: Like IRCTC and Navigation is a link
nodes: URL | a | href
captions: place | element | address
pill: ok | focus
step: 1. A new place | If the click changes the URL, it is navigation. | focus: 0
step: 2. Use a | Write a for navigation. | focus: 1
step: 3. Keep href | Without href, a is not a link. | focus: 2
:::

If a control takes the visitor to a new URL, it is a link. A jump to #trains is a link. Another file, coaches.html, is also a link. The a element is for that, and href is required. Without href, a is only a placeholder, not a focusable link. You can paint a link to look like a button with CSS, but the tag should stay a. Middle click and open in new tab work on links. People do not expect that on a button. So do not build navigation as a button.

Link text should name the destination, as in the previous chapter. A nav can hold several a elements. Putting them in a list is also fine: nav, then ul, then li, then a. The list is not required, but grouping many links is clear. The link for the current page can take aria-current="page", so assistive tech knows this is the page you are on. It is a small attribute. Write it when the link points at this same page. A wrong current state confuses the user.

### 4.2 An action is a button

:::steps
title: An action is a button
subtitle: Like IRCTC and An action is a button
nodes: Action | button | Keyboard
captions: on this page | element | built in
pill: ok | focus
step: 1. No new URL | If the URL does not change, it is an action. | focus: 0
step: 2. Use button | Write button for an action. | focus: 1
step: 3. Keyboard comes free | A button runs from Enter and from Space. | focus: 2
:::

If the click does something on this page, such as filtering search results or opening a dialog, it is a button. A button works from the keyboard by default: Enter and Space. A click on a div does not become a button until you add a role, a tabindex, and the keyboard yourself, and that work is often left half done. Write a native button. The form submit from the previous chapter is a button. The idea here is the same without a form: button for an action, a for navigation.

Do not write click here inside a button. Write Show coaches. Use disabled when the action is not available yet, not only a faded look in CSS. A disabled button leaves the focus order, so use it with care. If the user should learn why the button is off, do not disable it. Keep it enabled and show a message. The CSS below gives the article a border. The border does not create the article. The article tag does. CSS only shows that name.

This CSS centers main and gives article a light border. The meaning stays in the HTML, not in the CSS.

```css TrainBoard.css
main {
  max-width: 40rem;
  margin-inline: auto;
}
nav a {
  margin-right: 1rem;
}
article {
  padding: 1rem;
  border: 1px solid #ddd;
}
```

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Use a tag whose name matches the job. | The name should match the job.
line: A div has no meaning of its own. | div does not carry meaning.
line: Keep one main landmark on the page. | Keep a single main.
line: An article should still make sense alone. | An article should stand alone.
line: If the URL changes, use a link. | A URL change is a link.
line: If the action stays on the page, use a button. | An on-page action is a button.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Why the name matters.** div is a generic block container. It has no built-in meaning. span is a generic inline container, for a small piece inside a sentence. Both are fine when no semantic element fits, such as a wrapper that exists only for layout. If the piece is navigation, write nav. If the piece is the primary content of the page, write main. Style with a class. Do not invent the meaning with a class. A div with class nav does not become a navigation landmark for a screen reader.
- **2. Landmarks.** header is introductory content. A header that is a direct part of body is often the banner of the page: the site name and the navigation. A header inside an article belongs to that article, not to the banner of the whole page. nav is a block of major navigation links. Do not turn every small list of links into a nav. footer is content at the end, such as a short note. A body footer can become the contentinfo landmark. A footer inside an article belongs to that article, not to a copyright block for the whole site.
- **3. article and section.** article is a self-contained composition. Someone could read it on its own, such as one train row, one news item, or one comment. The whole page is not an article unless the page itself is that composition. In a list of trains, each row can be an article because each row has its own number and time. A div of text in the middle of a page is not an article unless it could be distributed alone. An article can contain a header, a p, and a footer. Their meaning is limited to that article.
- **4. Button and link.** If a control takes the visitor to a new URL, it is a link. A jump to #trains is a link. Another file, coaches.html, is also a link. The a element is for that, and href is required. Without href, a is only a placeholder, not a focusable link. You can paint a link to look like a button with CSS, but the tag should stay a. Middle click and open in new tab work on links. People do not expect that on a button. So do not build navigation as a button.

## Practice Questions

1. What is the difference between div and nav?

:::answer
**Answer:** div has no meaning. nav is the landmark for major navigation.

1. class nav does not create a landmark.
2. Not every list of links is a nav.
3. Keep styling on a class and meaning on the tag.

**Edges:** span is the inline generic. div is the block generic.
:::

2. Why do you not put main inside header?

:::answer
**Answer:** The spec forbids main inside header, nav, footer, article, and aside.

1. Keep one visible main.
2. Articles can sit inside main.
3. Landmarks let a user jump straight to main.

**Edges:** Two visible main elements confuse the landmarks.
:::

3. How do you choose between article and section?

:::answer
**Answer:** A piece that could stand alone in a feed is an article. A group that only belongs on this page is a section.

1. Both should contain a heading.
2. With no name at all, div is better.
3. Do not open a section only for a border.

**Edges:** Browsers do not create heading levels from section nesting.
:::

4. Why does a time tag have datetime?

:::answer
**Answer:** The text inside is what a person reads. datetime is the machine-readable value.

1. A train number is not a time.
2. A departure time is a time.
3. Write the attribute when you know the value.

**Edges:** The text and datetime can use different formats.
:::

5. When is a link not a button?

:::answer
**Answer:** When the click changes the URL, the control is a link, even if it looks like a button.

1. a needs href.
2. Middle click is expected on links.
3. Do not treat the CSS paint as the tag.

**Edges:** Without href, a does not become a focusable link.
:::

6. Why not a div for an action?

:::answer
**Answer:** A native button runs from Enter and Space. A div needs that behavior added by hand.

1. A filter or a dialog is a button.
2. Navigation is an a.
3. Do not fake disabled with only a fade.

**Edges:** A disabled button leaves the focus order.
:::

## Assignment

Build TrainBoard.html as a teaching sketch, not a live timetable. In the body put a header, a nav with one link inside it, then main, then a footer. Inside main put two article elements. Each article needs a heading, one p, and a time with datetime. Add one aside whose text is a platform note, either outside the article or inside it, and decide in writing whether the article still makes sense if the note is removed. In TrainBoard.css give main a max-width and article a border. Check that the page has only one main. Do not build any action as a div. Anything that changes the URL stays an a.

## Q&A

:::qa
What does semantic HTML mean?
---
Semantic means the tag name matches the job of that piece. nav is navigation, main is the primary content, and button is an action. div and span are for when no name fits.

A class changes appearance. It does not create a landmark. The right name lets a screen reader jump and lets you read the file. CSS styles that name later.
:::

:::qa
Which landmarks belong on a page?
---
A body header can be the banner, nav is navigation, main is the primary content, and a body footer can be contentinfo. Keep one visible main. Do not put main inside header or footer.

A header inside an article is not the page banner. Not every small list of links is a nav. Use aside when the content is a side note, not to paint a sidebar.
:::

:::qa
What is the difference between article and section?
---
An article is self-contained. It can be read alone, such as one train row. A section is a thematic group on the same page, such as timings.

Both want a heading. Browsers do not build heading levels from section nesting, so write h1, h2, and h3 yourself, in order. If there is no name, use div.
:::

:::qa
How do time and address go wrong?
---
time is only for a date or a time. A train number or a platform number is not a time. datetime is the machine value, and the text inside is for a person.

address is contact information, not every postal address. A passenger's home address is form data. A help email in the footer can be an address.
:::

:::qa
What is the rule for button and link?
---
If the URL changes, use a with href. If the action stays on this page, use button. CSS can swap how they look, not the tag. Without href, a is not a link.

Do not turn a div into a button with a click. A native button brings the keyboard with it. People expect middle-click on navigation, so do not build that as a button.
:::

:::qa
Why do heading levels not come from section?
---
The HTML5 outline algorithm was not implemented in browsers. Writing h1 inside a section does not turn it into an h2. You write the ranked headings yourself.

The job of section is to group and to carry a name, not to calculate a level. Do not skip a heading. Do not use section only as a style hook.
:::

