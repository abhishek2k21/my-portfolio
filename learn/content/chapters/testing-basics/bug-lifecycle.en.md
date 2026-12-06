---
title: "Bug Life Cycle"
slug: bug-lifecycle
section: testing-basics
description: "A bug moves from New to Assigned, Open, and Fixed, then to Closed or Reopened. Severity is impact and priority is order."
tags: [bug, severity, priority]
---

## Introduction

The bug life cycle is the set of states a defect moves through. The lesson path is New, Assigned, Open, Fixed, then Closed on a pass or Reopened on a fail. New means the defect is written and has no owner yet. Assigned means it has an owner. Open means the owner is working it. Fixed means a code change arrived and retest is still due. Closed means retest passed. Reopened means retest failed and the bug came back. This is not a copy of a live ticket system at Ola. These are classroom states, and the program prints one fixed path.

Severity and priority are different words. Severity is impact: how much a crash stops people from finishing the job. Priority is order: what gets fixed first in this sprint. A banner on launch day can be low severity and high priority, because it is cosmetic and still needed today. A crash is high severity and high priority. A typo can be low and low. The program SeverityNote prints three lesson bugs. Do not turn them into a real Ola incident. The labels are a classroom. A report holds the actual result, the expected result, the build id, and the steps.

## 1. States

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: States
subtitle: Like Ola showing the path of one bug
nodes: New | Owner | Fix | Again
captions: write | name | change | retest
pill: ok | focus
step: 1. New | The state is New as soon as the report is written. | focus: 0
step: 2. Owner | Assigned happens when a name is attached. | focus: 1
step: 3. Fix | Fixed means retest is still due. | focus: 2
step: 4. Again | A fail goes to Reopened and a pass goes to Closed. | focus: 3
:::

### 1.1 Names and meanings

:::steps
title: Names and meanings
subtitle: Like Ola and Names and meanings
nodes: New | Owner | Fix | Again
captions: write | name | change | retest
pill: ok | focus
step: 1. New | The state is New as soon as the report is written. | focus: 0
step: 2. Owner | Assigned happens when a name is attached. | focus: 1
step: 3. Fix | Fixed means retest is still due. | focus: 2
step: 4. Again | A fail goes to Reopened and a pass goes to Closed. | focus: 3
:::

Do not turn states into emotions. Fixed does not mean the bug is gone. Fixed means the developer handed over a change and the tester still owes a retest. Many teams also say Resolved. The lesson word is Fixed. You can use your team's word when the meaning stays the same: retest pending. Write Closed only after you run the same steps and the same data on the new build and see the expected result. Closing without a retest breaks trust. Reopened is not a state of shame. It says the fix missed the rule. Open a new bug when the symptom is different.

Duplicate and not-a-bug can be states or resolutions too. Duplicate means the same defect is already open on another id. You link the old id and mark the new one duplicate. Not-a-bug means the behaviour matches the requirement and your expected result was wrong. Write it when you have requirement evidence. Without evidence, avoid not-a-bug, because it can hide a real fail. The lesson program does not print those resolutions. It prints one path that ends in a failed retest: assign, open, fix, fail. After fail the state is Reopened. The Closed branch exists in the code and does not run in this sample.

### 1.2 Parts of the report

:::steps
title: Parts of the report
subtitle: Like Ola and Parts of the report
nodes: Title | Steps | Expect | Build
captions: what | how | should | id
pill: ok | focus
step: 1. Title | The title states the symptom. | focus: 0
step: 2. Steps | The steps are the ones you actually ran. | focus: 1
step: 3. Expect | Both the expected and the actual are written. | focus: 2
step: 4. Build | Retest is hard without a build id. | focus: 3
:::

A useful report is short. Title: the lesson cab shows fare 90 when the sheet says 100. Steps: open the lesson booking, request the lesson route, read the fare. Expected: 100. Actual: 90. Build: lesson-42. Environment: demo. Severity and priority are separate lines. Add an attachment when the text is not enough. A screenshot does not replace the expected result. You do not invent a live fare from Ola here. 90 and 100 are classroom numbers. The test of the report is whether a developer can reproduce from these lines. A title that only says fare wrong sticks in New because the owner does not know where to look.

Keep your guess out of the steps. 'I think the API multiplies by 0.9' is a hypothesis. Put it on a separate line, not in the steps. Steps are what another person can run without you. Keep the data exact: route Lesson A to Lesson B, distance flag 4. If the data moves in a shared environment, the bug will look flaky. Flaky means a test or a bug appears and disappears with no product change. For a product bug, keep the data stable. Use your own lesson row, not someone else's live booking. Then a Reopened state means the fix missed, not that the data drifted.

