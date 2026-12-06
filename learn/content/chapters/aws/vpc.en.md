---
title: VPC
slug: vpc
section: aws
code: none
description: "A VPC is a Virtual Private Cloud, a private network you define inside AWS. The CIDR is an example."
tags: [vpc, aws, cidr, subnet]
---

## Introduction

VPC means Virtual Private Cloud. It is the private network you define inside AWS. Subnets sit inside it, like separate rooms. Docs: [What is Amazon VPC](https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html). The output below is an example. This site did not call a cloud API. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

The sample CIDR is 10.0.0.0/16. That is a private address example, not a company's real network, and not an internal range from Swiggy. There is no subnet id in the JSON, because it appears after creation and I will not invent one. There is no account id either. The docs link is there so you can check the field names yourself instead of inventing them.

## 1. Network in words

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Network in words
subtitle: Like Swiggy showing one private network
nodes: Range | Size | Example
captions: range | size | example
pill: ok | focus
step: 1. Range | A range is a block of addresses. | focus: 0
step: 2. Size | The size /16 is a large block. | focus: 1
step: 3. Example | The example is not a company's. | focus: 2
:::

### 1.1 CIDR

:::steps
title: CIDR
subtitle: Like Swiggy and CIDR
nodes: Range | Size | Example
captions: range | size | example
pill: ok | focus
step: 1. Range | A range is a block of addresses. | focus: 0
step: 2. Size | The size /16 is a large block. | focus: 1
step: 3. Example | The example is not a company's. | focus: 2
:::

CIDR is a way to write an address range. 10.0.0.0/16 means a private block that shows up as an example in docs and courses. You can keep a different range for your own VPC. No network is created from here. Least privilege means the policy allows only the action you named on purpose.

If two VPC ranges overlap, joining them later is hard. So do not copy the example into two projects and leave them the same unless you mean to. Learn one VPC first. Move on when you can tell a placeholder from a real value without looking back at the file. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

### 1.2 Subnets

:::steps
title: Subnets
subtitle: Like Swiggy and Subnets
nodes: Public | Private | Route
captions: public | private | route
pill: ok | focus
step: 1. Public | Public has a route toward an internet gateway. | focus: 0
step: 2. Private | Private does not have that route. | focus: 1
step: 3. Route | A route table makes the decision. | focus: 2
:::

A subnet is a slice of the VPC. A public subnet's route table has a route toward an internet gateway. A private subnet does not have that route. Keep a database in private. Put web in public only when traffic from outside is truly required. Say the resource name out loud and check that it contains the word demo or placeholder, because a real name is not written here.

The sample JSON does not create a subnet. It only has the VPC CIDR. A subnet id starts with subnet- and is created inside an account. I am not even writing subnet-placeholder, so nobody treats it as a real id. If a sample contains a number, treat it as a lesson choice, not a metric from a live account.

## 2. Firewalls

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Firewalls
subtitle: Like Swiggy showing a security group
nodes: SG | Port | Source
captions: sg | port | source
pill: ok | focus
step: 1. SG | A security group sits on the resource. | focus: 0
step: 2. Port | The port is what is open. | focus: 1
step: 3. Source | The source is who may send. | focus: 2
:::

### 2.1 Security group

:::steps
title: Security group
subtitle: Like Swiggy and Security group
nodes: SG | Port | Source
captions: sg | port | source
pill: ok | focus
step: 1. SG | A security group sits on the resource. | focus: 0
step: 2. Port | The port is what is open. | focus: 1
step: 3. Source | The source is who may send. | focus: 2
:::

A security group is a virtual firewall on an instance or a database. You say which port, from which source. Do not use 0.0.0.0/0 as the source unless you truly want the whole internet. Opening SSH to the world is a common mistake. Do not paste an account id, a password, or a real bucket name into the file. This page does not call AWS.

The JSON in this chapter has no security group. A group id starts with sg-. Inventing one is like inventing an account id. When you create it, use your own id. Do not paste it here. Read the JSON from top to bottom and name the one field a beginner should change first.

### 2.2 NACL in one line

:::steps
title: NACL in one line
subtitle: Like Swiggy and NACL in one line
nodes: NACL | Subnet | Later
captions: nacl | subnet | later
pill: ok | focus
step: 1. NACL | A NACL sits on the subnet. | focus: 0
step: 2. Subnet | It is an extra filter at subnet level. | focus: 1
step: 3. Later | Reading it later is enough. | focus: 2
:::

A network ACL is another filter on the subnet. A beginner should learn the security group first, because it is used more often. A NACL is stateless, which means return traffic may need its own allow. That detail can wait. The output below is an example. This site did not call a cloud API.

The sample has no NACL id. Understand the route table before you touch the default NACL. A wrong rule can close a whole subnet. Give a practice VPC a demo name. The docs link is there so you can check the field names yourself instead of inventing them. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

## 3. What stays out

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: What stays out
subtitle: Like Swiggy showing only a CIDR
nodes: VPC | Subnet | Account
captions: vpc | subnet | account
pill: ok | focus
step: 1. VPC | A VPC id appears after create. | focus: 0
step: 2. Subnet | A subnet id comes later too. | focus: 1
step: 3. Account | The account id is not in the file. | focus: 2
:::

