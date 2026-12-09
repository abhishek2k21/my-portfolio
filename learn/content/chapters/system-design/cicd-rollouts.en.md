---
title: "CI/CD rollouts and production security"
slug: cicd-rollouts
section: system-design
description: "Five percent of 200 requests is a canary of 10, and 6 instances in batches of 2 take 3 rolling steps."
tags: ["cicd", "canary", "rollout"]
template: concept
code: java
---

## Why it matters

A new build that lands on every user at once lets one bug hit everyone. An interviewer asks how much traffic sees the new code first, and whether rollback was said before the start or hoped for later. Where you'll see this in a real job: a new build of a fee page goes to a small share first, a secret does not live in git, and the deploy login does not read the customer table. The lesson assumption is that 5 percent of 200 requests is 10. Six instances in a batch of 2 take 3 steps. This is not a measured deploy from a product.

## Definition

CI means the pipeline builds and tests every change. CD means a tested build can go to production. A rollout is how you shift traffic onto the new build. Blue-green keeps two full copies and switches in one move. A canary sends a small share first. Rolling replaces a few instances at a time.

Picture two notice boards. Blue-green swaps the whole board at once. A canary shows the new board to ten people first. Rolling replaces the boards two at a time, and during that work the old board and the new board both hang.

A tiny example: `CanarySlice` prints 10. `RollingSteps` prints 3.

## How it works

### Three ways to shift traffic

Blue-green runs two full copies. Call the old copy blue and the new copy green. Traffic moves to green in one switch. The first moment the new build is visible, all of the traffic is new. Rollback is a switch back to blue. The price is that you pay for two full copies, even before the switch. A bad switch hits everyone at once if you never watched a small share.

A canary sends a small share first. `CanarySlice` sets `traffic` to 200 and `percent` to 5. The expression multiplies first, then divides by 100. 200 times 5 is 1000, and 1000 divided by 100 is 10. The print is 10. The other 190 stay on the old build, in this lesson's picture. In integer arithmetic, 5 divided by 100 is 0, so do not divide first. The file multiplies first, which is why 10 appears. Ten requests can miss a rare bug. The canary can look fine and the rest of the traffic can fail later.

Rolling replaces instances a few at a time. `RollingSteps` sets `instances` to 6 and `batch` to 2. 6 divided by 2 is 3. The print is 3. Each step replaces 2 instances. 6 divides evenly by 2, so no instance is left over. During those 3 steps, the instances that are not replaced yet still run the old code. The old build and the new build both serve. They must tolerate each other's data, or a request in the middle can break.

### Flag, secret, and rollback

A feature flag is a switch inside the running code. The build can already be deployed on the machines while the new behavior stays off. A canary sends traffic to the new build. A flag can open the behavior for a small share after the build is already on every machine. Both exist so a bad change does not hit everyone at once. In this lesson the canary number is 10. The flag has no separate percent.

A secret is a password or a key the app needs. It is not committed to the git repo. Anyone who can read the repo would read the secret. The secret lives in a separate store. The deploy identity is the login the pipeline runs as. Least privilege means that login holds only the rights it needs. It may pull the new build and read the secret store it needs. Reading the customer table is not its job. An extra right lets a bad pipeline carry customer rows away.

Rollback is the plan you say before you start. "If the canary's 10 requests look wrong, send the traffic back to the old build." Hoping after the canary looks wrong is not a plan. On blue-green the plan is a switch back. On rolling the plan is to put the old build back on the instances you already changed, and to stop the next batch.

:::diagram
title: A canary watches a small share first
caption: The pipeline builds the new version, the canary watches 10 requests first, and the rest of the fleet moves only after that share looks right.
lane: pipeline | canary | rest of fleet
:::

| | blue-green | canary | rolling |
| --- | --- | --- | --- |
| What it is | Two full copies, one switch | A small share first | A few instances at a time |
| How much traffic sees the new build first | Everyone, at the switch | 5 percent of 200, which is 10 | The first batch, 2 of 6 |
| Rollback | Switch back to the old copy | Stop the slice, send traffic to the old build | Put the old build on the instances already changed |
| When to use | You can pay for two copies | You want to watch 10 requests first | You cannot keep two full copies |
| Common pitfall | A bad switch hits everyone | 10 requests can miss a rare bug | During 3 steps both builds serve |

Which one should I pick? Blue-green when you can pay for two full copies and you want one switch. A canary when you want to watch 10 first. Rolling when you cannot keep two copies, and the two builds must tolerate each other in the middle. The prints are 10 and 3. Change the traffic or the batch and the prints change.

Say it again. Five percent of 200 is 10. Six instances in a batch of 2 take three steps. A secret does not go into git. The deploy login does not read the customer table. Rollback is said before the start.

