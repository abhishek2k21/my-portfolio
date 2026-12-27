---
title: Arrays
slug: arrays
section: java-core
description: An array stores a fixed-size, 0-indexed row of same-type values under one variable name, with utilities in java.util.Arrays.
tags: [arrays, index, length]
template: concept
---

## Why it matters

Storing five marks in `mark1` through `mark5` makes looping impossible. Now imagine 500 students. Arrays fix that, yet two surprises hit beginners right away. First, `marks[marks.length]` compiles fine and then crashes at runtime with `ArrayIndexOutOfBoundsException`. Second, `System.out.println(marks)` prints gibberish like `[I@4617c264` instead of your numbers.

Once you picture how Java lays an array out in memory and why indexes start at `0`, both of those surprises make complete sense.

## Definition

An **array** is a fixed-size, indexed container holding values of the same type under a single variable name (primitive arrays are typically laid out contiguously by the JVM, while object and 2D arrays store references to separately allocated objects).

Wait—why do indexes start at `0` instead of `1`? Because under the hood, an index is an *offset* from the start address of the array. The first element sits `0` steps away from the base address, so it lives at index `0`, and the last valid slot is always `length - 1`. Also note that `length` is a **field** on the array (no parentheses), and once an array is created, its size cannot change.

## How it works

### Creating arrays, defaults, and why `length` is off-limits as an index

You can create an array in two ways:
- With a literal like `int[] marks = { 72, 81, 69 };`, which allocates the slots and fills them in one shot.
- With `new int[3]`, which allocates 3 empty slots and fills them with Java's type defaults (`0` for numbers, `false` for `boolean`, `null` for objects like `String`).

When looping, always use `for (int i = 0; i < marks.length; i++)`. Using `<=` steps onto `marks[marks.length]` and crashes because there is no slot at `length`. For grids or matrices, `int[][] grid` is simply an array where each slot points to another array (`grid[row][col]`).

:::diagram
title: Five marks, indexes from zero
caption: The first mark sits at index 0 and the last at index 4. length is 5 and is not itself a slot you can read as a mark.
lane: "[0] 72" | "[1] 81" | "[2] 69" | "[3] 90" | "[4] 77"
:::

### Why `System.out.println(marks)` prints `[I@...` and how `java.util.Arrays` helps

An array variable in Java holds a **reference** (a pointer) to the array object in heap memory, not the numbers themselves. So printing `marks` directly prints its internal type signature (`[I` for `int[]`) plus a hash code.

To print the values, use `Arrays.toString(marks)` (or `Arrays.deepToString(grid)` for 2D arrays). The `java.util.Arrays` class also gives you four everyday helpers:
- `Arrays.sort(arr)` sorts in place.
- `Arrays.binarySearch(arr, key)` searches a **sorted** array (returning the index if found, or `-(insertionPoint) - 1` if not found).
- `Arrays.fill(arr, val)` fills every slot.
- `Arrays.copyOf(arr, newLen)` creates a resized copy padded with `0` or `null`.

| | `==` | `Arrays.equals(a, b)` |
| --- | --- | --- |
| What it checks | Same array object in memory | Same length and matching elements in order |
| Syntax | `marks == again` | `Arrays.equals(marks, again)` |
| Common pitfall | Two identical arrays return `false` | Using `equals` instead of `deepEquals` on 2D arrays |

Here's the catch: two separate arrays with `{ 69, 72, 81 }` live at different addresses in memory, so `marks == again` returns `false`. Use `Arrays.equals` when you want to compare contents, and reach for `ArrayList` (covered later) when you need a list that grows dynamically.

## Example

First, index an array, read `length`, and sum all elements in a loop.

```java SubjectMarks.java run
public class SubjectMarks {
    public static void main(String[] args) {
        // Index 0 is the first subject; length is not a slot
        int[] marks = { 72, 81, 69, 90, 77 };
        System.out.println(marks[0]);
        System.out.println(marks.length);
        int total = 0;
        for (int i = 0; i < marks.length; i++) {
            total = total + marks[i];
        }
        System.out.println(total);
    }
}
```

**Expected output**

```output
72
5
389
```

`marks[0]` is `72`, `marks.length` is `5`, and the loop walks indexes `0` through `4`.

Next, test the `java.util.Arrays` helpers (`toString`, `sort`, `binarySearch`, `fill`, `copyOf`, `copyOfRange`, `equals`).

