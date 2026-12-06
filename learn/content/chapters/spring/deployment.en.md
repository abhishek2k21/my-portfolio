---
title: "Deployment: jar and environment"
slug: deployment
section: spring
description: "Learn jar and environment deployment by tracing order 12 and amount 100, with the port and tax coming from the environment."
tags: [jar, environment, deploy]
---

## Introduction

Deployment: jar and environment is a rule you should be able to say out loud in a backend interview. Deployment means running the built jar on a machine, and keeping config in the environment instead of inside the code. A picture that helps: one box contains the whole shop, and a board outside says what the rate is today. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: The runnable jar, Environment, Profiles in prod, and Health on the host. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: a dev password that ships with the prod jar is the cheapest and largest incident. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. The runnable jar

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could ship one jar and read the port from the environment. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Deployment: jar aur env sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could ship one jar and read the port from the environment. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: The runnable jar
subtitle: Like Amazon showing order 12 running from one jar
nodes: Build | Jar | Run
captions: package | one file | java -jar
pill: ok | focus
step: 1. Build | Put order 12 and amount 100 on the node Build. One jar means the deploy unit is one file. The machine does not need a separate server install. | focus: 0
step: 2. Jar | Move to Jar and run the sample. Order 12 and amount 100 come from the process that started from this jar. | focus: 1
step: 3. Run | On the last node Run, check the boundary. Starting two jars on the same port makes the second bind fail. | focus: 2
:::

Learn the rule by executing it once. A runnable jar is the file you start with java -jar. It contains classes and libraries. The execution is small on purpose: order 12, amount 100. The jar for the app that serves order 12 can be thought of as three parts: app.jar, classes, and lib. Keep order 12 and amount 100 as the sample beside this case. After that execution, The runnable jar is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Copying only the classes folder and leaving the libraries behind makes the process fail at startup with class not found. If you describe only the green case, a reviewer will ask what The runnable jar does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 One runnable jar

:::steps
title: One runnable jar
subtitle: Like Amazon and One runnable jar
nodes: Build | Jar | Run
captions: package | one file | java -jar
pill: ok | focus
step: 1. Build | Put order 12 and amount 100 on the node Build. One jar means the deploy unit is one file. The machine does not need a separate server install. | focus: 0
step: 2. Jar | Move to Jar and run the sample. Order 12 and amount 100 come from the process that started from this jar. | focus: 1
step: 3. Run | On the last node Run, check the boundary. Starting two jars on the same port makes the second bind fail. | focus: 2
:::

One runnable jar means this in plain words. One jar means the deploy unit is one file. The machine does not need a separate server install. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Order 12 and amount 100 come from the process that started from this jar. If you cannot recompute that by hand, the definition is still foggy.

The boundary for One runnable jar is the case people skip. Starting two jars on the same port makes the second bind fail. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised. Keep the name One runnable jar tied to order 12 and amount 100 so the revision stays concrete.

### 1.2 Inside the jar

:::steps
title: Inside the jar
subtitle: Like Amazon and Inside the jar
nodes: App | Classes | Lib
captions: app.jar | your code | dependencies
pill: ok | focus
step: 1. App | Put order 12 and amount 100 on the node App. Inside a Boot jar, classes hold your code and lib holds dependencies. | focus: 0
step: 2. Classes | Move to Classes and run the sample. The code for order 12 is in classes, and a library that helps compute amount 100 can sit in lib. | focus: 1
step: 3. Lib | On the last node Lib, check the boundary. Pulling lib out and swapping a version means you are not running what you tested. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. The code for order 12 is in classes, and a library that helps compute amount 100 can sit in lib. Call this part Inside the jar. Inside a Boot jar, classes hold your code and lib holds dependencies. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. Pulling lib out and swapping a version means you are not running what you tested. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Inside the jar unfinished if you skip that line.

