---
title: StringBuilder
slug: string-builder
section: java-core
description: StringBuilder provides a mutable character buffer so loops can assemble text in place without allocating a new String every pass.
tags: [stringbuilder, stringbuffer, append]
template: concept
---

## Why it matters

Suppose you join 1,000 names inside a `for` loop with `plus = plus + name`. Because `String` is immutable, Java cannot append in place. On every pass it allocates a new `String`, copies all old characters, adds the new name, and drops the old object for GC.

That turns a tiny loop into `1 + 2 + ... + N` copies—O(n²) work and lots of garbage. `StringBuilder` fixes this with one resizable buffer you edit in place.

## Definition

**`StringBuilder`** is a mutable character sequence in Java that lets you modify text in place using methods like `append`, `insert`, `delete`, and `reverse` without creating a new object on every edit. Once you finish assembling the text, calling `.toString()` snapshots the buffer into a standard immutable `String`.

## How it works

### One mutable buffer instead of loop copies

Think of `StringBuilder` like a whiteboard with extra blank space on the right, whereas `String` is a printed page. When you call `box.append(name)`, `StringBuilder` simply writes the new characters into the spare slots at the end of its internal array. It only allocates a larger array and copies when those spare slots run out.

### Tracking `length()` vs `capacity()`

It is easy to mix these two up, so keep them distinct:
- `length()` tells you how many characters are **currently stored** in the buffer.
- `capacity()` tells you the **total allocated slots** in the internal array before a resize is needed.

By default, `new StringBuilder()` allocates `16` slots. If you pass an initial string like `new StringBuilder("idli")`, Java allocates `4 + 16 = 20` slots. Whenever an `append` pushes `length()` past `capacity()`, OpenJDK's `StringBuilder` typically grows the buffer to `(oldCapacity * 2) + 2` (an implementation detail, so `16` jumps to `34`)—or directly to at least the new required length when a single large append needs more (for example, appending 100 characters into a 16-slot buffer jumps capacity to `>= 100`, not `34`). Calling `.toString()` copies only the `length()` active characters into a `String` and leaves the `StringBuilder` intact.

### Comparing `String`, `StringBuilder`, and `StringBuffer`

| | `String` | `StringBuilder` | `StringBuffer` |
| --- | --- | --- | --- |
| Mutability | Immutable | Mutable, unsynchronized | Mutable, `synchronized` |
| Best fit | Constants, keys, fixed text | Loops and dynamic text on one thread | Buffer shared across threads |
| Overhead | New object per concatenation | Fast in-place edits | Lock overhead on every call |
| Common pitfall | Using `+` inside a loop | Forgetting `.toString()` | Using it on one thread out of habit |

Use `String` for fixed text. Default to `StringBuilder` whenever you build text in loops or multiple steps. Save `StringBuffer` for rare cases where two threads share one buffer. Also remember: `StringBuilder` does **not** override `Object.equals()`, so `sb1.equals(sb2)` checks object identity (`==`) rather than text content—convert with `.toString().equals(...)` first.

## Example

First, compare `+` against `StringBuilder` when joining an array of names.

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

Both produce `"Meera, Rahul, Aman"`, and `plus.equals(box.toString())` is `true`, but `box` reused one internal buffer instead of throwing away intermediate `String` objects on every pass.

Next, watch how `insert`, `delete`, `append`, and `reverse` mutate the same buffer directly.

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

Notice `slip.delete(0, 6)` removes indexes `0` through `5` (`"extra "`), leaving `"paneer"`—just like `substring`, the end index is exclusive. And unlike `String` methods, you do not need to write `slip = slip.reverse();` because `slip` itself is mutated in place.

Finally, watch `length()` and `capacity()` as the buffer crosses `16`, along with a `StringBuffer` example.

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

Trace the numbers: `"samosa"` uses `6` of the `16` slots, so `capacity()` stays `16`. Appending `"0123456789!"` (11 characters) brings `length()` to `17`, which overflows `16` and triggers OpenJDK's resize formula `(16 * 2) + 2 = 34` (whereas appending 100 characters at once would jump capacity to `>= 100`).

Watch out for one classic trap: **`StringBuilder` does NOT override `Object.equals()`**, so `a.equals(b)` compares object references (`==`), not characters. Compare via `a.toString().equals(b.toString())` instead:

