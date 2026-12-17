---
title: "Data-Driven UI"
slug: data-driven-ui
section: ui-automation
description: "One @ParameterizedTest runs many @CsvSource rows. Meera and Asha pass. An empty name fails, and it is not a skip."
tags: ["data-driven", "junit", "csv"]
code: none
template: concept
---

## Why it matters

Copy a new test for every name and the sign-in flow lives in three places, so one place keeps an old rule. Turn an empty required field into a skip and that row never runs, so the bug stays hidden. An interviewer asks why `@ParameterizedTest` gives one method many rows. Where you'll see this in a real job, Meera and Asha both go through the same `signIn`, and an empty name shows `fail` on its own row. A row's result belongs to that row.

## Definition

Data-driven UI means running one UI flow on many rows. That style is called a data-driven test. The flow stays the same. The row changes. In JUnit, `@ParameterizedTest` runs the method once per row, and `@CsvSource` supplies those rows.

The small example is three rows: `Meera, pass`, `Asha, pass`, and an empty name with `fail`. `''` is an empty string. The test calls `page.signIn(name)` and matches the result text to that row's expected value. The empty row is not skipped.

## How it works

### One method, many rows

`eachRowKeepsItsResult` applies one decision on every row. It calls `page.signIn(name)`, then reads `page.resultText()`, then runs `assertEquals(expected, actual)`. Meera and Asha both go through this method. You do not copy `meeraSignsIn` and `ashaSignsIn`. A copy has `signIn` in three places. One place keeps an old rule for the empty name, and another place has the new rule. One method keeps one rule.

`@ParameterizedTest` tells JUnit that this method runs once per row, not once in total. The `@CsvSource` annotation lives in `org.junit.jupiter.params.provider`, and the test annotation lives in `org.junit.jupiter.params`. Both come from the `junit-jupiter-params` jar. With only `junit-jupiter-api`, these annotations are missing at compile time. Each row becomes the method's arguments: first `String name`, second `String expected`.

### CsvSource makes an empty name a row

Each string in `@CsvSource` is one row. A comma separates the two values. The first value is the name, and the second is the expected result. `"Meera, pass"` is the name Meera and the expected pass. In `"'', fail"`, `''` is a quoted empty value, so the name is an empty string and the expected result is `fail`. Without the quotes, an empty column sometimes disappears and sometimes becomes null. The quotes are there so the empty name stays a real row.

The order is the source order. Meera is first, Asha is next, and the empty name is last. Do not sort them, or the report line moves. Change the order only when you change it on purpose and you read the expected values in that same order. The row number shows in the report, so the first call is Meera and the third call is the empty name.

### An empty field fails, it is not a skip

When the required name is empty, the product writes `fail` on the result. The check should ask for that same `fail`. `assertEquals("fail", actual)` passes when the product showed the block. This does not drop the whole suite. Meera and Asha stay `pass` on their own rows. The third row runs and matches its own expected `fail`. A skip would mean the row never ran and the result was missing. `Assumptions.assumeFalse` or `@Disabled` remove the row. The log looks green, and someone thinks the empty name is fine. It is not fine. This chapter has no assume and no disabled.

`page.signIn("")` sends the empty string. `resultText` is `getText` of `By.id("result")`, and it lives on the page class, not in a copy inside the test. The expected `fail` belongs to the row. The locator belongs to the page. That is the same split framework shape kept. A new name arrives in the csv, not in `LoginPage`.

### Each row keeps its own pass or fail

One row's assert does not stop the next row, unless you tell the runner to fail fast. Meera can pass and the empty row can show its own `fail`. If you join all three into one `assertEquals` by building one string, you will not know which row broke. A separate invocation is a separate line. The report shows `eachRowKeepsItsResult(Meera, pass)` and `eachRowKeepsItsResult(, fail)` apart. The empty argument looks empty in the report, because the name was an empty string.

| | @CsvSource rows | A copied method |
| --- | --- | --- |
| What it is | One flow, one invocation per row | Its own method per name |
| Syntax | `@CsvSource({"Meera, pass", "Asha, pass", "'', fail"})` | `meeraSignsIn` and `ashaSignsIn` |
| When you use it | When the flow is the same and the row changes | When the flow itself is different |
| Speed or memory | One method, three calls | Three copies, and one can stay old |
| Common pitfall | Turning the empty row into a skip | Missing the blank rule in one copy |

For the same sign-in flow, pick `@CsvSource`, because the empty name's `fail` stays in the same method as Meera's `pass`. When the flow is different, keep a different method, and do not force it into a row.

## Example

`SignInRows` uses the real annotations. `resultText` lives on the page.

