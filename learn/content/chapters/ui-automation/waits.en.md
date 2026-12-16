---
title: "Waits"
slug: waits
section: ui-automation
description: "A wait pauses until a condition is true, or until a timeout. A fixed sleep is wrong on both sides."
tags: ["wait", "timeout", "visible"]
code: java
template: concept
---

## Why it matters

A fixed sleep keeps waiting even after the element is already there, and it still acts too early when the machine is slower. A condition wait pauses until the state is true, or until the timeout is over. An interviewer asks why a sleep makes the suite slow and still leaves a failure behind. Where you'll see this in a real job, the login button is sometimes visible early and sometimes hidden until the timeout. No browser starts in this chapter, and no fixed sleep call runs either.

## Definition

A wait is a pause that holds until a condition becomes true, or until a timeout is over. That is the English term: wait. True, in this lesson, means visible. Timeout means the ticks are finished and the element is still hidden.

A small example is two separate checks. In the first, the element becomes visible at tick 2 and the timeout is 5, so the print is `visible`. In the second, the element stays hidden and the timeout is 3, so the print is `timeout`. Neither check sleeps.

## How it works

### A tick is a count, not a clock

In this lesson a tick is a number the loop increases itself. It is not a wall clock and it is not a pause. The program prints `visible` or `timeout`. No browser starts, and there is no command output. The print is the program's fixed result.

The shape of the loop is direct. Start the result as `timeout`. Walk tick 1 through the timeout. On each tick, ask whether the element is showing. If it is, set the result to `visible` and break the loop. If it is not, take the next tick. If the loop ends and the result is still `timeout`, the element never showed. This is an if, not a magic pause. You supply the state. The program decides from that state.

### Visible at tick 2, timeout 5

In the first check the element becomes visible at tick 2. The timeout is 5. At tick 1 it is still hidden, so the loop moves on. At tick 2 the condition becomes true. The result becomes `visible`, and `break` skips the remaining ticks. Ticks 3, 4, and 5 never run. That is why a condition wait is cheap when the element arrives early. You set the limit at 5, but the work finished at 2. The limit is only a ceiling. It is not spent in full every time.

If the element is already visible at tick 1, the loop stops on the first look. The timeout stays in the source, but it is not spent. This is the opposite of a fixed sleep. A sleep gets no signal that it can finish early. It spends its whole number, even when the button is present on the first look.

### A hidden element, timeout 3

In the second check the element never becomes visible. The flag stays false. The timeout is 3. On ticks 1, 2, and 3 the condition stays false. Break never runs. The loop ends at its limit. The result stays what it was at the start, `timeout`. After three looks the check stops. That is the promise. Without a timeout the loop can spin forever, and the suite never moves on. The timeout is the cap on failure, not the number that means success.

A timeout that is too small fails a real button on a slow machine. A timeout that is too large hides a missing element for a long time. The condition decides success. The timeout only decides how long to keep asking. The two numbers do different jobs. Do not collapse them into one number.

### A fixed sleep is wrong on both sides

A fixed sleep waits for a number, not for a state. A sleep of 5 still spends 5 when the element arrived at tick 2. The suite gets slow, because every check also pays for the useless ticks. The other side is this. The machine needs 6 and the sleep is 5, so the click happens while the element is still hidden. The check fails, even if the button appears a moment later. The sleep neither saved time nor covered a slower machine. It brings both complaints at once.

A condition wait keeps the two apart. When the element is visible early, the wait stops early. On a slower machine it keeps asking until the timeout. The first program in this lesson shows that first complaint, without a sleep. The visible tick is 2, the timeout is 5, and the print is `visible`. The second program shows the other limit. The element is hidden, the timeout is 3, and the print is `timeout`. There is no sleep call in the source. The next chapter is the page object, where the wait will live inside the action. Here you only have the decision.

An explicit wait is one condition on one element. That is this model. An implicit wait is a default on the driver for every find. A default can slow a find that did not need a pause. This lesson uses one condition and one timeout, which is the explicit way.

| | Condition wait | Fixed sleep |
| --- | --- | --- |
| What it is | Until the state is true, or the timeout | Waiting for one fixed number |
| Syntax | A visible check on each tick, then break | The whole number is always spent |
| When to use | The element may arrive late | Do not use it in this lesson |
| Speed or memory | It stops at tick 2 | The full pause, and it still fails on a slower machine |
| Common pitfall | A timeout so small that a real button fails | A full wait even when the element is early |

Pick the condition wait. It stops when the element is visible, and it still stops when the timeout arrives and the element never shows.

