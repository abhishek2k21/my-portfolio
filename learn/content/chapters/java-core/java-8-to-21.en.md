---
title: Java 8 to 21 Features
slug: java-8-to-21
section: java-core
description: A short map from lambdas to records, switch expressions, text blocks, and virtual threads.
tags: [java8, records, virtual-threads]
---

## Introduction

Java did not change all at once in a single day. Java 8 brought lambdas, streams, and `Optional`. After that came `var`, text blocks, switch expressions, records, and sealed types. Java 21 made virtual threads standard. This chapter is not the changelog of every release. It is a map, so that when you hear a feature's name you can place it on the timeline.

This chapter asks three questions. What have you already taken from Java 8, and what does a default method on an interface mean? Between Java 11 and 17, how do `var`, a text block, switch, a record, and a sealed type show up in everyday code? What is a virtual thread in Java 21, and which of these tools should a beginner actually use now?

The programs run on Java 21 and they finish. A record and a switch share one file. A sealed type is the second file. A text block is the third file. A virtual thread is the fourth file. A full class for lambda, stream, and `Optional` is not repeated here. That work belongs to earlier chapters. Here you only get their place, and the newer tools around them.

A backend job's JDK is often one LTS release. Java 17 stayed for a long time. Java 21 is the LTS that new projects choose now. The examples on this site were checked on Java 21. If you read an old blog you may treat `var` as magic, or treat a record as "just a class". This chapter removes that confusion first.

A system like LinkedIn could use records and virtual threads in a Java service. The samples show those language features. They are not LinkedIn's private JDK choice, record schema, or thread pool.

## 1. Java 8 in one sitting

:::company
name: LinkedIn
hi: Ek system jaise LinkedIn ka Java service lambda, stream, aur Optional use kare. Yeh LinkedIn ka private JDK choice nahi hai.
en: A system like LinkedIn could use lambdas, streams, and Optional in a Java service. This is not a claim about LinkedIn's private JDK choice.
:::

:::steps
title: Java 8 tools
subtitle: Like LinkedIn using a lambda in a Java service
nodes: Lambda | Stream | Optional
captions: small behaviour | pipeline | missing value
pill: ok | since Java 8
step: 1. Pass the behaviour | A lambda is a small function | focus: 0
step: 2. A missing value | Optional shows a value or an empty box | focus: 2
step: 3. Stream | This node is Stream. Its role in the picture is pipeline. | focus: 1
:::

### 1.1 Lambda, stream, and Optional

:::steps
title: Lambda, stream, and Optional
subtitle: Like a worked trace of Lambda, stream, and Optional
nodes: Optional | () -> 21 | PoolDemo | null
captions: start | check | result | edge
pill: ok | trace
step: 1. Optional | Lambda, stream, and already have their own chapters. | focus: 0
step: 2. () -> 21 | You do not learn them again here. | focus: 1
step: 3. PoolDemo | Only place them on the timeline. | focus: 2
step: 4. null | Before Java 8, passing a small behaviour meant writing a whole anonymous class. | focus: 3
:::

Lambda, stream, and `Optional` already have their own chapters. You do not learn them again here. Only place them on the timeline. Before Java 8, passing a small behaviour meant writing a whole anonymous class. A lambda turned that behaviour into something like a short function. `() -> 21` in `PoolDemo` is that shape. The detail lives in the chapter about functional interfaces.

A stream is a pipeline over a collection: filter, map, collect. A loop does not become wrong. A stream reads well when the line of steps is straight. If you get stuck while reading the pipeline, write an ordinary loop. Both tools are yours. Java 8 put the stream in the standard library, so every project did not have to hunt for a separate library.

`Optional` is a box that can hold a value or be empty. It is a clearly named result in place of `null`, when a method wants to say "maybe nothing". Do not turn every field into `Optional`. The box is used when absence is part of the result. A null check, an empty box, and an exception are three different intentions. The full introduction is in that chapter. The memory here is only this: all three arrived in Java 8. They are not a new trick from Java 21.

Java 8 also gave `java.time`. The old `Date` and `Calendar` are no longer the first choice in new code. That too is a topic from an earlier chapter. On this map, remember them with one line, so you do not say "Java 8 means only lambda". The release was large. Day to day you will see three things: lambda, stream, and the new time classes.

