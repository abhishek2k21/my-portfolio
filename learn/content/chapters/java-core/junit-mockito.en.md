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

A program that ran is not a promise that every result is right. Today `2 + 2` is four. Tomorrow one line can change and the same sum can be five, and you notice only when someone reads the screen. A unit test is a method that checks one result and says fail when the values differ. Where you'll see this in a real job: code that sends mail does not send real mail during the test, because the mock only remembers whether `send` happened.

## Definition

A unit test is a small method that checks one result. The English name is unit test. JUnit marks the method with `@Test` and `assertEquals` fails when the expected value and the actual value differ. Mockito gives you a fake mailer. `when` sets a return, and `verify` looks at a call. Both tools live on the test classpath. Tiny example: `assertEquals(4, 2 + 2)` passes, and `verify(mailer).send("Meera")` passes when `send` happened with that name.

## How it works

### assertEquals wants the expected value first

The `@Test` annotation marks the method, so JUnit can find it and run it. Without that mark the method stays an ordinary method and does not enter the test run. `assertEquals` takes the expected value first and the actual value second. `assertEquals(4, 2 + 2)` passes when both are `4`. The expected value comes first because the failure message says what you wanted and what you got. The reversed order makes you read that message backwards. Reading `main` with your eyes is a check while you are looking at the screen. An eye can skip a wrong line. The assertion fails on its own.

`assertThrows` takes two things: the exception class, and the code that should run. `assertThrows(IllegalArgumentException.class, () -> fee(0))` passes when `fee(0)` throws that type. If no exception arrives, the test fails. If a different type arrives, it fails too. `fee` throws `IllegalArgumentException` with the message `fee` when the amount is below `1`. That `if` is not a test counter. It is the rule the test checks. The lambda exists because the assertion must run the code when it is ready, not before. If you call `fee(0)` first, the exception never reaches the test.

### A mock remembers the call

`@Mock` creates a fake `Mailer`. `@ExtendWith(MockitoExtension.class)` fills that field before the test. Without the extension, `@Mock` stays null and the first call falls on `NullPointerException`. The annotation alone does not fill the field. The extension does the work that `MockitoAnnotations.openMocks` does by hand.

`when(mailer.fee()).thenReturn(40)` sets the return of the method that gives a value. `fee` returns an `int`, so `thenReturn(40)` is legal. `assertEquals(40, mailer.fee())` checks the stub. `send` returns nothing. `when` does not set a return for that void call. `verify(mailer).send("Meera")` checks that `send` happened with that argument. A different argument fails the verify. A real mailer would send the message. The mock sends nothing. It records the invocation.

Forget the stub and `fee` returns the default `0`, because an unstubbed `int` is zero. The test can then see `0` instead of `40`, and you may think the fee rule broke. The rule did not break. The stub was missing. Do not put `verify` on every getter. Put it on the call that is the behavior, here `send("Meera")`.

### The pom keeps both jars on test

JUnit and Mockito reach the classpath when the build file lists them in test scope. `junit-jupiter` `5.11.4` provides the assertions and `@Test`. `mockito-junit-jupiter` `5.14.2` provides `@Mock` and `MockitoExtension`. Both scopes are `test`, so the application jar does not pack them. Without these coordinates the imports do not compile. This page does not teach the Maven lifecycle again. That was the previous chapter. The snippet here only says which dependency these two classes need.

| | JUnit assertion | Mockito mock |
| --- | --- | --- |
| What it is | The test fails when the values differ | A fake remembers the call and does not do the real work |
| Syntax | `@Test`, `assertEquals`, `assertThrows` | `@Mock`, `when`, `thenReturn`, `verify` |
| When you use it | The result is a value, or an exception must happen | The mailer must not really be called |
| Speed or memory | A small call, and a failure status. No real mail | The real `send` does not happen, and that is the outside work |
| Common pitfall | Reversing expected and actual | Putting `when` on void `send`, or reading the default `0` because the stub was missing |

Which one should you pick? When the result is a number or an exception must happen, pick a JUnit assertion, because the failure does not depend on your eye. When the mailer must not really be called, pick Mockito, because `verify` reads the record and the mail does not go out.

## Example

`FeeMathTest` checks both the sum and the exception. The expected `4` comes first. `fee(0)` throws `IllegalArgumentException`.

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

