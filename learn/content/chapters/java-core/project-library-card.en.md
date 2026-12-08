---
title: Project: Library Card
slug: project-library-card
section: java-core
description: One card holds a name, an id, and up to three book titles. The slip is built in one buffer, and two cards match by id with equals.
tags: [project, strings, classes]
template: concept
---

## Why it matters

A library desk does not keep the member's name in one variable and the books in another method's locals. The card has to travel: issue it, borrow a title, print a slip, and recognise the same id on a second form. If those steps live as loose lines in `main`, the fourth book silently overwrites a slot or the id check uses `==` and rejects a real member. Interviewers like this shape because it shows you can put fields, a limit, a loop, and `equals` in one type. Where you'll see this in a real job: a membership slip that a screen can print without knowing how the line was joined.

## Definition

This project is one `LibraryCard` type. It stores a name, an id, and at most three titles. `borrow` accepts a title until the shelf is full. `slip` returns one line. `sameId` compares ids by letters.

Think of the card the library actually hands you. Your name is printed once. The stamp space fits three books, not an endless list. When the space is full, the clerk says no. They do not invent a fourth box.

Tiny example: Meera, id `L18`, with Java and SQL borrowed, prints `Meera L18 | Java | SQL`.

## How it works

Build the card in pieces. Do not start from the printed line.

The fields are private. `name` and `id` are `final` because this card does not rename the member. `titles` is a `String` array of length 3, chosen before any borrow, because an array does not grow. `count` starts at 0. That is how many slots are used, which is not the same as `titles.length`. The empty slots stay `null`. `slip` must not print them.

`borrow` is the only writer. If `count` is already 3, it returns `false` and does not assign. Otherwise it stores the title at `titles[count]`, then adds one to `count`, then returns `true`. The order matters. If you add to `count` first, you skip a slot. The caller hears yes or no. The caller does not write the array. That is the abstraction from the previous chapter: the action is `borrow`, the shelf is the mechanism. Encapsulation is why the array is private.

`slip` uses a `StringBuilder`. A loop of `line = line + title` would copy the growing text on every book. Three titles hide the cost, and the habit is still wrong. `append` the name, a space, the id, then for each used slot ` | ` and the title. `toString` once, at the return. `StringBuffer` is the locked cousin. This desk has one thread, so the builder is the one to pick. A `String` is what you return, because the caller should not keep appending.

`sameId` uses `id.equals`, not `==`. Two cards are different objects even when the letters match, so `==` on the cards is false. Two ids can also be different objects with the same letters, because `new String("L18")` is not the pooled literal. `equals` is the question the desk asks. `==` is the question "are these the same object?"

| | == | equals |
| --- | --- | --- |
| What it is | Same object | Same characters |
| Syntax | `a == b` | `id.equals(other.id)` |
| When to use | You mean one card in memory | You mean the same membership id |
| Performance or memory | One reference check | Walks the characters |
| Common pitfall | True for two literals, false for `new String` | Calling it on a null id |

Which one should you pick? The membership check is `equals`. Keep `==` for "is this variable the card I just issued?"

| | String | StringBuilder | StringBuffer |
| --- | --- | --- | --- |
| What it is | The finished slip | The buffer that builds it | The same buffer with a lock |
| Syntax | the return of `toString` | `line.append(title)` | `append`, plus the lock |
| When to use | The line you hand to the screen | The loop inside `slip` | A buffer two threads share |
| Performance or memory | A new object if you join with `+` in a loop | Edits in one buffer | Those edits, plus the lock |
| Common pitfall | `slip = slip + title` on every book | Forgetting `toString` | Using it on this one desk |

Which one should you pick? Build with `StringBuilder`. Return a `String`. Do not use `StringBuffer` here.

There is no list type yet, so the shelf is an array and the limit is real. There is no `try` and no abstract class. A full shelf returns `false`. It does not throw.

## Example

A new card has no books. Guess the line.

