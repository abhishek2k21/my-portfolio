---
title: "Filter and projection"
slug: mongodb-queries
section: nosql-kafka
description: "Choose Asha's orders, compute sum 250, and keep only name and price from a document. No server is running."
tags: [mongodb, filter, projection, query]
---

## Introduction

A query has two parts. The filter says which documents come back. The projection says which fields of those documents come back. In this chapter there are three orders: o1 Asha 180, o2 Kabir 40, and o3 Asha 70. The filter runs on user Asha. Two rows match, and the sum is 250. In a separate example the projection drops chef and spice and keeps only name and price. This is not an order store from Swiggy. The loop is a concept model. A Mongo server is not running.

If the filter is wrong you will also add Kabir's 40 and the sum becomes 290. If the projection is wrong you will send the chef's name to the client, which the screen does not need. These bugs differ. The first is wrong data. The second is extra data. In an interview, do not collapse them into one word, query. Keep two names. The mention of an index here is only this: without an index the filter reads every document. We are not building an index file.

## 1. Filter

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Filter
subtitle: Like Swiggy showing keeping only Asha's rows
nodes: All | Match | Skip
captions: three | Asha | Kabir
pill: ok | focus
step: 1. All | All three orders are in the list. | focus: 0
step: 2. Match | Match is Asha's o1 and o3. | focus: 1
step: 3. Skip | Skip is Kabir's o2. | focus: 2
:::

### 1.1 Which row

:::steps
title: Which row
subtitle: Like Swiggy and Which row
nodes: All | Match | Skip
captions: three | Asha | Kabir
pill: ok | focus
step: 1. All | All three orders are in the list. | focus: 0
step: 2. Match | Match is Asha's o1 and o3. | focus: 1
step: 3. Skip | Skip is Kabir's o2. | focus: 2
:::

A filter is a condition applied to every document. Here the condition is user equals Asha. o1 passes, o2 fails, and o3 passes. A failed row does not enter the sum. This is like WHERE in SQL, without a table. The print match o1 amount=180 and match o3 amount=70 is the result of that condition. Kabir's line does not print. If you forget the condition, the sum of all three is 290, which is the answer to the wrong question. The right question is Asha's total.

Keep the condition as a string compare while the type is the same. Asha and asha can differ if the case differs. In this data the spelling matches. In an interview, say: equality is true only when type and case match. The number 180 is not the string 180. Our amounts are strings in the file and become numbers through parse int. That is on purpose, so you see that text coming out of a document is not a number until you convert it.

### 1.2 Count and sum

:::steps
title: Count and sum
subtitle: Like Swiggy and Count and sum
nodes: Count | Sum | Check
captions: 2 | 250 | both
pill: ok | focus
step: 1. Count | Count of matched rows is 2. | focus: 0
step: 2. Sum | The sum is 180 plus 70, which is 250. | focus: 1
step: 3. Check | Check both together, not the sum alone. | focus: 2
:::

FindOrderDemo prints a last line count=2 sum=250. Count catches that there were two orders, not one. Sum catches that the amounts added correctly. If the sum is 250 and the count is 1, maybe one order of 250 arrived, which is not the data. If the count is 2 and the sum is 0, the amounts were not parsed. Keep both asserts. That is the shape of the test. The name aggregation comes from here: one number from many documents. In Mongo this would be an aggregate pipeline. Here it is a loop.

Group by user is the next step of this same loop. Right now we run with one user fixed. If you want every user's sum, add into a map from user to total. Kabir would be 40 and Asha 250. That is a different print. It is not in this program. Say that a filter can choose one group first, then the sum. You have to write both together when the output is a report. A screen of one user only needs a filter. A report of all users needs a group.

Asha's two rows have count 2 and sum 250. Kabir's row does not enter the sum.

```java FindOrderDemo.java run
public class FindOrderDemo {
    public static void main(String[] args) {
        // concept-model: filter orders in memory the way a document query filters.
        String[][] rows = {{"o1", "Asha", "180"}, {"o2", "Kabir", "40"}, {"o3", "Asha", "70"}};
        int sum = 0;
        int count = 0;
        for (String[] row : rows) {
            if ("Asha".equals(row[1])) {
                System.out.println("match " + row[0] + " amount=" + row[2]);
                sum += Integer.parseInt(row[2]);
                count += 1;
            }
        }
        System.out.println("count=" + count + " sum=" + sum);
    }
}
```

**Expected output**

```output
match o1 amount=180
match o3 amount=70
count=2 sum=250
```

