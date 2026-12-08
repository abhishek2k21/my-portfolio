---
title: Arrays
slug: arrays
section: java-core
description: An array is one name for a fixed row of values of one type. You reach each value with an index that starts at zero.
tags: [arrays, index, length]
template: concept
---

## Why it matters

Five separate variables cannot be totalled by one loop, and `marks[marks.length]` compiles and then crashes because that index is not a slot. Printing the array with `println` shows `[I@` and a hex identity, not the marks, so a log of a batch looks empty when the numbers are there. Interviewers expect index 0, `length` as a field, default values, a 2D array as an array of arrays, and `java.util.Arrays`: `toString`, `sort`, `binarySearch` only on a sorted array, `fill`, `copyOf`, `equals` versus `==`, and the fixed-size list from `asList`.

## Definition

An array is a fixed-size row of values that all share one type, stored under one variable. Each value sits at an index. The first index is 0, not 1. The length is how many slots exist, and the last legal index is `length - 1`. You choose the length when the array is created. You do not grow it by assigning one more slot.

Picture a train bench with three painted numbers: 0, 1, and 2. Meera sits at 0, Arjun at 1, Neha at 2. You cannot paint a 3 on the bench without building a new bench. Asking for seat 3 is not "the next person." It is off the bench.

Tiny example: `int[] marks = { 72, 81, 69, 90, 77 };` then `marks[0]` is 72 and `marks.length` is 5.

## How it works

### Creating and indexing

`int[] marks` is the type: an array of `int`. The braces `{ 72, 81, 69, 90, 77 }` create the array and fill it. `new int[5]` creates five slots that start at 0, and you fill them later with `marks[0] = 72`. `String[] seats = new String[3]` creates three slots that start as `null` until you assign names. Index `0` is the first slot. People count from 1. Arrays in Java do not. `marks[4]` is the fifth mark in a length-5 array. `marks[5]` does not exist. Reading it throws an exception at run time, after compile succeeded, because the compiler cannot always know the index.

`length` is a field, not a method. You write `marks.length`, not `marks.length()`. It is the count of slots, not the last index, and not a slot you can store into.

### Walking with a loop

`for (int i = 0; i < marks.length; i++)` is the usual walk. Start at 0. Stop before `length`. The body reads `marks[i]`. Using `<= marks.length` tries one index too far and crashes on the last pass. Add into a `total` that started at 0. The array itself does not contain the total unless you store it somewhere else.

### Fixed size is the point and the limit

Assigning `marks[0] = 80` replaces 72. It does not push the other marks along. To hold six marks you create a new array and copy. That copy is the cost of a fixed row. Lists, a later chapter, hide the copy when you need a row that grows. Use an array when the count is known: five subjects, three seats, the bytes of a small buffer. Where you'll see this in a real job: a batch of sensor readings arrives with a known count, and an off-by-one index either drops the last reading or crashes the job.

:::diagram
title: Five marks, indexes from zero
caption: The first mark sits at index 0 and the last at index 4. length is 5 and is not itself a slot you can read as a mark.
lane: "[0] 72" | "[1] 81" | "[2] 69" | "[3] 90" | "[4] 77"
:::

### Array and ArrayList

`ArrayList` is the next collections chapter. The preview is here so you do not pretend an array grows.

| | array | ArrayList |
| --- | --- | --- |
| What it is | A fixed row of one type | A list that allocates a bigger row when you add |
| Syntax | `int[] marks = new int[3];` | `ArrayList<String> names = new ArrayList<>();` |
| When to use | The count is known: five subjects, a buffer | The count changes: names typed until the user stops |
| Performance or memory | One block, index is a multiply and add | Add may copy the whole row; `get` is still fast |
| Common pitfall | `marks[marks.length]` crashes | `get` on an empty list, or changing it while iterating |

Which one should I pick? Known count: array. Growing list of names: `ArrayList`, later. Do not resize by hand in business code once you have the list.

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

`length` is a field, already. `Arrays` is the utility class. `toString` shows the values. `sort` orders the row in place, lowest first. `binarySearch` is valid only after that sort; on an unsorted row the index is not a promise. `fill` writes one value into every slot. `copyOf` makes a new row, padding with the default if you ask for a longer length. `copyOfRange` copies a slice. The end index is exclusive. `stream` can sum without a handwritten loop. `asList` wraps an array as a list of fixed size: `set` works, `add` throws. A new `int[]` starts at 0, a `boolean[]` at false, a `String[]` at null. A 2D array is an array of arrays. `deepToString` prints the rows. `marks[marks.length]` throws `ArrayIndexOutOfBoundsException` at run time because the compiler cannot always see the index.

## Example

Five subjects, and you want the first mark, the length, and the total. Guess the three lines. Add the marks before you look: 72, 81, 69, 90, 77.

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

`marks[0]` is 72, the first subject, not 81. `length` is 5. The loop adds every slot: 72 + 81 is 153, plus 69 is 222, plus 90 is 312, plus 77 is 389. `i` runs 0, 1, 2, 3, 4. It never becomes 5 inside the body.

A bench has three named seats. Guess who sits at index 1, and what the length is.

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

`new String[3]` makes the row before any name exists. Index 1 is the second seat, Arjun. The length stays 3 after the assignments. You replaced empty slots. You did not grow the bench.

### Try it yourself

What is printed by `marks[marks.length - 1]` for the five subject marks, and what goes wrong with `marks[marks.length]`?

:::answer
`marks.length - 1` is 4, and `marks[4]` is 77, the last mark. `marks[marks.length]` is `marks[5]`, which is past the end. The program throws an index exception at run time. The last legal index is always length minus one.
:::

Guess the lines. The raw print keeps only the `[I@` prefix, because the hex changes every run. Then the utilities.

