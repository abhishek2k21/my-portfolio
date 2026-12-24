---
title: Context
slug: context
section: react
code: js
description: "Context gives a value under a provider, without middle components. The fallback is what you get when there is no provider. Theme and user should stay separate contexts."
tags: [react, context, provider, theme]
---

## Introduction

Context lets you pass a value to components below a provider without threading that prop through every intermediate component. A LinkedIn theme reads `light` outside the provider and `dark` inside it, which our sample prints as `theme:light`, `theme:dark`, and `theme:light`. When only a parent and two nearby children need a value, lift state and pass props instead; reserve Context for values read by many distant components. Because `useContext` is a hook, always call it at the top level. Keep props distinct from Context.

Never dump every value in your app into a single giant context object, or any change to one field will re-render every consumer. Context wakes up readers whenever the value they read changes—split independent values like theme and user into separate contexts so toggling a LinkedIn theme does not re-render a profile badge that only reads the user's name.

## 1. The provider

### 1.1 Inside and outside

`provide` sets the current value for the child subtree and restores the previous value afterward so anything outside remains unchanged. LinkedIn prints `theme:light`, then `theme:dark` inside `provide`, and `theme:light` again outside—proving the provider does not leak. Real React uses a `<Provider>` component and `useContext`, whereas our Node model uses a function so CI can run it.

Do not pass a freshly created object literal as the provider value on every render, or every consumer will re-render even when the underlying theme did not change. Context compares values by reference, so a new object always looks like a change—pass a stable primitive like `"dark"` or memoise the object when its fields are unchanged.

This file is a concept model, not the real React or Next runtime. Inside the provider the value is dark, and outside the fallback stays light. Read the print as a stand-in for the screen, because CI does not start the framework.

```js ThemeContext.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function createContext(fallback) {
  let current = fallback;
  return {
    provide(value, child) {
      const previous = current;
      current = value;
      const result = child();
      current = previous;
      return result;
    },
    use() {
      return current;
    },
  };
}
const Theme = createContext("light");
function label() {
  return "theme:" + Theme.use();
}
console.log(label());
console.log(Theme.provide("dark", label));
console.log(label());
```

**Expected output**

```output
theme:light
theme:dark
theme:light
```

### 1.2 The fallback

The argument passed to `createContext` is the fallback value used only when no provider exists above the reader. Our LinkedIn sample prints `signed-out`, then `user:Asha`, and then `signed-out` for an empty object because a missing `name` is not a signed-in user. Keep the fallback distinct from the live provider value.

Never pass `createContext({ name: "Guest" })` as a fallback and treat it as a real signed-in user everywhere. That fallback hides missing providers in tests and forgotten subtrees—use `null` as the fallback and render `"signed-out"` when `name` is missing so a LinkedIn header never greets a visitor as `"Guest"` by mistake.

This file is a concept model, not the real React or Next runtime. Without a name the user is signed-out, and with a name it is user:Asha. Read the print as a stand-in for the screen, because CI does not start the framework.

```js UserContext.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function createContext(fallback) {
  let current = fallback;
  return {
    provide(value, child) {
      const previous = current;
      current = value;
      const result = child();
      current = previous;
      return result;
    },
    use() { return current; },
  };
}
const User = createContext(null);
function badge() {
  const value = User.use();
  if (!value || !value.name) return "signed-out";
  return "user:" + value.name;
}
console.log(badge());
console.log(User.provide({ name: "Asha" }, badge));
console.log(User.provide({}, badge));
```

**Expected output**

```output
signed-out
user:Asha
signed-out
```

## 2. When to use it

### 2.1 Distant readers

Context shines when many components scattered across the tree read the same value while intermediate layout components do not care about it. A LinkedIn theme is read by buttons, cards, and the composer, while layout wrappers simply position them. If only two nearby children need a value, pass props from their shared parent instead.

Do not put a `pickup` shared by just a map and a form into Context when their common parent can already see both. Props make short-range data flow explicit—save Context for many distant readers.

### 2.2 Separate values

Values that change at different times belong in separate contexts so a theme toggle never forces user-only UI to re-render. LinkedIn can keep `theme` and the signed-in user in two providers composed one inside the other.

In code reviews, watch out for `{ theme, user }` rebuilt as a fresh object on every render. Whenever either field changes, every consumer wakes up—split contexts by update reason and keep each value stable.

