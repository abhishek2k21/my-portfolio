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

If two networks overlap in range, joining them later is hard, and if you give SSH `0.0.0.0/0` the whole internet can try it. Where you'll see this in a real job, the database stays in a private subnet, and the web tier is public only when traffic from outside is required. An interviewer asks about a CIDR, a subnet, and a security group. This chapter teaches that private network. This page does not call AWS.

## Definition

A VPC, a Virtual Private Cloud, is the private network you define inside AWS. Inside it are subnets, separate address ranges. A CIDR is a way to write a range. The sample `10.0.0.0/16` is an example of a private address.

A small example keeps only the VPC CIDR and the name `demo-vpc`. A subnet id, a security group id, and an account id are not in this JSON. This is not a company's real network. After create, a VPC id starts with `vpc-`. I do not predict one.

## How it works

### A CIDR is a range

`10.0.0.0/16` is a private block that appears as an example in docs and courses. You can keep your own VPC range different. No network is created from here. If two VPCs overlap in range, joining them later is hard. Do not copy the example into two projects and leave it the same unless you mean to. Learn one VPC first. Check field names in [What is Amazon VPC](https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html).

The tag `ResourceType` is `vpc`, not instance. The wrong type means the tag does not apply. That is a small mistake. The name `demo-vpc` is a placeholder. JSON is strict. Do not leave a trailing comma.

### A public subnet and a private subnet

A subnet is a piece of the VPC. A public subnet has a route toward an internet gateway in its route table. A private subnet does not have that route. Keep the database in the private one. Put the web tier in the public one only when traffic from outside is truly required. The sample JSON does not create a subnet. It only has the VPC CIDR. A subnet id starts with `subnet-` and is created inside an account. I am not writing `subnet-placeholder` either, so nobody treats it as a real id.

An internet gateway joins the VPC to the internet. Without a route, the gateway alone does nothing. Do not put that route in a private subnet. The sample JSON does not create a gateway, so the CIDR stays clear first. A NAT gateway lets a private subnet go out without letting traffic in. It costs money. This page does not start a NAT, and it does not give a price number as a live tariff. Read cost from the docs.

### A security group and a network ACL

A security group is a virtual firewall on an instance or a database. You say which port, and from which source. Do not give the source `0.0.0.0/0` unless you truly want the whole internet. Opening SSH to the world is a common mistake. This chapter's JSON has no security group. A group id starts with `sg-`. Inventing one is like inventing an account id. When you create it, use your own id, and do not paste it here.

A network ACL is another filter on the subnet. A beginner learns the security group first, because it is used more often. A network ACL is stateless, which means return traffic may need a separate allow. That detail is not finished here. The sample has no network ACL id. Understand the route table before you change the default ACL. A wrong rule can close a whole subnet. Give a practice VPC a demo name.

| | Security group | Network ACL |
| --- | --- | --- |
| What it is | A firewall on an instance or a database | An extra filter on the subnet |
| Syntax | Allow a port and a source | Numbered rules, allow or deny |
| When to use | The daily rule, learn this first | When the subnet needs an extra filter |
| Speed or memory | Return traffic is allowed on its own | Stateless, so return traffic is written separately |
| Common pitfall | Giving SSH `0.0.0.0/0` | A wrong rule closes the whole subnet |

Choose a security group first, because the daily port rule is written there and return traffic does not need a separate line.

### The ids that are absent

After create, a VPC id appears. The sample does not predict it. The example output only accepts the CIDR. When your id arrives, do not write it into this lesson. You will write the next steps yourself when you have an account: two subnets, one route table, one security group that opens only the app port. Do not open SSH to the world. Do not take ids from here. This file has no account id.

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

Guess whether the output contains a subnet id. The text below is example output, not a live server.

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
A VPC is the private network I define inside AWS. I write a CIDR range, in the sample 10.0.0.0/16, which is an example, not a company's network. A subnet is a piece of it. A public subnet has a route to an internet gateway. A private one does not. The database stays private. A subnet id, a security group id, and an account id are not in this file.
:::

:::qa
Why are a security group and a network ACL different?
---
A security group sits on an instance or a database. I write a port and a source, and return traffic is allowed on its own. A network ACL sits on the subnet and is stateless, so return traffic may need a separate allow. A beginner learns the security group first. Giving SSH 0.0.0.0/0 is a common mistake. The sample has neither id.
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
