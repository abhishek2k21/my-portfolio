---
title: "Test Plan"
slug: test-plan
section: testing-basics
code: none
description: "A test plan keeps scope, risks, environment, schedule, and entry and exit on one page."
tags: [test-plan, scope, risk]
---

## Introduction

A test plan is the page that says what this round will test, what it will leave out, which risks matter, which build will run, and when you will stop. It is not a novel. A fresher often writes ten pages and still cannot say the scope in one line. The lesson story is an order screen with buy, quantity, and a price check. This is not a private trading plan from Zerodha. It is a classroom broker flow. You will not invent a real balance, a real order id, or a live market number. The job of the plan is that the team gives the same answer to the same question.

The plan is the output of the planning phase in STLC. Analysis produces testable points. The plan chooses which of those points belong to this sprint. The rest are known gaps, not hidden zeros. Entry and exit are written here so nobody invents a new rule on execution day. The bugs you met in the life cycle also need an owner in the plan. Without an owner, a risk stays a feeling. In this chapter you will write one page. Tools come later. Today's plan should still be right on paper.

## 1. Scope

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Scope
subtitle: Like Zerodha showing what is in this round
nodes: Buy | Qty | Price | Id
captions: in | in | in | see
pill: ok | focus
step: 1. Buy | The buy button is in this round. | focus: 0
step: 2. Qty | Quantity 1 to 10 is the lesson range. | focus: 1
step: 3. Price | The price should match the sheet. | focus: 2
step: 4. Id | Seeing an order id is in scope. | focus: 3
:::

### 1.1 What is in

:::steps
title: What is in
subtitle: Like Zerodha and What is in
nodes: Buy | Qty | Price | Id
captions: in | in | in | see
pill: ok | focus
step: 1. Buy | The buy button is in this round. | focus: 0
step: 2. Qty | Quantity 1 to 10 is the lesson range. | focus: 1
step: 3. Price | The price should match the sheet. | focus: 2
step: 4. Id | Seeing an order id is in scope. | focus: 3
:::

Write in-scope as verbs, not as a vague feature name. The lesson in-scope is: place a buy for quantity 1 to 10, see the lesson price before confirm, and read an order id after confirm. Three sentences. Anyone can turn them into cases. The quantity boundary comes from here: 0 excluded and 1 included, 10 included and 11 excluded, a classroom range. The expected price comes from the sheet, not from a live tick. The expected order id is that it is not empty and does not repeat inside this lesson session. You leave market depth and options out of this round.

Saying the scope in one line is an interview question. 'I will test buy quantity, the price check, and the order id on the lesson build.' A longer first answer is weaker. A brokerage app like Zerodha can hold many products. You claim no list of them. You stop at one classroom order. If someone asks where the rest went, you read the out-of-scope line. Scope is clear only when both the inside and the outside are written. If you write only the inside, people assume the rest is covered too.

### 1.2 What is out

:::steps
title: What is out
subtitle: Like Zerodha and What is out
nodes: Depth | Options | Mobile | Live
captions: later | later | later | never here
pill: ok | focus
step: 1. Depth | Market depth is outside this round. | focus: 0
step: 2. Options | Options are outside this round. | focus: 1
step: 3. Mobile | The mobile build is a separate round. | focus: 2
step: 4. Live | Live market numbers are not in this plan. | focus: 3
:::

Do not hide out of scope out of embarrassment. It can be the most useful part of the plan. The lesson out-of-scope is market depth, options, the mobile app, and live prices. You write why: the sprint is short, and live prices are not deterministic. Deterministic means the expected result is the same tomorrow. A live tick changes every second, so it cannot be the expected result of a classroom case. You use a sheet price. This is not a Zerodha strategy. It is your lesson boundary so a pass or a fail stays stable.

Join out of scope to the known gaps. The same lines appear in the closure report. If the plan says options are out and the report shows options as covered, the plan has gone false. Match the two documents. A fresher writes phase 2 with no owner. Phase 2 means something when a name and a next round exist. Otherwise write deferred, owner missing. The deferred columns from the decision table sit here. The plan remembers the columns you did not run in this sprint.

