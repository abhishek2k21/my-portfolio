---
title: "Data-Driven Tests"
slug: data-driven
section: test-frameworks
description: "One method runs three rows: 2+2=4, 0+5=5, and 3+3=6. Three lines say pass. Three copied methods keep the same rule in three places."
tags: ["parameterized", "rows", "junit"]
code: java
template: concept
---

## Why it matters

Three copied methods keep one rule in three places. Change the check and one copy is missed while the other two still pass on the next edit. An interviewer asks why one method runs many rows and why each row is its own fact. Where you'll see this in a real job: three fee rows share one add check, and a bad row fails on its own line without blinding the whole method.

## Definition

A data-driven test is one method that runs once per row. Each row is the inputs plus the expected result. The English term is a parameterized test. JUnit 5 supplies the rows with `@ParameterizedTest` and `@CsvSource`. On this page the rows sit in an array, because that jar is not on the classpath. The method is one. The rows are three.

Tiny example: `2 + 2` expects 4, `0 + 5` expects 5, and `3 + 3` expects 6. Three lines say `pass`. The rule is the sum. The numbers change.

## How it works

### The rule stays, the numbers change

The method is the fact that does not change: the sum of left and right equals expected. The row is the fact that changes: which numbers. `2, 2, 4` is the first row. `0, 5, 5` is the second. `3, 3, 6` is the third. Zero is not its own method, because zero is not a new rule. It is only a row. Three rows are here so you can see a small pair, a zero, and an equal pair go through one check. Do not put a new rule, such as a text compare, in this table. A different rule has a different shape. One table, one question.

### Three copies drift apart

The three methods `twoPlusTwo`, `zeroPlusFive`, and `threePlusThree` repeat the same `if`. The output is also three `pass` lines. It looks the same. The difference shows up when the check changes. You edit three places and miss one. The missed copy still passes, and the new rule should have failed. One method means one place. Change a row's number, and change the `if` once. Copies start because the first two tests look small. By the third, the rule has already slipped. The second program on this page shows those copies, so you can see the same output and three places.

### A bad row fails only its own line

All three rows in this sample are right, so you see three `pass` lines. The shape still keeps them apart. If the second row expected 9 and the sum was 5, the second line would say `fail` and the first and third would stay `pass`. The reason is that the loop calls each row on its own. One return does not stop the whole table, because the next row is the next `println`. Three copied methods can also fail apart, but you have to read three bodies to know the rule is the same. In the rows, the rule is written once. A fail line can show the row's numbers. On this page every line is `pass`, so the numbers are not printed. Each row still has its own line.

### `@CsvSource` is the real list

Real JUnit writes the rows as text. `@ParameterizedTest` runs the method once per row. `@CsvSource` is those rows: `"2, 2, 4"` and the two beside it. The annotation is not imported in the Java file. It is in a text fence. The array is the stand-in that `javac` can compile. The print order is the row order, so the output stays fixed. The lesson is not the order. The lesson is that each row is one case of the same rule. Reverse a row and the line order changes, and the sample breaks. A new class can use a new order. Here the three rows are fixed in this order.

| | Three copied methods | One method with rows |
| --- | --- | --- |
| What it is | The same if in three places | One if, three rows |
| Syntax | Three methods, three names | `@ParameterizedTest` and `@CsvSource` |
| When to use | When the rules really differ | When only the numbers change |
| Speed or memory | Three bodies, and one edit can be missed | One body, one line per row |
| Common pitfall | The third copy keeps the old rule | Two different rules in one table |

Pick one method with rows when the rule is the same and the numbers change, because one edit fixes every row. Do not call a different rule a copy. That one needs its own method.

## Example

The first program runs three rows through one method. Guess the three lines before you read the output.

```java RowChecks.java run
public class RowChecks {
    static String check(int left, int right, int expected) {
        int actual = left + right;
        if (actual == expected) {
            return "pass";
        }
        return "fail: expected " + expected + " got " + actual;
    }

    public static void main(String[] args) {
        // one method runs three rows: 2+2, 0+5, and 3+3
        int[][] rows = {
            {2, 2, 4},
            {0, 5, 5},
            {3, 3, 6}
        };
        for (int[] row : rows) {
            System.out.println(check(row[0], row[1], row[2]));
        }
    }
}
```

