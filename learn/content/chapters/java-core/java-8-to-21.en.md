---
title: Java 8 to 21 Features
slug: java-8-to-21
section: java-core
description: A short map from lambdas to records, switch expressions, text blocks, and virtual threads.
tags: [java8, records, virtual-threads]
---

## Why it matters

Java did not change all at once in a single day. Java 8 brought lambdas, streams, and `Optional`. After that came `var`, text blocks, switch expressions, records, and sealed types. Java 21 made virtual threads standard. This chapter is not the changelog of every release. It is a map, so that when you hear a feature's name you can place it on the timeline.

This chapter asks three questions. What have you already taken from Java 8, and what does a default method on an interface mean? Between Java 11 and 17, how do `var`, a text block, switch, a record, and a sealed type show up in everyday code? What is a virtual thread in Java 21, and which of these tools should a beginner actually use now?

The programs run on Java 21 and they finish. A record and a switch share one file. A sealed type is the second file. A text block is the third file. A virtual thread is the fourth file. A full class for lambda, stream, and `Optional` is not repeated here. That work belongs to earlier chapters. Here you only get their place, and the newer tools around them.

## Definition

Java 8 added lambdas and the stream pipeline. Later releases added var for a local variable whose type the compiler can see, a switch that yields a value, text blocks, records, and sealed types. Java 21 added virtual threads: a thread that is cheap to block, started through the virtual-thread API, still with the same Runnable shape. A record is a transparent carrier of fields. A sealed type lists the classes allowed to extend it.

## Example

Brute force stays on anonymous classes and java.util.Date because they still compile. The better step uses the feature that removes the boilerplate: a lambda, a record, a text block. The optimal choice is the feature that matches the problem. A record is optimal for a value with no hidden state. A virtual thread is optimal when the work blocks on IO. It does not make CPU work faster. var is optimal only when the type is obvious on the right-hand side.

#### 1.1 Lambda, stream, and Optional

LinkedIn uses a lambda, a stream, and `Optional` in a Java service. Those are standard library tools from Java 8. This is not a claim about LinkedIn's private JDK choice.

#### 1.2 Default methods on interfaces

```text
interface Notifier {
    void send(String message);

    default void sendTwice(String message) {
        send(message);
        send(message);
    }
}
```

This is a sketch, not a running file. `send` is still the implementer's responsibility. `sendTwice` is the default: call `send` twice. A `ConsoleNotifier` that writes only `send` receives `sendTwice` automatically. This is not a new inheritance tree. It is a safe way to move an interface forward.

A default method can give an interface a small utility. Do not turn it into a whole class. Fields and constructors are not an interface's job. If you need state, write a class. A default method is right when it joins other methods in a clear way, and does not force old implementers to change.

#### 2.1 var, text blocks, switch

```text
var city = "Bengaluru";
```

```text
String text = """
        hello
        """;
```

```java ModernJava.java run
public class ModernJava {
    record Order(String id, int total) {}

    public static void main(String[] args) {
        // Record plus a switch expression. 90 lands in band 1.
        Order order = new Order("A1", 90);
        int band = switch (order.total()) {
            case 90 -> 1;
            case 100 -> 2;
            default -> 0;
        };
        System.out.println(order.id());
        System.out.println(band);
        System.out.println(order);
    }
}
```

**Expected output**

```output
A1
1
Order[id=A1, total=90]
```

LinkedIn uses a record for a small data packet in a Java service. `Order` is a lesson record with an id and a total. It is not LinkedIn's private record schema.

#### 2.2 records and sealed

A sealed type is from Java 17. `sealed` says: only these classes may implement this type. `permits` writes their names. `Result` can only be `Ok` or `Err`. No third class in another file can write `implements Result`. The compiler knows the list. That same list lets the switch be complete.

```java SealedDemo.java run
public class SealedDemo {
    sealed interface Result permits Ok, Err {}

    record Ok(int value) implements Result {}

    record Err(String message) implements Result {}

    public static void main(String[] args) {
        // Sealed switch knows Ok and Err. This value is Ok.
        Result result = new Ok(7);
        String kind = switch (result) {
            case Ok ok -> "ok " + ok.value();
            case Err err -> "err";
        };
        System.out.println(kind);
    }
}
```

**Expected output**

```output
ok 7
```

Back to the text block. Section 2.1 had the shape. Now the whole file runs. This is the third running program of the chapter. The string holds `hello`. `strip` removes the whitespace at the edge. `println` writes one line.

```java BlockDemo.java run
public class BlockDemo {
    public static void main(String[] args) {
        // strip removes the leftover newline around the text block.
        String text = """
                hello
                """;
        System.out.println(text.strip());
    }
}
```

**Expected output**

```output
hello
```

#### 3.1 Virtual threads

```java VirtualDemo.java run
public class VirtualDemo {
    public static void main(String[] args) throws Exception {
        // ofVirtual starts a light thread. join waits until it prints.
        Thread worker = Thread.ofVirtual().start(() -> System.out.println("virtual"));
        worker.join();
        System.out.println("joined");
    }
}
```

**Expected output**

```output
virtual
joined
```

Read `Executors.newVirtualThreadPerTaskExecutor()` later. Each task gets a virtual thread. One `start` is enough on this page. First understand an ordinary thread and `join`, then learn to call a virtual thread "a light thread that leaves the carrier while it waits". That one line should be explainable before you move past the name.

LinkedIn uses virtual threads in a Java service when work waits on the network. `VirtualDemo` only prints two words. It is not LinkedIn's private thread pool, and it is not a load test.

#### 3.2 What a beginner should actually use

For a new project, keep the JDK on Java 25. It has been the current LTS since September 2025. The programs on this site were checked on Java 21, which is still an LTS. In code, first use the things you can explain on a whiteboard in a minute.

