---
title: Streams API
slug: streams
section: java-core
description: Stream pipelines: filter, map, sum, count, and flatMap.
tags: [streams, filter, map]
---

## Why it matters

Abhishek, there are four bills: 50, 120, 80, and 200. You want to keep the ones that are 100 or above, you want their count, and you want their total. One way is a loop, an `if` inside, and two variables outside. That will run. A stream writes the same work in the shape of a line: a source, then a filter, then an add. The line is not a collection. It is the order of the work.

This chapter asks three questions. Why is a stream different from a list? Why are `filter` and `map` steps in the middle, and why is `sum` the step at the end? How does `flatMap` open a list that sits inside a list, and why does one stream refuse to run a second time?

There are two programs. The first counts the large bills and adds them: count 2, total 320. The second turns two groups, `A` `B` and `C`, into one string `A-B-C`. The output is below. Add the numbers yourself first, then match.

## Definition

A stream is a pipeline over a source, not a new collection. filter keeps elements that pass a test. map turns each element into another value. flatMap turns each element into a stream and flattens them. The pipeline does nothing until a terminal operation such as collect, count, or reduce. A stream is used once.

## Example

Brute force copies the list into a new list inside each loop. The better pipeline names filter, then map, then one terminal operation. The optimal pipeline does not call the stream twice and does not sort unless the answer needs order. flatMap is optimal when each element produces many elements. A nested list collected by map would still be nested.

#### 1.1 Source

The source is the place the items come from. In this chapter the source is a `List`. `amounts.stream()` builds a stream from that list. The list stays where it is. The stream is not a copy of the list into which you can `add`. You do not call `add` on a stream. You attach steps to it.

#### 2.1 filter

`filter` takes a `Predicate`. The `test` from the previous chapter is hidden here. An item that returns true on the predicate goes forward. An item that returns false is outside this pipeline. The item is not deleted from the list. 50 is still inside `amounts`. It is absent from this total.

#### 2.2 map and sum

`map` changes every item. Whether the bill stays 120 or becomes twice that, that is the work of `map`. `filter` drops items. `map` does not change the number of items, and it changes their shape. Both are middle steps. Give them two names.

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

```bash
javac OrderStream.java
java OrderStream
```

Print the list later and the four numbers will still be there. The filter did not cut the list. It only dropped items inside the pipeline. This is also the difference from loop code that calls `remove` on the list. Here there is no `remove`.

#### 3.1 flatMap

`map` turns one item into one item. When an item is itself a list, `map(List::stream)` will build a stream of streams. More streams inside the outer stream. You want them as one long stream: first `A`, then `B`, then `C`. That is what `flatMap` does. It opens the inner stream and lays it into the outer stream.

`List::stream` is a method reference. `stream()` is called on each inner list. The first inner list gives `A` and `B`. The second gives `C`. `flatMap` places the three one after another. A sequential stream keeps the list's order, so `A` is before `B` and `B` is before `C`. The order of the groups is also the order inside `List.of`.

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

#### 3.2 You cannot reuse a spent stream

After a terminal operation the stream is spent. A second terminal call on that object throws `IllegalStateException`. The message says that the stream has already been operated on, or that it is closed. This arrives when you try to `count` and also `sum` the same stream. Java does not walk that same object a second time.

> Remember: a middle step gives a new stream, and an ending step gives a result. After that, do not run the same stream again. For new work, take a new stream() from the source.

## Dry run

OrderStream prints 2. That is the count, or the size, after filter and map. Start from the source list, cross out what filter drops, and count what remains. FlatNames prints A-B-C. Each inner name was flattened into one sequence and joined. If the print were nested, map was used where flatMap was needed.

## Common mistakes

- Using a stream a second time. It throws IllegalStateException.
- Thinking filter changes the original list. It does not.
- A terminal operation in the middle, so the rest of the pipeline never attaches.
- map where each element is itself a collection. You wanted flatMap.

## Summary

- **1. A pipeline not a collection.** The source is the place the items come from.
- **2. filter and map.** The `test` from the previous chapter is hidden here.
- **3. flatMap and reuse.** When an item is itself a list, `map(List::stream)` will build a stream of streams.
- a middle step gives a new stream, and an ending step gives a result. After that, do not run the same stream again. For new work, take a new stream() from the source.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. Why is `amounts.stream()` not a copy of the list? After the filter, does 50 stay in the list?

:::answer
**Answer:** `amounts.stream()` is not a copy of the list. It opens a pipeline over that same list. You do not `add` on a stream. The filter keeps `50` out of this pipeline only. Index `0` of the list is still `50`, and the size is still `4`.

