---
title: Locators
slug: locators
section: ui-automation
description: "A locator is the string that finds an element. Keep a stable id or data-test. Drop an absolute xpath."
tags: [locator, css, xpath]
---

## Introduction

A locator is the string automation uses to find an element. An id is the straight choice when it stays stable, such as login-button. CSS can use an attribute the team kept for tests, such as data-test. XPath is powerful, and an absolute xpath is the weakest because it writes the whole html path. The lesson screen is a search box. This is not a private DOM from Amazon. It is a classroom page that may have the id login-button, and otherwise uses data-test=login. The program LocatorPick prints that choice. No browser starts.

A fresher often copies whatever xpath a tool offers. That xpath breaks tomorrow when one more div appears. Your job is to tie the locator to the user's task, not to an accident of the page. If the button text changes, a text locator breaks too. If the id becomes random on each build, the id breaks too. Stable means a name the team kept on purpose. Both programs in this chapter are concept models. The comment says so. The output is deterministic so you can match the string to the expected lines.

## 1. Which string

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Which string
subtitle: Like Amazon showing a locator for a search box
nodes: Id | Test | Css | Text
captions: stable | attr | short | last
pill: ok | focus
step: 1. Id | A stable id is the first choice. | focus: 0
step: 2. Test | data-test comes when there is no id. | focus: 1
step: 3. Css | CSS writes both in a short form. | focus: 2
step: 4. Text | Visible text is the last choice. | focus: 3
:::

### 1.1 The first choice

:::steps
title: The first choice
subtitle: Like Amazon and The first choice
nodes: Id | Test | Css | Text
captions: stable | attr | short | last
pill: ok | focus
step: 1. Id | A stable id is the first choice. | focus: 0
step: 2. Test | data-test comes when there is no id. | focus: 1
step: 3. Css | CSS writes both in a short form. | focus: 2
step: 4. Text | Visible text is the last choice. | focus: 3
:::

Remember the order of choices. A stable id first, then data-test or data-testid, then a short css that uses a role or a name, and visible text last. Text is last because copy changes and several buttons can share a word. The lesson login button has the id login-button. The program prints css #login-button when the flag is true. When hasId is false it prints css [data-test=login]. This is not Selenium findElement. It is the string you will keep in a page object. There is no real id from a site like Amazon here.

CSS is the style on this page because it holds both an id and an attribute in one form. You can also write an id in xpath, and css stays short and easy to read. An index css, such as div nth-child of 3, is as weak as an absolute xpath. The index changes when a banner appears above. Stop in review when you see an index. The lesson rule is: no nth-child unless the list order is the rule you are testing. Search-result order is a separate case. A login button should not depend on an index.

This is a concept model. No browser starts. The program only chooses a locator string and prints it.

```java LocatorPick.java run
public class LocatorPick {
    static String choose(boolean hasId) {
        if (hasId) {
            return "css #login-button";
        }
        return "css [data-test=login]";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(choose(true));
        System.out.println(choose(false));
    }
}
```

**Expected output**

```output
css #login-button
css [data-test=login]
```

### 1.2 Absolute xpath

:::steps
title: Absolute xpath
subtitle: Like Amazon and Absolute xpath
nodes: Path | Reject | Keep | Why
captions: long | no | id | break
pill: ok | focus
step: 1. Path | A path that starts at html body div is long. | focus: 0
step: 2. Reject | The program prints reject for that path. | focus: 1
step: 3. Keep | A css id prints keep. | focus: 2
step: 4. Why | One new div breaks an absolute path. | focus: 3
:::

LocatorReject judges two strings. A string that starts with /html/body is called reject absolute xpath. A string that starts with css # is called keep stable id. The output is two lines. It tells you not to take the first suggestion from a tool without looking. An absolute path can work today and break tomorrow when a wrapper div appears. The fail will look flaky when the locator is the thing that broke. Flaky means a test passes and fails with no product change. Here the product rule did not change. The wrapper did. Your job is to keep the locator away from that change.

