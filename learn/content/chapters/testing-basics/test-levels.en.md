---
title: "Test Levels"
slug: test-levels
section: testing-basics
code: none
description: "Unit, integration, system, and acceptance ask different questions. A fresher should be able to choose a level on purpose."
tags: [unit, integration, system, acceptance]
---

## Introduction

A test level says how large a piece you are checking. A unit is one function or class, with neighbours left out. Integration watches two parts together, such as a service and a database. A system test walks a full user path, from search to order. Acceptance asks whether the business rule is met, often with a product owner in the room. Mixing the four makes the suite slow and hides the failing layer. This chapter uses a restaurant menu as a lesson story. It claims no private design from Zomato.

A fresher often hunts every bug on the screen. The screen is system level, and many bugs can be caught earlier. If a price function returns the wrong number for quantity zero, a unit test is the cheap check. If the menu service reads a stale row, integration is the right level. If search never shows the restaurant, a system test walks that path. Acceptance is the moment a partner agrees the listed price matches the agreed menu. You choose a level because cost and signal both change with the size of the piece.

## 1. Four levels

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Four levels
subtitle: Like Zomato showing a menu price level
nodes: Unit | Join | Path | Agree
captions: one | two | user | rule
pill: ok | focus
step: 1. Unit | A unit watches one calculation alone. | focus: 0
step: 2. Join | Integration watches the contract between two parts. | focus: 1
step: 3. Path | A system test walks the full user path. | focus: 2
step: 4. Agree | Acceptance asks for a yes on the business rule. | focus: 3
:::

### 1.1 Small to large

:::steps
title: Small to large
subtitle: Like Zomato and Small to large
nodes: Unit | Join | Path | Agree
captions: one | two | user | rule
pill: ok | focus
step: 1. Unit | A unit watches one calculation alone. | focus: 0
step: 2. Join | Integration watches the contract between two parts. | focus: 1
step: 3. Path | A system test walks the full user path. | focus: 2
step: 4. Agree | Acceptance asks for a yes on the business rule. | focus: 3
:::

Remember the four levels as four questions. Unit asks whether this function returns this number for this input. Integration asks whether this service reads the row you wrote. System asks whether a user can search, open a restaurant, and see a price. Acceptance asks whether that price is the one a partner agreed to. Each question wants different data. A unit wants neighbours left out or replaced. A system test wants a running build. Acceptance wants a written rule. If you stuff the questions into one case, the expected result becomes fuzzy and the fail points at too many layers.

Putting the level in the case title helps, as in 'unit: qty 4 returns 100' or 'system: search shows the lesson restaurant'. The name tells you which suite owns the case. The unit suite should stay fast and run many times a day. The system suite keeps fewer cases because each one is slower. Acceptance is smaller still, often once before a release. These counts are a lesson, not a company dashboard. A fresher should learn the ratio so every rule is not written only on the screen. The cheap check comes first, and the slow check covers the path the cheap check cannot see.

### 1.2 Where a bug shows up

:::steps
title: Where a bug shows up
subtitle: Like Zomato and Where a bug shows up
nodes: Calc | Row | Screen | Deal
captions: math | store | ui | agree
pill: ok | focus
step: 1. Calc | A bad multiply is caught at unit level. | focus: 0
step: 2. Row | A stale menu row shows up in integration. | focus: 1
step: 3. Screen | A missing restaurant shows up on the system path. | focus: 2
step: 4. Deal | A wrong agreed price is caught in acceptance. | focus: 3
:::

One symptom can appear at several levels. A user says the price is wrong. At unit level you see the function return 90 for 25 times 4. At integration you see a correct function reading a stale price row. At system level you see a correct API with a screen that still shows a cached value. At acceptance you see the screen, the API, and the function all disagree with the agreed sheet. Run the cheap level first. If the unit passes, move outward. That order saves debug time and lets the bug report name the layer that actually broke.

