---
title: Pagination
slug: pagination
section: system-design
description: An offset of 100000 plus a page of 20 touches 100020 rows, and a cursor reads only 20.
tags: [pagination, offset, cursor]
template: concept
code: java
---

## Why it matters

On a deep page the app feels slow. The screen shows only 20 rows. An interviewer asks how many rows the database touched. Not only how many the user saw. Where you'll see this in a real job is a short admin list. Page 50 is fine there. Page 5000 is not. This is a lesson assumption. The skip is 100000. The page is 20. Offset reads all of them. A cursor keeps the next key and reads only 20. This is not a measured time from an app.

## Definition

Pagination cuts a long list into small pieces. Each screen gets only as many rows as a person can read. In this lesson that size is 20. Do not send the whole list at once.

There are two ways. Offset says how many rows to skip. A cursor remembers the key of the previous row. The next piece starts after that key.

Here is the small arithmetic. An offset of 100000 plus a page of 20 is 100020. The user saw 20. The offset database touches 100020 rows. The cursor reads only 20. The difference is the rows that never reach the screen. This is a lesson assumption. Change the input and the sum changes. Do not memorize 100020.

## How it works

### Why offset is slow

A database often has to walk the first 100020 rows for `OFFSET 100000 LIMIT 20`. Then it keeps 20. The skipped rows are not free. An index can reach them. The work is still those 100000 keys. `OffsetRows` prints that sum. 100020. The user saw 20. The database touched 100020. That is the difference to say in an interview.

The later the page, the bigger the offset. On page 1 the offset is 0. Only 20 rows. On page 5001 the size is 20. The offset is 100000. That is why the last pages are slow. The first page stays fast. People say the list is broken. The list is fine. The skip is expensive.

If the size is 20 and you want page number P, the offset is `(P - 1) * 20`. At P 1 the offset is 0. At P 5001 the offset is 100000. 5000 times 20 is 100000. That 5001 is the deep page in this lesson. Do not call this arithmetic a count of users. It is only the skip formula.

Without a stable order, offset also lies. If a new row arrives in the middle, the next page can repeat a row. Or it can drop one. The sort key must be unique. An id works. Time alone is not enough when two rows share one moment.

Even with an index, offset still counts keys. The index only makes the jump cheaper. It does not remove the skip. Adding an index is not the fix for a deep page. The fix is a cursor. Or keep the offset small.

### Cursor

A cursor remembers the previous id. The next query asks for an `id` greater than that key, and `LIMIT 20`, as in this lesson. The rows read are 20. There is no skip count. `CursorRows` prints 20. You must give the client the next cursor. Otherwise the client stays stuck on the first page.

A random page number, such as opening page 5000 directly, is hard with a cursor. You do not know the key in the middle. Offset gives that jump. The price is high. A cursor has no page number P. It has the next token. That token is the previous id. You can still write page 2 on the screen. Cursor page 2 does not open directly if the user never saw page 1.

:::diagram
title: Offset still walks the skipped rows
caption: The clerk counts one hundred thousand lines before the page of twenty. A cursor starts at the last slip number and reads only the next twenty.
lane: client | offset count | page of twenty
:::

If an admin needs a page number, keep the offset small. If nobody goes past page 10, the skip stays small. The pain of 100020 does not show up. Give a feed the next piece, with a cursor. Drop offset on a long public list.

The sum again. The offset is 100000. The size is 20. The total is 100020. The cursor is 20. The difference is the rows that never reach the screen. From page number P the offset is `(P - 1) * 20`. At P 5001 you get that same 100000. Do not turn this formula into a count of people. It is a skip.

| | offset | cursor |
| --- | --- | --- |
| What it is | How many rows to skip | The key of the last row |
| Syntax | OFFSET 100000 LIMIT 20 | id greater than that key, LIMIT 20 |
| When to use | A short list, an admin who wants a page number | A long feed, the next piece |
| Speed or memory | 100020 rows touched, in this lesson | 20 rows |
| Common pitfall | A deep page is slow, and a new row duplicates | You cannot open page 5000 directly |

