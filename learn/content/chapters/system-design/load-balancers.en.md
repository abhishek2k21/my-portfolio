---
title: "Load Balancers"
slug: load-balancers
section: system-design
description: "A load balancer sits in front and shares requests across machines. Round robin hands them out in order. Least connections picks the quietest machine, because dumping every request on one machine is bad for health."
tags: [load-balancer, round-robin, least-connections, health-check]
---

## Introduction

A load balancer is the piece that delivers a request to one machine without handing the user every machine address. In the scalability chapter we counted 7 machines. That count does no work until something in front shares the load. This chapter keeps two algorithms at concept level: round robin and least connections. The third idea is a health check, which means a machine that does not answer is taken off the list. This is not an internal Swiggy traffic map.

The numbers are small so you can count on your fingers. Round robin uses 10 requests and 3 servers. The counts come out 4, 3, and 3. Least connections uses open jobs of 2, 0, and 1, so the pick is server index 1, the one with 0 open jobs. Both programs are real integer logic, not a play about a cluster. You will run the same loop on paper that the code runs.

## 1. Where the balancer sits

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Where the balancer sits
subtitle: Like Swiggy showing orders being handed to machines
nodes: Client | Balancer | App
captions: one address | choice | work
pill: ok | focus
step: 1. Client | The client knows one address, so it does not have to remember a machine list. | focus: 0
step: 2. Balancer | The balancer chooses a machine, because that is the job in this chapter. | focus: 1
step: 3. App | The app does the real work of the request, such as validating an order. | focus: 2
:::

The user sees one address. Behind that address is the balancer, and behind the balancer are the app machines. For the balancer, the request body is usually just something to forward. It does not cook the order. It decides which machine will take this request. Without a balancer, either everything falls on one machine, or the client has to pick a machine. Leaving a machine list with the client is brittle, because machines come and go.

### 1.1 One door, many machines

:::steps
title: One door, many machines
subtitle: Like Swiggy and One door, many machines
nodes: Client | Balancer | App
captions: one address | choice | work
pill: ok | focus
step: 1. Client | The client knows one address, so it does not have to remember a machine list. | focus: 0
step: 2. Balancer | The balancer chooses a machine, because that is the job in this chapter. | focus: 1
step: 3. App | The app does the real work of the request, such as validating an order. | focus: 2
:::

You will also hear this split under the names L4 and L7. L4 looks at the connection, such as IP and port, and pushes the bytes forward. L7 can look at the request path, so /orders can go to one pool and /menu to another. That is enough in an interview. Do not memorize a packet format or a vendor model number. Say what the choice is based on: only the connection, or the request path as well.

The balancer is itself a machine, so it can fail too. One balancer is a single point of failure. In production people keep more than one, but this lesson's program is not counting that redundancy. You can add one line to the answer: the algorithm below assumes the balancer itself is up. Without that, the count of 4, 3, 3 is true only while the thing making the choice is alive. The machine list and the balancer's own health are separate questions.

### 1.2 What a bad split does

:::steps
title: What a bad split does
subtitle: Like Swiggy and What a bad split does
nodes: All to one | Idle boxes | Queue
captions: server 0 | wasted | latency
pill: ok | focus
step: 1. All to one | If every request goes to server 0, the other servers have idle CPU. | focus: 0
step: 2. Idle boxes | An idle box still costs money, but it finishes no order, so the money is wasted. | focus: 1
step: 3. Queue | A line forms on server 0, which means latency grows even though you have more machines. | focus: 2
:::

Latency here has the same meaning as in the previous chapter: the wait for one request. If the balancer dumps everything on one machine, you bought machines and the wait still comes from that one machine's queue. Throughput, meaning the work finished in one second, also sticks at that one machine's ceiling. The other machines do not lift that ceiling. So the algorithm is not decoration. It is what makes the horizontal count true.

Another bad split is sticky when you do not need stickiness. Sticky means every request from one user goes to the same machine. You want that when the session lives in local memory. If the session is in a shared store, sticky only skews the load, because one busy user fills one machine. The numbers in this chapter do not assume sticky. Round robin gives each request to the next server, without remembering the user.

## 2. Round robin

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Round robin
subtitle: Like Swiggy showing ten requests across three servers
nodes: Request | Index | Count
captions: 1 to 10 | mod 3 | 4 3 3
pill: ok | focus
step: 1. Request | Ten requests arrive one after another, because the loop runs i from 0 through 9. | focus: 0
step: 2. Index | The server index is i % 3, so the sequence 0, 1, 2 repeats. | focus: 1
step: 3. Count | At the end the counts are 4, 3, 3, which is the program's one line. | focus: 2
:::

