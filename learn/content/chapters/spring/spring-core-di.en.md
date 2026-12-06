---
title: "IoC and Dependency Injection"
slug: spring-core-di
section: spring
description: "Learn IoC and dependency injection by tracing order 12 and amount 100, including a missing helper."
tags: [ioc, dependency-injection, container]
---

## Introduction

IoC and Dependency Injection is a rule you should be able to say out loud in a backend interview. Inversion of Control means your class does not call new for its helpers. Dependency Injection means those helpers are passed in from outside. A picture that helps: a restaurant plates order 12, while the platform hands over the rider instead of the restaurant hiring one. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: The container owns new, Two ways to pass a helper, Interfaces and fakes, and Fail at startup. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: a missing helper name should fail while the app starts, not in the middle of amount 100. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. The container owns new

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could pass a tax helper into billing from outside. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur IoC aur Dependency Injection sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could pass a tax helper into billing from outside. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: The container owns new
subtitle: Like Swiggy showing helpers for order 12 built by the container
nodes: Class | Container | Object
captions: your code | calls new | ready object
pill: ok | focus
step: 1. Class | Put order 12 and amount 100 on the node Class. IoC means the framework, the library that starts the app, calls new, and your class receives a ready object. | focus: 0
step: 2. Container | Move to Container and run the sample. Before order 12 runs, the container has already built the billing object and the tax helper, so amount 100 does not trigger new. | focus: 1
step: 3. Object | On the last node Object, check the boundary. If your code still calls new on the helper, the container is not in control and a test cannot swap the helper. | focus: 2
:::

Learn the rule by executing it once. IoC is the shift of the new keyword out of your method and into the container, and DI is how the finished helper comes back in. The execution is small on purpose: order 12, amount 100. For order 12 the container builds the billing object and the tax helper before amount 100 is used. After that execution, The container owns new is a thing you did, not a heading you memorised.

The failure mode is part of the feature. If the business method still calls new, a test cannot replace that helper with a fake. If you describe only the green case, a reviewer will ask what The container owns new does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 Inversion of Control

:::steps
title: Inversion of Control
subtitle: Like Swiggy and Inversion of Control
nodes: Class | Container | Object
captions: your code | calls new | ready object
pill: ok | focus
step: 1. Class | Put order 12 and amount 100 on the node Class. IoC means the framework, the library that starts the app, calls new, and your class receives a ready object. | focus: 0
step: 2. Container | Move to Container and run the sample. Before order 12 runs, the container has already built the billing object and the tax helper, so amount 100 does not trigger new. | focus: 1
step: 3. Object | On the last node Object, check the boundary. If your code still calls new on the helper, the container is not in control and a test cannot swap the helper. | focus: 2
:::

Inversion of Control means this in plain words. IoC means the framework, the library that starts the app, calls new, and your class receives a ready object. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Before order 12 runs, the container has already built the billing object and the tax helper, so amount 100 does not trigger new. If you cannot recompute that by hand, the definition is still foggy.

The boundary for Inversion of Control is the case people skip. If your code still calls new on the helper, the container is not in control and a test cannot swap the helper. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised.

### 1.2 Dependency injection

:::steps
title: Dependency injection
subtitle: Like Swiggy and Dependency injection
nodes: Billing | Helper | Total
captions: needs tax | passed in | 105
pill: ok | focus
step: 1. Billing | Put order 12 and amount 100 on the node Billing. DI means a required object arrives as a parameter, so the class lists what it needs instead of building it. | focus: 0
step: 2. Helper | Move to Helper and run the sample. Billing for order 12 receives tax percent 5, tax on amount 100 is 5, and the total returned is 105. | focus: 1
step: 3. Total | On the last node Total, check the boundary. A null helper crashes on the first use of amount 100, which is later than a failure at startup. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. Billing for order 12 receives tax percent 5, tax on amount 100 is 5, and the total returned is 105. Call this part Dependency injection. DI means a required object arrives as a parameter, so the class lists what it needs instead of building it. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. A null helper crashes on the first use of amount 100, which is later than a failure at startup. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Dependency injection unfinished if you skip that line.

