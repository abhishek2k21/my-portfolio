---
title: "Bean scope and lifecycle"
slug: beans
section: spring
description: "Learn bean scope and lifecycle by tracing order 12 and amount 100, including a shared object and a fresh one."
tags: [bean, scope, lifecycle]
---

## Introduction

Bean scope and lifecycle is a rule you should be able to say out loud in a backend interview. Bean scope says how many objects are created, and the lifecycle says when an object is used after construction and when it is closed. A picture that helps: one cashier stays at the counter all day, while a new packet is taken for every parcel. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: Singleton scope, Prototype and request scope, Lifecycle callbacks, and Creation order. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: a mutable counter on a shared bean lets one request change the count seen by another request. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. Singleton scope

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ke ek seekhne wale scene mein a system like Zomato could reuse one shared helper and still close it cleanly. Yeh Zomato ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Bean scope aur lifecycle sirf padhai ka example hai.
en: In a public learning example, a system like Zomato could reuse one shared helper and still close it cleanly. This is not a private number and not an internal design from Zomato.
:::

:::steps
title: Singleton scope
subtitle: Like Zomato showing order 12 seeing the same shared bean
nodes: Ask | Same | Count
captions: first call | same object | hits grow
pill: ok | focus
step: 1. Ask | Put order 12 and amount 100 on the node Ask. A singleton means one instance for the whole app, unless you deliberately construct a separate object. | focus: 0
step: 2. Same | Move to Same and run the sample. The first call for order 12 records hit 1, and the second call with amount 100 records hit 2, both on the same object. | focus: 1
step: 3. Count | On the last node Count, check the boundary. If you construct a fresh object, the counter starts at 1 and does not continue the shared counter. | focus: 2
:::

Learn the rule by executing it once. Singleton scope means the container builds one object of that type and hands the same object out on every request. The execution is small on purpose: order 12, amount 100. Order 12 moves the counter to 1 on the first call, and the next call after amount 100 shows 2, because the object is the same. After that execution, Singleton scope is a thing you did, not a heading you memorised.

The failure mode is part of the feature. If a list or a counter on the singleton is mutated, the next request sees the old data. If you describe only the green case, a reviewer will ask what Singleton scope does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 One shared instance

:::steps
title: One shared instance
subtitle: Like Zomato and One shared instance
nodes: Ask | Same | Count
captions: first call | same object | hits grow
pill: ok | focus
step: 1. Ask | Put order 12 and amount 100 on the node Ask. A singleton means one instance for the whole app, unless you deliberately construct a separate object. | focus: 0
step: 2. Same | Move to Same and run the sample. The first call for order 12 records hit 1, and the second call with amount 100 records hit 2, both on the same object. | focus: 1
step: 3. Count | On the last node Count, check the boundary. If you construct a fresh object, the counter starts at 1 and does not continue the shared counter. | focus: 2
:::

One shared instance means this in plain words. A singleton means one instance for the whole app, unless you deliberately construct a separate object. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. The first call for order 12 records hit 1, and the second call with amount 100 records hit 2, both on the same object. If you cannot recompute that by hand, the definition is still foggy.

The boundary for One shared instance is the case people skip. If you construct a fresh object, the counter starts at 1 and does not continue the shared counter. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised.

