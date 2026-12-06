---
title: IAM
slug: iam
section: aws
code: none
description: "IAM is Identity and Access Management: which principal may call which action."
tags: [iam, aws, policy, least-privilege]
---

## Introduction

IAM means Identity and Access Management. It is the service that decides which principal may call which API action on which resource. The principal is who, the action is what, and the resource is which thing. Docs: [IAM introduction](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html). Read the JSON from top to bottom and name the one field a beginner should change first.

The sample policy allows only s3:ListAllMyBuckets, on Resource star, because that list action is account-wide and asks for star. It does not allow reading objects. There is no account id, so no user ARN was invented. Action star together with Resource star is not a starter policy. The output below is an example. This site did not call a cloud API.

## 1. Who, what, which

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Who, what, which
subtitle: Like Razorpay showing three questions
nodes: Principal | Action | Resource
captions: principal | action | resource
pill: ok | focus
step: 1. Principal | Principal is who. | focus: 0
step: 2. Action | Action is which call. | focus: 1
step: 3. Resource | Resource is which thing. | focus: 2
:::

### 1.1 Three words

:::steps
title: Three words
subtitle: Like Razorpay and Three words
nodes: Principal | Action | Resource
captions: principal | action | resource
pill: ok | focus
step: 1. Principal | Principal is who. | focus: 0
step: 2. Action | Action is which call. | focus: 1
step: 3. Resource | Resource is which thing. | focus: 2
:::

A policy statement joins those three. Allow means this call may happen. Deny means it may not. In the sample, Effect is Allow and there is one Action. If you turn Action into star, a lot of calls open. The docs link is there so you can check the field names yourself instead of inventing them.

There is no Principal in this JSON because this is the shape of an identity policy that you attach to a user or a role. A resource policy, such as the S3 one, writes the principal inside. Do not mix them. This file is an identity policy. Least privilege means the policy allows only the action you named on purpose.

### 1.2 Least privilege

:::steps
title: Least privilege
subtitle: Like Razorpay and Least privilege
nodes: Small | Need | Add
captions: small | need | add
pill: ok | focus
step: 1. Small | Start with a small permission. | focus: 0
step: 2. Need | Add an action when you need it. | focus: 1
step: 3. Add | Do not start from star. | focus: 2
:::

Least privilege means you grant only the action the job needs. ListAllMyBuckets is enough to list buckets. Do not add GetObject until reading an object is required. This example is safe in an interview. Move on when you can tell a placeholder from a real value without looking back at the file.

Do not build an admin policy, Action star and Resource star, for learning. It opens billing, delete, and data. Give a demo user a small policy. Keep the root user away from daily work. The root password is not on this page. Say the resource name out loud and check that it contains the word demo or placeholder, because a real name is not written here.

## 2. This allow is narrow

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: This allow is narrow
subtitle: Like Razorpay showing one list action
nodes: List | Star | NotRead
captions: list | star | notread
pill: ok | focus
step: 1. List | List is account-wide. | focus: 0
step: 2. Star | Star is required for this action. | focus: 1
step: 3. NotRead | NotRead means no GetObject. | focus: 2
:::

### 2.1 Why Resource star

:::steps
title: Why Resource star
subtitle: Like Razorpay and Why Resource star
nodes: List | Star | NotRead
captions: list | star | notread
pill: ok | focus
step: 1. List | List is account-wide. | focus: 0
step: 2. Star | Star is required for this action. | focus: 1
step: 3. NotRead | NotRead means no GetObject. | focus: 2
:::

s3:ListAllMyBuckets asks for Resource star because it is not about one bucket. It lists the buckets in the account. Star here is not full S3 admin. The action is limited. Policy docs: [access policies](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html). If a sample contains a number, treat it as a lesson choice, not a metric from a live account.

If someone worries because they see star, read the Action array. It has one string. GetObject, PutObject, and DeleteBucket are absent. The Sid ListBucketsOnly says the same thing. The name should not lie. Do not paste an account id, a password, or a real bucket name into the file. This page does not call AWS.

### 2.2 No invented user

:::steps
title: No invented user
subtitle: Like Razorpay and No invented user
nodes: User | Arn | Attach
captions: user | arn | attach
pill: ok | focus
step: 1. User | There is no user ARN here. | focus: 0
step: 2. Arn | An ARN would need an account id. | focus: 1
step: 3. Attach | You attach it later. | focus: 2
:::

A user or role ARN is not complete without an account id. That is why the sample does not write a user name together with a fake account. You will create a user in your account and attach the policy. Do not paste that id here. Read the JSON from top to bottom and name the one field a beginner should change first.

Do not write an access key in the policy file. A key is a secret. After you create an IAM user, the key is shown once. Keep it in a password manager, not in git. The sample has no AccessKey field. The output below is an example. This site did not call a cloud API.