```java BuilderEquals.java run
public class BuilderEquals {
    public static void main(String[] args) {
        // StringBuilder inherits Object.equals() -> checks identity, not text
        StringBuilder a = new StringBuilder("java");
        StringBuilder b = new StringBuilder("java");
        System.out.println(a.equals(b));
        System.out.println(a.toString().equals(b.toString()));
    }
}
```

**Expected output**

```output
false
true
```

### Try it yourself

A `StringBuilder` holds `"idli"`. You call `append(" vada")` and then print `toString()` twice. What prints?

:::answer
Both lines print `idli vada`. Calling `toString()` reads the current `length()` characters into a new `String` without clearing or modifying the `StringBuilder`.
:::

## Common mistakes

- Concatenating `String` with `+` inside a loop instead of `StringBuilder`, creating O(n²) temporary allocations.
- Mixing up `length()` (characters currently stored) with `capacity()` (total allocated buffer room).
- Assuming `delete(start, end)` includes `end`, when `end` is actually exclusive just like in `substring`.
- Calling `sb1.equals(sb2)` directly—`StringBuilder` inherits `Object.equals()` (reference identity), so two builders with identical text return `false`; compare `sb1.toString().equals(sb2.toString())` instead.
- Reaching for `StringBuffer` on a single-threaded task, which pays `synchronized` lock overhead on every `append` for zero benefit.

## Summary

- `StringBuilder` edits text in place inside a single mutable buffer using `append`, `insert`, `delete`, and `reverse`.
- Using `StringBuilder` instead of `+` inside loops avoids O(n²) temporary `String` allocations and copies.
- `length()` counts stored characters, while `capacity()` starts at `16` (or `initial.length() + 16`) and typically grows in OpenJDK via `(oldCapacity * 2) + 2` (or to `>= newLength` for large appends like 100 characters).
- Calling `.toString()` snapshots the current characters into an immutable `String` without clearing the builder—and use `a.toString().equals(b.toString())` to compare text, because `StringBuilder.equals()` checks reference identity.
- `StringBuffer` is the thread-safe `synchronized` counterpart; prefer `StringBuilder` for normal single-threaded code.

## Practice

1. A `StringBuilder` currently has `length() == 6` and `capacity() == 16`, and you append one character. What are `length()` and `capacity()` afterward?

:::answer
`length()` becomes `7` and `capacity()` stays `16`, because `7` still fits inside `16`. In OpenJDK, the buffer only resizes (to `34` for small overflows, or `>= newLength` for large appends) once `length()` exceeds `16`.
:::

## Interview Q&A

:::qa
Why is StringBuilder preferred over + in loops?
---
Because `String` is immutable, `s = s + item` inside a loop allocates a new `String` and copies every previously accumulated character on every iteration. `StringBuilder` writes into one mutable buffer in place, keeping the loop linear.
:::

:::qa
What is the difference between length() and capacity() in StringBuilder?
---
`length()` is the number of characters currently stored in the buffer, whereas `capacity()` is the total number of slots allocated before a resize is triggered (defaulting to `16`; in OpenJDK it grows via `(oldCapacity * 2) + 2` for small overflows, or directly to `>= newLength` such as `>= 100` for a 100-character append).
:::

:::qa
When would you use StringBuffer instead of StringBuilder?
---
Only when multiple threads share and mutate the same buffer concurrently, because `StringBuffer` methods are `synchronized`. On a single thread, `StringBuilder` avoids unnecessary lock overhead and is faster.
:::

:::qa
Does calling toString() clear the StringBuilder?
---
No. `toString()` copies the current `length()` characters into a new immutable `String` and leaves the `StringBuilder` buffer untouched.
:::

:::qa
Why does sb1.equals(sb2) return false even when both hold the same text?
---
`StringBuilder` does not override `Object.equals()`, so `equals()` checks reference identity (`==`), not characters. Call `sb1.toString().equals(sb2.toString())` (or `CharSequence.compare(sb1, sb2) == 0`) to compare text content.
:::

### Say this in the interview:

- "Repeated `+` concatenation inside a loop copies characters on every step (`O(n^2)`), whereas `StringBuilder.append` mutates one resizable buffer in amortized `O(n)`."
- "`StringBuilder` does not override `Object.equals()`, so compare built text via `a.toString().equals(b.toString())` or `CharSequence.compare`."
- "Prefer `StringBuilder` for single-threaded string assembly and avoid synchronized `StringBuffer` unless legacy APIs require it."
