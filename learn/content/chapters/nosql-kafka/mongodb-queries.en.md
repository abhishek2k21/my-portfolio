---
title: "Filter and projection"
slug: mongodb-queries
section: nosql-kafka
description: "A filter keeps Asha's rows and the sum is 250. A projection keeps only name and price. No Mongo process is running."
tags: ["mongodb", "filter", "projection", "query"]
code: java
template: concept
---

## Why it matters

If Kabir's 40 is added in with the three orders, the sum becomes 290, and that is not Asha's total. If the chef's name reaches the client, the screen gets extra data. The two bugs differ. The first is the wrong rows. The second is extra fields. An interviewer asks for filter, projection, and index as separate names. Where you'll see this in a real job, an order screen first asks which rows will arrive, then which fields will stay in the response.

## Definition

A query has two parts. The filter says which documents come back. The projection says which fields of those documents come back. The English names are filter and projection. A filter is like `WHERE` in SQL, without a table. A projection is like a column list.

A small example: `o1` Asha 180 and `o3` Asha 70 match. `o2` Kabir 40 stays out. The count is 2 and the sum is 250. The project line for idli keeps only `name` and `price`.

## How it works

### A filter chooses rows

A filter is a condition applied to every document. Here the condition is user equals Asha. `o1` passes, `o2` fails, and `o3` passes. A failed row does not enter the sum. The match lines are `o1` amount 180 and `o3` amount 70. Kabir's line does not print. If you forget the condition, the sum of all three is 290. That is the answer to the wrong question. The right question is Asha's total.

Equality is true only when type and case match. `Asha` and `asha` can differ. In this data the spelling matches. The number 180 is not the string `"180"`. Our amounts are strings in the file and become numbers through `parseInt`. That is on purpose. Text coming out of a document is not a number until you convert it.

You want both the count and the sum. Sum 250 with count 1 could be one order of 250, which is not this data. Count 2 and sum 0 means the amounts did not become numbers. Keep both checks. One number from many documents is aggregation. In Mongo that is an aggregate pipeline. Here it is a loop. A report of every user needs a group. Asha would be 250 and Kabir 40. That group is not in this program. A screen of one user only needs the filter.

### A projection cuts fields

A projection is the list of fields that stay in the response. The full line is `name=idli price=40 chef=hidden spice=mild`. The project line is `name=idli price=40`. The word `hidden` is there because the client does not need the chef. It is not a secret password. Spice is not on the screen. If you send it, extra bytes go out. Sometimes a chef's name is private. A projection can drop it from the response. This is not a complete security method, because another query can ask for the chef. Even so, keep the default response small.

A projection is not a filter. It does not remove rows. It removes fields. If you need price for a total and you drop price, the sum breaks. This example has no sum. The filter program has no projection, because the amount is there for the sum. The two programs are separate on purpose.

Projection on a large document exists because embed lifts the whole menu. You want the dosa name and price, not the chef. Projection cuts what was lifted out of the response. It is not true on every engine that less is read from disk. Some engines still read the whole document and drop fields afterwards. In an interview, do not say that a projection always reads less from disk. Say the response becomes smaller. The disk part depends on the engine.

Include and exclude are two styles. Include sends only name and price. Exclude sends everything except it drops chef. Include is safer when new fields keep arriving on the document. A new secret field will not be on the exclude list and will leak. Keep include as the default. Our print is include. There is no exclude code.

### An index is speed, not correctness

Our loop reads three documents. That is fine. The same loop on a million documents will read a million on every query. An index is a separate structure that goes from user Asha straight to `o1` and `o3`. We are not building an index, because three rows will not show the benefit and there is no server. Correctness comes from the filter. Speed can come from an index. An index does not make a wrong filter right. It brings the wrong rows quickly. The index should be on the field the filter uses. An index on name does not save a query on user. A projection does not replace an index. Keep three words apart: filter is rows, projection is fields, and index is speed.

There is no sort in this program. Asha's rows are 180 and 70. A descending sort shows 180 first, and limit 1 keeps only 180. Limit before the filter can bring Kabir. The order is filter, then sort, then limit. In a Mongo pipeline the written order is the order that runs. Skip and limit page after the filter. A large skip is expensive because the engine still counts dropped documents. There is no paging code here.

| | Filter | Projection | Index |
| --- | --- | --- | --- |
| What it is | Which rows come back | Which fields stay | A direct path from one field |
| Syntax | user equals Asha | include name and price | an index on the user field |
| When to use | Asha's sum of 250 | The chef should not reach the client | Many rows, on the right field |
| Speed or memory | Without an index, every document | A smaller response, disk depends on the engine | The wrong field still scans everything |
| Common pitfall | Forget it and the sum is 290 | Drop price and the sum breaks | The wrong rows arrive quickly |

