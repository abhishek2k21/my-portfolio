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

Filter, map, reduce, then group. Guess three lines.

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

Meera is 5. Rahul is 5. Ram is 3. The filter drops him. 5 + 5 is 10. The first line is 10. `size` is still 3. The source did not lose Ram. The second pipeline groups by length. Key 5 holds Meera and Rahul. Sort makes the print stable. The group's list order is not a promise you should lock a test to on a hash map. The source order was Meera, Ram, Rahul. The grouped line is alphabetical.

`count` is terminal too. It runs the pipeline and counts the long names.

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

Meera and Rahul pass the filter. Ram does not. `count` is 2. The list size stays 3. The stream did not call `remove`.

Try it yourself. The same three names, and the filter is `length() > 3`. What is the sum of lengths, and is Ram still in `names`?

:::answer
The sum is 10. Ram is still in the list. filter does not remove from the source. size stays 3. A second stream can see Ram again. If you wanted him gone, you would build a new list with collect, not call remove inside the pipeline.
:::

## Common mistakes

- Expecting `filter` to delete from the `ArrayList`.
- A pipeline with no terminal operation, so nothing runs.
- Reusing a stream after `reduce`. Call `stream()` again.
- Printing a `groupingBy` map and asserting key order.
- Confusing `map` the operation with `Map` the collection.
- `Arrays.stream` hidden in the arrays chapter. It belongs here.

## Summary

- **Pipeline.** `stream`, then intermediate steps, then one terminal operation.
- **Lazy.** `filter` and `map` wait. `reduce` and `collect` run the walk.
- **Source.** The list size stays 3. Ram is still there.
- **Sum.** Lengths over 3 add to 10. `Integer::sum` is the reducer.
- **Group.** `groupingBy` builds a map. Sort the list you pull out before you print it.

Next, a missing name is an `Optional`, not a null you might forget to test.

## Practice

1. Names are Meera, Ram, and Rahul. Filter `length() > 3`, map to length, reduce with a sum from 0. What is the number, and what is `names.size()` after?

:::answer
10, and size is 3. Meera and Rahul contribute 5 each. Ram is filtered out of the sum and stays in the list. The stream did not call remove. A new list, if you collected one, would be separate.
:::

2. `groupingBy(String::length)` on those names, then the list at key 5, sorted. What is printed?

:::answer
[Meera, Rahul]. Both have length 5. Ram has length 3 and is under another key. Sort makes the two names alphabetical. The map itself is not printed, because a HashMap does not promise key order.
:::

## Interview Q&A

:::qa
What is the difference between intermediate and terminal?
---
filter and map are intermediate. They return a stream and do not walk the source yet. reduce and collect are terminal. They run the whole pipeline once. A stream you never finish does nothing. After a terminal operation the stream is spent. Call names.stream() again for another question. The list is what you keep between pipelines.
:::

:::qa
Why did the list size stay 3?
---
The stream reads. It does not remove. Ram failed the filter, so his length was not added, and he is still at his index. If the requirement is a new collection of the long names, collect builds it. The original roll stays for the next question. This is the opposite of Iterator.remove, which edits the list on purpose.
:::

:::qa
What does reduce do here?
---
reduce(0, Integer::sum) starts at 0 and adds each length. The lengths are 5 and 5 after the filter and the map. The result is 10. Integer::sum is the method reference for adding two ints. A lambda (a, b) -> a + b is the same reducer. The 0 matters. An empty pipeline would return 0, not throw.
:::

:::qa
Why sort the grouped list before printing?
---
groupingBy uses a map. A HashMap does not promise key order, and the order inside a group's list is not something you should lock a test to. Pull key 5, copy into an ArrayList, and Collections.sort. The print is then [Meera, Rahul]. Printing the map itself would be a flaky test. The same rule applied to HashSet and HashMap earlier.
:::

:::qa
Where does Arrays.stream belong?
---
Here. The arrays chapter stopped at Arrays.sort and the fixed asList view. A pipeline over an array is a stream, so it is this chapter. Arrays.stream(row) then filter and reduce is the same shape as names.stream(). The source is the array. The array is not mutated by the pipeline either.
:::
