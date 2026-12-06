---
title: Effects
slug: effects
section: react
code: js
description: "An effect runs after paint so a subscription or timer can stay in sync, and it can return a cleanup. Rules of hooks: top level, same order, only from a component or a custom hook."
tags: [react, effect, useEffect, rules-of-hooks]
---

## Introduction

An effect is the idea to name first. An effect is code that runs after the screen is painted, to stay in step with something outside React, such as a timer, a subscription, or a network call. It can return a cleanup function. A WhatsApp chat can subscribe after the thread is on screen, and the sample prints subscribe,cleanup when that work starts and stops. If the work is caused by a click, it is an event. If it syncs the screen with the outside world after paint, it is an effect. A hook is a function whose name starts with use. useEffect is the hook that registers this after-paint work. React remembers hooks by call order. When you speak, keep an effect separate from an event.

Retire this slip before it becomes a habit. A subscription is started during render, so every render opens another socket. Render must stay a pure description. Side effects during render run more often than you think. Put the subscribe in an effect, and return a cleanup that closes the socket. The WhatsApp sample subscribes and then cleans up, instead of opening a socket while building the description. An effect runs after paint and can return a cleanup. I do not subscribe during render.

## 1. After paint

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. In this lesson, it handles a chat subscription kept in sync after paint. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: After paint
subtitle: Like WhatsApp showing how a chat socket runs apart from the description
nodes: Paint | Run | Clean
captions: first | subscribe | stop
pill: ok | focus
step: 1. Paint | The description is painted first. | focus: 0
step: 2. Run | Then the effect subscribes. | focus: 1
step: 3. Clean | Cleanup turns it off. | focus: 2
:::

### 1.1 The effect definition

:::steps
title: The effect definition
subtitle: Like WhatsApp and The effect definition
nodes: Paint | Run | Clean
captions: first | subscribe | stop
pill: ok | focus
step: 1. Paint | The description is painted first. | focus: 0
step: 2. Run | Then the effect subscribes. | focus: 1
step: 3. Clean | Cleanup turns it off. | focus: 2
:::

After paint is the idea to name first. useEffect registers a function that React runs after the browser has painted, not while the component is returning its description. A WhatsApp thread paints the messages, then the effect subscribes, which the sample shows as the word subscribe. The model runs the effect immediately so the print is visible. Real React waits until after paint. The comment says concept-model. Network, timers, and subscriptions belong here. Computing the message text belongs in render. When you speak, keep render separate from the effect.

Retire this slip before it becomes a habit. The effect sets state on every run with no dependency plan, and the screen updates forever. A state update renders again, which runs the effect again, which updates again. Only set state when the outside data actually changed, and list the real dependencies. A WhatsApp unread counter that sets state unconditionally will spin. It should set only when the count from the socket changes. Effects sync with the outside. They are not a second render, and they must not loop.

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

:::steps
title: Cleanup
subtitle: Like WhatsApp and Cleanup
nodes: Start | Return | Stop
captions: subscribe | function | cleanup
pill: ok | focus
step: 1. Start | The effect pushes subscribe. | focus: 0
step: 2. Return | It returns a cleanup function. | focus: 1
step: 3. Stop | stop runs that function. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Cleanup. Cleanup is the function you return from the effect. React calls it before the effect runs again and when the component goes away. The WhatsApp sample prints subscribe,cleanup, which is start then stop. If you remove the returned function, the log would only say subscribe and the old work would stay. The model calls stop by hand. React calls cleanup for you on dependency change and on unmount. When you speak, keep subscribe separate from cleanup.

Say the trap out loud so you can hear it. A new subscription starts when the chat id changes, and the old socket is left open. Without cleanup, each id adds a listener. Messages from the old chat still arrive. Return a function that unsubscribes the id you captured. A WhatsApp effect that depends on chatId should close chat A before listening to chat B. Every subscribe in an effect has a cleanup that undoes that same subscribe.

## 2. Rules of hooks

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. In this lesson, it handles a chat subscription kept in sync after paint. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: Rules of hooks
subtitle: Like WhatsApp showing how the order of hook calls is the memory
nodes: Same | If | Slot
captions: order | shift | wrong
pill: ok | focus
step: 1. Same | Without the extra hook the order is useState,useMemo. | focus: 0
step: 2. If | useEffect inside an if changes the order. | focus: 1
step: 3. Slot | The next call can read the wrong slot. | focus: 2
:::

