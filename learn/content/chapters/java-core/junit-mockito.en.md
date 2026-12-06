---
title: JUnit and Mockito
slug: junit-mockito
section: java-core
description: A pure function, JUnit assertions, and a Mockito fake of a notifier.
tags: [junit, mockito, testing]
---

## Introduction

A program that ran is not a promise that every rule is right. Today `total(25, 4)` is `100`. Tomorrow someone can change a line and a negative quantity can start returning a number too. You will see that mistake only after an order has already gone wrong. A test is a small check you can run again and again. It remembers the rule faster than your memory does.

This chapter asks three questions. Why does a test hold the behaviour, and not a private line? What do JUnit's `@Test`, `assertEquals`, and `assertThrows` say? How does Mockito build a fake of a `Notifier`, and how does `verify` catch the fact that `send` happened?

This page has two running Java files. `PriceCalculator` prints the happy path: `100` and `0`. `NotifyDemo` writes `saved` on the console. The JUnit and Mockito samples sit in a `junit` fence. They do not compile on this page and they do not run. Every Java file here compiles alone, so a test class cannot call a type from another file through this builder. In a real Maven project both compile together, with JUnit and Mockito on the test classpath.

The Maven chapter's `pom` keeps JUnit Jupiter `5.11.0` on the `test` scope. Mockito needs a Mockito Jupiter dependency on that same scope. Without those jars the test file will not compile. The jars are not here, so the samples are shown, not run. Understand the running program first. Then treat the test as a second copy of the same rule.

PhonePe tests a price total and fake a notifier. The samples are that lesson. They are not PhonePe's private test suite, assertion, or mock.

## 1. Why tests

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: price total ka test baar baar chalaye, taaki rule tootne pe pata chale.
en: Swiggy reruns a test of a price total so a broken rule shows up before a bad charge. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Price total check
subtitle: Like Swiggy keeping a test of a price total
nodes: Price | Qty | Total
captions: inputs | call | expected
pill: ok | rerunnable
step: 1. Write the rule | Four items should total 100 | focus: 0
step: 2. Run it again | The test asks for that same result | focus: 1
step: 3. Total | In "Price total check", Total is the last stop, after Qty. The note "expected" is what you check on this stop: Total means expected at this moment. | focus: 2
:::

### 1.1 A check you can rerun

:::steps
title: A check you can rerun
subtitle: Like a worked trace of A check you can rerun
nodes: main | 100 | + | total
captions: start | check | result | edge
pill: ok | trace
step: 1. main | Running once and seeing is an experiment. | focus: 0
step: 2. 100 | Tomorrow you might put a + inside total, and you will not remember to run main again. | focus: 1
step: 3. + | A test writes that experiment into a file. | focus: 2
step: 4. total | The command runs every file again. | focus: 3
:::

Running `main` once and seeing `100` is an experiment. Tomorrow you might put a `+` inside `total`, and you will not remember to run `main` again. A test writes that experiment into a file. The command `mvn test` runs every file again. A rule that broke turns red. A rule that is still alive stays green.

The name of a test should say the behaviour, not a private name of a method. `four items cost one hundred` tells you at once what was caught. `test1` says nothing. When a test goes red, the name is the first help. You do not open a calculator. You read: the total of four items should have stayed `100`, and it did not.

A test should be cheap. A network, a database, and today's date make a test slow and false. `total` is a pure function. Give it a price and a quantity, and a result comes out. The outside world does not change. A test of a function like that runs in a millisecond and asks for the same result tomorrow. The first running program of this chapter shows that function. `main` prints two safe calls. A negative quantity is not in `main`, because that is an exception. The check for the exception lives in the test sample.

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

`25 * 4` is `100`. `10 * 0` is `0`. A quantity of zero is allowed. The result is zero, not an exception. A negative quantity is a different intention: it is not a number, it is a mistake. The message of `IllegalArgumentException` is `"qty"`. The running program never reaches that line. That is why there is no stack trace in the output. The program finishes.

