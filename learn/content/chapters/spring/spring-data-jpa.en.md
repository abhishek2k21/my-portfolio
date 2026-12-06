---
title: "Spring Data JPA"
slug: spring-data-jpa
section: spring
description: "Learn Spring Data JPA by tracing order 12 and amount 100 through a repository find and save."
tags: [jpa, repository, entity]
---

## Introduction

Spring Data JPA is a rule you should be able to say out loud in a backend interview. JPA means the map between a Java object and a database row. A Spring Data repository is the interface whose method names build queries. A picture that helps: a slip with id 12 is pulled from a file, and amount 100 is written on that same slip. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: Entity and repository, Find and save, Derived queries, and Paging. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: ignoring an empty Optional as if it were a row makes missing order 12 look like success. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. Entity and repository

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ke ek seekhne wale scene mein a system like Zerodha could load and save an order row through a repository. Yeh Zerodha ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Data JPA sirf padhai ka example hai.
en: In a public learning example, a system like Zerodha could load and save an order row through a repository. This is not a private number and not an internal design from Zerodha.
:::

:::steps
title: Entity and repository
subtitle: Like Zerodha showing the row for order 12 becoming an object
nodes: Table | Class | Field
captions: orders | Order | amount
pill: ok | focus
step: 1. Table | Put order 12 and amount 100 on the node Table. An entity means a class whose object is one row. A field matches a column. | focus: 0
step: 2. Class | Move to Class and run the sample. The row for order 12 fills the entity field amount with 100. | focus: 1
step: 3. Field | On the last node Field, check the boundary. If the field name differs from the column and there is no annotation, you get the wrong column or an error. | focus: 2
:::

Learn the rule by executing it once. An entity class maps a table. A repository interface holds methods for find and save. The execution is small on purpose: order 12, amount 100. The entity for order 12 has both id 12 and amount 100 as fields. After that execution, Entity and repository is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Sending the entity all the way to the controller makes the table shape the API, which is painful to change later. If you describe only the green case, a reviewer will ask what Entity and repository does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 Entity maps a row

:::steps
title: Entity maps a row
subtitle: Like Zerodha and Entity maps a row
nodes: Table | Class | Field
captions: orders | Order | amount
pill: ok | focus
step: 1. Table | Put order 12 and amount 100 on the node Table. An entity means a class whose object is one row. A field matches a column. | focus: 0
step: 2. Class | Move to Class and run the sample. The row for order 12 fills the entity field amount with 100. | focus: 1
step: 3. Field | On the last node Field, check the boundary. If the field name differs from the column and there is no annotation, you get the wrong column or an error. | focus: 2
:::

Entity maps a row means this in plain words. An entity means a class whose object is one row. A field matches a column. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. The row for order 12 fills the entity field amount with 100. If you cannot recompute that by hand, the definition is still foggy.

The boundary for Entity maps a row is the case people skip. If the field name differs from the column and there is no annotation, you get the wrong column or an error. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised.

### 1.2 Repository method names

:::steps
title: Repository method names
subtitle: Like Zerodha and Repository method names
nodes: Name | Query | Result
captions: findById | select | one row
pill: ok | focus
step: 1. Name | Put order 12 and amount 100 on the node Name. The method name states the intent of the query. findById asks for one row by id. | focus: 0
step: 2. Query | Move to Query and run the sample. findById of 12 returns amount 100 for order 12 when the row exists. | focus: 1
step: 3. Result | On the last node Result, check the boundary. A wrong name, such as findByAmount versus findByTotal, should fail the query at startup. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. findById of 12 returns amount 100 for order 12 when the row exists. Call this part Repository method names. The method name states the intent of the query. findById asks for one row by id. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. A wrong name, such as findByAmount versus findByTotal, should fail the query at startup. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Repository method names unfinished if you skip that line.

## 2. Find and save

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ke ek seekhne wale scene mein a system like Zerodha could load and save an order row through a repository. Yeh Zerodha ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Data JPA sirf padhai ka example hai.
en: In a public learning example, a system like Zerodha could load and save an order row through a repository. This is not a private number and not an internal design from Zerodha.
:::

:::steps
title: Find and save
subtitle: Like Zerodha showing finding and saving order 12
nodes: Ids | Scan | Hit
captions: 3 12 40 | match 12 | 100
pill: ok | focus
step: 1. Ids | Put order 12 and amount 100 on the node Ids. Find by id looks for one row. A list scan shows the same idea: stop where the id is 12. | focus: 0
step: 2. Scan | Move to Scan and run the sample. In ids 3, 12, 40 and amounts 20, 100, 15, order 12 has amount 100. | focus: 1
step: 3. Hit | On the last node Hit, check the boundary. When the id is missing, the result should be empty or a clear miss, not the amount of the first row. | focus: 2
:::

