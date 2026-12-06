---
title: Context
slug: context
section: react
code: js
description: "Context gives a value under a provider, without middle components. The fallback is what you get when there is no provider. Theme and user should stay separate contexts."
tags: [react, context, provider, theme]
---

## Introduction

Give the picture a name before you touch the tools. The name is Context. Context is a way to pass a value to components below a provider without threading that prop through every middle component. A LinkedIn theme reads light outside the provider and dark inside it, which the sample prints as theme:light, theme:dark, theme:light. If only a parent and its two children need the value, lift state and pass props. Context is for many distant readers. useContext is a hook, so call it at the top level. This file is a concept-model of provide and read, not React's renderer. When you speak, keep props separate from context.

Say the trap out loud so you can hear it. Every value in the app is placed in one context object, so any change re-renders every reader. Consumers wake up when the value they read changes. A giant object changes often. Split theme and user into separate contexts. A LinkedIn theme toggle should not have to re-render a profile badge that only reads the name, if those are separate. I use context for a shared value many distant components read, and I split values that change separately.

## 1. The provider

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. In this lesson, it handles a theme and a signed-in name reached by distant components. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: The provider
subtitle: Like LinkedIn showing why dark shows only inside
nodes: Out | In | After
captions: light | dark | light
pill: ok | focus
step: 1. Out | Outside, the fallback is light. | focus: 0
step: 2. In | Inside the provider the value is dark. | focus: 1
step: 3. After | After the provider it is light again. | focus: 2
:::

### 1.1 Inside and outside

:::steps
title: Inside and outside
subtitle: Like LinkedIn and Inside and outside
nodes: Out | In | After
captions: light | dark | light
pill: ok | focus
step: 1. Out | Outside, the fallback is light. | focus: 0
step: 2. In | Inside the provider the value is dark. | focus: 1
step: 3. After | After the provider it is light again. | focus: 2
:::

Provide is the idea to name first. provide sets the current value for the child function, then restores the previous value so the outside is unchanged. LinkedIn prints theme:light, then theme:dark inside provide, then theme:light again. The third line is the proof that provide does not leak. Real React uses a provider component and useContext. The model uses a function so CI can run it. When you speak, keep inside separate from outside.

Retire this slip before it becomes a habit. The provider value is a new object every render, so every consumer renders even when the theme name did not change. Context compares the value. A new object is always a change. Pass a stable value, such as the string dark, or memoize the object when its fields are unchanged. A LinkedIn theme string does not need a fresh wrapper object on each render. I pass a stable context value. A new object every render wakes every consumer.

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

:::steps
title: The fallback
subtitle: Like LinkedIn and The fallback
nodes: None | Name | Empty
captions: out | Asha | object
pill: ok | focus
step: 1. None | Without a provider the result is signed-out. | focus: 0
step: 2. Name | The name Asha is user:Asha. | focus: 1
step: 3. Empty | An empty object stays signed-out. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Fallback. The argument to createContext is the fallback used only when no provider is above the reader. LinkedIn prints signed-out, then user:Asha, then signed-out for an empty object. A missing name is not a signed-in user. The badge checks value.name. Do not put a real default user in the fallback and forget the provider. Tests and forgotten trees will look signed in. When you speak, keep the fallback separate from the provider value.

Say the trap out loud so you can hear it. createContext({ name: "Guest" }) is treated as the signed-in user everywhere. That object is only the fallback. A provider should supply the real session. Use null as the fallback and render signed-out when name is missing. A LinkedIn header should not call a visitor Guest just because the provider was forgotten. The createContext argument is the fallback. The real user comes from the provider.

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

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. In this lesson, it handles a theme and a signed-in name reached by distant components. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: When to use it
subtitle: Like LinkedIn showing theme is context and pickup is not
nodes: Many | Middle | Context
captions: screens | skip | fit
pill: ok | focus
step: 1. Many | Many screens read the theme. | focus: 0
step: 2. Middle | Middle layouts do not read it. | focus: 1
step: 3. Context | Context removes that drill. | focus: 2
:::

### 2.1 Distant readers

:::steps
title: Distant readers
subtitle: Like LinkedIn and Distant readers
nodes: Many | Middle | Context
captions: screens | skip | fit
pill: ok | focus
step: 1. Many | Many screens read the theme. | focus: 0
step: 2. Middle | Middle layouts do not read it. | focus: 1
step: 3. Context | Context removes that drill. | focus: 2
:::

One case you can retell is enough to show that you understand Distant readers. Context fits when many components far apart read the same value, and the middles do not care. A LinkedIn theme is read by buttons, cards, and the composer, while layouts only place them. If you can name only two children, prefer props from their parent. The lifting chapter already covered the close-parent case. When you speak, keep many readers separate from two children.

Write the wrong move down, then replace it. A pickup shared by a map and a form is put in context. Their parent can see both. Props show the data flow. Lift pickup to that parent. LinkedIn does not need context for a single comment box and its submit button. Context is for many distant readers. A close parent should pass props.

### 2.2 Separate values

:::steps
title: Separate values
subtitle: Like LinkedIn and Separate values
nodes: Theme | User | Split
captions: often | session | two
pill: ok | focus
step: 1. Theme | Theme changes on its own. | focus: 0
step: 2. User | The user session changes on its own. | focus: 1
step: 3. Split | Two contexts keep them apart. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Split contexts. Values that change at different times should be different contexts, so a theme toggle does not redo user-only UI. LinkedIn can keep theme and the signed-in name in two providers. If a name badge re-renders on every theme click, it is reading a combined object. You can still compose providers: one wraps the other. When you speak, keep theme separate from the user.

