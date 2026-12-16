---
title: "Decision Tables"
slug: decision-table
section: testing-basics
description: "A decision table lists the conditions and the action for each combination, so two yes-or-no facts do not hide a case."
tags: ["decision-table", "conditions", "actions"]
code: java
template: concept
---

## Why it matters

Two yes-or-no facts hide inside a paragraph. "Allow a known user with the right password, otherwise deny" does not show whether an unknown user was considered. A table turns each combination into a row. An interviewer asks for the row that would have stayed hidden. Where you'll see this in a real job: a login rule or a refund rule stays unfinished until every yes-or-no has an action written down.

## Definition

A decision table is a list of conditions and the action for each combination. The English term is decision table. Two yes-or-no facts can make four combinations. The table does not let them hide. When a combination has the same action, you may keep it as one row, but that row has to stay visible.

Tiny example: a known user and the right password allow. A known user and the wrong password deny. An unknown user denies. Three rows, three actions. The password does not change the action for an unknown user, so that case does not stay hidden.

## How it works

### A paragraph hides a case

In one sentence, "and" and "otherwise" are read too fast. The reader remembers the allow path and treats the rest as otherwise. Otherwise can hold two facts: the password is wrong, or the user is not known. Both can deny, and the reason still differs. A table puts the condition above and the action below. Each row is a case. An empty row is visible. An empty spot in a paragraph is not. Bring a rule with two yes-or-no facts into a table, not into one long line.

Login has two facts: the user is known or not, and the password is right or not. Four combinations exist when both facts always matter. In this lesson the password does not change the action for an unknown user. Right or wrong, the action is deny. You may join those two password rows into one row. A join is allowed when the action is the same. Write the join down: "unknown user, password does not matter, deny." Delete the row in silence and the reader thinks you forgot. The model prints three lines: allow, deny, deny. The third line is the unknown user. The password there is false, and the prose says true would still deny.

### A different action keeps its own row

The refund rule has two facts: paid or not, and shipped or not. Paid and not shipped is a refund. Paid and shipped is deny, because the goods have left. The model prints those two rows. An unpaid order is also deny, because nothing was paid. That third row stays on the paper so it does not hide. The model does not print it, because the lesson's two paid rows are the ones whose actions differ. Drop the third row from the paper and you can treat an unpaid order as a refund. That is the hidden case.

Name the row by the action, not by C1. `allow`, `deny`, and `refund` read straight. Each row can become a case. The conditions are the preconditions. The action is the expected result. Do not mix two actions in one row. Allow and deny together leave a fail that cannot say which fact broke. Rows with the same action join only when you write down which fact does not matter.

### Impossible and the same action

Sometimes the system cannot produce a combination. Mark it impossible and write the reason in one line. Do not erase it in silence. Impossible and "not in this round" are different. The first cannot happen. The second belongs to a later round. Do not use one word for both. An unknown user is not impossible in login. It is an everyday case, so the deny row is required. The collapse exists only because the password does not change that row's action. If an unknown user with the right password had a different action, such as creating an account, the collapse would break. A different action means a different row.

Do not grow the table until nobody will read it. Two facts are enough for this chapter. A third fact multiplies the combinations, which is why you join same-action rows in writing. Join without writing and the combinations look fewer than they are, and a case hides. The lesson model opens no network. It prints the action of each row, so you can count whether a row is missing.

| | Paragraph of facts | Decision table |
| --- | --- | --- |
| What it is | One line that ends in otherwise | Conditions and the action for each combination |
| Syntax | "known and right, otherwise deny" | separate rows `allow`, `deny`, `deny` |
| When to use | There is only one fact | There are two yes-or-no facts |
| Performance or memory | Fast to write, a case can hide | Every row is visible, a little longer |
| Common pitfall | Stirring two reasons into otherwise | Deleting a same-action row with no note |

Pick a decision table when there are two yes-or-no facts, because each combination has a visible row. A paragraph is enough for one fact, because there is no second fact to hide.

The programs below are lesson models. They are not a test tool. They print the action of a row. No login happens by itself here.

## Example

The first model prints the three login rows. Guess the three words.

