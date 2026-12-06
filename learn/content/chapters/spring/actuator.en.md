---
title: Actuator
slug: actuator
section: spring
description: "Learn Actuator by tracing a health flag and a counter around order 12 and amount 100."
tags: [actuator, health, metrics]
---

## Introduction

Actuator is a rule you should be able to say out loud in a backend interview. Actuator is the set of endpoints that give operational data about the app, such as health and metrics, not business JSON. A picture that helps: the shop board says open or closed, and a counter says how many people came today. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: Health, Info and metrics, What you expose, and Using it on call. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: exposing the env endpoint in public can leak a password. Health is different from env. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. Health

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ke ek seekhne wale scene mein a system like Netflix could publish a health flag and a request counter. Yeh Netflix ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Actuator sirf padhai ka example hai.
en: In a public learning example, a system like Netflix could publish a health flag and a request counter. This is not a private number and not an internal design from Netflix.
:::

:::steps
title: Health
subtitle: Like Netflix showing the order service showing UP or DOWN
nodes: Check | Flag | Word
captions: dependency | true or false | UP or DOWN
pill: ok | focus
step: 1. Check | Put order 12 and amount 100 on the node Check. UP means the required dependencies are fine. DOWN means at least one required dependency failed. | focus: 0
step: 2. Flag | Move to Flag and run the sample. The service that owns order 12 shows UP when the database is up and DOWN when the database is down. Keep order 12 and amount 100 as the sample beside this case. | focus: 1
step: 3. Word | On the last node Word, check the boundary. Ignoring a full disk and staying UP keeps traffic coming while writes keep failing. | focus: 2
:::

Learn the rule by executing it once. The health endpoint says whether the app can take traffic. If a dependency fails, it should be DOWN. The execution is small on purpose: order 12, amount 100. When the database is up the result is UP, when it is down the result is DOWN, with sample order 12 beside it. Keep order 12 and amount 100 as the sample beside this case. After that execution, Health is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Always returning UP is not health. It is a lie. If you describe only the green case, a reviewer will ask what Health does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 UP and DOWN

:::steps
title: UP and DOWN
subtitle: Like Netflix and UP and DOWN
nodes: Check | Flag | Word
captions: dependency | true or false | UP or DOWN
pill: ok | focus
step: 1. Check | Put order 12 and amount 100 on the node Check. UP means the required dependencies are fine. DOWN means at least one required dependency failed. | focus: 0
step: 2. Flag | Move to Flag and run the sample. The service that owns order 12 shows UP when the database is up and DOWN when the database is down. Keep order 12 and amount 100 as the sample beside this case. | focus: 1
step: 3. Word | On the last node Word, check the boundary. Ignoring a full disk and staying UP keeps traffic coming while writes keep failing. | focus: 2
:::

UP and DOWN means this in plain words. UP means the required dependencies are fine. DOWN means at least one required dependency failed. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. The service that owns order 12 shows UP when the database is up and DOWN when the database is down. Keep order 12 and amount 100 as the sample beside this case. If you cannot recompute that by hand, the definition is still foggy.

The boundary for UP and DOWN is the case people skip. Ignoring a full disk and staying UP keeps traffic coming while writes keep failing. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised. Keep the name UP and DOWN tied to order 12 and amount 100 so the revision stays concrete.