Keep the review checklist short. Is the locator an id or a data-test? Does it contain an index? Does it contain a full sentence of copy that marketing can change? If you answer no three times, rewrite the locator. On a catalogue like Amazon the text changes often. Ask a developer for an id on the classroom button, without claiming a private DOM. If an id is not possible, ask for data-test. Keep xpath when the relation is the rule, such as the input that follows a label. Write the relation short, not from the root. The program reminds you: a long path is reject, a stable id is keep.

An absolute xpath is rejected. A stable id is kept. There is no Selenium call.

```java LocatorReject.java run
public class LocatorReject {
    static String judge(String locator) {
        if (locator.startsWith("/html/body")) {
            return "reject absolute xpath";
        }
        if (locator.startsWith("css #")) {
            return "keep stable id";
        }
        return "review";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(judge("/html/body/div[2]/button"));
        System.out.println(judge("css #login-button"));
    }
}
```

**Expected output**

```output
reject absolute xpath
keep stable id
```

## 2. Before the page object

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Before the page object
subtitle: Like Amazon showing the string in one place
nodes: Find | Name | Reuse | Change
captions: once | field | calls | edit
pill: ok | focus
step: 1. Find | Do not hide the locator in the middle of the test. | focus: 0
step: 2. Name | Give it a field name. | focus: 1
step: 3. Reuse | Two tests should read the same field. | focus: 2
step: 4. Change | When the id changes, one edit is enough. | focus: 3
:::

### 2.1 One place

:::steps
title: One place
subtitle: Like Amazon and One place
nodes: Find | Name | Reuse | Change
captions: once | field | calls | edit
pill: ok | focus
step: 1. Find | Do not hide the locator in the middle of the test. | focus: 0
step: 2. Name | Give it a field name. | focus: 1
step: 3. Reuse | Two tests should read the same field. | focus: 2
step: 4. Change | When the id changes, one edit is enough. | focus: 3
:::

Copying a locator into every step breaks quality. One id changes and ten tests break. The page object chapter comes next. For now it is enough that the string lives in one constant. The USER constant in PageAction will show the same idea. Here, think of the LocatorPick string under one name: LOGIN. The test says click LOGIN. The test does not say click css #login-button in every file. On a site like Amazon a button id can change in a sprint. One constant is one edit. Ten copies are ten edits. A fresher should see that difference on day one.

Name the constant for the user's task, not for the html. LOGIN, SEARCH, ADD_TO_CART. DIV_2_BUTTON is a bad name because it describes structure. When the structure changes, the name becomes a lie. The string may change. The name stays while the task stays. That is the first rule of a page object. You are not building the class yet. You are choosing the name. In an interview say: you keep the locator in one place and you name it for the action. After that line you can show the program output, with no browser.

### 2.2 A weak string

:::steps
title: A weak string
subtitle: Like Amazon and A weak string
nodes: Index | Copy | Long | Fix
captions: nth | text | xpath | id
pill: ok | focus
step: 1. Index | Stop when you see an index locator. | focus: 0
step: 2. Copy | Do not make a full marketing sentence the locator. | focus: 1
step: 3. Long | A path that starts at html is a reject. | focus: 2
step: 4. Fix | Replace it with an id or data-test. | focus: 3
:::

You can spot a weak string by three signs. First, /html or a long chain of divs. Second, nth-child or a bracket 1. Third, a long sentence that is the button's visible copy. If any sign is present, ask the LocatorReject question: keep or reject? In the lesson the absolute path is reject and the css id is keep. Write a third example in your notebook, such as a button contains Buy now when that text will change. Mark it for review. On a listing site like Amazon the words Buy now can change with an offer. Keep the classroom button text as lesson-login and make the id the real locator.

If a stable id is not possible, do not hide the gap. Write a ticket: the login control needs a data-test. That is testing work, not only script work. Without the attribute the suite will break tomorrow and people will blame the product. A locator bug is still a bug, and you write it apart from a product bug. Title: the test cannot find login without a stable hook. Actual: only an absolute xpath exists. Expected: data-test=login. Build lesson-42. That report gives the developer a clear job. The string the program chooses is the hook you expect.

