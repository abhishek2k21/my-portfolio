---
title: "JUnit and Mockito"
slug: junit-mockito
section: java-core
description: "A unit test is a small program that checks one result and says fail when the result is wrong."
tags: ["junit", "mockito", "test"]
code: java
template: concept
---

## Why it matters

A program that ran is not a promise that every result is right. Today `2 + 2` is four. Tomorrow one edited line can make that sum five, and you may notice only when someone else looks. A unit test is a small program that checks one result and says fail when the result is wrong. Where you'll see this in a real job: code that sends mail does not send real mail during the test, because a fake only remembers whether `send` ran.

## Definition

A unit test is a small program that checks one result. The English term is unit test. When the result is right, the test says pass. When the result is wrong, the test says fail. You do not have to run the whole application. Call one piece and look at one answer.

Tiny example: `2 + 2` is the sum. The answer is `4`, so the first program prints `pass`. If the sum were not `4`, that same program would print `fail`. That is the check. This page does not import JUnit, because only the JDK is here.

## How it works

### Reading by eye and an assertion

Running `main` and reading the line is a check while you are looking at the screen. An eye can skip a wrong line. JUnit fails that same check for you when the values differ. `@Test` is the annotation that marks the method, so JUnit will run it. `Assertions.assertEquals` takes the expected value first and the actual value second. `Assertions.assertEquals(4, 2 + 2)` passes when both sides are `4`. The expected value comes first so the failure message can say what you wanted and what you got. The swapped order makes you read that message backwards.

The first program on this page shows the same idea with an `if`. When the sum is `4`, it prints `pass`. Otherwise it prints `fail`. The output is `pass`, because `2 + 2` is `4` right now. JUnit is not imported here. If you write the import, this page will not compile, because the JUnit jar is not on the classpath.

### A fake counts the call

Mockito gives you a fake object. `Mockito.when` sets the return of a method that gives a value. `verify` checks that a method was called. `send` gives no value, so `when` does not set a return for that void call. `verify` looks at the call. A real mailer would deliver a message. A test should not deliver a message. The fake only keeps a count and does nothing else.

The second program keeps the count inside `Mailer`. One object gets `send` once, so the print is `1`. The other object is separate and never gets `send`. The count is `0`, so the print is `miss`. `miss` is this page's word for the failure where a call should have happened and did not. The two objects are separate because one shared object would let the first `send` spoil the second check. A new fake starts at `0`.

The lines below are example text. They are not a `.java` file, and this page does not compile them.

```text
@Test
Assertions.assertEquals(4, 2 + 2);
Mockito.when(mailer.calls()).thenReturn(1);
verify(mailer).send();
```

`@Test` marks the method. `Assertions.assertEquals` checks the sum. `Mockito.when` sets a return. `verify` looks for the `send` call. The programs do not run these lines. They print `pass`, `1`, and `miss` themselves, so the JDK alone is enough.

| | Eye on main | JUnit assertion | Mockito fake |
| --- | --- | --- | --- |
| What it is | You read the print | The tool fails when the values differ | The fake remembers the call and does not do the real work |
| Syntax | `if` and `println` | `@Test`, `Assertions.assertEquals` | `Mockito.when`, `verify` |
| When to use | Showing the idea on this page | The result is a value you can check | You must not call the real mailer |
| Performance or memory | One process, no extra jar | The same small call, plus a failure status | No real send, which is slow work outside the test |
| Common pitfall | A wrong line slips past the eye | Swapping the expected value and the actual value | Putting `when` on a void `send`, or verifying every call |

Which one should you pick? When the result is a number, pick a JUnit assertion, because the failure does not depend on your eye. When the mailer must not really be called, pick a Mockito fake. The `main` on this page only shows the idea, because those tools are not imported here.

## Example

The sum is `2 + 2`. Guess before the output: is the line `pass` or `fail`?

```java AddCheck.java run
public class AddCheck {
    public static void main(String[] args) {
        // pass when two plus two is four, fail when it is not
        int sum = 2 + 2;
        if (sum == 4) {
            System.out.println("pass");
        } else {
            System.out.println("fail");
        }
    }
}
```

**Expected output**

```output
pass
```

`sum` is `4`, so the `if` prints `pass`. The `else` does not run this time. If the sum were `5`, the print would be `fail`. That is what a unit test means: one result, and `fail` when it is wrong. You are reading the line. In JUnit, `Assertions.assertEquals(4, sum)` would fail that for you, and `@Test` would mark the method. Those lines are in the text fence above, not in this program.

