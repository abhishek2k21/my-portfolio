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

A short link is a common first interview case, because the API is small and the numbers are plain. An interviewer asks for the short code, the redirect, and the storage arithmetic. Where you'll see this in a real job: a poster carries a short code and the click reaches a store. This chapter does not claim a company's traffic. The lesson assumption is 100 million codes. `Base62Length` prints 5. `RedirectHops` prints 1 and then 2. The first number is the length of the code. The second is a hop count.

## Definition

A URL shortener replaces a long URL with a short code, and a click sends the caller back to the long URL. The set of codes has to be large enough that the codes do not run out.

Think of a library slip number. The short number is printed on the card. The full title stays on the shelf. The number finds the title. The number is not the book.

A tiny example: 100 million codes, an alphabet of 62, length 5. A shorter length does not fit the set.

## How it works

### The length

The alphabet is digits, lowercase letters, and uppercase letters. The size is 62. Length 1 has 62 codes. Length 2 has 62 times 62. The program multiplies by 62 until the space is no longer smaller than the need, and the length grows by one on each multiply. The need is `100_000_000`. At four, the space is 14,776,336, which is smaller than the need. At five, the space is 916,132,832, which is larger than the need. So the print is 5. This is not a proof that collisions cannot happen. It only says the set is larger than the need. If two writers pick the same code, the store has to reject one of them. This chapter's program does not run that race.

Whether the code is random or an increment, the length arithmetic stays the same. Random shows collisions sooner as the set fills. An increment makes the length predictable, and someone can guess the next code. The trade-off: random hides the next code and requires a reject. An increment is simple and guessable.

### The redirect

`RedirectHops` prints 1 for a hit and 2 for a miss. A hit means the long URL for the code is in the cache, so there is one hop, to the cache. A miss adds a second hop, to the store. The program does not name a product. It counts. A 302 redirect sends the client to the long URL. That can be a third network hop, from the client to the destination, and this program does not count it. The hops here are inside the service: the cache, and the cache plus the store.

The API is two calls. `POST /links` takes the long URL in the body and returns a code. `GET /{code}` returns 302 and a `Location`. The lesson size of the code is 5 characters, part of the path. The data model is one row: code, long URL. A user id is not in this chapter. Analytics is a later column. Do not put it on the first row, or every click becomes a write and the read path gets heavy.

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

Which one should you pick? In this lesson, length 5 is enough for both, at the assumption of 100 million. Random is the better fit for a public poster, because an increment reveals the next code. An increment is fine for an internal admin link.

## Example

The length first. Then the hops. Guess: 5, then 1 and 2.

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

Four powers of 62 give 14,776,336, which is smaller than 100 million, so the loop runs once more. The fifth power is larger than the need, so the length is 5. A hit is 1. A miss adds the store hop and is 2. The redirect from the client to the destination is not in this count.

Try it yourself. What is the length if the need is 10 million?

:::answer
Four powers of 62 are about 14.8 million, which is larger than 10 million. The loop stops at four. The length is 4. The 5 from 100 million does not apply to this new need.
:::

## Common mistakes

- Calling a length of four enough for 100 million. The space is too small.
- Calling 5 a product's length. It is the result of the lesson assumption.
- Treating a hit and a miss as the same hop. A miss also reaches the store.
- Writing every click onto the long-URL row. The read path gets heavy.
- Treating an increment code as private. The next value is guessable.
- Merging the client, the redirect, the cache, and the store into one box.

## Summary

- **Length 5.** For 100 million codes and an alphabet of 62, four characters are too small.
- **Space.** At five, there are 916,132,832 codes, more than the need.
- **Hop.** A cache hit is 1. A miss is 2, because the store is also asked.
- **API.** POST creates a code. GET sends the caller to the long URL with a 302.
- **Assumption.** Change the need and the length changes. Do not memorize 5.

The existing cache chapter looks at hits and misses from the inside.

## Practice

1. Why is `Base62Length` not 4?

:::answer
62 to the power 4 is 14776336, which is smaller than 100 million. The loop keeps going while the space is smaller than the need, so the length reaches 5.
:::

2. Why is the second line of `RedirectHops` 2?

:::answer
A miss reads the store after the cache. A hit is only the cache, so it is 1. A miss adds one hop. The client's final redirect is not in this count.
:::

## Interview Q&A

:::qa
How do you get the length of the short code?
---
The alphabet size is 62. The need is a lesson assumption, here 100 million. Base62Length multiplies the space by 62 while it is smaller than the need. At four, the space is about 14.8 million, which is too small. At five, it is more than 916 million. The print is 5. This does not make a collision impossible. It only makes the set larger than the need.
:::

:::qa
What do you lose with a random code, and with an increment?
---
Random hides the next code and requires a reject on collision. As the set fills, retries rise. An increment is one counter, simple, and the next code is guessable from the public value. Length 5 is enough for both at this need. Use random on a public poster. An increment can serve an internal link.
:::

:::qa
Why is there a cache on the redirect?
---
If every click reaches the store, the read path gets hot. RedirectHops counts a hit as 1 hop and a miss as 2. The cache can show an old URL if the long URL changed. The TTL is the same trade-off the previous chapter showed with the stale window. Do not write analytics on this read.
:::

:::qa
What does the first row hold?
---
The code and the long URL. A user id and a click count are later columns. A click count becomes a write on every GET and slows the redirect. Send that to a separate stream, not onto this row. GET returns 302 and a Location header. POST returns a new code.
:::

:::qa
Where did 100 million come from?
---
It is a lesson assumption, written in the program comment. It is not a measured count from a company. Change the need to 10 million and four powers of 62 are enough, so the length is 4. Someone who remembers 5 without the need will be wrong on the next assumption.
:::