This program shows UP and DOWN with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java HealthFlag.java run
public class HealthFlag {
    public static void main(String[] args) {
        // concept-model of health UP when the database flag is true, DOWN when it is false
        boolean dbUp = true;
        boolean dbDown = false;
        String up = dbUp ? "UP" : "DOWN";
        String down = dbDown ? "UP" : "DOWN";
        System.out.println(up + " " + down + " order 12");
    }
}
```

**Expected output**

```output
UP DOWN order 12
```

### 1.2 A dependency check

:::steps
title: A dependency check
subtitle: Like Netflix and A dependency check
nodes: Db | Timeout | Status
captions: ping | short | UP or DOWN
pill: ok | focus
step: 1. Db | Put order 12 and amount 100 on the node Db. A dependency check should be small. A long query makes health itself slow. | focus: 0
step: 2. Timeout | Move to Timeout and run the sample. Do not run the business query for order 12 and amount 100 on health. Run a ping or a tiny select. | focus: 1
step: 3. Status | On the last node Status, check the boundary. If the check is too slow, the load balancer will fail requests while it waits for health. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. Do not run the business query for order 12 and amount 100 on health. Run a ping or a tiny select. Call this part A dependency check. A dependency check should be small. A long query makes health itself slow. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. If the check is too slow, the load balancer will fail requests while it waits for health. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave A dependency check unfinished if you skip that line.

## 2. Info and metrics

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ke ek seekhne wale scene mein a system like Netflix could publish a health flag and a request counter. Yeh Netflix ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Actuator sirf padhai ka example hai.
en: In a public learning example, a system like Netflix could publish a health flag and a request counter. This is not a private number and not an internal design from Netflix.
:::

:::steps
title: Info and metrics
subtitle: Like Netflix showing order 12 counting one request
nodes: Zero | Hit | One
captions: start | one call | count 1
pill: ok | focus
step: 1. Zero | Put order 12 and amount 100 on the node Zero. A counter only goes up. It is not an average. You add one on each request. | focus: 0
step: 2. Hit | Move to Hit and run the sample. After one call for order 12 and amount 100, http.server.requests is 1. | focus: 1
step: 3. One | On the last node One, check the boundary. A process restart sets the counter back to 0. Treat it as a total since launch, not a lifetime total. | focus: 2
:::

Hold the helper story to one order. A metric is a number that changes over time, such as a request count. Info is static text, such as a version. Do the arithmetic or the status check out loud. One request for order 12 and amount 100 moves the counter from 0 to 1. That concrete line is the whole point of studying Info and metrics with amount 100.

Before you close the page, say the break without looking. A counter without a label will not tell you which path is slow. Then say the success sample again: order 12, amount 100, under the name Info and metrics. If either sentence is missing, the revision is not done. Keep the name Info and metrics tied to order 12 and amount 100 so the revision stays concrete.

### 2.1 A request counter

:::steps
title: A request counter
subtitle: Like Netflix and A request counter
nodes: Zero | Hit | One
captions: start | one call | count 1
pill: ok | focus
step: 1. Zero | Put order 12 and amount 100 on the node Zero. A counter only goes up. It is not an average. You add one on each request. | focus: 0
step: 2. Hit | Move to Hit and run the sample. After one call for order 12 and amount 100, http.server.requests is 1. | focus: 1
step: 3. One | On the last node One, check the boundary. A process restart sets the counter back to 0. Treat it as a total since launch, not a lifetime total. | focus: 2
:::

Read this as a bug you want to prevent. A counter only goes up. It is not an average. You add one on each request. The safe walk uses order 12 and amount 100. After one call for order 12 and amount 100, http.server.requests is 1. That is A request counter with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. A process restart sets the counter back to 0. Treat it as a total since launch, not a lifetime total. Keep amount 100 as the good input for A request counter, then show the input that must not follow the same branch. That pair is the answer.

This program shows A request counter with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java MetricCounter.java run
public class MetricCounter {
    public static void main(String[] args) {
        // concept-model increments a request counter once for amount 100
        int requests = 0;
        requests += 1;
        System.out.println("http.server.requests " + requests + " amount 100");
    }
}
```

**Expected output**

```output
http.server.requests 1 amount 100
```

### 2.2 A tag on the metric