Learn to write the level in the bug report. 'Price wrong on the restaurant page' is thin. 'Unit price times qty returns 90, expected 100' is strong. If you only looked at the screen, do not claim the function is wrong. Write what you observed, and write which level you have not run yet. That honesty helps the developer. A menu price in an app like Zomato can change often, and this page uses the lesson numbers 25 and 4 so the math stays small. In an interview you can tell this example in two minutes without inventing a private incident.

## 2. Unit and integration

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Unit and integration
subtitle: Like Zomato showing a contract between two parts
nodes: Input | Call | Output | Edge
captions: given | run | number | zero
pill: ok | focus
step: 1. Input | The input is small and fixed. | focus: 0
step: 2. Call | You call only that function. | focus: 1
step: 3. Output | The output matches the expected number. | focus: 2
step: 4. Edge | Zero and a negative value are separate cases. | focus: 3
:::

### 2.1 A unit alone

:::steps
title: A unit alone
subtitle: Like Zomato and A unit alone
nodes: Input | Call | Output | Edge
captions: given | run | number | zero
pill: ok | focus
step: 1. Input | The input is small and fixed. | focus: 0
step: 2. Call | You call only that function. | focus: 1
step: 3. Output | The output matches the expected number. | focus: 2
step: 4. Edge | Zero and a negative value are separate cases. | focus: 3
:::

A unit test keeps one rule small enough that the fail reason fits on one line. A price function does not need a restaurant name, a network, or today's date. Give it a price and a quantity, and take the result. The happy path is 100 for 25 and 4. A separate case expects 0 for quantity zero when that is the rule. For a negative quantity you expect an error, not a large number pretending to be a total. Later framework chapters turn these rows into a loop. For now, write them in a table. A unit stays fast because the outside world stays still.

While you write a unit, keep neighbours outside. If the function reads a database, it is no longer a unit. It has become an integration check. Keep that edge sharp. In this lesson, call a pure function a unit and call code that does IO an integration. A fresher sometimes calls a whole controller a unit because it is one class. Class size is not the level. The question is how many systems join the fail. One calculation is a unit. Two processes talking is integration. Keep those words precise in an interview so the listener hears the layer you mean.

### 2.2 Two parts together

:::steps
title: Two parts together
subtitle: Like Zomato and Two parts together
nodes: Write | Read | Map | Mismatch
captions: row | service | field | stale
pill: ok | focus
step: 1. Write | First you write a known row. | focus: 0
step: 2. Read | Then the service reads that row. | focus: 1
step: 3. Map | The field name is the contract. | focus: 2
step: 4. Mismatch | A stale value is the fail signal. | focus: 3
:::

The hero of an integration test is the contract. A menu service expects a field named price_paise from a table. If someone renames the column and the service reads null, unit tests can still pass because they never saw the table. Integration catches that miss. You insert a known row, call the service, and expect the same price back. After the test you remove the row so the next test does not collide on that id. Shared data can make a test flaky. Flaky means the test passes and fails with no product change. That topic returns later. For now the rule is simple: each integration test brings its own row and takes that row away.

Do not turn an integration test into a system test. You do not need a browser, a login, and a search here. You need two parts that share one contract. In the lesson the parts are the menu service and the menu table. A third part, such as payment, stays out of this case. Adding the third part makes the fail harder to place. Keep the scope small. The expected result is one field, not a whole screen. When this level passes, the system path runs in its own suite. The split keeps your day fast and keeps the layer name in the report honest.

## 3. System and acceptance

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: System and acceptance
subtitle: Like Zomato showing a user path and a rule
nodes: Search | Open | Price | Stop
captions: query | page | amount | done
pill: ok | focus
step: 1. Search | The user types the lesson restaurant name. | focus: 0
step: 2. Open | The matching card opens from the list. | focus: 1
step: 3. Price | The screen shows the lesson price. | focus: 2
step: 4. Stop | The path stops here. Payment is a separate case. | focus: 3
:::

### 3.1 The full path

:::steps
title: The full path
subtitle: Like Zomato and The full path
nodes: Search | Open | Price | Stop
captions: query | page | amount | done
pill: ok | focus
step: 1. Search | The user types the lesson restaurant name. | focus: 0
step: 2. Open | The matching card opens from the list. | focus: 1
step: 3. Price | The screen shows the lesson price. | focus: 2
step: 4. Stop | The path stops here. Payment is a separate case. | focus: 3
:::

