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

Running an EC2 instance around the clock for occasional background hooks wastes money when no events arrive, while setting a Lambda timeout too low cuts off legitimate work mid-flight. In production, a Lambda function executes in response to an event with an execution role scoped down to logs and only the specific APIs it needs. Interviewers ask about the handler, timeout, memory-to-CPU scaling, and IAM roles to test your serverless fundamentals.

## Definition

**AWS Lambda** is an event-driven, serverless compute service that runs your code without requiring you to provision or patch servers. AWS manages the underlying runtime environment, and you supply the **handler**—the entry-point function invoked whenever an event arrives.

In the sample configuration below, `FunctionName` is `demo-order-hook`, `Runtime` is `nodejs20.x`, and `Handler` is `index.handler` (meaning the `handler` export inside `index.js`). `Timeout` (`10` seconds) and `MemorySize` (`256` MB) are conservative lesson defaults, and the `Role` ARN is omitted because it depends on your AWS account ID.

## How it works

### An event arrives, the handler runs

Lambda invokes your handler whenever a trigger fires—such as an API Gateway HTTP request, an SQS queue message, or an S3 event. Keeping the event payload separate from the function configuration lets the same deployment handle different triggers. As long as your exported file and function name match `Handler` (`index.handler`), AWS knows where execution starts. See the [Lambda developer guide](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html) for supported runtimes and fields.

Unlike EC2, you never SSH into a Lambda execution environment, and AWS periodically deprecates older runtimes like `nodejs20.x`, so you should check lifecycle dates in the docs. When a new execution environment spins up for the first time, the request experiences a **cold start**; keeping your deployment package small helps reduce that initialization delay.

### Timeout, memory, and idempotency

`Timeout: 10` caps each invocation at 10 seconds, while `MemorySize: 256` allocates 256 MB of RAM—and on AWS Lambda, vCPU power scales proportionally with memory. These sample numbers are starting bounds rather than production benchmarks; once you deploy your own function, CloudWatch Logs will report the actual billed duration.

Because asynchronous triggers and queues can deliver the same event more than once after a transient error or retry, your handler should be **idempotent**—processing the same `orderId` twice should never charge a customer twice.

### The role field and secrets

Every Lambda function requires an execution **IAM role** to write CloudWatch Logs or call other AWS services. Because role ARNs embed your 12-digit account ID, this sample omits `Role`; in your own account, start with basic log-writing permissions and add S3 or database access only when needed.

Non-sensitive config such as `stage=demo` can live in environment variables, while API tokens and database passwords belong in Secrets Manager or SSM Parameter Store. Avoid logging entire raw event payloads if they may contain personal customer data.

| | Lambda | EC2 |
| --- | --- | --- |
| What it is | A function on an event, you do not manage the server | A virtual machine you start |
| Syntax | Runtime, handler, timeout, memory | AMI, instance type, count |
| When to use | A small call that arrives on an event | When a long process needs a machine |
| Speed or memory | Memory size changes with CPU | The type size stays fixed until you change it |
| Common pitfall | Sticking an account id into a role ARN | Forgetting a running instance and the bill |

Choose Lambda for a small event call, because you do not patch a server, and you keep the role's permission small.

### Five fields, three missing

The sample config includes `FunctionName`, `Runtime`, `Handler`, `Timeout`, and `MemorySize`, while leaving out `Role`, VPC config, and `Environment` so you can focus on the core event-and-limits model. When building for real, start with a minimal handler that logs an order ID, attach a logs-only execution role, wire up your trigger, and add VPC networking only when the function needs access to a private database.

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

Guess whether a role appears in the output.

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
Lambda runs a function when an event arrives. You do not provision a server, and you do not SSH. AWS provides the runtime, nodejs20.x in the sample. EC2 is a virtual machine you start, and it costs money while it runs. Lambda fits a small event call. A long process needs a machine. A role ARN is not in this file.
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
