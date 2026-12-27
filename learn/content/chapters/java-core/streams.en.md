---
title: Streams
slug: streams
section: java-core
description: A Stream processes collections via lazy intermediate operations (filter, map) and one terminal operation (reduce, collect), leaving the source unmutated by default.
tags: [stream, filter, map, reduce]
template: concept
---

## Why it matters

Think about how you normally process a list with a `for` loop: you create a temporary list, write an `if` to filter, transform the item, and add to an accumulator—all tangled together in one block. If someone reads that loop six months later, they have to trace every line to figure out *what* you are trying to compute, and one stray `.remove()` call silently corrupts the original list.

A `Stream` flips that around: you describe *what* each step should do as a clean pipeline (`filter`, then `map`, then `reduce`), and Java fuses stateless operations into a single pass without mutating your original collection by default (unless a lambda deliberately causes side effects, which is an anti-pattern; stateful operations like `sorted`, `distinct`, or `groupingBy` buffer elements first).

## Definition

A **`Stream<T>`** is a single-use data-processing pipeline over a source such as a `List`, `Set`, or `Arrays.stream(arr)`. It is **not** a data structure that stores elements in memory; it only carries values from a source through a chain of operations.

Every stream pipeline has two kinds of operations:
- **Intermediate operations** (`filter`, `map`, `sorted`) are **lazy**—they return a new `Stream` and do zero work until the end of the pipeline is reached.
- **Terminal operations** (`reduce`, `collect`, `count`, `forEach`) pull data through the pipeline, produce a final result, and close the stream.

## How it works

### Tracing lazy evaluation and the single-use rule

Suppose `names` holds `["Meera", "Ram", "Rahul"]`, and you write:

```java
int total = names.stream()
    .filter(n -> n.length() > 3)   // intermediate (lazy)
    .map(String::length)           // intermediate (lazy)
    .reduce(0, Integer::sum);      // terminal (triggers execution)
```

If you stop right after `.map(String::length)` without calling `.reduce(...)`, nothing runs at all—Java has only recorded the recipe. The moment `.reduce(0, Integer::sum)` runs, each element flows through the pipeline one by one:
- `"Meera"` passes `length() > 3`, maps to `5`, and adds to `0` (`0 + 5 = 5`).
- `"Ram"` fails `length() > 3` (`3 > 3` is `false`), so it is skipped and never even reaches `map`.
- `"Rahul"` passes `length() > 3`, maps to `5`, and adds to `5` (`5 + 5 = 10`).

Notice two things here. First, `names` itself still has all three strings (`names.size()` is `3`). Second, once `.reduce(...)` finishes, that `Stream` is spent—if you try to call `.count()` on the same `Stream` reference, Java throws `IllegalStateException`. Just call `names.stream()` again whenever you need a fresh pipeline.

### Flattening nested lists with `flatMap` and short-circuiting

What happens when your source is nested, like a `List<List<String>>` holding student names from multiple batches? Calling `.map(List::stream)` transforms each inner list into a `Stream<String>`, leaving you with an awkward `Stream<Stream<String>>`. **`flatMap(List::stream)`** unwraps and merges those inner streams into a single flat `Stream<String>` so downstream steps see individual names one after another.

Because stream pipelines pull elements lazily one at a time, **short-circuit operations** can stop early without scanning the rest of the collection:
- **`limit(n)`** (intermediate): stops pulling upstream items once `n` elements have passed through.
- **`anyMatch(predicate)`** (terminal): returns `true` and stops immediately at the very first matching element.
- **`findFirst()`** (terminal): returns an `Optional<T>` (covered in ch44) holding the first element that reaches it and skips everything after it.

### Core stream operations at a glance

| | filter | map | reduce | groupingBy |
| --- | --- | --- | --- | --- |
| What it is | Keeps matching elements | Transforms each element | Folds into one value | Groups into `Map<K, List<V>>` |
| Syntax | `filter(n -> n.length() > 3)` | `map(String::length)` | `reduce(0, Integer::sum)` | `collect(Collectors.groupingBy(...))` |
| Phase | Intermediate (lazy) | Intermediate (lazy) | Terminal | Terminal |
| Common pitfall | Forgetting terminal op | Confusing with `Map` type | Omitting identity value | Expecting sorted keys from `HashMap` |

One subtle detail with `Collectors.groupingBy(...)`: it builds a `HashMap` by default, which makes no guarantees about key order. If you need deterministic output order, sort the extracted lists or keys afterward.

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