`total` is package-private, it is `static`, and it does not touch any field. A test class in the same package can call it. Making it public is not required, unless the test lives in another package. This small example has no `package` line. In the default package the calculator and the test can sit together. In a large service, keep both in the same package, or make the method public if it really is the API.

PhonePe reruns a test of a price total so a broken rule shows up before a bad charge. The numbers `25`, `4`, and `100` are the lesson. They are not a PhonePe price.

### 1.2 Test the behaviour not the private lines

Behaviour is what shows from the outside. `total(25, 4)` returns `100`. `total(25, -1)` throws. That is the contract. Whether the inside is a multiply or some other arithmetic is not the test's business, as long as the result stays the same. Tomorrow you will change the implementation, not the contract. The test should stay green.

Testing a private line is a backwards tie. You grab the line number inside an `if`, then someone fixes a name, the test goes red, and the behaviour is still right. A test like that creates fear. People stop refactoring. A good test does not hold fear. It holds the contract. Do not call a private helper directly. Reach it through public or package behaviour.

A quantity of zero is a behaviour, not a slip. Some people think zero is wrong. In this function zero is allowed and the result is zero. Negative is not allowed. If the test keeps the two intentions apart, nobody will merge them into one `if` tomorrow. `main` shows zero. The test sample shows negative. Together they complete the contract.

One test should hold one fact. The test for `100` should not talk about the exception. The test for the exception should not talk about `100`. When one goes red, you know which rule broke. A long test with ten `assert` calls stops at the first failure, and the other rules stay hidden. Small tests are cheap and clear.

## 2. JUnit 5

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: jUnit se price total assert kare aur negative quantity pe exception maange.
en: Netflix asserts a price total with JUnit and expect an exception for a negative quantity. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Assert the total
subtitle: Like Netflix checking a total with JUnit
nodes: Expect | Call | Result
captions: wanted | total | pass or fail
pill: ok | expected first
step: 1. Equals | assertEquals asks for 100 first | focus: 0
step: 2. Throws | A negative quantity throws IllegalArgumentException | focus: 1
step: 3. Result | In "Assert the total", Result is the last stop, after Call. The note "pass or fail" is what you check on this stop: Result means pass or fail at this moment. | focus: 2
:::

### 2.1 @Test and assertEquals

:::steps
title: @Test and assertEquals
subtitle: Like a worked trace of @Test and assertEquals
nodes: @Test | void | main | mvn test
captions: start | check | result | edge
pill: ok | trace
step: 1. @Test | JUnit 5 is the library that finds test methods and runs them. | focus: 0
step: 2. void | The runner calls that method. | focus: 1
step: 3. main | A test class does not need main. | focus: 2
step: 4. mvn test | The first is expected, and the second is actual. | focus: 3
:::

JUnit 5 is the library that finds test methods and runs them. `@Test` sits above a method. The runner calls that method. The method's return is `void`. The name is yours. A test class does not need `main`. `mvn test` runs the runner. You do not write `java PriceCalculatorTest`.

`assertEquals` asks for two values. The first is expected, and the second is actual. Read `assertEquals(100, PriceCalculator.total(25, 4))` as: the hope is `100`, and what the function gave is the actual. If you write the order backwards, the failure message looks backwards. Make it a habit: first the number you want, then the call the program makes.

This sample does not run on this page. The fence is `junit`, not `java`. The builder does not compile it. In a real project the file will live in `src/test/java`, and the JUnit dependency from the `pom` will be on the test classpath. Without that dependency the `org.junit` import will not be found.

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

The class is not `public`. JUnit 5 will run a package-private class and method. There are two methods, and both have `@Test`. The first method makes the call written above: `assertEquals(100, PriceCalculator.total(25, 4))`. If the function returns `99`, this test fails. If it returns `100`, the test passes. The second method belongs to the next subsection. Both are in one sample, so you can see the whole shape of one test class at once.

