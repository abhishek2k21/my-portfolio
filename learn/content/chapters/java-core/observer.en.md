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

Hardcoding `mail()` and `sms()` inside `drop()` forces you to edit the event source every time a new notification channel is added. Observer keeps a list of subscribers behind a shared interface so new channels register themselves without touching `drop()`.

Where you'll see this in a real job: publishing domain events (order placed, payment failed) to email, SMS, webhook, or audit listeners using Spring's `ApplicationEventPublisher` or message listeners.

## Definition

The **Observer** pattern lets a subject (`Desk`) maintain a list of subscribers (`Subscriber`) and notify them when an event occurs.
- Subscribers register via `desk.join(subscriber)`.
- When `desk.drop()` runs, it loops over registered subscribers and calls `onDrop()` on each.
- `Desk` only knows the `Subscriber` interface—never `MailBox` or `SmsBox`.

## How it works

### 1. Registration Order and Decoupling

```text
Desk desk = new Desk();
desk.join(new MailBox()); // 1st in list
desk.join(new SmsBox());  // 2nd in list
desk.drop();              // prints "mail" then "sms"
```

- **Order follows `join()`:** `drop()` iterates `boxes` in registration order (`MailBox` then `SmsBox` prints `mail` then `sms`; reversing `join()` prints `sms` then `mail`).
- **Exception risk:** In a plain `for` loop, an uncaught exception in the first `onDrop()` aborts the loop and skips later subscribers—wrap each call in `try-catch` in production.

### 2. Observer List vs Direct Calls

| | Observer (`List<Subscriber>`) | Direct calls in `drop()` |
| --- | --- | --- |
| What it is | Loops over dynamically registered subscribers | Hardcodes `mail()` and `sms()` inside `drop()` |
| Adding a channel | Create class + call `join()`; `drop()` untouched | Reopen and edit `drop()` |
| Empty behavior | Zero subscribers -> loop runs 0 times | Always calls hardcoded methods |
| Common pitfall | Uncaught exception aborting the loop | Tight coupling to every channel |

Which one should you pick? Use **Observer** when subscribers vary or grow independently; use direct calls only for a tiny, fixed workflow that never changes.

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

- `Desk.drop()` notifies both subscribers in registration order without knowing `"mail"` or `"sms"`.

Next, reverse the `join()` order (`SmsBox` first, `MailBox` second) with the exact same `Desk` code.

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

- Notification order mirrors `join()` order (`sms` then `mail`).

### Try it yourself

If only `MailBox` calls `join()`, what does `drop()` print, and what happens if no subscribers join?

:::answer
With only `MailBox` joined, `drop()` prints `mail`. If the list is empty, the loop runs zero times and prints nothing.
:::

## Common mistakes

- **Hardcoding channels inside `drop()`:** Forces edits to `Desk` for every new channel.
- **Forgetting `join()`:** Unregistered subscribers never receive `onDrop()`.
- **Letting one subscriber's exception abort the loop:** Wrap each `onDrop()` in `try-catch` in production so one failure doesn't block other subscribers.
- **Claiming Observer is faster:** Iterating a list has minor overhead; the benefit is decoupling, not speed.

## Summary

- `Desk` maintains a `List<Subscriber>` and invokes `onDrop()` on each registered subscriber during `drop()`.
- Notification order matches `join()` registration order (`DropNews`: `mail`, `sms`; `SmsFirst`: `sms`, `mail`).
- `Desk` only knows the `Subscriber` interface, so adding new channels never modifies `drop()`.
- An empty subscriber list runs the loop zero times; an uncaught exception in one `onDrop()` stops later subscribers unless caught.
- Observer trades a small list for loose coupling between event sources and listeners.

Next, `Java 11` covers string helpers like `isBlank()` vs `isEmpty()` and `Files.readString()`.

## Practice

1. What does `DropNews` print, and why doesn't `drop()` mention `"mail"` or `"sms"`?

:::answer
`mail` then `sms`. `drop()` only calls `onDrop()` on each `Subscriber` in `boxes`, keeping channel details inside `MailBox` and `SmsBox`.
:::

2. Why does `SmsFirst` print `sms` first, and how can an exception in one subscriber affect others?

:::answer
`SmsBox` called `join()` first, so `drop()` notifies it first. In a plain `for` loop, an uncaught exception in the first `onDrop()` exits the loop and skips remaining subscribers.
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