```java
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import static org.junit.jupiter.api.Assertions.assertEquals;

public class SignInRows {
    private WebDriver driver;
    private LoginPage page;

    @ParameterizedTest
    @CsvSource({
        "Meera, pass",
        "Asha, pass",
        "'', fail"
    })
    void eachRowKeepsItsResult(String name, String expected) {
        page.signIn(name);
        String actual = page.resultText();
        assertEquals(expected, actual);
    }
}

class LoginPage {
    private final WebDriver driver;
    private final By result = By.id("result");

    LoginPage(WebDriver driver) {
        this.driver = driver;
    }

    void signIn(String who) {
        driver.findElement(By.id("name")).sendKeys(who);
        driver.findElement(By.id("login-button")).click();
    }

    String resultText() {
        return driver.findElement(result).getText();
    }
}
```

What does the report show for the three rows? Guess first. The text below is a sample.

```output
SignInRows.eachRowKeepsItsResult(Meera, pass) PASSED
SignInRows.eachRowKeepsItsResult(Asha, pass) PASSED
SignInRows.eachRowKeepsItsResult(, fail) PASSED
```

The first row called `signIn("Meera")` and the result was `pass`, which was expected. The second row ran the same method for Asha. The third row's name is an empty string, because `''` is a quoted empty value. The product wrote `fail`, the assert asked for `fail`, so the row passes. This is not a skip. The row ran, and its result was `fail`. If the expected value were `skip` and the product showed `fail`, the third line would be `AssertionFailedError`, expected skip but was fail.

Try it yourself. On the empty row, add `Assumptions.assumeFalse(name.isBlank())`. What happens to the third row in the report?

:::answer
The row becomes a skip and the `fail` assert never runs. The empty name disappears from the log, and the suite looks green. When the required field is empty, the product shows `fail`, so the row should run and the expected value should be `fail`. Assume is not in this chapter.
:::

## Common mistakes

- Copying two methods for Meera and Asha, and leaving the blank rule out of one of them.
- Deleting the row instead of using `''`, so the empty name never runs.
- Skipping the blank row with `Assumptions.assumeFalse`.
- Writing the result's `By.id` in the test method, instead of the page's `resultText`.
- Joining three rows into one string and one assert, so the broken row's name disappears.

## Summary

- **One method.** `@ParameterizedTest` runs `eachRowKeepsItsResult` once per row.
- **Rows.** `@CsvSource` gives Meera pass, Asha pass, and an empty name fail.
- **Empty.** `''` is an empty string, and that row is not skipped.
- **Assert.** `assertEquals(expected, page.resultText())` matches that row's result.
- **Page.** `signIn` and `resultText` live on the page, not in a copy in the test.

The next course is API Testing with Postman and REST Assured.

## Practice

1. What name and expected value does the third `@CsvSource` row `"'', fail"` make?

:::answer
The name is an empty string, because `''` is a quoted empty value. The expected value is `fail`. The method calls `page.signIn("")` and matches `resultText` to `fail`. This is not a skip. The row runs. The product should show `fail` for an empty required field.
:::

2. Why not write two separate methods for Meera and Asha?

:::answer
Two methods keep sign-in in two places. One of them can keep an old rule for the empty name. `@ParameterizedTest` runs one method once per row, so the `pass` and `fail` decision stays in one place. A new name is a new csv value, not a new method. Write a separate method when the flow itself is different.
:::

## Interview Q&A

:::qa
What is data-driven UI?
---
Running one UI flow on many rows is data-driven UI. `@ParameterizedTest` runs the method `eachRowKeepsItsResult` once for each `@CsvSource` row. Meera and Asha are `pass`. An empty name is `fail`. The flow stays the same, and the row changes. Each invocation keeps its own assert, so the broken row's name shows in the report.
:::

:::qa
Why is an empty required field not a skip?
---
A skip means the row never ran. The product blocks an empty name and writes `fail` on the result, so the check should ask for that same `fail`. `''` in the csv is an empty string. `Assumptions.assumeFalse` removes the row and hides the bug. The third row runs, and `assertEquals("fail", actual)` shows that block.
:::

:::qa
What is the difference between @CsvSource and copied methods?
---
`@CsvSource({"Meera, pass", "Asha, pass", "'', fail"})` gives one method three sets of arguments. A copy becomes `meeraSignsIn` and `ashaSignsIn`, and the blank rule can be missing from one copy. When the flow is the same, pick rows. When the flow itself is different, such as login and the cart, keep a separate method. Do not join those two flows into one csv.
:::

:::qa
Why is the result locator not in the test?
---
`resultText` reads `By.id("result")` inside the page class. The test calls `page.signIn(name)` and `page.resultText()`. A new name is a csv row, not a field on the page. When the id changes, the page changes, not the rows. That is the same split the pages and data folders had. The assert matches expected to actual, not to the locator.
:::