This code calls `PriceCalculator` by name. That class is in another file. Maven compiles them together. The Java builder of this page does not, so this fence is not `java`. No other running file calls the calculator. `PriceCalculator.java` is alone and only runs its own `main`.

PhonePe asserts a price total with JUnit and expect an exception for a negative quantity. The assertion above is a lesson. It is not a private PhonePe assertion.

### 2.2 assertThrows

`assertThrows` passes when the given code throws the given exception. The first argument is the class, `IllegalArgumentException.class`. The second argument is the work, here a lambda: `PriceCalculator.total(25, -1)`. The quantity is `-1`. The function enters the `if` and throws. The test stays green.

If the function does not throw and returns some number, the test goes red. If a different exception arrives, such as `NullPointerException`, the test goes red. The type has to match. The message `"qty"` is not checked in this sample. `assertThrows` catches the type. You can assert the message separately, when the message is part of the contract. For now the type is enough: a negative quantity is an `IllegalArgumentException`.

The lambda `() -> ...` is the small function from Java 8. JUnit runs it when it is ready. The exception arrives inside it, not in the direct flow of the test method. That is why the test method itself does not crash. The runner catches the exception and matches the type. You can write this with `try/catch` too. `assertThrows` keeps that try on one line and reduces a mistake. The mistake is forgetting to catch, so the test passes in the wrong way.

Do not put zero in this test. `total(10, 0)` does not throw. It returns `0`, which `main` already showed. If you join negative and zero in one test, the intention goes cloudy. A separate method, a separate name. `negativeQtyIsRejected` looks only at `-1`.

## 3. Mockito

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: test mein notifier ka fake banaye aur verify kare ki send hua.
en: IRCTC fakes a notifier in a test and verify that send was called. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Fake notifier
subtitle: Like IRCTC building a fake of a notifier
nodes: Fake | Send | Verify
captions: mock | saved | call happened
pill: ok | no real send
step: 1. Build the fake | A mock Notifier does not print on the console | focus: 0
step: 3. Verify | send of saved happened once, or the test fails | focus: 2
step: 2. Send | In "Fake notifier", Send sits between Fake and Verify. The note "saved" is what you check on this stop: Send means saved at this moment. | focus: 1
:::

### 3.1 A fake collaborator

:::steps
title: A fake collaborator
subtitle: Like a worked trace of A fake collaborator
nodes: PriceCalculator | NotifyDemo | Notifier | send
captions: start | check | result | edge
pill: ok | trace
step: 1. PriceCalculator | It did not need another object. | focus: 0
step: 2. NotifyDemo | It needs a that carries a message away. | focus: 1
step: 3. Notifier | In the real world that might be email. | focus: 2
step: 4. send | A test should not send email. | focus: 3
:::

`PriceCalculator` stood alone. It did not need another object. `NotifyDemo` is not alone. It needs a `Notifier` that carries a message away. In the real world that might be email. A test should not send email. You want a fake that remembers the call and does nothing outside.

An interface is the help here. `Notifier` only says `send`. `ConsoleNotifier` prints. In a test you can give a different implementation. You can also write a fake by hand: a class that keeps the last message in a field. Mockito is that fake generator. `Mockito.mock(Notifier.class)` gives an object that looks like a `Notifier`. `send` is void, so the fake does nothing by default. No print, and no mail.

Look at the real notifier first, so the difference from the fake is clear. `ConsoleNotifier` calls `println`. The output is `saved`. This is a small path in the style of production. A test will not decide pass or fail by reading this print. The print changes, a space changes, the test breaks, and the rule is the same. A fake is better: you ask "did `send` happen", not the spelling on the console.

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

`saved` is on the console because `ConsoleNotifier` prints. The interface itself does not print. The object in the variable is the one that acts. Mockito puts a fake in that same variable. `main` does not care, as long as the type is `Notifier`. That is why a collaborator sits behind an interface. Calling `new` on the concrete class inside a test glues email and print to the test.

