---
title: "The N plus one query problem"
slug: n-plus-one
section: spring
description: "Learn the N plus one problem by counting queries around order 12 and amount 100."
tags: [n-plus-one, join-fetch, lazy]
---

## Introduction

The N plus one query problem is a rule you should be able to say out loud in a backend interview. N plus one means the first query loads N parents, and then one extra query runs for the children of each parent. A picture that helps: the list of three parcels is asked once, and then each parcel bill is requested from the counter separately. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: The extra queries, Why it shows up, Fixes, and How you notice. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: three orders cost 4 queries, one list plus three children, until a join replaces them. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. The extra queries

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ke ek seekhne wale scene mein a system like Myntra could fetch a list and its children without one query per row. Yeh Myntra ka private number nahi hai, kyunki andar ka design humein pata nahi, aur N+1 queries sirf padhai ka example hai.
en: In a public learning example, a system like Myntra could fetch a list and its children without one query per row. This is not a private number and not an internal design from Myntra.
:::

:::steps
title: The extra queries
subtitle: Like Myntra showing four queries for three orders
nodes: List | Loop | Count
captions: 1 query | N queries | 1+N
pill: ok | focus
step: 1. List | Put order 12 and amount 100 on the node List. The formula one plus N is one query for the parent list and one child query per parent. | focus: 0
step: 2. Loop | Move to Loop and run the sample. For three orders the query count is 4, and the sample order 12 shows amount 100. | focus: 1
step: 3. Count | On the last node Count, check the boundary. Treat N as the page size. A bigger page increases the extra queries too. | focus: 2
:::

Learn the rule by executing it once. An extra query is the one that sneaks to the database from inside a loop. The execution is small on purpose: order 12, amount 100. Three orders cost 1 plus 3 queries, which is 4, and the sample order 12 has amount 100. After that execution, The extra queries is a thing you did, not a heading you memorised.

The failure mode is part of the feature. With one order the problem looks small. With one hundred orders the same pattern becomes one hundred extra queries. If you describe only the green case, a reviewer will ask what The extra queries does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 One plus N

:::steps
title: One plus N
subtitle: Like Myntra and One plus N
nodes: List | Loop | Count
captions: 1 query | N queries | 1+N
pill: ok | focus
step: 1. List | Put order 12 and amount 100 on the node List. The formula one plus N is one query for the parent list and one child query per parent. | focus: 0
step: 2. Loop | Move to Loop and run the sample. For three orders the query count is 4, and the sample order 12 shows amount 100. | focus: 1
step: 3. Count | On the last node Count, check the boundary. Treat N as the page size. A bigger page increases the extra queries too. | focus: 2
:::

One plus N means this in plain words. The formula one plus N is one query for the parent list and one child query per parent. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. For three orders the query count is 4, and the sample order 12 shows amount 100. If you cannot recompute that by hand, the definition is still foggy.

The boundary for One plus N is the case people skip. Treat N as the page size. A bigger page increases the extra queries too. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised. Keep the name One plus N tied to order 12 and amount 100 so the revision stays concrete.