## 3. The search box

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: The search box
subtitle: Like Amazon showing one field one locator
nodes: Box | Go | List | Split
captions: input | click | result | three
pill: ok | focus
step: 1. Box | The search input has its own locator. | focus: 0
step: 2. Go | The search button has its own locator. | focus: 1
step: 3. List | The result list has its own locator. | focus: 2
step: 4. Split | Three strings are three jobs. | focus: 3
:::

### 3.1 Field and button

:::steps
title: Field and button
subtitle: Like Amazon and Field and button
nodes: Box | Go | List | Split
captions: input | click | result | three
pill: ok | focus
step: 1. Box | The search input has its own locator. | focus: 0
step: 2. Go | The search button has its own locator. | focus: 1
step: 3. List | The result list has its own locator. | focus: 2
step: 4. Split | Three strings are three jobs. | focus: 3
:::

A search flow has three locators, not one. The input where you type notebook. The button that runs the search. The list where the first item shows. Joining the three into one xpath breaks the atomic rule. A fail will not say whether the type happened, the click happened, or the list was empty. Separate strings, separate steps. Lesson names: SEARCH_BOX, SEARCH_GO, RESULT_LIST. Think of them as constants for now. A search like Amazon always has these three. You claim no real selectors. You keep classroom ids search-box, search-go, and result-list.

A result-list locator is sound when it holds the first item, not the whole page. An idea such as css data-test result-list then li is fine when the list order is the rule. If you only want the first item's text, the text check is an assertion and the finder is a locator. Do not merge them into one string. This also joins the wait chapter: assert after the list is visible. Do not make the locator fight visibility yet. First the right string, then the wait. The program only prints a string, so a wait bug will not appear in this output.

### 3.2 A dynamic id

:::steps
title: A dynamic id
subtitle: Like Amazon and A dynamic id
nodes: Random | Spot | Ask | Hook
captions: build | sign | dev | test
pill: ok | focus
step: 1. Random | An id with a random number is not stable. | focus: 0
step: 2. Spot | Compare the html of two runs. | focus: 1
step: 3. Ask | Ask the developer for a data-test. | focus: 2
step: 4. Hook | Name the hook after the task. | focus: 3
:::

A dynamic id changes on each render, such as input-8492. If you copy it as if it were stable, the next run fails. Open the page twice and compare the id. If it changed, ask for a data-test. In the lesson you put a random id on the reject list, next to absolute xpath. The program does not judge a random id yet. You can write a third judge in your notebook: if the id ends with a long number, reject. A site like Amazon may use frameworks that emit such ids. You claim no stack. You recognise the sign: the number changed, so the locator is weak.

Keep the hook name short and stable. data-test=login is sound. data-test=button1 is weak because button1 does not name the task. Give the developer an example: data-test=login on the submit control. That small change protects the suite for a long time. You can attach the program's two lines to the ticket so the expected string is visible. A concept model means Selenium did not run here. It does not mean the string is fake. The string is what you will later hand to a real driver. For now you learn it by printing it.

## 4. The interview answer

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: The interview answer
subtitle: Like Amazon showing say the order
nodes: Order | Avoid | Name | Model
captions: id | xpath | field | print
pill: ok | focus
step: 1. Order | Id, then data-test, then a short css. | focus: 0
step: 2. Avoid | Avoid absolute xpath and indexes. | focus: 1
step: 3. Name | Keep the string behind one name. | focus: 2
step: 4. Model | The program prints the string. No browser. | focus: 3
:::

### 4.1 Thirty seconds

:::steps
title: Thirty seconds
subtitle: Like Amazon and Thirty seconds
nodes: Order | Avoid | Name | Model
captions: id | xpath | field | print
pill: ok | focus
step: 1. Order | Id, then data-test, then a short css. | focus: 0
step: 2. Avoid | Avoid absolute xpath and indexes. | focus: 1
step: 3. Name | Keep the string behind one name. | focus: 2
step: 4. Model | The program prints the string. No browser. | focus: 3
:::

A thirty-second interview answer: you prefer a stable id, then a data-test attribute, then a short css. You avoid absolute xpath and nth-child unless the order is the rule. You keep the string in one named place. The ids in the example are a lesson, not a private DOM from Amazon. Then say the LocatorPick output: css #login-button when an id exists, otherwise css data-test login. That is enough. Do not write a long xpath on the whiteboard. It makes you look unsure. A short string shows confidence.