This program shows Dependency injection with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java DiOrderTotal.java run
public class DiOrderTotal {
    public static void main(String[] args) {
        // concept-model of a container that injects a tax percent into billing
        int amount = 100;
        int taxPercent = 5;
        int tax = amount * taxPercent / 100;
        int total = amount + tax;
        System.out.println("order 12 total " + total);
    }
}
```

**Expected output**

```output
order 12 total 105
```

## 2. Two ways to pass a helper

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could pass a tax helper into billing from outside. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur IoC aur Dependency Injection sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could pass a tax helper into billing from outside. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: Two ways to pass a helper
subtitle: Like Swiggy showing order 12 receiving the helper in the constructor
nodes: Args | Final | Ready
captions: required | cannot change | safe to call
pill: ok | focus
step: 1. Args | Put order 12 and amount 100 on the node Args. Constructor injection passes the helper as a constructor argument, so the field can be final and the object is never half built. | focus: 0
step: 2. Final | Move to Final and run the sample. For order 12, new Billing(tax) stores the helper, then amount 100 with 5 percent tax returns a total of 105. | focus: 1
step: 3. Ready | On the last node Ready, check the boundary. Forgetting the argument is a compile error, which is earlier and clearer than a null pointer on the first order. | focus: 2
:::

Hold the helper story to one order. Constructor injection makes the helper required, while setter injection leaves a window where the object exists without the helper. Do the arithmetic or the status check out loud. Order 12 should accept amount 100 only after the tax helper is already set, or the total will be wrong. That concrete line is the whole point of studying Two ways to pass a helper with amount 100.

Before you close the page, say the break without looking. Setting a private field by reflection hides the dependency from the constructor signature. Then say the success sample again: order 12, amount 100, under the name Two ways to pass a helper. If either sentence is missing, the revision is not done.

### 2.1 Constructor injection

:::steps
title: Constructor injection
subtitle: Like Swiggy and Constructor injection
nodes: Args | Final | Ready
captions: required | cannot change | safe to call
pill: ok | focus
step: 1. Args | Put order 12 and amount 100 on the node Args. Constructor injection passes the helper as a constructor argument, so the field can be final and the object is never half built. | focus: 0
step: 2. Final | Move to Final and run the sample. For order 12, new Billing(tax) stores the helper, then amount 100 with 5 percent tax returns a total of 105. | focus: 1
step: 3. Ready | On the last node Ready, check the boundary. Forgetting the argument is a compile error, which is earlier and clearer than a null pointer on the first order. | focus: 2
:::

Read this as a bug you want to prevent. Constructor injection passes the helper as a constructor argument, so the field can be final and the object is never half built. The safe walk uses order 12 and amount 100. For order 12, new Billing(tax) stores the helper, then amount 100 with 5 percent tax returns a total of 105. That is Constructor injection with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. Forgetting the argument is a compile error, which is earlier and clearer than a null pointer on the first order. Keep amount 100 as the good input for Constructor injection, then show the input that must not follow the same branch. That pair is the answer.

### 2.2 Setter injection

:::steps
title: Setter injection
subtitle: Like Swiggy and Setter injection
nodes: Empty | Set | Use
captions: object exists | helper arrives | then bill
pill: ok | focus
step: 1. Empty | Put order 12 and amount 100 on the node Empty. Setter injection builds the object first and sets the helper later, which is sound only when the helper is truly optional. | focus: 0
step: 2. Set | Move to Set and run the sample. An empty billing object is created, setTax runs, and only then does order 12 accept amount 100. | focus: 1
step: 3. Use | On the last node Use, check the boundary. If a request arrives between construction and the setter, amount 100 runs with a null helper. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. An empty billing object is created, setTax runs, and only then does order 12 accept amount 100. On the right write the name Setter injection. Setter injection builds the object first and sets the helper later, which is sound only when the helper is truly optional. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. If a request arrives between construction and the setter, amount 100 runs with a null helper. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Setter injection.

## 3. Interfaces and fakes

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could pass a tax helper into billing from outside. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur IoC aur Dependency Injection sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could pass a tax helper into billing from outside. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: Interfaces and fakes
subtitle: Like Swiggy showing order 12 tax hiding behind an interface
nodes: Interface | Impl | Billing
captions: method list | real body | stores the list
pill: ok | focus
step: 1. Interface | Put order 12 and amount 100 on the node Interface. An interface is a list of methods without bodies, and billing should store that interface type, not one concrete class. | focus: 0
step: 2. Impl | Move to Impl and run the sample. For order 12, TaxCalculator.tax of amount 100 returns 5 whether the object behind the interface is real or fake. | focus: 1
step: 3. Billing | On the last node Billing, check the boundary. If billing imports the concrete HTTP class, a unit test cannot run without the network. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. On order 12, TaxCalculator.tax of amount 100 returns 5 whether the object behind it is real or fake. Call this part Interfaces and fakes. Depending on an interface lets the same billing class talk to a real tax client or to a test fake. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. Depending on a concrete HTTP class forces a unit test to need the network. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave Interfaces and fakes unfinished if you skip that line.

### 3.1 Program to an interface

:::steps
title: Program to an interface
subtitle: Like Swiggy and Program to an interface
nodes: Interface | Impl | Billing
captions: method list | real body | stores the list
pill: ok | focus
step: 1. Interface | Put order 12 and amount 100 on the node Interface. An interface is a list of methods without bodies, and billing should store that interface type, not one concrete class. | focus: 0
step: 2. Impl | Move to Impl and run the sample. For order 12, TaxCalculator.tax of amount 100 returns 5 whether the object behind the interface is real or fake. | focus: 1
step: 3. Billing | On the last node Billing, check the boundary. If billing imports the concrete HTTP class, a unit test cannot run without the network. | focus: 2
:::

A reviewer asks what Program to an interface changes for a single request. An interface is a list of methods without bodies, and billing should store that interface type, not one concrete class. You answer with the sample, not with a diagram full of arrows. For order 12, TaxCalculator.tax of amount 100 returns 5 whether the object behind the interface is real or fake. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Program to an interface. Then apply this break: If billing imports the concrete HTTP class, a unit test cannot run without the network. Both checks belong in the spoken answer. Keep the name Program to an interface tied to order 12 and amount 100 so the revision stays concrete.

### 3.2 Swap a fake in a test

:::steps
title: Swap a fake in a test
subtitle: Like Swiggy and Swap a fake in a test
nodes: Fake | Test | Assert
captions: fixed 5 | no network | total 105
pill: ok | focus
step: 1. Fake | Put order 12 and amount 100 on the node Fake. A fake is a test object that returns a fixed answer, and injection is what lets the test pass that fake in. | focus: 0
step: 2. Test | Move to Test and run the sample. The fake returns 5 for amount 100, so the test for order 12 expects total 105 and never calls a real service. | focus: 1
step: 3. Assert | On the last node Assert, check the boundary. A fake that always returns 0 hides a bug when production tax is 5, so the test name should say the rate is stubbed. | focus: 2
:::

Learn the rule by executing it once. A fake is a test object that returns a fixed answer, and injection is what lets the test pass that fake in. The execution is small on purpose: order 12, amount 100. The fake returns 5 for amount 100, so the test for order 12 expects total 105 and never calls a real service. After that execution, Swap a fake in a test is a thing you did, not a heading you memorised.

The failure mode is part of the feature. A fake that always returns 0 hides a bug when production tax is 5, so the test name should say the rate is stubbed. If you describe only the green case, a reviewer will ask what Swap a fake in a test does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

## 4. Fail at startup

:::company
name: Swiggy
url: https://www.swiggy.com/
hi: Swiggy ke ek seekhne wale scene mein a system like Swiggy could pass a tax helper into billing from outside. Yeh Swiggy ka private number nahi hai, kyunki andar ka design humein pata nahi, aur IoC aur Dependency Injection sirf padhai ka example hai.
en: In a public learning example, a system like Swiggy could pass a tax helper into billing from outside. This is not a private number and not an internal design from Swiggy.
:::

:::steps
title: Fail at startup
subtitle: Like Swiggy showing a missing name stopping before order 12
nodes: Name | Lookup | Fail
captions: taxPercent | map miss | stop
pill: ok | focus
step: 1. Name | Put order 12 and amount 100 on the node Name. A bean is an object the container manages, and a missing bean means the name you asked for was never registered. | focus: 0
step: 2. Lookup | Move to Lookup and run the sample. Billing asks for taxPercent, the map has no such name, and order 12 never runs with amount 100. | focus: 1
step: 3. Fail | On the last node Fail, check the boundary. A typo in the name, followed by a default of 0, looks like a logic bug later instead of a startup failure. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. Order 12 with amount 100 does not run until the name taxPercent is registered. On the right write the name Fail at startup. The useful failure happens while the container starts, when the app can still refuse traffic. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. A circular dependency means two classes each ask for the other in the constructor, so neither can be built first. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Fail at startup.

### 4.1 Missing bean

:::steps
title: Missing bean
subtitle: Like Swiggy and Missing bean
nodes: Name | Lookup | Fail
captions: taxPercent | map miss | stop
pill: ok | focus
step: 1. Name | Put order 12 and amount 100 on the node Name. A bean is an object the container manages, and a missing bean means the name you asked for was never registered. | focus: 0
step: 2. Lookup | Move to Lookup and run the sample. Billing asks for taxPercent, the map has no such name, and order 12 never runs with amount 100. | focus: 1
step: 3. Fail | On the last node Fail, check the boundary. A typo in the name, followed by a default of 0, looks like a logic bug later instead of a startup failure. | focus: 2
:::

Separate the word from the effect. The word is Missing bean. The effect on the sample is next. A bean is an object the container manages, and a missing bean means the name you asked for was never registered. Billing asks for taxPercent, the map has no such name, and order 12 never runs with amount 100. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. A typo in the name, followed by a default of 0, looks like a logic bug later instead of a startup failure. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that Missing bean must handle.

This program shows Missing bean with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java DiMissingBean.java run
public class DiMissingBean {
    public static void main(String[] args) {
        // concept-model shows a missing helper failing before order 12 runs
        java.util.Map<String, Integer> beans = new java.util.HashMap<>();
        String name = "taxPercent";
        if (!beans.containsKey(name)) {
            System.out.println("missing taxPercent for order 12");
            return;
        }
        System.out.println("ran amount 100");
    }
}
```

