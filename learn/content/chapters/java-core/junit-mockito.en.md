---
title: JUnit and Mockito
slug: junit-mockito
section: java-core
description: A pure function, JUnit assertions, and a Mockito fake of a notifier.
tags: [junit, mockito, testing]
---

## Why it matters

A program that ran is not a promise that every rule is right. Today `total(25, 4)` is `100`. Tomorrow someone can change a line and a negative quantity can start returning a number too. You will see that mistake only after an order has already gone wrong. A test is a small check you can run again and again. It remembers the rule faster than your memory does.

This chapter asks three questions. Why does a test hold the behaviour, and not a private line? What do JUnit's `@Test`, `assertEquals`, and `assertThrows` say? How does Mockito build a fake of a `Notifier`, and how does `verify` catch the fact that `send` happened?

## Definition

A unit test calls one piece of your code and checks the result. JUnit 5 marks a method with @Test and checks with assertions. A failure is a failed assertion or an unexpected exception. Mockito supplies a fake collaborator. You stub what it returns and you can verify that your code called it. The test does not need the real database or the real network.

## Example

Brute force runs the whole application and looks at the screen. The better step is a test method that calls the calculator and asserts 100. The optimal fake, when the collaborator is slow or outside the process, is a mock: stub the return, call your code, assert the outcome. Verifying every call is the brute use of Mockito. Assert the result first. Verify a call only when the call itself is the behaviour.

#### 1.1 A check you can rerun

```java PriceCalculator.java run
public class PriceCalculator {
    static int total(int price, int qty) {
        if (qty < 0) {
            throw new IllegalArgumentException("qty");
        }
        return price * qty;
    }

    public static void main(String[] args) {
        // Happy path only. The negative qty check lives in the test fence.
        System.out.println(total(25, 4));
        System.out.println(total(10, 0));
    }
}
```

**Expected output**

```output
100
0
```

PhonePe reruns a test of a price total so a broken rule shows up before a bad charge. The numbers `25`, `4`, and `100` are the lesson. They are not a PhonePe price.

#### 2.1 @Test and assertEquals

```junit
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class PriceCalculatorTest {

    @Test
    void fourItemsCostOneHundred() {
        assertEquals(100, PriceCalculator.total(25, 4));
    }

    @Test
    void negativeQtyIsRejected() {
        assertThrows(IllegalArgumentException.class, () -> PriceCalculator.total(25, -1));
    }
}
```

PhonePe asserts a price total with JUnit and expect an exception for a negative quantity. The assertion above is a lesson. It is not a private PhonePe assertion.

#### 2.2 assertThrows

Do not put zero in this test. `total(10, 0)` does not throw. It returns `0`, which `main` already showed. If you join negative and zero in one test, the intention goes cloudy. A separate method, a separate name. `negativeQtyIsRejected` looks only at `-1`.

#### 3.1 A fake collaborator

```java NotifyDemo.java run
interface Notifier {
    void send(String message);
}

class ConsoleNotifier implements Notifier {
    public void send(String message) {
        System.out.println(message);
    }
}

public class NotifyDemo {
    public static void main(String[] args) {
        // Real notifier prints. A Mockito fake would not.
        Notifier notifier = new ConsoleNotifier();
        notifier.send("saved");
    }
}
```

**Expected output**

```output
saved
```

PhonePe fakes a notifier in a test instead of printing. `NotifyDemo` shows the real printer. The fake is in the next sample. Neither is PhonePe's private mock.

#### 3.2 when and verify

`verify` checks the effect. `verify(notifier).send("saved")` says: `send` happened once on the fake with `"saved"`, or the test fails. You are holding behaviour. "After save, the notifier received this message." Not a line on the console.

```junit
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.verify;

class NotifyTest {

    void save(Notifier notifier) {
        notifier.send("saved");
    }

    @Test
    void saveTellsTheNotifier() {
        Notifier notifier = Mockito.mock(Notifier.class);
        doNothing().when(notifier).send("saved");
        save(notifier);
        verify(notifier).send("saved");
    }
}
```