A system like LinkedIn could use a lambda, a stream, and `Optional` in a Java service. Those are standard library tools from Java 8. This is not a claim about LinkedIn's private JDK choice.

### 1.2 Default methods on interfaces

Before Java 8 an interface method had no body. It only had a name. Then libraries met a problem. Old interfaces such as `List` needed new methods, including help tied to streams. If a new method were added with no body, every old class in the world would break. A default method opened that lock.

A default method is a method inside an interface that has a body, and it is marked `default`. An old class that implements the interface still compiles without new code. It receives the default body. If the class wants different behaviour, it overrides the method. New code does not break the old. Old code keeps running from a sensible default.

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

## 2. Java 11 to 17

:::company
name: LinkedIn
hi: Ek system jaise LinkedIn ka Java service record se chhota data packet rakhe. Yeh LinkedIn ka private record schema nahi hai.
en: A system like LinkedIn could use a record for a small data packet in a Java service. This is not LinkedIn's private record schema.
:::

:::steps
title: Record as data
subtitle: Like LinkedIn using a record in a Java service
nodes: Fields | Record | Switch
captions: id and total | value object | band
pill: ok | data held
step: 1. Build the record | The constructor holds the data from the components | focus: 0
step: 2. Choose with switch | The total maps to one band number | focus: 1
step: 3. Switch | This node is Switch. Its role in the picture is band. | focus: 2
:::

### 2.1 var, text blocks, switch

:::steps
title: var, text blocks, switch
subtitle: Like a worked trace of var, text blocks, switch
nodes: var | var city = "Bengaluru" | String | new ArrayList<String>()
captions: start | check | result | edge
pill: ok | trace
step: 1. var | arrived in Java 10, and people picked it up on the Java 11 LTS. | focus: 0
step: 2. var city = "Bengaluru" | It is for a local variable. | focus: 1
step: 3. String | The compiler looks at the right side and works out the type. | focus: 2
step: 4. new ArrayList<String>() | You cannot later put a number into that same variable. | focus: 3
:::

`var` arrived in Java 10, and people picked it up on the Java 11 LTS. It is for a local variable. The compiler looks at the right side and works out the type. `var city = "Bengaluru"` is a `String`. You cannot later put a number into that same variable. `var` is not dynamic typing. Java still knows the type at compile time. You simply did not write the name twice on the left.

```text
var city = "Bengaluru";
```

`var` will not work on a field. It will not work without an initializer, because the compiler has to see what the value is. Do not write it on a method parameter. There, the type name is the contract. A local variable reads well with `var` when the type is obvious on the right, such as `new ArrayList<String>()`. If the right side is `method()` and the name does not reveal the type, writing the type is better. A reader should not have to guess.

A switch expression turned the old switch into a value. The arrow form does not fall through. `case 90 -> 1` means: if the total is `90`, the result is `1`. `default` is required for an int, because you did not list every int value. The file below also shows a record. The full discussion of records is in the next subsection. Here, look at the switch: `90` lands in band `1`, and the program prints three lines.

A text block is from Java 15. You write a multi-line string with three double quotes. The opening `"""` ends on that same line. The text starts on the next line. The closing quotes set the indentation. `strip` removes the whitespace at the edges, so a newline in the middle does not become an extra blank line in the print. The full running file is the third file of this chapter. Let the switch file show its output first, then the sealed type, then the text block. Remember the shape for now.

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

The first line is the record's `id()`. The old getter name `getId` is not here. A record accessor is the component's name, with parentheses. The second line is the result of the switch. The case `90` gives `1`. `100` would give `2`. Any other total would give `0`. The third line is the record's `toString`. The compiler builds this shape itself: `Order[id=A1, total=90]`. You did not write `toString`.

`Order` is a nested record inside this file. That is enough for a small example. In a large service a record often has its own file. The fields `id` and `total` come from the constructor. `new Order("A1", 90)` is that order. There is no setter later to change the total. A record holds data. If you need a change, build a new record.

A system like LinkedIn could use a record for a small data packet in a Java service. `Order` is a lesson record with an id and a total. It is not LinkedIn's private record schema.

### 2.2 records and sealed

