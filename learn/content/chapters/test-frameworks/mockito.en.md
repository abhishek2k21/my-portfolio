---
title: "Mockito"
slug: mockito
section: test-frameworks
description: "A fake notifier counts send calls. One send makes the count 1. A missed send says miss. A stub returns 40."
tags: ["mockito", "fake", "verify"]
code: java
template: concept
---

## Why it matters

A real mailer opens the network. If the server is down, the test fails even when the code did call `send`. A count does not need the network. An interviewer asks about `Mockito.when` and `verify`, and why a stub and a fake are different. Where you'll see this in a real job: one `send` makes the count 1, and a path that forgot `send` prints `miss`, without telling the shopper.

## Definition

A test double stands in for a neighbor. A fake notifier counts calls. A stub returns a fixed value, such as 40. Mockito builds those doubles. `Mockito.when` sets a return value. `verify` asks whether the call happened. The English terms are test double, fake, stub, and Mockito. This page uses a small class, because the Mockito jar is not on the classpath.

Tiny example: `send()` once, and the count is 1. `send()` never, and the print is `miss`. The fee stub always returns 40.

## How it works

### The real mailer is not the subject of this test

A real mailer opens a socket and sends a letter. It is slow, and it fails when your logic is fine and the server is down. The fact in this test is that `send` happened once, not that the mail server is alive. So replace the neighbor with a double. Do not turn the class you are testing into a double. Let that class run, and give it a fake neighbor. If you stub that same class, you are testing the stub, not the logic. Telling the shopper is the logic. The letter's server is the neighbor.

### A fake counts, and `verify` asks the same question

The fake has `calls`. `send()` adds one. After one call the count is 1. If the code forgot `send`, the count stays 0 and the print is `miss`. The reason is that the shopper was never told. The other numbers can look fine and this is still a miss. The real line is `verify(notifier).send()`. It fails the test when the call did not happen. Our `if` is that question, with the word `miss`, so `main` does not die. `verify` is in a text fence. The Java file does not import Mockito. One fake, one fact. Do not also demand the email text, the time, and the fee in this check. This page prints the count and the miss.

### A stub returns 40, and `Mockito.when` sets that

A stub does not keep a count. It answers. `fee()` always returns 40. The real line is `Mockito.when(rate.fee()).thenReturn(40)`. Use it when the test needs a number and it does not matter how many times the method ran. The fee page's total wants 40. The real rate service is slow or down. The stub hands over that number. A fake is for when the fact is the call itself. A stub is for when the fact depends on some other number and the neighbor is only an answer. Mix them in one object and the question blurs: are you counting calls, or looking at 40. Keep them apart.

### The miss is its own line

The line with one `send` prints `1`. The second line is a new notifier, where `send` never happened, so it is `miss`. Both are together so you can see the count grows only when the call happens. `verify` can ask the same two questions: the call happened, or the call was not supposed to happen. Here the second question is `miss`. A test that uses the real network is a different, slow check. Do not mix it into this chapter's program. That one needs a server. This program only remembers whether the call happened, and what number the stub returns.

| | A real mailer | A fake that counts | A stub that returns 40 |
| --- | --- | --- | --- |
| What it is | Actually sends a letter | A count of `send` calls | A fixed number, no count |
| Syntax | A network call | `verify(notifier).send()` | `Mockito.when(rate.fee()).thenReturn(40)` |
| When to use | When the server itself is the fact | When the fact is that the call happened | When the fact needs 40 |
| Speed or memory | Slow, and it depends on a server | One int, no network | One return, no network |
| Common pitfall | Treating a down server as a logic bug | Asking for text, time, and fee in one check | Stubbing the class you are testing |

Pick the fake when the fact is that `send` happened. Pick the stub when you need 40 and the neighbor is not the subject. Do not open the real mailer in this check, because the network is not part of the question.

## Example

The first program counts one send and shows one miss. Guess the two lines before you read the output.

