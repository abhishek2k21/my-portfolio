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

A system like PhonePe could test a price total and fake a notifier. The samples are that lesson. They are not PhonePe's private test suite, assertion, or mock.

## 1. Why tests

:::company
name: PhonePe
hi: Ek system jaise PhonePe price total ka test baar baar chalaye, taaki rule tootne pe pata chale. Yeh PhonePe ka private test suite nahi hai.
en: A system like PhonePe could rerun a test of a price total so a broken rule shows up before a bad charge. This is not PhonePe's private test suite.
:::

:::steps
title: Price total check
subtitle: Like PhonePe keeping a test of a price total
nodes: Price | Qty | Total
captions: inputs | call | expected
pill: ok | rerunnable
step: 1. Write the rule | Four items should total 100 | focus: 0
step: 2. Run it again | The test asks for that same result | focus: 1
step: 3. Total | This node is Total. Its role in the picture is expected. | focus: 2
:::

### 1.1 A check you can rerun

:::steps
title: A check you can rerun
subtitle: Like a worked trace of A check you can rerun
nodes: main | 100 | + | total
captions: start | check | result | edge
pill: ok | trace
step: 1. main | Running once and seeing is an experiment. | focus: 0
step: 2. 100 | Tomorrow you might put a inside , and you will not remember to run again. | focus: 1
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

A system like PhonePe could rerun a test of a price total so a broken rule shows up before a bad charge. The numbers `25`, `4`, and `100` are the lesson. They are not a PhonePe price.

### 1.2 Test the behaviour not the private lines

Behaviour is what shows from the outside. `total(25, 4)` returns `100`. `total(25, -1)` throws. That is the contract. Whether the inside is a multiply or some other arithmetic is not the test's business, as long as the result stays the same. Tomorrow you will change the implementation, not the contract. The test should stay green.

Testing a private line is a backwards tie. You grab the line number inside an `if`, then someone fixes a name, the test goes red, and the behaviour is still right. A test like that creates fear. People stop refactoring. A good test does not hold fear. It holds the contract. Do not call a private helper directly. Reach it through public or package behaviour.

A quantity of zero is a behaviour, not a slip. Some people think zero is wrong. In this function zero is allowed and the result is zero. Negative is not allowed. If the test keeps the two intentions apart, nobody will merge them into one `if` tomorrow. `main` shows zero. The test sample shows negative. Together they complete the contract.

One test should hold one fact. The test for `100` should not talk about the exception. The test for the exception should not talk about `100`. When one goes red, you know which rule broke. A long test with ten `assert` calls stops at the first failure, and the other rules stay hidden. Small tests are cheap and clear.

## 2. JUnit 5

:::company
name: PhonePe
hi: Ek system jaise PhonePe JUnit se price total assert kare aur negative quantity pe exception maange. Yeh PhonePe ka private assertion nahi hai.
en: A system like PhonePe could assert a price total with JUnit and expect an exception for a negative quantity. This is not a private PhonePe assertion.
:::

:::steps
title: Assert the total
subtitle: Like PhonePe checking a total with JUnit
nodes: Expect | Call | Result
captions: wanted | total | pass or fail
pill: ok | expected first
step: 1. Equals | assertEquals asks for 100 first | focus: 0
step: 2. Throws | A negative quantity throws IllegalArgumentException | focus: 1
step: 3. Result | This node is Result. Its role in the picture is pass or fail. | focus: 2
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
step: 3. main | A test class does not need . | focus: 2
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

A system like PhonePe could assert a price total with JUnit and expect an exception for a negative quantity. The assertion above is a lesson. It is not a private PhonePe assertion.

### 2.2 assertThrows

`assertThrows` passes when the given code throws the given exception. The first argument is the class, `IllegalArgumentException.class`. The second argument is the work, here a lambda: `PriceCalculator.total(25, -1)`. The quantity is `-1`. The function enters the `if` and throws. The test stays green.

If the function does not throw and returns some number, the test goes red. If a different exception arrives, such as `NullPointerException`, the test goes red. The type has to match. The message `"qty"` is not checked in this sample. `assertThrows` catches the type. You can assert the message separately, when the message is part of the contract. For now the type is enough: a negative quantity is an `IllegalArgumentException`.

The lambda `() -> ...` is the small function from Java 8. JUnit runs it when it is ready. The exception arrives inside it, not in the direct flow of the test method. That is why the test method itself does not crash. The runner catches the exception and matches the type. You can write this with `try/catch` too. `assertThrows` keeps that try on one line and reduces a mistake. The mistake is forgetting to catch, so the test passes in the wrong way.

