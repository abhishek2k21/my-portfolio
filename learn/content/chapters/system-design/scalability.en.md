---
title: Scalability
slug: scalability
section: system-design
description: "Scalability means the system keeps working as load grows. Vertical scaling makes one machine bigger. Horizontal scaling adds machines, because one box has a ceiling."
tags: [scalability, vertical-scaling, horizontal-scaling, capacity]
---

## Introduction

Scalability means the system still does the work when more people show up, instead of going blank. This chapter has two paths. Vertical scaling makes one machine bigger, with more CPU or memory. Horizontal scaling adds machines so the work is shared. The difference is the first interview question, because the wrong path makes the rest of the design wobble.

The numbers in this chapter are lesson assumptions, not a company's private traffic. Suppose a sale needs 2500 orders per second, and one large machine tops out at 800. The shortfall is 1700. If each added machine finishes 400 orders per second, you divide 2500 by 400 and round up. A later program runs that arithmetic so you can reach the same number on paper.

One more point belongs up front. Adding machines works when requests share little state. If every order demands a lock on one disk, the second machine sits idle. Scaling is not only a purchase of more servers. You first check whether the work can be split. The sections ahead split that idea into a ceiling, a count, state, and a line you can say in an interview.

## 1. The ceiling of one machine

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: The ceiling of one machine
subtitle: Like Flipkart showing one machine hitting a limit during a sale
nodes: One box | More CPU | Ceiling
captions: same host | resize | 800
pill: ok | focus
step: 1. One box | Every order still lands on one machine, so its address stays simple. | focus: 0
step: 2. More CPU | You add memory and CPU, and the process often restarts. | focus: 1
step: 3. Ceiling | In this lesson assumption the ceiling is 800 orders per second, and then a queue forms. | focus: 2
:::

Vertical scaling means you keep the same server and put more CPU, more memory, or a faster disk inside it. A small team likes this because the address stays the same and the code does not grow a second host. The limit is that even the largest size of one box stops at a number. In this lesson assumption that number is 800 orders per second. After that the CPU builds a queue and a new order waits.

### 1.1 Making the box bigger

:::steps
title: Making the box bigger
subtitle: Like Flipkart and Making the box bigger
nodes: One box | More CPU | Ceiling
captions: same host | resize | 800
pill: ok | focus
step: 1. One box | Every order still lands on one machine, so its address stays simple. | focus: 0
step: 2. More CPU | You add memory and CPU, and the process often restarts. | focus: 1
step: 3. Ceiling | In this lesson assumption the ceiling is 800 orders per second, and then a queue forms. | focus: 2
:::

You should say the restart out loud in an interview. The machine stops, a new process comes up, and during those seconds an order can fail or land twice on retry. A vertical plan is fine while load stays inside the ceiling and you can take a short stop. Once the sale number moves past the ceiling, a bigger box alone is not the answer. You compute the shortfall so you know how much work is left over.

Cost does not climb in a straight line either. The first upgrade can look cheap, and the next upgrade asks for more money for the same kind of gain, because very large machines are scarce. 'Keep enlarging the box while it still runs' is not a plan. You write the ceiling, you write what is needed, and you subtract. The program in the next subsection does that: 2500 minus 800. The result is 1700, and it is not an internal Flipkart figure.

### 1.2 The shortfall arithmetic

:::steps
title: The shortfall arithmetic
subtitle: Like Flipkart and The shortfall arithmetic
nodes: Needed | Ceiling | Shortfall
captions: 2500 | 800 | 1700
pill: ok | focus
step: 1. Needed | The lesson assumption uses 2500 orders per second, and it is not private traffic. | focus: 0
step: 2. Ceiling | One machine stops at 800, so that is the vertical limit. | focus: 1
step: 3. Shortfall | 2500 minus 800 equals 1700, which is the load left over. | focus: 2
:::

The shortfall is the orders that do not fit on this one machine. If you skip it and only say you will scale later, the interviewer will ask how much. 1700 is a clear answer. It does not mean 1700 extra customers. It means that much extra rate is required every second. Keep the units the same: orders per second minus orders per second. Adding different units makes a pretty number that is wrong.

The program is small so you can match it on paper. It does not read input, it uses the fixed lesson numbers, and it prints one integer. Write 800 under 2500, subtract, and you should see 1700. If your head says 17000, you added a zero. That is the same mistake people make in estimation when they count zeros in a hurry. The program output is your checkpoint.

