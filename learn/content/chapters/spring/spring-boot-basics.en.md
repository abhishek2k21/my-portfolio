---
title: "Spring Boot starter and embedded server"
slug: spring-boot-basics
section: spring
description: "Learn a Spring Boot starter and the embedded server by tracing order 12 and amount 100."
tags: [spring-boot, starter, embedded-server]
---

## Introduction

Spring Boot starter and embedded server is a rule you should be able to say out loud in a backend interview. A starter is a curated bundle that brings related jars, and an embedded server means a server such as Tomcat runs inside the same process without a separate install. A picture that helps: a packed meal brings rice, vegetables, and a spoon together, so you do not hunt for each item in a separate shop. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: What Boot adds, Embedded server, The main class, and A first route. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: a wrong port or a wrong path for order 12 returns a bind error or 404, not a silent success. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. What Boot adds

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could boot a service with an embedded server from a starter. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Boot starter aur embedded server sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could boot a service with an embedded server from a starter. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: What Boot adds
subtitle: Like Flipkart showing order 12 booting with a starter
nodes: Need | Starter | Jars
captions: web app | one dependency | many jars
pill: ok | focus
step: 1. Need | Put order 12 and amount 100 on the node Need. A starter is one dependency that brings many jars together, so you do not pick every jar version by hand. | focus: 0
step: 2. Starter | Move to Starter and run the sample. After the web starter, the app for order 12 can return amount 100 from GET /orders/12. | focus: 1
step: 3. Jars | On the last node Jars, check the boundary. An extra starter you do not use can still trigger auto-configuration, so remove unused starters. | focus: 2
:::

Learn the rule by executing it once. Boot adds this to plain Spring: it looks at the classpath and applies defaults, which is called auto-configuration. The execution is small on purpose: order 12, amount 100. The app for order 12 takes web jars from the starter and prepares a route for amount 100 on port 8080. After that execution, What Boot adds is a thing you did, not a heading you memorised.

The failure mode is part of the feature. If the starter is missing, auto-configuration will not start a server, and the code can look fine while nothing listens. If you describe only the green case, a reviewer will ask what What Boot adds does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 Starter bundle

:::steps
title: Starter bundle
subtitle: Like Flipkart and Starter bundle
nodes: Need | Starter | Jars
captions: web app | one dependency | many jars
pill: ok | focus
step: 1. Need | Put order 12 and amount 100 on the node Need. A starter is one dependency that brings many jars together, so you do not pick every jar version by hand. | focus: 0
step: 2. Starter | Move to Starter and run the sample. After the web starter, the app for order 12 can return amount 100 from GET /orders/12. | focus: 1
step: 3. Jars | On the last node Jars, check the boundary. An extra starter you do not use can still trigger auto-configuration, so remove unused starters. | focus: 2
:::

Starter bundle means this in plain words. A starter is one dependency that brings many jars together, so you do not pick every jar version by hand. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. After the web starter, the app for order 12 can return amount 100 from GET /orders/12. If you cannot recompute that by hand, the definition is still foggy.

The boundary for Starter bundle is the case people skip. An extra starter you do not use can still trigger auto-configuration, so remove unused starters. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised. Keep the name Starter bundle tied to order 12 and amount 100 so the revision stays concrete.