> Remember: Java 8 gave lambda, stream, and Optional. A record is a small class for data. Sealed closes the list. A virtual thread is a light thread for work that waits. If you cannot explain a feature, do not put it in the code yet.

## Dry run

ModernJava prints A1. That token is the record or the switch result the file built. Read the components and say how A and 1 were joined. SealedDemo prints ok 7. The permitted child ran and 7 is its value. BlockDemo prints hello, the text block or the string the file assembled, without a surprise leading space if the strip worked. VirtualDemo prints virtual. The task ran on a virtual thread and printed that word. The Runnable is the same shape as a platform thread.

## Common mistakes

- var on a field or a parameter. It is for local variables.
- A record with hidden mutable caches. The point of a record is the visible fields.
- A virtual thread per CPU-bound loop. Blocking work is the reason.
- A sealed hierarchy and then a new child in another file that is not in the permits list. It will not compile.

## Summary

- **1. Java 8 in one sitting.** Lambda, stream, and `Optional` already have their own chapters.
- **2. Java 11 to 17.** `var` arrived in Java 10, and people picked it up on the Java 11 LTS.
- **3. Java 21.** Before Java 21 every `Thread` was a platform thread, tied to an operating-system thread.
- Java 8 gave lambda, stream, and Optional. A record is a small class for data. Sealed closes the list. A virtual thread is a light thread for work that waits. If you cannot explain a feature, do not put it in the code yet.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. Which release do lambda, stream, and `Optional` belong to, and why is their full detail not in this chapter?

:::answer
**Answer:** Lambda, stream, and `Optional` belong to Java 8. Their full detail is not in this chapter because earlier chapters already walk through them. This chapter is a map of which release brought which tool. A lambda is a function written inline.

```java Java8FeaturesAnswer.java run
import java.util.List;
import java.util.Optional;

public class Java8FeaturesAnswer {
    public static void main(String[] args) {
        // Lambda, stream, and Optional arrived together in Java 8
        System.out.println(8);
        System.out.println(Optional.of("Bengaluru").orElse("x"));
        System.out.println(List.of("a").stream().count());
        System.out.println(Optional.empty().orElse("none"));
        System.out.println(List.of().stream().count());
    }
}
```

```output
8
Bengaluru
1
none
0
```
:::

2. How does a default method keep an old implementing class from breaking?

:::answer
**Answer:** A default method keeps an old implementing class from breaking because the new interface method already has a body. Classes that only implemented the earlier methods still compile, and they inherit that body. A default method is a concrete method written on an interface.

```java DefaultMethodAnswer.java run
public class DefaultMethodAnswer {
    interface Notifier {
        void send(String message);

        default int copies() {
            return 2;
        }
    }

    static class OldNotifier implements Notifier {
        public void send(String message) {
            System.out.println(message);
        }
    }

    public static void main(String[] args) {
        // The old class has no copies method. The interface default fills it in.
        Notifier notifier = new OldNotifier();
        notifier.send("ping");
        System.out.println(notifier.copies());
        System.out.println(notifier instanceof Notifier);
    }
}
```

```output
ping
2
true
```
:::

3. After `var city = "Bengaluru"`, what is the type of `city`, and why does `var` not work on a field?

:::answer
**Answer:** After `var city = "Bengaluru"`, the type of `city` is `String`. The compiler reads it from the initializer.

```java VarLocalAnswer.java run
public class VarLocalAnswer {
    public static void main(String[] args) {
        var city = "Bengaluru";
        // var is inferred here as String. A field would need the type written out.
        System.out.println(city);
        System.out.println(city.getClass().getSimpleName());
        var empty = "";
        System.out.println(empty.length());
    }
}
```

```output
Bengaluru
String
0
```
:::

## Interview Q&A

:::qa
Which ideas from Java 8 should a beginner already remember?
---
A lambda is a small behaviour you can hand to a method. A stream is a pipeline over a collection. `Optional` is a box that can hold a value or be empty. `java.time` is a library from that same release. The full practice is in those chapters. It is not taught again here.
:::

:::qa
Why did a default method arrive on an interface?
---
If you add a new method with no body to an old interface, every old class breaks. A default method has a body. A class that does not override it receives that body. A class that wants something different overrides it. A library moves forward this way. A default method does not hold state.
:::

:::qa
Why does writing var not make Java dynamic?
---
`var` only hides the left side of a local variable. The compiler looks at the right side and fixes the type. `var city = "Bengaluru"` is a `String`. If the next line assigns a number, you get a compile error. The type did not disappear. The name was not written twice.
:::

:::qa
How is a record different from an ordinary class?
---
Once you write the components, the compiler builds the constructor, accessors such as `id()`, `equals`, `hashCode`, and `toString`. The last line of `ModernJava`, `Order[id=A1, total=90]`, is that generated `toString`. There is no setter. If the data must change, build a new record. A record is for small value objects.
:::

:::qa
How does a sealed type make a switch complete?
---
`sealed` and `permits` tell the compiler that `Result` is only `Ok` and `Err`. If the switch writes both cases, `default` is not required. A third type cannot arrive without `permits`. `SealedDemo` prints `ok 7` for `Ok(7)`. The pattern `case Ok ok` is standard in Java 21. The sealed type itself has been standard since Java 17.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Lambda expressions](https://docs.oracle.com/javase/tutorial/java/javaOO/lambdaexpressions.html)
2. [Record](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Record.html)
3. [Switch expressions](https://docs.oracle.com/javase/tutorial/java/nutsandbolts/switch.html)
4. [Virtual threads](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Thread.html)
5. [Text blocks in the language](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html)
6. [Java 21 API](https://docs.oracle.com/en/java/javase/21/docs/api/index.html)
