---
title: Design Patterns
slug: design-patterns
section: java-core
description: Strategy, Builder, and a tiny eager Singleton, plus when not to use a pattern.
tags: [patterns, strategy, builder]
---

## Introduction

A design pattern is a written name for a shape that programmers build again and again. Once the name is shared, two people see the same picture. "This is Strategy" means the rule lives in a separate object, and you can swap it. A pattern is not magic code from a library. It is a small design you can write with ordinary classes.

This chapter asks three questions. When is a pattern's name useful, and when should you not force it? How does Strategy swap a rule through an interface? How does Builder build an object with many fields, and what does an eager Singleton cost? Factory and Observer are not running files. Their sketches are in the text, so the names become recognizable.

Both programs finish. The first program applies two rules to one price. The second program sets a pizza's size and cheese through a builder. There is no separate `.java` file for Singleton, because its shape is small and its cost is clearer in prose. First decide whether a rule is changing or data is changing. Then look at the code.

A pattern helps in a backend when the team uses the same word. A pattern hurts when four classes are piled on top of one simple method. That is the stop in this chapter. Learn the name. Look at the shape. If the shape is used in one place and will stay in one place, write the direct code.

Swiggy uses Strategy for discounts and a Builder for a pizza order. The samples are that lesson. They are not Swiggy's private discount code, menu builder, or design document.

## 1. Why patterns

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: discount rule aur pizza order ke liye shared pattern naam use kare.
en: Swiggy uses a shared pattern name for a discount rule and for a pizza order. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: A shared name
subtitle: Like Swiggy calling the rule a Strategy
nodes: Name | Shape | Team
captions: Strategy | interface | same picture
pill: ok | name only
step: 1. Say the name | Both people see the same shape | focus: 0
step: 2. Do not force it | Extra classes for one rule are noise | focus: 1
step: 3. Team | In "A shared name", Team is the last stop, after Shape. The note "same picture" is what you check on this stop: Team means same picture at this moment. | focus: 2
:::

### 1.1 A shared name

:::steps
title: A shared name
subtitle: Like a worked trace of A shared name
nodes: build | import | shared | name
captions: start | check | result | edge
pill: ok | trace
step: 1. build | Picture two cooks in a tea shop. | focus: 0
step: 2. import | One says "the stamp discount". | focus: 1
step: 3. shared | The other says "that thing that applies at the end of the price". | focus: 2
step: 4. name | They are talking about the same code, but the talk gets long. | focus: 3
:::

Picture two cooks in a tea shop. One says "the stamp discount". The other says "that thing that applies at the end of the price". They are talking about the same code, but the talk gets long. Say Strategy, and both know: there is an interface, several classes implement that rule, and the caller does not need the detail of the concrete class.

Finding a name is the first benefit of a pattern. The second benefit is that the shape has already been thought through. You do not start from zero when you decide where to keep a rule. You already know the rule is an object you can swap. From the name Builder you know the object comes out once, after all the choices, from `build`. A half-built object does not escape in the middle.

A pattern is not a class you `import` from the JDK. The Gang of Four book made some names famous. You do not have to memorize the book. You should be able to write three names by hand: Strategy, Builder, Singleton. Factory and Observer sit nearby. Their code is small. The larger point is that you recognize when the shape is present.

In an interview, say a pattern's name when you can build a small version of its code. Remembering the name alone looks weak. "Strategy means an interface, and the main method calls that interface" is a complete line. "Strategy is very important" is an empty line. The programs in this chapter show that complete line.

Swiggy uses the shared name Strategy for a discount rule and Builder for a pizza order. The names help a team talk. They are not Swiggy's private design document.

### 1.2 Do not force them

There is one discount, and next year there will still be one. Building a `Discount` interface and two classes for that is noise. One method `applyFlat` is enough. A pattern is called for when the change really arrives in more than one shape, or when the object is so large that the constructor line cannot be read.

