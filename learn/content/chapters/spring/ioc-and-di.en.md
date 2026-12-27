---
title: Inversion of control and dependency injection
slug: ioc-and-di
section: spring
description: "Dependency injection hands a class the object it needs, and inversion of control means the framework creates that object and passes it in."
tags: [ioc, di, constructor]
template: concept
code: java
---

## Why it matters

Passing a fee into a gate is dependency injection, and you can already do that by hand. The missing piece is who holds onto the fee: when every desk calls `new`, you end up with two separate objects, whereas when one box stores the fee and hands out the same object, both desks charge 40. Interviewers expect you to keep those two terms—injection and inversion—separate. Where you'll see this in a real job: two desks share a single fee rule, so changing the price to 40 happens in one place.

## Definition

Think of plugging a lamp into a wall socket instead of building your own power generator inside the lamp: the power arrives from outside, and the building manages the grid. Dependency injection means a class receives the object it needs instead of building it itself. Inversion of control means that instead of you constructing objects, the framework creates them, stores them in a box, and hands them over—and your class does not decide when it runs, because something outside calls it with the helpers it was given.

Tiny example: one `Fee(40)` placed into a box and read back prints 40, and a second read returns the exact same object so `==` is true.

## How it works

### Injection is the parameter

`Gate` in the first chapter took a `Fee` in its constructor, which is injection. The dependency is `Fee`—the object the gate needs in order to work—and the injection point is the constructor, where that object enters. Spring supports constructor, setter, and field injection (`@Autowired` on a field), and **constructor injection is the recommended default** for four reasons: fields can be `final` (immutable), missing dependencies fail fast at compile/startup time, unit tests can call `new Gate(new Fee(40))` with zero Spring setup, and every collaborator is visible in the signature. With a single constructor, `@Autowired` is optional—Spring uses it automatically (you only need `@Autowired` to pick one when a class has multiple constructors). By contrast, field injection hides dependencies behind reflection and cannot use `final`, while setters leave a window where `charge()` can be called before `setFee()`.

### Circular dependencies

What if `DeskA` requires `DeskB` in its constructor, and `DeskB` requires `DeskA`? Neither can be constructed first, so Spring fails fast at startup with `BeanCurrentlyInCreationException` (Spring Boot disables circular references by default). Setter or field injection can sometimes break a cycle if explicitly enabled, because objects are instantiated before fields are set, but that masks a design flaw. The real fix is to redesign: extract the shared logic into a third class `C` that both `A` and `B` depend on (or use an event/interface), keeping `@Lazy` only as a temporary last resort.

`TwoDesks` builds one fee and passes it to two gates, so both print 40. There is only one `new Fee` call and no second copy. That is the sharing you want: copying the number 40 into two separate classes creates a second copy, and the next edit will miss one of them and leave the two desks showing different prices.

### The box is the inversion

`TinyBox` uses a few lines to store objects by name: `put` saves the fee under `"fee"`, and `get` returns it without the gate ever calling `new`. Because the box does not know what a fee is and holds `Object`, the caller has to cast—telling the compiler that the returned object is a `Fee`. That cast is the clumsy part that Spring removes, and this chapter keeps it visible so you can see the box without a framework.

`SameBean` fetches the fee twice, and `first == second` evaluates to `true` because the box did not copy the object; both variables point to the same fee that `main` stored. A container's default works the same way—one instance shared across many callers—which a later chapter will name the singleton scope (alongside the scope where each request builds a new object). Leave identity hashes out of your output since they change every run, whereas `==` on two references gives a stable `true` or `false`.

Inversion describes the direction of the call: your code does not reach out and build the world, because something outside starts, stores, and hands over the pieces. In a web app, that outside caller is the incoming request—you do not call your controller, the server calls it, and the controller already holds the desk it was given. `TinyBox` is the storage half of that idea, kept small enough to read on one screen.

| | constructor injection | setter injection | a storage box |
| --- | --- | --- | --- |
| What it is | The helper is a constructor argument | The helper arrives through a method | A name maps to one object |
| Syntax | `new Gate(fee)` | `gate.setFee(fee)` then `charge()` | `box.put("fee", fee)` then `box.get("fee")` |
| When to use | The helper is required | The helper can change, which is rare | Many callers need the same helper |
| Performance or memory | One field, set once | A window where the field is still empty | One object, many `get` calls |
| Common pitfall | A long parameter list you should split | Calling the work before the setter | Casting `Object` and getting the name wrong |

Which one should you pick? Required helpers go in the constructor, and a box (and later the container) is how those constructors get called from one central place. A setter is the wrong place to hide a required fee, because the first call crashes on an empty field when the fee has not arrived yet.

