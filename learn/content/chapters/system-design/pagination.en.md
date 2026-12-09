---
title: Pagination
slug: pagination
section: system-design
description: An offset of 100000 plus a page of 20 touches 100020 rows. A cursor reads only 20.
tags: [pagination, offset, cursor]
template: concept
code: java
---

## Why it matters

A deep page feels slow even though the screen shows only 20 rows. An interviewer asks how many rows the database touched, not only how many the user saw. Where you'll see this in a real job: a fee list is fine on page 50 and poor on page 5000. The lesson assumption is a skip of 100000 and a page of 20. Offset still walks the skipped rows. A cursor keeps the last key and reads only 20. This is not a measured time from an app.

## Definition

Pagination cuts a long list into small pieces. An offset says how many rows to skip. A cursor says what the last key was, and the next piece starts there.

Think of a library register. Offset tells the clerk to skip the first hundred thousand lines. The clerk still counts them with a finger. A cursor writes the last slip number and reads straight from the next one.

A tiny example: an offset of 100000 plus a size of 20 is 100020. The cursor prints only 20.

## How it works

### Why offset is slow

A database often has to walk the first 100020 rows for `OFFSET 100000 LIMIT 20`, then keep 20. The skipped rows are not free. An index can reach them, and the work is still those 100000 keys. `OffsetRows` prints that sum: 100020. The user saw 20. The database touched 100020. That is the sentence to say in an interview.

The further the page, the larger the offset. Page 1 has offset 0 and only 20 rows. Page 5001, with size 20, has offset 100000. Later pages get slow while the first page stays fast. People call the list broken. The list is fine. The skip is expensive.

Without a stable order, offset also lies. If a new row arrives in the middle, the next page can repeat a row or drop one. The sort key should be unique, such as an id.

### The cursor

A cursor remembers the last id. The next query is `id` greater than that key, with `LIMIT 20`, in the shape of this lesson. The rows read are 20, not the skip count. `CursorRows` prints 20. The client must be given the next cursor, or it stays on the first page. A random page number, such as jumping to page 5000, is hard with a cursor because the key in the middle is unknown. Offset gives that jump, at a high price.

:::diagram
title: Offset still walks the skipped rows
caption: The clerk counts one hundred thousand lines before the page of twenty. A cursor starts at the last slip number and reads only the next twenty.
lane: client | offset count | page of twenty
:::


If the size is 20 and you want page number P, the offset is `(P - 1) * 20`. At P 1 the offset is 0. At P 5001 the offset is 100000. That 5001 is the deep page in this lesson. Do not call this formula a count of users. It is only the skip. A cursor has no P. It has a next token, which is the last id. You can still write "page 2" on the screen, and the cursor page 2 does not open unless the user already saw page 1. If an admin wants a page number, keep the offset small. Give a feed an infinite scroll, with a cursor.

| | offset | cursor |
| --- | --- | --- |
| What it is | How many rows to skip | The key of the last row |
| Syntax | OFFSET 100000 LIMIT 20 | id greater than that key, LIMIT 20 |
| When to use | A short list, an admin who wants a page number | A long feed, the next piece |
| Speed or memory | 100020 rows touched, in this lesson | 20 rows |
| Common pitfall | A deep page is slow, and a new row duplicates | You cannot open page 5000 directly |

Which one should you pick? A cursor for a feed and for search. Offset for a short admin list, where nobody goes past page 10. Do not call 100020 a production metric. Change the inputs and the sum changes.


## Example

Offset first. Then the cursor. Guess: 100020, then 20.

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


100000 plus 20 is 100020. Those are the rows the database must look at in this lesson model. The cursor prints the size, 20, because the skip is not on its bill. Both numbers are assumptions. If the page is 50 and the offset is 0, the offset cost is also 50. The pain shows up when the skip is large.

Try it yourself. If the offset is 200000 and the size is 20, how many rows are touched?

:::answer
200020. 200000 plus 20. The cursor still reads 20, if the next key is known. The depth changed, not the page size.
:::


## Common mistakes

- Saying only 20 and forgetting the 100000 hidden rows.
- Calling 100020 a measured time from an app.
- Using offset without a unique sort, then seeing duplicate rows.
- Keeping offset on a feed where people open deep pages.
- Asking for the next page without a cursor.
- Treating page 5000 as a direct cursor jump.

## Summary

- **Offset.** A skip of 100000 plus a page of 20 touches 100020 rows.
- **Cursor.** It reads only 20, starting after the last id.
- **Order.** The sort key should be unique, or offset can repeat a row.
- **Jump.** A direct page number is what offset gives, at a high price.
- **Assumption.** Change the skip and 100020 changes. Do not memorize it.

## Practice

1. What does `OffsetRows` print?

:::answer
100020. The offset is 100000 and the page is 20. This lesson model calls their sum the rows the database touches. The user sees only 20.
:::


2. Why is a cursor the better fit for a feed?

:::answer
The next piece is 20 rows after the last id. There is no long skip count. Page 5000 does not fall out of that. Offset is expensive there.
:::


## Interview Q&A

:::qa
Why does OFFSET get slow?
---
The database also looks at the rows it skips. In this lesson the sum of OFFSET 100000 and LIMIT 20 is 100020. The user sees 20. The cost is those 100000 keys that never reach the screen. The further the page, the larger the cost. The first page stays fast, so the bug shows up on a deep page.
:::


:::qa
What does a cursor remember?
---
The unique key of the last row, such as an id. The next query is the 20 rows after that key. CursorRows prints 20, not the skip. The client must receive a new cursor. Without it, the client stays on the first page. A random page number does not open directly this way.
:::


:::qa
When does offset show a duplicate?
---
When a new row arrives in the middle and the sort is only a time that two rows can share. The next page can repeat one row or drop one. An order with a unique id stays stable. A cursor should walk that same unique key.
:::


:::qa
When is offset fine on an admin screen?
---
When the list is short and nobody goes past page 10. The skip stays small, and the pain of 100020 does not arrive. On a feed where people scroll, keep a cursor. You do not have to mix them on one list, but drop offset on a long public list.
:::

