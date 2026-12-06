---
title: "TestNG Groups and Priority"
slug: testng
section: test-frameworks
description: "Priority 0 is login, 1 is search, and 2 is logout. smoke runs login. nightly runs search. There is no TestNG jar."
tags: [testng, groups, priority]
---

## Introduction

TestNG chooses tests with groups and priority. TestNgOrder prints priority 0 login pass, priority 1 search pass, and priority 2 logout pass. TestNgGroup prints smoke login pass and nightly search pass. Both are concept models. org.testng.annotations.Test is not here. There is no Myntra suite. This is a classroom shop: login, search, and logout. The parallel chapter kept the thread count at zero. There is still no thread. A group is which tests. Priority is their number. They are different questions.

A fresher treats priority as parallel. Priority is order. Parallel is threads. On a site like Myntra, smoke should be small and nightly can be long. You keep only login in smoke. Search is in nightly in this model. Logout is priority 2, which means last in the list, not in a thread. Real TestNG runs a smaller priority number first. The model shows that, 0 then 1 then 2. You do not write the annotation. You write the array.

## 1. Priority

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Priority
subtitle: Like Myntra showing 0, 1, and 2
nodes: Login | Search | Logout | Num
captions: 0 | 1 | 2 | order
pill: ok | focus
step: 1. Login | priority 0 login pass. | focus: 0
step: 2. Search | priority 1 search pass. | focus: 1
step: 3. Logout | priority 2 logout pass. | focus: 2
step: 4. Num | The smaller number comes first. | focus: 3
:::

### 1.1 Three methods

:::steps
title: Three methods
subtitle: Like Myntra and Three methods
nodes: Login | Search | Logout | Num
captions: 0 | 1 | 2 | order
pill: ok | focus
step: 1. Login | priority 0 login pass. | focus: 0
step: 2. Search | priority 1 search pass. | focus: 1
step: 3. Logout | priority 2 logout pass. | focus: 2
step: 4. Num | The smaller number comes first. | focus: 3
:::

The TestNgOrder array is login, search, logout. The loop index is the priority. 0 comes first. In this classroom story, login should happen before a Myntra checkout. You are depending on order. That is a smell when tests share data. Here they are steps of one story, so order is fine. Do not put priority on separate features only because you want a pretty list. Do not number independent tests. Number a dependent story. The sample is a story. The comment is concept-model.

If you run priority 2 first, logout without login can fail. The sample does not do that. The order is locked. There is no claim of a real Myntra flow. You know three names. Real TestNG gives a default to a missing priority. Do not trust the default. Write a number on every method when you ask for order. Without a number there is no order promise. In the model every line has a number. There is no empty priority.

This models TestNG priority. login, search, and logout pass in a fixed order.

```java TestNgOrder.java run
public class TestNgOrder {
    public static void main(String[] args) {
        // concept-model
        String[] names = {"login", "search", "logout"};
        for (int i = 0; i < names.length; i++) {
            System.out.println("priority " + i + " " + names[i] + " pass");
        }
    }
}
```

**Expected output**

```output
priority 0 login pass
priority 1 search pass
priority 2 logout pass
```

### 1.2 Groups

:::steps
title: Groups
subtitle: Like Myntra and Groups
nodes: Smoke | Night | Skip | Pick
captions: login | search | other | one
pill: ok | focus
step: 1. Smoke | smoke is login pass. | focus: 0
step: 2. Night | nightly is search pass. | focus: 1
step: 3. Skip | An unknown group is skip. | focus: 2
step: 4. Pick | One group at a time. | focus: 3
:::

The run method in TestNgGroup takes the group name. smoke is login pass. nightly is search pass. Anything else is skip. The sample makes two calls and does not take skip. In this lesson, login is enough for a Myntra smoke. Search is deeper, so it is nightly. Do not run both in one command when time is short. Smoke first. Nightly after. That is why a group exists. Not why parallel exists. The program prints the group, not a thread. You can see the words smoke and nightly in the output.

One test can sit in many groups. login in both smoke and nightly. The sample does not show that. Note it. A Myntra login in both is fine because it is fast. Search only in nightly, because it can be long. Do not give logout a group until someone runs it. An empty group is an empty folder. The program returns skip for unknown. Do not treat skip as pass. Skip means it did not run. Skip is a separate count in the report.

The smoke group runs login. nightly runs search. This models TestNG groups.