:::steps
title: A tag on the metric
subtitle: Like Netflix and A tag on the metric
nodes: Name | Tag | Slice
captions: requests | path | one route
pill: ok | focus
step: 1. Name | Put order 12 and amount 100 on the node Name. A tag splits a metric into slices, such as by path. | focus: 0
step: 2. Tag | Move to Tag and run the sample. A tag for the order 12 path keeps a separate count, so the route that returns amount 100 does not melt into the other routes. | focus: 1
step: 3. Slice | On the last node Slice, check the boundary. Do not use a user id as a tag. High cardinality tags blow up storage. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. A tag for the order 12 path keeps a separate count, so the route that returns amount 100 does not melt into the other routes. On the right write the name A tag on the metric. A tag splits a metric into slices, such as by path. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Do not use a user id as a tag. High cardinality tags blow up storage. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain A tag on the metric.

## 3. What you expose

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ke ek seekhne wale scene mein a system like Netflix could publish a health flag and a request counter. Yeh Netflix ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Actuator sirf padhai ka example hai.
en: In a public learning example, a system like Netflix could publish a health flag and a request counter. This is not a private number and not an internal design from Netflix.
:::

:::steps
title: What you expose
subtitle: Like Netflix showing health public for order 12, env not public
nodes: List | Pick | Hide
captions: many urls | health | env
pill: ok | focus
step: 1. List | Put order 12 and amount 100 on the node List. Actuator has many urls. Do not open the ones meant for debugging on the public internet. | focus: 0
step: 2. Pick | Move to Pick and run the sample. You can show health for order 12. Keep the env url that would reveal secrets around amount 100 closed. | focus: 1
step: 3. Hide | On the last node Hide, check the boundary. Hiding the port is not enough if someone inside opens the full base path. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. Health for the service that owns order 12 can be outside, but the env that holds the database password for amount 100 cannot. Call this part What you expose. Exposure says which endpoint is visible outside. Health is often wanted. Env and beans usually are not. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. Exposing every endpoint is a default convenience, not a production choice. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave What you expose unfinished if you skip that line.

### 3.1 Do not expose everything

:::steps
title: Do not expose everything
subtitle: Like Netflix and Do not expose everything
nodes: List | Pick | Hide
captions: many urls | health | env
pill: ok | focus
step: 1. List | Put order 12 and amount 100 on the node List. Actuator has many urls. Do not open the ones meant for debugging on the public internet. | focus: 0
step: 2. Pick | Move to Pick and run the sample. You can show health for order 12. Keep the env url that would reveal secrets around amount 100 closed. | focus: 1
step: 3. Hide | On the last node Hide, check the boundary. Hiding the port is not enough if someone inside opens the full base path. | focus: 2
:::

A reviewer asks what Do not expose everything changes for a single request. Actuator has many urls. Do not open the ones meant for debugging on the public internet. You answer with the sample, not with a diagram full of arrows. You can show health for order 12. Keep the env url that would reveal secrets around amount 100 closed. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Do not expose everything. Then apply this break: Hiding the port is not enough if someone inside opens the full base path. Both checks belong in the spoken answer. Keep the name Do not expose everything tied to order 12 and amount 100 so the revision stays concrete.

### 3.2 Health versus env

:::steps
title: Health versus env
subtitle: Like Netflix and Health versus env
nodes: Health | Env | Risk
captions: UP DOWN | keys | secret leak
pill: ok | focus
step: 1. Health | Put order 12 and amount 100 on the node Health. Health is a status. Env is a config dump. Do not give them one security rule. | focus: 0
step: 2. Env | Move to Env and run the sample. For order 12, health UP or DOWN is enough. The TAX value used on amount 100 should stay in env, not in the response. | focus: 1
step: 3. Risk | On the last node Risk, check the boundary. Open env on an admin network only with an audit, and do not make a permanent public URL. | focus: 2
:::

Learn the rule by executing it once. Health is a status. Env is a config dump. Do not give them one security rule. The execution is small on purpose: order 12, amount 100. For order 12, health UP or DOWN is enough. The TAX value used on amount 100 should stay in env, not in the response. After that execution, Health versus env is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Open env on an admin network only with an audit, and do not make a permanent public URL. If you describe only the green case, a reviewer will ask what Health versus env does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

