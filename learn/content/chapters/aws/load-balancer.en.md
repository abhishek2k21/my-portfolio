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

Pointing users directly at a single instance IP means all traffic stops the moment that machine goes down, and configuring a `/health` endpoint that always returns `200` hides broken apps behind a false healthy status. In production, users connect through a single load balancer DNS name while `/health` reports whether the service is genuinely ready. Interviewers ask about target groups, health checks, and healthy/unhealthy thresholds to test how you keep traffic flowing reliably.

## Definition

A **load balancer** distributes incoming requests across multiple targets and automatically stops routing traffic to any target that fails health checks. Instead of connecting to a single instance's IP, users hit one DNS endpoint backed by a **target group** where your instances are registered.

In the sample target group below, `Name` is the placeholder `demo-orders-tg`, `Protocol` is `HTTP` on `Port` `80`, and the health check expects HTTP `200` on `/health`. `HealthyThresholdCount` (`2`) and `UnhealthyThresholdCount` (`2`) are lesson defaults rather than fleet benchmarks, and account-specific values like the balancer ARN and subnet IDs are omitted.

## How it works

### One front door

Routing users straight to one EC2 IP creates a single point of failure, so the load balancer sits in front as a single DNS entry point. For `/health` checks to succeed, your application must actually serve that path. Because instance IDs (`i-...`) are created in your own account when machines boot, you register targets after creating the group. Check the full configuration fields in the [Elastic Load Balancing guide](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html).

This sample uses HTTP on port `80` to keep the JSON minimal; in production you add an HTTPS listener with an ACM certificate (whose ARN embeds an account ID) and replace `demo-orders-tg` with your own service name.

### 200 means up

The balancer periodically polls `/health` and treats HTTP `200` (`Matcher`) as healthy. With both thresholds set to `2`, a target enters service after two consecutive `200` responses and is pulled out of rotation after two consecutive failures—bounds you can tune for your own latency and recovery needs.

The whole point of a health check is to stop sending users to a broken backend. If `/health` blindly returns `200` even when the app is wedged, the check lies. Decide intentionally whether `/health` only verifies that the app process is alive or also checks critical dependencies like the database.

### Why the ARN and subnets are omitted

Both a load balancer ARN and subnet IDs are bound to a specific AWS account and VPC, so this sample stops at the portable target-group definition. Remember the provisioning order: first create the VPC, then the subnets, and then the load balancer.

Features like sticky sessions (pinning a user to one target) and custom idle timeouts are left at their defaults here; keep your service stateless if possible, and only enable stickiness or raise the idle timeout when your workload genuinely requires long-lived or stateful connections.

| | Instance IP | Load balancer |
| --- | --- | --- |
| What it is | The user talks to one machine | The user talks to one DNS name |
| Syntax | A private or public IP | A target group, a health path, a matcher |
| When to use | One demo machine, not users | When one machine going down should not stop traffic |
| Speed or memory | One target, no health check | Check time, and it removes the unhealthy |
| Common pitfall | When that IP is down, everything stops | `/health` always 200, a false healthy |

Give users the balancer, not one instance IP, because traffic to an unhealthy target should stop.

### The app contract

A load balancer is only as reliable as its `/health` endpoint. Always test `/health` locally before creating the target group—a mismatched path or port makes every target fail health checks and cuts off all traffic. When adapting this template, update `Name`, adjust `HealthCheckPath` if your app uses a different route, and add HTTPS with an ACM certificate once your domain is ready.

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

Guess whether the healthy code is 200 or something else.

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
Sticky pins one user to one target. Often the app does not need that. Learn a stateless health check first. The sample does not turn sticky on, and it does not measure a session count. Idle timeout is also the docs default. Change it when the app truly keeps a long request.
:::