This program shows One plus N with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java CountNPlusOne.java run
public class CountNPlusOne {
    public static void main(String[] args) {
        // concept-model counts 1 query for the list plus 1 query per order
        int orders = 3;
        int queries = 1 + orders;
        System.out.println("queries " + queries + " sample order 12 amount 100");
    }
}
```

**Expected output**

```output
queries 4 sample order 12 amount 100
```

### 1.2 Three orders, four queries

:::steps
title: Three orders, four queries
subtitle: Like Myntra and Three orders, four queries
nodes: 3 | 1 | 4
captions: parents | plus each | total
pill: ok | focus
step: 1. 3 | Put order 12 and amount 100 on the node 3. Write the small count on the whiteboard. Three parents, four round trips. | focus: 0
step: 2. 1 | Move to 1 and run the sample. Id 12 is among the orders and amount 100 is the sample, but the query count is still 4. | focus: 1
step: 3. 4 | On the last node 4, check the boundary. Testing only one order shows 2 queries and the bug looks small. Count with three. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. Id 12 is among the orders and amount 100 is the sample, but the query count is still 4. Call this part Three orders, four queries. Write the small count on the whiteboard. Three parents, four round trips. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. Testing only one order shows 2 queries and the bug looks small. Count with three. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Three orders, four queries unfinished if you skip that line.

## 2. Why it shows up

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ke ek seekhne wale scene mein a system like Myntra could fetch a list and its children without one query per row. Yeh Myntra ka private number nahi hai, kyunki andar ka design humein pata nahi, aur N+1 queries sirf padhai ka example hai.
en: In a public learning example, a system like Myntra could fetch a list and its children without one query per row. This is not a private number and not an internal design from Myntra.
:::

:::steps
title: Why it shows up
subtitle: Like Myntra showing the child of order 12 loading inside a loop
nodes: Parent | Touch | Load
captions: order loaded | items read | new query
pill: ok | focus
step: 1. Parent | Put order 12 and amount 100 on the node Parent. A lazy list starts as an empty proxy. Reading it fires a database call. | focus: 0
step: 2. Touch | Move to Touch and run the sample. Order 12 with amount 100 is already in the parent query, but its items arrive in a separate query. | focus: 1
step: 3. Load | On the last node Load, check the boundary. Touching a lazy list after the session is closed throws, and you do not even get the extra query. | focus: 2
:::

Hold the helper story to one order. A lazy association means the child loads the first time you touch it. Do the arithmetic or the status check out loud. A loop over three orders that reads each item makes one of three extra queries for order 12 with amount 100. That concrete line is the whole point of studying Why it shows up with amount 100.

Before you close the page, say the break without looking. A JSON serializer can touch a field and trigger a lazy load even without your own loop. Then say the success sample again: order 12, amount 100, under the name Why it shows up. If either sentence is missing, the revision is not done.

### 2.1 Lazy list

:::steps
title: Lazy list
subtitle: Like Myntra and Lazy list
nodes: Parent | Touch | Load
captions: order loaded | items read | new query
pill: ok | focus
step: 1. Parent | Put order 12 and amount 100 on the node Parent. A lazy list starts as an empty proxy. Reading it fires a database call. | focus: 0
step: 2. Touch | Move to Touch and run the sample. Order 12 with amount 100 is already in the parent query, but its items arrive in a separate query. | focus: 1
step: 3. Load | On the last node Load, check the boundary. Touching a lazy list after the session is closed throws, and you do not even get the extra query. | focus: 2
:::

Read this as a bug you want to prevent. A lazy list starts as an empty proxy. Reading it fires a database call. The safe walk uses order 12 and amount 100. Order 12 with amount 100 is already in the parent query, but its items arrive in a separate query. That is Lazy list with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. Touching a lazy list after the session is closed throws, and you do not even get the extra query. Keep amount 100 as the good input for Lazy list, then show the input that must not follow the same branch. That pair is the answer.

### 2.2 Each item hits the database

:::steps
title: Each item hits the database
subtitle: Like Myntra and Each item hits the database
nodes: Item | Call | Sum
captions: one child | one sql | adds up
pill: ok | focus
step: 1. Item | Put order 12 and amount 100 on the node Item. Each item gets its own call because the association did not ask for the data up front. | focus: 0
step: 2. Call | Move to Call and run the sample. One of three items belongs to order 12 with amount 100, and that item still costs one call. | focus: 1
step: 3. Sum | On the last node Sum, check the boundary. Adding a cache still leaves the first request as N plus 1. A cache helps the second request, not the first. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. One of three items belongs to order 12 with amount 100, and that item still costs one call. On the right write the name Each item hits the database. Each item gets its own call because the association did not ask for the data up front. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Adding a cache still leaves the first request as N plus 1. A cache helps the second request, not the first. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Each item hits the database.

## 3. Fixes

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ke ek seekhne wale scene mein a system like Myntra could fetch a list and its children without one query per row. Yeh Myntra ka private number nahi hai, kyunki andar ka design humein pata nahi, aur N+1 queries sirf padhai ka example hai.
en: In a public learning example, a system like Myntra could fetch a list and its children without one query per row. This is not a private number and not an internal design from Myntra.
:::

:::steps
title: Fixes
subtitle: Like Myntra showing three orders arriving in one join
nodes: Parent | Join | Child
captions: orders | one sql | items
pill: ok | focus
step: 1. Parent | Put order 12 and amount 100 on the node Parent. Join fetch brings child columns in the same query, so the later loop does not need a separate call. | focus: 0
step: 2. Join | Move to Join and run the sample. Three orders and sample 12 now arrive in one query, and amount 100 is in that same result. | focus: 1
step: 3. Child | On the last node Child, check the boundary. One join on a huge collection can create a very wide result. Sometimes two queries, parents then children by ids, are better. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. Three orders now cost 1 query, with sample id 12 included. Keep order 12 and amount 100 as the sample beside this case. Call this part Fixes. A join fetch loads parent and child in one SQL statement. An entity graph states the same intent. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. Paging together with a join can duplicate rows and lie about the page size. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Fixes unfinished if you skip that line.

### 3.1 Join fetch

:::steps
title: Join fetch
subtitle: Like Myntra and Join fetch
nodes: Parent | Join | Child
captions: orders | one sql | items
pill: ok | focus
step: 1. Parent | Put order 12 and amount 100 on the node Parent. Join fetch brings child columns in the same query, so the later loop does not need a separate call. | focus: 0
step: 2. Join | Move to Join and run the sample. Three orders and sample 12 now arrive in one query, and amount 100 is in that same result. | focus: 1
step: 3. Child | On the last node Child, check the boundary. One join on a huge collection can create a very wide result. Sometimes two queries, parents then children by ids, are better. | focus: 2
:::

A reviewer asks what Join fetch changes for a single request. Join fetch brings child columns in the same query, so the later loop does not need a separate call. You answer with the sample, not with a diagram full of arrows. Three orders and sample 12 now arrive in one query, and amount 100 is in that same result. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Join fetch. Then apply this break: One join on a huge collection can create a very wide result. Sometimes two queries, parents then children by ids, are better. Both checks belong in the spoken answer.

This program shows Join fetch with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java CountJoinFetch.java run
public class CountJoinFetch {
    public static void main(String[] args) {
        // concept-model of one join query for the same 3 orders
        int orders = 3;
        int queries = 1;
        System.out.println("queries " + queries + " orders " + orders + " sample 12");
    }
}
```