This program shows One shared instance with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java ScopeShare.java run
public class ScopeShare {
    static class Hits {
        int n;
        int next() { n += 1; return n; }
    }
    public static void main(String[] args) {
        // concept-model singleton shares one object, a new object starts again at 1
        Hits shared = new Hits();
        int a = shared.next();
        int b = shared.next();
        Hits fresh = new Hits();
        int c = fresh.next();
        System.out.println("shared " + a + " " + b + " fresh " + c + " order 12");
    }
}
```

**Expected output**

```output
shared 1 2 fresh 1 order 12
```

### 1.2 A mutable singleton

:::steps
title: A mutable singleton
subtitle: Like Zomato and A mutable singleton
nodes: State | Request | Leak
captions: field changes | next caller | stale data
pill: ok | focus
step: 1. State | Put order 12 and amount 100 on the node State. A mutable singleton is a shared bean whose field changes during a request, so the next caller sees that change. | focus: 0
step: 2. Request | Move to Request and run the sample. If order 12 writes amount 100 onto a shared field, the next order can read 100 even when its own amount is different. | focus: 1
step: 3. Leak | On the last node Leak, check the boundary. Keep request data in a local variable, not in a singleton field, unless that data is truly global. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. If order 12 writes amount 100 onto a shared field, the next order can read 100 even when its own amount is different. Call this part A mutable singleton. A mutable singleton is a shared bean whose field changes during a request, so the next caller sees that change. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. Keep request data in a local variable, not in a singleton field, unless that data is truly global. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave A mutable singleton unfinished if you skip that line.

## 2. Prototype and request scope

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ke ek seekhne wale scene mein a system like Zomato could reuse one shared helper and still close it cleanly. Yeh Zomato ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Bean scope aur lifecycle sirf padhai ka example hai.
en: In a public learning example, a system like Zomato could reuse one shared helper and still close it cleanly. This is not a private number and not an internal design from Zomato.
:::

:::steps
title: Prototype and request scope
subtitle: Like Zomato showing order 12 getting a new object
nodes: Lookup | New | Again
captions: ask once | fresh object | ask again
pill: ok | focus
step: 1. Lookup | Put order 12 and amount 100 on the node Lookup. Prototype scope means each lookup, such as a getBean style call, returns a new object and does not share the previous one. | focus: 0
step: 2. New | Move to New and run the sample. The first lookup for order 12 stores amount 100 on its own object, and the second lookup stores 100 on a different object. | focus: 1
step: 3. Again | On the last node Again, check the boundary. If you inject a prototype into a singleton only through the constructor, it is created once and stays that one object. | focus: 2
:::

Hold the helper story to one order. Prototype gives a new object on every lookup, and request scope keeps one object for the duration of one HTTP request. Do the arithmetic or the status check out loud. Two lookups for order 12 return two different objects, and each keeps its own tally of amount 100. That concrete line is the whole point of studying Prototype and request scope with amount 100.

Before you close the page, say the break without looking. Asking for request scope outside a web request fails because the container has no current request. Then say the success sample again: order 12, amount 100, under the name Prototype and request scope. If either sentence is missing, the revision is not done.

### 2.1 Prototype on each lookup

:::steps
title: Prototype on each lookup
subtitle: Like Zomato and Prototype on each lookup
nodes: Lookup | New | Again
captions: ask once | fresh object | ask again
pill: ok | focus
step: 1. Lookup | Put order 12 and amount 100 on the node Lookup. Prototype scope means each lookup, such as a getBean style call, returns a new object and does not share the previous one. | focus: 0
step: 2. New | Move to New and run the sample. The first lookup for order 12 stores amount 100 on its own object, and the second lookup stores 100 on a different object. | focus: 1
step: 3. Again | On the last node Again, check the boundary. If you inject a prototype into a singleton only through the constructor, it is created once and stays that one object. | focus: 2
:::

Read this as a bug you want to prevent. Prototype scope means each lookup, such as a getBean style call, returns a new object and does not share the previous one. The safe walk uses order 12 and amount 100. The first lookup for order 12 stores amount 100 on its own object, and the second lookup stores 100 on a different object. That is Prototype on each lookup with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. If you inject a prototype into a singleton only through the constructor, it is created once and stays that one object. Keep amount 100 as the good input for Prototype on each lookup, then show the input that must not follow the same branch. That pair is the answer.

### 2.2 Request scope

:::steps
title: Request scope
subtitle: Like Zomato and Request scope
nodes: Request | Bean | End
captions: one http call | one object | then gone
pill: ok | focus
step: 1. Request | Put order 12 and amount 100 on the node Request. Request scope means every lookup inside one HTTP request returns the same object, and the next request builds a new one. | focus: 0
step: 2. Bean | Move to Bean and run the sample. The request for order 12 keeps amount 100 on that bean until the response is finished. | focus: 1
step: 3. End | On the last node End, check the boundary. Asking for request scope on a background thread fails, because that thread has no current request bound to it. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. The request for order 12 keeps amount 100 on that bean until the response is finished. On the right write the name Request scope. Request scope means every lookup inside one HTTP request returns the same object, and the next request builds a new one. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Asking for request scope on a background thread fails, because that thread has no current request bound to it. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Request scope.

## 3. Lifecycle callbacks

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ke ek seekhne wale scene mein a system like Zomato could reuse one shared helper and still close it cleanly. Yeh Zomato ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Bean scope aur lifecycle sirf padhai ka example hai.
en: In a public learning example, a system like Zomato could reuse one shared helper and still close it cleanly. This is not a private number and not an internal design from Zomato.
:::

:::steps
title: Lifecycle callbacks
subtitle: Like Zomato showing order 12 seeing construct, use, then close
nodes: Construct | Ready | Use
captions: object born | callback | amount 100
pill: ok | focus
step: 1. Construct | Put order 12 and amount 100 on the node Construct. After construction an init callback runs to make the bean ready, and amount should not be used before that callback. | focus: 0
step: 2. Ready | Move to Ready and run the sample. The bean for order 12 is constructed, init loads the rate, and only then is tax computed on amount 100. | focus: 1
step: 3. Use | On the last node Use, check the boundary. If init fails and you still call the method, amount 100 is calculated with an unfinished rate. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. The bean for order 12 logs construct, then use 100, then close. Call this part Lifecycle callbacks. The lifecycle has three big stops: construct, use, and close. Close is where a resource must be released. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. If the close method is skipped when an exception fires, a connection pool leaks. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Lifecycle callbacks unfinished if you skip that line.

### 3.1 Construct then use

:::steps
title: Construct then use
subtitle: Like Zomato and Construct then use
nodes: Construct | Ready | Use
captions: object born | callback | amount 100
pill: ok | focus
step: 1. Construct | Put order 12 and amount 100 on the node Construct. After construction an init callback runs to make the bean ready, and amount should not be used before that callback. | focus: 0
step: 2. Ready | Move to Ready and run the sample. The bean for order 12 is constructed, init loads the rate, and only then is tax computed on amount 100. | focus: 1
step: 3. Use | On the last node Use, check the boundary. If init fails and you still call the method, amount 100 is calculated with an unfinished rate. | focus: 2
:::

A reviewer asks what Construct then use changes for a single request. After construction an init callback runs to make the bean ready, and amount should not be used before that callback. You answer with the sample, not with a diagram full of arrows. The bean for order 12 is constructed, init loads the rate, and only then is tax computed on amount 100. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Construct then use. Then apply this break: If init fails and you still call the method, amount 100 is calculated with an unfinished rate. Both checks belong in the spoken answer. Keep the name Construct then use tied to order 12 and amount 100 so the revision stays concrete.

### 3.2 Close and release

:::steps
title: Close and release
subtitle: Like Zomato and Close and release
nodes: Use | Close | Free
captions: work done | callback | resource gone
pill: ok | focus
step: 1. Use | Put order 12 and amount 100 on the node Use. The close callback runs when the container is shutting down, and that is the place to close a file or a client. | focus: 0
step: 2. Close | Move to Close and run the sample. After order 12 uses amount 100, the log says close, which means the resource has been given back. | focus: 1
step: 3. Free | On the last node Free, check the boundary. Setting the object to null is not close. A pool keeps the connection until close is actually called. | focus: 2
:::

Learn the rule by executing it once. The close callback runs when the container is shutting down, and that is the place to close a file or a client. The execution is small on purpose: order 12, amount 100. After order 12 uses amount 100, the log says close, which means the resource has been given back. After that execution, Close and release is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Setting the object to null is not close. A pool keeps the connection until close is actually called. If you describe only the green case, a reviewer will ask what Close and release does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

This program shows Close and release with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java LifeCycleLog.java run
public class LifeCycleLog {
    public static void main(String[] args) {
        // concept-model of construct, then use amount 100, then close
        StringBuilder log = new StringBuilder();
        log.append("construct ");
        int amount = 100;
        log.append("use ").append(amount).append(" ");
        log.append("close order 12");
        System.out.println(log);
    }
}
```

