---
title: "SDLC and STLC"
slug: sdlc-stlc
section: testing-basics
code: none
description: "SDLC builds the product and STLC checks it. A fresher SDET should be able to name the phases, the entry, and the exit in one pass."
tags: [sdlc, stlc, testing]
---

## Introduction

STLC means the Software Testing Life Cycle. It is the testing work that runs beside the build: requirement analysis, test planning, test case design, environment setup, execution, and closure. SDLC means the Software Development Life Cycle: requirements, design, build, test, release, and maintenance. The two cycles support one product. Testing starts while the requirement is being written. It is a planned activity with its own exit, and the team can name that exit before the first line of code. This chapter walks an order flow as a lesson, the way a food app moves from cart to payment.

A fresher SDET hears one question often: when does testing start? The useful answer is that analysis starts on day one. You look for a vague line in the requirement, you name the risk, and you write entry criteria. Entry means the team may start this test round. Exit means the team may stop this round. With both written down, a green build is a release decision with a known list of checks. This page claims no private metric from that company.

## 1. Two cycles

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Two cycles
subtitle: Like Swiggy showing an order plan
nodes: Ask | Design | Build | Ship
captions: need | shape | code | live
pill: ok | focus
step: 1. Ask | The requirement states the user job. | focus: 0
step: 2. Design | The design says where the data will live. | focus: 1
step: 3. Build | The build turns that design into code. | focus: 2
step: 4. Ship | The release waits until the exit criteria are met. | focus: 3
:::

### 1.1 What SDLC covers

:::steps
title: What SDLC covers
subtitle: Like Swiggy and What SDLC covers
nodes: Ask | Design | Build | Ship
captions: need | shape | code | live
pill: ok | focus
step: 1. Ask | The requirement states the user job. | focus: 0
step: 2. Design | The design says where the data will live. | focus: 1
step: 3. Build | The build turns that design into code. | focus: 2
step: 4. Ship | The release waits until the exit criteria are met. | focus: 3
:::

SDLC carries a product from a stated need to the people who use it. Someone writes that an item can be added to a cart, that a price is shown, and that an order id appears after payment. Design then names the screen, the API, and the database role. Build turns that design into code, review, and a merge. After release, maintenance handles bugs and small changes. You should remember an owner for each phase, because a bug report names the phase where the miss appeared. This is a lesson map, so you can recite the cycle in order during an interview. It is a classroom sketch of the work.

A fresher sometimes treats SDLC as coding alone. Coding is the build phase, and the cycle is wider than that phase. If you skip design and write automation immediately, you can lock a locator to the wrong screen and later rebuild the suite. Ask first whether the requirement is stable or still moving. A sentence packed with many jobs often hides two needs. Split them, then design the checks. Later tracks open the tools. This chapter asks you to name each phase and its job in plain speech, with no jar and no daemon on the machine.

### 1.2 What STLC covers

:::steps
title: What STLC covers
subtitle: Like Swiggy and What STLC covers
nodes: Analyze | Plan | Design | Close
captions: rules | scope | cases | report
pill: ok | focus
step: 1. Analyze | Analysis pulls out the testable points. | focus: 0
step: 2. Plan | The plan writes scope, risk, entry, and exit. | focus: 1
step: 3. Design | Design keeps cases and data together. | focus: 2
step: 4. Close | Closure says what passed and what remains. | focus: 3
:::

When you meet STLC for the first time, keep this line: it is the life cycle of the checks. Analysis breaks a requirement into testable statements. Planning writes what this round includes and what it leaves out. Design adds steps, data, and an expected result. Environment setup prepares the build, the browser, and the accounts for the run. Execution runs the cases and records the result. Closure reports pass, fail, blocked, and the open risks. Closure gives the next release a record of what this round already learned, so the same question does not start from zero.

If an interviewer asks for the STLC phases, join them with one story. Suppose a coupon works only for a new user. Analysis asks how the team defines a new user. Planning says this sprint holds the happy path and one negative case. Design writes those two cases. Setup creates a fresh account. Execution shows whether the code applied or an error appeared. Closure notes that the returning-user case waits for the next sprint. This story is rehearsal for your own voice, so the phases stay tied to work. It is a classroom coupon, with no claim about a live campaign.

