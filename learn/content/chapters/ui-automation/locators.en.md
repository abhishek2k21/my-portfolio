---
title: "Locators"
slug: locators
section: ui-automation
description: "A locator is the By that finds one element. Start with By.id, then a data-test cssSelector. Reject an absolute XPath."
tags: ["locator", "css", "xpath"]
code: none
template: concept
---

## Why it matters

Without a locator, `findElement` does not know which button you want, so the script never reaches login. An absolute path copied from the browser tool breaks the next day, because a new div shifts every index after it. An interviewer asks for this order: a stable id, then data-test, then a short CSS selector, then text. Where you'll see this in a real job, the team keeps an id on the login button, and the check uses `By.id` to hold that same button. A loose By can match two buttons, and the click lands in the wrong place.

## Definition

A locator is the `By` that finds one element on the page. That object is called a locator. It is not the click, and it is not the text painted on the button. It is the address that `findElement` follows to one element.

The small example is the login button. When the id is stable, the call is `By.id("login-button")`. When the id is missing, the call is `By.cssSelector("[data-test=login]")`. `By.xpath("/html/body/div[1]/div[2]/button")` is the absolute path this chapter rejects, because one inserted div sends that path to the old slot.

## How it works

### findElement returns the first match

`driver.findElement` applies the `By` on the page and returns the first match. The next action, such as `click` or `sendKeys`, runs on that `WebElement`. If the `By` matches two buttons, the first element can come back, and the click can press the wrong button. The `By` should be tight enough that one element remains. HTML says one id appears once on a page. `login-button` is not copied onto a second button. A class is for style, and many elements can share one class. An id has a different contract: one page, one name. A test can rely on that contract only when the name is still the same tomorrow.

Tie the locator to the user's job, not to an accident of the page. Logging in is the job. The third div above the button is the accident. The accident changes tomorrow, and the job stays. A `By` that stands on the accident grabs the wrong element on the next layout. A `By` that stands on the job survives a wrapper div.

### Why By.id comes first

`By.id("login-button")` asks for the element's own name. The call does not include the parent. A designer can add a wrapper div above the button, and the id stays, so the button stays the same element. The call does not break. A random id, such as `button-9f3a`, changes on the next build. An id-shaped call does not make that name stable. An id is the first choice only when the team chose the name on purpose, and the build does not mint a new id on every load. When the product generates the id, the test should not lean on it. The next `By` comes in.

The id comes first because it is a property of the element, not a list of the layout. `findElement` looks that id up directly. It does not count every div from the root. A new banner above the form leaves the id alone. An index path slides when that banner appears. That is the difference to say in an interview.

### data-test and a short CSS selector

When the id is missing, or the id is random, the next call is `By.cssSelector("[data-test=login]")`. Many teams write `data-testid`. Both are attributes, not style classes. A designer can rename a class, and the test still finds the button by the attribute. The value `login` names the user's job, not a slot like `div3`. CSS is the form because an id and an attribute both fit in one short call. `By.id` is the direct method for an id. `By.cssSelector` is the direct method for an attribute. You can read either call and see the element's name.

A short CSS selector names the element itself. A long CSS selector that counts every div on the way down is as weak as an absolute path. `div:nth-child(3)` changes when a banner appears above the form. The login button should not be an index. Order in a list is a different question. An index is fine when the check is about that order. Login is a fixed button, not the third item in a list.

Text is the last choice. Take `By.linkText("Login")` when the product's promise is those words. The label `Login` can become `Sign in`. Two buttons can show the same word, such as `Submit` in two places. Copy changes, so text is last in the order. Try the id and data-test first. Do not start with text.

### An absolute XPath breaks on an inserted div

`By.xpath("/html/body/div[1]/div[2]/button")` writes the index of every child from the root. Each step is a slot. Insert one div in the middle and every later index shifts by one slot. The button still does the same job in the product. The XPath arrives at the old slot. That slot can now be a banner, or an empty wrapper. The path breaks. The button does not break. The browser tool often offers this long path. Copying it is easy, and tomorrow's failure is easy too.

A relative form can start with `//`. It does not name every parent from the root. Even then, `By.id` and `By.cssSelector` are shorter and clearer for an id and for data-test in this chapter. Do not ship the absolute path in a check. If a review shows `/html`, stop and ask for an id or for `data-test`. An indexed CSS selector should stop for the same reason. Both stand on a parent's slot, not on the element's name.

| | By.id | Absolute XPath |
| --- | --- | --- |
| What it is | The element's own name | An index of every child from the root |
| Syntax | `By.id("login-button")` | `By.xpath("/html/body/div[1]/div[2]/button")` |
| When you use it | The id will still be there tomorrow | Do not use it in this chapter |
| Speed or memory | One attribute check | Every step from the root, a long string |
| Common pitfall | A random generated id | It breaks as soon as a div is inserted |

