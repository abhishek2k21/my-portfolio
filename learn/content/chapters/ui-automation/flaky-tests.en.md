---
title: "Flaky Tests"
slug: flaky-tests
section: ui-automation
description: "A flaky test passes and fails with no product change. Thread.sleep moves it. WebDriverWait ties it to a condition."
tags: ["flaky", "sleep", "wait"]
code: none
template: concept
---

## Why it matters

If the same build passes once and fails once, the product did not change, and the check moved. `Thread.sleep(2000)` sometimes ends before the fee and sometimes waits for nothing. An interviewer asks why a green rerun does not prove the product is fine. Where you'll see this in a real job, the failure line is read first, and then `WebDriverWait` replaces the sleep. Write the reason before the rerun, or the same movement comes back the next day.

## Definition

A flaky test is the check that sometimes passes and sometimes fails with no product change. That movement is called flaky. The product stays the same. Whatever moves outside the check is what changes the result.

The small example is the fee. After `Thread.sleep(2000)`, `findElement(By.id("fee"))` sometimes reads `80` and sometimes throws `NoSuchElementException`. Either way the product still shows 80. `WebDriverWait` polls until `visibilityOfElementLocated(By.id("fee"))`, so the result follows the condition, not a guess on the clock.

## How it works

### The product did not change, the result did

The first test of flaky is this: the build is the same, the code is the same, and the result is different. If the product had changed, both runs would show the same new bug, or the check would pass every time after the fix. Here one run fails and the next passes, with no commit. The check trusted something that was not the product. Three such things are common. A fixed sleep is sometimes enough and sometimes not. During an animation the element is visible but still moving, so the click lands on the old spot. On a shared row two checks use one coupon, and the second check asks for the old value and fails. The code in this chapter shows the first cause, sleep, because you can count it on the line.

A green rerun does not prove the product is fine. It showed that on this run the fee arrived inside two seconds. The earlier failure was still true. It said that two seconds were not enough. The rerun does not erase that sentence. Read the failure first for that reason. If you delete the print and run again, the miss at `2` seconds disappears, and the ticket closes. The same sleep comes back the next day.

### Why sleep is the wrong tool

`SleepFee` presses the button `show-fee`, sleeps for two seconds, then asks the text of `By.id("fee")` to be `80`. If the fee arrives in 200 milliseconds, the test still sleeps for two seconds. If the fee arrives after 2000 milliseconds, `findElement` has already run. The exception does not say you were waiting for the fee. It says the node was not there at that instant. On both runs the product was going to show the same `80`. The only difference was time. That is the flake.

Raising the number to `5000` is not the cure. Every passing run loses five seconds, and tomorrow one more animation makes that number too small again. There is no fixed gap that stays cheap on a fast day and safe on a slow day. Sleep is a clock. The fee's visibility is a condition. A clock cannot take the place of a condition.

### WebDriverWait ties the flake to a condition

`WaitFee` does the same click, then builds `new WebDriverWait(driver, Duration.ofSeconds(5))`. `until(ExpectedConditions.visibilityOfElementLocated(By.id("fee")))` returns when the fee is visible. If it shows early, the leftover time is not slept. If it shows late, the poll, about 500 milliseconds, keeps ignoring the miss until the limit. `assertEquals("80", fee.getText())` runs on the element the wait returned. A second `findElement` opens the race again.

If the fee is still not visible at five seconds, `TimeoutException` arrives, and the message writes `By.id: fee`. That failure is not a flake when the product removed the fee. It is the right failure, because the condition never became true. A flake is when the same condition is sometimes met in time and sometimes missed after a sleep. The wait brings both runs onto one rule: be visible, or say timeout.

### Read the line before the rerun

If the first line of the failure is `NoSuchElementException` and the code has `Thread.sleep(2000)`, the cause is the sleep. Deleting that line and looking at green is not a cause. If `WaitFee` still fails once, read the message. A timeout means the fee was absent. A text other than `80` means the product's number changed. Those are different questions. Sleep had mixed them into one exception.

| | Thread.sleep | WebDriverWait |
| --- | --- | --- |
| What it is | A fixed gap that does not look at the page | A poll of visibility |
| Syntax | `Thread.sleep(2000)` | `new WebDriverWait(driver, Duration.ofSeconds(5))` |
| When you use it | Do not use it in this chapter | When the fee shows up late |
| Speed or memory | Every run sleeps the whole gap, and can still miss | If it is true early, the leftover time is not slept |
| Common pitfall | Treating a green rerun as proof of the product | A limit so long that a missing fee stops the suite |

For a fee flake, pick `WebDriverWait`, because the result follows visibility. `Thread.sleep` passes and throws `NoSuchElementException` on the same product.

## Example

`SleepFee` is the test that moves.

