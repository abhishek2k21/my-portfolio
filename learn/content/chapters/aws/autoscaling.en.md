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

If one instance dies and nothing starts a new one, users are left without that machine. Write a huge max and a mistake can open many machines. Where you'll see this in a real job, a group keeps the count near desired, min is the floor, and max is the ceiling. An interviewer asks about the three numbers, ELB health, and scale in. This chapter teaches that count. This page does not call AWS.

## Definition

An Auto Scaling group, or ASG, keeps the count of instances near a desired number. If an instance dies, the group can start a new one. This is different from a load balancer. The balancer sends traffic. The ASG keeps the count.

A small example sets `MinSize` to `1`, `MaxSize` to `2`, and `DesiredCapacity` to `1`. These are lesson choices, not a measurement of a rush. `HealthCheckType` is `ELB`. A subnet id, a launch template id, and an account id are not in this JSON. The name `demo-orders-asg` is a placeholder.

## How it works

### The order of the three numbers

`MinSize` is the floor, and the count should not go below it. `DesiredCapacity` is the target. `MaxSize` is the ceiling. In the sample the floor is `1`, the target is `1`, and the ceiling is `2`, so this lesson does not go past two machines. This is not the result of a load test. Write desired above max and the group does not accept the set. The order is: min less than or equal to desired, desired less than or equal to max. The sample follows that order. Check field names in [EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html).

A scaling policy can be based on CPU or request count. The sample has no policy, only sizes. I did not write a CPU percent, because that would be a measured metric and no metric was collected here. When you add a policy, the threshold is your decision. Do not copy a number from a blog and treat it as production. Understand the desired count by hand first. Then an automatic policy.

### Health and replace

`HealthCheckType` `ELB` means the group trusts the load balancer's health. If a target is unhealthy, the group can replace it. EC2 health is a different check. The sample writes ELB because the previous chapter was the balancer. Replace means a new instance should come from the launch, not a hand fix over SSH. That is why a launch template is needed later. A template id starts with `lt-`. It is not in the sample.

Scale out adds a new instance when load rises. Scale in removes an instance when load falls. This is not automatic in the sample, because there is no policy. Learn the names first. There is no request-per-second number here. During scale in a user may still be on that instance. The balancer should take it out first, then terminate. That is the idea of connection draining. The sample does not write draining seconds. Read the default from the docs.

### Subnet and template come later

An ASG needs subnets so an instance can boot in a network. The sample leaves out `VPCZoneIdentifier`. Add your own subnet ids when you have a VPC. The name `demo-orders-asg` is a placeholder. A launch template gathers the AMI, the type, and user data. The AMI should still come from the catalog, not from a placeholder on this page. You can keep the template in a file separate from the ASG. Here there is one JSON, for the sizes.

`MaxSize` `2` is small so a mistake does not open a hundred machines. In production, max is your budget cap. Do not write `100` without knowing it. This page does not start an instance, so no bill comes from here. Desired `1` is enough for practice. Set it to `2` and two machines will run when the group is actually created. The sample does not create one.

| | Load balancer | Auto Scaling group |
| --- | --- | --- |
| What it is | Sends traffic to healthy targets | Keeps a count of instances |
| Syntax | A target group and `/health` | Min, desired, max, health type |
| When to use | When the user arrives through one DNS name | When a dead machine needs a new one |
| Speed or memory | Time for the check | Boot time of a new instance |
| Common pitfall | Health always returns 200 | A huge max, and the bill jumps |

You want both, but the work differs: the balancer sends traffic, and the ASG keeps the count. Choose the ASG for the count.

### The order of learning

First a VPC, then an instance, then a balancer, then an ASG. An ASG alone cannot boot without a subnet. The sample leaves ids out so you do not forget that order. The example output calls the sizes lesson choices. It is not live activity. When you create a group, the console will show instances. Do not bring their ids here. This file has no account id.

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

Guess whether desired is larger than max. The text below is example output, not a live server.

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
MinSize is the floor, DesiredCapacity is the target, and MaxSize is the ceiling. In the sample they are 1, 1, and 2. These are lesson choices, not a measurement of a rush. Do not write desired above max, and min is not above desired. There is no scaling policy in this JSON. I did not write a CPU percent, because no metric was collected here.
:::

:::qa
What does HealthCheckType ELB say?
---
The group trusts the load balancer's health. If a target is unhealthy, the ASG can replace it. EC2 health is a different check. Replace means a new instance should come from the launch, not a hand fix over SSH. A launch template id is not in the sample, because an lt- id must not be invented. The balancer should take the target out of traffic first, then terminate. Draining seconds are not written here.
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
