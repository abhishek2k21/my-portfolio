---
title: "Assertions"
slug: assertions
section: test-frameworks
description: "An assertion compares expected and actual. A right check says pass. A wrong check says fail: expected 5 got 4, and main keeps going."
tags: ["assert", "junit", "expected"]
code: java
template: concept
---

## Why it matters

`System.out.println(2 + 2)` only shows 4. You decide whether 4 is right or a wrong number slipped past. Tomorrow an eye can skip a 5, because the print has no expected number. An interviewer asks why the message names both numbers and why the exception does not leave `main`. Where you'll see this in a real job: a fee check writes `fail: expected 40 got 0`, so the red line is the bug report.

## Definition

An assertion is a check that compares the value you expected with the value you got. If they differ, the check fails and the message names both numbers. The English term is assertion. In JUnit, `assertEquals` does this. `assertThrows` expects the call to throw. On this page the method returns the word `pass` or `fail`, so `main` does not die in the middle.

Tiny example: expected 4 and actual `2 + 2` say `pass`. Expected 5 and actual 4 say `fail: expected 5 got 4`. Both lines print.

## How it works

### Expected first, actual second

Expected is the number the rule names. Actual is the number the code produced. JUnit's `assertEquals(4, 2 + 2)` puts expected first. Our method also takes expected first, then actual. The reason is that a reader sees the rule first, then what happened. Reverse them and the message `expected 4 got 5` lies, even if the compare itself is right. For these integers, `==` is enough. Letters in text are a different question, and they use `equals`. This page has numbers, so `==` is direct. One check holds one pair. Do not put two unrelated pairs in one call, or the first mismatch hides the second.

### The message names both numbers

A bare `fail` does not say that 5 was required and 4 arrived. The message is the bug report. So the word is `fail: expected 5 got 4`. On a matching pair the word is `pass`, with no numbers, because there is no difference. On a wrong pair the numbers are there so you can see the rule and the result without opening the code. A print does not give that report. `println(2 + 2)` shows 4 and stops. Tomorrow someone treats 4 as fine. An assertion decides in code. It does not leave the decision to an eye.

### Do not throw out of `main`

A real runner catches the failure, writes it down, and runs the next test. If an exception leaves `main`, the second line never prints. So our check returns a word. Even with expected 5, `main` stays alive and the second line shows. That is the runner's job in a small form. Returning the word is one way. `catch` is the other way, when the fact itself is an exception. Both mean the failure is a report, not a crash. A real mistake in the logic still shows. It does not hide. It is written on the line.

### `assertThrows` wants the exception

Some facts say the call must throw. `4 / 0` throws `ArithmeticException`. The check passes when the exception arrives, and it fails when a number comes back. The `catch` stays inside the check. The exception does not reach `main`. The real line is `assertThrows`. It appears in a text fence, not as a Java import, because the jar is not here. A number fact uses `assertEquals`. An exception fact uses `assertThrows`. Do not mix them in one `if`. One fact, one message. Call divide by zero `pass` only when the exception was caught. If a number comes back, that is a miss, not a success.

| | assertEquals | assertThrows | A print you read |
| --- | --- | --- | --- |
| What it is | A compare of expected and actual | The call must throw | You look at a number and decide |
| Syntax | `assertEquals(4, 2 + 2)` | `assertThrows` on a zero divide | `println(2 + 2)` |
| When to use | When the fact is a number | When the fact is that a throw happens | Weak even before you have a runner |
| Speed or memory | On failure both numbers sit on one line | The exception is caught inside | You have to read the whole print |
| Common pitfall | Writing actual first and expected second | Letting the exception leave `main` | Seeing 4 and treating 5 as fine |

Pick `assertEquals` when you have a number, because the message names both values. Pick `assertThrows` when the fact is a throw, because a number compare is the wrong question there. Do not leave the decision to a print.

## Example

The first program expects 4, then 5. Guess the first line and the second line before you read the output.

```java EqualsCheck.java run
public class EqualsCheck {
    static String check(int expected, int actual) {
        if (expected == actual) {
            return "pass";
        }
        return "fail: expected " + expected + " got " + actual;
    }

    public static void main(String[] args) {
        // a wrong check returns fail instead of throwing out of main
        System.out.println(check(4, 2 + 2));
        System.out.println(check(5, 2 + 2));
    }
}
```