Which one should you pick? A question about rows is a filter. A question about fields is a projection, in the include style. A question about speed is an index, on the same field the filter uses.

Do not join the user's string into the query. In this loop the text is only compared with `equals`. In a real driver, keep the filter as an object. This is not a full injection chapter. The find program is not a Mongo driver. It is arrays. The comment says `concept-model`. No port opened.

## Example

Asha has two of the three orders. Is the sum 250 or 290? Guess.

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

Will the count be 2 or 3, and will the sum be 250 or 290? Guess.
**Expected output**

```output
match o1 amount=180
match o3 amount=70
count=2 sum=250
```

`o1` passes and 180 is added. `o2` fails and 40 stays out. `o3` passes and 70 is added. 180 plus 70 is 250. The count is 2 because two rows were added. Text became a number through `parseInt`. Adding the strings `"180"` and `"70"` would be wrong.

The full line has a chef. Will the project line keep it or drop it? Guess.

```java ProjectFieldsDemo.java run
public class ProjectFieldsDemo {
    public static void main(String[] args) {
        // concept-model: projection keeps name and price and drops the rest.
        System.out.println("full name=idli price=40 chef=hidden spice=mild");
        System.out.println("project name=idli price=40");
    }
}
```

Will chef remain on the second line? Guess.
**Expected output**

```output
full name=idli price=40 chef=hidden spice=mild
project name=idli price=40
```

The full line has four fields. The project line has two fields. Chef and spice left the response. No row was removed. This is include. A new field does not go out by itself until you write it on the list.

Try it yourself. Apply limit 1 before the filter, and let the first row be Kabir's. Who shows up as the top?

:::answer
Kabir can show up, because limit kept the first row before the filter. The right order is filter, then sort, then limit. Asha's rows are 180 and 70. In descending order the top is 180. Limit 1 after that keeps only 180.
:::

## Common mistakes

- Forgetting the filter, adding all three to 290, and calling that Asha's total.
- Asserting only the sum. Count 1 and sum 250 is not this data.
- Treating a projection as a filter. It does not remove rows. It removes fields.
- Leaving an old exclude list, so a new secret field leaks.
- Applying limit before the filter, then treating Kabir as the top.

## Summary

- **Filter.** Asha's two rows come in, Kabir stays out, and the sum is 250.
- **Count.** You want both count 2 and sum 250, because 250 alone can also come from one wrong order.
- **Projection.** Name and price stay on idli. Chef and spice do not reach the client.
- **Index.** An index makes the read fast. It does not make a wrong condition right.
- **Order.** Filter first, then sort, then limit. Limit first can give the wrong top.

The next chapter is Redis types, where a string, a list, a hash, a set, and a sorted set each answer a different question.

## Practice

1. What are the count and the sum of Asha's orders, and what is the sum without the filter?

:::answer
The count is 2 and the sum is 250. `o1` is 180 and `o3` is 70. Kabir's 40 stays out. Without the filter the sum of all three is 290, which is the wrong question. The amount becomes an int from text. It is not string addition.
:::

2. What does the projection leave on this idli document?

:::answer
Name and price stay. Chef and spice go away. The full line has four fields and the project line has two. This does not remove rows. The include style is safer, because a new field goes out only when you write it.
:::

## Interview Q&A

:::qa
How are filter and projection different?
---
A filter chooses rows. Asha's two rows come in and Kabir's does not. A projection chooses fields. Name and price stay on idli, and chef and spice do not. A wrong filter makes the sum 290. A wrong projection sends an extra name or drops the amount and breaks the sum. The bugs differ.
:::

:::qa
Why do you want the count along with 250?
---
250 alone can also come from one order. Count 2 says that `o1` and `o3` both added. Count 2 and sum 0 means the amounts did not become numbers. Assert both in the test. Aggregation is one number from many documents. Here that is a loop, not a Mongo pipeline.
:::

:::qa
What does an index do, and what does it not do?
---
An index can go from user Asha straight to her rows, without scanning the rest. It does not make a wrong condition right. The wrong rows arrive quickly. The index should be on the field the filter uses. An index on name does not save a query on user. On three rows we are not building an index, because the benefit will not show.
:::

:::qa
Why not apply limit before the filter?
---
Limit keeps the first few rows, which might be Kabir's. First choose Asha's rows, then sort, then keep the top. Descending is 180 then 70. In a Mongo pipeline the order you write is the order that runs. The wrong order is the wrong top. A large skip makes paging expensive, because the engine still counts the documents it drops.
:::
