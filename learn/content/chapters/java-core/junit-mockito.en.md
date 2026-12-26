---
title: "JUnit and Mockito"
slug: junit-mockito
section: java-core
description: "JUnit verifies return values and exceptions with @Test assertions; Mockito stubs dependencies and verifies calls without real side effects."
tags: ["junit", "mockito", "test"]
code: none
template: concept
---

## Why it matters

When you are learning Java, "testing" usually means running `main`, staring at `System.out.println`, and hoping nothing broke. That falls apart the moment your project grows beyond a few classes—you cannot manually click through 50 edge cases after every small edit. Even worse, if the method you want to test sends an email, charges a card, or calls an external API, you definitely don't want that running every time your test suite executes.

JUnit lets you automate fast pass/fail checks on every commit, and Mockito lets you swap out slow or side-effecting dependencies for controllable fakes.

## Definition

**JUnit 5** (`junit-jupiter`) is Java's standard unit-testing framework, and **Mockito** (`mockito-junit-jupiter`) is a mocking library that creates fake test doubles (**mocks**).

You mark test methods with **`@Test`**, check return values with **`assertEquals(expected, actual)`**, and check exceptions with **`assertThrows(ExceptionClass, lambda)`**. When a class depends on an external collaborator like a `Mailer`, **`@Mock`** plus **`@ExtendWith(MockitoExtension.class)`** injects a fake object where **`when(...).thenReturn(...)`** controls what methods return and **`verify(...)`** checks which methods were called.

## How it works

### Writing JUnit assertions without flipping messages or breaking `assertThrows`

Look closely at the argument order in `assertEquals(4, 2 + 2)`: the **expected** value always goes first, and the **actual** expression goes second. If you flip them and the test fails, JUnit prints a confusing message like `"expected: <5> but was: <4>"`, making you chase the wrong bug.

For exception checks, you must wrap the failing call inside a lambda: `assertThrows(IllegalArgumentException.class, () -> fee(0))`. Why the lambda? Because if you wrote `assertThrows(IllegalArgumentException.class, fee(0))` without `() ->`, Java would evaluate `fee(0)` *before* `assertThrows` even starts, crashing the test instead of catching and verifying the exception.

### Tracing Mockito's `@Mock`, `when`, and `verify`

Annotating a field with `@Mock Mailer mailer;` is only half the setup—on its own, `@Mock` is just a marker, so `mailer` stays `null` and throws `NullPointerException`. Putting `@ExtendWith(MockitoExtension.class)` on the test class tells JUnit to let Mockito instantiate and inject every `@Mock` field before each `@Test` runs.

Once the mock is alive, you have two main tools:
- **Stubbing with `when(...).thenReturn(...)`:** For methods that return a value, like `when(mailer.fee()).thenReturn(40)`, you program the mock's answer in advance. If you forget to stub a method, Mockito doesn't crash—it silently returns the type's default (`0`, `false`, or `null`), which is why an unexpected `0` in a test almost always means a missing `when(...)`.
- **Verifying with `verify(...)`:** You cannot write `when(mailer.send("Meera"))` because `send` returns `void`—there is no return value to stub. Instead, let your code call `mailer.send("Meera")` and then assert `verify(mailer).send("Meera")` to prove the call happened with `"Meera"` without sending a single real email.

| | JUnit assertion | Mockito mock |
| --- | --- | --- |
| What it is | Verifies a return value or thrown exception | Fake dependency that records calls |
| Syntax | `@Test`, `assertEquals`, `assertThrows` | `@Mock`, `when().thenReturn()`, `verify()` |
| When to use | Testing pure logic and validation rules | Isolating external side effects (email, DB, API) |
| Common pitfall | Swapping expected and actual arguments | Calling `when()` on a `void` method, or missing `MockitoExtension` |

Use plain JUnit assertions whenever you are testing pure calculations or validation rules; bring in Mockito mocks only when the code under test talks to external collaborators you want to isolate.

