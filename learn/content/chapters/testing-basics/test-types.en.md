---
title: "Test Types"
slug: test-types
section: testing-basics
code: none
description: "Functional, smoke, sanity, and regression each have a different purpose. Type is a different label from level."
tags: [functional, smoke, sanity, regression]
---

## Introduction

A test type says why you are checking. A level said how large the piece is. A type says what question you are asking. Functional testing asks whether the feature follows the rule. Smoke asks whether the build is alive. Sanity asks whether a small fix holds in its own spot. Regression asks whether older behaviour still holds. One case can carry both labels, such as a system-level smoke. The lesson story here is a search and a cart. This page claims no private traffic from Flipkart.

A fresher often treats smoke and sanity as one word. Both are short, and their scope points in opposite directions. Smoke is wide and shallow: does login, search, cart, and the checkout door open? Sanity is narrow and deeper: the flow of the bug you fixed, plus one neighbour. Regression is larger than both. It is the set of older cases that run again after a change. You write the type because the suite name tells people the time. A smoke can be a ten-minute lesson before release. A regression can run overnight. Those times are classroom assumptions, not a measured company schedule.

## 1. Functional checks

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Functional checks
subtitle: Like Flipkart showing a search rule
nodes: Input | Action | Output | Rule
captions: word | click | list | match
pill: ok | focus
step: 1. Input | The search word is lesson data. | focus: 0
step: 2. Action | The user runs the search. | focus: 1
step: 3. Output | The list shows the expected item. | focus: 2
step: 4. Rule | A pass means the item is the one the rule names. | focus: 3
:::

### 1.1 The rule holds

:::steps
title: The rule holds
subtitle: Like Flipkart and The rule holds
nodes: Input | Action | Output | Rule
captions: word | click | list | match
pill: ok | focus
step: 1. Input | The search word is lesson data. | focus: 0
step: 2. Action | The user runs the search. | focus: 1
step: 3. Output | The list shows the expected item. | focus: 2
step: 4. Rule | A pass means the item is the one the rule names. | focus: 3
:::

Functional testing checks the feature's rule, not its speed or its color. The lesson rule says a search for notebook returns items whose title contains notebook, with out-of-stock items at the end of the list. You write the item name in the expected result. 'The list looks fine' is too weak to fail on. A wrong item at the top is a functional fail. A correct list that arrives two seconds late is a different type of question, a performance question, and that track comes later. Keep time out of the functional case for now. One case, one rule. That discipline keeps the bug report pointed.

A functional case combines with a level. A unit can be functional: the filter function puts in-stock items first. A system test can be functional: the user searches notebook and sees that order. Both are functional, and the level differs. In an interview, say the pair. The words functional testing stay thin until you add a level. A catalogue like Flipkart can hold many search rules, and you practice with one lesson rule. You do not invent a company ranking formula. You write that the title contains the word and that out-of-stock goes last. That rule is enough for a functional case.

### 1.2 A negative functional case

:::steps
title: A negative functional case
subtitle: Like Flipkart and A negative functional case
nodes: Empty | Unknown | Message | Safe
captions: blank | miss | text | stable
pill: ok | focus
step: 1. Empty | An empty search is its own case. | focus: 0
step: 2. Unknown | An unknown word is a second case. | focus: 1
step: 3. Message | The expected message is written down. | focus: 2
step: 4. Safe | The cart should stay intact. | focus: 3
:::

A negative case is still a functional rule. For an empty search you expect the list to stay unchanged or a clear message to appear, and you expect no crash. For the unknown word zzzz-lesson you expect a no-matches message, and you expect the old cart to stay as it was. The two cases are separate rows because the expected results differ. Keep empty and unknown out of the same row. A fail would hide which input broke the rule. Copy the exact lesson message from the requirement. If the requirement has no message, write an analysis question. Do not mark a pass on a guess.

Do not hide a negative case under the vague title error handling. Say: empty search keeps the previous list. Say next: an unknown word shows no matches and keeps the cart. Those titles help you pick sanity and regression cases later. Put the input in a data column and the message in the expected column. A screenshot is optional. Text comes first. An empty search is common on a listing site like Flipkart, and this page has no production log. The word zzzz-lesson is chosen so it does not match a real catalogue. A safe sample is how you learn the rule.