A system test walks with the user's eyes. The lesson path is: type Lesson Kitchen in the search box, open the card, and see price 100. You are not proving the API by itself on this path. You are checking that the parts together show the user that result. That is why system tests stay few. Each one joins waits, data, and the screen. Keep one goal on one path. Leave search and payment in separate cases. When a case fails, you should know whether search broke or the price was wrong. A short path produces a clear bug.

System test data should stay stable. Lesson Kitchen is a name you created in a test environment, not a production restaurant. The price 100 is a classroom assumption. If two testers edit the same restaurant, the result starts to move. Give the system test its own data, or use a read-only fixture that no test deletes. This idea joins timing and shared data in the flaky chapter later. For now, remember that system level is slow and costly, so give it only the paths that unit and integration cannot see. The screen is the point of this level.

### 3.2 A yes on the rule

:::steps
title: A yes on the rule
subtitle: Like Zomato and A yes on the rule
nodes: Rule | Demo | Match | Sign
captions: text | walk | sheet | done
pill: ok | focus
step: 1. Rule | A written rule is the base of acceptance. | focus: 0
step: 2. Demo | You show the path, not a slide. | focus: 1
step: 3. Match | The screen number matches the sheet. | focus: 2
step: 4. Sign | The owner writes yes or writes the gap. | focus: 3
:::

Acceptance testing uses business language. The rule is: the listed price equals the partner sheet for that item. You give a demo, and you do not read unit-test code aloud. A product owner, or a classmate playing that role in the lesson, says yes or no. Yes means the rule showed up on this build. No means a gap, which you turn into a bug or an open question. Do not treat acceptance as a rename of automation. Automation can live at system level. Acceptance is the decision that the rule, as the business stated it, is alive on this build.

When acceptance fails, skip guessing the technical layer until you have evidence. Write that the sheet says 100, the screen says 90, and name the build id. Then run unit and integration to locate the layer. Acceptance is not the layer debugger. Its job is to keep the agreement visible. A fresher can say in an interview: I use acceptance to confirm the rule, and I use lower levels to locate the defect. That line shows you know the four levels and you apply them in order on one bug. The order is the skill.

## 4. Choose a level

:::company
name: Zomato
url: https://www.zomato.com
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Choose a level
subtitle: Like Zomato showing choosing a level for a bug
nodes: Rule | Unit | Widen | Stop
captions: words | fast | out | found
pill: ok | focus
step: 1. Rule | Write the rule as a calculation when you can. | focus: 0
step: 2. Unit | The unit gives a pass or fail at once. | focus: 1
step: 3. Widen | When it passes, open the next level. | focus: 2
step: 4. Stop | Write the report at the level that failed. | focus: 3
:::

### 4.1 Cheap first

:::steps
title: Cheap first
subtitle: Like Zomato and Cheap first
nodes: Rule | Unit | Widen | Stop
captions: words | fast | out | found
pill: ok | focus
step: 1. Rule | Write the rule as a calculation when you can. | focus: 0
step: 2. Unit | The unit gives a pass or fail at once. | focus: 1
step: 3. Widen | When it passes, open the next level. | focus: 2
step: 4. Stop | Write the report at the level that failed. | focus: 3
:::

The rule for choosing a level is: the cheapest check that can catch this bug. Price math is a unit. A column name is integration. A screen cache is system. A partner sheet is acceptance. Start at unit when the rule lives in a function. If the unit passes and the user still sees the wrong price, move outward. The reverse order is expensive: run the whole screen first, then learn the multiply was wrong. A fresher should describe this discipline in an interview. Cheap first, and the costly level only when the cheap level cannot see the bug.

Sometimes you cannot write a unit because the code is not in your hands. Then you start at system level and you write in the report that you did not run a lower level. That is still honest. The miss is calling a system fail a unit fail without looking. Your claim ends where your evidence ends. In a listing app like Zomato you can treat a partner sheet as acceptance evidence, and you do not invent a private sheet during an interview. The lesson sheet says 100. That is enough to practice the level choice.

