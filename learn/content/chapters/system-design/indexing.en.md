---
title: Indexing
slug: indexing
section: system-design
description: A full scan touches all 10000 fee rows, and halving that span until one row remains takes 13 steps.
tags: [index, scan]
template: concept
code: java
---

## Why it matters

A lookup feels slow when the database walks every row to find one. An interviewer wants the rows a scan touches, and the shorter path an index takes. Where you'll see this in a real job: a screen asks for one row inside a large table. This lesson sets the table at 10000 rows. A full scan touches all 10000. Halving that span until one row remains takes 13 steps. These counts are assumptions. The 400 byte row from the previous chapter does not enter this count.

## Definition

An index is an extra structure that finds rows faster and costs space and write time. A full scan touches every row. A lookup through this lesson's index halves the remaining span until one row is left. The primary key is already an index, so a search by id already has that path. Each extra index is another place a write must update.

A tiny example: `ScanRows` prints 10000. `IndexSteps` starts at 10000 and halves with integer division until the span is 1, and it prints 13.

## How it works

### The scan

A scan is honest and expensive. If the row you want can sit anywhere, and you have no shorter path, you touch every row. This lesson's table has 10000 rows, so the scan touches 10000. The screen still shows one row. The work included the other 9999 rows as well. People call the screen slow and blame the one row they see. The row is one record. The scan is the whole table.

`ScanRows` does not time the walk. It prints the row count, because that is the number of touches in this model. Change the table to 500 rows and a scan of that table touches 500. The program prints 10000 only because the file sets 10000. Carry this number only with that input. The 10000 is a count of rows. It is separate from a latency in milliseconds.

### Halving, then the write

`IndexSteps` is a model of narrowing. It is separate from a trace taken from a database engine. The span starts at 10000. While it is greater than 1, the program sets the span to span divided by 2, using integer division, and adds one step. The cuts are 5000, 2500, 1250, 625, 312, 156, 78, 39, 19, 9, 4, 2, and then 1. Count the cuts, not the starting 10000. There are 13. Integer division is why 625 becomes 312, not 312.5. A real tree can fan out by more than two, so a real engine may take fewer looks. This lesson prints the halving, so you can rerun it.

The primary key is already an index. A lookup by id uses that index. You do not add a second index that repeats the id. You add an index when the search uses another column, such as the month. Each extra index is updated on the write. This lesson assumes one insert writes the row plus each extra index. One extra index means 2 writes. Two extra indexes mean 3 writes. Those 2 and 3 are assumptions about the write, separate from the 13 steps. If the month search is rare and inserts are common, the extra index costs more than it saves.

:::diagram
title: Halving the fee shelf
caption: A full scan touches every one of the ten thousand fee rows. The index halves the remaining span until one row is left, in thirteen steps.
lane: fee clerk | full shelf | index box
:::

| | full scan | index lookup |
| --- | --- | --- |
| What it is | A walk over every row | A halving of the remaining span |
| Syntax | read all 10000 rows | follow the index, 13 steps |
| When to use | You need every row, or the shelf is tiny | You look up one fee by id or by month |
| Performance or memory | 10000 row touches | 13 steps, and extra writes on insert |
| Common pitfall | Calling the scan free because the screen shows one row | Adding a second index and forgetting the write |

Which path should you pick? The scan when you truly need every row, or when the table is so small that 13 and the row count are close. The index when the lookup asks for one id or one month. The id path is already there, because the primary key is an index. The month path is the extra structure, and you pay for it on every insert. Say 10000 and 13 with their inputs. A listener who memorizes 13 and then changes the table to 500 rows will be wrong, because both the scan and the step count move with the input.

## Example

Guess the two prints before you read them: 10000, then 13.

```java ScanRows.java run
public class ScanRows {
    public static void main(String[] args) {
        // lesson assumption: a full scan touches every row
        int rows = 10000;
        System.out.println(rows);
    }
}
```

**Expected output**

```output
10000
```

```java IndexSteps.java run
public class IndexSteps {
    public static void main(String[] args) {
        // binary steps until one row remains
        int span = 10000;
        int steps = 0;
        while (span > 1) {
            span = span / 2;
            steps++;
        }
        System.out.println(steps);
    }
}
```

**Expected output**

```output
13
```

The scan prints the table size. The index program prints the number of halvings. 10000 divided by 2 is 5000, then 2500, 1250, 625, 312, 156, 78, 39, 19, 9, 4, 2, and 1. That is 13 steps. The screen can still show one row either way. The difference is how many rows the lookup touched. The other 9999 rows are the cost of the scan when the screen needed one.