## 2. One fixed path

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: One fixed path
subtitle: Like Ola showing assign then open then fix then fail
nodes: Assign | Open | Fix | Fail
captions: owner | work | change | back
pill: ok | focus
step: 1. Assign | The print moves from New to Assigned. | focus: 0
step: 2. Open | The print moves from Assigned to Open. | focus: 1
step: 3. Fix | The print moves from Open to Fixed. | focus: 2
step: 4. Fail | The print moves from Fixed to Reopened. | focus: 3
:::

### 2.1 BugFlow

:::steps
title: BugFlow
subtitle: Like Ola and BugFlow
nodes: Assign | Open | Fix | Fail
captions: owner | work | change | back
pill: ok | focus
step: 1. Assign | The print moves from New to Assigned. | focus: 0
step: 2. Open | The print moves from Assigned to Open. | focus: 1
step: 3. Fix | The print moves from Open to Fixed. | focus: 2
step: 4. Fail | The print moves from Fixed to Reopened. | focus: 3
:::

BugFlow keeps a next method that returns the following state from the current state and an event. New plus assign becomes Assigned. Assigned plus open becomes Open. Open plus fix becomes Fixed. Fixed plus fail becomes Reopened. Fixed plus pass becomes Closed, and this run does not send that event. Main starts at New and walks four events: assign, open, fix, and fail. Each step prints the new state. There is no thread, so the order does not move. This is not a concept model. It is a small state machine you can also walk on a whiteboard. On a wrong event the state stays, because the method returns the current state.

The output is four lines: assign to Assigned, open to Open, fix to Fixed, and fail to Reopened. Read them as a retest story. A fix arrived, you ran the same fare case, 90 showed again, so the state is Reopened. If 100 had shown, you would send the pass event and the print would be Closed. In the assignment you can run that second branch in a new class. Leave this file alone, because the expected output on the page is this path. A ride app like Ola can use different ticket names. You map the meaning: retest pending, retest pass, retest fail. Meaning matters more than the local name.

Bug states change in a fixed order. Assign, open, fix, then a failed retest moves the bug to Reopened. Nothing here races.

```java BugFlow.java run
public class BugFlow {
    static String next(String state, String event) {
        if (state.equals("New") && event.equals("assign")) {
            return "Assigned";
        }
        if (state.equals("Assigned") && event.equals("open")) {
            return "Open";
        }
        if (state.equals("Open") && event.equals("fix")) {
            return "Fixed";
        }
        if (state.equals("Fixed") && event.equals("fail")) {
            return "Reopened";
        }
        if (state.equals("Fixed") && event.equals("pass")) {
            return "Closed";
        }
        return state;
    }

    public static void main(String[] args) {
        // A single path through the life cycle, printed step by step.
        String state = "New";
        String[] events = {"assign", "open", "fix", "fail"};
        for (String event : events) {
            state = next(state, event);
            System.out.println(event + " -> " + state);
        }
    }
}
```

**Expected output**

```output
assign -> Assigned
open -> Open
fix -> Fixed
fail -> Reopened
```

### 2.2 The retest rule

:::steps
title: The retest rule
subtitle: Like Ola and The retest rule
nodes: Same | Build | Data | State
captions: steps | new | row | word
pill: ok | focus
step: 1. Same | Run the same steps again. | focus: 0
step: 2. Build | Write the new build id. | focus: 1
step: 3. Data | Use the same lesson row. | focus: 2
step: 4. State | Closed on a pass, Reopened on a fail. | focus: 3
:::

Retest is not a new exploratory session. You run the bug's steps on the new build. If you add a quiet extra step and mark a pass, you are testing a different rule. The original steps might still fail. That is why the sanity chapter said same data, then one neighbour. The neighbour is a separate case, not the original retest. When the original passes, the state is Closed. When the neighbour fails, open a new bug. The old one can stay Closed if its symptom is different. Do not staple both onto one id. On a booking flow like Ola, changing the route is a data change. Keep the route that was in the report.

A blocked retest is different. If the new build never deployed, you do not write Closed or Reopened. You write retest blocked, and the state stays Fixed, because the fix claim is still unchecked. The program does not know that event. You write it as a line in the report. Entry criteria matter again: is the build id present? If it is missing, execution is blocked, not a product fail. The difference from the first chapter also applies to bug state. A fresher often calls a blocked build Reopened and the developer gets the wrong signal.

