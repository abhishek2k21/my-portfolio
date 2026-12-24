---
title: Effects
slug: effects
section: react
code: js
description: "An effect runs after paint so a subscription or timer can stay in sync, and it can return a cleanup. Rules of hooks: top level, same order, only from a component or a custom hook."
tags: [react, effect, useEffect, rules-of-hooks]
---

## Introduction

An effect is code that runs after the screen has painted, keeping your component in step with external systems such as timers, subscriptions, or network calls—and it can return a cleanup function. A WhatsApp chat subscribes after the message thread is on screen, and our sample prints `subscribe,cleanup` as that work starts and stops. If work is triggered by a user click, it belongs in an event handler; if it syncs the screen with the outside world after paint, it belongs in `useEffect`. Keep effects distinct from event handlers.

Never start a subscription during render, because every re-render will open another socket. Render must stay a pure UI description—side effects during render run far more often than you expect. Place the `subscribe` call inside `useEffect` and return a cleanup function that closes the socket.

## 1. After paint

### 1.1 The effect definition

`useEffect` registers a function that React executes after the browser has painted, not while the component is returning its UI description. A WhatsApp thread paints the messages first, then the effect subscribes (`subscribe` in our sample). Our Node model runs the effect immediately so the output is visible, whereas real React waits until after paint. Network requests, timers, and subscriptions belong in effects; computing display text belongs in render.

Avoid calling `setState` unconditionally inside an effect with no dependency plan, or you will trigger an infinite loop: state updates cause a re-render, which runs the effect again, which updates state again. Only update state when external data has actually changed, and list your real dependencies accurately.

This file is a concept model, not the real React or Next runtime. The effect subscribes and returns a cleanup function. Read the print as a stand-in for the screen, because CI does not start the framework.

```js ChatEffect.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
const log = [];
function useEffect(effect) {
  const cleanup = effect();
  return function stop() {
    if (typeof cleanup === "function") cleanup();
  };
}
const stop = useEffect(() => {
  log.push("subscribe");
  return () => log.push("cleanup");
});
stop();
console.log(log.join(","));
```

**Expected output**

```output
subscribe,cleanup
```

### 1.2 Cleanup

Cleanup is the function you return from an effect. React calls it right before re-running the effect and again when the component unmounts. Our WhatsApp sample prints `subscribe,cleanup` (start then stop); if you omit the returned cleanup function, the old subscription stays open. In real React, you never call `stop()` by hand—React invokes cleanup automatically on dependency changes and unmount.

Never start a new subscription when `chatId` changes without closing the previous socket. Without cleanup, each thread switch leaks another open listener and messages from old chats keep arriving. Return a cleanup function that unsubscribes the exact `chatId` captured in that effect run so WhatsApp closes chat A before listening to chat B.

## 2. Rules of hooks

### 2.1 Top level

Call hooks only at the top level of a React function component or a custom hook, and call them in the exact same order on every render. Our WhatsApp sample prints `useState,useMemo` and then `useState,useEffect,useMemo`, illustrating a shifted hook list. Never place a hook inside an `if`, a loop, or a nested function—because React tracks hook memory by call position, not by hook name.

Do not call `useEffect` only when the chat is open, or the slot list shrinks on the closed render and subsequent hooks read the wrong slots. Always call hooks unconditionally at the top level, and put the condition (such as checking whether `chatId` is a string) inside the effect itself.

This file is a concept model, not the real React or Next runtime. A hook inside an if changes the order, which is why the rules of hooks demand the top level. Read the print as a stand-in for the screen, because CI does not start the framework.

```js HookOrder.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function order(showExtra) {
  const calls = ["useState"];
  if (showExtra) calls.push("useEffect");
  calls.push("useMemo");
  return calls.join(",");
}
console.log(order(false));
console.log(order(true));
```

**Expected output**

```output
useState,useMemo
useState,useEffect,useMemo
```

### 2.2 A custom hook

A custom hook is a function you write whose name starts with `use` and that may call other hooks, letting multiple components share a subscription pattern. For example, WhatsApp's `useChat` can encapsulate both the `useEffect` and its cleanup while each screen calls `useChat` at the top level. A plain helper named `connectChat` that calls `useEffect` violates the rules—rename it to `useChat` and keep its internal hook calls unconditional.

Never call `useChat` inside a click handler just because that feels like the moment to subscribe. Hook order cannot depend on user clicks—call `useChat` at the top of the component, and let the click handler simply send a message.

## 3. Dependencies

### 3.1 The array

