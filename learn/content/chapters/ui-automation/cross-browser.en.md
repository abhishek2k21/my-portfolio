---
title: "Cross-Browser Checks"
slug: cross-browser
section: ui-automation
description: "A cross-browser check runs the same case with separate Chrome and Firefox options. The name is written with the result. The matrix is a lesson list."
tags: ["browser", "firefox", "chrome"]
code: none
template: concept
---

## Why it matters

A pass on one browser leaves the other engine as a guess, and a guess is not a layout. Without a name, a failure does not say whether it was Firefox or WebKit. An interviewer asks why `ChromeOptions` and `FirefoxOptions` differ, and why clipped text is a failure. Where you'll see this in a real job, the same login case asks for its own line on every name. This matrix is a lesson list. Each row keeps both the name and the result.

## Definition

A cross-browser check is the case that runs on more than one browser and writes each browser's name with the result. That check is called a cross-browser check. A layout gap is a difference you can see, such as the last letters cut off a button.

The small example is two option classes. `ChromeOptions` has `setBrowserName("chrome")` and `--headless=new`. `FirefoxOptions` has `setBrowserName("firefox")` and `-headless`. On the lesson list chrome passes, firefox passes, and webkit fails because the Login text is clipped.

## How it works

### The name stays with the result

Write only `pass` and later you will not know whether it was Firefox or WebKit. Without a name, the place of the bug becomes a guess. If the button is whole on Chrome and the last letters are cut on WebKit, the row writes `webkit`. Without the name you can only say that it is sometimes cut. That fact cannot be found again. The row has both the name and the result, so the same engine can be opened next time.

The order is the list's order: chrome, then firefox, then webkit. A random order makes the report look like it moved, while the case is the same. This matrix is a lesson list. The three lines of this list are written in the source so the name and the result are read together.

### ChromeOptions and FirefoxOptions are different classes

`ChromeOptions chrome = new ChromeOptions()` builds Chrome's bag. `chrome.setBrowserName("chrome")` writes the name on the capability, so the report and a grid both see that name. `chrome.addArguments("--headless=new")` is Chrome's new headless mode. `new ChromeDriver(chrome)` builds the session from that bag.

`FirefoxOptions firefox = new FirefoxOptions()` is Firefox's bag. `firefox.setBrowserName("firefox")` writes the name. `firefox.addArguments("-headless")` is Firefox's headless argument. Do not copy Chrome's `--headless=new` onto Firefox. The engine does not read it, and the session can open in the wrong mode. `new FirefoxDriver(firefox)` is a separate process. One driver does not run both browsers.

`setBrowserName` is a call so the name is visible in the code, not only hidden in the class name. The `ChromeOptions` constructor often sets the name to chrome already. The explicit call still tells a review that this row is chrome. A wrong string, such as `setBrowserName("edge")` on Chrome options, confuses the session. The class and the name should say the same engine.

### A layout gap is visible

A layout gap is a difference you can see. On this lesson list the webkit row fails, because the button text is clipped. The last letters are cut off. Chrome and firefox pass, because `Login` is whole on those rows. This is not a guess that WebKit is always different. It is one row that records clipped text. If you did not see the text, do not write a failure. Do not call a guess a gap.

Clipped means the box is small and the words are cut at the edge. The click can still happen. The check here is about the text being visible. If the user cannot read the whole word `Login`, the layout fails, even when the id is right. The locator can be fine and a gap can still exist. Those are different bugs. On this list the locator did not change. Only the webkit row changed.

### Make the case stable on one browser first

Run three engines together only when the flow has stopped moving on one of them. Otherwise a flake gets a browser's name, and you treat it as layout. The previous chapter was the flake from sleep. Here the name is for layout. Let `LoginFlow` pass on chrome first, then write the same case on `FirefoxOptions`. The WebKit row is a failure when you have seen the cut letters.

A Safari or WebKit session is not `FirefoxDriver` in this snippet. The name is on the list so the clipped text has a place to be written. This Selenium code shows the Chrome and Firefox options. The third name is a row on the list.

| | ChromeOptions | FirefoxOptions |
| --- | --- | --- |
| What it is | The bag for a Chrome session | The bag for a Firefox session |
| Syntax | `setBrowserName("chrome")` and `--headless=new` | `setBrowserName("firefox")` and `-headless` |
| When you use it | When the row's name is chrome | When the row's name is firefox |
| Speed or memory | Its own process, its own window | A separate process, and the Chrome argument does not belong here |
| Common pitfall | Writing the name edge on the Chrome bag | Copying `--headless=new` onto Firefox |