There are two fields, `size` and `cheese`. A constructor is direct and clear. A builder is better when there are many fields, many of them optional, and `true, false, true` at the call site has lost its meaning. For two arguments a builder is an extra class. An extra class costs reading time. Pay that cost when named steps make the call site clearer.

Think about Singleton only when there really must be one thing, such as one config object for one process. "I do not want to pass a parameter" is not a reason for Singleton. That is a global variable with a prettier name. In a test you cannot swap it without breaking the class. So ask first: are two instances actually wrong? If not, build an ordinary object and pass it.

Factory and Observer pass the same test. If only one class is being `new`ed, a factory method is an extra turn. If only one listener always does the same work, a list of listeners is noise. Write the direct call. Do not bring a pattern in so the file looks "professional". A professional file is one the next person can read in ten minutes.

## 2. Strategy

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: discount ke liye Strategy rakhe, taaki rule badle aur bill wala call same rahe.
en: Netflix uses Strategy for discounts so the rule changes while the billing call stays the same. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Discount strategy
subtitle: Like Netflix swapping a discount rule
nodes: Price | Strategy | Bill
captions: amount | rule object | result
pill: ok | rule swapped
step: 1. A flat rule | The sample price minus 15 becomes 85 | focus: 0
step: 2. No discount | That same sample price stays 100 | focus: 1
step: 3. Bill | In "Discount strategy", Bill is the last stop, after Strategy. The note "result" is what you check on this stop: Bill means result at this moment. | focus: 2
:::

### 2.1 Swap the rule

:::steps
title: Swap the rule
subtitle: Like a worked trace of Swap the rule
nodes: 100 | 15 | FlatDiscount | discount
captions: start | check | result | edge
pill: ok | trace
step: 1. 100 | Sometimes should come off. | focus: 0
step: 2. 15 | Sometimes nothing should come off. | focus: 1
step: 3. FlatDiscount | The rule changes, and the method that holds the price does not. | focus: 2
step: 4. discount | That is the moment for Strategy. | focus: 3
:::

The price is `100`. Sometimes `15` should come off. Sometimes nothing should come off. The rule changes, and the method that holds the price does not. That is the moment for Strategy. You put `FlatDiscount` in the `discount` variable one time, and `NoDiscount` another time. The call stays `discount.apply(100)`. The object inside is the rule that runs.

An `if` can do this too. `if (flat) return price - 15; else return price;`. For two rules an `if` is small and clear. A third rule arrives, a fourth arrives, and the rules live in separate files. Then the `if` line grows long, and every new rule touches that same method. In Strategy a new rule is a new class. The old `apply` call stays the same.

Picture the tea shop. The person who makes the bill does not rub the stamp. That person tells the stamp: apply your rule to this price. Today the flat stamp is on. Tomorrow there is no stamp. The hand that makes the bill stays the same. The stamp changes. `StrategyDemo` shows that. First flat, and the output is `85`. Then no discount, and the output is `100`.

Do not turn a rule into data until it really is data. You can make `15` a field, so the flat amount can change. In this small file `15` is written inside the method, because the question is not the amount. The question is that a whole rule can change like an object. Changing an amount is changing a number. Changing two different algorithms is Strategy.

Swiggy uses Strategy for discounts so the billing call stays the same while the rule object changes. The sample's 15, 85, and 100 are lesson arithmetic. They are not Swiggy's private discount code.

### 2.2 An interface is the strategy

The heart of Strategy is an interface. `Discount` says: `apply` takes an `int` and returns an `int`. `NoDiscount` returns the price as it was. `FlatDiscount` subtracts `15` from the price. `main` holds a reference of the interface type. The concrete class appears only on the `new` line. After that the code talks to the interface.

This is polymorphism, not a new spell. A reference of the parent type, a child object, and the method call lands on the child. The pattern's name sits on this shape when you deliberately make a place to swap the rule. Not every interface is called Strategy. `List` is an interface, but you call it "the collection's contract". Say Strategy when your purpose is to swap a rule.