**Expected output**

```output
queries 1 orders 3 sample 12
```

### 3.2 One query

:::steps
title: One query
subtitle: Like Myntra and One query
nodes: Before | After | Same data
captions: 4 | 1 | 3 orders
pill: ok | focus
step: 1. Before | Put order 12 and amount 100 on the node Before. One query means one round trip. The data is the same. Only the repeated trips stopped. | focus: 0
step: 2. After | Move to After and run the sample. Queries 1, orders 3, sample 12. Amount 100 no longer waits on a separate call. | focus: 1
step: 3. Same data | On the last node Same data, check the boundary. One query is a lie if some lazy field is still touched afterwards. | focus: 2
:::

Learn the rule by executing it once. One query means one round trip. The data is the same. Only the repeated trips stopped. The execution is small on purpose: order 12, amount 100. Queries 1, orders 3, sample 12. Amount 100 no longer waits on a separate call. After that execution, One query is a thing you did, not a heading you memorised.

The failure mode is part of the feature. One query is a lie if some lazy field is still touched afterwards. If you describe only the green case, a reviewer will ask what One query does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

## 4. How you notice

:::company
name: Myntra
url: https://www.myntra.com/
hi: Myntra ke ek seekhne wale scene mein a system like Myntra could fetch a list and its children without one query per row. Yeh Myntra ka private number nahi hai, kyunki andar ka design humein pata nahi, aur N+1 queries sirf padhai ka example hai.
en: In a public learning example, a system like Myntra could fetch a list and its children without one query per row. This is not a private number and not an internal design from Myntra.
:::

:::steps
title: How you notice
subtitle: Like Myntra showing counting SQL for order 12
nodes: Show | Read | Count
captions: sql on | statements | tally
pill: ok | focus
step: 1. Show | Put order 12 and amount 100 on the node Show. An SQL log shows each statement. You count them. You do not only look at the time. | focus: 0
step: 2. Read | Move to Read and run the sample. Four statements on the page for order 12 and amount 100 mean one list query and then three child queries. | focus: 1
step: 3. Count | On the last node Count, check the boundary. With the log off, latency alone makes a slow query and N plus 1 look the same. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. If the log shows four SQL statements while loading the list that includes order 12 and amount 100, that is N plus 1. On the right write the name How you notice. The way to notice is an SQL log or a test assertion that captures the query count. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Noticing for the first time in production is expensive. Assert the count in a test. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain How you notice.

### 4.1 Log the SQL

:::steps
title: Log the SQL
subtitle: Like Myntra and Log the SQL
nodes: Show | Read | Count
captions: sql on | statements | tally
pill: ok | focus
step: 1. Show | Put order 12 and amount 100 on the node Show. An SQL log shows each statement. You count them. You do not only look at the time. | focus: 0
step: 2. Read | Move to Read and run the sample. Four statements on the page for order 12 and amount 100 mean one list query and then three child queries. | focus: 1
step: 3. Count | On the last node Count, check the boundary. With the log off, latency alone makes a slow query and N plus 1 look the same. | focus: 2
:::

Separate the word from the effect. The word is Log the SQL. The effect on the sample is next. An SQL log shows each statement. You count them. You do not only look at the time. Four statements on the page for order 12 and amount 100 mean one list query and then three child queries. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. With the log off, latency alone makes a slow query and N plus 1 look the same. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that Log the SQL must handle.

