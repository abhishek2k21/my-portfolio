---
title: "Microservices, clients, and discovery"
slug: microservices
section: spring
description: "Learn microservices by tracing order 12 and amount 100 across an order service, a payment client, and discovery."
tags: [microservices, webclient, discovery]
---

## Introduction

Microservices, clients, and discovery is a rule you should be able to say out loud in a backend interview. A microservice is a separately deployed service that does one business job and keeps its own data. A picture that helps: one counter only takes orders, another counter only takes payment, and they do not sit inside one desk. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: Split by business, HTTP client, Discovery, and Data ownership. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: if both services write the same database, the split is a lie. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. Split by business

:::company
name: LinkedIn
url: https://www.linkedin.com/
hi: LinkedIn ke ek seekhne wale scene mein a system like LinkedIn could call another service by name and pick a healthy host. Yeh LinkedIn ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Microservices, Feign, WebClient, discovery sirf padhai ka example hai.
en: In a public learning example, a system like LinkedIn could call another service by name and pick a healthy host. This is not a private number and not an internal design from LinkedIn.
:::

:::steps
title: Split by business
subtitle: Like LinkedIn showing order 12 separate from payment
nodes: Order | Pay | Call
captions: owns row | owns charge | http
pill: ok | focus
step: 1. Order | Put order 12 and amount 100 on the node Order. The order service owns the order. The payment service owns the money. An HTTP call sits between them. | focus: 0
step: 2. Pay | Move to Pay and run the sample. Order 12 with amount 100 is sent from the order service to payment. | focus: 1
step: 3. Call | On the last node Call, check the boundary. If you keep both in one table, you do not get the benefit of a separate deploy. | focus: 2
:::

Learn the rule by executing it once. A split follows a business capability, not a random class. Orders and payments change for different reasons. The execution is small on purpose: order 12, amount 100. Order 12 with amount 100 stays in the order service, and the charge is asked from the payment service. After that execution, Split by business is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Turning every class into a service creates a crowd of network calls and adds latency inside one team. If you describe only the green case, a reviewer will ask what Split by business does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 Order service and payment service

:::steps
title: Order service and payment service
subtitle: Like LinkedIn and Order service and payment service
nodes: Order | Pay | Call
captions: owns row | owns charge | http
pill: ok | focus
step: 1. Order | Put order 12 and amount 100 on the node Order. The order service owns the order. The payment service owns the money. An HTTP call sits between them. | focus: 0
step: 2. Pay | Move to Pay and run the sample. Order 12 with amount 100 is sent from the order service to payment. | focus: 1
step: 3. Call | On the last node Call, check the boundary. If you keep both in one table, you do not get the benefit of a separate deploy. | focus: 2
:::

Order service and payment service means this in plain words. The order service owns the order. The payment service owns the money. An HTTP call sits between them. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Order 12 with amount 100 is sent from the order service to payment. If you cannot recompute that by hand, the definition is still foggy.

The boundary for Order service and payment service is the case people skip. If you keep both in one table, you do not get the benefit of a separate deploy. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised.

### 1.2 Not a random class split

:::steps
title: Not a random class split
subtitle: Like LinkedIn and Not a random class split
nodes: Capability | Team | Deploy
captions: one job | can own it | one service
pill: ok | focus
step: 1. Capability | Put order 12 and amount 100 on the node Capability. A service should be big enough for one team to understand, and small enough to change for one reason. | focus: 0
step: 2. Team | Move to Team and run the sample. Do not make the tax helper for order 12 and amount 100 its own service if it is only one method. | focus: 1
step: 3. Deploy | On the last node Deploy, check the boundary. Very small services bring a network failure onto every method. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. Do not make the tax helper for order 12 and amount 100 its own service if it is only one method. Call this part Not a random class split. A service should be big enough for one team to understand, and small enough to change for one reason. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. Very small services bring a network failure onto every method. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Not a random class split unfinished if you skip that line.