## 2. Entry and exit

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Entry and exit
subtitle: Like Swiggy showing when a round may start
nodes: Build | Data | Access | Start
captions: ready | rows | login | go
pill: ok | focus
step: 1. Build | The entry line names the build number. | focus: 0
step: 2. Data | The test data should already be ready. | focus: 1
step: 3. Access | Accounts and roles should already be granted. | focus: 2
step: 4. Start | Then the team starts execution. | focus: 3
:::

### 2.1 What entry means

:::steps
title: What entry means
subtitle: Like Swiggy and What entry means
nodes: Build | Data | Access | Start
captions: ready | rows | login | go
pill: ok | focus
step: 1. Build | The entry line names the build number. | focus: 0
step: 2. Data | The test data should already be ready. | focus: 1
step: 3. Access | Accounts and roles should already be granted. | focus: 2
step: 4. Start | Then the team starts execution. | focus: 3
:::

Entry criteria are the conditions that allow a test round to start. A typical lesson list says the build is deployed, a short health check has passed, the test account password is known, and the requirement version is written down. If one item is missing, you mark execution blocked. A fail means the product broke a rule. Blocked means you could not run the check. That difference matters again in the bug life cycle. A fresher who calls a blocked case a fail sends the developer a signal about the product when the real gap is the setup.

Turn entry into a checklist you can read in two minutes. A long essay is a weak entry. Each line answers yes or no. Is the build id written? Does the demo user log in? Is the payment stub in lesson mode? If one answer is no, say that one line in standup. Say that execution is blocked on this build because the demo user cannot log in. The sentence also hides the owner: the person who repairs login. A clear entry starts your day before any tool does. The checklist is the gate, and the tool only runs after the gate is open.

### 2.2 What exit means

:::steps
title: What exit means
subtitle: Like Swiggy and What exit means
nodes: Pass | Fail | Risk | Stop
captions: green | open | named | decision
pill: ok | focus
step: 1. Pass | The pass count is one exit line. | focus: 0
step: 2. Fail | Open fails stay visible. | focus: 1
step: 3. Risk | Anything left uncovered is written as a named risk. | focus: 2
step: 4. Stop | Only then does the round stop. | focus: 3
:::

Exit criteria say the team may close this testing round. A lesson example: every planned case has run, no high-severity bug is still open, and each blocked case has a written reason. Exit does not promise a product with zero bugs. Exit says that inside this scope you finished the checks the team agreed to run. If one high bug is open, the exit is missed and the release decision belongs to the people who own that call. In the report, keep opinion apart from fact. The fact is which case is red, which case is blocked, and which risk stays named.

Your first exit draft will be short, and that is a good draft. Three lines are enough: scope complete, the list of open defects, and the known gaps. A known gap is a place you chose to leave untested, such as a rare city or a slow network. Hiding that gap makes the next week harder, because people believe the area was covered. If an interviewer asks, say that exit is a decision record. You write what ran, what failed, and what you left untouched in this round. The third line builds trust with the team that will read the note tomorrow.

## 3. From design to the report

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: From design to the report
subtitle: Like Swiggy showing a case report
nodes: Title | Data | Steps | Expect
captions: name | input | how | pass
pill: ok | focus
step: 1. Title | The title names behaviour, not a method. | focus: 0
step: 2. Data | Data sits in its own column. | focus: 1
step: 3. Steps | Steps stay short enough for one person to follow. | focus: 2
step: 4. Expect | The expected result defines the pass. | focus: 3
:::

### 3.1 Cases and data

:::steps
title: Cases and data
subtitle: Like Swiggy and Cases and data
nodes: Title | Data | Steps | Expect
captions: name | input | how | pass
pill: ok | focus
step: 1. Title | The title names behaviour, not a method. | focus: 0
step: 2. Data | Data sits in its own column. | focus: 1
step: 3. Steps | Steps stay short enough for one person to follow. | focus: 2
step: 4. Expect | The expected result defines the pass. | focus: 3
:::

