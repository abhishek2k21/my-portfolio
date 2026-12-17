---
title: "Page Object"
slug: page-object
section: ui-automation
description: "A page object is a class whose locators are fields and whose signIn calls findElement, sendKeys, and click. The test only calls page.signIn."
tags: ["page-object", "locator", "selenium"]
code: none
template: concept
---

## Why it matters

If the locator sits inside the test method, every test asks for an edit when the button id changes. If two screens share one class, a login change also disturbs the cart total. An interviewer asks why the test does not see a `By`. Where you'll see this in a real job, `LoginPage` keeps the locators, and the test only calls `page.signIn("Meera")`. The id changes in one file, and the expected value stays in the other file.

## Definition

A page object is the class that keeps one screen's locators and that screen's actions in one place. That class is called a page object. The constructor takes a `WebDriver`, because the session already exists. Locators are fields. Actions are methods.

The small example is `LoginPage`. `nameField` is `By.id("name")` and `loginButton` is `By.id("login-button")`. `signIn` runs `findElement`, `sendKeys`, and `click` on those fields. Inside the test method there is only `page.signIn("Meera")`.

## How it works

### Fields are locators, methods are the job

A locator is a `By` field, not a fresh string written inside the method. The field exists so two methods do not write the same button two ways. `nameField` and `loginButton` are `final`, because that address does not change on this screen. When it changes, one assignment changes. `signIn` finds the name field first, fills the name with `sendKeys`, then finds the login button and calls `click`. The order is the order the user follows: the name, then the button. The method is named `signIn`, not `clickByIdLoginButton`. The test does not need the HTML name. The test needs the job.

`findElement` stays inside the page class. The test does not call it. The reason for the split is that the id is a product decision and the expected value is a check decision. If both land in one method, the failure line does not say whether the button moved or the name was wrong. The page class knows the button's address. The test knows that Meera signs in.

### The constructor takes the driver, it does not build one

`public LoginPage(WebDriver driver)` stores the session in a field. The page does not call `new ChromeDriver` itself. The session was the setup chapter's job. The page uses that session. If the constructor builds its own driver, every `new LoginPage` opens a new browser, and the test's `quit` can land on the wrong process. One test builds one driver, then gives that same driver to every page it needs. Two pages share one session, because the user also walks from login to the cart in one window.

The field is `private`. The test cannot poke `driver` from outside the page. The locator fields are `private` too. The test cannot call `findElement` on `nameField` directly. If the field is public, the test grabs the `By` from old habit, and the page object's gain is gone. The action method is the only door out.

### The test only calls signIn

```java
void meeraSignsIn(WebDriver driver) {
    LoginPage page = new LoginPage(driver);
    page.signIn("Meera");
}
```

This method has no `By`. It has no `sendKeys`. It has no `click`. It only has `page.signIn("Meera")`. `new LoginPage(driver)` gives the page the session, and that is not the action. If the id changes from `login-button` to `sign-in`, the edit is in the `LoginPage` field. `meeraSignsIn` stays as it is, because Meera's name did not change. That is the cheap change. The reverse split is expensive: if every test keeps its own copy of `By.id("login-button")`, one id breaks ten files.

The second screen is a second class. Do not keep the cart total on `LoginPage`. The cart locator lives in the cart class, and the login locator lives in the login class. When one class knows two screens, `signIn` and `total` become one list, and a new person keeps searching. The class name should be the screen name.

### The expected value does not go in the page class

`signIn` sends the name and presses the button. It does not decide that Meera is the right expected value. The expected value belongs to the test, or to the assert in the flow chapter. Give the expected value to the page and every new name changes the page class. Give the page the action. Let the test compare the result. The test method in this chapter does not even assert, so the split stays visible: the test asks the page for the job, and the page asks the driver for the element.

A blank name can also be the page's decision, such as refusing a blank before `sendKeys`. That rule belongs to the screen, not to a copy in the test. Even then, do not turn the test into a skip to hide the blank. That belongs to the data chapter. Here the point is that the rule stays in one place.

| | Page class | Test method |
| --- | --- | --- |
| What it is | One screen's locators and actions | The call that does the job |
| Syntax | `driver.findElement(nameField).sendKeys(who)` | `page.signIn("Meera")` |
| When you use it | The id or the button changes | The expected name changes |
| Speed or memory | One edit, and the other tests survive | A copied locator in every file means every file changes |
| Common pitfall | Putting the expected text in the page | Writing `By.id` straight into the test |