> Remember: a test holds behaviour. In assertEquals, expected comes first, then actual. assertThrows holds the type of the exception. A void fake has no thenReturn. verify says that send("saved") happened. The JUnit and Mockito samples do not run on this page. They need Maven's test dependency.

## Dry run

PriceCalculator prints 100. The same arithmetic belongs in a test that asserts 100, so a later edit fails the test instead of surprising a user. NotifyDemo prints saved. A fake notifier recorded that word. In a test you stub or verify that interaction and you do not send a real message. The sixteen interview answers in this chapter are the course review. Each one names the idea and the result.

## Common mistakes

- A test with no assertion. It passes when the code only avoids crashing.
- Mocking the class you are testing. Mock the neighbour.
- verify as the only check, with no assert on the result.
- A test that needs the network. That is not this unit test.

## Summary

- **1. Why tests.** Running `main` once and seeing `100` is an experiment.
- **2. JUnit 5.** JUnit 5 is the library that finds test methods and runs them.
- **3. Mockito.** It needs a `Notifier` that carries a message away.
- a test holds behaviour. In assertEquals, expected comes first, then actual. assertThrows holds the type of the exception. A void fake has no thenReturn. verify says that send("saved") happened. The JUnit and Mockito samples do not run on this page. They need Maven's test dependency.
- Read the trace again, including the empty input and the one-item case.

## Practice

1. Why does `main` in `PriceCalculator` print `100` and `0`, and not an exception?

:::answer
**Answer:** `main` prints `100` and `0` because `total(25, 4)` is `25 * 4` and `total(10, 0)` is `10 * 0`. Neither quantity is negative, so the `qty < 0` branch never throws and there is no stack trace. `total` returns an `int` for a legal quantity.

```java PriceMainAnswer.java run
public class PriceMainAnswer {
    static int total(int price, int qty) {
        if (qty < 0) {
            throw new IllegalArgumentException("qty");
        }
        return price * qty;
    }

    public static void main(String[] args) {
        // Both quantities are allowed, so main prints products and does not throw
        System.out.println(total(25, 4));
        System.out.println(total(10, 0));
    }
}
```

```output
100
0
```
:::

2. How is the intention of a zero quantity different from a negative quantity?

:::answer
**Answer:** Zero quantity means "bill nothing," and the result is the number 0. Negative quantity means "this call is invalid," and the result is `IllegalArgumentException` with message `qty`. The two intentions must not share one `if`, or a legal empty bill becomes an error.

```java QtyIntentAnswer.java run
public class QtyIntentAnswer {
    static int total(int price, int qty) {
        if (qty < 0) {
            throw new IllegalArgumentException("qty");
        }
        return price * qty;
    }

    public static void main(String[] args) {
        System.out.println(total(10, 0));
        try {
            total(25, -1);
            System.out.println("no-throw");
        } catch (IllegalArgumentException ex) {
            // Negative qty is rejected. Zero qty is a real bill of nothing.
            System.out.println(ex.getClass().getSimpleName());
            System.out.println(ex.getMessage());
        }
    }
}
```

```output
0
IllegalArgumentException
qty
```
:::

3. Why does a test hold behaviour instead of a private line?

:::answer
**Answer:** A test holds behaviour because behaviour is what a caller can see: 25 times 4 is 100. A private line is how this version gets there.

```java BehaviourHoldAnswer.java run
public class BehaviourHoldAnswer {
    static int byMultiply(int price, int qty) {
        return price * qty;
    }

    static int byAdd(int price, int qty) {
        int sum = 0;
        for (int i = 0; i < qty; i++) {
            sum = sum + price;
        }
        return sum;
    }

    public static void main(String[] args) {
        // Two private formulas, one visible result
        System.out.println(byMultiply(25, 4));
        System.out.println(byAdd(25, 4));
        System.out.println(byMultiply(10, 0));
        System.out.println(byAdd(10, 1));
    }
}
```

