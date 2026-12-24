---
title: "TestNG"
slug: testng
section: test-frameworks
description: "A TestNG method carries @Test(priority = 1, groups = \"smoke\"). Priority is an order number. A group is a selection, like JUnit @Tag."
tags: ["testng", "priority", "groups"]
code: none
template: concept
---

## Why it matters

If you only need two smoke tests to run on every push, running the entire slow suite wastes time on every commit; without explicit ordering, you also end up guessing execution order from method names that break the moment someone renames a method. Interviewers ask what TestNG's `priority` and `groups` do and how JUnit's `@Tag` compares, because on a real team the smoke group stays fast while slower suites run separately.

## Definition

TestNG is a Java testing framework that lets you attach an execution order (`priority`) and selection labels (`groups`) directly to `@Test`. For example, `@Test(priority = 1, groups = "smoke")` on `homeStatus` and `@Test(priority = 2, groups = "smoke")` on `cardStatus` place both in the `"smoke"` group and run `homeStatus` first. In JUnit 5, `@Tag("smoke")` provides the same group selection without an order number.

## How it works

### Priority is an order number

Smaller `priority` numbers run first (`priority = 1` before `priority = 2`), regardless of alphabetical method names—so renaming a method never alters its order as long as the number stays the same. Default priority is `0`, and if two methods share the same priority, TestNG makes no guarantee between them.

Use `priority` to mirror a natural reading or flow order (such as home before card), never as a mechanism to pass shared state from one test to another. `homeStatus` calls `statusOf("home")` on its own without reading any field from `cardStatus`, keeping every test independent.

### A group is a name you can select

`groups = "smoke"` tags a method so you can run only the fast smoke subset and skip slower tests. A method can belong to multiple groups (`groups = {"smoke", "home"}`), though avoid empty group strings because they won't match any filter. Pinning `org.testng:testng:7.10.2` in `test` scope lets Maven Surefire run your TestNG suite reliably.

### A JUnit tag does not set an order

In JUnit 5, `@Tag("smoke")` serves as a selection label that Maven Surefire can also filter by group, but it deliberately does not assign a priority number because JUnit keeps tests order-independent. Also watch out for assertion argument order when switching between frameworks: TestNG's `Assert.assertEquals(actual, expected)` puts the **actual** value first (`Assert.assertEquals(statusOf("home"), 200)`), whereas JUnit's `assertEquals(expected, actual)` puts the **expected** value first—mixing them up flips failure messages backward.

| | TestNG @Test | JUnit @Tag |
| --- | --- | --- |
| What it is | An order number and a group | Only a selection label |
| Syntax | `@Test(priority = 1, groups = "smoke")` | `@Test` plus `@Tag("smoke")` |
| When to use | You also need an order | You only need a smoke subset |
| Speed or memory | A small group, fewer methods | The same idea, without priority |
| Common pitfall | Passing data through priority | Treating a tag as an order number |

If you need a group and you do not need an order, JUnit `@Tag` is enough. If you also need an order number, write TestNG `priority` on that same `@Test`.

`statusOf` returns 200 for every page, in this lesson. It is not a network call. It is a number so the shape of the assert is visible. A real page would return its own status later. The fact here is that the annotation sits on the method and the assert sits inside the method.

## Example

The TestNG class is below. Both methods are smoke. The priorities differ.

```java
import org.testng.Assert;
import org.testng.annotations.Test;

public class SmokeChecks {
    @Test(priority = 1, groups = "smoke")
    public void homeStatus() {
        Assert.assertEquals(statusOf("home"), 200);
    }

    @Test(priority = 2, groups = "smoke")
    public void cardStatus() {
        Assert.assertEquals(statusOf("card"), 200);
    }

    static int statusOf(String page) {
        return 200;
    }
}
```

`homeStatus` runs first because the priority is 1. `cardStatus` runs after it because the priority is 2. Both take 200 from `statusOf` and match it with the expected 200. In TestNG the actual value comes first.

JUnit makes the same selection with a tag, without an order.

