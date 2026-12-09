---
title: "Scalability"
slug: scalability
section: system-design
description: "One machine falls short by 1700, and seven machines of 400 cover a lesson load of 2500."
tags: ["scalability","vertical","horizontal"]
code: java
---

## Why it matters

More users arrive, and one machine stops keeping up. In this lesson one machine finishes 800 orders in one second. The load is 2500. 800 does not cover 2500. An interviewer wants to hear whether you make one machine bigger or you add machines. Where you'll see this in a real job is the moment one computer hits its limit. The first program prints the gap. The second program prints how many machines of 400 cover that load.

## Definition

Scalability means the system still works when more users arrive. Vertical means a bigger machine. Horizontal means more machines.

Vertical adds CPU, memory, or disk to the same machine. The request path does not change. You reach a size the vendor does not sell. Vertical stops there. One crash takes the whole service with it. The failure sits on that one machine. There is no second machine to pick up the work.

Horizontal runs the same program on many machines. A second machine helps only when it does not need the private memory of the first. That shape is called stateless. The answer comes from a store every machine can reach. If the state lives only on the first machine, the second machine never sees the order the first one accepted.

A load balancer is the door that picks one live machine for a request. The client does not learn how many machines exist. Each machine finishes P units. You need N units. The machine count is ceil(N / P). Divide N by P. If a fraction remains, add one more machine. Integer division rounds down. That count falls short. The program adds P - 1 before it divides. The formula (N + P - 1) / P is the whole number rounded up.

The requirement in this lesson is concrete. The service must finish 2500 orders in one second. One machine may fail. Another machine must be able to take its share. It is acceptable that a given order does not stay on the same machine. The estimate has three assumptions. The load is 2500. One lone machine finishes 800. Each added machine finishes 400. This is not a company's traffic. Write the numbers next to the subtract and the divide. A reader can change one input and run the arithmetic again.

## Example

Brute means the first simple try. Here the brute try is one bigger machine. You hope it will carry the load. That hope is wrong. One machine stops at 800. The load is 2500.

Better means a step that improves the try and still leaves a problem. The better step places the work on many machines. Six machines still finish only 2400. 100 orders are left over. Rounding down is that leftover problem.

Optimal means the way you can recompute from the lesson numbers. The optimal step is the diagram plus the program. The program prints 7. Seven machines cover 2500.

:::diagram
title: A second machine beside the first
caption: Horizontal scaling adds app B beside app A. The load balancer chooses a machine. Vertical scaling makes one machine bigger instead of adding app B.
lane: clients | load balancer | app A
lane: load balancer | app B
:::

One machine stops at 800. This lesson needs 2500. The print is the shortfall. The shortfall is the gap one machine does not finish.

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

Each added machine finishes 400. The print says how many machines 2500 needs. The program rounds up.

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

The arithmetic in VerticalLimit is a subtraction. 2500 minus 800 is 1700. One machine falls short by 1700. The arithmetic in HorizontalCount rounds up. Divide 2500 by 400. The result is 6.25. Rounding down gives 6. 6 times 400 is 2400. 2500 minus 2400 is 100. Those 100 orders have nowhere to run. Seven machines are required.

The program reaches that same 7 this way. Subtract 1 from 400. That is 399. 2500 plus 399 is 2899. Divide 2899 by 400. The whole number is 7. Integer division now lands on the rounded-up count. Remember this. Adding P - 1 is the ceiling.

Read the diagram. Clients are one box. The load balancer is the next box. App A is a box. App B is a box. One arrow goes from the balancer to A. The other arrow goes from the balancer to B. Vertical does not add app B. The same one machine gets bigger. Horizontal adds app B. The balancer chooses which machine is alive.

The trade-off has two sides. Seven machines cost more to run. They need a balancer. The gain is that one machine can die. The other six keep running. One big machine looks cheaper. One crash stops the whole service. Name both sides. Do not stop at the machine count.

