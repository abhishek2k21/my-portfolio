---
title: "API design"
slug: api-design
section: system-design
description: "Six status codes fall into 3 successes, 2 client errors, and 1 server error. Two paths carry a numeric id."
tags: ["api","http","status"]
code: java
---

## Why it matters

An API is a promise about names and statuses, not a pile of verbs. Resources are nouns. GET reads. A 2xx says the call worked. A 4xx says the client sent something the server will not do. A 5xx says the server failed. The client uses that class to decide whether to retry. Retrying a 400 usually sends the same mistake again. Retrying a 500 might be worth it, once, with a limit.

## Definition

StatusClass walks 200, 201, 400, 404, 500, 200. Two hundreds and one more 200 are three successes. 400 and 404 are two client errors. 500 is one server error. The print is 3 2 1. ResourceIds splits paths on slashes. /orders/12 and /orders/12/items have a numeric third part. /health does not. The print is 2. GET should not charge or create. POST creates and is not safe to repeat unless you add an idempotency key, which is the next chapter. Put the id in the path when the URL names one thing. A list does not need a fake id.

Use the same four moves on every design in this course. Requirements come first: who calls, what must succeed, and what is allowed to wait. The estimate comes second, and every input that is not a definition is a lesson assumption. It is not a company's traffic. Write the assumption beside the multiply so a reader can change it and run the arithmetic again. The high-level design is the diagram. One box is one machine or one store. One arrow is one hop. There is no circle of anonymous steps. The deep dive is the program the build runs. If it prints 7, the lesson is the division that produced 7. The trade-off is the sentence after the number: name what got faster and what got worse. A cache is faster and staler. A replica serves more reads and can lag. A shard shrinks the hot set and makes a join harder. If you cannot name the loss, the drawing is unfinished.

## Example

Brute force is one bigger box and a hope that it keeps up. The better step splits the work and still leaves one hot spot, one stale copy, or one retry that does the work twice. The optimal step is the diagram plus the program: boxes and arrows for the shape, and a number you can recompute from the lesson assumptions.

:::diagram
title: GET reads one order
caption: The path names one order, 12. The verb is GET, so the call reads. The body is JSON for order 12, not a list of every order.
lane: client | GET /orders/12 | order service | 200 JSON
:::

The codes are 200, 201, 400, 404, 500, and 200. Count each class.

```java StatusClass.java run
public class StatusClass {
    public static void main(String[] args) {
        // 2xx is success, 4xx is the client's fault, 5xx is the server's fault
        int[] codes = {200, 201, 400, 404, 500, 200};
        int ok = 0;
        int client = 0;
        int server = 0;
        for (int code : codes) {
            if (code >= 200 && code < 300) ok++;
            else if (code >= 400 && code < 500) client++;
            else if (code >= 500) server++;
        }
        System.out.println(ok + " " + client + " " + server);
    }
}
```

**Expected output**

```output
3 2 1
```

The paths are /orders/12, /orders/12/items, and /health. Count paths whose third part is digits.

```java ResourceIds.java run
public class ResourceIds {
    public static void main(String[] args) {
        // a resource path that carries a numeric id is counted
        String[] paths = {"/orders/12", "/orders/12/items", "/health"};
        int withId = 0;
        for (String path : paths) {
            String[] parts = path.split("/");
            if (parts.length >= 3 && parts[2].matches("\\d+")) withId++;
        }
        System.out.println(withId);
    }
}
```

**Expected output**

```output
2
```

Requirements: a client can tell success from its own mistake and from your outage. Estimate: six codes, three paths. High-level design: client, GET /orders/12, order service, 200 JSON. Deep dive: 3 2 1 and 2 paths with an id. Trade-off: a precise 404 helps the client and reveals that the id is missing. A single 400 hides that and is vaguer.

Speak the design in an order a listener can check. Start with the requirement in one sentence: what must succeed, and what may wait. Then read the assumption out loud, including the unit. A rate per second is not the same claim as a count per day. The program's print is the next sentence, and a pencil should reach it. If the print is a count of machines, say the division and the round-up. If it is a lag, say the subtraction. If it is a remainder, say the modulus. If it is a product, say each factor. The diagram comes after the number so the boxes explain a result. Point at one box and say what it stores. Point at one arrow and say what it carries. Then say the trade-off as a loss: name what got worse because something else got better. A cache is faster and can be stale. A replica adds reads and can lag. A shard shrinks a machine and forces some queries to ask every slice. Stop there. A vendor name does not make the number more real. If the listener changes one input, recompute before you defend the old print. The person who can recompute understood the chapter. The person who memorized 7, or 75, or 140, without the inputs, will miss as soon as the assumption moves. Keep the concept-model label when the file is a stand-in. A loop that refuses five writes is not a partitioned cluster. Calling it one is a worse mistake than the refusal. Write the unit beside the print before you move to the next box. Say whether that number is a count of machines, a duration in seconds, or a size in bytes, so two different units never get added.

## Dry run

200 success, 201 success, 400 client, 404 client, 500 server, 200 success. That is 3, 2, 1. Paths: third part of /orders/12 is 12, third part of /orders/12/items is 12, /health has no such part. Print 2. Read the print again and check each digit against that walk before you trust the diagram.

## Common mistakes

- Retrying every 4xx. The client will send the same bad request again.
- Using GET to charge or create. A retry of a read should not do new work.
- Hiding every failure as 200 with an error field. The status class is the signal.
- Putting a verb in the path where a noun and the HTTP method already say the action.

## Summary

- 2xx is success, 4xx is the client's request, 5xx is the server. The print is 3 2 1.
- Retry a 500 with a limit. Do not blindly retry a 400.
- Two of the three lesson paths carry a numeric id. The print is 2.
- GET reads. It does not create or charge.
- A 404 is precise and reveals a missing id. A vague 400 hides that.

## Practice

1. What does StatusClass print?

:::answer
3 2 1. Three codes are 2xx, two are 4xx, and one is 5xx.
:::

2. What does ResourceIds print?

:::answer
2. /orders/12 and /orders/12/items have a numeric third part. /health does not.
:::

3. Which class is worth a careful retry?

:::answer
A 5xx, with a limit. A 4xx will usually fail the same way if you send it again unchanged.
:::

## Interview Q&A

:::qa
Why are resources nouns?
---
The URL names the thing. The method names what you do to it. /orders/12 with GET reads that one order. A verb in the path says the same thing twice and drifts.
:::

:::qa
What does 3 2 1 count?
---
Successes, client errors, and server errors in the lesson list 200, 201, 400, 404, 500, 200.
:::

:::qa
Why not retry 400?
---
The server understood the call and refused it. The same bytes will be refused again. Change the request, or stop.
:::

:::qa
When does a path count as having an id?
---
When the third part, after the empty split piece and the resource name, is all digits. /health never reaches that shape.
:::

:::qa
What is the cost of a precise 404?
---
The client knows the id is missing, which is useful, and an attacker learns that the id is not there, which you may not want. A vaguer status hides both.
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
