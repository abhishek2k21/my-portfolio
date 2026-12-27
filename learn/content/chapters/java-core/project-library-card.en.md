---
title: Project: Library Card
slug: project-library-card
section: java-core
description: One card holds a name, an id, and up to three titles. The slip is built in one buffer. The id matches with equals.
tags: [project, strings, classes]
template: concept
---

## Why it matters

When a student walks up to a library desk, the desk does not keep their name in one loose variable and their borrowed books in another method's local array. All of that state belongs together on one card that can be passed around: issue it, borrow a title, print a slip, and verify whether two forms belong to the same member.

If you leave that logic scattered in `main`, a fourth book silently overwrites a slot or crashes with an index error, and an id check written with `==` rejects a real member whose id was built at runtime. Putting fields, a fixed-size shelf, a `StringBuilder` loop, and `equals` into one cohesive class ties together everything from the last ten chapters.

## Definition

This mini-project models a single `LibraryCard` class. Each card stores a `name`, an `id`, and up to three borrowed book titles. Calling `borrow(title)` adds a book if a slot is open and returns `true` or `false`; `slip()` builds and returns one formatted summary line; and `sameId(other)` compares member ids by their characters.

For example, Meera with id `L18` who borrows Java and SQL produces the slip `Meera L18 | Java | SQL`.

## How it works

### Designing the card's state

Start with the fields and lock down what should never change from outside. Both `name` and `id` are `private final` because once a card is issued, the member's identity on that card stays fixed—and the constructor rejects `null` or blank (`isBlank()`) values with `IllegalArgumentException` so an empty card can never exist.

The shelf `titles` is a `private final String[]` of length `3`. Why an array instead of a growing list? Because we haven't introduced `ArrayList` yet, and a fixed-size shelf forces you to handle a full-shelf limit cleanly. Alongside the array, `count` starts at `0` and tracks how many slots are actually occupied. Remember: `titles.length` is always `3`, even when `0` books are borrowed, so `count` is what stops `slip()` from printing `null` for empty slots.

### Encapsulating `borrow`, building `slip`, and checking `sameId`

`borrow(String title)` is the only way to add a book to the shelf. First it rejects a `null` or blank (`isBlank()`) `title` with `IllegalArgumentException`, then checks `if (count == titles.length)` and returns `false` right away—no out-of-bounds write. Otherwise it places the title at `titles[count]`, increments `count`, and returns `true`. Notice the order: if you incremented `count` before assigning, you would skip slot `0` and crash on the third book. The caller just asks `borrow("Java")` and gets a boolean; it never touches the `titles` array directly.

`slip()` builds the printed line using a `StringBuilder`. Joining strings with `line = line + title` inside a loop allocates a fresh `String` copy on every iteration. Appending `name`, `" "`, `id`, and then each `" | "` + `titles[i]` into a single `StringBuilder` edits one buffer and calls `toString()` once at the end. We avoid `StringBuffer` here because its synchronization lock is unnecessary overhead on a single-threaded desk, and we return a `String` so the caller cannot mutate our buffer.

Finally, `sameId(LibraryCard other)` uses `id.equals(other.id)` instead of `==`. Two `LibraryCard` objects from separate `new` calls live at different addresses, so `a == b` is always `false`. Even worse, `new String("L18")` creates a separate `String` object outside the string pool, so `id == other.id` would fail even when the characters are identical.

| | `==` | `equals` |
| --- | --- | --- |
| What it is | Same object in memory | Same sequence of characters |
| Syntax | `a == b` | `id.equals(other.id)` |
| When to use | Checking if two variables point to the exact same card | Checking if two cards share the same membership id |
| Performance or memory | One reference comparison | Walks the characters |
| Common pitfall | `true` for pooled literals, `false` for `new String` | Calling it on a `null` id |

