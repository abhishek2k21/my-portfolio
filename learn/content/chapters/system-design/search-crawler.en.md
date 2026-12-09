---
title: Search and web crawler
slug: search-crawler
section: system-design
description: Last fetch at 10, delay 5, clock 12, so the wait is 3 seconds. Postings 2, 5, 5, and 9 point at 3 unique docs.
tags: [crawler, index, politeness]
template: concept
code: java
---

## Why it matters

Read every page at query time and the answer arrives late. Hammer one host without a pause and that host will stop you. An interviewer asks for a web search. This lesson is our own model, and it is not the inside of a search company. Where you'll see this in a real job: a crawler fetches pages and a searcher answers a query, and those are not the same loop. In this lesson the last fetch was at second 10, the delay is 5, and the clock is 12, so you still wait 3 seconds. Postings 2, 5, 5, and 9 point at 3 unique docs. This is not a crawl delay measured on a product.

## Definition

A crawler fetches pages, and a searcher answers a query. The URL frontier is the queue of addresses still to fetch. Politeness means you do not hammer one host: robots.txt says what you may fetch, and a delay says how long to wait. Dedup means a URL already seen is not fetched again. An inverted index maps a word to the documents that contain it, so a query does not scan every page.

Think of the word list at the back of a book. You do not turn every page to find one word. The list at the back names the page. The to-do list in front is the addresses you still have to visit.

A tiny example: last fetch at 10, delay 5, clock at 12, wait 3. Postings 2, 5, 5, and 9 are four mentions and 3 unique docs, because 5 shows up twice.

## How it works

### The frontier, politeness, and dedup

The frontier is a queue. The fetcher takes one address from it and brings the page back. Politeness does not hit one host in a tight loop. robots.txt says which path may be fetched and which path may not. The delay is separate. It says how long until the next fetch. `HostWait` sets last to 10, delay to 5, and now to 12. The wait is `last + delay - now`, which is 10 + 5 - 12, and that is 3. You still wait 3 seconds. If now were 15, the wait would be 0, and a fetch would be allowed now. At now 16 the same arithmetic gives -1. The file does not guard a negative. A late clock would print a negative. A real crawler treats a negative as 0, which means a fetch is allowed now. The program does not run that guard. The print is 3 because now is 12.

Dedup keeps the frontier small. A URL that has already arrived must not go back on the queue. Otherwise the same page is fetched twice, and the host is hit twice, even after the politeness delay. A seen URL is already in the index, or it is already waiting on the frontier. A third copy does not help.

### The inverted index

Scanning every page at query time is expensive, because the number of pages is larger than the question. An inverted index goes from a word to documents. Postings are the list for that word. In this lesson the postings are 2, 5, 5, and 9. There are four mentions. 5 appears twice, so the unique docs are 3: 2, 5, and 9. `DocHits` builds a seen array of length 10, and docs starts at 0. At doc 2, seen is empty, so fill it and docs becomes 1. At doc 5, seen is empty, so docs becomes 2. Doc 5 arrives again, seen is filled, so skip. At doc 9, seen is empty, so docs becomes 3. The print is 3. The length 10 is a limit of this lesson. An id of 10 or more does not fit in this toy. A real index does not keep an array that small. The ids here are 2, 5, and 9, all under 10.

That is the split between a scan and an index. A scan opens every document. An index goes straight to the documents whose ids are in the postings. Query time follows that word's list, not the full count of pages.

### A rank that is not a production ranker

Ranking in this lesson is the unique-doc count. `DocHits` prints 3. This is not a full score. A real rank adds term frequency and other signals later. Say that plainly. Do not pretend this count is a production ranker. Term frequency would notice that doc 5 contains the word twice. This program counts doc 5 once, so the second posting does not raise the count.

The frontier is touched while fetching. The inverted index is touched at query time. Do not make them one list. A query does not belong on the frontier, and this program only counts the list for one word.

:::diagram
title: The path from the frontier to the index
caption: The frontier holds addresses still to fetch. The fetcher brings one page. The robots check applies the delay and the permission, and the inverted index maps a word to documents.
lane: frontier | fetcher | robots check | inverted index
:::

| | frontier | inverted index |
| --- | --- | --- |
| What it is | The queue of addresses still to fetch | A map from a word to documents |
| What it stores | URLs that have not been seen | Postings, such as 2, 5, 5, 9 |
| When you touch it | When the crawler wants the next page | When a person asks a query |
| Cost | A delay on the host, here 3 seconds | No full scan at query time |
| Common pitfall | Hammering one host without a pause | Calling the unique count a full rank |

Which one should I pick? While addresses are still waiting, the frontier. When a person types a query, the inverted index. Do not walk the frontier to answer a query, and do not put the question on the frontier. The unique-doc count is the rank in this lesson, not a production score.

## Example

The wait first. Then the unique docs. Guess: 3, then 3.

