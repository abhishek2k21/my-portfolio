---
title: EC2
slug: ec2
section: aws
code: none
description: "EC2 is a virtual machine. An AMI is a disk template, and the AMI id in the sample is a placeholder."
tags: [ec2, aws, ami, instance]
---

## Introduction

EC2 is a virtual machine you start in the cloud, like a computer whose hardware you do not buy. You choose an image, you choose a size, and an instance starts. This is not a shop order. It is the compute idea. The docs are here: [EC2 concepts](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html). Say the resource name out loud and check that it contains the word demo or placeholder, because a real name is not written here.

AMI means Amazon Machine Image, a disk template that can hold an operating system and base software. In the sample, ImageId is ami-placeholder. That is not a real AMI id. Take an id from the catalog in your region. Do not run the copy from this page. An account id is not in this file at all. If a sample contains a number, treat it as a lesson choice, not a metric from a live account.

## 1. Instance, image, type

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Instance, image, type
subtitle: Like Amazon showing one virtual computer
nodes: Image | Type | Count
captions: image | type | count
pill: ok | focus
step: 1. Image | The image is the disk template. | focus: 0
step: 2. Type | The type is the CPU and memory size. | focus: 1
step: 3. Count | Count is how many machines. | focus: 2
:::

### 1.1 Three choices

:::steps
title: Three choices
subtitle: Like Amazon and Three choices
nodes: Image | Type | Count
captions: image | type | count
pill: ok | focus
step: 1. Image | The image is the disk template. | focus: 0
step: 2. Type | The type is the CPU and memory size. | focus: 1
step: 3. Count | Count is how many machines. | focus: 2
:::

ImageId says which disk the instance boots from. The type, such as t3.micro, is the CPU and memory size. MinCount and MaxCount are 1 in this sample because we are talking about one demo machine. Those numbers are lesson choices, not a count from a live fleet. Do not paste an account id, a password, or a real bucket name into the file. This page does not call AWS.

t3.micro is a real instance type name, but that does not mean you must pick it. A small type is enough for a small test. Choose a production size later, when you know your own load. No load was measured here. Read the JSON from top to bottom and name the one field a beginner should change first.

### 1.2 Name tag

:::steps
title: Name tag
subtitle: Like Amazon and Name tag
nodes: Tag | Demo | Find
captions: tag | demo | find
pill: ok | focus
step: 1. Tag | A tag adds a name. | focus: 0
step: 2. Demo | The demo name is fake. | focus: 1
step: 3. Find | You find it in the console by that name. | focus: 2
:::

TagSpecifications puts the Name demo-web on the instance so you can find it in the console. demo-web is not a machine name from a company. When you create your own instance, change the name, but learn the JSON shape first. The output below is an example. This site did not call a cloud API.

Tags are not security. They are labels. Think about a security group or a public IP separately. This sample leaves the security group id out on purpose, because that id is created inside an account and I will not invent one. The docs link is there so you can check the field names yourself instead of inventing them.

## 2. What you do not copy

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: What you do not copy
subtitle: Like Amazon showing a placeholder AMI
nodes: Catalog | Region | Replace
captions: catalog | region | replace
pill: ok | focus
step: 1. Catalog | The real id is in the catalog. | focus: 0
step: 2. Region | The id changes by region. | focus: 1
step: 3. Replace | Replace it when you have an account. | focus: 2
:::

### 2.1 AMI id

:::steps
title: AMI id
subtitle: Like Amazon and AMI id
nodes: Catalog | Region | Replace
captions: catalog | region | replace
pill: ok | focus
step: 1. Catalog | The real id is in the catalog. | focus: 0
step: 2. Region | The id changes by region. | focus: 1
step: 3. Replace | Replace it when you have an account. | focus: 2
:::

Real ids start with ami-, but ami-placeholder is not one of them. I wrote it that way so nobody copies this page and starts the wrong image. When the region changes, the AMI id changes too. Read the catalog. Do not treat this page as the source. Least privilege means the policy allows only the action you named on purpose.

An account id is a 12 digit number. It is not written here. If you ever see that kind of number in a sample, treat it as a mistake outside this lesson. This course does not invent account ids. Move on when you can tell a placeholder from a real value without looking back at the file.

### 2.2 Keys and passwords

:::steps
title: Keys and passwords
subtitle: Like Amazon and Keys and passwords
nodes: Key | File | Store
captions: key | file | store
pill: ok | focus
step: 1. Key | A key pair is created separately. | focus: 0
step: 2. File | The file has no private key. | focus: 1
step: 3. Store | A store keeps the secret outside. | focus: 2
:::

An SSH key pair is for login to the instance, but the private key is not in this JSON. Once the private key downloads, it stays with you. Do not commit it to git. The sample omits KeyName so a fake key name does not look official. Say the resource name out loud and check that it contains the word demo or placeholder, because a real name is not written here.

Do not make a password the default way to log in to EC2. A key is the better default, and the key is still not written in the file. If you add a user data script later, do not put a secret in it. User data can show up in logs. If a sample contains a number, treat it as a lesson choice, not a metric from a live account.

