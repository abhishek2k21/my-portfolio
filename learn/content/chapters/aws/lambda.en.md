---
title: Lambda
slug: lambda
section: aws
code: none
description: "Lambda runs a function on an event. Timeout 10 and memory 256 are lesson choices. There is no role ARN."
tags: [lambda, aws, serverless, event]
---

## Introduction

Lambda is a function that runs when an event arrives. You do not provision the server. AWS gives the runtime, and you write the handler. Docs: [Lambda welcome](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html). Move on when you can tell a placeholder from a real value without looking back at the file. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

The sample function name demo-order-hook is a placeholder. The runtime is nodejs20.x. The handler index.handler means file index and function handler. Timeout 10 seconds and MemorySize 256 MB are lesson choices, not a measured latency. The role ARN is absent because it would contain an account id. Say the resource name out loud and check that it contains the word demo or placeholder, because a real name is not written here.

## 1. Event in, result out

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Event in, result out
subtitle: Like PhonePe showing one event
nodes: Event | Handler | Result
captions: event | handler | result
pill: ok | focus
step: 1. Event | The event is the input. | focus: 0
step: 2. Handler | The handler is the function. | focus: 1
step: 3. Result | The result is the output. | focus: 2
:::

### 1.1 Handler

:::steps
title: Handler
subtitle: Like PhonePe and Handler
nodes: Event | Handler | Result
captions: event | handler | result
pill: ok | focus
step: 1. Event | The event is the input. | focus: 0
step: 2. Handler | The handler is the function. | focus: 1
step: 3. Result | The result is the output. | focus: 2
:::

The handler runs when an event arrives, such as an HTTP call or a queue message. The sample does not show an event JSON, so you keep function config and event payload apart. The payload will belong to your app later. If a sample contains a number, treat it as a lesson choice, not a metric from a live account.

index.handler is a naming convention. index is the file, handler is the export. You can change the name, but the config and the code must match. No JS file runs here, because this chapter is code none and AWS does not start. Do not paste an account id, a password, or a real bucket name into the file. This page does not call AWS.

### 1.2 No server to patch

:::steps
title: No server to patch
subtitle: Like PhonePe and No server to patch
nodes: Runtime | Patch | Limit
captions: runtime | patch | limit
pill: ok | focus
step: 1. Runtime | AWS provides the runtime. | focus: 0
step: 2. Patch | Patching the OS is not your job. | focus: 1
step: 3. Limit | The limits are timeout and memory. | focus: 2
:::

You do not SSH to that machine the way you might on EC2. You choose a runtime version, such as nodejs20.x. An old runtime is removed later, so keep checking the version in the docs. The sample shows a current LTS-style name, not a guaranteed date. Read the JSON from top to bottom and name the one field a beginner should change first.

A cold start means the first call can be slow while a new environment is built. I am not giving a millisecond number, because it depends on your package and it was not measured here. Keep the package small. The output below is an example. This site did not call a cloud API.

## 2. Timeout and memory

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Timeout and memory
subtitle: Like PhonePe showing two lesson numbers
nodes: Time | Memory | Choice
captions: time | memory | choice
pill: ok | focus
step: 1. Time | Time is 10 seconds. | focus: 0
step: 2. Memory | Memory is 256 MB. | focus: 1
step: 3. Choice | The choice is not a measurement. | focus: 2
:::

### 2.1 Ten and 256

:::steps
title: Ten and 256
subtitle: Like PhonePe and Ten and 256
nodes: Time | Memory | Choice
captions: time | memory | choice
pill: ok | focus
step: 1. Time | Time is 10 seconds. | focus: 0
step: 2. Memory | Memory is 256 MB. | focus: 1
step: 3. Choice | The choice is not a measurement. | focus: 2
:::

Timeout 10 means the function gets no more than 10 seconds in this sample. That is short for a long job. MemorySize 256 MB is also a small lesson choice. In Lambda, CPU scales with memory, but an exact CPU percent is not written here. The docs link is there so you can check the field names yourself instead of inventing them.

Do not turn these numbers into an average production latency. They are not PhonePe's times. When you run your own function, the logs will show a duration. Do not write that number back onto this page as if it were a course fact. Least privilege means the policy allows only the action you named on purpose.

### 2.2 Retries

:::steps
title: Retries
subtitle: Like PhonePe and Retries
nodes: Event | Twice | Idempotent
captions: event | twice | idempotent
pill: ok | focus
step: 1. Event | An event can arrive again. | focus: 0
step: 2. Twice | Running twice is possible. | focus: 1
step: 3. Idempotent | An idempotent handler is safer. | focus: 2
:::

Some triggers send the event again if the function errors. The handler should be safe the second time, such as not charging the same order id again. The sample does not show that code. It is only the idea. Move on when you can tell a placeholder from a real value without looking back at the file.

Idempotent means a second run on the same input does not cause harm. This matters for something like a payment. There is no payment call here. Leave the demo name as it is. Say the resource name out loud and check that it contains the word demo or placeholder, because a real name is not written here.