**Expected output**

```output
construct use 100 close order 12
```

## 4. Creation order

:::company
name: Zomato
url: https://www.zomato.com/
hi: Zomato ke ek seekhne wale scene mein a system like Zomato could reuse one shared helper and still close it cleanly. Yeh Zomato ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Bean scope aur lifecycle sirf padhai ka example hai.
en: In a public learning example, a system like Zomato could reuse one shared helper and still close it cleanly. This is not a private number and not an internal design from Zomato.
:::

:::steps
title: Creation order
subtitle: Like Zomato showing dependencies built before order 12
nodes: Tax | Billing | Call
captions: built first | needs tax | then 100
pill: ok | focus
step: 1. Tax | Put order 12 and amount 100 on the node Tax. Creation order follows dependencies: a bean nobody needs yet can wait, and a bean that is required is built first. | focus: 0
step: 2. Billing | Move to Billing and run the sample. Before order 12, the tax bean is built, then billing, and then the method runs with amount 100. | focus: 1
step: 3. Call | On the last node Call, check the boundary. If two beans depend on each other with no clear order, startup reports a circular error. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. Billing for order 12 is created only after the tax bean exists, so amount 100 has a rate. On the right write the name Creation order. The container builds the beans that others depend on first, and only then builds the beans that need them. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. A lazy bean is not created until the first request, so startup looks fast and the first call can be slow. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Creation order.