```java
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

class HomeTag {
    @Test
    @Tag("smoke")
    void homeStatus() {
        assertEquals(200, statusOf("home"));
    }

    static int statusOf(String page) {
        return 200;
    }
}
```

Here 200 is first, because this is JUnit. `@Tag("smoke")` puts the method in the smoke subset. There is no priority here.

The dependency is this.

```xml
<dependency>
  <groupId>org.testng</groupId>
  <artifactId>testng</artifactId>
  <version>7.10.2</version>
  <scope>test</scope>
</dependency>
```

The lines below are a lesson sample. Guess which method is first.

```output
homeStatus priority 1 smoke: pass
cardStatus priority 2 smoke: pass
```

`homeStatus` is first, then `cardStatus`. Both pass because `statusOf` returns 200. This is not a suite timing from a company. If a group filter keeps only smoke, these two methods are the ones in that run.

Try it yourself. Change the priority of `cardStatus` from 2 to 0. Which method comes first?

:::answer
0 is smaller than 1, so cardStatus comes first and homeStatus comes after it. Whether the name card comes before home is not the order. The order is the number. The group smoke stays on both. Data does not pass from one method to the other.
:::

## Common mistakes

- Turning priority into a lock that hides data.
- Writing JUnit's expected-first order in TestNG `assertEquals`.
- Leaving the group empty and assuming the method is in smoke.
- Treating `@Tag` as an order number.
- Leaving the `testng` version unpinned.

## Summary

- **Priority.** The smaller number runs first. 1 is home and 2 is the card.
- **Group.** `groups = "smoke"` puts the method in the smoke subset.
- **Own data.** Each method calls `statusOf` itself. It does not read the other field.
- **JUnit tag.** `@Tag("smoke")` is a selection. It does not set a priority.
- **Assert order.** TestNG writes the actual value first. JUnit writes expected first.

The next chapter is Mockito. There a `@Mock Mailer` returns 40 from `fee`, and `verify` checks `send("Meera")`.

## Practice

1. What do `priority = 1` and `groups = "smoke"` each do on the same annotation?

:::answer
priority is the order number. 1 runs before 2. groups is the name of the selection. A smoke filter keeps that method in the run. Both are written inside @Test. If the numbers match, the order is not promised. An empty group matches no filter.
:::

2. Why is JUnit `@Tag("smoke")` not a TestNG priority?

:::answer
A tag is only a label for a subset. JUnit does not give a method an order number, because tests should stay independent. You write a TestNG priority when the product order is real. A tag lets you select smoke. It does not run home before the card. The assert order is also different: JUnit keeps expected first.
:::

## Interview Q&A

:::qa
What are priority and groups in TestNG?
---
priority is an order number. The smaller number runs first, so homeStatus at priority 1 comes before cardStatus at priority 2. groups is a label, such as smoke. You can run only the methods with that label. Both are written on one @Test. The number does not come from the method name.
:::

:::qa
Where does JUnit @Tag match a TestNG group, and where does it not?
---
Both are names for a selection. @Tag("smoke") puts a method in the smoke subset, the way groups = "smoke" does. JUnit does not build an order from that tag. TestNG priority is a separate number that asks for an order. Write an order when the product order is real. Do not stand a fact on that number, because the other method keeps its own data.
:::

:::qa
Why is the order of assertEquals different in TestNG and JUnit?
---
TestNG Assert.assertEquals takes the actual value first, then the expected value. In Assert.assertEquals(statusOf("home"), 200) the call is actual and 200 is expected. JUnit assertEquals(200, statusOf("home")) keeps expected first. Reverse the order and the failure message swaps the right value and the wrong value. When you read both frameworks, read the order from that library.
:::

:::qa
What is the order of two smoke methods with the same priority?
---
TestNG does not promise an order against each other when the number matches. The default priority is 0. In this class 1 and 2 are different, so home is first and the card is second. Do not trust the alphabet of the names. The group keeps both in smoke, but the group is not an order. The order is only the priority number.
:::
