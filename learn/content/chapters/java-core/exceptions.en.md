---
title: Exceptions
slug: exceptions
section: java-core
description: try, catch, throw, checked exceptions, and unchecked exceptions.
tags: [exceptions, try, catch]
---

## Introduction

An exception is a message that cuts a method's normal return in the middle. Abhishek, when `take` sees an amount larger than the balance, it does not return a negative balance. It throws an exception. The caller either catches it, or the program stops with a stack trace. This is a different path from an ordinary `return`.

This chapter has three parts. First, what an exception is, and why `Exception` and `Error` are different. Then `try`, `catch`, and `finally`. At the end, `throw` and `throws`, an unchecked exception, a checked exception, and a small custom class. One rule will return again and again: do not swallow an exception with an empty `catch`.

In a backend service this message is what keeps a payment safe. Taking 140 by UPI when the balance is 100, and then printing "ok", would be a lie. A card charge should not move forward until the rule passes. An exception does not let that lie stay quiet, but only when you catch it and show it. If you catch it and leave the catch empty, the lie comes back, with no line.

Run the programs with your eyes first. Think about which line will print and which line will be skipped, then look at the output below. A line that sits after `throw` in the same try will not run.

## 1. What an exception is

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: failed payment normal return ki jagah exception throw karta hai.
en: Google Maps throws an exception when a payment fails instead of returning a normal number. In public, a person searches a place and the map draws a route.
:::

:::steps
title: A failed payment throws
subtitle: Like Google Maps throwing when a payment is larger than the balance
nodes: balance | throw | catch
captions: 100 left | not enough | app handles
pill: warn | blocked
step: 1. The amount is above the balance | take throws an exception | focus: 0
step: 2. The app catches it | ok is skipped and blocked is shown | focus: 1
step: 3. catch | In "A failed payment throws", catch is the last stop, after throw. The note "app handles" is what you check on this stop: catch means app handles at this moment. | focus: 2
:::

### 1.1 Not a normal return

:::steps
title: Not a normal return
subtitle: Like a worked trace of Not a normal return
nodes: take(100, 40) | take(100, 140) | -1 | throw
captions: start | check | result | edge
pill: ok | trace
step: 1. take(100, 40) | A normal return is the method's planned answer. | focus: 0
step: 2. take(100, 140) | returns 60, because 40 can be taken out of 100. | focus: 1
step: 3. -1 | Returning minus 40 would be the lie that the amount was taken. | focus: 2
step: 4. throw | A caller can also forget some magic -1. | focus: 3
:::

A normal return is the method's planned answer. `take(100, 40)` returns 60, because 40 can be taken out of 100. `take(100, 140)` has no correct number. Returning minus 40 would be the lie that the amount was taken. A caller can also forget some magic `-1`. `throw` closes that path and sends an object upward.

That object is an exception. In this program the type is `IllegalArgumentException`, and the message is `"not enough"`. After `throw`, the rest of the lines in that method do not run. The rest of the lines in the caller's `try` do not run either. Control goes straight to the matching `catch`. That is why `"ok"` is never printed in `Withdraw`.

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

The first call is outside the try. 40 taken from 100 prints 60. The second call is inside the try. The amount 140 is larger than the balance, so `throw` happens. The line with `"ok"` is skipped. `catch` catches that type and prints `blocked`. The message `"not enough"` is inside the object. This catch did not print it. It chose a stable word for the caller. `ex.getMessage()` would show `not enough`. Both styles are fine, as long as you do not stay silent.

Do not throw an exception in place of an ordinary `if` on every line. The amount is large, an if can see that, and then throw is the result of that if. That is the right shape. Driving control flow with an exception on every step of a loop is a question for later, after you have learned the basics. For now this is enough: do not turn a bad payment into a normal return.

If you remove the catch and leave `take(100, 140)` out in the open, the program will not say `blocked`. The JVM will print a stack trace: the exception's name, the message, and which line it was. That trace is not an enemy. It tells you the location. Learn to read it. Catch when you know the answer for that case, such as showing the user `blocked`.

### 1.2 Exception versus Error

The parent of both is `Throwable`. `Exception` is something your program can catch on purpose. A bad amount, bad text, a closed file. `Error` is something that reports the JVM's condition. `OutOfMemoryError` or `StackOverflowError`. Do not run a business rule by catching those. If memory is gone, one catch does not repair a UPI payment.

