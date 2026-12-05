---
title: Streams API
slug: streams
section: java-core
description: Stream pipelines: filter, map, sum, count, and flatMap.
tags: [streams, filter, map]
---

## Introduction

Abhishek, there are four bills: 50, 120, 80, and 200. You want to keep the ones that are 100 or above, you want their count, and you want their total. One way is a loop, an `if` inside, and two variables outside. That will run. A stream writes the same work in the shape of a line: a source, then a filter, then an add. The line is not a collection. It is the order of the work.

This chapter asks three questions. Why is a stream different from a list? Why are `filter` and `map` steps in the middle, and why is `sum` the step at the end? How does `flatMap` open a list that sits inside a list, and why does one stream refuse to run a second time?

There are two programs. The first counts the large bills and adds them: count 2, total 320. The second turns two groups, `A` `B` and `C`, into one string `A-B-C`. The output is below. Add the numbers yourself first, then match.

The same pipeline builds a report in a backend. Paid orders, their amount, their count. A loop is a valid tool. A stream reads well when the names of the steps are clear: which filter it is, which change it is, and what must come out at the end. Those names are what you learn here.

## 1. A pipeline not a collection

:::company
name: Flipkart
hi: Ek system jaise Flipkart orders ko ek rupee amount se upar filter kare aur unka total nikale. Yeh Flipkart ka internal code nahi hai.
en: A system like Flipkart's could filter orders over a rupee amount and total what remains. This is an analogy, not Flipkart's source.
:::

:::steps
title: A line of work
subtitle: Like Flipkart working along a line of bills and leaving the list intact
nodes: List | Stream | Result
captions: source | pipeline | terminal
pill: ok | not a copy
step: 1. The source list stays | stream() is not a new store | focus: 0
step: 2. The ending step runs the line | A middle step returns no result | focus: 1
step: 3. Result | This node is Result. Its role in the picture is terminal. | focus: 2
:::

### 1.1 Source

:::steps
title: Source
subtitle: Like a worked trace of Source
nodes: List | amounts.stream() | add | List.of(50, 120, 80, 200)
captions: start | check | result | edge
pill: ok | trace
step: 1. List | The source is the place the items come from. | focus: 0
step: 2. amounts.stream() | In this chapter the source is a . | focus: 1
step: 3. add | builds a stream from that list. | focus: 2
step: 4. List.of(50, 120, 80, 200) | The list stays where it is. | focus: 3
:::

The source is the place the items come from. In this chapter the source is a `List`. `amounts.stream()` builds a stream from that list. The list stays where it is. The stream is not a copy of the list into which you can `add`. You do not call `add` on a stream. You attach steps to it.

`List.of(50, 120, 80, 200)` is a fixed list. A new bill will not `add` into it. That is enough for a source, because we do not want to change the list. We want to read over it. A stream can also be built from an array. It can also be built from a file. Today the source is a list, so the numbers stay in front of your eyes.

The source of the second program is `groups`. That is a list, and each item is itself a list. The first group is `A` and `B`. The second group is only `C`. The source is still one `stream()` call. `flatMap` will open the inner lists later. The source itself does not open them. The source only gives the outer list.

A stream does not store items the way a list stores them. Until the ending step arrives, it is better to think that the line is ready and has not run. That point is a small one in the next subsection. Keep this much here: `stream()` builds a line from the source. The list stays the same. 50 is still in the list, even if the filter drops it later.

### 1.2 Intermediate and terminal

The steps in the middle are called intermediate. `filter`, `map`, `mapToInt`, and `flatMap` are in the middle. They return a new stream. They do not give the number that is the result. The steps at the end are called terminal. `sum`, `count`, and `reduce` are at the end. They give a number or one value. The stream they consumed is finished. After them, no further step attaches to that line.

`collect` is also terminal. It can build a new `List` when you want to put the items back into a box. The programs in this chapter do not do that. They want one count, one total, or one joined string. `sum`, `count`, and `reduce` are enough for that. Learn the name `collect`, so a later file does not feel new.

