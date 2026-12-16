---
title: "JUnit 5 Structure"
slug: junit5-structure
section: test-frameworks
description: "A test is one method that checks one fact and does not depend on another test's order. Plain Java prints pass, then pass."
tags: ["junit", "test", "method"]
code: java
template: concept
---

## Why it matters

Two facts in one method mean a failure does not say which fact broke. If the second check needs the first to run first, a shuffle hides the bug. A print you read by eye can let a 4 pass for a 5, because no name says which check it was. An interviewer asks why a test is its own method and why it must not depend on order. Where you'll see this in a real job: a refund check and a fee check live in two methods, so a red line names the broken fact.

## Definition

A unit test is one method that checks one fact and returns pass or fail on its own. The English term is a test method. JUnit 5 marks that method with `@Test`. The JUnit jar is not on this classpath, so a plain Java method returns `pass` itself. The idea is the same. The other test does not read this method's result.

Tiny example: the fact `2 + 2` is 4 lives in one method. The fact `2 + 0` is 2 lives in a second method. Both say `pass`, even if the second one runs first.

## How it works

### One fact, one method

One method holds one question. `addsToFour` only asks whether `2 + 2` is 4. `addsZero` only asks whether `2 + 0` is 2. Put both `if` checks in one method and the first failure hides the second fact. The name cannot say which one broke, because there is only one name. A separate method means a separate report. The runner, or `main` here, only calls the method and prints the word that came back. The logic stays inside the method. A new fact is a new method, not one more `if` in the old method.

### Do not depend on order

Each method keeps its own numbers. It does not read a field another method wrote. The reason is that JUnit 5 can run methods in any order unless you ask for an order. A test that passes only when it runs second is a broken test. The second program on this page runs the zero check first. The output is still `pass` then `pass`. The order changed. The result did not. A TestNG priority number belongs to a later chapter. The rule here is that the fact stands alone. You may want an order so the output is easy to read. That is separate. The fact should not need that order.

### A class is a folder for one subject

The class name says the subject. `TwoChecks` holds the add checks. Do not put login checks in the same class. A reader finds the subject from the class name. Real JUnit builds a new object for each test, so fields are not shared. This page has no fields, so the methods are static and `main` calls them without an object. When you add a field, do not share it between tests. A shared field is the same order bug. Make a helper when both methods use it and the helper does not change the fact. These two methods do not need a helper. They are direct.

### The real mark is `@Test`

The real runner finds methods marked `@Test` and calls them. Our `main` stands in for that runner, because `org.junit.jupiter.api.Test` is not on this classpath. The annotation is not imported in the Java file. The text fence below shows the mark. The name should say the fact, not `test1`. Reading `addsToFour` tells you what broke. `test1` forces you to open the body. A display name and tags come later. Here the method name is the report, and the print is `pass` or `fail`. A lifecycle step, such as setup before each test, is not needed for these two checks. You will learn that later. There is no setup code here.

| | One test method | A main you read by eye | TestNG |
| --- | --- | --- | --- |
| What it is | One method, one fact, pass or fail | One `main` you read by eye | A second framework, and the test is still a method |
| Syntax | `@Test` on one method | `System.out.println` and you decide | `@Test` on a method, with later knobs |
| When to use | When the report should name the fact | Not while you have no runner | When the same one-fact rule should live on the other tool |
| Speed or memory | A failure arrives at once with a name | You have to read the whole print | The method stays small, and the order knob is separate |
| Common pitfall | Two facts in one method | Seeing 4 and accepting 5 | Making the fact depend on order |

Pick the test method, because a name plus `pass` or `fail` is a report. A `main` you read by eye fails you when you skip a wrong number. TestNG comes later. It does not change the one-fact rule.

## Example

The first program has two methods. Guess both lines before you read the output.

```java TwoChecks.java run
public class TwoChecks {
    static String addsToFour() {
        int actual = 2 + 2;
        if (actual == 4) {
            return "pass";
        }
        return "fail";
    }

    static String addsZero() {
        int actual = 2 + 0;
        if (actual == 2) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // two independent checks, each returns pass or fail on its own
        System.out.println(addsToFour());
        System.out.println(addsZero());
    }
}
```