Test design is the phase where you turn a thought into a written case. A case holds four parts: a title, preconditions, steps, and an expected result. Keep data out of the middle of a sentence. If the amount is 100, write it as data so someone can try 101 tomorrow without rewriting the step. A strong title says 'new user sees home after a valid demo password'. That title still means something when the case fails. During design you may assume an environment, and you write the assumption as a precondition, such as 'demo user exists'. The next runner can see the assumption before the first click.

Data design is its own skill. A boundary is the edge of an allowed range, and an equivalence class is a set of inputs the rule should treat the same way. Both get their own chapters later. For now, keep valid data and invalid data on separate rows. Mixing both in one row hides which value broke the rule when the case fails. Treat a lesson cart as three fields: item id, quantity, and coupon. Write one valid sample and one invalid sample for each field. These samples are notebook rows, and later they can become a data file for automation. Keep the English title clear so a teammate can run the row without an extra meeting. The field names stay stable even when the sample values change.

### 3.2 Run and closure

:::steps
title: Run and closure
subtitle: Like Swiggy and Run and closure
nodes: Run | Log | Bug | Report
captions: do | write | link | share
pill: ok | focus
step: 1. Run | Run the case on the build named at entry. | focus: 0
step: 2. Log | Write the actual result beside the expected one. | focus: 1
step: 3. Bug | On a fail, attach the bug id. | focus: 2
step: 4. Report | Closure shows counts and risks together. | focus: 3
:::

During execution, run the case as written. Adding a quiet extra step and then marking a pass hides the real procedure. If a new step is required, update the case and run it again. Write the actual result as what you saw: a home screen, an error text, or a blank page. A pass means the actual result matches the expected result. A fail means it does not, and the product broke the rule. Blocked means you could not reach the check. Those three words are your daily notes. Mixing them makes the counts lie, whichever tool stores the run.

A closure report fits on one page. At the top put the build id, one line of scope, and the counts for pass, fail, and blocked. Below that, list open bug ids and known gaps. You may add one opinion line at the end, such as a note that the checkout happy path looked stable on this lesson build. That line stays an opinion when you ran only five cases. The reader should see the scope around the word stable. A fresher may also name a screenshot, and the picture supports the text. The text states the expected result. This habit closes STLC before the next chapter opens test levels.

## 4. The first week

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: The first week
subtitle: Like Swiggy showing day one questions
nodes: Scope | Build | Data | Owner
captions: in | id | rows | who
pill: ok | focus
step: 1. Scope | Ask what is in test scope for this sprint. | focus: 0
step: 2. Build | Take the build id and the environment name. | focus: 1
step: 3. Data | Learn where the demo accounts are written. | focus: 2
step: 4. Owner | Confirm who reads a bug first. | focus: 3
:::

### 4.1 Questions for day one

:::steps
title: Questions for day one
subtitle: Like Swiggy and Questions for day one
nodes: Scope | Build | Data | Owner
captions: in | id | rows | who
pill: ok | focus
step: 1. Scope | Ask what is in test scope for this sprint. | focus: 0
step: 2. Build | Take the build id and the environment name. | focus: 1
step: 3. Data | Learn where the demo accounts are written. | focus: 2
step: 4. Owner | Confirm who reads a bug first. | focus: 3
:::

In the first week you write questions before you write a hero suite. What is in scope? Which requirement version is under test? Where does the build deploy? Where is the demo user recorded, and is that record a safe place? You do not paste a password into a chapter or a chat. You say that access is missing. Learn four names: who clarifies a requirement, who fixes a bug, who prepares data, and who says yes to a release. Those names keep STLC alive. A plan with roles is a working plan, and a plan with only headings waits on a shelf.

Your standup line should be short. Say that today you will write two checkout cases and ask one question about a vague requirement. That line shows analysis and design inside a single day. Avoid saying that you are testing the whole product. The whole product is not a one-day scope. If someone asks about an automation tool, say that cases come first. Selenium and Playwright arrive later in this track, and this course will not start those products as daemons. Today you should be able to speak the cycle. Tomorrow you will choose a test level inside that same cycle.

### 4.2 What you keep

