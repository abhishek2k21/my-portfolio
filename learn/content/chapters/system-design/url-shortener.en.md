---
title: URL shortener
slug: url-shortener
section: system-design
description: One hundred million codes need a base-62 length of 5. A cache hit is one hop. A miss is two hops.
tags: [url, redirect, base62]
template: concept
code: java
---

## Why it matters

A short link is a first interview case. The API is small and the numbers are clear. An interviewer asks for the short code, the redirect, and the storage arithmetic. Where you'll see this in a real job is a short code on a poster. The click goes to the store. This chapter does not assume a company's traffic. The lesson assumption is 100 million codes. `Base62Length` prints 5. `RedirectHops` prints 1 and then 2. The first number is the length of the code. The second is a count of hops.

## Definition

A URL shortener swaps a long URL for a short code. On a click it sends the caller back to the long URL. The set of codes must be large enough that the codes do not run out.

The alphabet is digits, small letters, and capital letters. The size is 62. The length grows until the set is no longer smaller than the need. The need in this lesson is 100 million. The program prints 5. A shorter length does not fit in the set.

The small arithmetic has two parts. Length 5 is characters of the code. On the redirect a cache hit is 1 hop. A miss is 2 hops, because the store is asked too. This is not a company's traffic.

## How it works

### Length

At length 1 there are 62 codes. At length 2 there are 62 times 62. The program multiplies by 62 until the space is no longer smaller than the need. Each multiply adds one to the length. The need is `100_000_000`. At four the space is 14,776,336. That is smaller than 100 million. At five the space is 916,132,832. That is larger than the need. The print is 5. You can also write 14,776,336 as 14776336. It is the same number.

This is not a proof that a collision is impossible. It only says the size of the set is larger than the need. If two writers pick the same code, the store has to reject one. The program in this chapter does not run that race.

Whether the code is random or an increment, the length arithmetic stays the same. With random, a collision shows up sooner as the set fills. With an increment, the length is predictable. Someone can guess the next code. The trade-off is this. Random hides the next code and needs a reject. An increment is direct and can be guessed. Length 5 is enough for both at this need.

### Redirect

`RedirectHops` prints 1 on a hit. It prints 2 on a miss. A hit means the long URL for the code is in the cache. One hop, only as far as the cache. On a miss there is a second hop to the store after the cache. The program does not know the store's name. It counts. A 302 redirect sends the client to the long URL. That can be a third network hop, from the client to the destination. This program does not count it. The hop here is inside the service. The cache, and the cache plus the store.

The API is two calls. `POST /links` takes the long URL in the body and returns a code. `GET /{code}` returns 302 and `Location`. The code is the lesson size of 5 characters. It is part of the path. The data model is one row. Code, long URL. The user id is not in this chapter. Analytics is a later column. Do not add it to the first row. Otherwise every click becomes a write and the read path gets heavy.

:::diagram
title: A short code finds the long URL
caption: The client asks with the code. A hit answers from the cache. A miss also reads the store, then the client is sent to the long URL.
lane: client | redirect | cache
lane: redirect | store
:::

| | random code | increment |
| --- | --- | --- |
| What it is | Any free code | The next number, written in base 62 |
| Syntax | Reject when the code is already taken | A counter in the store |
| When to use | When the next code should stay hidden | When guessing is acceptable |
| Speed or memory | A retry on collision | One counter, which can get hot |
| Common pitfall | Retries rise as the set fills | The next code is guessable from the public counter |

Which one should you pick? In this lesson length 5 is enough for both, on the assumption of 100 million. On a public poster random is the right pick, because an increment reveals the next code. An increment is fine for an internal admin link. Change the need to 10 million and length four is enough. Four powers of 62 are about 14.8 million. That is larger than 10 million. The 5 from 100 million does not apply to that new need.

## Example

First the length. Then the hops. The guess is 5, then 1 and 2.

```java Base62Length.java run
public class Base62Length {
    public static void main(String[] args) {
        // lesson assumption: 100 million codes, alphabet size 62
        long need = 100_000_000L;
        long space = 1;
        int len = 0;
        while (space < need) {
            space *= 62;
            len++;
        }
        System.out.println(len);
    }
}
```

**Expected output**

```output
5
```

