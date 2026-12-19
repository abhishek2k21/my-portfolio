---
title: "Decision Tables"
slug: decision-table
section: testing-basics
description: "A decision table lists the conditions and the action for each combination, so two yes-or-no facts do not hide a case."
tags: ["decision-table", "conditions", "actions"]
code: none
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

Do not grow the table until nobody will read it. Two facts are enough for this chapter. A third fact multiplies the combinations, which is why you join same-action rows in writing. Join without writing and the combinations look fewer than they are, and a case hides. Write the action next to each row, so you can count whether a row is missing.

| | Paragraph of facts | Decision table |
| --- | --- | --- |
| What it is | One line that ends in otherwise | Conditions and the action for each combination |
| Syntax | "known and right, otherwise deny" | separate rows `allow`, `deny`, `deny` |
| When to use | There is only one fact | There are two yes-or-no facts |
| Performance or memory | Fast to write, a case can hide | Every row is visible, a little longer |
| Common pitfall | Stirring two reasons into otherwise | Deleting a same-action row with no note |

Pick a decision table when there are two yes-or-no facts, because each combination has a visible row. A paragraph is enough for one fact, because there is no second fact to hide.

## Example

The first decision table shows three login cases. Guess the expected action for each combination.

| Case ID | Known User? | Right Password? | Expected Action | Reason |
| :--- | :--- | :--- | :--- | :--- |
| DT-L1 | Yes | Yes | `Allow` | User is known and password is right |
| DT-L2 | Yes | No | `Deny` | User is known but password is wrong |
| DT-L3 | No | Any (`No` / `Yes`) | `Deny` | User is unknown; denied without checking password |

The first row is `Allow`, because the user is known and the password is right. The second row is `Deny`, because the user is known and the password is wrong. The third row is `Deny`, because the user is unknown. The rule denies an unknown user without reading the password. Even if the password were `Yes`, the third row would still be `Deny`, because the rule does not change for an unknown user. The row is not hidden; it is collapsed.

The second decision table shows the paid and unpaid refund cases.

| Case ID | Paid? | Shipped? | Expected Action | Reason |
| :--- | :--- | :--- | :--- | :--- |
| DT-R1 | Yes | No | `Refund` | Order is paid and has not shipped yet |
| DT-R2 | Yes | Yes | `Deny` | Order is paid but has already shipped |
| DT-R3 | No | Any (`No` / `Yes`) | `Deny` | Unpaid orders cannot be refunded |

The first row is `Refund`, because the order is paid and not shipped. The second row is `Deny`, because the order is paid and shipped. The third row stays `Deny` on the table so you do not treat an unpaid order as a refund by mistake.

Try it yourself. The user is unknown and the password is right. Is the action allow or deny, and why is there no separate row?

:::answer
The action stays deny. For an unknown user the password does not change the action, so there is no separate row. Write a collapse when the action is the same. If a right password should create an account, the action changed and the row splits.
:::

## Common mistakes

- Treating a wrong password and an unknown user as one reason inside otherwise.
- Deleting a same-action row without writing the collapse down.
- Joining rows even when the actions differ.
- Dropping the unpaid refund from the table because you only focused on paid cases.
- Mixing two actions in one row.

## Summary

- **Table.** A decision table lists the conditions and the action for each combination.
- **Login.** Known and right allows. Known and wrong denies. Unknown denies.
- **Collapse.** For an unknown user the password does not change the action, so that is one row, not a hidden gap.
- **Refund.** Paid and not shipped refunds. Paid and shipped denies.
- **Unpaid row.** Writing the unpaid order as an explicit `Deny` row keeps the table free of gaps.

The next chapter is Bug Life Cycle. There a bug moves through named states, and fixed is not closed until someone checks it.

## Practice

1. Why is the third login row deny when the password is `No`? What would change if the password were `Yes`?

:::answer
The third row is an unknown user. The rule denies without reading the password, so `Yes` would still deny. A separate row appears only when the action changes. Keep the same action as one written row. Do not delete it in silence.
:::

2. Paid and shipped denies. Which case hides if you drop unpaid from the table?

:::answer
The unpaid order hides. Someone can treat it as a refund, because the row is gone. Write unpaid as `Deny` in the table. Focusing only on paid rows does not mean the unpaid row can be skipped.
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
