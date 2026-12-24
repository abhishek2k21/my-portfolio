---
title: "JUnit 5 Structure"
slug: junit5-structure
section: test-frameworks
description: "In JUnit 5 each fact is one @Test method. addsToFour and addsZero do not read each other's result. The dependency is junit-jupiter 5.11.4."
tags: ["junit", "test", "method"]
code: none
template: concept
---

## Why it matters

Putting two checks inside one test method means the first failure hides the second, and the test report only gives you a single method name. Even worse, a second test that relies on a value left behind by the first test breaks the moment execution order changes. Interviewers ask what `@Test` marks and why tests must stay independent, because on a real team keeping a refund check and a fee check in separate methods ensures a red failure immediately names the exact rule that broke.

## Definition

In JUnit 5, a test is a method marked with `@Test` so the runner discovers and executes it automatically. Each `@Test` method verifies one independent fact with its own inputs, never reading state left behind by another test.

For example, `addsToFour` checks `assertEquals(4, 2 + 2)` and `addsZero` checks `assertEquals(2, 2 + 0)` as two separate `@Test` methods using `junit-jupiter` `5.11.4`.

## How it works

### @Test shows the method to the runner

Without `@Test`, a `void` method is just an ordinary Java method—JUnit won't treat it as a test because a class can also contain constructors and helper methods. Importing `@Test` from `org.junit.jupiter.api.Test` marks the method as an executable test case, while `assertEquals` from `org.junit.jupiter.api.Assertions` performs the comparison with the expected value first (`4`) and the actual expression second (`2 + 2`). When they match, the test passes; when they differ, it fails and the report prints that method's name.

Good naming makes failures readable before you even open the file: `AddCheck` groups addition tests together (never mix login tests into it), and `addsToFour` tells you what broke at a glance—unlike a vague name like `test1` that forces you to read the body.

### The second test does not stand on the first

`addsZero` uses its own literals and never reads a shared field from `addsToFour`. By default, JUnit 5 creates a fresh instance of the test class before each `@Test` method, so instance fields never leak from one test to another—and execution order isn't fixed unless you explicitly request it. Either `addsZero` or `addsToFour` can run first and still pass, whereas any test that depends on another test running beforehand is broken by design.

Stacking two `assertEquals` calls inside one method also creates a blind spot: the first failure aborts the method before the second assert ever runs, leaving the report with only one method name. Two separate `@Test` methods give you two independent results.

### The library arrives through the pom

`org.junit.jupiter:junit-jupiter:5.11.4` is an aggregator dependency that brings in the JUnit Jupiter API, the test engine, and parameterized test support together. Keeping `<scope>test</scope>` ensures test libraries never ship inside your production JAR, while pinning `5.11.4` prevents surprise API shifts across builds. Maven Surefire discovers this dependency on the test classpath and runs every `@Test` method via the engine—while your test code only imports annotations like `@Test` from the API.

```xml
<dependency>
  <groupId>org.junit.jupiter</groupId>
  <artifactId>junit-jupiter</artifactId>
  <version>5.11.4</version>
  <scope>test</scope>
</dependency>
```

Lifecycle methods, such as setup before each test, are not required for these two checks. Both methods are direct. When setup is really needed, you add it later. There is no helper here, because `2 + 2` and `2 + 0` are the facts themselves.

| | Separate @Test | Two asserts in one method |
| --- | --- | --- |
| What it is | One fact, one method | Two facts, one name |
| Syntax | `@Test void addsToFour()` | Two `assertEquals` calls in one method |
| When to use | The report should name the fact | Only when the second fact is useless without the first |
| Speed or memory | Two small calls | The first failure stops the rest |
| Common pitfall | Letting the second test read the first field | Using a name such as `test1` |

Choose a separate `@Test`, because the name of a failure should be the fact that broke. One method hides two questions.

## Example

The class is below. Both methods are `@Test`. The second does not read the result of the first.

```java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class AddCheck {
    @Test
    void addsToFour() {
        assertEquals(4, 2 + 2);
    }

    @Test
    void addsZero() {
        assertEquals(2, 2 + 0);
    }
}
```

`addsToFour` compares expected 4 with `2 + 2`. `addsZero` compares expected 2 with `2 + 0`. The numbers live inside the method. There is no static field.

The lines below are a lesson sample. Guess the second name.

```output
addsZero: pass
addsToFour: pass
```

In the sample, `addsZero` is first. It still passes, because it did not read the result of `addsToFour`. `addsToFour` passes too. Reverse the order and both facts still stand on their own assert. This is not a test report from a company.

Try it yourself. Add a shared field so `addsZero` reads a result that `addsToFour` stored. What breaks when the order changes?

:::answer
The field is set only when addsToFour runs first. If addsZero runs first, the field is empty or old and the assert compares the wrong number. A separate method helps only when each method keeps its own numbers. JUnit builds a new instance per test so a field is not shared.
:::

## Common mistakes

- Putting two facts in one `@Test`, so the first failure hides the second.
- Letting the second test read a field from the first test.
- Naming the method `test1`, so the report does not say the fact.
- Writing the actual value first and the expected value second in `assertEquals`.
- Leaving the `junit-jupiter` version empty.

## Summary

- **@Test.** The annotation tells the runner that this method is one fact.
- **One fact.** `addsToFour` checks only `assertEquals(4, 2 + 2)`.
- **Alone.** `addsZero` does not read the first result, so order does not break it.
- **Name.** The method name appears in the report, so the name should say the fact.
- **Library.** `junit-jupiter` `5.11.4` on the test scope brings the annotations and the engine.

The next chapter is Assertions. There `assertEquals` compares expected and actual, and `assertThrows` requires an exception type.

## Practice

1. `addsToFour` and `addsZero` sit in one method, and the first assert fails. What does the report show?

:::answer
The report shows one method name. The second assert never runs, because the first failure stops the method there. Which sum broke does not appear on its own line. The two facts should be separate @Test methods, so each one brings its own pass or fail.
:::

2. Why do you write version `5.11.4` for `junit-jupiter` in `pom.xml`?

:::answer
Pinning the version keeps the same API today and tomorrow. The junit-jupiter aggregator brings the API, the engine, and params. The scope is test, so this code does not go into the production jar. An empty version lets the build move to another release. @Test comes from that API.
:::

## Interview Q&A

:::qa
What is a test in JUnit 5?
---
A test is a method that @Test marks. The runner finds those methods and calls them. addsToFour only checks that 2 + 2 equals the expected value 4. addsZero is a separate method and compares 2 + 0 with the expected value 2. Each method keeps its own numbers. The library is junit-jupiter 5.11.4.
:::

:::qa
Why should the second test not depend on the first?
---
JUnit can run the methods in any order unless you ask for an order. A test that passes only when another test ran first breaks as soon as the order changes. This class has no shared field. A new instance is built before each test, so a field would not be shared either. A fact should not need an order.
:::

:::qa
What is the order of the arguments to assertEquals?
---
Expected comes first, then actual. In assertEquals(4, 2 + 2), 4 is the number you require and 2 + 2 is the number the code produces. Reverse the order and the failure message swaps expected and actual. A reader then treats the wrong number as the right one. That is why expected always stays in the first place.
:::

:::qa
Why do you not name the method test1?
---
The report shows the name of the method. addsToFour tells you the fact before you open the body. test1 is a name that forces you to open the body, and the fail line does not say which sum broke. The class name holds the subject, such as AddCheck. Login checks do not belong in that class.
:::
