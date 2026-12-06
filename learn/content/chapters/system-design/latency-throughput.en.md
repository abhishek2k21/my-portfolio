---
title: "Latency and Throughput"
slug: latency-throughput
section: system-design
description: "Latency is the wait for one request. Throughput is how many requests finish in one second. They are different, so a queue can raise latency while throughput stays flat."
tags: [latency, throughput, queueing, performance]
---

## Introduction

Latency means how long one request waits, from the send until the response arrives. Throughput means how many requests finish in one second. These are two different numbers. A page can feel quick and the site can still fall behind if arrivals exceed throughput. This chapter uses a lesson assumption: the app takes 20 ms, the database 40 ms, the network 15 ms, capacity is 500 per second, and arrival is 720 per second. This is not a private IRCTC measurement.

In interviews people fold both ideas into the single word performance. Then they have one number and the question had two. Say latency first, by adding the hops. Then say throughput, as the gap between capacity and arrival. The queue rule is small: when people stand in line, each new person waits longer, but the counter does not get faster until you add a counter. The same thing happens in computers.

## 1. Latency: the wait for one request

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Latency: the wait for one request
subtitle: Like IRCTC showing the hops of one ticket request
nodes: App | Database | Network
captions: 20 ms | 40 ms | 15 ms
pill: ok | focus
step: 1. App | The app's share is 20 ms, because the request is parsed here. | focus: 0
step: 2. Database | The database takes 40 ms, so it is the largest hop in this lesson. | focus: 1
step: 3. Network | The network is 15 ms. Drop it and the sum becomes 60, which is wrong. | focus: 2
:::

Do not leave latency in seconds when the hops are in milliseconds. This lesson has three hops. The app spends 20 milliseconds reading the request and building the response. The database spends 40 milliseconds finding the row. The network spends 15 milliseconds on the path between them. The sum is 75 milliseconds. The user feels 75, even if a slide shows only the database's 40. A hop you skip does not make that wait disappear.

### 1.1 The hops are separate

:::steps
title: The hops are separate
subtitle: Like IRCTC and The hops are separate
nodes: App | Database | Network
captions: 20 ms | 40 ms | 15 ms
pill: ok | focus
step: 1. App | The app's share is 20 ms, because the request is parsed here. | focus: 0
step: 2. Database | The database takes 40 ms, so it is the largest hop in this lesson. | focus: 1
step: 3. Network | The network is 15 ms. Drop it and the sum becomes 60, which is wrong. | focus: 2
:::

Each hop has its own reason. If the app is slow, look at code or a lock. If the database is slow, look at the query or an index, which belongs to the SQL course. If the network is slow, look at distance or an extra round trip. Do not melt all three into 'the server is slow.' The interviewer will ask which hop. You should have three numbers and their sum. You can add 20, 40, and 15 without a calculator, because they are small integers.

Percentiles belong here only as a warning that an average can lie. If 99 requests arrive in 75 ms and one request waits 2 seconds, the average rises a little and that one user is still unhappy. This chapter's program does not compute an average. It adds these three lesson numbers. When you later say p95, you mean 95 percent of requests finish inside that wait. Call 75 the total latency for this example, not a p95, because we did not measure a distribution.

### 1.2 Check the sum

:::steps
title: Check the sum
subtitle: Like IRCTC and Check the sum
nodes: 20 ms | 40 ms | 75 ms
captions: app | database | total
pill: ok | focus
step: 1. 20 ms | Write the app's 20 first, because that is the first part of the request. | focus: 0
step: 2. 40 ms | Then add the database's 40, so the middle total is 60. | focus: 1
step: 3. 75 ms | Adding the network's 15 makes the total 75, which is what the program prints. | focus: 2
:::

On paper make three rows: app, database, network. Draw a line and add. After 60, add 15, and you have 75. The usual mistake is the unit: someone writes 20 seconds. Twenty seconds would ruin a ticket page, while 20 milliseconds is a normal lesson number. The program assumes milliseconds and does not print the unit, only 75. You put the unit back in the sentence: 75 milliseconds. Without a unit, 75 could mean anything.

This sum changes when you add another hop, such as a cache. If the cache costs 5 ms and the database is skipped, the new sum is 20 plus 5 plus 15, which is 40. The old 75 applies when every request reaches the database. Do not merge the two scenes into one number. The program runs only the database scene. You will add the cache scene yourself in practice. Do not call the printed 75 'always.' Call it the total for this path.

This program adds the latency of one request. The lesson assumption is app 20 ms, database 40 ms, and network 15 ms. The sum is 75. This is not a measured IRCTC number. The program does not print the unit, so you say milliseconds in the answer. If you skip a hop, your paper will not match 75. All three numbers are fixed in the source.