## 4. Using it on call

:::company
name: Netflix
url: https://www.netflix.com/
hi: Netflix ke ek seekhne wale scene mein a system like Netflix could publish a health flag and a request counter. Yeh Netflix ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Actuator sirf padhai ka example hai.
en: In a public learning example, a system like Netflix could publish a health flag and a request counter. This is not a private number and not an internal design from Netflix.
:::

:::steps
title: Using it on call
subtitle: Like Netflix showing open health first when order 12 looks DOWN
nodes: Page | Health | Next
captions: alert | open | metrics
pill: ok | focus
step: 1. Page | Put order 12 and amount 100 on the node Page. The first URL is health because it tells you in seconds whether a dependency is alive. | focus: 0
step: 2. Health | Move to Health and run the sample. On an alert for order 12, open health. If it is DOWN, look at the database before the logic for amount 100. | focus: 1
step: 3. Next | On the last node Next, check the boundary. Reading health from the wrong environment is a common mistake. Match the host name to the alert. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. If order 12 looks failed and health is DOWN, do not blame the code for amount 100 first. Look at the dependency. On the right write the name Using it on call. The first url on call should be health, then metrics. Logs come after that. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. If health is UP and errors still happen, this is a business bug, not an infra outage. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Using it on call.

### 4.1 The first URL

:::steps
title: The first URL
subtitle: Like Netflix and The first URL
nodes: Page | Health | Next
captions: alert | open | metrics
pill: ok | focus
step: 1. Page | Put order 12 and amount 100 on the node Page. The first URL is health because it tells you in seconds whether a dependency is alive. | focus: 0
step: 2. Health | Move to Health and run the sample. On an alert for order 12, open health. If it is DOWN, look at the database before the logic for amount 100. | focus: 1
step: 3. Next | On the last node Next, check the boundary. Reading health from the wrong environment is a common mistake. Match the host name to the alert. | focus: 2
:::

Separate the word from the effect. The word is The first URL. The effect on the sample is next. The first URL is health because it tells you in seconds whether a dependency is alive. On an alert for order 12, open health. If it is DOWN, look at the database before the logic for amount 100. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. Reading health from the wrong environment is a common mistake. Match the host name to the alert. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that The first URL must handle.

### 4.2 What DOWN means

:::steps
title: What DOWN means
subtitle: Like Netflix and What DOWN means
nodes: DOWN | Cause | Action
captions: not ready | dependency | stop traffic
pill: ok | focus
step: 1. DOWN | Put order 12 and amount 100 on the node DOWN. DOWN means do not send new traffic. It does not always mean the process has crashed. | focus: 0
step: 2. Cause | Move to Cause and run the sample. If the service for order 12 is DOWN, requests for amount 100 will fail until the dependency returns. | focus: 1
step: 3. Action | On the last node Action, check the boundary. Do not ignore DOWN and start a retry storm. Fix the dependency first. | focus: 2
:::

Hold the helper story to one order. DOWN means do not send new traffic. It does not always mean the process has crashed. Do the arithmetic or the status check out loud. If the service for order 12 is DOWN, requests for amount 100 will fail until the dependency returns. That concrete line is the whole point of studying What DOWN means with amount 100.