This program shows Inside the jar with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java BootJarParts.java run
public class BootJarParts {
    public static void main(String[] args) {
        // concept-model lists three pieces you expect inside a boot jar
        String[] parts = {"app.jar", "BOOT-INF/classes", "BOOT-INF/lib"};
        System.out.println(String.join(" ", parts));
    }
}
```

**Expected output**

```output
app.jar BOOT-INF/classes BOOT-INF/lib
```

## 2. Environment

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could ship one jar and read the port from the environment. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Deployment: jar aur env sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could ship one jar and read the port from the environment. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: Environment
subtitle: Like Amazon showing port and tax for order 12 coming from the environment
nodes: PORT | TAX | Result
captions: 8080 | 5 | tax 5
pill: ok | focus
step: 1. PORT | Put order 12 and amount 100 on the node PORT. The port says where the process listens. Tax says what percent applies to the amount. | focus: 0
step: 2. TAX | Move to TAX and run the sample. For order 12, TAX 5 on amount 100 makes tax 5, and the port is 8080. | focus: 1
step: 3. Result | On the last node Result, check the boundary. If you write port 8080 in code, a second machine needs a new build to change it. | focus: 2
:::

Hold the helper story to one order. The environment is the set of values outside the process. The code stays the same on every machine, and the values change. Do the arithmetic or the status check out loud. PORT 8080 and TAX 5 make tax 5 on amount 100 for order 12. That concrete line is the whole point of studying Environment with amount 100.

Before you close the page, say the break without looking. Keeping config by editing a file by hand on the machine means the next deploy will wipe it or forget it. Then say the success sample again: order 12, amount 100, under the name Environment. If either sentence is missing, the revision is not done.

### 2.1 Port and tax

:::steps
title: Port and tax
subtitle: Like Amazon and Port and tax
nodes: PORT | TAX | Result
captions: 8080 | 5 | tax 5
pill: ok | focus
step: 1. PORT | Put order 12 and amount 100 on the node PORT. The port says where the process listens. Tax says what percent applies to the amount. | focus: 0
step: 2. TAX | Move to TAX and run the sample. For order 12, TAX 5 on amount 100 makes tax 5, and the port is 8080. | focus: 1
step: 3. Result | On the last node Result, check the boundary. If you write port 8080 in code, a second machine needs a new build to change it. | focus: 2
:::

Read this as a bug you want to prevent. The port says where the process listens. Tax says what percent applies to the amount. The safe walk uses order 12 and amount 100. For order 12, TAX 5 on amount 100 makes tax 5, and the port is 8080. That is Port and tax with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. If you write port 8080 in code, a second machine needs a new build to change it. Keep amount 100 as the good input for Port and tax, then show the input that must not follow the same branch. That pair is the answer.

This program shows Port and tax with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java EnvPortTax.java run
public class EnvPortTax {
    public static void main(String[] args) {
        // concept-model reads PORT and TAX from a map instead of hard-coding them in the method
        java.util.Map<String, String> env = new java.util.HashMap<>();
        env.put("PORT", "8080");
        env.put("TAX", "5");
        int port = Integer.parseInt(env.get("PORT"));
        int tax = Integer.parseInt(env.get("TAX"));
        int amount = 100;
        System.out.println("port " + port + " tax " + (amount * tax / 100) + " order 12");
    }
}
```

**Expected output**

```output
port 8080 tax 5 order 12
```

### 2.2 Code and config apart

:::steps
title: Code and config apart
subtitle: Like Amazon and Code and config apart
nodes: Build | Env | Same jar
captions: once | per machine | many places
pill: ok | focus
step: 1. Build | Put order 12 and amount 100 on the node Build. The same jar can run on many machines when config comes from the environment. | focus: 0
step: 2. Env | Move to Env and run the sample. The jar that serves order 12 and amount 100 is the same in dev and prod, and the TAX value is different. | focus: 1
step: 3. Same jar | On the last node Same jar, check the boundary. Baking config into the jar sends the secret into that same artifact. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. The jar that serves order 12 and amount 100 is the same in dev and prod, and the TAX value is different. On the right write the name Code and config apart. The same jar can run on many machines when config comes from the environment. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Baking config into the jar sends the secret into that same artifact. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Code and config apart. Keep the name Code and config apart tied to order 12 and amount 100 so the revision stays concrete.

## 3. Profiles in prod

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could ship one jar and read the port from the environment. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Deployment: jar aur env sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could ship one jar and read the port from the environment. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: Profiles in prod
subtitle: Like Amazon showing order 12 running with the prod profile
nodes: Flag | File | Host
captions: prod | prod values | real
pill: ok | focus
step: 1. Flag | Put order 12 and amount 100 on the node Flag. The prod flag is supplied when the process starts. Do not pick the profile with an if on the host name inside code. | focus: 0
step: 2. File | Move to File and run the sample. Order 12 with amount 100 uses the real rate when the prod flag is set. | focus: 1
step: 3. Host | On the last node Host, check the boundary. If the flag is wrong and the app still starts, health can look up while it writes to the wrong database. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. In prod, order 12 sends amount 100 through the real gateway, not the dev gateway. Call this part Profiles in prod. The prod profile is the file or flag that selects production values. A dev password does not belong there. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. If you forget the profile flag, a prod host can start from the dev file. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Profiles in prod unfinished if you skip that line.

