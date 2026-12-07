---
title: "State management"
slug: state-management
section: frontend-system-design
code: js
description: "What only one place reads stays local. What two screens read is lifted. A rare value such as theme can be context. The fare belongs to the server, and a draft belongs to the client. A city can live in the URL. Two copies disagree."
tags: [state, context, url, server]
---

## Introduction

State ownership is the idea to name first. State ownership means deciding which place holds a value so every reader sees the same thing. An Uber screen prints local for an open panel, lifted for pickup, and context for theme. The fare is server state. A draft address is client state. A secret is rejected, not stored as state. A city can live in the URL so a refresh keeps it. Do not put a panel flag or a token in the query. When you speak, keep one owner separate from a second copy.

Retire this slip before it becomes a habit. The map and the list each keep a pickup, so they show two different corners. There were two owners. Lift pickup to the shared parent, or read it from the server. Uber should show one pickup on the map and in the list. One value has one owner. The other screen reads it.

## 1. Who holds it

### 1.1 Three owners

Where it lives is the idea to name first. Local state is read in one place. Lifted state is read by siblings. Context is for a rare value read in many places. Uber prints local, lifted, and context. Do not put pickup in context just to avoid props. Props are clearer for two screens. A value that changes on every map move is a poor context value. When you speak, keep lifted state separate from context.

Retire this slip before it becomes a habit. Every field goes into one context, including the open panel and the fare. A change to the panel rerenders every reader of that context. Keep open local, pickup lifted, theme in context, and fare on the server. An Uber panel should not rerender the whole trip tree. I pick the smallest owner. Context is for rare, widely read values.