```output
100
100
0
10
```
:::

## Interview Q&A

:::qa
What is the difference between an abstract class and an interface?
---
An abstract class is a parent class. It can have fields, a constructor, ordinary methods, and abstract methods. You do not create its object directly. The child class writes the body of the abstract methods.
:::

:::qa
Why is an array's length fixed?
---
An array is an object whose memory arrives as one block. The size of that block is decided when the array is created.
:::

:::qa
What is the difference between the JDK, the JRE, and the JVM?
---
The JVM is the machine that runs bytecode. The JRE is the runtime package: the JVM plus the libraries, so a program can run. The JDK is larger than that.
:::

:::qa
What is the difference between List and Set?
---
A `List` keeps order and allows a duplicate. In `Playlist`, `Asha` appears twice, the size is 3, and `get(1)` is `Raga`. The index starts at 0.
:::

:::qa
What is the difference between HashMap and ArrayList?
---
An ArrayList moves by index. The first place is 0, and the next is 1. The same value can occupy two places, and `add` always attaches a new item. A HashMap moves by key.
:::

:::qa
What is the difference between Comparable and Comparator?
---
`Comparable` lives inside the class. `compareTo` is the natural order of that class. One class keeps one `compareTo`. `Collections.sort` uses it when no extra rule is passed. The price of a product is that order.
:::

:::qa
What is the difference between ExecutorService and a manual new Thread?
---
`new Thread` asks for a new thread for every task. Creation has a cost, and too many threads tire the machine. `ExecutorService` keeps some workers already and keeps a queue of tasks.
:::

:::qa
Is a design pattern a class or a name?
---
A pattern is a name for a shape. There is nothing like `import java.util.Strategy` in the JDK. You write the shape with an ordinary interface and ordinary classes.
:::

:::qa
What does encapsulation mean?
---
Encapsulation keeps data inside the class and gives methods to the outside. `pin` is private, so `main` cannot read it with a dot.
:::

:::qa
How is an exception different from a normal return?
---
A normal return is the number or object the method planned to give. `take(100, 40)` gives 60. An exception breaks that plan. `take(100, 140)` does not give a negative balance.
:::

:::qa
What is the difference between a Path and the bytes of a file?
---
A `Path` is the name of a location. `Path.of("note.txt")` builds an object even when the file is not on disk. Bytes arrive when a write succeeds. `readString` turns those bytes into text.
:::

:::qa
How does a type stay safe with generics?
---
`Box<String>` tells the compiler that text sits inside. `get` returns a `String`, and it returns an `Object` only when you asked for a raw box. You do not write the cast yourself.
:::

:::qa
Which ideas from Java 8 should a beginner already remember?
---
A lambda is a small behaviour you can hand to a method. A stream is a pipeline over a collection. `Optional` is a box that can hold a value or be empty.
:::

:::qa
What is the difference between the stack and the heap?
---
Each thread has its own stack. A method call keeps a frame. Parameters and local variables live in that frame. When the method returns, the frame goes away. The value of an `int` sits here.
:::

:::qa
Which problem does a lambda make smaller?
---
A small behaviour, such as "is the price greater than 100," used to ask for a whole class when some method wanted that rule as an object.
:::

:::qa
Why do you need a build tool when javac already exists?
---
`javac` turns one file into a class. The library jar, its jars, a separate classpath for tests, and the final package: if you write all of that in the command every time, one path will be
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [JUnit 5 user guide](https://junit.org/junit5/docs/current/user-guide/)
2. [Mockito](https://site.mockito.org/)
3. [Assertions](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Objects.html)
4. [Exceptions](https://docs.oracle.com/javase/tutorial/essential/exceptions/index.html)
5. [Interfaces](https://docs.oracle.com/javase/tutorial/java/IandI/createinterface.html)
6. [Methods](https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html)
