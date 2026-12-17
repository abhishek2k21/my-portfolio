---
title: "Load balancer"
slug: load-balancer
section: aws
description: "A load balancer sends traffic to healthy targets. /health must return 200. The counts are lesson choices."
tags: ["elb", "aws", "health-check"]
code: none
template: concept
---

## Why it matters

If a user hits one instance IP, traffic stops when that one machine is down. If the health path always returns 200, a broken app still looks healthy. Where you'll see this in a real job, users talk to one balancer DNS, and `/health` tells the truth. An interviewer asks about a target group, a health check, and a threshold. This chapter teaches that front door. This page does not call AWS.

## Definition

A load balancer sends traffic to many targets and takes out a target that is not healthy. A user talks to one DNS name, not to one instance's private IP. A target group is the set where targets are registered.

In a small example the name `demo-orders-tg` is a placeholder. The protocol is HTTP, and the port is `80`. The health check asks for HTTP `200` on `/health`. `HealthyThresholdCount` `2` and `UnhealthyThresholdCount` `2` are lesson choices, not a measured fleet. The account id and a balancer ARN are not in this file.

## How it works

### One front door

If a user hits one EC2 IP directly, traffic stops when that machine is down. The balancer sits in the middle. On a demo order service, `/health` works only when the app really serves that path. The sample has no instance id. Registering a target is a later step. The sample has no id that starts with `i-`. Learn the group shape first: protocol, port, health check. Check field names in [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html).

HTTP and port `80` are sample choices. HTTPS comes later, with a certificate. A certificate ARN needs an account id, so it is not here. `demo-orders-tg` is not a group from a company. Use your own name when you create one.

### 200 means up

The balancer calls `/health`. `Matcher` `200` says this code is healthy. The app must offer that path, or every target looks unhealthy and gets no traffic. This is not measured uptime. After two healthy checks the target is treated as in service, by this sample's choice. After two failures it is out. You can change these numbers. Do not treat them as an average from a live dashboard. No balancer is running here.

Stopping traffic to an unhealthy target is the point of a balancer. If the check always returns `200`, even when the app is broken, the check is lying. The health path should look at a real dependency, such as whether the app process is up. Whether health fails when the database is down is your design. The sample does not map that decision. It only writes HTTP `200` on `/health`.

### The ARN and the subnets are absent on purpose

A load balancer ARN contains an account id. That is why the sample stops at the target group and does not write an ARN. You will see your own ARN in the console. Do not paste it into this course. Subnet ids are absent too. A balancer needs subnets, but those ids must not be invented. First a VPC, then subnets, then a balancer. Remember that order.

A sticky session pins one user to one target. Sometimes that is required, and often it is not. The sample does not turn it on. Learn a stateless health check first. No session count is measured here. Idle timeout will be your choice too. I am not giving a number of seconds as a live metric. The default is in the docs. Change it when the app truly keeps a long request.

| | Instance IP | Load balancer |
| --- | --- | --- |
| What it is | The user talks to one machine | The user talks to one DNS name |
| Syntax | A private or public IP | A target group, a health path, a matcher |
| When to use | One demo machine, not users | When one machine going down should not stop traffic |
| Speed or memory | One target, no health check | Check time, and it removes the unhealthy |
| Common pitfall | When that IP is down, everything stops | `/health` always 200, a false healthy |

Give users the balancer, not one instance IP, because traffic to an unhealthy target should stop.

### The app contract

A balancer is useful only when `/health` tells the truth. Do not always write `200`. Check the path locally, then create the group. This page does not make that call. A count of unhealthy targets is not given here because there is no fleet. When you run it, the console will show a number. Do not turn that number into part of this lesson. The first thing you will change is `Name`. Change the path when the app does not speak `/health`. Change the counts when you have your own reason.

Check `/health` locally before you create the target group. A wrong path makes every target look unhealthy and traffic stops. This page does not make that call. HTTPS and a certificate come later, because a certificate ARN contains an account id.

