---
title: "Decision Tables"
slug: decision-table
section: testing-basics
description: "Several conditions together choose one action. A table shows each important combination."
tags: [decision-table, conditions, rules]
---

## Introduction

A decision table helps when one action depends on several yes or no conditions. A single amount class can come from equivalence. Login has three conditions: the user is valid, the password is valid, and the account is active. The action is allow, blocked, or deny. Each column of the table is one combination. You do not blindly expand to eight columns when some columns are impossible. These lesson rules are not a live IRCTC login policy. They are a classroom table. The program LoginRule prints four columns. RefundRule prints an action from delivered, time, and quality.

A fresher hides conditions inside a paragraph. The words and and or get lost there. A table turns them into columns. Each condition is a row. The action is a row underneath. You turn a column into a test case: the true conditions are the setup, and the action is the expected result. A missing combination becomes visible. If you only tried an inactive account with a correct password, the empty column for a bad password is a question. Writing impossible or deferred on that column is clearer than hiding it.

## 1. Conditions and actions

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Conditions and actions
subtitle: Like IRCTC showing one column one combination
nodes: Cond | Column | Action | Case
captions: row | mix | result | test
pill: ok | focus
step: 1. Cond | Each condition is one row. | focus: 0
step: 2. Column | Each column is one combination. | focus: 1
step: 3. Action | The action is written underneath. | focus: 2
step: 4. Case | A column can become one test case. | focus: 3
:::

### 1.1 The shape of the table

:::steps
title: The shape of the table
subtitle: Like IRCTC and The shape of the table
nodes: Cond | Column | Action | Case
captions: row | mix | result | test
pill: ok | focus
step: 1. Cond | Each condition is one row. | focus: 0
step: 2. Column | Each column is one combination. | focus: 1
step: 3. Action | The action is written underneath. | focus: 2
step: 4. Case | A column can become one test case. | focus: 3
:::

Keep the shape small. Conditions on top, actions underneath. The login lesson has three condition rows and one action row. Four columns are enough for the program on this page: allow when all are true, blocked when the password is true and the account is inactive, deny when the password is false, and deny when the user is false. Add a column when the combination yields a new action. Several columns with the same action can collapse into one rule, such as deny whenever the user is false, with the other conditions ignored. Write that collapse down. If you delete columns quietly, a reader thinks you forgot them.

Name each column by its action, not by C1 and C2. Allow, blocked, deny-password, and deny-user are easy to read. The test case title can use the same name. The data holds the user, password, and active flags. The expected result is the action. A booking site like IRCTC can hold many rules. Here you study a lesson table of three flags. You claim no live account state. You show that you can move a combination out of a paragraph and into a table. The same skill returns on the refund table.

### 1.2 An impossible column

:::steps
title: An impossible column
subtitle: Like IRCTC and An impossible column
nodes: Ask | Mark | Drop | Keep
captions: can | word | safe | trace
pill: ok | focus
step: 1. Ask | Ask whether this combination can happen. | focus: 0
step: 2. Mark | Write impossible, and leave no blank. | focus: 1
step: 3. Drop | Remove the column only after the reason is written. | focus: 2
step: 4. Keep | Keep a deferred combination on a list. | focus: 3
:::

Three boolean conditions make eight combinations. Testing all eight is not always required. Some combinations cannot happen in the system. Suppose an inactive account never reaches a password check. Then inactive plus a bad password never produces its own action, because the path never arrives there. You write impossible on that column and add a one-line reason. The program does not print that column. It prints four reachable columns. In an interview say: you list the full grid, you mark impossible columns with a reason, and you test the rest. Without the full grid you forget a column.

Deferred and impossible are different. Impossible cannot happen. Deferred is out of this sprint. Do not use one word for both. A deferred column can become a case in the next round's entry list. Writing a case for an impossible column wastes time and sometimes invents data that never appears. In the lesson you run four columns and mark the rest in the notebook. The IRCTC name does not turn this table into a live booking rule. You use classroom flags, true and false, with no live user id.

## 2. The login table

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: The login table
subtitle: Like IRCTC showing four printed lines
nodes: Allow | Block | Pass | User
captions: all | inactive | bad | unknown
pill: ok | focus
step: 1. Allow | Three trues print allow. | focus: 0
step: 2. Block | A valid password plus inactive prints blocked. | focus: 1
step: 3. Pass | A bad password prints deny. | focus: 2
step: 4. User | A bad user prints deny. | focus: 3
:::

