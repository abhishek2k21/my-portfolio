---
title: Arrays
slug: arrays
section: java-core
description: An array is one name for a fixed row of values of one type. You reach each value with an index that starts at zero.
tags: [arrays, index, length]
template: concept
---

## Why it matters

Five separate variables can't be summed with a single loop, and accessing `marks[marks.length]` compiles fine only to crash at runtime because that index doesn't exist.

Even printing an array directly with `println` shows `[I@` followed by a memory identity hex rather than the numbers inside—making batch logs look broken even when the data is there.

In interviews, you are expected to explain 0-based indexing, `length` as a field (not a method), default values, 2D arrays as arrays of arrays, and `java.util.Arrays` utilities (`toString`, `sort`, `binarySearch` on sorted arrays, `fill`, `copyOf`, and `equals` vs `==`).

## Definition

An **array** is a fixed-size, contiguous row of values that all share the same type under one variable name. Every slot is accessed by an integer **index** starting at `0` (not `1`).

`length` tells you how many slots exist, so the last valid index is always `length - 1`. Once created, an array's size is fixed—you cannot grow it by assigning to a higher index.

Tiny example: `int[] marks = { 72, 81, 69, 90, 77 };` gives `marks[0] == 72` and `marks.length == 5`.

## How it works

### Creating and indexing

`int[] marks` declares an array of `int`. Writing `{ 72, 81, 69, 90, 77 }` creates and fills it immediately, while `new int[5]` creates five slots initialized to `0` that you fill later (e.g., `marks[0] = 72;`). Similarly, `String[] seats = new String[3];` creates three `null` slots until you assign strings to them.