### 2.1 Top level

:::steps
title: Top level
subtitle: Like WhatsApp and Top level
nodes: Same | If | Slot
captions: order | shift | wrong
pill: ok | focus
step: 1. Same | Without the extra hook the order is useState,useMemo. | focus: 0
step: 2. If | useEffect inside an if changes the order. | focus: 1
step: 3. Slot | The next call can read the wrong slot. | focus: 2
:::

One case you can retell is enough to show that you understand Rules of hooks. Call hooks only at the top level of a React function component or a custom hook, and call them in the same order on every render. The WhatsApp sample prints useState,useMemo and then useState,useEffect,useMemo, which is a shifted list. Do not put a hook in an if, a loop, or a nested function. Put the condition inside the hook instead. React's memory is a list keyed by position. The names useState and useEffect do not label the slots for you. When you speak, keep top level separate from inside an if.

Write the wrong move down, then replace it. A hook is called only when the chat is open, so the slot list is short on the closed render. The next hook then reads the subscription slot, or React warns that the order changed. Always call the hook. Use its value, or a null chat id, to decide the work inside the effect. A WhatsApp screen can call useEffect every time and subscribe only when chatId is a string. I call hooks unconditionally at the top. Conditions live inside the effect.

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

:::steps
title: A custom hook
subtitle: Like WhatsApp and A custom hook
nodes: Name | Inside | Caller
captions: use | hooks | top
pill: ok | focus
step: 1. Name | The name starts with use, like useChat. | focus: 0
step: 2. Inside | Inside it may call useState or useEffect. | focus: 1
step: 3. Caller | The component calls it from the top level. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is A custom hook. A custom hook is a function you write whose name starts with use and that may call other hooks, so two components can share one subscription pattern. useChat for WhatsApp can hide the effect and the cleanup, and each screen still calls useChat at the top. A helper named connectChat that calls useEffect is illegal. Rename it to useChat and call it at the top level. The rules apply inside the custom hook too. Its own hook calls must be unconditional. When you speak, keep a custom hook separate from a plain helper.

In review, hunt for this pattern first. useChat is called from a click handler because that felt like the moment to subscribe. Hooks cannot be called from nested event functions. The order would depend on clicks. Call useChat at the top of the component. Let the click handler send a message, which is an event. A WhatsApp send button is an event. The socket setup stays in useChat at the top. Custom hooks start with use and are called at the top level, never from a click.

## 3. Dependencies

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. In this lesson, it handles a chat subscription kept in sync after paint. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: Dependencies
subtitle: Like WhatsApp showing how the effect runs again when the chat id changes
nodes: Empty | Id | Clean
captions: once | again | before
pill: ok | focus
step: 1. Empty | An empty array is like mount. | focus: 0
step: 2. Id | The effect runs again when chatId changes. | focus: 1
step: 3. Clean | Cleanup runs before it starts again. | focus: 2
:::

### 3.1 The array

:::steps
title: The array
subtitle: Like WhatsApp and The array
nodes: Empty | Id | Clean
captions: once | again | before
pill: ok | focus
step: 1. Empty | An empty array is like mount. | focus: 0
step: 2. Id | The effect runs again when chatId changes. | focus: 1
step: 3. Clean | Cleanup runs before it starts again. | focus: 2
:::

Dependencies is the idea to name first. The dependency array lists values the effect reads. When one changes, React runs cleanup and then the effect again. A WhatsApp effect that lists chatId resubscribes when you open a different thread. An empty array means you asked to run after the first paint and clean up when the component goes away, ignoring later props. If you read chatId inside the effect, put chatId in the array. A missing entry is a stale value. When you speak, keep an empty array separate from an array with chatId.

Retire this slip before it becomes a habit. The effect closes over chatId but the array is empty, so a new thread still uses the first id. React skips the effect because the dependency list did not change, even though the id in the closure is old. Add chatId to the array and unsubscribe the previous id in cleanup. A WhatsApp window that keeps showing the first chat's typing events missed chatId in the dependencies. If the effect reads a value, that value is a dependency. Empty means I truly want once.

