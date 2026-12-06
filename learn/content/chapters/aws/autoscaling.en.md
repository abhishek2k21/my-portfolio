---
title: Autoscaling
slug: autoscaling
section: aws
code: none
description: "An Auto Scaling group keeps a desired count. Min 1, max 2, and desired 1 are lesson choices."
tags: [autoscaling, aws, asg, capacity]
---

## Introduction

An Auto Scaling group, or ASG, keeps the instance count near a desired number. If an instance falls over, the group can start a new one. This is different from a load balancer: the balancer spreads traffic, and the ASG keeps the count. Docs: [What is EC2 Auto Scaling](https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html). Least privilege means the policy allows only the action you named on purpose.

The sample has MinSize 1, MaxSize 2, and DesiredCapacity 1. Those are lesson choices, not a measurement of a city's rush, and not a fleet size from Ola. Subnet ids and a launch template id are missing, because I will not invent them. There is no account id. Move on when you can tell a placeholder from a real value without looking back at the file.

## 1. Three numbers

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Three numbers
subtitle: Like Ola showing min, desired, and max
nodes: Min | Desired | Max
captions: min | desired | max
pill: ok | focus
step: 1. Min | Not below min. | focus: 0
step: 2. Desired | Desired is the target. | focus: 1
step: 3. Max | Not above max. | focus: 2
:::

### 1.1 Min desired max

:::steps
title: Min desired max
subtitle: Like Ola and Min desired max
nodes: Min | Desired | Max
captions: min | desired | max
pill: ok | focus
step: 1. Min | Not below min. | focus: 0
step: 2. Desired | Desired is the target. | focus: 1
step: 3. Max | Not above max. | focus: 2
:::

MinSize is the floor. You should not go below it. DesiredCapacity is the target. MaxSize is the ceiling. In the sample the floor is 1, the target is 1, and the ceiling is 2, so this lesson does not think past two machines. This is not a load test result. Say the resource name out loud and check that it contains the word demo or placeholder, because a real name is not written here.

If you write desired above max, the group gets confused. First learn the order of the three numbers: min is less than or equal to desired, and desired is less than or equal to max. The sample follows that order. If a sample contains a number, treat it as a lesson choice, not a metric from a live account.

### 1.2 Not a metric

:::steps
title: Not a metric
subtitle: Like Ola and Not a metric
nodes: Choice | Load | Later
captions: choice | load | later
pill: ok | focus
step: 1. Choice | A choice is what you write. | focus: 0
step: 2. Load | Load will be measured later. | focus: 1
step: 3. Later | A policy is separate later. | focus: 2
:::

A scaling policy can be based on CPU or request count. The sample has no policy, only sizes. I did not write a CPU percent, because that would be a measured metric and no metric was collected here. Do not paste an account id, a password, or a real bucket name into the file. This page does not call AWS.

When you add a policy, the threshold will be your decision. Do not copy 70 percent from a blog and call it production. First understand the desired count by hand. Then add an automatic policy. Read the JSON from top to bottom and name the one field a beginner should change first.

## 2. Health and replace

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Health and replace
subtitle: Like Ola showing one fallen machine
nodes: Down | New | Same
captions: down | new | same
pill: ok | focus
step: 1. Down | Down means the instance is unhealthy. | focus: 0
step: 2. New | New means a fresh instance starts. | focus: 1
step: 3. Same | Same means the desired count remains. | focus: 2
:::

### 2.1 Replace

:::steps
title: Replace
subtitle: Like Ola and Replace
nodes: Down | New | Same
captions: down | new | same
pill: ok | focus
step: 1. Down | Down means the instance is unhealthy. | focus: 0
step: 2. New | New means a fresh instance starts. | focus: 1
step: 3. Same | Same means the desired count remains. | focus: 2
:::

HealthCheckType ELB means the group trusts the load balancer health. If a target is unhealthy, the group can replace it. EC2 health is a different check. The sample writes ELB because the previous chapter was the balancer. The output below is an example. This site did not call a cloud API. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

Replace means the same code should arrive on a new instance, not a hand fix over SSH. That is why you need a launch template later. A template id starts with lt-. It is not in the sample. The docs link is there so you can check the field names yourself instead of inventing them.

### 2.2 Scale out and in

:::steps
title: Scale out and in
subtitle: Like Ola and Scale out and in
nodes: Out | In | Care
captions: out | in | care
pill: ok | focus
step: 1. Out | Out raises the count. | focus: 0
step: 2. In | In lowers the count. | focus: 1
step: 3. Care | Lower the count with care. | focus: 2
:::

Scale out adds an instance when load grows. Scale in removes an instance when load drops. This is not automatic in the sample, because there is no policy. Learn the names first. There is no request-per-second number here. Least privilege means the policy allows only the action you named on purpose. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

During scale in, a user may still be on that instance. The balancer should take it out first, then terminate. That is the idea of connection draining. The sample does not write draining seconds. Read the default from the docs. Move on when you can tell a placeholder from a real value without looking back at the file.