The dependency array lists every reactive value the effect reads; whenever one changes, React runs cleanup and then re-runs the effect. A WhatsApp effect that lists `[chatId]` resubscribes whenever you switch threads, whereas an empty array `[]` runs once after the first paint and cleans up on unmount, ignoring later prop changes.

Do not leave the dependency array empty when the effect closes over `chatId`. React will skip re-running the effect when `chatId` changes, leaving the WhatsApp window subscribed to the first chat's typing events forever. If the effect reads a value, include it in the dependency array.

### 3.2 Avoid a loop

Dependencies should only change when the underlying external fact changes. A fresh object or array literal created on every render looks "new" to React every time. Depend on primitive values like `chatId` (a string) or `chat.id` rather than passing a freshly created object into the dependency array.

Never write an inline object like `options={{}}` in the dependency array, or the effect will tear down and resubscribe on every single render. If a WhatsApp socket reconnects every second, check for an unstable object or array dependency rather than blaming the network.

## 4. Not an event

### 4.1 A click is different

An event handler runs because the user did something, whereas an effect runs because the screen painted and needs to sync. Sending a WhatsApp message is a click (an event), while maintaining the online status subscription is an effect. Mixing them causes a message to fire simply because the thread opened.

Never put a message-sending call inside `useEffect` triggered whenever the draft text state changes. Typing is not sending—send the message from the button's `onClick` handler, and use `useEffect` strictly to keep the socket connected.

### 4.2 Three rules to remember

Keep the three Rules of Hooks in mind before tuning dependency arrays: (1) call hooks at the top level only, (2) call them only from React components or custom hooks, and (3) call them in the exact same order on every render. A WhatsApp screen calls `useState` and `useEffect` in the same order whether the draft is empty or not, as `HookOrder.js` demonstrates.

Never silence a hooks linter warning just to keep a conditional hook call. The linter rule enforces React's positional slot contract—move the hook to the top level and move the condition inside it.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: An effect runs after paint and can return a cleanup. | You do not subscribe during render.
line: Cleanup closes the same work the effect started. | The old socket should close.
line: I call hooks at the top level, in the same order. | A hook inside an if changes the order.
line: A custom hook starts with use and is called at the top. | A hook is not called from a click.
line: If the effect reads a value, that value is a dependency. | An empty array means once.
line: A click is an event. A subscription is an effect. | The send button sends the message, not the effect.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. After paint.** After paint is the idea to name first. useEffect registers a function that React runs after the browser has painted, not while the component is returning its description. A WhatsApp thread paints the messages, then the effect subscribes, which the sample shows as the word subscribe. The model runs the effect immediately so the print is visible. Real React waits until after paint. The comment says concept-model. Network, timers, and subscriptions belong here. Computing the message text belongs in render. When you speak, keep render separate from the effect.
- **2. Rules of hooks.** One case you can retell is enough to show that you understand Rules of hooks. Call hooks only at the top level of a React function component or a custom hook, and call them in the same order on every render. The WhatsApp sample prints useState,useMemo and then useState,useEffect,useMemo, which is a shifted list. Do not put a hook in an if, a loop, or a nested function. Put the condition inside the hook instead. React's memory is a list keyed by position. The names useState and useEffect do not label the slots for you. When you speak, keep top level separate from inside an if.
- **3. Dependencies.** Dependencies is the idea to name first. The dependency array lists values the effect reads. When one changes, React runs cleanup and then the effect again. A WhatsApp effect that lists chatId resubscribes when you open a different thread. An empty array means you asked to run after the first paint and clean up when the component goes away, ignoring later props. If you read chatId inside the effect, put chatId in the array. A missing entry is a stale value. When you speak, keep an empty array separate from an array with chatId.
- **4. Not an event.** One case you can retell is enough to show that you understand Event versus effect. An event handler runs because the user did something. An effect runs because the screen was painted and must sync. WhatsApp send is a click. The online subscription is an effect. Mixing them sends a message when the thread merely opens. Ask what caused the work. A finger means an event. A painted screen means an effect. The next chapter is events. This chapter stays on after-paint sync. When you speak, keep a click separate from a subscription.
- **5. Edge.** Do not paint directly from the effect as a substitute for render.

## Practice Questions

1. What is an effect?

:::answer
**Answer:** An effect is code that runs after paint so the component can stay in step with something outside, such as a subscription.

1. The sample prints subscribe.
2. Cleanup runs afterwards.
3. Render returns a description. The effect does not.

**Edges:** Do not paint directly from the effect as a substitute for render.
:::

2. Why is cleanup needed?

:::answer
**Answer:** Cleanup is the function an effect returns so an old timer or socket can be turned off.