`FlatDiscount` can make a negative price if the price is `10`. In this file the price is `100`, so the result is `85`. A real shop would think about `Math.max(0, price - 15)`. That guard is not in the demo, so you can see the subtraction clearly. A pattern does not forgive a business rule. A pattern only gives a place where the rule is written.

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

The first line is `100 - 15`. The second line is that same `100`, because the second rule removes nothing. The variable's type is `Discount` both times. The object changed. The call line did not. That is the swap. If you want a third rule, write a new class that `implements Discount` and put it in the variable. You do not have to touch the `println` line in `main`.

The interface is not a public class outside the file. `Discount`, `NoDiscount`, and `FlatDiscount` are in this file, package-private. The public class is `StrategyDemo`, so the file has that name. One file is enough for a small example. In a large service each rule can have its own file. The shape stays the same: an interface, implementations, and one call site.

## 3. Builder and Singleton

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: pizza order ke liye Builder use kare, size aur cheese naam wale steps se.
en: IRCTC uses a Builder for a pizza order, with named steps for size and cheese. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Pizza builder
subtitle: Like IRCTC building a pizza order with a builder
nodes: Size | Cheese | Build
captions: named step | named step | Pizza
pill: ok | one object
step: 1. Name the steps | size and cheese are set by name | focus: 0
step: 3. Build | The real Pizza appears when build runs | focus: 2
step: 2. Cheese | In "Pizza builder", Cheese sits between Size and Build. The note "named step" is what you check on this stop: Cheese means named step at this moment. | focus: 1
:::

### 3.1 Builder for many fields

:::steps
title: Builder for many fields
subtitle: Like a worked trace of Builder for many fields
nodes: new Pizza("large", true) | true | size("large") | cheese(true)
captions: start | check | result | edge
pill: ok | trace
step: 1. new Pizza("large", true) | The constructor is short, and in this file it is easy to understand. | focus: 0
step: 2. true | As soon as the fields grow, a line of booleans at the call site goes blind. | focus: 1
step: 3. size("large") | Which is cheese, which is sauce, which is extra onion? | focus: 2
step: 4. cheese(true) | A builder gives every step a name. | focus: 3
:::

The constructor `new Pizza("large", true)` is short, and in this file it is easy to understand. As soon as the fields grow, a line of booleans at the call site goes blind. Which `true` is cheese, which is sauce, which is extra onion? A builder gives every step a name. `size("large")` is readable as size. `cheese(true)` is readable as cheese.

The builder gathers values inside and gives the real `Pizza` at `build`. A half pizza does not escape in the middle. Defaults live here too. In this class the default size is `"small"` and the default cheese is `false`. You call only the step you want to change. A step you do not call stays at the default. `PizzaDemo` calls both steps, so the size is `large` and the cheese is `true`.

`return this` builds the chain. One line holds `size`, then `cheese`, then `build`. Each method returns the builder, and the last method returns the pizza. The call reads like a sentence. You can break a long chain onto separate lines. The result stays the same.

The pizza's fields are `final`. After the builder, the size and cheese inside the pizza do not change. If you want a new combination, run a new builder. This is a cousin of the record idea, but a builder helps more when there are many optional steps and you want to set them by name. In this two-field example a constructor would also have been fine. The builder is here to show the shape.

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

### 3.2 Eager singleton and its cost

:::steps
title: Eager singleton and its cost
subtitle: Like a worked trace of Eager singleton and its cost
nodes: getInstance | static final | new | INSTANCE
captions: start | check | result | edge
pill: ok | trace
step: 1. getInstance | Eager Singleton means: the object is created as soon as the class loads, and it does not wait for the first call. | focus: 0
step: 2. static final | A field holds that one object. | focus: 1
step: 3. new | The constructor is private, so a second cannot happen from outside. | focus: 2
step: 4. INSTANCE | returns that same one object. | focus: 3
:::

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

