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

Two facts in one method let the first failure hide the second, and the report shows a single name. A second test that stands on the first result breaks as soon as the order changes. An interviewer asks what `@Test` marks and why tests do not depend on each other. Where you'll see this in a real job: a refund check and a fee check stay in two methods, so the red line names the fact that broke, and this page does not start these tests.

## Definition

In JUnit 5 a test is a method that `@Test` marks. The English name is test method. The runner finds those methods and calls them. Each method checks one fact and keeps its own numbers. The second method does not read the result of the first. Tiny example: `addsToFour` says `assertEquals(4, 2 + 2)` holds, and `addsZero` says `assertEquals(2, 2 + 0)` holds. They are two separate `@Test` methods. The library is `junit-jupiter` `5.11.4`.

## How it works

### @Test shows the method to the runner

Without the annotation, a `void` method is only a method. JUnit does not treat it as a test, because the runner cannot turn every method into a test. The constructor, a helper, and a test can live in the same class. `@Test` is the mark that says this method is one fact. The import comes from `org.junit.jupiter.api.Test`. `assertEquals` comes from `org.junit.jupiter.api.Assertions`. They are separate because the mark and the compare are two jobs. `assertEquals` takes the expected value first, then the actual value. `assertEquals(4, 2 + 2)` means the expected value is 4 and the actual value is `2 + 2`. When they match, the method passes. When they differ, the method fails and the report shows the method name.

The class name says the subject. `AddCheck` holds the addition checks. Do not put login checks in this class. A reader looks for the folder by the class name. The method name says the fact. `addsToFour` tells you the sum should be 4 before you open the body. `test1` is a name that forces you to open the body. The report shows the name you put on the method.

### The second test does not stand on the first

`addsZero` keeps its own literals. It does not read a field from `addsToFour`, because there is no shared field. JUnit 5 builds a new instance of the class before each test, so a field set in one test does not remain for the next. This class has no fields, so the new instance is empty too. The benefit shows up later: if you add a field, the default rule still does not share it. The order is not fixed unless you ask for an order. `addsZero` can run first or `addsToFour` can run first, and each assert is its own. A test that passes only when another test ran first is a broken test. You might ask for an order so a person can read the list. That is a different request. The fact should not need that order.

Put two `assertEquals` calls in one method and the first failure fails the whole method, and the second assert never runs. The report shows one name. Two methods give two names. That is why a new fact is a new `@Test`, not another line in the old method.

### The library arrives through the pom

`org.junit.jupiter:junit-jupiter:5.11.4` is the aggregator. It brings the API, the engine, and params together. The scope is `test`, because this code should not go into the production jar. Surefire sees this dependency on the test classpath and runs the `@Test` methods. The version `5.11.4` is written so today and tomorrow keep the same API. Leave the version empty and the build can move to another release and an import can break. The engine is the runner. The API is the annotations. You do not import the engine in the test. You import `@Test`.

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