The round robin rule is one line: the next request goes to the next machine, and after the last machine you return to the first. The rule does not look at how busy a machine is. That is why it is cheap and easy to predict. In this lesson assumption there are 10 requests and 3 servers. The indexes run 0, 1, 2, 0, 1, 2, 0, 1, 2, 0. Server 0 receives request numbers 1, 4, 7, and 10, which is 4. Server 1 receives 3. Server 2 receives 3.

### 2.1 Count in order

:::steps
title: Count in order
subtitle: Like Swiggy and Count in order
nodes: Request | Index | Count
captions: 1 to 10 | mod 3 | 4 3 3
pill: ok | focus
step: 1. Request | Ten requests arrive one after another, because the loop runs i from 0 through 9. | focus: 0
step: 2. Index | The server index is i % 3, so the sequence 0, 1, 2 repeats. | focus: 1
step: 3. Count | At the end the counts are 4, 3, 3, which is the program's one line. | focus: 2
:::

On paper draw three boxes, 0, 1, and 2. For each request put a tick in the next box, and after the third box return to the first. After ten ticks you should see 4, 3, 3. If you get 5, 5, 0, you alternated two servers and forgot the third. The program puts the same ticks, not with a map, with an int array. The output has spaces: 4, then 3, then 3. Do not expect an extra word.

Divide 10 by 3 and you get 3 full rounds plus 1 request left over. That leftover request lands on server 0, so it reaches 4 and the others stay at 3. Thinking with the remainder sounds good in an interview, because you are explaining the loop. If there were 9 requests, all three would be at 3, remainder 0. The program runs 10. A new request count is in the practice, where you compute the remainder yourself.

### 2.2 What the program prints

:::steps
title: What the program prints
subtitle: Like Swiggy and What the program prints
nodes: Loop | Array | Line
captions: i % 3 | counts | 4 3 3
pill: ok | focus
step: 1. Loop | The loop runs ten times, because requests are fixed at 10. | focus: 0
step: 2. Array | Three slots of the array grow, so each server has its own count. | focus: 1
step: 3. Line | The print is one line, 4 3 3, with no label. | focus: 2
:::

This program is not a concept model. It really does the modulo and grows an array. It opens no network socket, so it is not a stand-in for a distributed system. It is the same arithmetic you would do on a whiteboard. The comment says round robin hands the next request to the next server. The output must be exactly 4 3 3. If your paper has commas, drop them and match with spaces, because stdout has no comma.

Round robin becomes unfair when one request takes 10 ms and another takes 2 seconds. Counting both as one request makes the counts look even, but the busy machine is the one that received the long request. This lesson treats the 10 requests as the same size. When sizes differ, least connections makes more sense, because it looks at open jobs, not only at arrival order. The next section is that pick. Say the equal-size assumption here. Do not hide it.

This program counts 10 requests onto 3 servers with round robin. The index is i % 3, so the counts are 4, 3, and 3. The output is one line: 4 3 3. This is not live Swiggy traffic. The requests are treated as the same size. If you imagine 9 requests, all three counts would be 3, but the source uses 10.

```java RoundRobin.java run
public class RoundRobin {
    public static void main(String[] args) {
        // round robin hands the next request to the next server in order
        int servers = 3;
        int requests = 10;
        int[] counts = new int[servers];
        for (int i = 0; i < requests; i++) counts[i % servers]++;
        System.out.println(counts[0] + " " + counts[1] + " " + counts[2]);
    }
}
```

**Expected output**

```output
4 3 3
```

## 3. Least connections

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Least connections
subtitle: Like Swiggy showing the machine with the fewest open jobs
nodes: Open 2 | Open 0 | Pick 1
captions: server 0 | server 1 | winner
pill: ok | focus
step: 1. Open 2 | Server 0 has 2 jobs, so it is not the quiet one right now. | focus: 0
step: 2. Open 0 | Server 1 has 0, because that is the minimum. | focus: 1
step: 3. Pick 1 | Index 1 is chosen. Server 2's 1 is still greater than 0. | focus: 2
:::

Least connections chooses the machine that currently has the fewest open jobs. Round robin looks at order. This looks at load. In this lesson the open jobs on three servers are 2, 0, and 1. The smallest is 0, which sits at index 1. The program prints that index. If two servers have an equal open count, this loop keeps the earlier one, because it updates only when the new count is strictly smaller.

### 3.1 Read the open jobs