```java RedirectHops.java run
public class RedirectHops {
    public static void main(String[] args) {
        // a cache hit is one hop; a miss also asks the store
        int hit = 1;
        int miss = hit + 1;
        System.out.println(hit);
        System.out.println(miss);
    }
}
```

**Expected output**

```output
1
2
```

Four powers of 62 give 14,776,336. That is 14776336. It is smaller than 100 million, so the loop runs one more time. The fifth power is 916,132,832. It is larger than the need. The length is 5. The hit is 1. The miss adds the store hop. 2. The 302 from the client to the destination is not in this count. In the diagram the client, the redirect, the cache, and the store are separate boxes. Do not merge them into one box.

Try it yourself. If the need is 10 million, what is the length?

:::answer
Four powers of 62 are about 14.8 million, which is larger than 10 million. The loop stops at four. The length is 4. The 5 from 100 million does not apply to this new need.
:::

## Common mistakes

- Calling length four of 62 enough for 100 million. The space 14,776,336 falls short.
- Calling 5 the length of some product. It is the result of a lesson assumption. At a need of 10 million the length is 4.
- Treating a hit and a miss as the same hop. The miss reaches the store. The print is 1 then 2.
- Writing every click onto the long URL row. The read path gets heavy. Analytics should go to a separate stream.
- Treating an increment code as private. The next value can be guessed. The public counter shows the next code.
- Merging the client, the redirect, the cache, and the store into one box in the diagram. The hit and the miss are different paths.

## Summary

- Length 5, for 100 million codes and an alphabet of 62. The space at length four, 14,776,336, falls short.
- At five there are 916,132,832 codes, more than the need. This does not make a collision impossible. It makes the set larger than the need.
- A cache hit is 1 hop. A miss is 2 hops, because the store is asked too. The client's 302 is not in this count.
- POST `/links` creates the code. GET `/{code}` sends the caller to the long URL with 302 and Location.
- Change the need and the length changes. At 10 million the length is 4. Do not memorize 5.

The next chapter that is already written looks at hits and misses through a TTL and a delete. Here the count was hops. There the count will be ticks.

## Practice

1. Why is `Base62Length` not 4?

:::answer
62 to the power 4 is 14776336, which is smaller than 100 million. That same space is 14,776,336. The loop runs while the space is smaller than the need, so the length goes to 5. At five, 916,132,832 is larger than the need.
:::

2. Why is the second line of `RedirectHops` 2?

:::answer
A miss also reads the store after the cache. A hit is only the cache, 1. A miss adds one hop. The final 302 to the client is not in this count. That is a separate hop to the destination.
:::

## Interview Q&A

:::qa
How do you work out the length of a short code?
---
The alphabet size is 62. The need is a lesson assumption, here 100 million, or `100_000_000`. Base62Length multiplies the space by 62 while it is smaller than the need. At four the space is 14,776,336, which is 14776336, and it is short. At five it is 916,132,832, more than 916 million. The print is 5. This does not make a collision impossible. It only makes the set larger than the need.
:::

:::qa
What does each side lose between a random code and an increment?
---
Random hides the next code and needs a reject on a collision. As the set fills, retries rise. An increment is one counter, direct, and the next code can be guessed from the public value. Length 5 is enough for both at this need. Random on a public poster. An increment can work for an internal link. The counter can get hot.
:::

:::qa
Why is there a cache on the redirect?
---
If every click reaches the store, the read path gets hot. RedirectHops counts a hit as 1 hop and a miss as 2. The cache can show an old URL if the long URL changed. The TTL is the same trade-off the previous chapter showed with the stale window. Do not write analytics on this read. The 302 sends the client to the destination, and that hop is not in this count.
:::

:::qa
What does the first row in the data model hold?
---
The code and the long URL. The user id and the click count are later columns. A click count becomes a write on every GET and slows the redirect. Send it on a separate stream, not in this row. GET returns 302 and a Location header. POST `/links` returns a new code. The code is the lesson size of 5 characters.
:::

:::qa
Where does 100 million come from?
---
It is a lesson assumption, in the comment on the program. It is not a measured count from a company. The need is `100_000_000`. Change the need to 10 million and four powers of 62 are enough, about 14.8 million, length 4. A person who memorized 5 without the need will be wrong on the next assumption. Five applies only while the need is 100 million.
:::
