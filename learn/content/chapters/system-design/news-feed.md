---
title: News feed
slug: news-feed
section: system-design
description: 200 followers pe fanout-on-write 200 timeline rows likhta hai, jabki cutoff ke baad celebrity post 1 baar store hokar read pe pull hoti hai.
tags: [fanout, timeline, pull]
code: none
---

## Why it matters

Nayi post followers tak pahunche, yeh feed ka kaam hai. Har follower ki timeline mein row likh doge to write cost followers ke barabar hoti hai. Cutoff se bade celebrity author pe wahi tarika bahut mehnga ho jaata hai. Asli job mein chhota author aur bada author ek jaise store nahi hote. Interviewer fanout-on-write, fanout-on-read, aur hybrid cutoff maangta hai. Is lesson mein `200` followers ka matlab `200` timeline rows hain, aur cutoff ke baad store `1` hai.

## Definition

Fanout-on-write ka matlab hai post publish hote hi har follower ki timeline mein ek row likhna. Read sasti hoti hai kyunki timeline list pehle se bani hoti hai, par write followers ke saath badhti hai (`200` followers = `200` writes). Fanout-on-read (pull) ka matlab hai post ko sirf ek jagah store karna (`1` write), aur reader ke feed kholne pe un posts ko pull karke merge karna.

Hybrid feed dono ko milata hai: cutoff se neeche wale authors write path pe rehte hain, aur cutoff se upar wale celebrity authors pull path pe jaate hain. Ek hi post pe dono raste mat chalao, warna timeline mein duplicate copy dikhegi. Read ke waqt reader apni pre-built timeline rows aur pulled celebrity posts ko unique post ID aur timestamp se merge karta hai.

| | Fanout-on-write | Pull-on-read |
| --- | --- | --- |
| Kab | `200` followers, cutoff se neeche | Celebrity cutoff se upar |
| Writes | `200` timeline rows | `1` post row stored once |
| Read | Timeline pehle se bhari hai | Reader pull karke merge karta hai |
| Cost | Write followers ke saath badhti hai | Read har open pe kaam karti hai |

## Example

Brute tarika hai har author pe fanout-on-write chalana. `200` followers pe `200` rows theek hain, par 10 million followers wale celebrity ke ek post pe `10,000,000` timeline writes fanout queue ko jam kar deti hain.

Better tarika hai sabke liye pull-on-read use karna. Writes `1` ho jaati hain, par agar ek reader 500 logon ko follow karta hai to har feed open pe 500 timelines query aur merge karni padti hain.

Optimal tarika hai hybrid fanout: cutoff se neeche (`200` followers) fanout-on-write (`200` rows), aur cutoff se upar sirf `1` write + read-time merge.

:::diagram
title: Chhota fanout rows likhta hai
caption: Do sau followers ki timeline mein ek ek row likhti hai, jabki cutoff ke baad celebrity post ek baar store hoti hai aur reader use pull karta hai.
lane: author | fanout writer | reader timeline
:::

Hybrid fanout cutoff aur timeline cache policy ka YAML contract:

```yaml
news_feed_policy:
  celebrity_follower_cutoff: 10000
  small_author_sample_followers: 200
  timeline_cache_max_items: 500
  fanout_mode:
    below_cutoff: push_to_follower_timelines
    above_cutoff: store_once_pull_on_read
```

`GET /v1/feed` response jo precomputed timeline aur pulled celebrity post merge karta hai:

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

Maan lo chhota author (`200` followers) post `p_899` publish karta hai. Follower count cutoff se neeche hai, isliye fanout worker har follower ki Redis timeline list mein `p_899` push karta hai — kul `200` writes. Ab ek celebrity author (`celeb_1`) post `p_902` publish karta hai. Kyunki woh cutoff se upar hai, system sirf `1` post row store karta hai aur fanout skip karta hai. Jab user `u_88` feed kholta hai, server uski pre-filled timeline (`p_899`) laata hai, followed celebrities se `p_902` pull karta hai, aur timestamp se merge karke top 20 items return karta hai.

## Common mistakes

- `200` rows ko kisi live social network ka measured fanout kehna; yeh lesson input hai.
- Celebrity authors pe bhi har follower ki timeline mein row push kar dena.
- Cutoff ke baad push aur pull dono chala dena, jisse timeline mein post duplicate ho jaaye.
- `200` ko hi celebrity cutoff samajh lena, jabki woh chhote author ka sample hai.
- Pull-on-read ko free samajhna; read path pe merge aur deduplication ka kharch hota hai.