:::steps
title: Read the open jobs
subtitle: Like Swiggy and Read the open jobs
nodes: Open 2 | Open 0 | Pick 1
captions: server 0 | server 1 | winner
pill: ok | focus
step: 1. Open 2 | Server 0 has 2 jobs, so it is not the quiet one right now. | focus: 0
step: 2. Open 0 | Server 1 has 0, because that is the minimum. | focus: 1
step: 3. Pick 1 | Index 1 is chosen. Server 2's 1 is still greater than 0. | focus: 2
:::

The dry run is direct. Start pick at 0, where open is 2. At i = 1, open is 0, which is smaller than 2, so pick becomes 1. At i = 2, open is 1, which is not smaller than 0, so pick stays 1. Print 1. If you printed 2, you returned the last index, not the minimum. If you printed 0, you let the first machine win every time. Both mistakes come from forgetting the loop condition.

An open job here means a request that has not finished yet. The count is right only when the machine reports that number, or the balancer keeps a connection count. An old number, such as a 0 from five seconds ago, can cause a bad pick. This lesson's array is treated as current. In the interview say one line: you assume the open counts are fresh. Without that, least connections is a stale leaderboard, which can show a quiet machine as busy.

### 3.2 The index is the answer

:::steps
title: The index is the answer
subtitle: Like Swiggy and The index is the answer
nodes: Scan | Min | Index
captions: left to right | strict < | 1
pill: ok | focus
step: 1. Scan | The loop scans from left to right, because that is the array order. | focus: 0
step: 2. Min | An update happens only when the new open count is strictly smaller, so a tie keeps the old pick. | focus: 1
step: 3. Index | The print is not the open count. It is index 1, and that is the output. | focus: 2
:::

People often print 0 because they remember the minimum value, not the index. The program reports the place, not the value. You need the index of the machine that should receive the request. The value 0 says how idle it is. Index 1 says where to send. Keep them apart in the sentence: the minimum is 0 open jobs, at server index 1. The output is only 1, so you do not forget the index.

Remember the tie rule. If the open array is 1, 1, 1, pick stays 0, because no later value is strictly smaller. That is deterministic, which is good for a lesson. In production a tie might use another rule, such as the server after the last pick. Do not invent that rule and call it Swiggy's. Here the rule is in the code: strict less-than. Practice gives you a tie array so you do not skip this edge.

This program chooses an index among servers whose open jobs are 2, 0, and 1. The smallest, under a strictly-smaller rule, is index 1. The output is only 1, not the open count 0. This is not a live connection table. The counts are treated as fresh lesson numbers. On a tie the earlier index stays, because an equal value does not update the pick.

```java LeastConn.java run
public class LeastConn {
    public static void main(String[] args) {
        // least connections picks the server with the fewest open jobs
        int[] open = {2, 0, 1};
        int pick = 0;
        for (int i = 1; i < open.length; i++) {
            if (open[i] < open[pick]) pick = i;
        }
        System.out.println(pick);
    }
}
```

**Expected output**

```output
1
```

## 4. Health and stickiness

:::company
name: Swiggy
url: https://www.swiggy.com
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Health and stickiness
subtitle: Like Swiggy showing taking a dead machine off the list
nodes: Probe | Fail | Skip
captions: small call | no answer | other servers
pill: ok | focus
step: 1. Probe | A health check is a small call, not a real order, so it should stay cheap. | focus: 0
step: 2. Fail | If no answer comes, remove the machine from the choice list, because it will not do the work right now. | focus: 1
step: 3. Skip | The next request goes to the machines that remain, which means the dead index is skipped. | focus: 2
:::

An algorithm can choose the right machine only when the list contains live machines. A health check is a small request that asks whether the machine is answering. If it fails, take it out of round robin's next index, or you will send its share of requests into errors. When it comes back, put it on the list again. The interval of that check is not fixed in this lesson. The idea is that the choice list and the full fleet can differ.

### 4.1 Remove a dead machine

:::steps
title: Remove a dead machine
subtitle: Like Swiggy and Remove a dead machine
nodes: Probe | Fail | Skip
captions: small call | no answer | other servers
pill: ok | focus
step: 1. Probe | A health check is a small call, not a real order, so it should stay cheap. | focus: 0
step: 2. Fail | If no answer comes, remove the machine from the choice list, because it will not do the work right now. | focus: 1
step: 3. Skip | The next request goes to the machines that remain, which means the dead index is skipped. | focus: 2
:::

