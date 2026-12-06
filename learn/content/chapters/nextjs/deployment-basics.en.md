---
title: "Deployment basics"
slug: deployment-basics
section: nextjs
code: js
description: "Preview and production are different hosts. NEXT_PUBLIC can go to the client, and PAY_KEY stays on the server. Start happens after the build. The new host does not take traffic before health is ok. A secret does not go into git."
tags: [nextjs, deploy, env, preview]
---

## Introduction

A deploy is the idea to name first. A deploy is taking a built app onto a host so people can open it. Preview is a check host. Production is the host people use. An Amazon shop build prints host:preview, host:production, and rejected for an empty env. A secret such as PAY_KEY stays on the server. NEXT_PUBLIC_SITE can be read in the browser. This file is a concept-model of hosts and names. It does not deploy a real site and it does not invent a company's traffic numbers. When you speak, keep preview separate from production.

Retire this slip before it becomes a habit. PAY_KEY is named NEXT_PUBLIC_PAY_KEY so the browser can charge cards. Anything with the public prefix is shipped in the client bundle and can be read. Keep the key as PAY_KEY on the server. The browser only gets a public site name. Amazon's sample prints client:NEXT_PUBLIC_SITE and server:PAY_KEY. I put secrets on the server. I put only public names in the client bundle.

## 1. Two hosts

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a preview host kept apart from production, and a secret kept on the server. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Two hosts
subtitle: Like Amazon showing how preview stays apart from production
nodes: Branch | Live | Empty
captions: preview | prod | reject
pill: ok | focus
step: 1. Branch | A branch is checked on the preview host. | focus: 0
step: 2. Live | People use the production host. | focus: 1
step: 3. Empty | An empty env is rejected. | focus: 2
:::

### 1.1 Preview

:::steps
title: Preview
subtitle: Like Amazon and Preview
nodes: Branch | Live | Empty
captions: preview | prod | reject
pill: ok | focus
step: 1. Branch | A branch is checked on the preview host. | focus: 0
step: 2. Live | People use the production host. | focus: 1
step: 3. Empty | An empty env is rejected. | focus: 2
:::

Two hosts is the idea to name first. Preview is where you look at a branch. Production is where customers are. An empty env is not a host. Amazon prints host:preview, host:production, and rejected. Do not share a preview URL as the real shop link. Preview can use test keys. Production uses the real server key, still not in the browser. When you speak, keep preview separate from production.

Retire this slip before it becomes a habit. The preview host uses the production payment key so the demo can charge a real card. A branch can be wrong. A real charge from a branch is a real loss. Give preview a test key. Keep the live key on production only. An Amazon preview must not charge a real card. Preview and production are different hosts with different keys.

This file is a concept model, not the real React or Next runtime. Preview and production are different hosts. An empty env is rejected. Read the print as a stand-in for the screen, because CI does not start the framework.

```js DeployHost.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function target(env) {
  if (env === "preview") return "host:preview";
  if (env === "production") return "host:production";
  return "rejected";
}
console.log(target("preview"));
console.log(target("production"));
console.log(target(""));
```

**Expected output**

```output
host:preview
host:production
rejected
```

### 1.2 Build then start

:::steps
title: Build then start
subtitle: Like Amazon and Build then start
nodes: Build | Start | Fail
captions: out | serve | stop
pill: ok | focus
step: 1. Build | Build makes the output. | focus: 0
step: 2. Start | Start serves that output. | focus: 1
step: 3. Fail | A failed build does not start. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Build and start. Build compiles the app into output. Start serves that output. If the build fails, you do not start it. An Amazon deploy waits for a green build before the new host takes traffic. A laptop run is not the same as the host build. The host may use different env. Rollback means the previous good build keeps serving if the new one fails health. When you speak, keep build separate from start.

Say the trap out loud so you can hear it. The team starts the host from uncommitted files because the branch build was red. Nobody can rebuild that host later. The red errors were skipped. Fix the build, then start the output the build produced. An Amazon host should serve a built artifact, not a laptop folder. I start the output of a green build. I do not start a red one.

## 2. Env

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a preview host kept apart from production, and a secret kept on the server. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Env
subtitle: Like Amazon showing how a secret stays out of the client bundle
nodes: Public | Secret | Prefix
captions: site | pay | only
pill: ok | focus
step: 1. Public | NEXT_PUBLIC can go to the client. | focus: 0
step: 2. Secret | PAY_KEY stays on the server. | focus: 1
step: 3. Prefix | Give the prefix only to public names. | focus: 2
:::

### 2.1 The public prefix