This is a sketch, not a running file. `INSTANCE` is created when the class is first used. Even if you never called `getInstance`, the constructor has already run when the class loads. If the constructor is expensive, reads a file, or touches the network, you pay that cost at a time when you might not need the config at all. That is the cost of eager: early, and always.

The second cost shows up in tests. Every caller writes `Config.getInstance()` directly. You want to give a different config in a test, but the call sites do not take a parameter. A global is hidden there. For a small, cheap thing with no side effect, an eager Singleton can be fine. For a connection, a clock, or anything a test wants to change, build an ordinary object and pass it through the constructor.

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

This is a factory method. The `if` is hidden inside, and the call site has `make("console")`. If there is only one concrete class, this method is an extra turn. If there are two or three classes, and choosing them should stay in one place, a factory keeps the call sites away from `new`. The difference from Strategy is this: Strategy runs a rule, and a factory chooses an object. Sometimes both sit together. Keep the names apart.

An observer sketch is about notification. An order is saved. The mailer should know. The audit log should know. The order class does not need the detail of the mail. It has a list of listeners. At save time it tells every listener.

```text
order.addListener(mailer);
order.addListener(audit);
order.save();
```

Inside `save` there is a loop over the list, and each listener hears a method such as `onSaved`. Adding a new listener does not change the order's `save`. If there is only one listener that always sends mail, writing `mailer.send()` directly is clearer. A list is right when the listeners keep changing and the subject does not need their detail.

> Remember: Strategy swaps a rule, Builder builds an object with named steps, and an eager Singleton builds one object early and keeps it global. A factory chooses, and an observer tells. If there is only one shape, write the direct code. A pattern is a name, not a force.

## Summary

- **1. Why patterns.** The other says "that thing that applies at the end of the price".
- **2. Strategy.** The rule changes, and the method that holds the price does not.
- **3. Builder and Singleton.** The constructor `new Pizza("large", true)` is short, and in this file it is easy to understand.
- Strategy swaps a rule, Builder builds an object with named steps, and an eager Singleton builds one object early and keeps it global. A factory chooses, and an observer tells. If there is only one shape, write the direct code. A pattern is a name, not a force.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. How does a pattern's name help a team, if the JDK has no `Pattern` class to import?

:::answer
**Answer:** A pattern's name helps a team use one word for one design, such as `Discount` for "the rule applied to a price." The JDK has no `Pattern` class to import for this. The name is shared vocabulary, not a type in `java.util`.

A pattern is a shape people have used before and given a short name. Nothing to import does not remove the value of that word. Wrapping four classes around a subtraction that will never change spends the word for nothing.

Walk the prints. The file declares a `Discount` interface and imports no pattern library. The first line is the word `Discount`. A lambda implements `apply` as `price - 15`. `apply(100)` prints `85`. Two people can say "the discount strategy" and point at that slot. They do not need a class named `Pattern`.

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

**Edges:** One shared word is enough for one idea. An empty vocabulary means every review describes the idea from scratch. A `null` rule cannot be applied. The limit is a pile of classes around a single subtraction that will never be swapped. Then the name costs more than it saves.
:::

2. Why can Strategy be too much when one discount will always stay?

:::answer
**Answer:** Strategy is too much when one discount will always stay, because Strategy is a slot you can refill with a different rule object. A rule that never changes is a method.

The caller of a strategy holds a `Discount` and can replace the object without rewriting the call. With one permanent rule there is nothing to replace, so the interface and the extra classes are weight.

Walk the prints. `alwaysFifteenOff(100)` subtracts 15 and prints `85`. `alwaysFifteenOff(15)` prints `0`. There is no interface, no second class, and no variable to swap. The method is the whole design.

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

**Edges:** A price of 0 would print `-15` with this arithmetic, so a real price list would decide a floor. One rule stays a method. The argument is an `int`, so it cannot be `null`. The limit is a second rule the caller must choose. That is when the interface starts to earn its place.
:::