## 3. Severity and priority

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Severity and priority
subtitle: Like Ola showing impact apart from order
nodes: Crash | Typo | Banner | Order
captions: both high | both low | mixed | today
pill: ok | focus
step: 1. Crash | A crash is high severity and high priority. | focus: 0
step: 2. Typo | A typo is low severity and low priority. | focus: 1
step: 3. Banner | A banner can be low severity and high priority. | focus: 2
step: 4. Order | Launch day can change the order. | focus: 3
:::

### 3.1 Three lesson bugs

:::steps
title: Three lesson bugs
subtitle: Like Ola and Three lesson bugs
nodes: Crash | Typo | Banner | Order
captions: both high | both low | mixed | today
pill: ok | focus
step: 1. Crash | A crash is high severity and high priority. | focus: 0
step: 2. Typo | A typo is low severity and low priority. | focus: 1
step: 3. Banner | A banner can be low severity and high priority. | focus: 2
step: 4. Order | Launch day can change the order. | focus: 3
:::

SeverityNote keeps three kinds. Crash returns severity-high and priority-high. Typo returns severity-low and priority-low. Banner returns severity-low and priority-high. Main prints them in the order crash, typo, banner. The banner is interesting because people treat severity and priority as one number. A cosmetic bug can still be fixed today if it sits on a launch screen. A crash does not wait, so both labels are high. A typo in help text can be low and low. You can ask a product owner for priority. You suggest severity from impact. Do not collapse them into one dropdown when the team keeps them apart.

Measure impact by the user's job, not by your irritation. A wrong fare can show the user the wrong money, so severity can be high even when the screen looks tidy. A typo that does not change meaning is low. A typo that turns pay into cancel is high, because it is the wrong action. A short word is not proof of low impact. In the lesson, crash, typo, and banner are three different impacts. They can fit an app like Ola, and there is no incident report here. You are learning the labels. The program is deterministic: three lines, always in that order.

Severity is impact and priority is order. Three lesson bugs are printed so the difference stays easy to recall.

```java SeverityNote.java run
public class SeverityNote {
    static String rank(String kind) {
        if (kind.equals("crash")) {
            return "severity-high priority-high";
        }
        if (kind.equals("typo")) {
            return "severity-low priority-low";
        }
        if (kind.equals("banner")) {
            return "severity-low priority-high";
        }
        return "unknown";
    }

    public static void main(String[] args) {
        // Impact and order are separate words. The banner is cosmetic but urgent.
        String[] kinds = {"crash", "typo", "banner"};
        for (String kind : kinds) {
            System.out.println(kind + " " + rank(kind));
        }
    }
}
```

**Expected output**

```output
crash severity-high priority-high
typo severity-low priority-low
banner severity-low priority-high
```

### 3.2 A weak ranking

:::steps
title: A weak ranking
subtitle: Like Ola and A weak ranking
nodes: One | Anger | Hide | Split
captions: number | mood | low | two
pill: ok | focus
step: 1. One | One number for both words is weak. | focus: 0
step: 2. Anger | Anger is not severity. | focus: 1
step: 3. Hide | Low priority does not erase the bug. | focus: 2
step: 4. Split | Write two lines: impact and order. | focus: 3
:::

A weak ranking says severity 1 because you are angry. The team needs a scale that is already written, such as high, medium, and low. That is the lesson scale. Do not invent a new scale in the report. If you are unsure, suggest high and write why: the user can be shown the wrong lesson fare. Without the why, high becomes cheap and people ignore it. Writing low priority does not delete the bug. It stays in the backlog. Closed happens on a retest pass, not because priority is low.

When two bugs share a severity, priority is their order. If both are high, the owner asks which one is first. Write a business reason, not a personal preference. Launch banner today, typo next sprint. You do not take that decision alone when priority belongs to the product. You suggest impact and you confirm order. Say that in an interview. The third line of the program is the point: banner severity-low priority-high. Remember it. The Ola name only says a ride screen can hold both a banner and a fare. You claim no private queue order.

## 4. A strong report

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: A strong report
subtitle: Like Ola showing someone else can reproduce
nodes: Title | Pair | Build | Level
captions: symptom | two results | id | where
pill: ok | focus
step: 1. Title | The symptom fits on one line. | focus: 0
step: 2. Pair | Expected and actual are both there. | focus: 1
step: 3. Build | The build id is written. | focus: 2
step: 4. Level | You write which level you actually saw. | focus: 3
:::

### 4.1 A checklist

:::steps
title: A checklist
subtitle: Like Ola and A checklist
nodes: Title | Pair | Build | Level
captions: symptom | two results | id | where
pill: ok | focus
step: 1. Title | The symptom fits on one line. | focus: 0
step: 2. Pair | Expected and actual are both there. | focus: 1
step: 3. Build | The build id is written. | focus: 2
step: 4. Level | You write which level you actually saw. | focus: 3
:::