```java TestNgGroup.java run
public class TestNgGroup {
    static String run(String group) {
        if (group.equals("smoke")) {
            return "login pass";
        }
        if (group.equals("nightly")) {
            return "search pass";
        }
        return "skip";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println("smoke " + run("smoke"));
        System.out.println("nightly " + run("nightly"));
    }
}
```

**Expected output**

```output
smoke login pass
nightly search pass
```

## 2. Beside JUnit

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Beside JUnit
subtitle: Like Myntra showing both models
nodes: JUnit | TestNG | Same | Pick
captions: method | group | idea | team
pill: ok | focus
step: 1. JUnit | JUnit is method and class. | focus: 0
step: 2. TestNG | TestNG is group and priority. | focus: 1
step: 3. Same | In both, a test is a method. | focus: 2
step: 4. Pick | The team picks one. | focus: 3
:::

### 2.1 The names

:::steps
title: The names
subtitle: Like Myntra and The names
nodes: JUnit | TestNG | Same | Pick
captions: method | group | idea | team
pill: ok | focus
step: 1. JUnit | JUnit is method and class. | focus: 0
step: 2. TestNG | TestNG is group and priority. | focus: 1
step: 3. Same | In both, a test is a method. | focus: 2
step: 4. Pick | The team picks one. | focus: 3
:::

JUnit 5 and TestNG both run a test method. The difference is the names: tags versus groups, order versus priority. Myntra would use one of them. You claim nothing. You can model both. Do not fight. In an interview say: I can name a group and a priority, and I know a JUnit method is the same idea. Both jars are missing. An if and an array are in both places. The tool will change. A test will stay a method.

Do not replace priority with a group. smoke is a group. priority 0 is a number. Calling a Myntra smoke priority 0 is the wrong sentence. They are different knobs. You can write both in config when you have a project. Here there are two programs. One shows the number. One shows the group. Do not join them into one line. The reader should see two questions. One question will hide.

### 2.2 No import

:::steps
title: No import
subtitle: Like Myntra and No import
nodes: Anno | Xml | If | Comment
captions: missing | none | works | model
pill: ok | focus
step: 1. Anno | No TestNG annotation. | focus: 0
step: 2. Xml | No suite xml. | focus: 1
step: 3. If | The if chooses the group. | focus: 2
step: 4. Comment | There is concept-model. | focus: 3
:::

Do not import testng.jar. The compile will break. It would be in a Myntra pom. It is not here. Do not write suite.xml on this page either, because it will not run. You write an array and an if. When you have a project, take the xml or the annotation from the docs. Do not invent a version. The comment is true. The output matches. That is enough for a fresher. The tool will arrive later and will use these same names: smoke, nightly, and priority.

TestNG has a parallel attribute. Do not treat it as on in this chapter. The thread count is zero. A Myntra suite goes parallel only when nothing is shared. Choose the group first. Then think about threads. The sample shows the group. ParallelJoin in another chapter shows the order. Read both. One config has both knobs. You understand them apart. That is the senior answer.

## 3. What runs

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: What runs
subtitle: Like Myntra showing smoke stays small
nodes: Day | Night | Deep | Name
captions: smoke | nightly | later | write
pill: ok | focus
step: 1. Day | Smoke during the day. | focus: 0
step: 2. Night | nightly at night. | focus: 1
step: 3. Deep | The deep suite is separate. | focus: 2
step: 4. Name | The name appears in the report. | focus: 3
:::

### 3.1 The plan

:::steps
title: The plan
subtitle: Like Myntra and The plan
nodes: Day | Night | Deep | Name
captions: smoke | nightly | later | write
pill: ok | focus
step: 1. Day | Smoke during the day. | focus: 0
step: 2. Night | nightly at night. | focus: 1
step: 3. Deep | The deep suite is separate. | focus: 2
step: 4. Name | The name appears in the report. | focus: 3
:::

Keep smoke small. Login. If you put all of Myntra search into smoke, it stops being smoke. Search is fine in nightly. A deep suite can be even bigger, and it is not in this model. You start with two groups. A third waits for a question. Do not make an empty group. The program returns skip for an unknown name. Write that skip in the report if someone runs a wrong name. A wrong name did not run. It is not a pass.

Priority is inside the story: login, then search, then logout. The group selects from that story. smoke is only the first step. nightly is the second. Logout is the third priority and is in no group in this sample. A Myntra logout might be in nightly. You note that. You do not add it to the program. In a new class, give logout to nightly and change the expected result. Do not break the old two lines. The sample smoke and nightly stay locked.

### 3.2 The report

