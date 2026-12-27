---
title: "Observer"
slug: observer
section: java-core
description: "The Observer pattern lets an event source notify a dynamic list of subscribers through a shared interface without coupling to concrete channels."
tags: ["observer", "subscriber", "notify"]
code: java
template: concept
---

## Why it matters

Imagine a `Desk` that drops news updates. If you hardcode `mail()` and `sms()` directly inside `drop()`, then every time the team adds Slack alerts, push notifications, or an audit log, you have to reopen `Desk` and wire another method call into `drop()`.

Flip the relationship around: why should `Desk` know *who* is listening? `Desk` only needs to shout, "Something just dropped!" to a list of subscribers. Any new channel simply signs up on that list through a shared `Subscriber` interface, and `Desk` never changes again.

## Definition

The **Observer** pattern lets an event source (subject, here `Desk`) keep a list of subscribers (`Subscriber`) and notify all of them whenever an event fires.

External wiring code (here `main`) registers subscribers by calling `desk.join(subscriber)`—and can detach them with `desk.leave(subscriber)` so short-lived listeners do not leak memory. When `desk.drop()` runs, it loops over that list and calls `onDrop()` on every registered subscriber. Because `Desk` only knows the `Subscriber` interface, it stays completely unaware of concrete classes like `MailBox` or `SmsBox`.

## How it works

### Registration order and loose coupling

Walk through what happens in memory when two subscribers join `Desk`:

```java
Desk desk = new Desk();
desk.join(new MailBox()); // 1st in list
desk.join(new SmsBox());  // 2nd in list
desk.drop();              // prints "mail" then "sms"
```

Because `boxes` is an `ArrayList<Subscriber>`, `drop()` notifies subscribers in exact `join()` order—`MailBox` first, `SmsBox` second. Swap the two `join()` lines and the output flips to `sms` then `mail`, without touching a single line inside `Desk`.

Watch out for one subtle production detail: in a plain `for` loop, if the first subscriber's `onDrop()` throws an uncaught exception, the loop aborts immediately and the remaining subscribers never hear about the event. In real systems, wrap each `onDrop()` call in a `try-catch` so one broken listener cannot silence the rest.

### Observer list vs direct calls

| | Observer (`List<Subscriber>`) | Direct calls in `drop()` |
| --- | --- | --- |
| What it is | Loops over dynamically registered subscribers | Hardcodes `mail()` and `sms()` inside `drop()` |
| Adding a channel | Create class + call `join()`; `drop()` untouched | Reopen and edit `drop()` |
| Empty behavior | Zero subscribers -> loop runs 0 times | Always calls hardcoded methods |
| Common pitfall | Uncaught exception aborting the loop | Tight coupling to every channel |

Use **Observer** whenever listeners can be added, removed, or swapped independently—like domain events (`orderPlaced`, `paymentFailed`) triggering email, SMS, and webhooks. Only use direct calls for a tiny, fixed flow that will never grow new listeners.

## Example

First, register `MailBox` then `SmsBox` on `Desk` and trigger `drop()`.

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

    void leave(Subscriber box) {
        boxes.remove(box);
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

`Desk.drop()` notifies both subscribers in registration order without ever knowing `"mail"` or `"sms"`.

Next, reverse the `join()` order (`SmsBox` first, `MailBox` second) while keeping `Desk` completely unchanged.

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

    void leave(Subscriber box) {
        boxes.remove(box);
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

Notification order mirrors `join()` order (`sms` then `mail`).

Finally, save a subscriber reference so `desk.leave(sms)` removes that exact listener before `drop()` runs.

```java LeaveDesk.java run
import java.util.ArrayList;
import java.util.List;

public class LeaveDesk {
    public static void main(String[] args) {
        // save the subscriber reference so leave() can detach that exact instance
        Desk desk = new Desk();
        Subscriber mail = new MailBox();
        Subscriber sms = new SmsBox();
        desk.join(mail);
        desk.join(sms);
        desk.leave(sms);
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

    void leave(Subscriber box) {
        boxes.remove(box);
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
```

Because `sms` was saved in a variable and passed to `desk.leave(sms)`, `boxes.remove(sms)` finds and detaches it, leaving only `mail`.

### Try it yourself

If only `MailBox` is joined to `Desk`, what does `drop()` print, and what happens if no subscribers are registered?

:::answer
With only `MailBox` joined, `drop()` prints `mail`. If the list is empty, the loop runs zero times and prints nothing.
:::

## Common mistakes

- Hardcoding channels inside `drop()`, which forces you to edit `Desk` every time a new channel arrives.
- Creating a `Subscriber` class and forgetting to call `desk.join(...)`, so it sits silently and never receives `onDrop()`.
- Letting one subscriber's uncaught exception escape the `for` loop—if `MailBox` throws, `SmsBox` gets skipped unless each call is wrapped in `try-catch`.
- Assuming Observer is faster than direct method calls; iterating a list has minor overhead, and you pay that tiny cost for loose coupling.

## Summary

- `Desk` maintains a `List<Subscriber>` and invokes `onDrop()` on each registered subscriber during `drop()`.
- Notification order matches `join()` registration order (`DropNews`: `mail`, `sms`; `SmsFirst`: `sms`, `mail`).
- `Desk` only knows the `Subscriber` interface, so adding new channels never modifies `drop()`.
- An empty subscriber list runs the loop zero times; an uncaught exception in one `onDrop()` stops later subscribers unless caught.
- Observer trades a small list for loose coupling between event sources and listeners.

## Practice

1. What does `DropNews` print, and why doesn't `drop()` mention `"mail"` or `"sms"`?

:::answer
`mail` then `sms`. `drop()` only calls `onDrop()` on each `Subscriber` in `boxes`, keeping channel details inside `MailBox` and `SmsBox`.
:::

2. Why does `SmsFirst` print `sms` first, and how can an exception in one subscriber affect others?

:::answer
`SmsBox` was joined first, so `drop()` notifies it first. In a plain `for` loop, an uncaught exception in the first `onDrop()` exits the loop and skips remaining subscribers.
:::

## Interview Q&A

:::qa
Why doesn't Desk know concrete subscriber behavior in Observer?
---
`Desk` only depends on the `Subscriber` interface (`onDrop()`). Channel implementations (`MailBox`, `SmsBox`) are registered via `join()`, keeping `Desk` closed to edits when new channels are added.
:::

:::qa
What determines the notification order in this Observer implementation?
---
The `join()` registration order (`ArrayList` insertion order). If no subscribers join, `drop()` runs zero times.
:::

:::qa
Is Observer faster than direct method calls?
---
No—iterating a `List<Subscriber>` adds minor list/loop overhead compared to direct calls. Observer is chosen for decoupling and extensibility, not speed.
:::

:::qa
What happens if one subscriber throws an exception inside onDrop()?
---
An uncaught exception aborts the `for` loop and prevents subsequent subscribers from being notified. In production, catch and log exceptions per subscriber inside the loop.
:::

### Say this in the interview:

- "The Observer pattern decouples a publisher from zero or more subscribers so new listeners can react to events without modifying the publisher."
- "Always provide an `unsubscribe` / `remove` method; forgetting to detach short-lived listeners from a long-lived publisher is a classic Java memory leak (the lapsed-listener problem)."
- "External wiring code (like `main` or a DI container) registers subscribers with the publisher rather than constructors leaking `this` prematurely."