```java StreamNotCopyAnswer.java run
import java.util.List;

public class StreamNotCopyAnswer {
    public static void main(String[] args) {
        // filter builds a count; the source list still starts with 50
        List<Integer> amounts = List.of(50, 120, 80, 200);
        long count = amounts.stream().filter(amount -> amount >= 100).count();
        System.out.println(count);
        System.out.println(amounts.get(0));
        System.out.println(amounts.size());
        System.out.println(List.<Integer>of().stream().count());
    }
}
```

**Expected output**

```output
2
50
4
0
```
:::

2. What is the difference between intermediate and terminal? Which side is `filter` on, and which side is `sum` on?

:::answer
**Answer:** An intermediate operation returns another stream and waits. A terminal operation walks the pipeline and returns a result, such as an `int`. `filter` is on the intermediate side. `sum` is on the terminal side. 1. `amounts.stream()` is the source line. That is not a result either.

```java TerminalSumAnswer.java run
import java.util.List;

public class TerminalSumAnswer {
    public static void main(String[] args) {
        // filter is intermediate; sum is the terminal that yields 320
        List<Integer> amounts = List.of(50, 120, 80, 200);
        int total = amounts.stream()
                .filter(amount -> amount >= 100)
                .mapToInt(amount -> amount)
                .sum();
        int onlySmall = List.of(50).stream()
                .filter(amount -> amount >= 100)
                .mapToInt(amount -> amount)
                .sum();
        System.out.println(total);
        System.out.println(onlySmall);
    }
}
```

**Expected output**

```output
320
0
```
:::

3. What does laziness mean in this pipeline? When does `filter` run?

:::answer
**Answer:** Laziness in this pipeline means a middle step does not touch the items until a terminal operation pulls them. `filter` does not run when `stream()` is written. It runs when `sum` runs. 1. `amounts` holds four bills: `50`, `120`, `80`, and `200`. 2.

```java LazyFilterAnswer.java run
import java.util.List;

public class LazyFilterAnswer {
    public static void main(String[] args) {
        // filter is recorded first and runs only when sum pulls values
        List<Integer> amounts = List.of(50, 120, 80, 200);
        var pending = amounts.stream().filter(amount -> {
            System.out.println("see " + amount);
            return amount >= 100;
        });
        System.out.println("before");
        int total = pending.mapToInt(amount -> amount).sum();
        System.out.println(total);
    }
}
```

**Expected output**

```output
before
see 50
see 120
see 80
see 200
320
```
:::

## Interview Q&A

:::qa
How is a stream different from a collection?
---
A list stores items. You can read them by index and, when the list is mutable, you can add. A stream does not store. `stream()` builds a pipeline from the source. `filter` does not remove a bill from the list. It decides whether an item goes forward inside the pipeline.
:::

:::qa
What is the difference between an intermediate and a terminal operation?
---
An intermediate step returns a new stream. `filter`, `map`, `mapToInt`, and `flatMap` sit on this side. After them you can attach more steps. A terminal step gives a result: `sum` is a total, `count` is a number, and `reduce` is one joined value. After that, no step attaches to that stream. `collect` is also terminal.
:::

:::qa
What does laziness mean here?
---
Writing the middle steps does not walk the list at once. `filter` runs when a terminal such as `sum` or `count` asks for it. Write a filter and never take the stream to a terminal, and that condition never runs. The work happens on the ending call.
:::

:::qa
Why do filter and map do different work?
---
`filter` reduces the count. Whatever is false on the predicate does not go forward. 50 and 80 are absent from this total. 120 and 200 are present. The list itself does not change. `map` changes every item that remains. The count stays the same, and the shape changes.
:::

:::qa
When is flatMap needed?
---
When each item is itself many items. A list of groups has lists inside. With `map`, the inner stream stays inside the outer stream. `flatMap` opens that layer. `A`, `B`, and `C` become one long stream, in the order of the groups. `List::stream` turns each inner list into a stream. Then `reduce` joins them with a dash.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Streams](https://docs.oracle.com/javase/tutorial/collections/streams/index.html)
2. [Stream](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html)
3. [Reduction](https://docs.oracle.com/javase/tutorial/collections/streams/reduction.html)
4. [Collections](https://docs.oracle.com/javase/tutorial/collections/index.html)
5. [Collectors](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Collectors.html)
6. [Lambda expressions](https://docs.oracle.com/javase/tutorial/java/javaOO/lambdaexpressions.html)
