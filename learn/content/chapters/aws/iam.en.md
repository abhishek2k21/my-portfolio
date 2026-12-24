---
title: "IAM"
slug: iam
section: aws
description: "IAM decides which action is allowed. The sample allows only s3:ListAllMyBuckets."
tags: ["iam", "aws", "policy"]
code: none
template: concept
---

## Why it matters

Granting both `"Action": "*"` and `"Resource": "*"` opens up data deletion and full account takeover, and committing an access key to Git exposes it permanently. In real-world IAM policies, you grant only the exact permissions a workload needs. Interviewers frequently ask about least privilege, IAM users versus roles, and why long-lived keys are risky.

## Definition

**IAM (Identity and Access Management)** is the AWS service that controls who (principal) can call which API action on which resource. An explicit `Allow` permits a call (unless overridden by an explicit `Deny`), while anything not explicitly allowed is denied by default.

In the sample identity policy below, `Action` allows only `s3:ListAllMyBuckets` on `Resource` `*`. Listing all buckets is an account-wide call, so object reads (`s3:GetObject`) are still denied, and no account ID or user ARN appears in the JSON.

## How it works

### Three questions: who, what, on which resource

Every IAM policy statement connects a principal, an action, and a resource. Here `Effect` is `Allow` and `Action` contains a single string; replacing it with `*` would open up every S3 API call. Because this is an **identity policy** attached directly to a user or role, the `Principal` field is omitted—whereas a **resource policy** (such as an S3 bucket policy) specifies `Principal` inside the statement. See the [IAM introduction](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html) for policy types.

**Least privilege** means granting only the actions required for the task: `s3:ListAllMyBuckets` lets a caller list buckets without reading or deleting objects. Never attach `*:*` admin policies during learning or development, because a leaked credential would expose your entire AWS account and bill.

### Why Resource `*` is not full S3 admin here

`s3:ListAllMyBuckets` requires `Resource: "*"` because it lists every bucket in the account rather than targeting a single bucket. Even with `*` as the resource, the `Action` array contains only `s3:ListAllMyBuckets`, so `s3:GetObject`, `s3:PutObject`, and `s3:DeleteBucket` remain blocked. Naming the `Sid` `ListBucketsOnly` keeps the policy's intent obvious to anyone reviewing it, and you can test real evaluations in the [IAM access policies guide](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html) using the IAM Policy Simulator in your own account.

### User ARNs and temporary credentials

A user or role ARN requires your 12-digit AWS account ID, so this sample omits it. When you create an IAM user in your own account, attach the policy there and never commit access keys to Git—an access key secret is shown only once at creation and belongs in a password manager.

Human operators use IAM users (or SSO/federated roles) for console and CLI access, while compute services like EC2 and Lambda should always use an **IAM role**. Roles issue short-lived temporary credentials automatically instead of baking long-lived access keys onto servers. For teams, attach policies to IAM groups rather than copying inline policies onto individual users.

### Keep root away from daily work

The AWS **root user** has unrestricted access to the entire account, including billing and account closure. Enable MFA on the root account, lock its credentials away, and use a scoped IAM user or role for all daily deployments and CLI work.

| | IAM user | IAM role |
| --- | --- | --- |
| What it is | A person's identity | An identity for a machine or a service |
| Syntax | Attach the policy to the user | Attach the same policy to the role |
| When to use | When a person runs the console or the CLI | When EC2 or Lambda makes the call |
| Speed or memory | A long-lived access key, which you must rotate | Temporary credentials, no stuck key |
| Common pitfall | Committing the key to git | Giving the role action star |

Choose a role for a machine, because temporary credentials leak less than a long-lived access key.

### What you add later

To allow reading objects later, add `s3:GetObject` in a separate statement scoped to that specific bucket's ARN (`arn:aws:s3:::your-bucket/*`) rather than loosening the list statement. `Version` `2012-10-17` specifies the IAM policy language version, and sensitive fields like account IDs and real bucket names stay out of the template.

## Example

The identity policy below allows only listing buckets. There is no user ARN. The account id is absent.

```json list-buckets.json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "ListBucketsOnly",
      "Effect": "Allow",
      "Action": ["s3:ListAllMyBuckets"],
      "Resource": "*"
    }
  ]
}
```

Guess whether GetObject is allowed.

```output
shape accepted
Allow s3:ListAllMyBuckets
GetObject absent
no account id
```

The output shows one allowed action. `GetObject` is absent. There is no account id. This site did not run the policy simulator.

Try it yourself. Why is `Resource` `*` not S3 admin in this policy?

:::answer
The Action array contains only `s3:ListAllMyBuckets`. That list is the buckets in the account, so it asks for resource star. `GetObject`, `PutObject`, and `DeleteBucket` are not there. The star becomes admin when the action is a star too. Here the action is one string.
:::

## Common mistakes

- Building an admin policy of action star and resource star just to learn.
- Adding `GetObject` to the list statement when reading an object is not required.
- Inventing an account id inside a user ARN. The sample has no ARN.
- Keeping an access key in the policy file or in git. The key is shown only once.
- Doing the daily deploy as root. Use a small user or a role.

## Summary

- **IAM.** A principal, an action, and a resource decide whether a call can happen.
- **Allow.** The sample allows only `s3:ListAllMyBuckets`. `GetObject` is absent.
- **Star.** Resource star is for this list. Without action star this is not admin.
- **Role.** A role for a machine gives temporary credentials. Do not stick a long-lived key on it.
- **Root.** Keep it away from daily work. This sample has no user ARN.

In the next chapter, VPC, you will read a private network, a CIDR, and a security group.

## Practice

1. Why can this policy not read an object?

:::answer
The Action array contains only `s3:ListAllMyBuckets`. `GetObject` is not written. Listing buckets means seeing bucket names in the account, not reading object bytes. If you need to read an object, write `s3:GetObject` in a separate statement and tighten the resource to that bucket ARN. Do not open the list line.
:::

2. What is the difference for the principal between an identity policy and a bucket policy?

:::answer
An identity policy is attached to a user or a role, so the principal is not inside the JSON. A resource policy, such as one on S3, writes the principal inside. The sample is an identity policy. Do not mix the two. This file has no account id, so no user ARN is shown.
:::

## Interview Q&A

:::qa
How would you show least privilege with this sample?
---
The policy allows only s3:ListAllMyBuckets. GetObject, PutObject, and DeleteBucket are not there. Resource star is there because the list action is not about one bucket. It is the list of buckets in the account. The action is limited, so the star is not admin. Do not give a demo user an admin policy of action star and resource star. That opens both delete and data.
:::

:::qa
When do you choose an IAM user, and when a role?
---
A person gets an IAM user. For EC2 or Lambda you choose a role, because a role gives temporary credentials. Sticking a long-lived access key on a machine is a leak risk. The same small policy can sit on a role. A group attaches one policy to many users, so you do not forget an update on a separate copy for every user.
:::

:::qa
Why do you not write an access key in the file?
---
A key is a secret. After you create an IAM user, it is shown once. Keep it in a password manager, not in git. The sample has no AccessKey field at all. There is no user ARN either, because an ARN needs an account id created inside an AWS account. The policy only shows the action and the resource.
:::

:::qa
Why does root not do daily work?
---
Root owns the whole account. A daily deploy from root puts the bill, delete, and data on that one login. Turn on MFA and keep root aside. Do daily work with a small user or a role. The sample JSON does not enable MFA. That is a separate console step. The root password is not in this lesson.
:::
