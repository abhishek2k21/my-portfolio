---
title: "Scalability"
slug: scalability
section: system-design
description: "One machine falls short by 1700. Seven machines of 400 cover a lesson load of 2500."
tags: ["scalability","vertical","horizontal"]
code: java
---

## Why it matters

A single kitchen can hire a faster cook or open a second kitchen. The faster cook is vertical scaling: a bigger machine, same program, a hard ceiling. The second kitchen is horizontal scaling: more machines, and something in front must choose one. Interviewers ask which you mean, because a bigger box fails as one box, and more boxes fail one at a time. This lesson assumes one machine finishes 800 orders a second and the load is 2500. The first program prints the gap. The second prints how many 400-wide machines cover that load.

## Definition

Vertical scaling adds CPU, memory, or disk to one machine. You do not change the request path. You do hit a size the vendor will not sell, and a crash takes the whole service. Horizontal scaling adds machines that run the same program. The application has to be stateless, or the state has to live in a store every machine can reach. Otherwise the second machine cannot see the order the first machine accepted. A load balancer is the usual front door. The count of machines is not a feeling. If each machine does P units and you need N, you need ceil(N / P). Integer division that rounds down leaves you short, so the program adds P - 1 before it divides.

Use the same four moves on every design in this course. Requirements come first: who calls, what must succeed, and what is allowed to wait. The estimate comes second, and every input that is not a definition is a lesson assumption. It is not a company's traffic. Write the assumption beside the multiply so a reader can change it and run the arithmetic again. The high-level design is the diagram. One box is one machine or one store. One arrow is one hop. There is no circle of anonymous steps. The deep dive is the program the build runs. If it prints 7, the lesson is the division that produced 7. The trade-off is the sentence after the number: name what got faster and what got worse. A cache is faster and staler. A replica serves more reads and can lag. A shard shrinks the hot set and makes a join harder. If you cannot name the loss, the drawing is unfinished.

## Example

Brute force is one bigger box and a hope that it keeps up. The better step splits the work and still leaves one hot spot, one stale copy, or one retry that does the work twice. The optimal step is the diagram plus the program: boxes and arrows for the shape, and a number you can recompute from the lesson assumptions.

:::diagram
title: A second machine beside the first
caption: Horizontal scaling adds app B beside app A. The load balancer chooses a machine. Vertical scaling makes one machine bigger instead of adding app B.
lane: clients | load balancer | app A
lane: load balancer | app B
:::

One machine tops out at 800. The needed rate in this lesson is 2500. The print is the shortfall.

```java VerticalLimit.java run
public class VerticalLimit {
    public static void main(String[] args) {
        // lesson assumption: one machine tops out at 800 orders per second
        int oneMachine = 800;
        int needed = 2500;
        int shortfall = needed - oneMachine;
        System.out.println(shortfall);
    }
}
```

**Expected output**

```output
1700
```

Each added machine finishes 400. The print is how many machines cover 2500, rounded up.

```java HorizontalCount.java run
public class HorizontalCount {
    public static void main(String[] args) {
        // lesson assumption: each added machine finishes 400 orders per second
        int needed = 2500;
        int perMachine = 400;
        int machines = (needed + perMachine - 1) / perMachine;
        System.out.println(machines);
    }
}
```

**Expected output**

```output
7
```

Requirements: the service must finish the lesson load, and one machine is allowed to fail only if another can take its share. Estimate: 2500 needed, 800 on the one box, 400 on each added box. Those three numbers are assumptions. High-level design: clients, a balancer, app A, and app B. Deep dive: 2500 - 800 is 1700, so the single box is not enough. 2500 + 400 - 1 divided by 400 is 6.25 rounded up by the integer trick, which is 7. Trade-off: seven machines cost more to run and need the balancer, and one of them can die without taking the other six.

Speak the design in an order a listener can check. Start with the requirement in one sentence: what must succeed, and what may wait. Then read the assumption out loud, including the unit. A rate per second is not the same claim as a count per day. The program's print is the next sentence, and a pencil should reach it. If the print is a count of machines, say the division and the round-up. If it is a lag, say the subtraction. If it is a remainder, say the modulus. If it is a product, say each factor. The diagram comes after the number so the boxes explain a result. Point at one box and say what it stores. Point at one arrow and say what it carries. Then say the trade-off as a loss: name what got worse because something else got better. A cache is faster and can be stale. A replica adds reads and can lag. A shard shrinks a machine and forces some queries to ask every slice. Stop there. A vendor name does not make the number more real. If the listener changes one input, recompute before you defend the old print. The person who can recompute understood the chapter. The person who memorized 7, or 75, or 140, without the inputs, will miss as soon as the assumption moves. Keep the concept-model label when the file is a stand-in. A loop that refuses five writes is not a partitioned cluster. Calling it one is a worse mistake than the refusal. Write the unit beside the print before you move to the next box. Say whether that number is a count of machines, a duration in seconds, or a size in bytes, so two different units never get added.

## Dry run

Vertical: start from 2500, subtract 800, print 1700. Horizontal: 2500 plus 399 is 2899, divided by 400 is 7. Print 7. Six machines would cover 2400 and miss 100 of the lesson load, which is why the round-up is the whole point. Read the print again and check each digit against that walk before you trust the diagram.

## Common mistakes

- Calling a bigger machine horizontal scaling. Horizontal means more machines.
- Dividing 2500 by 400 and keeping 6. The remainder still needs a machine.
- Adding machines while session state stays only in the memory of the first one.
- Quoting 2500 as measured traffic. It is a lesson assumption.

## Summary

- Vertical scaling makes one machine bigger. It keeps one failure domain.
- Horizontal scaling adds machines and needs a way to choose among them.
- The lesson shortfall is 2500 minus 800, which prints 1700.
- Seven machines of 400 cover 2500. Six cover 2400 and leave a gap.
- The inputs are lesson assumptions. Change them and run the division again.

## Practice

1. What does VerticalLimit print?

:::answer
1700. The lesson load is 2500 and one machine finishes 800, so the gap is 1700.
:::

2. Why is HorizontalCount 7 and not 6?

:::answer
2500 divided by 400 is 6.25. The program rounds up. Six machines finish 2400 and miss the rest.
:::

3. What has to be true before a second machine helps?

:::answer
The second machine must be able to serve a request without private memory that lives only on the first. Otherwise the balancer sends work the second machine cannot see.
:::

## Interview Q&A

:::qa
What is the ceiling of vertical scaling?
---
The biggest machine you can buy, and the fact that one crash stops the service. More CPU does not add a second failure domain.
:::

:::qa
Why does the horizontal count round up?
---
A partial machine of work still has to run somewhere. Floor division drops that remainder and the load does not fit.
:::

:::qa
What does stateless mean here?
---
The machine can die and another machine can answer the next request from a shared store. The request does not depend on memory that existed only on the dead machine.
:::

:::qa
Where does 2500 come from?
---
It is a lesson assumption written next to the program. It is not a measurement of a live service.
:::

:::qa
What do you add in front of the machines?
---
A load balancer, or another chooser, so a client does not have to know which machine is alive. The next chapter is about that choice.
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