### 4.1 Dependencies first

:::steps
title: Dependencies first
subtitle: Like Zomato and Dependencies first
nodes: Tax | Billing | Call
captions: built first | needs tax | then 100
pill: ok | focus
step: 1. Tax | Put order 12 and amount 100 on the node Tax. Creation order follows dependencies: a bean nobody needs yet can wait, and a bean that is required is built first. | focus: 0
step: 2. Billing | Move to Billing and run the sample. Before order 12, the tax bean is built, then billing, and then the method runs with amount 100. | focus: 1
step: 3. Call | On the last node Call, check the boundary. If two beans depend on each other with no clear order, startup reports a circular error. | focus: 2
:::

Separate the word from the effect. The word is Dependencies first. The effect on the sample is next. Creation order follows dependencies: a bean nobody needs yet can wait, and a bean that is required is built first. Before order 12, the tax bean is built, then billing, and then the method runs with amount 100. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. If two beans depend on each other with no clear order, startup reports a circular error. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that Dependencies first must handle.

### 4.2 Lazy bean

:::steps
title: Lazy bean
subtitle: Like Zomato and Lazy bean
nodes: Startup | First | Later
captions: skipped | order 12 | then cached
pill: ok | focus
step: 1. Startup | Put order 12 and amount 100 on the node Startup. A lazy bean is not created at startup. The container builds it the first time someone asks for it. | focus: 0
step: 2. First | Move to First and run the sample. The first request, order 12 with amount 100, creates the lazy tax bean, and later calls reuse that object when the scope is singleton. | focus: 1
step: 3. Later | On the last node Later, check the boundary. Lazy hides a configuration error from startup, so a bad config explodes on the first production request. | focus: 2
:::

Hold the helper story to one order. A lazy bean is not created at startup. The container builds it the first time someone asks for it. Do the arithmetic or the status check out loud. The first request, order 12 with amount 100, creates the lazy tax bean, and later calls reuse that object when the scope is singleton. That concrete line is the whole point of studying Lazy bean with amount 100.