**Expected output**

```output
missing taxPercent for order 12
```

### 4.2 Circular dependency

:::steps
title: Circular dependency
subtitle: Like Swiggy and Circular dependency
nodes: Billing | Tax | Stop
captions: needs tax | needs billing | startup stops
pill: ok | focus
step: 1. Billing | Put order 12 and amount 100 on the node Billing. A circular dependency means class A asks for B in its constructor while B asks for A, so the container cannot finish either one. | focus: 0
step: 2. Tax | Move to Tax and run the sample. Billing for order 12 needs tax, and the tax constructor needs billing, so startup stops before amount 100 is used. | focus: 1
step: 3. Stop | On the last node Stop, check the boundary. A setter cycle can sometimes be constructed, but it hides the loop. For a required helper, a constructor cycle that fails fast is the clearer signal. | focus: 2
:::

Hold the helper story to one order. A circular dependency means class A asks for B in its constructor while B asks for A, so the container cannot finish either one. Do the arithmetic or the status check out loud. Billing for order 12 needs tax, and the tax constructor needs billing, so startup stops before amount 100 is used. That concrete line is the whole point of studying Circular dependency with amount 100.

Before you close the page, say the break without looking. A setter cycle can sometimes be constructed, but it hides the loop. For a required helper, a constructor cycle that fails fast is the clearer signal. Then say the success sample again: order 12, amount 100, under the name Circular dependency. If either sentence is missing, the revision is not done.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: IoC means the framework, the library that starts the app, calls new,. | IoC means the framework, the library that starts the app, calls new, and your class receives a ready object.
line: DI means a required object arrives as a parameter, so the class. | DI means a required object arrives as a parameter, so the class lists what it needs instead of building it.
line: Constructor injection passes the helper as a constructor argument, so the field. | Constructor injection passes the helper as a constructor argument, so the field can be final and the object is never half built.
line: Setter injection builds the object first and sets the helper later, which. | Setter injection builds the object first and sets the helper later, which is sound only when the helper is truly optional.
line: An interface is a list of methods without bodies, and billing should. | An interface is a list of methods without bodies, and billing should store that interface type, not one concrete class.
line: A fake is a test object that returns a fixed answer, and. | A fake is a test object that returns a fixed answer, and injection is what lets the test pass that fake in.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The container owns new.** Inversion of Control means this in plain words. IoC means the framework, the library that starts the app, calls new, and your class receives a ready object. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Before order 12 runs, the container has already built the billing object and the tax helper, so amount 100 does not trigger new. If you cannot recompute that by hand, the definition is still foggy.
- **2. Two ways to pass a helper.** Read this as a bug you want to prevent. Constructor injection passes the helper as a constructor argument, so the field can be final and the object is never half built. The safe walk uses order 12 and amount 100. For order 12, new Billing(tax) stores the helper, then amount 100 with 5 percent tax returns a total of 105. That is Constructor injection with the numbers still visible, not a definition floating alone.
- **3. Interfaces and fakes.** A reviewer asks what Program to an interface changes for a single request. An interface is a list of methods without bodies, and billing should store that interface type, not one concrete class. You answer with the sample, not with a diagram full of arrows. For order 12, TaxCalculator.tax of amount 100 returns 5 whether the object behind the interface is real or fake. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. Fail at startup.** Separate the word from the effect. The word is Missing bean. The effect on the sample is next. A bean is an object the container manages, and a missing bean means the name you asked for was never registered. Billing asks for taxPercent, the map has no such name, and order 12 never runs with amount 100. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain Inversion of Control using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: IoC means the framework, the library that starts the app, calls new, and your class receives a ready object. Sample: Before order 12 runs, the container has already built the billing object and the tax helper, so amount 100 does not trigger new.

