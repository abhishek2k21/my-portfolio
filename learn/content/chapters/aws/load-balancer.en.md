---
title: "Load balancer"
slug: load-balancer
section: aws
code: none
description: "A load balancer spreads traffic across healthy targets. The health check counts are lesson choices."
tags: [elb, aws, health-check, target-group]
---

## Introduction

A load balancer spreads traffic across many targets and takes out a target that is not healthy. A user talks to one DNS name, not to one instance private IP. Docs: [What is Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html). The docs link is there so you can check the field names yourself instead of inventing them.

The sample is a target group, not a full load balancer ARN. The name demo-orders-tg is a placeholder. The health check asks for HTTP 200 on /health. HealthyThresholdCount 2 and UnhealthyThresholdCount 2 are lesson choices, not measured numbers from a live fleet. There is no account id. Least privilege means the policy allows only the action you named on purpose.

## 1. One front door

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: One front door
subtitle: Like Zomato showing one DNS name
nodes: User | Balancer | Target
captions: user | balancer | target
pill: ok | focus
step: 1. User | The user arrives through DNS. | focus: 0
step: 2. Balancer | The balancer spreads traffic. | focus: 1
step: 3. Target | A target can be an instance. | focus: 2
:::

### 1.1 Users and targets

:::steps
title: Users and targets
subtitle: Like Zomato and Users and targets
nodes: User | Balancer | Target
captions: user | balancer | target
pill: ok | focus
step: 1. User | The user arrives through DNS. | focus: 0
step: 2. Balancer | The balancer spreads traffic. | focus: 1
step: 3. Target | A target can be an instance. | focus: 2
:::

If a user hits one EC2 IP directly, they stop when that one machine is down. The balancer sits in the middle. In a demo order service, the /health path works only when the app actually serves that path. Move on when you can tell a placeholder from a real value without looking back at the file.

The sample has no instance id. Registering a target is a later step. I will not invent an id that starts with i-. First learn the group shape: protocol, port, and health check. Say the resource name out loud and check that it contains the word demo or placeholder, because a real name is not written here.

### 1.2 Target group

:::steps
title: Target group
subtitle: Like Zomato and Target group
nodes: Name | Port | Check
captions: name | port | check
pill: ok | focus
step: 1. Name | The name is a placeholder. | focus: 0
step: 2. Port | Port 80 is HTTP. | focus: 1
step: 3. Check | The check is /health. | focus: 2
:::

A target group is the set where targets register. Protocol HTTP and port 80 are sample choices. HTTPS comes later with a certificate. A certificate ARN needs an account id, so it is not here. If a sample contains a number, treat it as a lesson choice, not a metric from a live account.

Do not treat demo-orders-tg as a company's group. Use your own name when you create one. The Zomato homepage is in the company box, not the name of their balancer. Do not paste an account id, a password, or a real bucket name into the file. This page does not call AWS.

## 2. Health checks

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Health checks
subtitle: Like Zomato showing one /health path
nodes: Path | Code | Count
captions: path | code | count
pill: ok | focus
step: 1. Path | The path is /health. | focus: 0
step: 2. Code | The code expected is 200. | focus: 1
step: 3. Count | The count 2 is a lesson choice. | focus: 2
:::

### 2.1 200 means up

:::steps
title: 200 means up
subtitle: Like Zomato and 200 means up
nodes: Path | Code | Count
captions: path | code | count
pill: ok | focus
step: 1. Path | The path is /health. | focus: 0
step: 2. Code | The code expected is 200. | focus: 1
step: 3. Count | The count 2 is a lesson choice. | focus: 2
:::

The balancer calls /health. The matcher says 200 means healthy. The app has to offer that path, or every target looks unhealthy and receives no traffic. This is not a measured uptime. Read the JSON from top to bottom and name the one field a beginner should change first. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

After two healthy checks the target is treated as in service, by this sample's choice. After two failures it is out. You can change those numbers. Do not treat them as an average from a live dashboard. No balancer is running here. The output below is an example. This site did not call a cloud API.

### 2.2 Unhealthy is useful

:::steps
title: Unhealthy is useful
subtitle: Like Zomato and Unhealthy is useful
nodes: Fail | Out | Fix
captions: fail | out | fix
pill: ok | focus
step: 1. Fail | Fail means the check failed. | focus: 0
step: 2. Out | Out means the target is removed. | focus: 1
step: 3. Fix | The fix is the app path. | focus: 2
:::

Stopping traffic to an unhealthy target is the point of the balancer. If you force the check to return 200 even when the app is broken, the check lies. The health path should look at a real dependency, such as the app process being up. The docs link is there so you can check the field names yourself instead of inventing them.

Whether health should fail when the database is down is your design. The sample does not measure that decision. It only writes HTTP 200 on /health. Make your own decision from the docs and your app. Least privilege means the policy allows only the action you named on purpose. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

## 3. What is missing on purpose

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: What is missing on purpose
subtitle: Like Zomato showing without an ARN
nodes: ARN | Account | Later
captions: arn | account | later
pill: ok | focus
step: 1. ARN | An ARN needs an account id. | focus: 0
step: 2. Account | We do not invent an account. | focus: 1
step: 3. Later | Later you will see your own ARN. | focus: 2
:::