### 3.1 Prod profile

:::steps
title: Prod profile
subtitle: Like Amazon and Prod profile
nodes: Flag | File | Host
captions: prod | prod values | real
pill: ok | focus
step: 1. Flag | Put order 12 and amount 100 on the node Flag. The prod flag is supplied when the process starts. Do not pick the profile with an if on the host name inside code. | focus: 0
step: 2. File | Move to File and run the sample. Order 12 with amount 100 uses the real rate when the prod flag is set. | focus: 1
step: 3. Host | On the last node Host, check the boundary. If the flag is wrong and the app still starts, health can look up while it writes to the wrong database. | focus: 2
:::

A reviewer asks what Prod profile changes for a single request. The prod flag is supplied when the process starts. Do not pick the profile with an if on the host name inside code. You answer with the sample, not with a diagram full of arrows. Order 12 with amount 100 uses the real rate when the prod flag is set. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Prod profile. Then apply this break: If the flag is wrong and the app still starts, health can look up while it writes to the wrong database. Both checks belong in the spoken answer.

### 3.2 No dev password in prod

:::steps
title: No dev password in prod
subtitle: Like Amazon and No dev password in prod
nodes: Dev | Prod | Secret
captions: changeme | real | from env
pill: ok | focus
step: 1. Dev | Put order 12 and amount 100 on the node Dev. A dev password is weak on purpose. Leaving it in prod is an open door. | focus: 0
step: 2. Prod | Move to Prod and run the sample. The password for the prod service that handles order 12 and amount 100 should come from the environment, not from the jar. | focus: 1
step: 3. Secret | On the last node Secret, check the boundary. If you name the example file like a prod profile, people will commit it thinking it is real. | focus: 2
:::

Learn the rule by executing it once. A dev password is weak on purpose. Leaving it in prod is an open door. The execution is small on purpose: order 12, amount 100. The password for the prod service that handles order 12 and amount 100 should come from the environment, not from the jar. After that execution, No dev password in prod is a thing you did, not a heading you memorised.

The failure mode is part of the feature. If you name the example file like a prod profile, people will commit it thinking it is real. If you describe only the green case, a reviewer will ask what No dev password in prod does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

## 4. Health on the host

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ke ek seekhne wale scene mein a system like Amazon could ship one jar and read the port from the environment. Yeh Amazon ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Deployment: jar aur env sirf padhai ka example hai.
en: In a public learning example, a system like Amazon could ship one jar and read the port from the environment. This is not a private number and not an internal design from Amazon.
:::

:::steps
title: Health on the host
subtitle: Like Amazon showing whether order 12 is up or ready
nodes: Jvm | Port | Up
captions: running | bound | alive
pill: ok | focus
step: 1. Jvm | Put order 12 and amount 100 on the node Jvm. Up means the process has not crashed. It does not tell you the dependency is fine. | focus: 0
step: 2. Port | Move to Port and run the sample. The jar for order 12 is running and port 8080 is bound. That is up. Keep order 12 and amount 100 as the sample beside this case. | focus: 1
step: 3. Up | On the last node Up, check the boundary. A process can stay up during a deadlock or a full thread pool and still take no requests. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. The process for order 12 can be listening on the port, but it is not ready if the database for amount 100 is not ready. On the right write the name Health on the host. Process up means the JVM is alive. Ready means it is fit to take traffic. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. If you send traffic only because the process is up, the first requests will fail. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Health on the host.

### 4.1 Process up

:::steps
title: Process up
subtitle: Like Amazon and Process up
nodes: Jvm | Port | Up
captions: running | bound | alive
pill: ok | focus
step: 1. Jvm | Put order 12 and amount 100 on the node Jvm. Up means the process has not crashed. It does not tell you the dependency is fine. | focus: 0
step: 2. Port | Move to Port and run the sample. The jar for order 12 is running and port 8080 is bound. That is up. Keep order 12 and amount 100 as the sample beside this case. | focus: 1
step: 3. Up | On the last node Up, check the boundary. A process can stay up during a deadlock or a full thread pool and still take no requests. | focus: 2
:::

