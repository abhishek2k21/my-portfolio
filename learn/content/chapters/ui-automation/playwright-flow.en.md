---
title: "A Playwright Flow"
slug: playwright-flow
section: ui-automation
description: "A Playwright flow clicks a locator and asks assertThat for the text Meera. The click waits by itself."
tags: ["playwright", "locator", "auto-wait"]
code: none
template: concept
---

## Why it matters

In Selenium you write the `WebDriverWait` for the fee yourself. In Playwright the click keeps that wait inside, so forgetting a separate `until` is harder. Without that wait, a late button takes the click at the wrong moment. An interviewer asks how auto-wait differs from an explicit wait. Where you'll see this in a real job, a Java login flow is written with `page.locator("#login-button").click()` and `assertThat(...).hasText("Meera")`. When the text arrives late, `hasText` retries. It is not a one-instant `getText`.

## Definition

A Playwright flow is the try block that opens a browser, builds a page, opens a URL, clicks through a locator, and checks the text. That pause is called auto-wait. The action does not move on until the locator is fit for the click.

The small example is login. `Playwright.create()` opens the session. `chromium().launch()` returns the browser. `page.navigate` opens the login URL. `page.locator("#login-button").click()` presses the button. `assertThat(page.locator("#name")).hasText("Meera")` asks for the name.

## How it works

### The try block opens the session and closes it

`Playwright.create()` builds the library session. It is `AutoCloseable`, so `try (Playwright playwright = Playwright.create())` calls `close` on its own at the end. Close also stops the browsers. Selenium's `finally` and `driver.quit` are not a separate line here, because close covers that job. Leave `create` outside `try` and forget `close`, and the browser process stays up. That is the same reason `quit` existed in Selenium. Here the syntax is try-with-resources.

`playwright.chromium().launch()` opens Chromium. This example passes no options, so launch stays at the default. When CI should not open a window, `new BrowserType.LaunchOptions().setHeadless(true)` is passed into that call. On a first machine the browsers are downloaded, through the Playwright CLI `install`. After that, this class runs. `browser.newPage()` returns an empty page. `navigate` loads the URL on that page. A locator is useful only after that load.

### The locator waits before the click

`page.locator("#login-button")` does not look up the element yet. It keeps a description. `click` runs that description. Before the click, the library checks that the element is visible, has stopped moving, and is enabled. Those three facts are known as actionability. If one of them is not true, the click retries, up to the default timeout of 30 seconds. As soon as they are true, the click lands. Selenium's `findElement` does not wait like that. It asks for the node at that instant, and if the node is missing it throws `NoSuchElementException`. In Selenium you write that wait yourself with `WebDriverWait`, as on the fee with `Duration.ofSeconds(5)`.

Auto-wait is the default so you do not copy `until` before every click. The timeout is 30 seconds so a slow page does not break on a tiny limit. If you want the fee's five second limit, `page.setDefaultTimeout(5000)` is a separate line. Do not leave it on every page without a reason, and do not call a slow page a product failure because you forgot the timeout. The message says the locator did not become actionable before the timeout.

### hasText retries too

`assertThat` comes from `com.microsoft.playwright.assertions.PlaywrightAssertions`. AssertJ's `assertThat` will not do this job, because it has no `hasText` for a locator. The wrong static import shows a different method at compile time. `hasText("Meera")` does not read once and give up. It retries until the text matches, inside that same default timeout. Selenium's `getText` reads one instant. A late Meera can still be Register or empty at that instant, which is why the Selenium flow wrote the wait separately. Playwright's assert waits by itself.

When the text matches, `hasText` stays quiet. When it does not match, the assertion error shows the expected `Meera` and the text that arrived. Printing `textContent` after that is useless, because the exception leaves the try and `close` still runs. On a pass, `textContent` returns the same `Meera` the assert accepted.

### Do not mix the two tools in one flow

This class has no Selenium `WebDriverWait`. Join both in one method and the two timeouts cover each other, and the failure line does not say which wait ended. A new Java UI check that wants the wait built in takes the Playwright locator. An older suite that is already on Selenium keeps `WebDriverWait`, because the named condition, such as the fee's visibility, is already written there. One flow keeps one kind of wait.

| | Playwright locator | Selenium explicit wait |
| --- | --- | --- |
| What it is | The wait inside the click and the assert | The `WebDriverWait` you write |
| Syntax | `page.locator("#login-button").click()` | `new WebDriverWait(driver, Duration.ofSeconds(5))` |
| When you use it | When the action should wait by itself | When you must name the condition, such as the fee's visibility |
| Speed or memory | Moves on when true, default timeout 30s | Your timeout, 5s on the fee, poll 500ms |
| Common pitfall | Calling a slow page a failure before 30s | `findElement` with no wait, an exception on a late element |

