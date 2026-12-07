---
title: "Content delivery network"
slug: cdn
section: system-design
description: "Two of five lookups still reach the origin. Six edge hits of a 200 KB file avoid 1200 KB."
tags: ["cdn","edge","origin"]
code: java
---

## Why it matters

A user far from the origin waits on every byte of a large file. A CDN keeps a copy at an edge close to that user. A hit is served there. A miss still travels to the origin, and the edge stores the response for the next user. This is the same hit and miss idea as a cache, with the copy near the network edge instead of beside the database. Personalized HTML is a poor fit for one shared edge key. A public image is a good fit.

## Definition

CdnOrigin walks five booleans. Two are false, so the origin count is 2. The other three are edge hits and the origin sees nothing. CdnSaved multiplies a lesson size of 200 KB by 6 edge hits and prints 1200. That 1200 is kilobytes the origin did not send in this lesson, not a bill from a vendor. The edge key must vary when the bytes vary. A cookie that changes the HTML means the edge should not reuse one object for every viewer. Invalidation at the edge is slower to roll out than a delete in one cache beside the app, because many edges hold the copy.

Use the same four moves on every design in this course. Requirements come first: who calls, what must succeed, and what is allowed to wait. The estimate comes second, and every input that is not a definition is a lesson assumption. It is not a company's traffic. Write the assumption beside the multiply so a reader can change it and run the arithmetic again. The high-level design is the diagram. One box is one machine or one store. One arrow is one hop. There is no circle of anonymous steps. The deep dive is the program the build runs. If it prints 7, the lesson is the division that produced 7. The trade-off is the sentence after the number: name what got faster and what got worse. A cache is faster and staler. A replica serves more reads and can lag. A shard shrinks the hot set and makes a join harder. If you cannot name the loss, the drawing is unfinished.

## Example

Brute force is one bigger box and a hope that it keeps up. The better step splits the work and still leaves one hot spot, one stale copy, or one retry that does the work twice. The optimal step is the diagram plus the program: boxes and arrows for the shape, and a number you can recompute from the lesson assumptions.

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

A lesson file is 200 KB. The edge serves 6 of them. The print is the kilobytes the origin did not send.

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

Requirements: a far user should get a public file without waiting on the origin every time. Estimate: five lookups, two misses, a 200 KB file, six hits. High-level design: browser, edge, origin. Deep dive: origin prints 2. Saved kilobytes print 1200. Trade-off: the edge is fast for shared bytes and awkward for a page that is different for every logged-in user.

Speak the design in an order a listener can check. Start with the requirement in one sentence: what must succeed, and what may wait. Then read the assumption out loud, including the unit. A rate per second is not the same claim as a count per day. The program's print is the next sentence, and a pencil should reach it. If the print is a count of machines, say the division and the round-up. If it is a lag, say the subtraction. If it is a remainder, say the modulus. If it is a product, say each factor. The diagram comes after the number so the boxes explain a result. Point at one box and say what it stores. Point at one arrow and say what it carries. Then say the trade-off as a loss: name what got worse because something else got better. A cache is faster and can be stale. A replica adds reads and can lag. A shard shrinks a machine and forces some queries to ask every slice. Stop there. A vendor name does not make the number more real. If the listener changes one input, recompute before you defend the old print. The person who can recompute understood the chapter. The person who memorized 7, or 75, or 140, without the inputs, will miss as soon as the assumption moves. Keep the concept-model label when the file is a stand-in. A loop that refuses five writes is not a partitioned cluster. Calling it one is a worse mistake than the refusal. Write the unit beside the print before you move to the next box. Say whether that number is a count of machines, a duration in seconds, or a size in bytes, so two different units never get added.

## Dry run

Flags true, true, false, true, false. Count the falses: 2. Print 2. Then 200 times 6 is 1200. Print 1200. The 200 and the 6 are lesson assumptions. Read the print again and check each digit against that walk before you trust the diagram.

## Common mistakes

- Sending a personalized page through one shared edge object.
- Counting an edge hit as origin traffic. The origin saw the misses only.
- Treating 1200 as a measured bill. It is 200 times 6 in this lesson.
- Expecting an edge delete to vanish from every city in the same instant.

## Summary

- A CDN is a cache at the edge. The origin is the source.
- Two of five lesson lookups miss and reach the origin. The print is 2.
- Six hits of a 200 KB file print 1200 KB the origin did not send.
- Shared public bytes fit an edge. A page that changes per user does not.
- Edge invalidation reaches many copies, so it is not one local delete.

## Practice

1. What does CdnOrigin print?

:::answer
2. Two of the five edge flags are false, so those requests reach the origin.
:::

2. What does CdnSaved print?

:::answer
1200. The lesson file is 200 KB and the edge serves it 6 times.
:::

3. What should not share one edge key?

:::answer
A response that changes with the user, such as a page that includes that user's name.
:::

## Interview Q&A

:::qa
How is a CDN different from the app cache?
---
Both are copies. The CDN copy sits near the user. The app cache sits near the database. A miss on either one still goes to its source.
:::

:::qa
Why is the origin count 2?
---
The boolean list has two falses. Each false is a miss. The trues are served at the edge.
:::

:::qa
Where do 200 and 6 come from?
---
They are lesson assumptions. The program only multiplies them. A different file size changes the 1200.
:::

:::qa
Why is personalized HTML a bad edge object?
---
One key would show one user's page to another user. The key has to vary with whatever changes the bytes, or the page should skip the shared edge.
:::

:::qa
What is slow about edge invalidation?
---
Many edges hold the file. A delete has to reach them. Until it does, some users still get the old bytes.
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
