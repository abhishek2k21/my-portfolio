---
title: "Locators"
slug: locators
section: ui-automation
description: "A locator is the string that finds one element. Prefer a stable id, then data-test, then a short CSS, then text."
tags: ["locator", "css", "xpath"]
code: java
template: concept
---

## Why it matters

Without a locator, the script never reaches the login button. An absolute path copied from the browser tool breaks the next day, because one inserted div shifts every index after it. An interviewer asks for the order: a stable id, then data-test, then a short CSS, then text. Where you'll see this in a real job, the login button keeps an id the team chose, and the check uses that short string. No browser starts in this chapter, and the program only chooses the string and prints it.

## Definition

A locator is the string that finds one element on the page. That is the English term: locator. It is not the click, and it is not the words painted on the button. It is only the address the find uses to reach one element.

A small example is the login button. When an id exists, the string is `css #login-button`. When that id is missing, the next string is `css [data-test=login]`. One of those strings selects that one button. A second element should not match the same string.

## How it works

### One string for one element

Find applies the string to the page. The next action uses the element that matches. If the string matches two buttons, the click has to choose, and it can press the wrong one. The string should be tight enough that one element remains. HTML says one id appears once on a page. `login-button` is not copied onto a second button. No browser starts in this chapter. There is no command output, because Chrome never opens. The program prints a fixed string, and that output is the same on every run.

Tie the locator to the user's job, not to an accident of the page. Signing in is the job. The third div above the button is an accident. The accident changes. The job stays. A string that depends on the accident grabs the wrong element on the next layout. A string that depends on the job survives a wrapper.

### Why a stable id comes first

The first choice is a stable id. Stable means the team chose the name on purpose. The build does not mint a new random id on every load. `#login-button` does not name the parents. A designer can wrap the button in a div, and the id is still the same. The button is still that element. The string does not break. A random id, such as `button-9f3a`, changes on the next build. The `#` syntax does not make that id stable. An id is the first choice only when the name will still be there tomorrow.

An id comes first because it is the element's own identity. A class is for style, and many elements can share one class. The id contract is different. One page, one name. A check can rely on that contract. When the product breaks the contract and generates the id, the check should stop insisting on it. The next step is the one that follows.

### Data-test, a short CSS, then text

When the id is missing, or the id is random, the next string is `data-test`. Some teams write `data-testid`. Both are attributes. They are not style classes. A designer can rename a class, and the check can still find the button by the attribute. In this lesson the attribute value is `login`, so the string is `css [data-test=login]`. CSS is the form because an id and an attribute both fit in one short spelling. `#login-button` is the id. `[data-test=login]` is the attribute. Both are easy to read.

A short CSS names the element itself. A long CSS that counts every div on the way down is as weak as an absolute path. An index CSS, such as `div:nth-child(3)`, changes when a banner appears above the button. A login button should not be an index. The order of a list is a different question. An index is fine only when the check is about that order. Login is a fixed button, not item three of a list.

Text is the last choice. The word `Login` on the button can become `Sign in`. Two buttons can show the same word, such as two places that both say `Submit`. Use text when the product promise is those words. That means the check itself cares that the button says `Login`. Copy changes, so text is last in the order. Try the id and the data-test first. Do not start with the text.

### Absolute XPath breaks when a div is inserted

An absolute XPath looks like `/html/body/div[1]/div[2]/button`. Each step is a child index. Insert one div in the middle and every index after it shifts by one slot. The button still does the same job in the product. The string arrives at the old slot. That slot may now be a banner, or an empty wrapper. The path breaks. The button does not. The browser tool often hands you this long path. Copying it is easy. Tomorrow's failure is easy too.

A relative form can start with `//`. It does not write every parent from the root. For an id and a data-test, CSS is still the short form in this lesson. Do not send an absolute path into the check. If a review shows `/html`, stop and ask for an id or a data-test. An index CSS should stop you for the same reason. Both depend on a parent's slot, not on the element's name.

| | Stable id | Absolute XPath |
| --- | --- | --- |
| What it is | The element's own identity | A child index from the root |
| Syntax | `css #login-button` | `/html/body/div[1]/button` |
| When to use | The id will still be there | Do not use it in this lesson |
| Speed or memory | One attribute check | Every step from the root, a long string |
| Common pitfall | A random generated id | It breaks when a div is inserted |