:::steps
title: What you keep
subtitle: Like Swiggy and What you keep
nodes: Risk | Expect | Build | Gap
captions: name | pass | id | honest
pill: ok | focus
step: 1. Risk | A risk has one concrete name. | focus: 0
step: 2. Expect | Every case has an expected result. | focus: 1
step: 3. Build | Every run names a build id. | focus: 2
step: 4. Gap | What you left unseen is written as a gap. | focus: 3
:::

Four things stay even when time is short. First, a concrete risk name, such as 'payment timeout leaves the order id missing', which is sharper than 'payment is risky'. Second, an expected result, because a pass needs a definition. Third, a build id, because the same case can behave differently on the next build. Fourth, a known gap, so a coverage claim stays true. You can keep these four in a notebook table. A tool can arrive later. If you write the four every day, STLC is already sound on paper, and later automation can grow from that same table.

The assignment for this chapter is that table. You take a small story, name the phases, write three entry lines and three exit lines, and put an expected result on one case. You invent a lesson order: add an item, check the price, pay, see an order id. At each step you ask how a fail would look. If you cannot describe the fail, the expected result is still thin. Writing that gap is progress. In STLC, clear words come before counts. Counts become useful once the words already say what pass and fail mean for this build.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: I will read the requirement before I write a test. | Read first, then write the test.
line: STLC means the testing life cycle, from analysis to closure. | STLC runs from analysis to closure.
line: Entry criteria tell us we may start this round. | Entry means the round may start.
line: Exit criteria tell us we may stop this round. | Exit means the round may stop.
line: I will name the risk in one concrete line. | Say the risk in one straight line.
line: A test without an expected result is incomplete. | A test needs an expected result.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Two cycles.** SDLC carries a product from a stated need to the people who use it. Someone writes that an item can be added to a cart, that a price is shown, and that an order id appears after payment. Design then names the screen, the API, and the database role. Build turns that design into code, review, and a merge. After release, maintenance handles bugs and small changes. You should remember an owner for each phase, because a bug report names the phase where the miss appeared. This is a lesson map, so you can recite the cycle in order during an interview. It is a classroom sketch of the work.
- **2. Entry and exit.** Entry criteria are the conditions that allow a test round to start. A typical lesson list says the build is deployed, a short health check has passed, the test account password is known, and the requirement version is written down. If one item is missing, you mark execution blocked. A fail means the product broke a rule. Blocked means you could not run the check. That difference matters again in the bug life cycle. A fresher who calls a blocked case a fail sends the developer a signal about the product when the real gap is the setup.
- **3. From design to the report.** Test design is the phase where you turn a thought into a written case. A case holds four parts: a title, preconditions, steps, and an expected result. Keep data out of the middle of a sentence. If the amount is 100, write it as data so someone can try 101 tomorrow without rewriting the step. A strong title says 'new user sees home after a valid demo password'. That title still means something when the case fails. During design you may assume an environment, and you write the assumption as a precondition, such as 'demo user exists'. The next runner can see the assumption before the first click.
- **4. The first week.** In the first week you write questions before you write a hero suite. What is in scope? Which requirement version is under test? Where does the build deploy? Where is the demo user recorded, and is that record a safe place? You do not paste a password into a chapter or a chat. You say that access is missing. Learn four names: who clarifies a requirement, who fixes a bug, who prepares data, and who says yes to a release. Those names keep STLC alive. A plan with roles is a working plan, and a plan with only headings waits on a shelf.

## Practice Questions

1. What does STLC mean, and which phases does it include?

:::answer
**Answer:** STLC is the Software Testing Life Cycle: analysis, planning, design, environment setup, execution, and closure.

1. Analysis breaks the requirement into testable points.
2. Planning writes scope, risk, entry, and exit.
3. Design holds cases, data, and the expected result.
4. Execution runs the checks and closure writes the report.

**Edges:** When the requirement changes, analysis runs again on the changed part.
:::

2. How would you explain the difference between SDLC and STLC?

:::answer
**Answer:** SDLC is the cycle that builds the product. STLC is the cycle that checks the product. They run together.

1. SDLC includes requirements, design, build, release, and maintenance.
2. STLC runs checks from analysis through closure.
3. The test phase inside SDLC is one slice, and STLC is the fuller check cycle.
4. Each cycle can have its own exit note, even in the same meeting.

