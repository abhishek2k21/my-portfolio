---
title: "Parallel Runs"
slug: parallel-runs
section: test-frameworks
description: "Parallel checks do not share a mutable counter. Each result is stored on its own. After join, the print is a then b."
tags: ["parallel", "thread", "junit"]
code: java
template: concept
---

## Why it matters

A large suite gets slow when every test waits for the one before it. Two independent checks can run at the same time. A shared counter's result depends on timing, sometimes 1 and sometimes 2. An interviewer asks why a parallel test does not share one counter, and why the print is not inside the thread. Where you'll see this in a real job: two checks keep their own letters in separate slots, they join, and `main` prints `a` then `b`.

## Definition

A parallel run starts two checks at the same time. Each check keeps its own result. The English term is parallel test execution. A shared mutable counter is a value both threads change. JUnit 5 can run tests in parallel. On this page two threads store a letter, `join` waits, and `main` prints in a fixed order.

Tiny example: the first thread writes `a` in slot 0. The second writes `b` in slot 1. After both, the print is `a` then `b`. The counter is not shared.

## How it works

### Parallel exists because waiting is costly

If every test waits for the next, the time of a hundred small checks adds up. Tests that do not read each other's data can run together. JUnit 5 says this with `@Execution(ExecutionMode.CONCURRENT)`. That annotation is in a text fence, not a Java import, because the jar is not here. Parallel is sound only when each test passes alone. A test that depends on order breaks faster in parallel. The rows from the previous chapter can run together, because each row keeps its own input. Here the two letters are `a` and `b`, and each has its own slot.

### A shared counter depends on timing

If both threads do `counter = counter + 1`, both can read the old 0 and both can write 1. You wanted 2. Sometimes 2 arrives, sometimes 1. Same code, different result. That is called flaky: sometimes pass, sometimes fail. This page does not run that program, because the output would not stay fixed on every run. Understanding the reason is enough. `join` does not remove this race. `join` only says both have finished. It does not say the plus in the middle was safe. Two reads of the same old number can happen before `join`. So stop sharing the counter. Keep a separate slot.

### Store, join, then print

Each thread writes only its own slot. The first does `box[0] = "a"`. The second does `box[1] = "b"`. Neither touches the other's index. `join` holds `main` until the write is finished. After that, `main` prints slot 0, then slot 1. The order `a` then `b` is fixed because the print is not inside the thread. A `println` inside the thread can let `b` come out first. The rule in this course is: do not print from a thread. Store, join, then print from `main`. The second program uses fields, `first` and `second`, and the same rule. Index or field, the write is a different place.

### Reading after join is safe

After `join`, `main` sees the letter the thread wrote. Read before that and the slot can still be `null`, because the thread has not written yet. So the print is after `join`. If two threads `add` to one list, that is also sharing, unless the list was built for two writers. This page does not use a shared list. Two slots are enough. Storing a result is like a return: the work finishes, the value sits in one place, and the reader comes later. The detail of a future belongs to a later chapter. Here the array is the stored result. The fixed print `a` then `b` is the proof that the order belongs to `main`, not to timing.

| | Shared counter | Store, then join |
| --- | --- | --- |
| What it is | Both threads change one number | Each thread writes its own slot |
| Syntax | `counter = counter + 1` | `box[0] = "a"`, then `join`, then print |
| When to use | Not when you need a fixed result | When two checks run at the same time |
| Speed or memory | Sometimes 1, sometimes 2, same code | Two slots, and the print is always `a` then `b` |
| Common pitfall | Treating `join` as safety for the plus | Putting `println` inside the thread |

Pick store then join, because the letter stays in its slot and the print stays `a` then `b`. Drop the shared counter, because `join` does not make the plus in the middle safe.

## Example

The first program keeps the letters in two slots. Guess the first line and the second line before you read the output.

```java StoredLetters.java run
public class StoredLetters {
    public static void main(String[] args) throws Exception {
        // each thread stores one letter; join, then print a then b
        String[] box = new String[2];
        Thread first = new Thread(() -> box[0] = "a");
        Thread second = new Thread(() -> box[1] = "b");
        first.start();
        second.start();
        first.join();
        second.join();
        System.out.println(box[0]);
        System.out.println(box[1]);
    }
}
```