The checklist is four questions. Can someone understand the title without you? Are expected and actual both a number or a text? Is the build id there? Did you write that you saw system level and did not run a unit? Four yes answers mean the report is ready to be Assigned. If one is missing, keep it in New and finish it yourself. An unfinished report comes back and the cycle gets longer. A tester on an app like Ola wants the same thing: reproduce. You practice that with a classroom fare. You do not paste private logs.

The severity line and the priority line come after the checklist, not instead of it. Facts first, then ranking. A wrong fact makes the ranking useless. Number the steps so retest can follow those numbers. Do not put several actions in one step. Login and book and pay can hide three bugs. Separate the steps. Tie the expected result to the last step. With that habit the fail event in BugFlow stays clear: you know which step still shows 90. Closed is when that same step shows 100.

### 4.2 What you leave out

:::steps
title: What you leave out
subtitle: Like Ola and What you leave out
nodes: Blame | Secret | Guess | Novel
captions: name | password | maybe | long
pill: ok | focus
step: 1. Blame | Do not write a developer's name as blame. | focus: 0
step: 2. Secret | Leave passwords and tokens out of the report. | focus: 1
step: 3. Guess | Keep the hypothesis out of the steps. | focus: 2
step: 4. Novel | Prefer short steps over a long story. | focus: 3
:::

A report does not carry blame. Writing that one person broke it is useless and may be wrong. You write behaviour. A report does not carry a secret. You do not paste a demo password into chat or the bug tool. You write demo user from the team note. A guess stays out of the steps. A novel stays out. A five-page bug goes unread. One screen's path is enough. If you think there are two bugs, open two ids. If you staple fare and banner onto one id, Fixed becomes fuzzy. Which symptom will retest cover?

This chapter ends with one report and one state path. Write the fare bug, write severity and priority apart, then decide whether a later pass event would Close it or a fail event would Reopen it. The program shows the fail path. Write the pass path in your notebook: Fixed plus pass equals Closed. You need both branches. There is no private ticket count from Ola here. Your target is to say the state at the right time. The next chapter is the test plan, where these bugs join risks and exit. A plan without bugs is blind, and a bug without a plan is alone.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Fixed means the change is ready for retest. | Fixed means retest is still due.
line: I close a bug only after the same steps pass on the new build. | Close only after the same steps pass.
line: Severity is impact. Priority is order. | Severity is impact. Priority is order.
line: A banner can be low severity and high priority. | A banner can be low impact and high order.
line: I will write expected, actual, and the build id. | Write expected, actual, and the build id.
line: A blocked retest stays in Fixed. | A blocked retest stays Fixed.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. States.** Do not turn states into emotions. Fixed does not mean the bug is gone. Fixed means the developer handed over a change and the tester still owes a retest. Many teams also say Resolved. The lesson word is Fixed. You can use your team's word when the meaning stays the same: retest pending. Write Closed only after you run the same steps and the same data on the new build and see the expected result. Closing without a retest breaks trust. Reopened is not a state of shame. It says the fix missed the rule. Open a new bug when the symptom is different.
- **2. One fixed path.** BugFlow keeps a next method that returns the following state from the current state and an event. New plus assign becomes Assigned. Assigned plus open becomes Open. Open plus fix becomes Fixed. Fixed plus fail becomes Reopened. Fixed plus pass becomes Closed, and this run does not send that event. Main starts at New and walks four events: assign, open, fix, and fail. Each step prints the new state. There is no thread, so the order does not move. This is not a concept model. It is a small state machine you can also walk on a whiteboard. On a wrong event the state stays, because the method returns the current state.
- **3. Severity and priority.** SeverityNote keeps three kinds. Crash returns severity-high and priority-high. Typo returns severity-low and priority-low. Banner returns severity-low and priority-high. Main prints them in the order crash, typo, banner. The banner is interesting because people treat severity and priority as one number. A cosmetic bug can still be fixed today if it sits on a launch screen. A crash does not wait, so both labels are high. A typo in help text can be low and low. You can ask a product owner for priority. You suggest severity from impact. Do not collapse them into one dropdown when the team keeps them apart.
- **4. A strong report.** The checklist is four questions. Can someone understand the title without you? Are expected and actual both a number or a text? Is the build id there? Did you write that you saw system level and did not run a unit? Four yes answers mean the report is ready to be Assigned. If one is missing, keep it in New and finish it yourself. An unfinished report comes back and the cycle gets longer. A tester on an app like Ola wants the same thing: reproduce. You practice that with a classroom fare. You do not paste private logs.