For this login flow, pick the Playwright locator, because both `click` and `hasText` wait until the button is ready and the text is Meera. Keep Selenium's explicit wait when the suite is already on Selenium and the condition must be written by name.

## Example

The dependency is `playwright` 1.49.0. `assertThat` comes from the Playwright assertions.

```xml
<dependency>
  <groupId>com.microsoft.playwright</groupId>
  <artifactId>playwright</artifactId>
  <version>1.49.0</version>
</dependency>
```

```java
import com.microsoft.playwright.Browser;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;
import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;

public class LoginPlay {
    public static void main(String[] args) {
        // click waits, then the name must be Meera
        try (Playwright playwright = Playwright.create()) {
            Browser browser = playwright.chromium().launch();
            Page page = browser.newPage();
            page.navigate("https://example.com/login");
            page.locator("#login-button").click();
            assertThat(page.locator("#name")).hasText("Meera");
            System.out.println(page.locator("#name").textContent());
        }
    }
}
```

What does the pass print? Guess first. The text below is a sample.

```output
Meera
```

`create` builds the session. `launch` opens Chromium. `newPage` and `navigate` open the login URL. `locator("#login-button").click()` waits until the button is ready, then clicks. `hasText("Meera")` retries until the text arrives. On a pass, `textContent` writes `Meera`. When the `try` ends, Playwright calls `close`, so there is no separate `quit`. If the text never becomes Meera, `hasText` throws an assertion error and println does not run.

Try it yourself. Import AssertJ's `assertThat`. Why will `hasText` be missing?

:::answer
AssertJ's `assertThat` knows strings and collections, not Playwright's `Locator`. `hasText` lives on `PlaywrightAssertions.assertThat`. With the wrong static import that method does not appear at compile time. Import it from `com.microsoft.playwright.assertions.PlaywrightAssertions`.
:::

## Common mistakes

- Treating the `locator` as the element before `click`. The description runs when the action arrives.
- Importing AssertJ's `assertThat`, then searching for `hasText`.
- Adding Selenium's `WebDriverWait` in this same method, so two timeouts get tangled.
- Leaving `Playwright.create()` outside `try` and forgetting `close`.
- Replacing the default 30 seconds with 1 second on every check, and calling a slow page a bug.

## Summary

- **Session.** `try (Playwright.create())` opens the browser and calls `close` at the end.
- **Page.** `chromium().launch()`, `newPage`, and `navigate` reach the login URL.
- **Click.** `page.locator("#login-button").click()` waits until the button is ready.
- **Text.** `assertThat(...).hasText("Meera")` retries until the text matches.
- **One wait.** This flow does not add Selenium's `WebDriverWait`.

The next chapter is Framework Shape, where pages, tests, data, and config are separate folders.

## Practice

1. Why does `click` not ask for the element at that instant?

:::answer
`page.locator("#login-button")` is a description. `click` runs it when the element is visible, has stopped moving, and is enabled. If one fact is missing, the click retries for up to 30 seconds. Selenium's `findElement` does not do that. It asks for the node at that instant. Playwright's wait is inside the action.
:::

2. What difference do `hasText` and Selenium's `getText` keep?

:::answer
`getText` returns the visible text of one instant. A late Meera is missing at that instant. `hasText("Meera")` retries until the timeout and stays quiet on a match. If it does not match, the assertion error shows both expected and actual. Do not join the two in one flow.
:::

## Interview Q&A

:::qa
What does Playwright auto-wait do?
---
`page.locator("#login-button").click()` checks, before the click, that the element is visible, stable, and enabled. The click lands as soon as that is true. If it is not true, the click retries up to the default timeout of 30 seconds. You do not write a separate `WebDriverWait`. The locator stays a description until the action, not an instant element.
:::

:::qa
Which assertThat is this?
---
`assertThat` comes from `com.microsoft.playwright.assertions.PlaywrightAssertions`. `hasText("Meera")` runs on the locator and retries until the text matches. AssertJ's `assertThat` does not know this method. The wrong import means compile time never shows `hasText`. On a pass the method stays quiet. On a failure both expected and actual arrive.
:::

:::qa
Why is try-with-resources in the place of quit?
---
`Playwright.create()` is `AutoCloseable`. When the `try` block ends, `close` runs, and close stops the browsers. In Selenium that same job is `driver.quit` in `finally`. Leave `create` outside the try and forget close, and the process stays up. This example has no separate quit line.
:::

:::qa
When do you not add Selenium's explicit wait to this flow?
---
`WebDriverWait` is the right tool when you want to name the condition, such as the fee's visibility for five seconds. A Playwright locator waits by itself inside `click` and `hasText`. If both waits sit in one method, the two timeouts get tangled and the failure line does not say which wait ended. One flow keeps one kind of wait.
:::