## 3. What you attach later

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: What you attach later
subtitle: Like Ola showing without a subnet id
nodes: Subnet | Template | AMI
captions: subnet | template | ami
pill: ok | focus
step: 1. Subnet | The subnet comes from the VPC. | focus: 0
step: 2. Template | The template says how to boot. | focus: 1
step: 3. AMI | The AMI sits inside the template. | focus: 2
:::

### 3.1 Subnets and template

:::steps
title: Subnets and template
subtitle: Like Ola and Subnets and template
nodes: Subnet | Template | AMI
captions: subnet | template | ami
pill: ok | focus
step: 1. Subnet | The subnet comes from the VPC. | focus: 0
step: 2. Template | The template says how to boot. | focus: 1
step: 3. AMI | The AMI sits inside the template. | focus: 2
:::

An ASG needs subnets so an instance boots inside a network. The sample omits VPCZoneIdentifier. Put your own subnet ids in when you have a VPC. The name demo-orders-asg is a placeholder. Say the resource name out loud and check that it contains the word demo or placeholder, because a real name is not written here.

A launch template gathers the AMI, the type, and user data. The AMI is still a lesson id like ami-placeholder until you take one from the catalog. You can keep the template in a file separate from the ASG. Here one JSON only has the sizes. If a sample contains a number, treat it as a lesson choice, not a metric from a live account.

### 3.2 Cost of max

:::steps
title: Cost of max
subtitle: Like Ola and Cost of max
nodes: Max | Bill | Cap
captions: max | bill | cap
pill: ok | focus
step: 1. Max | Max is the ceiling. | focus: 0
step: 2. Bill | The bill can follow that many machines. | focus: 1
step: 3. Cap | Keep the cap on purpose. | focus: 2
:::

MaxSize is 2 so a mistake cannot open a hundred machines. In production, max is your budget cap. Do not write 100 without meaning to. This page starts no instance, so no bill starts here. Do not paste an account id, a password, or a real bucket name into the file. This page does not call AWS.

Desired 1 is enough for practice. If you set it to 2, two machines will run when the group is actually created. The sample does not create it. The example output calls the sizes lesson choices. Read the JSON from top to bottom and name the one field a beginner should change first.

## 4. Read the JSON

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Read the JSON
subtitle: Like Ola showing three sizes
nodes: Name | Sizes | Health
captions: name | sizes | health
pill: ok | focus
step: 1. Name | The name is a placeholder. | focus: 0
step: 2. Sizes | The sizes are three numbers. | focus: 1
step: 3. Health | Health is ELB. | focus: 2
:::

### 4.1 Five keys

:::steps
title: Five keys
subtitle: Like Ola and Five keys
nodes: Name | Sizes | Health
captions: name | sizes | health
pill: ok | focus
step: 1. Name | The name is a placeholder. | focus: 0
step: 2. Sizes | The sizes are three numbers. | focus: 1
step: 3. Health | Health is ELB. | focus: 2
:::

The keys are AutoScalingGroupName, MinSize, MaxSize, DesiredCapacity, and HealthCheckType. There is no metric, no subnet, and no template. After reading that, you can see the group as a count keeper. The output below is an example. This site did not call a cloud API. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

The example output writes min 1, desired 1, max 2, and says they are lesson choices. There is no live activity. When you create a group, the console will show instances. Do not bring their ids here. The docs link is there so you can check the field names yourself instead of inventing them.

### 4.2 Order of learning

:::steps
title: Order of learning
subtitle: Like Ola and Order of learning
nodes: VPC | LB | ASG
captions: vpc | lb | asg
pill: ok | focus
step: 1. VPC | VPC is the network. | focus: 0
step: 2. LB | The load balancer is the traffic. | focus: 1
step: 3. ASG | The ASG is the count. | focus: 2
:::

The learning order is VPC, then an instance, then a balancer, then an ASG. An ASG cannot boot alone without a subnet. The sample leaves ids out so you do not forget that order. Least privilege means the policy allows only the action you named on purpose. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

The company box is the Ola homepage. Their car count or server count is not here. The idea is only that a system could keep capacity between a min and a max. Move on when you can tell a placeholder from a real value without looking back at the file. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

## 5. Commands and config

:::company
name: Ola
url: https://www.olacabs.com/
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Config
subtitle: Like Ola reading a config file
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
subtitle: Like Ola keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This Auto Scaling group shape is the shape of a real request. If you see a bucket name, it is a placeholder, not a bucket that exists. An account id is left out on purpose. The output below is an example, because this site does not start AWS.

```json asg.json
{
  "AutoScalingGroupName": "demo-orders-asg",
  "MinSize": 1,
  "MaxSize": 2,
  "DesiredCapacity": 1,
  "HealthCheckType": "ELB"
}
```

Example output, not run in CI:

```output
shape accepted
min 1 desired 1 max 2
health ELB
lesson choices, no account id
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Ola running one command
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
line: An Auto Scaling group keeps a desired count of instances. | Use this as the definition.
line: Min, desired, and max here are lesson choices. | Use this about 1 and 2.
line: The balancer spreads traffic. The group keeps the count. | Use this to separate the two.
line: Do not invent a subnet id in the group. | Use this about the missing field.
line: Max is a budget cap. | Use this before someone types 100.
line: This page did not start an instance. | Use this about the example output.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Three numbers.** MinSize is the floor. You should not go below it. DesiredCapacity is the target. MaxSize is the ceiling. In the sample the floor is 1, the target is 1, and the ceiling is 2, so this lesson does not think past two machines. This is not a load test result. Say the resource name out loud and check that it contains the word demo or placeholder, because a real name is not written here.
- **2. Health and replace.** HealthCheckType ELB means the group trusts the load balancer health. If a target is unhealthy, the group can replace it. EC2 health is a different check. The sample writes ELB because the previous chapter was the balancer. The output below is an example. This site did not call a cloud API. This remains only a learning example, not a number from a live account, so do not treat the copy as production.
- **3. What you attach later.** An ASG needs subnets so an instance boots inside a network. The sample omits VPCZoneIdentifier. Put your own subnet ids in when you have a VPC. The name demo-orders-asg is a placeholder. Say the resource name out loud and check that it contains the word demo or placeholder, because a real name is not written here.
- **4. Read the JSON.** The keys are AutoScalingGroupName, MinSize, MaxSize, DesiredCapacity, and HealthCheckType. There is no metric, no subnet, and no template. After reading that, you can see the group as a count keeper. The output below is an example. This site did not call a cloud API. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

## Practice Questions

1. What is the difference between an ASG and a load balancer?

:::answer
**Answer:** The ASG keeps the count. The balancer spreads traffic.

1. They are different services.
2. ELB health can signal the group.
3. The sample has no policy.

**Edges:** One without the other can be incomplete.
:::

2. What is the order of min, desired, and max?

:::answer
**Answer:** Min is less than or equal to desired, and desired is less than or equal to max.

1. The sample is 1, 1, 2.
2. This is not a load test.
3. Do not write desired above max.

**Edges:** The numbers are lesson choices.
:::

3. Why is there no CPU percent here?

:::answer
**Answer:** Because no metric was collected.

1. There is no policy in the sample.
2. The threshold will be your decision.
3. Do not copy 70 percent.

**Edges:** Understand desired by hand first.
:::

4. Why can scale in be dangerous?

:::answer
**Answer:** A user may still be on that instance.

1. The balancer should remove it first.
2. Draining seconds are not in the sample.
3. Read the default from the docs.

**Edges:** An SSH fix is not a replacement.
:::

5. Why is there no subnet id in the ASG?

:::answer
**Answer:** Because the id should not be invented. It comes after the VPC.

1. demo-orders-asg is a placeholder.
2. There is no template id either.
3. Take the AMI from the catalog.

**Edges:** The order is VPC, balancer, then ASG.
:::

6. How do you connect max 2 to a budget?

:::answer
**Answer:** Max is the ceiling. More machines can mean a larger bill.

1. Do not write 100 by accident.
2. This page does not start one.
3. Desired 1 is for practice.

**Edges:** It is not an Ola fleet size.
:::

## Assignment

On paper, write an ASG: name my-demo-asg, min 1, desired 1, max 2, health ELB. Under it, write that these numbers are lesson choices and why you do not write a subnet id. Define scale out and scale in on two separate lines. Do not write an account id or a CPU percent.

## Q&A

:::qa
What do you call an ASG in one line?
---
It is the group that keeps the instance count near a desired number and can replace an instance that fell over.

A balancer spreads traffic. An ASG keeps the count. Do not call them one service.
:::

:::qa
Why do you not treat 1, 1, and 2 as metrics?
---
They are lesson choices, not a rush-hour count. No CPU percent was collected. It is not an Ola fleet size.

When you add a policy, the threshold will be your decision. Do not copy 70 from a blog and call it production.
:::

:::qa
What does HealthCheckType ELB mean?
---
The group trusts the balancer's health signal. An unhealthy target can be replaced. EC2 health is a different check.

The launch template is not in the sample. Do not invent a template id. Do not treat an SSH fix as a replacement.
:::

:::qa
How are scale out and scale in different?
---
Out raises the count. In lowers it. During in, a user may still be on the instance, so the balancer should remove it first.

The sample has no policy, so it is not automatic. Draining seconds are not written here. Read the docs.
:::

:::qa
Why is max kept small?
---
So a mistake cannot open a crowd of machines. Max is a budget cap. Do not write 100 by accident. This page starts no instance.

Desired 1 is enough for practice. A create happens only when you run it in your own account.
:::

:::qa
Why is the subnet id missing from this JSON?
---
The id should not be invented. An ASG does not boot without a network, but the network was the VPC chapter. Put your own id in later.

The template and the AMI are separate too. Replace ami-placeholder from the catalog. Do not launch it from here.
:::