:::steps
title: The public prefix
subtitle: Like Amazon and The public prefix
nodes: Public | Secret | Prefix
captions: site | pay | only
pill: ok | focus
step: 1. Public | NEXT_PUBLIC can go to the client. | focus: 0
step: 2. Secret | PAY_KEY stays on the server. | focus: 1
step: 3. Prefix | Give the prefix only to public names. | focus: 2
:::

One case you can retell is enough to show that you understand NEXT_PUBLIC. A name that starts with NEXT_PUBLIC is available in the browser bundle. Every other env name stays on the server. Amazon prints client:NEXT_PUBLIC_SITE and server:PAY_KEY. Assume the client bundle is public. Do not hide a key by hoping nobody looks. Server code can read PAY_KEY. A client component cannot, unless you wrongly add the prefix. When you speak, keep a public name separate from a server name.

Write the wrong move down, then replace it. The payment key gets the public prefix so a client button can call the gateway. The bundle is downloaded by every visitor. Call the gateway from a server action. The browser never sees the key. An Amazon pay button should post to the server, not carry PAY_KEY. NEXT_PUBLIC is for public values. Secrets stay on the server.

This file is a concept model, not the real React or Next runtime. NEXT_PUBLIC can go in the browser bundle. PAY_KEY stays on the server. Read the print as a stand-in for the screen, because CI does not start the framework.

```js EnvPlace.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function envWhere(name) {
  if (name.indexOf("NEXT_PUBLIC_") === 0) return "client:" + name;
  return "server:" + name;
}
console.log(envWhere("NEXT_PUBLIC_SITE"));
console.log(envWhere("PAY_KEY"));
```

**Expected output**

```output
client:NEXT_PUBLIC_SITE
server:PAY_KEY
```

### 2.2 Not in git

:::steps
title: Not in git
subtitle: Like Amazon and Not in git
nodes: Names | Values | Split
captions: example | host | two
pill: ok | focus
step: 1. Names | An example file shows names only. | focus: 0
step: 2. Values | Values are set in the host env. | focus: 1
step: 3. Split | Preview and production hold different values. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Where values live. Commit an example of the names. Set the real values on the host. Preview and production can differ. Amazon's PAY_KEY is a host setting, not a line in the repo. If a secret was committed, rotate it. Deleting the file later does not erase history. Do not paste the key into chat, a ticket, or a screenshot. When you speak, keep the example file separate from the host env.

In review, hunt for this pattern first. The .env file with real keys is committed because the deploy failed without it. The repo is the wrong store. Many people and many tools can read it. Set the values on the host and remove the secret from history by rotating it. An Amazon key in git is a leak even if the folder looks private. I commit names. I set secrets on the host. I rotate a key that was committed.

## 3. Health and rollback

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a preview host kept apart from production, and a secret kept on the server. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: Health and rollback
subtitle: Like Amazon showing how a new build waits before it takes traffic
nodes: Ok | Wait | Quiet
captions: up | hold | no-data
pill: ok | focus
step: 1. Ok | Health says ok when the app is up. | focus: 0
step: 2. Wait | Traffic does not come before ok. | focus: 1
step: 3. Quiet | Health does not show business data. | focus: 2
:::

### 3.1 Health

:::steps
title: Health
subtitle: Like Amazon and Health
nodes: Ok | Wait | Quiet
captions: up | hold | no-data
pill: ok | focus
step: 1. Ok | Health says ok when the app is up. | focus: 0
step: 2. Wait | Traffic does not come before ok. | focus: 1
step: 3. Quiet | Health does not show business data. | focus: 2
:::

A health route is the idea to name first. A health route returns a small ok when the process is ready. Traffic moves to the new host only after that. An Amazon deploy can keep the old host until the new health route says ok. The body is ok, not a list of orders or a password. A failed health check is a reason to keep the old build, not a reason to ignore it. When you speak, keep health separate from the shop page.

Retire this slip before it becomes a habit. The health route prints the database URL so on-call can debug from the browser. That URL is a secret, and the route is public. Return ok or fail. Put details in private logs. An Amazon health page should not reveal connection strings. Health says ok or not. It does not print secrets.

### 3.2 Rollback

:::steps
title: Rollback
subtitle: Like Amazon and Rollback
nodes: Old | New | Data
captions: keep | back | apart
pill: ok | focus
step: 1. Old | On failure the old build stays. | focus: 0
step: 2. New | The new build can be taken back. | focus: 1
step: 3. Data | A database change is not undone by a code rollback. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Rollback. Rollback points traffic back at the previous working build. It does not undo a database migration. If a new Amazon page throws, the previous build can keep serving. Plan migrations so a code rollback still leaves the database usable. Do not invent a deploy time or an error rate. Say the rule: health first, then traffic. When you speak, keep the old build separate from a migration.