## 3. The hook

### 3.1 Top level

`useContext` is a hook, so call it unconditionally at the top level of your component and then branch on the value it returns. A LinkedIn badge calls the user hook first and returns `"signed-out"` if `name` is missing. Never wrap `useContext` inside `if (signedIn)`—the Rules of Hooks from the effects chapter apply here too.

Do not call `useContext` after an early `if (loading) return` check. Skipping the hook on the loading render breaks hook call order—call `useContext` first, then return the loading spinner.

### 3.2 An update

Context does not replace state: the provider holds `useState` and passes the current value down, and consumers re-render when that state changes. A LinkedIn theme button calls `setTheme` in the provider, and readers see `"dark"` on the next render. Passing both `theme` and `setTheme` (or exposing a small custom hook) lets consumers trigger updates cleanly.

Never let a deeply nested button write to a module-level global instead of calling the provider's setter. A global variable bypasses React's render cycle so readers never update—always update Context by setting state inside the provider.

## 4. How to say it

### 4.1 One sentence

You can summarise Context clearly: it skips intermediate components for a value read by many distant consumers, whereas props are clearer when the parent is nearby. Contrast LinkedIn's theme (Context) with Uber's pickup shared by two widgets (props), and note that `createContext`'s argument is only a fallback and `useContext` obeys the Rules of Hooks.

Avoid claiming "Context is the modern way to pass every prop." Using Context everywhere hides data flow and triggers unnecessary re-renders—apply the distant-reader test first.

### 4.2 The model

The Node stand-in saves and restores a `current` value around a child function call, whereas real React re-renders consumers when provider state updates. `ThemeContext.js` and `UserContext.js` demonstrate inside, outside, fallback, and missing-name cases without a browser.

Never copy this `let current` pattern into a real module and call it Context—that would be a shared global. Also do not describe these teaching examples (`light`, `dark`, `Asha`) as LinkedIn's private theme implementation.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Context lets distant components read a value without middle props. | Middle layouts do not read the theme.
line: Outside the provider I get the fallback. | light is the fallback. dark is the provider value.
line: A missing name is signed-out, not a guest user. | Do not treat the fallback as a real session.
line: I split theme and user so they do not wake each other. | One object wakes every reader.
line: useContext is a hook, so I call it at the top. | The condition sits on the value, not on the call.
line: Two close children should use props, not context. | Pickup was a lift, not context.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The provider.** Provide is the idea to name first. provide sets the current value for the child function, then restores the previous value so the outside is unchanged. LinkedIn prints theme:light, then theme:dark inside provide, then theme:light again. The third line is the proof that provide does not leak. Real React uses a provider component and useContext. The model uses a function so CI can run it. When you speak, keep inside separate from outside.
- **2. When to use it.** One case you can retell is enough to show that you understand Distant readers. Context fits when many components far apart read the same value, and the middles do not care. A LinkedIn theme is read by buttons, cards, and the composer, while layouts only place them. If you can name only two children, prefer props from their parent. The lifting chapter already covered the close-parent case. When you speak, keep many readers separate from two children.
- **3. The hook.** useContext is the idea to name first. useContext is a hook. Call it unconditionally at the top, then branch on the value it returned. A LinkedIn badge always calls the user hook, then returns signed-out when name is missing. Do not wrap the hook call in if (signedIn). The rules of hooks from the effects chapter apply here too. When you speak, keep the call separate from the value.
- **4. How to say it.** One case you can retell is enough to show that you understand The sentence. Context skips the middle for a value many distant components read. Props are clearer when the parent is close. LinkedIn theme is the context example. A pickup shared by two Uber widgets was the props example. Mention the fallback so you do not confuse it with the provider value. Mention that useContext follows the hook rules. When you speak, keep context separate from props.
- **5. Edge.** Context is not required for two siblings.

## Practice Questions

1. What is context?

:::answer
**Answer:** Context is a value that readers under a provider can read, without passing it through every middle component.

1. Outside, the theme is theme:light.
2. Inside the provider the theme is theme:dark.
3. After the provider it is light again.

**Edges:** Context is not required for two siblings.
:::

2. When does the fallback show?

:::answer
**Answer:** Without a provider, use returns the fallback, so signed-out and light can be defaults.