## 2. Smoke and sanity

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Smoke and sanity
subtitle: Like Flipkart showing a live build or a holding fix
nodes: Login | Search | Cart | Door
captions: in | word | add | pay
pill: ok | focus
step: 1. Login | The demo user gets in. | focus: 0
step: 2. Search | One known word returns a list. | focus: 1
step: 3. Cart | One item reaches the cart. | focus: 2
step: 4. Door | The first checkout screen opens. | focus: 3
:::

### 2.1 Wide and shallow

:::steps
title: Wide and shallow
subtitle: Like Flipkart and Wide and shallow
nodes: Login | Search | Cart | Door
captions: in | word | add | pay
pill: ok | focus
step: 1. Login | The demo user gets in. | focus: 0
step: 2. Search | One known word returns a list. | focus: 1
step: 3. Cart | One item reaches the cart. | focus: 2
step: 4. Door | The first checkout screen opens. | focus: 3
:::

A smoke test asks whether the build is worth deeper testing. It is not the deep functional suite. The lesson smoke has four steps: demo login, at least one item for a notebook search, that item added to the cart, and the first checkout screen. Each step has a one-line expected result. If login fails, you stop. You mark the build blocked on smoke. The team learns that deeper cases would waste the hour. Smoke can run daily or on each deploy because it stays small. The lesson uses four cases. This page states no official smoke count from a company.

A smoke fail is not a sample of every product bug. Smoke says the door of the main path is shut. Search can be fine while login is broken. Write the name of the step that failed. The words smoke red are not a ticket by themselves. The ticket needs the step, the build id, and the actual screen. A fresher calls smoke a regression because both run often. The difference is scope. Smoke is a small fixed set that checks whether the build is alive. Regression is a larger set of older behaviour. Give them different suite names so people can tell the time apart.

### 2.2 Narrow and deeper

:::steps
title: Narrow and deeper
subtitle: Like Flipkart and Narrow and deeper
nodes: Fix | Same | Neighbour | Stop
captions: bug | path | near | done
pill: ok | focus
step: 1. Fix | The fixed bug is the first case. | focus: 0
step: 2. Same | Run the same data again. | focus: 1
step: 3. Neighbour | One neighbour input is a separate case. | focus: 2
step: 4. Stop | The whole catalogue stays out of sanity. | focus: 3
:::

A sanity test runs when a small fix arrives and you cannot wait for a full regression. The lesson is a cart quantity bug that showed 1 when the user picked 2. Sanity reruns that case: quantity 2 expects 2. Then one neighbour: quantity 1 expects 1. You do not run the whole search suite. Sanity asks whether the fix holds in its spot and whether it broke the rule next door. If the neighbour fails, you can call regression in early. A green sanity result does not mean the whole product is safe. The claim is only that this fix holds on this build.

It helps to run sanity after smoke. First the build is alive, then the fix gets a deeper check. The reverse order leaves you hunting a quantity bug on a broken login. Entry criteria still apply. Sanity data should be the data from the bug report, not a fresh random value. Random data tests a different rule and skips the case that was fixed. Link the bug id to the sanity case. On a pass you can close that id during retest. The bug life cycle chapter returns to this link. For now the habit is: the fix, the same data, one neighbour, then stop.

## 3. Regression

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Regression
subtitle: Like Flipkart showing an old rule that still holds
nodes: Change | Pick | Run | Diff
captions: diff | set | again | new
pill: ok | focus
step: 1. Change | Write the area of the change first. | focus: 0
step: 2. Pick | Pick the older cases in that area. | focus: 1
step: 3. Run | Run them on the new build. | focus: 2
step: 4. Diff | Mark a new fail on its own. | focus: 3
:::

### 3.1 Older behaviour

:::steps
title: Older behaviour
subtitle: Like Flipkart and Older behaviour
nodes: Change | Pick | Run | Diff
captions: diff | set | again | new
pill: ok | focus
step: 1. Change | Write the area of the change first. | focus: 0
step: 2. Pick | Pick the older cases in that area. | focus: 1
step: 3. Run | Run them on the new build. | focus: 2
step: 4. Diff | Mark a new fail on its own. | focus: 3
:::