If they ask whether Selenium and Playwright use different locators, say the idea is the same and the syntax can differ a little. Both want a stable hook. In this course both arrive later in their own flow chapters, as concept models, because the driver is not installed here. Today's skill is choosing the string. Tomorrow's skill is waiting on that string. A wait with the wrong locator clicks the wrong element. That is why locators are the first chapter. On a search like Amazon the wrong element means the wrong product. In the classroom the wrong string means the wrong button.

### 4.2 Today's table

:::steps
title: Today's table
subtitle: Like Amazon and Today's table
nodes: Name | String | Keep | Note
captions: LOGIN | css | yes | why
pill: ok | focus
step: 1. Name | Write the task name. | focus: 0
step: 2. String | Write the locator string. | focus: 1
step: 3. Keep | Write keep or reject. | focus: 2
step: 4. Note | If it is reject, write the reason. | focus: 3
:::

Today's table has four columns: name, string, keep or reject, and reason. Three rows: LOGIN with css #login-button keep, FALLBACK with css data-test login keep, and ABSOLUTE with the html body path reject. In the reason column write that a wrapper div will break this. The program lines should match the first two rows. The third row is your extra. Do not scrape a real Amazon page for this exercise. Classroom strings are enough. When the table is full, the next chapter puts a wait on these same strings. A hidden button gets a wait, not a click.

If you write your own judge, keep a new class and do not edit LocatorPick. The public class name must match the file. Put a concept-model comment in it because you are acting out a browser. Keep the output fixed. Do not generate a random id, or the expected lines will break. That rule continues through the UI chapters. We model the tool. We do not start it. The string should be real. There should be no side effect. When that is clear, the wait decision is the next question: click, wait, or timeout.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: I prefer a stable id, then a data-test attribute. | Stable id first, then data-test.
line: I avoid an absolute xpath. | Avoid an absolute xpath.
line: The locator string lives in one named place. | The string lives behind one name.
line: A random id is not a stable hook. | A random id is not stable.
line: No browser starts in this lesson. | No browser starts.
line: Three search jobs need three locators. | Three jobs, three locators.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Which string.** Remember the order of choices. A stable id first, then data-test or data-testid, then a short css that uses a role or a name, and visible text last. Text is last because copy changes and several buttons can share a word. The lesson login button has the id login-button. The program prints css #login-button when the flag is true. When hasId is false it prints css [data-test=login]. This is not Selenium findElement. It is the string you will keep in a page object. There is no real id from a site like Amazon here.
- **2. Before the page object.** Copying a locator into every step breaks quality. One id changes and ten tests break. The page object chapter comes next. For now it is enough that the string lives in one constant. The USER constant in PageAction will show the same idea. Here, think of the LocatorPick string under one name: LOGIN. The test says click LOGIN. The test does not say click css #login-button in every file. On a site like Amazon a button id can change in a sprint. One constant is one edit. Ten copies are ten edits. A fresher should see that difference on day one.
- **3. The search box.** A search flow has three locators, not one. The input where you type notebook. The button that runs the search. The list where the first item shows. Joining the three into one xpath breaks the atomic rule. A fail will not say whether the type happened, the click happened, or the list was empty. Separate strings, separate steps. Lesson names: SEARCH_BOX, SEARCH_GO, RESULT_LIST. Think of them as constants for now. A search like Amazon always has these three. You claim no real selectors. You keep classroom ids search-box, search-go, and result-list.
- **4. The interview answer.** A thirty-second interview answer: you prefer a stable id, then a data-test attribute, then a short css. You avoid absolute xpath and nth-child unless the order is the rule. You keep the string in one named place. The ids in the example are a lesson, not a private DOM from Amazon. Then say the LocatorPick output: css #login-button when an id exists, otherwise css data-test login. That is enough. Do not write a long xpath on the whiteboard. It makes you look unsure. A short string shows confidence.

## Practice Questions

1. What is the order for choosing a locator?

