---
title: Inversion of control and dependency injection
slug: ioc-and-di
section: spring
description: Dependency injection means the helper is passed in. Inversion of control means a box calls you and stores the helper, so your class does not call new.
tags: [ioc, di, constructor]
template: concept
code: java
---

## Why it matters

Passing a fee into a gate is dependency injection, and you can already do it. The missing piece is who keeps the fee. If every desk calls `new`, you get two prices. If one box stores the fee and hands the same object out, both desks charge 40. Interviewers want those two names kept apart. Where you'll see this in a real job: the mess desk and the lab desk share one fee rule, and a change to 40 is made once.

## Definition

Dependency injection means a class receives its helper instead of constructing it. Inversion of control means the class does not decide when it runs or what it is given. A box stores the objects and returns them when asked. Your class works on what it was given.

Think of a cloakroom token. You do not sew a new coat for every student. The room holds the coat. Two windows can hand out the same ticket's coat. The token is the name. The coat is the bean. You will meet Spring's name for the box in the next chapter.

Tiny example: one `Fee(40)` put into a box, then read back, prints 40. A second read is the same object, so `==` is true.

## How it works

### Injection is the parameter

`Gate` in the first chapter took a `Fee` in its constructor. That is injection. The dependency is `Fee`. The injection point is the constructor. A setter can also inject, and it can be forgotten: you can call `charge` before `setFee`, and the gate has nothing to read. A constructor cannot be forgotten. The object does not exist until the fee exists. Prefer the constructor. Use a setter only when the helper truly changes later, which a fee for one term does not.

`TwoDesks` builds one fee and passes it to two gates. Both prints are 40. There is one `new Fee`, not two. That is the sharing you want. Copying the number 40 into two classes is not sharing. The next edit will miss one of the copies.

### The box is the inversion

`TinyBox` is a few lines that store objects by name. `put` saves the fee under `"fee"`. `get` returns it. The gate's code does not call `new`. The box does not know what a fee is. It holds `Object`. The caller casts. That cast is the clumsy part Spring removes, and this chapter keeps it so you can see the box without a framework.

`SameBean` gets the fee twice. `first == second` is true. The box did not copy the object. Both variables point at the one fee `main` stored. A container's default is this: one instance, many askers. A later chapter will name that the singleton scope and will show the other scope, where each ask builds a new object. Do not print an identity hash to prove it. `==` on the two references is a stable true or false.

Inversion is the direction of the call. Your code does not reach out and build the world. Something outside starts, stores, and hands over. In a web app the outside is the request. You do not call your controller. The server calls it, and the controller already holds the desk it was given. `TinyBox` is not a server. It is the storage half of that idea, small enough to read in one screen.

| | constructor injection | setter injection | a storage box |
| --- | --- | --- | --- |
| What it is | The helper is a constructor argument | The helper arrives through a method | A name maps to one object |
| Syntax | `new Gate(fee)` | `gate.setFee(fee)` then `charge()` | `box.put("fee", fee)` then `box.get("fee")` |
| When to use | The helper is required | The helper can change, which is rare | Many callers need the same helper |
| Performance or memory | One field, set once | A window where the field is still empty | One object, many `get` calls |
| Common pitfall | A long parameter list you should split | Calling the work before the setter | Casting `Object` and getting the name wrong |

Which one should you pick? Required helpers go in the constructor. A box, and later the container, is how those constructors get called from one place. Do not use a setter to dodge a constructor. The empty window is how a null fee becomes a crash on the first student.

Spring's container is this box plus the ability to call the constructors itself by reading them. `TinyBox` still needs `main` to `put` the fee. The next chapter's context builds the fee because a marker on the class asks it to. The marker is not this chapter.

## Example

Two desks, one fee. Then two reads of the box. Guess the lines.

```java TwoDesks.java run
public class TwoDesks {
    public static void main(String[] args) {
        // one fee object, two desks
        Fee fee = new Fee(40);
        Gate mess = new Gate(fee);
        Gate lab = new Gate(fee);
        System.out.println(mess.charge());
        System.out.println(lab.charge());
    }
}

class Fee {
    private final int price;

    Fee(int price) {
        this.price = price;
    }

    int price() {
        return price;
    }
}

class Gate {
    private final Fee fee;

    Gate(Fee fee) {
        this.fee = fee;
    }

    int charge() {
        return fee.price();
    }
}
```

**Expected output**

```output
40
40
```

