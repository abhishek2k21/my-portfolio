---
title: News feed
slug: news-feed
section: system-design
description: Fanout-on-write creates 200 timeline rows for 200 followers, while past the cutoff a celebrity post is stored once and pulled on read.
tags: [fanout, timeline, pull]
code: none
---

## Why it matters

A new post has to reach followers quickly — that is the core job of a news feed. If you write a row into every follower's timeline, write cost scales linearly with follower count. Past a cutoff, that same write path overwhelms workers for celebrity authors. In production, small authors and large authors are not handled the same way. An interviewer expects fanout-on-write, fanout-on-read, and a hybrid cutoff. In this lesson, `200` followers mean `200` timeline rows, and past the cutoff the store is `1`.

## Definition

Fanout-on-write writes one timeline row for each follower as soon as a post is published. Reads are cheap because each timeline list is pre-built, but writes scale with followers (`200` followers = `200` writes). Fanout-on-read (pull) stores the post once (`1` write), and the reader pulls and merges fresh posts when opening their feed.

A hybrid feed combines both: authors below the follower cutoff use the write path, while celebrity authors above the cutoff use the pull path. Never run both paths for the same post, or the timeline shows duplicate entries. At read time, the feed service merges the reader's pre-built timeline rows with pulled celebrity posts using a unique post ID and timestamp cursor so scrolling across pages stays consistent even as new posts arrive.

| | Fanout-on-write | Pull-on-read |
| --- | --- | --- |
| When | `200` followers, below cutoff | Celebrity past the cutoff |
| Writes | `200` timeline rows | `1` post row stored once |
| Read | Timeline is already populated | Reader pulls and merges at read time |
| Cost | Writes grow with follower count | Reads do merge work on every open |

## Example

Brute is running fanout-on-write for every author. Writing `200` rows for `200` followers is fine, but a celebrity with 10 million followers triggers `10,000,000` timeline writes on a single post and stalls the fanout queue.

Better is running pull-on-read for every author. Writes drop to `1`, yet a user following 500 small authors forces the read path to query and merge 500 timelines on every feed refresh.

Optimal is a hybrid fanout: below the cutoff (`200` followers) fan out on write (`200` rows), and above the cutoff store `1` post and pull on read.

:::diagram
title: A small fanout writes a row each
caption: Two hundred followers each get one timeline row when the author posts, while past the cutoff a celebrity post is stored once and pulled on read.
lane: author | fanout writer | reader timeline
:::

The hybrid fanout cutoff and timeline cache policy in YAML:

```yaml
news_feed_policy:
  celebrity_follower_cutoff: 10000
  small_author_sample_followers: 200
  timeline_cache_max_items: 500
  fanout_mode:
    below_cutoff: push_to_follower_timelines
    above_cutoff: store_once_pull_on_read
```

A `GET /v1/feed` response merging the precomputed timeline with a pulled celebrity post:

```json
{
  "user_id": "u_88",
  "items": [
    {"post_id": "p_902", "author_id": "celeb_1", "source": "pull_on_read", "ts": 1712000500},
    {"post_id": "p_899", "author_id": "friend_4", "source": "pushed_timeline", "ts": 1712000410}
  ],
  "next_cursor": "1712000410_p_899"
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Small author writes | `200` followers × `1` timeline row | `200` writes per post |
| Celebrity writes | Author above cutoff | `1` post write (pull on read) |
| Writes saved (celebrity) | `1,000,000` followers -> `1` store | `999,999` writes avoided |
| Timeline entry size | `64 B` (`post_id + author_id + ts`) | `32 KB` per 500-item user cache |
| Hybrid read merge | `1` Redis timeline + `3` celebrity pulls | Merged top 20 items in ~15 ms |

## Dry run

Suppose a small author (`200` followers) publishes post `p_899`. Because their follower count is below the cutoff, the fanout worker pushes `p_899` into each follower's Redis timeline list — `200` writes total. Next, a celebrity (`celeb_1`) publishes post `p_902`. Above the cutoff, the system writes `1` post row and skips fanout. When user `u_88` opens their feed, the server fetches their pre-filled timeline (`p_899`), pulls `p_902` from followed celebrities, deduplicates by `post_id`, merges by timestamp, and returns the top 20 items cleanly.

## Common mistakes

- Treating `200` rows as a measured fanout from a live social network; it is a lesson input.
- Pushing timeline rows to every follower even for celebrity authors.
- Running both write fanout and pull-on-read for the same post, creating duplicate feed items.
- Mistaking `200` for the celebrity cutoff itself when it represents a small author.
- Assuming pull-on-read is free; read-time querying, merging, and deduplication carry latency cost.

## Summary

- **Fanout-on-write.** `200` followers produce `200` timeline rows, keeping reads fast because lists are pre-built.
- **Pull-on-read.** Past the cutoff, a post is stored once (`1` write) and merged at read time.
- **Hybrid rule.** Small authors use the write path; celebrity authors use the read/pull path.
- **No double path.** Never push and pull the same post, or duplicates appear in the feed.
- **Scale trade-off.** Write fanout spends worker/storage IOPS; pull spends read-time query and merge latency.

## Practice

1. How many timeline rows does fanout-on-write create for a small author with `200` followers, and what about `50` followers?

:::answer
`200` timeline rows for `200` followers, and `50` rows for `50` followers. On the write path, write cost scales directly with follower count.
:::

2. How many times is a celebrity post stored past the cutoff, and how does it reach readers?

:::answer
It is stored `1` time in the author's posts store. When a follower opens their feed, the server pulls recent celebrity posts and merges them with the follower's pushed timeline.
:::

3. What bug occurs if both fanout-on-write and pull-on-read run on the same post?

:::answer
The same post arrives from both the pre-filled timeline and the celebrity pull, causing duplicate entries in the feed while paying both write and read costs.
:::

## Interview Q&A

:::qa
What is the core trade-off between fanout-on-write and fanout-on-read?
---
Fanout-on-write writes `1` row per follower at publish time (`200` followers = `200` writes), making feed reads instant. Fanout-on-read stores the post once (`1` write) and queries followed authors at read time, making writes cheap and reads more expensive.
:::

:::qa
Why does a hybrid feed use a follower cutoff for celebrities?
---
Running fanout-on-write for an author with 1,000,000 followers turns one post into `1,000,000` timeline writes and clogs fanout queues. Routing authors above the cutoff to pull-on-read keeps their write cost at `1`.
:::

:::qa
How do you prevent duplicate items and pagination drift during read-time merge?
---
Assign each author strictly to either push or pull, deduplicate by `post_id` during the merge step, and use `(timestamp, post_id)` cursor pagination so scrolling never repeats or skips posts.
:::

:::qa
How do you avoid wasting fanout writes on inactive followers?
---
Skip pushing timeline entries into warm caches for users who have not logged in for 30 days. When an inactive user returns, hydrate their timeline lazily from recent posts.
:::

:::qa
Why are Redis sorted sets a common choice for pushed timelines?
---
Redis `ZADD` stores `post_id` keyed by timestamp score and `ZREVRANGE` fetches the latest K items in `O(log N + K)` time, keeping precomputed timeline reads fast in memory.
:::

:::qa
How do you handle an author whose follower count oscillates near the celebrity cutoff?
---
Use a hysteresis band (for example, promote to pull-on-read at 10,000 followers and demote only below 8,000) so the author does not flip paths repeatedly, and apply the new path only to future posts while older posts age out naturally.
:::

:::qa
Why should ranking and hydration happen at read time rather than write time?
---
Pre-built timelines store only compact `(post_id, author_id, timestamp)` tuples (`64 B`). Hydrating post text, media URLs, and like counts at read time avoids updating millions of timeline copies whenever a post is edited or liked.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis pages behind this course.

1. [Redis Sorted Sets for timelines](https://redis.io/docs/latest/develop/data-types/sorted-sets/)
2. [Amazon DynamoDB feed design patterns](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-modeling-nosql.html)
3. [Amazon SQS fanout workers](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [PostgreSQL keyset/cursor pagination](https://www.postgresql.org/docs/current/queries-limit.html)
5. [HTTP Cache-Control (RFC 9111)](https://www.rfc-editor.org/rfc/rfc9111.html)
6. [MDN HTTP pagination and caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)