1. The first badge line is signed-out.
2. Inside Asha's provider the line is user:Asha.
3. An empty object stays signed-out.

**Edges:** Do not treat the fallback as a real user.
:::

3. What happens when the provider value changes?

:::answer
**Answer:** When the provider value changes, consumers under it see the new value and can render again.

1. dark exists only inside the provider.
2. The call outside still reads light.
3. You can keep different values in different providers.

**Edges:** One large value can wake every consumer.
:::

4. Where is the context hook called?

:::answer
**Answer:** useContext is a hook, so call it at the top level, not inside an if.

1. The name starts with use.
2. The order should stay the same every render.
3. Put the condition on the value, not on the call.

**Edges:** Calling it only sometimes shifts the slot.
:::

5. What is the difference between the default and the provider value?

:::answer
**Answer:** The createContext argument is the fallback when there is no provider. The provider value arrives separately.

1. light is the fallback.
2. dark is the provider value.
3. Do not treat them as the same.

**Edges:** Changing the fallback does not change a tree that already has a provider.
:::

6. When do you not need context?

:::answer
**Answer:** If a close parent can see both children, props are enough, and context hides the flow.

1. Props across two levels stay clear.
2. A theme across many screens can be context.
3. A pickup for two widgets was a lift, not context.

**Edges:** Making a context for every prop erases the flow.
:::

## Assignment

Write one small file yourself today and run it. Build a small context that prints light outside and dark inside, then show signed-out when there is no name. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from LinkedIn. It is your practice, so do not invent a private number.

## Q&A

:::qa
When is context different from props?
---
The direct answer is this. Context is a value that readers under a provider can read, without passing it through every middle component. Outside, the theme is theme:light. A small LinkedIn scene makes the point concrete. Inside the provider the theme is theme:dark. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Context is not required for two siblings. It matters because a later review gets stuck on this part. After the provider it is light again. If that part is missing, the happy path still sounds fine and the review fails later. When many distant components read the theme, consider context.
:::

:::qa
What does use return when there is no provider?
---
The direct answer is this. Without a provider, use returns the fallback, so signed-out and light can be defaults. The first badge line is signed-out. A small LinkedIn scene makes the point concrete. Inside Asha's provider the line is user:Asha. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not treat the fallback as a real user. It matters because a later review gets stuck on this part. An empty object stays signed-out. If that part is missing, the happy path still sounds fine and the review fails later. When there is no name, show signed-out.
:::

:::qa
Why can every consumer render?
---
The direct answer is this. When the provider value changes, consumers under it see the new value and can render again. dark exists only inside the provider. A small LinkedIn scene makes the point concrete. The call outside still reads light. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. One large value can wake every consumer. It matters because a later review gets stuck on this part. You can keep different values in different providers. If that part is missing, the happy path still sounds fine and the review fails later. When only the theme changes, keep theme context separate from the user.
:::

:::qa
How does useContext fit the rules of hooks?
---
The direct answer is this. useContext is a hook, so call it at the top level, not inside an if. The name starts with use. A small LinkedIn scene makes the point concrete. The order should stay the same every render. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Calling it only sometimes shifts the slot. It matters because a later review gets stuck on this part. Put the condition on the value, not on the call. If that part is missing, the happy path still sounds fine and the review fails later. When you read the theme, always keep the hook at the top.
:::

:::qa
Why is the createContext argument not the provider value?
---
The direct answer is this. The createContext argument is the fallback when there is no provider. The provider value arrives separately. light is the fallback. A small LinkedIn scene makes the point concrete. dark is the provider value. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Changing the fallback does not change a tree that already has a provider. It matters because a later review gets stuck on this part. Do not treat them as the same. If that part is missing, the happy path still sounds fine and the review fails later. When you want a default, put it in createContext, and put the real value on the provider.
:::

:::qa
Why is context extra when a parent can give a value to two children?
---
The direct answer is this. If a close parent can see both children, props are enough, and context hides the flow. Props across two levels stay clear. A small LinkedIn scene makes the point concrete. A theme across many screens can be context. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Making a context for every prop erases the flow. It matters because a later review gets stuck on this part. A pickup for two widgets was a lift, not context. If that part is missing, the happy path still sounds fine and the review fails later. When there are only two children, lift state and pass props.
:::

