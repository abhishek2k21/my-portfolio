---
title: StringBuilder
slug: string-builder
section: java-core
description: StringBuilder keeps one mutable buffer so a loop can join text without a new String on every pass.
tags: [stringbuilder, stringbuffer, append]
template: concept
---

## Why it matters

A roll call that does `plus = plus + name` for every student copies the names so far into a new `String` on every pass. Three names look fine. A hostel list of a few hundred copies the growing line again and again, and the old lines become garbage. The screen still shows the right text, so the bug is cost, not a wrong answer. Interviewers want the reason `+` copies, what `capacity` means beside `length`, and when `StringBuffer` is the one with the lock. Where you'll see this in a real job: a receipt line built inside a loop over order items.

## Definition

A `StringBuilder` is one mutable buffer of characters. `append`, `insert`, `delete`, and `reverse` change that same buffer. `toString` copies the buffer out into a new `String` when you need the fixed text from the last chapter.

Think of a canteen slate. You wipe a word and write the next one on the same board. You do not throw the board away and buy a new one for each word. The paper token, a `String`, is what you hand to the student at the end.

Tiny example: `new StringBuilder().append("chai").append(" 20").toString()` is the `String` `chai 20`.

## How it works

### Why the loop copies

A `String` does not change. `plus = plus + name` therefore cannot edit `plus`. It builds a new `String` that holds everything so far, then points `plus` at that new object. The previous object is dropped. Pass one copies the first name. Pass two copies the first name and the second. The copies add up. One expression that joins three pieces, such as a greeting, is a single join and is fine. The damage is the assignment inside the loop, because each pass finishes a new `String`.

`StringBuilder` keeps a `char` buffer and a count of how many slots are in use. `append` writes into free slots. When the word fits, no new buffer is allocated. The same object is still the one your variable holds. That is the whole reason to switch: one buffer, many edits, one `String` at the end.

### length and capacity

`length()` is how many characters are in use. `capacity()` is how many the buffer can hold before it must grow. A `new StringBuilder()` starts at capacity 16 and length 0. Appending `"samosa"` sets length to 6 and leaves capacity at 16. The spare room is why the next short append is cheap.

When the text no longer fits, the buffer grows. The JDK rule is `(oldCapacity * 2) + 2`. From 16 that next size is 34. You can print both numbers. They are specified, not a hash that changes every run. `new StringBuilder("idli")` sizes the buffer to the word's length plus 16, so `"idli"` starts at capacity 20. `ensureCapacity` can ask for room early if you know the line will be long. You do not have to. The growth works if you never call it.

Do not confuse the two numbers. A capacity of 16 does not mean the text is 16 characters. `toString` copies only `length()` characters, not the spare slots.

### The edits

`append` adds at the end. `insert(index, text)` shifts the tail right and writes at that index. `delete(start, end)` removes the range and the end index is exclusive, the same rule as `substring`. `reverse` flips the buffer in place. After any of these, the variable still points at the same builder. That is the opposite of `trim`, which left the old `String` alone and returned a new one.

`toString` does not clear the builder. You can append more after it. The `String` you already took stays fixed, because a `String` cannot change. Later appends show up only in the next `toString`.

### String, StringBuilder, and StringBuffer

`StringBuffer` has the same `append`, `insert`, `delete`, `reverse`, `length`, `capacity`, and `toString`. The difference is the lock. Each edit on a `StringBuffer` is synchronized so two threads can share one buffer without tearing a write. You will learn threads in a later chapter. Until then you do not share a buffer across threads, and the lock is only cost.

| | String | StringBuilder | StringBuffer |
| --- | --- | --- | --- |
| What it is | Fixed text | Mutable buffer, no lock | Mutable buffer, with a lock |
| Syntax | `"chai" + " 20"` | `box.append("chai")` | `box.append("chai")` |
| When to use | A name, an id, a result you will not edit | A loop that joins text on one thread | A buffer two threads actually share |
| Performance or memory | A new object on each join | Edits in spare capacity | Same edits, plus the lock |
| Common pitfall | `plus = plus + name` inside a loop | Forgetting `toString` when a method wants a String | Using it on one thread out of habit |

Which one should you pick? A value that should stay put is a `String`. A line you build in a loop on one thread is a `StringBuilder`. Pick `StringBuffer` only when two threads share that one buffer. One thread does not need the lock.

Passing a builder into a method shares the buffer, because the method receives a copy of the reference and `append` edits the object. That pass-by-value story is the methods chapter. Here, remember that `append` is visible to every variable that points at the same builder. Reassigning the variable, `box = new StringBuilder()`, points that variable at a new buffer and leaves the old one as it was.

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

The letters match. `equals` is true. The cost does not show in the output, which is why a short test hides the problem. Each `plus = plus + ...` dropped a `String`. Each `append` wrote into `box`. The fix for the loop is the builder. Keep `+` for a single greeting.

The slip changes on one board: a prefix, a cut, a suffix, then a flip. Guess the three lines.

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