Regression testing asks whether what used to work still works after a change. You are not proving the new feature. You are guarding older rules. The lesson change is a new search sort. Regression runs the older notebook search, the empty search, and the cart quantity cases, because the sort touched list order and should have left the cart alone. Each expected result stays the old one. If cart quantity breaks, that is a regression fail, not a new-feature fail. In the bug report write that the case used to pass on the previous build. Record both build ids.

Running every old case on every commit is not always possible. You choose by risk. Cases in the changed area come first. Areas that share data come next. Distant areas wait for overnight or for the release cut. Write that selection down. The sentence we finished regression is true when the list exists. A large catalogue like Flipkart can hold thousands of cases. Here you learn with a list of three. In an interview say that you tie the regression set to the diff and you keep a written list. Without the list, regression is only a feeling.

### 3.2 New beside old

:::steps
title: New beside old
subtitle: Like Flipkart and New beside old
nodes: New | Old | Both | Report
captions: feature | guard | suites | page
pill: ok | focus
step: 1. New | The new rule has its own functional case. | focus: 0
step: 2. Old | The old rule has its own regression case. | focus: 1
step: 3. Both | Both suites can run on one build. | focus: 2
step: 4. Report | Keep the counts separate by type in the report. | focus: 3
:::

One change holds a new rule and older rules. Keep them in separate cases. The new sort order is a functional case: under price low to high, the first item is the cheapest. The older notebook filter is a regression case: the title match still holds. If you put both expectations in one case, a fail hides whether the sort broke or the filter broke. Separate cases, separate titles, same build. In the report write the functional count and the regression count. The split tells a release decision whether the new work holds and whether something old broke.

Updating a regression case is also a decision. If the product changed the expected result on purpose, the old expected result is now wrong. Change the case when a written requirement names the new result. Do not change the case only because it is failing and you want green. That habit hides bugs. The lesson rule is: change the expected result when the change note names the new result. If there is no note, leave the fail as a fail and write a question. Later chapters tighten the expected result with boundaries. The type already tells you that you are guarding an older result.

## 4. More type names

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: More type names
subtitle: Like Flipkart showing names that open later
nodes: Speed | Ease | Safety | Later
captions: time | use | protect | track
pill: ok | focus
step: 1. Speed | The performance type asks about time and load. | focus: 0
step: 2. Ease | The usability type asks whether a person can understand the screen. | focus: 1
step: 3. Safety | The security type names protection, with detail later. | focus: 2
step: 4. Later | Keep them out of the functional case in this chapter. | focus: 3
:::

### 4.1 Names for later

:::steps
title: Names for later
subtitle: Like Flipkart and Names for later
nodes: Speed | Ease | Safety | Later
captions: time | use | protect | track
pill: ok | focus
step: 1. Speed | The performance type asks about time and load. | focus: 0
step: 2. Ease | The usability type asks whether a person can understand the screen. | focus: 1
step: 3. Safety | The security type names protection, with detail later. | focus: 2
step: 4. Later | Keep them out of the functional case in this chapter. | focus: 3
:::

Some type names are worth remembering now, with the deeper work waiting in later tracks. Performance testing asks how a rule behaves under time and load. This chapter keeps those numbers out, because that course is separate and its figures will be classroom assumptions. Usability asks whether a new person can search without a coach. The security type, named here only, means you do not hide an access concern inside a functional cart case and mark a pass. If you suspect a data leak, you label a separate type and ask a senior for scope. The focus of this fundamentals chapter is functional, smoke, sanity, and regression.

Non-functional is an umbrella word for those later names. An umbrella is thin in an interview. Name the specific type. Saying we did non-functional testing does not tell the listener whether you looked at speed, wording, or access. A specific name becomes a suite. You can draw four columns on paper: functional, smoke, sanity, and regression. Put the other names in a side note marked later. A site like Flipkart may run all of these types, and you claim no schedule for them here. You fill the four columns for the lesson cart. The notes then show the difference between type and level.

### 4.2 How you attach a label