Before you close the page, say the break without looking. Do not ignore DOWN and start a retry storm. Fix the dependency first. Then say the success sample again: order 12, amount 100, under the name What DOWN means. If either sentence is missing, the revision is not done. Keep the name What DOWN means tied to order 12 and amount 100 so the revision stays concrete.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: UP means the required dependencies are fine DOWN means at least one. | UP means the required dependencies are fine. DOWN means at least one required dependency failed.
line: A dependency check should be small A long query makes health itself. | A dependency check should be small. A long query makes health itself slow.
line: A counter only goes up It is not an average You add. | A counter only goes up. It is not an average. You add one on each request.
line: A tag splits a metric into slices, such as by path. | A tag splits a metric into slices, such as by path.
line: Actuator has many urls Do not open the ones meant for debugging. | Actuator has many urls. Do not open the ones meant for debugging on the public internet.
line: Health is a status Env is a config dump Do not give. | Health is a status. Env is a config dump. Do not give them one security rule.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Health.** UP and DOWN means this in plain words. UP means the required dependencies are fine. DOWN means at least one required dependency failed. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. The service that owns order 12 shows UP when the database is up and DOWN when the database is down. Keep order 12 and amount 100 as the sample beside this case. If you cannot recompute that by hand, the definition is still foggy.
- **2. Info and metrics.** Read this as a bug you want to prevent. A counter only goes up. It is not an average. You add one on each request. The safe walk uses order 12 and amount 100. After one call for order 12 and amount 100, http.server.requests is 1. That is A request counter with the numbers still visible, not a definition floating alone.
- **3. What you expose.** A reviewer asks what Do not expose everything changes for a single request. Actuator has many urls. Do not open the ones meant for debugging on the public internet. You answer with the sample, not with a diagram full of arrows. You can show health for order 12. Keep the env url that would reveal secrets around amount 100 closed. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. Using it on call.** Separate the word from the effect. The word is The first URL. The effect on the sample is next. The first URL is health because it tells you in seconds whether a dependency is alive. On an alert for order 12, open health. If it is DOWN, look at the database before the logic for amount 100. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain UP and DOWN using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: UP means the required dependencies are fine. DOWN means at least one required dependency failed. Sample: The service that owns order 12 shows UP when the database is up and DOWN when the database is down. Keep order 12 and amount 100 as the sample beside this case.

1. Write the inputs: order id 12 and amount 100. The node Check holds that sample.
2. Apply the rule: UP means the required dependencies are fine. DOWN means at least one required dependency failed.
3. Compute the sample result: The service that owns order 12 shows UP when the database is up and DOWN when the database is down. Keep order 12 and amount 100 as the sample beside this case.
4. After that, write the boundary: Ignoring a full disk and staying UP keeps traffic coming while writes keep failing.

**Edges:** Boundary: Ignoring a full disk and staying UP keeps traffic coming while writes keep failing. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run A dependency check. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: A dependency check should be small. A long query makes health itself slow. Sample: Do not run the business query for order 12 and amount 100 on health. Run a ping or a tiny select.

1. Write the inputs: order id 12 and amount 100. The node Db holds that sample.
2. Apply the rule: A dependency check should be small. A long query makes health itself slow.
3. Compute the sample result: Do not run the business query for order 12 and amount 100 on health. Run a ping or a tiny select.
4. After that, write the boundary: If the check is too slow, the load balancer will fail requests while it waits for health.

**Edges:** Boundary: If the check is too slow, the load balancer will fail requests while it waits for health. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does A request counter change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: A counter only goes up. It is not an average. You add one on each request. Sample: After one call for order 12 and amount 100, http.server.requests is 1.

1. Write the inputs: order id 12 and amount 100. The node Zero holds that sample.
2. Apply the rule: A counter only goes up. It is not an average. You add one on each request.
3. Compute the sample result: After one call for order 12 and amount 100, http.server.requests is 1.
4. After that, write the boundary: A process restart sets the counter back to 0. Treat it as a total since launch, not a lifetime total.

**Edges:** Boundary: A process restart sets the counter back to 0. Treat it as a total since launch, not a lifetime total. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk A tag on the metric by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: A tag splits a metric into slices, such as by path. Sample: A tag for the order 12 path keeps a separate count, so the route that returns amount 100 does not melt into the other routes.

1. Write the inputs: order id 12 and amount 100. The node Name holds that sample.
2. Apply the rule: A tag splits a metric into slices, such as by path.
3. Compute the sample result: A tag for the order 12 path keeps a separate count, so the route that returns amount 100 does not melt into the other routes.
4. After that, write the boundary: Do not use a user id as a tag. High cardinality tags blow up storage.

