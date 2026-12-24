---
title: "EC2"
slug: ec2
section: aws
description: "EC2 is a virtual machine. ami-placeholder is not a real AMI id, and the file has no account id."
tags: ["ec2", "aws", "ami"]
code: none
template: concept
---

## Why it matters

Leaving an EC2 instance running continues to generate charges even when it sits completely idle, and copying a stale AMI ID from a tutorial can boot the wrong operating system image. In a real workflow, you pick a region-specific AMI, an instance type, and a descriptive name tag while keeping account IDs and secrets out of your config files. Interviewers ask about AMIs, instance types, and the difference between stopping and terminating an instance to check your operational fundamentals.

## Definition

**Amazon EC2 (Elastic Compute Cloud)** provides resizable virtual machines (instances) in the AWS cloud so you can run workloads without buying physical hardware. You choose an operating system image, select a compute and memory size, and launch the instance. An **AMI (Amazon Machine Image)** is the prepackaged disk template containing the OS and initial software used to boot that machine.

In the sample request below, `ImageId` is set to `ami-placeholder` as a non-functional stand-in, `InstanceType` is `t3.micro` for lightweight testing, `MinCount` and `MaxCount` are both `1`, and the `Name` tag is `demo-web`. Account-specific values such as a security group ID, key pair, and AWS account ID are intentionally omitted.

## How it works

### Image, type, and count

`ImageId` tells EC2 which disk image to boot from. Because AMI IDs vary by AWS region, you should always look up a valid `ami-...` ID from the current region's catalog rather than copying a placeholder from an example. `t3.micro` is a real instance type suitable for small experiments, though production sizing should be driven by actual CPU and memory measurements.

`MinCount` and `MaxCount` are both `1` because this example focuses on launching a single demo machine. A single EC2 instance is still a single point of failure, so production workloads typically place multiple instances behind a load balancer and an Auto Scaling group. You can check the full parameter list in the [EC2 concepts guide](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html).

### Name tags are labels, not security

`TagSpecifications` attaches `Name: demo-web` so you can easily identify the instance in the AWS Console. Tags are purely organizational metadata—they do not control network access, which is handled separately by security groups and subnets. Region values and 12-digit account IDs are also kept out of the sample JSON so the template stays portable and account-agnostic.

### Keys and secrets stay out of the config

An SSH key pair lets you log in to an instance, but you should never embed a private key in a launch config or commit it to Git. This sample omits `KeyName` to avoid fake key references, and if you add a user data startup script later, keep secrets out of it as well since user data can appear in instance logs.

When adapting this JSON for your own account, keep valid JSON syntax (double quotes, no trailing commas) and update `ImageId` from the catalog, `InstanceType` for your workload, and the `Name` tag value while leaving `MinCount` at `1` during initial testing.

### Stop and terminate are different

A running instance costs money whether or not it serves traffic, so remember to stop or terminate practice instances as soon as you finish. **Stopping** an instance shuts down the compute layer while keeping the attached EBS root volume (which still incurs storage charges), whereas **terminating** permanently deletes the instance and, by default, its root volume. Both actions are separate API calls from launching an instance.

| | Stop | Terminate |
| --- | --- | --- |
| What it is | Instance off, disk often remains | The instance is removed |
| Syntax | A separate stop API, not in this JSON | A separate terminate API, not in this JSON |
| When to use | After practice, when you still need the disk | When the demo machine should end |
| Speed or memory | Compute stops, storage can remain | Compute and the instance both go |
| Common pitfall | Treating off as a reason to ignore the bill | Data on the disk goes without a second thought |

After practice, choose stop when you still need the disk, and terminate when the demo machine should end, because a running instance keeps costing money.

### What the file leaves out

Account IDs, passwords, real bucket names, and security group IDs are omitted so the template stays safe and reusable. Read the JSON from top to bottom—image, type, counts, and tag—and remember that the `shape accepted` output below only illustrates a valid request structure rather than a live AWS response.

## Example

The request below is the shape of run-instances. There is no bucket here. The account id is absent. Match field names to the docs, and do not invent them from memory.

```json run-instances.json
{
  "ImageId": "ami-placeholder",
  "InstanceType": "t3.micro",
  "MinCount": 1,
  "MaxCount": 1,
  "TagSpecifications": [
    {
      "ResourceType": "instance",
      "Tags": [
        {"Key": "Name", "Value": "demo-web"}
      ]
    }
  ]
}
```

Guess whether the output contains an instance id.

```output
shape accepted
ImageId ami-placeholder
InstanceType t3.micro
no account id in file
```

The output shows the shape. `ami-placeholder` is not a real id. `t3.micro` is a lesson choice. The file has no account id. This site did not call AWS.

Try it yourself. What is the difference for the disk between stop and terminate?

:::answer
Stop turns the instance off and the disk often remains. Terminate removes the instance. Neither action is in this start JSON. A running instance costs money, so choose one action after practice. The sample did not start an instance.
:::

## Common mistakes

- Running `ami-placeholder` as if it were a real AMI id. Take the id for your region from the catalog.
- Inventing an account id or a security group id. Those are created inside an account.
- Committing a private key to git. After download, the key stays with you.
- Forgetting a running instance. The bill continues even when you are not using it.
- Treating stop and terminate as the same action. Terminate removes the instance.

## Summary

- **Instance.** EC2 is a virtual machine. You choose the image and the size.
- **AMI.** It is a disk template. `ami-placeholder` is not a real id.
- **Size.** `t3.micro` is a lesson choice, not a measured load. The count is 1.
- **Tag.** `demo-web` is only a name. A security group id is not in this file.
- **Bill.** Running costs money. Stop keeps the disk. Terminate removes the instance.

In the next chapter, S3, you will read a bucket, an object, and an HTTPS deny.

## Practice

1. Why is `ami-placeholder` not a catalog id?

:::answer
A real AMI id starts with `ami-` and lives in the catalog for a region. `ami-placeholder` is fake on purpose, so nobody copies this page and starts the wrong image. When the region changes, the id changes too. Take your id from the catalog, and do not write it back into this lesson.
:::

2. After practice, when do you choose stop, and when terminate?

:::answer
Choose stop when the machine should be off and the disk should usually remain. Choose terminate when the demo instance should be removed. Neither field is in the start JSON. The running state costs money even when you do not log in. The sample did not start an instance, so no bill comes from this page.
:::

## Interview Q&A

:::qa
How would you explain an EC2 instance in one answer?
---
EC2 is a virtual machine. You choose a disk with an AMI, choose CPU and memory with an instance type, and start one instance. In the sample, ImageId is ami-placeholder, which is not a real id, and the type t3.micro is a lesson choice. The account id, a security group id, and a private key are not in this file. A running instance costs money, so after practice you stop or terminate it.
:::

:::qa
Why are an AMI and an instance type different?
---
An AMI is a disk template, and it can hold an operating system. An instance type is the size, such as t3.micro. They are two choices. An AMI id changes with the region, so do not treat ami-placeholder as a catalog id. The type name can be real, but a production size should come from your own load. No load was measured here.
:::

:::qa
Why is the private key absent from the JSON?
---
An SSH key is for login, but after download the private key stays with you. Committing it to git is a leak. The sample has no KeyName field, so a fake name does not look official. Do not make a password the daily login. Do not put a secret in user data either, because user data can show up in a log.
:::

:::qa
What is the difference between stop and terminate?
---
Stop turns the instance off and the disk often remains. Terminate removes the instance. The JSON in this chapter is only the shape of a start request. Turning the instance off is a different API call. The running state costs money even when you are not using it. After practice, choose one action. This page did not start an instance, so the example output has no instance id.
:::
