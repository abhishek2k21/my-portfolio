---
title: "Mockito"
slug: mockito
section: test-frameworks
description: "MockitoExtension builds a @Mock Mailer. when(mailer.fee()).thenReturn(40) is the stub. verify(mailer).send(\"Meera\") checks the call."
tags: ["mockito", "mock", "verify"]
code: none
template: concept
---

## Why it matters

If your tests hit a real mail server, every run can send actual emails and depend on network flakiness; leave `Mailer` uninitialized instead, and the test crashes immediately with a `NullPointerException` on `fee()`. Interviewers ask how `when` and `verify` differ because on a real team, a mail test stubs the fee (`40`) with `when` and asserts the outgoing call (`send("Meera")`) with `verify`.

## Definition

Mockito is a mocking library that creates fake implementations of interfaces and records every call made to them. `@ExtendWith(MockitoExtension.class)` initializes `@Mock` fields before each test, `when(mailer.fee()).thenReturn(40)` stubs a return value, and `verify(mailer).send("Meera")` asserts that `send` was actually invoked with `"Meera"`.

This setup pairs `mockito-junit-jupiter` `5.14.2` with `junit-jupiter` `5.11.4` (which still provides `@Test`, since Mockito's extension isn't a test runner by itself).

## How it works

### The extension does not leave the mock null

Writing `@Mock` by itself does nothing—something has to tell Mockito to scan those annotations before each test runs. Placing `@ExtendWith(MockitoExtension.class)` at the class level creates a fresh mock for `mailer` before every test so it never stays `null`. Without that extension, `mailer.fee()` throws a `NullPointerException` before you even reach your assertions.

Here `Mailer` is an interface with `fee()` returning an `int` and `send(String)` returning `void`. Mockito generates a lightweight in-memory mock that remembers calls without ever starting an SMTP server.

### when stores an answer, verify reads a call

`when(mailer.fee()).thenReturn(40)` defines a **stub**: whenever the code calls `mailer.fee()`, the mock returns `40`. Without a stub, `fee()` returns Java's default `0` for `int`, which is still a valid integer and can silently hide missing setup. `thenReturn(40)` applies only to `fee()`—`send` returns `void`, so instead of stubbing it, we check it with `verify`.

`verify(mailer).send("Meera")` asserts that `send` was called once with the exact argument `"Meera"`. If `send` was never called, was called with `"Asha"`, or was called twice when once was expected, `verify` fails. Always follow the order **stub -> call -> verify**: `assertEquals(40, mailer.fee())` checks the returned value, while `verify` checks the side effect, and keeping them separate ensures a passing return value never hides a missing `send` call.

### The pom joins two libraries

`org.mockito:mockito-junit-jupiter:5.14.2` brings in Mockito core and `MockitoExtension`, while `junit-jupiter` `5.11.4` provides `@Test` and assertions—both belong in `test` scope. Static imports from `org.mockito.Mockito` (`when` and `verify`) keep the test body clean and readable, and `@InjectMocks` can wire those mocks straight into the class under test when you have one.

| | when / thenReturn | verify |
| --- | --- | --- |
| What it is | The answer to a call | Whether the call happened |
| Syntax | `when(mailer.fee()).thenReturn(40)` | `verify(mailer).send("Meera")` |
| When to use | The method returns something | You need to see a side effect |
| Speed or memory | One stub, no network | Reading recorded calls |
| Common pitfall | Forgetting the stub and treating 0 as 40 | Treating the argument `"Asha"` as Meera |

Keep both when the test reads the fee and also sends. A stub alone does not tell you that `send` happened. Verify alone does not tell you the fee number.

`verify` does not run the call again. It reads a call that was already recorded. That is why `send("Meera")` is written before verify. Reverse the order and the record is empty, so verify fails, even if you send on the next line. The mock keeps the method name and the argument of every call. The two fee calls, one inside `when` and one inside `assertEquals`, are both recorded. The call inside `when` exists to attach the stub. The assert call checks the answer. `verify` here is not looking at `fee`. It looks only at `send`. You write `verify(mailer).fee()` when the fact is that fee was called. In this test the fact about fee is the number 40, not the call count.