Hold the helper story to one order. Find reads, and save writes. When a new entity has id 0, save can assign a new id. Do the arithmetic or the status check out loud. Among ids 3, 12, and 40, id 12 has amount 100. That concrete line is the whole point of studying Find and save with amount 100.

Before you close the page, say the break without looking. Calling save when you only needed find causes a useless write and changes the updated time. Then say the success sample again: order 12, amount 100, under the name Find and save. If either sentence is missing, the revision is not done.

### 2.1 Find by id

:::steps
title: Find by id
subtitle: Like Zerodha and Find by id
nodes: Ids | Scan | Hit
captions: 3 12 40 | match 12 | 100
pill: ok | focus
step: 1. Ids | Put order 12 and amount 100 on the node Ids. Find by id looks for one row. A list scan shows the same idea: stop where the id is 12. | focus: 0
step: 2. Scan | Move to Scan and run the sample. In ids 3, 12, 40 and amounts 20, 100, 15, order 12 has amount 100. | focus: 1
step: 3. Hit | On the last node Hit, check the boundary. When the id is missing, the result should be empty or a clear miss, not the amount of the first row. | focus: 2
:::

Read this as a bug you want to prevent. Find by id looks for one row. A list scan shows the same idea: stop where the id is 12. The safe walk uses order 12 and amount 100. In ids 3, 12, 40 and amounts 20, 100, 15, order 12 has amount 100. That is Find by id with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. When the id is missing, the result should be empty or a clear miss, not the amount of the first row. Keep amount 100 as the good input for Find by id, then show the input that must not follow the same branch. That pair is the answer.

This program shows Find by id with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java RepoFindOrder.java run
public class RepoFindOrder {
    public static void main(String[] args) {
        // concept-model of a repository scan that finds amount 100 for id 12
        int[] ids = {3, 12, 40};
        int[] amounts = {20, 100, 15};
        int found = -1;
        for (int i = 0; i < ids.length; i++) {
            if (ids[i] == 12) found = amounts[i];
        }
        System.out.println("order 12 amount " + found);
    }
}
```

**Expected output**

```output
order 12 amount 100
```

### 2.2 Save assigns an id

:::steps
title: Save assigns an id
subtitle: Like Zerodha and Save assigns an id
nodes: Zero | Save | Id
captions: new row | insert | 12
pill: ok | focus
step: 1. Zero | Put order 12 and amount 100 on the node Zero. An id of 0 on a new row means the database has not assigned an id yet. After save, the id is set. | focus: 0
step: 2. Save | Move to Save and run the sample. Saving id 0 and amount 100 assigns id 12 and keeps amount 100. | focus: 1
step: 3. Id | On the last node Id, check the boundary. If the client sends id 12 and that id already exists, save can become an update, not a new insert. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. Saving id 0 and amount 100 assigns id 12 and keeps amount 100. On the right write the name Save assigns an id. An id of 0 on a new row means the database has not assigned an id yet. After save, the id is set. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. If the client sends id 12 and that id already exists, save can become an update, not a new insert. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Save assigns an id.

This program shows Save assigns an id with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java RepoSaveId.java run
public class RepoSaveId {
    public static void main(String[] args) {
        // concept-model of save assigning id 12 when the incoming id is 0
        int id = 0;
        int amount = 100;
        if (id == 0) id = 12;
        System.out.println("saved id " + id + " amount " + amount);
    }
}
```

**Expected output**

```output
saved id 12 amount 100
```

## 3. Derived queries

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ke ek seekhne wale scene mein a system like Zerodha could load and save an order row through a repository. Yeh Zerodha ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Data JPA sirf padhai ka example hai.
en: In a public learning example, a system like Zerodha could load and save an order row through a repository. This is not a private number and not an internal design from Zerodha.
:::

:::steps
title: Derived queries
subtitle: Like Zerodha showing order 12 filtered by status
nodes: Status | Method | List
captions: PAID | name builds sql | rows
pill: ok | focus
step: 1. Status | Put order 12 and amount 100 on the node Status. findByStatus is a method whose name says to filter on the status column. | focus: 0
step: 2. Method | Move to Method and run the sample. Order 12 with amount 100 enters the list when the status matches the value you passed. | focus: 1
step: 3. List | On the last node List, check the boundary. Passing a null status can make the query return a surprising result, so reject null first. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. Order 12 appears in the PAID list when its amount 100 is marked paid. Call this part Derived queries. A derived query builds a condition from the method name, such as findByStatus. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. Calling get on an empty Optional throws. Check empty first. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Derived queries unfinished if you skip that line.