This program shows Starter bundle with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java BootPortBind.java run
public class BootPortBind {
    public static void main(String[] args) {
        // concept-model of a starter that listens on 8080 for order 12
        int port = 8080;
        System.out.println("listen " + port + " GET /orders/12 amount 100");
    }
}
```

**Expected output**

```output
listen 8080 GET /orders/12 amount 100
```

### 1.2 Auto-configuration

:::steps
title: Auto-configuration
subtitle: Like Flipkart and Auto-configuration
nodes: Classpath | Condition | Default
captions: jars present | class found | bean created
pill: ok | focus
step: 1. Classpath | Put order 12 and amount 100 on the node Classpath. Auto-configuration means Boot creates a default bean only when a certain class is present on the classpath. | focus: 0
step: 2. Condition | Move to Condition and run the sample. The app for order 12 has the web jar, so a server bean is created and a route for amount 100 can bind. | focus: 1
step: 3. Default | On the last node Default, check the boundary. If you define the same bean yourself, the Boot default can step aside and your bean wins. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. The app for order 12 has the web jar, so a server bean is created and a route for amount 100 can bind. Call this part Auto-configuration. Auto-configuration means Boot creates a default bean only when a certain class is present on the classpath. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. If you define the same bean yourself, the Boot default can step aside and your bean wins. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Auto-configuration unfinished if you skip that line.

## 2. Embedded server

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could boot a service with an embedded server from a starter. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Boot starter aur embedded server sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could boot a service with an embedded server from a starter. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: Embedded server
subtitle: Like Flipkart showing order 12 heard inside the same process
nodes: Process | Port | Request
captions: one jvm | 8080 | order 12
pill: ok | focus
step: 1. Process | Put order 12 and amount 100 on the node Process. An embedded server means the HTTP listener lives in the same JVM as your code, with no second install. | focus: 0
step: 2. Port | Move to Port and run the sample. Order 12 shows amount 100 when the request reaches port 8080 of that same process. | focus: 1
step: 3. Request | On the last node Request, check the boundary. Killing the process kills the server too. There is no separate server process left behind. | focus: 2
:::

Hold the helper story to one order. An embedded server is not installed on a separate machine. It listens inside your Java process. Do the arithmetic or the status check out loud. GET for order 12 arrives on port 8080 and the body carries amount 100. That concrete line is the whole point of studying Embedded server with amount 100.

Before you close the page, say the break without looking. If the port is already busy, the process fails at startup, not after the first request. Then say the success sample again: order 12, amount 100, under the name Embedded server. If either sentence is missing, the revision is not done.

### 2.1 Server inside the process

:::steps
title: Server inside the process
subtitle: Like Flipkart and Server inside the process
nodes: Process | Port | Request
captions: one jvm | 8080 | order 12
pill: ok | focus
step: 1. Process | Put order 12 and amount 100 on the node Process. An embedded server means the HTTP listener lives in the same JVM as your code, with no second install. | focus: 0
step: 2. Port | Move to Port and run the sample. Order 12 shows amount 100 when the request reaches port 8080 of that same process. | focus: 1
step: 3. Request | On the last node Request, check the boundary. Killing the process kills the server too. There is no separate server process left behind. | focus: 2
:::

Read this as a bug you want to prevent. An embedded server means the HTTP listener lives in the same JVM as your code, with no second install. The safe walk uses order 12 and amount 100. Order 12 shows amount 100 when the request reaches port 8080 of that same process. That is Server inside the process with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. Killing the process kills the server too. There is no separate server process left behind. Keep amount 100 as the good input for Server inside the process, then show the input that must not follow the same branch. That pair is the answer.

### 2.2 Path and a 404

:::steps
title: Path and a 404
subtitle: Like Flipkart and Path and a 404
nodes: Path | Match | Status
captions: /orders/12 | exact | 200 or 404
pill: ok | focus
step: 1. Path | Put order 12 and amount 100 on the node Path. A route matches only when both the method and the path agree. A wrong path is 404, which is different from a wrong amount. | focus: 0
step: 2. Match | Move to Match and run the sample. GET /orders/12 with amount 100 returns 200, and /orders/99 returns 404. | focus: 1
step: 3. Status | On the last node Status, check the boundary. A trailing slash or a different case can fail the match, so the client path and the server path must be the same. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. GET /orders/12 with amount 100 returns 200, and /orders/99 returns 404. On the right write the name Path and a 404. A route matches only when both the method and the path agree. A wrong path is 404, which is different from a wrong amount. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. A trailing slash or a different case can fail the match, so the client path and the server path must be the same. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Path and a 404.

This program shows Path and a 404 with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java BootRouteMatch.java run
public class BootRouteMatch {
    public static void main(String[] args) {
        // concept-model maps one path to 200 and a wrong path to 404
        String path = "/orders/12";
        String other = "/orders/99";
        String first = path.equals("/orders/12") ? "200 amount 100" : "404";
        String second = other.equals("/orders/12") ? "200 amount 100" : "404";
        System.out.println(first + " " + second);
    }
}
```

**Expected output**

```output
200 amount 100 404
```

## 3. The main class

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could boot a service with an embedded server from a starter. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Boot starter aur embedded server sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could boot a service with an embedded server from a starter. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: The main class
subtitle: Like Flipkart showing order 12 beans found by the scan
nodes: Config | Auto | Scan
captions: your beans | defaults | packages
pill: ok | focus
step: 1. Config | Put order 12 and amount 100 on the node Config. The main annotation marks a configuration, turns auto-config on, and scans packages below it. | focus: 0
step: 2. Auto | Move to Auto and run the sample. The controller for order 12 is inside the scan, so the mapping that returns amount 100 is registered at startup. | focus: 1
step: 3. Scan | On the last node Scan, check the boundary. If the main class sits in a very deep package, classes above it stay outside the scan. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. The controller for order 12 is found only when it sits in or under the main class package, and the method for amount 100 is mapped. Call this part The main class. SpringBootApplication turns on three things at once: configuration, auto-config, and component scan. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. A class outside the scan does not become a bean, so the route stays 404. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave The main class unfinished if you skip that line.