Do not put zero in this test. `total(10, 0)` does not throw. It returns `0`, which `main` already showed. If you join negative and zero in one test, the intention goes cloudy. A separate method, a separate name. `negativeQtyIsRejected` looks only at `-1`.

## 3. Mockito

:::company
name: PhonePe
hi: Ek system jaise PhonePe test mein notifier ka fake banaye aur verify kare ki send hua. Yeh PhonePe ka private mock nahi hai.
en: A system like PhonePe could fake a notifier in a test and verify that send was called. This is not PhonePe's private mock.
:::

:::steps
title: Fake notifier
subtitle: Like PhonePe building a fake of a notifier
nodes: Fake | Send | Verify
captions: mock | saved | call happened
pill: ok | no real send
step: 1. Build the fake | A mock Notifier does not print on the console | focus: 0
step: 2. Verify | send of saved happened once, or the test fails | focus: 2
step: 3. Send | This node is Send. Its role in the picture is saved. | focus: 1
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

A system like PhonePe could fake a notifier in a test instead of printing. `NotifyDemo` shows the real printer. The fake is in the next sample. Neither is PhonePe's private mock.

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
Start from `main`, `PriceCalculator`, `100`, `0`. A network, a database, and today's date make a test slow and false. Give it a price and a quantity, and a result comes out. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

2. How is the intention of a zero quantity different from a negative quantity?

:::answer
Start from the sample in the question. A negative quantity is a different intention: it is not a number, it is a mistake. The message of `IllegalArgumentException` is `"qty"`. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

3. Why does a test hold behaviour instead of a private line?

:::answer
Start from the sample in the question. Why does a test hold the behaviour, and not a private line? What do JUnit's `@Test`, `assertEquals`, and `assertThrows` say? Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

4. Why is the first argument of `assertEquals` called expected?

:::answer
Start from `assertEquals`. The first is expected, and the second is actual. Read `assertEquals(100, PriceCalculator.total(25, 4))` as: the hope is `100`, and what the function gave is the actual. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

5. When does `assertThrows` fail if the function returns a number?

:::answer
Start from `assertThrows`. If the function does not throw and returns some number, the test goes red. If a different exception arrives, such as `NullPointerException`, the test goes red. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

6. `ConsoleNotifier` and `Mockito.mock` are both a `Notifier`. Why does a test choose the fake instead of the print?

:::answer
Start from `ConsoleNotifier`, `Mockito.mock`, `Notifier`. In a test you can give a different implementation. You can also write a fake by hand: a class that keeps the last message in a field. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
:::

7. `send` is void, so why is `when(...).thenReturn` not needed, and what does `verify` catch?

:::answer
Start from `send`, `when(...).thenReturn`, `verify`. `when(...).thenReturn(...)` is needed when a method returns a value and you want that value from the fake. On a void method the fake already does nothing. Also check an empty input, a single item, and a missing value. The method should finish without a crash, and the missing case should be a normal answer.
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

A system like PhonePe could test a price total and fake a notifier this way. Your checks use the lesson numbers. They are not a PhonePe charge.

## Q&A

:::qa
Why is a unit test better than running main once?
---
`main` is an experiment. You forget it tomorrow. A test stays in a file. `mvn test` can run it on every change. A rule that broke goes red, even if you never looked at a `println`.

`main` in `PriceCalculator` shows only the happy path, `100` and `0`. The rule for a negative quantity stays in the test. Both places use one function. `main` is for a person to look at. A test is for a machine to run again. A system like PhonePe could rerun that check before a bad charge. The numbers are the lesson, not a private price.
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

Because of the interface, `save` does not care whether the inside is the console or the fake. The test gives the fake. Production `main` gives the console. Both call `send`. The test catches that call with `verify`, not with `System.out`. A system like PhonePe could fake a notifier this way. The sample is not a private mock.
:::

:::qa
How do when and verify work on a void method?
---
`when(...).thenReturn(...)` is for when the fake must give a value. `send` is void, so there is nothing to return. The fake already does nothing. `doNothing().when(notifier).send("saved")` writes that fact down. Remove the line and the void fake still stays empty.

`verify(notifier).send("saved")` is the check. After `save`, it asks that the same call happened on the fake. If the message differs, or the call never happened, the test fails. The sample does not run on this page. It needs the test dependency of JUnit and Mockito, the same scope that does not go into the production jar.
:::
