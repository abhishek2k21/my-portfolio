---
title: "Observer"
slug: observer
section: java-core
description: "An observer tells the boxes that already joined when one drop happens. Two boxes print mail and sms."
tags: ["observer", "subscriber", "notify"]
code: java
template: concept
---

## Why it matters

If `drop()` calls `mail()` and `sms()` directly by name, adding a third notification channel forces you to open and modify `drop()` every time. The event source would have to know every subscriber in advance. Observer keeps a list of subscribers and notifies whichever ones have joined, so new channels can subscribe without touching the source. Where you'll see this in a real job: one domain event notifies multiple channels, and adding a new channel never requires editing the event source.

## Definition

Observer is a design pattern where a source maintains a list of subscribers and notifies them through a shared interface when an event happens. It is not a library—the source only knows the `Subscriber` interface with its `onDrop()` method, while each subscriber handles its own action. Tiny example: one `drop()` call prints `mail` and then `sms` because those two subscribers joined in that order.

## How it works

### drop walks the list

`Desk` holds a `List<Subscriber>`, `join(Subscriber box)` adds a subscriber to that list, and `drop()` loops through the list calling `onDrop()` on each one. `MailBox` prints `"mail"` and `SmsBox` prints `"sms"`, so `drop()` never mentions those words—it only knows every subscriber implements `onDrop()`. Adding a third channel means writing a new class and calling `join()`, without editing `drop()`.

If `drop()` called `mail()` and `sms()` directly, any new subscriber would require editing `drop()`, and forgetting to add it would leave that subscriber silent. With a list, only subscribers that call `join()` receive the event.

### The order is the join order

In the first program, `MailBox` joins first and `SmsBox` second, so `drop()` prints `mail` then `sms`. In the second program, `SmsBox` joins first and `MailBox` second, so `drop()` prints `sms` then `mail`. `drop()` does not hardcode the order—the loop simply iterates the list in the order `join()` populated it.

Using `onDrop()` is an ordinary method call, not faster or cheaper than direct calls or an `if` chain. Keeping a small list and subscriber objects is the trade-off for extensibility, so adding a new subscriber never forces edits to `drop()`.

### An exception can stop the later boxes

Because the loop is plain Java, if the first subscriber throws an exception inside `onDrop()`, the loop aborts immediately and later subscribers never receive that drop unless you wrap each call in a `try-catch`. The subscribers on this page do not throw, so both lines always print. On an empty list (if nothing called `join()`), `drop()` loops zero times and prints nothing.

| | Subscriber list | Direct calls inside `drop` |
| --- | --- | --- |
| What it is | The source calls the boxes that have joined | `drop` calls `mail` and `sms` by name |
| Syntax | `join`, then `drop`, then `onDrop` | Two method calls inside `drop` |
| When you use it | A new box arrives and `drop` stays closed | There are two boxes and they never change |
| Speed or memory | Two ordinary calls and a small list. Not faster or cheaper than the chain | No list. A new box opens the method |
| Common pitfall | Forgetting `join`, or one exception stopping later boxes | Opening `drop` when a third box arrives |

Which one should you pick? When the boxes change, pick the list, because `drop` does not know them by name. When two boxes are fixed, pick the direct calls, because an empty list has no job.

## Example

Two subscribers join `Desk`. Before checking the output, predict whether the first line is `mail` or `sms`.

```java DropNews.java run
import java.util.ArrayList;
import java.util.List;

public class DropNews {
    public static void main(String[] args) {
        // one drop tells both subscribers, in the order they joined
        Desk desk = new Desk();
        desk.join(new MailBox());
        desk.join(new SmsBox());
        desk.drop();
    }
}

interface Subscriber {
    void onDrop();
}

class MailBox implements Subscriber {
    public void onDrop() {
        System.out.println("mail");
    }
}

class SmsBox implements Subscriber {
    public void onDrop() {
        System.out.println("sms");
    }
}

class Desk {
    private final List<Subscriber> boxes = new ArrayList<>();

    void join(Subscriber box) {
        boxes.add(box);
    }

    void drop() {
        for (Subscriber box : boxes) {
            box.onDrop();
        }
    }
}
```

**Expected output**

```output
mail
sms
```

Because `MailBox` joined first and `SmsBox` second, `drop()` calls `onDrop()` in that order, printing `mail` then `sms` without `Desk` ever knowing those words.

The second program reverses the registration order. Predict what prints first now.