:::steps
title: The report
subtitle: Like Myntra and The report
nodes: Group | Name | Result | Skip
captions: smoke | login | pass | count
pill: ok | focus
step: 1. Group | Write the group name. | focus: 0
step: 2. Name | Write the test name. | focus: 1
step: 3. Result | pass or fail. | focus: 2
step: 4. Skip | skip is a separate count. | focus: 3
:::

Reading smoke login pass tells you what ran. Not a bare pass. A CI log like Myntra should show the group. You claim nothing. You write the classroom line. The priority line has a number. The group line has a group. The two reports differ. Join them in one CSV when you have a project. For now, two programs and two outputs. Count: smoke 1 pass, nightly 1 pass, skip 0. Logout did not run in this group run. Do not call it skip unless you put it in a group. It is not in group. A different word.

Assignment: a new class that prints cart as priority 3 pass after the three old ones, and cart pass for the group checkout. concept-model. Do not edit TestNgOrder.java. No Myntra SKU. No thread. Four priority lines or two group lines, you choose and write the expected result. You can also show skip for an unknown group. Do not write skip as pass.

## 4. Mockito next

:::company
name: Myntra
url: https://www.myntra.com
hi: Myntra ki public site https://www.myntra.com/ kapde ka product price aur size ke saath dikhati hai. Is chapter ke numbers lesson values hain, Myntra ka private data nahi.
en: Myntra's public site at https://www.myntra.com/ shows a clothing product with a price and a size. The numbers in this chapter are lesson values, not private data from Myntra.
:::

:::steps
title: Mockito next
subtitle: Like Myntra showing a counter
nodes: Send | Count | Miss | Fake
captions: 1 | pass | 0 | model
pill: ok | focus
step: 1. Send | One send is pass. | focus: 0
step: 2. Count | The counter is 1. | focus: 1
step: 3. Miss | save without send is fail 0. | focus: 2
step: 4. Fake | This is a model of a mock. | focus: 3
:::

### 4.1 What comes next

:::steps
title: What comes next
subtitle: Like Myntra and What comes next
nodes: Send | Count | Miss | Fake
captions: 1 | pass | 0 | model
pill: ok | focus
step: 1. Send | One send is pass. | focus: 0
step: 2. Count | The counter is 1. | focus: 1
step: 3. Miss | save without send is fail 0. | focus: 2
step: 4. Fake | This is a model of a mock. | focus: 3
:::

The next chapter has a counter for Mockito verify. One send is pass send called 1. save without send is fail send called 0. In a classroom, a Myntra order save should send mail after. You do not send real mail. You increment a counter. A TestNG group could keep that test in nightly. For now the group is separate and the mock is separate. Both are concept models. Neither jar is here. You verify with an if.

Interview: you use a group to choose which tests run and a priority when a story has an order. smoke is login. nightly is search. You do not start threads in this lesson. Myntra is the story. Then the lines from both programs. That is enough. Do not write XML that cannot run. Show the array.

### 4.2 Remember

:::steps
title: Remember
subtitle: Like Myntra and Remember
nodes: Which | Number | Skip | No
captions: group | priority | not pass | thread
pill: ok | focus
step: 1. Which | Group is which. | focus: 0
step: 2. Number | Priority is the number. | focus: 1
step: 3. Skip | Skip is not pass. | focus: 2
step: 4. No | Thread count is zero. | focus: 3
:::

Four lines. A group is which tests. Priority is their number when there is a story. Skip is not pass. The thread count on this page is zero. Myntra is the story. No jar. That is the TestNG model. You can join it to a JUnit method. In both, a test is a method. The extra knobs differ. Do not mix them.

