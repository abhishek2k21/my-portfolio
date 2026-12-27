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

### Structuring tests with AAA, assertions, and `assertThrows`

Structure every unit test with the **AAA (Arrange–Act–Assert)** pattern: **Arrange** inputs and collaborator stubs, **Act** by calling the single method under test, and **Assert** the returned value or interaction. Separating those three steps makes failures effortless to read months later.

Look closely at the argument order in `assertEquals(4, 2 + 2)`: the **expected** value always goes first, and the **actual** expression goes second. If you flip them and the test fails, JUnit prints a confusing message like `"expected: <5> but was: <4>"`, making you chase the wrong bug.

For exception checks, you must pass an `Executable` lambda: `assertThrows(IllegalArgumentException.class, () -> fee(0))`. Why the lambda? Because `assertThrows`'s second parameter has type `Executable` (a functional interface with `void execute() throws Throwable`). Writing `assertThrows(IllegalArgumentException.class, fee(0))` without `() ->` fails to **compile** with a type mismatch—Java expects an `Executable`, not the `int` (or `void`) result of `fee(0)`.

### Tracing Mockito's `@Mock`, strict stubs, `verify`, and `spy`

Annotating a field with `@Mock Mailer mailer;` is only half the setup—on its own, `@Mock` is just a marker, so `mailer` stays `null` and throws `NullPointerException`. Putting `@ExtendWith(MockitoExtension.class)` on the test class initializes every `@Mock` before each `@Test` **and** turns on **strict stubbing** by default: if you stub a method that the test never calls, Mockito fails with `UnnecessaryStubbingException`, and if you call a stubbed method with different arguments than configured, it fails with `PotentialStubbingProblem` so dead or mismatched stubs never hide bugs.

Once your test doubles are ready, choose the right tool:
- **Stubbing with `when(...).thenReturn(...)`:** For `@Mock` methods that return a value, like `when(mailer.fee()).thenReturn(40)`, you program the answer in advance. Unstubbed methods return smart defaults (`0` for numbers, `false` for `boolean`, empty collections for `List`/`Set`/`Map`, `Optional.empty()` for `Optional`, and `null` for other object types).
- **Verifying with `verify(...)`:** You cannot write `when(mailer.send("Meera"))` because `send` returns `void`. Instead, execute the call in **Act** and run `verify(mailer).send("Meera")` in **Assert**.
- **Partial mocking with `Mockito.spy(...)`:** Whereas a `@Mock` fakes every method, a **`spy`** wraps a real object so real methods execute unless explicitly overridden. When stubbing a spy, prefer **`doReturn(10).when(spy).baseFee()`** over `when(spy.baseFee()).thenReturn(10)`—with `when(spy.baseFee())`, Java calls the *real* `spy.baseFee()` first (which can trigger real side effects or throw an exception) before Mockito intercepts it, whereas `doReturn(...).when(spy)` stubs the method safely without executing real code.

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

Next, `MailTest` follows **Arrange–Act–Assert** with strict stubs (`@ExtendWith(MockitoExtension.class)`), testing both a full `@Mock` and a partial `Mockito.spy` stubbed safely with `doReturn(...).when(...)`.

```java
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.doReturn;
import static org.mockito.Mockito.spy;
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
        // Arrange
        when(mailer.fee()).thenReturn(40);
        // Act
        int charged = mailer.fee();
        mailer.send("Meera");
        // Assert
        assertEquals(40, charged);
        verify(mailer).send("Meera");
    }

    @Test
    void spyOverridesOnlyStubbedMethod() {
        // Arrange: spy wraps a real FeeCalculator; doReturn avoids calling real baseFee()
        FeeCalculator spyCalc = spy(new FeeCalculator());
        doReturn(10).when(spyCalc).baseFee();
        // Act
        int total = spyCalc.totalWithTax(5);
        // Assert: real totalWithTax ran, using stubbed baseFee() = 10
        assertEquals(15, total);
    }
}

interface Mailer {
    int fee();
    void send(String name);
}

class FeeCalculator {
    int baseFee() {
        throw new IllegalStateException("hits live pricing table");
    }

    int totalWithTax(int tax) {
        return baseFee() + tax;
    }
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
Tests run: 4, Failures: 0
```

