---
title: Streams
slug: streams
section: java-core
description: A stream filters, maps, and reduces without editing the source list, and nothing runs until a terminal operation.
tags: [stream, filter, map, reduce]
template: concept
---

## Why it matters

A traditional loop that both filters items and totals them hides which lines keep a name and which lines add to the sum. A stream names each step clearly: filter the long names, map each one to its length, and reduce those lengths to a sum—while leaving the source list unchanged. Interviewers look for the difference between lazy intermediate operations and terminal operations, along with `Collectors.groupingBy`. Where you'll see this in a real job: summing pass marks without a hand-written index loop, while keeping the original student roll intact afterward.

## Definition

A stream is a data-processing pipeline over a source such as a list or array. Intermediate steps like `filter` and `map` only describe what to do, while a terminal step like `reduce` or `collect` actually runs the pipeline without modifying the source list.

Tiny example: starting with Meera, Ram, and Rahul, keeping names longer than `3` characters and summing their lengths gives `10`, while the list's `size()` stays `3`.

## How it works

### Lazy until the end

Calling `names.stream()`, `filter(...)`, or `map(...)` does not walk the list yet. Everything stays lazy until a terminal operation such as `reduce`, `collect`, `count`, `forEach`, or `sum` triggers a single pass over the data. If you forget to end a stream with a terminal operation, nothing executes and no error is thrown.

In the example below, `filter(name -> name.length() > 3)` drops `"Ram"` (length `3`) and keeps `"Meera"` and `"Rahul"`. Then `map(String::length)` turns each surviving name into an `int`, and `reduce(0, Integer::sum)` starts at `0` and adds them (`5 + 5 = 10`). `Integer::sum` is a method reference from the previous chapter, equivalent to the lambda `(a, b) -> a + b`.

Because a stream never edits its source, `names.size()` is still `3` after the pipeline finishes and `"Ram"` is still in the list. When you want a new list of only the long names, use `collect`—the original list stays untouched.

### groupingBy

`Collectors.groupingBy(String::length)` builds a `Map` from each length to the list of names with that length. By default it returns a `HashMap`, so never print the map directly expecting a fixed key order; instead, pull out one key and sort that list. For length `5`, sorting gives `[Meera, Rahul]`, while `"Ram"` sits under key `3`.

Be careful not to confuse the stream operation `map` with the `Map` collection: `map` transforms elements one by one, whereas `groupingBy` groups elements into a `Map`.

Finally, a stream is single-use. Once a terminal operation runs, that stream is spent, so call `names.stream()` again if you need a second pipeline over the same list.

| | filter | map | reduce | groupingBy |
| --- | --- | --- | --- | --- |
| What it is | Keep some elements | Turn each element into another | Fold the elements into one value | Build a map of lists |
| Syntax | `filter(name -> name.length() > 3)` | `map(String::length)` | `reduce(0, Integer::sum)` | `collect(Collectors.groupingBy(String::length))` |
| When to use | A pass mark, a long name | A length, a fee | A sum, a count | Names by length, orders by city |
| Performance or memory | Intermediate, lazy | Intermediate, lazy | Terminal, runs the pipeline | Terminal, builds a map |
| Common pitfall | Forgetting it is not the end | Thinking it edits the source | No terminal, so nothing runs | Printing the map and expecting key order |

Describe the steps as intermediate calls. End with one terminal. Do not mix a manual loop that also removes from the list. The stream reads. It does not `remove`.

`Arrays.stream` on an array belongs here, not in the arrays chapter. `Arrays.stream(row)` is the same pipeline. The source is an array. The sample uses a list.

## Example

First, filter, map, reduce, and then group by length. Guess the three output lines.

```java MarkStream.java run
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

public class MarkStream {
    public static void main(String[] args) {
        // the source list is not edited
        ArrayList<String> names = new ArrayList<String>();
        names.add("Meera");
        names.add("Ram");
        names.add("Rahul");
        int letters = names.stream()
                .filter(name -> name.length() > 3)
                .map(String::length)
                .reduce(0, Integer::sum);
        System.out.println(letters);
        System.out.println(names.size());
        Map<Integer, List<String>> by = names.stream()
                .collect(Collectors.groupingBy(String::length));
        ArrayList<String> five = new ArrayList<String>(by.get(5));
        Collections.sort(five);
        System.out.println(five);
    }
}
```

**Expected output**

```output
10
3
[Meera, Rahul]
```

`"Meera"` and `"Rahul"` each have length `5`, while `"Ram"` has length `3` and is dropped by `filter`. Summing the remaining lengths gives `5 + 5 = 10`, and `names.size()` remains `3` because streams do not modify the source list. The second pipeline groups names by length, pulls out key `5`, and sorts it into `[Meera, Rahul]` so the output order is deterministic rather than relying on `HashMap` iteration order.