This program computes the shortfall under a vertical ceiling. The lesson assumption is that one machine finishes 800 orders per second and the sale needs 2500, so the leftover rate is 1700. This is not private Flipkart traffic. Do the same subtraction on paper, then match the output. There is no input prompt. The numbers are fixed in the source so every run prints the same integer.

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

## 2. Adding machines

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: Adding machines
subtitle: Like Flipkart showing work shared across several machines
nodes: Arrival | Split | Machine
captions: orders | share | 400 each
pill: ok | focus
step: 1. Arrival | Orders arrive together, so do not drop them all on one box. | focus: 0
step: 2. Split | A load balancer, or a splitter like one, chooses a machine for the request. | focus: 1
step: 3. Machine | Each machine finishes 400 orders per second in this lesson. | focus: 2
:::

Horizontal scaling means adding boxes instead of making one box larger. Each machine takes a share. In this lesson assumption each new machine finishes 400 orders per second, a smaller number than the big vertical box, because these are ordinary servers. The gain is that you can add them one at a time, and a restart of one machine does not stop the whole sale. The condition is that something in front splits the requests.

### 2.1 A share of the work

:::steps
title: A share of the work
subtitle: Like Flipkart and A share of the work
nodes: Arrival | Split | Machine
captions: orders | share | 400 each
pill: ok | focus
step: 1. Arrival | Orders arrive together, so do not drop them all on one box. | focus: 0
step: 2. Split | A load balancer, or a splitter like one, chooses a machine for the request. | focus: 1
step: 3. Machine | Each machine finishes 400 orders per second in this lesson. | focus: 2
:::

The split is real only when two machines do not write the same order twice. If the request carries the cart and can run on any machine, horizontal scaling is straightforward. If the request depends on a local file that lives on one disk, the second machine cannot do the job. The first question is whether this request can run anywhere. If yes, adding machines means something. If no, the state has to move out first.

The number 400 is different from 800 on purpose. Do not treat a large machine and a small machine as the same capacity. In the interview say that you are using ordinary machines at 400, and the single large box was 800, and both are lesson assumptions. The listener will not think you saw a private Flipkart size. You wrote an assumption, then divided by it. The next program rounds that division upward.

### 2.2 How many machines

:::steps
title: How many machines
subtitle: Like Flipkart and How many machines
nodes: Needed | Per machine | Count
captions: 2500 | 400 | 7
pill: ok | focus
step: 1. Needed | 2500 is here again, because it is the target rate for this lesson. | focus: 0
step: 2. Per machine | Each machine does 400, so that is the divisor. | focus: 1
step: 3. Count | Divide 2500 by 400 and round up. The answer is 7. | focus: 2
:::

2500 divided by 400 is 6.25. You cannot buy a quarter of a machine, so you round up to 7. Six machines finish only 2400, and 100 orders each second stay outside. Those 100 are the reason for the seventh machine. In integer math, ceil is (needed + per - 1) / per. 2500 + 400 - 1 is 2899, and integer division of 2899 by 400 is 7. The program runs that formula.

Remember the edge. If the needed rate were exactly 2400, then 2400 / 400 is 6, and there is nothing to round. The formula still returns 6, because 2400 + 400 - 1 is 2799, and 2799 / 400 is 6. A wrong formula that divides and drops the fraction would also say 6 for 2500, which is short. Trust the printed 7 only when there is a remainder. The practice section asks the exact multiple on its own.

This program reports how many ordinary machines are required. The lesson assumption is 2500 orders per second and 400 per machine. The integer ceil formula (needed + per - 1) / per runs, so the output is 7. Six machines finish only 2400, and 100 are left over. This is not a server count any company bought. On paper, round 6.25 upward and match it.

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

## 3. State is a separate question

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: State is a separate question
subtitle: Like Flipkart showing the difference between an app server and the database
nodes: Request | Any app | Shared store
captions: cart | no local disk | one truth
pill: ok | focus
step: 1. Request | The request carries the data this call needs, not a local file. | focus: 0
step: 2. Any app | Any app machine can build the response, because it has no private disk state. | focus: 1
step: 3. Shared store | What must be remembered lives in a shared store, so another machine can read it. | focus: 2
:::

People count machines and stop. The real snag is state, the data that must still be there after the request ends. An app process that only reads a request and writes a response can be copied. A database that keeps the order row is a different job to copy, because the two copies have to agree. 'Seven machines' is a full answer only when you say which part is stateless and which part is not.

### 3.1 A request that can run anywhere

