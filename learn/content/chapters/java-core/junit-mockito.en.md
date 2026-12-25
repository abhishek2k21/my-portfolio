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

Manual testing ("run `main` and eyeball the console") breaks the moment a codebase grows. Automated unit tests catch regressions in milliseconds on every commit, and mocks let you test service logic without sending real emails, charging cards, or hitting live databases.

Where you'll see this in a real job: writing JUnit 5 tests in `src/test/java` for business rules, stubbing downstream HTTP/email clients with Mockito, and running `mvn -B test` in CI before merging PRs.

## Definition

**JUnit 5** (`junit-jupiter`) is Java's standard unit-testing framework, and **Mockito** (`mockito-junit-jupiter`) creates fake test doubles (**mocks**).
- **`@Test`** marks a method for JUnit to run.
- **`assertEquals(expected, actual)`** and **`assertThrows(ExceptionClass, lambda)`** verify values and exceptions.
- **`@Mock`** + **`@ExtendWith(MockitoExtension.class)`** inject a mock; **`when(...).thenReturn(...)`** stubs return values, and **`verify(...)`** asserts a method was called.

## How it works

### 1. JUnit Assertions (`assertEquals`, `assertThrows`)

Always pass the **expected** value first in `assertEquals(4, 2 + 2)` so failure messages read `"expected: <4> but was: <5>"`.
- For exceptions, wrap the call in a lambda: `assertThrows(IllegalArgumentException.class, () -> fee(0))`. Calling `fee(0)` outside the lambda throws before `assertThrows` can catch it.

### 2. Mockito (`@Mock`, `when`, `verify`)

- **`@ExtendWith(MockitoExtension.class)`:** Required to initialize `@Mock` fields before each test; without it, `@Mock` stays `null` (`NullPointerException`).
- **Stubbing (`when`):** Use `when(mailer.fee()).thenReturn(40)` for methods that return a value. Unstubbed methods return type defaults (`0`, `false`, `null`), which can look like a business-logic bug if you forget to stub.
- **Verifying (`verify`):** For `void` side-effect methods like `send(String)`, use `verify(mailer).send("Meera")` to confirm it was called with `"Meera"` without sending real mail.

| | JUnit assertion | Mockito mock |
| --- | --- | --- |
| What it is | Verifies a return value or thrown exception | Fake dependency that records calls |
| Syntax | `@Test`, `assertEquals`, `assertThrows` | `@Mock`, `when().thenReturn()`, `verify()` |
| When to use | Testing pure logic and validation rules | Isolating external side effects (email, DB, API) |
| Common pitfall | Swapping expected and actual arguments | Calling `when()` on a `void` method, or missing `MockitoExtension` |

Which one should you pick? Use JUnit assertions for pure business logic and calculations; add Mockito mocks when the class under test depends on external I/O or side-effecting collaborators.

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

- `FeeMathTest` runs 2 `@Test` methods and passes when `2 + 2 == 4` and `fee(0)` throws `IllegalArgumentException`.

### Try it yourself

What does `assertEquals(2 + 2, 4)` flip in the failure message, and why is `when(mailer.send("Meera"))` invalid?

:::answer
Putting `2 + 2` first flips the failure message so the actual value is reported as "expected". Meanwhile, `send` returns `void`, so `when()` cannot stub a return value—use `verify(mailer).send("Meera")` instead.
:::

## Common mistakes

- **Swapping expected and actual in `assertEquals`:** Reverses failure messages.
- **Forgetting `@ExtendWith(MockitoExtension.class)`:** Leaves `@Mock` fields `null` (`NullPointerException`).
- **Calling `fee(0)` outside the `assertThrows` lambda:** Throws before the assertion runs.
- **Using `when()` on `void` methods:** `when()` only stubs non-void methods; use `verify()` for `void` calls.
- **Misreading unstubbed `0`:** Mockito returns type defaults (`0`, `null`, `false`) for unstubbed methods.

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
