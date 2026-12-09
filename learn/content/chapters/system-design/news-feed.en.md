---
title: News feed
slug: news-feed
section: system-design
description: 200 followers mean 200 timeline rows, and past the cutoff the post is stored once and pulled.
tags: [fanout, timeline, pull]
template: concept
code: java
---

## Why it matters

A new post has to reach the followers. That is the job of a feed. If you write a row into every follower timeline, the writes equal the followers. Past a cutoff, that same path gets very expensive for a large author. Where you'll see this in a real job, a small author and a large author are not stored the same way. An interviewer asks for fanout on write and fanout on read. In this lesson 200 followers mean 200 rows, and past the cutoff the store is 1.

## Definition

Fanout on write means you write one timeline row for each follower when the post is saved. Fanout on read means you store the post once, and the reader pulls it when they arrive. Those are the two paths of a news feed.

A small author stays on the write path. An author past the cutoff moves to the pull path. Do not run both paths on one post. The timeline would show the copy twice.

Here is the tiny example. `SmallFanout` prints 200. `CelebrityPull` prints 1. There are 200 rows. There is 1 store. This is not the inside of a real feed.

## How it works

### A small author, fanout on write

`SmallFanout` sets followers to 200 and prints 200. In this lesson each follower timeline gets one row. The writes are 200 for that reason. The read is cheap. The timeline is already a list. The reader arrives. They read their list. The work is done. The effort already happened when the post was saved.

The writes grow with the followers. 200 is a small input for now. Do not treat it as a company follower count. If the followers were 50, the rows would be 50. The program prints the number that sits in the variable. The point is that cost on the write path equals the followers. In this assumption there is one row per follower.

The duplicate risk is this. If the same post is written and also pulled, the timeline shows it twice. For a small author you keep the pull path closed. Only the rows remain.

### Pull past the cutoff

When an author is past the cutoff, writing a row for every follower gets expensive. `CelebrityPull` sets writes to 1 and prints 1. The post is stored once. The reader reads their own timeline. They pull the fresh posts of authors past the cutoff and merge them. The write stays 1. The read does more work.

The cutoff is a lesson choice. It is not a measured follower limit from a product. In this chapter the author of 200 is still on the write path. The celebrity program prints 1 on its own. Do not turn 200 into the cutoff unless the lesson says so. The two programs are two separate cases. One is the small fanout. One is the pull.

The merge happens at read time. Put the rows of your timeline and the pulled celebrity posts onto one page. The sort key should be unique, or one post arrives from two places and repeats. So past the cutoff, do not fan out that author's post. Only pull. Otherwise 1 write would also create 200 rows. The design would pay both costs.

### What this does not claim

This is not the inside of a running feed. Not a product cutoff. Not its cache. Not its fanout worker. In an interview, say: small author fans out on write, large author is pulled on read, and the cutoff is an assumption. Do not invent the inside. The number the program prints is the number. 200 rows, or 1 store.

The read gets expensive when many celebrities must be pulled on every page. The write gets expensive when the fanout runs across many followers. That is why the hybrid exists. One path does not fit both authors. Remember 200 and 1 because they are the two cases in this lesson. They are not points on a dashboard. If the followers were 40, the rows would be 40. The rule would stay.

:::diagram
title: A small fanout writes a row each
caption: Two hundred followers each get one timeline row when the author posts. Past the lesson cutoff the celebrity post is stored once and the reader pulls it.
lane: author | fanout writer | reader timeline
:::

| | fanout on write | pull on read |
| --- | --- | --- |
| When | 200 followers, under the cutoff | A celebrity past the cutoff |
| Writes | 200 timeline rows | 1, the post stored once |
| Read | The timeline is already filled | The reader pulls and merges |
| Cost | The write grows with followers | The read does work on each open |
| Mistake | Using this fanout for a large author | Running write and pull on one post |

Which path should you pick? When followers are under the cutoff, fan out on write. The read stays cheap. Past the cutoff, store once and pull on read. Do not run both on one post. 200 and 1 are lesson inputs. Change them and the print changes.

## Example

First the small fanout. Then the celebrity pull. The guess is 200, then 1.

