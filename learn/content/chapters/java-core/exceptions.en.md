---
title: Exceptions
slug: exceptions
section: java-core
description: try, catch, throw, checked exceptions, and unchecked exceptions.
tags: [exceptions, try, catch]
---

## Why it matters

An exception is a message that cuts a method's normal return in the middle. Abhishek, when `take` sees an amount larger than the balance, it does not return a negative balance. It throws an exception. The caller either catches it, or the program stops with a stack trace. This is a different path from an ordinary `return`.

This chapter has three parts. First, what an exception is, and why `Exception` and `Error` are different. Then `try`, `catch`, and `finally`. At the end, `throw` and `throws`, an unchecked exception, a checked exception, and a small custom class. One rule will return again and again: do not swallow an exception with an empty `catch`.

In a backend service this message is what keeps a payment safe. Taking 140 by UPI when the balance is 100, and then printing "ok", would be a lie. A card charge should not move forward until the rule passes. An exception does not let that lie stay quiet, but only when you catch it and show it. If you catch it and leave the catch empty, the lie comes back, with no line.

## Definition

An exception is an object that interrupts the normal path. try surrounds the risky call. catch handles one type. finally runs whether the try succeeded or not. throw raises an exception. throws declares a checked exception the caller must handle. A RuntimeException is unchecked. SLF4J is a logging API: your code asks a Logger, and a binding such as slf4j-simple writes the line.

## Example

Brute force prints a stack trace and continues, or catches Exception and hides the type. The better step catches the specific type, keeps the message, and lets an unknown failure escape. The optimal record of a handled failure is a log line through SLF4J, not System.out mixed into the business result. The API stays the same if you later change the binding.

#### 1.1 Not a normal return

```java Withdraw.java run
public class Withdraw {
    static int take(int balance, int amount) {
        if (amount > balance) {
            throw new IllegalArgumentException("not enough");
        }
        return balance - amount;
    }

    public static void main(String[] args) {
        // a too-big amount is caught instead of crashing the main flow
        System.out.println(take(100, 40));
        try {
            take(100, 140);
            System.out.println("ok");
        } catch (IllegalArgumentException ex) {
            System.out.println("blocked");
        }
    }
}
```

**Expected output**

```output
60
blocked
```

#### 1.2 Exception versus Error

`catch (Exception ex)` catches every exception, not `Error`, because `Error` goes straight to `Throwable`. A catch that wide is often wrong. A `NullPointerException` hides in it too, and that is your bug, not the user's bad amount. Catch the type you expect. `Withdraw` caught `IllegalArgumentException`, not the whole of `Exception`.

Catching `Throwable` is an even larger net, because `Error` falls into it too. Leave it alone. The business path comes to you through `Exception`. The JVM's last condition comes through `Error`. Do not mix the two in one `catch`.

#### 2.1 catch the type you expect

`ReadAge` shows a second style. Here the exception does not become a word such as `blocked`. The method returns a sentinel `-1`. `"21"` becomes a number. `"ab"` is not a number, so `parseInt` throws `NumberFormatException`, and the catch returns `-1`.

```java ReadAge.java run
public class ReadAge {
    static int parse(String text) {
        try {
            return Integer.parseInt(text);
        } catch (NumberFormatException ex) {
            return -1;
        }
    }

    public static void main(String[] args) {
        // "ab" is not a number
        System.out.println(parse("21"));
        System.out.println(parse("ab"));
    }
}
```

**Expected output**

```output
21
-1
```

Keep the catch type strict. `catch (Exception ex)` will catch `NumberFormatException` and some other bug too. Then you will return `-1` on a bug you wanted to see. First think about which exception can come out of this line. From `parseInt`, the format one can come out. Write that one.

An empty catch swallows the exception.

```text
try {
    take(100, 140);
} catch (IllegalArgumentException ex) {
}
```

#### 2.2 finally

```text
try {
    openFile();
} catch (IOException ex) {
    System.out.println("read failed");
} finally {
    closeFile();
}
```

Do not put a new `return` inside `finally`. It can cover the try's return or the real exception. Clean up, and let the try or the catch give the answer. `System.exit` or a JVM crash does not give `finally` a chance. An ordinary exception and an ordinary return both reach `finally`.

