---
title: "Data-Driven Tests"
slug: data-driven
section: test-frameworks
description: "ParameterizedTest gives one method three CsvSource rows: 2,2,4 and 0,5,5 and 3,3,6. Each row is its own invocation."
tags: ["parameterized", "rows", "junit"]
code: none
template: concept
---

## Why it matters

Copy the same sum into three methods and one row's expected value can change while another row keeps the old number. The report shows the same fact in three places, and you forget which copy was updated. An interviewer asks what `@ParameterizedTest` and `@CsvSource` do apart from each other. Where you'll see this in a real job: a fee table runs from one method, and each row brings its own pass or fail, and this page does not start these tests.

## Definition

A data-driven test is one method that runs from many rows. The English name is parameterized test. `@ParameterizedTest` tells the runner to call this method once per row, not once in total. `@CsvSource` supplies those rows. Tiny example: `"2,2,4"`, `"0,5,5"`, and `"3,3,6"` are three rows. The method `adds` takes left, right, and sum, and checks `assertEquals(sum, left + right)`. Each row is its own invocation, so one wrong sum does not stop the next row.

## How it works

### One method, three invocations

`@Test` runs one method once. `@ParameterizedTest` builds a separate invocation for each row. Three rows mean the method runs three times, with three different arguments. Each invocation has its own result. If one row fails, the other rows still run, because each one is a separate invocation. A second `assertEquals` inside one method stops at the first failure. A separate row keeps that stop inside that row only. The report shows the arguments of the row, so you can see whether `0,5,5` broke or `3,3,6` broke.

The body of the method stays in one place. You write the rule once: the sum should be `left + right`. When the expected value of the third row must change, you change the string, not the body. Three copied methods keep `+` in three places. Write `-` in one of them and two rows follow the new rule while the third follows the old one. A parameterized test avoids that split.

### CsvSource builds values from commas

`@CsvSource({"2,2,4", "0,5,5", "3,3,6"})` is an array of strings. Each string is one row. JUnit splits on the comma, builds three values, and passes them into the method parameters. `int left`, `int right`, and `int sum` are in that order. The first value is left, the second is right, and the third is sum. The order comes from the method signature, not from a name. You do not write a heading for the columns, so you have to remember the order. `"2,2,4"` means left 2, right 2, sum 4. `"0,5,5"` is zero plus five. `"3,3,6"` is three plus three.

The quotes exist because the whole row is one Java string. The comma is inside the string, not a separator of the array. Without the quotes the annotation does not compile. Do not add an empty row. An empty string does not become three ints, and the invocation fails before the fact can be wrong.

`junit-jupiter` `5.11.4` as an aggregator also brings `junit-jupiter-params`. `@ParameterizedTest` and `@CsvSource` live in that params jar. Depend only on `junit-jupiter-api` and these two imports will be missing. The aggregator is enough because it brings the api, the engine, and params together. The scope stays test.

### A failure names the row

The assertion is the same `assertEquals` from the previous chapter. Expected is `sum`, and actual is `left + right`. On the row `"2,2,4"`, 4 and 4 match. If a row is wrong, such as `"2,2,5"`, that invocation's message shows expected 5 and actual 4. The other rows do not stop because of it. That is the gain over three separate methods. Three methods can also show three results, but the rule lives in three places. Here the rule is one and the results are three.

The default display name shows the arguments. You write a different name when the meaning of the columns is not clear from the arguments. In this chapter, 2, 2, and 4 are already clear. An extra name is not required.

| | ParameterizedTest | Three copied methods |
| --- | --- | --- |
| What it is | One method, many rows | The same rule in three places |
| Syntax | `@CsvSource({"2,2,4", "0,5,5", "3,3,6"})` | Three `@Test` methods |
| When to use | The inputs change and the rule stays | Each method has a different fact |
| Speed or memory | Three invocations, one body | Three bodies, three edits |
| Common pitfall | Reversing the column order | Leaving an old expected value in one copy |

Choose `@ParameterizedTest` for rows, because the rule stays in one place and each row brings its own result. When the facts differ, keep a separate `@Test`, the way the sum and the exception were separate.

