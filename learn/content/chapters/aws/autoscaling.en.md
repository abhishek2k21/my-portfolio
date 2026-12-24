---
title: "Autoscaling"
slug: autoscaling
section: aws
description: "An Auto Scaling group keeps a desired count. Min 1, max 2, and desired 1 are lesson choices."
tags: ["autoscaling", "aws", "asg"]
code: none
template: concept
---

## Why it matters

If an instance crashes and nothing replaces it, users lose access to that service. On the other hand, setting a huge `MaxSize` can accidentally spin up dozens of machines after a small misconfiguration or traffic spike. In production, an Auto Scaling group keeps your fleet near a desired count, using `MinSize` as a floor and `MaxSize` as a safety ceiling. Interviewers ask about those three capacity numbers, ELB health checks, and scale-in behavior to see if you understand how availability and cost control work together.

## Definition

An **Auto Scaling group (ASG)** is an AWS construct that maintains a fleet of EC2 instances around a target count, automatically replacing unhealthy or terminated machines. Unlike a load balancer—which routes incoming traffic to healthy targets—an ASG manages the number of running instances behind it.

In the sample configuration below, `MinSize` is `1`, `MaxSize` is `2`, and `DesiredCapacity` is `1`. These values are conservative lesson defaults rather than production load-test numbers. `HealthCheckType` is set to `ELB`, the name `demo-orders-asg` is a placeholder, and account-specific fields such as subnet IDs, a launch template ID, and an account ID are intentionally omitted.

## How it works

### The order of the three numbers

`MinSize` acts as the floor so the instance count never drops below it, `DesiredCapacity` is the target count the group tries to maintain, and `MaxSize` is the ceiling. Here the floor is `1`, the target is `1`, and the ceiling is `2`, keeping the lesson bounded to at most two machines. The group rejects any configuration that violates the ordering rule `MinSize <= DesiredCapacity <= MaxSize`. You can verify the exact API field names in the [EC2 Auto Scaling guide](https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html).

In real deployments, scaling policies adjust `DesiredCapacity` automatically based on CPU utilization or request count per target. This sample omits a scaling policy and CPU threshold because those thresholds depend on your measured traffic profile rather than a generic blog number. Master the manual capacity bounds first, and then layer automatic scaling policies on top.

### Health checks and instance replacement

Setting `HealthCheckType` to `ELB` tells the Auto Scaling group to trust the load balancer's health check rather than relying solely on EC2 status checks. When a target fails its load balancer health check, the ASG terminates it and launches a replacement from a launch template (`lt-...`) instead of expecting someone to SSH in and patch the broken machine.

**Scale out** adds instances when load rises, while **scale in** removes instances when load drops. Because this sample has no scaling policy, neither happens automatically here, but the terminology matters in interviews. During scale-in, active users may still have open requests on an instance, so the load balancer should drain existing connections before the ASG terminates the machine (check the docs for the default connection-draining timeout).

### Subnets and launch templates

An ASG needs subnets (`VPCZoneIdentifier`) so it knows which Availability Zones and networks can host new instances, along with a launch template that bundles the AMI, instance type, and user data. The sample omits those IDs—and keeps `MaxSize` at `2` as a budget guardrail—because subnet and template IDs belong to your own AWS account and should never be copied from static examples. Remember that `DesiredCapacity: 1` boots one billable machine as soon as you create a real group, though nothing on this page provisions live AWS resources.

| | Load balancer | Auto Scaling group |
| --- | --- | --- |
| What it is | Sends traffic to healthy targets | Keeps a count of instances |
| Syntax | A target group and `/health` | Min, desired, max, health type |
| When to use | When the user arrives through one DNS name | When a dead machine needs a new one |
| Speed or memory | Time for the check | Boot time of a new instance |
| Common pitfall | Health always returns 200 | A huge max, and the bill jumps |

You want both, but the work differs: the balancer sends traffic, and the ASG keeps the count. Choose the ASG for the count.

### The order of learning