Before you close the page, say the break without looking. Lazy hides a configuration error from startup, so a bad config explodes on the first production request. Then say the success sample again: order 12, amount 100, under the name Lazy bean. If either sentence is missing, the revision is not done.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A singleton means one instance for the whole app, unless you deliberately. | A singleton means one instance for the whole app, unless you deliberately construct a separate object.
line: A mutable singleton is a shared bean whose field changes during a. | A mutable singleton is a shared bean whose field changes during a request, so the next caller sees that change.
line: Prototype scope means each lookup, such as a getBean style call, returns. | Prototype scope means each lookup, such as a getBean style call, returns a new object and does not share the previous one.
line: Request scope means every lookup inside one HTTP request returns the same. | Request scope means every lookup inside one HTTP request returns the same object, and the next request builds a new one.
line: After construction an init callback runs to make the bean ready, and. | After construction an init callback runs to make the bean ready, and amount should not be used before that callback.
line: The close callback runs when the container is shutting down, and that. | The close callback runs when the container is shutting down, and that is the place to close a file or a client.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Singleton scope.** One shared instance means this in plain words. A singleton means one instance for the whole app, unless you deliberately construct a separate object. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. The first call for order 12 records hit 1, and the second call with amount 100 records hit 2, both on the same object. If you cannot recompute that by hand, the definition is still foggy.
- **2. Prototype and request scope.** Read this as a bug you want to prevent. Prototype scope means each lookup, such as a getBean style call, returns a new object and does not share the previous one. The safe walk uses order 12 and amount 100. The first lookup for order 12 stores amount 100 on its own object, and the second lookup stores 100 on a different object. That is Prototype on each lookup with the numbers still visible, not a definition floating alone.
- **3. Lifecycle callbacks.** A reviewer asks what Construct then use changes for a single request. After construction an init callback runs to make the bean ready, and amount should not be used before that callback. You answer with the sample, not with a diagram full of arrows. The bean for order 12 is constructed, init loads the rate, and only then is tax computed on amount 100. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. Creation order.** Separate the word from the effect. The word is Dependencies first. The effect on the sample is next. Creation order follows dependencies: a bean nobody needs yet can wait, and a bean that is required is built first. Before order 12, the tax bean is built, then billing, and then the method runs with amount 100. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain One shared instance using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: A singleton means one instance for the whole app, unless you deliberately construct a separate object. Sample: The first call for order 12 records hit 1, and the second call with amount 100 records hit 2, both on the same object.

1. Write the inputs: order id 12 and amount 100. The node Ask holds that sample.
2. Apply the rule: A singleton means one instance for the whole app, unless you deliberately construct a separate object.
3. Compute the sample result: The first call for order 12 records hit 1, and the second call with amount 100 records hit 2, both on the same object.
4. After that, write the boundary: If you construct a fresh object, the counter starts at 1 and does not continue the shared counter.

**Edges:** Boundary: If you construct a fresh object, the counter starts at 1 and does not continue the shared counter. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run A mutable singleton. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: A mutable singleton is a shared bean whose field changes during a request, so the next caller sees that change. Sample: If order 12 writes amount 100 onto a shared field, the next order can read 100 even when its own amount is different.

1. Write the inputs: order id 12 and amount 100. The node State holds that sample.
2. Apply the rule: A mutable singleton is a shared bean whose field changes during a request, so the next caller sees that change.
3. Compute the sample result: If order 12 writes amount 100 onto a shared field, the next order can read 100 even when its own amount is different.
4. After that, write the boundary: Keep request data in a local variable, not in a singleton field, unless that data is truly global.

**Edges:** Boundary: Keep request data in a local variable, not in a singleton field, unless that data is truly global. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does Prototype on each lookup change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: Prototype scope means each lookup, such as a getBean style call, returns a new object and does not share the previous one. Sample: The first lookup for order 12 stores amount 100 on its own object, and the second lookup stores 100 on a different object.

1. Write the inputs: order id 12 and amount 100. The node Lookup holds that sample.
2. Apply the rule: Prototype scope means each lookup, such as a getBean style call, returns a new object and does not share the previous one.
3. Compute the sample result: The first lookup for order 12 stores amount 100 on its own object, and the second lookup stores 100 on a different object.
4. After that, write the boundary: If you inject a prototype into a singleton only through the constructor, it is created once and stays that one object.

**Edges:** Boundary: If you inject a prototype into a singleton only through the constructor, it is created once and stays that one object. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk Request scope by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: Request scope means every lookup inside one HTTP request returns the same object, and the next request builds a new one. Sample: The request for order 12 keeps amount 100 on that bean until the response is finished.

1. Write the inputs: order id 12 and amount 100. The node Request holds that sample.
2. Apply the rule: Request scope means every lookup inside one HTTP request returns the same object, and the next request builds a new one.
3. Compute the sample result: The request for order 12 keeps amount 100 on that bean until the response is finished.
4. After that, write the boundary: Asking for request scope on a background thread fails, because that thread has no current request bound to it.