## Example

The first program uses tick 2 and timeout 5. Guess the print before you read it.

```java EarlyVisible.java run
public class EarlyVisible {
    public static void main(String[] args) {
        // visible at tick 2, timeout 5, so the wait ends as visible
        int visibleAt = 2;
        int timeout = 5;
        String result = "timeout";
        int tick = 1;
        while (tick <= timeout) {
            if (tick == visibleAt) {
                result = "visible";
                break;
            }
            tick = tick + 1;
        }
        System.out.println(result);
    }
}
```

**Expected output**

```output
visible
```

At tick 1 there is no match with `visibleAt`. At tick 2 there is a match. The result becomes `visible` and break leaves the loop. The code from tick 3 through 5 never runs. The print is `visible`, not `timeout`. No browser started. This is not command output.

The second program keeps the element hidden. The timeout is 3. Guess the print before you read it.

```java StayHidden.java run
public class StayHidden {
    public static void main(String[] args) {
        // the element stays hidden, so timeout 3 ends the wait
        int timeout = 3;
        boolean shown = false;
        String result = "timeout";
        int tick = 1;
        while (tick <= timeout) {
            if (shown) {
                result = "visible";
                break;
            }
            tick = tick + 1;
        }
        System.out.println(result);
    }
}
```

**Expected output**

```output
timeout
```

`shown` stays false, so the if never runs. Ticks 1, 2, and 3 finish. The result stays the starting `timeout`. The limit stopped the check. The lesson does not say the element was missing, because this page only prints visible or timeout. There is no sleep call. No browser starts.

Try it yourself. The visible tick is 6 and the timeout is 5. What does the first program print?

:::answer
`timeout`. Tick 6 comes after timeout 5. The loop stops at tick 5, and it never matches `visibleAt`. A longer sleep does not save this. The condition has to become true inside the timeout.
:::

## Common mistakes

- Using a fixed sleep and thinking a bigger number will also cover a slower machine.
- Spending the whole pause even though the element arrived at tick 2.
- Treating the timeout as the success number. It is only a cap.
- Setting the timeout so small that a real late button fails.
- Calling hidden and missing the same word, then sending the developer to the wrong place.

## Summary

- **Condition.** A wait stops when the state is true, or when the timeout is over.
- **Early visible.** If the element arrives at tick 2 and the timeout is 5, the later ticks never run.
- **Timeout.** If the element stays hidden and the limit is 3, the print is timeout, and the loop does not spin forever.
- **Fixed sleep.** It spends the whole number, and on a slower machine it still fails too early.
- **No browser.** This chapter counts ticks. There is no sleep call and no Chrome.

The next chapter is Page Object. The locator and the action will live in one class, and the test will only call the action.

## Practice

1. The element becomes visible at tick 2 and the timeout is 5. What is the result, and why does tick 4 not run?

:::answer
The result is `visible`. At tick 2 the condition becomes true and break ends the loop. Ticks 3, 4, and 5 never run. Timeout 5 is a ceiling. It runs to the end only when the element does not show before that.
:::

2. The element is hidden on every tick and the timeout is 3. Why is that different from a fixed sleep of 3?

:::answer
The print is `timeout`, because the condition never became true. A fixed sleep of 3 also spends three ticks, but it never asks about the state. If the element shows at tick 1, the condition wait stops and the sleep still spends the whole number.
:::

## Interview Q&A

:::qa
What is the difference between a wait and a fixed sleep?
---
A wait stops when the condition is true, or when the timeout arrives. A fixed sleep spends a number, even if the element is already there. If the machine is slower than that number, the sleep still acts too early and the check fails. A sleep makes the suite slow and wrong at the same time.
:::

:::qa
Why is the timeout not success?
---
The timeout is only the cap on how long the loop keeps asking. Success is when the element is visible. In the first program the timeout is 5 and the result is visible, because the condition became true at tick 2. In the second program the timeout of 3 is the result itself, because the element stayed hidden. The two numbers do different jobs.
:::

:::qa
What is an explicit wait?
---
An explicit wait is one condition on one element, with one timeout. The loop in this lesson is that model. An implicit wait is a default on the driver and can apply to every find, even a find that did not need a pause. In an interview, say that you attach the condition to the element you actually need to see.
:::

:::qa
Why does this chapter not open a browser?
---
The ticks are written in the source, so the result stays the same on every run. Chrome does not start, and no sleep call runs. The print is visible or timeout. This is not command output. A real driver would make the same decision later, but this page does not import that jar.
:::
