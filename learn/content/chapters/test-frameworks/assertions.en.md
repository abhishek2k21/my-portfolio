---
title: "Assertions"
slug: assertions
section: test-frameworks
description: "assertEquals compares expected and actual. assertThrows requires the type IllegalArgumentException when price throws on zero cards."
tags: ["assert", "junit", "expected"]
code: none
template: concept
---

## Why it matters

If you only eyeball `40` in a print statement, a wrong `20` can still slip past because nothing pairs the expected and actual values side by side. Worse, if a test passes even when the wrong exception type is thrown, the wrong error handling travels straight into production. Interviewers routinely ask for the argument order of `assertEquals` and how `assertThrows` works, because on a real team a fee check requires an exact expected value (`40`) and an invalid-input check requires a specific exception type.

## Definition

An assertion is a check that compares an expected outcome against an actual outcome and fails the test immediately if they don't match. `assertEquals` compares two values, while `assertThrows` takes an exception class and a lambda to verify that a call throws the expected exception.

For example, `assertEquals(40, price(2))` verifies the fee calculation, and `assertThrows(IllegalArgumentException.class, () -> price(0))` verifies that zero cards are rejected. They live in separate `@Test` methods, and when one fails, the runner prints both expected and actual values rather than just the word `fail`.

## How it works

### assertEquals keeps expected first

In `assertEquals(40, price(2))`, `40` is the expected value and `price(2)` is the actual value. Keeping expected first matters because JUnit builds its failure message around that order—if you put the actual value first, the error message reads backward and can trick you into thinking the right number was wrong. Since `price` multiplies `cards` by `20`, `price(2)` returns `40` and passes; if it ever returns `20`, the assertion fails immediately and stops executing the rest of that test method, which is why the fee check and the rejection check belong in separate methods.

Unlike printing `fail` from an `if` statement, an assertion automatically formats both the expected value and the actual value in the console output without you writing boilerplate error messages in every test.

### assertThrows catches the type

`assertThrows(IllegalArgumentException.class, () -> price(0))` takes two arguments: the expected exception class, and a lambda wrapping the call under test. The lambda is essential because `assertThrows` needs to invoke the call itself inside a try/catch block—if you called `price(0)` beforehand, the exception would escape the test method before `assertThrows` ever ran.

Here, `price` throws `IllegalArgumentException` when `cards < 1` because ordering zero cards isn't valid, and `"cards"` identifies the bad argument. Using `IllegalArgumentException.class` instead of a broad `RuntimeException.class` ensures a different accidental runtime bug won't pass the test by mistake. If the lambda returns normally (say `0`) without throwing, `assertThrows` fails the test immediately.

### The two checks are separate methods

`twoCardsCostForty` checks only the valid fee calculation, while `zeroCardsIsRejected` checks only the exception type—putting both in one method means the first failure hides the second. The `if` inside `price` is production validation, not test logic; `@Test` marks the two test methods for JUnit, and static imports (`assertEquals` and `assertThrows` from `org.junit.jupiter.api.Assertions`) keep the test lines clean and readable without repeating the class name everywhere.

| | assertEquals | assertThrows |
| --- | --- | --- |
| What it is | A compare of two values | A check of an exception type |
| Syntax | `assertEquals(40, price(2))` | `assertThrows(IllegalArgumentException.class, () -> price(0))` |
| When to use | A number or text is expected | A bad input should throw |
| Speed or memory | One compare | One call inside a lambda |
| Common pitfall | Writing the actual value first | Running the exception outside the lambda |

Choose `assertEquals` for a number, because the message shows expected and actual. Choose `assertThrows` for a throw, because without it the type escapes the test.

The imports `static org.junit.jupiter.api.Assertions.assertEquals` and `assertThrows` exist so the method name is visible on its own. Write the full class name on every line and the fact gets buried. Both static imports come from one class.

## Example