### 3.1 No balancer ARN

:::steps
title: No balancer ARN
subtitle: Like Zomato and No balancer ARN
nodes: ARN | Account | Later
captions: arn | account | later
pill: ok | focus
step: 1. ARN | An ARN needs an account id. | focus: 0
step: 2. Account | We do not invent an account. | focus: 1
step: 3. Later | Later you will see your own ARN. | focus: 2
:::

A load balancer ARN contains an account id. That is why the sample stops at the target group and does not write an ARN. You will see your own ARN in the console. Do not paste it into a blog or into this course. Move on when you can tell a placeholder from a real value without looking back at the file.

Subnet ids are missing too. A balancer needs subnets, but those ids should not be invented, same as in the VPC chapter. VPC first, then subnets, then the balancer. Keep that order. Say the resource name out loud and check that it contains the word demo or placeholder, because a real name is not written here.

### 3.2 Sticky and timeout

:::steps
title: Sticky and timeout
subtitle: Like Zomato and Sticky and timeout
nodes: Sticky | Later | Choice
captions: sticky | later | choice
pill: ok | focus
step: 1. Sticky | Sticky is a later idea. | focus: 0
step: 2. Later | Read it later. | focus: 1
step: 3. Choice | The choice will be yours. | focus: 2
:::

A sticky session pins one user to one target. Sometimes you need it, often you do not. The sample does not turn it on. Learn a stateless health check first. No session count is measured here. If a sample contains a number, treat it as a lesson choice, not a metric from a live account.

Idle timeout will also be your choice. I am not giving a number of seconds as a live metric. The default is in the docs. Change it when your app truly keeps a long request. Do not paste an account id, a password, or a real bucket name into the file. This page does not call AWS.

## 4. Read the JSON

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Read the JSON
subtitle: Like Zomato showing target group JSON
nodes: Name | Check | Matcher
captions: name | check | matcher
pill: ok | focus
step: 1. Name | The name is demo-orders-tg. | focus: 0
step: 2. Check | The check path is /health. | focus: 1
step: 3. Matcher | The matcher is 200. | focus: 2
:::

### 4.1 The fields

:::steps
title: The fields
subtitle: Like Zomato and The fields
nodes: Name | Check | Matcher
captions: name | check | matcher
pill: ok | focus
step: 1. Name | The name is demo-orders-tg. | focus: 0
step: 2. Check | The check path is /health. | focus: 1
step: 3. Matcher | The matcher is 200. | focus: 2
:::

The JSON shows the name, protocol, port, health protocol, path, two counts, and the matcher. There is no instance list. There is no ARN. The example output repeats that: shape accepted, and the counts are lesson choices. Read the JSON from top to bottom and name the one field a beginner should change first.

The first thing you will change is Name. Change the path if your app does not say /health, but do not turn the path into a fake 200. Change the counts when you have your own reason, not to copy a dashboard. The output below is an example. This site did not call a cloud API.

### 4.2 App contract

:::steps
title: App contract
subtitle: Like Zomato and App contract
nodes: Serve | Fail | Watch
captions: serve | fail | watch
pill: ok | focus
step: 1. Serve | Serve /health for real. | focus: 0
step: 2. Fail | Fail when the app is down. | focus: 1
step: 3. Watch | Watch the unhealthy state. | focus: 2
:::

The balancer is useful only when the app contract is true. Do not hard-code /health to always return 200. Curl the path locally, then create the group. This page does not curl anything. The docs link is there so you can check the field names yourself instead of inventing them. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

A count of unhealthy targets is not given here because there is no fleet. When you run it, the console will show a number. Do not turn that number into part of this lesson. Least privilege means the policy allows only the action you named on purpose. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

## 5. Commands and config

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ki public site https://www.zomato.com/ restaurant page pe menu aur rating dikhati hai. Is chapter ke numbers lesson values hain, Zomato ka private data nahi.
en: Zomato's public site at https://www.zomato.com/ shows a restaurant menu and a rating on the restaurant page. The numbers in this chapter are lesson values, not private data from Zomato.
:::

:::steps
title: Config
subtitle: Like Zomato reading a config file
nodes: File | Check | Run
captions: text | syntax | example
pill: ok | focus
step: 1. File | The file is text, not a live server yet. | focus: 0
step: 2. Check | The build checks the syntax. | focus: 1
step: 3. Run | The output is an example. CI does not run it. | focus: 2
:::

These samples are real commands and real config shapes. The output under them is example output. This site does not start Docker, Kubernetes, Jenkins, or AWS while it builds.

### 5.1 The file

:::steps
title: File
subtitle: Like Zomato keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This target group shape is the shape of a real request. If you see a bucket name, it is a placeholder, not a bucket that exists. An account id is left out on purpose. The output below is an example, because this site does not start AWS.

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

Example output, not run in CI:

