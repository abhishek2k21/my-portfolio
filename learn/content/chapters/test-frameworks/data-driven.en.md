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

If you copy the same addition check into three separate test methods, one copy can get updated while another silently keeps an old expected value—and you end up maintaining the same logic in three places. Interviewers ask how `@ParameterizedTest` and `@CsvSource` work together, because on a real team a fee or discount table runs through one shared test method where every row reports its own pass or fail.

## Definition

A data-driven (parameterized) test runs a single test method multiple times, once for each row of input data. `@ParameterizedTest` tells JUnit to invoke the method once per row instead of once overall, while `@CsvSource` supplies those comma-separated rows.

For example, passing `"2,2,4"`, `"0,5,5"`, and `"3,3,6"` into `adds(int left, int right, int sum)` checks `assertEquals(sum, left + right)` in three separate invocations, so one failing row never prevents the others from running.

## How it works

### One method, three invocations

While `@Test` runs a method once, `@ParameterizedTest` creates an independent invocation for every data row—so three rows mean the method runs three times with three different sets of arguments. Because each row is its own invocation, a failure in `"0,5,5"` won't stop `"3,3,6"` from running, unlike multiple `assertEquals` calls stacked inside one `@Test` method. The report also prints the arguments for each row so you see immediately which case broke.

Keeping the test body in one place prevents drift: you write `assertEquals(sum, left + right)` once, and updating an expected value only touches one string rather than hunting through three copied methods.

### CsvSource builds values from commas

`@CsvSource({"2,2,4", "0,5,5", "3,3,6"})` passes an array of strings where each string is one row. JUnit splits each string on commas and binds the values to `int left`, `int right`, and `int sum` strictly by parameter position—since there are no column headers, keeping the parameter order aligned is essential. Each row must stay wrapped in quotes as a single Java string, and avoid empty rows because an empty string can't be parsed into three integers.

Note that `@ParameterizedTest` and `@CsvSource` live in `junit-jupiter-params`, which is automatically included when you depend on the `junit-jupiter` aggregator (`5.11.4`); if you only import `junit-jupiter-api`, those imports won't resolve.

### A failure names the row

Inside the method, `assertEquals(sum, left + right)` works just like any standard assertion: if a row is `"2,2,5"`, only that invocation fails with `expected: <5> but was: <4>`, while the other rows still pass. By default, JUnit displays the row's arguments in the test name—which is already clear for `2, 2, 4` without needing a custom display-name pattern.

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