The middle steps run when the ending step asks for them. That is laziness. You write `filter`, and the list is not walked at that moment. The walk starts when `sum` or `count` is called. If you write a filter and never take the stream to a terminal, the filter's work never happens. This program has a terminal, so the work happens.

One stream is finished after one terminal. If you need `count` a second time, build a new `stream()` from the source. That is what the order program does: the first pipeline ends on `sum`, and the second pipeline uses a separate `stream()` and ends on `count`. Both times it starts from the list. The detail is in section 3. Remember the difference here: a middle step gives a stream, and an ending step gives a result.

## 2. filter and map

:::company
name: Flipkart
hi: Ek system jaise Flipkart orders ko ek rupee amount se upar filter kare aur unka total nikale. Yeh Flipkart ka internal code nahi hai.
en: A system like Flipkart's could filter orders over a rupee amount and total what remains. This is an analogy, not Flipkart's source.
:::

:::steps
title: Orders over the line
subtitle: Like Flipkart keeping orders of 100 rupees or more
nodes: Bill | Filter | Total
captions: 120 | >= 100 | 320
pill: ok | kept
step: 1. 50 and 80 stay out | The filter does not remove an item from the list | focus: 0
step: 2. 120 and 200 are added | The count is 2 and the total is 320 | focus: 1
step: 3. Total | This node is Total. Its role in the picture is 320. | focus: 2
:::

### 2.1 filter

:::steps
title: filter
subtitle: Like a worked trace of filter
nodes: filter | Predicate | test | amounts
captions: start | check | result | edge
pill: ok | trace
step: 1. filter | The from the previous chapter is hidden here. | focus: 0
step: 2. Predicate | An item that returns true on the predicate goes forward. | focus: 1
step: 3. test | An item that returns false is outside this pipeline. | focus: 2
step: 4. amounts | The item is not deleted from the list. | focus: 3
:::

`filter` takes a `Predicate`. The `test` from the previous chapter is hidden here. An item that returns true on the predicate goes forward. An item that returns false is outside this pipeline. The item is not deleted from the list. 50 is still inside `amounts`. It is absent from this total.

`amount -> amount >= 100` says: keep 100 and everything above it. 50 stays out. 120 stays in. 80 stays out. 200 stays in. Two items remain. `count` counts them, so the first line is 2. If the condition were `>`, a bill equal to 100 would fall out. Here the sign is `>=`. The sample has no bill of 100, and you should still read the sign with care. The wrong sign changes the total of two bills.

The order of a filter is the order of the list, when the stream is sequential. We are not using `parallelStream`. `stream()` runs one after another. 120 comes first, and 200 comes later, because 120 comes first in the list. `count` does not display the order. `sum` also stays the same if the order flips, because reversing these numbers leaves the total the same. The order will show in the `flatMap` program, because the order of joining a string matters.

### 2.2 map and sum

`map` changes every item. Whether the bill stays 120 or becomes twice that, that is the work of `map`. `filter` drops items. `map` does not change the number of items, and it changes their shape. Both are middle steps. Give them two names.

`sum` is not available directly on `Stream<Integer>`. It is available on `IntStream`, which holds the primitive `int`. `mapToInt(amount -> amount)` keeps each bill in the primitive form of that same number. The lambda is an identity: what arrived is what left. Then `sum` adds those ints. The sum of 120 and 200 is 320. 50 and 80 stayed behind in the filter.

`map` can also build a `Stream<Integer>`. Then the add has to be written with `reduce`. `mapToInt` is shorter when the end needs a total number. Less boxing happens. You do not need the whole boxing story yet. This much is enough: when you need `sum`, write `mapToInt`, then `sum`.

```java OrderStream.java run
import java.util.List;

public class OrderStream {
    public static void main(String[] args) {
        List<Integer> amounts = List.of(50, 120, 80, 200);
        // Keep bills of 100 or more, then add them
        int total = amounts.stream()
                .filter(amount -> amount >= 100)
                .mapToInt(amount -> amount)
                .sum();
        long count = amounts.stream().filter(amount -> amount >= 100).count();
        System.out.println(count);
        System.out.println(total);
    }
}
```