3. `StrategyDemo` calls `apply(100)` both times. Why are the outputs `85` and `100` different?

:::answer
**Answer:** Both calls are `apply(100)`, and the outputs differ because the object in `discount` changes. `FlatOff` returns `100 - 15`, which is 85. `FullPrice` returns the price unchanged, which is 100. The call text stays the same.

The variable's type is the interface `Discount` both times. The strategy is the object, not the number 100.

Walk the prints. `discount` starts as `new FlatOff()`. `apply(100)` prints `85`. The variable is then assigned `new FullPrice()`. The second `apply(100)` prints `100`. `main` did not edit the print line. It changed which object the variable points at.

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

**Edges:** One rule object produces one of these lines. A price of 0 on `FlatOff` would print `-15`. A `null` `discount` throws when `apply` is called. The limit is expecting the input 100 to decide the result. The result follows the object. A third rule is a third class that implements `Discount`, and the call site can stay.
:::

4. What help does Builder `return this` give at the call site?

:::answer
**Answer:** `return this` gives the call site the same builder back, so the next method is called on that result. The line reads as named steps. Without the return, each step would be a separate statement, or the caller would be back to a constructor full of unlabeled booleans.

`this` is the object the method was called on. Returning it is what makes `new Pizza().size("large").cheese(true)` one expression.

Walk the prints. `new Pizza()` starts with size `"small"` and cheese false. `size("large")` stores `"large"` and returns that same object. `cheese(true)` stores true and returns it again. The lines are `large` and `true`. If `size` returned `void`, the chain would not compile.

```java BuilderChainAnswer.java run
public class BuilderChainAnswer {
    static final class Pizza {
        String size = "small";
        boolean cheese;

        Pizza size(String value) {
            this.size = value;
            return this;
        }

        Pizza cheese(boolean value) {
            this.cheese = value;
            return this;
        }
    }

    public static void main(String[] args) {
        // return this hands the same object back, so the next call can chain
        Pizza pizza = new Pizza().size("large").cheese(true);
        System.out.println(pizza.size);
        System.out.println(pizza.cheese);
    }
}
```

```output
large
true
```

**Edges:** No setter calls leave `small` and `false`. One call, `size("large")` alone, changes only the size. A `null` size would be stored if you passed it; this call passes `"large"`. The limit is a `void` setter: the chain is gone, and a long constructor of bare booleans is the confusion the names were there to remove.
:::

5. What are the defaults of `Pizza.Builder`, and how does `PizzaDemo` change them?

:::answer
**Answer:** `Pizza.Builder` defaults to size `"small"` and cheese `false`, because those are the field initializers. The demo changes them by calling `size("large")` and `cheese(true)` before `build`.

A default is the value a skipped step leaves behind. `build` copies the builder fields into a new `Pizza`. It does not invent a third set of values.

Walk the prints. `new Pizza.Builder().build()` calls no setters. The first line is `small`. The second is `false`. The next builder calls both setters, then `build`. The third line is `large`. The fourth is `true`. The skipped-step pizza did not become null. It kept the initializer values.

```java PizzaDefaultsAnswer.java run
public class PizzaDefaultsAnswer {
    static final class Pizza {
        final String size;
        final boolean cheese;

        private Pizza(String size, boolean cheese) {
            this.size = size;
            this.cheese = cheese;
        }

        static final class Builder {
            String size = "small";
            boolean cheese = false;

            Builder size(String value) {
                this.size = value;
                return this;
            }

            Builder cheese(boolean value) {
                this.cheese = value;
                return this;
            }

            Pizza build() {
                return new Pizza(size, cheese);
            }
        }
    }

    public static void main(String[] args) {
        Pizza plain = new Pizza.Builder().build();
        Pizza changed = new Pizza.Builder().size("large").cheese(true).build();
        // Skipped steps keep the builder field initializers
        System.out.println(plain.size);
        System.out.println(plain.cheese);
        System.out.println(changed.size);
        System.out.println(changed.cheese);
    }
}
```

