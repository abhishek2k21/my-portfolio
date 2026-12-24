---
title: "Test Plan"
slug: test-plan
section: testing-basics
description: "A test plan is one page. It says what you will check, what you will not, the risk, the environment, and when you stop."
tags: ["test-plan", "scope", "exit"]
code: none
template: concept
---

## Why it matters

A long list of test cases alone never tells anyone whether payments are included in this round—people naturally assume anything missing from the list was still somehow checked. A one-page test plan spells out what is in scope, what is out of scope, the key risks, the environment, and the exit criteria. Interviewers ask for scope and exit in one breath, because on a real team saying "login is in and payments are out" only holds when both lines are written down.

## Definition

A test plan is a concise one-page decision document stating what you will test, what you will not test, the main risks, the target environment, and when testing stops. It is not a pile of test cases—the detailed cases live in a separate list, while the plan records the team's decisions about that round.

For example: `scope:login` is in, `out:payments` is out, the risk is a wrong password rule letting someone in, the environment is the staging build with a demo user, and the exit gate is `no-open-blocker`. Five clear lines, five clear decisions.

## How it works

### In and out

Describe your scope with concrete actions rather than vague labels—for instance, "this round checks login: the page opens, the demo user signs in, and a wrong password stays blocked." Explicitly stating that payments are out of scope is just as valuable as listing what is in. Leaving out-of-scope items unwritten tricks stakeholders into assuming payments were covered, and creates a contradiction if the final closure report later says payments were skipped.

Always pair an out-of-scope item with a one-line reason, such as "payments are out because the gateway isn't connected in this build and this round's time belongs to login." Writing "later" without a reason is empty; if someone owns the next round, name them, and if nobody owns it yet, note that an owner is missing so nothing falls through the cracks.

### Risk and environment

Write each risk as a concrete failure scenario rather than a vague phrase like "login is risky." Saying "a wrong password lets a valid user sign in" maps directly to a test case, whereas "risky" yields no expected result. Keep risks strictly inside your scope—since payments are out of scope, a payments risk doesn't belong on this page.

Record the exact environment the run will use: the build ID (like staging `v1.4`), the demo user account, and a note on where credentials live (a shared secret manager, never pasted in chat or in the plan itself). Without a build ID, two people can test two different builds and mistake an environment mismatch for a product bug.

Keep the test plan separate from the test-case pile. A test case describes how one behaviour works, while the plan decides which behaviours belong in this round at all. The login test-case list can grow to dozens of rows underneath, yet the plan itself stays a crisp single page.

### When you stop

The exit line defines when the round is allowed to stop—here, `exit:no-open-blocker`. Writing it down in the plan prevents anyone from inventing a looser rule on release day. If all test cases have finished running yet a blocker bug is still open, exit is not met and stopping is not allowed. Exit never promises zero bugs; it simply confirms that no blocker within this scope remains open.

Keeping the plan to one page ensures all five decisions are visible at a glance. A ten-page document buries the scope, and a raw pile of cases never tells you what is out, which risk comes first, which build was tested, or when to stop.

| | Test plan | Pile of cases |
| --- | --- | --- |
| What it is | One page, five decisions | A long list of cases |
| Syntax | `scope:login`, `out:payments`, `exit:no-open-blocker` | title, steps, expected, again and again |
| When to use | Before the round starts | When each behaviour needs a case |
| Performance or memory | One look, short | A long file, and the outside hides |
| Common pitfall | Writing only what is in | Treating the list as the plan |

Pick a test plan when you need the round's decision, because the outside, the risk, the environment, and the exit sit on one page. Pick the list of cases when you are writing behaviour, not in place of the plan.

## Example

The first table shows the scope of a test plan—what is in and what is out.

| Area | Scope Status | Reason |
| :--- | :--- | :--- |
| `Login` | In Scope | Login flow and error rules are checked in this round |
| `Payments` | Out of Scope | Payment gateway is not connected in this build |

The first row keeps `Login` in: this round checks login. The second row puts `Payments` out: payments are not in this round. Both rows sit together so the inside line cannot pretend to be the whole plan. Hide payments and people will treat them as covered.

The second table shows the remaining decisions and the `exit` gate of this one-page test plan.

| Plan Field | Decision |
| :--- | :--- |
| **Risk** | A wrong password must not let a valid user sign in |
| **Environment** | Lesson staging build `v1.4`, demo user account |
| **Entry** | Build is deployed and the demo user is active |
| **Exit** | `no-open-blocker` (no blocker remains open) |

`no-open-blocker` means no blocker is still open. The count of cases is not in this line. If a blocker is open, this exit is not met, even when the login cases have already run. It is not a promise of zero bugs; it is the stop for this scope.

Try it yourself. The plan has only `scope:login` and no `out:payments`. What will a reader assume about payments?

:::answer
The reader will assume payments are covered too, because the outside line is missing. Write `out:payments` and a one-line reason. An inside line alone leaves the plan unfinished.
:::

## Common mistakes

- Treating a list of cases as the plan.
- Writing only what is in, and hiding payments.
- Writing the risk as "login is risky", with no concrete line.
- Leaving the environment and the build id blank.
- Turning the exit into a promise of zero bugs.

## Summary

- **One page.** A test plan is five decisions, not a pile of cases.
- **Scope.** Login is in. Payments are out.
- **Risk.** A wrong password lets the right user in. That is a concrete line.
- **Environment.** The lesson build and a demo user. A live payment is out.
- **Exit.** The round stops when no blocker is still open.

The next chapter is Manual Testing. There a person runs the check, from written steps or from a charter.

## Practice

1. Login is in this round and payments are not. Which two lines do you write on the plan?

:::answer
`scope:login` and `out:payments`. Write a reason with the outside line. Write only the inside and payments will be treated as covered. Both lines stay on one page.
:::

2. Every login case has run and one blocker is open. Is exit met?

:::answer
Exit is not met. `no-open-blocker` means no blocker is open. Finished cases are a separate fact. Exit is not a promise of zero bugs. Name the open blocker in the report.
:::

## Interview Q&A

:::qa
How is a test plan different from a list of cases?
---
The plan is one page. It says what will be checked, what will not, the risk, the environment, and when to stop. A list of cases writes each behaviour. It does not say that payments are out. Do not call the list a plan.
:::

:::qa
Why write what is out of scope?
---
Write only the inside and people treat the rest as covered. `out:payments` says in one line that payments are not in this round. Write the reason too. That line comes back in the report. If the plan and the report disagree, the plan is a lie.
:::

:::qa
What does a risk line look like?
---
It is concrete, such as a wrong password letting the right user in. "Login is risky" does not produce an expected result. The risk sits inside the scope. Payments are out, so a payments risk is not this page's work. One line that can become a case is enough.
:::

:::qa
What does exit do on the plan?
---
Exit is the line where the round stops. In this lesson it is `no-open-blocker`. If the cases have run and a blocker is still open, exit is not met. It is not a promise of zero bugs. The plan writes it so the middle of the day does not invent a new stop.
:::