The class is below. `price` holds the rule. Two tests check that rule on two paths.

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class FeeCheck {
    static int price(int cards) {
        if (cards < 1) {
            throw new IllegalArgumentException("cards");
        }
        return cards * 20;
    }

    @Test
    void twoCardsCostForty() {
        assertEquals(40, price(2));
    }

    @Test
    void zeroCardsIsRejected() {
        assertThrows(IllegalArgumentException.class, () -> price(0));
    }
}
```

`price(2)` returns `40`, so the first assert passes. `price(0)` throws `IllegalArgumentException`, so the second assert passes. The lambda `() -> price(0)` keeps the call inside the assertion.

The line below is a lesson sample. Guess what the message says on a fail, if `price(2)` wrongly returns 20.

```output
expected: <40> but was: <20>
```

Expected is 40, because 40 is the first argument of the assert. Actual is 20, because `price(2)` returned 20. The message shows both. This is not a bug report from a company. With the correct `price`, `twoCardsCostForty` passes and this line is never built.

Try it yourself. Call `price(0)` before `assertThrows` and let the exception leave the test method. Why can `assertThrows` not catch it?

:::answer
The call runs before assertThrows, so the exception leaves the test method. The lambda inside assertThrows never runs. The assertion catches the call only when the call is inside it. That is why the shape is () -> price(0), not a bare price(0).
:::

## Common mistakes

- Writing the actual value first and the expected value second in `assertEquals`.
- Running the exception outside the lambda, so `assertThrows` never catches it.
- Writing a very wide type such as `Exception.class`.
- Putting the fee and the reject in one method.
- Reading a fail as only the word `fail` and skipping the expected number.

## Summary

- **assertEquals.** Expected first, then actual. `assertEquals(40, price(2))` checks the fee.
- **Message.** On a fail the line shows both expected and actual, not only one word.
- **assertThrows.** It takes a type and a lambda. `IllegalArgumentException` should arrive for zero cards.
- **Lambda.** `() -> price(0)` keeps the call inside the assertion.
- **Two methods.** The fee number and the exception type are separate `@Test` methods.

The next chapter is Data-Driven Tests. There one method runs three rows, `2,2,4` and `0,5,5` and `3,3,6`.

## Practice

1. `assertEquals(40, price(2))` fails and the actual value is 20. Which number is expected in the message?

:::answer
Expected is 40, because that is the first argument. Actual is 20, which price returned. The message looks like expected: <40> but was: <20>. Reverse the arguments and 20 becomes expected while 40 becomes actual. A reader then treats the wrong number as the right one.
:::

2. Why do you not call `price(0)` outside the lambda?

:::answer
Call it outside and IllegalArgumentException leaves the test method before assertThrows runs. The lambda gives the assertion a chance to run the call itself and catch the type. If nothing is thrown, the assertion fails. Returning 0 in silence is not a pass.
:::

## Interview Q&A

:::qa
What is the order of the two arguments to assertEquals?
---
The first is expected and the second is actual. In assertEquals(40, price(2)), 40 is the fee you require and price(2) is the number the method returns. The failure message shows the two apart. Reverse the order and the message swaps the right value and the wrong value. That is why expected always stays in the first place.
:::

:::qa
Why does assertThrows take a lambda?
---
The assertion has to run the call itself, or it cannot catch the exception. Call price(0) first and the exception leaves the test. () -> price(0) keeps the call inside. The first argument is IllegalArgumentException.class, so the type can match. A very wide type can also pass a bug you did not mean to allow.
:::

:::qa
When does price(0) pass?
---
It passes when price throws IllegalArgumentException. When the type matches, zeroCardsIsRejected passes. If the method returns 0 and throws nothing, the assertion fails. The message cards says the argument is bad. The type check is the fact in this chapter.
:::

:::qa
Why do you not keep both asserts in one method?
---
The first failure stops the method and the second assert never runs. The fee number and the exception type are two facts. twoCardsCostForty looks only at 40. zeroCardsIsRejected looks only at the type. A separate @Test gives a separate name, so the report says which fact broke.
:::
