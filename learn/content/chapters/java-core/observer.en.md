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

Two boxes join. Before you look at the output, guess whether the first line is `mail` or `sms`.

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

`MailBox` joins first, so the first line is `mail`. `SmsBox` joins later, so the second line is `sms`. `drop` does not know those words. Each box prints its own word in `onDrop`. The loop walks the list in order.

The second program joins sms first. Before you look at the output, guess what the first line is now.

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

`SmsBox` is first in the list, so the first line is `sms`. `MailBox` is second, so the second line is `mail`. The body of `drop` is the same as in the first program. `join` changed the order. The source did not fix the words from the inside.

Try it yourself. If only a `MailBox` joins, what does `drop` print, and what happens on an empty list?

:::answer
With only a `MailBox`, the print is `mail`. `SmsBox` is not in the list, so `sms` does not appear. On an empty list the loop runs zero times and nothing prints. The source does not guess. `join` is what brings a box to the drop.
:::

## Common mistakes

- Calling `mail` and `sms` by name inside `drop`, so a third box opens that same method.
- Forgetting `join` and thinking the source already knew the box's name.
- Calling this call faster or cheaper than an `if` chain. The reason is the new box, not speed.
- Letting one box's exception escape, so a later box never hears that drop.
- Looking for the print order inside the source. The order belongs to `join`.

## Summary

- **List.** The source keeps a list of subscribers, and `drop` calls `onDrop` on them.
- **Two words.** The first program prints `mail` then `sms`, because the mail box joined first.
- **Order.** The second program prints `sms` then `mail`, and the body of `drop` did not change.
- **No names.** `mail` and `sms` are not written inside `drop`. The box prints its own word.
- **Not speed.** There are two ordinary calls and a small list. The reason is that a new box does not open `drop`.

The next chapter is Java 11, where a blank string and an empty string are not the same question.

## Practice

1. What are the two lines of `DropNews`, and where does `drop` not know those words from?

:::answer
The lines are `mail` and `sms`. `MailBox` joins first and `SmsBox` joins later. `drop` only calls `onDrop` on the list. The words are inside the boxes. A new box needs a new class and one `join`, not a new line in `drop`.
:::

2. Why is the first line of `SmsFirst` `sms`, and how can one exception stop a later box?

:::answer
`SmsBox` joins first, so the loop runs its `onDrop` first. `drop` does not write the order itself. If the first box throws, an ordinary loop stops there and the second box does not hear that drop. The boxes on this page do not throw, so both lines arrive.
:::

## Interview Q&A

:::qa
Why does the source not know the box's word in Observer?
---
The source has a Subscriber, and a Subscriber provides onDrop. MailBox prints mail and SmsBox prints sms. Those words are not inside drop. A new box is a new class and one join. The body of drop does not change. If drop calls by name, every new box opens that method.
:::

:::qa
Who picks the print order?
---
The join order is the print order. DropNews joins the mail box first, so the first line is mail and the second is sms. SmsFirst joins the other way, so the first line is sms. drop loops over the list. It does not fix the words from the inside. On an empty list the loop runs zero times and nothing prints.
:::

:::qa
Why is this call not faster or cheaper than an if chain?
---
onDrop is an ordinary method call. Two boxes mean two calls and a small list. Direct calls inside drop can be short too. You keep the list because a new box does not open drop. Speed is not the reason for this choice. The extra list is a cost, not a prize.
:::

:::qa
What does one box's exception do to the other boxes?
---
The loop is ordinary Java. If the first onDrop throws, the loop leaves at that point unless you write a catch. A later box does not hear that drop. MailBox and SmsBox on this page do not throw, so both lines print. In production, one box's failure has to stay separate from the next box.
:::