```java LatencyBudget.java run
public class LatencyBudget {
    public static void main(String[] args) {
        // latency is the wait for one request, summed across hops in milliseconds
        int app = 20;
        int database = 40;
        int network = 15;
        System.out.println(app + database + network);
    }
}
```

**Expected output**

```output
75
```

## 2. Throughput: work finished in one second

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Throughput: work finished in one second
subtitle: Like IRCTC showing arrivals above capacity
nodes: Arrival | Capacity | Gap
captions: 720 | 500 | 220
pill: ok | focus
step: 1. Arrival | 720 requests arrive each second. That is the lesson assumption. | focus: 0
step: 2. Capacity | The system finishes 500, so this is the throughput ceiling. | focus: 1
step: 3. Gap | 720 minus 500 = 220, and that many join the queue each second. | focus: 2
:::

Throughput is the rate at which work finishes, not the rate at which people arrive. In this lesson assumption the system can finish 500 requests per second. Arrival is 720. The gap is 220. Those 220 join a queue every second, until you raise capacity or lower arrival. A latency of 75 ms does not close this gap. A fast request and a small capacity can exist together.

### 2.1 Arrival and capacity

:::steps
title: Arrival and capacity
subtitle: Like IRCTC and Arrival and capacity
nodes: Arrival | Capacity | Gap
captions: 720 | 500 | 220
pill: ok | focus
step: 1. Arrival | 720 requests arrive each second. That is the lesson assumption. | focus: 0
step: 2. Capacity | The system finishes 500, so this is the throughput ceiling. | focus: 1
step: 3. Gap | 720 minus 500 = 220, and that many join the queue each second. | focus: 2
:::

Do not treat capacity as peak CPU until you have measured it. Here 500 is a given assumption, so the subtraction stays simple. If a real system does 500 only while the database is healthy, and the database slows down, capacity falls. Then the gap grows. In the interview say: given capacity 500 and arrival 720, the uncovered rate is 220 per second. The word given keeps the assumption visible.

Do not turn 220 into 220 users. Maybe 100 users are clicking very fast. Throughput is not a count of users. It is completed requests per second. Saying 'we have 720 users' breaks this calculation. The right line is that 720 requests arrive per second. A user count is a different assumption, as in the estimation chapter, where you multiply users by actions to get requests.

### 2.2 The gap program

:::steps
title: The gap program
subtitle: Like IRCTC and The gap program
nodes: 720 | 500 | 220 left
captions: in | done | queued
pill: ok | focus
step: 1. 720 | Write arrival on top, because that is the demand. | focus: 0
step: 2. 500 | Write capacity underneath, so finished work stays separate. | focus: 1
step: 3. 220 left | Subtract. The leftover is 220, and that is the output. | focus: 2
:::

The program only subtracts capacity from arrival. It does not simulate a queue and it is not a stand-in for a cluster, because there is no play-acting of a distributed system here. It is integer subtraction. The output is 220. If you compute 720 minus 500 and write 2200, you added a zero. That is the same estimation mistake. Check zeros even on a small number. 720 minus 500 should be 220 in your hand before you trust the program.

If arrival is 500, the gap is 0 and the queue does not grow in that second. If arrival is 400, the gap is negative, which means 100 of spare capacity. The program would print a negative too if the numbers were like that, but in this file arrival is larger, so 220 is positive. Do not call a negative gap a problem. It is headroom. A positive gap is the problem, because work waits and forms a line. Say what the sign means, not only the absolute value.

This program computes the throughput gap. The lesson assumption is capacity of 500 requests per second and arrival of 720. The output is 220, meaning that many requests do not finish each second. This is not IRCTC traffic. Do not add this 220 to the latency of 75. The units differ. Subtract on paper first, then match the output.

```java ThroughputGap.java run
public class ThroughputGap {
    public static void main(String[] args) {
        // throughput is how many requests finish per second
        int capacity = 500;
        int arrival = 720;
        System.out.println(arrival - capacity);
    }
}
```

**Expected output**

```output
220
```

## 3. A queue raises latency

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: A queue raises latency
subtitle: Like IRCTC showing what a longer line does
nodes: Queue | Service | User wait
captions: grows | 75 ms | sum
pill: ok | focus
step: 1. Queue | Line wait grows when arrival is above capacity, so the gap matters. | focus: 0
step: 2. Service | Service time is 75 ms, once the request has reached the counter. | focus: 1
step: 3. User wait | The user feels both added together, not service time alone. | focus: 2
:::