## 2. Risk and environment

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Risk and environment
subtitle: Like Zerodha showing what can break and where
nodes: Name | Why | Check | Owner
captions: line | harm | case | who
pill: ok | focus
step: 1. Name | A risk is one concrete line. | focus: 0
step: 2. Why | The harm fits in one sentence. | focus: 1
step: 3. Check | Each risk has one case. | focus: 2
step: 4. Owner | Without an owner, a risk is a feeling. | focus: 3
:::

### 2.1 A named risk

:::steps
title: A named risk
subtitle: Like Zerodha and A named risk
nodes: Name | Why | Check | Owner
captions: line | harm | case | who
pill: ok | focus
step: 1. Name | A risk is one concrete line. | focus: 0
step: 2. Why | The harm fits in one sentence. | focus: 1
step: 3. Check | Each risk has one case. | focus: 2
step: 4. Owner | Without an owner, a risk is a feeling. | focus: 3
:::

Do not write trading is risky. Write: a duplicate click can place two lesson orders. Harm: the user sees the quantity twice. Check: a double submit on confirm expects one order id. Owner: the person who owns the confirm action. Those four lines are one risk card. A second risk: quantity 0 is accepted. Check: boundary 0 is excluded. A third: the price on the screen disagrees with the sheet. Check: a system-level compare. Three risks are enough for this page. Do not attach them to a real Zerodha incident. You are writing classroom harm so the case has a reason.

Think of at least one risk for every in-scope sentence. If no risk appears, either the sentence is very safe or you have not understood it. A safe sentence still wants one line: low risk, still one happy path. Do not delete low risk from the plan. Give it fewer cases. Give high risk the boundary and the negative cases. Priority comes from this. You do not test everything at the same depth. The plan is the document that decides depth before execution, not during the panic of the day. Your day then runs from the page.

### 2.2 Where it will run

:::steps
title: Where it will run
subtitle: Like Zerodha and Where it will run
nodes: Build | Data | Account | Stub
captions: id | sheet | demo | lesson
pill: ok | focus
step: 1. Build | The build id is written in the plan. | focus: 0
step: 2. Data | The sheet price and the quantity range are written. | focus: 1
step: 3. Account | The demo user name, not the password. | focus: 2
step: 4. Stub | A lesson sheet stands in for a live market. | focus: 3
:::

The environment section says three things: which build, which data, and which account. Lesson build id lesson-42. Data: sheet price 100, quantity 1 to 10. Account: demo-buyer, with the password in the team note and not in the plan. Stub: the price screen reads the sheet, not a live socket. You may write a URL if it is a public lesson host. Do not make a production URL the default in the test plan. Placing a live order by mistake is not the goal of this course. A real Zerodha terminal is not the target here. Your target is an environment clear enough that another person opens the same place.

If the environment is not ready, entry fails. Write in the plan who will build the stub and by when. Without an owner, the words env TBD are a risk you are hiding. Make it a risk card: lesson sheet missing, harm: the price check is blocked, owner: the person who owns test data. Then it is allowed to keep execution blocked. This is the entry criteria from the first chapter in one place. The plan writes it once so you do not send a new email every morning. A fresher should be able to show this page in standup.

## 3. Schedule and exit

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: Schedule and exit
subtitle: Like Zerodha showing when to start and when to stop
nodes: Day | Order | Smoke | Stop
captions: one | cheap | door | exit
pill: ok | focus
step: 1. Day | One sprint can be one round. | focus: 0
step: 2. Order | Boundary first, then the happy path. | focus: 1
step: 3. Smoke | A small smoke on every build. | focus: 2
step: 4. Stop | Exit is the rule at the end of the day. | focus: 3
:::

### 3.1 Time

:::steps
title: Time
subtitle: Like Zerodha and Time
nodes: Day | Order | Smoke | Stop
captions: one | cheap | door | exit
pill: ok | focus
step: 1. Day | One sprint can be one round. | focus: 0
step: 2. Order | Boundary first, then the happy path. | focus: 1
step: 3. Smoke | A small smoke on every build. | focus: 2
step: 4. Stop | Exit is the rule at the end of the day. | focus: 3
:::