`Notifier` and `ConsoleNotifier` are in this file, and the public class is `NotifyDemo`. The test sample calls them by name. That sample is in a `junit` fence, so it does not compile on this page. In a Maven project `NotifyDemo.java` will be in main and the test file will be in the test folder. If both are in the default package, the package-private interface is visible to the test. If the packages differ, the interface should be `public`. The small example stays on the default package.

PhonePe fakes a notifier in a test instead of printing. `NotifyDemo` shows the real printer. The fake is in the next sample. Neither is PhonePe's private mock.

### 3.2 when and verify

:::steps
title: when and verify
subtitle: Like a worked trace of when and verify
nodes: when(...).thenReturn(...) | send | thenReturn | doNothing().when(notifier).s
captions: start | check | result | edge
pill: ok | trace
step: 1. when(...).thenReturn(...) | is needed when a method returns a value and you want that value from the fake. | focus: 0
step: 2. send | There is nothing to return. | focus: 1
step: 3. thenReturn | On a void method the fake already does nothing. | focus: 2
step: 4. doNothing().when(notifier).s | writes that same default so you can see it. | focus: 3
:::

`when(...).thenReturn(...)` is needed when a method returns a value and you want that value from the fake. `send` is void. There is nothing to return. That is why `thenReturn` is not here. On a void method the fake already does nothing. `doNothing().when(notifier).send("saved")` writes that same default so you can see it. Writing it is not required, but it is clear while you read: this call has no effect.

`verify` checks the effect. `verify(notifier).send("saved")` says: `send` happened once on the fake with `"saved"`, or the test fails. You are holding behaviour. "After save, the notifier received this message." Not a line on the console.

Below, a small method `save` lives inside the test class. It is not a second production Java file. On this page a second `.java` file cannot call `Notifier`, because every Java file compiles alone. That is why the small method sits in the sample that does not run. In a real project `save` will live in your service and the test will call it. The shape stays the same: build the fake, call the method, `verify`.

This sample does not run on this page either. Its imports are `org.junit` and `org.mockito`. Both are test dependencies. JUnit Jupiter was in the Maven `pom`. For Mockito you also keep `org.mockito:mockito-junit-jupiter` on the `test` scope. The version comes from the team's BOM or from one release number. No number is guessed here, so a wrong version is not written down. The point is this: without the test jar this file will not compile, and the builder of this chapter does not compile it either.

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

`Mockito.mock` builds the fake. `doNothing` keeps the void call empty. `save` calls `send("saved")` on that fake. `verify` looks for that same call. If `save` sends the message `"ok"`, `verify` fails. If `save` forgets to call `send`, it fails too. That is the test's job. The print `saved` does not appear in this sample, because the fake is not the console.

`when` here is in the form `doNothing().when`, not in the form `thenReturn`. On a method that returns a value you will write `when(repo.find()).thenReturn(order)`. There is no place to write `thenReturn` on void. If the default "do nothing" is enough, you can remove the `doNothing` line and keep `verify` right after `save`. Both are honest. The sample shows the line so you can recognize it.

> Remember: a test holds behaviour. In assertEquals, expected comes first, then actual. assertThrows holds the type of the exception. A void fake has no thenReturn. verify says that send("saved") happened. The JUnit and Mockito samples do not run on this page. They need Maven's test dependency.

## Summary

- **1. Why tests.** Running `main` once and seeing `100` is an experiment.
- **2. JUnit 5.** JUnit 5 is the library that finds test methods and runs them.
- **3. Mockito.** It needs a `Notifier` that carries a message away.
- a test holds behaviour. In assertEquals, expected comes first, then actual. assertThrows holds the type of the exception. A void fake has no thenReturn. verify says that send("saved") happened. The JUnit and Mockito samples do not run on this page. They need Maven's test dependency.
- Read the trace again, including the empty input and the one-item case.
## Practice Questions

