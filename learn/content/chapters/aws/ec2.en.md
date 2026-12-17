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

Leave an instance running and the bill continues, even when you are not using it. Copy an AMI id from this page and the wrong image can boot. Where you'll see this in a real job, you choose an image, a size, and a name tag, and you do not write an account id in the file. An interviewer asks about an AMI, an instance type, and stop versus terminate. This chapter teaches that virtual machine. This page does not call AWS.

## Definition

EC2 is a virtual machine you start in the cloud. You do not buy the hardware. You choose an image, you choose a size, and the instance starts. An AMI, an Amazon Machine Image, is a disk template that can hold an operating system.

A small example sets `ImageId` to `ami-placeholder`. That is not a real AMI id. `InstanceType` `t3.micro` is a lesson choice, not a measured load. `MinCount` and `MaxCount` are both 1. The name tag is `demo-web`. The account id, a security group id, and a private key are not in this JSON.

## How it works

### Image, type, and count

`ImageId` says which disk the instance boots from. An AMI id changes when the region changes, so take the id from the catalog, and do not run a copy from this page. Real ids start with `ami-`. `ami-placeholder` is not one of them. It is written this way so nobody starts the wrong image from this page. `t3.micro` is a real type name, but that does not mean you take it in production. A small type is enough for a small test. No load was measured here.

`MinCount` and `MaxCount` are 1 because the lesson talks about one demo machine. This is not a fleet count. Raising the count is not the goal of this chapter. One instance is a single point of failure. A load balancer and autoscaling come later for users. Do not treat one machine as the whole world for now. Check field names on [EC2 concepts](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html).

### A name tag is not security

`TagSpecifications` puts the name `demo-web` on the instance so you can find it in the console. `demo-web` is not a machine name from a company. When you create your own instance, change the name, but learn the JSON shape first. Tags are labels. A wrong security group or a public IP is a separate thought. This sample has no security group id on purpose, because that id is created inside an account and The sample does not include one.

A region, a place name, is not an account id. This JSON has no region field either, because many calls take the region from the URL. The catalog belongs to the region where you are working. Do not tie the sample to one region as you read it. A 12-digit account id is not written here. If a sample ever shows such a number, that is a mistake outside this lesson.

### A key does not go in the file

An SSH key pair is for login, but the private key is not in this JSON. Once the private key is downloaded, it stays with you. Do not commit it to git. The sample has no `KeyName` field, so a fake key name does not look official. Do not make a password the daily way to log in to EC2. The key is not written in the file either. If you write a user data script later, do not put a secret in it. User data can show up in a log.

JSON is strict: double quotes, and no trailing comma. The first field you will change is `ImageId`, and it will come from the catalog. Then `InstanceType`. The tag `Value` will change too. Leave `MinCount` at 1 while you are learning one machine. The example output only says the shape is valid. It has no instance id, because the sample has no id that starts with `i-`. When you run the CLI, an id will appear. Do not paste it back onto this page.

### Stop and terminate are different

While an instance is running it costs money, even when you are not using it. This course does not save your bill, because no instance starts from here. When you try it yourself, stop or terminate after practice. Forgetting is the common bill. Stop turns the machine off and the disk often remains. Terminate removes the instance. The sample JSON does neither. It is only the shape of a start request. Turning it off is a different API call.

| | Stop | Terminate |
| --- | --- | --- |
| What it is | Instance off, disk often remains | The instance is removed |
| Syntax | A separate stop API, not in this JSON | A separate terminate API, not in this JSON |
| When to use | After practice, when you still need the disk | When the demo machine should end |
| Speed or memory | Compute stops, storage can remain | Compute and the instance both go |
| Common pitfall | Treating off as a reason to ignore the bill | Data on the disk goes without a second thought |

After practice, choose stop when you still need the disk, and terminate when the demo machine should end, because a running instance keeps costing money.

### What the file leaves out

The account id, a password, a real bucket name, and a security group id are absent on purpose. The placeholders `ami-placeholder` and `demo-web` are names for learning. Do not treat them as production. Read the JSON from the top: image, type, counts, then the tag. The example output says `shape accepted`. It is not the response of a live create. It is only an example for learning.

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

Guess whether the output contains an instance id. The text below is example output, not a live server.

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
EC2 is a virtual machine. I choose a disk with an AMI, I choose CPU and memory with an instance type, and I start one instance. In the sample, ImageId is ami-placeholder, which is not a real id, and the type t3.micro is a lesson choice. The account id, a security group id, and a private key are not in this file. A running instance costs money, so after practice you stop or terminate it.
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
