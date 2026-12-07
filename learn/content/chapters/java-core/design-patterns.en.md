---
title: Design Patterns
slug: design-patterns
section: java-core
description: Strategy, Builder, and a tiny eager Singleton, plus when not to use a pattern.
tags: [patterns, strategy, builder]
---

## Why it matters

A design pattern is a written name for a shape that programmers build again and again. Once the name is shared, two people see the same picture. "This is Strategy" means the rule lives in a separate object, and you can swap it. A pattern is not magic code from a library. It is a small design you can write with ordinary classes.

This chapter asks three questions. When is a pattern's name useful, and when should you not force it? How does Strategy swap a rule through an interface? How does Builder build an object with many fields, and what does an eager Singleton cost? Factory and Observer are not running files. Their sketches are in the text, so the names become recognizable.

Both programs finish. The first program applies two rules to one price. The second program sets a pizza's size and cheese through a builder. There is no separate `.java` file for Singleton, because its shape is small and its cost is clearer in prose. First decide whether a rule is changing or data is changing. Then look at the code.

## Definition

A pattern is a named shape for a problem you have already seen. Strategy is a family of behaviours behind one interface, chosen at the call. Builder assembles a value step by step when a constructor would need too many parameters. Singleton is one shared instance. It is rarely the optimal choice, because a hidden global is hard to test. Factory hides which concrete class is built. Observer notifies listeners when something changes.

## Example

Brute force is a chain of if on a string mode. The better step is Strategy: the caller holds the interface and you pass the behaviour. The optimal construction, when there are many optional fields, is a builder that returns the finished value. Singleton is the brute global. Prefer passing the one object in. A factory is optimal when the caller must not name the concrete class.

#### 1.1 A shared name

Swiggy uses the shared name Strategy for a discount rule and Builder for a pizza order. The names help a team talk. They are not Swiggy's private design document.

#### 2.1 Swap the rule

Swiggy uses Strategy for discounts so the billing call stays the same while the rule object changes. The sample's 15, 85, and 100 are lesson arithmetic. They are not Swiggy's private discount code.

#### 2.2 An interface is the strategy

```java StrategyDemo.java run
interface Discount {
    int apply(int price);
}

class NoDiscount implements Discount {
    public int apply(int price) {
        return price;
    }
}

class FlatDiscount implements Discount {
    public int apply(int price) {
        return price - 15;
    }
}

public class StrategyDemo {
    public static void main(String[] args) {
        // Same call, two rules. The variable holds the rule.
        Discount discount = new FlatDiscount();
        System.out.println(discount.apply(100));
        discount = new NoDiscount();
        System.out.println(discount.apply(100));
    }
}
```

**Expected output**

```output
85
100
```

#### 3.1 Builder for many fields

`return this` builds the chain. One line holds `size`, then `cheese`, then `build`. Each method returns the builder, and the last method returns the pizza. The call reads like a sentence. You can break a long chain onto separate lines. The result stays the same.

```java PizzaDemo.java run
class Pizza {
    final String size;
    final boolean cheese;

    Pizza(String size, boolean cheese) {
        this.size = size;
        this.cheese = cheese;
    }

    static class Builder {
        private String size = "small";
        private boolean cheese;

        Builder size(String size) {
            this.size = size;
            return this;
        }

        Builder cheese(boolean cheese) {
            this.cheese = cheese;
            return this;
        }

        Pizza build() {
            return new Pizza(size, cheese);
        }
    }
}

public class PizzaDemo {
    public static void main(String[] args) {
        // Builder sets size and cheese, then build returns the Pizza.
        Pizza pizza = new Pizza.Builder().size("large").cheese(true).build();
        System.out.println(pizza.size);
        System.out.println(pizza.cheese);
    }
}
```

**Expected output**

```output
large
true
```

`size` prints as a string. `cheese` is a boolean, so `true` prints. The builder replaced the default `"small"` with `"large"`. `build` called the `Pizza` constructor. `main` reads the fields. There is no setter in `main`.

If you run only `new Pizza.Builder().build()`, the size stays `small` and the cheese stays `false`, because those are the defaults. Understand it from the defaults: a step you skip stays on the builder's field initializer. So choose the default with care. A wrong default quietly builds the wrong order.

Swiggy uses a Builder for a pizza order, with named steps for size and cheese. The sample's `large` and `true` are lesson values. They are not Swiggy's private menu builder.

#### 3.2 Eager singleton and its cost

Eager Singleton means: the object is created as soon as the class loads, and it does not wait for the first `getInstance` call. A `static final` field holds that one object. The constructor is private, so a second `new` cannot happen from outside. `getInstance` returns that same one object.

```text
final class Config {
    private static final Config INSTANCE = new Config();

    private Config() {}

    static Config getInstance() {
        return INSTANCE;
    }
}
```

Read about lazy Singleton later, when the object should be built on the first call. Mistakes are easy when you write double-checked locking. That code is not in this chapter. The eager shape is clear in the sketch above. Recognize it, and remember its cost: the object is built early, and it becomes global.

A factory sketch is a different question. The caller does not call `new`. One method decides which object to give. A notifier example:

```text
Notifier make(String kind) {
    if (kind.equals("console")) {
        return new ConsoleNotifier();
    }
    return new SilentNotifier();
}
```

An observer sketch is about notification. An order is saved. The mailer should know. The audit log should know. The order class does not need the detail of the mail. It has a list of listeners. At save time it tells every listener.

```text
order.addListener(mailer);
order.addListener(audit);
order.save();
```