```java LoginTable.java run
public class LoginTable {
    static String login(boolean knownUser, boolean rightPassword) {
        if (knownUser && rightPassword) {
            return "allow";
        }
        if (knownUser && !rightPassword) {
            return "deny";
        }
        return "deny";
    }

    public static void main(String[] args) {
        // lesson model: known and right allows, known and wrong denies, unknown denies
        System.out.println(login(true, true));
        System.out.println(login(true, false));
        System.out.println(login(false, false));
    }
}
```

Is the first line allow or deny? Guess, then read the output.

```output
allow
deny
deny
```

The first line is `allow`, because the user is known and the password is right. The second line is `deny`, because the user is known and the password is wrong. The third line is `deny`, because the user is unknown. The method denies an unknown user without reading the password. In this run the password is false. If it were true, the third line would still be deny, because the return sits outside those ifs. The row is not hidden.

The second model prints the two paid refund rows. Guess both words.

```java RefundTable.java run
public class RefundTable {
    static String refund(boolean paid, boolean shipped) {
        if (paid && !shipped) {
            return "refund";
        }
        if (paid && shipped) {
            return "deny";
        }
        return "deny";
    }

    public static void main(String[] args) {
        // lesson model: paid and not shipped refunds, paid and shipped denies
        System.out.println(refund(true, false));
        System.out.println(refund(true, true));
    }
}
```

On not shipped, is it refund or deny? Guess, then read the output.

```output
refund
deny
```

The first line is `refund`, because the order is paid and not shipped. The second line is `deny`, because the order is paid and shipped. The unpaid `return "deny"` does not print in this run. That row stays on the paper, so you do not treat unpaid as a refund. The model shows only the two rows whose actions differ while paid is true.

Try it yourself. The user is unknown and the password is right. Is the action allow or deny, and why is there no separate row?

:::answer
The action stays deny. For an unknown user the password does not change the action, so there is no separate row. Write a collapse when the action is the same. If a right password should create an account, the action changed and the row splits.
:::

## Common mistakes

- Treating a wrong password and an unknown user as one reason inside otherwise.
- Deleting a same-action row without writing the collapse down.
- Joining rows even when the actions differ.
- Dropping the unpaid refund from the paper because the model did not print it.
- Mixing two actions in one row.

## Summary

- **Table.** A decision table lists the conditions and the action for each combination.
- **Login.** Known and right allows. Known and wrong denies. Unknown denies.
- **Collapse.** For an unknown user the password does not change the action, so that is one row, not a hidden gap.
- **Refund.** Paid and not shipped refunds. Paid and shipped denies.
- **Model.** These programs print actions. They are not a test tool.

The next chapter is Bug Life Cycle. There a bug moves through named states, and fixed is not closed until someone checks it.

## Practice

1. Why is the third login line deny when the password is false? What would change if the password were true?

:::answer
The third line is an unknown user. The method denies without reading the password, so true would still deny. A separate row appears only when the action changes. Keep the same action as one written row. Do not delete it in silence.
:::

2. Paid and shipped denies. Which case hides if you drop unpaid from the table?

:::answer
The unpaid order hides. Someone can treat it as a refund, because the row is gone. Write unpaid as deny on the paper. The model does not print that row in this run, but the row still has to exist.
:::

## Interview Q&A

:::qa
Why build a decision table?
---
Two yes-or-no facts hide in a paragraph. Otherwise can hold two reasons. A table turns each combination into a row, and an empty row is visible. One fact can stay in a paragraph. Two facts belong in a table.
:::

:::qa
Why are there not separate password rows for an unknown user?
---
For an unknown user, a right password and a wrong password both deny. The action is the same, so one row is enough. Write on that row that the password does not matter. Delete it in silence and the reader thinks you forgot. If the action changes, the row has to split.
:::

:::qa
Which two refund rows does the model print?
---
It prints refund for paid and not shipped. It prints deny for paid and shipped. Unpaid is also deny, but that third row stays on the paper and does not print in this run. Drop it and an unpaid order can look like a refund.
:::

:::qa
How do you write an impossible combination?
---
Mark it impossible and write the reason in one line. Do not erase it. A combination that is only out of this round is not impossible. It belongs later. An unknown login user is not impossible. That user is a deny row.
:::
