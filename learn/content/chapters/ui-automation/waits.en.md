---
title: "Waits"
slug: waits
section: ui-automation
description: "WebDriverWait polls until the fee is visible. Thread.sleep pauses for a fixed gap, so it is the wrong tool."
tags: ["wait", "timeout", "selenium"]
code: none
template: concept
---

## Why it matters

The fee number is not in the DOM in the instant after the click, so a direct `findElement` often throws `NoSuchElementException`. `Thread.sleep` pauses for a fixed gap: when the element arrives early the test sleeps for nothing, and when the element arrives late the test has already read. An interviewer asks why sleep moves the result while the product stays the same. Where you'll see this in a real job, the fee row shows up through `WebDriverWait`, and the timeout message names `By.id("fee")`. A sound wait is the one that moves on as soon as the condition is true.

## Definition

An explicit wait is a pause that checks one condition again and again, and moves on as soon as it is true. That pause is called an explicit wait. `WebDriverWait` is the class. If time runs out and the condition is still false, you get a `TimeoutException`.

The small example is the fee. `new WebDriverWait(driver, Duration.ofSeconds(5))` keeps a five second limit. Inside `until`, `ExpectedConditions.visibilityOfElementLocated(By.id("fee"))` returns when the fee is visible. `Thread.sleep` never looks at that condition.

## How it works

### Sleep is a fixed gap, not a condition

`Thread.sleep(2000)` stops the thread for two seconds. It does not look at the page. If the fee arrives in 200 milliseconds, the test still sleeps the other 1800 milliseconds. The suite grows longer, and the extra time teaches nothing. The other way, if the fee arrives after 2000 milliseconds, `findElement` has already run. The element is missing, and the exception does not say that you were waiting for the fee. It only says the node was not there at that instant. The product can be the same on both runs. One run had a fast network, and the next run did not. The sleep result changes. That is why sleep is the wrong tool for this job. It is a clock, not a condition.

The second problem with sleep is that the number is a guess. Today 2000 is enough, and tomorrow one more animation on the page makes that number too small. If you raise it to 5000, every passing run also loses five seconds. There is no number that stays cheap on a fast day and safe on a slow day. A condition wait removes that difference.

### WebDriverWait polls

`WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(5))` remembers the driver and keeps a five second limit. `Duration` comes from `java.time`. The old constructor that asked for a `long` count of seconds is not the first choice in Selenium 4. `until` takes an `ExpectedCondition`. A Selenium 4 `WebDriverWait` runs the condition again about every 500 milliseconds by default. As soon as the condition is true, `until` returns the element, even if only half a second of the five has passed. You do not lose the fast day's time.

Until the fee is in the DOM, the finder can throw `NotFoundException`. `WebDriverWait` ignores that exception during the poll, so the first miss does not end the wait. The `findElement` after a sleep does not ignore it. It fails at once. That is why the wait keeps looking for a missing element until the limit, and a direct find stops on a one-moment miss.

### Visible, not merely present

`ExpectedConditions.visibilityOfElementLocated(By.id("fee"))` is true when the element is found and shown. Being in the DOM is not enough. `presenceOfElementLocated` becomes true as soon as the node exists, even when it is `hidden`. `getText` on a hidden fee can be empty, or it can be an old number. The user must see the fee, so the condition is visibility. The id is the same `By.id("fee")` from the locator chapter. The wait does not invent a new `By`. It gives the old `By` some time.

If the fee is still not visible at five seconds, `until` throws `TimeoutException`. The message names the condition and names the `By`. In the log you can see that the wait was for the visibility of `fee`, not for some other button. A sleep failure does not write that message. Reading the timeout is cheap, and a sleep `NoSuchElementException` leaves you guessing.

### Do not stretch the timeout

Five seconds is the limit in this lesson, because the fee is one small row. If you make the limit twenty seconds, every fee that is truly missing stops the suite for twenty seconds. A timeout does not mean the product is fine. A timeout means the condition did not become true in that time. If the product removed the fee, the timeout is the right failure. Hiding that failure with sleep hides the bug. A wait is useful when the product promises that the element will arrive. When the promise is broken, the exception should stay.

Call `getText` on the `WebElement` that `until` returned. A second `findElement` right after opens the race again. Read the element the wait gave you.

| | WebDriverWait | Thread.sleep |
| --- | --- | --- |
| What it is | A poll of a condition, then move on | A fixed gap that never looks at the page |
| Syntax | `new WebDriverWait(driver, Duration.ofSeconds(5))` | `Thread.sleep(2000)` |
| When you use it | When the element shows up late | Do not use it in this chapter |
| Speed or memory | If it is true early, the leftover time is not slept | Every run sleeps the whole gap |
| Common pitfall | A limit so long that a missing fee stops the suite | Sometimes early, sometimes late, and the result moves |

