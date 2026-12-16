---
title: "A Playwright Flow"
slug: playwright-flow
section: ui-automation
description: "Playwright in Java finds an element and checks it, and it waits before the action by default. The jar is not here."
tags: ["playwright", "auto-wait", "locator"]
code: java
template: concept
---

## Why it matters

In Selenium the wait is often a separate line, and if you forget that line the click happens too early. Playwright waits before the action on its own, and it still fails when the expected text is missing. An interviewer asks why auto-wait is the default and why Selenium needs an explicit wait more often. Where you'll see this in a real job, the login button can arrive late, and the click should not happen before it is visible. No browser starts in this chapter, and the Playwright jar is not here.

## Definition

Playwright in Java also finds an element and checks it, and it waits before the action by default. That default is what English calls auto-wait. Selenium needs an explicit wait more often, because its click does not pause that long on its own.

A small example is three lines: `auto-wait`, then `visible`, then `pass`. The second program prints `fail` when the expected text is missing. The real call `page.locator("#login").click()` sits in a text fence. It is not compiled.

## How it works

### The wait is inside the action

Playwright waits for the element to be visible before the click. You do not write a separate sleep. The first program prints three lines for that reason. `auto-wait` is first because the pause happens before the action. `visible` is second because the condition became true. `pass` is third because the actual text `Login` matches the expected `Login`. The order says the wait did not vanish. It hid inside the name of the click.

In Selenium you often write that pause yourself. The loop in the waits chapter was an explicit wait. Forget it and the click lands on a button that is still hidden. In Playwright there is less room to forget, because the wait travels with the action. There is still a timeout. This is not a pause that lasts forever. If the element never shows, the action fails. The second program in this lesson is that failure, told through the text. No browser starts in this chapter. There is no command output. The lines are the program's fixed print.

### The real call is in a fence

The real call joins the locator and the click on one line. `#login` is the string that finds the element. `click` is the action. Auto-wait is hidden inside that click, not in a separate method name. The fence below is the shape. It is not a `.java` file, and this build did not compile it. The Playwright jar is not on the classpath, so no file imports `com.microsoft.playwright`. You run this line on your machine. Not in this build.

```text
page.locator("#login").click();
```

The fence is not command output. If you run it on your machine, what the terminal shows is not this chapter's output. Here the programs print `auto-wait`, `visible`, `pass`, or `fail`. Those words are the lesson model of that one line. The model runs without the jar. The real line runs in your project, with the jar.

### Missing text is not a pass

The second program keeps actual as an empty string and expected as `Login`. `equals` is false, so the print is `fail`. The auto-wait can already have finished, and if the letters are still missing there is no pass. The wait asked for the element. The assert asked for the text. They are different questions. The first program carries both through to pass, because the text is present. The second shows only fail so the missing-text result stays clear. An empty string is this lesson's model. No screen was read.

Do not fold missing text into the timeout completely. Timeout means it did not show for long enough. Missing text means the element was treated as present, but the words are not the ones you asked for. An empty line in place of Login is still a fail. Register would fail too, as it did in the previous chapter. Here expected is `Login` and actual is empty. Write the reason in the report. A bare fail is thin later, but this program keeps the result short so the difference shows.

### Selenium needs the line more often

A Selenium click does not pause as long on its own as a Playwright click. That is why an explicit wait is written more often on Selenium. On Playwright that separate line is less common, because the default sits in the action. Both tools find an element and check it. The difference is where the wait lives, not what the check is for. Say that in an interview. The tool's name does not make the wait disappear. In the report, write that auto-wait happened, then visible, then pass. Writing only click is incomplete when the failure is about timing.

Both tools have a timeout. Playwright's default number belongs to your project. Do not invent it here. This lesson does not count ticks. That was the previous chapter. Here the decision is three words, or one fail. The print is fixed because no clock runs and no browser starts.

| | Playwright auto-wait | Selenium explicit wait |
| --- | --- | --- |
| What it is | The default pause before the action | The condition you write |
| Syntax | `page.locator("#login").click()` | A separate wait, then the click |
| When to use | When the tool is Playwright | When the tool is Selenium |
| Speed or memory | If it is visible early, the action returns early | Forget the wait line and the click is early |
| Common pitfall | Thinking there is no timeout | The wait is gone, then the click is at the wrong time |