> Remember: Strategy swaps a rule, Builder builds an object with named steps, and an eager Singleton builds one object early and keeps it global. A factory chooses, and an observer tells. If there is only one shape, write the direct code. A pattern is a name, not a force.

## Dry run

StrategyDemo prints 85. A behaviour computed 85, and the caller did not contain the formula. Swap the strategy and the number changes without a new if. PizzaDemo prints large. The builder or the factory set the size, and large is the field that was printed. If the constructor had ten parameters, the builder's step-by-step set is the point of that print.

## Common mistakes

- A singleton for a value a test must replace. Pass it in.
- Strategy with one implementation forever. Then a method was enough.
- A builder that still allows a half-built object to escape. Build at the end.
- Naming a pattern and skipping the problem. The problem comes first.

## Summary

- **1. Why patterns.** The other says "that thing that applies at the end of the price".
- **2. Strategy.** The rule changes, and the method that holds the price does not.
- **3. Builder and Singleton.** The constructor `new Pizza("large", true)` is short, and in this file it is easy to understand.
- Strategy swaps a rule, Builder builds an object with named steps, and an eager Singleton builds one object early and keeps it global. A factory chooses, and an observer tells. If there is only one shape, write the direct code. A pattern is a name, not a force.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. How does a pattern's name help a team, if the JDK has no `Pattern` class to import?

:::answer
**Answer:** A pattern's name helps a team use one word for one design, such as `Discount` for "the rule applied to a price." The JDK has no `Pattern` class to import for this. The name is shared vocabulary, not a type in `java.util`.

```java PatternNameAnswer.java run
public class PatternNameAnswer {
    interface Discount {
        int apply(int price);
    }

    public static void main(String[] args) {
        // The shared word is Discount. There is no java.util class named Pattern to import.
        System.out.println("Discount");
        Discount rule = price -> price - 15;
        System.out.println(rule.apply(100));
    }
}
```

```output
Discount
85
```
:::

2. Why can Strategy be too much when one discount will always stay?

:::answer
**Answer:** Strategy is too much when one discount will always stay, because Strategy is a slot you can refill with a different rule object. A rule that never changes is a method.

```java OneRuleAnswer.java run
public class OneRuleAnswer {
    static int alwaysFifteenOff(int price) {
        return price - 15;
    }

    public static void main(String[] args) {
        // One rule that never changes is just a method
        System.out.println(alwaysFifteenOff(100));
        System.out.println(alwaysFifteenOff(15));
    }
}
```

```output
85
0
```
:::

3. `StrategyDemo` calls `apply(100)` both times. Why are the outputs `85` and `100` different?

:::answer
**Answer:** Both calls are `apply(100)`, and the outputs differ because the object in `discount` changes. `FlatOff` returns `100 - 15`, which is 85. `FullPrice` returns the price unchanged, which is 100. The call text stays the same. The variable's type is the interface `Discount` both times.

```java TwoRulesAnswer.java run
public class TwoRulesAnswer {
    interface Discount {
        int apply(int price);
    }

    static class FlatOff implements Discount {
        public int apply(int price) {
            return price - 15;
        }
    }

    static class FullPrice implements Discount {
        public int apply(int price) {
            return price;
        }
    }

    public static void main(String[] args) {
        Discount discount = new FlatOff();
        System.out.println(discount.apply(100));
        discount = new FullPrice();
        // Same call, second object, so 100 stays 100
        System.out.println(discount.apply(100));
    }
}
```

```output
85
100
```
:::

## Interview Q&A

:::qa
Is a design pattern a class or a name?
---
A pattern is a name for a shape. There is nothing like `import java.util.Strategy` in the JDK. You write the shape with an ordinary interface and ordinary classes. The name exists so two programmers can call the same picture by one word. In an interview, say the shape with the name.
:::

:::qa
How do you decide between Strategy and keeping the rule in an if?
---
If there are two rules and they read clearly in the same method, an `if` is fine. If the rules keep growing, different people write them, and the call site should not be touched for every new rule, Strategy is right. A new class implements the interface. The old `apply` call stays. `StrategyDemo` shows that.
:::

:::qa
When is a Builder better than a constructor?
---
When there are many fields and `true, false, true` at the call site has lost its meaning. A builder names every step: `size`, `cheese`, then `build`. Defaults live in the builder's fields. A step you skip stays at the default. The real object arrives after `build`. A two-field `Pizza` was also clear from a constructor.
:::

:::qa
What does an eager Singleton cost?
---
A `static final` field builds the object as soon as the class loads. It does not wait for the first call. If the constructor is expensive, the cost lands at that moment, even if the object is not needed yet. A private constructor stops a second `new`. `getInstance` returns that one reference.
:::

:::qa
How is a factory method different from Strategy?
---
A factory chooses an object. `make("console")` decides inside whether to give a `ConsoleNotifier` or a `SilentNotifier`. The caller does not write `new`. The choice stays in one method. If there is only one class, this method is an extra turn. Strategy runs the rule after the choice. `apply` does not care whether `FlatDiscount` or `NoDiscount` is inside.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Interfaces](https://docs.oracle.com/javase/tutorial/java/IandI/createinterface.html)
2. [Classes](https://docs.oracle.com/javase/tutorial/java/javaOO/classes.html)
3. [Nested classes](https://docs.oracle.com/javase/tutorial/java/javaOO/nested.html)
4. [Enum types](https://docs.oracle.com/javase/tutorial/java/javaOO/enum.html)
5. [Object-oriented concepts](https://docs.oracle.com/javase/tutorial/java/concepts/index.html)
6. [Inheritance](https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html)