Index `0` is always the first slot, so in a 5-element array, `marks[4]` is the fifth element and `marks[5]` does not exist. Reading `marks[5]` compiles (because the compiler doesn't always know runtime index values) and throws `ArrayIndexOutOfBoundsException` when executed.

Notice `length` is a **field**, not a method: write `marks.length`, never `marks.length()`.

### Walking with a loop

`for (int i = 0; i < marks.length; i++)` is the standard loop: start at `0` and stop *before* `marks.length`. Using `<= marks.length` steps one slot too far and crashes on the final iteration.

To sum the elements, maintain a separate `total` variable starting at `0`—the array itself doesn't track totals.

### Fixed size is the point and the limit

Assigning `marks[0] = 80;` overwrites `72` without shifting anything. If you suddenly need six slots instead of five, you must allocate a new array and copy elements over.

Lists (covered in a later chapter) handle that resizing automatically when you need a dynamic collection. Use an array when the count is fixed and known up front—such as five subjects, three seats, or a fixed-size byte buffer.

Where you'll see this in a real job: a batch of sensor readings arrives with a fixed count, and an off-by-one loop condition either silently drops the last reading or crashes the job.

:::diagram
title: Five marks, indexes from zero
caption: The first mark sits at index 0 and the last at index 4. length is 5 and is not itself a slot you can read as a mark.
lane: "[0] 72" | "[1] 81" | "[2] 69" | "[3] 90" | "[4] 77"
:::

A growing list is a later chapter. This chapter stays with a fixed row.

### Arrays.equals and ==

| | == | Arrays.equals |
| --- | --- | --- |
| What it is | Same object in memory | Same length and the same values in order |
| Syntax | `marks == again` | `Arrays.equals(marks, again)` |
| When to use | You mean one row, not a copy | You mean the numbers match |
| Performance or memory | One reference compare | Walks every slot |
| Common pitfall | Two identical rows compare false | Forgetting `deepEquals` on a 2D array |

Which one should I pick? Compare contents with `Arrays.equals`. Use `==` only when you mean "this exact row." `println(marks)` does not call `toString` the way a list does. An `int[]` prints as `[I@` plus an identity hex, which changes every run, so the example below prints the stable prefix.

### java.util.Arrays

`length` is a field, not a method. `Arrays` is the utility class. `toString` shows the values. `sort` orders the row in place, lowest first. `binarySearch` is valid only after that sort. On an unsorted row the index is not a promise.

`fill` writes one value into every slot. `copyOf` makes a new row. A longer `int` row is padded with 0. `copyOfRange` copies a slice and the end index is exclusive.

A new `int[]` starts at 0. A `boolean[]` starts at false. A `String[]` starts at null. A 2D array is an array of arrays. `deepToString` prints the rows.

`println` on an `int[]` does not print the numbers. It prints `[I@` and a hex identity that changes every run, so there is no stable line to show. `marks[marks.length]` throws `ArrayIndexOutOfBoundsException` when the program runs, because that index is not a slot. The compiler often cannot see the bad index, so the file can still compile.

Lists and streams come later. A stream is a later way to walk values. Do not use them here.

## Example

Suppose you have five subject marks and want to print the first mark, the array length, and the total. Guess the three output lines before reading on.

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

`marks[0]` is `72` (the first subject, not `81`), and `marks.length` is `5`. The loop runs for `i` = `0, 1, 2, 3, 4` and sums every slot to `389` without ever stepping onto index `5`.

Next, a fixed row holds three named seats. Guess who sits at index `1` and what `length` prints.

```java SeatRow.java run
public class SeatRow {
    public static void main(String[] args) {
        // A fixed row: you cannot add a sixth seat here
        String[] seats = new String[3];
        seats[0] = "Meera";
        seats[1] = "Arjun";
        seats[2] = "Neha";
        System.out.println(seats[1]);
        System.out.println(seats.length);
    }
}
```

**Expected output**

```output
Arjun
3
```

`new String[3]` allocates three empty slots, and index `1` holds `"Arjun"` (the second seat). Assigning into those slots fills them without changing the fixed length `3`.

### Try it yourself

On the five subject marks `{ 72, 81, 69, 90, 77 }`, what does `marks[marks.length - 1]` print, and what happens with `marks[marks.length]`?

:::answer
`marks.length - 1` is `4`, so `marks[4]` prints `77` (the last mark). `marks[marks.length]` tries to read `marks[5]`, which is out of bounds and throws an `ArrayIndexOutOfBoundsException` at run time—the last valid index is always `length - 1`.
:::

Now let's test the `java.util.Arrays` utilities: `toString`, `sort`, `binarySearch`, `fill`, `copyOf`, `copyOfRange`, and `equals`.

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

`Arrays.sort` sorts `marks` in place to `[69, 72, 81]`, so `binarySearch` finds `72` at index `1`. `copyOf(marks, 5)` pads extra slots with `0`, `copyOfRange(marks, 0, 2)` stops before index `2`, and `==` returns `false` while `Arrays.equals` returns `true` because the two arrays are different objects with identical contents.

When you create a new array with `new`, Java fills every slot with its type's default value (`0` for numbers, `false` for `boolean`, `null` for object references like `String`).

```java DefaultSlots.java run
public class DefaultSlots {
    public static void main(String[] args) {
        // new fills numeric slots with 0 and references with null
        int[] nums = new int[2];
        boolean[] flags = new boolean[1];
        String[] names = new String[1];
        System.out.println(nums[0]);
        System.out.println(flags[0]);
        System.out.println(names[0]);
    }
}
```

**Expected output**

```output
0
false
null
```

A 2D array is an array of arrays, so `grid[1][0]` reads the first value of the second row, and `Arrays.deepToString` prints all rows cleanly.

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

In this input example, the first number tells you how many marks follow, and a `for` loop reads each mark into the array.

```java ReadMarksIn.java run stdin:3|70|80|90
import java.util.Scanner;

public class ReadMarksIn {
    public static void main(String[] args) {
        // The first number is how many marks follow
        Scanner scanner = new Scanner(System.in);
        int count = scanner.nextInt();
        int[] marks = new int[count];
        for (int i = 0; i < marks.length; i++) {
            marks[i] = scanner.nextInt();
        }
        System.out.println(marks.length);
        System.out.println(marks[0]);
        System.out.println(marks[marks.length - 1]);
    }
}
```

**Expected output**

```output
3
70
90
```

Finally, you can walk an array to find the highest and lowest values, or perform a linear search that breaks early once it finds a target.

```java MinMaxSearch.java run
public class MinMaxSearch {
    public static void main(String[] args) {
        // Linear search walks every slot until the value is found
        int[] marks = { 72, 81, 69, 90 };
        int highest = marks[0];
        int lowest = marks[0];
        for (int i = 1; i < marks.length; i++) {
            if (marks[i] > highest) {
                highest = marks[i];
            }
            if (marks[i] < lowest) {
                lowest = marks[i];
            }
        }
        int target = 69;
        int found = -1;
        for (int i = 0; i < marks.length; i++) {
            if (marks[i] == target) {
                found = i;
                break;
            }
        }
        System.out.println(highest);
        System.out.println(lowest);
        System.out.println(found);
    }
}
```

**Expected output**

```output
90
69
2
```

## Common mistakes

- Treating index `1` as the first element: Java arrays are 0-indexed, so the first element is `marks[0]` and the second is `marks[1]`.
- Looping with `i <= marks.length`: the final iteration accesses `marks[marks.length]`, which is out of bounds and crashes.
- Writing `marks.length()` with parentheses: `length` on an array is a field, not a method.
- Expecting `marks[5] = 88;` to resize a length-5 array: arrays have fixed size—you must allocate a new array and copy elements over.

## Summary

- **Fixed row:** An array holds a fixed number of values of the same type under one variable name.
- **0-based index:** Indexes start at `0`, and the last valid index is `length - 1`.
- **`length`:** `marks.length` (no parentheses) gives the number of slots in the array.
- **Looping:** Walk an array with `for (int i = 0; i < marks.length; i++)` and read `marks[i]`.
- **Fixed size:** Modifying a slot keeps the same length; growing requires creating a new array (or using `Arrays.copyOf`).

You can now store and process a row of values—the foundation for building multi-student reports and collections next.

## Practice

1. You declare `String[] seats = new String[3];` and print `seats[0]` before assigning anything. What prints, and why isn't it an empty string `""`?

:::answer
`null` prints. A newly created object array initializes every slot to `null` ("no object yet") rather than `""`, whereas a new `int[]` initializes numeric slots to `0`.
:::

2. The sum of `{10, 20, 30}` prints as `40` when the loop is `for (int i = 1; i < marks.length; i++)`. What did the loop skip?

:::answer
It skipped index `0` (`10`) and only summed `20 + 30`. Start at `i = 0` whenever you want to include every element.
:::

## Interview Q&A

:::qa
Why do Java array indexes start at 0?
---
An array index represents the offset from the start of the array: offset `0` is the first element, offset `1` is one step further, and so on. That pairs naturally with loops of the form `i < length`, keeping the last valid index at `length - 1`.
:::

:::qa
What is stored in marks.length?
---
`marks.length` stores the fixed count of slots allocated when the array was created—it is a field (not a method), and the last valid index is `marks.length - 1`.
:::

:::qa
What happens if you read one slot past the end of an array?
---
The code often compiles because the compiler doesn't track runtime index values, but at run time the JVM throws `ArrayIndexOutOfBoundsException` and stops the thread unless caught. Always use `i < marks.length` in loops.
:::

:::qa
Can you add a sixth element to a length-5 array?
---
Not in place—an array's length is fixed once created. To add a sixth element, you must allocate a larger array and copy the old values (for example with `Arrays.copyOf`), or use a dynamic `ArrayList` (covered later).
:::

:::qa
What is the difference between int[] a = new int[3] and three separate variables?
---
`new int[3]` allocates one array object with three indexed slots under a single name so loops can process all elements uniformly, and its slots default to `0`. Three separate variables require separate names, cannot be indexed in a loop, and must be initialized individually.
:::