Say the trap out loud so you can hear it. The team deletes a column and says rollback will bring the data back. The code rollback serves old files. The deleted rows are already gone. Ship a migration that can run beside the old code, then remove the column later. An Amazon order column should not vanish in the same minute as a risky page. Code rollback restores the previous build. It does not restore deleted data.

## 4. How to say it

:::company
name: Amazon
url: https://www.amazon.com
hi: Amazon ki public site https://www.amazon.com/ product price aur add-to-cart button dikhati hai. Is chapter ke numbers lesson values hain, Amazon ka private data nahi.
en: Amazon's public site at https://www.amazon.com/ shows a product price and an add-to-cart button. In this lesson, it handles a preview host kept apart from production, and a secret kept on the server. The numbers in this chapter are lesson values, not private data from Amazon.
:::

:::steps
title: How to say it
subtitle: Like Amazon showing how to say a deploy in three points
nodes: Hosts | Secret | Health
captions: two | server | first
pill: ok | focus
step: 1. Hosts | Preview and production are different. | focus: 0
step: 2. Secret | The secret stays on the server. | focus: 1
step: 3. Health | Traffic comes after health. | focus: 2
:::

### 4.1 Three points

:::steps
title: Three points
subtitle: Like Amazon and Three points
nodes: Hosts | Secret | Health
captions: two | server | first
pill: ok | focus
step: 1. Hosts | Preview and production are different. | focus: 0
step: 2. Secret | The secret stays on the server. | focus: 1
step: 3. Health | Traffic comes after health. | focus: 2
:::

One case you can retell is enough to show that you understand Three points. Name the two hosts, say where the secret lives, and say traffic waits for health. Amazon's two files show the hosts and the env prefix. Do not quote a company's deploy count or uptime. Mention rollback does not undo a migration. When you speak, keep health separate from traffic.

Write the wrong move down, then replace it. The answer says the site is live because it ran on a laptop. The laptop is not the production host and may not have the host env. Say the build is green on the host, health is ok, then traffic moves. An Amazon page on a laptop is not the shop customers open. I ship a green build to the right host, with secrets on the server, after health is ok.

### 4.2 The model

:::steps
title: The model
subtitle: Like Amazon and The model
nodes: Names | Host | Comment
captions: only | real | model
pill: ok | focus
step: 1. Names | The model only prints names. | focus: 0
step: 2. Host | A real host is a different system. | focus: 1
step: 3. Comment | The comment says concept-model. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The stand-in. The stand-in labels preview, production, and where a name lives. It does not upload a build. DeployHost.js and EnvPlace.js are the Amazon lesson. PAY_KEY in the sample is a name, not a real secret. On a real host, set the value in the env store and never print it. When you speak, keep the model separate from a live deploy.

In review, hunt for this pattern first. host:production is described as a real Amazon region and a real uptime. It is a lesson label. Say which host you mean. Do not invent metrics. Amazon is the picture of a shop that has preview and production. The prints are lesson labels for hosts and env names, not a live deploy.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Preview is a check host. Production is the host people use. | An empty env is not a host.
line: NEXT_PUBLIC can be read in the browser. PAY_KEY stays on the server. | The public prefix never goes on a secret.
line: I start the output of a green build. | A red build does not start.
line: Traffic moves after the health route says ok. | Health does not print a password.
line: I commit env names. I set values on the host. | A key that was committed should be rotated.
line: Rollback returns to the previous build. It does not restore deleted rows. | A migration has a separate plan.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Two hosts.** Two hosts is the idea to name first. Preview is where you look at a branch. Production is where customers are. An empty env is not a host. Amazon prints host:preview, host:production, and rejected. Do not share a preview URL as the real shop link. Preview can use test keys. Production uses the real server key, still not in the browser. When you speak, keep preview separate from production.
- **2. Env.** One case you can retell is enough to show that you understand NEXT_PUBLIC. A name that starts with NEXT_PUBLIC is available in the browser bundle. Every other env name stays on the server. Amazon prints client:NEXT_PUBLIC_SITE and server:PAY_KEY. Assume the client bundle is public. Do not hide a key by hoping nobody looks. Server code can read PAY_KEY. A client component cannot, unless you wrongly add the prefix. When you speak, keep a public name separate from a server name.
- **3. Health and rollback.** A health route is the idea to name first. A health route returns a small ok when the process is ready. Traffic moves to the new host only after that. An Amazon deploy can keep the old host until the new health route says ok. The body is ok, not a list of orders or a password. A failed health check is a reason to keep the old build, not a reason to ignore it. When you speak, keep health separate from the shop page.
- **4. How to say it.** One case you can retell is enough to show that you understand Three points. Name the two hosts, say where the secret lives, and say traffic waits for health. Amazon's two files show the hosts and the env prefix. Do not quote a company's deploy count or uptime. Mention rollback does not undo a migration. When you speak, keep health separate from traffic.