## 3. Users, roles, groups

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Users, roles, groups
subtitle: Like Razorpay showing three identities
nodes: User | Role | Group
captions: user | role | group
pill: ok | focus
step: 1. User | A user is for a person. | focus: 0
step: 2. Role | A role is for a machine or a service. | focus: 1
step: 3. Group | A group gathers policies. | focus: 2
:::

### 3.1 Role for a machine

:::steps
title: Role for a machine
subtitle: Like Razorpay and Role for a machine
nodes: User | Role | Group
captions: user | role | group
pill: ok | focus
step: 1. User | A user is for a person. | focus: 0
step: 2. Role | A role is for a machine or a service. | focus: 1
step: 3. Group | A group gathers policies. | focus: 2
:::

An IAM user fits a person, and a role is the better default for EC2 or Lambda. A role gives temporary credentials. Sticking a long access key on a machine is a bad habit. The sample policy can also sit on a role. The docs link is there so you can check the field names yourself instead of inventing them.

With a group you attach one policy to many users. Do not keep a separate copy on every user, or you forget an update. This is organization design, not a private chart from a company. Least privilege means the policy allows only the action you named on purpose. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

### 3.2 Root stays unused

:::steps
title: Root stays unused
subtitle: Like Razorpay and Root stays unused
nodes: Root | Mfa | Daily
captions: root | mfa | daily
pill: ok | focus
step: 1. Root | Do not use root daily. | focus: 0
step: 2. Mfa | MFA should sit on root. | focus: 1
step: 3. Daily | The daily user is separate. | focus: 2
:::

The root user owns the whole account. Do not use it for daily deploys. Turn on MFA and lock it away. Do daily work with a small user or a role. The root password is not in this lesson. Move on when you can tell a placeholder from a real value without looking back at the file.

MFA means another factor beside the password, such as an app code. The sample JSON does not enable MFA. That is a separate console step. No user is created from here. Say the resource name out loud and check that it contains the word demo or placeholder, because a real name is not written here.

## 4. Read the policy

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Read the policy
subtitle: Like Razorpay showing one allow
nodes: Version | Sid | Action
captions: version | sid | action
pill: ok | focus
step: 1. Version | Version is the language date. | focus: 0
step: 2. Sid | Sid is the name. | focus: 1
step: 3. Action | Action is one string. | focus: 2
:::

### 4.1 Four fields

:::steps
title: Four fields
subtitle: Like Razorpay and Four fields
nodes: Version | Sid | Action
captions: version | sid | action
pill: ok | focus
step: 1. Version | Version is the language date. | focus: 0
step: 2. Sid | Sid is the name. | focus: 1
step: 3. Action | Action is one string. | focus: 2
:::

Version is 2012-10-17 again. Sid is ListBucketsOnly. Effect is Allow. The Action array has one action. Resource is star. After those five points the policy ends. There is no Condition. If a sample contains a number, treat it as a lesson choice, not a metric from a live account. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

The example output writes the allowed action name and says GetObject is absent. This is not a live result from the simulator. When you run the policy simulator, test it with your own user. There is no user here. Do not paste an account id, a password, or a real bucket name into the file. This page does not call AWS.

### 4.2 What you add later

:::steps
title: What you add later
subtitle: Like Razorpay and What you add later
nodes: Need | Action | Stop
captions: need | action | stop
pill: ok | focus
step: 1. Need | Write the need first. | focus: 0
step: 2. Action | Add actions one by one. | focus: 1
step: 3. Stop | Stop before star. | focus: 2
:::

If you later need to read an object, write s3:GetObject in a separate statement and tighten the resource to that bucket ARN. Do not open the list statement. Leave the bucket name as a placeholder until you have your own bucket. Read the JSON from top to bottom and name the one field a beginner should change first.

The company box is the Razorpay homepage. It is not a count of their IAM users. It only says a payments system could keep permissions small. Do not invent private role names. The output below is an example. This site did not call a cloud API. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

## 5. Commands and config

:::company
name: Razorpay
url: https://razorpay.com/
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Config
subtitle: Like Razorpay reading a config file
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
subtitle: Like Razorpay keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This IAM policy is the shape of a real request. If you see a bucket name, it is a placeholder, not a bucket that exists. An account id is left out on purpose. The output below is an example, because this site does not start AWS.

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

Example output, not run in CI:

```output
shape accepted
Allow s3:ListAllMyBuckets
GetObject absent
no account id
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like Razorpay running one command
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
line: IAM decides which principal may call which action. | Use this as the definition.
line: This policy only allows listing buckets. | Use this to read the sample.
line: Resource star here is not admin. | Use this when someone sees the star.
line: Do not put an access key in git. | Use this about secrets.
line: Use a role for a machine, not a long key. | Use this for EC2 or Lambda.
line: No account id is written in this policy. | Use this if someone asks for twelve digits.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Who, what, which.** A policy statement joins those three. Allow means this call may happen. Deny means it may not. In the sample, Effect is Allow and there is one Action. If you turn Action into star, a lot of calls open. The docs link is there so you can check the field names yourself instead of inventing them.
- **2. This allow is narrow.** s3:ListAllMyBuckets asks for Resource star because it is not about one bucket. It lists the buckets in the account. Star here is not full S3 admin. The action is limited. Policy docs: [access policies](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html). If a sample contains a number, treat it as a lesson choice, not a metric from a live account.
- **3. Users, roles, groups.** An IAM user fits a person, and a role is the better default for EC2 or Lambda. A role gives temporary credentials. Sticking a long access key on a machine is a bad habit. The sample policy can also sit on a role. The docs link is there so you can check the field names yourself instead of inventing them.
- **4. Read the policy.** Version is 2012-10-17 again. Sid is ListBucketsOnly. Effect is Allow. The Action array has one action. Resource is star. After those five points the policy ends. There is no Condition. If a sample contains a number, treat it as a lesson choice, not a metric from a live account. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

## Practice Questions

1. What is the definition of IAM?

:::answer
**Answer:** Identity and Access Management: which principal may call which action on which resource.

1. Principal is who.
2. Action is what.
3. Resource is which thing.

**Edges:** This is not a password manager.
:::

2. Why is ListAllMyBuckets not GetObject?

:::answer
**Answer:** List shows bucket names. Get reads an object.

1. The Action array has one string.
2. Resource star is for this list.
3. Admin star is not here.

**Edges:** The Sid name should not lie.
:::

3. Why are an identity policy and a bucket policy different?

:::answer
**Answer:** An identity policy attaches to a user or role. A bucket policy writes the principal inside.

1. This file has no Principal key.
2. The S3 chapter file was a resource policy.
3. Do not copy them together and mix them.

**Edges:** The meaning of Allow and Deny stays the same.
:::

4. Why is there no account id in this policy?

:::answer
**Answer:** A user ARN needs an account id, and I do not invent one.

1. You attach it later.
2. The access key is not in the file.
3. Do not paste the id here.

**Edges:** The root password is not here either.
:::

5. When is a role better than a user?

:::answer
**Answer:** For a machine or Lambda, because the credentials are temporary.

1. Do not stick a long key on a machine.
2. A group shares a policy.
3. This is not a private chart.

**Edges:** The sample policy can sit on a role.
:::

6. Why is Action star with Resource star discouraged?

:::answer
**Answer:** It behaves like admin and even opens delete.

1. Start from a small policy.
2. Do not use root daily.
3. MFA is a console step.

**Edges:** The sample does not enable MFA.
:::

## Assignment

On paper, write an identity policy that allows only s3:ListAllMyBuckets, with Resource star. Do not write GetObject. Do not write a user ARN. Under it, three lines: the definition of IAM, the meaning of least privilege, and why an access key stays out of the file. Do not write a 12 digit account id.

## Q&A

:::qa
How do you say IAM in one sentence?
---
IAM decides which principal may call which action on which resource. The principal is who, the action is what, and the resource is which thing.

The sample shows that definition with a small allow: list buckets only. An account id is not invented.
:::

:::qa
How is Resource star safe in this policy?
---
Because the action is only ListAllMyBuckets, which is an account-wide list and asks for star. GetObject is not in that array. Star here is not admin.

If Action becomes star too, the meaning changes. Do not start from that combination. Leave the Sid as ListBucketsOnly while the action stays the same.
:::

:::qa
Why is there no Principal key in the identity policy?
---
Because the policy attaches to a user or a role, so the principal comes from outside. An S3 bucket policy writes the principal inside. The two shapes differ.

Do not copy the sample into a bucket policy and expect a Principal key. Identify the file type first.
:::

:::qa
Why do you keep an access key out of git?
---
A key is a secret and it is shown once. If it enters a repo, it stays in history. Use a password manager. The sample has no AccessKey field.

A role is better than sticking a long key on a machine. A role gives temporary credentials. This is not a private company chart.
:::

:::qa
Why do you not use the root user daily?
---
Root owns the whole account. A daily deploy should use a small user or a role. Put MFA on root and keep it separate. The password is not on this page.

The sample JSON does not enable MFA. That is a console step. No user is created from here.
:::

:::qa
Why is the example output not a simulator result?
---
Because there is no user here and no API call happened. The output only shows the allowed action and the missing GetObject. Test with your own user.

Read the policy and count the Action array. There should be one string. Do not treat resource star as admin while the action stays limited.
:::