| | `String` | `StringBuilder` | `StringBuffer` |
| --- | --- | --- | --- |
| What it is | The finished immutable slip | The mutable buffer that builds it | The same buffer with a thread lock |
| Syntax | Return value of `toString()` | `line.append(title)` | `append` with synchronization |
| When to use | Handing the final line to the screen | Building the line in `slip()`'s loop | Only when two threads share one buffer |
| Performance or memory | Allocates a new object on `+` in a loop | Edits in one buffer | Same edits, plus lock overhead |
| Common pitfall | `slip = slip + title` on every book | Forgetting `toString()` at the end | Paying lock cost on single-threaded code |

## Example

### How all the pieces connect into one build

The four standalone programs below build on the same `LibraryCard` class—each creates its own `LibraryCard` instance(s) in `main` to demonstrate one aspect:
1. **`IssueCard`** creates a valid card with constructor checks and prints its initial empty slip.
2. **`BorrowSlip`** creates a card, calls `borrow(...)` across the 3-book cap, and builds the final receipt with `StringBuilder`.
3. **`SameReader`** checks whether two card objects belong to the same member by comparing IDs with `.equals()` (never `==`).
4. **`InvalidCardInput`** feeds bad inputs (`"   "`, `null`) into the same class to prove the guardrails reject corrupt state before it enters.

First, trace a freshly issued card with zero books borrowed.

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
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("Name cannot be null or blank");
        }
        if (id == null || id.isBlank()) {
            throw new IllegalArgumentException("ID cannot be null or blank");
        }
        this.name = name;
        this.id = id;
    }

    boolean borrow(String title) {
        if (title == null || title.isBlank()) {
            throw new IllegalArgumentException("Title cannot be null or blank");
        }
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
        return other != null && id.equals(other.id);
    }
}
```

**Expected output**

```output
Meera L18
```

- Because `count` starts at `0`, the `for` loop (`i < count`) runs zero times. All three slots in `titles` hold `null`, and `slip()` neatly skips them.

Next, borrow four titles on a three-slot shelf and watch how the fourth request behaves.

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
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("Name cannot be null or blank");
        }
        if (id == null || id.isBlank()) {
            throw new IllegalArgumentException("ID cannot be null or blank");
        }
        this.name = name;
        this.id = id;
    }

    boolean borrow(String title) {
        if (title == null || title.isBlank()) {
            throw new IllegalArgumentException("Title cannot be null or blank");
        }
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
        return other != null && id.equals(other.id);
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

- Java, SQL, and DSA fill slots `0`, `1`, and `2`, bumping `count` to `3`. When `"OS"` arrives, `count == titles.length` is true, so `borrow` returns `false` before touching the array.

Finally, test identity (`==`) versus id matching (`sameId`) when an id is built with `new String`.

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
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("Name cannot be null or blank");
        }
        if (id == null || id.isBlank()) {
            throw new IllegalArgumentException("ID cannot be null or blank");
        }
        this.name = name;
        this.id = id;
    }

    boolean borrow(String title) {
        if (title == null || title.isBlank()) {
            throw new IllegalArgumentException("Title cannot be null or blank");
        }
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
        return other != null && id.equals(other.id);
    }
}
```

**Expected output**

```output
false
true
true
```

- `a == b` is `false` because they are two separate `LibraryCard` instances on the heap. `a.sameId(b)` and `a.sameId(c)` both return `true` because `equals` compares the characters `"L18"`, even though `c`'s id is a non-pooled `new String("L18")`.

Also check what happens when someone passes a blank `name` or a `null` book `title`: `LibraryCard` fails fast with `IllegalArgumentException`.

```java InvalidCardInput.java run
public class InvalidCardInput {
    public static void main(String[] args) {
        // null or blank name, id, and book title are rejected immediately
        try {
            new LibraryCard("   ", "L18");
        } catch (IllegalArgumentException e) {
            System.out.println("Rejected: " + e.getMessage());
        }
        LibraryCard card = new LibraryCard("Meera", "L18");
        try {
            card.borrow(null);
        } catch (IllegalArgumentException e) {
            System.out.println("Rejected: " + e.getMessage());
        }
    }
}

class LibraryCard {
    private final String name;
    private final String id;
    private final String[] titles = new String[3];
    private int count;

    LibraryCard(String name, String id) {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("Name cannot be null or blank");
        }
        if (id == null || id.isBlank()) {
            throw new IllegalArgumentException("ID cannot be null or blank");
        }
        this.name = name;
        this.id = id;
    }

    boolean borrow(String title) {
        if (title == null || title.isBlank()) {
            throw new IllegalArgumentException("Title cannot be null or blank");
        }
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
        return other != null && id.equals(other.id);
    }
}
```