**Expected output**

```output
pass
fail: expected 5 got 4
```

The first call has expected 4 and actual 4, so it is `pass`. The second call has expected 5 and actual 4, so the message names both numbers. `main` still finishes after the second line. It does not die in the middle. The real calls are this text.

```text
assertEquals(4, 2 + 2);
assertThrows(ArithmeticException.class, () -> divide(4, 0));
```

The second program divides by zero. Guess whether `main` says `pass` or crashes, before you read the output.

```java ThrowCheck.java run
public class ThrowCheck {
    static int divide(int left, int right) {
        return left / right;
    }

    static String expectThrow() {
        try {
            divide(4, 0);
            return "fail: expected throw got a number";
        } catch (ArithmeticException ex) {
            return "pass";
        }
    }

    public static void main(String[] args) {
        // the exception stays inside the check and main still prints pass
        System.out.println(expectThrow());
    }
}
```

**Expected output**

```output
pass
```

`divide(4, 0)` throws. `catch` holds it inside and returns `pass`. If a number came back, the word would be `fail: expected throw got a number`. The exception does not reach `main`, so the print happens.

Try it yourself. After `check(4, 2 + 2)` comes `check(5, 2 + 2)`. If the second call throws, what shows after the first `pass` line?

:::answer
Nothing, because the exception would stop `main`. This page returns a word, so the second line prints `fail: expected 5 got 4`. A runner also catches the failure and runs the next test. A crash is not the report.
:::

## Common mistakes

- Writing only `fail`, with no expected and no actual.
- Putting actual first and expected second in `assertEquals`.
- Letting an exception leave `main`, so the next check never prints.
- Checking `4 / 0` with the number form of `assertEquals`.
- Looking at `println` and writing pass because 4 is on the screen.

## Summary

- **Compare.** An assertion compares expected and actual.
- **Message.** A wrong pair says `fail: expected 5 got 4`. A right pair says `pass`.
- **main stays up.** The word is returned, so the next check prints too.
- **Throw.** `assertThrows` passes when the exception arrives and is caught inside.
- **Not a print.** A number you read by eye is not a report. The code decides.

The next chapter is Data-Driven Tests. One method there runs three rows, and each row says `pass`.

## Practice

1. What does `check(5, 2 + 2)` return, and why can a later print still happen?

:::answer
It returns `fail: expected 5 got 4`. Actual is 4 and expected is 5. The method does not throw, so `main` can run the next `println`. A bare `fail` is not enough, because without the numbers you cannot see what the rule was.
:::

2. `divide(4, 0)` is called straight from `main`. What prints?

:::answer
Nothing prints, because `ArithmeticException` leaves `main`. The check needs a `catch` inside, which returns `pass` when the throw arrives. That is the job of `assertThrows`. The number form of `assertEquals` is the wrong question for this fact.
:::

## Interview Q&A

:::qa
What does an assertion compare?
---
An assertion compares the expected value with the actual value. In JUnit, `assertEquals` puts expected first. When they match, the result is `pass`. When they differ, the message names both numbers, as in `fail: expected 5 got 4`. A bare `fail` is not the report, because the rule and the result stay hidden.
:::

:::qa
Why does a wrong check not kill `main`?
---
A real runner catches the failure, writes it down, and runs the next test. If an exception leaves `main`, the rest of the lines do not print. On this page the method returns a word. `catch` is used when the fact itself is a throw. Both ways make the failure a report, not a crash.
:::

:::qa
When are `assertEquals` and `assertThrows` different?
---
`assertEquals` is for a fact that is a number, such as `2 + 2` is 4. `assertThrows` is for a fact that the call will throw, such as `4 / 0`. Comparing a zero divide with a number is the wrong question. The exception is caught inside the check and does not reach `main`.
:::

:::qa
Why is a printed line not the assertion's report?
---
`println(2 + 2)` shows 4 and leaves the decision to you. Tomorrow an eye can treat a wrong 4 as fine. An assertion keeps expected in the code and writes a message on the difference. The report holds both the rule and the result. Reading by eye is not the suite's job.
:::