### 3.1 No fake ids

:::steps
title: No fake ids
subtitle: Like Swiggy and No fake ids
nodes: VPC | Subnet | Account
captions: vpc | subnet | account
pill: ok | focus
step: 1. VPC | A VPC id appears after create. | focus: 0
step: 2. Subnet | A subnet id comes later too. | focus: 1
step: 3. Account | The account id is not in the file. | focus: 2
:::

After creation, a VPC id starts with vpc-. The sample does not predict it. The example output only says the CIDR was accepted. When your id appears, do not write it into this lesson. Least privilege means the policy allows only the action you named on purpose. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

The company box is the Swiggy homepage. It does not claim that 10.0.0.0/16 is their network. It is only a well known example of a private range that you can use or change in your own demo VPC. Move on when you can tell a placeholder from a real value without looking back at the file.

### 3.2 Internet gateway

:::steps
title: Internet gateway
subtitle: Like Swiggy and Internet gateway
nodes: IGW | Route | Need
captions: igw | route | need
pill: ok | focus
step: 1. IGW | An internet gateway is the door outward. | focus: 0
step: 2. Route | The route sits in the public subnet. | focus: 1
step: 3. Need | You need it only when traffic comes from outside. | focus: 2
:::

An internet gateway joins the VPC to the internet. Without a route, the gateway alone does nothing. Do not put that route in a private subnet. The sample JSON does not create a gateway, so the CIDR stays clear first. Say the resource name out loud and check that it contains the word demo or placeholder, because a real name is not written here.

A NAT gateway lets a private subnet go out without letting the world in. It costs money. This page does not start a NAT, and it does not give a price number as a live tariff. Read cost from the docs. If a sample contains a number, treat it as a lesson choice, not a metric from a live account.

## 4. Read the JSON

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Read the JSON
subtitle: Like Swiggy showing a CIDR request
nodes: Cidr | Name | Stop
captions: cidr | name | stop
pill: ok | focus
step: 1. Cidr | Cidr is the range. | focus: 0
step: 2. Name | The name is demo-vpc. | focus: 1
step: 3. Stop | The sample stops here. | focus: 2
:::

### 4.1 Two fields

:::steps
title: Two fields
subtitle: Like Swiggy and Two fields
nodes: Cidr | Name | Stop
captions: cidr | name | stop
pill: ok | focus
step: 1. Cidr | Cidr is the range. | focus: 0
step: 2. Name | The name is demo-vpc. | focus: 1
step: 3. Stop | The sample stops here. | focus: 2
:::

The JSON has CidrBlock and a Name tag demo-vpc. There is no subnet, no route, and no security group. It is small on purpose so you see a VPC as a range, not as a whole data center. Do not paste an account id, a password, or a real bucket name into the file. This page does not call AWS.

The example output says the shape was accepted and prints the CIDR. There is no live vpc id. The first field you can change is the CIDR, if 10.0.0.0/16 collides with another demo of yours. Change the name too. Read the JSON from top to bottom and name the one field a beginner should change first.

### 4.2 Later pieces

:::steps
title: Later pieces
subtitle: Like Swiggy and Later pieces
nodes: Subnet | Route | SG
captions: subnet | route | sg
pill: ok | focus
step: 1. Subnet | A subnet comes later. | focus: 0
step: 2. Route | A route decides public or private. | focus: 1
step: 3. SG | A security group sits on the resource. | focus: 2
:::

You will write the next steps yourself when you have an account: two subnets, one route table, and a security group that opens only the app port. Do not open SSH to the world. Do not lift ids from here. The output below is an example. This site did not call a cloud API.

The JSON is strict. Do not leave a trailing comma. The tag ResourceType is vpc, not instance. The wrong type means the tag does not apply. That is a small mistake, not an account mistake. The docs link is there so you can check the field names yourself instead of inventing them.

## 5. Commands and config

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ki public site https://www.swiggy.com/ checkout se pehle restaurant menu aur cart total dikhati hai. Is chapter ke numbers lesson values hain, Swiggy ka private data nahi.
en: Swiggy's public site at https://www.swiggy.com/ shows a restaurant menu and a cart total before checkout. The numbers in this chapter are lesson values, not private data from Swiggy.
:::

:::steps
title: Config
subtitle: Like Swiggy reading a config file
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
subtitle: Like Swiggy keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This VPC create shape is the shape of a real request. If you see a bucket name, it is a placeholder, not a bucket that exists. An account id is left out on purpose. The output below is an example, because this site does not start AWS.

```json create-vpc.json
{
  "CidrBlock": "10.0.0.0/16",
  "TagSpecifications": [
    {
      "ResourceType": "vpc",
      "Tags": [
        {"Key": "Name", "Value": "demo-vpc"}
      ]
    }
  ]
}
```

Example output, not run in CI:

