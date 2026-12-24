---
title: "VPC"
slug: vpc
section: aws
description: "A VPC is your private network inside AWS. 10.0.0.0/16 is an example range, not a company's network."
tags: ["vpc", "aws", "cidr"]
code: none
template: concept
---

## Why it matters

Overlapping CIDR ranges make peering two VPCs painful later, and opening SSH (`22`) to `0.0.0.0/0` exposes your servers to the entire internet. In production, databases live in private subnets while only load balancers or web tiers sit in public subnets. Interviewers ask about CIDRs, public versus private subnets, and security groups to test your cloud networking fundamentals.

## Definition

A **VPC (Virtual Private Cloud)** is your logically isolated private network inside AWS. Inside a VPC, you carve out smaller IP address ranges called **subnets**, written in **CIDR** notation (such as the RFC 1918 private block `10.0.0.0/16`).

In the sample request below, only `CidrBlock` (`10.0.0.0/16`) and the placeholder `Name` tag (`demo-vpc`) are specified. Account-generated IDs (`vpc-...`, `subnet-...`, `sg-...`) are omitted until AWS creates the resources.

## How it works

### A CIDR is a range

`10.0.0.0/16` is a standard private IPv4 block giving you 65,536 addresses. If you ever plan to peer or connect two VPCs, give each one a non-overlapping CIDR range from the start. Note also that `ResourceType` is set to `vpc` so the `Name` tag applies to the VPC itself, and keep valid JSON syntax without trailing commas. You can check all parameters in the [Amazon VPC guide](https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html).

### Public subnets vs private subnets

A subnet is a smaller CIDR slice inside the VPC (usually tied to one Availability Zone). A **public subnet** has a route in its route table pointing `0.0.0.0/0` to an **Internet Gateway (IGW)**, whereas a **private subnet** has no direct route to an IGW. Keep databases in private subnets and place only internet-facing entry points (like load balancers) in public subnets; if a private subnet needs outbound internet access for OS updates, route it through a billable **NAT Gateway** in a public subnet.

### Security groups vs network ACLs

A **security group** acts as a stateful virtual firewall attached to an instance or database—you write allow rules by port and source CIDR (never `0.0.0.0/0` for SSH or databases), and return traffic is automatically permitted. A **network ACL (NACL)** is an optional stateless subnet-level filter where both inbound and outbound rules must be written explicitly; start with security groups for day-to-day port rules before touching the default NACL.

| | Security group | Network ACL |
| --- | --- | --- |
| What it is | A firewall on an instance or a database | An extra filter on the subnet |
| Syntax | Allow a port and a source | Numbered rules, allow or deny |
| When to use | The daily rule, learn this first | When the subnet needs an extra filter |
| Speed or memory | Return traffic is allowed on its own | Stateless, so return traffic is written separately |
| Common pitfall | Giving SSH `0.0.0.0/0` | A wrong rule closes the whole subnet |

Choose a security group first, because the daily port rule is written there and return traffic does not need a separate line.

### The ids that are absent

AWS generates the VPC ID (`vpc-...`) when you create the network, after which you add subnets, route tables, and security groups that open only the required application ports. The sample stops at the VPC CIDR so the core network boundary stays clear.

## Example

The request below shows the VPC CIDR and a name tag. There is no subnet id. The account id is absent.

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

Guess whether the output contains a subnet id.

```output
shape accepted
CidrBlock 10.0.0.0/16
name demo-vpc
no subnet id and no account id
```

The output shows the CIDR and the name. There is no subnet id. There is no account id. `10.0.0.0/16` is an example range, not a company's network. This site did not create a VPC.

Try it yourself. What is the route difference between a public subnet and a private subnet?

:::answer
A public subnet's route table has a route toward an internet gateway. A private subnet does not have that route. Keep the database private. Put the web tier in public only when traffic from outside is required. The sample JSON does not create a subnet. Do not give SSH `0.0.0.0/0`.
:::

## Common mistakes

- Treating `10.0.0.0/16` as a company's real network. It is an example range.
- Copying the same CIDR into two projects, then struggling with overlap when you join them.
- Giving SSH `0.0.0.0/0`. The whole internet can try that port.
- Inventing a `subnet-` or `sg-` id. Those are created inside an account.
- Setting the tag `ResourceType` to instance. The tag does not land on the VPC.

## Summary

- **VPC.** It is your private network inside AWS. The sample CIDR `10.0.0.0/16` is an example.
- **Subnet.** A public one has an internet route. A private one does not. Keep the database private.
- **Group.** A security group names a port and a source. Do not give SSH to the world.
- **ACL.** It is an extra filter on the subnet. Return traffic may need its own allow.
- **Ids.** A subnet id, a group id, and an account id are not in this file.

In the next chapter, Load balancer, you will read a target group and `/health`.

## Practice

1. Why is `10.0.0.0/16` not a company network?

:::answer
It is an example of a private address that appears in courses and docs. It is not a company's real range. You can keep your own range different. Overlap between two VPCs makes joining them later hard, so do not leave the same copy in two projects without a reason. No network is created from the sample.
:::

2. Why not give SSH to the world on a security group?

:::answer
`0.0.0.0/0` makes the whole internet the source. If SSH is open there, anyone can try it. Give the source only the address you actually log in from. The sample JSON has no security group at all. Do not invent a group id. Learn the security group first, and the network ACL later.
:::

## Interview Q&A

:::qa
How would you explain a VPC in one answer?
---
A VPC is the private network you define inside AWS. You write a CIDR range, in the sample 10.0.0.0/16, which is an example, not a company's network. A subnet is a piece of it. A public subnet has a route to an internet gateway. A private one does not. The database stays private. A subnet id, a security group id, and an account id are not in this file.
:::

:::qa
Why are a security group and a network ACL different?
---
A security group sits on an instance or a database. You write a port and a source, and return traffic is allowed on its own. A network ACL sits on the subnet and is stateless, so return traffic may need a separate allow. A beginner learns the security group first. Giving SSH 0.0.0.0/0 is a common mistake. The sample has neither id.
:::

:::qa
Why is an internet gateway not enough on its own?
---
The gateway joins the VPC to the internet, but without a route table the traffic does not go. A public subnet has that route. You do not put that route in a private subnet. A NAT lets a private subnet go out without letting traffic in, and it costs money. This page does not start a NAT. The sample JSON does not create a gateway either.
:::

:::qa
Why not write a fake subnet id?
---
A subnet id starts with subnet- and is created inside an account. Inventing one is like inventing an account id. The sample keeps only the CIDR and the name demo-vpc. The example output has no subnet id. When your id arrives, do not write it into this lesson. The tag ResourceType must be vpc, not instance.
:::
