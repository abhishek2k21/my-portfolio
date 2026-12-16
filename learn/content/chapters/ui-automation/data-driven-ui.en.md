---
title: "Data-Driven UI"
slug: data-driven-ui
section: ui-automation
description: "Data-driven UI runs one flow on many rows. An empty required field is a fail row, not a skip."
tags: ["data-driven", "rows", "blank"]
code: java
template: concept
---

## Why it matters

Copy a new test for every name and the flow lives in three places, and one of them stays old. Turn an empty required field into a skip and that bug stays hidden. An interviewer asks why one method runs many rows and why a blank is a fail. Where you'll see this in a real job, Meera and Asha pass through one sign-in flow, and a blank name fails on its own row. No browser starts in this chapter.

## Definition

Data-driven UI means running one flow on many rows. That is the English term: data-driven UI. The flow stays the same. The row changes. Each row has its own pass or fail.

A small example is two filled names. The program prints `Meera pass` and `Asha pass`. A blank name prints `fail`. That is not a skip. When a required field is empty, the row fails. The same if runs on every row. No browser starts.

## How it works

### One flow, many rows

The flow is the same sign-in work: take the name, fail when it is empty, pass when it is filled. Meera and Asha are both filled, so both pass. You do not copy two methods. One loop walks two strings. The locator is not in this loop. It stays in the page class, as in the earlier chapters. The test looks at the row and the result. No browser starts in this chapter. There is no command output. The print is fixed.

The row order is the source order. Meera is first, Asha is second. Do not sort, or the expected line will move. Change the order only when you change it on purpose and you change the expected lines too. A quiet sort looks like a flake. The array here is locked.

### An empty field is a fail, not a skip

When a required name is empty, the product does not allow it. The check should not allow it either. A skip would mean the row never ran and the result stayed missing. A fail means the row ran and the rule broke. The second program keeps `""`. `isBlank` is true, so the print is `fail`. The word `skip` is not printed. An empty string and a string of only spaces are both blank. Here the string is empty.

A skip is a bad result because people see green and think an empty name is fine. It is not fine. The form blocks it. The test should show that same block. A fail row does not stop the whole suite. Meera and Asha can still pass on their own rows. The second program shows only the bad row so `fail` stays clear. The first program shows the good rows. Together the rule is: a filled name passes, an empty name fails, and skip is nowhere.

### Data stays apart from pages

The name is a row in data. The locator that finds the name field lives in pages. The url lives in config. The test keeps the expected result, here `pass` or `fail`. That is the split from the framework shape. A new person, Asha, arrives in data, not in pages. When the button id changes, pages change, not the rows. If you paste the name into the locator string, the locator changes for every user. That is not data-driven. That is a copy.

The loop applies one decision to every row. If `isBlank` is true, print `fail`. Otherwise print the name and `pass`. Meera and Asha go through that if. The empty name goes through the same if. Three separate methods keep the if in three places. One of them gets forgotten. The loop keeps one if. That is why one flow on many rows stays cheaper, and the rule stays in one place.

### What required means

Required means the form asks for the name. An optional field that is empty would be a different rule. Here the name is required, so empty is a fail. Do not make it optional just so the test stays green. Hiding behind green is not the job of data-driven UI. The job is that each row tells its own truth. Meera tells the truth as pass. The empty name tells the truth as fail.

No browser starts. The names are strings in the source, not words read off a screen. The output stays the same on every run. The same rows will run on a real form later. Here you learn the loop and the blank rule.

| | One flow, many rows | A copy per name |
| --- | --- | --- |
| What it is | One if, on every string in the array | Two or three copies of the same method |
| Syntax | A loop, then `pass` or `fail` | A new name in each method |
| When to use | When the rule is one and the rows are many | Do not copy in this lesson |
| Speed or memory | One method, many short strings | Each copy is a separate edit, and one is forgotten |
| Common pitfall | Skipping the empty row | An old rule left behind in one copy |