1. Why does `main` in `PriceCalculator` print `100` and `0`, and not an exception?

:::answer
**Answer:** `main` prints `100` and `0` because `total(25, 4)` is `25 * 4` and `total(10, 0)` is `10 * 0`. Neither quantity is negative, so the `qty < 0` branch never throws and there is no stack trace.

`total` returns an `int` for a legal quantity. It throws `IllegalArgumentException` only when `qty` is below 0. `main` is the path that stays on the legal side.

Walk the prints. `total(25, 4)` tests `4 < 0`, which is false, multiplies, and the first line is `100`. `total(10, 0)` tests `0 < 0`, which is false, multiplies, and the second line is `0`. Zero is allowed. The message `"qty"` is never built on this path.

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

**Edges:** One item, `total(25, 1)`, would print `25`. An empty bill is the zero quantity, and it prints `0` rather than an exception. An `int` quantity cannot be `null`. The limit is `qty < 0`, and `main` does not cross it.
:::

2. How is the intention of a zero quantity different from a negative quantity?

:::answer
**Answer:** Zero quantity means "bill nothing," and the result is the number 0. Negative quantity means "this call is invalid," and the result is `IllegalArgumentException` with message `qty`. The two intentions must not share one `if`, or a legal empty bill becomes an error.

A check that locks both intentions in one method hides which rule broke. Zero is a product. Negative is a rejection.

Walk the prints. `total(10, 0)` returns 0, and that is the first line. `total(25, -1)` enters `qty < 0` and throws. The catch prints `IllegalArgumentException` and then `qty`. `no-throw` is not printed. Zero did not enter the guard. Negative did not return a product.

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

The next fence is the same split written as two tests. It is not executed here. This page compiles plain Java, and JUnit is a test dependency.

```junit
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class QtyIntentSnippet {
    @org.junit.jupiter.api.Test
    void zeroIsANumber() {
        assertEquals(0, PriceCalculator.total(10, 0));
    }

    @org.junit.jupiter.api.Test
    void negativeIsRejected() {
        assertThrows(IllegalArgumentException.class, () -> PriceCalculator.total(25, -1));
    }
}
```

**Edges:** One ordinary item stays a product. Zero is the empty quantity and stays 0. There is no `null` `int`. The limit is `qty < 0`. Folding zero into that same branch would turn a legal bill into an exception.
:::

3. Why does a test hold behaviour instead of a private line?

:::answer
**Answer:** A test holds behaviour because behaviour is what a caller can see: 25 times 4 is 100. A private line is how this version gets there. Lock the line, and a cleanup that switches from a loop to a multiply turns the test red while the bill stays correct.

The contract is the visible result. The private formula is one way to meet it. Callers and tests share the contract, not the formula.

Walk the prints. `byMultiply(25, 4)` is `25 * 4` and prints `100`. `byAdd(25, 4)` adds 25 four times and prints `100`. The formulas differ. The visible result does not. `byMultiply(10, 0)` prints `0`. `byAdd(10, 1)` prints `10`. A test on 100 stays green for both formulas. A test that counted loop trips would fail on `byMultiply` with no change in the bill.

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

The next fence locks 100 and does not mention the loop. It is not executed here.

```junit
import static org.junit.jupiter.api.Assertions.assertEquals;

class BehaviourSnippet {
    @org.junit.jupiter.api.Test
    void priceTimesQty() {
        // Lock the result, not the private formula
        assertEquals(100, PriceCalculator.total(25, 4));
    }
}
```

**Edges:** Zero quantity is part of the contract and returns 0 from both formulas. One item returns the price, which is why `byAdd(10, 1)` prints `10`. This method has no `null` collaborator. The limit is asserting a private helper's line count: the next rename makes a true result look broken.
:::

4. Why is the first argument of `assertEquals` called expected?

:::answer
**Answer:** The first argument of `assertEquals` is called expected because it is the value you wanted. The second argument is the actual value the code produced. Failure text is written as expected versus actual. Swap the numbers and that sentence blames the wrong side.