### 4.2 Count queries in a test

:::steps
title: Count queries in a test
subtitle: Like Myntra and Count queries in a test
nodes: Arrange | Act | Assert
captions: 3 orders | load | expect 1
pill: ok | focus
step: 1. Arrange | Put order 12 and amount 100 on the node Arrange. The test creates three orders, loads the list, and expects the query count to be 1. | focus: 0
step: 2. Act | Move to Act and run the sample. Sample order 12 with amount 100 is one of the three, so the assertion is not running on an empty list. | focus: 1
step: 3. Assert | On the last node Assert, check the boundary. A test with one order hides N plus 1 down at 2 queries, and the assertion stays weak. | focus: 2
:::

Hold the helper story to one order. The test creates three orders, loads the list, and expects the query count to be 1. Do the arithmetic or the status check out loud. Sample order 12 with amount 100 is one of the three, so the assertion is not running on an empty list. That concrete line is the whole point of studying Count queries in a test with amount 100.

Before you close the page, say the break without looking. A test with one order hides N plus 1 down at 2 queries, and the assertion stays weak. Then say the success sample again: order 12, amount 100, under the name Count queries in a test. If either sentence is missing, the revision is not done.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The formula one plus N is one query for the parent list. | The formula one plus N is one query for the parent list and one child query per parent.
line: Write the small count on the whiteboard Three parents, four round trips. | Write the small count on the whiteboard. Three parents, four round trips.
line: A lazy list starts as an empty proxy Reading it fires a. | A lazy list starts as an empty proxy. Reading it fires a database call.
line: Each item gets its own call because the association did not ask. | Each item gets its own call because the association did not ask for the data up front.
line: Join fetch brings child columns in the same query, so the later. | Join fetch brings child columns in the same query, so the later loop does not need a separate call.
line: One query means one round trip The data is the same Only. | One query means one round trip. The data is the same. Only the repeated trips stopped.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The extra queries.** One plus N means this in plain words. The formula one plus N is one query for the parent list and one child query per parent. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. For three orders the query count is 4, and the sample order 12 shows amount 100. If you cannot recompute that by hand, the definition is still foggy.
- **2. Why it shows up.** Read this as a bug you want to prevent. A lazy list starts as an empty proxy. Reading it fires a database call. The safe walk uses order 12 and amount 100. Order 12 with amount 100 is already in the parent query, but its items arrive in a separate query. That is Lazy list with the numbers still visible, not a definition floating alone.
- **3. Fixes.** A reviewer asks what Join fetch changes for a single request. Join fetch brings child columns in the same query, so the later loop does not need a separate call. You answer with the sample, not with a diagram full of arrows. Three orders and sample 12 now arrive in one query, and amount 100 is in that same result. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. How you notice.** Separate the word from the effect. The word is Log the SQL. The effect on the sample is next. An SQL log shows each statement. You count them. You do not only look at the time. Four statements on the page for order 12 and amount 100 mean one list query and then three child queries. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain One plus N using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: The formula one plus N is one query for the parent list and one child query per parent. Sample: For three orders the query count is 4, and the sample order 12 shows amount 100.

1. Write the inputs: order id 12 and amount 100. The node List holds that sample.
2. Apply the rule: The formula one plus N is one query for the parent list and one child query per parent.
3. Compute the sample result: For three orders the query count is 4, and the sample order 12 shows amount 100.
4. After that, write the boundary: Treat N as the page size. A bigger page increases the extra queries too.

**Edges:** Boundary: Treat N as the page size. A bigger page increases the extra queries too. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run Three orders, four queries. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: Write the small count on the whiteboard. Three parents, four round trips. Sample: Id 12 is among the orders and amount 100 is the sample, but the query count is still 4.

1. Write the inputs: order id 12 and amount 100. The node 3 holds that sample.
2. Apply the rule: Write the small count on the whiteboard. Three parents, four round trips.
3. Compute the sample result: Id 12 is among the orders and amount 100 is the sample, but the query count is still 4.
4. After that, write the boundary: Testing only one order shows 2 queries and the bug looks small. Count with three.

**Edges:** Boundary: Testing only one order shows 2 queries and the bug looks small. Count with three. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does Lazy list change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: A lazy list starts as an empty proxy. Reading it fires a database call. Sample: Order 12 with amount 100 is already in the parent query, but its items arrive in a separate query.

1. Write the inputs: order id 12 and amount 100. The node Parent holds that sample.
2. Apply the rule: A lazy list starts as an empty proxy. Reading it fires a database call.
3. Compute the sample result: Order 12 with amount 100 is already in the parent query, but its items arrive in a separate query.
4. After that, write the boundary: Touching a lazy list after the session is closed throws, and you do not even get the extra query.

