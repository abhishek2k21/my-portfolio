---
title: "A Selenium Flow"
slug: selenium-flow
section: ui-automation
description: "One class opens a session, loads a URL, clicks a button, checks the name with getText, and quits."
tags: ["selenium", "flow", "assert"]
code: none
template: concept
---

## Why it matters

Separate snippets do not show that the session, the click, and the assert run on one driver. Write `quit` only after the assert and the process stays up on a failure. An interviewer asks what `getText` reads and what `assertEquals` does when the text is Register. Where you'll see this in a real job, a login flow is one class from `get` through `quit`, and the passing line is the name that was shown. When Register appears, the assert stops and the print does not run.

## Definition

A Selenium flow is the one class that builds a session, opens a URL, finds an element, clicks, checks the visible text, and ends the session. That path is called an end to end flow. The steps in the middle share one `driver`.

The small example is `LoginFlow`. It builds a `ChromeDriver` with `--headless=new`, opens the login URL with `driver.get`, clicks `By.id("login-button")`, reads the name with `getText`, and checks it with `assertEquals("Meera", shown)`. `driver.quit` sits in `finally`.

## How it works

### The order is fixed for a reason

Without a session, `get` has no browser. Without `get`, the page has no button. Without the button, the click does nothing. Without the click, the name text never arrives, on this lesson's page. Without `getText` you have only clicked, and you do not know whether the screen says Meera or Register. Without `quit` the process stays up. That is why `LoginFlow` writes this order in one method: options, driver, `get`, `findElement` and `click`, `getText`, `assertEquals`, `quit`.

The page object had hidden these steps inside `signIn`. The flow chapter opens them so you can see that the read after the click is its own step. A later suite will call `signIn`. Here one class shows the whole path, because a wrong order the first time makes the later split wrong too. There is no `sendKeys` in this flow. The lesson page shows the name as text after the click.

### getText reads what is visible

`driver.findElement(By.id("name")).getText()` returns the element's visible text. The value typed into an input is not what sits here. That value comes from `getAttribute("value")`, and this flow is not that read. After the click the page shows the name as text, so `getText` is the right read. When Meera is shown, the string is `Meera`. When Register is shown, the string is `Register`. Both are the product's text. The test does not guess.

`assertEquals("Meera", shown)` takes the expected value first and the actual value second. Reverse them and the message reads backwards too. On a failure JUnit 5 throws `org.opentest4j.AssertionFailedError`. The message looks like `expected: <Meera> but was: <Register>` when the actual text is Register. On a pass there is no exception, and the next line `System.out.println(shown)` prints `Meera`. On a failure println never runs, because the exception leaves the method before it.

### finally saves quit from the failure

If `assertEquals` throws, the rest of `try` is skipped. `finally` still runs, so `driver.quit()` ends the session on a failure too. If you write `quit` after println, and not in `finally`, the Register run leaves the process up. The next class can read the old window. The end of the flow is clean only when both the pass and the fail reach `quit`.

One `driver` covers the whole class. Do not build a second `ChromeDriver` in the middle. A new driver is a new window, and the click in the first window will not match the text in the second. `getCurrentUrl` is not this flow's assert. The URL can be right while the text is Register, and the check should still fail, because the user reads the name, not the URL.

### A pass is one line, a fail is an exception

The pass sample is `Meera`, because println writes the string the assert accepted. The fail sample is the first line of the exception. Do not collapse both into the single word `pass` or `fail`. A bare word hides what the actual text was. The exception writes the actual text. Tomorrow someone can read the log and see both Meera and Register, without calling you.

| | quit in finally | quit after println |
| --- | --- | --- |
| What it is | The end of the session, which still runs on a failure | An end that runs only on a pass |
| Syntax | `finally { driver.quit(); }` | `driver.quit()` after `println` |
| When you use it | The end of every flow | Never, once an assert can throw |
| Speed or memory | The process does not stay up on a failure | The process stays up on a failure |
| Common pitfall | Calling get on the same driver after quit | The Register run leaves the window open |

Pick `quit` in `finally`, because `assertEquals` throws on Register and a `quit` after println never runs on that run.

## Example

`LoginFlow` does the session, `get`, find, click, `getText`, the assert, and `quit` in one class.