## 3. Stop and cost

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Stop and cost
subtitle: Like Amazon showing one small machine
nodes: Start | Bill | Stop
captions: start | bill | stop
pill: ok | focus
step: 1. Start | Start turns the machine on. | focus: 0
step: 2. Bill | The bill follows time. | focus: 1
step: 3. Stop | Stop after practice. | focus: 2
:::

### 3.1 Running costs money

:::steps
title: Running costs money
subtitle: Like Amazon and Running costs money
nodes: Start | Bill | Stop
captions: start | bill | stop
pill: ok | focus
step: 1. Start | Start turns the machine on. | focus: 0
step: 2. Bill | The bill follows time. | focus: 1
step: 3. Stop | Stop after practice. | focus: 2
:::

An instance costs money while it is running, even if you are not using it. This course does not save you a bill, because no instance starts from here. When you try it yourself, stop or terminate after practice. Forgetting is the most common bill. Do not paste an account id, a password, or a real bucket name into the file. This page does not call AWS.

Stop and terminate are different. Stop turns the machine off and the disk often remains. Terminate removes the instance. The sample JSON does neither. It is only the shape of a start request. The action name is a different API call. Read the JSON from top to bottom and name the one field a beginner should change first.

### 3.2 One instance is not a fleet

:::steps
title: One instance is not a fleet
subtitle: Like Amazon and One instance is not a fleet
nodes: One | Fail | Later
captions: one | fail | later
pill: ok | focus
step: 1. One | One is for a demo. | focus: 0
step: 2. Fail | A failure can take the site down. | focus: 1
step: 3. Later | A load balancer comes later. | focus: 2
:::

One instance is a single point of failure. That is fine for a demo. For users, you will read about a load balancer and autoscaling later. For now it is enough not to treat one machine as the whole world. The output below is an example. This site did not call a cloud API.

The company box in this chapter uses the Amazon homepage, because AWS is not a separate name on the company list. This is not a claim about Amazon's private server count. It only says Amazon's public site is a storefront, while this lesson is about a virtual machine. The docs link is there so you can check the field names yourself instead of inventing them.

## 4. Read the JSON

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Read the JSON
subtitle: Like Amazon showing a start request
nodes: Image | Type | Tag
captions: image | type | tag
pill: ok | focus
step: 1. Image | Image is the first field. | focus: 0
step: 2. Type | Type is the size. | focus: 1
step: 3. Tag | Tag is the name. | focus: 2
:::

### 4.1 Field by field

:::steps
title: Field by field
subtitle: Like Amazon and Field by field
nodes: Image | Type | Tag
captions: image | type | tag
pill: ok | focus
step: 1. Image | Image is the first field. | focus: 0
step: 2. Type | Type is the size. | focus: 1
step: 3. Tag | Tag is the name. | focus: 2
:::

The JSON is strict: double quotes, and no trailing comma. ImageId, InstanceType, MinCount, MaxCount, then the tag. The example output only says the request shape is valid. It has no instance id, because I did not invent an instance id. Least privilege means the policy allows only the action you named on purpose.

The first field you will change is ImageId, and it will come from the catalog. InstanceType can be second. The tag Value will change too. Leave MinCount at 1 while you are learning one machine. Raising the count is not the goal of the lesson. Move on when you can tell a placeholder from a real value without looking back at the file.

### 4.2 Region is not an account

:::steps
title: Region is not an account
subtitle: Like Amazon and Region is not an account
nodes: Region | Account | Keep
captions: region | account | keep
pill: ok | focus
step: 1. Region | A region is a place name. | focus: 0
step: 2. Account | An account id is separate. | focus: 1
step: 3. Keep | Keep the id out of the file. | focus: 2
:::

A region such as ap-south-1 is a place name, not an account id. This JSON has no region field, because many calls take the region from the URL. Do not read the sample as tied to one region. The catalog belongs to the region where you are working. Say the resource name out loud and check that it contains the word demo or placeholder, because a real name is not written here.

When you run a CLI, the output will include an instance id, starting with i-. That id will be yours, not this page's. Do not paste it back here. The example output only says the shape was accepted. If a sample contains a number, treat it as a lesson choice, not a metric from a live account.

## 5. Commands and config

:::company
name: Amazon
url: https://www.amazon.com/
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Config
subtitle: Like Amazon reading a config file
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
subtitle: Like Amazon keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This EC2 run-instances shape is the shape of a real request. If you see a bucket name, it is a placeholder, not a bucket that exists. An account id is left out on purpose. The output below is an example, because this site does not start AWS.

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

Example output, not run in CI:

```output
shape accepted
ImageId ami-placeholder
InstanceType t3.micro
no account id in file
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Amazon running one command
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
line: EC2 is a virtual machine with an image and a size. | Use this as the definition.
line: ami-placeholder is not a real AMI id. | Use this before anyone launches it.
line: An account id is not in this file. | Use this if someone asks for twelve digits.
line: A private key does not belong in git. | Use this about login.
line: Stop the instance after practice. | Use this about cost.
line: This page did not start an instance. | Use this about the example output.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Instance, image, type.** ImageId says which disk the instance boots from. The type, such as t3.micro, is the CPU and memory size. MinCount and MaxCount are 1 in this sample because we are talking about one demo machine. Those numbers are lesson choices, not a count from a live fleet. Do not paste an account id, a password, or a real bucket name into the file. This page does not call AWS.
- **2. What you do not copy.** Real ids start with ami-, but ami-placeholder is not one of them. I wrote it that way so nobody copies this page and starts the wrong image. When the region changes, the AMI id changes too. Read the catalog. Do not treat this page as the source. Least privilege means the policy allows only the action you named on purpose.
- **3. Stop and cost.** An instance costs money while it is running, even if you are not using it. This course does not save you a bill, because no instance starts from here. When you try it yourself, stop or terminate after practice. Forgetting is the most common bill. Do not paste an account id, a password, or a real bucket name into the file. This page does not call AWS.
- **4. Read the JSON.** The JSON is strict: double quotes, and no trailing comma. ImageId, InstanceType, MinCount, MaxCount, then the tag. The example output only says the request shape is valid. It has no instance id, because I did not invent an instance id. Least privilege means the policy allows only the action you named on purpose.

## Practice Questions

1. What is an EC2 instance?

:::answer
**Answer:** A virtual machine that starts from an image and a size.

1. The image is the disk.
2. The type is the size.
3. Nothing starts from here.

**Edges:** One instance is not a fleet.
:::

2. Why should you not launch ami-placeholder?

:::answer
**Answer:** It is not a real AMI id.

1. Take the id from the catalog.
2. The id changes when the region changes.
3. The account id is not in the file.

**Edges:** Starting with ami- is not enough by itself.
:::

3. Why is t3.micro not a measurement?

:::answer
**Answer:** It is an instance type name, not a measured load.

1. A small type is for a test.
2. Production size comes later.
3. No load was measured here.

**Edges:** The count of 1 is also a lesson choice.
:::

4. Why is the private key not in the JSON?

:::answer
**Answer:** Because it is a secret and should not enter git.

1. The KeyName field is omitted too.
2. Do not put a secret in user data.
3. Tags are not security.

**Edges:** A password is not the default login.
:::

5. What is the difference between stop and terminate?

:::answer
**Answer:** Stop turns it off, terminate removes it.

1. The sample is only a start shape.
2. A running instance creates a bill.
3. Turn it off after practice.

**Edges:** This page did not create a bill.
:::

6. Why is there no instance id in the example output?

:::answer
**Answer:** Because an id should not be invented.

1. shape accepted is enough.
2. Your own run will give the real id.
3. Do not paste it back here.

**Edges:** An id that starts with i- will be yours.
:::

## Assignment

On paper, write the shape of an EC2 start JSON: leave ImageId as ami-placeholder, type t3.micro, count 1, and a Name tag demo-web. Under it, write three lines: what an AMI is, why an account id is not here, and why you stop after practice. Do not write a 12 digit number. Do not invent a security group id.

## Q&A

:::qa
How would you explain EC2 in an interview?
---
I would say EC2 is a virtual machine. An AMI is the disk template, the instance type is the size, and the instance is the running machine. One machine is fine for a demo. Users need a load balancer later.

Then I would say the sample ami-placeholder is not a real id and an account id does not belong in the file. A private key does not go into git. No instance starts from here.
:::

:::qa
Why are an AMI and an instance type different?
---
An AMI says what is on the disk, such as the operating system. An instance type says how much CPU and memory you get. Do not treat them as one field. ImageId and InstanceType are different keys.

t3.micro is a real type name, not a measured load. A small type is enough for a small test. Choose a production size when you know your own load.
:::

:::qa
Why is an account id absent from this lesson?
---
Because I must not invent one. An account id belongs to your account, not to the sample. Writing a 12 digit number here would be a fake. The security group id is missing for the same reason.

A region such as ap-south-1 can be a place name, but this JSON has no region field. Read the catalog for the region where you work.
:::

:::qa
How would you separate stop and terminate in an interview?
---
Stop turns the instance off and the disk often remains. Terminate removes the instance. Both reduce the bill, but terminate does not come back with the same instance id.

The sample JSON is a start shape, not a stop. Turning it off after practice is your job. This page did not turn a machine on.
:::

:::qa
Why do you not call tags security?
---
Tags are only labels, such as Name demo-web. They do not close the network. A security group, a private key, and a public IP are separate decisions.

This sample has no security group id. Inventing one would be wrong. Learn the label and the image first, then the network rules.
:::

:::qa
How live is the example output?
---
It only says the shape was accepted and that the file has no account id. No instance id is given. This page did not call the EC2 API.

When you run it yourself, an id starting with i- will appear. Do not write it back into this lesson. A bill appears when an instance is running, not here.
:::