**Expected output**

```output
a
b
```

The first thread writes only index 0. The second writes only index 1. After both `join` calls, `main` prints `a`, then `b`. The thread did not print itself. The real mark is this text.

```text
@Execution(ExecutionMode.CONCURRENT)
```

The second program keeps the letters in fields. Guess whether the order is still `a` then `b`, before you read the output.

```java JoinedLetters.java run
public class JoinedLetters {
    static class Slots {
        String first;
        String second;
    }

    public static void main(String[] args) throws Exception {
        // each thread writes one field; join, then print a then b
        Slots slots = new Slots();
        Thread first = new Thread(() -> slots.first = "a");
        Thread second = new Thread(() -> slots.second = "b");
        first.start();
        second.start();
        first.join();
        second.join();
        System.out.println(slots.first);
        System.out.println(slots.second);
    }
}
```

**Expected output**

```output
a
b
```

`first` and `second` are different fields. There is no shared counter. `join` waits for the write. The print is in `main`, so `b` does not come first. Index or field, the rule is the same.

Try it yourself. Both threads do `counter = counter + 1` and the counter is printed after `join`. Is the number always 2?

:::answer
No. Both can read the old 0 and both can write 1. `join` only waits for them to finish. It is not safety for the plus. This page does not print that counter. `a` and `b` are written in separate slots, and the print is always that order.
:::

## Common mistakes

- Giving two tests one `counter = counter + 1` and treating the result as fixed.
- Reading `join` as proof that the plus in the middle became safe.
- Printing inside the thread, so `b` can come out first.
- Reading the slot before `join`, while the letter is still `null`.
- Letting two threads `add` to one shared list and calling that a separate slot.

## Summary

- **Own result.** Each thread writes its own slot. Not a shared counter.
- **Join.** `main` reads only after both writes have finished.
- **Print.** `a` then `b` comes from `main`. The thread does not print.
- **Race.** Two pluses can read one old number. The output is sometimes 1, sometimes 2.
- **`@Execution`.** That is JUnit 5's mark for parallel. Two threads are the model here.

The next chapter is TestNG. Priority there is an order number, a group is a name, and the print is `smoke` then `slow`.

## Practice

1. Separate threads write `box[0]` and `box[1]`. The print happens before `join`. What can break?

:::answer
The slot can still be `null`, because the thread has not written. `join` waits for the write. Only after that should `main` print `a` then `b`. Do not print inside the thread, or the order can be `b` then `a`.
:::

2. Both checks update one counter and you expect 2. Why is that wrong in parallel?

:::answer
Both threads can read the old number and write the same new number. Sometimes 2 arrives, sometimes 1. Same code, different result. `join` does not make this plus safe. Each check should store its own result.
:::

## Interview Q&A

:::qa
Why do parallel tests avoid a shared counter?
---
Both threads can read the old 0 on `counter = counter + 1` and both can write 1. You wanted 2. Sometimes 1 arrives, sometimes 2, on the same code. That is called flaky. `join` only waits until both have finished. It does not make the plus safe. So each test writes its own slot.
:::

:::qa
How does the print stay `a` then `b`?
---
Each thread writes a separate slot and does not print itself. After `join`, `main` prints slot 0, then slot 1. A `println` inside the thread can let `b` come out first. Store, join, then print. Fields or an array index, the write stays in a different place.
:::

:::qa
Why does `join` not remove the race?
---
`join` says the thread's work has finished. It does not say two pluses avoided reading the same old number in the middle. That read already happened before `join`. So the shared-counter program does not run here. The output would not stay fixed. The separate-slot output stays `a` then `b`.
:::

:::qa
What name does JUnit 5 give to parallel?
---
`@Execution(ExecutionMode.CONCURRENT)` sits on a method or a class. It is in a text fence, because the jar is not on this classpath. Parallel is sound when each test passes alone. A test that depends on order fails faster. The two threads on this page show the same idea: a separate result, then a fixed print.
:::