## 2. Projection

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Projection
subtitle: Like Swiggy showing chef and spice removed
nodes: Full | Keep | Drop
captions: four | two | hidden
pill: ok | focus
step: 1. Full | The full document has name, price, chef, and spice. | focus: 0
step: 2. Keep | Keep holds only name and price. | focus: 1
step: 3. Drop | Drop means chef and spice do not reach the client. | focus: 2
:::

### 2.1 Which fields

:::steps
title: Which fields
subtitle: Like Swiggy and Which fields
nodes: Full | Keep | Drop
captions: four | two | hidden
pill: ok | focus
step: 1. Full | The full document has name, price, chef, and spice. | focus: 0
step: 2. Keep | Keep holds only name and price. | focus: 1
step: 3. Drop | Drop means chef and spice do not reach the client. | focus: 2
:::

A projection is the list of fields that stay in the response. The full line is name=idli price=40 chef=hidden spice=mild. The project line is name=idli price=40. The word hidden is there because we are not telling a secret. We are saying the client does not need it. Spice mild is not on the screen. If you send it, that is extra bytes and extra information. Sometimes a chef's name is private. A projection can stop it. This is not a complete security method, because another query can ask for the chef. Even so, keep the default response small.

A projection is not a filter. It does not remove rows. It removes columns. If you want only the name and you also need the price for a total, do not drop the price. A wrong projection breaks the sum because the amount is gone. This example has no sum, only two fields. The filter program has no projection, because all those fields are for the sum. The two programs are separate on purpose. One question, one file.

The full line has chef and spice. The project line keeps only name and price.

```java ProjectFieldsDemo.java run
public class ProjectFieldsDemo {
    public static void main(String[] args) {
        // concept-model: projection keeps name and price and drops the rest.
        System.out.println("full name=idli price=40 chef=hidden spice=mild");
        System.out.println("project name=idli price=40");
    }
}
```

**Expected output**

```output
full name=idli price=40 chef=hidden spice=mild
project name=idli price=40
```

### 2.2 Send less to the client

:::steps
title: Send less to the client
subtitle: Like Swiggy and Send less to the client
nodes: Screen | Wire | Ask
captions: name price | small | need
pill: ok | focus
step: 1. Screen | The screen needs name and price. | focus: 0
step: 2. Wire | Only those two fields should go on the wire. | focus: 1
step: 3. Ask | Ask for an extra field when some screen shows it. | focus: 2
:::

Projection on a large document exists because embed lifts the whole menu. You want the dosa name and price, not the chef. Projection cuts what was lifted. It is not true on every engine that less is read from disk. Some engines still read the whole document and drop fields afterwards. The cost can differ. In an interview, do not say that a projection always reads less from disk. Say: the response becomes smaller. The disk part depends on the engine.

Include and exclude are two styles. Include: only name and price. Exclude: send everything except drop chef. Include is safer when new fields keep arriving on the document. A new secret field will not be on the exclude list and will leak. So keep include as the default. Write only what you need. Our print is include. There is no exclude code. Say the name so you can choose a style.

## 3. A mention of an index

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: A mention of an index
subtitle: Like Swiggy showing the cost of reading every document
nodes: Scan | Match | Grow
captions: all rows | Asha | slow later
pill: ok | focus
step: 1. Scan | A scan of three rows is small. | focus: 0
step: 2. Match | The match condition looks at every row. | focus: 1
step: 3. Grow | At a thousand rows this same scan becomes heavy. | focus: 2
:::

### 3.1 Without an index

:::steps
title: Without an index
subtitle: Like Swiggy and Without an index
nodes: Scan | Match | Grow
captions: all rows | Asha | slow later
pill: ok | focus
step: 1. Scan | A scan of three rows is small. | focus: 0
step: 2. Match | The match condition looks at every row. | focus: 1
step: 3. Grow | At a thousand rows this same scan becomes heavy. | focus: 2
:::

Our loop reads three documents. That is fine. The same loop on a million documents will read a million on every query. An index is a separate structure that goes from user Asha straight to o1 and o3, without visiting the other rows. We are not building an index, because there is no server and three rows will not show the benefit. In an interview, say this split: correctness comes from the filter, and speed can come from an index. An index does not make a wrong filter right. It only makes it fast.

An index on the wrong field is useless. If you build an index on name and the query is on user, the scan is still full. The index should be on the field the filter uses. A projection does not replace an index. It is a different question. Keep three words apart: filter, projection, index. Do not write all three as query on one slide. Asha's sum is a filter. Dropping the chef is a projection. Reaching straight from the user is an index.

### 3.2 Sort and limit

:::steps
title: Sort and limit
subtitle: Like Swiggy and Sort and limit
nodes: Sort | Limit | After
captions: amount | top | filter
pill: ok | focus
step: 1. Sort | Sort orders by amount. | focus: 0
step: 2. Limit | Limit keeps only the first few rows. | focus: 1
step: 3. After | After means filter first, then sort. | focus: 2
:::

