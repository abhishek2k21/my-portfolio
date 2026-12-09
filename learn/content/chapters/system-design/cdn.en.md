---
title: "Content delivery network"
slug: cdn
section: system-design
description: "Two of five lookups still reach the origin. Six edge hits of a 200 KB file avoid 1200 KB."
tags: ["cdn","edge","origin"]
code: java
---

## Why it matters

A large file is slow when every byte comes from one far machine. A CDN keeps copies of files near the user so the bytes travel a shorter path. The nearby copy is called the edge. The machine that holds the original file is called the origin. A hit means the edge already has the file, so the origin sees no request. A miss means the edge does not have the file, so the request still goes to the origin, and the edge stores the response for the next user. Where you'll see this in a real job: a public image can come from the edge, and a page that prints one user's name should stay off that shared copy.

## Definition

A CDN is copies of files kept near the user so the bytes travel a shorter path. That is the whole idea. The English name is content delivery network, and people shorten it to CDN. The edge is one of those nearby copies. The origin is the source. A cache beside the database is the same hit and miss idea, with the copy in a different place.

This lesson counts the misses with five flags. The flags are true, true, false, true, false. Two of them are false, so the origin count is 2. The other three are edge hits, and the origin sees nothing for those three. `CdnOrigin` prints that 2.

The saved bytes use a second pair of inputs. One file is 200 KB. The edge serves 6 of 8 requests for it. `CdnSaved` multiplies 200 by 6 and prints 1200. That 1200 counts kilobytes the origin did not send in this lesson. It is the product of those two inputs. Change the file size and the 1200 changes with it.

The edge key has to change when the bytes change. A cookie that changes the HTML means one shared object would show one viewer's page to another viewer. A public image can share one key. A page that is different for every logged-in user should skip that shared key. Invalidation means telling the edges to drop an old copy. Many edges hold the file, so a delete takes longer to finish than a delete in one cache beside the app.

The prints to recompute here are 2 and 1200. A memorized 7, or 75, or 140, belongs to a different input. A loop that refuses five writes is a small check. It is a poor picture of a whole cluster.

## Example

Brute means the first plain try: one bigger origin, and a hope that it keeps up with every user. Better means you place a copy near the user, and a gap still remains, such as one shared key for a personal page, or a delete that has not reached every city. Optimal means the diagram plus the two programs, and a number you can recompute from the lesson inputs.

:::diagram
title: The edge answers a hit
caption: If the edge has a copy, the origin sees no request. A miss goes to the origin, and then the edge stores the response.
lane: browser | edge cache | origin
:::

Five edge flags. A false flag still goes to the origin. The print is how many do.

```java CdnOrigin.java run
public class CdnOrigin {
    public static void main(String[] args) {
        // a false edge flag means the request still goes to the origin
        boolean[] edgeHasFile = {true, true, false, true, false};
        int origin = 0;
        for (boolean hit : edgeHasFile) if (!hit) origin++;
        System.out.println(origin);
    }
}
```

**Expected output**

```output
2
```

A lesson file is 200 KB. The edge serves 6 of 8 of them. The print is the kilobytes the origin did not send.

```java CdnSaved.java run
public class CdnSaved {
    public static void main(String[] args) {
        // lesson assumption: one image is 200 KB and the edge serves 6 of 8
        int fileKb = 200;
        int edgeHits = 6;
        System.out.println(fileKb * edgeHits);
    }
}
```

**Expected output**

```output
1200
```

Say the design in an order a listener can check. The requirement comes first. A user far from the origin should get a public file without waiting on the origin every time. A page that changes per user may wait, because a shared edge key would mix two viewers. The estimate comes next, with the unit. Five lookups. Two misses. A file of 200 KB. Six edge hits out of 8. A count of requests is a different unit from a size in kilobytes, so you multiply only after you name both factors.

The diagram is the high-level shape. The browser asks. The edge answers a hit. A miss continues to the origin, and the edge then stores the response. Point at the edge box and say it holds the copy. Point at the arrow to the origin and say it carries only the miss.

The deep dive is the program the build runs. `CdnOrigin` walks the five flags and prints 2. `CdnSaved` prints 1200, because 200 times 6 is 1200. If a listener changes the file to a different size, recompute before you defend the old 1200. The person who can recompute understood the chapter.