## Summary

- **Fanout-on-write.** `200` followers ka matlab `200` timeline rows hain; read sasti rehti hai kyunki list pehle se bani hai.
- **Pull-on-read.** Cutoff ke baad post `1` baar store hoti hai aur reader open pe pull karke merge karta hai.
- **Hybrid rule.** Chhote authors write path pe aur celebrities read/pull path pe rehte hain.
- **No double path.** Ek post pe push aur pull dono mat chalao, warna duplicate dikhega.
- **Scale trade-off.** Write fanout storage/workers kharch karta hai; pull read-time query/merge latency kharch karta hai.

## Practice

1. `200` followers wale chhote author ke post pe fanout-on-write kitni timeline rows likhta hai, aur `50` followers pe kitni?

:::answer
`200` followers pe `200` timeline rows, aur `50` followers pe `50` rows. Write path pe cost seedhe follower count ke proportional hoti hai.
:::

2. Cutoff se upar wale celebrity author ki post kitni baar store hoti hai, aur reader tak kaise pahunchti hai?

:::answer
Post sirf `1` baar author ke posts table/cache mein store hoti hai. Jab follower apna feed kholta hai, server uski pushed timeline ke saath celebrity ki latest posts pull karke merge karta hai.
:::

3. Ek hi post pe fanout-on-write aur pull-on-read dono saath chalane se kya bug aata hai?

:::answer
Wahi post follower ki pushed timeline mein bhi aayegi aur celebrity pull mein bhi, jisse feed mein duplicate dikhegi aur system dono paths ki cost bharega.
:::

## Interview Q&A

:::qa
Fanout-on-write aur fanout-on-read mein main trade-off kya hai?
---
Fanout-on-write post ke waqt har follower ki timeline mein `1` row likhta hai (`200` followers = `200` writes), isliye feed read instant hoti hai. Fanout-on-read post ko `1` baar store karta hai aur read ke waqt followed authors ko query/merge karta hai, jisse writes sasti aur reads mehngi hoti hain.
:::

:::qa
Hybrid feed mein celebrity cutoff kyun rakhte hain?
---
Ek million followers wale author pe fanout-on-write chalane se ek post `1,000,000` writes banata hai aur fanout workers mein lag aata hai. Cutoff ke upar authors ko pull path pe bhejne se write cost `1` rehti hai.
:::

:::qa
Read-time merge mein duplicate posts aur pagination bugs kaise rokte hain?
---
Har author ko sirf ek path (ya push, ya pull) pe rakhte hain, aur merge step mein `post_id` pe deduplicate karke `(timestamp, post_id)` cursor pagination use karte hain taaki scroll pe items repeat ya skip na hon.
:::

:::qa
Inactive users ke liye fanout-on-write ki waste kaise bachate hain?
---
Jo users pichle 30 days se login nahi hue unki timelines ko warm cache mein push nahi karte. Jab woh wapas aate hain to unki timeline lazy-hydrate ki jaati hai.
:::

:::qa
Redis sorted sets news feed timeline ke liye kyun popular hain?
---
Redis `ZADD` timestamp score ke saath `post_id` store karta hai aur `ZREVRANGE` O(log N + K) mein latest K posts de deta hai, jisse pushed timelines memory mein fast rehti hain.
:::

:::qa
Agar ek author ke followers cutoff ke aas-paas badhte-ghatte rahein to kya karte hain?
---
Author ko fanout-on-write se pull-on-read pe move karte waqt ek hysteresis band (jaise 10,000 pe up aur 8,000 pe down) rakhte hain taaki author baar-baar switch na ho, aur sirf naye posts pe naya path lagate hain.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke pages hain jin pe yeh course khada hai.

1. [Redis Sorted Sets for timelines](https://redis.io/docs/latest/develop/data-types/sorted-sets/)
2. [Amazon DynamoDB feed design patterns](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-modeling-nosql.html)
3. [Amazon SQS fanout workers](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [PostgreSQL keyset/cursor pagination](https://www.postgresql.org/docs/current/queries-limit.html)
5. [HTTP Cache-Control (RFC 9111)](https://www.rfc-editor.org/rfc/rfc9111.html)
6. [MDN HTTP pagination and caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)