```java
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import static org.junit.jupiter.api.Assertions.assertEquals;

public class LoginFlow {
    public static void main(String[] args) {
        // one session: open, click, read the visible name, quit
        ChromeOptions options = new ChromeOptions();
        options.addArguments("--headless=new");
        WebDriver driver = new ChromeDriver(options);
        try {
            driver.get("https://example.com/login");
            driver.findElement(By.id("login-button")).click();
            String shown = driver.findElement(By.id("name")).getText();
            assertEquals("Meera", shown);
            System.out.println(shown);
        } finally {
            driver.quit();
        }
    }
}
```

If the text is Meera, which line prints, and if the text is Register, which error arrives? Guess first. Both blocks are samples.

```output
Meera
```

```output
org.opentest4j.AssertionFailedError: expected: <Meera> but was: <Register>
```

The first sample is when `getText` returns `Meera`. `assertEquals` stays quiet, and println writes that name. The second sample is when `getText` returns `Register`. The assert throws, println does not run, and the message shows both expected and actual. Behind both samples, `finally` calls `driver.quit()`. The driver is not used for a second `get`.

Try it yourself. Reverse the `assertEquals` arguments, actual first and expected second. Which word does the Register message show first?

:::answer
The message takes expected and actual from the argument order. `assertEquals(shown, "Meera")` shows Register as expected and Meera as actual. The reader understands the bug backwards. Keep expected first: `assertEquals("Meera", shown)`. `getText` is the actual, because it came from the screen.
:::

## Common mistakes

- Putting `quit` after println, so the assert's exception skips it.
- Reading the input's `value` attribute instead of `getText`, when the lesson's name is visible text.
- Putting the actual first and the expected second in `assertEquals`.
- Building a second `new ChromeDriver` in the middle, so the click and the text are on different windows.
- Hiding a failure behind the bare word `fail`, with no Register actual.

## Summary

- **One class.** `LoginFlow` runs from the options through `quit` on one driver.
- **Click.** `findElement(By.id("login-button")).click()` presses login.
- **Text.** `getText` reads the name shown after the click.
- **Assert.** `assertEquals("Meera", shown)` throws `AssertionFailedError` on Register.
- **Finally.** `driver.quit` ends the session after both a pass and a fail.

The next chapter is A Playwright Flow, where the locator waits by itself.

## Practice

1. What is the order of steps in `LoginFlow`, from `get` through the print?

:::answer
`driver.get` opens the login URL, then the click hits `By.id("login-button")`, then `getText` on `By.id("name")` lands in `shown`, then `assertEquals("Meera", shown)` runs, and on a pass println writes `Meera`. `quit` is in `finally`, not on an open line after the print.
:::

2. Why does println not run when the text is Register?

:::answer
`assertEquals("Meera", shown)` throws `AssertionFailedError`, and the message is `expected: <Meera> but was: <Register>`. The exception leaves the method before println. `finally` still calls `driver.quit()`, so the process does not stay up. The print happens only when the actual text is Meera.
:::

## Interview Q&A

:::qa
Which steps sit in one Selenium flow class?
---
`--headless=new` goes on `ChromeOptions`, `new ChromeDriver(options)` starts the session, `driver.get` opens the URL, `findElement` clicks, `getText` reads the visible name, and `assertEquals` matches it to Meera. `driver.quit` in `finally` ends the session. One driver runs the whole path.
:::

:::qa
Why is getText the read for the assert?
---
`getText` returns the element's visible text, the text the user reads after the click. In this lesson the name is text, not an input value. When Meera arrives the assert stays quiet and println writes it. When Register arrives the assert writes the actual text in the message and throws. A URL check cannot take the place of that name.
:::

:::qa
Why does the argument order of assertEquals matter?
---
The first argument is expected and the second is actual. `assertEquals("Meera", shown)` writes `expected: <Meera> but was: <Register>` on a failure. Reverse the arguments and Register looks expected while Meera looks actual. The person reading the log will write the bug backwards. Always keep expected first, and the `getText` result second.
:::

:::qa
How does quit still run on a failure?
---
When `assertEquals` throws, the rest of `try` is skipped, including println. `finally` still runs after that, so `driver.quit()` ends the session on the Register run too. Write `quit` after println and that line never runs. The process stays up and the next class can read the old window.
:::