Spring's container is this box combined with the ability to read and call constructors itself. While `TinyBox` still needs `main` to `put` the fee, the next chapter's context builds the fee automatically because a marker on the class asks it to. That marker belongs to the next chapter; here, focus on the direction of control.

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

`TwoDesks` calls `new Fee` once. Both gates hold that reference, so both charges are 40. A reference means the variable points at that object. `SameBean` stores that idea under a name. The cast is the caller's job because the box stores `Object`. `true` means the second get did not construct a fee. A `put` of a new fee between the gets would make `==` false. This program puts once.

Try it yourself. `SameBean` puts one fee and gets it twice. What are the two lines?

:::answer
40, then true. The price is the fee's field. true means both variables are the same object. The box did not clone it. A second put with a different fee would make == false, and this program does not do that.
:::

## Common mistakes

- Using the words IoC and DI as one sentence. Injection is the parameter. Inversion is who holds the object and who calls.
- A setter that leaves the fee empty until someone calls `setFee`.
- Copying the number 40 into two classes and calling that one rule.
- Printing an identity hash to prove sharing. Compare the references with `==`.
- Expecting `TinyBox` to call constructors for you. You still `put`.
- A cast to the wrong type. The name `"fee"` must be the name you stored.

## Summary

- **Injection.** `TwoDesks` passes one fee into two gates. Both lines are 40.
- **Constructor.** The gate cannot exist without the fee. A setter can be skipped.
- **Box.** `put` then `get` stores the helper by name.
- **Same object.** The second get is `==` to the first, so the line is true.
- **Plain Java still.** The container that builds the fee for you is the next chapter.

Next, `ApplicationContext` is that box, and Boot starts it from a main method.

## Practice

1. Suppose you create one `Fee(65)` and pass it to three gates (`mess`, `lab`, and `library`). What do all three print, and how many `Fee` objects exist in memory?

:::answer
65, 65, and 65. Only one Fee object exists in memory, because new Fee(65) ran once and all three gates hold a reference to that same instance. Changing to a setter or field injection would not be needed here—constructor injection keeps the fee final and guaranteed.
:::

2. Service `A` takes `B` in its constructor, and `B` takes `A` in its constructor. What happens when Spring Boot starts, and what is the cleanest fix?

:::answer
Startup fails immediately with BeanCurrentlyInCreationException because neither A nor B can be constructed first (circular references are disabled by default in Spring Boot). The cleanest fix is to redesign: extract the shared work into a third bean C that both A and B inject, breaking the cycle.
:::

## Interview Q&A

:::qa
What is the difference between dependency injection and inversion of control?
---
Dependency injection means a class receives the object it needs, usually as a constructor argument. TwoDesks passes one Fee into two gates. Inversion of control means this: instead of you constructing objects, the framework creates them and hands them over. Your class also does not decide when it is called. A box, and later Spring, stores the objects. Injection is the parameter. Inversion is the box and the outside caller. Keep the two names apart.
:::

:::qa
Why does the constructor fit a required helper?
---
A constructor runs before the object is usable. Forget the fee and the program does not compile. A setter can be skipped, and the first charge then fails or reads a default you did not mean. A fee for a term does not change halfway through a request. Put it in the constructor. Use a setter when the collaborator is optional or replaced later. Even then, the field is empty until setFee runs.
:::

:::qa
What does SameBean prove?
---
It proves the box returns the stored reference. first == second is true, and the price is 40. The box did not call the fee constructor on get. That is the default sharing a container gives you. The cast is visible because this box stores Object. Spring's getBean is the typed version of that get. You will call it in the next chapter. Leave identity hashes out of the print. == is enough here.
:::

:::qa
Is TinyBox Spring?
---
TinyBox is a HashMap with put and get, written so the idea fits on one page. Spring's ApplicationContext also stores objects and returns them, and it can construct them by reading your classes. TinyBox cannot. main still builds the fee and puts it. The point of this chapter is the direction of control. The annotation comes later. The box idea has to be clear first.
:::

:::qa
Why is copying the number 40 a second rule?
---
Two fields both set to 40 drift apart the day one of them becomes 45. TwoDesks has one Fee object. Change that object's price, if it were not final, and both desks would see it. The final field is set once, in one constructor call. One new, two users. That is the sharing one fee rule needs. A container's job is to be the place where that one new happens.
:::

### Say this in the interview:

- "Constructor injection is the recommended default because dependencies can be `final`, missing beans fail fast, and unit tests can instantiate the class with `new` without Spring."
- "On a single constructor, `@Autowired` is optional; field injection (`@Autowired` on a field) hides dependencies and prevents immutability."
- "If `A` and `B` form a circular dependency, Spring Boot fails fast with `BeanCurrentlyInCreationException`; the real fix is extracting a third shared bean rather than enabling circular references."
