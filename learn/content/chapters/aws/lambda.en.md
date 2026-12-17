---
title: "Lambda"
slug: lambda
section: aws
description: "Lambda runs a function on an event. Timeout 10 and memory 256 are lesson choices. There is no role ARN."
tags: ["lambda", "aws", "serverless"]
code: none
template: concept
---

## Why it matters

Keep an EC2 running for every small call and the bill continues even when no event arrives. A short timeout cuts a long call in the middle. Where you'll see this in a real job, the function runs on an event, and the role's permission stays at logs until more work is required. An interviewer asks about the handler, the timeout, and the role. This chapter teaches that function. This page does not call AWS.

## Definition

Lambda is a function that runs when an event arrives. It is called serverless because you do not provision the server. AWS provides the runtime. You write the handler. The handler is the code that runs as soon as the event arrives.

In a small example the name `demo-order-hook` is a placeholder. The runtime is `nodejs20.x`. The handler is `index.handler`, which means the file `index` and the function `handler`. Timeout `10` seconds and memory `256` MB are lesson choices, not a measured latency. A role ARN is not in this file, because it contains an account id.

## How it works

### An event arrives, the handler runs

The handler runs when an event arrives, such as an HTTP call or a queue message. The sample does not show the event JSON, so the function config and the event payload stay apart. The payload will be your app's later. `index.handler` is a naming habit. `index` is the file, and `handler` is the export. You can change the name, but the config and the code must match. No JS file runs here, because this chapter does not start AWS. Check field names in the [Lambda guide](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html).

You do not SSH to the machine the way you do with EC2. You choose the runtime version, such as `nodejs20.x`. An old runtime is removed later, so keep checking the version in the docs. The sample shows one runtime name, not a guarantee date. A cold start means the first call can be slow while a new environment is created. I am not giving a millisecond number, because it depends on the package and it was not measured here. Keep the package small.

### Timeout and memory are lesson choices

Timeout `10` means the function gets no more than `10` seconds in this sample. That is short for a long job. `MemorySize` `256` MB is also a small lesson choice. On Lambda, CPU changes with memory, but an exact CPU percent is not written here. Do not turn these numbers into an average of production latency. When you run your own function, the logs show a duration. Do not write that number back onto this page as if it were a course fact.

Some triggers send the event again if the function returns an error. The handler should be safe the second time. Do not charge the same order id twice. This idea is called idempotent: the same input does no harm on a second run. The sample code does not show it, only the idea. There is no payment call here. Leave the demo name as it is.

### The role field is absent

Lambda needs an IAM role so it can write logs or call another API. A role ARN contains an account id. The sample leaves out the `Role` field. Create a role, then attach your own ARN, and do not copy one from here. Give the role least privilege. Basic execution for logs is enough until the function does more. Add S3 read when an object is truly required. Do not give action star.

You can keep a non-secret such as `stage=demo` in environment variables. Do not keep a token value there. The sample JSON has no `Environment` block, so even a placeholder secret does not appear. Use a secret manager or a parameter store. Do not print the whole event in logs if it holds personal data. Keep a fake id in a demo event. Do not practice with a real customer id. This page sends no event.

| | Lambda | EC2 |
| --- | --- | --- |
| What it is | A function on an event, you do not manage the server | A virtual machine you start |
| Syntax | Runtime, handler, timeout, memory | AMI, instance type, count |
| When to use | A small call that arrives on an event | When a long process needs a machine |
| Speed or memory | Memory size changes with CPU | The type size stays fixed until you change it |
| Common pitfall | Sticking an account id into a role ARN | Forgetting a running instance and the bill |

Choose Lambda for a small event call, because you do not patch a server, and you keep the role's permission small.

### Five fields, three missing

The fields are `FunctionName`, `Runtime`, `Handler`, `Timeout`, and `MemorySize`. There is no role, no VPC config, and no environment. It is this small so you see the function as an event plus limits. The example output says `role absent` and calls the numbers lesson choices. There is no request id, because a request id is created at invoke time. The sample does not include one.