Say the design in this order. Start with the requirement. 2500 must finish. One machine may fail if another takes its share. Then say the assumptions with units. 2500 orders in one second. 800 on one machine. 400 on each added machine. Then say the print. 1700 is a subtraction. 7 is a ceiling division. Then use the diagram. Put a finger on one box and say what it holds. Put a finger on one arrow and say what it carries.

If the listener changes 800, do not keep the old 1700. Subtract again. If the listener changes 400, do not keep the old 7. Divide again. A person who memorizes 7, or 75, or 140, without the inputs, misses as soon as an assumption moves. A person who can recompute has understood the chapter.

Write the unit beside the print. 7 is a count of machines. 1700 is a gap in orders per second. It is not a duration in seconds. It is not a size in bytes. Do not add two different units into one total. A vendor name does not make the number more real.

If a file is only a small stand-in, label it concept-model. A loop that refuses five writes is not a partitioned cluster. Calling that loop a cluster is the wrong claim. This program is not running a cluster. It prints 1700 and 7.

## Dry run

Start VerticalLimit at 2500. Subtract 800. The remainder is 1700. That is the print. In HorizontalCount, subtract 1 from 400. That makes 399. 2500 plus 399 is 2899. Divide 2899 by 400. The whole number is 7. Print 7. Six machines do 6 times 400. That is 2400. The lesson load is 2500. 100 orders are left out. Rounding down is the mistake. Read the print again. Match each digit to this walk. Look at the diagram after the number matches.

## Common mistakes

- Calling a bigger machine horizontal. Horizontal means more machines. One bigger machine is vertical.
- Dividing 2500 by 400 and keeping 6. The fraction in 6.25 still needs a machine. 100 orders remain.
- Adding machines while session state lives only in the first machine's memory. The second machine never sees that order.
- Calling 2500 measured traffic. It is a lesson assumption. Change the input and the print changes.

## Summary

- Vertical scaling makes one machine bigger. The failure stays on that one machine. A crash takes the whole service.
- Horizontal scaling adds machines. A load balancer chooses one live machine among them.
- The lesson shortfall is 2500 minus 800. The program prints 1700. One machine falls short by that gap.
- Seven machines of 400 cover 2500. Six machines cover 2400 and leave 100 behind.
- 2500, 800, and 400 are lesson assumptions. Change them and run the division again. Do not memorize 7 alone.

The next chapter separates how long one request waits from how many requests finish in one second.

## Practice

1. What does VerticalLimit print?

:::answer
1700. The lesson load is 2500 and one machine finishes 800. The gap is 2500 minus 800. That is a shortfall in orders per second, not a count of machines.
:::

2. Why is HorizontalCount 7, and not 6?

:::answer
Divide 2500 by 400 and you get 6.25. The program rounds up. Six machines finish 2400. 100 orders are left out. The print is 7 because of that remainder.
:::

3. What must be true before a second machine can help?

:::answer
The second machine must serve the request without the private memory that lives only on the first. Otherwise the balancer sends work the second machine cannot see.
:::

## Interview Q&A

:::qa
What is the ceiling on vertical scaling?
---
The ceiling is the biggest machine you can buy. After that the vendor has nothing larger to sell. One crash stops the whole service. More CPU does not add a second failure domain. With horizontal scaling, machines fail one at a time.
:::

:::qa
Why does the horizontal count round up?
---
A leftover piece of work still has to run somewhere. Divide 2500 by 400 and you get 6.25. A floor of 6 machines stops at 2400. 100 orders remain. The program adds P - 1 and rounds up, so the print is 7.
:::

:::qa
What does stateless mean here?
---
A machine can die and another machine can answer the next request from a shared store. The request does not depend on memory that existed only on the dead machine. Without that, extra machines do not help.
:::

:::qa
Where does 2500 come from?
---
It is a lesson assumption written beside the program. It is not a measurement of a live service. 800 and 400 are assumptions too. Change an input and both 1700 and 7 change. A memorized print is not enough.
:::

:::qa
What do you add in front of the machines?
---
A load balancer, or some other chooser, so the client does not need to know which machine is alive. The balancer sends the request to app A or to app B. The next chapter says how long one request waits, and how many requests finish in one second.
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