### 2.1 Four reachable columns

:::steps
title: Four reachable columns
subtitle: Like IRCTC and Four reachable columns
nodes: Allow | Block | Pass | User
captions: all | inactive | bad | unknown
pill: ok | focus
step: 1. Allow | Three trues print allow. | focus: 0
step: 2. Block | A valid password plus inactive prints blocked. | focus: 1
step: 3. Pass | A bad password prints deny. | focus: 2
step: 4. User | A bad user prints deny. | focus: 3
:::

The decide method in LoginRule takes three booleans. If all three are true, the action is allow. If the user and the password are true and active is false, the action is blocked, because the first if fails and the second if looks at user and password. Everything else is deny, whether the password is bad or the user is bad. Main prints four lines in a fixed order. That order is the order of the columns. There is no server, no database, and no sleep. The output is the same on every run. You can read the lines as the action row under the table. This is not JUnit. It is a plain if that prints the action name.

Do not treat blocked and deny as one word. Blocked means the credentials are valid and the account is shut. Deny means the credentials failed. The user should see different messages in the lesson. If the product shows the same text for both, write the expected result in the product's text and still keep the actions apart until the requirement merges them. Merge when the business says the treatment is the same. The program prints different words so you can see the split. This page claims no message copy from a site like IRCTC. You are learning allow, blocked, and deny.

This is a small decision-table model. It prints an action from the user flag, the password flag, and the active flag. No server is called.

```java LoginRule.java run
public class LoginRule {
    static String decide(boolean userOk, boolean passOk, boolean active) {
        if (userOk && passOk && active) {
            return "allow";
        }
        if (userOk && passOk) {
            return "blocked";
        }
        return "deny";
    }

    public static void main(String[] args) {
        // Lesson login table. Each line is one column of the table.
        System.out.println("user pass active -> " + decide(true, true, true));
        System.out.println("user pass inactive -> " + decide(true, true, false));
        System.out.println("user bad-pass active -> " + decide(true, false, true));
        System.out.println("bad-user pass active -> " + decide(false, true, true));
    }
}
```

**Expected output**

```output
user pass active -> allow
user pass inactive -> blocked
user bad-pass active -> deny
bad-user pass active -> deny
```

### 2.2 Turning a column into a case

:::steps
title: Turning a column into a case
subtitle: Like IRCTC and Turning a column into a case
nodes: Setup | Step | Expect | Id
captions: flags | submit | action | name
pill: ok | focus
step: 1. Setup | Write the flags in the preconditions. | focus: 0
step: 2. Step | Submit can be a single step. | focus: 1
step: 3. Expect | The action is the expected result. | focus: 2
step: 4. Id | The column name can become the case id. | focus: 3
:::

Each reachable column is a case. Preconditions: the demo user exists, the password matches, and the account is active. Steps: open login, submit. Expected: home is shown, action allow. The second case uses the same user with an inactive account and expects a blocked message. The third uses a bad password and expects deny. The fourth uses an unknown user and expects deny. Four cases, four expected results. Do not mix them into one exploratory session. Exploratory is a different type. Here you run scripted columns so a combination is not skipped. Write the build id on every run. The lesson accounts are fake. You do not put a real passenger id in this table.

If one condition is numeric, split it into classes with equivalence first, then turn it into yes or no on the table. Whether the amount is valid is one condition with classes behind it. On the table you write amount valid, not 37 separate amounts. The 37 amounts belong to the class. The table belongs to the combination. The two tools meet on one form. Classes first, then conditions, then columns. That order keeps you away from a fear of 8 times 6. You grow small tables. A form like IRCTC can hold many fields. In the lesson you stop at three flags.

## 3. The refund table

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: The refund table
subtitle: Like IRCTC showing three inputs one action
nodes: Late | Quality | Pack | Open
captions: deny | refund | replace | deny
pill: ok | focus
step: 1. Late | Outside the time window the action is deny. | focus: 0
step: 2. Quality | A quality issue leads to refund. | focus: 1
step: 3. Pack | A packaging issue leads to replace. | focus: 2
step: 4. Open | An order that was not delivered is deny. | focus: 3
:::

### 3.1 A lesson policy