1. Write the inputs: order id 12 and amount 100. The node Class holds that sample.
2. Apply the rule: IoC means the framework, the library that starts the app, calls new, and your class receives a ready object.
3. Compute the sample result: Before order 12 runs, the container has already built the billing object and the tax helper, so amount 100 does not trigger new.
4. After that, write the boundary: If your code still calls new on the helper, the container is not in control and a test cannot swap the helper.

**Edges:** Boundary: If your code still calls new on the helper, the container is not in control and a test cannot swap the helper. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run Dependency injection. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: DI means a required object arrives as a parameter, so the class lists what it needs instead of building it. Sample: Billing for order 12 receives tax percent 5, tax on amount 100 is 5, and the total returned is 105.

1. Write the inputs: order id 12 and amount 100. The node Billing holds that sample.
2. Apply the rule: DI means a required object arrives as a parameter, so the class lists what it needs instead of building it.
3. Compute the sample result: Billing for order 12 receives tax percent 5, tax on amount 100 is 5, and the total returned is 105.
4. After that, write the boundary: A null helper crashes on the first use of amount 100, which is later than a failure at startup.

**Edges:** Boundary: A null helper crashes on the first use of amount 100, which is later than a failure at startup. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does Constructor injection change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: Constructor injection passes the helper as a constructor argument, so the field can be final and the object is never half built. Sample: For order 12, new Billing(tax) stores the helper, then amount 100 with 5 percent tax returns a total of 105.