```java IssueCard.java run
public class IssueCard {
    public static void main(String[] args) {
        // a new card has a name and an id, and no books yet
        LibraryCard card = new LibraryCard("Meera", "L18");
        System.out.println(card.slip());
    }
}

class LibraryCard {
    private final String name;
    private final String id;
    private final String[] titles = new String[3];
    private int count;

    LibraryCard(String name, String id) {
        this.name = name;
        this.id = id;
    }

    boolean borrow(String title) {
        if (count == titles.length) {
            return false;
        }
        titles[count] = title;
        count = count + 1;
        return true;
    }

    String slip() {
        StringBuilder line = new StringBuilder();
        line.append(name);
        line.append(" ");
        line.append(id);
        for (int i = 0; i < count; i++) {
            line.append(" | ");
            line.append(titles[i]);
        }
        return line.toString();
    }

    boolean sameId(LibraryCard other) {
        return id.equals(other.id);
    }
}
```

**Expected output**

```output
Meera L18
```

The constructor stores the two strings. `count` is 0, so the loop in `slip` does not run. The line is the name, a space, and the id. The three slots exist and are `null`. They are not printed. That is why the loop stops at `count`, not at `titles.length`.

Four borrow calls on a shelf of three. Guess the booleans and both slips.

```java BorrowSlip.java run
public class BorrowSlip {
    public static void main(String[] args) {
        // the fourth borrow is refused; the array does not grow
        LibraryCard card = new LibraryCard("Meera", "L18");
        System.out.println(card.borrow("Java"));
        System.out.println(card.borrow("SQL"));
        System.out.println(card.slip());
        System.out.println(card.borrow("DSA"));
        System.out.println(card.borrow("OS"));
        System.out.println(card.slip());
    }
}

class LibraryCard {
    private final String name;
    private final String id;
    private final String[] titles = new String[3];
    private int count;

    LibraryCard(String name, String id) {
        this.name = name;
        this.id = id;
    }

    boolean borrow(String title) {
        if (count == titles.length) {
            return false;
        }
        titles[count] = title;
        count = count + 1;
        return true;
    }

    String slip() {
        StringBuilder line = new StringBuilder();
        line.append(name);
        line.append(" ");
        line.append(id);
        for (int i = 0; i < count; i++) {
            line.append(" | ");
            line.append(titles[i]);
        }
        return line.toString();
    }

    boolean sameId(LibraryCard other) {
        return id.equals(other.id);
    }
}
```

**Expected output**

```output
true
true
Meera L18 | Java | SQL
true
false
Meera L18 | Java | SQL | DSA
```

Java and SQL land, and the middle slip shows both. DSA is the third title, so the next `borrow` is `true` and the last slip has three titles. OS is the fourth request. `count` is already 3, so `borrow` returns `false` and the slip does not change. The fix for a full shelf is that `false`, not a write past the end. `titles[3]` would throw, and this program does not do it.

Two forms, one id, and one id built with `new String`. Guess four lines? Three. The cards are not the same object. The ids match.

```java SameReader.java run
public class SameReader {
    public static void main(String[] args) {
        // == is the object; sameId uses equals on the letters
        LibraryCard a = new LibraryCard("Meera", "L18");
        LibraryCard b = new LibraryCard("Meera K", "L18");
        LibraryCard c = new LibraryCard("Meera", new String("L18"));
        System.out.println(a == b);
        System.out.println(a.sameId(b));
        System.out.println(a.sameId(c));
    }
}

class LibraryCard {
    private final String name;
    private final String id;
    private final String[] titles = new String[3];
    private int count;

    LibraryCard(String name, String id) {
        this.name = name;
        this.id = id;
    }

    boolean borrow(String title) {
        if (count == titles.length) {
            return false;
        }
        titles[count] = title;
        count = count + 1;
        return true;
    }

    String slip() {
        StringBuilder line = new StringBuilder();
        line.append(name);
        line.append(" ");
        line.append(id);
        for (int i = 0; i < count; i++) {
            line.append(" | ");
            line.append(titles[i]);
        }
        return line.toString();
    }

    boolean sameId(LibraryCard other) {
        return id.equals(other.id);
    }
}
```

**Expected output**

```output
false
true
true
```