Under `Exception` sits `RuntimeException`. `IllegalArgumentException` is in that family. It is called unchecked, because the compiler does not demand `try` or `throws` from you. `NumberFormatException` is unchecked too. An exception that extends `Exception` and does not extend `RuntimeException` is checked. The compiler demands a promise for it. The third section shows that promise in code.

`catch (Exception ex)` catches every exception, not `Error`, because `Error` goes straight to `Throwable`. A catch that wide is often wrong. A `NullPointerException` hides in it too, and that is your bug, not the user's bad amount. Catch the type you expect. `Withdraw` caught `IllegalArgumentException`, not the whole of `Exception`.

Catching `Throwable` is an even larger net, because `Error` falls into it too. Leave it alone. The business path comes to you through `Exception`. The JVM's last condition comes through `Error`. Do not mix the two in one `catch`.

## 2. try catch finally

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: app failed payment ko catch karke user ko blocked dikha hai.
en: Zomato catches a failed payment and show the user that the payment was blocked. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Catch what you expect
subtitle: Like Zomato catching only the payment exception it expects
nodes: try | catch | finally
captions: risky lines | expected type | cleanup
pill: warn | handled
step: 1. try wraps the throw | Only the matching catch runs | focus: 0
step: 3. finally runs on both paths | Close the resource and do not write an empty catch | focus: 2
step: 2. catch | In "Catch what you expect", catch sits between try and finally. The note "expected type" is what you check on this stop: catch means expected type at this moment. | focus: 1
:::

### 2.1 catch the type you expect

:::steps
title: catch the type you expect
subtitle: Like a worked trace of catch the type you expect
nodes: try | catch | ex | getMessage()
captions: start | check | result | edge
pill: ok | trace
step: 1. try | wraps the lines from which an exception can arrive. | focus: 0
step: 2. catch | The name, such as ex, is a variable for that object. | focus: 1
step: 3. ex | On it you get and the name of the type. | focus: 2
step: 4. getMessage() | The catch runs only when an exception of that type, or of a child type, arrives inside the try. | focus: 3
:::

`try` wraps the lines from which an exception can arrive. `catch` names that type. The name, such as `ex`, is a variable for that object. On it you get `getMessage()` and the name of the type. The catch runs only when an exception of that type, or of a child type, arrives inside the try. If no exception arrives, the catch is skipped.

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

`Integer.parseInt` turns a `String` into an `int`. `"21"` is 21. `"ab"` is not in that format. The catch expects that type, so the program does not crash. `-1` is a signal for the caller: this is not an age. A real age is never `-1`, so the signal looks different. If a valid value can also be negative, the sentinel is broken. Then throw is better, as `Withdraw` does.

If form text is wrong, a page can show a message from `-1`. If a money balance is wrong, do not get by with a sentinel. `take` threw, so nobody would treat `-1` as a balance and move forward. The two programs are different on purpose. Bad text is an input mistake. Taking too much is a rule mistake that should not stay hidden.

Keep the catch type strict. `catch (Exception ex)` will catch `NumberFormatException` and some other bug too. Then you will return `-1` on a bug you wanted to see. First think about which exception can come out of this line. From `parseInt`, the format one can come out. Write that one.

There can be more than one catch. Write the child-type catch above, and the parent below. If you write them the other way, the upper catch will never give the lower one a chance, and the compiler will say the catch is unreachable. One catch is enough for the programs in this chapter.

An empty catch swallows the exception.

```text
try {
    take(100, 140);
} catch (IllegalArgumentException ex) {
}
```

This can compile. The program will move on as if the payment were fine. The log will stay empty. Later someone will think the 140 case "never happened." `Withdraw` printed `blocked`, so the stop is visible. At least log a message, or throw the exception onward. Do not eat the exception with empty braces. This is the most practical rule of the chapter.

### 2.2 finally

`finally` is the block that runs after `try`, whether the try succeeded, whether the catch ran, or whether the exception is moving onward. Keep it for cleanup. Close a file, drop a lock, return a connection. If a UPI socket was opened, it must be closed on both paths: the charge passed, or the rule failed.

```text
try {
    openFile();
} catch (IOException ex) {
    System.out.println("read failed");
} finally {
    closeFile();
}
```

This fragment shows the idea. The three programs in this chapter do not use `finally`, because their work ends with a print and a return. When you open a resource, `finally` is the place that closes it. If you keep close inside `catch`, you will forget close on the success path. If you keep close on the last line of `try`, a throw will skip that line. `finally` comes after both.