When the gap is 220, 220 extra requests stand in line every second. One request's service time can be 75 ms, but before that it has to wait in line. That extra wait joins latency, because the user counts time from send until response. Service time stays the same until you make the work faster. The line's wait grows on its own. So 'we are at 75 ms' becomes false once a queue exists.

### 3.1 Service time and queue time

:::steps
title: Service time and queue time
subtitle: Like IRCTC and Service time and queue time
nodes: Queue | Service | User wait
captions: grows | 75 ms | sum
pill: ok | focus
step: 1. Queue | Line wait grows when arrival is above capacity, so the gap matters. | focus: 0
step: 2. Service | Service time is 75 ms, once the request has reached the counter. | focus: 1
step: 3. User wait | The user feels both added together, not service time alone. | focus: 2
:::

Do a small dry run. At second 1 there are 220 requests in line and no older line. Capacity is 500, but arrival was 720, so 220 remain. If the next second has the same gap, the line becomes 440. Latency cannot stay '75 ms' then, because the wait of 440 requests will exceed the service time. I am not asking for an exact queue-delay formula here. I want the direction right: a longer line, a longer wait, and throughput still 500.

The fixes are also separate. To cut service-time latency, remove a hop, such as a useless database round trip. To raise throughput, do more work in parallel, such as the extra machines from the scalability chapter, or move expensive work onto a slow path behind a queue. The two fixes are not one button. If you only upgrade CPU and take service time from 75 ms to 60 ms, while arrival stays 720, capacity may rise a little, but you should not claim victory before you measure the gap.

### 3.2 What not to mix

:::steps
title: What not to mix
subtitle: Like IRCTC and What not to mix
nodes: Milliseconds | Per second | Sentence
captions: latency | throughput | both units
pill: ok | focus
step: 1. Milliseconds | The unit of latency is time, milliseconds in this lesson. | focus: 0
step: 2. Per second | The unit of throughput is count per second, so it is not a time. | focus: 1
step: 3. Sentence | Say both units in one sentence, or the listener will hear a single number. | focus: 2
:::

Do not add 75 and 220 to make 295. That number is not a thing. 75 milliseconds is one request's service budget. 220 requests per second is a rate gap. Adding them is the same mistake as adding 5 kilometers and 5 hours. An interviewer will notice at once. Write them on separate lines. Latency on the left. Throughput on the right. Between them, a queue arrow that shows the gap can increase latency.

Practice the spoken line. One request waits 75 milliseconds on this path. The system finishes 500 per second, and 720 arrive, so 220 per second are not covered. Those wait in a queue, which adds latency beyond 75. That line has three facts and no private IRCTC number. If you only say the site is slow, you named neither the hop nor the gap. Slow is a complaint. 75 and 220 are a diagnosis.

## 4. Both numbers together

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Both numbers together
subtitle: Like IRCTC showing two separate lines in an interview
nodes: Define latency | Define throughput | Then numbers
captions: one wait | per second | 75 and 220
pill: ok | focus
step: 1. Define latency | Latency is the wait for one request. Say that first, because the word may be new. | focus: 0
step: 2. Define throughput | Throughput is the requests that finish in one second, so it is a rate. | focus: 1
step: 3. Then numbers | After that, bring in 75 and 220, or the number hangs without a definition. | focus: 2
:::

Keep the order of the answer fixed. First define latency, then this path's 75 ms. Then define throughput, then 500, 720, and the gap of 220. Then one line: a queue pushes latency past 75 when the gap is positive. Then stop. If they ask which hop is largest, say the database at 40 ms. If they ask for the fix, say close the gap or cut hops, and say those are different.

### 4.1 Definition first

:::steps
title: Definition first
subtitle: Like IRCTC and Definition first
nodes: Define latency | Define throughput | Then numbers
captions: one wait | per second | 75 and 220
pill: ok | focus
step: 1. Define latency | Latency is the wait for one request. Say that first, because the word may be new. | focus: 0
step: 2. Define throughput | Throughput is the requests that finish in one second, so it is a rate. | focus: 1
step: 3. Then numbers | After that, bring in 75 and 220, or the number hangs without a definition. | focus: 2
:::

A beginner often says the number first because the number is what they remember. 75 is weak until you say it is the sum of three hops. 220 is weak until you say it is arrival minus capacity. The definition gives the number a source. Without a source, the interviewer may think you saw a company's internal dashboard. You added a lesson assumption. That difference is credibility.

