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

Run a real mail server in the test and every run can send mail, and the fee depends on the network. Without a mock you leave `Mailer` as `null` and the test falls over on `fee()`. An interviewer asks what `when` and `verify` do apart from each other. Where you'll see this in a real job: a mail test takes the fee 40 from a stub and verifies `send("Meera")`, and this page does not start these tests.

## Definition

Mockito is a library that builds a mock of an interface and records its calls. The English name is mock. `@ExtendWith(MockitoExtension.class)` prepares the mock before the test. `@Mock Mailer mailer` fills the field with that mock. `when(mailer.fee()).thenReturn(40)` stores 40 as the answer from fee. `verify(mailer).send("Meera")` checks that `send` happened with Meera. The library is `mockito-junit-jupiter` `5.14.2`. `@Test` still comes from `junit-jupiter` `5.11.4`, because the Mockito annotation is not itself the runner.

## How it works

### The extension does not leave the mock null

`@Mock` alone does not fill the field. Something has to tell Mockito to read the annotations before the test. That something is `MockitoExtension`. `@ExtendWith(MockitoExtension.class)` sits on the class, not on the method, because every test needs the same setup. The extension builds a new mock before each test. `mailer` does not stay `null`. Without the extension, `mailer.fee()` falls on a `NullPointerException`, and that failure is the wrong question. You caught null, not a stub.

`Mailer` is an interface. `fee` returns an int. `send` takes a name and returns nothing. The mock is not a real class you wrote. It is a class Mockito built that remembers calls. A real SMTP server does not start. The test only asks whether you read the fee and whether you told it to send to Meera.

### when stores an answer, verify reads a call

`when(mailer.fee()).thenReturn(40)` is a stub. When the test calls `mailer.fee()`, the mock returns 40. 40 is a lesson number, not a company's rate card. Without `when`, `fee()` returns the default 0, because the default for int is 0. 0 is still a number. You tell it apart from 40 only when the stub is written. `thenReturn` applies to the call inside `when`. It does not apply to another method. A stub for `send` would be separate, and this test has no stub for `send`, because `send` returns nothing. `verify` watches it.

`verify(mailer).send("Meera")` says that `send` happened once with Meera. If the call never happened, verify fails. If the call used `"Asha"` instead of `"Meera"`, verify fails, because the argument does not match. `verify` can also watch the count. The default is one call. Call `send` twice and the default verify can fail. In this test, `send` happens once.

The order is this: stub first, then the call, then verify. Without a stub the call returns the wrong number. Without a call, verify has nothing to see. `assertEquals(40, mailer.fee())` checks the stub's answer. `verify` checks the side effect. They are different questions. The fee can be right while send never happens, so the first assert can pass and verify can fail. The report shows them apart when they are separate lines.

### The pom joins two libraries

`org.mockito:mockito-junit-jupiter:5.14.2` brings the extension and Mockito core. `@Test` is not in that jar. `@Test` comes from `junit-jupiter` `5.11.4`, which the earlier classes used. Both stay on the test scope. Depend only on Mockito and `@Test` will not compile. Depend only on JUnit and `MockitoExtension` will be missing. The version `5.14.2` is pinned so the package of `when` and `verify` stays the same. A static import from `org.mockito.Mockito` brings `when` and `verify`. Write the full name on every line and the stub and the check get buried.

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