There is no sort in this program. The idea is this. Asha's rows are 180 and 70. A descending sort shows 180 first. Limit 1 keeps only 180. If you apply limit before the filter, Kabir's row can appear, which was not the question. The order is filter, then sort, then limit. SQL thinks this way too, even if the written order looks different. In a Mongo pipeline the order is the order you write. The wrong order is the wrong top. The numbers are small. The mistake is large.

Skip and limit are for paging. For page 2, skip 2 and limit 2, if the page size is 2. A large skip is expensive because the engine still counts the documents it drops. There is no paging in this chapter. The name is enough so you think after the filter. Correct rows first, then their page. A page first and a filter later is backwards.

## 4. The loop is the query

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: The loop is the query
subtitle: Like Swiggy showing a filter run without a server
nodes: Data | Loop | Out
captions: three rows | if | 250
pill: ok | focus
step: 1. Data | The data is three string arrays. | focus: 0
step: 2. Loop | The loop chooses Asha with if. | focus: 1
step: 3. Out | The output is the count and the sum. | focus: 2
:::

### 4.1 Concept model again

:::steps
title: Concept model again
subtitle: Like Swiggy and Concept model again
nodes: Data | Loop | Out
captions: three rows | if | 250
pill: ok | focus
step: 1. Data | The data is three string arrays. | focus: 0
step: 2. Loop | The loop chooses Asha with if. | focus: 1
step: 3. Out | The output is the count and the sum. | focus: 2
:::

FindOrderDemo is not a Mongo driver. It is arrays. The comment says concept-model. You are learning the condition and the addition. When you run a real shell, the find filter will be this same condition and project will be this same field list. The syntax will change. The question will not. Before you memorize syntax, say the question: which rows, which fields, which number. Then the syntax. In the reverse order you will write a query that compiles and still adds Kabir.

A bug like injection appears when you join the user's string into the query without keeping it separate. Asha is fine. If a user sends text that breaks the condition, the filter becomes wrong. In this loop that text is only compared with equals. It is not concatenated. This is a safe small model. In a real driver too, keep the filter as an object. Do not join strings. Saying this is enough. It is not a full injection chapter.

### 4.2 Next is Redis

:::steps
title: Next is Redis
subtitle: Like Swiggy and Next is Redis
nodes: Done | Next | Keep
captions: 250 | types | two words
pill: ok | focus
step: 1. Done | Done means Asha's sum is 250 and the idli projection is name and price. | focus: 0
step: 2. Next | Next is Redis types. | focus: 1
step: 3. Keep | Keep filter and projection as separate words. | focus: 2
:::

The account of the query chapter: three orders, two for Asha, sum 250, Kabir left out. The projection drops chef and spice from idli. An index is speed, not correctness. Sort comes after the filter. This was not a Mongo server. The next chapter is Redis: string, list, hash, set, and sorted set. That will also be a concept model. Key-value will get detail there. Here the topic was a document filter.

In an interview, say one small table. Filter is rows. Projection is fields. Index is speed. Then write the number 250 and ask what the count should be. If they say 1, show the data again. The habit of two asserts starts here. We are not copying their query.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A filter chooses rows. Asha's two orders sum to 250. | Kabir stays out.
line: A projection chooses fields. The chef does not go to the client. | Include name and price.
line: An index makes a filter fast. It does not make a wrong filter right. | Three rows need no index yet.
line: I filter first, then I sort, then I limit. | Do not limit first.
line: I assert both the count and the sum. | Two checks.
line: This loop is a concept model. It is not a Mongo server. | No port.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Filter.** A filter is a condition applied to every document. Here the condition is user equals Asha. o1 passes, o2 fails, and o3 passes. A failed row does not enter the sum. This is like WHERE in SQL, without a table. The print match o1 amount=180 and match o3 amount=70 is the result of that condition. Kabir's line does not print. If you forget the condition, the sum of all three is 290, which is the answer to the wrong question. The right question is Asha's total.
- **2. Projection.** A projection is the list of fields that stay in the response. The full line is name=idli price=40 chef=hidden spice=mild. The project line is name=idli price=40. The word hidden is there because we are not telling a secret. We are saying the client does not need it. Spice mild is not on the screen. If you send it, that is extra bytes and extra information. Sometimes a chef's name is private. A projection can stop it. This is not a complete security method, because another query can ask for the chef. Even so, keep the default response small.
- **3. A mention of an index.** Our loop reads three documents. That is fine. The same loop on a million documents will read a million on every query. An index is a separate structure that goes from user Asha straight to o1 and o3, without visiting the other rows. We are not building an index, because there is no server and three rows will not show the benefit. In an interview, say this split: correctness comes from the filter, and speed can come from an index. An index does not make a wrong filter right. It only makes it fast.
- **4. The loop is the query.** FindOrderDemo is not a Mongo driver. It is arrays. The comment says concept-model. You are learning the condition and the addition. When you run a real shell, the find filter will be this same condition and project will be this same field list. The syntax will change. The question will not. Before you memorize syntax, say the question: which rows, which fields, which number. Then the syntax. In the reverse order you will write a query that compiles and still adds Kabir.