Finally, flatten a `List<List<String>>` with `flatMap` and watch `limit`, `anyMatch`, and `findFirst` short-circuit early.

```java FlatShortStream.java run
import java.util.List;
import java.util.stream.Collectors;

public class FlatShortStream {
    public static void main(String[] args) {
        // flatMap flattens nested lists; limit short-circuits upstream work
        List<List<String>> batches = List.of(
                List.of("Meera", "Ram"),
                List.of("Rahul", "Asha", "Dev")
        );

        List<String> topTwoLong = batches.stream()
                .flatMap(List::stream)
                .filter(name -> {
                    System.out.println("checking " + name);
                    return name.length() >= 4;
                })
                .limit(2)
                .collect(Collectors.toList());
        System.out.println(topTwoLong);

        boolean hasThreeLetter = batches.stream()
                .flatMap(List::stream)
                .anyMatch(name -> name.length() == 3);
        System.out.println(hasThreeLetter);

        String firstA = batches.stream()
                .flatMap(List::stream)
                .filter(name -> name.startsWith("A"))
                .findFirst()
                .orElse("none");
        System.out.println(firstA);
    }
}
```

**Expected output**

```output
checking Meera
checking Ram
checking Rahul
[Meera, Rahul]
true
Asha
```

Look closely at the trace lines: as soon as `"Rahul"` gave `limit(2)` its second match, the pipeline stopped pulling elements—`"Asha"` and `"Dev"` were never even checked.

### Try it yourself

With the same three names and `name.length() > 3`, what is the sum of lengths, and is `"Ram"` still in `names`?

:::answer
`10`, and yes, `"Ram"` is still in `names` because stream operations themselves do not mutate their source collection (a lambda inside `forEach` or `map` *could* mutate external or source state, which is an anti-pattern to avoid).
:::

## Common mistakes

- Leaving off a terminal operation like `collect`, `reduce`, `count`, or `forEach`; without one, the intermediate steps sit idle and never execute.
- Reusing a `Stream` variable after a terminal operation has already run—this throws `IllegalStateException`, so always call `.stream()` again for a new pipeline.
- Expecting `filter(...)` to delete elements from the original `List`; stream operations themselves do not mutate the source, so collect into a new list with `collect(Collectors.toList())` when you want a filtered copy.
- Mutating an external list or counter inside `forEach(...)`, which breaks the stateless design of streams and causes subtle bugs if the stream ever runs in parallel.
- Using `map(List::stream)` instead of `flatMap(List::stream)` on nested collections, which produces a `Stream<Stream<T>>` instead of a flat `Stream<T>`.

## Summary

- A `Stream` chains lazy intermediate operations (`filter`, `map`, `flatMap`, `limit`) and ends with one terminal operation (`reduce`, `collect`, `count`, `findFirst`).
- Stream operations do not mutate the source collection (`names.size()` stays `3` after filtering); avoid mutating external or source state inside lambdas.
- Each `Stream` is single-use; call `.stream()` again for another pipeline.
- `flatMap` flattens nested collections into a single stream, while short-circuit ops (`limit`, `anyMatch`, `findFirst`) stop pulling upstream elements as soon as they are satisfied.
- `reduce(0, Integer::sum)` folds elements into one value, and `Collectors.groupingBy(...)` builds a `Map<K, List<V>>`.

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
Stream operations do not modify their underlying source by default (though a lambda inside `forEach` or `map` could mutate external or source state as an anti-pattern). `filter` only skips non-matching elements within the pipeline; to get a smaller list, collect into a new list with `collect`.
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

:::qa
How does flatMap differ from map, and what are short-circuit stream operations?
---
`map` turns each element into one output value (1-to-1), whereas `flatMap` turns each element into a `Stream` and flattens them all into a single continuous stream (1-to-many, e.g., `List<List<String>>` to `Stream<String>`). Short-circuit operations like `limit`, `anyMatch`, and `findFirst` stop pulling upstream elements the moment their condition is satisfied.
:::

### Say this in the interview:

- "Intermediate operations like `filter`, `map`, and `flatMap` are lazy—nothing executes until a terminal operation like `toList()`, `count()`, or `findFirst()` runs."
- "`flatMap` flattens nested containers (like `List<List<T>>`) into a single stream, and short-circuit operations (`anyMatch`, `findFirst`, `limit`) stop pulling elements early."
- "A `Stream` is single-use rather than a storage structure; calling a second terminal operation on the same stream throws `IllegalStateException`."