The positions are what the runner uses. The names `expected` and `actual` are only a reading aid if you keep them in that order.

Walk the prints. `expected` is 100. `actual` is `25 * 4`, also 100. The lines are `100`, `100`, and `true`. `wrong` is 99. `expected == wrong` prints `false`. In a JUnit failure those positions become the message: wanted 100, got 99. Written backwards, a real bug would be described as if the code had produced the number you wanted.

```java ExpectedFirstAnswer.java run
public class ExpectedFirstAnswer {
    public static void main(String[] args) {
        int expected = 100;
        int actual = 25 * 4;
        // The wanted value is named first so a failure can say expected versus actual
        System.out.println(expected);
        System.out.println(actual);
        System.out.println(expected == actual);
        int wrong = 99;
        System.out.println(expected == wrong);
    }
}
```

```output
100
100
true
false
```

The next fence puts 100 in the first slot. It is not executed here.

```junit
import static org.junit.jupiter.api.Assertions.assertEquals;

class ExpectedFirstSnippet {
    @org.junit.jupiter.api.Test
    void wantedThenActual() {
        assertEquals(100, PriceCalculator.total(25, 4));
    }
}
```

**Edges:** Equal values pass, including a wanted 0 and an actual 0. One-off actual 99 fails. Two `null` references use a different overload and are not this `int` case. The limit is swapping the arguments: the test can still fail for a real bug and describe it backwards.
:::

5. When does `assertThrows` fail if the function returns a number?

:::answer
**Answer:** `assertThrows` fails when the function returns a number because the assertion passes only when the lambda throws the named type. A normal return means that exception never happened, so the test goes red.

`assertThrows(type, lambda)` runs the lambda, catches an exception, and checks the type. No exception is a failure. A different exception type is also a failure.

Walk the prints. `total(25, 4)` returns 100. The lines are `100` and `returned-number`. `total(10, 0)` returns 0, which is also a return, so an `assertThrows` wrapped around zero would fail the same way. The negative call is the one that throws `IllegalArgumentException`. A `NullPointerException` from some other bug would not satisfy an assertion that named `IllegalArgumentException`.

```java ThrowsFailAnswer.java run
public class ThrowsFailAnswer {
    static int total(int price, int qty) {
        if (qty < 0) {
            throw new IllegalArgumentException("qty");
        }
        return price * qty;
    }

    public static void main(String[] args) {
        int value = total(25, 4);
        // A returned number means the exception never happened
        System.out.println(value);
        System.out.println("returned-number");
        System.out.println(total(10, 0));
    }
}
```

```output
100
returned-number
0
```

The next fence is the assertion that goes red, because the call returns 100. It is not executed here.

```junit
import static org.junit.jupiter.api.Assertions.assertThrows;

class ThrowsFailSnippet {
    @org.junit.jupiter.api.Test
    void returnIsNotAThrow() {
        // Fails on purpose: total(25, 4) returns 100
        assertThrows(IllegalArgumentException.class, () -> PriceCalculator.total(25, 4));
    }
}
```

**Edges:** The matching throw, `total(25, -1)`, is the case that passes. A returned 0 is the empty quantity and still fails `assertThrows`. A `null` lambda is not a test. The limit is a different exception type: something was thrown, and the test still fails because the type does not match.
:::

6. `ConsoleNotifier` and `Mockito.mock` are both a `Notifier`. Why does a test choose the fake instead of the print?

:::answer
**Answer:** A test chooses the fake instead of `ConsoleNotifier` because the fake stores the message where an assertion can read it. A console print is a side effect a person can read and a later assertion cannot see without scraping the screen. Both can be a `Notifier`, so the code under test does not care which object it holds.

A fake is a test double with the same interface that keeps the facts the test will check. `Mockito.mock` builds that double. A hand-written recorder does the same small job.