:::steps
title: A lesson policy
subtitle: Like IRCTC and A lesson policy
nodes: Late | Quality | Pack | Open
captions: deny | refund | replace | deny
pill: ok | focus
step: 1. Late | Outside the time window the action is deny. | focus: 0
step: 2. Quality | A quality issue leads to refund. | focus: 1
step: 3. Pack | A packaging issue leads to replace. | focus: 2
step: 4. Open | An order that was not delivered is deny. | focus: 3
:::

RefundRule takes three inputs: delivered, within two hours, and quality. If delivered is false or the window is false, the action is deny. If both are true and quality is true, the action is refund. If both are true and quality is false, the action is replace, a lesson reason such as packaging. Main prints four lines: late deny, quality refund, pack replace, and open deny. Open means the order was not delivered, even if the time flag is true. The program returns deny as soon as the first guard fails. This is not a live refund policy from IRCTC or from a food app. Two hours is a classroom number. If you change it, the expected lines change too.

Compare this table with the login table. In login, inactive had its own action, blocked. In the refund lesson, late and open are both deny, and the reasons differ, so the lines stay apart: late deny and open deny. Same action, different cause, different case. Do not lose the reason by counting only the word deny in the report. A bug is useful when the cause is written. Quality refund and pack replace show that the action can change inside the same time window. Forgetting the quality condition is a common miss. The table shows it because quality has its own row.

The refund table chooses an action from three inputs: delivered, time window, and quality. This is a lesson policy for practice.

```java RefundRule.java run
public class RefundRule {
    static String action(boolean delivered, boolean withinTwoHours, boolean quality) {
        if (!delivered || !withinTwoHours) {
            return "deny";
        }
        if (quality) {
            return "refund";
        }
        return "replace";
    }

    public static void main(String[] args) {
        // Fixed rows so the printed order matches the lesson table.
        System.out.println("late " + action(true, false, true));
        System.out.println("quality " + action(true, true, true));
        System.out.println("pack " + action(true, true, false));
        System.out.println("open " + action(false, true, true));
    }
}
```

**Expected output**

```output
late deny
quality refund
pack replace
open deny
```

### 3.2 Write the collapse

:::steps
title: Write the collapse
subtitle: Like IRCTC and Write the collapse
nodes: Full | Same | Rule | Trace
captions: grid | action | one | why
pill: ok | focus
step: 1. Full | Keep a sketch of the full grid first. | focus: 0
step: 2. Same | Look at columns that share an action. | focus: 1
step: 3. Rule | Write the collapse in one sentence. | focus: 2
step: 4. Trace | Keep the case tied to that sentence. | focus: 3
:::

A collapse sentence sounds like this: if the order is not delivered or the window has passed, deny, regardless of quality. Without that sentence someone thinks you forgot to test quality on a late order. You covered it on purpose, because the guard denies first. The sentence is the decision record. You can also keep it in the test plan risks. The next chapter is the bug life cycle. Before that, you are learning to join a table to a case. One column, one case, one action, one cause. Four things in one line. That sentence is what a fresher wants in an interview.

Use the program as proof of the lesson rule, not as proof of the product. It shows what the lesson rule prints. The product can show a different message. Write a map: refund means the lesson screen shows Refund started. If the screen shows different text, either the case failed or the map is wrong. Check both. Update the map when the requirement changes, not to hide a fail. That is the regression habit again. A decision table keeps the expected result stable because the action name is already written. Without the name, the expected result collapses into the word works.

## 4. When to build a table

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: When to build a table
subtitle: Like IRCTC showing from a paragraph to columns
nodes: And | Or | Else | Draw
captions: both | either | branch | grid
pill: ok | focus
step: 1. And | When two conditions must both hold, think of a table. | focus: 0
step: 2. Or | When either condition changes the action, think of a table. | focus: 1
step: 3. Else | An else branch is a hidden combination. | focus: 2
step: 4. Draw | Draw the grid on paper first. The tool can wait. | focus: 3
:::

### 4.1 The signal

:::steps
title: The signal
subtitle: Like IRCTC and The signal
nodes: And | Or | Else | Draw
captions: both | either | branch | grid
pill: ok | focus
step: 1. And | When two conditions must both hold, think of a table. | focus: 0
step: 2. Or | When either condition changes the action, think of a table. | focus: 1
step: 3. Else | An else branch is a hidden combination. | focus: 2
step: 4. Draw | Draw the grid on paper first. The tool can wait. | focus: 3
:::