#### 3.1 Unchecked

`throw` creates an exception and sends it now. `throws` is written on the method's signature and tells the caller that this method can throw that exception. The two spellings sit next to each other. The work is different. `throw` is the action of one line. `throws` is a promise of the whole method.

#### 3.2 Checked and a custom exception

A checked exception extends `Exception` and does not extend `RuntimeException`. The compiler tells the caller: catch it, or write it in your `throws`. `LowBalance` is that kind of class. `take` has `throws LowBalance` written on it. `main` will not compile without a try, unless `main` itself writes `throws LowBalance`.

```java SafeWithdraw.java run
class LowBalance extends Exception {
    LowBalance(String message) {
        super(message);
    }
}

public class SafeWithdraw {
    static int take(int balance, int amount) throws LowBalance {
        if (amount > balance) {
            throw new LowBalance("low");
        }
        return balance - amount;
    }

    public static void main(String[] args) {
        // LowBalance is checked, so main must catch it
        try {
            System.out.println(take(80, 30));
            take(80, 90);
        } catch (LowBalance ex) {
            System.out.println(ex.getMessage());
        }
    }
}
```

**Expected output**

```output
50
low
```

Make a custom class when a ready-made type says the wrong thing. `IllegalArgumentException` says "the argument is bad." `LowBalance` says "the balance is low." The name itself is the document. If you forget `super(message)` in the constructor, `getMessage()` will return null, even if you thought of `"low"`. The message must reach the parent.

> Remember this: throw is not a normal return. Catch the exception you expect, and do not swallow it with an empty catch.

### Logging with SLF4J

SLF4J is the API. The simple binding writes the line. Set the log file to standard output before the first logger is created, or the line goes to the error stream and the check misses it.

```java LogDemo.java run
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class LogDemo {
    public static void main(String[] args) {
        // point the simple binding at stdout before the first logger
        System.setProperty("org.slf4j.simpleLogger.logFile", "System.out");
        System.setProperty("org.slf4j.simpleLogger.showDateTime", "false");
        Logger log = LoggerFactory.getLogger(LogDemo.class);
        log.info("order saved");
        log.warn("retry once");
    }
}
```

**Expected output**

```output
[main] INFO LogDemo - order saved
[main] WARN LogDemo - retry once
```


## Dry run

Withdraw prints 60, the balance after a successful change. ReadAge prints 21 when the text parsed. SafeWithdraw prints 50 when the guard refused the risky path or left the previous balance. LogDemo prints two lines on the standard output: [main] INFO LogDemo - order saved and [main] WARN LogDemo - retry once. The level and the message are the arguments. The binding wrote the thread name and the logger name.

## Common mistakes

- An empty catch. The failure disappears and the next line looks successful.
- Logging after you have lost the exception object. Pass the throwable to the logger.
- Creating the logger before the system property that points the simple binding at standard output.
- Using a checked exception for a programming bug such as a null you should have tested.

## Summary

- **1. What an exception is.** A normal return is the method's planned answer.
- **2. try catch finally.** `try` wraps the lines from which an exception can arrive.
- **3. throw and throws.** `throw` creates an exception and sends it now.
- Read the trace again, including the empty input and the one-item case.
- **5. Edge.** When the amount equals the balance, as in `take(100, 100)`, there is no throw and the result is `0`. An amount of `0` returns the whole balance. Remove the catch and the JVM prints a stack trace in place of `blocked`. A balance of `0` sends every positive amount down this same throw.

## Practice

1. Why does `take(100, 40)` return 60, and why is `"ok"` not printed after `take(100, 140)`?

:::answer
**Answer:** `take(100, 40)` returns 60 because taking 40 from a balance of 100 is a valid withdrawal. `"ok"` stays unprinted after `take(100, 140)` because the amount is above the balance, `throw` ends that call, and control goes straight to `catch`.

```java TakeBalanceAnswer.java run
public class TakeBalanceAnswer {
    static int take(int balance, int amount) {
        if (amount > balance) {
            throw new IllegalArgumentException("not enough");
        }
        return balance - amount;
    }

    public static void main(String[] args) {
        // 140 is above 100, so the ok line never runs
        System.out.println(take(100, 40));
        try {
            take(100, 140);
            System.out.println("ok");
        } catch (IllegalArgumentException ex) {
            System.out.println("blocked");
        }
    }
}
```