**Expected output**

```output
2
320
```

`count` is a wide number, a `long`, so the variable is `long`. The value is 2. `sum` returns an `int` on this call, and the value is 320. The first print is the count, then the total, because the `println` calls are in that order. In the pipeline, `sum` is written first and `count` is written later. The running order is the order of the source code: the total is built first, then the count, then both are printed. The two pipelines are separate. One `stream()` has already finished before the other, so the second time the code calls `amounts.stream()` again.

```bash
javac OrderStream.java
java OrderStream
```

Print the list later and the four numbers will still be there. The filter did not cut the list. It only dropped items inside the pipeline. This is also the difference from loop code that calls `remove` on the list. Here there is no `remove`.

## 3. flatMap and reuse

:::company
name: Flipkart
hi: Ek system jaise Flipkart orders ko ek rupee amount se upar filter kare aur unka total nikale. Yeh Flipkart ka internal code nahi hai.
en: A system like Flipkart's could filter orders over a rupee amount and total what remains. This is an analogy, not Flipkart's source.
:::

:::steps
title: Open each group
subtitle: Like Flipkart opening order groups into one long line
nodes: Groups | Flat | Joined
captions: A B, C | flatMap | A-B-C
pill: ok | one pass
step: 1. The inner list opens | A, then B, then C | focus: 0
step: 2. A spent stream is closed | A second count asks for a new stream | focus: 1
step: 3. Joined | This node is Joined. Its role in the picture is A-B-C. | focus: 2
:::

### 3.1 flatMap

:::steps
title: flatMap
subtitle: Like a worked trace of flatMap
nodes: map | map(List::stream) | A | B
captions: start | check | result | edge
pill: ok | trace
step: 1. map | turns one item into one item. | focus: 0
step: 2. map(List::stream) | When an item is itself a list, will build a stream of streams. | focus: 1
step: 3. A | More streams inside the outer stream. | focus: 2
step: 4. B | You want them as one long stream: first , then , then . | focus: 3
:::

`map` turns one item into one item. When an item is itself a list, `map(List::stream)` will build a stream of streams. More streams inside the outer stream. You want them as one long stream: first `A`, then `B`, then `C`. That is what `flatMap` does. It opens the inner stream and lays it into the outer stream.

`List::stream` is a method reference. `stream()` is called on each inner list. The first inner list gives `A` and `B`. The second gives `C`. `flatMap` places the three one after another. A sequential stream keeps the list's order, so `A` is before `B` and `B` is before `C`. The order of the groups is also the order inside `List.of`.

`reduce` is the ending step. The start is `""`, an empty string. On each new name, look: is the left side empty? The first time the left side is empty, so the result is only `A`, with no dash. Then the left side is `A` and the right side is `B`, so the result is `A-B`. Then the left side is `A-B` and the right side is `C`, so the result is `A-B-C`. The empty check is there so an extra dash does not appear at the start. Without the check the string could have become `-A-B-C`, because the start was an empty string and the dash would have joined after it.

If the groups are empty, `reduce` will return the starting `""`. No name, and no dash. This sample has three names, so the result is `A-B-C`.

```java FlatNames.java run
import java.util.List;

public class FlatNames {
    public static void main(String[] args) {
        List<List<String>> groups = List.of(List.of("A", "B"), List.of("C"));
        // Open each inner list into one stream of names
        String joined = groups.stream()
                .flatMap(List::stream)
                .reduce("", (left, right) -> left.isEmpty() ? right : left + "-" + right);
        System.out.println(joined);
    }
}
```

**Expected output**

```output
A-B-C
```

Three letters and two dashes between them. There is no dash before `A`, and there is no dash after `C`. That is the effect of the `isEmpty` check. Write the groups in reverse and the order of the string will change, because `flatMap` keeps the order of the source. Replace `flatMap` with `map` and this line will not compile in the same way, because `reduce` wants a `String` and `map(List::stream)` will not give a stream of strings. It will give a stream of streams. `flatMap` removes that extra layer.