Do not put a new `return` inside `finally`. It can cover the try's return or the real exception. Clean up, and let the try or the catch give the answer. `System.exit` or a JVM crash does not give `finally` a chance. An ordinary exception and an ordinary return both reach `finally`.

In Java, `try-with-resources` is a newer spelling when the resource is `Closeable`. The resource opens in parentheses, and closing happens by itself. That form will be useful in the file chapter. For now, recognise `finally` by name: it is the shared tail, which runs on both success and failure. Do not use it to keep a second business calculation. Close there, and keep the calculation in the try.

## 3. throw and throws

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: method throws se caller ko bata hai ki payment fail ho hai.
en: Swiggy puts throws on a method so the caller knows the payment may fail. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: throw versus throws
subtitle: Like Swiggy making a low balance a checked exception
nodes: throw | throws | LowBalance
captions: send now | method promise | custom type
pill: warn | low
step: 1. throw sends the object now | The rest of the method does not return | focus: 0
step: 2. throws sits on the signature | main must catch it or the compile stops | focus: 1
step: 3. LowBalance | In "throw versus throws", LowBalance is the last stop, after throws. The note "custom type" is what you check on this stop: LowBalance means custom type at this moment. | focus: 2
:::

### 3.1 Unchecked

:::steps
title: Unchecked
subtitle: Like a worked trace of Unchecked
nodes: throw | throws | RuntimeException | IllegalArgumentException
captions: start | check | result | edge
pill: ok | trace
step: 1. throw | creates an exception and sends it now. | focus: 0
step: 2. throws | is written on the method's signature and tells the caller that this method can throw that exception. | focus: 1
step: 3. RuntimeException | The two spellings sit next to each other. | focus: 2
step: 4. IllegalArgumentException | is the action of one line. | focus: 3
:::

`throw` creates an exception and sends it now. `throws` is written on the method's signature and tells the caller that this method can throw that exception. The two spellings sit next to each other. The work is different. `throw` is the action of one line. `throws` is a promise of the whole method.

An unchecked exception is in the `RuntimeException` family. `IllegalArgumentException` is unchecked. `Withdraw.take` does not write `throws`, and `main` does not put the first call in a try either. The compiler is not upset. We put the second call in a try ourselves, because we wanted to print `blocked`, not because the compiler forced us.

Unchecked is used for a programmer's mistake or a broken precondition. A negative index, null where an object is required, an amount larger than the balance if you treat that as the caller's mistake. Whether the caller writes try or not, the code compiles. That gives a small signature. The cost is that if you forget, the program will stop, and the compiler will not stop you first.

`ReadAge` also catches an unchecked exception. `parseInt` does not demand `throws` on `parse`. We still wrote a catch, because `"ab"` is an expected bad input, not a crash. Keep the difference between expected bad input and an unexpected bug. Catch the expected one with a named catch. Do not drop the unexpected one into an empty catch.

Keep the message useful. `"not enough"` tells the reader which rule broke. `"error"` or `"exception"` is a useless message, because the type already says this is an exception. The word shown to the user can be different, such as `blocked`. The real message should stay in the log. This program chose `blocked` on the screen. In an interview you can say both layers: a stable line for the user, and the exception's message for the log.

### 3.2 Checked and a custom exception

:::steps
title: Checked and a custom exception
subtitle: Like a worked trace of Checked and a custom exception
nodes: Exception | RuntimeException | throws | LowBalance
captions: start | check | result | edge
pill: ok | trace
step: 1. Exception | A checked exception extends Exception and does not extend RuntimeException. | focus: 0
step: 2. RuntimeException | The compiler tells the caller: catch it, or write it in your throws. | focus: 1
step: 3. throws | main will not compile without a try, unless main itself writes throws LowBalance. | focus: 2
step: 4. LowBalance | The first call prints 50, the balance left after a safe withdrawal. | focus: 3
:::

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

The first call prints `80 - 30`, which is 50. The second call sees amount 90 and does `throw new LowBalance("low")`. `super(message)` stores that text inside the exception. `getMessage()` returns it, so the second line is `low`. No number is printed for the second call, because throw leaves that line. There is no further line after the catch, so the program ends.

Make a custom class when a ready-made type says the wrong thing. `IllegalArgumentException` says "the argument is bad." `LowBalance` says "the balance is low." The name itself is the document. If you forget `super(message)` in the constructor, `getMessage()` will return null, even if you thought of `"low"`. The message must reach the parent.