### 3.1 Three switches at once

:::steps
title: Three switches at once
subtitle: Like Flipkart and Three switches at once
nodes: Config | Auto | Scan
captions: your beans | defaults | packages
pill: ok | focus
step: 1. Config | Put order 12 and amount 100 on the node Config. The main annotation marks a configuration, turns auto-config on, and scans packages below it. | focus: 0
step: 2. Auto | Move to Auto and run the sample. The controller for order 12 is inside the scan, so the mapping that returns amount 100 is registered at startup. | focus: 1
step: 3. Scan | On the last node Scan, check the boundary. If the main class sits in a very deep package, classes above it stay outside the scan. | focus: 2
:::

A reviewer asks what Three switches at once changes for a single request. The main annotation marks a configuration, turns auto-config on, and scans packages below it. You answer with the sample, not with a diagram full of arrows. The controller for order 12 is inside the scan, so the mapping that returns amount 100 is registered at startup. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Three switches at once. Then apply this break: If the main class sits in a very deep package, classes above it stay outside the scan. Both checks belong in the spoken answer.

### 3.2 What runs at startup

:::steps
title: What runs at startup
subtitle: Like Flipkart and What runs at startup
nodes: Main | Refresh | Listen
captions: entry | beans built | port open
pill: ok | focus
step: 1. Main | Put order 12 and amount 100 on the node Main. At startup main refreshes the context: beans are built, and then the server starts to listen. | focus: 0
step: 2. Refresh | Move to Refresh and run the sample. Until refresh finishes, order 12 does not serve amount 100, even if main has already called the run method. | focus: 1
step: 3. Listen | On the last node Listen, check the boundary. If bean creation throws, the port does not open. You should not leave a half-started server. | focus: 2
:::

Learn the rule by executing it once. At startup main refreshes the context: beans are built, and then the server starts to listen. The execution is small on purpose: order 12, amount 100. Until refresh finishes, order 12 does not serve amount 100, even if main has already called the run method. After that execution, What runs at startup is a thing you did, not a heading you memorised.

The failure mode is part of the feature. If bean creation throws, the port does not open. You should not leave a half-started server. If you describe only the green case, a reviewer will ask what What runs at startup does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

## 4. A first route

:::company
name: Flipkart
url: https://www.flipkart.com/
hi: Flipkart ke ek seekhne wale scene mein a system like Flipkart could boot a service with an embedded server from a starter. Yeh Flipkart ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Boot starter aur embedded server sirf padhai ka example hai.
en: In a public learning example, a system like Flipkart could boot a service with an embedded server from a starter. This is not a private number and not an internal design from Flipkart.
:::

:::steps
title: A first route
subtitle: Like Flipkart showing GET for order 12 returning a body
nodes: GET | Id | Body
captions: verb | 12 | 100
pill: ok | focus
step: 1. GET | Put order 12 and amount 100 on the node GET. GET is for a read. It shows the amount of an existing order in the body and does not create a new row. | focus: 0
step: 2. Id | Move to Id and run the sample. GET for order 12 returns amount 100 and does not write a new database row. | focus: 1
step: 3. Body | On the last node Body, check the boundary. A side effect on GET can charge money again on refresh or retry, so keep GET safe. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. GET /orders/12 returns amount 100 in the body when the id is found. On the right write the name A first route. A first route is a method bound to an HTTP verb and a path, and it returns a body. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. A missing or badly typed path variable should be a 400, not an empty 200. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain A first route.

### 4.1 GET returns a body

:::steps
title: GET returns a body
subtitle: Like Flipkart and GET returns a body
nodes: GET | Id | Body
captions: verb | 12 | 100
pill: ok | focus
step: 1. GET | Put order 12 and amount 100 on the node GET. GET is for a read. It shows the amount of an existing order in the body and does not create a new row. | focus: 0
step: 2. Id | Move to Id and run the sample. GET for order 12 returns amount 100 and does not write a new database row. | focus: 1
step: 3. Body | On the last node Body, check the boundary. A side effect on GET can charge money again on refresh or retry, so keep GET safe. | focus: 2
:::

Separate the word from the effect. The word is GET returns a body. The effect on the sample is next. GET is for a read. It shows the amount of an existing order in the body and does not create a new row. GET for order 12 returns amount 100 and does not write a new database row. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. A side effect on GET can charge money again on refresh or retry, so keep GET safe. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that GET returns a body must handle.