### 3.2 You cannot reuse a spent stream

:::steps
title: You cannot reuse a spent stream
subtitle: Like a worked trace of You cannot reuse a spent stream
nodes: IllegalStateException | count | sum | OrderStream
captions: start | check | result | edge
pill: ok | trace
step: 1. IllegalStateException | After a terminal operation the stream is spent. | focus: 0
step: 2. count | A second terminal call on that object throws . | focus: 1
step: 3. sum | The message says that the stream has already been operated on, or that it is closed. | focus: 2
step: 4. OrderStream | This arrives when you try to and also the same stream. | focus: 3
:::

After a terminal operation the stream is spent. A second terminal call on that object throws `IllegalStateException`. The message says that the stream has already been operated on, or that it is closed. This arrives when you try to `count` and also `sum` the same stream. Java does not walk that same object a second time.

`OrderStream` therefore writes `amounts.stream()` twice. The first line filters and calls `sum`. That stream is finished. The second line builds a new stream, filters, and calls `count`. The list is the source both times. The list is not spent. The stream is. People treat the two as one and think the list was read once and then finished. The list is still there with four bills.

If you keep a middle stream in a variable, such as the stream after the filter, attach only one terminal to it. If you need a second result, write the filter again, from the source. A little writing happens twice. That is the correct shape of the second walk. Splitting one variable across two jobs is not a shortcut here.

`parallelStream` is absent from this chapter. It splits the work onto separate threads and it does not make every total faster. Four small bills do not need it. Order also asks for your attention. Until you can pull a correct result from `stream()`, leave parallel off. The work of the later threads chapter is different. Keep the pipeline straight here.

> Remember: a middle step gives a new stream, and an ending step gives a result. After that, do not run the same stream again. For new work, take a new stream() from the source.

## Summary

- **1. A pipeline not a collection.** The source is the place the items come from.
- **2. filter and map.** The `test` from the previous chapter is hidden here.
- **3. flatMap and reuse.** When an item is itself a list, `map(List::stream)` will build a stream of streams.
- a middle step gives a new stream, and an ending step gives a result. After that, do not run the same stream again. For new work, take a new stream() from the source.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. Why is `amounts.stream()` not a copy of the list? After the filter, does 50 stay in the list?

:::answer
Start from `amounts.stream()`. The order of a filter is the order of the list, when the stream is sequential. 120 comes first, and 200 comes later, because 120 comes first in the list. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. What is the difference between intermediate and terminal? Which side is `filter` on, and which side is `sum` on?

:::answer
Start from `filter`, `sum`. The same pipeline builds a report in a backend. A stream reads well when the names of the steps are clear: which filter it is, which change it is, and what must come out at the end. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. What does laziness mean in this pipeline? When does `filter` run?

:::answer
Start from `filter`. The same pipeline builds a report in a backend. A stream reads well when the names of the steps are clear: which filter it is, which change it is, and what must come out at the end. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. Which bills are above 100? How do `count` 2 and `sum` 320 get built?

:::answer
Start from `count`, `sum`. Abhishek, there are four bills: 50, 120, 80, and 200. You want to keep the ones that are 100 or above, you want their count, and you want their total. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. Why does `sum` refuse to attach directly to this chain without `mapToInt`? How is the work of `map` different from the work of `filter`?

:::answer
Start from `sum`, `mapToInt`, `map`, `filter`. Why are `filter` and `map` steps in the middle, and why is `sum` the step at the end? How does `flatMap` open a list that sits inside a list, and why does one stream refuse to run a second time? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. How does `flatMap` build `A-B-C`? Why is there no dash at the start? Why can a spent stream not give `count` a second time?

:::answer
Start from `flatMap`, `A-B-C`, `count`. One stream is finished after one terminal. If you need `count` a second time, build a new `stream()` from the source. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