### 4.2 The shape of the suite

:::steps
title: The shape of the suite
subtitle: Like Zomato and The shape of the suite
nodes: Many | Some | Few | Rare
captions: unit | join | path | agree
pill: ok | focus
step: 1. Many | Unit cases are the largest group. | focus: 0
step: 2. Some | Integration sits in the middle. | focus: 1
step: 3. Few | System paths stay few. | focus: 2
step: 4. Rare | Acceptance sits near release. | focus: 3
:::

The shape of the suite returns later under the name test pyramid. A test pyramid means many fast unit checks, fewer service checks, and very few slow screen checks. The plain idea now is many fast unit checks, some integration checks, few system paths, and very few acceptance demos. The fuller story waits in the CI track. Here you only join each level to its cost. If you hold 200 screen cases and 5 unit cases, the shape is upside down. Fails arrive slowly and the reason stays hidden. The lesson has no official ratio. The target is that a new rule asks for a unit home first, and a screen case only when the path needs a user.

Today's practice is to write one price bug as four titles, one per level. Then mark which title you would run first and why. If you can write only the system title, write which information is missing for a unit. That gap is still an answer. This chapter is complete when you can pin a bug to one level and leave another level out on purpose. Leaving it out is a choice when the report says so. The next chapter covers test types, which is a different question: what kind of check you are running, once the level is already chosen.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: I will name the test level before I write the case. | Name the level, then write the case.
line: A unit checks one calculation with the outside world held still. | A unit holds the outside world still.
line: Integration checks the contract between two parts. | Integration is the contract.
line: A system test walks one user path. | A system test is one user path.
line: Acceptance asks whether the business rule is visible on this build. | Acceptance asks if the rule is visible.
line: I start with the cheapest check that can catch the bug. | Start with the cheapest check that can catch it.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Four levels.** Remember the four levels as four questions. Unit asks whether this function returns this number for this input. Integration asks whether this service reads the row you wrote. System asks whether a user can search, open a restaurant, and see a price. Acceptance asks whether that price is the one a partner agreed to. Each question wants different data. A unit wants neighbours left out or replaced. A system test wants a running build. Acceptance wants a written rule. If you stuff the questions into one case, the expected result becomes fuzzy and the fail points at too many layers.
- **2. Unit and integration.** A unit test keeps one rule small enough that the fail reason fits on one line. A price function does not need a restaurant name, a network, or today's date. Give it a price and a quantity, and take the result. The happy path is 100 for 25 and 4. A separate case expects 0 for quantity zero when that is the rule. For a negative quantity you expect an error, not a large number pretending to be a total. Later framework chapters turn these rows into a loop. For now, write them in a table. A unit stays fast because the outside world stays still.
- **3. System and acceptance.** A system test walks with the user's eyes. The lesson path is: type Lesson Kitchen in the search box, open the card, and see price 100. You are not proving the API by itself on this path. You are checking that the parts together show the user that result. That is why system tests stay few. Each one joins waits, data, and the screen. Keep one goal on one path. Leave search and payment in separate cases. When a case fails, you should know whether search broke or the price was wrong. A short path produces a clear bug.
- **4. Choose a level.** The rule for choosing a level is: the cheapest check that can catch this bug. Price math is a unit. A column name is integration. A screen cache is system. A partner sheet is acceptance. Start at unit when the rule lives in a function. If the unit passes and the user still sees the wrong price, move outward. The reverse order is expensive: run the whole screen first, then learn the multiply was wrong. A fresher should describe this discipline in an interview. Cheap first, and the costly level only when the cheap level cannot see the bug.

## Practice Questions

1. What are the names of the four test levels?

:::answer
**Answer:** Unit, integration, system, and acceptance. Each one checks a different size of piece.

1. A unit is one function or calculation.
2. Integration is the contract between two parts.
3. System is the full user path.
4. Acceptance is a yes on the business rule.

**Edges:** Class size is not the level. When IO joins the check, it is no longer a unit.
:::

2. If the price is wrong, which level do you run first?