For the fee, pick `WebDriverWait`, because it moves on as soon as visibility is true and it writes the `By` name on a timeout. `Thread.sleep` never looks at the page.

## Example

`FeeWait` uses those two lines. `driver` comes from the session in the previous class.

```java
import java.time.Duration;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

public class FeeWait {
    public WebElement fee(WebDriver driver) {
        // poll until the fee is visible, or time out at 5 seconds
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(5));
        return wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("fee")));
    }
}
```

The sleep line does the same job with the wrong tool. Do not leave it in a check.

```java
Thread.sleep(2000);
driver.findElement(By.id("fee")).getText();
```

If the fee stays hidden for five seconds, which exception arrives? Guess first. The line below is a sample.

```output
org.openqa.selenium.TimeoutException: Expected condition failed: waiting for visibility of element located by By.id: fee (tried for 5 second(s) with 500 milliseconds interval)
```

`until` checked visibility every 500 milliseconds. The fee was not shown within five seconds, so `TimeoutException` arrived. The message writes `By.id: fee`, so the log does not say that some unknown element was missing. If the fee had become visible in two seconds, `until` would have returned the `WebElement` at once, and it would not have slept the leftover time. `Thread.sleep(2000)` stops for two seconds in both cases, and on the late run it can throw `NoSuchElementException` without naming the wait.

Try it yourself. The fee is in the DOM but `hidden`. Does `presenceOfElementLocated` become true, or does `visibilityOfElementLocated`?

:::answer
`presenceOfElementLocated` becomes true, because the node exists. `visibilityOfElementLocated` does not, because the element is not shown. The user must see the fee, so `FeeWait` asks for visibility. Reading `getText` early on a hidden node can return the wrong number.
:::

## Common mistakes

- Putting `Thread.sleep` after every click, and raising the number from a guess.
- Getting by with `presenceOfElementLocated` when the fee is `hidden` and the user cannot see it.
- Dropping the element the wait returned and calling `findElement` again at once.
- Stretching the timeout to twenty seconds, so a missing fee stops every run.
- Treating a sleep `NoSuchElementException` as a product bug, without checking that the read was early.

## Summary

- **Sleep.** `Thread.sleep` pauses for a fixed gap and does not look at the page condition.
- **Wait.** `new WebDriverWait(driver, Duration.ofSeconds(5))` polls for up to five seconds.
- **Visible.** `visibilityOfElementLocated(By.id("fee"))` is true when the fee is shown.
- **Timeout.** When time runs out, `TimeoutException` writes that same `By` in the message.
- **Element.** Call the later `getText` on the element `until` returned.

The next chapter is Page Object, where the locators leave the test and move into the page class.

## Practice

1. The fee becomes visible in two seconds and the sleep is `2000`. What is the time difference between the wait and the sleep?

:::answer
`WebDriverWait` returns as soon as the condition is true, so it stops at about two seconds and does not sleep the leftover limit. `Thread.sleep(2000)` always stops for two seconds, even if the fee arrived earlier. On a late run, `findElement` before the sleep can miss. The wait ignores that miss during the poll.
:::

2. Why does the `TimeoutException` line write `By.id: fee`?

:::answer
`until` fails the condition you gave it, `visibilityOfElementLocated(By.id("fee"))`. The message writes that `By` so the log shows that the fee never became visible. A `NoSuchElementException` after `Thread.sleep` does not write the name the way the wait does. You read the timeout and you know which condition ended.
:::

## Interview Q&A

:::qa
Why is Thread.sleep not an explicit wait?
---
`Thread.sleep` pauses for a fixed gap and does not look at the page. If the element arrives early, the test sleeps for nothing. If the element arrives late, `findElement` has already run and `NoSuchElementException` arrives. The product can stay the same, and the result still changes. `WebDriverWait` polls the condition and moves on as soon as it is true.
:::

:::qa
What does the WebDriverWait constructor take in Selenium 4?
---
`new WebDriverWait(driver, Duration.ofSeconds(5))` takes the driver and a `java.time.Duration`. Five seconds is the limit. The default poll is about 500 milliseconds. The old `long` constructor is not the first choice. `until` returns when the condition is true, and after the limit it throws `TimeoutException`.
:::

:::qa
What is the difference between visibilityOfElementLocated and presence?
---
`visibilityOfElementLocated(By.id("fee"))` is true when the element is found and shown. `presenceOfElementLocated` becomes true as soon as the node exists, even if it is hidden. The text of a hidden fee can be empty or old. The user must see the number, so write the visibility condition for the fee.
:::

:::qa
How is TimeoutException different from a sleep failure?
---
The timeout message says the visibility condition on `By.id: fee` stayed false for five seconds, and the poll was 500 milliseconds. A `NoSuchElementException` after sleep only says the node was not there at that instant. The first message tells you which `By` you were waiting on. The second message does not.
:::