The signal to build a table is the words and, or, and unless in a paragraph. Login allows only when the user is valid and the password is valid and the account is active. Refund denies unless the order is delivered and inside two hours. When you see those words, open a grid. If the sentence has only one condition, equivalence is enough and a table is optional. An over-built table is waste too. Do not merge three single-field rules into one giant table when they do not affect each other. Keep them as separate classes. A table earns its place when the combination changes the action.

You do not need a tool. Paper, or this Java program, is enough. You can write columns in comments, and a running program is better because the output is checked. Neither program in this chapter is a concept model. Each one runs the rule directly. Later tracks will act out a JUnit annotation, and those files will carry the concept-model comment. Here a plain if is enough. A tester on a site like IRCTC might start with a table too, and you claim no internal sheet of theirs. You can rebuild your four login lines and four refund lines on a whiteboard.

### 4.2 A short review

:::steps
title: A short review
subtitle: Like IRCTC and A short review
nodes: Grid | Mark | Run | Map
captions: all | why | four | words
pill: ok | focus
step: 1. Grid | Keep a sketch of the full grid. | focus: 0
step: 2. Mark | Write impossible and deferred as different words. | focus: 1
step: 3. Run | Match reachable columns to the program. | focus: 2
step: 4. Map | Map the action to the screen text. | focus: 3
:::

Four review questions: Is the grid complete? Is the impossible reason written? Do the program lines match those columns? Is the action mapped to screen text? If one answer is missing, the table is thin. You can join it to the test plan as scope: this sprint holds four login columns and four refund columns. The rest are deferred. That line can become part of the exit criteria. The next chapter walks a bug from New through Reopened. When the table fails, you open that bug. The action was expected, the screen showed something else, and the build id is named.

In the assignment you will build a small table of your own, with three conditions, and you will say which column is impossible and why. Then a Java method will print the reachable columns in a fixed order. No Scanner and no network. You will write the expected output yourself and match it to the run. Do not hide your rule by editing LoginRule or RefundRule on this page. New class, new file name. The public class name must match the file. That habit continues through the rest of the Java chapters.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A decision table shows one combination in each column. | Each column is one combination.
line: Allow needs a valid user, a valid password, and an active account. | Allow needs all three.
line: Blocked and deny are different causes. | Blocked and deny have different causes.
line: I mark an impossible column with a reason. | An impossible column gets a reason.
line: Deferred means later, not impossible. | Deferred means later.
line: I write a sentence when I collapse columns. | A collapse gets a sentence.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Conditions and actions.** Keep the shape small. Conditions on top, actions underneath. The login lesson has three condition rows and one action row. Four columns are enough for the program on this page: allow when all are true, blocked when the password is true and the account is inactive, deny when the password is false, and deny when the user is false. Add a column when the combination yields a new action. Several columns with the same action can collapse into one rule, such as deny whenever the user is false, with the other conditions ignored. Write that collapse down. If you delete columns quietly, a reader thinks you forgot them.
- **2. The login table.** The decide method in LoginRule takes three booleans. If all three are true, the action is allow. If the user and the password are true and active is false, the action is blocked, because the first if fails and the second if looks at user and password. Everything else is deny, whether the password is bad or the user is bad. Main prints four lines in a fixed order. That order is the order of the columns. There is no server, no database, and no sleep. The output is the same on every run. You can read the lines as the action row under the table. This is not JUnit. It is a plain if that prints the action name.
- **3. The refund table.** RefundRule takes three inputs: delivered, within two hours, and quality. If delivered is false or the window is false, the action is deny. If both are true and quality is true, the action is refund. If both are true and quality is false, the action is replace, a lesson reason such as packaging. Main prints four lines: late deny, quality refund, pack replace, and open deny. Open means the order was not delivered, even if the time flag is true. The program returns deny as soon as the first guard fails. This is not a live refund policy from IRCTC or from a food app. Two hours is a classroom number. If you change it, the expected lines change too.
- **4. When to build a table.** The signal to build a table is the words and, or, and unless in a paragraph. Login allows only when the user is valid and the password is valid and the account is active. Refund denies unless the order is delivered and inside two hours. When you see those words, open a grid. If the sentence has only one condition, equivalence is enough and a table is optional. An over-built table is waste too. Do not merge three single-field rules into one giant table when they do not affect each other. Keep them as separate classes. A table earns its place when the combination changes the action.