One extra index, on month, turns an insert into 2 writes in this lesson: the row, and the month index. The primary key index is already part of having the row. You do not add it again. Two extra indexes would be 3 writes. `ScanRows` and `IndexSteps` do not print 2 or 3. Those are the write assumption, stated beside the programs. A shelf of 500 rows would make the scan print 500 if the file set 500. This file sets 10000.

Try it yourself. If the span starts at 16, how many halving steps does the same loop take?

:::answer
4. The span goes 16, 8, 4, 2, 1. A scan of a 16 row table would touch 16. The file still prints 13 and 10000, because its span and its row count are 10000. Integer division still applies. 625 becomes 312 on the 10000 walk, not 312.5.
:::

## Common mistakes

- Saying the screen shows one row, so the scan touched one row. The scan touched 10000, including the other 9999.
- Calling 13 a measured lookup time. It is the halving count for 10000, and 625 becomes 312, not 312.5.
- Adding an index on the id when the primary key is already that index.
- Forgetting that each extra index is another write on insert: 2 writes for one extra index, 3 for two.
- Treating integer halving as a trace from a real engine. It is this lesson's model. A table of 500 rows is a different input.

## Summary

- **Scan.** A full scan of this table touches all 10000 rows. The screen can still show one, and the other 9999 were opened too.
- **13 steps.** Halving 10000 with integer division until the span is 1 takes 13 cuts. 625 becomes 312, not 312.5.
- **Primary key.** The id is already an index, so you do not add a second index for it.
- **Extra writes.** One extra index means 2 writes on insert, and two extra indexes mean 3. A 500 row table is a different scan.
- **Assumption.** Change 10000 and both the scan and the step count change. A span of 16 takes 4 steps: 16, 8, 4, 2, 1. The 400 byte row stays out of this count.

The next chapter is replication: the same rows written to more than one database so a copy survives a failure.

## Practice

1. What do `ScanRows` and `IndexSteps` print, and what do the numbers count?

:::answer
`ScanRows` prints 10000, the rows a full scan touches. `IndexSteps` prints 13, the integer halvings from 10000 down to 1. The cuts include 5000, 2500, 1250, 625, 312, 156, 78, 39, 19, 9, 4, 2, and 1. Neither number is a measured latency. The screen can still show a single row, while the scan also touched the other 9999.
:::

2. An insert adds an index on month, and the primary key already exists. How many writes does this lesson count?

:::answer
2. The row write and the month index. The primary key index is already part of the row, so you do not add a third write for the id. Two extra indexes besides the primary key would be 3 writes. The 13 steps stay a separate count from the 2 writes. A 500 row table would change the scan, not this write assumption.
:::

## Interview Q&A

:::qa
Why is a full scan expensive here?
---
Because it touches every row in the table. This lesson's table has 10000 rows, and `ScanRows` prints 10000. The screen shows one row. The other 9999 rows were still opened. If the table were 500 rows, the scan would touch 500. The 10000 is the assumption in the file. It is a count of rows, and it is separate from a latency in milliseconds. The 400 byte row from the previous chapter does not enter this count.
:::

:::qa
Where does 13 come from?
---
`IndexSteps` halves an integer span that starts at 10000 and stops when the span is 1. The cuts run 5000, 2500, 1250, 625, 312, 156, 78, 39, 19, 9, 4, 2, 1. That is 13 steps. Integer division turns 625 into 312, not 312.5. A real tree may branch wider than two, so this print is the lesson model, which you can rerun. A span that starts at 16 takes 4 steps: 16, 8, 4, 2, 1.
:::

:::qa
Why is the primary key already an index?
---
A lookup by id already has a path. Adding another index on the same id repeats that path and still costs a write. You add an index for a different column, such as the month. This lesson then counts the row write plus that extra index as 2 writes. Two extra indexes are 3 writes. The programs print the scan and the steps, 10000 and 13. The 2 is the separate write assumption.
:::

:::qa
When do you skip the extra index?
---
When the month search is rare and inserts are common. Each insert updates the row and every extra index. Two extra indexes are 3 writes in this lesson. The scan of 10000 is the cost you accept when you skip those writes and still search by month. If the lookup searches by month all day, the 13-step shape earns the extra write. Say which search is common before you add the structure. A table of 500 rows is a different scan, and a span of 16 is a different step count.
:::
