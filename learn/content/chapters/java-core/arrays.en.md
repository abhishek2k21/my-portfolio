---
title: Arrays
slug: arrays
section: java-core
description: An array stores a fixed-size, 0-indexed row of same-type values under one variable name, with utilities in java.util.Arrays.
tags: [arrays, index, length]
template: concept
---

## Why it matters

Five separate variables can't be summed in a loop, and reading `marks[marks.length]` compiles cleanly only to throw `ArrayIndexOutOfBoundsException` at runtime. Even `System.out.println(marks)` prints `[I@` plus a memory identity hex instead of the numbers inside.

Where you'll see this in a real job: fixed-size buffers, batch sensor/metric payloads, and off-by-one (`i < arr.length`) interview checks.

## Definition

An **array** is a fixed-size, contiguous row of values sharing one type under a single variable name.
- Indexes start at **`0`**, so the last valid index is `length - 1`.
- `length` is a **field** (no parentheses), and an array's size cannot change once created.

## How it works

### 1. Creating, Indexing, and Defaults

- **Literal vs `new`:** `int[] marks = { 72, 81, 69 };` allocates and fills in one step; `new int[3]` allocates 3 slots with type defaults (`0` for numbers, `false` for `boolean`, `null` for objects like `String`).
- **Looping safely:** Always walk with `for (int i = 0; i < marks.length; i++)`—using `<=` steps onto `marks[marks.length]` and crashes.
- **2D arrays:** `int[][] grid` is an array of arrays (`grid[row][col]`); print it with `Arrays.deepToString(grid)`.

:::diagram
title: Five marks, indexes from zero
caption: The first mark sits at index 0 and the last at index 4. length is 5 and is not itself a slot you can read as a mark.
lane: "[0] 72" | "[1] 81" | "[2] 69" | "[3] 90" | "[4] 77"
:::

### 2. `java.util.Arrays` Utilities & `==` vs `Arrays.equals`

`Arrays.toString(arr)` formats values cleanly, `Arrays.sort(arr)` sorts in place, `Arrays.binarySearch(arr, key)` searches a **sorted** array, `Arrays.fill(arr, val)` fills every slot, and `Arrays.copyOf(arr, newLen)` creates a resized copy (padding extras with `0`/`null`).

| | `==` | `Arrays.equals(a, b)` |
| --- | --- | --- |
| What it checks | Same array object in memory | Same length and matching elements in order |
| Syntax | `marks == again` | `Arrays.equals(marks, again)` |
| Common pitfall | Two identical arrays return `false` | Using `equals` instead of `deepEquals` on 2D arrays |

Which one should you pick? Use `Arrays.equals` to compare contents, and `ArrayList` (covered later) when you need a list that grows dynamically.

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

- `marks[0]` is `72`, `marks.length` is `5`, and the loop sums indexes `0` through `4`.

Next, use `java.util.Arrays` helpers (`toString`, `sort`, `binarySearch`, `fill`, `copyOf`, `copyOfRange`, `equals`).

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

- `copyOfRange(marks, 0, 2)` excludes index `2`; `==` is `false` while `Arrays.equals` is `true`.

Finally, access a 2D array and print it with `Arrays.deepToString`.

```java SeatGrid.java run
import java.util.Arrays;

public class SeatGrid {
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

- `grid[1][0]` reads row `1`, column `0` (`3`).

### Try it yourself

On `{ 72, 81, 69, 90, 77 }`, what does `marks[marks.length - 1]` print, and what happens with `marks[marks.length]`?

:::answer
`marks[marks.length - 1]` (`marks[4]`) prints `77`. `marks[marks.length]` (`marks[5]`) throws `ArrayIndexOutOfBoundsException` at runtime.
:::

## Common mistakes

- **1-based indexing:** Treating `marks[1]` as the first element skips `marks[0]`.
- **Looping with `i <= marks.length`:** Steps one slot past the end and crashes at runtime.
- **Writing `marks.length()`:** `length` on an array is a field, not a method.
- **Comparing arrays with `==`:** Checks object identity instead of contents; use `Arrays.equals`.

## Summary

- An array holds a fixed-size row of same-type values under one name.
- Indexing is 0-based, with the last valid slot at `length - 1`.
- `arr.length` (no parentheses) gives the slot count; new arrays initialize to `0`, `false`, or `null`.
- Use `java.util.Arrays` (`toString`, `sort`, `binarySearch`, `copyOf`, `equals`) to inspect, sort, copy, and compare arrays.
- Arrays cannot grow in place; allocate a new array (e.g., `Arrays.copyOf`) when you need more capacity.

Next, you will work with **`String`** objects—how text is stored, pooled, and compared safely.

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
