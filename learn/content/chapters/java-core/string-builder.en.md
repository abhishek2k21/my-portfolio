---
title: StringBuilder
slug: string-builder
section: java-core
description: StringBuilder provides a mutable character buffer so loops can assemble text in place without allocating a new String every pass.
tags: [stringbuilder, stringbuffer, append]
template: concept
---

## Why it matters

Building a CSV row or receipt inside a loop with `plus = plus + name` copies every character accumulated so far into a brand-new `String` on every iteration—generating mountains of temporary garbage objects under load.

Where you'll see this in a real job: formatting multi-line logs, CSV exports, or dynamic SQL/query strings inside loops, and choosing `StringBuilder` vs `StringBuffer` in interviews.

## Definition

**`StringBuilder`** is a mutable character buffer that edits text in place via `append`, `insert`, `delete`, and `reverse`, converting to an immutable `String` at the end with `.toString()`.

## How it works

### 1. In-Place Buffer vs Loop Copies

Because `String` is immutable, `s = s + item` allocates a new object on each loop pass. `StringBuilder` writes into spare slots inside one internal buffer and resizes only when needed.

### 2. `length()` vs `capacity()`

- **`length()`:** Number of characters currently stored.
- **`capacity()`:** Total allocated buffer size. `new StringBuilder()` starts at `16`; `new StringBuilder("idli")` starts at `4 + 16 = 20`. When exceeded, capacity grows via `(oldCapacity * 2) + 2` (e.g., `16` -> `34`).
- **`toString()`:** Copies only `length()` characters into a `String` without clearing the builder.

### 3. `String` vs `StringBuilder` vs `StringBuffer`

| | `String` | `StringBuilder` | `StringBuffer` |
| --- | --- | --- | --- |
| Mutability | Immutable | Mutable, unsynchronized | Mutable, `synchronized` |
| Best for | Constants, keys, fixed text | Loops/dynamic text on one thread | Buffer shared across threads |
| Overhead | New object per concatenation | Fast in-place edits | Lock overhead on every call |
| Common pitfall | Using `+` inside a loop | Forgetting `.toString()` | Using it on one thread out of habit |

Which one should you pick? Use `String` for fixed text, `StringBuilder` by default for building text in loops, and `StringBuffer` only when multiple threads mutate the same buffer.

## Example

First, compare `+` vs `StringBuilder` when joining names in a loop.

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

- Output is identical, but `box.append(...)` avoided intermediate `String` allocations on every pass.

Next, mutate a buffer in place with `insert`, `delete` (exclusive end), `append`, and `reverse`.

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

- `delete(0, 6)` removes indexes `0` through `5`, leaving `"paneer"`.

Finally, inspect `length()`, `capacity()` growth (`16` -> `34`), and `StringBuffer`.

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

- Crossing capacity `16` (at length `17`) resizes the buffer to `(16 * 2) + 2 = 34`.

### Try it yourself

A `StringBuilder` holds `"idli"`. You call `append(" vada")` and print `toString()` twice. What prints?

:::answer
Both lines print `idli vada`, because `toString()` snapshots the buffer into a `String` without clearing the `StringBuilder`.
:::

## Common mistakes

- **Using `+` inside loops:** Creates unnecessary temporary `String` objects on every iteration.
- **Confusing `length()` and `capacity()`:** `length()` is stored characters; `capacity()` is allocated buffer room.
- **Treating `delete(start, end)` as inclusive:** Just like `substring`, `end` is exclusive.
- **Using `StringBuffer` on a single thread:** Adds `synchronized` lock overhead for no benefit.

## Summary

- `StringBuilder` mutates one character buffer in place (`append`, `insert`, `delete`, `reverse`).
- Use `StringBuilder` instead of `+` inside loops to avoid O(n²) temporary `String` allocations.
- `length()` tracks characters stored; `capacity()` starts at `16` and grows via `(old * 2) + 2`.
- `.toString()` returns an immutable `String` without clearing the builder.
- `StringBuffer` is the `synchronized` thread-safe equivalent; prefer `StringBuilder` on a single thread.

Next, you will organize reusable logic into **Methods** with parameters and return values.

## Practice

1. A `StringBuilder` has `length() == 6` and `capacity() == 16`, and you append one character. What are `length()` and `capacity()` afterward?

:::answer
`length()` becomes `7` and `capacity()` stays `16`, since `7 <= 16`. It only resizes to `34` once `length()` exceeds `16`.
:::

## Interview Q&A

:::qa
Why is StringBuilder preferred over + in loops?
---
`String` is immutable, so `+` inside a loop allocates a new `String` and copies all accumulated characters on every pass. `StringBuilder` appends into one mutable buffer in place.
:::

:::qa
What is the difference between length() and capacity() in StringBuilder?
---
`length()` is the number of characters currently in the buffer, while `capacity()` is the total allocated size before resizing (default `16`, growing via `(old * 2) + 2`).
:::

:::qa
When would you use StringBuffer instead of StringBuilder?
---
Only when multiple threads share and mutate the same buffer, since `StringBuffer` methods are `synchronized`. On a single thread, `StringBuilder` avoids that lock overhead.
:::

:::qa
Does calling toString() clear the StringBuilder?
---
No. `toString()` copies the current `length()` characters into a new `String` and leaves the buffer intact.
:::