```java ArrayTools.java run
import java.util.Arrays;

public class ArrayTools {
    public static void main(String[] args) {
        int[] marks = { 72, 81, 69 };
        // toString shows the numbers; println on the array itself does not
        System.out.println(Arrays.toString(marks));
        Arrays.sort(marks);
        System.out.println(Arrays.toString(marks));
        System.out.println(Arrays.binarySearch(marks, 72));
        int[] blank = new int[3];
        Arrays.fill(blank, 7);
        System.out.println(Arrays.toString(blank));
        System.out.println(Arrays.toString(Arrays.copyOf(marks, 5)));
        System.out.println(Arrays.toString(Arrays.copyOfRange(marks, 0, 2)));
        int[] again = { 69, 72, 81 };
        System.out.println(marks == again);
        System.out.println(Arrays.equals(marks, again));
    }
}
```

**Expected output**

```output
[72, 81, 69]
[69, 72, 81]
1
[7, 7, 7]
[69, 72, 81, 0, 0]
[69, 72]
false
true
```

Notice `copyOfRange(marks, 0, 2)` stops before index `2`, and `==` returns `false` while `Arrays.equals` returns `true`.

Finally, read a 2D array and print it with `Arrays.deepToString`.

```java MarksGrid.java run
import java.util.Arrays;

public class MarksGrid {
    public static void main(String[] args) {
        // A 2D array is an array of arrays
        int[][] grid = { { 1, 2 }, { 3, 4 } };
        System.out.println(grid[1][0]);
        System.out.println(Arrays.deepToString(grid));
    }
}
```

**Expected output**

```output
3
[[1, 2], [3, 4]]
```

`grid[1][0]` goes to row `1`, then column `0`, giving `3`.

### Try it yourself

On `{ 72, 81, 69, 90, 77 }`, what does `marks[marks.length - 1]` print, and what happens with `marks[marks.length]`?

:::answer
`marks[marks.length - 1]` (`marks[4]`) prints `77`. `marks[marks.length]` (`marks[5]`) throws `ArrayIndexOutOfBoundsException` at runtime.
:::

## Common mistakes

- Treating `marks[1]` as the first element, which skips `marks[0]` and throws off your logic.
- Writing `i <= marks.length` in a `for` loop—it steps one slot past the end and crashes at runtime.
- Writing `marks.length()` with parentheses; on arrays, `length` is a field, not a method.
- Comparing two arrays with `==` instead of `Arrays.equals`, which compares memory references instead of values.

## Summary

- An array holds a fixed-size row of same-type values under one name.
- Indexing is 0-based, with the last valid slot at `length - 1`.
- `arr.length` (no parentheses) gives the slot count; new arrays initialize to `0`, `false`, or `null`.
- Use `java.util.Arrays` (`toString`, `sort`, `binarySearch`, `copyOf`, `equals`) to inspect, sort, copy, and compare arrays.
- Arrays cannot grow in place; allocate a new array (e.g., `Arrays.copyOf`) when you need more capacity.

## Practice

1. You declare `String[] seats = new String[3];` and print `seats[0]`. What prints, and why?

:::answer
`null` prints because newly allocated object arrays default every slot to `null`, not `""`.
:::

## Interview Q&A

:::qa
What happens if you access arr[arr.length]?
---
It often compiles because the compiler doesn't track runtime bounds, but at runtime the JVM throws `ArrayIndexOutOfBoundsException` since valid indexes run from `0` to `arr.length - 1`.
:::

:::qa
What is the difference between == and Arrays.equals()?
---
`==` checks whether two variables reference the exact same array object in memory, whereas `Arrays.equals(a, b)` checks whether both arrays have the same length and equal elements in order.
:::

:::qa
Can you resize an array in place?
---
No. An array's length is fixed at creation. To grow or shrink it, allocate a new array (e.g., via `Arrays.copyOf`) and copy elements over, or use `ArrayList`.
:::

:::qa
What are the default values in a newly allocated array?
---
Numeric arrays (`int[]`, `double[]`) default to `0` / `0.0`, `boolean[]` defaults to `false`, and object arrays (`String[]`) default to `null`.
:::

### Say this in the interview:

- "A Java array is a fixed-length indexed object whose valid indexes run from `0` to `array.length - 1`."
- "Array elements automatically initialize to type defaults (`0`, `false`, or `null`) when allocated with `new`."
- "Use `Arrays.toString(arr)` to print contents and `Arrays.equals(a, b)` to compare elements, because `==` only compares array references."
