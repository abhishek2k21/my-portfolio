---
title: "Test Data"
slug: test-data
section: api-testing
description: "Test data is the row the check uses. Each case brings its own row. A shared row makes the next case depend on the first."
tags: ["test-data", "rows"]
code: java
template: concept
---

## Why it matters

A shared name Meera lets the first case pass. The second case expects Asha and reads that same name, so you get a fail or a false pass. The row should arrive with the case. Meera with fee 40 is one row, and Asha with fee 50 is the second row. Where you'll see this in a real job: the next test reads the first test's data and becomes flaky, so each call brings its own name and its own fee.

## Definition

Test data is the row the check compares. The English term is test data. Each case brings its own row. A shared row makes the next case depend on the first. On this page the first row is Meera and fee 40. The second row is Asha and fee 50. They are separate calls, and both say pass. The second program makes the second case read the first case's name Meera, while the expected name is Asha, so the line is fail. Tiny example: two pass lines, then one fail. The build does not call a server.

## How it works

### The row arrives inside the check, not from outside

The check needs a name and a fee. If those values are arguments, the case is complete on its own. You can run `check("Meera", 40)` and `check("Asha", 50)` apart. The first call does not touch the second. If you swap the order, both still pass, because the expected values live inside that call. A shared variable does the opposite. The first case writes Meera into `saved`. The second case reads `saved`, not its own Asha. The expected name is Asha, the actual name is Meera, and the result is fail. That is the dependence. The second case cannot tell the truth without the first.

Dependence is a problem because a skipped first case leaves the second with no data. Or the first case changes the name and the second fails without a bug of its own. The report says the second test broke, while the data was shared. An own row stops that lie. Each call brings the values its assert is written against.

### Two rows, two fees

Meera's fee is 40. Asha's fee is 50. If you put one fee on both, the second case reads the first case's number. That is shared data too, the same shape as a shared name. On this page the fee is also an argument. `check` says pass for Meera and 40, then pass for Asha and 50. No third combination is a pass. Meera with 50 would fail, because that row does not exist. The program does not run that call. The two pass lines show two complete rows.

The static field `saved` in the second program is the first case's name. `runSecond` keeps the expected name Asha and compares it with `saved`. Meera is not Asha, so the result is fail. The method does not take Asha as an argument. That is the bug. The fix is that the second case brings `"Asha"` itself and does not read `saved`. The first program shows that fix. The second shows the bug.

### A shared row steals the next case

One row is fine when there is one case. Two cases need two rows. A loop can walk an array of rows, and each index keeps its own name and its own fee. That is still an own row, not a shared scalar. This page has no loop. There are two direct calls, so you can see the values written on the call. A static name on the class does not sit between those calls.

The build does not call a server. The rows are strings and ints. No database stores them. The model shows that the dependence is visible in the code, not in network timing. In a real suite a shared row sometimes passes and sometimes fails, because the first test sometimes runs and sometimes does not. Here the fail is fixed, so you can see the dependence on one line.

The fee belongs to the case in the same way the name does. Meera stays with 40, and Asha stays with 50. If both calls read one `fee` field that starts at 40 and later becomes 50, the first case fails on the next run without a bug of its own. That is why the number is an argument, not a field on the class. Write the row together: name and fee in one call. Half shared and half owned is still dependence. The second program shares only the name, so one bug stays easy to see. The first program keeps both parts on the call.

| | Own row | Shared row |
| --- | --- | --- |
| What it is | The case brings its own name and fee | The second case reads the first name |
| Syntax | `check("Asha", 50)` | `saved`, which is Meera |
| When to use | When two cases differ | Not when a second case exists |
| Speed or memory | Two small calls | One static the next case depends on |
| Common pitfall | Using one fee for both rows | Calling the second case a pass on the first name |

Pick an own row, because the second case still has Asha when the first case is skipped. A shared row breaks when the first name changes.

## Example

The first program runs two separate rows. Before the output, guess whether both lines pass or one fails.

```java OwnRows.java run
public class OwnRows {
    static String check(String name, int fee) {
        if (name.equals("Meera") && fee == 40) {
            return "pass";
        }
        if (name.equals("Asha") && fee == 50) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // each case brings its own row
        System.out.println(check("Meera", 40));
        System.out.println(check("Asha", 50));
    }
}
```

**Expected output**

```output
pass
pass
```

The first call is Meera and 40, so it is pass. The second call is Asha and 50, so it is pass. The rows are separate. The build does not call a server.

The second program makes the second case read the first case's name. Before the output, guess whether the line is pass or fail.

```java SharedName.java run
public class SharedName {
    static String saved = "Meera";

    static String runSecond() {
        String expected = "Asha";
        if (saved.equals(expected)) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // the second case reads the first case's name
        System.out.println(runSecond());
    }
}
```

**Expected output**

```output
fail
```

`saved` is Meera and the expected name is Asha. The second case reads the first name, so the line is fail. Its own Asha never arrives as an argument. That is the dependence.

Try it yourself. The second case reads `saved` and the expected name is Asha. What is the result? If you send Asha on its own call, what does the first program say?

:::answer
The shared read is fail, because Meera is not Asha. The own call `check("Asha", 50)` says pass, because the row is inside that call. The second case should not depend on the first case's name.
:::

## Common mistakes

- Letting the second case read the first case's static name.
- Keeping one fee for both Meera and Asha.
- Calling a shared-row fail a bug in the second test, when the data belongs to the first case.
- Treating one case's row as enough for two cases.
- Asking a server for the rows. The build does not call a server.

## Summary

- **Row.** Test data is the name and fee the check compares.
- **Own row.** Meera with fee 40 and Asha with fee 50 are two calls, and both pass.
- **Shared.** If the second case reads the first name Meera, expected Asha is a fail.
- **Dependence.** If the first case is skipped, the second has no data of its own.
- **Model.** The values are arguments. The build does not call a server.

The next chapter is API Contracts. The fields and the allowed values the client relies on come there.

## Practice

1. Which lines arrive for Meera with fee 40 and Asha with fee 50?

:::answer
Both lines are pass. The first row is Meera and 40. The second row is Asha and 50. Each call brings its own values. There is no shared name between them.
:::

2. What is the result when the second case reads the first case's name Meera and the expected name is Asha?

:::answer
The result is fail. `saved` is Meera and the expected name is Asha. The second case did not bring its own name. The fix is an own row such as `check("Asha", 50)`. A shared field creates the dependence.
:::

## Interview Q&A

:::qa
What is test data?
---
Test data is the row the check compares. On this page one row is Meera and fee 40, and the other is Asha and fee 50. Each case brings its own row. A shared row makes the next case depend on the first. The build does not call a server. The values are arguments.
:::

:::qa
Why do two separate rows both say pass?
---
The first call compares the name Meera and the fee 40, which are the expected values of that row. The second call compares Asha and 50. Both are complete, so both pass. Changing the order does not change the result, because neither call reads the other's static field.
:::

:::qa
Why does a shared name fail?
---
The first case leaves the name Meera in `saved`. The second case keeps the expected name Asha and reads `saved`. Meera is not Asha, so the result is fail. The second case did not bring its own argument. The report blames the second test, while the data belonged to the first case.
:::

:::qa
What does a shared row do when the first case is skipped?
---
The second case has no name of its own, because it reads the first case's static field. On a skip the data can be absent, or an old name can remain. An own row removes that dependence. `check("Asha", 50)` still has Asha without the first case.
:::