In review, hunt for this pattern first. One context value is { theme, user }, rebuilt every render. Both fields change together in the eyes of every consumer, and the new object always looks new. Split them, and keep each value stable. A LinkedIn avatar should not repaint because the theme string changed, if it only needs the name. I split context values that change for different reasons.

## 3. The hook

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. In this lesson, it handles a theme and a signed-in name reached by distant components. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: The hook
subtitle: Like LinkedIn showing why useContext stays at the top level
nodes: Call | If | Order
captions: always | inside | same
pill: ok | focus
step: 1. Call | The hook is called every render. | focus: 0
step: 2. If | The if sits on the value, not on the call. | focus: 1
step: 3. Order | The order stays stable with the other hooks. | focus: 2
:::

### 3.1 Top level

:::steps
title: Top level
subtitle: Like LinkedIn and Top level
nodes: Call | If | Order
captions: always | inside | same
pill: ok | focus
step: 1. Call | The hook is called every render. | focus: 0
step: 2. If | The if sits on the value, not on the call. | focus: 1
step: 3. Order | The order stays stable with the other hooks. | focus: 2
:::

useContext is the idea to name first. useContext is a hook. Call it unconditionally at the top, then branch on the value it returned. A LinkedIn badge always calls the user hook, then returns signed-out when name is missing. Do not wrap the hook call in if (signedIn). The rules of hooks from the effects chapter apply here too. When you speak, keep the call separate from the value.

Retire this slip before it becomes a habit. useContext is called only after a loading check return. On the loading render the hook is skipped and the order breaks. Call the hook first, then return loading. A LinkedIn page can show a spinner and still have called useContext. I call useContext at the top, then I branch on its value.

### 3.2 An update

:::steps
title: An update
subtitle: Like LinkedIn and An update
nodes: Read | Change | Wake
captions: value | parent | readers
pill: ok | focus
step: 1. Read | The consumer reads the value. | focus: 0
step: 2. Change | The change comes from the provider's state. | focus: 1
step: 3. Wake | Readers of that value can render. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Updates. Context does not replace state. The provider holds state and passes the current value down. Consumers render when that value changes. A LinkedIn theme button calls setTheme in the provider, and readers see dark on the next render. A consumer cannot set the context unless you also passed a setter in the value. Passing both theme and setTheme is fine. Keep that pair stable or split the setter if updates are noisy. When you speak, keep provider state separate from the consumer.

Say the trap out loud so you can hear it. A deep button writes a module global instead of calling the provider setter. The global skips render, so some readers never update. Put setTheme in the provider value or in a small custom hook that uses the context. A LinkedIn toggle that changes a global but not the badge missed the provider. I update context by setting state in the provider, not by writing a global.

## 4. How to say it

:::company
name: LinkedIn
url: https://www.linkedin.com
hi: LinkedIn ki public site https://www.linkedin.com/ profile ka naam aur headline dikhati hai. Is chapter ke numbers lesson values hain, LinkedIn ka private data nahi.
en: LinkedIn's public site at https://www.linkedin.com/ shows a profile name and a headline. In this lesson, it handles a theme and a signed-in name reached by distant components. The numbers in this chapter are lesson values, not private data from LinkedIn.
:::

:::steps
title: How to say it
subtitle: Like LinkedIn showing how to say the difference between context and props
nodes: Far | Near | Split
captions: readers | props | values
pill: ok | focus
step: 1. Far | Context when there are many distant readers. | focus: 0
step: 2. Near | Props when a close parent exists. | focus: 1
step: 3. Split | Keep values that change separately apart. | focus: 2
:::

### 4.1 One sentence

:::steps
title: One sentence
subtitle: Like LinkedIn and One sentence
nodes: Far | Near | Split
captions: readers | props | values
pill: ok | focus
step: 1. Far | Context when there are many distant readers. | focus: 0
step: 2. Near | Props when a close parent exists. | focus: 1
step: 3. Split | Keep values that change separately apart. | focus: 2
:::

One case you can retell is enough to show that you understand The sentence. Context skips the middle for a value many distant components read. Props are clearer when the parent is close. LinkedIn theme is the context example. A pickup shared by two Uber widgets was the props example. Mention the fallback so you do not confuse it with the provider value. Mention that useContext follows the hook rules. When you speak, keep context separate from props.

Write the wrong move down, then replace it. The answer says context is the modern way to pass every prop. That hides data flow and wakes extra renders. Give the distant-reader test. A LinkedIn button label does not need context if its parent already has the text. I use context for distant shared values. I use props when the parent is right there.

### 4.2 The model

:::steps
title: The model
subtitle: Like LinkedIn and The model
nodes: Function | React | Comment
captions: provide | component | model
pill: ok | focus
step: 1. Function | The model is a provide function. | focus: 0
step: 2. React | Real React uses a provider component. | focus: 1
step: 3. Comment | The comment says concept-model. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The stand-in. The stand-in saves and restores a current value around a child function. React re-renders consumers instead. ThemeContext.js and UserContext.js print the LinkedIn cases. Do not copy this let into a real module and call it context. It would be a global. The prints show inside, outside, fallback, and a missing name. When you speak, keep the model separate from React context.

In review, hunt for this pattern first. The sample is described as LinkedIn's private theme implementation. It is a lesson with light, dark, and a name. Say a product could pass a theme this way. LinkedIn is the picture of a signed-in name and a theme, not an internal design. The file models provide and fallback. It is not a private product design.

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