Which one should you pick? A cursor on a feed and on search. Offset on a short admin list, where nobody goes past page 10. Page 50 can be fine on that short list. Page 5000 is not. Do not call 100020 a production metric. Change the inputs and the sum changes.

## Example

First the offset. Then the cursor. The guess is 100020, then 20.

```java OffsetRows.java run
public class OffsetRows {
    public static void main(String[] args) {
        // lesson assumption: skip 100000 rows, then return a page of 20
        int offset = 100000;
        int size = 20;
        System.out.println(offset + size);
    }
}
```

**Expected output**

```output
100020
```

```java CursorRows.java run
public class CursorRows {
    public static void main(String[] args) {
        // a cursor page reads only the page, not the skipped rows
        int size = 20;
        System.out.println(size);
    }
}
```

**Expected output**

```output
20
```

100000 plus 20 is 100020. Those are the rows the database has to see in this lesson model. The cursor prints the size. 20. The skip count is not on its bill. Both numbers are assumptions. If the page is 50 and the offset is 0, the offset sum is also 50. The cost shows up when the skip is large. On page 1 the offset is 0. Only 20. On page 5001 the skip is 100000. The sum is 100020.

Try it yourself. If the offset is 200000 and the size is 20, how many rows are touched?

:::answer
200020. 200000 plus 20. The cursor still reads only 20, if the next key is there. The depth changed. The page size did not.
:::

## Common mistakes

- Saying only 20 and forgetting the 100000 hidden rows. The user sees 20. Offset touches 100020.
- Calling 100020 a measured time from an app. It is the lesson sum.
- Using offset without a unique sort, then seeing duplicate rows. The id must be unique.
- Keeping offset on a feed when people open a deep page. Page 5000 is expensive.
- Asking for the next page with no cursor. The client gets stuck on the first page.
- Treating page 5000 as a direct jump with a cursor. You do not know the key in the middle.

## Summary

- An offset skip of 100000 and a page of 20 touch 100020 rows. The user sees only 20.
- A cursor reads only 20, after the previous id. The long skip count is not on its bill.
- The sort key must be unique, such as an id, or offset can repeat or drop a line when a new row arrives.
- A direct page number comes from offset. On page 5001 the offset is 100000. That jump is expensive.
- Change the skip and 100020 changes. 200000 plus 20 is 200020. Do not memorize it.

The next chapter says which fact lives on which row, and why a click count should not sit on the redirect row.

## Practice

1. What does `OffsetRows` print?

:::answer
100020. The offset is 100000 and the page is 20. The lesson model calls their sum the rows the database touches. The user sees only 20.
:::

2. Why is a cursor the right choice on a feed?

:::answer
The next piece is 20 rows after the previous id. There is no long skip count. You do not get page 5000 directly from this. Offset is expensive there, because 100000 hidden keys are still counted.
:::

## Interview Q&A

:::qa
Why is OFFSET slow?
---
The database also looks at the skipped rows. In this lesson the sum of OFFSET 100000 and LIMIT 20 is 100020. The user sees 20. The cost is those 100000 keys that never reach the screen. The later the page, the bigger the cost. The first page stays fast, so the bug shows up on a deep page. On page 1 the offset is 0.
:::

:::qa
What does a cursor remember?
---
The unique key of the previous row, such as an id. The next query is the 20 rows after that key. CursorRows prints 20, not the skip. You must hand the new cursor back to the client. Without it the client stays stuck on the first page. A random page number does not open directly this way. Page 5000 needs the key in the middle.
:::

:::qa
When does offset show a duplicate?
---
When a new row arrives in the middle and the sort is only on a time that can match. If two rows share one timestamp, the next page can repeat one or drop one. With a unique id the order stays stable. The cursor should walk that same unique key. Without it the next piece moves.
:::

:::qa
When is offset fine on an admin screen?
---
When the list is short and nobody goes past page 10. Page 50 can be fine on that short list. The skip is small then, and the pain of 100020 does not arrive. On a feed where people scroll, keep a cursor. Do not open page 5000 on a public list with offset. Drop offset on a deep public list.
:::
