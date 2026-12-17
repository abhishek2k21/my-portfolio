---
title: "Framework Shape"
slug: framework-shape
section: ui-automation
description: "A small framework has four folders: pages, tests, data, and config. The test calls a page object. A token does not belong in git."
tags: ["framework", "folders", "config"]
code: none
template: concept
---

## Why it matters

A locator inside the test method means one button id breaks every test. Once a token lands in git, history keeps that line even after the next commit. An interviewer asks for four folders: pages, tests, data, and config. Where you'll see this in a real job, the secret stays in config, not in a test class in the repo, and `LoginTest` only calls `page.signIn("Meera")`. One change should touch one folder, not two.

## Definition

Framework shape is the four folders in which each folder has one job: pages, tests, data, and config. That split is called framework shape. Pages keep locators and actions. Tests keep the call and the expected value. Data keeps rows. Config keeps the url.

The small example is `pages/LoginPage.java` and `tests/LoginTest.java`. The test builds `new LoginPage(driver)`, calls `signIn("Meera")`, and matches `page.shownName()` to `Meera`. A token does not belong in git.

## How it works

### Each folder answers one question

The folders are separate because the kind of change is separate. When the button id changes, pages change. When the expected word changes, tests change. When a new row arrives, data changes. When the host changes, config changes. If one change touches two folders, the split is wrong. The first question is: why will this file change. The answer should be one folder. Start with four. Add a fifth folder when it has its own question, not because the tree should look longer.

The names are these.

```text
src/test/java/pages/LoginPage.java
src/test/java/tests/LoginTest.java
src/test/resources/data/names.csv
src/test/resources/config/local.properties
```

`pages` and `tests` are Java, so they sit under `src/test/java`. `data` and `config` are text, so they sit under `src/test/resources`. A test can read resources from the classpath. The Java folder does not compile resources. Put both in one directory and the csv starts to be treated like a class, and the url properties get lost among the compile.

### The locator stays in pages

`LoginPage` keeps `By.id("name")` and `By.id("login-button")` in fields. `signIn` runs `sendKeys` and `click` on them. `shownName` returns `getText`. The test does not see those three `By` values. `LoginTest` builds the page, calls `signIn("Meera")`, and runs `assertEquals("Meera", page.shownName())`. When the id changes, one field on `LoginPage` changes. `LoginTest` does not change until the expected name changes.

`shownName` lives on the page so the test does not write `By.id("name")` again. If a locator appears inside the assert, the pages folder is only half done. If a review shows `By.id` inside `tests`, stop. That line is in the wrong folder.

### Data and config are different questions

`names.csv` keeps rows, such as Meera and Asha. The locator that finds the name field lives in pages, and the row lives in data. Do not mix the two in one constant. A row can change often. A locator changes when the screen changes. The test uses both. It does not store both. A new person adds Asha in data, not in `LoginPage`.

`local.properties` keeps the host, such as `base.url=https://example.com/login`. The host differs between staging and local, so the url is not a string in the test class. A timeout can also stay in config, because that number can change on the machine without touching the expected text. A token does not belong in git.

The config file can be committed when it holds only a url. Do not commit a line that holds a token, a password, or a key. Git history keeps the old line, even if the next commit deletes it. The test should not make the token a literal in code. That value stays on the machine, outside the repo.

### One job, one edit

A suite is readable when a new person knows where the url is and where the locator is. If everything sits in `LoginTest`, nobody can find it tomorrow. The split keeps that search cheap. The expected text is in tests. The locator is in pages. The row is in data. The host is in config. Folding all four into one file turns four questions into one diff, and the review cannot say whether the id changed or a secret changed.

| | pages | tests |
| --- | --- | --- |
| What it is | One screen's locators and actions | The call and the expected value |
| Syntax | `findElement` inside `page.signIn("Meera")` | The test only calls methods on the page |
| When you use it | The id or the button changes | The expected name changes |
| Speed or memory | One edit, and the other tests survive | A By in every test means every file changes |
| Common pitfall | Putting the expected text in the page class | Writing `By.id` in the test method |

Pick `pages` for the locator, because one id change should fit in one field. The test keeps `page.signIn` and `page.shownName`.

## Example

`LoginPage` is the class in the pages folder.