```output
small
false
large
true
```

**Edges:** An empty chain keeps both defaults. One step, size only, would leave cheese `false`. A `null` size is not the default; `"small"` is. The limit is a careless initializer: every forgotten step silently ships that value, so the default has to be a real product choice.
:::

6. When does an eager Singleton constructor run, and why does this global get in the way of a test?

:::answer
**Answer:** An eager singleton constructor runs when the class is initialized, which is before `getInstance`, as soon as any use of the class loads it. It gets in the way of a test because callers already wrote `Config.getInstance()`, so the test has no parameter where it can pass a different object.

Eager means the one instance is built at class load, not on the first request. The constructor is private so other classes cannot call `new`. The static field holds that single instance.

Walk the prints. Reading `Config.created` initializes the class. `INSTANCE = new Config()` runs, the constructor adds 1, and `id` becomes 1. The first line is `1`, before `getInstance`. Two `getInstance` calls return the same object, so the second line is `true`. The third line is `1`, the id stored at construction. A test that wanted a stand-in has nowhere to put it.

```java EagerLoadAnswer.java run
public class EagerLoadAnswer {
    static class Config {
        static int created;
        static final Config INSTANCE = new Config();
        final int id;

        private Config() {
            created = created + 1;
            id = created;
        }

        static Config getInstance() {
            return INSTANCE;
        }
    }

    public static void main(String[] args) {
        // Class initialization builds INSTANCE before getInstance is called
        System.out.println(Config.created);
        Config first = Config.getInstance();
        Config second = Config.getInstance();
        System.out.println(first == second);
        System.out.println(first.id);
    }
}
```

```output
1
true
1
```

**Edges:** One instance is the point, so `==` stays true. Never calling `getInstance` still runs the constructor if any other static member of the class is used. `getInstance` does not return `null`. The limit is a constructor that reads a file or opens a network connection: that cost is paid at class load, including in a test that wanted quiet.
:::

7. Of Factory and Observer, which one chooses an object, and which one reports an event?

:::answer
**Answer:** Of the two, Factory chooses the object and Observer reports the event. `make` decides which notifier name to return. `save` appends a fact onto the listener list. The list does not pick a class, and the factory does not notify anyone.

A factory method hides the choice in one place. An observer is something that signed up to hear an event, so the subject does not contain the listener's details.

Walk the prints. `make("console")` matches and prints `console-notifier`. `make("other")` misses and prints `mail-notifier`. That is the choice. `hub.heard` starts empty, so the next line is `0`. `save` appends `"saved"`. The size line is `1`, and the last line is `saved`.

```java FactoryObserverAnswer.java run
import java.util.ArrayList;
import java.util.List;

public class FactoryObserverAnswer {
    static String make(String kind) {
        if ("console".equals(kind)) {
            return "console-notifier";
        }
        return "mail-notifier";
    }

    static final class Hub {
        final List<String> heard = new ArrayList<>();

        void save() {
            heard.add("saved");
        }
    }

    public static void main(String[] args) {
        // make chooses an object. save reports an event to the listener list.
        System.out.println(make("console"));
        System.out.println(make("other"));
        Hub hub = new Hub();
        System.out.println(hub.heard.size());
        hub.save();
        System.out.println(hub.heard.size());
        System.out.println(hub.heard.get(0));
    }
}
```

```output
console-notifier
mail-notifier
0
1
saved
```

**Edges:** An unknown kind still returns the mail name in this small factory. An empty listener list prints `0` before `save`. One event appends one string. A `null` kind fails the `"console"` check, because the constant is on the left of `equals`, and takes the mail path. The limit of Factory is a single concrete class that never changes: the method is extra. The limit of Observer is one listener that never changes: a direct call is clearer than a list.
:::

## Assignment

Write `TeaBill.java`. Give it an interface `Fare` with `int apply(int price)`. Two classes: `FullFare` returns the price, and `StudentFare` subtracts `10` from the price. In `main`, apply the student rule first on price `50`, then the full rule. Print both results.