Do not open cache, shard, and microservices in one breath. The scope of this question is two numbers and the direction of the queue. Later chapters give cache and shard their own numbers. Naming them here only means this: cutting a hop is a latency job, and adding machines is a throughput job, and only when the request can be split. That link is enough. Do not redraw a whole design here.

### 4.2 Say the assumption out loud

:::steps
title: Say the assumption out loud
subtitle: Like IRCTC and Say the assumption out loud
nodes: Lesson numbers | Not a dashboard | Your sum
captions: 20, 40, 15 | no private QPS | 75
pill: ok | focus
step: 1. Lesson numbers | Call 20, 40, 15, 500, and 720 a lesson assumption, because they are not a private number. | focus: 0
step: 2. Not a dashboard | This is not a private IRCTC dashboard, so you do not claim it is. | focus: 1
step: 3. Your sum | 75 is the number you added, not their measured SLA. | focus: 2
:::

The company name is here because a ticket-like flow makes both latency and throughput easy to see. The wait for one request is separate from how many requests finish in a busy minute. You do not know their real p95, and you should not sound confident about a guess. Call a guess an assumption and keep it small enough to do by hand. A large round number is also fine when you call it an assumption.

In the assignment you will change a hop and the gap. On the new numbers the old 75 and 220 become wrong. The method should stay: write the hops, add them, write arrival, write capacity, subtract, and keep the units apart. When the method stays, a new scene is not frightening. When you only remember 75, a new scene empties you out. Do not memorize the program. Run it as a check.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Latency is the wait for one request. Throughput is how many finish per second. | Latency is one request's wait. Throughput is how many finish per second.
line: On this path the hops add up to 75 milliseconds. | The hops on this path add to 75 milliseconds.
line: Capacity is 500 per second and 720 arrive, so the gap is 220. | Capacity is 500 per second, 720 arrive, and the gap is 220.
line: I will not add milliseconds to requests per second. | Do not add milliseconds to requests per second.
line: A queue adds wait on top of the 75 millisecond service time. | A queue adds wait on top of the 75 millisecond service time.
line: These figures are lesson assumptions, not a private measurement. | These figures are lesson assumptions, not a private measurement.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Latency: the wait for one request.** Each hop has its own reason. If the app is slow, look at code or a lock. If the database is slow, look at the query or an index, which belongs to the SQL course. If the network is slow, look at distance or an extra round trip. Do not melt all three into 'the server is slow.' The interviewer will ask which hop. You should have three numbers and their sum. You can add 20, 40, and 15 without a calculator, because they are small integers.
- **2. Throughput: work finished in one second.** Do not treat capacity as peak CPU until you have measured it. Here 500 is a given assumption, so the subtraction stays simple. If a real system does 500 only while the database is healthy, and the database slows down, capacity falls. Then the gap grows. In the interview say: given capacity 500 and arrival 720, the uncovered rate is 220 per second. The word given keeps the assumption visible.
- **3. A queue raises latency.** Do a small dry run. At second 1 there are 220 requests in line and no older line. Capacity is 500, but arrival was 720, so 220 remain. If the next second has the same gap, the line becomes 440. Latency cannot stay '75 ms' then, because the wait of 440 requests will exceed the service time. I am not asking for an exact queue-delay formula here. I want the direction right: a longer line, a longer wait, and throughput still 500.
- **4. Both numbers together.** A beginner often says the number first because the number is what they remember. 75 is weak until you say it is the sum of three hops. 220 is weak until you say it is arrival minus capacity. The definition gives the number a source. Without a source, the interviewer may think you saw a company's internal dashboard. You added a lesson assumption. That difference is credibility.

## Practice Questions

1. The app is 20 ms, the database 40 ms, and the network 15 ms. What is the total latency?

:::answer
**Answer:** The three hops use the same unit, so add them.

1. 20 plus 40 = 60.
2. 60 plus 15 = 75.
3. The unit is milliseconds, not seconds.
4. The answer is 75 ms of service time on this path.

**Edges:** If there is no network hop, the sum is 60 ms, but then you must say that is a different scene.
:::

2. Capacity is 500 per second and arrival is 720. What is the gap?

:::answer
**Answer:** Subtract capacity from arrival. Do not count users.

1. Write 720 minus 500.
2. The difference is 220.
3. The unit is requests per second.
4. These 220 can join the queue each second.

**Edges:** If arrival is 500, the gap is 0. If arrival is 400, there are 100 of spare, which is not a problem.
:::

3. A cache costs 5 ms and the database is skipped. What is the new sum if the app stays 20 and the network stays 15?

:::answer
**Answer:** Put the cache hop in place of the database, then add.

