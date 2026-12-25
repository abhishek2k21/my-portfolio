---
title: Streams
slug: streams
section: java-core
description: A Stream processes collections via lazy intermediate operations (filter, map) and one terminal operation (reduce, collect) without mutating the source.
tags: [stream, filter, map, reduce]
template: concept
---

## Why it matters

Hand-written `for` loops that filter, transform, and accumulate in one block obscure intent and invite off-by-one or mutation bugs. A `Stream` expresses each step declaratively while leaving the original collection untouched.

Where you'll see this in a real job: transforming DTO lists, filtering active records, summing invoice totals, or grouping orders by status with `Collectors.groupingBy`.

## Definition

A **`Stream<T>`** is a single-use data-processing pipeline over a source (`List`, `Set`, or `Arrays.stream(arr)`).
- **Intermediate operations** (`filter`, `map`, `sorted`) are **lazy**—they return a new `Stream` and do not execute yet.
- **Terminal operations** (`reduce`, `collect`, `count`, `forEach`) trigger a single pass and produce the final result.
- Streams **never mutate** the underlying source collection.

## How it works

### 1. Lazy Evaluation & Single-Use Rule

Calling `names.stream().filter(...).map(...)` builds a pipeline description without touching any element. Execution only starts when a terminal operation runs—if you omit the terminal operation, nothing happens.

```text
int total = names.stream()
    .filter(n -> n.length() > 3)   // intermediate (lazy)
    .map(String::length)           // intermediate (lazy)
    .reduce(0, Integer::sum);      // terminal (triggers execution)
```

Once a terminal operation finishes, that `Stream` is consumed. Call `.stream()` again to run a second pipeline.

### 2. Core Stream Operations

| | filter | map | reduce | groupingBy |
| --- | --- | --- | --- | --- |
| What it is | Keeps matching elements | Transforms each element | Folds into one value | Groups into `Map<K, List<V>>` |
| Syntax | `filter(n -> n.length() > 3)` | `map(String::length)` | `reduce(0, Integer::sum)` | `collect(Collectors.groupingBy(...))` |
| Phase | Intermediate (lazy) | Intermediate (lazy) | Terminal | Terminal |
| Common pitfall | Forgetting terminal op | Confusing with `Map` type | Omitting identity value | Expecting sorted keys from `HashMap` |

`Collectors.groupingBy(...)` returns a `HashMap` by default—sort extracted lists or keys if you need deterministic output order.

## Example

First, filter names longer than 3 characters, sum their lengths with `reduce`, verify `names.size()` is unchanged, and group by length.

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

- `"Ram"` (length `3`) was filtered out of the sum (`5 + 5 = 10`), but `names.size()` stayed `3`.

Next, use `count()` as a terminal operation.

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

### Try it yourself

With the same three names and `name.length() > 3`, what is the sum of lengths, and is `"Ram"` still in `names`?

:::answer
`10`, and yes, `"Ram"` is still in `names` because streams never mutate their source collection.
:::

## Common mistakes

- **Omitting a terminal operation:** Without `collect`, `reduce`, `count`, or `forEach`, intermediate steps never execute.
- **Reusing a consumed stream:** Calling a second operation on the same `Stream` throws `IllegalStateException`; call `.stream()` again.
- **Expecting `filter` to remove from the source:** Streams are read-only pipelines; use `collect(Collectors.toList())` to build a new filtered list.
- **Mutating external state inside `forEach`:** Avoid modifying shared collections or counters from stream lambdas.

## Summary

- A `Stream` chains lazy intermediate operations (`filter`, `map`) and ends with one terminal operation (`reduce`, `collect`, `count`).
- Streams never mutate the source collection—`names.size()` stays `3` after filtering.
- Each `Stream` is single-use; call `.stream()` again for another pipeline.
- `reduce(0, Integer::sum)` folds elements into a single result starting from an identity value.
- `Collectors.groupingBy(...)` builds a `Map<K, List<V>>` (backed by `HashMap` by default).

Next, `Optional` handles potentially absent values (like `findFirst()` results) without returning raw `null`.

## Practice

1. With `Meera`, `Ram`, and `Rahul`, you filter `length() > 3`, map to `String::length`, and reduce with `0` and `Integer::sum`. What is the result, and what is `names.size()` afterward?

:::answer
`10`, and `names.size()` is `3`.
:::

2. You run `groupingBy(String::length)` on those names, extract the list for key `5`, and sort it. What is printed?

:::answer
`[Meera, Rahul]`.
:::

## Interview Q&A

:::qa
What is the difference between intermediate and terminal operations?
---
Intermediate operations (`filter`, `map`) are lazy and return a new `Stream`. Terminal operations (`reduce`, `collect`, `count`) trigger execution over the pipeline and produce a final value or side effect, consuming the stream.
:::

:::qa
Why did names.size() stay 3 after filtering?
---
Streams do not modify their underlying source. `filter` only skips non-matching elements within the pipeline; to get a smaller list, collect into a new list with `collect`.
:::

:::qa
What does reduce(0, Integer::sum) do?
---
It starts with the identity value `0` and combines each element using `Integer.sum`. If the stream is empty, it safely returns `0`.
:::

:::qa
Why can't you reuse a Stream after a terminal operation?
---
A `Stream` is a one-shot pipeline, not a data structure. Once a terminal operation runs, reusing that `Stream` throws `IllegalStateException`.
:::