1. Write the inputs: order id 12 and amount 100. The node Args holds that sample.
2. Apply the rule: Constructor injection passes the helper as a constructor argument, so the field can be final and the object is never half built.
3. Compute the sample result: For order 12, new Billing(tax) stores the helper, then amount 100 with 5 percent tax returns a total of 105.
4. After that, write the boundary: Forgetting the argument is a compile error, which is earlier and clearer than a null pointer on the first order.

**Edges:** Boundary: Forgetting the argument is a compile error, which is earlier and clearer than a null pointer on the first order. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk Setter injection by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: Setter injection builds the object first and sets the helper later, which is sound only when the helper is truly optional. Sample: An empty billing object is created, setTax runs, and only then does order 12 accept amount 100.

1. Write the inputs: order id 12 and amount 100. The node Empty holds that sample.
2. Apply the rule: Setter injection builds the object first and sets the helper later, which is sound only when the helper is truly optional.
3. Compute the sample result: An empty billing object is created, setTax runs, and only then does order 12 accept amount 100.
4. After that, write the boundary: If a request arrives between construction and the setter, amount 100 runs with a null helper.

**Edges:** Boundary: If a request arrives between construction and the setter, amount 100 runs with a null helper. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of Program to an interface, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: An interface is a list of methods without bodies, and billing should store that interface type, not one concrete class. Sample: For order 12, TaxCalculator.tax of amount 100 returns 5 whether the object behind the interface is real or fake.