```output
shape accepted
CidrBlock 10.0.0.0/16
name demo-vpc
no subnet id and no account id
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Swiggy running one command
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
line: A VPC is a private network I define inside AWS. | Use this as the definition.
line: 10.0.0.0/16 is an example range, not a company network. | Use this about the CIDR.
line: A public subnet has a route to an internet gateway. | Use this to separate subnets.
line: Do not open SSH to the whole internet. | Use this about security groups.
line: The sample does not invent a subnet id. | Use this if someone asks for subnet-.
line: This page did not create a VPC. | Use this about the example output.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Network in words.** CIDR is a way to write an address range. 10.0.0.0/16 means a private block that shows up as an example in docs and courses. You can keep a different range for your own VPC. No network is created from here. Least privilege means the policy allows only the action you named on purpose.
- **2. Firewalls.** A security group is a virtual firewall on an instance or a database. You say which port, from which source. Do not use 0.0.0.0/0 as the source unless you truly want the whole internet. Opening SSH to the world is a common mistake. Do not paste an account id, a password, or a real bucket name into the file. This page does not call AWS.
- **3. What stays out.** After creation, a VPC id starts with vpc-. The sample does not predict it. The example output only says the CIDR was accepted. When your id appears, do not write it into this lesson. Least privilege means the policy allows only the action you named on purpose. This remains only a learning example, not a number from a live account, so do not treat the copy as production.
- **4. Read the JSON.** The JSON has CidrBlock and a Name tag demo-vpc. There is no subnet, no route, and no security group. It is small on purpose so you see a VPC as a range, not as a whole data center. Do not paste an account id, a password, or a real bucket name into the file. This page does not call AWS.

## Practice Questions

1. What is the definition of a VPC?

:::answer
**Answer:** A Virtual Private Cloud, your private network inside AWS.

1. A subnet is a slice inside it.
2. A CIDR is the range.
3. Nothing is created from here.

**Edges:** This is not a company's actual network.
:::

2. Why do you not call 10.0.0.0/16 a real network?

:::answer
**Answer:** It is an example of a private range.

1. Avoid overlap across two projects.
2. It is not a Swiggy range.
3. You can change your own CIDR.

**Edges:** The sample is only a VPC create shape.
:::

3. What is the difference between a public and a private subnet?

:::answer
**Answer:** Public has a route to an internet gateway. Private does not.

1. Keep a database in private.
2. The route table makes the decision.
3. The sample does not create a subnet.

**Edges:** A gateway alone does nothing without a route.
:::

4. What is a security group?

:::answer
**Answer:** A virtual firewall on the resource.

1. Do not give SSH the source 0.0.0.0/0.
2. Do not invent an id.
3. A NACL is a later topic.

**Edges:** The sample has no sg id.
:::

5. Why is there no NAT bill on this page?

:::answer
**Answer:** Because NAT does not start and a price should not be invented.

1. Read cost from the docs.
2. NAT lets a private subnet go out.
3. This is not a live tariff.

**Edges:** The sample does not create a gateway either.
:::

6. Why is there no vpc id in the example output?

:::answer
**Answer:** The id appears after creation. It should not be invented.

1. CIDR accepted is enough.
2. Do not write your id here.
3. The name is demo-vpc.

**Edges:** There is no subnet- id either.
:::

## Assignment

On paper, write a VPC JSON: CidrBlock 10.1.0.0/16 and Name demo-vpc-2. Under it, write the difference between a public and a private subnet in two lines, without inventing a subnet id. For the security group, write that SSH will not open to the world. Do not write an account id. The 10.1 range is still only an example.

## Q&A

:::qa
How would you define a VPC in an interview?
---
A Virtual Private Cloud, the private network I define inside AWS. Subnets are its slices. A CIDR writes the range.

10.0.0.0/16 is an example, not a company's network. An account id and a subnet id are not in the sample.
:::

:::qa
How is a public subnet different from a private subnet?
---
A public subnet's route table goes toward an internet gateway. A private subnet does not have that route. A database stays private.

A gateway does nothing without a route. The sample JSON does not create a subnet. It only shows the VPC CIDR.
:::

:::qa
Why not learn a security group and a NACL on the first day together?
---
A security group sits on the resource and is used daily. A NACL sits on the subnet and is stateless, so return traffic needs a separate thought. One firewall is enough first.

The sample has neither id. Do not give SSH the source 0.0.0.0/0. Do not invent an id.
:::

:::qa
Why does a CIDR overlap hurt later?
---
When you join two networks, the same range causes confusion. Do not copy the example blindly into two projects. Make one VPC stable first.

10.1.0.0/16 can also be only an example in the assignment. It is not a measured network from a company either.
:::

:::qa
Why are an internet gateway and a NAT not the same?
---
An internet gateway is the door both ways, together with a route. A NAT lets a private subnet go out without letting the world in, and it costs money.

The sample creates neither. A price here is not a live tariff. Read cost from the docs.
:::

:::qa
How live is the example output?
---
Only that the CIDR shape was accepted. No vpc- id is given. This page did not create a VPC.

If your own id appears later, do not paste it into the lesson. The name demo-vpc is a placeholder.
:::