```java SmallFanout.java run
public class SmallFanout {
    public static void main(String[] args) {
        // 200 followers, one timeline row each
        int followers = 200;
        System.out.println(followers);
    }
}
```

**Expected output**

```output
200
```

```java CelebrityPull.java run
public class CelebrityPull {
    public static void main(String[] args) {
        // past the cutoff the post is stored once and pulled
        int writes = 1;
        System.out.println(writes);
    }
}
```

**Expected output**

```output
1
```

`SmallFanout` has followers at 200 and prints that same number. In the story of this lesson each follower gets one timeline row. So 200 means 200 writes. The program does not keep a separate variable for rows. The comment says: 200 followers, one timeline row each.

`CelebrityPull` holds writes at 1. Past the cutoff the post is stored once. A copy is not written into every timeline. The print is 1. The reader pulls it later. That pull is not in this print. The print is only the store count.

Compare 200 with 1. On the write path the cost is the followers. On the pull path the cost is 1 store, and the read merges. This is not a claim that a real feed measured the number. If the followers were 50, the print would be 50. If they were 40, the print would be 40.

## Common mistakes

- Calling 200 rows a measured fanout from a real feed.
- Writing a row for every follower even for a celebrity.
- Running write fanout and pull together past the cutoff, so the post repeats.
- Treating 200 itself as the cutoff, when it is the input for the small author.
- Stating a product's internal fanout as if it were written here.
- Calling the pull "the read is free." The read still has to merge.

## Summary

- **Write fanout.** 200 followers mean 200 timeline rows. `SmallFanout` prints 200.
- **Pull.** Past the cutoff the post is stored once. `CelebrityPull` prints 1.
- **Read.** A small timeline is already filled. A large post is pulled and merged by the reader.
- **One path.** Do not run write and pull on one post, or the row repeats.
- **Assumption.** 200, 50, 40, and 1 are lesson inputs. This is not the inside of a real feed.

## Practice

1. On fanout on write, how many timeline rows do 200 followers produce?

:::answer
200. `SmallFanout` prints the followers, and in this lesson each follower has one row. This is not a measured count from a product. If the followers were 40, the rows would be 40. If they were 50, the rows would be 50. The cost on write stays equal to the followers.
:::

2. How many times is a celebrity post stored past the cutoff?

:::answer
1. `CelebrityPull` prints writes of 1. The post stays once, and the reader pulls it. A copy is not made for every timeline. Do not add write fanout on that same post, or the 200 rows come back.
:::

## Interview Q&A

:::qa
What is the difference between fanout on write and fanout on read?
---
Fanout on write puts one row into each follower timeline when the post is saved. In this lesson 200 followers mean 200 rows, and `SmallFanout` prints 200. The read is cheap because the list is already built. Fanout on read keeps the post once. `CelebrityPull` prints 1. When the reader arrives, they pull it and merge it with their list. The write stays cheap. The read does more work.
:::

:::qa
Why is there a cutoff?
---
When the followers are many, writing a row into every timeline gets expensive. Past the cutoff you choose pull: one store, many reads. This cutoff is not a measured limit from a product. In this chapter 200 is still the input of the small write path. The celebrity is 1 in a separate program. If the followers are 50 or 40, the rows are that same count. If you choose your own cutoff outside the lesson, the number of rows changes. The rule inside is this: one path per author.
:::

:::qa
Why not both paths on one post?
---
If a row was written and the same post is then pulled, the timeline has two copies. A sort does not clean that repeat until you remove it by id. So past the cutoff, stop the fanout and leave only the pull. For a small author, keep the pull closed and leave only the rows. Hybrid does not mean both on every post. It means one path based on the size of the author. Do not build 1 store and 200 rows together.
:::

:::qa
Is this the design of a real feed?
---
No. There is no claim here about a product worker, a cache, or a cutoff. The lesson prints two numbers: 200 timeline rows on the small fanout, and 1 store when the post is pulled. 50 and 40 are only there to show that rows equal followers. Say that in an interview, and do not invent the inside. Change the number and the print changes. The point does not: a small author on write, a large author on read.
:::