**Edges:** Boundary: Do not use a user id as a tag. High cardinality tags blow up storage. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of Do not expose everything, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: Actuator has many urls. Do not open the ones meant for debugging on the public internet. Sample: You can show health for order 12. Keep the env url that would reveal secrets around amount 100 closed.

1. Write the inputs: order id 12 and amount 100. The node List holds that sample.
2. Apply the rule: Actuator has many urls. Do not open the ones meant for debugging on the public internet.
3. Compute the sample result: You can show health for order 12. Keep the env url that would reveal secrets around amount 100 closed.
4. After that, write the boundary: Hiding the port is not enough if someone inside opens the full base path.

**Edges:** Boundary: Hiding the port is not enough if someone inside opens the full base path. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach Health versus env to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: Health is a status. Env is a config dump. Do not give them one security rule. Sample: For order 12, health UP or DOWN is enough. The TAX value used on amount 100 should stay in env, not in the response.

1. Write the inputs: order id 12 and amount 100. The node Health holds that sample.
2. Apply the rule: Health is a status. Env is a config dump. Do not give them one security rule.
3. Compute the sample result: For order 12, health UP or DOWN is enough. The TAX value used on amount 100 should stay in env, not in the response.
4. After that, write the boundary: Open env on an admin network only with an audit, and do not make a permanent public URL.

**Edges:** Boundary: Open env on an admin network only with an audit, and do not make a permanent public URL. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Actuator. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Netflix.

## Q&A

:::qa
What is A request counter, in one definition a fresher can repeat?
---
A counter only goes up. It is not an average. You add one on each request. The sample for this answer is order 12 with amount 100. After one call for order 12 and amount 100, http.server.requests is 1. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A process restart sets the counter back to 0. Treat it as a total since launch, not a lifetime total. Do not invent a private number or an internal design for Netflix, because you do not have that data. You may say that a system like Netflix could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run A tag on the metric on order 12 with amount 100?
---
A tag splits a metric into slices, such as by path. The sample for this answer is order 12 with amount 100. A tag for the order 12 path keeps a separate count, so the route that returns amount 100 does not melt into the other routes. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Do not use a user id as a tag. High cardinality tags blow up storage. Do not invent a private number or an internal design for Netflix, because you do not have that data. You may say that a system like Netflix could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of Do not expose everything?
---
Actuator has many urls. Do not open the ones meant for debugging on the public internet. The sample for this answer is order 12 with amount 100. You can show health for order 12. Keep the env url that would reveal secrets around amount 100 closed. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Hiding the port is not enough if someone inside opens the full base path. Do not invent a private number or an internal design for Netflix, because you do not have that data. You may say that a system like Netflix could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for Health versus env?
---
Health is a status. Env is a config dump. Do not give them one security rule. The sample for this answer is order 12 with amount 100. For order 12, health UP or DOWN is enough. The TAX value used on amount 100 should stay in env, not in the response. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Open env on an admin network only with an audit, and do not make a permanent public URL. Do not invent a private number or an internal design for Netflix, because you do not have that data. You may say that a system like Netflix could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining UP and DOWN?
---
UP means the required dependencies are fine. DOWN means at least one required dependency failed. The sample for this answer is order 12 with amount 100. The service that owns order 12 shows UP when the database is up and DOWN when the database is down. Keep order 12 and amount 100 as the sample beside this case. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Ignoring a full disk and staying UP keeps traffic coming while writes keep failing. Do not invent a private number or an internal design for Netflix, because you do not have that data. You may say that a system like Netflix could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for A dependency check, and why those numbers?
---
A dependency check should be small. A long query makes health itself slow. The sample for this answer is order 12 with amount 100. Do not run the business query for order 12 and amount 100 on health. Run a ping or a tiny select. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If the check is too slow, the load balancer will fail requests while it waits for health. Do not invent a private number or an internal design for Netflix, because you do not have that data. You may say that a system like Netflix could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