Suppose index 1 of the three round robin machines is dead. Ten requests now split across 0 and 2. You might see 5 and 5, or 6 and 4, depending on how you skip the dead index inside the loop. This chapter's program does not count a dead machine, so the 4 3 3 output stays clean. You will do the skip yourself in practice. In the interview say: you remove unhealthy targets before you apply round robin. Otherwise you mix a healthy count with the full fleet count.

The health check is itself load. If you send a heavy request every 10 ms, you tire the machines in the name of checking them. A light path, such as /health that only says the process is alive, is enough for this concept. That path should not scan a full database table, or the check becomes the outage. Do not invent a Swiggy health URL here. The name /health is a common pattern, not their private route.

### 4.2 When sticky is acceptable

:::steps
title: When sticky is acceptable
subtitle: Like Swiggy and When sticky is acceptable
nodes: Local session | Same machine | Shared store
captions: memory | sticky | any machine
pill: ok | focus
step: 1. Local session | If the session lives only in that machine's memory, the next request must return there. | focus: 0
step: 2. Same machine | Sticky keeps that user on the same machine, so the session is found. | focus: 1
step: 3. Shared store | If the session is in a shared store, sticky is unnecessary, because any machine can read it. | focus: 2
:::

Sticky is less an algorithm and more a constraint. On top of round robin you add a rule that user U always goes to server S. While U is active, S grows with U, not with the other users. One very active user heats one machine while the others look idle. So do not make sticky the default. Name it when you have a local session and you are not spending time to move that session to a shared store.

Keep this speaking order. First, where the balancer sits. Then round robin, 10 requests, counts 4 3 3, and the equal-size assumption. Then least connections, open jobs 2 0 1, pick index 1, and the fresh-count assumption. Then a health check removes the dead machine from the list. Then sticky, only when the session is local. Then stop. A vendor name, a packet diagram, and a company's private QPS do not belong in this answer. The lesson numbers are enough.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A load balancer chooses one machine for each request. | A load balancer picks one machine per request.
line: Round robin on 10 requests and 3 servers prints 4 3 3. | Round robin with 10 requests and 3 servers prints 4 3 3.
line: Least connections picks index 1 when the open jobs are 2, 0, and 1. | With open jobs 2, 0, and 1, least connections picks index 1.
line: I remove a dead machine before I count the split. | Remove a dead machine before counting the split.
line: Sticky is for a local session, not the default. | Sticky belongs to a local session, not to the default.
line: These counts are a lesson assumption, not a private traffic split. | These counts are a lesson assumption, not a private traffic split.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Where the balancer sits.** You will also hear this split under the names L4 and L7. L4 looks at the connection, such as IP and port, and pushes the bytes forward. L7 can look at the request path, so /orders can go to one pool and /menu to another. That is enough in an interview. Do not memorize a packet format or a vendor model number. Say what the choice is based on: only the connection, or the request path as well.
- **2. Round robin.** On paper draw three boxes, 0, 1, and 2. For each request put a tick in the next box, and after the third box return to the first. After ten ticks you should see 4, 3, 3. If you get 5, 5, 0, you alternated two servers and forgot the third. The program puts the same ticks, not with a map, with an int array. The output has spaces: 4, then 3, then 3. Do not expect an extra word.
- **3. Least connections.** The dry run is direct. Start pick at 0, where open is 2. At i = 1, open is 0, which is smaller than 2, so pick becomes 1. At i = 2, open is 1, which is not smaller than 0, so pick stays 1. Print 1. If you printed 2, you returned the last index, not the minimum. If you printed 0, you let the first machine win every time. Both mistakes come from forgetting the loop condition.
- **4. Health and stickiness.** Suppose index 1 of the three round robin machines is dead. Ten requests now split across 0 and 2. You might see 5 and 5, or 6 and 4, depending on how you skip the dead index inside the loop. This chapter's program does not count a dead machine, so the 4 3 3 output stays clean. You will do the skip yourself in practice. In the interview say: you remove unhealthy targets before you apply round robin. Otherwise you mix a healthy count with the full fleet count.

## Practice Questions

1. With 10 requests and 3 servers, what are the round robin counts?

:::answer
**Answer:** Tick with i % 3, then count the three boxes.

1. The indexes 0, 1, 2 repeat.
2. Server 0 receives 4 requests, because 10 = 3*3 + 1.
3. Server 1 receives 3.
4. Server 2 receives 3. The line is 4 3 3.

**Edges:** If there are 9 requests, the counts are 3 3 3. If there are 11, they are 4 4 3.
:::

2. Open jobs are 2, 0, and 1. Which index does least connections choose?

:::answer
**Answer:** Update the pick on a strictly smaller value. Do not print the value.