Write a small handler first that logs an order id from the event, not a secret. Then attach a role that has only logs. Then a trigger. Put Lambda inside a VPC when it needs a private database, not on the first day. VPC config is not here. This file has no account id.

## Example

The config below shows the function name, the runtime, the handler, and two limits. The role is absent. The account id is absent.

```json lambda.json
{
  "FunctionName": "demo-order-hook",
  "Runtime": "nodejs20.x",
  "Handler": "index.handler",
  "Timeout": 10,
  "MemorySize": 256
}
```

Guess whether a role appears in the output. The text below is example output, not a live server.

```output
shape accepted
function demo-order-hook
role absent
timeout 10 and memory 256 are lesson choices
no account id
```

The output shows the name. The role is absent. Timeout and memory are lesson choices. There is no account id. This site did not invoke a function.

Try it yourself. Why should the same order id not be charged a second time?

:::answer
Some triggers send the event again when the function returns an error. A second run should do no harm on the same input. This idea is called idempotent. The sample code does not show it. There is no payment call here. Leave the demo name as it is.
:::

## Common mistakes

- Treating timeout `10` and memory `256` as an average of production latency. They are lesson choices.
- Inventing a role ARN. It contains an account id, so the field is absent.
- Putting a token value in an environment variable. The sample has no `Environment` block.
- Letting the handler name differ from the code. `index.handler` must match both the file and the export.
- Printing full personal data from the event into the log. Keep a fake id in a demo event.

## Summary

- **Event.** The function runs when an event arrives. You do not provision a server.
- **Handler.** `index.handler` is the file `index` and the export `handler`. The names must match.
- **Limits.** Timeout `10` and memory `256` are lesson choices, not a measured latency.
- **Role.** An ARN is not in this file. Keep permission at logs until more work is required.
- **Retry.** The same input should do no harm a second time. Do not keep a secret in env.

In the next course, Agile, Scrum and Jira, you will read how a team works and how a ticket flows.

## Practice

1. Why is a role ARN absent from the sample?

:::answer
A role ARN contains an account id. The sample does not include one. Create your own role, then attach your own ARN. At the start, permission for logs is enough. Add S3 read when an object is truly required. Do not give action star. The sample leaves out the `Role` field.
:::

2. What does `index.handler` mean?

:::answer
`index` is the file name. `handler` is the export in that file. The config and the code must match, or invoke does not find the function. You can change the name, but change both places together. No JS file runs here. This is only the shape of the config.
:::

## Interview Q&A

:::qa
Why is Lambda different from EC2?
---
Lambda runs a function when an event arrives. I do not provision a server, and I do not SSH. AWS provides the runtime, nodejs20.x in the sample. EC2 is a virtual machine I start, and it costs money while it runs. Lambda fits a small event call. A long process needs a machine. A role ARN is not in this file.
:::

:::qa
What do timeout 10 and memory 256 say?
---
Timeout 10 seconds is the limit in this sample. It can be short for a long job. MemorySize 256 MB is also a lesson choice, not a measured latency. On Lambda, CPU changes with memory, but an exact CPU percent is not written here. Your own run logs will show a duration. Do not turn that number into a course fact. A cold-start millisecond was not measured here either.
:::

:::qa
Why should the handler be safe on a retry?
---
Some triggers send the event again if the function returns an error. Charging the same order id a second time does harm. This idea is called idempotent: the same input does no harm on a second run. The sample code does not show it. There is no payment call here. Keep a fake id in a demo event, and do not practice with a real customer id.
:::

:::qa
Why not keep a token in the environment?
---
A token is a secret. The sample JSON has no Environment block, so even a placeholder secret does not appear. You can keep a non-secret such as stage=demo. The value should come from a secret manager or a parameter store. Do not print the whole event in logs if it holds personal data. Give the role only log permission until the function does more.
:::
