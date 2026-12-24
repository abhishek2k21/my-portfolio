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

Two yes-or-no conditions easily hide inside a single sentence—saying "allow a known user with the right password, otherwise deny" doesn't show whether anyone actually thought through an unknown user. A decision table turns every combination into its own visible row, which is why interviewers ask for the hidden row that prose would have glossed over. On a real team, a login or refund rule isn't finished until every yes-or-no combination has an explicit action written down.

## Definition

A decision table is a structured grid that lists all input conditions alongside the expected action for each combination. With two yes-or-no conditions, there are four possible combinations, and the table keeps every one of them visible so nothing gets overlooked. When two combinations produce the exact same action, you can collapse them into one row, provided you explicitly document why.

For example, in a login rule: a known user with the right password is allowed, a known user with the wrong password is denied, and an unknown user is denied regardless of password—giving three visible rows where the unknown-user case never stays hidden.

## How it works

### A paragraph hides a case

In a single sentence, words like "and" and "otherwise" are easy to skim past. Readers remember the happy "allow" path and mentally lump everything else into "otherwise," even though "otherwise" actually hides two distinct reasons: a wrong password versus an unknown user. Both end in `deny`, yet the underlying condition differs. A decision table puts conditions in columns and each combination on its own row, making any missing case immediately obvious in a way a paragraph never does.

Login depends on two facts: whether the user is known, and whether the password is right. Together they form four combinations, though here the password doesn't change the outcome for an unknown user—right or wrong, the action is `deny`. Because the action is identical, you can collapse those two unknown-user rows into one, as long as you write down the rule: "unknown user, password does not matter, deny." Dropping a row silently makes reviewers think you forgot it, whereas documenting the collapse keeps all cases accounted for.

### A different action keeps its own row

A refund rule also depends on two facts: whether the order is paid, and whether it has shipped. Paid and not shipped results in `refund`, while paid and shipped results in `deny` because the goods have already left. An unpaid order is also `deny` because nothing was collected, and keeping that third row on the table ensures nobody accidentally treats an unpaid order as eligible for a refund.

Name each row by its action (`allow`, `deny`, `refund`) rather than an abstract code like `C1` so the table reads clearly at a glance. Each row maps directly to a test case—the conditions become preconditions and the action becomes the expected result. Never mix two actions like `allow` and `deny` into one row, because a failure wouldn't tell you which condition broke, and only collapse rows when you explicitly note which condition doesn't affect the outcome.

### Impossible and the same action

Sometimes a combination is genuinely impossible in the system—when that happens, mark it `impossible` with a one-line reason instead of silently deleting it. Keep "impossible" distinct from "out of scope for this round": impossible means the system cannot produce that state, while out of scope means it belongs to a later phase. An unknown user in login is not impossible; it is an everyday case that needs its `deny` row. Collapsing only works when the extra condition truly doesn't change the action; if an unknown user with a valid password triggered account creation instead, the actions would differ and the row would have to split.

Keep your tables focused so people actually read them. Two conditions are plenty here; adding a third condition doubles the combinations to eight, which is why documented collapses are so helpful. Always write the action next to every row so you can count at a glance whether any combination is missing.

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