Build your AWS stack in order: first a VPC, then an EC2 instance, then a load balancer, and finally an Auto Scaling group. An ASG cannot boot instances without subnets, which is why the sample omits account-specific IDs while keeping the capacity structure clear.

## Example

The group below shows the three sizes and ELB health. There is no subnet id. The account id is absent.

```json asg.json
{
  "AutoScalingGroupName": "demo-orders-asg",
  "MinSize": 1,
  "MaxSize": 2,
  "DesiredCapacity": 1,
  "HealthCheckType": "ELB"
}
```

Guess whether desired is larger than max.

```output
shape accepted
min 1 desired 1 max 2
health ELB
lesson choices, no account id
```

The output shows the three numbers. Health is ELB. These are lesson choices. There is no account id. This site did not create a group.

Try it yourself. Why not write desired `3` and max `2`?

:::answer
Desired cannot be larger than max. Min should not be larger than desired. In the sample, `1`, `1`, and `2` follow that order. This is not the result of a load test. Max is small so a mistake does not open many machines.
:::

## Common mistakes

- Writing desired larger than max. The group does not accept the set.
- Treating `1` and `2` as a measurement of a city's rush. They are lesson choices.
- Inventing a CPU percent. The sample has no scaling policy at all.
- Inventing a launch template id or a subnet id. Both are created inside an account.
- Writing max `100` without knowing it. That is a budget cap, and a mistake builds a bill.

## Summary

- **Count.** An ASG keeps instances near desired. Min is the floor, and max is the ceiling.
- **Sample.** `1`, `1`, and `2` are lesson choices, not a measured load.
- **Health.** `ELB` means a replace can follow the balancer's health.
- **Order.** Min is less than or equal to desired, and desired is less than or equal to max.
- **Absent.** A subnet id, a template id, and an account id are not in this file.

In the next chapter, Lambda, you will read a function on an event, a timeout, and a config with no role.

## Practice

1. What does an ASG do that a load balancer does not?

:::answer
The balancer sends traffic to healthy targets. An ASG keeps the count of instances near the desired number. If an instance dies, the group can start a new one. The sample `HealthCheckType` is `ELB` so an unhealthy target can be replaced. The two jobs are different. One is not a substitute for the other.
:::

2. How does max `2` relate to a budget?

:::answer
Max is the ceiling. The lesson uses `2` so a mistake does not open a hundred machines. In production, max is your budget cap. Do not write `100` without knowing it. This page does not start an instance. Desired `1` is enough for practice, and it is not a measured load.
:::

## Interview Q&A

:::qa
What are the three numbers of an Auto Scaling group?
---
MinSize is the floor, DesiredCapacity is the target, and MaxSize is the ceiling. In the sample they are 1, 1, and 2. These are lesson choices, not a measurement of a rush. Do not write desired above max, and min is not above desired. There is no scaling policy or CPU percent in this JSON, because thresholds come from your own traffic.
:::

:::qa
What does HealthCheckType ELB say?
---
The group trusts the load balancer's health. If a target is unhealthy, the ASG can replace it. EC2 health is a different check. Replace means a new instance should come from the launch, not a hand fix over SSH. A launch template id is not in the sample, because an lt- id is created inside your account. The balancer should take the target out of traffic first, then terminate. Draining seconds are not written here.
:::

:::qa
Why is a subnet id absent from the sample?
---
An ASG needs a subnet so an instance can boot, but a subnet id is created inside an account. VPCZoneIdentifier is absent on purpose. demo-orders-asg is a placeholder name. A launch template can live in a separate file too. The AMI should come from the catalog. The learning order is VPC, instance, balancer, then ASG. This file has no account id.
:::

:::qa
Why are scale out and scale in different?
---
Scale out adds a new instance when load rises. Scale in removes an instance when load falls. The sample has no policy, so this is not automatic. Understand the three numbers by hand first. During scale in a user may still be on that instance, so the balancer takes it out of traffic first. No request-per-second number was measured here.
:::