**Edges:** Boundary: Touching a lazy list after the session is closed throws, and you do not even get the extra query. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk Each item hits the database by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: Each item gets its own call because the association did not ask for the data up front. Sample: One of three items belongs to order 12 with amount 100, and that item still costs one call.

1. Write the inputs: order id 12 and amount 100. The node Item holds that sample.
2. Apply the rule: Each item gets its own call because the association did not ask for the data up front.
3. Compute the sample result: One of three items belongs to order 12 with amount 100, and that item still costs one call.
4. After that, write the boundary: Adding a cache still leaves the first request as N plus 1. A cache helps the second request, not the first.

**Edges:** Boundary: Adding a cache still leaves the first request as N plus 1. A cache helps the second request, not the first. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of Join fetch, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: Join fetch brings child columns in the same query, so the later loop does not need a separate call. Sample: Three orders and sample 12 now arrive in one query, and amount 100 is in that same result.

1. Write the inputs: order id 12 and amount 100. The node Parent holds that sample.
2. Apply the rule: Join fetch brings child columns in the same query, so the later loop does not need a separate call.
3. Compute the sample result: Three orders and sample 12 now arrive in one query, and amount 100 is in that same result.
4. After that, write the boundary: One join on a huge collection can create a very wide result. Sometimes two queries, parents then children by ids, are better.

**Edges:** Boundary: One join on a huge collection can create a very wide result. Sometimes two queries, parents then children by ids, are better. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach One query to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: One query means one round trip. The data is the same. Only the repeated trips stopped. Sample: Queries 1, orders 3, sample 12. Amount 100 no longer waits on a separate call.

1. Write the inputs: order id 12 and amount 100. The node Before holds that sample.
2. Apply the rule: One query means one round trip. The data is the same. Only the repeated trips stopped.
3. Compute the sample result: Queries 1, orders 3, sample 12. Amount 100 no longer waits on a separate call.
4. After that, write the boundary: One query is a lie if some lazy field is still touched afterwards.

**Edges:** Boundary: One query is a lie if some lazy field is still touched afterwards. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on The N plus one query problem. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Myntra.

## Q&A

:::qa
What is Lazy list, in one definition a fresher can repeat?
---
A lazy list starts as an empty proxy. Reading it fires a database call. The sample for this answer is order 12 with amount 100. Order 12 with amount 100 is already in the parent query, but its items arrive in a separate query. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Touching a lazy list after the session is closed throws, and you do not even get the extra query. Do not invent a private number or an internal design for Myntra, because you do not have that data. You may say that a system like Myntra could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run Each item hits the database on order 12 with amount 100?
---
Each item gets its own call because the association did not ask for the data up front. The sample for this answer is order 12 with amount 100. One of three items belongs to order 12 with amount 100, and that item still costs one call. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Adding a cache still leaves the first request as N plus 1. A cache helps the second request, not the first. Do not invent a private number or an internal design for Myntra, because you do not have that data. You may say that a system like Myntra could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of Join fetch?
---
Join fetch brings child columns in the same query, so the later loop does not need a separate call. The sample for this answer is order 12 with amount 100. Three orders and sample 12 now arrive in one query, and amount 100 is in that same result. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. One join on a huge collection can create a very wide result. Sometimes two queries, parents then children by ids, are better. Do not invent a private number or an internal design for Myntra, because you do not have that data. You may say that a system like Myntra could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for One query?
---
One query means one round trip. The data is the same. Only the repeated trips stopped. The sample for this answer is order 12 with amount 100. Queries 1, orders 3, sample 12. Amount 100 no longer waits on a separate call. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. One query is a lie if some lazy field is still touched afterwards. Do not invent a private number or an internal design for Myntra, because you do not have that data. You may say that a system like Myntra could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining One plus N?
---
The formula one plus N is one query for the parent list and one child query per parent. The sample for this answer is order 12 with amount 100. For three orders the query count is 4, and the sample order 12 shows amount 100. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Treat N as the page size. A bigger page increases the extra queries too. Do not invent a private number or an internal design for Myntra, because you do not have that data. You may say that a system like Myntra could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for Three orders, four queries, and why those numbers?
---
Write the small count on the whiteboard. Three parents, four round trips. The sample for this answer is order 12 with amount 100. Id 12 is among the orders and amount 100 is the sample, but the query count is still 4. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Testing only one order shows 2 queries and the bug looks small. Count with three. Do not invent a private number or an internal design for Myntra, because you do not have that data. You may say that a system like Myntra could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