The practical difference between checked and unchecked is the compiler's force. If you remove the try from `main` on `LowBalance`, the compile will stop. If you remove the try on `IllegalArgumentException`, the compile will succeed and a trace will appear at runtime. Many newer backend APIs keep business rules unchecked so the signature is not filled with `throws` on every method. `IOException` and `SQLException` stay checked, because the outside world can fail. The interview definition is this: a checked exception must be declared or caught, and an unchecked exception need not be.

Do not drop a custom exception into an empty catch. `SafeWithdraw` prints the message. If you do not want to print, throw onward, so the handler above can see it. A swallowing catch shows the compiler that the checked exception was "handled" and makes it disappear for a person. The compiler is happy, and the payment is unhappy. Do not write that kind of handle.

> Remember this: throw is not a normal return. Catch the exception you expect, and do not swallow it with an empty catch.

## Summary

- **1. What an exception is.** A normal return is the method's planned answer.
- **2. try catch finally.** `try` wraps the lines from which an exception can arrive.
- **3. throw and throws.** `throw` creates an exception and sends it now.
- Read the trace again, including the empty input and the one-item case.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. Why does `take(100, 40)` return 60, and why is `"ok"` not printed after `take(100, 140)`?

:::answer
**Answer:** `take(100, 40)` returns 60 because taking 40 from a balance of 100 is a valid withdrawal. `"ok"` stays unprinted after `take(100, 140)` because the amount is above the balance, `throw` ends that call, and control goes straight to `catch`.

`throw` is a different exit from a normal return. It sends an exception object upward and skips the rest of that method.

1. The first call sits outside `try`. `40 > 100` is false, so `return 100 - 40` runs. The print is `60`.
2. The second call sits inside `try`. `140 > 100` is true.
3. `throw new IllegalArgumentException("not enough")` builds the object. The text `"not enough"` is stored on it.
4. The `return` line is skipped. The next line inside `try`, `System.out.println("ok")`, is skipped too.
5. `catch (IllegalArgumentException ex)` matches that type and prints `blocked`.

This catch keeps the message inside the object and shows the caller one stable word.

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

**Edges:** When the amount equals the balance, as in `take(100, 100)`, there is no throw and the result is `0`. An amount of `0` returns the whole balance. Remove the catch and the JVM prints a stack trace in place of `blocked`. A balance of `0` sends every positive amount down this same throw.
:::

2. What is the difference between `Exception` and `Error`? Why do you not keep `OutOfMemoryError` in a business catch?

:::answer
**Answer:** `Exception` is the branch a program can catch on purpose, such as a bad amount. `Error` reports the state of the JVM, such as `OutOfMemoryError`. A business catch leaves `Error` alone, because a catch block does not repair a JVM that has run out of memory.

`Throwable` is the parent of both. It has two children: `Exception` and `Error`.

1. `IllegalArgumentException` belongs to `RuntimeException`. The first line is `true`.
2. `RuntimeException` itself sits under `Exception`. A throw for a bad amount can therefore land in `catch (Exception ex)`.
3. `OutOfMemoryError` is outside the `Exception` family. The second line is `false`. `catch (Exception ex)` lets it pass.
4. That type belongs to `Error`. The third line is `true`.
5. A business rule, such as showing `blocked`, belongs on `Exception`. Keep the JVM's last-resort state out of that same catch.

The program asks the type tree three questions and runs no payment.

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

**Edges:** `catch (Throwable ex)` also grabs `Error`. That net is too wide for a business rule. One bad amount is an `IllegalArgumentException`, and it is a separate type from `OutOfMemoryError`. An empty catch and a catch this wide both hide the real failure. `StackOverflowError` is an `Error` too, so keep it off the payment line.
:::

3. Why does `ReadAge` return `-1` on `"ab"`? When will this sentinel break?

:::answer
**Answer:** `ReadAge` returns `-1` on `"ab"` because `Integer.parseInt` cannot build a number from that text, throws `NumberFormatException`, and the catch returns the sentinel `-1`. The sentinel breaks when `-1` is itself a valid value, because the caller can no longer separate a real number from a failure.

A sentinel is an ordinary return reserved for a special meaning. Here `-1` means the text was not an age.