## Practice Questions

1. When do you build a decision table?

:::answer
**Answer:** When several conditions together choose an action. And, or, and unless in a paragraph are the signal.

1. Equivalence can be enough when there is only one condition.
2. The table earns its place when the combination changes the action.
3. Do not merge fields that do not interact.
4. Draw the grid on paper first.

**Edges:** An over-built table is waste too.
:::

2. When does the login lesson allow?

:::answer
**Answer:** When the user is valid, the password is valid, and the account is active. All three are true.

1. Inactive leads to blocked when the password is valid.
2. A bad password leads to deny.
3. A bad user leads to deny.
4. The program prints four lines in a fixed order.

**Edges:** In the lesson, blocked and deny use different messages.
:::

3. What is the difference between impossible and deferred?

:::answer
**Answer:** Impossible cannot happen. Deferred is out of this sprint and can return later.

1. Write a one-line reason on impossible.
2. Keep deferred on the next round's entry list.
3. Do not give both the same word.
4. The program prints only reachable columns.

**Edges:** Without the full grid, a column gets forgotten.
:::

4. In the refund lesson, why are late and open separate even though both deny?

:::answer
**Answer:** The action is the same and the cause differs. Late means the window passed. Open means the order was not delivered.

1. The lines print separately.
2. Do not lose the reason by counting only deny.
3. Quality chooses refund or replace inside the same window.
4. Two hours is a classroom number.

**Edges:** This is not a live refund policy from a company.
:::

5. How do you bring a numeric field onto the table?

:::answer
**Answer:** First build classes with equivalence, then put one yes or no on the table: amount valid.

1. 37 amounts are not columns of the table.
2. Classes first, columns after.
3. Keep fields apart when they do not interact.
4. A small table is the better table.

**Edges:** The combination is the job of the table.
:::

6. Why do you write a collapse sentence?

:::answer
**Answer:** So a reader knows you covered the column on purpose and did not forget it. The guard denies first.

1. The sentence is the decision record.
2. You can keep it in risks or in scope.
3. Do not delete a column quietly.
4. Keep the case tied to that sentence.

**Edges:** Without the sentence, people think you forgot.
:::

## Assignment

Build a lesson table with three conditions of your own, not a copy of login or refund. Sketch the full grid, then mark impossible or deferred and write the reason. For the reachable columns, write a Java class that prints the actions in a fixed order. The public class name must match the file. Write the expected output yourself. Do not use Scanner or a network call. Do not edit LoginRule on this page.

## Q&A

:::qa
How is a decision table different from equivalence?
---
Equivalence splits one field's inputs into groups with the same treatment. A decision table chooses one action from a combination of conditions.

Whether an amount is valid is the job of a class. Whether user, password, and active together allow is the job of a table. They can meet on one form. Classes first, then columns.
:::

:::qa
How many of the eight combinations do you run?
---
The reachable ones. You mark impossible with a reason and leave it. You keep deferred for the next round. The program prints four login lines because those are the reachable columns in the lesson.

The full grid is still sketched. Without the sketch a column is forgotten. The count belongs to this table, not to a company standard.
:::

:::qa
Why do you keep blocked and deny apart?
---
The cause differs. Blocked means the credentials are valid and the account is shut. Deny means the credentials failed. In the lesson the user should see different messages.

If the product shows the same text, write the expected result in that text, and keep the actions apart until the requirement merges them. The program prints different words so the split stays visible.
:::

:::qa
Why is quality not tested on a late order in the refund lesson?
---
Because the guard denies first when the window has passed. Quality is never reached. That is a decision, not a miss. The collapse sentence writes it down.

Without the sentence a reviewer thinks the column is missing. With the sentence they know you read the rule. Two hours is a classroom number, not a live policy.
:::

:::qa
Why is the program not proof of the product?
---
The program prints the lesson rule. The product can show different screen text. You write a map: refund means the screen shows Refund started.

If the screen differs, either the case failed or the map is wrong. Update the map when the requirement changes, not to hide a fail. The table keeps the action name stable.
:::

:::qa
How does a column become a test case?
---
True flags go in the preconditions, submit goes in the steps, and the action is the expected result. The column name can become the title. Four columns are four cases.

Do not mix them into one exploratory session. Write the build id. Leave out a real passenger id. The lesson accounts are fake. Even when the action matches, a different cause stays a different case.
:::