Example shape:

```text
40
50
```

Rules:

- Keep `apply` the same at the call site. To change the rule, put another object in the variable.
- A builder is not required in this assignment. Write Strategy by hand.
- Do not write a Singleton. A global is not useful here.
- A guard against a negative fare is optional. The price is `50`, so the student result stays `40`.
- Keep the public class name `TeaBill`, and keep the file name the same.
- The program should give two lines and then finish.

Bonus: in a comment, write that if the student fare never changes, one method would have been enough without the interface. You are still writing the interface so the swap is in your hands. Let that decision show in the comment.

Swiggy swaps a discount with Strategy the way this fare swaps. Your file prints `40` and `50`. It is not a Swiggy menu price.

## Q&A

:::qa
Is a design pattern a class or a name?
---
A pattern is a name for a shape. There is nothing like `import java.util.Strategy` in the JDK. You write the shape with an ordinary interface and ordinary classes. The name exists so two programmers can call the same picture by one word.

In an interview, say the shape with the name. "Strategy is an interface, a rule class implements it, and the caller calls `apply`." That is enough. Memorizing a list of names does not build code. The two programs in this chapter show that shape in a small form. Swiggy shares those names for a discount and a pizza order. That is not a private design document.
:::

:::qa
How do you decide between Strategy and keeping the rule in an if?
---
If there are two rules and they read clearly in the same method, an `if` is fine. If the rules keep growing, different people write them, and the call site should not be touched for every new rule, Strategy is right. A new class implements the interface. The old `apply` call stays.

`StrategyDemo` shows that. `FlatDiscount` turns `100` into `85`. `NoDiscount` leaves `100` as it is. The variable's type is `Discount`. There is no `if` in this file, because the rule is inside the object. If one rule is forever, these two classes are too much. Write a direct method. The 15 and 85 are lesson arithmetic, not a private discount.
:::

:::qa
When is a Builder better than a constructor?
---
When there are many fields and `true, false, true` at the call site has lost its meaning. A builder names every step: `size`, `cheese`, then `build`. Defaults live in the builder's fields. A step you skip stays at the default. The real object arrives after `build`.

A two-field `Pizza` was also clear from a constructor. The file shows a builder so the chain and `return this` are in your hands. Do not pile a builder onto every small class. Named steps help when a long list of arguments has gone blind. Swiggy builds a pizza order this way. The sample is not a private menu builder.
:::

:::qa
What does an eager Singleton cost?
---
A `static final` field builds the object as soon as the class loads. It does not wait for the first call. If the constructor is expensive, the cost lands at that moment, even if the object is not needed yet. A private constructor stops a second `new`. `getInstance` returns that one reference.

The second cost is that call sites do not take a parameter. Giving a different config in a test becomes hard. This is a global. It is fine for a cheap thing that really needs one copy. If a test wants to change it, pass it through the constructor. Lazy and double-checked locking are not in this chapter.
:::

:::qa
How is a factory method different from Strategy?
---
A factory chooses an object. `make("console")` decides inside whether to give a `ConsoleNotifier` or a `SilentNotifier`. The caller does not write `new`. The choice stays in one method. If there is only one class, this method is an extra turn.

Strategy runs the rule after the choice. `apply` does not care whether `FlatDiscount` or `NoDiscount` is inside. The two patterns can sit together: a factory builds the strategy object, and the caller runs it. Keep the names apart, so "built" and "ran" do not become one word.
:::

:::qa
When is Observer better than a direct method call?
---
When several listeners care that one piece of work has finished, and their list keeps changing. An order calls `save` and tells every listener. The mailer and the audit know their own work. The order does not need the detail inside them. Adding a new listener does not change the line of `save`.

If there is only one mailer that always sends, `mailer.send()` is direct and clear. A list of listeners makes that one call longer. Bring Observer in when the listeners really are different and the subject wants to stay free of them.
:::