1. `parse("21")` runs `parseInt` inside `try`. The text is a number, so the return is `21`. The catch is skipped. The first line is `21`.
2. In `parse("ab")` the character `a` is not a digit. `parseInt` throws `NumberFormatException`, which is unchecked.
3. The catch matches that type and returns `-1`. The second line is `-1`.
4. `parse("-1")` is a valid integer. `parseInt` returns `-1` and does not throw. The third line is `-1` as well.
5. The caller now holds two `-1` results. One was a failure and one was a real parse. The prints match, so the signal has collapsed.

An age is never really `-1`, so the flag works on a form. Money can really be a negative result, and there a throw is the clearer exit.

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

**Edges:** An empty string `""` also fails inside `parseInt` and returns this same `-1`. A surrounding space, such as `" 21"`, is a failure too. A one-character `"2"` is valid and returns `2`, which is separate from the sentinel. If valid data can be negative, do not reserve `-1`.
:::

4. An empty `catch` can compile, so why is it still called wrong?

:::answer
**Answer:** An empty `catch` can compile and is still wrong, because the exception is swallowed. The program continues as though `take(100, 140)` never failed. The log stays blank, and later the case looks as if it never happened.

1. On both calls the amount is `140` and the balance is `100`. `140 > 100`, so `throw` runs. The `"ok"` assignment is skipped in both `try` blocks.
2. The first catch is empty braces. `quiet` stays `"paid"`. The first line is `paid`. That is a lie: the withdrawal was stopped.
3. The second catch sets the status to `"blocked"`. The second line is that word. The stop is visible.
4. The compiler treats empty braces as handling. For a person, that handling vanished.
5. Write at least a message, or throw the exception onward. Do not eat it with an empty block.

`Withdraw` printed `blocked`. The two lines here are that same difference.

```java EmptyCatchAnswer.java run
public class EmptyCatchAnswer {
    static int take(int balance, int amount) {
        if (amount > balance) {
            throw new IllegalArgumentException("not enough");
        }
        return balance - amount;
    }

    public static void main(String[] args) {
        // an empty catch lets the old status survive a failed take
        String quiet = "paid";
        try {
            take(100, 140);
            quiet = "ok";
        } catch (IllegalArgumentException ex) {
        }
        System.out.println(quiet);
        String shown = "paid";
        try {
            take(100, 140);
            shown = "ok";
        } catch (IllegalArgumentException ex) {
            shown = "blocked";
        }
        System.out.println(shown);
    }
}
```

**Expected output**

```output
paid
blocked
```

**Edges:** A smaller amount, such as `take(100, 40)`, never enters the catch, and the status can become `"ok"`. One failure with an empty catch leaves no mark on the output. An exception whose message is null disappears in an empty catch too. A duplicate call stays silent as well.
:::

5. How is the work of `throw` different from `throws`? Why is there no `throws` on `Withdraw.take`?

:::answer
**Answer:** `throw` builds an exception and sends it now. `throws` is a promise on the method signature that the method may produce that exception. `Withdraw.take` has no `throws` because `IllegalArgumentException` is unchecked: it belongs to `RuntimeException`, and the compiler does not demand a `try` or a `throws` clause.

1. In `take(100, 40)`, `40 > 100` is false. `return 100 - 40` runs. The first line is `60`. This call never reaches `throw`.
2. In `take(100, 140)`, `140 > 100` is true. `throw new IllegalArgumentException("not enough")` sends the object on that line.
3. The signature does not say `throws IllegalArgumentException`. The file still compiles, because this type is unchecked.
4. `"ok"` is skipped. The catch reads `getMessage()` and gets `"not enough"`. The second line is that text.
5. `throw` is the action of one line. `throws` is the promise of the whole method. The spellings sit next to each other and the jobs stay apart.

The second call is inside `try` because the program wants to show `not enough`. The compiler did not force that `try`.

```java ThrowVsThrowsAnswer.java run
public class ThrowVsThrowsAnswer {
    static int take(int balance, int amount) {
        if (amount > balance) {
            throw new IllegalArgumentException("not enough");
        }
        return balance - amount;
    }

    public static void main(String[] args) {
        // unchecked throw needs no throws clause on take
        System.out.println(take(100, 40));
        try {
            take(100, 140);
            System.out.println("ok");
        } catch (IllegalArgumentException ex) {
            System.out.println(ex.getMessage());
        }
    }
}
```

**Expected output**

```output
60
not enough
```