Pick the stable id when it exists and is not random. One inserted div does not break that string. An absolute XPath breaks on that same div.

## Example

The first program runs when an id exists. Guess the string before the print.

```java IdLocator.java run
public class IdLocator {
    public static void main(String[] args) {
        // an id exists, so the locator is the css id
        boolean hasId = true;
        String locator = "css [data-test=login]";
        if (hasId) {
            locator = "css #login-button";
        }
        System.out.println(locator);
    }
}
```

**Expected output**

```output
css #login-button
```

`hasId` is true. Inside the if, the string becomes `css #login-button`. The data-test line stays only when the if does not run. Here the if runs, so the print is the id string. No browser started. This is not command output. It is the program's fixed print.

The second program runs when the id is missing. Guess the print before you read it.

```java MissingId.java run
public class MissingId {
    public static void main(String[] args) {
        // the id is missing, so the locator falls back to data-test
        boolean hasId = false;
        String locator = "css [data-test=login]";
        if (hasId) {
            locator = "css #login-button";
        }
        System.out.println(locator);
    }
}
```

**Expected output**

```output
css [data-test=login]
```

`hasId` is false. The if is skipped. The string already stored in `locator` is the one that prints. That string is `css [data-test=login]`. The only difference between the programs is the boolean. The order is the one above. An id, then data-test. Text and an absolute path never appear in these two programs.

Try it yourself. `hasId` is true, and a data-test attribute is also present. Which string does program 1 print?

:::answer
`css #login-button`. The id exists, so it stays the first choice. Data-test is used when the id is missing. When both attributes are present, the id still wins, because it comes first in the order.
:::

## Common mistakes

- Copying `/html/body/...` from the browser tool and treating that path as the locator.
- Relying on a random id only because the syntax starts with `#`.
- Using a text locator on two `Submit` buttons without checking that the other button shows the same word.
- Choosing the login button with `div:nth-child`. A banner above it changes the index.
- Letting one string match two elements, then trusting the click.

## Summary

- **One string.** A locator is the string that finds one element, not the whole click.
- **First choice.** A stable id comes first, because a wrapper div does not break that name.
- **Second choice.** When the id is missing, `data-test` is next, and CSS writes that attribute in a short form.
- **Last choice.** Text comes last, when the words themselves are the check. It breaks when the copy changes.
- **Absolute path.** An index path written from the root shifts when a div is inserted.

The next chapter is Selenium Setup. You will see the shape of one session, without opening Chrome.

## Practice

1. The login button has a stable id `login-button`, and a long path from the page root can also be copied. Which string should the check keep, and why?

:::answer
`css #login-button`. The id is stable, so it is the first choice. An absolute path breaks when a div is inserted in the middle. Data-test is for the case where this id is missing or changes on every build.
:::

2. The id is missing. The button has `data-test=login`, and the screen also shows the text `Login`. What is the next string?

:::answer
`css [data-test=login]`. The id is gone, so data-test is next. Text comes after that, because the copy can change and another button can also say `Login`.
:::

## Interview Q&A

:::qa
What is a locator, and how is it different from a click?
---
A locator is the string that finds one element. The click is the action after that. Without the string, find does not know which button you want. In an interview, say the string first, then the action. Do not fold both into one word.
:::

:::qa
Why is the order id, then data-test, then CSS, then text?
---
A stable id is the element's own identity, and a wrapper does not break it. When the id is missing or random, data-test is next, because the team put that attribute there for the check. A short CSS writes both of those in a direct form. Text is last, because copy changes and two buttons can share a word.
:::

:::qa
Why does an absolute XPath break when a new div is inserted?
---
An absolute path writes a child index from the root. Insert one div in the middle and every index after it shifts by one slot. The button stays, but the string goes to the old slot. If a review shows `/html`, ask for an id or a data-test.
:::

:::qa
Why is a CSS id locator not enough when the id is random?
---
The `#` syntax is solid only when the name will still be there tomorrow. A build that mints a new id on every load does not have a stable id. The check keeps looking for the old name, and the element looks missing. In that case take data-test, or another attribute the team chose on purpose.
:::