The trade-off is the loss that comes with the gain. The edge is fast for shared public bytes. The same edge is awkward for a page that is different for every logged-in user. Invalidation reaches many copies, so some users can still receive the old bytes until every edge drops them. Stop there. A vendor name does not make the 2 or the 1200 more real.

## Dry run

Read the flags in order: true, true, false, true, false. The first true is an edge hit. The second true is an edge hit. The first false is a miss, so the origin count becomes 1. The next true is an edge hit. The last false is a miss, so the origin count becomes 2. Print 2. Then multiply the lesson file by the lesson hits. 200 times 6 is 1200. Print 1200. The 200 is kilobytes. The 6 is a count of edge hits, and the comment in the file says those 6 are out of 8. Read both prints again and match each digit to this walk before you trust the diagram.

## Common mistakes

- Sending a personalized page through one shared edge object.
- Counting an edge hit as origin traffic. The origin saw the two misses only.
- Treating 1200 as a measured bill. It is 200 times 6 in this lesson.
- Expecting an edge delete to vanish from every city in the same instant.
- Memorizing 7, or 75, or 140, and then quoting that print for these flags.

## Summary

- A CDN keeps copies of files near the user so the bytes travel a shorter path. The origin remains the source.
- Two of five lesson lookups miss and reach the origin. The print is 2.
- Six hits of a 200 KB file print 1200 KB the origin did not send. Those six are 6 of 8 in the file comment.
- Shared public bytes fit an edge. A page that changes per user needs its own key, or it should skip the shared edge.
- Edge invalidation reaches many copies, so it takes longer than one local delete.

The next chapter is cache patterns: who fills the copy, and what happens when many callers miss the same key together.

## Practice

1. What does CdnOrigin print?

:::answer
2. Two of the five edge flags are false, so those two requests reach the origin. The three true flags are served at the edge.
:::

2. What does CdnSaved print?

:::answer
1200. The lesson file is 200 KB and the edge serves it 6 times. 200 times 6 is 1200. The file comment says those 6 are out of 8.
:::

3. What should not share one edge key?

:::answer
A response that changes with the user, such as a page that includes that user's name. One key would show one viewer's bytes to another viewer.
:::

4. If the file size in the lesson becomes 100 KB and the edge still serves 6 hits, what product should you say?

:::answer
600. 100 times 6 is 600. The program on disk still prints 1200, because the file still sets 200. Recompute when the input changes.
:::

## Interview Q&A

:::qa
How is a CDN different from the app cache?
---
Both are copies. The CDN copy sits near the user, so the bytes travel a shorter path. The app cache sits near the database. A miss on either copy still goes to its source. In this lesson the CDN source is the origin, and two of the five flags are that miss. The print for those misses is 2.
:::

:::qa
Why is the origin count 2?
---
The boolean list is true, true, false, true, false. Two values are false. Each false is a miss, so the request still reaches the origin. The three true values are served at the edge, and the origin sees nothing for them. `CdnOrigin` counts the falses and prints 2.
:::

:::qa
Where do 200 and 6 come from?
---
They are lesson assumptions. One image is 200 KB, and the edge serves 6 of 8 requests for it. The program only multiplies those two inputs and prints 1200. A different file size changes the 1200. The 1200 counts kilobytes the origin did not send in this lesson.
:::

:::qa
Why is personalized HTML a bad edge object?
---
One shared key would show one user's page to another user. The key has to vary with whatever changes the bytes. A cookie that changes the HTML is one such change. A public image can keep one key, because the bytes are the same for every viewer. If the page cannot share bytes, it should skip the shared edge.
:::

:::qa
What is slow about edge invalidation?
---
Many edges hold the file. A delete has to reach them. Until it does, some users still get the old bytes. A delete in one cache beside the app finishes in that one place. Edge invalidation is slower to roll out because the copy exists in many cities, not because the file size of 200 KB changed.
:::

:::qa
What should you say if someone quotes 7, or 75, or 140, for this lesson?
---
Ask for the inputs. This lesson prints 2 for the origin misses and 1200 for 200 times 6. A memorized 7, or 75, or 140, belongs to a different assumption. A loop that refuses five writes is a small check, and it is a poor picture of this edge and origin. Recompute from the flags and from 200 and 6.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis pages behind this course.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