Do not turn the schedule into a fantasy of hours. The lesson schedule is: day one analysis questions, day two cases for quantity and price, day three a run on lesson-42, day four retest and closure. This is not a Zerodha team calendar. It is your practice calendar. Write the order of work in the plan: boundary before the middle, smoke before deep cases, retest before Closed. If a day slips, you cut scope. You do not skip cases quietly. The cut piece moves to the out-of-scope line, with an owner. The point of a schedule is that a slip is visible.

Join the exit to the schedule. The lesson exit is: the planned cases for the three in-scope sentences have run, the quantity 0 bug is not left open, and the out-of-scope lines are in the report. An open high bug misses the exit. The plan does not make the release decision. The people the plan already named make it. Write who can accept the exit. If the name is missing, the exit is thin. A company like Zerodha will have such a role. In the classroom you can name a classmate as the owner. You practice the role without borrowing a real person's private title.

### 3.2 One page

:::steps
title: One page
subtitle: Like Zerodha and One page
nodes: Head | In | Risk | Exit
captions: build | verbs | cards | stop
pill: ok | focus
step: 1. Head | Build id and owner sit at the top. | focus: 0
step: 2. In | In scope is three verbs. | focus: 1
step: 3. Risk | There are three risk cards. | focus: 2
step: 4. Exit | Exit is three lines. | focus: 3
:::

Remember a one-page layout. At the top: title, build, environment, author. Then in scope and out of scope. Then three risk cards. Then yes or no entry lines. Then three exit lines. Then four schedule days. Write more only when a risk needs an explanation. Keep the default short. A long plan goes unread and unupdated. An old plan lies on a new build. Change the build id on every build, and change the rest when the scope changes. Write a version, plan-1, plan-2. Do not copy an internal template from Zerodha. This layout is yours.

Do not merge the plan with the case document. The plan is scope. Cases are steps. The link is the check on the risk card. You can write 'see case QTY-0' in the plan. Do not paste the whole case into the plan, or the page splits. If an interviewer asks the difference between a plan and a strategy, one line is enough: the plan is for this round, and the strategy is the way you choose cases, such as boundary and equivalence. Strategy lasts across rounds. The plan stays on one build. Do not mix the two words.

## 4. The fresher's page

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: The fresher's page
subtitle: Like Zerodha showing show this in standup
nodes: Scope | Risk | Block | Next
captions: verbs | one | if | tomorrow
pill: ok | focus
step: 1. Scope | Say the three verbs. | focus: 0
step: 2. Risk | Say the top risk. | focus: 1
step: 3. Block | If entry fails, say blocked. | focus: 2
step: 4. Next | Say one job for tomorrow. | focus: 3
:::

### 4.1 The line you say

:::steps
title: The line you say
subtitle: Like Zerodha and The line you say
nodes: Scope | Risk | Block | Next
captions: verbs | one | if | tomorrow
pill: ok | focus
step: 1. Scope | Say the three verbs. | focus: 0
step: 2. Risk | Say the top risk. | focus: 1
step: 3. Block | If entry fails, say blocked. | focus: 2
step: 4. Next | Say one job for tomorrow. | focus: 3
:::

The standup line comes from the plan, not from memory. 'Today I run quantity boundaries on lesson-42. The top risk is a double submit. Entry is open because the sheet is ready. Tomorrow I retest.' Four sentences. If the sheet is missing, say entry is blocked and name the owner. You do not say that testing is happening. You say which verb, which build, and which risk. A team like Zerodha may listen to a longer update. Your practice stays short so you can put the plan in your mouth. Without the page, the line does not hold.

If scope changes in the middle of the round, write plan-2. Do not erase the old plan. The diff should show: options are now in scope, so the exit changed too. Adding cases quietly breaks the plan. You change the version and you say that in standup. The audit helps later when someone asks why options were left out. Plan-1 is the answer. A fresher does not need git for this exercise. Two files, plan-1 and plan-2, are enough. Later those same files can live in a repo.