### 3.2 Avoid a loop

:::steps
title: Avoid a loop
subtitle: Like WhatsApp and Avoid a loop
nodes: Object | Dep | Stable
captions: new | change | id
pill: ok | focus
step: 1. Object | Every render can build a new object. | focus: 0
step: 2. Dep | A new object always looks like a changed dependency. | focus: 1
step: 3. Stable | An id or a string is a stable dependency. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Stable dependencies. A dependency should change only when the outside fact changes. A fresh object every render looks new every time. A WhatsApp effect that depends on chatId, a string, reruns when the id string changes, not on every paint. If the effect logs on every render, look for an object or array literal in the dependency list. You can depend on chat.id instead of the whole chat object when the id is the real input. When you speak, keep a string id separate from a new object.

Say the trap out loud so you can hear it. The dependency is options={{}} written inline, so the effect cleans up and subscribes forever. Each render creates a new object, and React sees a changed dependency. Move the object outside, or depend on the primitive fields inside it. A WhatsApp socket that reconnects every second is often an unstable dependency, not a bad network. I depend on stable values. An inline object will retrigger the effect every render.

## 4. Not an event

:::company
name: WhatsApp
url: https://www.whatsapp.com
hi: WhatsApp ki public site https://www.whatsapp.com/ contact ko message bhejne ka public description deti hai. Is chapter ke numbers lesson values hain, WhatsApp ka private data nahi.
en: WhatsApp's public site at https://www.whatsapp.com/ describes sending a message to a contact. In this lesson, it handles a chat subscription kept in sync after paint. The numbers in this chapter are lesson values, not private data from WhatsApp.
:::

:::steps
title: Not an event
subtitle: Like WhatsApp showing how to keep a click and a sync apart
nodes: Click | Sync | Once
captions: send | socket | careful
pill: ok | focus
step: 1. Click | The send button is an event. | focus: 0
step: 2. Sync | The socket is an effect. | focus: 1
step: 3. Once | An effect can run without the user. | focus: 2
:::

### 4.1 A click is different

:::steps
title: A click is different
subtitle: Like WhatsApp and A click is different
nodes: Click | Sync | Once
captions: send | socket | careful
pill: ok | focus
step: 1. Click | The send button is an event. | focus: 0
step: 2. Sync | The socket is an effect. | focus: 1
step: 3. Once | An effect can run without the user. | focus: 2
:::

One case you can retell is enough to show that you understand Event versus effect. An event handler runs because the user did something. An effect runs because the screen was painted and must sync. WhatsApp send is a click. The online subscription is an effect. Mixing them sends a message when the thread merely opens. Ask what caused the work. A finger means an event. A painted screen means an effect. The next chapter is events. This chapter stays on after-paint sync. When you speak, keep a click separate from a subscription.

Write the wrong move down, then replace it. An effect sends the draft message whenever the text state changes. Typing is not a send. The effect treated a state change as a user decision. Send from the button's event handler. Use an effect only to keep the socket connected. A WhatsApp composer should not post every keystroke. The button posts once. Clicks are events. Subscriptions are effects. I do not send a message from useEffect.

### 4.2 Three rules to remember

:::steps
title: Three rules to remember
subtitle: Like WhatsApp and Three rules to remember
nodes: Top | Who | Order
captions: level | component | same
pill: ok | focus
step: 1. Top | The call is at the top level. | focus: 0
step: 2. Who | Only a component or a custom hook. | focus: 1
step: 3. Order | Every render keeps the same order. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Three rules. One: top level only. Two: only from components and custom hooks. Three: the same order every render, because React's list uses position. A WhatsApp screen calls useState and useEffect in that order whether the draft is empty or not. The HookOrder sample is the picture of rule three failing when a call appears only sometimes. Say the three rules before you talk about dependency arrays. The order is the foundation. When you speak, keep the three rules separate from the dependency list.

In review, hunt for this pattern first. A linter warning about hooks is disabled so a conditional call can stay. The warning is the rules in automated form. Silencing it does not give React names for the slots. Move the hook to the top and keep the condition inside. A WhatsApp feature flag can hide a button, and the useState for the draft still runs. I follow the three hook rules. I do not turn the warning off to keep a conditional call.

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