1. Write the inputs: order id 12 and amount 100. The node Interface holds that sample.
2. Apply the rule: An interface is a list of methods without bodies, and billing should store that interface type, not one concrete class.
3. Compute the sample result: For order 12, TaxCalculator.tax of amount 100 returns 5 whether the object behind the interface is real or fake.
4. After that, write the boundary: If billing imports the concrete HTTP class, a unit test cannot run without the network.

**Edges:** Boundary: If billing imports the concrete HTTP class, a unit test cannot run without the network. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach Swap a fake in a test to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: A fake is a test object that returns a fixed answer, and injection is what lets the test pass that fake in. Sample: The fake returns 5 for amount 100, so the test for order 12 expects total 105 and never calls a real service.

1. Write the inputs: order id 12 and amount 100. The node Fake holds that sample.
2. Apply the rule: A fake is a test object that returns a fixed answer, and injection is what lets the test pass that fake in.
3. Compute the sample result: The fake returns 5 for amount 100, so the test for order 12 expects total 105 and never calls a real service.
4. After that, write the boundary: A fake that always returns 0 hides a bug when production tax is 5, so the test name should say the rate is stubbed.

**Edges:** Boundary: A fake that always returns 0 hides a bug when production tax is 5, so the test name should say the rate is stubbed. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on IoC and Dependency Injection. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Swiggy.

## Q&A

:::qa
What is Constructor injection, in one definition a fresher can repeat?
---
Constructor injection passes the helper as a constructor argument, so the field can be final and the object is never half built. The sample for this answer is order 12 with amount 100. For order 12, new Billing(tax) stores the helper, then amount 100 with 5 percent tax returns a total of 105. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Forgetting the argument is a compile error, which is earlier and clearer than a null pointer on the first order. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run Setter injection on order 12 with amount 100?
---
Setter injection builds the object first and sets the helper later, which is sound only when the helper is truly optional. The sample for this answer is order 12 with amount 100. An empty billing object is created, setTax runs, and only then does order 12 accept amount 100. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If a request arrives between construction and the setter, amount 100 runs with a null helper. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of Program to an interface?
---
An interface is a list of methods without bodies, and billing should store that interface type, not one concrete class. The sample for this answer is order 12 with amount 100. For order 12, TaxCalculator.tax of amount 100 returns 5 whether the object behind the interface is real or fake. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If billing imports the concrete HTTP class, a unit test cannot run without the network. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for Swap a fake in a test?
---
A fake is a test object that returns a fixed answer, and injection is what lets the test pass that fake in. The sample for this answer is order 12 with amount 100. The fake returns 5 for amount 100, so the test for order 12 expects total 105 and never calls a real service. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A fake that always returns 0 hides a bug when production tax is 5, so the test name should say the rate is stubbed. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining Inversion of Control?
---
IoC means the framework, the library that starts the app, calls new, and your class receives a ready object. The sample for this answer is order 12 with amount 100. Before order 12 runs, the container has already built the billing object and the tax helper, so amount 100 does not trigger new. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. If your code still calls new on the helper, the container is not in control and a test cannot swap the helper. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for Dependency injection, and why those numbers?
---
DI means a required object arrives as a parameter, so the class lists what it needs instead of building it. The sample for this answer is order 12 with amount 100. Billing for order 12 receives tax percent 5, tax on amount 100 is 5, and the total returned is 105. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. A null helper crashes on the first use of amount 100, which is later than a failure at startup. Do not invent a private number or an internal design for Swiggy, because you do not have that data. You may say that a system like Swiggy could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