**Expected output**

```output
pass
pass
```

`addsToFour` sees actual 4 and returns `pass`. `addsZero` sees actual 2 and returns `pass`. `main` only prints those words. The real annotation is text, not an import.

```text
@Test
void addsToFour() {
}

@Test
void addsZero() {
}
```

The second program runs the zero fact first. Guess whether the lines are still `pass`, before you read the output.

```java OwnFacts.java run
public class OwnFacts {
    static String addsToFour() {
        if (2 + 2 == 4) {
            return "pass";
        }
        return "fail";
    }

    static String addsZero() {
        if (2 + 0 == 2) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // the second fact runs first and still passes on its own
        System.out.println(addsZero());
        System.out.println(addsToFour());
    }
}
```

**Expected output**

```output
pass
pass
```

The order is reversed and the words are the same. The zero method does not read the four method's result. A shuffle does not break them. If the zero method read a field the four method wrote, the first line would depend on order.

Try it yourself. Both facts sit in one method and the first `if` fails. What happens to the second fact?

:::answer
The second fact stays hidden, because the method can return the fail word at the first miss. The name stays one name, so the report does not say which add broke. A separate method returns its own `pass` or `fail`, even when the call order changes.
:::

## Common mistakes

- Putting two facts in one method, so the first failure hides the second.
- Letting the second test read a field the first test wrote, so a new order changes the result.
- Naming the method `test1`, so the report does not say the fact.
- Importing `@Test` in the Java file when the jar is not on the classpath.
- Reading a whole `main` print by eye and calling it pass.

## Summary

- **One fact.** One method checks one question and returns `pass` or `fail`.
- **Alone.** The second test does not read the first result, so order does not matter.
- **Name.** `addsToFour` says the fact. `test1` forces you to open the body.
- **`@Test`.** That is the real mark. On this page `main` stands in for the runner.
- **Class.** One subject, one class. Login and addition do not share a folder.

The next chapter is Assertions. A check there compares expected and actual, and a wrong number gets a message.

## Practice

1. `addsToFour` and `addsZero` share one method. The first add expects 5 and fails. What does the report say about the second fact?

:::answer
Nothing, if the method returns at the first failure. The second fact never runs, or if it runs its name does not get its own line. The two facts need two methods, so the zero check returns its own `pass` or `fail`.
:::

2. The zero test passes only when the four test runs first and sets a field. What is wrong?

:::answer
The test depends on order. JUnit 5 does not promise an order unless you ask. A shuffle fails this test even when the logic is right. The zero method should keep its own `2 + 0`, with no field from the other test.
:::

## Interview Q&A

:::qa
What is one test in JUnit 5?
---
One test is one method that checks one fact and does not depend on another test's order. JUnit 5 marks it with `@Test` and the runner calls it. This page has no jar, so the method returns `pass` and `main` prints it. Two facts are two methods, so a failure has a clear name.
:::

:::qa
Why should tests be independent?
---
The runner can call methods in any order. A test that reads another test's field fails on a shuffle even when the logic is right. Each method keeps its own numbers. On this page the zero check ran first and still said `pass`. Order can exist so a report is easy to read. The fact should not need it.
:::

:::qa
What is the difference between the class and the method?
---
The class is the folder for a subject, such as the add checks. The method is one fact, such as `2 + 2` is 4. Do not put two subjects in one class. A real runner builds a new object per test so fields are not shared. This page has no fields, so the methods are static. A shared field brings the order bug back.
:::

:::qa
Why is `@Test` not in the Java on this page?
---
`org.junit.jupiter.api.Test` is not on the classpath, so an import does not compile. The annotation is shown in a text fence. `main` calls the two methods and prints `pass`. That is a small model of the runner. When the jar is present, the same methods get `@Test` and the name still says the fact.
:::
