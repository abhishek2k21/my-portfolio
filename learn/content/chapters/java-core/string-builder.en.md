---
title: StringBuilder
slug: string-builder
section: java-core
description: StringBuilder keeps a buffer you can change, so a loop does not build a new String on every pass.
tags: [stringbuilder, stringbuffer, append]
template: concept
---

## Why it matters

A roll call that does `plus = plus + name` for every student copies the names so far into a new `String` on every pass. Three names look fine. A list of a few hundred copies the growing line again and again. The old lines become garbage. That means no variable still holds them. The screen still shows the right text. The bug is cost, not a wrong answer. Interviewers want the reason `+` copies, what `capacity` means beside `length`, and when `StringBuffer` is the one with the lock. Where you'll see this in a real job: a receipt line built inside a loop over order items.

## Definition

A string builder is one buffer of characters that you can change. `append`, `insert`, `delete`, and `reverse` change that same buffer. `toString` copies the buffer into a new `String` when you need the fixed text from the last chapter. The English term is `StringBuilder`.

Tiny example: `new StringBuilder().append("chai").append(" 20").toString()` is the `String` `chai 20`.

## How it works

### Why the loop copies

A `String` does not change. `plus = plus + name` cannot edit `plus`. It builds a new `String` that holds everything so far. Then `plus` points at that new object. The old object is dropped. The first pass copies the first name. The second pass copies the first and the second. The copies add up. One expression of three pieces, such as a greeting, is one join. That is fine. The cost is the assignment inside the loop. Every pass finishes a new `String`.

A `StringBuilder` keeps a `char` buffer. It also keeps a count of how many slots are in use. `append` writes into the empty slots. When the word fits, no new buffer is made. Your variable stays on the same object. That is the reason to switch. One buffer. Many edits. One `String` at the end.

### length and capacity

`length()` is how many characters are in use. `capacity()` is how many the buffer can hold before it grows. `new StringBuilder()` starts at capacity 16 and length 0. After you append `"samosa"`, the length is 6 and the capacity stays 16. The spare room is there so the next small append stays cheap.

When the text does not fit, the buffer grows. The JDK rule is `(oldCapacity * 2) + 2`. The size after 16 is 34. You can print both numbers. They are specified. They are not a hash that changes on every run. `new StringBuilder("idli")` sets the buffer to the word length plus 16, so `"idli"` starts at capacity 20. `ensureCapacity` can ask for room early if the line will be long. It is not required. Growth still happens without that call.

Do not mix the two numbers. A capacity of 16 does not mean the text is 16 characters. `toString` copies only the `length()` characters, not the spare slots.

### The edits

`append` joins at the end. `insert(index, text)` shifts the tail to the right and writes at that index. `delete(start, end)` removes a range. The end index is exclusive, the same rule as `substring`. `reverse` flips the buffer in place. After any of these, the variable still points at the same builder. This is the opposite of `trim`, which left the old `String` and returned a new one.

`toString` does not empty the builder. You can append more after it. The `String` you already took stays fixed, because a `String` cannot change. Later appends show up in the next `toString`.

### String, StringBuilder, and StringBuffer

`StringBuffer` has the same `append`, `insert`, `delete`, `reverse`, `length`, `capacity`, and `toString`. The difference is the lock. A lock means only one piece of work writes at a time, so a write does not tear. Every edit on `StringBuffer` is synchronized, so two threads can share one buffer. A thread is one separate piece of work that can run beside another. Threads are the Multithreading chapter. Until you share a buffer across threads, the lock is only a cost.

| | String | StringBuilder | StringBuffer |
| --- | --- | --- | --- |
| What it is | Fixed text | Mutable buffer, no lock | Mutable buffer, with a lock |
| Syntax | `"chai" + " 20"` | `box.append("chai")` | `box.append("chai")` |
| When to use | A name, an id, a result you will not edit | A loop that joins text on one thread | A buffer two threads actually share |
| Performance or memory | A new object on each join | Edits in spare capacity | Same edits, plus the lock |
| Common pitfall | `plus = plus + name` inside a loop | Forgetting `toString` when a method wants a String | Using it on one thread out of habit |

Which one should you pick? A value that should stay put is a `String`. A line built in a loop on one thread is a `StringBuilder`. Pick `StringBuffer` when two threads share that same buffer. One thread does not need the lock.

Passing a builder into a method shares the buffer. The method gets a copy of the reference, and `append` edits the object. That pass-by-value story is the Methods chapter. Remember this here. `append` is visible to every variable that points at the same builder. Assigning the variable again, `box = new StringBuilder()`, moves that variable to a new buffer. The old buffer stays as it was.

## Example

Three names, once with `+` and once with a builder. Guess both lines, then whether they are equal.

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

The letters match. `equals` is true. The cost does not show in the output, so a small test hides the problem. Each `plus = plus + ...` left a `String` behind. Each `append` wrote into `box`. The fix for the loop is the builder. Keep `+` for one greeting.

The slip changes on one buffer: a prefix, a cut, a suffix, then a flip. Guess the three lines.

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

