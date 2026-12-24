---
title: StringBuilder
slug: string-builder
section: java-core
description: StringBuilder keeps a buffer you can change, so a loop does not build a new String on every pass.
tags: [stringbuilder, stringbuffer, append]
template: concept
---

## Why it matters

Building a list of names inside a loop with `plus = plus + name` copies every character accumulated so far into a brand-new `String` on every iteration. With three names you won't notice; with a few hundred, you create mountains of temporary garbage objects—the output looks fine, so the bug is wasted memory and time, not a wrong answer.

In interviews, you are expected to explain why `+` allocates copies in a loop, how `length()` differs from `capacity()`, and when `StringBuffer` is needed for thread safety.

Where you'll see this in a real job: generating a multi-line order receipt or CSV row inside a loop over order items.

## Definition

**`StringBuilder`** is a mutable character buffer that lets you modify text in place using `append`, `insert`, `delete`, and `reverse` without creating a new object on every edit. When you finally need an immutable `String`, call `.toString()`.

Tiny example: `new StringBuilder().append("chai").append(" 20").toString()` produces the `String` `"chai 20"`.

## How it works

### Why the loop copies

Because `String` is immutable, `plus = plus + name` cannot edit `plus` in place—it allocates a new `String` containing all previous text plus `name`, points `plus` at it, and leaves the old `String` for garbage collection. (A single one-line greeting with `+` is fine; the problem is repeating `+=` inside a loop.)

`StringBuilder`, on the other hand, maintains an internal character buffer and tracks how many slots are used. Calling `append` writes directly into the spare slots in the same object—one buffer, many edits, and one `.toString()` at the end.

### length and capacity

`length()` is the number of characters currently stored, while `capacity()` is the total buffer size before it needs to resize. `new StringBuilder()` starts at `length() == 0` and `capacity() == 16`. After appending `"samosa"`, `length()` is `6` and `capacity()` stays `16`.

When an append exceeds the current capacity, the JDK grows the buffer using `(oldCapacity * 2) + 2` (so `16` grows to `34`). Calling `new StringBuilder("idli")` sets the initial capacity to `4 + 16 = 20`. You can also call `ensureCapacity(...)` upfront if you know you're building a huge string, though it grows automatically either way. Remember: `toString()` copies only `length()` characters, never the unused spare capacity.

### The edits

`append(...)` adds to the end, `insert(index, text)` shifts existing characters right to make room, `delete(start, end)` removes `[start, end - 1]` (exclusive end, just like `substring`), and `reverse()` flips the buffer in place. Every one of these mutates the same `StringBuilder` object—unlike `String` methods, which always return a new object.

Calling `toString()` does **not** clear the builder; you can keep appending afterward and call `toString()` again later.

### String, StringBuilder, and StringBuffer

`StringBuffer` has the exact same methods as `StringBuilder`, except every method is `synchronized` (locked) so multiple threads can safely share one buffer without corrupting it. On a single thread, that lock is pure overhead, so prefer `StringBuilder` unless two threads actually share the same buffer.

| | String | StringBuilder | StringBuffer |
| --- | --- | --- | --- |
| What it is | Immutable text | Mutable buffer, no lock | Mutable buffer, with a lock |
| Syntax | `"chai" + " 20"` | `box.append("chai")` | `box.append("chai")` |
| When to use | Names, IDs, constants that won't change | Building text in a loop on one thread | A buffer genuinely shared across threads |
| Performance or memory | Allocates a new object on each join | Writes in place using spare capacity | Same edits, plus synchronization overhead |
| Common pitfall | Using `+` inside a loop | Forgetting `.toString()` when a `String` is needed | Using it on a single thread out of habit |

Which one should you pick? Use `String` for fixed text, `StringBuilder` for loops/dynamic building on one thread, and `StringBuffer` only when multiple threads mutate the same buffer.

Note on passing a `StringBuilder` into a method: Java passes a copy of the reference, so `append()` inside the method mutates the caller's buffer, whereas reassigning `box = new StringBuilder()` only points the local parameter at a new buffer.

## Example

Here we join three names—first with `+` and then with `StringBuilder`. Guess both output lines and whether `equals` returns `true`.

```java JoinNames.java run
public class JoinNames {
    public static void main(String[] args) {
        // + builds a new String each pass; append keeps one buffer
        String[] names = {"Meera", "Rahul", "Aman"};
        String plus = "";
        for (int i = 0; i < names.length; i++) {
            if (i > 0) {
                plus = plus + ", ";
            }
            plus = plus + names[i];
        }
        StringBuilder box = new StringBuilder();
        for (int i = 0; i < names.length; i++) {
            if (i > 0) {
                box.append(", ");
            }
            box.append(names[i]);
        }
        System.out.println(plus);
        System.out.println(box.toString());
        System.out.println(plus.equals(box.toString()));
    }
}
```

**Expected output**

```output
Meera, Rahul, Aman
Meera, Rahul, Aman
true
```

Both produce the exact same text (`equals` is `true`), so a tiny 3-item test hides the hidden cost: `+` allocated a new `String` on every pass, whereas `append` wrote directly into `box`. Keep `+` for simple one-line expressions and use `StringBuilder` inside loops.

Next, `insert`, `delete`, `append`, and `reverse` all edit a single `StringBuilder` in place. Guess the three output lines.

```java EditSlip.java run
public class EditSlip {
    public static void main(String[] args) {
        // insert, delete, and reverse edit this buffer
        StringBuilder slip = new StringBuilder("paneer");
        slip.insert(0, "extra ");
        System.out.println(slip.toString());
        slip.delete(0, 6);
        slip.append(" roll");
        System.out.println(slip.toString());
        slip.reverse();
        System.out.println(slip.toString());
    }
}
```