```java ArrayTools.java run
import java.util.Arrays;

public class ArrayTools {
    public static void main(String[] args) {
        int[] marks = { 72, 81, 69 };
        // Identity text changes every run, so keep only the [I@ prefix
        String raw = String.valueOf(marks);
        int at = raw.indexOf('@');
        System.out.println(raw.substring(0, at + 1) + "...");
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
        System.out.println(Arrays.stream(marks).sum());
    }
}
```

**Expected output**

```output
[I@...
[72, 81, 69]
[69, 72, 81]
1
[7, 7, 7]
[69, 72, 81, 0, 0]
[69, 72]
false
true
222
```

`toString` shows 72, 81, 69 before the sort. After `sort`, 72 sits at index 1, so `binarySearch` returns 1. `copyOf` to length 5 pads with 0. `copyOfRange(marks, 0, 2)` stops before index 2. `==` is false because `again` is a different object. `equals` is true because the values match. The sum is 69 + 72 + 81.

`asList` lets you replace a slot and refuses `add`.

```java FixedList.java run
import java.util.Arrays;
import java.util.List;

public class FixedList {
    public static void main(String[] args) {
        // asList shares the array and refuses add
        List<String> row = Arrays.asList("Meera", "Arjun");
        row.set(1, "Neha");
        System.out.println(row.get(1));
        try {
            row.add("Kabir");
            System.out.println("added");
        } catch (UnsupportedOperationException ex) {
            System.out.println("fixed size");
        }
    }
}
```

**Expected output**

```output
Neha
fixed size
```

A new row is not empty text. It is the default for the type. One step past the end is the bounds exception.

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
        try {
            System.out.println(nums[2]);
        } catch (ArrayIndexOutOfBoundsException ex) {
            System.out.println("out of bounds");
        }
    }
}
```

**Expected output**

```output
0
false
null
out of bounds
```

A 2D grid is an array of rows. `grid[1][0]` is the first value of the second row.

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

`deepToString` is the 2D form of `toString`. `println(grid)` would show another `[I@` style identity, not the numbers.

The enhanced for visits values. A list preview shows a row that can grow. Both are the "which one" from the tables.

```java ForEachDemo.java run
public class ForEachDemo {
    public static void main(String[] args) {
        // Enhanced for visits each value, not each index
        int[] marks = { 72, 81, 69 };
        int total = 0;
        for (int mark : marks) {
            total = total + mark;
        }
        System.out.println(total);
    }
}
```

**Expected output**

```output
222
```

```java ListPreview.java run
import java.util.ArrayList;

public class ListPreview {
    public static void main(String[] args) {
        // ArrayList can grow; an array cannot
        ArrayList<String> names = new ArrayList<>();
        names.add("Meera");
        names.add("Arjun");
        System.out.println(names.size());
        System.out.println(names.get(0));
    }
}
```

**Expected output**

```output
2
Meera
```

## Common mistakes

- Treating index 1 as the first item. Index 0 is first. The second subject is `marks[1]`.
- Looping with `i <= marks.length`. The last pass reads a slot that is not there.
- Calling `marks.length()` with parentheses. `length` is not a method on an array.
- Expecting `marks[5] = 88` to grow a length-5 array. It does not. Create a new array and copy.

## Summary

- **Row.** An array is one variable holding a fixed count of values of one type.
- **Index.** Indexes start at 0. The last legal index is `length - 1`.
- **length.** `length` is the number of slots, written without parentheses, and it is not a stored mark.
- **Loop.** Walk with `for (int i = 0; i < marks.length; i++)` and read `marks[i]`.
- **Fixed.** Replacing a slot does not change the length. Growing means a new array.

You can now store a row and total it. Later chapters, still marked Coming soon, give you text that does not change, methods that name a calculation, and a list that can grow. The index habit you built here is the one those chapters assume.

## Practice

1. `String[] seats = new String[3];` and you print `seats[0]` before any assignment. What do you see, and why is it not a blank name?

:::answer
You see `null`. A new object array fills each slot with `null`, which means "no object yet," not the empty text `""`. Assign `"Meera"` before you treat the slot as a name. An `int` array would have shown 0 instead, because numeric slots start at zero.
:::

2. The total of `{10, 20, 30}` prints 40. The loop is `for (int i = 1; i < marks.length; i++)`. What did the start index skip?

:::answer
It skipped index 0, the 10. The loop added 20 and 30. Start at 0 if you mean every slot. Starting at 1 is correct only when you deliberately ignore the first value.
:::

## Interview Q&A

:::qa
Why do Java array indexes start at 0?
---
The index is an offset from the start of the row. Offset 0 is the first value. The second value is one step along, index 1. This matches the loop `i < length`. Counting from 1 would make the last legal index equal the length and make the usual loop one step too far.
:::

:::qa
What is stored in marks.length?
---
The number of slots, fixed when the array was created. It is not the last index and not the sum of the values. Read it as `marks.length` without parentheses. The last index is `marks.length - 1`.
:::

:::qa
What happens if you read one past the end?
---
The compiler often cannot tell. At run time the JVM throws an index-out-of-bounds exception and `main` stops unless you handle it. The safe loop test is `i < marks.length`, not `i <= marks.length`.
:::

:::qa
Can you add a sixth element to a length-5 array?
---
Not in that array. The length is fixed. You allocate a new longer array and copy the old values across, then add the sixth. `ArrayList`, a later chapter, does that copy for you when you need a growing row. Use an array when the count is part of the problem.
:::

:::qa
What is the difference between int[] a = new int[3] and a list of three variables?
---
`new int[3]` is one object with three slots and one name, so a loop can visit every slot through an index. Three variables need three names and three separate lines to total. The array's slots start at 0. The variables would each need their own initialiser.
:::
