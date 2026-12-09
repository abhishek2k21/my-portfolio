---
title: News feed
slug: news-feed
section: system-design
description: Two hundred followers mean 200 timeline rows on write, and past the cutoff a celebrity post is stored once and pulled.
tags: [fanout, timeline, pull]
template: concept
code: java
---

## Why it matters

A new post has to reach followers. That is the job of a feed. If you write a row into every follower timeline, 200 followers means 200 writes. The same path for an author past the cutoff makes the write very large. An interviewer wants fanout on write and fanout on read. Where you will see this in a real job: a small author and a large author are not stored the same way. The lesson assumption is 200 followers, 200 rows, and past the cutoff the post is stored once and the program prints 1. This is not the inside of a real feed.

## Definition

Fanout is how a new post shows up on a screen. Fanout on write puts one row into each follower timeline when the author posts. Fanout on read stores the post once and pulls it when the reader arrives.

Think of pigeonholes. Dropping a note into 200 holes is the write. Pinning one note on a board, and letting people walk up to read it, is the pull.

A tiny example: 200 followers, 200 rows. Past the cutoff, writes are 1.

## How it works

### A small author, fanout on write

`SmallFanout` sets followers to 200 and prints 200. In this lesson each follower timeline gets one row, so the writes are 200 too. The read looks cheap, because the timeline is already a list. The reader arrives, reads their list, and the work is done. The effort already happened when the post was written.

The write grows with the followers. 200 is still a small input. Do not treat it as a follower count from a company. If there were 50 followers, there would be 50 rows. The program prints the number in the variable. The point is that on the write path the cost equals the followers, one row each, in this assumption.

There is a duplicate to fear. If the same post is written into timelines and also pulled on read, it shows twice. For the small author you keep the pull path off. Only the rows.

### Pull past the cutoff

When an author is past the cutoff, writing a row for every follower gets expensive. `CelebrityPull` sets writes to 1 and prints 1. The post is stored once. The reader reads their own timeline, and also pulls recent posts from authors past the cutoff, then merges them. The write stays at 1. The read does more work.

The cutoff is a lesson choice, not a follower limit measured on a product. In this chapter the author at 200 is still on the write path, and the celebrity program prints 1 on its own. Do not turn 200 into the cutoff unless the lesson says so. The two programs are two cases. One is the small fanout. One is the pull.

The merge is by time. Take the rows from your timeline and the pulled celebrity posts and lay them into one page. The sort key should be unique, or one post that arrives from both places will show twice. That is why, past the cutoff, you do not also fan that author out. Only the pull. Otherwise the 1 write comes with 200 rows as well, and the design pays both costs.

### What this does not claim

This is not the inside of a feed that is running somewhere. Not a product cutoff, not its cache, not its fanout worker. In an interview, say a small author fans out on write, a large author is pulled on read, and the cutoff is an assumption. Do not draw the inside. What the program prints is the number: 200 rows, or 1 store.

The read is expensive when many celebrity posts have to be pulled on every page. The write is expensive when the fanout runs across many followers. That is why the hybrid exists. One path does not fit both authors. Keep 200 and 1 because they are the two cases in this lesson, not points on a dashboard.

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

Which path? Under the cutoff, fan out on write, and the read is cheap. Past the cutoff, one store, and a pull on read. Do not run both on one post. 200 and 1 are lesson inputs. Change them and the print changes.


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

`SmallFanout` sets followers to 200 and prints that. In the story of this lesson each follower gets one timeline row, so 200 means 200 writes. The program does not keep a separate variable for rows. The comment says: 200 followers, one timeline row each. `CelebrityPull` sets writes to 1. Past the cutoff the post is stored once, not copied into every timeline. The print is 1. The reader pulls it later. That pull is not in the print. The print is only the count of the store.

Compare 200 with 1. On the write path the cost is the followers. On the pull path the cost is 1 store, and the read merges. This is not a claim that a real feed measured these numbers.


## Common mistakes

- Calling 200 rows a measured fanout from a real feed.
- Still writing a row for every follower when the author is a celebrity.
- Running both write fanout and pull past the cutoff, so the post shows twice.
- Treating 200 as the cutoff, when it is the input for the small author.
- Describing the inside of a product fanout as if it were written here.
- Calling the pull "the read is free." The read still has to merge.

## Summary

- **Write fanout.** 200 followers means 200 timeline rows. `SmallFanout` prints 200.
- **Pull.** Past the cutoff the post is stored once. `CelebrityPull` prints 1.
- **Read.** A small timeline is already filled. A large post is pulled and merged by the reader.
- **One path.** Do not run write and pull on one post, or the row shows twice.
- **Assumption.** 200 and 1 are lesson inputs. They are not the inside of a real feed.

## Practice

1. How many timeline rows does fanout on write create for 200 followers?

:::answer
200. `SmallFanout` prints the followers, and in this lesson each follower has one row. This is not a count measured on a product. If there were 40 followers, there would be 40 rows. The cost on the write stays equal to the followers.
:::

2. How many times is a celebrity post stored past the cutoff?

:::answer
Once. `CelebrityPull` prints writes 1. The post stays once, and the reader pulls it. A copy is not written into every timeline. Do not also fan that post out on write, or the 200 rows come back.
:::

## Interview Q&A

:::qa
What is the difference between fanout on write and fanout on read?
---
Fanout on write puts one row into each follower timeline when the post is created. In this lesson 200 followers means 200 rows, and `SmallFanout` prints 200. The read is cheap because the list is already built. Fanout on read stores the post once. `CelebrityPull` prints 1. When the reader arrives, they pull it and merge it with their list. The write stays cheap, and the read does more work.
:::

:::qa
Why is there a cutoff?
---
When the followers are many, writing a row into every timeline gets expensive. Past the cutoff you choose the pull: one store, many reads. This cutoff is not a limit measured on a product. In this chapter 200 is still the input for the small write path, and the celebrity is 1 in a separate program. If you pick your own cutoff outside the lesson, the row count changes. The rule inside is one path for one author.
:::

:::qa
Why not both paths for one post?
---
If the write created a row and the read pulls that same post, the timeline shows two copies. A sort does not clear the duplicate until you remove it by id. So past the cutoff, turn the fanout off and leave only the pull. For the small author, leave the pull off and keep only the rows. Hybrid does not mean both paths on every post. It means one path based on the size of the author.
:::

:::qa
Is this the design of a real feed?
---
No. Nothing here claims a product worker, a cache, or a cutoff. The lesson prints two numbers: 200 timeline rows on the small fanout, and 1 store when the post is pulled. Say that in an interview, and do not draw the inside. Change the number and the print changes. The point does not: a small author on the write, a large author on the read.
:::