## Example

The canary first. Then rolling. Guess: 10, then 3.

```java CanarySlice.java run
public class CanarySlice {
    public static void main(String[] args) {
        // 5 percent of 200 requests
        int traffic = 200;
        int percent = 5;
        System.out.println(traffic * percent / 100);
    }
}
```

**Expected output**

```output
10
```

```java RollingSteps.java run
public class RollingSteps {
    public static void main(String[] args) {
        // 6 instances, 2 at a time
        int instances = 6;
        int batch = 2;
        System.out.println(instances / batch);
    }
}
```

**Expected output**

```output
3
```

The comment in `CanarySlice` says this is 5 percent of 200 requests. `traffic` is 200. `percent` is 5. The next line prints `traffic * percent / 100`. 200 times 5 is 1000. 1000 divided by 100 is 10. The integer division is exact here. `println` writes 10. The other requests are not in this print. The print is only the first share.

The comment in `RollingSteps` says there are 6 instances, 2 at a time. `instances` is 6. `batch` is 2. `println` writes 6 divided by 2, which is 3. Each step replaces two instances. The ones not replaced yet still run the old code. Both numbers are inputs for this lesson, not a measured time from a deploy.

Try it yourself. What is 10 percent of 200? What does the file print?

:::answer
20. 200 times 10, divided by 100, is 20. The file keeps the percent at 5, so it prints 10. `RollingSteps` still prints 3, because 6 and 2 did not change.
:::

## Common mistakes

- Calling 10 the whole traffic. It is 5 percent of 200, and the other 190 stay on the old build.
- Saying only the new code runs during a rolling update. During the 3 steps both builds run.
- Dividing the percent by 100 first. In integer arithmetic, 5 divided by 100 is zero.
- Putting a secret in the git repo, or letting the deploy login read the customer table.
- Thinking of rollback after the canary looks wrong. You say the plan before the start.

## Summary

- **Canary.** Five percent of 200 requests is 10, and the rest stay on the old build.
- **Rolling.** Six instances in a batch of 2 take 3 steps, and both builds run during them.
- **Blue-green.** Two full copies change with one switch, and rollback is a switch back.
- **Flag.** The build can be deployed while the new behavior stays off behind a switch.
- **Rights.** A secret does not live in git, and the deploy login does not read the customer table.

Next is the news feed. A feed fanout is a write path you would canary before you send it to every follower.

## Practice

1. What does `CanarySlice` print, and how does 10 arise?

:::answer
10. Traffic is 200 and the percent is 5. Multiply first, 1000, then divide by 100, and the result is 10. That is the first share. The other 190 are not in this print. Divide first and 5 divided by 100 is 0 in integer arithmetic, which is why the file multiplies first.
:::

2. Why do the old code and the new code both run during the 3 rolling steps?

:::answer
`RollingSteps` divides 6 by 2 and prints 3. Each step replaces only 2 instances. The ones not replaced yet still run the old code. Requests in the middle can land on either build. The two builds must tolerate each other's data. Blue-green does not keep that middle. It moves everyone in one switch.
:::

## Interview Q&A

:::qa
How does the canary become 10?
---
`CanarySlice` sets traffic to 200 and the percent to 5. The expression is `traffic * percent / 100`. 200 times 5 is 1000, and 1000 divided by 100 is 10. The integer division is exact here. The other 190 stay on the old build, in this lesson's picture. Divide by 100 first and 5 divided by 100 is 0 in integer arithmetic. Ten requests can miss a rare bug, so a calm canary is not a promise for the rest of the fleet.
:::

:::qa
What do you see during the 3 rolling steps?
---
`RollingSteps` divides 6 instances by a batch of 2 and prints 3. Each step moves 2 instances onto the new build. The ones not replaced yet still run the old code, so the old build and the new build both serve. 6 divides evenly by 2. The two builds must tolerate each other's data. Rollback means stopping the next batch and putting the old build back on the instances you already changed.
:::

:::qa
Why is a feature flag separate from the deploy?
---
A deploy puts the build on the machines. A feature flag is a switch inside that running code. The build can be everywhere while the new behavior stays off. A canary is a share of traffic: in this lesson, 5 percent of 200, which is 10. A flag is a separate switch, so the behavior can open for a small group after the build is already out. Both keep a bad change away from everyone. This file has no separate percent for the flag.
:::

:::qa
Why does the deploy identity not read the customer table?
---
The deploy identity is the login the pipeline runs as. Least privilege means it holds only the rights it needs. It may pull the new build and read the secret store it needs. Reading customer rows is not a deploy's job. An extra right lets a bad pipeline carry those rows away. A secret also stays out of the git repo, because anyone who can read the repo would see it. The rollback plan is separate from this right, and you say that plan before the start.
:::