`MailTest` stubs `40` and verifies `send("Meera")`. The extension keeps `@Mock` from staying null.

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

Both dependencies are on the test scope. `mockito-junit-jupiter` brings the extension, `when`, and `verify`.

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

The line below is a sample.

```output
Tests run: 2, Failures: 0
```

This is a passing Surefire summary. The two methods of `FeeMathTest` sit in that count when both assertions pass. `MailTest` is a separate class and keeps its own count. A failure arrives when the sum is not `4`, when `fee(0)` does not throw, or when `send` did not happen with `"Meera"`.

Try it yourself. What does `assertEquals(2 + 2, 4)` reverse in the failure message, and why is `when(mailer.send("Meera"))` the wrong tool?

:::answer
The expected value belongs first. `assertEquals(2 + 2, 4)` puts the actual value where the expected value belongs, so the failure message flips. `send` is void. `when` does not set its return. `verify(mailer).send("Meera")` checks that call. The stub belongs on `fee`, because `fee` returns an `int`.
:::

## Common mistakes

- Writing expected and actual in reverse, then reading a backwards failure message.
- Forgetting `@Test`, so the method never enters the test run.
- Calling `fee(0)` before `assertThrows`, so the exception never reaches the test.
- Leaving `@Mock` without `MockitoExtension`, so the field stays null.
- Putting `when` on void `send`, or reading the default `0` as the fee rule because the stub was missing.

## Summary

- **One result.** A `@Test` method is one check, and `assertEquals(4, 2 + 2)` passes when both are `4`.
- **Exception.** `assertThrows` passes when `fee(0)` throws `IllegalArgumentException`, and fails when it does not.
- **Mock.** `@Mock` and `MockitoExtension` build a fake `Mailer`. `when(mailer.fee()).thenReturn(40)` sets the return.
- **verify.** `verify(mailer).send("Meera")` checks that call. The mock does not send real mail.
- **pom.** `junit-jupiter` `5.11.4` and `mockito-junit-jupiter` `5.14.2` are on the test scope, not in the application jar.

The next chapter is Profiling, where `jcmd` and `asprof` show the stack and a flame graph of a running process.

## Practice

1. Why does `assertEquals(4, 2 + 2)` pass, and why is the expected value written first?

:::answer
`2 + 2` is `4`, so the expected value and the actual value match and the test passes. The expected value comes first because the failure message says what you wanted and what you got. The reversed order flips that message. `@Test` marks the method, otherwise JUnit never runs it.
:::

2. Why does `MailTest` not send real mail, and what does `fee` return without a stub?

:::answer
`mailer` is a mock. `send` records the invocation and does not send a message. `verify` checks that the call happened with `"Meera"`. `when` makes `fee` return `40`, so `assertEquals` passes. Forget the stub and an unstubbed `int` is `0`. That `0` is not the fee rule. Without the extension, `@Mock` stays null.
:::

## Interview Q&A

:::qa
What do assertEquals and assertThrows check differently?
---
assertEquals matches an expected value and an actual value. assertEquals(4, 2 + 2) passes when the sum is 4. The expected value comes first, so the failure message stays straight. assertThrows passes when the lambda throws that class of exception. fee(0) throws IllegalArgumentException, so zeroIsRejected passes. If no exception arrives, or a different type arrives, the test fails. The lambda runs the code inside the assertion.
:::

:::qa
Why does @Mock stay null without the extension?
---
@Mock marks the field. It does not fill it. MockitoExtension does the work of openMocks before the test and builds the fake Mailer. Without @ExtendWith the first call falls on NullPointerException. mockito-junit-jupiter 5.14.2 brings that extension. The scope is test, so this jar is not packed into the application jar.
:::

:::qa
Which call belongs on when, and which belongs on verify?
---
when(mailer.fee()).thenReturn(40) belongs on the method that returns a value. fee returns an int, so a return of 40 is legal. send is void, so when does not belong on it. verify(mailer).send("Meera") checks that the call happened with that argument. A different argument fails the verify. The mock does not send mail. It keeps a record.
:::

:::qa
Why does fee show 0 when you forget the stub?
---
An unstubbed int method returns 0. The test fails on assertEquals(40, mailer.fee()), and that failure is not the fee rule. The stub was missing. Write when on fee, and then 40 comes back. Do not put verify on every getter. Put it on send, because that is the behavior you want from the mailer. A real send should not happen in the test.
:::