```java
package pages;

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
        driver.findElement(nameField).sendKeys(who);
        driver.findElement(loginButton).click();
    }

    public String shownName() {
        return driver.findElement(nameField).getText();
    }
}
```

`LoginTest` is the class in the tests folder. It uses the page object.

```java
package tests;

import org.junit.jupiter.api.Test;
import org.openqa.selenium.WebDriver;
import pages.LoginPage;
import static org.junit.jupiter.api.Assertions.assertEquals;

public class LoginTest {
    private WebDriver driver;

    @Test
    void meeraCanSignIn() {
        LoginPage page = new LoginPage(driver);
        page.signIn("Meera");
        assertEquals("Meera", page.shownName());
    }
}
```

The config line is only a url. A token does not belong in git.

```text
base.url=https://example.com/login
```

If `meeraCanSignIn` passes, which name does the assert accept? Guess first. The text below is a sample.

```output
meeraCanSignIn PASSED
shownName Meera
```

The test did not write a `By`. It gave `LoginPage` the driver, called `signIn("Meera")`, and matched `shownName()` to `Meera`. If the id `login-button` changes, the edit is in `pages/LoginPage.java`. If the expected `Meera` changes, the edit is in `tests/LoginTest.java`. `names.csv` is not this assert's line. `local.properties` holds the url, not a token.

Try it yourself. `By.id("login-button")` shows up in the test method. Which folder is wrong?

:::answer
`tests` is wrong. The locator is a field in `pages`. The test should call `page.signIn`. When the id changes, one field changes, not every test. A token is not written in this method either. A token does not belong in git.
:::

## Common mistakes

- Writing `By.id("login-button")` inside `LoginTest`.
- Turning Meera and Asha into constants on the page class, instead of the data folder.
- Turning the url into a string in the test method, instead of `local.properties`.
- Keeping a token or a password as a literal in `LoginTest`. A token does not belong in git.
- Adding a fifth folder that has no question of its own.

## Summary

- **Four folders.** pages, tests, data, and config, each with one question.
- **Page.** `LoginPage` keeps the locators and offers `signIn` and `shownName`.
- **Test.** `LoginTest` calls `page.signIn("Meera")` and matches the expected value.
- **Config.** The url is in properties. A token does not belong in git.
- **One edit.** When the id changes, only pages changes, until the expected value changes.

The next chapter is Cucumber, where a feature line matches a step method.

## Practice

1. If the id `login-button` changes, which file is edited, and what does the test keep calling?

:::answer
The `loginButton` field in `src/test/java/pages/LoginPage.java` is edited. `LoginTest` keeps calling `page.signIn("Meera")` and `page.shownName()`. A new `By` is not written inside the test. The expected name changes only when Meera's check changes.
:::

2. Why do you not write a token in `local.properties`, when the url is in that same file?

:::answer
A url can be committed, because it is the host's address, not a secret. If a token lands in history, the next commit cannot erase it. A token does not belong in git. It stays on the machine, outside the repo. The test does not make it a literal string in code.
:::

## Interview Q&A

:::qa
What are the four framework folders, and what does each keep?
---
pages keeps locators and actions, such as `LoginPage.signIn`. tests keeps the call and the expected value, such as `assertEquals("Meera", page.shownName())`. data keeps rows, such as names.csv. config keeps the url, such as base.url. One change should touch one folder. If two folders change together, the split is wrong.
:::

:::qa
How does the test use the page object?
---
`LoginTest` builds `new LoginPage(driver)`, calls `page.signIn("Meera")`, and matches `page.shownName()` to Meera. `By.id` is not in the test. When the id changes, a field on the page changes. The test does not change until the expected name changes. `shownName` lives on the page so the locator does not leak back into tests.
:::

:::qa
Why does a token not belong in git?
---
A token does not belong in git, because history keeps the old line even if the next commit deletes it. A url can stay in `local.properties`. A token, a password, or a key does not go in that commit. The test does not make them literals in code. The value stays on the machine, outside the repo.
:::

:::qa
Why are data and pages separate?
---
Meera is a row. `By.id("name")` is a locator. A row can change often, and a locator changes when the screen changes. If both sit in one constant, every new name disturbs the page class. Asha arrives in `names.csv`. `LoginPage` does not store that name. The test uses the row and calls the page.
:::