**Edges:** An amount of `0` does not throw. A balance of `0` and an amount of `1` still produce the message `"not enough"`. Remove the catch and the file still compiles, then a trace appears at runtime. A checked exception stops this same file unless `throws` or `try` is present. That is the next question.
:::

6. Why is `LowBalance` checked? If `main` removes the try, why does the compile stop?

:::answer
**Answer:** `LowBalance` is checked because it extends `Exception` and does not extend `RuntimeException`. The compiler demands a promise from the caller: catch it, or list it in `throws`. Remove the try from `main` and the compile stops, because `take` declares `throws LowBalance` and `main` is not handling it.

1. In `take(80, 30)`, `30 > 80` is false. The return is `80 - 30`, which is `50`. The first line is `50`.
2. `take(80, 80)` uses an equal amount. `80 > 80` is false. The return is `0`. The second line is `0`. There is no throw.
3. In `take(80, 90)`, `90 > 80` is true. `throw new NotedBalance("low")` runs. No number is printed for that call.
4. `super(message)` passes the text up to the parent. The catch prints the type name: `NotedBalance`.
5. Remove the try and `main` is letting a checked exception escape. The compiler stops, and the conversation never reaches runtime.

Removing the try around `IllegalArgumentException` still compiles. The difference is the compiler's demand.

```java CheckedLowBalanceAnswer.java run
class NotedBalance extends Exception {
    NotedBalance(String message) {
        super(message);
    }
}

public class CheckedLowBalanceAnswer {
    static int take(int balance, int amount) throws NotedBalance {
        if (amount > balance) {
            throw new NotedBalance("low");
        }
        return balance - amount;
    }

    public static void main(String[] args) {
        // NotedBalance extends Exception, so main must catch it
        try {
            System.out.println(take(80, 30));
            System.out.println(take(80, 80));
            take(80, 90);
        } catch (NotedBalance ex) {
            System.out.println(ex.getClass().getSimpleName());
        }
    }
}
```

**Expected output**

```output
50
0
NotedBalance
```

**Edges:** If `main` itself says `throws NotedBalance`, the try can go away, and a trace appears when the program is launched. An amount of `0` is not a failure. One successful call, `take(80, 30)`, prints only `50` when the second call is absent. The class name is the document of this failure.
:::

7. Where does the second line `low` in `SafeWithdraw` come from, and why is that text missing without `getMessage`?

:::answer
**Answer:** The second line `low` in `SafeWithdraw` comes from `getMessage()`. `throw new LowBalance("low")` passes `"low"` into the constructor, `super(message)` stores it on the parent, and `getMessage()` returns that text. Without `getMessage`, that bare text is not what you get, because `toString()` also attaches the class name.

1. `take(80, 30)` returns `50`. The first line is `50`.
2. `take(80, 90)` throws. The number line for that call is skipped.
3. The catch prints `ex.getMessage()`. The second line is only `low`. That is the chapter's second line.
4. `ex.toString()` returns `NotedLow: low`. The class name rides along, so this is wider than the single word `low`.
5. The `SilentLow` constructor forgets `super(message)`. `"low"` never reaches the parent. `getMessage()` returns null. The last line is `null`.

The message stays alive only when the constructor hands it to `super`.

```java MessageTextAnswer.java run
class NotedLow extends Exception {
    NotedLow(String message) {
        super(message);
    }
}

class SilentLow extends Exception {
    SilentLow(String message) {
    }
}

public class MessageTextAnswer {
    static int take(int balance, int amount) throws NotedLow {
        if (amount > balance) {
            throw new NotedLow("low");
        }
        return balance - amount;
    }

    public static void main(String[] args) {
        // getMessage returns the text passed through super
        try {
            System.out.println(take(80, 30));
            take(80, 90);
        } catch (NotedLow ex) {
            System.out.println(ex.getMessage());
            System.out.println(ex.toString());
        }
        System.out.println(String.valueOf(new SilentLow("low").getMessage()));
    }
}
```

**Expected output**

```output
50
low
NotedLow: low
null
```

**Edges:** When the amount equals the balance, the catch never runs and `low` is not printed. An empty message passed through `super("")` makes `getMessage()` return an empty string, which is separate from null. One failure with no earlier success can start the output at `low`. `println(ex)` shows the longer text from `toString()`.
:::

## Assignment