The next chapter is the mock, a counter that counts send. The group ends here. You can say smoke and priority without running a TestNG jar. That is enough for a fresher. You do not need a Myntra suite xml for this question. The names are enough: smoke, nightly, and priority 0, 1, and 2. The thread count stays at zero until you stop sharing state.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Priority is the order of a story, not a thread. | Order of a story, not a thread.
line: Smoke runs login. Nightly runs search. | Smoke is login. Nightly is search.
line: Skip is not a pass. | Skip is not a pass.
line: I did not import TestNG. | No TestNG import.
line: A group chooses which tests run. | A group chooses which tests.
line: I keep the thread count at zero in this lesson. | Thread count stays zero.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Priority.** The TestNgOrder array is login, search, logout. The loop index is the priority. 0 comes first. In this classroom story, login should happen before a Myntra checkout. You are depending on order. That is a smell when tests share data. Here they are steps of one story, so order is fine. Do not put priority on separate features only because you want a pretty list. Do not number independent tests. Number a dependent story. The sample is a story. The comment is concept-model.
- **2. Beside JUnit.** JUnit 5 and TestNG both run a test method. The difference is the names: tags versus groups, order versus priority. Myntra would use one of them. You claim nothing. You can model both. Do not fight. In an interview say: I can name a group and a priority, and I know a JUnit method is the same idea. Both jars are missing. An if and an array are in both places. The tool will change. A test will stay a method.
- **3. What runs.** Keep smoke small. Login. If you put all of Myntra search into smoke, it stops being smoke. Search is fine in nightly. A deep suite can be even bigger, and it is not in this model. You start with two groups. A third waits for a question. Do not make an empty group. The program returns skip for an unknown name. Write that skip in the report if someone runs a wrong name. A wrong name did not run. It is not a pass.
- **4. Mockito next.** The next chapter has a counter for Mockito verify. One send is pass send called 1. save without send is fail send called 0. In a classroom, a Myntra order save should send mail after. You do not send real mail. You increment a counter. A TestNG group could keep that test in nightly. For now the group is separate and the mock is separate. Both are concept models. Neither jar is here. You verify with an if.

## Practice Questions

1. What are the three TestNgOrder lines?

:::answer
**Answer:** priority 0 login pass, priority 1 search pass, priority 2 logout pass.

1. The smaller number comes first.
2. This is a story, not independent features.
3. There is no thread.
4. There is no claim of a Myntra flow.

**Edges:** Do not trust a default priority.
:::

2. What do smoke and nightly run?

:::answer
**Answer:** smoke is login pass. nightly is search pass. Unknown is skip.

1. Skip is not pass.
2. Keep smoke small.
3. Search is in nightly.
4. One group at a time.

**Edges:** Logout is not in a group in this sample.
:::

3. Why are priority and parallel different?

:::answer
**Answer:** Priority is order. Parallel is threads. The thread count on this page is zero.

1. Group is which.
2. They are two knobs.
3. Parallel only when nothing is shared.
4. The sample shows the group.

**Edges:** Do not call smoke priority 0.
:::

4. Why no import?

:::answer
**Answer:** testng.jar is absent. The compile will break. An array and an if are enough.

1. There is no suite.xml on this page.
2. Do not invent a version.
3. The comment is concept-model.
4. The names smoke, nightly, and priority will stay.

**Edges:** There is no claim of a Myntra pom.
:::

5. What is the difference between skip and not in group?

:::answer
**Answer:** Skip is when the group ran and the test was skipped. not in group is when you never put it in a group.

1. Logout is not in group in the sample.
2. An unknown group returns skip.
3. Do not write pass.
4. Keep the count separate.

**Edges:** A wrong name did not run.
:::

6. What do JUnit and TestNG share?

:::answer
**Answer:** A test is a method. Both jars are missing. There is no fight.

1. tags versus groups.
2. order versus priority.
3. The team picks one.
4. You can model both.

**Edges:** The tool will change. The method will stay.
:::

## Assignment

New class: priority 3 cart pass after the three old names. cart pass for the group checkout. skip for an unknown group. concept-model. No thread and no Myntra SKU. Do not edit TestNgOrder.java. Write the expected result yourself. Do not write skip as pass.

## Q&A

:::qa
What is TestNG priority?
---
A number that gives a story its order. 0 login, 1 search, 2 logout. The smaller number comes first.

These are not threads. Do not number independent features. There is no claim of a Myntra flow. It is a concept model.
:::

:::qa
What does a group choose?
---
Which tests will run. smoke is login. nightly is search. Unknown is skip, not pass.

Keep smoke small. Parallel is a different knob. The thread count on this page is zero.
:::

:::qa
What is the difference from JUnit?
---
Both run a method. The names differ: groups and priority. Both jars are absent.

Do not fight. The team picks one. You can model both.
:::

:::qa
Why is there no suite.xml here?
---
It will not run. The array and the if do run. You do not invent a version.

When you have a project, write it from the docs. The concept-model comment is the truth.
:::

:::qa
Why are skip and pass different?
---
Skip did not run. Pass ran and was fine. A wrong group name is skip.

Call logout, which is not in a group at all, not in group. Keep the count separate.
:::

:::qa
Why is the parallel attribute not on in this chapter?
---
The thread count is zero. Choose the group first. Parallel waits until nothing is shared.

There are two knobs. Do not merge them into one sentence. smoke is not a priority.
:::