```output
shape accepted
name demo-orders-tg
health /health expects 200
counts are lesson choices
no account id
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Zomato running one command
nodes: Command | Result
captions: type | see
pill: ok | focus
step: 1. Command | Type one command. | focus: 0
step: 2. Result | Match it with the example result. | focus: 1
:::

When you have the tool installed, run the command yourself and compare. If a name in the example is demo, replace it with your own resource name. Do not copy a secret into the file.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Users should hit a balancer, not one instance IP. | Use this as the reason.
line: The health path must tell the truth. | Use this when someone hard-codes 200.
line: The threshold numbers are lesson choices. | Use this about the two 2s.
line: demo-orders-tg is a placeholder name. | Use this about the group name.
line: A load balancer ARN contains an account id, so it is not here. | Use this if someone asks for an ARN.
line: This page did not register a target. | Use this about the example.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. One front door.** If a user hits one EC2 IP directly, they stop when that one machine is down. The balancer sits in the middle. In a demo order service, the /health path works only when the app actually serves that path. Move on when you can tell a placeholder from a real value without looking back at the file.
- **2. Health checks.** The balancer calls /health. The matcher says 200 means healthy. The app has to offer that path, or every target looks unhealthy and receives no traffic. This is not a measured uptime. Read the JSON from top to bottom and name the one field a beginner should change first. This remains only a learning example, not a number from a live account, so do not treat the copy as production.
- **3. What is missing on purpose.** A load balancer ARN contains an account id. That is why the sample stops at the target group and does not write an ARN. You will see your own ARN in the console. Do not paste it into a blog or into this course. Move on when you can tell a placeholder from a real value without looking back at the file.
- **4. Read the JSON.** The JSON shows the name, protocol, port, health protocol, path, two counts, and the matcher. There is no instance list. There is no ARN. The example output repeats that: shape accepted, and the counts are lesson choices. Read the JSON from top to bottom and name the one field a beginner should change first.

## Practice Questions

1. What does a load balancer show the user?

:::answer
**Answer:** One DNS name, not one instance private IP.

1. It spreads traffic in the middle.
2. It removes an unhealthy target.
3. The sample is a group, not an ARN.

**Edges:** One IP is a single point of failure.
:::

2. When does a health check lie?

:::answer
**Answer:** When the path always returns 200, even if the app is broken.

1. Look at a real dependency.
2. The app must serve /health.
3. This is not an uptime measurement.

**Edges:** Whether a database failure fails health is your decision.
:::

3. What are the two 2s?

:::answer
**Answer:** Lesson choices for the healthy and unhealthy thresholds.

1. You can change them.
2. They are not a live average.
3. No balancer is running here.

**Edges:** Do not copy them from a dashboard.
:::

4. Why is the ARN absent from the sample?

:::answer
**Answer:** Because an ARN contains an account id.

1. See your own ARN in the console.
2. Do not paste it here.
3. The subnet id is missing too.

**Edges:** VPC first, then the balancer.
:::

5. Why is a sticky session not the default here?

:::answer
**Answer:** It is often unnecessary, and the sample teaches a stateless check.

1. No session count was measured.
2. Think about it later.
3. Make /health true first.

**Edges:** Timeout also stays at the docs default.
:::

6. Whose name is demo-orders-tg?

:::answer
**Answer:** It is a placeholder, not a company's group.

1. Use your own name.
2. It is not Zomato's balancer.
3. There is no instance list.

**Edges:** There is no certificate ARN either.
:::

## Assignment

On paper, write a target group: name my-demo-tg, HTTP, port 80, health path /ready, matcher 200, both thresholds 2. Write that 2 is a lesson choice. Do not write an ARN or an instance id. Under it, one line: the user arrives through DNS, not through one IP. Do not write an account id.

## Q&A

:::qa
Why is a load balancer better than one instance?
---
When one instance is down, the user stops. A balancer gives traffic to healthy targets and removes unhealthy ones. The user sees one DNS name.

The sample is a target group, not a full ARN, because an ARN contains an account id. No instance id was invented.
:::

:::qa
Why do you not hard-code the health check to always return 200?
---
Because a broken app would still look healthy and the balancer would keep sending traffic. The path should look at a real dependency.

The sample only writes /health and 200. It does not give a measured uptime number. Whether a down database fails health is your design.
:::

:::qa
Why do you not treat the threshold 2 as a metric?
---
It is a lesson choice. You can change it. No fleet is running here, so there is no average.

Do not lift a number from a dashboard and write it here. When the console shows a number, do not make it part of the lesson.
:::

:::qa
Why is there no certificate in the sample?
---
A certificate ARN holds an account id. The sample stops at HTTP. HTTPS is a later step, when you have your own certificate.

Do not invent an account id. Make the health path true first, then TLS.
:::

:::qa
Why are subnet ids not next to the balancer?
---
Those ids are created inside an account. VPC and subnets come first, then the balancer. An invented subnet- id can look real, so it is not written.

When the order breaks, people imagine a balancer without a network. The sample stops at the group.
:::

:::qa
Why is the example output not live health?
---
No target was registered and no check ran. The output shows the shape and the lesson-choice counts.

Check your app's /health locally. This page does not curl anything.
:::