```java SameBean.java run
public class SameBean {
    public static void main(String[] args) {
        // the box returns the same object on the second get
        Box box = new Box();
        box.put("fee", new Fee(40));
        Fee first = (Fee) box.get("fee");
        Fee second = (Fee) box.get("fee");
        System.out.println(first.price());
        System.out.println(first == second);
    }
}

class Box {
    private final java.util.HashMap<String, Object> beans = new java.util.HashMap<String, Object>();

    void put(String name, Object bean) {
        beans.put(name, bean);
    }

    Object get(String name) {
        return beans.get(name);
    }
}

class Fee {
    private final int price;

    Fee(int price) {
        this.price = price;
    }

    int price() {
        return price;
    }
}
```

**Expected output**

```output
40
true
```

`TwoDesks` calls `new Fee` once. Both gates hold that reference, so both charges are 40. `SameBean` stores that idea under a name. The cast is the caller's job because the box stores `Object`. `true` means the second get did not construct a fee. If `put` had been called with a new fee between the gets, `==` would be false. This program puts once.

Try it yourself. `SameBean` puts one fee and gets it twice. What are the two lines?

:::answer
40, then true. The price is the fee's field. true means both variables are the same object. The box did not clone it. A second put with a different fee would make == false, and this program does not do that.
:::

## Common mistakes

- Using the words IoC and DI as if they were the same sentence. Injection is the parameter. Inversion is who holds the object and who calls.
- A setter that leaves the fee null until someone remembers.
- Copying the number 40 into two classes and calling it one rule.
- Printing an identity hash to prove sharing. Compare the references with `==`.
- Expecting `TinyBox` to call constructors for you. You still `put`.
- A cast to the wrong type. The name `"fee"` must be the name you stored.

## Summary

- **Injection.** `TwoDesks` passes one fee into two gates. Both lines are 40.
- **Constructor.** The gate cannot exist without the fee. A setter can be skipped.
- **Box.** `put` then `get` stores the helper by name.
- **Same object.** The second get is `==` to the first, so the line is true.
- **Not Spring yet.** The container that builds the fee for you is the next chapter.

Next, `ApplicationContext` is that box, and Boot starts it from a main method.

## Practice

1. `TwoDesks` builds one `Fee(40)` and two gates. What is printed?

:::answer
40, then 40. There is one new Fee. Both gates call price on that object. Two separate new Fee(40) calls would also print 40 and 40, but they would not be one rule. This program shares the object.
:::

2. `SameBean` gets the fee twice without another `put`. Why is the second line true?

:::answer
The box stores the reference it was given. get returns that reference both times. first == second compares references, not a printed hash, so the answer is stable. true means one object. The price line is 40 because that is the fee that was put.
:::

## Interview Q&A

:::qa
What is the difference between dependency injection and inversion of control?
---
Dependency injection is the helper arriving from outside, usually as a constructor argument. TwoDesks injects one Fee into two gates. Inversion of control is who is in charge of the object graph. Your class does not call new for its collaborators and does not decide when it is called. A box, and later Spring, stores the objects and hands them out. Injection is the parameter. Inversion is the box and the outside caller. People mix the names. Keep them apart.
:::

:::qa
Why prefer a constructor over a setter?
---
A constructor runs before the object is usable. Forget the fee and the program does not compile. A setter can be skipped, and the first charge then fails or reads a default you did not mean. A fee for a term does not change halfway through a request. Put it in the constructor. Use a setter only when the collaborator is optional or replaced, and even then know the empty window.
:::

:::qa
What does SameBean prove?
---
It proves the box returns the stored reference. first == second is true, and the price is 40. The box did not call the fee constructor on get. That is the default sharing a container gives you. The cast is visible because this box stores Object. Spring's getBean is the typed version of that get. You will call it in the next chapter. You will not print identity hashes. == is enough here.
:::

:::qa
Is TinyBox Spring?
---
No. It is a HashMap with put and get, written so the idea fits on one page. Spring's ApplicationContext also stores objects and returns them, and it can construct them by reading your classes. TinyBox cannot. main still builds the fee and puts it. The point of this chapter is the direction of control, not the annotation. If the box idea is fuzzy, the annotation will not clear it up.
:::

:::qa
Why is copying the number 40 not sharing?
---
Two fields both set to 40 drift apart the day one of them becomes 45. TwoDesks has one Fee object. Change that object's price, if it were not final, and both desks would see it. The final field is set once, in one constructor call. One new, two users. That is the sharing a mess fee needs. A container's job is to be the place that one new happens.
:::