:::steps
title: How you attach a label
subtitle: Like Flipkart and How you attach a label
nodes: Level | Type | Title | Suite
captions: size | why | name | folder
pill: ok | focus
step: 1. Level | Choose the size first. | focus: 0
step: 2. Type | Then choose the purpose. | focus: 1
step: 3. Title | Both words can sit in the title. | focus: 2
step: 4. Suite | The suite splits by type. | focus: 3
:::

Remember the order for labels. First the level: unit, integration, system, or acceptance. Then the type: functional, smoke, sanity, or regression. A title example is 'system functional: notebook search lists the lesson item first'. Next is 'system smoke: demo user reaches the cart'. Next is 'system sanity: qty 2 stays 2 after the fix'. Next is 'system regression: empty search keeps the previous list'. Four titles share a level and differ by type. That shows you are not mixing the words. If the title only says verify search, both level and type are missing. Rewrite that title.

Today's work is four titles with one expected result under each. Then decide which title stays in smoke and which stays only in regression. Smoke keeps the check that tells you the build is alive. Regression keeps the older rule. Write sanity when you have a bug id. Write functional on the new rule. This sorting becomes folders when automation arrives. Paper is enough today. The next chapter is boundary value analysis, where you print included and excluded values at the edge of a range. The type label already makes sure you know which question the suite is asking.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The type tells us why we are testing. The level tells us how large the piece is. | Type is the purpose. Level is the size.
line: Smoke asks whether the build is alive. | Smoke asks if the build is alive.
line: Sanity reruns the fixed bug and one neighbour. | Sanity reruns the fix and one neighbour.
line: Regression guards behaviour that used to pass. | Regression guards an older pass.
line: I will not change an expected result only to make a case green. | A green bar is a weak reason to edit the expected result.
line: One case should ask one question. | One case, one question.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Functional checks.** Functional testing checks the feature's rule, not its speed or its color. The lesson rule says a search for notebook returns items whose title contains notebook, with out-of-stock items at the end of the list. You write the item name in the expected result. 'The list looks fine' is too weak to fail on. A wrong item at the top is a functional fail. A correct list that arrives two seconds late is a different type of question, a performance question, and that track comes later. Keep time out of the functional case for now. One case, one rule. That discipline keeps the bug report pointed.
- **2. Smoke and sanity.** A smoke test asks whether the build is worth deeper testing. It is not the deep functional suite. The lesson smoke has four steps: demo login, at least one item for a notebook search, that item added to the cart, and the first checkout screen. Each step has a one-line expected result. If login fails, you stop. You mark the build blocked on smoke. The team learns that deeper cases would waste the hour. Smoke can run daily or on each deploy because it stays small. The lesson uses four cases. This page states no official smoke count from a company.
- **3. Regression.** Regression testing asks whether what used to work still works after a change. You are not proving the new feature. You are guarding older rules. The lesson change is a new search sort. Regression runs the older notebook search, the empty search, and the cart quantity cases, because the sort touched list order and should have left the cart alone. Each expected result stays the old one. If cart quantity breaks, that is a regression fail, not a new-feature fail. In the bug report write that the case used to pass on the previous build. Record both build ids.
- **4. More type names.** Some type names are worth remembering now, with the deeper work waiting in later tracks. Performance testing asks how a rule behaves under time and load. This chapter keeps those numbers out, because that course is separate and its figures will be classroom assumptions. Usability asks whether a new person can search without a coach. The security type, named here only, means you do not hide an access concern inside a functional cart case and mark a pass. If you suspect a data leak, you label a separate type and ask a senior for scope. The focus of this fundamentals chapter is functional, smoke, sanity, and regression.

## Practice Questions

1. What is the difference between smoke and sanity?

:::answer
**Answer:** Smoke is wide and shallow, asking whether the build is alive. Sanity is narrow, covering one fix and one neighbour.

1. Smoke looks at login, search, cart, and the checkout door.
2. Sanity reruns the data from the bug.
3. On a smoke fail, stop the deeper cases.
4. A green sanity result does not call the whole product safe.

**Edges:** Give them different suite names.
:::

2. Which question does regression answer?