Separate the word from the effect. The word is Process up. The effect on the sample is next. Up means the process has not crashed. It does not tell you the dependency is fine. The jar for order 12 is running and port 8080 is bound. That is up. Keep order 12 and amount 100 as the sample beside this case. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. A process can stay up during a deadlock or a full thread pool and still take no requests. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that Process up must handle.

### 4.2 Ready versus live

:::steps
title: Ready versus live
subtitle: Like Amazon and Ready versus live
nodes: Live | Ready | Traffic
captions: process | deps ok | send now
pill: ok | focus
step: 1. Live | Put order 12 and amount 100 on the node Live. A live check is for restarting the process. A ready check is for sending traffic. | focus: 0
step: 2. Ready | Move to Ready and run the sample. Order 12 is ready when a tiny database query related to amount 100 passes. | focus: 1
step: 3. Traffic | On the last node Traffic, check the boundary. If you make ready so heavy that it times out, the load balancer will restart a process that was only slow. | focus: 2
:::

Hold the helper story to one order. A live check is for restarting the process. A ready check is for sending traffic. Do the arithmetic or the status check out loud. Order 12 is ready when a tiny database query related to amount 100 passes. That concrete line is the whole point of studying Ready versus live with amount 100.

Before you close the page, say the break without looking. If you make ready so heavy that it times out, the load balancer will restart a process that was only slow. Then say the success sample again: order 12, amount 100, under the name Ready versus live. If either sentence is missing, the revision is not done.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: One jar means the deploy unit is one file The machine does. | One jar means the deploy unit is one file. The machine does not need a separate server install.
line: Inside a Boot jar, classes hold your code and lib holds dependencies. | Inside a Boot jar, classes hold your code and lib holds dependencies.
line: The port says where the process listens Tax says what percent applies. | The port says where the process listens. Tax says what percent applies to the amount.
line: The same jar can run on many machines when config comes from. | The same jar can run on many machines when config comes from the environment.
line: The prod flag is supplied when the process starts Do not pick. | The prod flag is supplied when the process starts. Do not pick the profile with an if on the host name inside code.
line: A dev password is weak on purpose Leaving it in prod is. | A dev password is weak on purpose. Leaving it in prod is an open door.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The runnable jar.** One runnable jar means this in plain words. One jar means the deploy unit is one file. The machine does not need a separate server install. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Order 12 and amount 100 come from the process that started from this jar. If you cannot recompute that by hand, the definition is still foggy.
- **2. Environment.** Read this as a bug you want to prevent. The port says where the process listens. Tax says what percent applies to the amount. The safe walk uses order 12 and amount 100. For order 12, TAX 5 on amount 100 makes tax 5, and the port is 8080. That is Port and tax with the numbers still visible, not a definition floating alone.
- **3. Profiles in prod.** A reviewer asks what Prod profile changes for a single request. The prod flag is supplied when the process starts. Do not pick the profile with an if on the host name inside code. You answer with the sample, not with a diagram full of arrows. Order 12 with amount 100 uses the real rate when the prod flag is set. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. Health on the host.** Separate the word from the effect. The word is Process up. The effect on the sample is next. Up means the process has not crashed. It does not tell you the dependency is fine. The jar for order 12 is running and port 8080 is bound. That is up. Keep order 12 and amount 100 as the sample beside this case. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain One runnable jar using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: One jar means the deploy unit is one file. The machine does not need a separate server install. Sample: Order 12 and amount 100 come from the process that started from this jar.

1. Write the inputs: order id 12 and amount 100. The node Build holds that sample.
2. Apply the rule: One jar means the deploy unit is one file. The machine does not need a separate server install.
3. Compute the sample result: Order 12 and amount 100 come from the process that started from this jar.
4. After that, write the boundary: Starting two jars on the same port makes the second bind fail.

**Edges:** Boundary: Starting two jars on the same port makes the second bind fail. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run Inside the jar. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: Inside a Boot jar, classes hold your code and lib holds dependencies. Sample: The code for order 12 is in classes, and a library that helps compute amount 100 can sit in lib.

1. Write the inputs: order id 12 and amount 100. The node App holds that sample.
2. Apply the rule: Inside a Boot jar, classes hold your code and lib holds dependencies.
3. Compute the sample result: The code for order 12 is in classes, and a library that helps compute amount 100 can sit in lib.
4. After that, write the boundary: Pulling lib out and swapping a version means you are not running what you tested.