:::steps
title: A request that can run anywhere
subtitle: Like Flipkart and A request that can run anywhere
nodes: Request | Any app | Shared store
captions: cart | no local disk | one truth
pill: ok | focus
step: 1. Request | The request carries the data this call needs, not a local file. | focus: 0
step: 2. Any app | Any app machine can build the response, because it has no private disk state. | focus: 1
step: 3. Shared store | What must be remembered lives in a shared store, so another machine can read it. | focus: 2
:::

Stateless does not mean the system remembers nothing. It means the app machine does not keep the order on its own local disk. The cart id, the user id, and the item list come from the request or from a shared store. Machine 3 and machine 6 can run the same code. If you write a session file on a local disk, the next request must return to that same machine, or the user's session is gone. That sticky rule weakens the horizontal plan.

One line is enough in an interview: copying the app tier is cheap, and copying the data tier asks for agreement. You are not teaching the whole replication chapter yet. You are only insisting that seven app machines need one shared place behind them. Otherwise each machine starts its own order numbers and two customers can receive the same id. The scaling picture keeps the app box separate from the store box.

### 3.2 The database does not grow for free

:::steps
title: The database does not grow for free
subtitle: Like Flipkart and The database does not grow for free
nodes: App copies | One store | Lock
captions: easy | shared rows | contention
pill: ok | focus
step: 1. App copies | Adding seven app machines is easy when they only compute. | focus: 0
step: 2. One store | The order row lives in one shared store, so load gathers there. | focus: 1
step: 3. Lock | If every write locks the same row, extra app machines wait. | focus: 2
:::

Imagine seven app machines want to write 2500 orders each second, and the store is incrementing one counter row. That counter becomes a bottleneck. The machines exist, but their CPU is idle because they are waiting on the lock. A horizontal count looks successful only when you can split the writes too. One way to split them shows up later in the sharding chapter. For now, know that scaling the app and scaling the data are separate sentences.

Failure looks different too. If one app machine dies, the other six can still finish 2400 orders per second, using this lesson's 400. If the store dies, every write stops, however many app machines you have. In an interview you name a spare only when asked, and you admit that these 7 do not already include one. A spare is a separate assumption. Do not quietly hide it inside the 7.

## 4. How to say it in an interview

:::company
name: Flipkart
url: https://www.flipkart.com
hi: Flipkart ki public site https://www.flipkart.com/ product page pe price aur delivery date dikhati hai. Is chapter ke numbers lesson values hain, Flipkart ka private data nahi.
en: Flipkart's public site at https://www.flipkart.com/ shows a product price and a delivery date on the product page. The numbers in this chapter are lesson values, not private data from Flipkart.
:::

:::steps
title: How to say it in an interview
subtitle: Like Flipkart showing one clear scaling sentence
nodes: Define | Assume | Compute
captions: two paths | lesson numbers | 7
pill: ok | focus
step: 1. Define | Vertical is one box, horizontal is more boxes. Say that first. | focus: 0
step: 2. Assume | Call the numbers a lesson assumption, because they are not company private data. | focus: 1
step: 3. Compute | Then say 7, or the definition sounds unfinished. | focus: 2
:::

The interviewer wants an order, not a story. Say what vertical means, then what horizontal means, then the assumption, then the number. The line from this chapter can be: one machine stops at 800, the need is 2500, an ordinary machine does 400, so you need 7 machines. Then one sentence on state: the app can be copied, and the store needs its own thought. Stop there. Add detail when they ask whether the database is inside those 7.

### 4.1 The first line

:::steps
title: The first line
subtitle: Like Flipkart and The first line
nodes: Define | Assume | Compute
captions: two paths | lesson numbers | 7
pill: ok | focus
step: 1. Define | Vertical is one box, horizontal is more boxes. Say that first. | focus: 0
step: 2. Assume | Call the numbers a lesson assumption, because they are not company private data. | focus: 1
step: 3. Compute | Then say 7, or the definition sounds unfinished. | focus: 2
:::

Keep the first line short. Vertical scaling increases one machine. Horizontal scaling adds machines. Only then give the number. Many people jump to microservices when the question was about capacity. Microservices are a different topic. Here you are answering capacity. If you say 7 before the definition, 7 sounds like a memorized number. After the definition, 7 comes out of the assumption, so the listener can follow it.

Stopping is part of the answer. Once you have said 7 and the sentence about state, the next question is theirs. Do not open sharding, cache, and a queue in the same breath. Those topics come later in this course, and their numbers are different. The scope here is the ceiling, the count, and the admission that the store does not become seven times larger for free. A tight answer sounds strong because you assumed, computed, and named the limit.

### 4.2 The number you should not invent