**Expected output**

```output
Rejected: Name cannot be null or blank
Rejected: Title cannot be null or blank
```

- Checking `null` and `isBlank()` in the constructor and `borrow` guarantees every card on the desk has a real member name, id, and book title.

### Try it yourself

Suppose Meera's card (`id = "L18"`) currently holds only `"Java"`. What does `slip()` return, and what does `sameId` return when compared against another card with id `"L18"`?

:::answer
`slip()` returns `Meera L18 | Java`. Calling `sameId` against another card whose id is `"L18"` returns `true`, even if that card is a separate object with a slightly different name, whereas `==` between the two cards returns `false`.
:::

## Common mistakes

- Looping `slip()` up to `titles.length` instead of `count`, which prints `null` for every unused slot on the shelf.
- Incrementing `count` before `titles[count] = title`, which skips index `0` and throws `ArrayIndexOutOfBoundsException` on the third book.
- Concatenating the slip with `+` inside the loop instead of using a `StringBuilder`.
- Comparing cards or ids with `==`, which falsely rejects a member whose id was created with `new String(...)` or read from input.
- Leaving `titles` non-private so external code can overwrite slots directly and bypass the three-book limit in `borrow`.

## Summary

- `LibraryCard` groups `name`, `id`, the fixed `titles` array, and `count` into one encapsulated type.
- `borrow` guards the three-slot array by checking `count == titles.length` and returning `false` when full.
- `slip` uses a single `StringBuilder` to append only the `count` borrowed titles and returns an immutable `String`.
- `sameId` compares id characters with `equals` instead of comparing object references with `==`.
- Keeping `titles` private forces callers to go through `borrow`, hiding the array mechanics behind a clean action.

## Practice

1. Meera's card borrows `"Java"`, then `"SQL"`, then `"DSA"`, then `"OS"`. What does the last `borrow` return, and what does `slip()` show after it?

:::answer
The last `borrow` returns `false`. The shelf length is `3`, and Java, SQL, and DSA already fill it. `slip()` still shows `Meera L18 | Java | SQL | DSA` because `borrow` returns before touching the array.
:::

2. Card `a` is `new LibraryCard("Meera", "L18")` and card `c` is `new LibraryCard("Meera", new String("L18"))`. What do `a == c` and `a.sameId(c)` print?

:::answer
`a == c` prints `false` because the two variables point to two distinct objects on the heap. `a.sameId(c)` prints `true` because `equals` compares the characters `"L18"`, even when one id is not the pooled literal.
:::

## Interview Q&A

:::qa
Why is the shelf an array of length 3 instead of a growing list?
---
This project intentionally builds with only the core types covered so far. An array has a fixed length of `3`, so `borrow` must check `count` against `titles.length` and return `false` when full instead of writing past the end.
:::

:::qa
Why does `slip()` use a `StringBuilder` instead of `+` or `StringBuffer`?
---
Using `+` in a loop allocates a new `String` copy on every iteration. `StringBuilder` mutates a single buffer and copies out once in `toString()`. `StringBuffer` adds synchronization lock overhead that this single-threaded desk does not need.
:::

:::qa
Why is `==` the wrong test for matching member ids?
---
`==` checks whether two references point to the exact same object in memory. Two `LibraryCard` objects are always distinct, and a runtime-built `new String("L18")` is a different object from the pooled literal `"L18"`. Calling `equals` compares the actual characters.
:::

### Say this in the interview:

- "Validate inputs like `null` or blank `name`, `id`, and `title` right at the constructor and method boundary so corrupt data never enters state."
- "Compare string identifiers with `Objects.equals` or `.equals()` rather than `==` so logically equal IDs match reliably."
- "Assemble multi-part output lines with `StringBuilder` inside loops instead of repeated string concatenation."