`insert(0, "extra ")` shifts `paneer` to the right. `"extra "` is six characters, so `delete(0, 6)` removes that prefix and leaves `paneer`. The end index is exclusive. `append` joins the suffix on the same object. `reverse` flips those characters in place, so the last line is not a second board. A `String` would need a new object for each of these steps.

Capacity is the room. Length is the text. The last line is a `StringBuffer` with the same appends.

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

An empty builder has room for 16 and a length of 0, so the first print is 16. `"samosa"` takes 6 of those slots and the room stays 16. `"0123456789!"` is 11 more characters. The length becomes 17, which does not fit, so the capacity becomes `(16 * 2) + 2`, which is 34. `"idli"` is built from a `String`, so its room is `4 + 16`, which is 20. The `StringBuffer` prints `gate A`. The letters are the same ones a builder would print. The lock is the only difference, and this program has one thread, so the lock buys nothing here.

Try it yourself. The builder holds `"idli"`. You `append(" vada")` and print `toString` twice, with no other edit between them. What are both lines?

:::answer
Both lines are `idli vada`. `toString` copies the current buffer and does not empty it. The second print reads the same builder, which nobody edited. A later `append`, after that call, shows up in the next `toString`.
:::

## Common mistakes

- Building a long line with `plus = plus + name` and deciding from a test of three names.
- Printing a builder's `capacity` and calling it the length of the text.
- Forgetting `toString` and handing the builder to a method that wants a `String`. `equals` on a builder is not `String.equals`.
- Using `delete` as if the end index were included. It is exclusive, like `substring`.
- Picking `StringBuffer` on one thread because the name sounds safe. The lock is for a buffer that two threads share.
- Thinking `append` returns a new builder you must store. It edits this one. The return is the same buffer, which is why chaining works, and a lone `append` has already changed it.

## Summary

- **One buffer.** `append`, `insert`, `delete`, and `reverse` edit the same `StringBuilder`.
- **Copy.** `plus = plus + name` in a loop builds a new `String` on every pass. One join does not pay that bill.
- **Room and text.** `capacity` is the size of the buffer. `length` is the characters in use. Growth is `(old * 2) + 2`.
- **toString.** This copies a fixed `String` and leaves the builder in place.
- **Lock.** `StringBuffer` is the same API plus a lock. One thread should use `StringBuilder`.

The next chapter is Methods. There you will name a block of work, pass values in, and take a value back.

## Practice

1. `String line = "";` and the array is `chai`, then `idli`. The loop is `line = line + item;` with no comma. What is in `line` after the loop, and how many `String` objects did the assignments make besides the two item literals?

:::answer
The line holds chaiidli. The first assignment makes a String of chai. The second makes a String of chaiidli and drops the old line. The assignments make two new String objects, and the second one copied chai again. A StringBuilder appends both words in one buffer and calls toString once. The letters can match on both sides. The copy is the part the output hides.
:::

2. A builder has `length` 6 and `capacity` 16. You append one character. What are `length` and `capacity` after that?

:::answer
The length is 7. The capacity stays 16, because 7 fits in the room that started at 16. Capacity grows when the new length passes that room. The size after 16 is 34, and that jump waits until the length is 17. toString still copies 7 characters, not 16.
:::

## Interview Q&A

:::qa
Why does plus copy inside a loop, when one plus expression is fine?
---
A String cannot change, so plus = plus + name builds a new String and points plus at it. Each pass copies the text so far. One expression of three pieces finishes once. The loop repeats that finish. StringBuilder writes into the spare capacity of one buffer, and toString copies once at the end. The printed letters can match on both sides.
:::

:::qa
What is the difference between length and capacity?
---
length is the count of characters in use. capacity is how many the buffer can hold before it grows. An empty StringBuilder starts at capacity 16 and length 0. After appending samosa, the length is 6 and the capacity stays 16. After 16 the JDK grows by (oldCapacity * 2) + 2, so the next capacity is 34. toString copies length characters, not the spare slots.
:::

:::qa
When would you pick StringBuffer instead of StringBuilder?
---
Pick StringBuffer when two threads share one buffer, because its edits are synchronized. The methods match StringBuilder: append, insert, delete, reverse, and toString. On one thread the lock is only a cost, so a receipt loop should use StringBuilder. Threads are the Multithreading chapter. Until you share the buffer, you do not need the lock.
:::

:::qa
Does toString empty the builder?
---
No. toString copies the current characters into a new String and leaves the buffer as it was. A second toString prints the same line when nothing edited it in between. The String you already took does not change. Later appends show up only in a later toString. If you want an empty buffer, use setLength(0) or a new builder, and the programs in this chapter do not need that.
:::

:::qa
Why is delete(0, 6) not six characters starting at index 1?
---
Indexes start at 0, and the end is exclusive, the same rule as substring. delete(0, 6) removes indexes 0 through 5. A builder that started as paneer, after insert(0, "extra "), holds six characters at the front, and delete(0, 6) removes that prefix. After the delete the variable still points at the same builder.
:::