:::steps
title: The number you should not invent
subtitle: Like Flipkart and The number you should not invent
nodes: Public idea | Lesson math | No secret
captions: like a sale | 800 and 400 | not internal
pill: ok | focus
step: 1. Public idea | You can talk about a sale in a system like Flipkart, not an internal design. | focus: 0
step: 2. Lesson math | 800, 2500, and 400 are lesson assumptions, so call them that. | focus: 1
step: 3. No secret | You do not invent a company's QPS, budget, or server brand. | focus: 2
:::

The company box is there so the idea sticks, not so you can build an inside story. You can say that a large sale can hit one machine's ceiling. You cannot say that their real peak is some figure or that they bought a certain number of servers. You do not have that fact. The interviewer is not asking for a company secret either. They are watching whether you write an assumption or pull a number out of the air. The lesson-assumption line keeps you safe.

When you practice, do not turn the output into a cheat sheet. 1700 and 7 stay in memory because you did the subtraction and the ceil yourself. If tomorrow the assumption changes to 5000 and 500, the new shortfall is 4200 and the machine count is ceil of 5000 over 500, which is 10. The method is the same. If you only memorize 7, you freeze when a new number arrives. The assignment is to change the assumption and count again by editing a copy of the program.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Vertical scaling makes one machine bigger. Horizontal scaling adds machines. | Vertical makes one machine bigger. Horizontal adds machines.
line: These are lesson assumptions, not a private traffic number. | These figures are lesson assumptions, not a private traffic number.
line: One machine stops at 800, and the need is 2500, so the shortfall is 1700. | One machine stops at 800, the need is 2500, and the shortfall is 1700.
line: I divide 2500 by 400 and round up, which gives 7 machines. | Divide 2500 by 400 and round up to get 7 machines.
line: Copying the app is not the same as copying the database. | Copying the app is a different job from copying the database.
line: I will not invent an internal server count for the company. | Do not invent an internal server count for the company.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The ceiling of one machine.** You should say the restart out loud in an interview. The machine stops, a new process comes up, and during those seconds an order can fail or land twice on retry. A vertical plan is fine while load stays inside the ceiling and you can take a short stop. Once the sale number moves past the ceiling, a bigger box alone is not the answer. You compute the shortfall so you know how much work is left over.
- **2. Adding machines.** The split is real only when two machines do not write the same order twice. If the request carries the cart and can run on any machine, horizontal scaling is straightforward. If the request depends on a local file that lives on one disk, the second machine cannot do the job. The first question is whether this request can run anywhere. If yes, adding machines means something. If no, the state has to move out first.
- **3. State is a separate question.** Stateless does not mean the system remembers nothing. It means the app machine does not keep the order on its own local disk. The cart id, the user id, and the item list come from the request or from a shared store. Machine 3 and machine 6 can run the same code. If you write a session file on a local disk, the next request must return to that same machine, or the user's session is gone. That sticky rule weakens the horizontal plan.
- **4. How to say it in an interview.** Keep the first line short. Vertical scaling increases one machine. Horizontal scaling adds machines. Only then give the number. Many people jump to microservices when the question was about capacity. Microservices are a different topic. Here you are answering capacity. If you say 7 before the definition, 7 sounds like a memorized number. After the definition, 7 comes out of the assumption, so the listener can follow it.

## Practice Questions

1. One machine finishes 800 orders per second and the need is 2500. What is the shortfall?

:::answer
**Answer:** Both rates use the same unit, so subtract directly.

1. Write 2500 on the needed line and the ceiling 800 under it.
2. Subtract 800 from 2500.
3. The difference is 1700 orders per second.
4. This is extra rate, not extra customers.

**Edges:** If the need is also 800, the shortfall is 0. Do not write a negative. If the units differ, convert first.
:::

2. Each machine does 400 and the need is 2500. How many machines, rounded up?

:::answer
**Answer:** Divide, then round a fraction up, because you cannot buy part of a machine.

1. 2500 / 400 = 6.25.
2. Six machines finish only 2400.
3. 100 remain, so a seventh is required.
4. The answer is 7. The formula (2500 + 400 - 1) / 400 = 7.

**Edges:** If the need is 2400, the answer is 6, not 7. A spare machine is not already inside this 7.
:::

3. If the need is exactly 2400 and each machine does 400, what is the count?

:::answer
**Answer:** An exact multiple leaves no remainder, so rounding up changes nothing.

1. 2400 / 400 = 6 exactly.
2. 6 * 400 = 2400, with no leftover.
3. Ceil formula: (2400 + 400 - 1) / 400 = 6.
4. The answer is 6 machines.

**Edges:** If the need becomes 2401, the count becomes 7, because this question does not want even one order left outside.
:::