**Edges:** Boundary: Pulling lib out and swapping a version means you are not running what you tested. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does Port and tax change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: The port says where the process listens. Tax says what percent applies to the amount. Sample: For order 12, TAX 5 on amount 100 makes tax 5, and the port is 8080.

1. Write the inputs: order id 12 and amount 100. The node PORT holds that sample.
2. Apply the rule: The port says where the process listens. Tax says what percent applies to the amount.
3. Compute the sample result: For order 12, TAX 5 on amount 100 makes tax 5, and the port is 8080.
4. After that, write the boundary: If you write port 8080 in code, a second machine needs a new build to change it.

**Edges:** Boundary: If you write port 8080 in code, a second machine needs a new build to change it. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk Code and config apart by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: The same jar can run on many machines when config comes from the environment. Sample: The jar that serves order 12 and amount 100 is the same in dev and prod, and the TAX value is different.

1. Write the inputs: order id 12 and amount 100. The node Build holds that sample.
2. Apply the rule: The same jar can run on many machines when config comes from the environment.
3. Compute the sample result: The jar that serves order 12 and amount 100 is the same in dev and prod, and the TAX value is different.
4. After that, write the boundary: Baking config into the jar sends the secret into that same artifact.

**Edges:** Boundary: Baking config into the jar sends the secret into that same artifact. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of Prod profile, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: The prod flag is supplied when the process starts. Do not pick the profile with an if on the host name inside code. Sample: Order 12 with amount 100 uses the real rate when the prod flag is set.

1. Write the inputs: order id 12 and amount 100. The node Flag holds that sample.
2. Apply the rule: The prod flag is supplied when the process starts. Do not pick the profile with an if on the host name inside code.
3. Compute the sample result: Order 12 with amount 100 uses the real rate when the prod flag is set.
4. After that, write the boundary: If the flag is wrong and the app still starts, health can look up while it writes to the wrong database.

**Edges:** Boundary: If the flag is wrong and the app still starts, health can look up while it writes to the wrong database. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach No dev password in prod to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: A dev password is weak on purpose. Leaving it in prod is an open door. Sample: The password for the prod service that handles order 12 and amount 100 should come from the environment, not from the jar.

1. Write the inputs: order id 12 and amount 100. The node Dev holds that sample.
2. Apply the rule: A dev password is weak on purpose. Leaving it in prod is an open door.
3. Compute the sample result: The password for the prod service that handles order 12 and amount 100 should come from the environment, not from the jar.
4. After that, write the boundary: If you name the example file like a prod profile, people will commit it thinking it is real.

**Edges:** Boundary: If you name the example file like a prod profile, people will commit it thinking it is real. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Deployment: jar and environment. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Amazon.

## Q&A

:::qa
What is Port and tax, in one definition a fresher can repeat?
---
The port says where the process listens. Tax says what percent applies to the amount. The sample for this answer is order 12 with amount 100. For order 12, TAX 5 on amount 100 makes tax 5, and the port is 8080. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If you write port 8080 in code, a second machine needs a new build to change it. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run Code and config apart on order 12 with amount 100?
---
The same jar can run on many machines when config comes from the environment. The sample for this answer is order 12 with amount 100. The jar that serves order 12 and amount 100 is the same in dev and prod, and the TAX value is different. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Baking config into the jar sends the secret into that same artifact. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of Prod profile?
---
The prod flag is supplied when the process starts. Do not pick the profile with an if on the host name inside code. The sample for this answer is order 12 with amount 100. Order 12 with amount 100 uses the real rate when the prod flag is set. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If the flag is wrong and the app still starts, health can look up while it writes to the wrong database. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for No dev password in prod?
---
A dev password is weak on purpose. Leaving it in prod is an open door. The sample for this answer is order 12 with amount 100. The password for the prod service that handles order 12 and amount 100 should come from the environment, not from the jar. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If you name the example file like a prod profile, people will commit it thinking it is real. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining One runnable jar?
---
One jar means the deploy unit is one file. The machine does not need a separate server install. The sample for this answer is order 12 with amount 100. Order 12 and amount 100 come from the process that started from this jar. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Starting two jars on the same port makes the second bind fail. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for Inside the jar, and why those numbers?
---
Inside a Boot jar, classes hold your code and lib holds dependencies. The sample for this answer is order 12 with amount 100. The code for order 12 is in classes, and a library that helps compute amount 100 can sit in lib. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Pulling lib out and swapping a version means you are not running what you tested. Do not invent a private number or an internal design for Amazon, because you do not have that data. You may say that a system like Amazon could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

