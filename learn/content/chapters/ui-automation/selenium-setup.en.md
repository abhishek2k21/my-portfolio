---
title: "Selenium setup"
slug: selenium-setup
section: ui-automation
description: "Setup builds a session from ChromeOptions, opens a URL with driver.get, and ends the session with driver.quit."
tags: ["selenium", "chrome", "session"]
code: none
template: concept
---

## Why it matters

Without a session the check has no page, so `get` never runs and the button is never found. Open a session and forget `quit`, and the process stays up, so the next check reads the old window. An interviewer asks for the order of `ChromeOptions`, `ChromeDriver`, `get`, and `quit`. Where you'll see this in a real job, Selenium 4.27 fetches the matching driver through Selenium Manager, and a headless run calls `options.addArguments("--headless=new")`. `quit` stays in `finally` so the process still stops when a step in the middle fails.

## Definition

Selenium setup is the class that starts a Chrome session, opens one URL, and ends the session. That start is called driver setup. `ChromeOptions` is the bag of choices. `ChromeDriver` builds the session from that bag.

The small example is `LoginSession`. It puts `--headless=new` on the options, builds the session with `WebDriver driver = new ChromeDriver(options)`, opens the login URL with `driver.get`, and ends the session with `driver.quit`. The bag does not open the page by itself. The driver takes the bag and starts the session.

## How it works

### Options first, then the driver

`ChromeOptions` is built before the session, because the driver needs the choices at start. An argument you add later does not apply to this session. `addArguments` takes one String that Chrome itself reads. `--headless=new` is one such argument. The options object only remembers it. It does not start the browser process. `new ChromeDriver(options)` takes that memory, starts the process, and returns a `WebDriver` reference. Without the reference you cannot write the next call, because `get` and `quit` run on that object.

The type is `WebDriver` so the rest of the code is not stuck on the Chrome class. The variable's type is the interface, and the object is a `ChromeDriver`. The next chapter will write a wait on this same `driver`. This chapter's job is to open the session and to close it. The locator was the previous chapter. `By` is not taught again here.

### Why Selenium Manager does not ask for a path

After Selenium 4.6, setting the driver binary path by hand is not the normal case. Selenium Manager lives inside Selenium 4.27. When `new ChromeDriver(options)` runs, it looks at the installed Chrome version and fetches the matching driver. The old `System.setProperty("webdriver.chrome.driver", "...")` belonged to the time before Manager. Today that line often points at the wrong binary, because Chrome updates and the old file stays. Manager is the default for that reason. On a locked machine with no network, the team caches the driver. That is a separate setup. The first class stops at the options and the constructor.

The version `4.27.0` is in the pom so the class uses that API. `ChromeDriver(ChromeOptions)` exists on this version. The old constructor that only asked for a path is not the first line anymore. In an interview say: build the options, add the argument, call `new ChromeDriver(options)`. Mention the path property only when someone asks what you do if Manager fails.

### --headless=new is today's headless

`--headless=new` is Chrome's new headless mode. The window does not open on the desktop, and the render path stays close to current Chrome. The old argument `--headless` is the old headless mode. On a new Chrome that mode can show different bugs, such as a font or focus difference. Write the new argument with Selenium 4.27. Both modes hide the window. The difference is that the new mode uses the same engine headed Chrome uses. What you saw locally stays close in headless.

A headed session is what you want when you need to look at the screen yourself. That day, do not add the argument. `new ChromeDriver(options)` then opens a window. A window is expensive in CI, because the machine has no display. There, `--headless=new` is the right choice. Do not treat the argument as a system property. It goes on `ChromeOptions`, before the driver exists.

### quit stays in finally

`driver.get("https://example.com/login")` opens that URL inside the session. `get` does not return until the browser treats the load as complete. Only after that is it sound to look for an element. `quit` ends the session and also ends the driver process. `close` closes one window only. If one window remains, the process can stay up after `close`. The end of a session is `quit`.

Keep `get` inside `try` and `quit` inside `finally`. If an exception happens in the middle, `finally` still runs. If you write `quit` only on the happy path, the process remains after a failure. The next test can read the old window, or Chrome processes pile up on the machine. Do not call `get` again on the same `driver` after `quit`. The session is already over, and the call fails. A new URL needs a new `ChromeDriver`.

| | --headless=new | --headless |
| --- | --- | --- |
| What it is | Chrome's new headless mode | The old headless mode |
| Syntax | `options.addArguments("--headless=new")` | `options.addArguments("--headless")` |
| When you use it | Selenium 4.27 and current Chrome | An old Chrome line that has no new mode |
| Speed or memory | No window is built, so the process stays lighter | Also no window, but the render path is the old one |
| Common pitfall | Treating the argument as a system property | The old mode shows different gaps on new Chrome |