Pick one flow. A filled name is a pass. An empty required field is a fail row, not a skip.

## Example

The first program runs the flow on Meera and Asha. Guess both lines before you read them.

```java TwoNames.java run
public class TwoNames {
    public static void main(String[] args) {
        // one flow on two filled names
        String[] names = {"Meera", "Asha"};
        for (String name : names) {
            if (name.isBlank()) {
                System.out.println("fail");
            } else {
                System.out.println(name + " pass");
            }
        }
    }
}
```

**Expected output**

```output
Meera pass
Asha pass
```

Neither name is blank, so the else runs. The first line is `Meera pass`. The second is `Asha pass`. The order is the array order. No browser started. This is not command output.

The second program keeps an empty name. Guess the print before you read it.

```java BlankName.java run
public class BlankName {
    public static void main(String[] args) {
        // a blank required name is a fail row, not a skip
        String name = "";
        if (name.isBlank()) {
            System.out.println("fail");
        } else {
            System.out.println(name + " pass");
        }
    }
}
```

**Expected output**

```output
fail
```

`""` is blank, so the print is `fail`. `skip` was not printed. The required field is empty, so the row fails. No browser starts. Meera and Asha are not in this file. Their passes are in the first program.

Try it yourself. The name is `"   "`, only spaces. What does `isBlank` do, and what prints?

:::answer
`isBlank` is true, because spaces alone are blank too. The print is `fail`, not `pass`. Spaces are not a required name. It is still not a skip. If you trim and nothing remains, it is still a fail.
:::

## Common mistakes

- Copying two separate methods for Meera and Asha.
- Printing `skip` for an empty required name.
- Treating only spaces as a filled name. `isBlank` fails that row.
- Pasting the name into the locator string.
- Sorting the array quietly and breaking the expected order.

## Summary

- **One flow.** Data-driven UI runs one flow on many rows.
- **Two passes.** Meera and Asha are filled names, so the lines are `Meera pass` and `Asha pass`.
- **Blank fail.** An empty required field prints `fail`. That is not a skip.
- **One if.** The loop applies the same blank check to every row. A copy forgets it in one place.
- **No browser.** The names are in the source. No screen opens.

The next course is API Testing. There the check is a request and a response, instead of a screen.

## Practice

1. The rows are Meera and Asha, both filled. What are the two lines?

:::answer
`Meera pass` and `Asha pass`. Both are false on `isBlank`, so pass comes with the name. The order is the array order. One loop runs on both. There are not two copied methods.
:::

2. The name is `""` and the field is required. What prints, and why is it not a skip?

:::answer
`fail`. An empty string is blank. A skip would hide the row, as if the rule never ran. A required name cannot stay empty, so the row fails. Meera and Asha do not disappear because of it. Their lines stay pass in the first program.
:::

## Interview Q&A

:::qa
What is data-driven UI?
---
Data-driven UI runs one flow on many rows. The flow stays the same. The name, or an empty value, changes. Each row says its own pass or fail. Meera and Asha pass through one loop. You do not copy a new method for each name. The locator is not in the row.
:::

:::qa
Why is an empty required field not a skip?
---
A skip would mean the row never ran and the result stayed missing. When a required name is empty, the product blocks it, so the check should say fail. In this lesson an empty string prints fail, not skip. Spaces alone are blank too. Hiding behind green does not make the form correct.
:::

:::qa
Why is one loop cheaper than three copied methods?
---
The rule stays in one if. A new row arrives in the array, not in a copied method. In three copies one old if can be missed, and that name passes when it should not. The loop applies the same blank check to every row. Data stays apart from pages. When the id changes, the locator changes, not the rows.
:::

:::qa
Why does this chapter not open a browser?
---
The names are strings in the source, not words read off a screen. The output stays the same on every run. No browser starts and there is no command output. The same rows will run on a real form later. Here you learn the loop and the blank-fail rule.
:::