Build a fixed list of four or five bill amounts, with `List.of`. Let at least one amount sit below a limit and two sit at the limit or above. You choose the limit, and you can keep the sample's 100 or use 500. Filter with `stream`, take `sum` with `mapToInt`, and take `count` from a separate `stream()`. Print the count first, then the total. Write both numbers on paper, then match the output. Do not `remove` from the list. Later, print all four numbers to show that the source is the same. If those four `println` calls are extra, keep them at the end of the assignment and write the expected lines yourself.

In a second file, build two small groups of strings. Put two names in one group and one name in the other. Open them with `flatMap(List::stream)` and join them with a dash through `reduce`, the way the sample starts from an empty string. One line should print, with no dash in front of the first name. Change the order of the groups and run once more, so you can see that the string follows the order of the source.

Do not attach `parallelStream`. Do not call both `sum` and `count` on one stream variable. Match the name of both files to the public class. Bonus: run the same `reduce` on an empty list and see that an empty string comes back. You can keep that line in a comment if the output should stay one line.

## Q&A

:::qa
How is a stream different from a collection?
---
A list stores items. You can read them by index and, when the list is mutable, you can add. A stream does not store. `stream()` builds a pipeline from the source. `filter` does not remove a bill from the list. It decides whether an item goes forward inside the pipeline.

The list from `List.of` is fixed, so `add` will not happen on it. `add` does not happen on a stream either. The work is the steps: a source, the middle steps, and the result at the end. When a report must come out, a stream reads well. When the items must stay for later, keep a list, or build a new list with the terminal `collect`.
:::

:::qa
What is the difference between an intermediate and a terminal operation?
---
An intermediate step returns a new stream. `filter`, `map`, `mapToInt`, and `flatMap` sit on this side. After them you can attach more steps. A terminal step gives a result: `sum` is a total, `count` is a number, and `reduce` is one joined value. After that, no step attaches to that stream.

`collect` is also terminal. It can put the items into a new box. The programs in this chapter do not use it, because they want a number or one string, and they do not want a list. A middle step alone is not the result. The ending step is what runs the pipeline.
:::

:::qa
What does laziness mean here?
---
Writing the middle steps does not walk the list at once. `filter` runs when a terminal such as `sum` or `count` asks for it. Write a filter and never take the stream to a terminal, and that condition never runs. The work happens on the ending call.

That is why one long chain is one walk, and it is not a separate walk for every step. In `OrderStream`, the filter and `mapToInt` run when `sum` pulls them. The second pipeline runs its own `count`. Laziness does not mean the result stays as an old reading. It means the middle step waits.
:::

:::qa
Why do filter and map do different work?
---
`filter` reduces the count. Whatever is false on the predicate does not go forward. 50 and 80 are absent from this total. 120 and 200 are present. The list itself does not change. `map` changes every item that remains. The count stays the same, and the shape changes.

`mapToInt(amount -> amount)` turns the shape into a primitive `int` so `sum` is available. It does not change the amount of the bill. It is an identity map. `sum` does not attach directly to `Stream<Integer>`. The add is 120 + 200 = 320. `count` is 2 on those same two. A separate stream is built for each.
:::

:::qa
When is flatMap needed?
---
When each item is itself many items. A list of groups has lists inside. With `map`, the inner stream stays inside the outer stream. `flatMap` opens that layer. `A`, `B`, and `C` become one long stream, in the order of the groups.

`List::stream` turns each inner list into a stream. Then `reduce` joins them with a dash. On an empty start, the first name arrives without a dash, because the left side is empty. The result is `A-B-C`. On an empty source, `reduce` will return the same empty string you gave at the start.
:::

:::qa
Why does a spent stream refuse to run again?
---
After a terminal call the stream is finished. A second `count` or `sum` on that same object throws `IllegalStateException`. Java does not run that same pipeline a second time. `OrderStream` therefore writes `amounts.stream()` twice. Once for `sum`, and once for `count`.

The list is present both times. The spent thing is the stream, and the list stays available. The filter has to be written again because a new stream is a new walk. Keeping a stream in one variable and pulling two results out of it is not a shortcut in this API. Small data does not need `parallelStream`, and this chapter does not use it.
:::