One mailer is sent and the other is not. Guess before the output: what is the first line, and is the second line `miss` or a number?

```java MailCount.java run
public class MailCount {
    public static void main(String[] args) {
        // one mailer is sent once; the other is never sent
        Mailer sent = new Mailer();
        sent.send();
        System.out.println(sent.calls());
        Mailer quiet = new Mailer();
        if (quiet.calls() == 0) {
            System.out.println("miss");
        } else {
            System.out.println(quiet.calls());
        }
    }
}

class Mailer {
    private int calls;

    void send() {
        calls = calls + 1;
    }

    int calls() {
        return calls;
    }
}
```

**Expected output**

```output
1
miss
```

`sent.send()` moves the count from `0` to `1`. The first line is `1`. `quiet` is a new object. Its count stays `0`, so the second line is `miss`. `verify(mailer).send()` asks the same question in the real tool: did the call happen. Here the program prints the count. `Mockito.when` is for a method that returns a value. `send` returns nothing.

Try it yourself. If the first object gets `send` twice, what is the first line, and what does `quiet` still print?

:::answer
The first line is `2`, because each `send` adds `1` to the count. `quiet` still prints `miss`, because it is a different object and `send` never ran on it. If you share one object, the second check will not see `0`. A new fake is separate for that reason.
:::

## Common mistakes

- Reading a print by eye and calling that a full test suite. An eye can skip a wrong line.
- Importing JUnit or Mockito in a program on this page. The jar is not here, so the compile stops.
- Writing the actual value first in `Assertions.assertEquals`. The expected value comes first, or the failure message reads backwards.
- Putting `Mockito.when` on a void `send`. `when` sets a return, and `verify` looks at the call.
- Giving both checks the same `Mailer`, so the miss case still sees the earlier `send`.

## Summary

- **One result.** A unit test checks one result and says `fail` when it is wrong, and it does not run the whole app.
- **pass.** `2 + 2` is four, so the first program prints `pass`.
- **Real names.** `@Test` marks the method, `Assertions.assertEquals` checks the values, and this page does not import them.
- **Fake.** `Mockito.when` sets a return, `verify` looks at a call, and `Mailer` keeps the count itself here.
- **Two objects.** One `send` prints `1`, and the other object prints `miss`, because the call never happened on it.

The next chapter is Profiling, where a sample shows which method spent the time.

## Practice

1. Why does `AddCheck` print `pass`, and what would it print if the sum were `5`?

:::answer
`2 + 2` is `4`, so the `if` prints `pass`. If the sum were `5`, the `else` would print `fail`. That is a unit test: one result, and fail when it is wrong. In JUnit the same job is `Assertions.assertEquals(4, sum)`, and `@Test` marks the method. Those lines do not compile on this page.
:::

2. What are the two lines of `MailCount`, and why does the second object say `miss` instead of printing `0`?

:::answer
The lines are `1` and `miss`. The first object was sent once, so the count is `1`. The second object is new and was never sent, so the count is `0`. The program prints `miss` instead of `0` because a call should have happened and did not. `verify` fails that same question in the real tool.
:::

## Interview Q&A

:::qa
What is a unit test, and how is it different from running the whole application?
---
A unit test is a small program that checks one result. When the result is wrong, it says fail. You do not need to run the whole application, and you do not need to read the screen by eye. On this page 2 + 2 prints pass, and a wrong sum prints fail. In JUnit, @Test marks the method and Assertions.assertEquals checks the values. This page does not import them.
:::

:::qa
Why is the expected value first in Assertions.assertEquals?
---
Assertions.assertEquals takes the expected value as the first argument and the actual value as the second. The failure message can then say what you wanted and what you got. If the order is swapped, you read the message backwards and look for the bug in the wrong place. The if on this page is the same check: pass when the sum is 4, and fail otherwise. The @Test annotation marks the method JUnit runs.
:::

:::qa
What do Mockito.when and verify do differently?
---
Mockito.when sets the return of a method that gives a value. verify checks that a call happened. send gives no value, so when does not set a return for that void call. verify(mailer).send looks at the call. The Mailer on this page keeps the count itself. One send prints 1, and the object that was never sent prints miss.
:::

:::qa
Why does a test not call the real mailer?
---
A real send delivers a message. A test should not deliver a message, because every run would deliver a real message. The fake only remembers whether send happened, and it does nothing else. The two Mailer objects are separate so the first send does not spoil the second count. A new fake starts at 0.
:::