## 2. HTTP client

:::company
name: LinkedIn
url: https://www.linkedin.com/
hi: LinkedIn ke ek seekhne wale scene mein a system like LinkedIn could call another service by name and pick a healthy host. Yeh LinkedIn ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Microservices, Feign, WebClient, discovery sirf padhai ka example hai.
en: In a public learning example, a system like LinkedIn could call another service by name and pick a healthy host. This is not a private number and not an internal design from LinkedIn.
:::

:::steps
title: HTTP client
subtitle: Like LinkedIn showing order 12 calling payment with a timeout
nodes: Name | Path | Amount
captions: payment | charge | 100
pill: ok | focus
step: 1. Name | Put order 12 and amount 100 on the node Name. A client call builds the URL of another service and reads the response. It is not a local method call. | focus: 0
step: 2. Path | Move to Path and run the sample. Order 12 with amount 100 is sent to the payment service as a GET. | focus: 1
step: 3. Amount | On the last node Amount, check the boundary. Do not expect a local style exception. On the network, timeout, 500, and connection reset are different. | focus: 2
:::

Hold the helper story to one order. Feign and WebClient are both HTTP clients. Feign shows the call as an interface. WebClient composes the request. Do the arithmetic or the status check out loud. GET payment for order 12 and amount 100 goes out with a timeout of 300 milliseconds. That concrete line is the whole point of studying HTTP client with amount 100.

Before you close the page, say the break without looking. Without a timeout, one slow payment call stalls the whole order service. Then say the success sample again: order 12, amount 100, under the name HTTP client. If either sentence is missing, the revision is not done. Keep the name HTTP client tied to order 12 and amount 100 so the revision stays concrete.

### 2.1 A client call

:::steps
title: A client call
subtitle: Like LinkedIn and A client call
nodes: Name | Path | Amount
captions: payment | charge | 100
pill: ok | focus
step: 1. Name | Put order 12 and amount 100 on the node Name. A client call builds the URL of another service and reads the response. It is not a local method call. | focus: 0
step: 2. Path | Move to Path and run the sample. Order 12 with amount 100 is sent to the payment service as a GET. | focus: 1
step: 3. Amount | On the last node Amount, check the boundary. Do not expect a local style exception. On the network, timeout, 500, and connection reset are different. | focus: 2
:::

Read this as a bug you want to prevent. A client call builds the URL of another service and reads the response. It is not a local method call. The safe walk uses order 12 and amount 100. Order 12 with amount 100 is sent to the payment service as a GET. That is A client call with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. Do not expect a local style exception. On the network, timeout, 500, and connection reset are different. Keep amount 100 as the good input for A client call, then show the input that must not follow the same branch. That pair is the answer.