Write `ChargeLimit.java`. Make a checked exception class named `LimitExceeded`, which extends `Exception`. The constructor should take a message and pass it to `super`. Provide a method `charge` that takes a balance, an amount, and a mode name. If the mode is `"UPI"`, throw `LimitExceeded` as soon as the amount is larger than the balance, with the message `"upi low"`. If the mode is `"Card"`, throw a different message `"card low"` when the amount is larger than the balance. In both, return only when the amount fits inside the balance: balance minus amount.

In `main`, write a try. First charge `40` out of `100` by UPI and print the result. Then try `140` out of `100` by card. In the catch, print `getMessage()`. Do not write an empty catch. Add `finally` only when there is a line that cleans something up. A print alone does not need finally.

Rules:

- Do not make `LimitExceeded` a `RuntimeException`. The assignment is a checked exception, so the method will need `throws`.
- In the catch, write the type you expect. Do not get by with `catch (Exception ex)`.
- Do not keep the message as an empty string. The catch should show that same message.
- The full solution is not given here. The names, the modes, and the behaviour are above.
- The program should compile. The passing call should print a number. The failing call should print a message, and no false success word should appear after it.

## Q&A

:::qa
How is an exception different from a normal return?
---
A normal return is the number or object the method planned to give. `take(100, 40)` gives 60. An exception breaks that plan. `take(100, 140)` does not give a negative balance. It throws `IllegalArgumentException`, and the next line of the try, `"ok"`, is skipped. The catch prints `blocked`.

So do not turn a bad payment into an ordinary number. The caller will treat it as true and move forward. Throw stops the caller, either through a catch or through a stack trace. The trace holds the type, the message, and the line number. Reading it is part of handling too.
:::

:::qa
What is the difference between Exception and Error?
---
Both sit under `Throwable`. `Exception` talks about your program's rule and input: a low balance, bad text, a closed file. Those can be caught on purpose. `Error` is the JVM's condition, such as memory running out or the stack filling up. It is not repaired by a business catch.

`catch (Exception ex)` does not catch `Error`. `catch (Throwable ex)` does catch it, and that is why you should not write it. Catch the type you expect. A low UPI balance is an `Exception`. `OutOfMemoryError` should not land in that same catch.
:::

:::qa
What is the difference between a checked and an unchecked exception?
---
An unchecked exception is in the `RuntimeException` family. `IllegalArgumentException` and `NumberFormatException` are unchecked. The compiler does not demand `try` or `throws`. `Withdraw.take` compiles without `throws`. You write a catch when you have an answer, such as `blocked` or `-1`.

A checked exception extends `Exception` and does not extend `RuntimeException`. `LowBalance` is checked. `take` has `throws LowBalance`, and `main` catches it. If you remove the try, the compile will stop, unless `main` itself writes throws. `IOException` is checked too. Newer business rules are often unchecked. A failure of the outside world often stays checked.
:::

:::qa
How does an empty catch swallow an exception?
---
A catch with empty braces tells the compiler that the exception was handled. The program moves on to the next line. No print, no log, no throw onward. A case such as `take(100, 140)` disappears. Later it looks as if the payment was fine. No sign of the bug remains.

The `Withdraw` catch prints `blocked`. The `SafeWithdraw` catch prints `low`. The `ReadAge` catch returns `-1`, which is a signal chosen on purpose. In all three, the catch does something. An empty catch does nothing. Keep at least a message, or send the exception upward. The compiler's silence and the operator's silence are not the same thing.
:::

:::qa
What is the difference between throw and throws?
---
`throw` is a line that creates the exception object and sends it now. `throw new LowBalance("low")` leaves the method at that moment. The return line after it does not run. `throws` is written after the method name. It tells the caller that this checked exception can come out.

Writing `throws` is not required on an unchecked exception, so that word is not on `Withdraw.take`. It is required on a checked exception, so `SafeWithdraw.take` has `throws LowBalance`. The spellings sit next to each other. One is an action, and the other is a promise on the signature. Do not write one in the other's place.
:::

:::qa
When does finally run, and why do you not keep a return in it?
---
`finally` runs after try, whether the try succeeded, whether the catch ran, or whether the exception is moving onward. A file, a lock, or a connection is closed here. If you keep close only in the catch, it will be forgotten on success. If you keep close at the end of the try, a throw will skip it.

A new return inside `finally` can cover the real return or the real exception. Clean up, and leave the answer on the try and the catch. `try-with-resources` will later shorten this cleanup when the resource closes itself. The three programs in this chapter do not need finally, because they do not open a resource.
:::