Next, `count()` acts as a terminal operation that runs the pipeline and counts matching names.

```java LongNames.java run
import java.util.ArrayList;

public class LongNames {
    public static void main(String[] args) {
        // count is terminal, the list is unchanged
        ArrayList<String> names = new ArrayList<String>();
        names.add("Meera");
        names.add("Ram");
        names.add("Rahul");
        long count = names.stream().filter(name -> name.length() > 3).count();
        System.out.println(count);
        System.out.println(names.size());
    }
}
```

**Expected output**

```output
2
3
```

`"Meera"` and `"Rahul"` pass the filter while `"Ram"` does not, so `count` is `2` and `names.size()` stays `3` because the stream never calls `remove`.

Try it yourself: with the same three names and the filter `name.length() > 3`, what is the sum of lengths, and is `"Ram"` still in `names`?

:::answer
The sum is `10`, and `"Ram"` is still in `names`. `filter` does not remove elements from the source list, so `names.size()` stays `3` and a second stream still sees `"Ram"`. If you want a filtered list without `"Ram"`, build a new one with `collect` rather than mutating the original list inside the pipeline.
:::

## Common mistakes

- Expecting `filter` to delete elements from the underlying `ArrayList`.
- Writing a stream pipeline with no terminal operation, so nothing executes.
- Reusing a stream after a terminal operation like `reduce` instead of calling `stream()` again.
- Printing a `groupingBy` map directly and assuming a fixed key order.
- Confusing the stream `map` operation with the `Map` collection interface.
- Treating `Arrays.stream` as an array-only trick—it uses the exact same stream pipeline model.

## Summary

- **Pipeline structure:** Start with `stream()`, chain intermediate steps, and end with one terminal operation.
- **Lazy execution:** `filter` and `map` wait until a terminal operation like `reduce`, `collect`, or `count` triggers execution.
- **Non-mutating:** The source list stays unchanged (`names.size()` remains `3` and `"Ram"` stays in the list).
- **Reduction:** `reduce(0, Integer::sum)` folds the mapped lengths into `10`.
- **Grouping:** `groupingBy` builds a `Map`; sort extracted lists before printing if you need deterministic output.

Next, `Optional` represents a potentially missing value explicitly instead of returning a `null` that callers might forget to check.

## Practice

1. With `Meera`, `Ram`, and `Rahul`, you filter `length() > 3`, map to `String::length`, and reduce with `0` and `Integer::sum`. What is the result, and what is `names.size()` afterward?

:::answer
`10`, and `names.size()` is `3`. `"Meera"` and `"Rahul"` each contribute `5`, while `"Ram"` is filtered out of the pipeline but remains in `names` because streams do not call `remove`.
:::

2. You run `groupingBy(String::length)` on those names, extract the list for key `5`, and sort it. What is printed?

:::answer
`[Meera, Rahul]`. Both `"Meera"` and `"Rahul"` have length `5` (while `"Ram"` sits under key `3`), and sorting produces alphabetical order without relying on `HashMap` key order.
:::

## Interview Q&A

:::qa
What is the difference between intermediate and terminal operations?
---
Intermediate operations like `filter` and `map` return a new `Stream` and are lazy—they do not traverse the source data on their own. Terminal operations like `reduce`, `collect`, and `count` trigger a single pass through the pipeline and produce a final result. Once a terminal operation runs, the stream is consumed and cannot be reused; call `names.stream()` again for another query.
:::

:::qa
Why did names.size() stay 3 after filtering?
---
Because streams only read from their source and never remove elements from it. `"Ram"` failed the `filter` predicate, so his length was excluded from the sum, but he remained in `names`. If you need a separate list containing only the matching names, use `collect` to build a new collection.
:::

:::qa
What does reduce(0, Integer::sum) do here?
---
It starts with an identity value of `0` and adds each mapped length (`5 + 5`) to produce `10`. `Integer::sum` is a method reference equivalent to `(a, b) -> a + b`, and the `0` identity ensures an empty stream safely returns `0` instead of throwing.
:::

:::qa
Why sort the grouped list before printing in MarkStream?
---
`Collectors.groupingBy` returns a `HashMap` by default, which does not guarantee key order, and you should not lock tests to an unspecified map print order. Extracting the list for key `5` into an `ArrayList` and calling `Collections.sort` ensures `[Meera, Rahul]` prints deterministically.
:::

:::qa
How does Arrays.stream fit into streams?
---
`Arrays.stream(row)` creates a stream over an array so you can chain the exact same `filter`, `map`, and `reduce` operations as `names.stream()`, and just like a list stream, it does not mutate the underlying array.
:::