This program shows A client call with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java PayClientCall.java run
public class PayClientCall {
    public static void main(String[] args) {
        // concept-model of a client calling payment for order 12 with a timeout budget
        String service = "payment";
        int amount = 100;
        int timeoutMs = 300;
        System.out.println("GET " + service + " order 12 amount " + amount + " timeoutMs " + timeoutMs);
    }
}
```

**Expected output**

```output
GET payment order 12 amount 100 timeoutMs 300
```

### 2.2 A timeout must exist

:::steps
title: A timeout must exist
subtitle: Like LinkedIn and A timeout must exist
nodes: Budget | Wait | Stop
captions: 300 ms | not forever | fail
pill: ok | focus
step: 1. Budget | Put order 12 and amount 100 on the node Budget. A timeout is the upper bound on how long you will wait for the other service. | focus: 0
step: 2. Wait | Move to Wait and run the sample. The call for order 12 and amount 100 does not wait longer than 300 milliseconds. | focus: 1
step: 3. Stop | On the last node Stop, check the boundary. After a timeout the payment might already have happened. Do not cut a second charge with a blind retry. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. The call for order 12 and amount 100 does not wait longer than 300 milliseconds. On the right write the name A timeout must exist. A timeout is the upper bound on how long you will wait for the other service. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. After a timeout the payment might already have happened. Do not cut a second charge with a blind retry. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain A timeout must exist.

## 3. Discovery

:::company
name: LinkedIn
url: https://www.linkedin.com/
hi: LinkedIn ke ek seekhne wale scene mein a system like LinkedIn could call another service by name and pick a healthy host. Yeh LinkedIn ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Microservices, Feign, WebClient, discovery sirf padhai ka example hai.
en: In a public learning example, a system like LinkedIn could call another service by name and pick a healthy host. This is not a private number and not an internal design from LinkedIn.
:::

:::steps
title: Discovery
subtitle: Like LinkedIn showing order 12 choosing a healthy host
nodes: Name | Hosts | List
captions: payment | pay-a pay-b | lookup
pill: ok | focus
step: 1. Name | Put order 12 and amount 100 on the node Name. A registry joins a name to a list of hosts. Do not write the IP in code. | focus: 0
step: 2. Hosts | Move to Hosts and run the sample. Order 12 looks up hosts by the name payment, and amount 100 goes on the call after that. | focus: 1
step: 3. List | On the last node List, check the boundary. Do not call an empty list. Fail immediately instead of waiting forever. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. pay-a is down and pay-b is up, so order 12 goes through pay-b. Keep order 12 and amount 100 as the sample beside this case. Call this part Discovery. Discovery is a registry where services register their hosts. The client picks a healthy instance by name. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. If the registry is stale, the client can treat a dead host as healthy. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Discovery unfinished if you skip that line.

### 3.1 A registry of hosts

:::steps
title: A registry of hosts
subtitle: Like LinkedIn and A registry of hosts
nodes: Name | Hosts | List
captions: payment | pay-a pay-b | lookup
pill: ok | focus
step: 1. Name | Put order 12 and amount 100 on the node Name. A registry joins a name to a list of hosts. Do not write the IP in code. | focus: 0
step: 2. Hosts | Move to Hosts and run the sample. Order 12 looks up hosts by the name payment, and amount 100 goes on the call after that. | focus: 1
step: 3. List | On the last node List, check the boundary. Do not call an empty list. Fail immediately instead of waiting forever. | focus: 2
:::

A reviewer asks what A registry of hosts changes for a single request. A registry joins a name to a list of hosts. Do not write the IP in code. You answer with the sample, not with a diagram full of arrows. Order 12 looks up hosts by the name payment, and amount 100 goes on the call after that. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of A registry of hosts. Then apply this break: Do not call an empty list. Fail immediately instead of waiting forever. Both checks belong in the spoken answer. Keep the name A registry of hosts tied to order 12 and amount 100 so the revision stays concrete.

### 3.2 Pick a healthy host

:::steps
title: Pick a healthy host
subtitle: Like LinkedIn and Pick a healthy host
nodes: Down | Up | Pick
captions: pay-a | pay-b | pay-b
pill: ok | focus
step: 1. Down | Put order 12 and amount 100 on the node Down. Healthy means the registry or a health check currently treats that host as up. | focus: 0
step: 2. Up | Move to Up and run the sample. Order 12 skips pay-a because it is down, and chooses pay-b. Keep order 12 and amount 100 as the sample beside this case. | focus: 1
step: 3. Pick | On the last node Pick, check the boundary. Taking the first host and ignoring health wastes the request on a down host. | focus: 2
:::

Learn the rule by executing it once. Healthy means the registry or a health check currently treats that host as up. The execution is small on purpose: order 12, amount 100. Order 12 skips pay-a because it is down, and chooses pay-b. Keep order 12 and amount 100 as the sample beside this case. After that execution, Pick a healthy host is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Taking the first host and ignoring health wastes the request on a down host. If you describe only the green case, a reviewer will ask what Pick a healthy host does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

This program shows Pick a healthy host with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java PickHealthyHost.java run
public class PickHealthyHost {
    public static void main(String[] args) {
        // concept-model skips a down host and picks the first healthy one
        String[] hosts = {"pay-a", "pay-b"};
        boolean[] up = {false, true};
        String chosen = "none";
        for (int i = 0; i < hosts.length; i++) {
            if (up[i]) {
                chosen = hosts[i];
                break;
            }
        }
        System.out.println("order 12 via " + chosen);
    }
}
```

