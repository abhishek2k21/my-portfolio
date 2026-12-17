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

Read `40` by eye and a wrong `20` can still look fine, because no line keeps expected and actual together. Mark a pass when the exception type is wrong and the wrong error can travel into production. An interviewer asks for the order of the `assertEquals` arguments and for what `assertThrows` catches. Where you'll see this in a real job: a fee check requires the expected value 40 and a blank-input check requires an exception type, and this page does not start these tests.

## Definition

An assertion is a call that compares expected and actual and fails the test when they do not match. The English name is assertion. `assertEquals` takes two numbers. `assertThrows` takes an exception class and a lambda. Tiny example: `assertEquals(40, price(2))` checks the fee, and `assertThrows(IllegalArgumentException.class, () -> price(0))` rejects zero cards. They are two separate `@Test` methods. The failure message shows both expected and actual, not only the word `fail`.

## How it works

### assertEquals keeps expected first

In `assertEquals(40, price(2))`, 40 is expected and `price(2)` is actual. The order is fixed because the failure message names both. With expected in the first place, the message says you required 40 and the code returned something else. Write the actual value first and the message reads backward, and you treat the right number as the wrong one. `price` multiplies cards by 20, so `price(2)` is 40. When they match, the method passes. If `price(2)` returns 20, the assertion fails and the method stops. A later assertion in that same method never runs. That is why the fee check and the reject check are two methods.

The message contains both expected and actual. You do not see only the word `fail` on the console. You see which number was required and which number arrived. That is why an assertion is different from printing a word out of an `if`. An `if` makes you write the word yourself. The assertion library builds the word and the numbers. You do not write them again in every test.

### assertThrows catches the type

`assertThrows(IllegalArgumentException.class, () -> price(0))` takes two things. The first is the class object of the exception. The second is the lambda that runs the code. The lambda exists because the assertion has to run the call itself. Call `price(0)` first and the exception leaves the test before `assertThrows` can catch it. The call inside the lambda runs when the assertion is ready.

`price` throws `IllegalArgumentException` when cards are zero or less, because a fee for zero cards is 0 and 0 is not a real order. The message `"cards"` says which argument is bad. When the type matches, `assertThrows` passes the test. The type is `IllegalArgumentException` rather than `RuntimeException` because many mistakes are a `RuntimeException`. A very wide type can pass a bug you did not mean to allow. If the lambda throws nothing, the assertion fails. Returning 0 in silence is not a pass. The exception message can be checked on its own. The fact in this chapter is the type. A tighter check of the whole message comes later.

### The two checks are separate methods

`twoCardsCostForty` looks only at the fee number. `zeroCardsIsRejected` looks only at the exception type. Put both in one method and the first failure hides the second. `price` keeps the rule in one place, so the test does not copy a second formula. The test calls the production code. The test does not print `pass` from an `if`. `@Test` shows the method to the runner, as in the previous chapter. The new part here is the shape of the assertion.

The `if` inside `price` is the production rule. It does not print the test result. It throws on a bad input and returns a number on a good input. The tests catch those two paths with separate methods.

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
