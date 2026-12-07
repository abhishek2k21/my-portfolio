---
title: "Idempotency"
slug: idempotency
section: system-design
description: "The same key charges 140. The same amounts with no key charge 240."
tags: ["idempotency","retry","key"]
code: java
---

## Why it matters

A timeout does not tell you whether the server charged the card. The client retries. If the server charges again, the user pays twice for one timeout. An idempotency key is the memory of the first result. The same key returns that result and does not do the work again. Without the key, three amounts 100, 100, and 40 become 240. With the key, the second 100 is the same k1 and the total is 140.

## Definition

IdempotentCharge keeps a set of keys. set.add returns true only the first time. k1 adds 100, the second k1 adds nothing, k2 adds 40. The print is 140. DoubleCharge adds every amount because nothing remembers a key. 100 + 100 + 40 is 240. PUT and DELETE are idempotent methods in HTTP: repeating them leaves the resource in the same state. POST is not, unless you add a key the server stores. The key has to last at least as long as the client might retry. A key forgotten after one second turns the retry into a second charge. Store the response you will return, not only a boolean, so the second call can show the same body.

Use the same four moves on every design in this course. Requirements come first: who calls, what must succeed, and what is allowed to wait. The estimate comes second, and every input that is not a definition is a lesson assumption. It is not a company's traffic. Write the assumption beside the multiply so a reader can change it and run the arithmetic again. The high-level design is the diagram. One box is one machine or one store. One arrow is one hop. There is no circle of anonymous steps. The deep dive is the program the build runs. If it prints 7, the lesson is the division that produced 7. The trade-off is the sentence after the number: name what got faster and what got worse. A cache is faster and staler. A replica serves more reads and can lag. A shard shrinks the hot set and makes a join harder. If you cannot name the loss, the drawing is unfinished.

## Example

Brute force is one bigger box and a hope that it keeps up. The better step splits the work and still leaves one hot spot, one stale copy, or one retry that does the work twice. The optimal step is the diagram plus the program: boxes and arrows for the shape, and a number you can recompute from the lesson assumptions.

:::diagram
title: Key K twice, one charge
caption: The same idempotency key is sent twice. The charge happens once. The second call returns the stored result.
lane: POST pay key K | charge once | 200
lane: same POST key K | no second charge | 200 same result
:::

Keys are k1, k1, and k2. Amounts are 100, 100, and 40. A repeated key does not add again.

```java IdempotentCharge.java run
public class IdempotentCharge {
    public static void main(String[] args) {
        // idempotency means the same key adds money only on the first call
        java.util.HashSet<String> seen = new java.util.HashSet<String>();
        String[] keys = {"k1", "k1", "k2"};
        int[] amounts = {100, 100, 40};
        int charged = 0;
        for (int i = 0; i < keys.length; i++) {
            if (seen.add(keys[i])) charged += amounts[i];
        }
        System.out.println(charged);
    }
}
```

**Expected output**

```output
140
```

The same amounts with no memory of a key. Every retry adds.

```java DoubleCharge.java run
public class DoubleCharge {
    public static void main(String[] args) {
        // without an idempotency key every retry adds the amount again
        int[] amounts = {100, 100, 40};
        int charged = 0;
        for (int amount : amounts) charged += amount;
        System.out.println(charged);
    }
}
```

**Expected output**

```output
240
```

Requirements: one user action charges once, even if the client sends it twice after a timeout. Estimate: amounts 100, 100, and 40. High-level design: POST with key K charges once, the same POST returns the stored result. Deep dive: 140 with the key, 240 without it. Trade-off: you store keys, which costs space and a lookup, and you stop double charges.

Speak the design in an order a listener can check. Start with the requirement in one sentence: what must succeed, and what may wait. Then read the assumption out loud, including the unit. A rate per second is not the same claim as a count per day. The program's print is the next sentence, and a pencil should reach it. If the print is a count of machines, say the division and the round-up. If it is a lag, say the subtraction. If it is a remainder, say the modulus. If it is a product, say each factor. The diagram comes after the number so the boxes explain a result. Point at one box and say what it stores. Point at one arrow and say what it carries. Then say the trade-off as a loss: name what got worse because something else got better. A cache is faster and can be stale. A replica adds reads and can lag. A shard shrinks a machine and forces some queries to ask every slice. Stop there. A vendor name does not make the number more real. If the listener changes one input, recompute before you defend the old print. The person who can recompute understood the chapter. The person who memorized 7, or 75, or 140, without the inputs, will miss as soon as the assumption moves. Keep the concept-model label when the file is a stand-in. A loop that refuses five writes is not a partitioned cluster. Calling it one is a worse mistake than the refusal. Write the unit beside the print before you move to the next box. Say whether that number is a count of machines, a duration in seconds, or a size in bytes, so two different units never get added.

## Dry run

See k1, add 100, remember k1. See k1 again, add 0. See k2, add 40. Total 140. Without memory: 100, then 200, then 240. Print 240 on the second program. Read the print again and check each digit against that walk before you trust the diagram.

## Common mistakes

- Storing the key and still running the charge on the second call.
- Forgetting the key before the client has finished retrying.
- Calling POST idempotent because one lucky retry did not double charge.
- Returning a different body for the same key. The client cannot tell which result is real.

## Summary

- An idempotency key makes a repeated request return the first result.
- Keys k1, k1, k2 and amounts 100, 100, 40 print 140.
- The same amounts with no key print 240.
- POST is not idempotent until the server remembers a key.
- Keep the key, and the stored response, for as long as retries can arrive.

## Practice

1. What does IdempotentCharge print?

:::answer
140. The second k1 does not add its 100. k2 adds 40.
:::

2. What does DoubleCharge print?

:::answer
240. Every amount is added, including the repeated 100.
:::

3. What should the second call return?

:::answer
The stored result of the first call, not a new charge and not a different body.
:::

## Interview Q&A

:::qa
Why does a timeout force this design?
---
The client does not know if the server finished. It retries. Without memory, the server may charge twice for one attempt.
:::

:::qa
Why is the total 140 and not 200?
---
The two 100 amounts share k1. Only the first add counts. 100 plus the new key's 40 is 140.
:::

:::qa
How is PUT different from POST here?
---
Repeating a PUT to the same URL leaves the resource in the intended state. POST creates new work unless a key says otherwise.
:::

:::qa
How long do you keep the key?
---
At least as long as the client is allowed to retry. A key that expires during the retry window becomes a second charge.
:::

:::qa
What do you store besides the key?
---
The response you already returned. The retry should look like the first success, including the body.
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