**Expected output**

```output
extra paneer
paneer roll
llor reenap
```

`insert(0, "extra ")` shifts `"paneer"` right, and `delete(0, 6)` removes those 6 characters (`0` through `5`, end exclusive) to leave `"paneer"`. `append(" roll")` adds to the end, and `reverse()` flips the buffer in place—all on the same object.

In this capacity example, `capacity()` is the allocated room while `length()` is the stored text, and `StringBuffer` shows the same API with synchronization.

```java CapacityNote.java run
public class CapacityNote {
    public static void main(String[] args) {
        // capacity is the room; length is how much text sits in it
        StringBuilder box = new StringBuilder();
        System.out.println(box.capacity());
        box.append("samosa");
        System.out.println(box.length());
        System.out.println(box.capacity());
        box.append("0123456789!");
        System.out.println(box.length());
        System.out.println(box.capacity());
        StringBuilder named = new StringBuilder("idli");
        System.out.println(named.capacity());
        StringBuffer twin = new StringBuffer();
        twin.append("gate");
        twin.append(" A");
        System.out.println(twin.toString());
    }
}
```

**Expected output**

```output
16
6
16
17
34
20
gate A
```

An empty `StringBuilder` starts with capacity `16` and length `0`. Appending `"samosa"` uses `6` slots while capacity stays `16`; appending 11 more characters pushes length to `17`, which triggers a resize to `(16 * 2) + 2 = 34`. `new StringBuilder("idli")` starts at `4 + 16 = 20`, and `StringBuffer` produces `"gate A"` identically (with unnecessary lock overhead on a single thread).

### Try it yourself

A `StringBuilder` holds `"idli"`. You call `append(" vada")` and then print `toString()` twice with no edits in between. What are both lines?

:::answer
Both lines print `idli vada`. Calling `toString()` copies the current buffer into a `String` without clearing the builder, so the second `toString()` still sees `"idli vada"`.
:::

## Common mistakes

- Concatenating in a loop with `plus = plus + name` because a 3-item test looked fast enough.
- Confusing `capacity()` (buffer room) with `length()` (characters stored).
- Passing a `StringBuilder` directly where a `String` is expected without calling `.toString()`.
- Treating `delete(start, end)` as inclusive on `end`: just like `substring`, `end` is exclusive.
- Using `StringBuffer` on a single thread out of habit instead of `StringBuilder`.
- Thinking `append()` returns a brand-new `StringBuilder` that must be reassigned: it mutates the existing buffer in place and returns `this` only for method chaining.

## Summary

- **Mutable buffer:** `append`, `insert`, `delete`, and `reverse` all edit the same `StringBuilder` in place.
- **Avoid loop copies:** `plus = plus + name` inside a loop allocates a new `String` on every iteration, whereas `StringBuilder` reuses one buffer.
- **Length vs capacity:** `length()` is the character count in use; `capacity()` is the buffer size, growing via `(old * 2) + 2`.
- **`toString()`:** Returns an immutable `String` snapshot without clearing the builder.
- **Thread safety:** `StringBuffer` has the same API with `synchronized` locks; use `StringBuilder` on a single thread.

Next, you will learn **Methods**, which let you name a reusable block of code, pass inputs in, and return a result.

## Practice

1. `String line = "";` is concatenated in a loop over `{"chai", "idli"}` using `line = line + item;`. What is in `line` after the loop, and how many new `String` objects did the assignments create (excluding the two literals)?

:::answer
`line` holds `"chaiidli"`. The first assignment creates `"chai"` and the second copies it into `"chaiidli"`—two new `String` objects total—whereas `StringBuilder` appends both into one buffer and calls `toString()` once.
:::

2. A `StringBuilder` has `length()` 6 and `capacity()` 16, and you append one character. What are `length()` and `capacity()` afterward?

:::answer
`length()` becomes `7` and `capacity()` stays `16`, because `7` still fits in the initial 16-slot buffer. Capacity only jumps to `34` once length exceeds `16` (at 17).
:::

## Interview Q&A

:::qa
Why does + copy inside a loop when a single + expression is fine?
---
Because `String` is immutable, `plus = plus + name` inside a loop allocates a new `String` and copies all accumulated characters on every pass. A single expression like `"Hello, " + name` only allocates once, whereas a loop repeats that copy `N` times—`StringBuilder` avoids this by appending into one mutable buffer.
:::

:::qa
What is the difference between length() and capacity() in StringBuilder?
---
`length()` is the number of characters currently stored, while `capacity()` is the total buffer size before resizing. An empty `StringBuilder` starts at `length() == 0` and `capacity() == 16`; when `length()` exceeds `16`, capacity grows via `(oldCapacity * 2) + 2` (to `34`), and `toString()` copies only `length()` characters.
:::

:::qa
When would you pick StringBuffer instead of StringBuilder?
---
Pick `StringBuffer` only when multiple threads share and mutate the same buffer, because its methods are `synchronized`. On a single thread, that synchronization is unnecessary overhead, so `StringBuilder` is the right choice.
:::

:::qa
Does toString() clear the StringBuilder?
---
No. `toString()` copies the current characters into a new immutable `String` and leaves the buffer intact, so subsequent `append()` calls build on what is already there. (To clear a buffer, call `setLength(0)` or create a new `StringBuilder`.)
:::

:::qa
Why does delete(0, 6) remove indexes 0 through 5 instead of starting at 1?
---
Indexes are 0-based and the end index is exclusive, matching `substring(start, end)`. So `delete(0, 6)` removes the first six characters (indexes `0` through `5`) in place.
:::