**Edges:** If someone calls coding the whole SDLC, put design and release back in the line.
:::

3. Give one example of entry criteria and exit criteria.

:::answer
**Answer:** Entry: the build is deployed and the demo user can log in. Exit: planned cases have run and no high bug is open.

1. Write entry as yes or no lines.
2. Call a missing login blocked, and keep fail for a broken product rule.
3. Write open bug ids in the exit note.
4. Keep each known gap on its own line.

**Edges:** If the short health check fails, hold execution.
:::

4. What is the difference between blocked and fail?

:::answer
**Answer:** Fail means the product missed the expected result. Blocked means you could not reach the check.

1. Write the actual result, and keep the color as a label on top of the words.
2. On blocked, write the environment or access reason.
3. On a fail, keep both the expected result and the actual result.
4. Count the two outcomes separately.

**Edges:** If the data was never created, the result is blocked, and the product rule stayed untested.
:::

5. What does a strong test case title look like?

:::answer
**Answer:** The title states behaviour, such as a new user seeing home after a valid demo password.

1. Leave private method names out of the title.
2. The user and the result should both be visible.
3. Keep data outside the title when it will change.
4. The title should still make sense when the case fails.

**Edges:** A title that says only test1 or verify login is weak.
:::

6. Which three things belong in a closure report?

:::answer
**Answer:** The build id with scope, the pass fail and blocked counts, and open bugs with known gaps.

1. Write the scope in one line.
2. Keep the three counts as separate numbers.
3. List the open bug ids.
4. Keep opinion apart from fact.

**Edges:** If you ran five cases, keep any stability comment inside that scope.
:::

## Assignment

Write a lesson order: add an item, check the price, pay, and see an order id. Put one line beside each of the six STLC phases. Write three yes or no entry lines and three exit lines. Build one case with a title, three steps, data, and an expected result. Add one known gap you chose to leave for this round. Leave out any private company figure.

## Q&A

:::qa
When should testing start?
---
Testing starts in analysis, while the requirement is being written. You note vague lines and risks on that same day. Waiting for code complete squeezes STLC into a tiny phase at the end.

Execution happens after a build, and execution is one phase. In an interview, say that you pull testable points first, then write entry, then write cases. That order catches a wrong requirement while the change is still cheap.
:::

:::qa
Why do teams write entry criteria?
---
Entry criteria say the round is allowed to start. They are yes or no points such as a build id, a working demo login, and ready data. Without them, people run cases in a broken setup and blame the product.

If login itself fails, the result is blocked. You send the setup line to the owner of access. The product team still receives only the fails that broke a rule. That split keeps retest clean.
:::

:::qa
What do exit criteria promise?
---
Exit promises that the planned checks in this scope are done and the open risks are written down. It is not a zero-bug promise. An open high bug can miss the exit, and other people own the release decision.

The report shows pass, fail, blocked, and known gaps. Keep opinion on a separate line. If the scope is five cases, keep any stability comment inside those five. The reader should see the scope.
:::

:::qa
What do you do during requirement analysis?
---
You break the requirement into testable statements. For each statement you ask what the input is and what result counts as a pass. You push vague words such as fast, user friendly, or properly toward something you can observe.

If one sentence hides two jobs, you split them. You write questions that need an answer from the author of the requirement. The output of analysis is a question list and testable points, and the code comes later.
:::

:::qa
What mistake does a fresher often make in week one?
---
They promise to test the whole product in one day, or they open a tool first. Scope should be one small story. The tool comes after the cases. A green run with no expected result is only a demo.

Another miss is calling blocked a fail. A setup problem is different from a product defect. Write the reason, write the build id, and leave known gaps visible. Those three habits are enough for week one.
:::

:::qa
What goes wrong when a round has no closure?
---
The next release forgets the previous round. People assume an area was covered because nobody wrote that it was skipped. Open bugs disappear into chat.

Closure is a one-page record: build, counts, bugs, and gaps. Retest scope comes from that page, and in an interview you can tell a round from start to end. Without the record you depend on memory, and memory is a weak release tool.
:::