**Expected output**

```output
60
blocked
```
:::

2. What is the difference between `Exception` and `Error`? Why do you not keep `OutOfMemoryError` in a business catch?

:::answer
**Answer:** `Exception` is the branch a program can catch on purpose, such as a bad amount. `Error` reports the state of the JVM, such as `OutOfMemoryError`. A business catch leaves `Error` alone, because a catch block does not repair a JVM that has run out of memory.

```java ExceptionFamilyAnswer.java run
public class ExceptionFamilyAnswer {
    public static void main(String[] args) {
        // Error and Exception are different branches under Throwable
        System.out.println(RuntimeException.class.isAssignableFrom(IllegalArgumentException.class));
        System.out.println(Exception.class.isAssignableFrom(OutOfMemoryError.class));
        System.out.println(Error.class.isAssignableFrom(OutOfMemoryError.class));
    }
}
```

**Expected output**

```output
true
false
true
```
:::

3. Why does `ReadAge` return `-1` on `"ab"`? When will this sentinel break?

:::answer
**Answer:** `ReadAge` returns `-1` on `"ab"` because `Integer.parseInt` cannot build a number from that text, throws `NumberFormatException`, and the catch returns the sentinel `-1`. The sentinel breaks when `-1` is itself a valid value, because the caller can no longer separate a real number from a failure.

```java AgeSentinelAnswer.java run
public class AgeSentinelAnswer {
    static int parse(String text) {
        try {
            return Integer.parseInt(text);
        } catch (NumberFormatException ex) {
            return -1;
        }
    }

    public static void main(String[] args) {
        // -1 is both the failure flag and a real parse of the text "-1"
        System.out.println(parse("21"));
        System.out.println(parse("ab"));
        System.out.println(parse("-1"));
    }
}
```

**Expected output**

```output
21
-1
-1
```
:::

## Interview Q&A

:::qa
How is an exception different from a normal return?
---
A normal return is the number or object the method planned to give. `take(100, 40)` gives 60. An exception breaks that plan. `take(100, 140)` does not give a negative balance. It throws `IllegalArgumentException`, and the next line of the try, `"ok"`, is skipped. The catch prints `blocked`.
:::

:::qa
What is the difference between Exception and Error?
---
Both sit under `Throwable`. `Exception` talks about your program's rule and input: a low balance, bad text, a closed file. Those can be caught on purpose. `Error` is the JVM's condition, such as memory running out or the stack filling up. It is not repaired by a business catch. `catch (Exception ex)` does not catch `Error`.
:::

:::qa
What is the difference between a checked and an unchecked exception?
---
An unchecked exception is in the `RuntimeException` family. `IllegalArgumentException` and `NumberFormatException` are unchecked. The compiler does not demand `try` or `throws`. `Withdraw.take` compiles without `throws`. You write a catch when you have an answer, such as `blocked` or `-1`. A checked exception extends `Exception` and does not extend `RuntimeException`. `LowBalance` is checked.
:::

:::qa
How does an empty catch swallow an exception?
---
A catch with empty braces tells the compiler that the exception was handled. The program moves on to the next line. No print, no log, no throw onward. A case such as `take(100, 140)` disappears. Later it looks as if the payment was fine. No sign of the bug remains. The `Withdraw` catch prints `blocked`.
:::

:::qa
What is the difference between throw and throws?
---
`throw` is a line that creates the exception object and sends it now. `throw new LowBalance("low")` leaves the method at that moment. The return line after it does not run. `throws` is written after the method name. It tells the caller that this checked exception can come out.
:::

## Problems

Read these next. They are the official pages for this chapter.

1. [Exceptions](https://docs.oracle.com/javase/tutorial/essential/exceptions/index.html)
2. [Catching exceptions](https://docs.oracle.com/javase/tutorial/essential/exceptions/catch.html)
3. [The catch or specify requirement](https://docs.oracle.com/javase/tutorial/essential/exceptions/catchOrDeclare.html)
4. [Throwable](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Throwable.html)
5. [SLF4J manual](https://www.slf4j.org/manual.html)
6. [Try-with-resources](https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html)