## Practice Questions

1. What is the difference between Fixed and Closed?

:::answer
**Answer:** Fixed means a change arrived and retest is still due. Closed means those same steps passed on the new build.

1. Do not write Closed without a retest.
2. On a fail, write Reopened.
3. Open a new bug when the symptom is different.
4. The program's fail path ends at Reopened.

**Edges:** Resolved can also mean retest pending. Check the meaning.
:::

2. How are severity and priority different?

:::answer
**Answer:** Severity is impact. Priority is order. A banner can be low severity and high priority.

1. A crash can be high on both.
2. A typo can be low on both.
3. Confirm priority with the owner.
4. Low priority does not delete the bug.

**Edges:** Do not turn anger into severity. Write the why.
:::

3. Which path does BugFlow print?

:::answer
**Answer:** assign to Assigned, open to Open, fix to Fixed, fail to Reopened. The pass branch does not run in this sample.

1. The state starts at New.
2. There is no thread.
3. A wrong event leaves the state in place.
4. Closed exists in the code and not in this output.

**Edges:** Do not hide a pass path by editing this file. Make a new class.
:::

4. Why do you avoid changing the data during retest?

:::answer
**Answer:** A new route is a new test. The original steps might still fail. Keep the route from the report.

1. Same steps, new build.
2. Keep the neighbour as a separate case.
3. If the build is missing, retest is blocked.
4. Do not call blocked Reopened.

**Edges:** A shared live booking drifts.
:::

5. What stays out of a bug report?

:::answer
**Answer:** Blame, a password, a hypothesis inside the steps, and a long novel. Behaviour and the build id stay in.

1. Name the demo user from the team note, and do not paste a password.
2. Open two ids when there are two symptoms.
3. A screenshot does not replace the text.
4. Do not paste private logs.

**Edges:** Stapling fare and banner onto one id makes Fixed fuzzy.
:::

6. When do you write not-a-bug?

:::answer
**Answer:** When requirement evidence shows the behaviour is right and your expected result was wrong.

1. Without evidence, avoid this resolution.
2. On a duplicate, link the old id.
3. The program does not print these resolutions.
4. Do not write not-a-bug to hide a real fail.

**Edges:** The evidence is the requirement, not a mood.
:::

## Assignment

Write a lesson fare bug: expected 100, actual 90, build lesson-42, and no more than three steps. Write severity and priority on separate lines, with a why. Then write two branches in your notebook: Fixed plus pass equals Closed, and Fixed plus fail equals Reopened. Optional: a new Java class that prints the pass branch. Do not edit BugFlow.java. Leave out passwords and private logs.

## Q&A

:::qa
Which event moves a bug from Fixed to Closed?
---
A retest pass. The same steps, the same data, the new build, and the expected result is visible. Without that event you do not write Closed. The sample program sends the fail event and prints Reopened.

The pass branch is in the code. You can run it in a separate class. The meaning is that the fix claim has been checked. If the local name is Resolved, do not treat retest pending as Closed.
:::

:::qa
Give an example where severity and priority differ.
---
A launch-day banner is cosmetic, so severity is low, and it is needed today, so priority is high. A typo that does not change meaning can be low on both. A crash is high on both.

The program's third line prints banner severity-low priority-high. You confirm order with the owner and you suggest impact yourself. Do not merge the two labels into one dropdown when the team keeps them apart.
:::

:::qa
When is a retest blocked?
---
When the new build is not there. The state stays Fixed because the claim is unchecked. You do not write Reopened, because the product did not show the fail again. You never reached the check.

Entry criteria apply here too: the build id. A missing build means execution is blocked. The developer should not get a product-fail signal until you actually run the case.
:::

:::qa
Why do you avoid two symptoms in one report?
---
Fixed becomes fuzzy. If the fare is corrected and the banner remains, should you write Closed? Separate ids make retest separate.

The title states one symptom. The steps reach that symptom. The second symptom gets a second id. The state machine then tells the truth about one bug.
:::

:::qa
Why do you keep a hypothesis out of the steps?
---
Steps are what another person can run without you. 'The API multiplies by 0.9' is a guess. Keep it on a separate line. A wrong guess breaks the steps and retest stops.

The facts are the expected result, the actual result, and the build id. A guess can help later, and it is not the path to reproduce.
:::

:::qa
What is the difference between duplicate and Reopened?
---
Duplicate is a new id that matches an older open id. You link them. Reopened is the same id whose retest failed.

Do not mix them. A new symptom is a new id. When the same steps fail, the old id is Reopened. The program prints Reopened, not duplicate.
:::

