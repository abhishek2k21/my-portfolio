---
title: "TestNG"
slug: testng
section: test-frameworks
description: "TestNG is a second framework. Priority is an order number. A group is a name you can include. Priority 1, smoke, runs before priority 2."
tags: ["testng", "priority", "groups"]
code: java
template: concept
---

## Why it matters

A JUnit 5 tag and a TestNG group are both names, but priority is TestNG's order number. Miss that split and you will write `priority=1` on a JUnit method and the compile will fail. An interviewer asks what a group includes and why a smaller priority number runs first. Where you'll see this in a real job: the smoke check is priority 1 and the slow check is priority 2, so the print is `smoke` then `slow`, even when the array wrote slow first.

## Definition

TestNG is a second test framework. A priority is an order number on a method. A group is a name you can include in a run. The English terms are TestNG, priority, and group. JUnit 5 uses a tag for a name and asks for method order in a different way. On this page plain Java prints the name with the smaller number first, because the TestNG jar is not on the classpath.

Tiny example: slow is stored at priority 2, and smoke at priority 1. The print is `smoke`, then `slow`. If the group `smoke` is included, only `smoke` remains.

## How it works

### Priority is an order number

In this model the smaller number runs first. Smoke is 1. Slow is 2. Slow is written into the array first, on purpose. The print is still `smoke` then `slow`, because the read starts at index 1 and index 2 comes after. Source order is not run order. The number is. Real TestNG also schedules a lower priority first. The default is 0. The annotation is `@Test(priority = 1)`. It is in a text fence, not an import. Use a priority when smoke really should appear before slow, such as a long check later. Do not use a priority so the second test can read the first test's data. Both checks pass alone. The number is only the order of the report.

### A group is a name

A group is membership, not a clock. The `groups` name says this method is in the smoke set or the slow set. A run can include only `smoke` and skip slow. The reason is that you want a short check before a push, not the whole long suite. A group does not set the order by itself. Priority sets the order. A group says who showed up. Do not make them one word. If you treat `smoke` as a priority, you cannot filter by name. If you treat priority as a group, nothing is left that means "run this first". The second program includes only `smoke`, so `slow` does not print.

### A JUnit 5 tag and its order are different

JUnit 5's `@Tag("smoke")` is a name, close to a TestNG group. You can include that name. JUnit does not put `priority=1` on `@Test`. Method order is a separate annotation, `@TestMethodOrder`, plus `@Order`. The default is not "the number you had in mind". The structure chapter already said a fact should not depend on order. That rule still holds here. TestNG priority gives a direct number when you want smoke to show before slow. In JUnit the same intent uses the order annotation on its own, not as a parameter inside `@Test`. The tool changed. The one-fact rule did not.

### Priority does not carry data

Smoke does not build a row for slow. Each one keeps its own name. If slow passes only when smoke set a field, priority will not save it. There is no shuffle here, and the dependency is still a bug. Priority is only the order of the lines: the smaller number first. A group is only the set: this name is in, or it is not. One run can use both. Smoke group, priority 1. Slow group, priority 2. Include both and the print is `smoke` then `slow`. Include only smoke and slow never arrives, even if its number is smaller. Membership first, then the order of whoever remains. That is the model.

| | JUnit 5 tag | TestNG group | TestNG priority |
| --- | --- | --- | --- |
| What it is | A name you can include | A name you can include | The smaller number first |
| Syntax | `@Tag("smoke")` | `groups` of smoke or slow | `@Test(priority = 1)` |
| When to use | When the set is on JUnit | When the set is on TestNG | When smoke should run before slow |
| Speed or memory | A short run by name | A long suite can be skipped by name | A fixed order of two lines |
| Common pitfall | Treating it as a priority | Treating it as a clock | Using it to hand data to the next test |

Pick a tag or a group when you need a name. Pick a TestNG priority when you need an order number. Do not carry data with a priority, because each test should pass alone.

## Example

The first program stores slow first. Guess whether the first line is smoke or slow, before you read the output.