Writing `@Mock` without the extension turns the annotation into decoration. The field stays null. The first line falls on `fee()`. That is why `@ExtendWith` comes first on the class, and the field comes after.

## Example

The test is below. The interface is in the same file so the copy stays in one place.

```java
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class MailCheck {
    @Mock
    Mailer mailer;

    @Test
    void feeAndSend() {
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

`when` gives fee the value 40. `assertEquals` requires that same 40. `send("Meera")` is the call. `verify` looks for that call with Meera.

```xml
<dependency>
  <groupId>org.mockito</groupId>
  <artifactId>mockito-junit-jupiter</artifactId>
  <version>5.14.2</version>
  <scope>test</scope>
</dependency>
```

The lines below are a lesson sample. Guess what verify requires.

```output
feeAndSend: pass
verify send Meera: pass
```

Both pass in this lesson sample. The fee 40 came from the stub. Send happened with Meera. This is not a mail log from a company. `send("Asha")` would fail verify.

Try it yourself. Remove the `when` line and leave `assertEquals(40, mailer.fee())`. What does `fee()` return?

:::answer
The default for int is 0, so fee() returns 0. assertEquals requires 40, so it fails. verify can still look for send("Meera"), because send did not need a stub. The stub and verify are separate. Without the extension, mailer stays null.
:::

## Common mistakes

- Forgetting `@ExtendWith(MockitoExtension.class)`, so `@Mock` stays null.
- Skipping `when` and treating 0 as the fee 40.
- Treating `verify(mailer).send("Meera")` as a pass for `"Asha"`.
- Keeping only the stub and never checking whether `send` happened.
- Leaving the version of `mockito-junit-jupiter` `5.14.2` empty.

## Summary

- **Extension.** `MockitoExtension` does not leave `@Mock Mailer` null.
- **Stub.** `when(mailer.fee()).thenReturn(40)` stores 40 as the answer from fee.
- **Assert.** `assertEquals(40, mailer.fee())` checks that stub.
- **Verify.** `verify(mailer).send("Meera")` requires the call with that argument.
- **Library.** `mockito-junit-jupiter` `5.14.2` brings the extension. `@Test` comes from JUnit.

The next course is Performance Testing. Load, stress, soak, and spike start there.

## Practice

1. What do `when(mailer.fee()).thenReturn(40)` and `verify(mailer).send("Meera")` each look at?

:::answer
when stores 40 as the answer from fee. assertEquals checks that number. verify checks that send happened with Meera. Without when, the int default is 0. Without send, verify fails. The two lines are different questions, one stub and one recorded call.
:::

2. What happens on the first call if you remove `@ExtendWith`?

:::answer
The @Mock field stays null, because no extension fills it from Mockito. mailer.fee() falls on NullPointerException. That is not a stub failure. Put MockitoExtension on the class, and then when and verify run. A new mock is built before each test.
:::

## Interview Q&A

:::qa
How does a Mockito test build Mailer?
---
The class carries @ExtendWith(MockitoExtension.class). The field is @Mock Mailer mailer. The extension builds the mock before each test, so mailer does not stay null. Mailer is an interface, not a real mail server. when(mailer.fee()).thenReturn(40) stores the answer. The library is mockito-junit-jupiter 5.14.2.
:::

:::qa
What is the difference between when and verify?
---
when is the stub. fee() returns 40, which you wrote in thenReturn. verify reads a recorded call. verify(mailer).send("Meera") passes when send happened once with Meera. The fee can be right while send never happens, so the assert can pass and verify can fail. Keep them on separate lines.
:::

:::qa
What does fee() return when there is no when?
---
The default for int is 0. The mock returns 0 when you do not write a stub. assertEquals(40, mailer.fee()) fails then. Do not treat 0 as 40. thenReturn applies to the method inside when. There is no separate stub for send here, because send returns nothing. verify watches that call.
:::

:::qa
Why does verify fail on Asha when the test requires send to Meera?
---
verify matches the argument. send("Asha") is not send("Meera"). The call should use the name the test required. The default verify requires one call. Sending twice can also differ from the default. In this test, send happens once and the name is Meera. Do not write a pass for the wrong name.
:::
