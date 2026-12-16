---
title: "Test Plan"
slug: test-plan
section: testing-basics
description: "A test plan is one page. It says what you will check, what you will not, the risk, the environment, and when you stop."
tags: ["test-plan", "scope", "exit"]
code: java
template: concept
---

## Why it matters

A long list of cases does not say whether payments are in this round. People assume that anything missing from the list was still checked. One page writes what is in, what is out, the risk, the environment, and the line where you stop. An interviewer asks for the scope and the exit in one breath. Where you'll see this in a real job: login is in this round and payments are out, and that is true only when both lines are written.

## Definition

A test plan is one page that says what you will check, what you will not, the risk, the environment, and when you stop. The English term is test plan. It is not a pile of cases. The cases are a separate list. The plan is the decision about them.

Tiny example: `scope:login` is in. `out:payments` is out. The risk is that the password rule is wrong. The environment is the lesson build and a demo user. The exit is `no-open-blocker`. Five lines, five decisions.

## How it works

### In and out

Write the scope with verbs, not with a vague name. This round checks login: the page opens, the demo user gets in, and a wrong password stays out. That can be said in one line. Payments are not in this round. Writing the outside is not something to hide. The outside line can be the most useful part of the plan. Write only the inside and people will treat payments as covered too. The same outside line comes back in the closure. If the plan says payments are out and the report shows payments as covered, the plan has become a lie.

The reason for the outside is one line too. In this lesson payments are out because their result can change on every run and the time on this page belongs to login. "Later" without a reason is an empty word. If someone owns the next round, write who will pick up payments. If nobody owns it, write that the owner is missing. Hiding it makes trouble later, because the team thinks you already touched it.

### Risk and environment

A risk is one concrete line, not "login is risky". The lesson risk: a wrong password lets the right user in. That line can become a case. "Risky" cannot become a case, because no expected result falls out of it. The risk should sit inside the scope. A payments risk does not belong on this page, because payments are out. Do not turn an outside risk into inside work.

The environment is the place the run will use. The lesson build, a demo user, and the password note that lives in a shared secret, not in chat. A live payment is not in this environment, because payments are outside the scope. Without the environment two people can run two builds and treat a different result as a product bug. When the build id is on the plan, the later report matches it. Without the id you depend on memory, and memory is not a release record. Write the demo user's name, not the password. The password stays in a shared secret. The plan only says whether access is there or missing.

Keep the plan apart from the cases because a case says how one behaviour should look, and the plan says which behaviour will not appear in this round at all. Do not put a single payments case on this page. Keep payments on the outside line. The login cases can sit in a separate list under the plan. The list can grow long and the plan stays one page. If the page's decision changes, the scope changed. The list does not change by itself. That split makes the first answer five lines, not ten pages. The login cases join that list after those five lines are written.

### When you stop

Exit is the line where the round stops. The model prints `exit:no-open-blocker`. This is the same stop the first chapter used at the end of a check. The plan writes it again so the day of execution does not invent a new rule. If a blocker is open, stopping is not allowed. If the cases are finished and a blocker is still open, exit is still not met. The plan does not promise zero bugs. It says no blocker in this scope is still open.

The plan stays on one page because the five decisions should show in one look. On ten pages the scope is not one line. The file of cases can stay separate. The plan is not that pile. The pile does not say what is out, which risk comes first, which build it is, and when to stop. In an interview the first answer is those five lines. A longer story comes after them, not instead of them.

| | Test plan | Pile of cases |
| --- | --- | --- |
| What it is | One page, five decisions | A long list of cases |
| Syntax | `scope:login`, `out:payments`, `exit:no-open-blocker` | title, steps, expected, again and again |
| When to use | Before the round starts | When each behaviour needs a case |
| Performance or memory | One look, short | A long file, and the outside hides |
| Common pitfall | Writing only what is in | Treating the list as the plan |

Pick a test plan when you need the round's decision, because the outside, the risk, the environment, and the exit sit on one page. Pick the list of cases when you are writing behaviour, not in place of the plan.

The programs below are lesson models. They are not a test tool. They print the scope lines and the exit. No login runs by itself here.

## Example

The first model prints what is in and what is out. Guess both lines.

```java ScopeLine.java run
public class ScopeLine {
    public static void main(String[] args) {
        // lesson model: the plan names login as in scope and payments as out
        System.out.println("scope:login");
        System.out.println("out:payments");
    }
}
```

Is login in, or are payments? Guess, then read the output.

```output
scope:login
out:payments
```

The first line is `scope:login`. This round checks login. The second line is `out:payments`. Payments are not in this round. The two lines sit together so the inside line cannot pretend to be the whole plan. Hide payments and people will treat them as covered.

The second model prints the line where you stop. Guess the words.

```java ExitLine.java run
public class ExitLine {
    public static void main(String[] args) {
        // lesson model: the plan stops when no blocker is open
        System.out.println("exit:no-open-blocker");
    }
}
```

When does the round stop? Guess, then read the output.

```output
exit:no-open-blocker
```

`exit:no-open-blocker` means no blocker is still open. The count of cases is not in this line. If a blocker is open, this exit is not met, even when the login cases have already run. It is not a promise of zero bugs. It is the stop for this scope.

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