:::answer
**Answer:** If the rule is a multiply, run the unit first. If the unit passes, move to integration and then system.

1. Write 25 times 4 with an expected 100.
2. If the unit passes, think about a stale row.
3. Keep a screen cache at system level.
4. Keep the partner sheet at acceptance.

**Edges:** End the claim where the evidence ends.
:::

3. What is the difference between integration and system?

:::answer
**Answer:** Integration is a contract between two parts. System is a full path through the user's eyes.

1. A browser is not required for integration.
2. A system case has one user goal.
3. An integration expected result can be one field.
4. Keep the system path short.

**Edges:** Adding a third part makes an integration fail harder to place.
:::

4. Why is acceptance not another name for automation?

:::answer
**Answer:** Acceptance is a decision that the business rule showed up on this build. Automation is a way to rerun a case.

1. Acceptance uses business language.
2. The demo shows the path, and slides stay out.
3. Someone writes yes or writes the gap.
4. Lower levels locate the defect.

**Edges:** Acceptance stays a separate question even after the system suite passes.
:::

5. What goes wrong with a shared row in an integration test?

:::answer
**Answer:** Two tests writing the same id make the result move. Each test should bring its own row and remove it.

1. Insert a known row.
2. Expect that same price from the service.
3. Delete the row after the test.
4. Keep the next test on a different id.

**Edges:** Without cleanup, the next test can fail on stale data.
:::

6. How should you think about how many cases sit at each level?

:::answer
**Answer:** Most cases are unit, integration sits in the middle, system stays small, and acceptance stays rare. This is a lesson shape, not an official ratio.

1. A new rule asks for a unit first.
2. Use the screen when the path needs a user's eyes.
3. 200 screen cases and 5 unit cases is an upside down shape.
4. The pyramid name arrives later.

**Edges:** This page claims no company dashboard.
:::

## Assignment

Write a lesson price bug: the sheet says 100 and the screen shows 90. Write four titles, one for each test level. Beside each title, write what you expect at that level. Mark which level runs first and why. For any level you cannot run, write the missing evidence. Use no private company numbers.

## Q&A

:::qa
What is the difference between a unit test and an integration test?
---
A unit test checks one calculation alone. Input and output are enough. A database, a network, and today's date stay out. The fail reason fits on one line.

An integration test checks a contract between two parts. In the lesson the menu service and the table come together. A unit can still pass after a column rename. Integration catches that miss because it crosses the real boundary between the two parts.
:::

:::qa
Why do teams keep system tests few?
---
A system test walks a user path, so waits, data, and the screen join together. That is slow and costly. Writing every new rule there makes the suite hard to maintain.

Keep one goal on one path. Search and payment are separate cases. Keep data stable, and avoid shared edits. Write the cheap checks at unit and integration first. Give system level only the path that lower levels cannot see.
:::

:::qa
What is the output of acceptance testing?
---
The output is a decision: the rule showed up on this build, or there is a gap. The gap can become a bug or an open question. It is not the green color of a unit suite.

You write the sheet number, the screen number, and the build id, plus the owner's yes or no. You name a layer only when a lower level has evidence. Without that evidence, write the observation alone.
:::

:::qa
How do you choose a level when you do not have the code?
---
You start at system level because that is what you can run. In the report you write that you did not run unit or integration. The claim stops at the evidence.

You compare the screen with the agreed sheet. Then you ask which build holds the multiply and the row. You do not rename a system fail into a unit fail. Honesty is part of choosing a level.
:::

:::qa
Why are quantity zero and a negative quantity separate unit cases?
---
Each one has a different expected result. Zero can total 0 when that is the rule. A negative quantity should raise an error, not a large total.

Putting both in one case hides which rule broke. Separate rows keep the expected result clear. Later these rows can become a data-driven loop.
:::

:::qa
Are a test level and a test type the same thing?
---
They are different labels. Level says the size of the piece. Type says the kind of check, such as functional, smoke, sanity, or regression. A case can carry both labels.

An example is a system-level smoke, or a unit-level regression. The next chapter opens types. In an interview, keep the two words apart so scope and purpose stay clear.
:::