### 4.2 Wrong path

:::steps
title: Wrong path
subtitle: Like Flipkart and Wrong path
nodes: Client | Path | 404
captions: typed url | no match | not found
pill: ok | focus
step: 1. Client | Put order 12 and amount 100 on the node Client. 404 means no route matched. 400 means a route matched but the input was bad. | focus: 0
step: 2. Path | Move to Path and run the sample. Order 12 returns amount 100 on the correct path, and a wrong path such as /order/12 returns 404. | focus: 1
step: 3. 404 | On the last node 404, check the boundary. Hiding a missing order behind 200 and an empty body is wrong, because the caller thinks the call succeeded. | focus: 2
:::

Hold the helper story to one order. 404 means no route matched. 400 means a route matched but the input was bad. Do the arithmetic or the status check out loud. Order 12 returns amount 100 on the correct path, and a wrong path such as /order/12 returns 404. That concrete line is the whole point of studying Wrong path with amount 100.

Before you close the page, say the break without looking. Hiding a missing order behind 200 and an empty body is wrong, because the caller thinks the call succeeded. Then say the success sample again: order 12, amount 100, under the name Wrong path. If either sentence is missing, the revision is not done.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A starter is one dependency that brings many jars together, so you. | A starter is one dependency that brings many jars together, so you do not pick every jar version by hand.
line: Auto-configuration means Boot creates a default bean only when a certain class. | Auto-configuration means Boot creates a default bean only when a certain class is present on the classpath.
line: An embedded server means the HTTP listener lives in the same JVM. | An embedded server means the HTTP listener lives in the same JVM as your code, with no second install.
line: A route matches only when both the method and the path agree. | A route matches only when both the method and the path agree. A wrong path is 404, which is different from a wrong amount.
line: The main annotation marks a configuration, turns auto-config on, and scans packages. | The main annotation marks a configuration, turns auto-config on, and scans packages below it.
line: At startup main refreshes the context: beans are built, and then the. | At startup main refreshes the context: beans are built, and then the server starts to listen.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. What Boot adds.** Starter bundle means this in plain words. A starter is one dependency that brings many jars together, so you do not pick every jar version by hand. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. After the web starter, the app for order 12 can return amount 100 from GET /orders/12. If you cannot recompute that by hand, the definition is still foggy.
- **2. Embedded server.** Read this as a bug you want to prevent. An embedded server means the HTTP listener lives in the same JVM as your code, with no second install. The safe walk uses order 12 and amount 100. Order 12 shows amount 100 when the request reaches port 8080 of that same process. That is Server inside the process with the numbers still visible, not a definition floating alone.
- **3. The main class.** A reviewer asks what Three switches at once changes for a single request. The main annotation marks a configuration, turns auto-config on, and scans packages below it. You answer with the sample, not with a diagram full of arrows. The controller for order 12 is inside the scan, so the mapping that returns amount 100 is registered at startup. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. A first route.** Separate the word from the effect. The word is GET returns a body. The effect on the sample is next. GET is for a read. It shows the amount of an existing order in the body and does not create a new row. GET for order 12 returns amount 100 and does not write a new database row. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain Starter bundle using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: A starter is one dependency that brings many jars together, so you do not pick every jar version by hand. Sample: After the web starter, the app for order 12 can return amount 100 from GET /orders/12.

1. Write the inputs: order id 12 and amount 100. The node Need holds that sample.
2. Apply the rule: A starter is one dependency that brings many jars together, so you do not pick every jar version by hand.
3. Compute the sample result: After the web starter, the app for order 12 can return amount 100 from GET /orders/12.
4. After that, write the boundary: An extra starter you do not use can still trigger auto-configuration, so remove unused starters.

**Edges:** Boundary: An extra starter you do not use can still trigger auto-configuration, so remove unused starters. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run Auto-configuration. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: Auto-configuration means Boot creates a default bean only when a certain class is present on the classpath. Sample: The app for order 12 has the web jar, so a server bean is created and a route for amount 100 can bind.

1. Write the inputs: order id 12 and amount 100. The node Classpath holds that sample.
2. Apply the rule: Auto-configuration means Boot creates a default bean only when a certain class is present on the classpath.
3. Compute the sample result: The app for order 12 has the web jar, so a server bean is created and a route for amount 100 can bind.
4. After that, write the boundary: If you define the same bean yourself, the Boot default can step aside and your bean wins.

**Edges:** Boundary: If you define the same bean yourself, the Boot default can step aside and your bean wins. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does Server inside the process change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: An embedded server means the HTTP listener lives in the same JVM as your code, with no second install. Sample: Order 12 shows amount 100 when the request reaches port 8080 of that same process.