## Example

First, `FeeMathTest` verifies a calculation with `assertEquals` and an error rule with `assertThrows`.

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

Next, `MailTest` stubs `mailer.fee()` to return `40` and verifies `send("Meera")` was invoked without sending real email.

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

Add both dependencies to `pom.xml` in `<scope>test</scope>`:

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

**Expected output**

```output
Tests run: 2, Failures: 0
```

`FeeMathTest` runs 2 `@Test` methods and passes when `2 + 2 == 4` and `fee(0)` throws `IllegalArgumentException`.

### Try it yourself

What does `assertEquals(2 + 2, 4)` flip in the failure message, and why is `when(mailer.send("Meera"))` invalid?

:::answer
Putting `2 + 2` first flips the failure message so the actual value is reported as "expected". Meanwhile, `send` returns `void`, so `when()` cannot stub a return value—use `verify(mailer).send("Meera")` instead.
:::

## Common mistakes

- Swapping `expected` and `actual` in `assertEquals(expected, actual)`, which flips failure messages backward.
- Leaving `@ExtendWith(MockitoExtension.class)` off the test class, so `@Mock` fields remain `null` and throw `NullPointerException`.
- Calling `fee(0)` directly instead of wrapping it in a lambda `() -> fee(0)` inside `assertThrows`.
- Trying to stub a `void` method with `when(...)` instead of checking it with `verify(...)`.
- Assuming an unexpected `0` or `null` from a mock is a logic bug when you simply forgot to add `when(...).thenReturn(...)`.

## Summary

- `@Test` marks JUnit 5 test methods; `assertEquals(expected, actual)` checks values with expected first.
- `assertThrows(IllegalArgumentException.class, () -> fee(0))` verifies that a lambda throws the expected exception.
- `@ExtendWith(MockitoExtension.class)` initializes `@Mock` fields before each test.
- `when(mailer.fee()).thenReturn(40)` stubs return values, while `verify(mailer).send("Meera")` checks `void` side effects.
- Both `junit-jupiter` (`5.11.4`) and `mockito-junit-jupiter` (`5.14.2`) belong in `<scope>test</scope>`.

Next, `Profiling` covers `jps`, `jcmd`, JFR, and `asprof` flame graphs for diagnosing CPU and memory bottlenecks.

## Practice

1. Why does `assertEquals(4, 2 + 2)` pass, and why does `4` come first?

:::answer
`2 + 2` equals `4`. Passing the expected value (`4`) first keeps failure messages accurate (`expected: <4> but was: <...>`).
:::

2. Why doesn't `MailTest` send real email, and what does `mailer.fee()` return if you forget `when(...)`?

:::answer
`mailer` is a Mockito `@Mock`, so `send("Meera")` only records the invocation for `verify()`. Without `when(mailer.fee()).thenReturn(40)`, Mockito returns the default `0` for `int`.
:::

## Interview Q&A

:::qa
How do assertEquals and assertThrows differ?
---
`assertEquals(expected, actual)` verifies a returned value matches expectations, while `assertThrows(ExceptionClass, () -> ...)` executes a lambda and fails unless the expected exception type is thrown.
:::

:::qa
Why is a @Mock field null without MockitoExtension?
---
`@Mock` only marks the field. `@ExtendWith(MockitoExtension.class)` (or `MockitoAnnotations.openMocks`) instantiates and injects the mock before each test runs.
:::

:::qa
When do you use when() vs verify() in Mockito?
---
Use `when(...).thenReturn(...)` to stub return values on non-void methods (`fee()`), and `verify(...)` to assert that a `void` or side-effecting method (`send("Meera")`) was actually invoked with the expected arguments.
:::

:::qa
What happens if you call an unstubbed method on a Mockito mock?
---
Mockito returns the type's default value (`0` for `int`, `false` for `boolean`, `null` for objects). If a test unexpectedly sees `0`, check whether you forgot a `when(...).thenReturn(...)` stub.
:::