### 3.1 findByStatus

:::steps
title: findByStatus
subtitle: Like Zerodha and findByStatus
nodes: Status | Method | List
captions: PAID | name builds sql | rows
pill: ok | focus
step: 1. Status | Put order 12 and amount 100 on the node Status. findByStatus is a method whose name says to filter on the status column. | focus: 0
step: 2. Method | Move to Method and run the sample. Order 12 with amount 100 enters the list when the status matches the value you passed. | focus: 1
step: 3. List | On the last node List, check the boundary. Passing a null status can make the query return a surprising result, so reject null first. | focus: 2
:::

A reviewer asks what findByStatus changes for a single request. findByStatus is a method whose name says to filter on the status column. You answer with the sample, not with a diagram full of arrows. Order 12 with amount 100 enters the list when the status matches the value you passed. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of findByStatus. Then apply this break: Passing a null status can make the query return a surprising result, so reject null first. Both checks belong in the spoken answer. Keep the name findByStatus tied to order 12 and amount 100 so the revision stays concrete.

### 3.2 Optional empty

:::steps
title: Optional empty
subtitle: Like Zerodha and Optional empty
nodes: Query | Empty | Caller
captions: no row | optional | do not get
pill: ok | focus
step: 1. Query | Put order 12 and amount 100 on the node Query. Optional is a box that might hold a value or be empty. Empty means no row was found. | focus: 0
step: 2. Empty | Move to Empty and run the sample. Order 12 with amount 100 is inside the box only when the row exists. Otherwise the box is empty. | focus: 1
step: 3. Caller | On the last node Caller, check the boundary. Calling get on empty throws. Build a 404 when it is empty, not from a crash. | focus: 2
:::

Learn the rule by executing it once. Optional is a box that might hold a value or be empty. Empty means no row was found. The execution is small on purpose: order 12, amount 100. Order 12 with amount 100 is inside the box only when the row exists. Otherwise the box is empty. After that execution, Optional empty is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Calling get on empty throws. Build a 404 when it is empty, not from a crash. If you describe only the green case, a reviewer will ask what Optional empty does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

## 4. Paging

:::company
name: Zerodha
url: https://zerodha.com/
hi: Zerodha ke ek seekhne wale scene mein a system like Zerodha could load and save an order row through a repository. Yeh Zerodha ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Data JPA sirf padhai ka example hai.
en: In a public learning example, a system like Zerodha could load and save an order row through a repository. This is not a private number and not an internal design from Zerodha.
:::

:::steps
title: Paging
subtitle: Like Zerodha showing order 12 sitting inside a page
nodes: Size | Page | Rows
captions: 2 | first | not all
pill: ok | focus
step: 1. Size | Put order 12 and amount 100 on the node Size. Page size is how many rows come at once. Size 0 and a huge size are both wrong. | focus: 0
step: 2. Page | Move to Page and run the sample. With size 2, order 12 can sit on the first page and its amount 100 is in that same slice. | focus: 1
step: 3. Rows | On the last node Rows, check the boundary. If the client asks for size 1000000, the server should cap it, or memory runs out. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. With size 2, the first page can hold ids 3 and 12, and amount 100 for 12 is on that page. On the right write the name Paging. Paging does not load the whole table at once. A page number and a size say how many rows arrive this time. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Without a sort, page order can change, so the same row can show on two pages or on none. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Paging.

### 4.1 Page size

:::steps
title: Page size
subtitle: Like Zerodha and Page size
nodes: Size | Page | Rows
captions: 2 | first | not all
pill: ok | focus
step: 1. Size | Put order 12 and amount 100 on the node Size. Page size is how many rows come at once. Size 0 and a huge size are both wrong. | focus: 0
step: 2. Page | Move to Page and run the sample. With size 2, order 12 can sit on the first page and its amount 100 is in that same slice. | focus: 1
step: 3. Rows | On the last node Rows, check the boundary. If the client asks for size 1000000, the server should cap it, or memory runs out. | focus: 2
:::

Separate the word from the effect. The word is Page size. The effect on the sample is next. Page size is how many rows come at once. Size 0 and a huge size are both wrong. With size 2, order 12 can sit on the first page and its amount 100 is in that same slice. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. If the client asks for size 1000000, the server should cap it, or memory runs out. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that Page size must handle.