**Expected output**

```output
order 12 via pay-b
```

## 4. Data ownership

:::company
name: LinkedIn
url: https://www.linkedin.com/
hi: LinkedIn ke ek seekhne wale scene mein a system like LinkedIn could call another service by name and pick a healthy host. Yeh LinkedIn ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Microservices, Feign, WebClient, discovery sirf padhai ka example hai.
en: In a public learning example, a system like LinkedIn could call another service by name and pick a healthy host. This is not a private number and not an internal design from LinkedIn.
:::

:::steps
title: Data ownership
subtitle: Like LinkedIn showing order 12 in its table, payment in its own
nodes: Order | Table | Pay
captions: service | orders | other table
pill: ok | focus
step: 1. Order | Put order 12 and amount 100 on the node Order. Ownership means a schema change arrives with that team deploy. | focus: 0
step: 2. Table | Move to Table and run the sample. The column that holds amount 100 for order 12 changes with the order service deploy, not with the payment team. | focus: 1
step: 3. Pay | On the last node Pay, check the boundary. If another service needs the column, give an API, not the table password. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. Order 12 amount 100 lives in the order table. The payment lives in its own charge table. On the right write the name Data ownership. Each service owns its tables. Another service does not write those tables directly. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. A direct write on a shared database breaks both the transaction boundary and the deploy boundary. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Data ownership.

### 4.1 Each service owns its tables

:::steps
title: Each service owns its tables
subtitle: Like LinkedIn and Each service owns its tables
nodes: Order | Table | Pay
captions: service | orders | other table
pill: ok | focus
step: 1. Order | Put order 12 and amount 100 on the node Order. Ownership means a schema change arrives with that team deploy. | focus: 0
step: 2. Table | Move to Table and run the sample. The column that holds amount 100 for order 12 changes with the order service deploy, not with the payment team. | focus: 1
step: 3. Pay | On the last node Pay, check the boundary. If another service needs the column, give an API, not the table password. | focus: 2
:::

Separate the word from the effect. The word is Each service owns its tables. The effect on the sample is next. Ownership means a schema change arrives with that team deploy. The column that holds amount 100 for order 12 changes with the order service deploy, not with the payment team. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. If another service needs the column, give an API, not the table password. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that Each service owns its tables must handle.

### 4.2 No shared database writes

:::steps
title: No shared database writes
subtitle: Like LinkedIn and No shared database writes
nodes: Two apps | One table | Coupling
captions: both write | orders | stuck together
pill: ok | focus
step: 1. Two apps | Put order 12 and amount 100 on the node Two apps. A shared write means two services depend on one table and a separate deploy is no longer safe. | focus: 0
step: 2. One table | Move to One table and run the sample. If the payment service updates amount 100 for order 12 directly, the order service validation is skipped. | focus: 1
step: 3. Coupling | On the last node Coupling, check the boundary. A read replica is a different matter. Keep the write path with one service. | focus: 2
:::

Hold the helper story to one order. A shared write means two services depend on one table and a separate deploy is no longer safe. Do the arithmetic or the status check out loud. If the payment service updates amount 100 for order 12 directly, the order service validation is skipped. That concrete line is the whole point of studying No shared database writes with amount 100.