## Practice Questions

1. What is the difference between preview and production?

:::answer
**Answer:** Preview is a host for one branch where you check the work. Production is the host people use.

1. preview is host:preview.
2. production is host:production.
3. An empty env is rejected.

**Edges:** Do not turn a preview URL into a public marketing link.
:::

2. Where does PAY_KEY stay?

:::answer
**Answer:** A name that starts with NEXT_PUBLIC can go in the client bundle. Other names stay on the server.

1. NEXT_PUBLIC_SITE is client.
2. PAY_KEY is server.
3. Do not give a secret the public prefix.

**Edges:** The client bundle can be read, so the key is not there.
:::

3. What is the difference between build and start?

:::answer
**Answer:** Build makes the output. Start serves that output. Do not start a failed build.

1. Build runs first.
2. Start runs after it.
3. The previous good build can be the rollback.

**Edges:** Running on a laptop is not proof of production.
:::

4. What does a health check do?

:::answer
**Answer:** A health route says ok only after the app has started, so traffic does not arrive before that.

1. The route returns a small ok.
2. On failure the old host keeps the traffic.
3. The health page does not show business data.

**Edges:** The health check does not print a database password.
:::

5. Why is the env file not in git?

:::answer
**Answer:** Many people can read the repo. The secret stays in the host env store and is not committed in a file.

1. An example file can show names, not values.
2. PAY_KEY is set on the host.
3. Preview and production can hold different values.

**Edges:** A key pasted into chat is a leak too.
:::

6. What does rollback mean?

:::answer
**Answer:** Rollback means going back to the previous working build so people's pages do not stay broken.

1. The new build takes traffic only when health is ok.
2. On failure the old build stays.
3. A database change is a separate thought. A code rollback does not undo it.

**Edges:** A migration that deletes data will not come back from a code rollback.
:::

## Assignment

Write one small file yourself today and run it. Print the host for three env values: preview, production, and empty. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Amazon. It is your practice, so do not invent a private number.

## Q&A

:::qa
Why not treat every branch as production?
---
The direct answer is this. Preview is a host for one branch where you check the work. Production is the host people use. preview is host:preview. A small Amazon scene makes the point concrete. production is host:production. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not turn a preview URL into a public marketing link. It matters because a later review gets stuck on this part. An empty env is rejected. If that part is missing, the happy path still sounds fine and the review fails later. Go to production only when the branch is ready.
:::

:::qa
What does NEXT_PUBLIC mean?
---
The direct answer is this. A name that starts with NEXT_PUBLIC can go in the client bundle. Other names stay on the server. NEXT_PUBLIC_SITE is client. A small Amazon scene makes the point concrete. PAY_KEY is server. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. The client bundle can be read, so the key is not there. It matters because a later review gets stuck on this part. Do not give a secret the public prefix. If that part is missing, the happy path still sounds fine and the review fails later. When the value is a secret, keep the server name.
:::

:::qa
Why not start when the build failed?
---
The direct answer is this. Build makes the output. Start serves that output. Do not start a failed build. Build runs first. A small Amazon scene makes the point concrete. Start runs after it. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Running on a laptop is not proof of production. It matters because a later review gets stuck on this part. The previous good build can be the rollback. If that part is missing, the happy path still sounds fine and the review fails later. Start when the build is green.
:::

:::qa
What does a new host show before it takes traffic?
---
The direct answer is this. A health route says ok only after the app has started, so traffic does not arrive before that. The route returns a small ok. A small Amazon scene makes the point concrete. On failure the old host keeps the traffic. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. The health check does not print a database password. It matters because a later review gets stuck on this part. The health page does not show business data. If that part is missing, the happy path still sounds fine and the review fails later. When a new deploy goes out, wait for health to be green.
:::

:::qa
Why is it wrong to commit a secret into the repo?
---
The direct answer is this. Many people can read the repo. The secret stays in the host env store and is not committed in a file. An example file can show names, not values. A small Amazon scene makes the point concrete. PAY_KEY is set on the host. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A key pasted into chat is a leak too. It matters because a later review gets stuck on this part. Preview and production can hold different values. If that part is missing, the happy path still sounds fine and the review fails later. When the value is a secret, keep it in the host env.
:::

:::qa
Where does traffic go if the new build breaks?
---
The direct answer is this. Rollback means going back to the previous working build so people's pages do not stay broken. The new build takes traffic only when health is ok. A small Amazon scene makes the point concrete. On failure the old build stays. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A migration that deletes data will not come back from a code rollback. It matters because a later review gets stuck on this part. A database change is a separate thought. A code rollback does not undo it. If that part is missing, the happy path still sounds fine and the review fails later. When you change the schema, write the rollback plan separately.
:::