### 4.2 Sort with the page

:::steps
title: Sort with the page
subtitle: Like Zerodha and Sort with the page
nodes: Sort | Stable | Page
captions: by id | same order | no duplicates
pill: ok | focus
step: 1. Sort | Put order 12 and amount 100 on the node Sort. A sort makes the page stable. Without a sort, the database may return any order. | focus: 0
step: 2. Stable | Move to Stable and run the sample. Sorting by id puts the row for order 12 with amount 100 in a stable relative place. | focus: 1
step: 3. Page | On the last node Page, check the boundary. If the sort column is not unique, several rows with amount 100 can repeat or disappear at the page boundary. | focus: 2
:::

Hold the helper story to one order. A sort makes the page stable. Without a sort, the database may return any order. Do the arithmetic or the status check out loud. Sorting by id puts the row for order 12 with amount 100 in a stable relative place. That concrete line is the whole point of studying Sort with the page with amount 100.

Before you close the page, say the break without looking. If the sort column is not unique, several rows with amount 100 can repeat or disappear at the page boundary. Then say the success sample again: order 12, amount 100, under the name Sort with the page. If either sentence is missing, the revision is not done.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: An entity means a class whose object is one row A field. | An entity means a class whose object is one row. A field matches a column.
line: The method name states the intent of the query findById asks for. | The method name states the intent of the query. findById asks for one row by id.
line: Find by id looks for one row A list scan shows the. | Find by id looks for one row. A list scan shows the same idea: stop where the id is 12.
line: An id of 0 on a new row means the database has. | An id of 0 on a new row means the database has not assigned an id yet. After save, the id is set.
line: findByStatus is a method whose name says to filter on the status. | findByStatus is a method whose name says to filter on the status column.
line: Optional is a box that might hold a value or be empty. | Optional is a box that might hold a value or be empty. Empty means no row was found.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Entity and repository.** Entity maps a row means this in plain words. An entity means a class whose object is one row. A field matches a column. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. The row for order 12 fills the entity field amount with 100. If you cannot recompute that by hand, the definition is still foggy.
- **2. Find and save.** Read this as a bug you want to prevent. Find by id looks for one row. A list scan shows the same idea: stop where the id is 12. The safe walk uses order 12 and amount 100. In ids 3, 12, 40 and amounts 20, 100, 15, order 12 has amount 100. That is Find by id with the numbers still visible, not a definition floating alone.
- **3. Derived queries.** A reviewer asks what findByStatus changes for a single request. findByStatus is a method whose name says to filter on the status column. You answer with the sample, not with a diagram full of arrows. Order 12 with amount 100 enters the list when the status matches the value you passed. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. Paging.** Separate the word from the effect. The word is Page size. The effect on the sample is next. Page size is how many rows come at once. Size 0 and a huge size are both wrong. With size 2, order 12 can sit on the first page and its amount 100 is in that same slice. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain Entity maps a row using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: An entity means a class whose object is one row. A field matches a column. Sample: The row for order 12 fills the entity field amount with 100.

1. Write the inputs: order id 12 and amount 100. The node Table holds that sample.
2. Apply the rule: An entity means a class whose object is one row. A field matches a column.
3. Compute the sample result: The row for order 12 fills the entity field amount with 100.
4. After that, write the boundary: If the field name differs from the column and there is no annotation, you get the wrong column or an error.

**Edges:** Boundary: If the field name differs from the column and there is no annotation, you get the wrong column or an error. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run Repository method names. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: The method name states the intent of the query. findById asks for one row by id. Sample: findById of 12 returns amount 100 for order 12 when the row exists.

1. Write the inputs: order id 12 and amount 100. The node Name holds that sample.
2. Apply the rule: The method name states the intent of the query. findById asks for one row by id.
3. Compute the sample result: findById of 12 returns amount 100 for order 12 when the row exists.
4. After that, write the boundary: A wrong name, such as findByAmount versus findByTotal, should fail the query at startup.

**Edges:** Boundary: A wrong name, such as findByAmount versus findByTotal, should fail the query at startup. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does Find by id change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: Find by id looks for one row. A list scan shows the same idea: stop where the id is 12. Sample: In ids 3, 12, 40 and amounts 20, 100, 15, order 12 has amount 100.

1. Write the inputs: order id 12 and amount 100. The node Ids holds that sample.
2. Apply the rule: Find by id looks for one row. A list scan shows the same idea: stop where the id is 12.
3. Compute the sample result: In ids 3, 12, 40 and amounts 20, 100, 15, order 12 has amount 100.
4. After that, write the boundary: When the id is missing, the result should be empty or a clear miss, not the amount of the first row.