Before you close the page, say the break without looking. A read replica is a different matter. Keep the write path with one service. Then say the success sample again: order 12, amount 100, under the name No shared database writes. If either sentence is missing, the revision is not done.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The order service owns the order The payment service owns the money. | The order service owns the order. The payment service owns the money. An HTTP call sits between them.
line: A service should be big enough for one team to understand, and. | A service should be big enough for one team to understand, and small enough to change for one reason.
line: A client call builds the URL of another service and reads the. | A client call builds the URL of another service and reads the response. It is not a local method call.
line: A timeout is the upper bound on how long you will wait. | A timeout is the upper bound on how long you will wait for the other service.
line: A registry joins a name to a list of hosts Do not. | A registry joins a name to a list of hosts. Do not write the IP in code.
line: Healthy means the registry or a health check currently treats that host. | Healthy means the registry or a health check currently treats that host as up.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Split by business.** Order service and payment service means this in plain words. The order service owns the order. The payment service owns the money. An HTTP call sits between them. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Order 12 with amount 100 is sent from the order service to payment. If you cannot recompute that by hand, the definition is still foggy.
- **2. HTTP client.** Read this as a bug you want to prevent. A client call builds the URL of another service and reads the response. It is not a local method call. The safe walk uses order 12 and amount 100. Order 12 with amount 100 is sent to the payment service as a GET. That is A client call with the numbers still visible, not a definition floating alone.
- **3. Discovery.** A reviewer asks what A registry of hosts changes for a single request. A registry joins a name to a list of hosts. Do not write the IP in code. You answer with the sample, not with a diagram full of arrows. Order 12 looks up hosts by the name payment, and amount 100 goes on the call after that. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. Data ownership.** Separate the word from the effect. The word is Each service owns its tables. The effect on the sample is next. Ownership means a schema change arrives with that team deploy. The column that holds amount 100 for order 12 changes with the order service deploy, not with the payment team. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain Order service and payment service using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: The order service owns the order. The payment service owns the money. An HTTP call sits between them. Sample: Order 12 with amount 100 is sent from the order service to payment.

1. Write the inputs: order id 12 and amount 100. The node Order holds that sample.
2. Apply the rule: The order service owns the order. The payment service owns the money. An HTTP call sits between them.
3. Compute the sample result: Order 12 with amount 100 is sent from the order service to payment.
4. After that, write the boundary: If you keep both in one table, you do not get the benefit of a separate deploy.

**Edges:** Boundary: If you keep both in one table, you do not get the benefit of a separate deploy. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run Not a random class split. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: A service should be big enough for one team to understand, and small enough to change for one reason. Sample: Do not make the tax helper for order 12 and amount 100 its own service if it is only one method.

1. Write the inputs: order id 12 and amount 100. The node Capability holds that sample.
2. Apply the rule: A service should be big enough for one team to understand, and small enough to change for one reason.
3. Compute the sample result: Do not make the tax helper for order 12 and amount 100 its own service if it is only one method.
4. After that, write the boundary: Very small services bring a network failure onto every method.

**Edges:** Boundary: Very small services bring a network failure onto every method. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does A client call change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: A client call builds the URL of another service and reads the response. It is not a local method call. Sample: Order 12 with amount 100 is sent to the payment service as a GET.

1. Write the inputs: order id 12 and amount 100. The node Name holds that sample.
2. Apply the rule: A client call builds the URL of another service and reads the response. It is not a local method call.
3. Compute the sample result: Order 12 with amount 100 is sent to the payment service as a GET.
4. After that, write the boundary: Do not expect a local style exception. On the network, timeout, 500, and connection reset are different.

**Edges:** Boundary: Do not expect a local style exception. On the network, timeout, 500, and connection reset are different. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk A timeout must exist by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: A timeout is the upper bound on how long you will wait for the other service. Sample: The call for order 12 and amount 100 does not wait longer than 300 milliseconds.

1. Write the inputs: order id 12 and amount 100. The node Budget holds that sample.
2. Apply the rule: A timeout is the upper bound on how long you will wait for the other service.
3. Compute the sample result: The call for order 12 and amount 100 does not wait longer than 300 milliseconds.
4. After that, write the boundary: After a timeout the payment might already have happened. Do not cut a second charge with a blind retry.

