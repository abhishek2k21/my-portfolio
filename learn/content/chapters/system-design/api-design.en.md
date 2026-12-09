---
title: "API design"
slug: api-design
section: system-design
description: "Six status codes fall into 3 successes, 2 client errors, and 1 server error, and two paths carry a numeric id."
tags: ["api","http","status"]
code: java
---

## Why it matters

Two programs need an agreed name and a status. A pile of verbs is not enough. The name of the thing is a noun. GET reads. 2xx says the call worked. 4xx says the client sent something the server will not do. 5xx says the server failed. The client uses that class to decide whether to retry. Retrying 400 usually sends the same mistake again. Retrying 500 may be worth one try, with a limit. Where you'll see this in a real job is the client's retry rule.

## Definition

An API is the agreed way one program asks another program for something.

The name is the resource. The method says the work. GET reads. GET should not charge or create. A retry of a read does not make new work. POST creates. Repeating POST is not safe until the server remembers a key. That key is the topic of a later chapter. Put the id in the path when the URL names one thing. A list does not need a fake id.

StatusClass walks 200, 201, 400, 404, 500, and 200. Two hundreds and one more 200 are three successes. 400 and 404 are two client errors. 500 is one server error. The print is 3 2 1. 2xx is success, from 200 up to but not including 300. 4xx is the client's fault, from 400 up to but not including 500. 5xx is the server, from 500 upward.

ResourceIds splits paths on slashes. The third part of /orders/12 and of /orders/12/items is numeric. The third part of /health is not. The print is 2. The third part comes after the empty piece and the resource name. In /orders/12 that part is 12.

The requirement is concrete. The client must separate success from its own mistake. The client must also separate success from your outage. The estimate is six codes. There are three paths. This is not a company's traffic.

## Example

Brute means the first simple try. Here the brute try puts a verb in the path and hides every failure as 200 with an error field. The client cannot tell whether to retry.

Better means a step that improves the try and still leaves a problem. The better step has status codes. You still retry every 4xx. Or you charge with GET. The same mistake goes out again.

Optimal means the way you can recompute from the lesson numbers. The optimal step is the diagram plus the programs. The diagram reads one order with GET. One program prints 3 2 1. The other program prints 2.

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

The paths are /orders/12, /orders/12/items, and /health. Count the paths whose third part is digits.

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

The arithmetic in StatusClass is the class. 200 is success. 201 is success. 400 is the client. 404 is the client. 500 is the server. The last 200 is success again. Three, two, one. The print is 3 2 1. 201 is the success of a create. 200 is the success of a read. Both are 2xx. 404 says plainly that the id is missing. A vague 400 hides that.

The arithmetic in ResourceIds is the path. Split on the slash. The third part of /orders/12 is 12. Those are digits. The third part of /orders/12/items is also 12. Items comes after that. /health is not long enough. There is no third numeric part. The print is 2.

Read the diagram. The client is a box. GET /orders/12 is the next box. The order service is the next box. 200 JSON is the last box. The path names one thing. The verb is a read. The body is JSON for that one order. It is not a list of every order.

The trade-off has two sides. A direct 404 helps the client. It says the id is missing. An attacker also learns that the id is not there. A vague 400 hides both. Name both sides.

Say the design in this order. The requirement comes first. The client separates the three classes. Then the assumptions. Six codes. Three paths. Then the print. 3 2 1 is the statuses. 2 is the paths that carry an id. Then the diagram. Put a finger on the path and say it names one order.

If the listener changes one code, do not keep the old 3 2 1. Count again. A person who memorizes 7, or 75, or 140, without the inputs, misses as soon as an assumption moves. A person who can recompute has understood the chapter.

Write the unit beside the print. 3, 2, and 1 are counts of codes. 2 is a count of paths. They are not milliseconds. A vendor name does not make the number more real.

If a file is only a small stand-in, label it concept-model. A loop that refuses five writes is not a partitioned cluster. This program is not running a cluster. It prints 3 2 1 and 2.

## Dry run

200 is success. 201 is success. 400 is the client. 404 is the client. 500 is the server. 200 is success. That is 3, 2, 1. Print 3 2 1. Move to the paths. The third part of /orders/12 is 12. The third part of /orders/12/items is 12. /health has no such part. Print 2. GET on this path reads. It does not create. Read the print again. Match each digit to this walk. Look at the diagram after the path shows an id.

## Common mistakes

- Retrying every 4xx. 400 and 404 are the client's request. The client will send the same bad request again.
- Using GET to charge or to create. A retry of a read does not make new work. GET /orders/12 only reads.
- Hiding every failure as 200 with an error field. The status class is the signal. 3 2 1 breaks when everything becomes 200.
- Putting a verb in the path where the noun and the HTTP method already say the action. /orders/12 is enough.

## Summary

- An API is the agreed way one program asks another for something. The name is a noun. The method is the work.
- 2xx is success, 4xx is the client's request, and 5xx is the server. The print of six codes is 3 2 1.
- Retry 500 with a limit. Do not retry 400 blindly. 404 says the id is missing. A vague 400 hides it.
- Two of the three lesson paths carry a numeric id. /orders/12 and /orders/12/items. The print is 2. /health does not.
- GET reads. It does not create or charge. POST is new work until there is a key.

The next chapter makes sending the same request twice do the same thing as sending it once. Without that, a retry of POST can make a second piece of work.

## Practice

1. What does StatusClass print?

:::answer
3 2 1. Three codes are 2xx, the 200, the 201, and the last 200. Two are 4xx, 400 and 404. One is 5xx, 500.
:::

2. What does ResourceIds print?

:::answer
2. The third part of /orders/12 and of /orders/12/items is numeric. On both, that part is 12. /health has no third numeric part.
:::

3. Which class is worth a careful retry?

:::answer
5xx, with a limit. 500 might run again. A 4xx will usually fail the same way if you send it again unchanged. Do not retry 400 blindly.
:::

## Interview Q&A

:::qa
Why are resources nouns?
---
The URL is the name of a thing. The method says what you do with it. GET with /orders/12 reads that one order. A verb in the path says the same thing twice and drifts. The noun and the method are enough.
:::

:::qa
What does 3 2 1 count?
---
Successes, client errors, and server errors in the lesson list 200, 201, 400, 404, 500, 200. Three are 2xx. Two are 4xx. One is 5xx. The print is that count. It is not milliseconds.
:::

:::qa
Why not retry 400?
---
The server understood the call and refused it. The same bytes will be refused again. Change the request, or stop. 404 is also the client's class. 500 is different, because the server failed, and you can think about one retry with a limit.
:::

:::qa
When does a path count as carrying an id?
---
When the third part, after the empty split piece and the resource name, is only digits. /orders/12 and /orders/12/items both pass that test. /health never reaches that shape. The print is 2, not 3.
:::

:::qa
What is a direct 404 worth?
---
The client knows the id is missing, which is useful, and an attacker knows the id is not there, which you may not want. A vague 400 hides both. Name both sides. Do not name only the help to the client.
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