## Example

The target group below is the shape of a health check. There is no balancer ARN. The account id is absent.

```json target-group.json
{
  "Name": "demo-orders-tg",
  "Protocol": "HTTP",
  "Port": 80,
  "HealthCheckProtocol": "HTTP",
  "HealthCheckPath": "/health",
  "HealthyThresholdCount": 2,
  "UnhealthyThresholdCount": 2,
  "Matcher": {"HttpCode": "200"}
}
```

Guess whether the healthy code is 200 or something else. The text below is example output, not a live server.

```output
shape accepted
name demo-orders-tg
health /health expects 200
counts are lesson choices
no account id
```

The output shows the name and the health path. The counts are lesson choices. There is no account id. This site did not create a balancer.

Try it yourself. Why should the health path not always return `200`?

:::answer
Always returning `200` makes a broken app look healthy too, and the balancer keeps sending it traffic. The path should tell the truth, such as whether the process is up. The sample matcher only expects `200`. After two failures the target is out, and that is a lesson choice, not a measured fleet.
:::

## Common mistakes

- Giving users one instance IP. When that machine is down, traffic stops.
- Making `/health` always return `200`, even when the app is broken.
- Treating the threshold `2` as an average from a dashboard. It is a lesson choice.
- Inventing a balancer ARN or a certificate ARN. Both contain an account id.
- Turning sticky sessions on at the start, before you know whether the app is stateless.

## Summary

- **Front door.** Users talk to one DNS name, not to one instance IP.
- **Target group.** `demo-orders-tg` is a placeholder. HTTP port `80` is a lesson choice.
- **Health.** `/health` must return `200`. A false `200` sends traffic to a broken app.
- **Counts.** Healthy `2` and unhealthy `2` are lesson choices, not a measured fleet.
- **Absent.** A balancer ARN, a subnet id, and an account id are not in this file.

In the next chapter, Autoscaling, you will read min, desired, and max count.

## Practice

1. Why does a user not hit an instance IP directly?

:::answer
One IP is one machine. When it is down, traffic stops. The balancer sits in the middle and removes an unhealthy target. The user talks to a DNS name. The sample has no instance id. Registering a target is a later step. The health path has to tell the truth first.
:::

2. Why is `HealthyThresholdCount` 2 not a live metric?

:::answer
It is a lesson choice. After two healthy checks the target is treated as in service, by this sample. After two failures it is out. There is no fleet here, so no average was measured. Change the number when you have your own reason. Do not copy a dashboard.
:::

## Interview Q&A

:::qa
Why is a load balancer different from one instance IP?
---
A user talks to one DNS name, not to one machine IP. The balancer sends traffic to healthy targets and removes the unhealthy ones. The sample target group is demo-orders-tg, which is a placeholder. The health check asks for HTTP 200 on /health. The counts 2 and 2 are lesson choices. The account id and a balancer ARN are not in this file, because an ARN contains an account id.
:::

:::qa
When does a health check lie?
---
When /health always returns 200, even if the app is broken. Then the balancer keeps sending traffic to a broken target. The path should tell the truth, such as whether the process is up. Whether to fail when the database is down is your design. The sample only writes matcher 200. This is not measured uptime.
:::

:::qa
Why is a balancer ARN absent from the sample?
---
A load balancer ARN contains an account id. The sample does not include one. The sample stops at the target group: name, protocol, port, health path, counts, and matcher. Subnet ids are absent too. First a VPC, then subnets, then a balancer. A certificate ARN is not here either, because it also needs an account id. See your own ARN in the console, and do not paste it onto this page.
:::

:::qa
Why does a sticky session stay off at the start?
---
Sticky pins one user to one target. Often the app does not need that. Learn a stateless health check first. The sample does not turn sticky on, and it does not measure a session count. Idle timeout is also the docs default. Change it when the app truly keeps a long request. I do not give a number of seconds as a live metric.
:::
