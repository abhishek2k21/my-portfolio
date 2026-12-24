---
title: "JUnit and Mockito"
slug: junit-mockito
section: java-core
description: "A unit test checks one result and fails when the result is wrong. A mock remembers send without sending mail."
tags: ["junit", "mockito", "test"]
code: none
template: concept
---

## Why it matters

Just because a program ran does not guarantee every result is right. Today `2 + 2` is four, but tomorrow a one-line change could turn it into five, and you might only notice when someone happens to read the screen. A unit test is a method that checks one result automatically and fails whenever the actual value differs from what you expected. Where you'll see this in a real job: code that sends email should not send real messages during a test—a mock replaces the mailer and simply remembers whether `send` was called.

## Definition

A unit test is a small method that verifies one specific result. JUnit marks test methods with `@Test`, and `assertEquals` fails the test when the expected and actual values do not match. Mockito gives you a fake object (a mock), where `when` defines what a method should return and `verify` checks whether a method was called. Both libraries live on the test classpath.

Tiny example: `assertEquals(4, 2 + 2)` passes, and `verify(mailer).send("Meera")` passes if `send` was called with `"Meera"`.

## How it works

### assertEquals wants the expected value first

The `@Test` annotation marks a method so JUnit can discover and run it; without `@Test`, it stays an ordinary method and is skipped. `assertEquals` takes the expected value first and the actual value second, so `assertEquals(4, 2 + 2)` passes when both equal `4`. Putting the expected value first keeps failure messages readable ("expected 4 but was 5"), whereas reversing them flips the message backwards. Unlike visually checking `main` output on a screen—where your eyes can easily miss a wrong line—an assertion fails automatically.

`assertThrows` takes two arguments: the expected exception class and a lambda containing the code to run. `assertThrows(IllegalArgumentException.class, () -> fee(0))` passes only if `fee(0)` throws an `IllegalArgumentException`; if nothing is thrown or a different exception type arrives, the test fails. Inside `fee`, throwing when `amount < 1` is the business rule under test, and the lambda lets `assertThrows` execute `fee(0)` at the right moment instead of throwing before the assertion even starts.

### A mock remembers the call

`@Mock` declares a fake `Mailer`, and `@ExtendWith(MockitoExtension.class)` initializes it before each test runs. Without that extension, `@Mock` stays `null` and the first method call throws a `NullPointerException`; the annotation alone does not create the object without the extension (or a manual `MockitoAnnotations.openMocks` call).

`when(mailer.fee()).thenReturn(40)` stubs a method that returns a value: since `fee()` returns an `int`, `thenReturn(40)` makes `assertEquals(40, mailer.fee())` pass. Because `send` returns `void`, you do not use `when` on it; instead, `verify(mailer).send("Meera")` checks that `send` was actually called with `"Meera"`, failing if it was not called or received a different argument. Unlike a real mailer, the mock sends nothing—it only records invocations.

If you forget to stub `fee()`, Mockito returns the default value `0` for an `int`. Seeing `0` instead of `40` might trick you into thinking the fee rule broke, when really the stub was missing. Also avoid putting `verify` on every getter; save `verify` for the side-effect or behavior that matters, such as `send("Meera")`.

### The pom keeps both jars on test

JUnit and Mockito are added to the test classpath by listing them in `pom.xml` with `test` scope: `junit-jupiter` `5.11.4` provides `@Test` and assertions, while `mockito-junit-jupiter` `5.14.2` provides `@Mock` and `MockitoExtension`. Because both use `<scope>test</scope>`, neither jar is packaged into your final application jar. Without these dependencies, the imports will not compile. (The Maven lifecycle itself was covered in the previous chapter.)

| | JUnit assertion | Mockito mock |
| --- | --- | --- |
| What it is | The test fails when the values differ | A fake remembers the call and does not do the real work |
| Syntax | `@Test`, `assertEquals`, `assertThrows` | `@Mock`, `when`, `thenReturn`, `verify` |
| When you use it | The result is a value, or an exception must happen | The mailer must not really be called |
| Speed or memory | A small call, and a failure status. No real mail | The real `send` does not happen, and that is the outside work |
| Common pitfall | Reversing expected and actual | Putting `when` on void `send`, or reading the default `0` because the stub was missing |

Which one should you pick? When the result is a number or an exception must happen, pick a JUnit assertion, because the failure does not depend on your eye. When the mailer must not really be called, pick Mockito, because `verify` reads the record and the mail does not go out.

## Example

`FeeMathTest` verifies both a calculation with `assertEquals` and an exception with `assertThrows`. Note that the expected `4` comes first, and `fee(0)` throws `IllegalArgumentException`.

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.junit.jupiter.api.Test;

class FeeMathTest {
    @Test
    void twoPlusTwoIsFour() {
        // expected value comes first, then the actual sum
        assertEquals(4, 2 + 2);
    }

    @Test
    void zeroIsRejected() {
        // assertThrows passes only when fee throws that type
        assertThrows(IllegalArgumentException.class, () -> fee(0));
    }

    static int fee(int amount) {
        if (amount < 1) {
            throw new IllegalArgumentException("fee");
        }
        return amount;
    }
}
```

`MailTest` stubs `fee()` to return `40` and verifies that `send("Meera")` was called, using `MockitoExtension` so `@Mock` is initialized before the test runs.

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class MailTest {
    @Mock
    Mailer mailer;

    @Test
    void sendRecordsTheName() {
        // the mock returns 40, and verify checks send was called with Meera
        when(mailer.fee()).thenReturn(40);
        assertEquals(40, mailer.fee());
        mailer.send("Meera");
        verify(mailer).send("Meera");
    }
}

interface Mailer {
    int fee();
    void send(String name);
}
```