**Expected output**

```output
pass
pass
pass
```

The first row is `2 + 2` and 4. The second is `0 + 5` and 5. The third is `3 + 3` and 6. All three say `pass` because the sum matches expected. The real annotations are this text.

```text
@ParameterizedTest
@CsvSource({
  "2, 2, 4",
  "0, 5, 5",
  "3, 3, 6"
})
void adds(int left, int right, int expected) {
}
```

The second program keeps the same three facts in three methods. Guess whether the lines are still three `pass` lines, before you read the output.

```java CopiedChecks.java run
public class CopiedChecks {
    static String twoPlusTwo() {
        if (2 + 2 == 4) {
            return "pass";
        }
        return "fail";
    }

    static String zeroPlusFive() {
        if (0 + 5 == 5) {
            return "pass";
        }
        return "fail";
    }

    static String threePlusThree() {
        if (3 + 3 == 6) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // three copied methods repeat the same kind of check
        System.out.println(twoPlusTwo());
        System.out.println(zeroPlusFive());
        System.out.println(threePlusThree());
    }
}
```

**Expected output**

```output
pass
pass
pass
```

The output matches. The places do not. There are three bodies, so a mistake can be missed in three places. In the row program the `if` is one. That is the difference. The same `pass` does not make the copies the right shape.

Try it yourself. The second row expects 9 and the sum stays 5. What are the three lines?

:::answer
The first is `pass`, the second is `fail: expected 9 got 5`, and the third is `pass`. The loop does not stop the next row. In the copied program only `zeroPlusFive` would change, and the second body can be missed. In one method, expected 9 is written in one place.
:::

## Common mistakes

- Copying the same `if` into three methods, then missing one edit.
- Putting an add and a text compare in the same row table.
- Treating zero as a new rule and giving it its own method.
- Stopping the whole table's loop on a bad row, so the other rows hide.
- Turning `@CsvSource` into a Java import when the jar is not on the classpath.

## Summary

- **One method.** The rule is written once. The rows change the numbers.
- **Three rows.** `2+2=4`, `0+5=5`, and `3+3=6` give three `pass` lines.
- **Own line.** A bad row fails only its line. The others stay `pass`.
- **Copies.** Three methods can print the same output and slip in three places.
- **`@CsvSource`.** The real list is text. Here the array is that list.

The next chapter is Parallel Runs. Two checks run at the same time, each keeps its own result, and the print is `a` then `b`.

## Practice

1. Three copied methods say `pass`. Why keep the method with rows anyway?

:::answer
The output matches today. Tomorrow the check will change, and one of the three bodies can stay old. In the rows the `if` is one, so one edit hits every row. `0 + 5` is not a new rule. It is only a row.
:::

2. The third `@CsvSource` row is `3, 3, 6`. How many times does the method run, and what stays the same each time?

:::answer
The method runs three times, once per row. What stays the same is the rule: the sum equals expected. What changes is left, right, and expected. All three rows say `pass` because `3 + 3` is 6, `2 + 2` is 4, and `0 + 5` is 5.
:::

## Interview Q&A

:::qa
What is a data-driven test?
---
It is one method that runs once per row. A row is the inputs plus the expected result. JUnit 5 writes it with `@ParameterizedTest` and `@CsvSource`. On this page an array holds those rows, because the jar is absent. `2+2=4`, `0+5=5`, and `3+3=6` give three `pass` lines. The rule is one. The numbers are three.
:::

:::qa
If three copied methods print the same output, what is wrong?
---
The output matches today, so the mistake stays hidden. Tomorrow the `if` changes and you must edit three places, and one can be missed. The missed copy still passes when the new rule should fail. One method is one place. A row only changes the numbers.
:::

:::qa
Why does a bad row not stop the other rows?
---
The loop calls each row on its own and prints a separate line. If the second row fails, the first and third can stay `pass`. If the whole method returns on the first miss, the other cases hide. In this sample all three are right, so you see three `pass` lines. The shape still keeps each row apart.
:::

:::qa
Why is the zero row not its own method?
---
`0 + 5` is the same rule as `2 + 2`. Zero is not a new question. A separate method is for a new rule, such as an exception or text. Here expected is 5 and the sum is 5, so the line is `pass`. The three rows share one table so zero goes through the same check.
:::