A record is a class whose job is to hold data. It has been standard since Java 16. The compiler builds the constructor, the accessors, `equals`, `hashCode`, and `toString`. You can write all of that by hand, and while writing you can forget a field. In a record the component list is the contract. `Order` has two components, so equality is on those two as well. Two orders are equal when both the id and the total match.

Choose a record when the object is a value: an id, a total, a name, a page number. Do not choose a record when the object's behaviour is large, or when fields keep changing during methods. An entity whose status you update can stay an ordinary class. Do not put a record in place of every class. It is a form, not a new kind of OOP.

A sealed type is from Java 17. `sealed` says: only these classes may implement this type. `permits` writes their names. `Result` can only be `Ok` or `Err`. No third class in another file can write `implements Result`. The compiler knows the list. That same list lets the switch be complete.

In the switch below, `case Ok ok` is a pattern. This pattern-matching switch is standard in Java 21. The sealed idea is from 17. The pattern switch runs on this course's JDK 21 without a preview flag. That is why the file is here. Inside `Ok` you get `value()`. Inside `Err` there would be a message, but in this run the result is `Ok(7)`, so the message line does not run.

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

The output is `ok 7`. `7` is the value inside the record. The switch recognized `Ok`, named its component `ok`, and joined the string. There is no `default` here, because `permits` has only two names and both cases are written. If you later add a third type to `permits`, this switch will not compile until you write a third case. That is the benefit of sealed. A missing case does not quietly fall into `default`.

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

If you remove `strip`, the newline at the end of the text block can meet the newline from `println` and make a blank line. This file has `strip`, so the output is only `hello`. Use a text block when the string really has many lines, such as a short SQL statement or a sample JSON. For one word, ordinary quotes are clearer. Here `hello` is only there to show the shape.

## 3. Java 21

:::company
name: LinkedIn
hi: Ek system jaise LinkedIn ka Java service virtual threads use kare jab kaam network ka wait kare. Yeh LinkedIn ka private thread pool nahi hai.
en: A system like LinkedIn could use virtual threads in a Java service when work waits on the network. This is not LinkedIn's private thread pool.
:::

:::steps
title: Virtual threads
subtitle: Like LinkedIn using a virtual thread in a Java service
nodes: Task | Virtual | Carrier
captions: waiting work | light thread | platform thread
pill: ok | for waiting work
step: 1. A light thread | ofVirtual starts one virtual thread | focus: 0
step: 2. Join waits | main moves on after the worker prints | focus: 1
step: 3. Carrier | This node is Carrier. Its role in the picture is platform thread. | focus: 2
:::

### 3.1 Virtual threads

:::steps
title: Virtual threads
subtitle: Like a worked trace of Virtual threads
nodes: Thread | main | join | virtual
captions: start | check | result | edge
pill: ok | trace
step: 1. Thread | Before Java 21 every was a platform thread, tied to an operating-system thread. | focus: 0
step: 2. main | Many requests that wait on the network ask for that many OS threads. | focus: 1
step: 3. join | An OS thread is expensive. | focus: 2
step: 4. virtual | A virtual thread is a light thread of the JVM. | focus: 3
:::

Before Java 21 every `Thread` was a platform thread, tied to an operating-system thread. Many requests that wait on the network ask for that many OS threads. An OS thread is expensive. A virtual thread is a light thread of the JVM. Many virtual threads run on top of a few platform threads. When a virtual thread waits on the network, the JVM can take that thread off the carrier and run other work on the same carrier.

This does not make a CPU-heavy loop faster. If the work is calculation, the benefit of a virtual thread is small. The benefit is there when the work stops and waits outside: a database, HTTP, a file. Many requests on a web server are like that. That is why the big Java 21 story is virtual threads. One small file only shows the shape. It is not a load test.

A virtual thread is a daemon. If `main` ends and only a virtual thread remains, the JVM can stop. That is why `join` is below. `join` waits until the worker has printed. The order is fixed: first `virtual`, then `joined`. Without `join`, a short `main` can finish before the print. The wait is necessary in the demo.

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

`Thread.ofVirtual().start` starts the worker and returns a `Thread` reference. The lambda prints one line. `join` lets `main` move forward only after that. The second line belongs to `main`. The program then stops. The `ExecutorService` from the pool chapter is still necessary when you want a rate limit and a queue. A virtual thread does not mean "remove the pool". It means work that waits can take a cheaper thread.