:::answer
**Answer:** A stable id, then data-test, then a short css. Absolute xpath and an index are to avoid.

1. Use visible text only when nothing else holds.
2. Use an index only when order is the rule.
3. Keep the string behind one name.
4. The program does not start a browser.

**Edges:** A random id is not stable.
:::

2. What does LocatorPick print?

:::answer
**Answer:** When hasId is true, css #login-button. When false, css [data-test=login].

1. This is a concept model.
2. There is no findElement call.
3. The output is two lines.
4. The string later lives in a page object.

**Edges:** There is no claim about a real Amazon DOM.
:::

3. Why is an absolute xpath a reject?

:::answer
**Answer:** One new div breaks the path. The fail looks flaky when the locator is what broke.

1. The program prints reject for a path that starts at /html/body.
2. A css id prints keep.
3. Flaky means pass and fail with no product change.
4. Write a relation short, not from the root.

**Edges:** The wrapper changed. The product rule did not.
:::

4. How many locators does a search flow need?

:::answer
**Answer:** Three: the input, the button, and the result list. Do not join them into one xpath.

1. Separate strings show the reason for a fail.
2. The names are SEARCH_BOX, SEARCH_GO, and RESULT_LIST.
3. An assertion of text is separate from the locator.
4. Keep classroom ids such as search-box.

**Edges:** List order is part of the locator only when that is the rule.
:::

5. How do you recognise a dynamic id?

:::answer
**Answer:** The number changes across two runs, such as input-8492. Then ask for a data-test.

1. A random id belongs on the reject list.
2. data-test=login is sound.
3. data-test=button1 is weak.
4. Write the expected hook in the ticket.

**Edges:** Do not claim a stack. Recognise the sign.
:::

6. How do you write a locator bug apart from a product bug?

:::answer
**Answer:** Title: the test cannot find login without a stable hook. Expected: data-test=login. The product rule stays in another id.

1. Actual: only an absolute xpath exists.
2. Write build lesson-42.
3. The program's string is the expected hook.
4. Do not staple a product fail onto this id.

**Edges:** Without the hook the suite breaks tomorrow.
:::

## Assignment

Build a three-row locator table: one keep id, one keep data-test, and one reject absolute xpath. Each row needs a name, a string, and a reason. Then write a new Java class that judges one more weak sign, such as reject when an id ends with a long number. Keep a concept-model comment. Do not edit LocatorPick.java. Do not open a browser. Keep the output fixed.

## Q&A

:::qa
How do you choose a locator?
---
A stable id first, then data-test, then a short css. Absolute xpath and an index wait unless the order itself is the rule. The string stays behind one name.

The lesson output is css #login-button or css data-test login. This is not a private DOM from Amazon. The program is a concept model, and no browser starts.
:::

:::qa
Why does an absolute xpath look flaky?
---
One wrapper div breaks the path. The product rule did not change, and the test still fails. The next run can pass if the div is gone. That is what flaky means: pass and fail with no product change.

That is why the program calls that path reject and the css id keep. Keep the locator away from an accident of structure.
:::

:::qa
Why is data-test=button1 weak?
---
The name does not say the task. Button1 might be login or cancel. When a second button appears, the name becomes a lie.

data-test=login names the task. Give the developer that example. A small attribute gives the suite a long life. Write that hook as the expected result in the ticket.
:::

:::qa
Why are there three search locators?
---
The input, the button, and the list are different jobs. Join them into one string and a fail will not say whether the type happened, the click happened, or the list was empty.

A text assertion is a different job from the locator. Find the element first, then check the text. The classroom ids are search-box, search-go, and result-list.
:::

:::qa
Why is there a concept-model comment?
---
Because Selenium or Playwright is not running here with a driver. The program chooses a string and prints it. There is no browser daemon.

The string is still the one you will later hand to a driver. The comment says this is a model, not a fake locator. The output is fixed.
:::

:::qa
How do you tell a dynamic id from a stable id?
---
Open the page twice. If the number changed, it is dynamic, such as input-8492. A stable id stays the same on both runs.

Do not copy a dynamic id. Ask for a data-test. The program does not run that case yet. You can write it as a notebook judge, in a new class.
:::