1. subscribe comes first.
2. stop runs the cleanup.
3. The print is subscribe,cleanup.

**Edges:** Without cleanup, two sockets can stay open.
:::

3. What are the rules of hooks?

:::answer
**Answer:** Call hooks at the top level, inside a component or a custom hook, in the same order on every render.

1. The first line is useState,useMemo.
2. The second line inserts useEffect in the middle.
3. The order changed, so the slots would be read wrong.

**Edges:** A hook inside a loop also breaks the order.
:::

4. What is a custom hook?

:::answer
**Answer:** A custom hook is your function whose name starts with use and which may call other hooks.

1. The name starts with use.
2. It is itself called from the top level.
3. The order of hooks inside it stays fixed.

**Edges:** An ordinary helper that calls useState breaks the rule if its name does not start with use.
:::

5. What does the dependency array say?

:::answer
**Answer:** The dependency array lists the values that make the effect clean up and run again when they change.

1. An empty array behaves like mount and unmount.
2. If chatId is in the array, the effect runs again when the id changes.
3. A missing dependency can capture a stale value.

**Edges:** A new object on every render can loop the effect if it is a dependency.
:::

6. What is the difference between an effect and an event?

:::answer
**Answer:** An event runs because the user clicked. An effect syncs with something outside after render.

1. A send button is an event handler.
2. A socket subscribe is an effect.
3. Do not write one in the place of the other.

**Edges:** Sending a message from an effect can fire without the user.
:::

## Assignment

Write one small file yourself today and run it. Write an effect model that prints subscribe, returns a cleanup, then stop it and show both words on one line. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from WhatsApp. It is your practice, so do not invent a private number.

## Q&A

:::qa
How do you separate an effect from render?
---
The direct answer is this. An effect is code that runs after paint so the component can stay in step with something outside, such as a subscription. The sample prints subscribe. A small WhatsApp scene makes the point concrete. Cleanup runs afterwards. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not paint directly from the effect as a substitute for render. It matters because a later review gets stuck on this part. Render returns a description. The effect does not. If that part is missing, the happy path still sounds fine and the review fails later. When a chat must subscribe, write useEffect and return a cleanup.
:::

:::qa
How do you turn an old subscription off?
---
The direct answer is this. Cleanup is the function an effect returns so an old timer or socket can be turned off. subscribe comes first. A small WhatsApp scene makes the point concrete. stop runs the cleanup. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Without cleanup, two sockets can stay open. It matters because a later review gets stuck on this part. The print is subscribe,cleanup. If that part is missing, the happy path still sounds fine and the review fails later. When the chat id changes, close the old id and subscribe to the new one.
:::

:::qa
Why do you not put a hook inside an if?
---
The direct answer is this. Call hooks at the top level, inside a component or a custom hook, in the same order on every render. The first line is useState,useMemo. A small WhatsApp scene makes the point concrete. The second line inserts useEffect in the middle. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A hook inside a loop also breaks the order. It matters because a later review gets stuck on this part. The order changed, so the slots would be read wrong. If that part is missing, the happy path still sounds fine and the review fails later. When you need a condition, put the if inside the hook, not the hook inside the if.
:::

:::qa
What rule does a function named useChat follow?
---
The direct answer is this. A custom hook is your function whose name starts with use and which may call other hooks. The name starts with use. A small WhatsApp scene makes the point concrete. It is itself called from the top level. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. An ordinary helper that calls useState breaks the rule if its name does not start with use. It matters because a later review gets stuck on this part. The order of hooks inside it stays fixed. If that part is missing, the happy path still sounds fine and the review fails later. When two components want the same subscription, make useChat.
:::

:::qa
When does an effect run again?
---
The direct answer is this. The dependency array lists the values that make the effect clean up and run again when they change. An empty array behaves like mount and unmount. A small WhatsApp scene makes the point concrete. If chatId is in the array, the effect runs again when the id changes. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A new object on every render can loop the effect if it is a dependency. It matters because a later review gets stuck on this part. A missing dependency can capture a stale value. If that part is missing, the happy path still sounds fine and the review fails later. When the chat id should retrigger the effect, put it in the dependencies.
:::

:::qa
Is sending a message on click an effect or an event?
---
The direct answer is this. An event runs because the user clicked. An effect syncs with something outside after render. A send button is an event handler. A small WhatsApp scene makes the point concrete. A socket subscribe is an effect. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Sending a message from an effect can fire without the user. It matters because a later review gets stuck on this part. Do not write one in the place of the other. If that part is missing, the happy path still sounds fine and the review fails later. When the user clicked, write a handler.
:::