On Playwright, pick auto-wait, because the action already waits. On Selenium, write the explicit wait more often yourself. In both, missing text is still a fail.

## Example

The first program prints the wait, visible, and pass. Guess the third line before you read it.

```java AutoWaitPass.java run
public class AutoWaitPass {
    public static void main(String[] args) {
        // the action waits first, then the login text matches
        System.out.println("auto-wait");
        System.out.println("visible");
        String actual = "Login";
        String expected = "Login";
        if (actual.equals(expected)) {
            System.out.println("pass");
        } else {
            System.out.println("fail");
        }
    }
}
```

**Expected output**

```output
auto-wait
visible
pass
```

The first two lines always arrive in this order. The text `Login` matches the expected word, so the third line is `pass`. No browser started. This is not command output. The real click is in the fence above, and it was not compiled here.

The second program keeps the expected text missing. Guess the print before you read it.

```java MissingText.java run
public class MissingText {
    public static void main(String[] args) {
        // the expected text is missing, so the check fails
        String actual = "";
        String expected = "Login";
        if (actual.equals(expected)) {
            System.out.println("pass");
        } else {
            System.out.println("fail");
        }
    }
}
```

**Expected output**

```output
fail
```

Actual is empty. Expected is `Login`. `equals` is false, so the only print is `fail`. Even after a wait, missing letters do not earn a pass. No browser starts. The difference between the programs is whether the text is there.

Try it yourself. Actual is `Login` and expected is `Login`, but you remove the first two lines. What remains, and why should auto-wait not disappear?

:::answer
Only `pass` remains. The result is right, but the report no longer shows that the wait happened first and the element was visible. On a timing failure those two lines say the pause ran. That is why the first program keeps three lines.
:::

## Common mistakes

- Writing a fixed sleep on Playwright too, when the action already waits.
- Thinking auto-wait has no timeout.
- Treating missing text as a pass because the click line was written.
- Importing `com.microsoft.playwright` in a `.java` file in this build. The jar is not here.
- Reporting only `click` and hiding auto-wait when the failure is about timing.

## Summary

- **Auto-wait.** Playwright waits before the action on its own. The first line is that name.
- **Visible and pass.** When the text `Login` matches, `pass` comes after `visible`.
- **Missing text.** When the expected word is absent, the print is `fail`, even if the wait already ran.
- **Selenium.** It needs an explicit wait more often, because the click does not pause that long on its own.
- **Fence.** `page.locator("#login").click()` is the real shape. This build does not compile it.

The next chapter is Framework Shape. There pages, tests, data, and config each do a different job.

## Practice

1. Why does the first program print three lines, not only `pass`?

:::answer
`auto-wait` says the pause happened before the action. `visible` says the condition became true. `pass` says the text `Login` matched. Pass alone hides the timing. The report needs all three when the question is about the wait.
:::

2. Actual is empty and expected is `Login`. What is the result?

:::answer
`fail`. `equals` does not match an empty string to `Login`. Auto-wait does not turn that result into a pass. The wait and the text are different questions. No browser starts. This program prints only fail.
:::

## Interview Q&A

:::qa
What is Playwright auto-wait?
---
Auto-wait is the default pause that runs before the action. The click waits until the element is visible, then it does the work. You do not write a separate sleep. There is still a timeout. If the element never shows, the action fails. In this chapter that shows up as three words: auto-wait, visible, pass.
:::

:::qa
Why does Selenium need an explicit wait more often?
---
A Selenium click does not pause as long on its own as a Playwright click. That is why you often write the condition yourself. Forget that line and the click lands on a hidden button. In Playwright the pause is inside the action, so the separate line is less common. Both tools check the page. The difference is where the wait lives.
:::

:::qa
Why is missing text still a fail after the wait?
---
The wait asks whether the element showed. The assert asks whether the words match what you expected. An empty actual does not match Login, so the print is fail. Auto-wait cannot take the place of pass. The two questions should stay separate in the report.
:::

:::qa
Why does this chapter not compile the real click line?
---
The Playwright jar is not on the classpath, so an import would not compile here. The real shape is in a text fence: page.locator("#login").click(). You run it on your machine, not in this build. No browser starts here. The program only prints auto-wait, visible, pass, or fail. This is not command output.
:::