Pick the page class for the locator, because one id change should fit in one field. The test keeps `page.signIn("Meera")`, not a `By`.

## Example

`LoginPage` shows the constructor, the fields, and `signIn` together.

```java
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

public class LoginPage {
    private final WebDriver driver;
    private final By nameField = By.id("name");
    private final By loginButton = By.id("login-button");

    public LoginPage(WebDriver driver) {
        this.driver = driver;
    }

    public void signIn(String who) {
        // type the name, then press the login button
        driver.findElement(nameField).sendKeys(who);
        driver.findElement(loginButton).click();
    }
}
```

The test is a separate class. Its method asks the page for one job.

```java
import org.openqa.selenium.WebDriver;

public class LoginCheck {
    void meeraSignsIn(WebDriver driver) {
        LoginPage page = new LoginPage(driver);
        page.signIn("Meera");
    }
}
```

Which two calls does `signIn("Meera")` make inside? Guess first. The lines below are a sample of those calls.

```output
sendKeys Meera
click login-button
```

`meeraSignsIn` did not write a `By`. It gave `LoginPage` the same `driver` the session has, then called `signIn("Meera")`. `signIn` called `findElement` on `nameField` and `sendKeys("Meera")`, then called `findElement` on `loginButton` and `click`. When the id changes, the `loginButton` field changes. The line in the test method stays.

Try it yourself. `login-button` changes to `sign-in`. Which file is edited, `LoginPage` or `LoginCheck`?

:::answer
The `loginButton` field in `LoginPage` is edited, to `By.id("sign-in")`. `LoginCheck` is not edited, because it only has `page.signIn("Meera")`. That method does not know the id. The cart screen is not part of this edit, because its locator lives in another class.
:::

## Common mistakes

- Writing `By.id("login-button")` inside the test method, instead of in the page field.
- Naming the method `clickByIdLoginButton`, so the test reads HTML.
- Calling `new ChromeDriver` in the constructor, so every page opens a new session.
- Leaving the locator field public, so the test calls `findElement` itself.
- Keeping the cart total on `LoginPage`. Two screens get tangled in one class.

## Summary

- **One screen.** A page object keeps that screen's locators and actions in one class.
- **Fields.** `nameField` and `loginButton` are `By.id` fields, not a fresh string inside the method.
- **signIn.** `signIn` runs `findElement`, `sendKeys`, and `click` in that order.
- **Test.** `meeraSignsIn` only calls `page.signIn("Meera")`.
- **Driver.** The constructor takes the session. It does not build a `ChromeDriver` itself.

The next chapter is A Selenium Flow, where one class runs from the session through `getText`.

## Practice

1. Which class holds `By.id("name")`, and what does the test call?

:::answer
`By.id("name")` is the `nameField` field on `LoginPage`. The test calls `page.signIn("Meera")`. The method in `LoginCheck` has no `findElement`. When the id changes, the edit is in the field, not in the test line.
:::

2. Why does the page constructor take a `WebDriver`, instead of building a `ChromeDriver` itself?

:::answer
The session already exists, and one test keeps one driver. The page uses that driver so login and the next page share one window. If the constructor calls `new ChromeDriver`, every page opens a new process, and `quit` can land on the wrong session. The driver belongs to the test. The page uses it.
:::

## Interview Q&A

:::qa
What does a page object keep, and what does the test keep?
---
A page object keeps one screen's `By` fields and the action methods. `LoginPage.signIn` runs `findElement`, `sendKeys`, and `click`. The test only calls `page.signIn("Meera")`. When the id changes, one field on the page changes. The test does not change until Meera's job changes.
:::

:::qa
Why are locators fields, not strings inside the method?
---
If two methods write the same button as two strings, one id change can miss one of the edits. A field is one assignment. `nameField` and `loginButton` are `final`, because the address is part of the screen. `signIn` uses those fields. The test never sees the fields, so they are private.
:::

:::qa
Why does the constructor take the driver?
---
`new LoginPage(driver)` stores the existing session on the page. The page does not call `new ChromeDriver`, because a new driver is a new process. One test opens one session and gives that same driver to every page it needs. The user also moves from one screen to the next in one window. Two drivers are two windows.
:::

:::qa
Why not keep two screens in one class?
---
The login locator and the cart total are different screens. When one class knows both, `signIn` and `total` become one list. A login id change then shows up in the cart file during review. Let `LoginPage` keep login. Let the cart class keep the cart. The test calls both, and it does not store both.
:::