`insert(0, "extra ")` shifts `paneer` right. `"extra "` is six characters, so `delete(0, 6)` removes that prefix and leaves `paneer`. The end index is exclusive. `append` adds the suffix on the same object. `reverse` flips those characters in place, so the last line is not a second board. A `String` would have needed a new object for each of those steps.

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

The empty builder has room for 16 and length 0, so the first print is 16. `"samosa"` uses 6 of those slots and the room stays 16. `"0123456789!"` is 11 more characters. Length becomes 17, which does not fit, so capacity becomes `(16 * 2) + 2`, which is 34. `"idli"` is built from a `String`, so its room is `4 + 16`, which is 20. The `StringBuffer` prints `gate A`. The letters match what a builder would print. The lock is the difference, and this program has one thread, so the lock buys nothing here.

Try it yourself. A builder holds `"idli"`. You `append(" vada")` and print `toString` twice, with no other edit between the prints. What are the two lines?

:::answer
Both lines are `idli vada`. `toString` copies the current buffer and does not clear it. The second print reads the same builder, which nobody edited. A later `append` would show up only after that call, in the next `toString`.
:::

## Common mistakes

- Building a long line with `plus = plus + name` and judging it by a three-name test.
- Printing the builder's `capacity` and calling that the length of the text.
- Forgetting `toString` and handing the builder to a method that wants a `String`. `equals` on the builder is not `String.equals`.
- Using `delete` as if the end index were included. It is exclusive, like `substring`.
- Picking `StringBuffer` on a single thread because the name sounds safer. The lock is for a buffer two threads share.
- Expecting `append` to return a new builder you must store. It edits this one. The return is the same buffer, so chaining works, and a lone `append` already changed it.

## Summary

- **One buffer.** `append`, `insert`, `delete`, and `reverse` edit the same `StringBuilder`.
- **The copy.** `plus = plus + name` in a loop builds a new `String` every pass. A single join does not have that bill.
- **Room versus text.** `capacity` is the buffer size. `length` is the characters in use. Growth is `(old * 2) + 2`.
- **toString.** It copies out a fixed `String` and leaves the builder in place.
- **The lock.** `StringBuffer` matches the API and adds a lock. One thread should use `StringBuilder`.

Next you will give a block of work a name, pass it values, and get a value back. That block is a method.

## Practice

1. `String line = "";` and the array is `chai`, then `idli`. The loop is `line = line + item;` with no comma. What does `line` hold after the loop, and how many `String` objects did the assignments create besides the two item literals?

:::answer
`line` holds `chaiidli`. The first assignment creates a String of `chai`. The second creates a String of `chaiidli` and drops the previous `line`. That is two new String objects from the assignments, and the second one copied `chai` again. A StringBuilder would append both words into one buffer and call toString once. The letters can match either way. The copy is the part the output hides.
:::

2. A builder's `length` is 6 and its `capacity` is 16. You append one character. What are `length` and `capacity` after that append?

:::answer
`length` is 7. `capacity` stays 16, because 7 still fits in the room that started at 16. Capacity grows only when the new length would pass it. From 16 the next size is 34, and that jump waits until length becomes 17. `toString` will still copy 7 characters, not 16.
:::

## Interview Q&A

:::qa
Why does plus inside a loop copy, if one plus expression is fine?
---
A String cannot change, so plus = plus + name must allocate a new String and point plus at it. Each pass copies the text so far. A single expression that joins three pieces finishes once. The loop repeats that finish. StringBuilder writes into spare capacity in one buffer, and toString copies out once at the end. The printed letters can match either way.
:::

:::qa
What is the difference between length and capacity?
---
length is the count of characters in use. capacity is how many the buffer can hold before it grows. An empty StringBuilder starts at capacity 16 and length 0. Appending samosa sets length to 6 and leaves capacity at 16. Past 16 the JDK grows by (oldCapacity * 2) + 2, so the next capacity is 34. toString copies length characters, not the spare slots.
:::

:::qa
When would you pick StringBuffer over StringBuilder?
---
Pick StringBuffer when two threads share that one buffer, because its edits are synchronized. The methods match StringBuilder: append, insert, delete, reverse, and toString. On one thread the lock is only cost, so a receipt loop should use StringBuilder. Threads themselves are a later chapter. Until you share a buffer, you do not need the lock.
:::

:::qa
Does toString clear the builder?
---
No. toString copies the current characters into a new String and leaves the buffer as it was. A second toString with no edit between them prints the same line. The String you already took cannot change. Further appends appear only in a later toString. If you wanted an empty buffer you would setLength(0) or construct a new builder, and this chapter's programs do not need that.
:::

:::qa
Why is delete(0, 6) not six characters starting at 1?
---
Indexes start at 0, and the end is exclusive, the same rule as substring. delete(0, 6) removes indexes 0 through 5. On a builder that starts with paneer, insert(0, "extra ") puts six characters in front, and delete(0, 6) takes that prefix off again. The variable still points at the same builder after the delete.
:::