```java HostWait.java run
public class HostWait {
    public static void main(String[] args) {
        // last fetch at 10, delay 5, clock is 12
        int last = 10;
        int delay = 5;
        int now = 12;
        int wait = last + delay - now;
        System.out.println(wait);
    }
}
```

**Expected output**

```output
3
```

```java DocHits.java run
public class DocHits {
    public static void main(String[] args) {
        // postings for one word, count unique document ids
        int[] postings = {2, 5, 5, 9};
        int[] seen = new int[10];
        int docs = 0;
        for (int doc : postings) {
            if (seen[doc] == 0) {
                seen[doc] = 1;
                docs += 1;
            }
        }
        System.out.println(docs);
    }
}
```

**Expected output**

```output
3
```

`HostWait` sets last to 10, delay to 5, and now to 12. The wait is 10 + 5 - 12, which is 3. The print is 3. There is no guard against a negative on that line. `DocHits` keeps postings 2, 5, 5, and 9, and builds seen from 10 zeros. At doc 2, seen is empty, so docs becomes 1. At doc 5, seen is empty, so docs becomes 2. The same 5 arrives again, seen is filled, so it is skipped. At doc 9, seen is empty, so docs becomes 3. The print is 3. There were four mentions and three unique docs, because 5 arrived twice. This 3 is not a production rank.

Try it yourself. If now is 16, what is the wait once a negative is guarded? The file prints 3, because now is 12.

:::answer
With a guard, now 16 waits 0, because 10 + 5 - 16 equals -1 and a negative is treated as 0. The file does not guard a negative. A late clock would print a negative, and at now 16 that print is -1. A real crawler treats a negative as 0, which means a fetch is allowed now. The file keeps now at 12, so the print is 3.
:::

## Common mistakes

- Fetching one host again and again with no delay.
- Putting a URL that was already seen back on the frontier.
- Scanning every page at query time, instead of using an inverted index.
- Calling the unique-doc count a production ranker. It is only 3 docs.
- Treating a negative wait as the right print of this file. The file does not guard it.

## Summary

- **Wait.** Last fetch at 10, delay 5, clock 12, so `HostWait` prints 3.
- **Politeness.** robots.txt states the permission, and the delay states the time until the next fetch.
- **Dedup.** A URL already seen does not go back on the frontier.
- **Index.** Postings 2, 5, 5, and 9 are four mentions and 3 unique docs, and the print is 3.
- **Rank.** This is a unique-doc count. Term frequency and the other signals come later.

Next comes the payment system. Search can rank a result twice and the user only sees a duplicate. A payment that runs twice charges the user twice, so the next chapter keeps a ledger and an idempotency key.

## Practice

1. Why does `HostWait` print 3?

:::answer
The last fetch was at second 10, the delay is 5, and now is 12. 10 + 5 - 12 equals 3. You still wait 3 seconds. If now were 15, the wait would be 0. The file does not guard a negative, so a late clock prints a negative. A real crawler treats that as 0.
:::

2. Why is `DocHits` 3 when there are four postings?

:::answer
In 2, 5, 5, and 9, the id 5 arrives twice. The unique docs are 2, 5, and 9, and the count is 3. The second 5 is term frequency, and this program does not add it into the rank. This is not a production score. A real rank adds more signals later.
:::

## Interview Q&A

:::qa
Why is the politeness wait 3 seconds?
---
The last fetch was at second 10, the delay is 5, and the clock is 12. `HostWait` computes 10 + 5 - 12 and prints 3. You do not hit that host yet. robots.txt separately says which path may be fetched. The delay is only the time between fetches you are allowed to make. At now 16 the file would print -1, because there is no guard. A real crawler treats a negative as 0. This delay of 5 is a lesson assumption.
:::

:::qa
How is an inverted index different from a scan?
---
A scan opens every page, at query time. An inverted index maps a word to the documents that contain it. Postings 2, 5, 5, and 9 take you straight to those ids. The time follows that list, not the whole library. The frontier is not part of this answer. The frontier is the queue the crawler uses to fetch the next page. Do not put a query on that queue.
:::

:::qa
Why are there 4 mentions and 3 unique docs?
---
The postings are 2, 5, 5, and 9. There are four numbers, and 5 appears twice. `DocHits` writes an id into seen the first time and skips it the second time. The print is 3: docs 2, 5, and 9. The second 5 is term frequency. This lesson does not add that frequency into the score. That is why the count is 3, not 4. The array length 10 is a limit of this toy.
:::

:::qa
Why is this count not a production ranker?
---
The rank in this lesson is a count of unique documents, not a full score. A real rank adds term frequency, such as the word appearing twice in doc 5, and it adds other signals later. `DocHits` does not count the second mention. Say it plainly in an interview: 4 mentions, 3 unique docs, and no score yet. Do not call this 3 the ranker of a search product. This is our own model.
:::