Running the suite executes all 4 `@Test` methods shown above (2 in `FeeMathTest` and 2 in `MailTest`) with zero failures.

### Try it yourself

What does `assertEquals(2 + 2, 4)` flip in the failure message, and why is `when(mailer.send("Meera"))` invalid?

:::answer
Putting `2 + 2` first flips the failure message so the actual value is reported as "expected". Meanwhile, `send` returns `void`, so `when()` cannot stub a return value—use `verify(mailer).send("Meera")` instead.
:::

## Common mistakes

- Swapping `expected` and `actual` in `assertEquals(expected, actual)`, which flips failure messages backward.
- Leaving `@ExtendWith(MockitoExtension.class)` off the test class, so `@Mock` fields remain `null` and throw `NullPointerException`.
- Passing `fee(0)` directly instead of `() -> fee(0)` to `assertThrows`, which fails to compile because `assertThrows` expects an `Executable` lambda rather than `fee(0)`'s return type.
- Using `when(spy.method()).thenReturn(...)` on a `Mockito.spy`, which executes the real method first instead of safely stubbing with `doReturn(...).when(spy).method()`.
- Assuming an unexpected `0` or `null` from a mock is a logic bug when you simply forgot to add `when(...).thenReturn(...)`.

## Summary

- Structure `@Test` methods using **AAA (Arrange–Act–Assert)**, and keep `expected` first in `assertEquals(expected, actual)`.
- `assertThrows(IllegalArgumentException.class, () -> fee(0))` requires an `Executable` lambda; passing `fee(0)` directly is a compile-time type error.
- `@ExtendWith(MockitoExtension.class)` initializes `@Mock` fields and enforces **strict stubs** (flagging unused stubs with `UnnecessaryStubbingException` and wrong-argument calls to stubbed methods with `PotentialStubbingProblem`).
- `when(...).thenReturn(...)` stubs mock return values, while `verify(mailer).send("Meera")` checks side-effecting calls.
- `Mockito.spy` wraps a real object for partial mocking—use `doReturn(...).when(spy)` so the real method is not invoked during stubbing.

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
Why is a @Mock field null without MockitoExtension, and what are strict stubs?
---
`@Mock` only marks the field; `@ExtendWith(MockitoExtension.class)` instantiates and injects mocks before each test and enables strict stubbing by default, failing with `UnnecessaryStubbingException` if a stubbed call is never used and `PotentialStubbingProblem` if a stubbed method is called with unexpected arguments.
:::

:::qa
How does Mockito.spy differ from @Mock, and why use doReturn().when(spy)?
---
A `@Mock` fakes every method, whereas `Mockito.spy` wraps a real instance so unstubbed methods run real code. Use `doReturn(val).when(spy).method()` because `when(spy.method())` invokes the real method first before Mockito can stub it.
:::

:::qa
What happens if you call an unstubbed method on a Mockito mock?
---
Mockito returns smart defaults: `0` for numbers, `false` for `boolean`, empty collections (`[]`, `{}`) for `List`/`Set`/`Map`, `Optional.empty()` for `Optional`, and `null` for other object types. If a test unexpectedly sees a default value, check whether you forgot a `when(...).thenReturn(...)` stub.
:::

### Say this in the interview:

- "Structure unit tests with AAA (*Arrange, Act, Assert*): JUnit 5 runs `@Test` assertions while Mockito stubs external collaborators (`when(...).thenReturn(...)`) and verifies interactions."
- "`assertThrows(Ex.class, () -> service.call())` requires a lambda (`Executable`) so JUnit invokes and catches the failure—passing `service.call()` directly fails to compile with a type mismatch."
- "With `@ExtendWith(MockitoExtension.class)`, strict stubbing flags unused stubs (`UnnecessaryStubbingException`) and wrong-argument stub calls (`PotentialStubbingProblem`), and on a `Mockito.spy` prefer `doReturn(...).when(spy)...` to avoid triggering the real method during setup."