Read `Executors.newVirtualThreadPerTaskExecutor()` later. Each task gets a virtual thread. One `start` is enough on this page. First understand an ordinary thread and `join`, then learn to call a virtual thread "a light thread that leaves the carrier while it waits". That one line should be explainable before you move past the name.

A system like LinkedIn could use virtual threads in a Java service when work waits on the network. `VirtualDemo` only prints two words. It is not LinkedIn's private thread pool, and it is not a load test.

### 3.2 What a beginner should actually use

:::steps
title: What a beginner should actually use
subtitle: Like a worked trace of What a beginner should actually use
nodes: Order | Optional | join | var city = "Bengaluru"
captions: start | check | result | edge
pill: ok | trace
step: 1. Order | It is an LTS, and the programs on this site run on it. | focus: 0
step: 2. Optional | In code, first use the things you can explain on a whiteboard in a minute. | focus: 1
step: 3. join | - Use a record for small packets of data, such as . | focus: 2
step: 4. var city = "Bengaluru" | Keep an ordinary class for a large mutable entity. | focus: 3
:::

Keep the JDK on Java 21. It is an LTS, and the programs on this site run on it. In code, first use the things you can explain on a whiteboard in a minute.

- Use a record for small packets of data, such as `Order`. Keep an ordinary class for a large mutable entity.
- Use a switch expression when you want a result from a few values and you do not want fall-through.
- Use a text block when the string has many lines. Ordinary quotes are fine for one word.
- Use a lambda and a stream when the line looks straight. Do not hide a tangled loop.
- Return `Optional` when a value can be absent. Do not put a box on every field.
- Try a virtual thread when you already understand an ordinary thread, `join`, and a pool. Do not expect a CPU loop to become fast because you made it virtual.
- Leave preview-flag features alone until the team agrees to take them. In an interview, talk about a standard feature.

> Remember: Java 8 gave lambda, stream, and Optional. A record is a small class for data. Sealed closes the list. A virtual thread is a light thread for work that waits. If you cannot explain a feature, do not put it in the code yet.

## Summary

- **1. Java 8 in one sitting.** Lambda, stream, and `Optional` already have their own chapters.
- **2. Java 11 to 17.** `var` arrived in Java 10, and people picked it up on the Java 11 LTS.
- **3. Java 21.** Before Java 21 every `Thread` was a platform thread, tied to an operating-system thread.
- Java 8 gave lambda, stream, and Optional. A record is a small class for data. Sealed closes the list. A virtual thread is a light thread for work that waits. If you cannot explain a feature, do not put it in the code yet.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. Which release do lambda, stream, and `Optional` belong to, and why is their full detail not in this chapter?

:::answer
Start from `Optional`. Lambda, stream, and `Optional` already have their own chapters. Before Java 8, passing a small behaviour meant writing a whole anonymous class. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. How does a default method keep an old implementing class from breaking?

:::answer
Start from the sample in the question. A default method is a method inside an interface that has a body, and it is marked `default`. An old class that implements the interface still compiles without new code. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. After `var city = "Bengaluru"`, what is the type of `city`, and why does `var` not work on a field?

:::answer
Start from `var city = "Bengaluru"`, `city`, `var`. It will not work without an initializer, because the compiler has to see what the value is. A local variable reads well with `var` when the type is obvious on the right, such as `new ArrayList<String>()`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. Why does `ModernJava` print `Order[id=A1, total=90]` on the third line?

:::answer
Start from `ModernJava`, `Order[id=A1, total=90]`. You write a multi-line string with three double quotes. The opening `"""` ends on that same line. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. How does the switch in a sealed `Result` compile even without `default`?

:::answer
Start from `Result`, `default`. In the switch below, `case Ok ok` is a pattern. This pattern-matching switch is standard in Java 21. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. Why does `BlockDemo` print only `hello`?

:::answer
Start from `BlockDemo`, `hello`. You write a multi-line string with three double quotes. The opening `"""` ends on that same line. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

7. Why does a virtual thread not speed up a CPU-heavy loop, and why is `join` in the demo?

:::answer
Start from `join`. This does not make a CPU-heavy loop faster. If the work is calculation, the benefit of a virtual thread is small. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

## Assignment

