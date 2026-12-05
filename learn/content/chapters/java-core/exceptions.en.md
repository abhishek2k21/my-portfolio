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
name: Paytm
hi: Ek system jaise Paytm ka failed payment normal return ki jagah exception throw kar sakta hai. Yeh Paytm ka secret design nahi hai.
en: A system like Paytm's could throw an exception when a payment fails instead of returning a normal number. This is a plausible analogy, not Paytm's source code.
:::

:::steps
title: A failed payment throws
subtitle: Like Paytm throwing when a payment is larger than the balance
nodes: balance | throw | catch
captions: 100 left | not enough | app handles
pill: warn | blocked
step: 1. The amount is above the balance | take throws an exception | focus: 0
step: 2. The app catches it | ok is skipped and blocked is shown | focus: 1
step: 3. catch | This node is catch. Its role in the picture is app handles. | focus: 2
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
step: 4. throw | A caller can also forget some magic . | focus: 3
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
name: Paytm
hi: Ek system jaise Paytm ka app failed payment ko catch karke user ko blocked dikha sakta hai. Yeh Paytm ka secret design nahi hai.
en: A system like Paytm's could catch a failed payment and show the user that the payment was blocked. This is a plausible analogy, not Paytm's source code.
:::

:::steps
title: Catch what you expect
subtitle: Like Paytm catching only the payment exception it expects
nodes: try | catch | finally
captions: risky lines | expected type | cleanup
pill: warn | handled
step: 1. try wraps the throw | Only the matching catch runs | focus: 0
step: 2. finally runs on both paths | Close the resource and do not write an empty catch | focus: 2
step: 3. catch | This node is catch. Its role in the picture is expected type. | focus: 1
:::

### 2.1 catch the type you expect

:::steps
title: catch the type you expect
subtitle: Like a worked trace of catch the type you expect
nodes: try | catch | ex | getMessage()
captions: start | check | result | edge
pill: ok | trace
step: 1. try | wraps the lines from which an exception can arrive. | focus: 0
step: 2. catch | The name, such as , is a variable for that object. | focus: 1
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
name: Paytm
hi: Ek system jaise Paytm ka method throws se caller ko bata sakta hai ki payment fail ho sakti hai. Yeh Paytm ka secret design nahi hai.
en: A system like Paytm's could put throws on a method so the caller knows the payment may fail. This is a plausible analogy, not Paytm's source code.
:::

:::steps
title: throw versus throws
subtitle: Like Paytm making a low balance a checked exception
nodes: throw | throws | LowBalance
captions: send now | method promise | custom type
pill: warn | low
step: 1. throw sends the object now | The rest of the method does not return | focus: 0
step: 2. throws sits on the signature | main must catch it or the compile stops | focus: 1
step: 3. LowBalance | This node is LowBalance. Its role in the picture is custom type. | focus: 2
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
step: 1. Exception | A checked exception extends and does not extend . | focus: 0
step: 2. RuntimeException | The compiler tells the caller: catch it, or write it in your . | focus: 1
step: 3. throws | will not compile without a try, unless itself writes . | focus: 2
step: 4. LowBalance | Expected output The first call prints , which is 50. | focus: 3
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
Start from `take(100, 40)`, `"ok"`, `take(100, 140)`. An exception is a message that cuts a method's normal return in the middle. Abhishek, when `take` sees an amount larger than the balance, it does not return a negative balance. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. What is the difference between `Exception` and `Error`? Why do you not keep `OutOfMemoryError` in a business catch?

:::answer
Start from `Exception`, `Error`, `OutOfMemoryError`. `Exception` is something your program can catch on purpose. `Error` is something that reports the JVM's condition. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. Why does `ReadAge` return `-1` on `"ab"`? When will this sentinel break?

:::answer
Start from `ReadAge`, `-1`, `"ab"`. An exception is a message that cuts a method's normal return in the middle. Abhishek, when `take` sees an amount larger than the balance, it does not return a negative balance. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. An empty `catch` can compile, so why is it still called wrong?

:::answer
Start from `catch`. `ReadAge` also catches an unchecked exception. `parseInt` does not demand `throws` on `parse`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. How is the work of `throw` different from `throws`? Why is there no `throws` on `Withdraw.take`?

:::answer
Start from `throw`, `throws`, `throws`, `Withdraw.take`. An exception is a message that cuts a method's normal return in the middle. Abhishek, when `take` sees an amount larger than the balance, it does not return a negative balance. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. Why is `LowBalance` checked? If `main` removes the try, why does the compile stop?

:::answer
Start from `LowBalance`, `main`. A checked exception extends `Exception` and does not extend `RuntimeException`. The compiler tells the caller: catch it, or write it in your `throws`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

7. Where does the second line `low` in `SafeWithdraw` come from, and why is that text missing without `getMessage`?

:::answer
Start from `low`, `SafeWithdraw`, `getMessage`. The first call prints `80 - 30`, which is 50. The second call sees amount 90 and does `throw new LowBalance("low")`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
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