```java PriorityOrder.java run
public class PriorityOrder {
    public static void main(String[] args) {
        // priority 1 runs before priority 2 in this model
        String[] byPriority = new String[3];
        byPriority[2] = "slow";
        byPriority[1] = "smoke";
        System.out.println(byPriority[1]);
        System.out.println(byPriority[2]);
    }
}
```

**Expected output**

```output
smoke
slow
```

Slow sits at index 2 and was assigned first. Smoke sits at index 1. The print starts at index 1, so `smoke` is first. Source order lost. The real annotations are this text.

```text
@Test(priority = 1, groups = {"smoke"})
public void smoke() {
}

@Test(priority = 2, groups = {"slow"})
public void slow() {
}
```

The second program includes only the smoke group. Guess whether slow appears, before you read the output.

```java GroupInclude.java run
public class GroupInclude {
    public static void main(String[] args) {
        // a group is a name you can include
        String[] names = {"slow", "smoke"};
        String[] groups = {"slow", "smoke"};
        String include = "smoke";
        for (int i = 0; i < names.length; i++) {
            if (groups[i].equals(include)) {
                System.out.println(names[i]);
            }
        }
    }
}
```

**Expected output**

```output
smoke
```

Slow is first in the array. The include is `smoke`, so slow's line is skipped. The group did not change the order. It filtered membership. The priority program keeps both and orders them by number.

Try it yourself. Both groups are included, smoke is priority 1, and slow is priority 2. What is the print?

:::answer
`smoke` then `slow`. Both are members, so nothing is skipped. The smaller number runs first, even if slow was written earlier in the array. If only smoke is included, the second line never arrives.
:::

## Common mistakes

- Writing `priority=1` on JUnit's `@Test`. That parameter is not there.
- Treating a group as the order and a priority as the name.
- Using a priority to hand data to the next test. Both should pass alone.
- Treating source order as run order when the numbers say otherwise.
- Importing the TestNG annotation in the Java file when the jar is absent.

## Summary

- **Priority.** The smaller number is first. `smoke` is 1 and `slow` is 2.
- **Group.** A name you can include. It is not a clock.
- **Tag.** JUnit 5's name is `@Tag`. Priority is not on its `@Test`.
- **Alone.** The order is for the report. Slow does not read smoke's field.
- **Model.** There is no jar. Index 1 then index 2 is that number.

The next chapter is Mockito. A fake notifier there counts calls, one `send` makes the count 1, and a missed send says `miss`.

## Practice

1. The array stores slow at priority 2 first, then smoke at priority 1. What is the first word of the print?

:::answer
`smoke`. The smaller number runs first. Slow being written first is not the run order. The second line is `slow`. Both pass alone. The number is only the order of the lines.
:::

2. The include is only `slow`. Smoke is priority 1. What prints?

:::answer
`slow`. The group first says who is in. Smoke is not in this run, even though its number is smaller. Priority is the order of the tests that remain. On an empty set the number prints nothing.
:::

## Interview Q&A

:::qa
What does a TestNG priority do?
---
A priority is an order number. In this model the smaller number runs first, and real TestNG also schedules a lower priority first. Smoke is 1 and slow is 2, so the print is `smoke` then `slow` even if slow was written first. The annotation is `@Test(priority = 1)`. It is not a way to hand data to the next test.
:::

:::qa
What is the difference between a group and a priority?
---
A group is a name, such as smoke or slow. A run can include that name. A priority is a number that orders the tests that remain. A group is not a clock. A priority is not a set. Both can sit together: smoke group at priority 1, slow group at priority 2. If only smoke is included, slow never arrives.
:::

:::qa
How is a JUnit 5 tag different from a TestNG group, and where is the order?
---
`@Tag("smoke")` is also a name you can include, like a group. JUnit does not put `priority=1` on `@Test`. Order comes from a separate annotation, `@TestMethodOrder` and `@Order`. The default is not the number you had in mind. The fact should still pass alone. Changing the tool does not change that rule.
:::

:::qa
Why does source order lose when slow is written first?
---
Because the run looks at the number, not at the order of the writes. Slow is stored at index 2 and smoke at index 1. The print starts at 1. If you treat source order as the truth, the sample becomes `slow` then `smoke`, and that is not this model's rule. The number is the order.
:::