Both dependencies belong in `<scope>test</scope>` in `pom.xml`, with `mockito-junit-jupiter` providing `MockitoExtension`, `when`, and `verify`.

```xml
<dependency>
  <groupId>org.junit.jupiter</groupId>
  <artifactId>junit-jupiter</artifactId>
  <version>5.11.4</version>
  <scope>test</scope>
</dependency>
<dependency>
  <groupId>org.mockito</groupId>
  <artifactId>mockito-junit-jupiter</artifactId>
  <version>5.14.2</version>
  <scope>test</scope>
</dependency>
```

A passing Surefire run looks like:

```output
Tests run: 2, Failures: 0
```

That summary reflects `FeeMathTest`'s two `@Test` methods passing (`MailTest` is a separate class with its own run count). The run fails if `2 + 2` is not `4`, `fee(0)` fails to throw, or `send` is not called with `"Meera"`.

Try it yourself: what does `assertEquals(2 + 2, 4)` flip in the failure message, and why is `when(mailer.send("Meera"))` the wrong tool?

:::answer
Because `assertEquals` expects the expected value first, writing `assertEquals(2 + 2, 4)` puts the actual expression in the expected slot and reverses the failure message. Meanwhile, `send` returns `void`, so `when` cannot stub a return value on it; use `verify(mailer).send("Meera")` to check the call, and reserve `when` for methods like `fee()` that return a value.
:::

## Common mistakes

- Swapping expected and actual arguments in `assertEquals`, producing backwards failure messages.
- Forgetting `@Test` on a test method so JUnit skips it completely.
- Calling `fee(0)` outside the `assertThrows` lambda, causing the exception to abort the test before the assertion runs.
- Using `@Mock` without `@ExtendWith(MockitoExtension.class)`, leaving the mock field `null`.
- Trying to stub `void` methods like `send` with `when`, or mistaking an unstubbed `int` method's default `0` return value for a real business-rule failure.

## Summary

- **Assertions.** `@Test` marks a test method, and `assertEquals(4, 2 + 2)` passes when the expected and actual values match.
- **Exceptions.** `assertThrows` passes only when the lambda throws the expected `IllegalArgumentException`.
- **Mocks.** `@Mock` with `MockitoExtension` creates a fake `Mailer`, and `when(mailer.fee()).thenReturn(40)` stubs its return value.
- **Verification.** `verify(mailer).send("Meera")` confirms `send` was invoked with `"Meera"` without sending real mail.
- **Test scope.** `junit-jupiter` `5.11.4` and `mockito-junit-jupiter` `5.14.2` stay on `<scope>test</scope>`, out of the application jar.

The next chapter is Profiling, where `jcmd` and `asprof` show the stack and a flame graph of a running process.

## Practice

1. Why does `assertEquals(4, 2 + 2)` pass, and why is the expected value passed first?

:::answer
`2 + 2` evaluates to `4`, matching the expected `4`. Passing the expected value first ensures failure messages read naturally ("expected 4 but was ..."); reversing the arguments flips that message. Remember to annotate the method with `@Test` so JUnit discovers and runs it.
:::

2. Why does `MailTest` not send real email, and what does `fee()` return if you forget to stub it?

:::answer
`mailer` is a Mockito mock, so `send("Meera")` only records the call instead of sending a real email, and `verify` checks that invocation. `when(mailer.fee()).thenReturn(40)` stubs `fee()` to return `40`; without that stub, Mockito returns the default `0` for `int`, which should not be mistaken for a broken fee rule. Without `MockitoExtension`, `mailer` remains `null`.
:::

## Interview Q&A

:::qa
How do assertEquals and assertThrows differ in what they verify?
---
`assertEquals` checks that an actual value matches an expected value (`assertEquals(4, 2 + 2)`), with the expected value first so failure messages stay clear. `assertThrows` checks that executing a lambda throws a specific exception type—such as `fee(0)` throwing `IllegalArgumentException`—and fails if no exception or a different exception type is thrown.
:::

:::qa
Why is a @Mock field null without MockitoExtension?
---
`@Mock` only marks the field; it does not instantiate it. `@ExtendWith(MockitoExtension.class)` initializes `@Mock` fields before each test runs (much like calling `MockitoAnnotations.openMocks` manually). Without the extension, calling a method on the mock throws `NullPointerException`.
:::

:::qa
When do you use when() versus verify() in Mockito?
---
Use `when(...).thenReturn(...)` on methods that return a value, such as `when(mailer.fee()).thenReturn(40)` where `fee()` returns `int`. Because `send()` returns `void`, `when` does not apply; instead, use `verify(mailer).send("Meera")` to assert that the side-effect method was called with the expected argument without sending real mail.
:::

:::qa
Why does an unstubbed int method return 0, and how should you avoid misreading it?
---
By default, Mockito returns type defaults for unstubbed methods (`0` for `int`, `false` for `boolean`, `null` for objects). If `assertEquals(40, mailer.fee())` fails with `0`, it usually means the `when(mailer.fee()).thenReturn(40)` stub is missing rather than a bug in the fee logic. Reserve `verify` for important side effects like `send("Meera")` rather than every getter.
:::