Walk the prints. `RecordingNotifier.send` stores `last` and does not print. `send("saved")` sets `last`. The lines are `saved` and `console-lines:0`. A console notifier would have written `saved` to the screen and left nothing for an equality check to read back.

```java FakeNotifierAnswer.java run
public class FakeNotifierAnswer {
    interface Notifier {
        void send(String message);
    }

    static final class RecordingNotifier implements Notifier {
        String last;

        public void send(String message) {
            last = message;
        }
    }

    public static void main(String[] args) {
        RecordingNotifier fake = new RecordingNotifier();
        // The fake stores the message. It does not print it.
        fake.send("saved");
        System.out.println(fake.last);
        System.out.println("console-lines:0");
    }
}
```

```output
saved
console-lines:0
```

The next fence is the Mockito shape of that fake. It is not executed here. Mockito is a test dependency, same as JUnit.

```junit
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;

class FakeNotifierSnippet {
    @org.junit.jupiter.api.Test
    void fakeRecordsTheSend() {
        Notifier notifier = mock(Notifier.class);
        notifier.send("saved");
        verify(notifier).send("saved");
    }
}
```

**Edges:** No `send` leaves `last` as `null`, the empty case. One `send` stores one string. A second `send` overwrites `last` unless you also count calls. The limit is asserting against the real console: the test becomes a reading of a side effect instead of a check of the message.
:::

7. `send` is void, so why is `when(...).thenReturn` not needed, and what does `verify` catch?

:::answer
**Answer:** `when(...).thenReturn` is not needed because `send` is void and there is no value to fake. `verify` catches whether `send` was called with the argument you name. A mock already does nothing on a void method, so you do not stub a return.

`thenReturn` supplies a value for a method that returns one. `doNothing().when(notifier).send("saved")` only writes down that default. `verify(notifier).send("saved")` fails the test unless that call happened with that text.

Walk the prints. The recorder's `send` adds 1 to `calls` and stores `last`. One `send("saved")` runs. The lines are `1` and `saved`. There is no return to stub. A check for `"saved"` matches this call. A check for `"ok"`, or a save that never called `send`, would fail.

```java VerifyVoidAnswer.java run
public class VerifyVoidAnswer {
    interface Notifier {
        void send(String message);
    }

    static final class RecordingNotifier implements Notifier {
        int calls;
        String last;

        public void send(String message) {
            calls = calls + 1;
            last = message;
        }
    }

    public static void main(String[] args) {
        RecordingNotifier fake = new RecordingNotifier();
        fake.send("saved");
        // send returns nothing, so the check is the recorded call, not a return value
        System.out.println(fake.calls);
        System.out.println(fake.last);
    }
}
```

```output
1
saved
```

The next fence is `verify` on a void `send`. There is no `thenReturn`. It is not executed here.

```junit
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;

class VerifyVoidSnippet {
    @org.junit.jupiter.api.Test
    void voidSendIsVerified() {
        Notifier notifier = mock(Notifier.class);
        notifier.send("saved");
        verify(notifier).send("saved");
    }
}
```

**Edges:** Zero calls fails `verify`. One wrong message fails it too. A `null` message is a different argument and does not match `"saved"`. The limit is a method that returns a value: that is when `thenReturn` belongs. On `void`, `verify` is the check.
:::

## Assignment

In your notebook, or in a separate Maven test folder, write two checks for `total`. The first: `assertEquals(100, PriceCalculator.total(25, 4))`. The second: `assertThrows` of `IllegalArgumentException` on quantity `-1`. You may name the class `PriceCalculatorTest`. Do not turn it into a running Java file of this chapter. The `junit` sample is already shown here, and it does not run.

If you are using Maven, keep `junit-jupiter` on the `test` scope, put the file in `src/test/java`, and run `mvn test`. The builder of this page will not run that test.

Rules:

- Do not add a second public running file inside the chapter that links `PriceCalculator.java` to a test. Keep your work in your project folder.
- Write expected first, and actual after.
- Do not turn a zero quantity into an exception. The result of `total(10, 0)` is `0`.
- Mockito is not required in this assignment. Write the assertion by hand first.
- The name of the test should say the behaviour, not `test1`.

Bonus: in your own project, write a small method like `save` that takes a `Notifier`. In the test, give a fake from `Mockito.mock`, call `send("saved")`, and `verify`. Do not write `thenReturn`, because the method is void. You will need Mockito's test dependency. Do that bonus after the first JUnit test is already green.

PhonePe tests a price total and fake a notifier this way. Your checks use the lesson numbers. They are not a PhonePe charge.

## Q&A

:::qa
Why is a unit test better than running main once?
---
`main` is an experiment. You forget it tomorrow. A test stays in a file. `mvn test` can run it on every change. A rule that broke goes red, even if you never looked at a `println`.

`main` in `PriceCalculator` shows only the happy path, `100` and `0`. The rule for a negative quantity stays in the test. Both places use one function. `main` is for a person to look at. A test is for a machine to run again. PhonePe reruns that check before a bad charge. The numbers are the lesson, not a private price.
:::

:::qa
What is the difference between a behaviour test and a private-line test?
---
Behaviour is the result that shows from the outside. `total(25, 4)` is `100`. `total(25, -1)` is an `IllegalArgumentException`. Whether the inside is a multiply or some other arithmetic should not touch the test, as long as the result stays the same. You should be able to change the implementation and keep the test green.

If you grab a private line or a line number, a renamed symbol makes the test red while the user still receives the same `100`. A test like that stops refactoring. A small test holds one behaviour. `100` is a separate method, and negative is a separate method. The name of the first failure tells you which rule broke.
:::

:::qa
Why is the order of assertEquals expected first?
---
Read `assertEquals(100, PriceCalculator.total(25, 4))`: the hope is `100`, and what the function returns is the actual. JUnit's message is built in that order. If you write it backwards, a red test will say the hope was what the function actually returned, and your mind will tangle.

The habit is small and it helps in every test. First the number the contract states. Then the call the code makes. `fourItemsCostOneHundred` is that one line. Pass means the function returned `100`. Fail means the contract broke.
:::

:::qa
How does assertThrows catch a negative quantity?
---
`assertThrows` takes the exception's class first, then the work that should run. The lambda calls `PriceCalculator.total(25, -1)`. The function sees `qty < 0` and throws `IllegalArgumentException`. If the type matches, the test passes.

If the function returns a number, or a different exception arrives, the test fails. A zero quantity does not belong here, because `total(10, 0)` does not throw. It returns `0`. The message `"qty"` is not a required check of this sample. The type is the contract. You can write this with `try/catch` too. `assertThrows` reduces a mistake, especially the mistake where no exception arrived and you ignored that.
:::

:::qa
What does a Mockito mock do differently from ConsoleNotifier?
---
`ConsoleNotifier` prints the message. That is why `NotifyDemo` writes `saved`. A test would have to read the print. A space changes, the test breaks, and the rule stayed the same. `Mockito.mock(Notifier.class)` gives a fake that looks like a `Notifier` and does nothing by default. No mail, and no line.

Because of the interface, `save` does not care whether the inside is the console or the fake. The test gives the fake. Production `main` gives the console. Both call `send`. The test catches that call with `verify`, not with `System.out`. PhonePe fakes a notifier this way. The sample is not a private mock.
:::

:::qa
How do when and verify work on a void method?
---
`when(...).thenReturn(...)` is for when the fake must give a value. `send` is void, so there is nothing to return. The fake already does nothing. `doNothing().when(notifier).send("saved")` writes that fact down. Remove the line and the void fake still stays empty.

`verify(notifier).send("saved")` is the check. After `save`, it asks that the same call happened on the fake. If the message differs, or the call never happened, the test fails. The sample does not run on this page. It needs the test dependency of JUnit and Mockito, the same scope that does not go into the production jar.
:::