4. The plan has 7 machines and one dies. What capacity remains, at 400 each?

:::answer
**Answer:** Remove one machine and multiply what remains by 400.

1. 7 minus 1 = 6 machines are still up.
2. 6 * 400 = 2400 orders per second.
3. The target was 2500, so the gap is 100.
4. This holds only while each machine really does 400.

**Edges:** If the dead machine is the store and not an app, treat capacity as 0, because writes stop.
:::

5. The plan is vertical only and the ceiling is 800. Can it reach 2500?

:::answer
**Answer:** A vertical plan does not go past the ceiling, however many times you restart.

1. The maximum rate is 800 orders per second.
2. 2500 minus 800 = 1700, which does not fit.
3. A restart does not raise the ceiling. It only adds a pause.
4. So the answer is no, unless you add a horizontal split or some other split.

**Edges:** If the need is 700, which is under 800, the vertical plan is enough on these numbers.
:::

6. If each machine does only 200 and the need is 2500, what is the new count?

:::answer
**Answer:** The divisor changed, so divide again. Do not keep the old 7.

1. 2500 / 200 = 12.5.
2. Twelve machines finish 2400.
3. 100 remain, so 13 are required.
4. (2500 + 200 - 1) / 200 = 13.

**Edges:** If 2500 were an exact multiple of 200, as 2400 / 200 = 12 is, do not add an extra for rounding.
:::

## Assignment

In your own copy, change the numbers in VerticalLimit and HorizontalCount: ceiling 1000, needed 4500, per machine 500. Compute the shortfall and the machine count on paper, then run the programs and match. Under that, write one line that these are lesson assumptions, not a company's traffic, and that the store is not inside this count because state is a separate question.

## Q&A

:::qa
What is the difference between vertical scaling and horizontal scaling?
---
Vertical scaling makes one machine bigger, with more CPU or memory. The address stays the same, so it looks simple at the start. Horizontal scaling adds machines and shares the work among them. Both aim to carry load, but the method is different.

Vertical scaling has a ceiling, because even the largest size of one box stops at a rate. Horizontal scaling works when a request can run anywhere. If state is stuck on one local disk, the second machine does not help. In an interview, say this difference first, then the number.
:::

:::qa
Why not always scale vertically?
---
One machine has a ceiling. In this lesson assumption it is 800 orders per second, and the need is 2500, so a shortfall of 1700 remains. A bigger box may not exist, or the next upgrade may cost far more than the last one. During a restart, new orders wait.

While load stays inside the ceiling and the team is small, vertical scaling is fine. When a sale crosses that ceiling, you need more machines. Always choosing vertical hides the shortfall. Show the number, then decide.
:::

:::qa
What can break as soon as you add machines?
---
If the session lives on a local disk, the next request on another machine shows the user a missing session. If two machines invent the same order id on their own, you can get a duplicate id. And if every write locks one database row, the new machines sit with idle CPU and wait.

So the count of 7 in this lesson is only app machines. The store is not inside that count. You proceed on the idea that shared state needs its own design. Otherwise the horizontal picture is a group of boxes, not a system.
:::

:::qa
Is 2500 Flipkart's real traffic?
---
No. 800, 2500, and 400 are lesson assumptions, so you can practice subtraction and ceil.  That is the idea. Their private QPS, server count, or budget is not in this chapter, and you do not invent it.

Say the same thing in an interview. Write the assumption, name the unit, then compute. The listener is checking whether you give the number a source. A lesson assumption is a clean source. The company name is only an example.
:::

:::qa
Where does a load balancer sit in this picture?
---
It sits between the arrival and the app machines, so each request reaches one machine. Without it, every order falls on one box and the other boxes stay empty. This chapter does not detail its algorithms. Later chapters cover round robin and least connections.

For now it is enough that the horizontal count is real only when some splitter exists. Seven machines does not mean handing seven addresses to the user. A piece in front shares the work. Without it, the ceil number is fine on paper and the load in production still sits on one machine.
:::

:::qa
How do you decide that you need to scale?
---
First write the ceiling and the need, both in the same unit. If the need is under the ceiling, a vertical plan can be enough on the numbers. If the need is larger, show the shortfall, then compute the horizontal count. In this lesson 2500 is above 800, so vertical alone is not enough, and the count at 400 per machine is 7.

Say the limit with the decision. The app can be copied, the store can lock, and a spare is not inside this 7. Scaling is not a feeling. It is a comparison of two rates. Until that comparison is on paper, 'we should scale' is an unfinished line.
:::