On Selenium 4.27, pick `--headless=new`, because current Chrome expects that headless mode. Keep the old `--headless` only when that Chrome line does not know the new mode.

## Example

`LoginSession` is the full small class. The dependency is `selenium-java` 4.27.0.

```xml
<dependency>
  <groupId>org.seleniumhq.selenium</groupId>
  <artifactId>selenium-java</artifactId>
  <version>4.27.0</version>
</dependency>
```

```java
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;

public class LoginSession {
    public static void main(String[] args) {
        // open one headless session and close it
        ChromeOptions options = new ChromeOptions();
        options.addArguments("--headless=new");
        WebDriver driver = new ChromeDriver(options);
        try {
            driver.get("https://example.com/login");
            System.out.println(driver.getCurrentUrl());
        } finally {
            driver.quit();
        }
    }
}
```

Guess the current URL after `get` before you read it. The text below is a sample.

```output
https://example.com/login
```

`ChromeOptions` is built first, then `--headless=new` is added on that same object. `new ChromeDriver(options)` starts the session. `driver.get` opens the login URL, and `getCurrentUrl` returns the string in the sample. `finally` calls `driver.quit()`, even if something after `get` throws. After the print, the process is gone. A second `get` will not run on that driver after `quit`.

Try it yourself. Remove `finally`, and an exception happens after `get`. What happens to the process?

:::answer
`quit` does not run, so the driver process stays up. The next check can read the old window. Keep `quit` in `finally` so the session still ends on a failure. `close` is not enough for this job, because it only closes one window.
:::

## Common mistakes

- Putting `quit` only on the passing line, so the process stays after a failure.
- Calling `driver.get` again on the same `driver` after `quit`.
- Setting `webdriver.chrome.driver` by hand on Selenium 4.27, when Manager can fetch the matching binary.
- Putting `--headless=new` on a system property instead of on `ChromeOptions`.
- Treating `close` as the end of the session, while the driver process can still be up.

## Summary

- **Options.** `ChromeOptions` holds the choices, and `addArguments("--headless=new")` sets headless mode.
- **Driver.** `WebDriver driver = new ChromeDriver(options)` builds the session from that bag.
- **Get.** `driver.get` opens the login URL and does not return until the load is complete.
- **Quit.** `driver.quit` in `finally` ends both the session and the process.
- **Manager.** Selenium 4.27 fetches the matching driver itself, so the first class does not set a path.

The next chapter is Waits, where the wait for an element is written with `WebDriverWait`.

## Practice

1. What is the order of options, driver, get, and quit in `LoginSession`?

:::answer
`ChromeOptions` is built first, then `addArguments("--headless=new")`, then `new ChromeDriver(options)`, then `driver.get`, and `driver.quit` inside `finally`. The options come before the session because the driver reads them at start. Quit is last so the process does not stay up.
:::

2. What is the difference between `quit` and `close`?

:::answer
`quit` ends the whole session and the driver process. `close` closes one window only. If one window remains, the process can stay up after `close`. The end of a session is `quit`, and it stays in `finally` so the session still ends when a call in the middle fails.
:::

## Interview Q&A

:::qa
Which three calls make a Selenium setup?
---
First `--headless=new` goes on `ChromeOptions`, then `WebDriver driver = new ChromeDriver(options)` starts the session, then `driver.get` opens the URL. At the end `driver.quit` ends the session. Without a session the check has no page. Without quit the process can stay up and the next check sees the old page.
:::

:::qa
How are ChromeOptions and ChromeDriver different?
---
`ChromeOptions` is the bag of choices, such as the headless argument. `ChromeDriver` builds the session from that bag and returns a `WebDriver`. The options do not open a URL by themselves. `get` runs on the driver, not on the options. Keep the variable's type as `WebDriver` so later code is not stuck on the Chrome class.
:::

:::qa
Why does Selenium 4.27 not ask for a driver path?
---
Selenium Manager lives in this version. `new ChromeDriver(options)` looks at the installed Chrome version and fetches the matching driver. The old `webdriver.chrome.driver` property often points at an old file, because Chrome updates. Do not write the path in the normal case. A locked network is a separate setup.
:::

:::qa
Why does quit stay in finally?
---
`finally` still runs when `get` or a later call throws. If `quit` is only on the happy path, the process remains after a failure. The next test can read the old window. `close` is not enough here, because it closes one window and can leave the process. The end of the session is `quit`.
:::