```java
import org.junit.jupiter.api.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import static org.junit.jupiter.api.Assertions.assertEquals;

public class SleepFee {
    private WebDriver driver;

    @Test
    void feeShowsUp() throws Exception {
        driver.findElement(By.id("show-fee")).click();
        Thread.sleep(2000);
        assertEquals("80", driver.findElement(By.id("fee")).getText());
    }
}
```

`WaitFee` does the same check with a condition.

```java
import java.time.Duration;
import org.junit.jupiter.api.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import static org.junit.jupiter.api.Assertions.assertEquals;

public class WaitFee {
    private WebDriver driver;

    @Test
    void feeShowsUp() {
        driver.findElement(By.id("show-fee")).click();
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(5));
        WebElement fee = wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("fee")));
        assertEquals("80", fee.getText());
    }
}
```

If the fee arrives after two seconds, what does the sleep give, and what does the wait do? Guess first. Both lines are samples.

```output
org.openqa.selenium.NoSuchElementException: no such element: By.id: fee
WaitFee.feeShowsUp PASSED
```

The first line is `SleepFee`. `Thread.sleep(2000)` ended, the fee was not there yet, and `findElement` did not find the node. The product did not change `80`. The second line is `WaitFee`. `until` polled until visibility, `getText` returned `80`, and the assert stayed quiet. On the next run, if the fee arrives early, `SleepFee` can pass too. That green does not prove the product is fine. The wait keeps one rule at both speeds.

Try it yourself. The fee never becomes visible within five seconds. Is `WaitFee` a flake or a real failure?

:::answer
It is a real failure. `TimeoutException` says the visibility of `By.id: fee` never became true within five seconds. The product did not show the fee, so the result is not moving. A flake is when the same code passes and fails with no product change. Sleep does that. A timeout says the same thing on the next run.
:::

## Common mistakes

- Leaving `Thread.sleep(2000)` after every click, then hiding the flake by raising the number.
- Seeing a green rerun and deleting the old `NoSuchElementException`.
- Dropping the element the wait returned and calling `findElement` again at once.
- Stretching the timeout to twenty seconds, so a missing fee stops every run.
- Treating an animation or a shared row as sleep. Those are different outside causes, not a clock.

## Summary

- **Flaky.** A check that passes and fails with no product change is flaky.
- **Sleep.** `Thread.sleep(2000)` pauses for a fixed gap and does not look at the fee.
- **Miss.** A late fee throws `NoSuchElementException`, with no product change.
- **Wait.** `WebDriverWait` polls until visibility and reads `80` from that element.
- **Rerun.** A green rerun does not make the old failure false. Read the line first.

The next chapter is Cross-Browser, where the browser name is written with the result.

## Practice

1. The fee sometimes arrives before two seconds and sometimes after. Why is `SleepFee` flaky?

:::answer
On both runs the product is going to show the same `80`. `Thread.sleep(2000)` does not look at the page. The early run passes. The late run throws `NoSuchElementException` on `findElement(By.id("fee"))`. The code and the product are the same, and the result is different. That is the flake.
:::

2. Why does a green rerun not prove that `SleepFee` is fine?

:::answer
Green this time says the fee arrived inside two seconds. The earlier failure said two seconds were not enough. Both can be true, because sleep is not a condition. `WaitFee` waits for visibility, so early and late both land on one rule. Read the failure line before the rerun.
:::

## Interview Q&A

:::qa
What is a flaky test?
---
A flaky test is the check that sometimes passes and sometimes fails with no product change. The build stays the same and the result changes. `Thread.sleep(2000)` is one such cause, because the fee sometimes arrives inside the gap and sometimes after it. A green rerun does not prove the product is fine. It only showed that this run had enough time.
:::

:::qa
Which wait do you write instead of Thread.sleep?
---
`new WebDriverWait(driver, Duration.ofSeconds(5))` and `until(ExpectedConditions.visibilityOfElementLocated(By.id("fee")))`. On an early fee the wait does not sleep the leftover time. On a late fee it polls, and it does not throw `NoSuchElementException` at once. `assertEquals("80", fee.getText())` runs on that same element. After the limit, `TimeoutException` writes the `By` name.
:::

:::qa
How is TimeoutException different from a flake?
---
A timeout arrives when the fee is never shown within five seconds. That result stays the same on the next run, when the product removed the fee. A flake is when the sleep check sometimes passes and sometimes misses, with no product change. A timeout is a real failure. Sleep is a moving failure. Do not mix the two in one ticket.
:::

:::qa
Why not rerun before reading the failure?
---
The rerun can go green when the fee arrives early this time. The log keeps only the new pass, and the old `NoSuchElementException` disappears. The ticket closes. The same `Thread.sleep(2000)` comes back the next day. Read the failure line first, replace the sleep with `WebDriverWait`, and then run it.
:::