When the id is stable, pick `By.id`, because one inserted div does not break that call. An absolute XPath breaks on that same div.

## Example

The `By` class lives in `selenium-java` 4.27.0. The dependency below brings that jar into the project.

```xml
<dependency>
  <groupId>org.seleniumhq.selenium</groupId>
  <artifactId>selenium-java</artifactId>
  <version>4.27.0</version>
</dependency>
```

`LoginLocators` shows two calls. The first call takes the stable id. The second call is for the day the id is missing. The third method is the absolute path a check does not commit. `driver` already belongs to a session. The session class comes in the next chapter.

```java
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

public class LoginLocators {
    public WebElement loginButton(WebDriver driver) {
        // stable id, one element on the page
        return driver.findElement(By.id("login-button"));
    }

    public WebElement loginWhenIdIsMissing(WebDriver driver) {
        return driver.findElement(By.cssSelector("[data-test=login]"));
    }

    public By rejectedAbsolutePath() {
        return By.xpath("/html/body/div[1]/div[2]/button");
    }
}
```

When you want the id attribute of that element, `getAttribute` runs on the same `WebElement`.

```java
WebElement button = driver.findElement(By.id("login-button"));
System.out.println(button.getAttribute("id"));
```

Guess the name before you read the print. The text below is a sample.

```output
login-button
```

`findElement` took the button with `By.id("login-button")`, and `getAttribute("id")` returned that same name. `By.cssSelector("[data-test=login]")` runs when this id is not on the page at all. `rejectedAbsolutePath` starts at `/html`, so the test does not call that method. A new div in the middle of that path sends the xpath to the old slot, and the id call still holds the same button.

Try it yourself. The page has both the id `login-button` and `data-test=login`. Which call runs first?

:::answer
`By.id("login-button")` runs first. The id is present and stable, so it stays the first choice. `By.cssSelector("[data-test=login]")` arrives when the id is missing or changes on every build. When both attributes exist together, the id still wins.
:::

## Common mistakes

- Copying `/html/body/...` from the browser tool and turning that string into `By.xpath`.
- Leaning on `By.id` for a random id, only because the call is an id call.
- Pointing a text locator at two `Submit` buttons, without checking that the other button shows the same word.
- Choosing the login button with `div:nth-child`. A banner above it changes the index.
- Letting one `By` match two elements, then trusting `click`.

## Summary

- **One By.** A locator is the object that leads `findElement` to one element.
- **First choice.** `By.id("login-button")` asks for a stable id, and a wrapper div does not break that name.
- **Second choice.** When the id is missing, `By.cssSelector("[data-test=login]")` finds the button by the attribute.
- **Last choice.** Text arrives when the words themselves are the check, because copy can change.
- **Reject.** An absolute `By.xpath` writes indexes from the root and shifts when a div is inserted.

The next chapter is Selenium setup, where the session is built with `ChromeDriver`.

## Practice

1. The login button has a stable id `login-button`, and an absolute path can also be copied. Which call does the check keep?

:::answer
`driver.findElement(By.id("login-button"))`. The id is stable, so it is the first choice. `By.xpath("/html/body/div[1]/div[2]/button")` breaks on a div in the middle. `By.cssSelector("[data-test=login]")` is needed when this id is missing or changes on every build.
:::

2. The id is missing. The button has `data-test=login`, and the screen also shows the text `Login`. What is the next call?

:::answer
`driver.findElement(By.cssSelector("[data-test=login]"))`. The id is gone, so data-test comes next. Text comes after that, because copy can change and another button can also say `Login`. The absolute xpath does not belong on this row.
:::

## Interview Q&A

:::qa
What is a locator, and how is it different from a click?
---
A locator is the `By` that finds one element. `findElement` applies that `By` on the page and returns a `WebElement`. The click is the action after that. Without a `By`, the driver does not know which button you want. In an interview, say `By.id` first, then the action.
:::

:::qa
Why is the order id, then data-test, then CSS, then text?
---
A stable id is the element's own name and does not break on a wrapper, so `By.id("login-button")` comes first. When the id is missing or random, `By.cssSelector("[data-test=login]")` comes next, because the team kept that attribute for the test. A short CSS selector writes both of those directly. Text is last, because copy changes and two buttons can share one word.
:::

:::qa
Why does an absolute XPath break when a new div appears?
---
`By.xpath("/html/body/div[1]/div[2]/button")` writes the index of every child from the root. Insert one div in the middle and every later index shifts by one slot. The button stays, but the xpath walks to the old slot. If a review shows `/html`, ask for `By.id` or for a data-test `cssSelector`.
:::

:::qa
Why is By.id not enough on a random id?
---
`By.id` is strong only when the name will still be there tomorrow. An id that the build mints on every load is not a stable id. The test keeps looking for the old name and the element looks missing. In that case take `By.cssSelector("[data-test=login]")`, or another attribute the team chose on purpose.
:::