`a` and `b` are two `new` calls, so `==` is false even though both ids are `L18`. `sameId` uses `equals`, so the second line is true. `c` is built from `new String("L18")`, which is not the pooled literal, and `equals` is still true. A check written as `id == other.id` would be the bug on that third card. The names differ on `b` and the id still matches, which is what a desk wants when the form spells the name a bit longer.

Try it yourself. The shelf holds Java only. What does `slip` return, and what does a second card with id `L18` give for `sameId`?

:::answer
The slip is Meera L18 | Java if the name and id are Meera and L18. sameId on another card whose id is L18 returns true, even when the other card is a different object and the name is not identical. == on the two cards is false. The letters of the id are the membership test.
:::

## Common mistakes

- Looping `slip` to `titles.length` and printing `null` for the unused slots.
- Incrementing `count` before the assignment, so the first title lands in the wrong slot.
- Joining the slip with `+` inside the loop. The letters match and the copies are the part you do not see.
- Comparing cards or ids with `==` and rejecting a member whose id was built at runtime.
- Writing `titles[count]` when `count` is already 3. The method returns `false` instead.
- Leaving `titles` public so `main` can store a fourth title and ignore `borrow`.

## Summary

- **One type.** The card holds the name, the id, the shelf, and the count. `main` calls actions.
- **A fixed shelf.** Three slots. `borrow` returns false when `count` has reached the length.
- **The slip.** A `StringBuilder` appends only the used titles. The return is a `String`.
- **The id.** `sameId` uses `equals`. `==` asks whether you are holding the same object.
- **Both hides.** The array is private, and the caller says `borrow` instead of writing a slot.

Next, an abstract class is the parent you do not construct. The library card stayed a normal class, because a half-written parent was not needed to issue one card.

## Practice

1. Meera's card borrows Java, then SQL, then DSA, then OS. What does the last `borrow` return, and what does `slip` show after it?

:::answer
The last borrow returns false. The shelf length is 3, and Java, SQL, and DSA already fill it. slip still shows Meera L18 | Java | SQL | DSA. OS is not stored. The method returns before the assignment, so the array is not written past the end.
:::

2. Card `a` is `new LibraryCard("Meera", "L18")` and card `c` is `new LibraryCard("Meera", new String("L18"))`. What do `a == c` and `a.sameId(c)` print?

:::answer
a == c prints false because the two variables point at two objects. a.sameId(c) prints true because equals compares the characters L18. new String makes an object that is not the pooled literal, which is why == on the ids would be the wrong test. The desk wants the letters.
:::

## Interview Q&A

:::qa
Why is the shelf an array of length 3 and not a growing list?
---
This project only uses what the earlier chapters taught. An array has a fixed length, so the card can hold three titles and must refuse a fourth. borrow checks count against titles.length and returns false instead of writing past the end. A growing list is a later chapter. Using one here would pretend you already have it. The false return is the full shelf.
:::

:::qa
Why does slip use a StringBuilder?
---
Each plus in a loop builds a new String and copies the text so far. Three titles hide the cost, and the habit is still the one the StringBuilder chapter warned about. append writes into one buffer. toString copies out once, and that String is what the screen prints. StringBuffer would add a lock this single-threaded desk does not need. The returned value is a String because the caller should not keep editing the buffer.
:::

:::qa
Why is == the wrong membership test?
---
== asks whether two variables point at one object. Two LibraryCard objects from two new calls are never the same object, even when both ids are L18. new String("L18") is also a different object from the literal, so == on the ids can fail while the letters match. sameId calls equals, which walks the characters. That is the check a desk means by "same member".
:::

:::qa
What does the caller not get to do?
---
The caller does not write titles[i] and does not read the unused null slots. borrow and slip are the actions. The array, the count, and the decision to stop at three stay inside the class. That is abstraction. private on the fields is encapsulation, so main cannot sneak a fourth title in. Both are in this card on purpose.
:::

:::qa
What happens if slip loops to titles.length on a new card?
---
count is 0 and the three slots are null. A loop to titles.length would append those nulls and the slip would show the word null three times. The loop condition is i < count so only borrowed titles appear. On a brand new card the loop body does not run, and the line is the name and the id alone.
:::