This file is plain Node. Whether a panel is open is local. Pickup is lifted because two screens read it. Theme is context. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js StateOwner.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function owner(kind) {
  if (kind === "open") return "local";
  if (kind === "pickup") return "lifted";
  if (kind === "theme") return "context";
  return "rejected";
}
console.log(owner("open"));
console.log(owner("pickup"));
console.log(owner("theme"));
```

**Expected output**

```output
local
lifted
context
```

### 1.2 The URL

Give the picture a name before you touch the tools. The name is URL state. URL state is for a value you want to share or keep across refresh, such as a city. It is not for a panel or a secret. An Uber city link can reopen the same area. The query is visible in history and in logs. Do not put a token there. A pickup id can be in the URL if support needs the link. The fare still comes from the server. When you speak, keep the URL separate from memory.

Say the trap out loud so you can hear it. The access token is stored in the query so refresh keeps the session. The query is copied into logs, chats, and history. Keep the session in a safe cookie or memory. Put only a public city in the URL. An Uber link can name a city and must not carry a token. The URL holds shareable facts. It does not hold secrets.

## 2. Server or client

### 2.1 The source

One case you can retell is enough to show that you understand Server state. Server state is a fact the server decides, such as the fare. Client state is a draft the server has not accepted. Uber prints server, client, and rejected. After the server replies, replace the client guess with that reply. A secret is not a state field you render. When you speak, keep server state separate from a draft.

Write the wrong move down, then replace it. The client fare is shown as final after the rider moves the pin. The server had not priced the new pickup. Show the draft pin locally and wait for the server fare. Uber should not charge a fare the server did not return. The pin can be a draft. The fare stays server state.

This file is plain Node. The fare comes from the server. A draft stays on the client. A secret is not state. The comment states the compile-time idea, and the print is the runtime result, so match the two.

```js StateSource.js run
"use strict";
// Runnable Node model. Comments name the compile-time idea. Printed lines are the runtime result.
function source(kind) {
  if (kind === "fare") return "server";
  if (kind === "draft") return "client";
  return "rejected";
}
console.log(source("fare"));
console.log(source("draft"));
console.log(source("secret"));
```

**Expected output**

```output
server
client
rejected
```

### 2.2 Optimistic

Start with the definition, then place it on a real screen. This definition is An optimistic update. An optimistic update shows a guess now and corrects it when the server replies. Failure rolls back. Uber can show a selected car immediately and correct the fare when the server answers. Do not optimistic-update a payment as success. Keep the request id so a late reply does not overwrite a newer guess. When you speak, keep a guess separate from the server reply.

In review, hunt for this pattern first. A late fare for the old pin overwrites the new pin. The reply was not matched to the latest request. Ignore a reply whose id is older than the current pin. An Uber map should keep the latest pin, not the late fare for the previous one. I show a guess, then I trust the matching server reply.

## 3. One owner

### 3.1 Disagree

One owner is the idea to name first. If two places can change a copy, they will disagree. Pick one owner and let everyone else read. Uber's map and list should both read the lifted pickup. A derived label, such as a formatted fare, is not a second owner. Compute it. When you cannot tell the owner, the design is not ready. When you speak, keep the owner separate from a copy.

Retire this slip before it becomes a habit. The list edits its own pickup and the map never hears it. The write did not go to the shared owner. Send the write to the parent or the server, then both views read the result. An Uber list tap should move the same pin the map shows. Writes go to the owner. Readers do not keep a private copy.

### 3.2 Derived

Give the picture a name before you touch the tools. The name is Derived data. Store the fact, such as the fare number. Compute the label, such as the formatted string, when you render. Uber can store the fare from the server and format it in the view. If both the number and the string are stored, one of them will be stale. The same rule applies to a count of stops. Store the stops, compute the count. When you speak, keep the fact separate from the label.

Say the trap out loud so you can hear it. The formatted fare is stored, then the number changes and the label stays old. Two fields described one fact. Store the number. Format it at render. An Uber price label should come from the latest server number. I store facts. I compute labels.

## 4. How to say it

### 4.1 Three points

One case you can retell is enough to show that you understand Three points. Name the owner, name the server fact, and name what is allowed in the URL. Uber's two files cover the owner and the source. Say why theme is context and pickup is not. Mention a late reply if they ask about a moving pin. When you speak, keep the owner separate from the source.

Write the wrong move down, then replace it. The answer names a library before it names the owner. The library does not decide who owns the pickup. Start with local, lifted, context, or server. An Uber answer can be complete without a library name. I name the owner first. A library is optional.

### 4.2 The model

Start with the definition, then place it on a real screen. This definition is The model. The files label where a value lives. They do not render a map. StateOwner.js and StateSource.js are the Uber lesson. local is a lesson word, not a framework API call. In the app, the same choice becomes component state, a parent, context, or a server response. When you speak, keep the label separate from a map.

In review, hunt for this pattern first. lifted is described as a real Uber internal store. It is a lesson label. Say one pickup, one owner. Do not invent their architecture. Uber is the picture of a map and a list that must agree. The prints are lesson labels for ownership, not a live trip.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: One place reads local state. Two screens need a lifted value. | An open panel does not need to move upward.
line: Context fits a rare value such as theme, not a moving pin. | Every click can make context heavy.
line: The fare is server state. A draft pin is client state. | A secret is not a state field.
line: A city can live in the URL. A token cannot. | The query shows up in logs.
line: An optimistic guess waits for the matching server reply. | An old reply does not overwrite the new pin.
line: I store the fare number and I compute the label. | Two stored copies drift.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Who holds it.** Where it lives is the idea to name first. Local state is read in one place. Lifted state is read by siblings. Context is for a rare value read in many places. Uber prints local, lifted, and context. Do not put pickup in context just to avoid props. Props are clearer for two screens. A value that changes on every map move is a poor context value. When you speak, keep lifted state separate from context.
- **2. Server or client.** One case you can retell is enough to show that you understand Server state. Server state is a fact the server decides, such as the fare. Client state is a draft the server has not accepted. Uber prints server, client, and rejected. After the server replies, replace the client guess with that reply. A secret is not a state field you render. When you speak, keep server state separate from a draft.
- **3. One owner.** One owner is the idea to name first. If two places can change a copy, they will disagree. Pick one owner and let everyone else read. Uber's map and list should both read the lifted pickup. A derived label, such as a formatted fare, is not a second owner. Compute it. When you cannot tell the owner, the design is not ready. When you speak, keep the owner separate from a copy.
- **4. How to say it.** One case you can retell is enough to show that you understand Three points. Name the owner, name the server fact, and name what is allowed in the URL. Uber's two files cover the owner and the source. Say why theme is context and pickup is not. Mention a late reply if they ask about a moving pin. When you speak, keep the owner separate from the source.
- **5. Edge.** Lift it later if two screens need it.

## Practice Questions

1. When is local state enough?

:::answer
**Answer:** If only one component reads it, the state stays local. An open panel is not needed by another screen.

1. open is local.
2. Another screen does not read it.
3. Sending it upward can cause extra renders.

**Edges:** Lift it later if two screens need it.
:::

2. When do you need lifted state?

:::answer
**Answer:** When two screens read one value, the state lives in their shared parent. Pickup is lifted.

1. pickup is lifted.
2. The map and the list see the same value.
3. Keeping a copy apart makes them disagree.

**Edges:** If the parent grows large, keep the value's name clear.
:::

3. When do you use context?

:::answer
**Answer:** Context is for a value many screens read and that changes rarely, such as theme. It is not for pickup.

1. theme is context.
2. A value that changes on every click is heavy in context.
3. Props are fine when only two screens are involved.

**Edges:** A context update can render that tree again.
:::

4. What is the difference between server state and client state?

:::answer
**Answer:** The fare belongs to the server because that is what decides the price. A draft belongs to the client because the server has not seen it yet.

1. fare is server.
2. draft is client.
3. secret is rejected.

**Edges:** A client copy can show an old fare.
:::

5. When is URL state useful?

:::answer
**Answer:** Something that should survive share or refresh can live in the URL, such as the city. Whether a panel is open does not.

1. The city can stay in the URL.
2. A refresh brings that city back.
3. An open panel makes the URL noisy.

**Edges:** Do not put a secret in the query.
:::

6. What bug comes from two copies?

:::answer
**Answer:** If each has its own copy, an update does not reach the other. There should be one owner.

1. One owner is lifted or the server.
2. The other place only reads.
3. A write updates that same owner.

**Edges:** Match an optimistic copy to the server reply.
:::

## Assignment

Write one small file yourself today and run it. Print the owners for open, pickup, and theme. The labels should be local, lifted, and context. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Uber. It is your practice, so do not invent a private number.

## Q&A

:::qa
Why not send whether a panel is open upward?
---
The direct answer is this. If only one component reads it, the state stays local. An open panel is not needed by another screen. open is local. A small Uber scene makes the point concrete. Another screen does not read it. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Lift it later if two screens need it. It matters because a later review gets stuck on this part. Sending it upward can cause extra renders. If that part is missing, the happy path still sounds fine and the review fails later. When only one place reads it, keep it local.
:::

:::qa
How do the map and the list both read the pickup?
---
The direct answer is this. When two screens read one value, the state lives in their shared parent. Pickup is lifted. pickup is lifted. A small Uber scene makes the point concrete. The map and the list see the same value. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. If the parent grows large, keep the value's name clear. It matters because a later review gets stuck on this part. Keeping a copy apart makes them disagree. If that part is missing, the happy path still sounds fine and the review fails later. When two places show the same thing, lift it.
:::

:::qa
Why not pass theme through props on every screen?
---
The direct answer is this. Context is for a value many screens read and that changes rarely, such as theme. It is not for pickup. theme is context. A small Uber scene makes the point concrete. A value that changes on every click is heavy in context. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A context update can render that tree again. It matters because a later review gets stuck on this part. Props are fine when only two screens are involved. If that part is missing, the happy path still sounds fine and the review fails later. When the value is rare and needed in many places, consider context.
:::

:::qa
Why not treat the fare as a client copy?
---
The direct answer is this. The fare belongs to the server because that is what decides the price. A draft belongs to the client because the server has not seen it yet. fare is server. A small Uber scene makes the point concrete. draft is client. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A client copy can show an old fare. It matters because a later review gets stuck on this part. secret is rejected. If that part is missing, the happy path still sounds fine and the review fails later. When the price matters, keep the server as the source.
:::

:::qa
Why not leave the selected city only in memory?
---
The direct answer is this. Something that should survive share or refresh can live in the URL, such as the city. Whether a panel is open does not. The city can stay in the URL. A small Uber scene makes the point concrete. A refresh brings that city back. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not put a secret in the query. It matters because a later review gets stuck on this part. An open panel makes the URL noisy. If that part is missing, the happy path still sounds fine and the review fails later. When you need to send a link, use the URL.
:::

:::qa
Why can the map and the list show different pickups?
---
The direct answer is this. If each has its own copy, an update does not reach the other. There should be one owner. One owner is lifted or the server. A small Uber scene makes the point concrete. The other place only reads. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Match an optimistic copy to the server reply. It matters because a later review gets stuck on this part. A write updates that same owner. If that part is missing, the happy path still sounds fine and the review fails later. When two screens disagree, look for the owner.
:::