## Practice Questions

1. What are the count and the sum of Asha's orders?

:::answer
**Answer:** Count 2 and sum 250. Kabir's 40 stays out.

1. o1 at 180 and o3 at 70 match.
2. o2 is skipped.
3. 180 plus 70 equals 250.

**Edges:** Without the filter the sum is 290, which is the wrong question.
:::

2. What does the projection leave on this idli document?

:::answer
**Answer:** name and price. chef and spice go away.

1. The full line has four fields.
2. The project line has two.
3. This does not remove rows.

**Edges:** The include style is safer when new fields arrive.
:::

3. How does an index fail to make a filter correct?

:::answer
**Answer:** An index makes it fast. A wrong condition still brings the wrong rows, quickly.

1. An index on user helps when the filter is on user.
2. An index on name does not save a user query.
3. On three rows we are not building an index.

**Edges:** Correctness comes from the filter.
:::

4. What is the order of sort and limit?

:::answer
**Answer:** Filter first, then sort, then limit. Limit first can bring Kabir.

1. 180 comes before 70 in descending order.
2. Limit 1 keeps only the top.
3. In a pipeline the written order is the order that runs.

**Edges:** Paging with a large skip is expensive.
:::

5. Why assert both count and sum?

:::answer
**Answer:** A sum of 250 alone can come from one wrong order. Count 2 catches two rows.

1. Count 1 and sum 250 is not this data.
2. Count 2 and sum 0 is a parse failure.
3. Together they are the test of the aggregation.

**Edges:** Convert text to int. Do not add strings.
:::

6. Why not join the user string into the query?

:::answer
**Answer:** Compare with equals. A string join can break the condition.

1. Asha is safe in this loop.
2. In a real driver, keep the filter as an object.
3. This is not a full injection chapter.

**Edges:** The concept model is not a server.
:::

## Assignment

Write three orders: o1 Asha 180, o2 Kabir 40, and o3 Asha 70. On a filter for Asha, print count and sum, 2 and 250. Then print a full line and a project line for an idli document, without chef and spice. In a comment, say why limit before the filter is wrong. Do not open a socket. Do not add amounts as strings. Convert them to int.

## Q&A

:::qa
How are filter and projection different?
---
A filter chooses rows. Asha's two rows come in and Kabir's does not. A projection chooses fields. Name and price stay on idli, and chef and spice do not.

A wrong filter makes the sum 290. A wrong projection sends an extra name or drops the amount and breaks the sum. The bugs differ. Do not stir them into one word, query.
:::

:::qa
Why do you want the count along with 250?
---
250 alone can also come from one order. Count 2 says that o1 and o3 both added. Count 2 and sum 0 means the amounts did not become numbers.

Assert both in the test. Aggregation is one number from many documents. Here that is a loop, not a Mongo pipeline. The question is the same.
:::

:::qa
What does an index do, and what does it not do?
---
An index can go from user Asha straight to her rows, without scanning the rest. It does not make a wrong condition right. The wrong rows arrive quickly.

The index should be on the field the filter uses. An index on name does not save a query on user. On three rows we are not building an index, because the benefit will not show.
:::

:::qa
Why not apply limit before the filter?
---
Limit keeps the first few rows, which might be Kabir's. First choose Asha's rows, then sort, then keep the top. Descending is 180 then 70.

In a Mongo pipeline the order you write is the order that runs. SQL may reorder inside, and the thinking is still filter first. The wrong order is the wrong top.
:::

:::qa
Why is an include projection safer than exclude?
---
Include sends only the fields you wrote. A new secret field does not go out by itself. If the exclude list is old, a new field can leak.

A projection is not a complete security method, because another query can ask for the chef. Even so, keep the default response small. Our print is include.
:::

:::qa
Why is this find not a real Mongo query?
---
There are arrays and an if. No port opened. The comment says concept-model. Syntax comes later. First the rows, the fields, and the number 250.

When you run a shell, the filter will be this same condition. Do not join strings with the user text. Keep equals or a filter object. This is not a copy of a company's query.
:::