```java FakeNotifier.java run
public class FakeNotifier {
    static class Notifier {
        int calls;

        void send() {
            calls = calls + 1;
        }
    }

    public static void main(String[] args) {
        // a fake counts send calls; a missed send prints miss
        Notifier sent = new Notifier();
        sent.send();
        System.out.println(sent.calls);
        Notifier missed = new Notifier();
        if (missed.calls == 0) {
            System.out.println("miss");
        } else {
            System.out.println(missed.calls);
        }
    }
}
```

**Expected output**

```output
1
miss
```

The first notifier calls `send` once, so the line is `1`. The second never calls `send`, so the line is `miss`. They are different objects. The count is not shared. The real lines are this text.

```text
Mockito.when(rate.fee()).thenReturn(40);
verify(notifier).send();
```

The second program is a stub. Guess which number prints, before you read the output.

```java FeeStub.java run
public class FeeStub {
    static class Rate {
        int fee() {
            return 40;
        }
    }

    public static void main(String[] args) {
        // a stub returns a fixed fee instead of calling a real service
        Rate rate = new Rate();
        System.out.println(rate.fee());
    }
}
```

**Expected output**

```output
40
```

`fee()` always returns 40. It does not count calls. That is the stub. `Mockito.when` sets that same 40 in real code. Do not treat this class as the subject. It is the neighbor's answer.

Try it yourself. `sent.send()` runs twice and `missed` never gets `send`. What is the first line?

:::answer
The first line is `2`, because each `send` adds one to the count. The second line is still `miss`, because the second object is separate and the call never happened on it. `verify` also asks whether the call happened. It does not open the network.
:::

## Common mistakes

- Opening a real mailer in this test, so a down server looks like the logic.
- Stubbing the same class you are testing.
- Asking one fake for the text, the time, and the fee together.
- Sharing one count across two notifiers, so the miss shows 1.
- Importing `Mockito.when` and `verify` in the Java file when the jar is absent.

## Summary

- **Fake.** It counts `send` calls. One call makes the count 1.
- **Miss.** No call prints `miss`. `verify` asks that question.
- **Stub.** `fee()` returns 40. `Mockito.when` sets that number.
- **Neighbor.** A double stands in for the neighbor. The subject's class is not stubbed.
- **Network.** The real mailer stays out of this check. The server is not the fact.

The next course is Performance Testing. Load, stress, soak, and spike start there.

## Practice

1. The code never called `send`. What does the fake print, and what does `verify` ask?

:::answer
The print is `miss`, because `calls` is 0. `verify(notifier).send()` asks whether the call happened. If it did not, the test fails. The real mailer stays closed, so a down server does not change this line.
:::

2. A fee total wants 40 and the rate service is down. Do you want a counting fake or a stub?

:::answer
A stub. `Mockito.when(rate.fee()).thenReturn(40)` hands over the number. The fact is not how many times rate ran. The fact is the total. A counting fake is for when the question is whether `send` happened. Do not mix the two in one object.
:::

## Interview Q&A

:::qa
What does a fake notifier count?
---
It counts calls to `send`. After one `send` the count is 1. If the call never happens, the count stays 0 and this page prints `miss`. The real line is `verify(notifier).send()`. It does not open the network. It keeps a down server from looking like a logic bug, because the server is not in this fact.
:::

:::qa
What do `Mockito.when` and `verify` do differently?
---
`Mockito.when(rate.fee()).thenReturn(40)` sets a return. That is a stub. `verify(notifier).send()` asks whether the call happened. That is the fake's question. A stub is for when the test needs a number. Verify is for when the fact is the call itself. Both can sit on one object, and this page uses separate programs so the questions stay apart.
:::

:::qa
Why is the real mailer not in this test?
---
A real mailer opens a socket. It is slow, and it fails when the server is down even if the `send` call was right. This chapter's fact is the call, not the server. The fake keeps a count. A test that really sends a letter is a different slow check. Do not mix it in here.
:::

:::qa
Why not stub the class under test?
---
A stub is the neighbor's answer. The subject is the class whose logic you are looking at. Stub that class and you pass the stub, not the logic. The neighbor returns the fee 40. The neighbor's count tracks `send`. The decision to tell the shopper stays in the real code, and `miss` shows when that decision forgot the call.
:::