Write `BookNote.java`. Inside it, put a record `Book` with components `String title` and `int pages`. In `main`, build one book, title `"Notes"` and pages `120`. Write a switch expression on the pages: if they are `120`, return `"short"`; if they are `300`, return `"long"`; otherwise return `"other"`. Print the title first, then the switch result, then the book itself.

Example shape, and the quotes will not appear in the output:

```text
Notes
short
Book[title=Notes, pages=120]
```

Rules:

- Use the record accessors `title()` and `pages()`. Do not look for `getTitle`.
- The switch expression should use the arrow form, so there is no fall-through.
- A virtual thread is not required in this assignment. Write the record and the switch by hand first.
- The public class name must match the file name.
- The program should give three lines and then finish.

Bonus: do not build a second line with a text block in place of `"short"`. The bonus is separate. In a comment, write that a `Book` record is a Java 16 idea and that your JDK 21 runs it.

A system like LinkedIn could use a record like this for a small packet in a Java service. Your file prints a book of notes. It is not a LinkedIn schema.

## Q&A

:::qa
Which ideas from Java 8 should a beginner already remember?
---
A lambda is a small behaviour you can hand to a method. A stream is a pipeline over a collection. `Optional` is a box that can hold a value or be empty. `java.time` is a library from that same release. The full practice is in those chapters. It is not taught again here.

The job of the timeline is to stop you treating these as a new trick from Java 21. They are standard tools from 2014. Take them in new code when the sentence is straight. Do not write a stream to hide a tangled loop. A system like LinkedIn could use them in a Java service. That is a lesson, not a private JDK choice.
:::

:::qa
Why did a default method arrive on an interface?
---
If you add a new method with no body to an old interface, every old class breaks. A default method has a body. A class that does not override it receives that body. A class that wants something different overrides it. A library moves forward this way.

A default method does not hold state. If you need fields and a constructor, write a class. Small helpers such as `sendTwice` are fine, because they call `send` twice. Do not turn an interface into a hidden god class.
:::

:::qa
Why does writing var not make Java dynamic?
---
`var` only hides the left side of a local variable. The compiler looks at the right side and fixes the type. `var city = "Bengaluru"` is a `String`. If the next line assigns a number, you get a compile error. The type did not disappear. The name was not written twice.

`var` does not work on a field, does not work without a value, and is not written on a parameter. A reader needs the type to be clear there. `var` is fine in a local place when `new` shows the type. If the right side is cloudy, write the type's name.
:::

:::qa
How is a record different from an ordinary class?
---
Once you write the components, the compiler builds the constructor, accessors such as `id()`, `equals`, `hashCode`, and `toString`. The last line of `ModernJava`, `Order[id=A1, total=90]`, is that generated `toString`. There is no setter. If the data must change, build a new record.

A record is for small value objects. An object that changes status during its life should stay an ordinary class. Do not turn every file into a record. `equals` is built on the components, so choose the component list with care. A forgotten field does not hide here, because the list is the face of the class. A system like LinkedIn could use a record for a small data packet. `Order` is not a private schema.
:::

:::qa
How does a sealed type make a switch complete?
---
`sealed` and `permits` tell the compiler that `Result` is only `Ok` and `Err`. If the switch writes both cases, `default` is not required. A third type cannot arrive without `permits`. `SealedDemo` prints `ok 7` for `Ok(7)`.

The pattern `case Ok ok` is standard in Java 21. The sealed type itself has been standard since Java 17. This course's JDK is 21, so the file runs without a preview flag. If you add a third name to `permits` tomorrow, the switch will not run until you write the new case. A missing case does not fall through quietly.
:::

:::qa
What is the difference between a virtual thread and a platform thread?
---
A platform thread is tied to an operating-system thread. A lot of work that waits asks for that many OS threads, and those are expensive. A virtual thread is a light thread of the JVM. Many virtual threads run on a few carrier platform threads. While one waits, the JVM can put the carrier on other work.

This does not speed up heavy calculation. The benefit is on a wait such as a database or HTTP. A virtual thread is a daemon, so `VirtualDemo` calls `join`. If `main` finishes first, a small program can stop before the print. The output is `virtual` then `joined`, because the wait is written. The idea of a pool is still separate. If you need a queue and a limit, remember `ExecutorService`. A system like LinkedIn could use virtual threads for waiting work. The demo is not a private pool.
:::