1. Write the inputs: order id 12 and amount 100. The node Process holds that sample.
2. Apply the rule: An embedded server means the HTTP listener lives in the same JVM as your code, with no second install.
3. Compute the sample result: Order 12 shows amount 100 when the request reaches port 8080 of that same process.
4. After that, write the boundary: Killing the process kills the server too. There is no separate server process left behind.

**Edges:** Boundary: Killing the process kills the server too. There is no separate server process left behind. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk Path and a 404 by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: A route matches only when both the method and the path agree. A wrong path is 404, which is different from a wrong amount. Sample: GET /orders/12 with amount 100 returns 200, and /orders/99 returns 404.

1. Write the inputs: order id 12 and amount 100. The node Path holds that sample.
2. Apply the rule: A route matches only when both the method and the path agree. A wrong path is 404, which is different from a wrong amount.
3. Compute the sample result: GET /orders/12 with amount 100 returns 200, and /orders/99 returns 404.
4. After that, write the boundary: A trailing slash or a different case can fail the match, so the client path and the server path must be the same.

**Edges:** Boundary: A trailing slash or a different case can fail the match, so the client path and the server path must be the same. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of Three switches at once, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: The main annotation marks a configuration, turns auto-config on, and scans packages below it. Sample: The controller for order 12 is inside the scan, so the mapping that returns amount 100 is registered at startup.

1. Write the inputs: order id 12 and amount 100. The node Config holds that sample.
2. Apply the rule: The main annotation marks a configuration, turns auto-config on, and scans packages below it.
3. Compute the sample result: The controller for order 12 is inside the scan, so the mapping that returns amount 100 is registered at startup.
4. After that, write the boundary: If the main class sits in a very deep package, classes above it stay outside the scan.

**Edges:** Boundary: If the main class sits in a very deep package, classes above it stay outside the scan. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach What runs at startup to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: At startup main refreshes the context: beans are built, and then the server starts to listen. Sample: Until refresh finishes, order 12 does not serve amount 100, even if main has already called the run method.

1. Write the inputs: order id 12 and amount 100. The node Main holds that sample.
2. Apply the rule: At startup main refreshes the context: beans are built, and then the server starts to listen.
3. Compute the sample result: Until refresh finishes, order 12 does not serve amount 100, even if main has already called the run method.
4. After that, write the boundary: If bean creation throws, the port does not open. You should not leave a half-started server.

**Edges:** Boundary: If bean creation throws, the port does not open. You should not leave a half-started server. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Spring Boot starter and embedded server. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Flipkart.

## Q&A

:::qa
What is Server inside the process, in one definition a fresher can repeat?
---
An embedded server means the HTTP listener lives in the same JVM as your code, with no second install. The sample for this answer is order 12 with amount 100. Order 12 shows amount 100 when the request reaches port 8080 of that same process. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Killing the process kills the server too. There is no separate server process left behind. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run Path and a 404 on order 12 with amount 100?
---
A route matches only when both the method and the path agree. A wrong path is 404, which is different from a wrong amount. The sample for this answer is order 12 with amount 100. GET /orders/12 with amount 100 returns 200, and /orders/99 returns 404. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A trailing slash or a different case can fail the match, so the client path and the server path must be the same. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of Three switches at once?
---
The main annotation marks a configuration, turns auto-config on, and scans packages below it. The sample for this answer is order 12 with amount 100. The controller for order 12 is inside the scan, so the mapping that returns amount 100 is registered at startup. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If the main class sits in a very deep package, classes above it stay outside the scan. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for What runs at startup?
---
At startup main refreshes the context: beans are built, and then the server starts to listen. The sample for this answer is order 12 with amount 100. Until refresh finishes, order 12 does not serve amount 100, even if main has already called the run method. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If bean creation throws, the port does not open. You should not leave a half-started server. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining Starter bundle?
---
A starter is one dependency that brings many jars together, so you do not pick every jar version by hand. The sample for this answer is order 12 with amount 100. After the web starter, the app for order 12 can return amount 100 from GET /orders/12. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. An extra starter you do not use can still trigger auto-configuration, so remove unused starters. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for Auto-configuration, and why those numbers?
---
Auto-configuration means Boot creates a default bean only when a certain class is present on the classpath. The sample for this answer is order 12 with amount 100. The app for order 12 has the web jar, so a server bean is created and a route for amount 100 can bind. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If you define the same bean yourself, the Boot default can step aside and your bean wins. Do not invent a private number or an internal design for Flipkart, because you do not have that data. You may say that a system like Flipkart could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