## Example

The method is below. The three rows are in `CsvSource`.

```java
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import static org.junit.jupiter.api.Assertions.assertEquals;

class AddRows {
    @ParameterizedTest
    @CsvSource({"2,2,4", "0,5,5", "3,3,6"})
    void adds(int left, int right, int sum) {
        assertEquals(sum, left + right);
    }
}
```

The first row matches 2 and 2 with 4. The second matches 0 and 5 with 5. The third matches 3 and 3 with 6. The body is the same for all three.

The lines below are a lesson sample. Guess the sum of the third row.

```output
adds(2, 2, 4): pass
adds(0, 5, 5): pass
adds(3, 3, 6): pass
```

Three invocations pass in this lesson sample. Each line shows the arguments, so the row has its own name. This is not a table from a company. If one row's expected value is wrong, only that line's result fails.

Try it yourself. Change the third row to `"3,3,7"`. Which invocation fails, and why do the first two still run?

:::answer
adds(3, 3, 7) fails, because 3 + 3 is the actual value 6 and the expected value is 7. The first two rows are separate invocations. Each assert is its own, so they stay passing. The body is still one. Only the sum in that one string changed.
:::

## Common mistakes

- Copying three methods and leaving an old expected value in one of them.
- Removing the quotes from a `@CsvSource` row.
- Treating the order of `left`, `right`, and `sum` as different from the method.
- Depending only on `junit-jupiter-api` and forgetting the params imports.
- Treating one row's failure as a stop for the whole table.

## Summary

- **One method.** `adds` writes the rule once: the sum is left plus right.
- **Rows.** `@CsvSource({"2,2,4", "0,5,5", "3,3,6"})` supplies three invocations.
- **Order.** The first value is left, the second is right, and the third is the expected sum.
- **Separate result.** If one row fails, the other rows still run.
- **Library.** `junit-jupiter` `5.11.4` also brings the params jar, where these annotations live.

The next chapter is Parallel Runs. There each test stores its own result, not a shared counter.

## Practice

1. How does `"0,5,5"` split across the three parameters?

:::answer
CsvSource splits on the comma and builds three values. left is 0, right is 5, and sum is 5. assertEquals(5, 0 + 5) does the check. The order comes from the method signature. The quotes exist because the whole row is one string. These are not three copied methods.
:::

2. If the row `"2,2,5"` fails, why does `"3,3,6"` not stop?

:::answer
Each row is a separate invocation. 2 + 2 is the actual value 4 and the expected value is 5, so only that invocation fails. 3 + 3 matches the expected value 6, so that row stays a pass. A second assert inside one method stops at the first failure. Rows do not share that stop.
:::

## Interview Q&A

:::qa
What do ParameterizedTest and CsvSource each do?
---
ParameterizedTest tells the runner to call the method once per row, not once in total. CsvSource supplies those rows. In this example the rows are 2,2,4 and 0,5,5 and 3,3,6. The method adds takes left, right, and sum. assertEquals(sum, left + right) runs on every invocation. The rule sits once in the body.
:::

:::qa
When do you choose a parameterized test instead of three copied methods?
---
Choose it when the rule stays the same and the inputs change. One body keeps left plus right. The expected value changes only in the row string. In three copies, an old number can remain in one place. When the facts differ, such as a fee and an exception, separate Test methods should remain. Rows are for the case where only the numbers change.
:::

:::qa
If the column order is wrong, which value becomes the sum?
---
The order of the method parameters is the order of the columns. left is first, right is second, and sum is third. In the row 2,2,4 the third value is the expected sum. If you read the sum from the first place, 2 becomes the expected value and the assert compares the wrong pair. CsvSource does not write a heading. You read the order from the signature.
:::

:::qa
Why is junit-jupiter-api alone not enough for these annotations?
---
ParameterizedTest and CsvSource live in the junit-jupiter-params jar. Depend only on the api and those imports are missing. junit-jupiter 5.11.4 as an aggregator brings the api, the engine, and params together. The scope stays test. You write the aggregator so the params jar is not forgotten.
:::