**Edges:** Boundary: After a timeout the payment might already have happened. Do not cut a second charge with a blind retry. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of A registry of hosts, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: A registry joins a name to a list of hosts. Do not write the IP in code. Sample: Order 12 looks up hosts by the name payment, and amount 100 goes on the call after that.

1. Write the inputs: order id 12 and amount 100. The node Name holds that sample.
2. Apply the rule: A registry joins a name to a list of hosts. Do not write the IP in code.
3. Compute the sample result: Order 12 looks up hosts by the name payment, and amount 100 goes on the call after that.
4. After that, write the boundary: Do not call an empty list. Fail immediately instead of waiting forever.

**Edges:** Boundary: Do not call an empty list. Fail immediately instead of waiting forever. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach Pick a healthy host to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: Healthy means the registry or a health check currently treats that host as up. Sample: Order 12 skips pay-a because it is down, and chooses pay-b. Keep order 12 and amount 100 as the sample beside this case.

1. Write the inputs: order id 12 and amount 100. The node Down holds that sample.
2. Apply the rule: Healthy means the registry or a health check currently treats that host as up.
3. Compute the sample result: Order 12 skips pay-a because it is down, and chooses pay-b. Keep order 12 and amount 100 as the sample beside this case.
4. After that, write the boundary: Taking the first host and ignoring health wastes the request on a down host.

**Edges:** Boundary: Taking the first host and ignoring health wastes the request on a down host. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Microservices, clients, and discovery. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for LinkedIn.

## Q&A

:::qa
What is A client call, in one definition a fresher can repeat?
---
A client call builds the URL of another service and reads the response. It is not a local method call. The sample for this answer is order 12 with amount 100. Order 12 with amount 100 is sent to the payment service as a GET. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Do not expect a local style exception. On the network, timeout, 500, and connection reset are different. Do not invent a private number or an internal design for LinkedIn, because you do not have that data. You may say that a system like LinkedIn could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run A timeout must exist on order 12 with amount 100?
---
A timeout is the upper bound on how long you will wait for the other service. The sample for this answer is order 12 with amount 100. The call for order 12 and amount 100 does not wait longer than 300 milliseconds. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. After a timeout the payment might already have happened. Do not cut a second charge with a blind retry. Do not invent a private number or an internal design for LinkedIn, because you do not have that data. You may say that a system like LinkedIn could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of A registry of hosts?
---
A registry joins a name to a list of hosts. Do not write the IP in code. The sample for this answer is order 12 with amount 100. Order 12 looks up hosts by the name payment, and amount 100 goes on the call after that. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Do not call an empty list. Fail immediately instead of waiting forever. Do not invent a private number or an internal design for LinkedIn, because you do not have that data. You may say that a system like LinkedIn could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for Pick a healthy host?
---
Healthy means the registry or a health check currently treats that host as up. The sample for this answer is order 12 with amount 100. Order 12 skips pay-a because it is down, and chooses pay-b. Keep order 12 and amount 100 as the sample beside this case. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Taking the first host and ignoring health wastes the request on a down host. Do not invent a private number or an internal design for LinkedIn, because you do not have that data. You may say that a system like LinkedIn could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining Order service and payment service?
---
The order service owns the order. The payment service owns the money. An HTTP call sits between them. The sample for this answer is order 12 with amount 100. Order 12 with amount 100 is sent from the order service to payment. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If you keep both in one table, you do not get the benefit of a separate deploy. Do not invent a private number or an internal design for LinkedIn, because you do not have that data. You may say that a system like LinkedIn could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for Not a random class split, and why those numbers?
---
A service should be big enough for one team to understand, and small enough to change for one reason. The sample for this answer is order 12 with amount 100. Do not make the tax helper for order 12 and amount 100 its own service if it is only one method. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Very small services bring a network failure onto every method. Do not invent a private number or an internal design for LinkedIn, because you do not have that data. You may say that a system like LinkedIn could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