**Edges:** Boundary: When the id is missing, the result should be empty or a clear miss, not the amount of the first row. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk Save assigns an id by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: An id of 0 on a new row means the database has not assigned an id yet. After save, the id is set. Sample: Saving id 0 and amount 100 assigns id 12 and keeps amount 100.

1. Write the inputs: order id 12 and amount 100. The node Zero holds that sample.
2. Apply the rule: An id of 0 on a new row means the database has not assigned an id yet. After save, the id is set.
3. Compute the sample result: Saving id 0 and amount 100 assigns id 12 and keeps amount 100.
4. After that, write the boundary: If the client sends id 12 and that id already exists, save can become an update, not a new insert.

**Edges:** Boundary: If the client sends id 12 and that id already exists, save can become an update, not a new insert. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of findByStatus, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: findByStatus is a method whose name says to filter on the status column. Sample: Order 12 with amount 100 enters the list when the status matches the value you passed.

1. Write the inputs: order id 12 and amount 100. The node Status holds that sample.
2. Apply the rule: findByStatus is a method whose name says to filter on the status column.
3. Compute the sample result: Order 12 with amount 100 enters the list when the status matches the value you passed.
4. After that, write the boundary: Passing a null status can make the query return a surprising result, so reject null first.

**Edges:** Boundary: Passing a null status can make the query return a surprising result, so reject null first. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach Optional empty to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: Optional is a box that might hold a value or be empty. Empty means no row was found. Sample: Order 12 with amount 100 is inside the box only when the row exists. Otherwise the box is empty.

1. Write the inputs: order id 12 and amount 100. The node Query holds that sample.
2. Apply the rule: Optional is a box that might hold a value or be empty. Empty means no row was found.
3. Compute the sample result: Order 12 with amount 100 is inside the box only when the row exists. Otherwise the box is empty.
4. After that, write the boundary: Calling get on empty throws. Build a 404 when it is empty, not from a crash.

**Edges:** Boundary: Calling get on empty throws. Build a 404 when it is empty, not from a crash. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Spring Data JPA. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Zerodha.

## Q&A

:::qa
What is Find by id, in one definition a fresher can repeat?
---
Find by id looks for one row. A list scan shows the same idea: stop where the id is 12. The sample for this answer is order 12 with amount 100. In ids 3, 12, 40 and amounts 20, 100, 15, order 12 has amount 100. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. When the id is missing, the result should be empty or a clear miss, not the amount of the first row. Do not invent a private number or an internal design for Zerodha, because you do not have that data. You may say that a system like Zerodha could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run Save assigns an id on order 12 with amount 100?
---
An id of 0 on a new row means the database has not assigned an id yet. After save, the id is set. The sample for this answer is order 12 with amount 100. Saving id 0 and amount 100 assigns id 12 and keeps amount 100. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If the client sends id 12 and that id already exists, save can become an update, not a new insert. Do not invent a private number or an internal design for Zerodha, because you do not have that data. You may say that a system like Zerodha could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of findByStatus?
---
findByStatus is a method whose name says to filter on the status column. The sample for this answer is order 12 with amount 100. Order 12 with amount 100 enters the list when the status matches the value you passed. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Passing a null status can make the query return a surprising result, so reject null first. Do not invent a private number or an internal design for Zerodha, because you do not have that data. You may say that a system like Zerodha could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for Optional empty?
---
Optional is a box that might hold a value or be empty. Empty means no row was found. The sample for this answer is order 12 with amount 100. Order 12 with amount 100 is inside the box only when the row exists. Otherwise the box is empty. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Calling get on empty throws. Build a 404 when it is empty, not from a crash. Do not invent a private number or an internal design for Zerodha, because you do not have that data. You may say that a system like Zerodha could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining Entity maps a row?
---
An entity means a class whose object is one row. A field matches a column. The sample for this answer is order 12 with amount 100. The row for order 12 fills the entity field amount with 100. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If the field name differs from the column and there is no annotation, you get the wrong column or an error. Do not invent a private number or an internal design for Zerodha, because you do not have that data. You may say that a system like Zerodha could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for Repository method names, and why those numbers?
---
The method name states the intent of the query. findById asks for one row by id. The sample for this answer is order 12 with amount 100. findById of 12 returns amount 100 for order 12 when the row exists. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A wrong name, such as findByAmount versus findByTotal, should fail the query at startup. Do not invent a private number or an internal design for Zerodha, because you do not have that data. You may say that a system like Zerodha could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

