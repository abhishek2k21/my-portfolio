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

Give action star and resource star together and both delete and data open up. An access key in the file is kept by git. Where you'll see this in a real job, a policy allows only the action the work needs. An interviewer asks about least privilege, a user, and a role. This chapter teaches that permission. A user ARN is not invented here. This page does not call AWS.

## Definition

IAM, Identity and Access Management, is the service that decides which principal may call which API action on which resource. A principal is who, an action is what, and a resource is which thing. Allow means the call can happen. Deny means it cannot.

A small example allows only `s3:ListAllMyBuckets`, on `Resource` `*`. That list action is account-wide. Object read is not allowed. `GetObject` is not in this file. There is no account id, so no user ARN was invented. This is the shape of an identity policy.

## How it works

### Three words: who, what, on which

A policy statement joins a principal, an action, and a resource. In this JSON `Effect` is `Allow` and `Action` is one string. Turn the action into a star and many calls open up. The principal is not in this JSON, because this is an identity policy attached to a user or a role. A resource policy, such as an S3 bucket policy, writes the principal inside. Do not mix the two. Check names in the [IAM introduction](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html).

Least privilege means you give only the action the work needs. `s3:ListAllMyBuckets` is enough to list buckets. Do not add `GetObject` until reading an object is required. Do not build an admin policy, action star and resource star, for learning. It opens the bill, delete, and data. Give a demo user a small policy.

### Resource star is not admin here

`s3:ListAllMyBuckets` asks for `Resource` `*` because it is not about one bucket. It is the list of buckets in the account. The star here is not full S3 admin. The action is limited. The policies page is [access policies](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html). If the star worries you, read the Action array. It has one string. `GetObject`, `PutObject`, and `DeleteBucket` are not there. `Sid` `ListBucketsOnly` says the same thing. The name should not lie.

The example output writes the allowed action name and says `GetObject absent`. That is not a live result from the policy simulator. When you run the simulator, test with your own user. There is no user here.

### Do not invent a user ARN

A user or role ARN is not complete without an account id. That is why the sample does not write a user name next to a fake account. You will create a user in your own account and attach the policy. Do not paste that id here. Do not write an access key in the policy file. A key is a secret. After you create an IAM user, the key is shown once. Keep it in a password manager, not in git. The sample has no `AccessKey` field at all.

A person gets an IAM user. EC2 or Lambda gets a role, which gives temporary credentials. Sticking a long-lived access key on a machine is a bad habit. The sample policy can sit on a role too. With a group you attach one policy to many users. Do not keep a separate copy on every user, or you forget the update. This is an organization idea, not a private chart from a company.

### Keep root away from daily work

The root user owns the whole account. Do not use it for a daily deploy. Turn on MFA and keep it aside. Do daily work with a small user or a role. The root password is not in this lesson. MFA means a password plus another factor, such as an app code. The sample JSON does not enable MFA. That is a separate console step. No user is created from here.

| | IAM user | IAM role |
| --- | --- | --- |
| What it is | A person's identity | An identity for a machine or a service |
| Syntax | Attach the policy to the user | Attach the same policy to the role |
| When to use | When a person runs the console or the CLI | When EC2 or Lambda makes the call |
| Speed or memory | A long-lived access key, which you must rotate | Temporary credentials, no stuck key |
| Common pitfall | Committing the key to git | Giving the role action star |

Choose a role for a machine, because temporary credentials leak less than a long-lived access key.

### What you add later

If you later need to read an object, write `s3:GetObject` in a separate statement and tighten the resource to that bucket ARN. Do not open the list statement. Leave the bucket name as a placeholder until you have your own bucket. `Version` `2012-10-17` is the date of the policy language. This sample has no condition. The file has no account id, no password, and no real bucket name.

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

Guess whether GetObject is allowed. The text below is example output, not a live server.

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
- **Root.** Keep it away from daily work. A user ARN was not invented in this file.

In the next chapter, VPC, you will read a private network, a CIDR, and a security group.

## Practice

1. Why can this policy not read an object?

:::answer
The Action array contains only `s3:ListAllMyBuckets`. `GetObject` is not written. Listing buckets means seeing bucket names in the account, not reading object bytes. If you need to read an object, write `s3:GetObject` in a separate statement and tighten the resource to that bucket ARN. Do not open the list line.
:::

2. What is the difference for the principal between an identity policy and a bucket policy?

:::answer
An identity policy is attached to a user or a role, so the principal is not inside the JSON. A resource policy, such as one on S3, writes the principal inside. The sample is an identity policy. Do not mix the two. This file has no account id, so no user ARN was invented.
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
A person gets an IAM user. For EC2 or Lambda I choose a role, because a role gives temporary credentials. Sticking a long-lived access key on a machine is a leak risk. The same small policy can sit on a role. A group attaches one policy to many users, so you do not forget an update on a separate copy for every user.
:::

:::qa
Why do you not write an access key in the file?
---
A key is a secret. After you create an IAM user, it is shown once. Keep it in a password manager, not in git. The sample has no AccessKey field at all. There is no user ARN either, because an ARN is not complete without an account id, and an account id must not be invented. The policy only shows the action and the resource.
:::

:::qa
Why does root not do daily work?
---
Root owns the whole account. A daily deploy from root puts the bill, delete, and data on that one login. Turn on MFA and keep root aside. Do daily work with a small user or a role. The sample JSON does not enable MFA. That is a separate console step. The root password is not in this lesson.
:::