1. The hops are now 20, 5, and 15.
2. 20 plus 5 = 25.
3. 25 plus 15 = 40.
4. The new service time is 40 ms, not the old 75.

**Edges:** If a cache miss still hits the database, you may add 5 plus 40. The miss path is separate.
:::

4. The gap stays 220 for two seconds and the line starts empty. How long is the line at the end of the second second?

:::answer
**Answer:** Add the gap to the line each second. Do not subtract throughput again. The gap is already the leftover.

1. After second 1 the line is 220.
2. Second 2 adds another 220.
3. 220 plus 220 = 440.
4. Service time is still 75 ms on its own. The line's wait is extra.

**Edges:** If capacity rises in the middle, the gap changes. This dry run assumes a constant gap.
:::

5. Is it correct to add 75 and 220 to make 295?

:::answer
**Answer:** The units differ, so the sum is meaningless.

1. 75 is milliseconds.
2. 220 is requests per second.
3. Adding them is like adding kilometers and hours.
4. Answer: no, 295 is not the name of a metric.

**Edges:** You may keep both in one sentence, with their units separate, not fused into one number.
:::

6. Arrival becomes 400 and capacity stays 500. What does the sign of the gap say?

:::answer
**Answer:** A smaller arrival means spare capacity. The queue does not grow.

1. 400 minus 500 = -100, or 500 minus 400 = 100 spare.
2. There is no positive uncovered gap.
3. The line does not grow this second under this assumption.
4. Latency is still the sum of the hops. Spare capacity does not automatically make that sum zero.

**Edges:** If arrival returns to 720, the spare is gone and the gap is 220 again.
:::

## Assignment

In LatencyBudget, change the network hop to 30 and write the new sum on paper. In ThroughputGap, set arrival to 900 and capacity to 600 and write the new gap. Next to both results, write one line that the units differ so you did not add them, and that these are lesson assumptions, not a private IRCTC number.

## Q&A

:::qa
What is the difference between latency and throughput?
---
Latency is the wait for one request, from send until response. In this lesson it is the sum of three hops: 20 plus 40 plus 15, which is 75 milliseconds. Throughput is how many requests finish in one second. In this lesson capacity is 500 per second.

They do not replace each other. A request can be fast and arrival can still exceed capacity. Then the gap is 220 per second. In an interview, definition first, then the number, then the unit. Do not hide both inside the single word performance.
:::

:::qa
How does a queue change latency?
---
Service time is the part where the request is processed at the counter, 75 ms in this lesson. If there is a line before that, that wait also joins the user's latency. When the gap is 220 per second, the line gets longer every second, so the wait grows while the finish rate stays stuck at 500.

You can say 'we are at 75 ms' only when the queue is empty or very short. With a positive gap that sentence is false. The fix is to raise capacity, lower arrival, or cut hops to shrink service time. Those are three different actions.
:::

:::qa
Which hop is the largest in this example?
---
The database is 40 milliseconds, the app is 20, and the network is 15. The largest hop is the database. That does not mean the database is the largest hop in every system. It means that on this lesson path you look at the database first if you want to cut service time.

You can name an index or an extra round trip without saying that an IRCTC query is slow. You do not have their query plan. You have three assumption numbers. Say the max among them, then say that on a real system you would confirm it by measuring.
:::

:::qa
Do these numbers come from an IRCTC dashboard?
---
No. 20, 40, 15, 500, and 720 are lesson assumptions. The idea is that a system like IRCTC can show a wait for one ticket request and a finish rate in a busy minute as different things. Their real latency, QPS, or SLA is not the number in this chapter.

Give that disclaimer in the interview. The assumptions are small so you can add and subtract by hand. Inventing a large secret number does not increase credibility. Keep a number you can explain from the hops or from the subtraction.
:::

:::qa
Why does adding machines not automatically lower latency?
---
Extra machines can raise throughput when the work can be split, as in the scalability chapter. The hops of one request shrink only when you remove work from that request's path. Two machines do not automatically make a slow query fast if both still run that same query.

So the first question is whether the problem is service time or the queue. If it is the queue, look at capacity or arrival. If it is service time, look at the largest hop. The wrong fix adds boxes and leaves the 40 ms database hop untouched.
:::

:::qa
In what order do you give the answer?
---
First the definition of latency, then 75 ms and the three hops. Then the definition of throughput, then 500, 720, and the gap of 220. Then one line that a positive gap adds queue wait. Then stop.

If the next question is about the hop, say the database at 40 ms. If the next question is about the fix, describe the gap and the hops as separate actions. Do not invent a private company number. This order shows the listener that you are not mixing the two metrics.
:::