```java SmsFirst.java run
import java.util.ArrayList;
import java.util.List;

public class SmsFirst {
    public static void main(String[] args) {
        // join order is the print order; drop does not name the words
        Desk desk = new Desk();
        desk.join(new SmsBox());
        desk.join(new MailBox());
        desk.drop();
    }
}

interface Subscriber {
    void onDrop();
}

class MailBox implements Subscriber {
    public void onDrop() {
        System.out.println("mail");
    }
}

class SmsBox implements Subscriber {
    public void onDrop() {
        System.out.println("sms");
    }
}

class Desk {
    private final List<Subscriber> boxes = new ArrayList<>();

    void join(Subscriber box) {
        boxes.add(box);
    }

    void drop() {
        for (Subscriber box : boxes) {
            box.onDrop();
        }
    }
}
```

**Expected output**

```output
sms
mail
```

With `SmsBox` first in `boxes` and `MailBox` second, `drop()` prints `sms` then `mail` using the exact same `Desk` implementation—the registration order determines the output order.

Try it yourself: if only `MailBox` joins, what does `drop()` print, and what happens if the list is empty?

:::answer
With only `MailBox` joined, `drop()` prints `mail` and never mentions `sms` because `SmsBox` is not in the list. If no subscribers have joined, the loop executes zero times and nothing is printed—only `join()` connects a subscriber to `drop()`.
:::

## Common mistakes

- Hardcoding `mail()` and `sms()` calls inside `drop()`, forcing edits to `drop()` whenever a third channel is added.
- Forgetting to call `join()` and expecting the source to notify a subscriber automatically.
- Claiming Observer is faster or cheaper than an `if` chain; it trades a small list for decoupling, not speed.
- Letting an exception in the first subscriber's `onDrop()` escape the loop, preventing later subscribers from being notified.
- Looking inside `Desk.drop()` for the output order when the order is actually determined by `join()` calls.

## Summary

- **Subscriber list.** `Desk` maintains a `List<Subscriber>` and invokes `onDrop()` on each registered subscriber when `drop()` runs.
- **Registration order.** `DropNews` prints `mail` then `sms` because `MailBox` joined first, while `SmsFirst` prints `sms` then `mail` without changing `Desk`.
- **Decoupled source.** `drop()` never mentions `"mail"` or `"sms"`; each subscriber prints its own message.
- **Extensibility over speed.** Iterating a small list with ordinary method calls adds minor overhead in exchange for keeping `drop()` closed to edits.
- **Exception isolation.** An uncaught exception in one subscriber aborts the loop unless caught around each `onDrop()` call.

The next chapter is Java 11, where a blank string and an empty string are not the same question.

## Practice

1. What are the two lines printed by `DropNews`, and why doesn't `drop()` contain the words `"mail"` or `"sms"`?

:::answer
It prints `mail` followed by `sms`, matching the order in which `MailBox` and `SmsBox` called `join()`. `drop()` only calls `onDrop()` on each `Subscriber` in the list, keeping the channel-specific messages inside each subscriber class so adding a new channel only requires a new class and a `join()` call.
:::

2. Why does `SmsFirst` print `sms` first, and how can an exception in one subscriber affect later subscribers?

:::answer
`SmsBox` calls `join()` first, so `drop()` iterates over it before `MailBox` and prints `sms` first. If the first subscriber's `onDrop()` throws an uncaught exception, the `for` loop exits immediately and the second subscriber never receives the notification; the subscribers here do not throw, so both lines always print.
:::

## Interview Q&A

:::qa
Why doesn't the event source know concrete subscriber behavior in Observer?
---
The source (`Desk`) only depends on the `Subscriber` interface and its `onDrop()` method. `MailBox` prints `"mail"` and `SmsBox` prints `"sms"`, so `drop()` never names those channels. Adding a new subscriber only requires creating a new `Subscriber` class and calling `join()`, leaving `drop()` untouched.
:::

:::qa
What determines the notification order in this Observer implementation?
---
The `join()` registration order determines the notification order. `DropNews` joins `MailBox` first and prints `mail` then `sms`, while `SmsFirst` joins `SmsBox` first and prints `sms` then `mail` with the exact same `drop()` loop. If no subscribers join, the loop runs zero times and prints nothing.
:::

:::qa
Why is Observer not faster or cheaper than direct method calls?
---
Each `onDrop()` call is ordinary method dispatch, and maintaining the `List<Subscriber>` adds a small memory and iteration cost compared to two direct calls inside `drop()`. You choose Observer so new subscribers do not require editing `drop()`, not for performance.
:::

:::qa
What happens if one subscriber throws an exception inside onDrop()?
---
Because `drop()` uses a plain `for` loop, an uncaught exception in the first `onDrop()` aborts the loop immediately and prevents later subscribers from being notified. In production code, wrap each `onDrop()` call in a `try-catch` (or isolate failures) so one broken subscriber does not block the rest.
:::
