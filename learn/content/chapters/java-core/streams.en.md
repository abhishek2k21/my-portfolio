---
title: Streams
slug: streams
section: java-core
description: A stream filters, maps, and reduces without editing the source list. Nothing runs until a terminal operation. groupingBy builds a map of lists.
tags: [stream, filter, map, reduce]
template: concept
---

## Why it matters

A loop that both filters and totals hides which lines keep a name and which lines add. A stream names the steps: filter the long names, map each one to its length, reduce the lengths to a sum. The source list stays the same size. Interviewers want lazy versus terminal, and `groupingBy`. Where you'll see this in a real job: pass marks summed without a hand-written index, and the roll still intact afterward.

## Definition

A stream is a pipeline over a source. Intermediate operations, such as `filter` and `map`, describe work. A terminal operation, such as `reduce` or `collect`, runs the pipeline. The source is not mutated.

Think of a tea strainer and a counter, not a new jar of tea. The leaves stay in the pot. You count what passed the strainer. You do not throw the pot away.

Tiny example: Meera, Ram, and Rahul, keep length greater than 3, add the lengths. The sum is 10. The list size stays 3.

## How it works

### Lazy until the end

`names.stream()` does not walk the list. `filter` does not walk it. `map` does not walk it. `reduce` is terminal, so the walk happens there, once. If you never call a terminal operation, nothing runs. That is why a stream variable you forget to finish does no work and throws no error. Always end with `reduce`, `collect`, `count`, `forEach`, or `sum`.

`filter(name -> name.length() > 3)` drops Ram, length 3. Meera and Rahul stay. `map(String::length)` turns each survivor into an int. `reduce(0, Integer::sum)` starts at 0 and adds. 5 + 5 is 10. `Integer::sum` is the method reference from the last chapter. A lambda `(a, b) -> a + b` is the same reduce.

The source is not a copy you edit. After the pipeline, `names.size()` is still 3. Ram is still in the list. If you needed a new list of the long names, `collect` builds one. The original stays.

### groupingBy

`Collectors.groupingBy(String::length)` builds a `Map` from length to the names of that length. The map is a `HashMap` unless you ask for another. Do not print the map and expect key order. Pull one key and sort that list. Length 5 is Meera and Rahul. Sorted, that is `[Meera, Rahul]`. Ram is under 3 and is not printed.

`map` does not mean the map collection. `map` on a stream transforms elements. `groupingBy` collects into a `Map`. The two words collide. Say "transform" for `map` and "group" for `groupingBy` when you explain them out loud.

A stream is one shot. After the terminal operation you do not reuse it. Call `names.stream()` again for a second pipeline. The list is the thing you keep.

| | filter | map | reduce | groupingBy |
| --- | --- | --- | --- | --- |
| What it is | Keep some elements | Turn each element into another | Fold the elements into one value | Build a map of lists |
| Syntax | `filter(name -> name.length() > 3)` | `map(String::length)` | `reduce(0, Integer::sum)` | `collect(Collectors.groupingBy(String::length))` |
| When to use | A pass mark, a long name | A length, a fee | A sum, a count | Names by length, orders by city |
| Performance or memory | Intermediate, lazy | Intermediate, lazy | Terminal, runs the pipeline | Terminal, builds a map |
| Common pitfall | Forgetting it is not the end | Thinking it edits the source | No terminal, so nothing runs | Printing the map and expecting key order |

Which one should you pick? Describe the steps as intermediate calls. End with one terminal. Do not mix a manual loop that also removes from the list. The stream reads. It does not `remove`.

`Arrays.stream` on an array belongs here, not in the arrays chapter. `Arrays.stream(row)` is the same pipeline with an array as the source. The sample uses a list.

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

Meera is 5 and Rahul is 5. Ram is 3 and the filter drops him. 5 + 5 is 10. `size` is still 3, so the source did not lose Ram. The second pipeline groups by length. Key 5 holds Meera and Rahul. Sort makes the print stable, because the group's list order is not a promise you should lean on for a hash map. The source order was Meera, Ram, Rahul. The grouped line is alphabetical.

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

Meera and Rahul pass the filter. Ram does not. `count` is 2. The list size stays 3, because the stream did not call `remove`.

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
groupingBy uses a map. A HashMap does not promise the order of values inside a bucket's list in a way you should lock a test to, and it does not promise key order. Pull key 5, copy into an ArrayList, and Collections.sort. The print is then [Meera, Rahul]. Printing the map itself would be a flaky test. The same rule applied to HashSet and HashMap earlier.
:::

:::qa
Where does Arrays.stream belong?
---
Here. The arrays chapter stopped at Arrays.sort and the fixed asList view. A pipeline over an array is a stream, so it is this chapter. Arrays.stream(row) then filter and reduce is the same shape as names.stream(). The source is the array. The array is not mutated by the pipeline either.
:::