Pick the options from the row's name, because a Chrome argument does not do the same job on Firefox. Write both results on the list with their names.

## Example

Two bags, two drivers.

```java
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.firefox.FirefoxDriver;
import org.openqa.selenium.firefox.FirefoxOptions;

public class BrowserChoice {
    public WebDriver chrome() {
        ChromeOptions chrome = new ChromeOptions();
        chrome.setBrowserName("chrome");
        chrome.addArguments("--headless=new");
        return new ChromeDriver(chrome);
    }

    public WebDriver firefox() {
        FirefoxOptions firefox = new FirefoxOptions();
        firefox.setBrowserName("firefox");
        firefox.addArguments("-headless");
        return new FirefoxDriver(firefox);
    }
}
```

What will the login button's text be written as on the three names? Guess first. This matrix is a lesson list.

```text
chrome pass
firefox pass
webkit fail
```

`chrome()` sets `setBrowserName("chrome")` and `--headless=new`. `firefox()` sets `setBrowserName("firefox")` and `-headless`. The first two rows of the list pass, because `Login` is whole. `webkit fail` is there because the text is clipped on that row. The locator on all three rows is the same `By.id("login-button")`. The failure is the layout, not the id. Do not write the third row from a guess. Write the failure when the cut letters are visible.

Try it yourself. Put `--headless=new` on the Firefox options. Which class went wrong?

:::answer
`FirefoxOptions` went wrong. Firefox's headless argument is `-headless`. `--headless=new` is Chrome's new mode. `setBrowserName("firefox")` keeps the name right, but the argument belongs to the other engine. On the Chrome row that same `--headless=new` is right, next to `chrome.setBrowserName("chrome")`.
:::

## Common mistakes

- Writing the result and leaving off the browser name.
- Copying `--headless=new` onto `FirefoxOptions`.
- Calling `setBrowserName("edge")` on Chrome options, while the driver is `ChromeDriver`.
- Writing webkit as a failure without seeing clipped text.
- Still having a flake on one browser and calling it layout on all three names.

## Summary

- **Name.** The browser name is written with every result, or the failure cannot be found again.
- **Chrome.** `ChromeOptions` has `setBrowserName("chrome")` and `--headless=new`.
- **Firefox.** `FirefoxOptions` has `setBrowserName("firefox")` and `-headless`.
- **List.** This matrix is a lesson list: chrome pass, firefox pass, webkit fail.
- **Gap.** The WebKit failure is when the letters of `Login` look cut, not from a guess.

The next chapter is Test Reporting, where the failure line keeps the test name and the message.

## Practice

1. Why is the headless argument different for Chrome and Firefox in `BrowserChoice`?

:::answer
Chrome's new headless is `--headless=new`, on `chrome.addArguments`. Firefox's argument is `-headless`, on `firefox.addArguments`. Do not copy one string onto the other engine. `setBrowserName` keeps the name separate, `chrome` or `firefox`, so the row stays tied to that engine.
:::

2. When do you write webkit fail on the lesson list?

:::answer
When the last letters of `Login` look cut on the button. That is a layout gap, because the user cannot read the whole word. If the text is whole, do not write a failure. Chrome and firefox pass on this list, because the text is whole on those rows. The name has to stay on the row, or the failure is not tied to WebKit.
:::

## Interview Q&A

:::qa
Why do you write the name in a cross-browser check?
---
A bare pass does not say whether it was Firefox or WebKit. If the text is clipped on one engine, the row carries that engine's name, such as `webkit fail`. Without the name you cannot say how to open the bug again. Chrome and Firefox run from different options, and the list keeps each name's result.
:::

:::qa
What is the difference between ChromeOptions and FirefoxOptions?
---
`ChromeOptions` has `setBrowserName("chrome")` and `addArguments("--headless=new")`, then `new ChromeDriver`. `FirefoxOptions` has `setBrowserName("firefox")` and `addArguments("-headless")`, then `new FirefoxDriver`. Chrome's headless argument is not copied onto Firefox. One driver does not run both browsers. The class and `setBrowserName` should name the same engine.
:::

:::qa
What is a layout gap?
---
A layout gap is a difference you can see. On this lesson list the `Login` text is clipped on webkit, so the row fails. The click can still happen and the id can still be right. If the user cannot read the whole word, this is a layout failure, not a locator failure. Do not call a guess a gap. Write the failure when the letters look cut.
:::

:::qa
When do you run three browsers together?
---
When the flow has stopped moving on one browser. Let the case pass on chrome first, then move the same case onto Firefox options. If a flake is still there, it picks up a browser's name and you treat it as layout. This matrix is a lesson list. The WebKit row is there when the clipped text was visible.
:::