### 4.2 Review questions

:::steps
title: Review questions
subtitle: Like Zerodha and Review questions
nodes: Verb | Out | Owner | Exit
captions: in | gap | name | stop
pill: ok | focus
step: 1. Verb | Are the in-scope lines verbs? | focus: 0
step: 2. Out | Is the outside written? | focus: 1
step: 3. Owner | Does every risk have a name? | focus: 2
step: 4. Exit | Is there a rule for stopping? | focus: 3
:::

Review your plan with four questions. Are there verbs or a pile of nouns? Is the outside written or only the inside? Does every risk have an owner? Is the meaning of a missed exit written? Do not start execution without four yes answers. This can become part of entry: plan-1 reviewed. Without the review you will run deep cases in the wrong place. Here, ask a classmate to read the page. If they cannot say one risk, the name is weak. If they can, the plan is doing its job.

The next chapter is manual testing, where you split the plan's verbs into scripted cases and an exploratory session. The plan first makes sure the session's time box is spent on a risk. Without a plan, exploratory wanders. Without exploratory, the plan can stay paper. You want both. Today you write the page. Tomorrow you start a session from that page. Leave the live market alone. Sheet price 100 and quantity 1 to 10 are the whole world of this lesson.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The plan says what is in this round and what is out. | The plan says what is in and what is out.
line: I will name the risk in one concrete line. | Name the risk in one straight line.
line: Live prices stay out of this lesson because they change. | Live prices stay out because they change.
line: The password stays in the team note, not in the plan. | The password stays out of the plan.
line: If the day slips, I cut scope and I write plan-2. | If the day slips, cut scope and write plan-2.
line: Exit names the person who can accept this round. | Exit names who can accept the round.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Scope.** Write in-scope as verbs, not as a vague feature name. The lesson in-scope is: place a buy for quantity 1 to 10, see the lesson price before confirm, and read an order id after confirm. Three sentences. Anyone can turn them into cases. The quantity boundary comes from here: 0 excluded and 1 included, 10 included and 11 excluded, a classroom range. The expected price comes from the sheet, not from a live tick. The expected order id is that it is not empty and does not repeat inside this lesson session. You leave market depth and options out of this round.
- **2. Risk and environment.** Do not write trading is risky. Write: a duplicate click can place two lesson orders. Harm: the user sees the quantity twice. Check: a double submit on confirm expects one order id. Owner: the person who owns the confirm action. Those four lines are one risk card. A second risk: quantity 0 is accepted. Check: boundary 0 is excluded. A third: the price on the screen disagrees with the sheet. Check: a system-level compare. Three risks are enough for this page. Do not attach them to a real Zerodha incident. You are writing classroom harm so the case has a reason.
- **3. Schedule and exit.** Do not turn the schedule into a fantasy of hours. The lesson schedule is: day one analysis questions, day two cases for quantity and price, day three a run on lesson-42, day four retest and closure. This is not a Zerodha team calendar. It is your practice calendar. Write the order of work in the plan: boundary before the middle, smoke before deep cases, retest before Closed. If a day slips, you cut scope. You do not skip cases quietly. The cut piece moves to the out-of-scope line, with an owner. The point of a schedule is that a slip is visible.
- **4. The fresher's page.** The standup line comes from the plan, not from memory. 'Today I run quantity boundaries on lesson-42. The top risk is a double submit. Entry is open because the sheet is ready. Tomorrow I retest.' Four sentences. If the sheet is missing, say entry is blocked and name the owner. You do not say that testing is happening. You say which verb, which build, and which risk. A team like Zerodha may listen to a longer update. Your practice stays short so you can put the plan in your mouth. Without the page, the line does not hold.

## Practice Questions

1. Which parts belong in a test plan?

:::answer
**Answer:** In scope, out of scope, risks with owners, environment, entry, exit, and a short schedule.

1. Write in scope as verbs.
2. Do not hide out of scope.
3. Leave the password out of the plan.
4. Keep the exit in three lines.

**Edges:** A ten-page plan is useful only when the first page already holds this.
:::