**Edges:** Boundary: Asking for request scope on a background thread fails, because that thread has no current request bound to it. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of Construct then use, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: After construction an init callback runs to make the bean ready, and amount should not be used before that callback. Sample: The bean for order 12 is constructed, init loads the rate, and only then is tax computed on amount 100.

1. Write the inputs: order id 12 and amount 100. The node Construct holds that sample.
2. Apply the rule: After construction an init callback runs to make the bean ready, and amount should not be used before that callback.
3. Compute the sample result: The bean for order 12 is constructed, init loads the rate, and only then is tax computed on amount 100.
4. After that, write the boundary: If init fails and you still call the method, amount 100 is calculated with an unfinished rate.

**Edges:** Boundary: If init fails and you still call the method, amount 100 is calculated with an unfinished rate. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach Close and release to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: The close callback runs when the container is shutting down, and that is the place to close a file or a client. Sample: After order 12 uses amount 100, the log says close, which means the resource has been given back.

1. Write the inputs: order id 12 and amount 100. The node Use holds that sample.
2. Apply the rule: The close callback runs when the container is shutting down, and that is the place to close a file or a client.
3. Compute the sample result: After order 12 uses amount 100, the log says close, which means the resource has been given back.
4. After that, write the boundary: Setting the object to null is not close. A pool keeps the connection until close is actually called.

**Edges:** Boundary: Setting the object to null is not close. A pool keeps the connection until close is actually called. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Bean scope and lifecycle. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Zomato.

## Q&A

:::qa
What is Prototype on each lookup, in one definition a fresher can repeat?
---
Prototype scope means each lookup, such as a getBean style call, returns a new object and does not share the previous one. The sample for this answer is order 12 with amount 100. The first lookup for order 12 stores amount 100 on its own object, and the second lookup stores 100 on a different object. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If you inject a prototype into a singleton only through the constructor, it is created once and stays that one object. Do not invent a private number or an internal design for Zomato, because you do not have that data. You may say that a system like Zomato could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run Request scope on order 12 with amount 100?
---
Request scope means every lookup inside one HTTP request returns the same object, and the next request builds a new one. The sample for this answer is order 12 with amount 100. The request for order 12 keeps amount 100 on that bean until the response is finished. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Asking for request scope on a background thread fails, because that thread has no current request bound to it. Do not invent a private number or an internal design for Zomato, because you do not have that data. You may say that a system like Zomato could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of Construct then use?
---
After construction an init callback runs to make the bean ready, and amount should not be used before that callback. The sample for this answer is order 12 with amount 100. The bean for order 12 is constructed, init loads the rate, and only then is tax computed on amount 100. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If init fails and you still call the method, amount 100 is calculated with an unfinished rate. Do not invent a private number or an internal design for Zomato, because you do not have that data. You may say that a system like Zomato could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for Close and release?
---
The close callback runs when the container is shutting down, and that is the place to close a file or a client. The sample for this answer is order 12 with amount 100. After order 12 uses amount 100, the log says close, which means the resource has been given back. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Setting the object to null is not close. A pool keeps the connection until close is actually called. Do not invent a private number or an internal design for Zomato, because you do not have that data. You may say that a system like Zomato could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining One shared instance?
---
A singleton means one instance for the whole app, unless you deliberately construct a separate object. The sample for this answer is order 12 with amount 100. The first call for order 12 records hit 1, and the second call with amount 100 records hit 2, both on the same object. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If you construct a fresh object, the counter starts at 1 and does not continue the shared counter. Do not invent a private number or an internal design for Zomato, because you do not have that data. You may say that a system like Zomato could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for A mutable singleton, and why those numbers?
---
A mutable singleton is a shared bean whose field changes during a request, so the next caller sees that change. The sample for this answer is order 12 with amount 100. If order 12 writes amount 100 onto a shared field, the next order can read 100 even when its own amount is different. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Keep request data in a local variable, not in a singleton field, unless that data is truly global. Do not invent a private number or an internal design for Zomato, because you do not have that data. You may say that a system like Zomato could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