1. Start pick at 0, value 2.
2. Index 1 has value 0, which is smaller, so pick becomes 1.
3. Index 2 has value 1, which is not smaller than 0, so pick stays.
4. The output is 1.

**Edges:** If the array is 0, 0, 1, pick stays 0, because the second 0 is not strictly smaller.
:::

3. If open jobs are 1, 1, and 1, what is the pick?

:::answer
**Answer:** On a tie the first index wins, because the update uses strict less-than.

1. pick = 0, value 1.
2. Index 1 is equal, so no update.
3. Index 2 is also equal, so no update.
4. The answer is 0.

**Edges:** If the rule were <=, the last index 2 would win. This lesson's rule is <.
:::

4. In round robin, server 1 is dead. How do you count 6 requests on servers 0 and 2, skipping the dead one?

:::answer
**Answer:** Build a list of only live indexes, then run round robin on that list.

1. The live list is 0, 2.
2. Six requests alternate on this length-2 list.
3. Server 0 gets 3, server 2 gets 3.
4. Server 1 gets 0, because it is not on the list.

**Edges:** If you count 4 3 3 without skipping the dead server, you are treating errors as successful requests.
:::

5. The session is in local memory. Do you want sticky?

:::answer
**Answer:** Yes, or the next request will not find the session on another machine.

1. The session is in that process's memory.
2. The other machine does not have that memory.
3. Sticky keeps the user on that same machine.
4. The answer is yes, until the session moves to a shared store.

**Edges:** If the session moves to a shared store, remove sticky, or the load stays skewed.
:::

6. 9 requests, 3 servers, round robin. What are the counts?

:::answer
**Answer:** The remainder is 0, so all three are equal.

1. 9 / 3 = 3 exactly.
2. No extra request is left over.
3. Each server receives 3.
4. The line is 3 3 3.

**Edges:** The moment a 10th request arrives, the line becomes 4 3 3, which is the program's case.
:::

## Assignment

Change RoundRobin requests to 11, write the new counts on paper, then run the code and match. Change the LeastConn array to 3, 1, 1, write the pick, and explain the tie rule in one line. Under that, write that these are lesson numbers, not a Swiggy connection table, and that a dead server is not included in this program.

## Q&A

:::qa
What does a load balancer do?
---
It sits behind the client's one address and chooses an app machine for each request. It does not do the business work of the order. Without it, a horizontal machine count stays on paper and the load falls on one box.

In this chapter the choice happens in two ways. Round robin hands requests out in order. Least connections gives the machine with the fewest open jobs. A health check removes a dead machine from the list. This is not a private Swiggy diagram.
:::

:::qa
What is the difference between round robin and least connections?
---
Round robin gives the next request to the next machine and does not look at busyness. With 10 requests and 3 servers the counts are 4, 3, 3, if every request is the same size. It is cheap and predictable.

Least connections looks at open jobs. In the array 2, 0, 1 the pick is index 1. When request length differs, this is fairer, but the counts must be fresh. On equal open jobs, this lesson's rule keeps the earlier index.
:::

:::qa
What do L4 and L7 mean, in short?
---
L4 makes the choice from connection information, such as IP and port, and forwards the bytes. It does not know the path. L7 can see the request path, so /orders and /menu can go to different pools.

In an interview you do not need to recite a packet header. Say what the choice is based on. Do not attach a vendor product name. Nothing here claims a company's real balancer model.
:::

:::qa
Why do you need a health check?
---
The algorithm runs on the indexes in the list. If a dead machine is on the list, its share of requests becomes errors. The check is a small call that asks whether the process is answering. On failure, skip that index.

The check itself should not be heavy, or the check becomes the load. A light path such as /health is enough for the concept. It is not a company's private URL. The program shows 4 3 3 only when all three servers are on the choice list.
:::

:::qa
When would you use a sticky session?
---
When the session lives only in that machine's local memory, the next request must return there, or the user will not find the session. Sticky is the constraint that user U stays on server S.

When the session is in a shared store, sticky is unnecessary. It skews the load, because one active user fills one machine. Keep round robin as the default and call sticky the exception. Do not invent a company's session design.
:::

:::qa
Is 4 3 3 a measured Swiggy split?
---
No. It is a lesson assumption of 10 requests and 3 servers, so the modulo can be done by hand. Swiggy's public site shows one order going to a restaurant. This lesson splits 10 requests across 3 servers with modulo. Their real request mix, server count, or balancer product is not inside this number.

Give that disclaimer in the interview. The number is small so you can count 4, 3, 3 yourself. Quoting a large secret QPS does not make this answer stronger or more honest.
:::