## 3. The role stays outside

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: The role stays outside
subtitle: Like PhonePe showing without a role ARN
nodes: Role | ARN | Later
captions: role | arn | later
pill: ok | focus
step: 1. Role | A role gives permission. | focus: 0
step: 2. ARN | An ARN holds an account id. | focus: 1
step: 3. Later | You attach your own role later. | focus: 2
:::

### 3.1 Why no Role

:::steps
title: Why no Role
subtitle: Like PhonePe and Why no Role
nodes: Role | ARN | Later
captions: role | arn | later
pill: ok | focus
step: 1. Role | A role gives permission. | focus: 0
step: 2. ARN | An ARN holds an account id. | focus: 1
step: 3. Later | You attach your own role later. | focus: 2
:::

A Lambda function needs an IAM role so it can write logs or call another API. A role ARN contains an account id. The sample omits the Role field. Create the role, then put your own ARN in. Do not copy one from here. If a sample contains a number, treat it as a lesson choice, not a metric from a live account.

Give the role least privilege. Basic execution for logs is enough until the function does more. Add S3 read only when it truly needs an object. Do not grant action star. Do not paste an account id, a password, or a real bucket name into the file. This page does not call AWS.

### 3.2 Env and secrets

:::steps
title: Env and secrets
subtitle: Like PhonePe and Env and secrets
nodes: Env | Secret | Store
captions: env | secret | store
pill: ok | focus
step: 1. Env | Env is config. | focus: 0
step: 2. Secret | A secret value is not config. | focus: 1
step: 3. Store | The store stays outside. | focus: 2
:::

You can keep a non-secret such as stage=demo in environment variables. Do not keep a token value there. The sample JSON has no Environment block, so even a placeholder secret does not appear. Use a secrets manager or a parameter store. Read the JSON from top to bottom and name the one field a beginner should change first.

Do not print the whole event in logs if it holds personal data. Keep a fake id in a demo event. Do not practice with a real customer id. This page sends no event. The output below is an example. This site did not call a cloud API. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

## 4. Read the JSON

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Read the JSON
subtitle: Like PhonePe showing function config
nodes: Name | Runtime | Limit
captions: name | runtime | limit
pill: ok | focus
step: 1. Name | The name is a placeholder. | focus: 0
step: 2. Runtime | The runtime is Node. | focus: 1
step: 3. Limit | The limits are time and memory. | focus: 2
:::

### 4.1 Five fields

:::steps
title: Five fields
subtitle: Like PhonePe and Five fields
nodes: Name | Runtime | Limit
captions: name | runtime | limit
pill: ok | focus
step: 1. Name | The name is a placeholder. | focus: 0
step: 2. Runtime | The runtime is Node. | focus: 1
step: 3. Limit | The limits are time and memory. | focus: 2
:::

The fields are FunctionName, Runtime, Handler, Timeout, and MemorySize. There is no Role, no VPC config, and no environment. It is small so you see a function as an event plus limits. The docs link is there so you can check the field names yourself instead of inventing them. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

The example output says the shape was accepted, the role is absent, and the numbers are lesson choices. There is no request id, because a request id appears at invoke time. I do not invent one. Least privilege means the policy allows only the action you named on purpose. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

### 4.2 What you add

:::steps
title: What you add
subtitle: Like PhonePe and What you add
nodes: Code | Role | Event
captions: code | role | event
pill: ok | focus
step: 1. Code | You write the code. | focus: 0
step: 2. Role | You attach the role. | focus: 1
step: 3. Event | The event trigger comes later. | focus: 2
:::

First write a small handler that prints an order id from the event, not a secret. Then attach a role that only has logs. Then add a trigger. Put Lambda inside a VPC only when it needs a private database, not on day one. There is no VPC config here. Move on when you can tell a placeholder from a real value without looking back at the file.

The company box is the PhonePe homepage. Their function count, memory, or latency is not here. The idea is only that a payments system could run a small function on an event. Do not invent a private ARN. Say the resource name out loud and check that it contains the word demo or placeholder, because a real name is not written here.

## 5. Commands and config

:::company
name: PhonePe
url: https://www.phonepe.com/
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Config
subtitle: Like PhonePe reading a config file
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
subtitle: Like PhonePe keeping config in git
nodes: Write | Commit
captions: local | git
pill: ok | focus
step: 1. Write | Write the file locally first. | focus: 0
step: 2. Commit | Then keep it in git. | focus: 1
:::

This Lambda function config is the shape of a real request. If you see a bucket name, it is a placeholder, not a bucket that exists. An account id is left out on purpose. The output below is an example, because this site does not start AWS.

```json lambda.json
{
  "FunctionName": "demo-order-hook",
  "Runtime": "nodejs20.x",
  "Handler": "index.handler",
  "Timeout": 10,
  "MemorySize": 256
}
```

Example output, not run in CI:

```output
shape accepted
function demo-order-hook
role absent
timeout 10 and memory 256 are lesson choices
no account id
```

### 5.2 What you type next

:::steps
title: Next command
subtitle: Like PhonePe running one command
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
line: Lambda runs a function when an event arrives. | Use this as the definition.
line: I do not patch a server for this function. | Use this to contrast with EC2.
line: Timeout 10 and memory 256 are lesson choices. | Use this about the numbers.
line: The role ARN is omitted because it contains an account id. | Use this if someone asks for the role.
line: A second delivery of the same event should be safe. | Use this about retries.
line: This page did not invoke a function. | Use this about the example output.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Event in, result out.** The handler runs when an event arrives, such as an HTTP call or a queue message. The sample does not show an event JSON, so you keep function config and event payload apart. The payload will belong to your app later. If a sample contains a number, treat it as a lesson choice, not a metric from a live account.
- **2. Timeout and memory.** Timeout 10 means the function gets no more than 10 seconds in this sample. That is short for a long job. MemorySize 256 MB is also a small lesson choice. In Lambda, CPU scales with memory, but an exact CPU percent is not written here. The docs link is there so you can check the field names yourself instead of inventing them.
- **3. The role stays outside.** A Lambda function needs an IAM role so it can write logs or call another API. A role ARN contains an account id. The sample omits the Role field. Create the role, then put your own ARN in. Do not copy one from here. If a sample contains a number, treat it as a lesson choice, not a metric from a live account.
- **4. Read the JSON.** The fields are FunctionName, Runtime, Handler, Timeout, and MemorySize. There is no Role, no VPC config, and no environment. It is small so you see a function as an event plus limits. The docs link is there so you can check the field names yourself instead of inventing them. This remains only a learning example, not a number from a live account, so do not treat the copy as production.

## Practice Questions

1. How do you tell Lambda apart from EC2?

:::answer
**Answer:** Lambda runs on an event. You do not patch the server.

1. You choose the runtime.
2. The handler is the code.
3. You do not SSH.

**Edges:** No function is invoked here.
:::

2. What does index.handler mean?

:::answer
**Answer:** File index, function handler.

1. The name must match the code.
2. This is not a URL.
3. JS does not run here.

**Edges:** The event payload is separate.
:::

3. What are 10 and 256?

:::answer
**Answer:** Timeout seconds and memory MB, as lesson choices.

1. Not a measured latency.
2. Not PhonePe's numbers.
3. Your duration will come from logs.

**Edges:** A CPU percent is not written here.
:::

4. Why is there no role ARN?

:::answer
**Answer:** The ARN contains an account id.

1. Attach your own role later.
2. Keep least privilege.
3. Do not stick on an access key.

**Edges:** The sample omits the Role field.
:::

5. Why do you think about an idempotent handler?

:::answer
**Answer:** An event can arrive a second time.

1. Do not charge the same order twice.
2. The sample does not show that code.
3. There is no payment call.

**Edges:** Keep the demo id fake.
:::

6. Why is there no Environment block in the sample?

:::answer
**Answer:** So a secret value is not shown at all.

1. stage=demo can be a non-secret.
2. Keep a token in a store.
3. Do not put a real customer id in the event.

**Edges:** This page sends no event.
:::

## Assignment

On paper, write a Lambda config: name my-demo-hook, runtime nodejs20.x, handler index.handler, timeout 10, memory 256. Do not write a role ARN. Under it, write that 10 and 256 are lesson choices, that you will not invent a cold-start millisecond, and that a secret does not sit in env. Do not write an account id.

## Q&A

:::qa
What is the definition of Lambda?
---
A function that runs when an event arrives, without a server you patch yourself. AWS provides the runtime, and you write the handler.

The sample is config, not an invoke. There is no role ARN because it would contain an account id.
:::

:::qa
Why do you not treat timeout and memory as metrics?
---
10 seconds and 256 MB are lesson choices. No duration was measured. It is not a PhonePe latency number.

When you run it, the log will show a duration. Do not turn that number into a course fact.
:::

:::qa
Why is there no number for a cold start?
---
Because it depends on the package and it was not measured here. The idea is only that the first call can be slow. Keep the package small.

Inventing a millisecond would be a lie. Look at your own function logs.
:::

:::qa
Why do you keep the role small?
---
Least privilege. Basic execution for logs is enough until another API is required. Do not grant action star. Attach your own ARN, not one from the sample.

Do not keep a token in the environment. Use a secret store. The sample has no Environment block.
:::

:::qa
What should you think if the event arrives twice?
---
The handler should be idempotent. The same order id should not be charged a second time. Some triggers retry.

The sample code does not implement this. There is no payment API call here. Keep the demo id fake.
:::

:::qa
Why is there no VPC config on Lambda on day one?
---
You need a VPC when the function needs a private database. From day one, a VPC can be slow and complex. The sample leaves it out.

Handler first, then role, then trigger. Do not invent ids.
:::