2. How do you write a risk in one line?

:::answer
**Answer:** A concrete harm, such as a duplicate click placing two lesson orders. Then the check and the owner.

1. Trading is risky is too vague.
2. Each risk has one case.
3. Do not delete low risk. Give it fewer cases.
4. Without an owner it stays a feeling.

**Edges:** Write classroom harm, and claim no real incident.
:::

3. Why is a live price not the expected result of a lesson case?

:::answer
**Answer:** A live tick keeps changing, so the expected result does not hold tomorrow. A sheet price is deterministic.

1. Deterministic means the same result tomorrow.
2. Sheet 100 is a classroom number.
3. Do not make a production URL the default.
4. Write live prices in out of scope.

**Edges:** This is not a claim about a brokerage strategy.
:::

4. What is the difference between a plan and a strategy?

:::answer
**Answer:** The plan is for this round and this build. The strategy is the way you choose cases, such as boundary and equivalence, and it lasts across rounds.

1. The plan has a build id.
2. The strategy has the name of the technique.
3. Do not mix the two words.
4. Do not paste full cases into the plan.

**Edges:** A link such as see case QTY-0 is enough.
:::

5. What do you do when scope changes in the middle of the round?

:::answer
**Answer:** Write plan-2 and do not erase plan-1. The diff should show the new in-scope line and the new exit.

1. Do not add cases quietly.
2. Say the version in standup.
3. Two files are enough.
4. The old plan answers why something was out.

**Edges:** Git is not required for this exercise.
:::

6. When is the exit missed?

:::answer
**Answer:** When the planned cases have not run, or a high bug stays open, such as quantity 0 being accepted.

1. Out of scope should appear in the report.
2. Named people make the release decision.
3. If the name is missing, the exit is thin.
4. The plan is not the release button.

**Edges:** The classroom owner can be a classmate.
:::

## Assignment

Write a one-page lesson plan for buy quantity, the price check, and the order id. Three in-scope verbs, at least three out-of-scope lines, and three risk cards with harm, check, and owner. In the environment put build lesson-42, sheet price 100, and the demo user name, with no password. Write three yes or no entry lines and three exit lines. Under plan-1, add one line on why live prices are outside this round. Do not add a private company number.

## Q&A

:::qa
Which part of a test plan is the most useful?
---
Often the out-of-scope section, because it stops an assumption. People read the inside list and treat the rest as covered. The outside lines break that assumption.

In scope should be verbs. Risks should have owners. Exit should have a name. Keep the page short so it gets updated. A long plan lies about an old build.
:::

:::qa
Why do you leave the password out of the environment section?
---
Many people read the plan and it may live in a repo. The password stays in the team's secret note. The plan holds only the demo user name.

A production URL should not be the default. The lesson sheet stands in for a live socket. Placing a live order by mistake is not the goal of this course.
:::

:::qa
Which four lines sit on a risk card?
---
A concrete risk name, the harm, the name of the check, and the owner. A duplicate click places two orders, one order id is expected, and the owner is the confirm action. That is enough.

A vague line such as trading is risky is not a card. Do not delete low risk. Give it fewer cases. Give high risk the boundary.
:::

:::qa
What do you cut when the schedule slips?
---
You cut scope, not cases in secret. The cut piece moves to out of scope, with an owner, in plan-2. Plan-1 stays so the diff is visible.

Keep boundary before the happy path. Keep smoke before deep cases. Keep retest before Closed. Hiding a slip is not the job of the plan.
:::

:::qa
Why are the plan and the test cases not one document?
---
The plan is scope and exit. Cases are steps. Stapling them together splits the page and stops updates. A link is enough: see case QTY-0.

Strategy is a third word. It is the technique, such as equivalence, and it lasts across builds. The plan stays on one build.
:::

:::qa
How does entry connect to the plan?
---
The plan holds yes or no lines: build id, sheet ready, demo user known. One no means execution is blocked. Turn env TBD into a risk card. Do not hide it.

That is STLC entry written in one place. You do not need a new email every morning. Read those lines in standup.
:::