:::answer
**Answer:** Regression asks whether what used to work still works after the change. The expected result stays old until a change note names a new result.

1. Write the area of the change.
2. Pick the older cases in that area.
3. Mark a new fail on its own.
4. Without a list, regression is only a feeling.

**Edges:** Do not change the expected result only to force a green run.
:::

3. What should the expected result of a functional case look like?

:::answer
**Answer:** A concrete result from the rule, such as an item name or a message text. 'Looks fine' is too weak.

1. Keep one rule in one case.
2. Give empty and unknown separate rows.
3. Take the message from the requirement.
4. Keep time out of the functional case.

**Edges:** If the requirement has no message, write a question instead of passing on a guess.
:::

4. How do you write level and type on one case?

:::answer
**Answer:** Level first, then type, then the behaviour. Example: system smoke, the demo user reaches the cart.

1. Unit or system is the size.
2. Smoke or regression is the purpose.
3. Both words can sit in the title.
4. Verify search alone is not enough.

**Edges:** Four titles can share a level and differ by type.
:::

5. How many cases would you keep in smoke?

:::answer
**Answer:** Enough to see whether the main path opens. The lesson uses four: login, search, cart, and the checkout door. That is not a company count.

1. Keep a one-line expected result for each step.
2. Stop when login fails.
3. Mark the build blocked, and keep the product fail for a broken rule.
4. Name the suite smoke.

**Edges:** Smoke red alone is not a ticket. You still need the step and the build id.
:::

6. Why do you keep the performance type out of a functional case?

:::answer
**Answer:** Functional asks whether the rule holds. Performance asks about time and load. Two expectations in one case hide the fail.

1. Write the item name in the functional case.
2. Keep time as a separate type.
3. Numbers in the later track will be lesson assumptions.
4. Give an access concern its own label too.

**Edges:** The umbrella word non-functional is thin in an interview.
:::

## Assignment

Write four titles for a lesson search and cart: functional, smoke, sanity, and regression. Put a level in each title, such as system functional. Under each, write one expected result. In one line, say which title stays in smoke and which stays in regression. For sanity, use an imaginary bug id such as BUG-7, a lesson id. Do not copy a private company case.

## Q&A

:::qa
What does a smoke test prove?
---
A smoke test shows that the door of the main path opens on this build. The lesson uses login, search, cart, and the first checkout screen. It is not the deep functional suite.

If one step fails, you stop and mark the build blocked. The ticket needs the step, the build id, and the actual result. The words smoke red are not enough on their own. The counts here are lesson counts, not a company standard.
:::

:::qa
When do you run a sanity test?
---
You run sanity when a small fix arrives and there is no time for a full regression. You rerun the bug's data and one neighbour input. The whole catalogue stays out of this suite.

Smoke should pass before sanity, so a broken login does not send you hunting a quantity bug. Keep the green claim small: this fix holds on this build. Skip the sentence that calls the whole product safe.
:::

:::qa
When do you change the expected result of a regression case?
---
You change it when a change note names the new result. The old expected result becomes wrong when the product changed the behaviour on purpose. The written note is the evidence.

Changing the expected result only to force green hides bugs. If there is no note, leave the fail and write a question. Keep both build ids in the report so a reader can see that the case used to pass.
:::

:::qa
Why do you keep functional and regression out of the same case?
---
They ask different questions. The new sort asks whether the first item is the cheapest. The older filter asks whether the title match still holds.

One case with both expectations hides which rule broke. Use separate titles on the same build and separate counts. A release decision should see new work and an old break as two facts.
:::

:::qa
How would you answer an interview question about non-functional testing?
---
You break the umbrella into names: performance for time and load, usability for understanding the screen, and security for access. Then you say that in this fundamentals chapter you wrote functional, smoke, sanity, and regression.

You would not say that non-functional testing is done. You would name the suite. Performance numbers in the later track are classroom assumptions, not company traffic.
:::

:::qa
What happens when type and level get mixed?
---
People cannot tell how long the suite will run or which layer failed. A title like verify search has neither size nor purpose.

Keep this order: level, then type, then behaviour. System smoke and unit regression are different suites. Time and debug both stay clearer that way.
:::

