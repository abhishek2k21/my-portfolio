---
title: "Cucumber"
slug: cucumber-bdd
section: ui-automation
description: "A scenario is three lines: Given a state, When an action, Then a result. Each line calls a method. The jar is not here."
tags: ["cucumber", "gherkin", "scenario"]
code: java
template: concept
---

## Why it matters

A Java method does not read clearly to a non-programmer, so a scenario is written as three short lines. Given states the state, When states the action, and Then states the result. An interviewer asks how each line meets a method and what Cucumber connects. Where you'll see this in a real job, an empty cart and size S are a story a product person can read too. No browser starts in this chapter, and the Cucumber jar is not here.

## Definition

A scenario is three lines a non-programmer can read: Given a state, When an action, Then a result. English calls those lines a scenario, and the file's language Gherkin. Each line calls a method. Cucumber is the tool that maps the line to the method.

A small example is the cart. The program prints `given:cart-empty`, `when:add-S`, `then:line-S`, and `pass`. When Then expects size M and the line is S, the print is `fail`. The jar is not in this build.

## How it works

### Three lines, three methods

Given is the starting state. In this lesson the cart is empty, so the first line is `given:cart-empty`. When is the action. The shopper adds size S, so the line is `when:add-S`. Then is the result. The line shows size S, so the line is `then:line-S`. Pass means the line is the size Then asked for. In the first program the asked size is S and the line is S, so the print is `pass`.

Each line has its own method. `givenCart` returns the first string. `whenAdd` returns the second. `thenLine` joins the size and returns the third string. The test calls these methods. It does not write a locator. The non-programmer reads the three lines. The programmer reads the method. The two should not be tangled into one blob. No browser starts in this chapter. There is no command output. The print is fixed.

### Cucumber maps the line to the method

Cucumber is the tool that maps a Gherkin line onto a Java method. Map means the pattern of the line becomes the method that runs. You write the line. The tool finds the method. That jar is not in this build, so there is no import. The program calls the methods directly and prints the same three strings. This is a stand-in. The real scenario is in the Gherkin fence, not compiled as Java. The annotation name is not compiled here.

The fence below is one scenario. It is not command output. It is the shape of the file. This build did not run Cucumber. You will run it on your machine with the jar. Not here.

```text
Feature: Cart size
  Scenario: Add a small shirt
    Given the cart is empty
    When the shopper adds size S
    Then the line shows size S
```

Feature is the name. Scenario is one case. The three lines are in the same order the program prints, in the words a person reads. `cart-empty` is the lesson name of Given. `add-S` is the name of When. `line-S` is the name of Then. The program shortens them so the output fits on one line each. The meaning is the same.

### Then fails on the wrong size

The second program keeps the line as S and the expected size as M. `then:line-S` still prints, because S is what is on the line. `equals` does not match M, so the last line is `fail`. Then is asking for the wrong size, or the action stored the wrong size. Read the actual line first. Here actual is S and expected is M. They are different. Pass happens when both are S, as in the first program.

Do not turn the fail into a skip. The scenario ran. The result was wrong. That is a fail row. Given and When still show, so you can see the state was empty and the add was S. Fail alone would hide which line broke. That is why the second program also prints the three names, then fail.

### A non-programmer does not read a locator

A scenario is written so a product person, a tester, and a programmer read the same three lines. The locator `css #size` does not appear in those lines. It stays inside the method, in the page class. Here the methods only return names, because no browser starts. The idea is that the person reading the line does not see the string. The html inside the method is later work. Do not bring it into the scenario.

The order of the three lines is fixed. Then before When leaves you unsure which action the result belongs to. Without Given the starting state is missing. The print is always given, when, then. Cucumber reads that same order. Learn the order even without the jar. The tool will map the line to the method later.

| | Scenario line | Java method only |
| --- | --- | --- |
| What it is | Given, When, Then a non-programmer can read | The method name and the locator |
| Syntax | Three lines, then pass or fail | A call such as `signIn` |
| When to use | When the story is read together | When only a programmer reads the test |
| Speed or memory | The line is short, the work is in the method | The same work, with the story gone |
| Common pitfall | Writing the line and forgetting the method | Showing a locator to a non-programmer |

Pick the scenario line when the story is read together. Each line calls a method. A line with no method does nothing.

## Example

The first program matches size S to S. Guess the last line before you read it.

```java SizePass.java run
public class SizePass {
    static String givenCart() {
        return "given:cart-empty";
    }

    static String whenAdd() {
        return "when:add-S";
    }

    static String thenLine(String size) {
        return "then:line-" + size;
    }

    public static void main(String[] args) {
        // Given empty, When add S, Then the line is S
        String line = "S";
        System.out.println(givenCart());
        System.out.println(whenAdd());
        System.out.println(thenLine(line));
        if (line.equals("S")) {
            System.out.println("pass");
        } else {
            System.out.println("fail");
        }
    }
}
```

**Expected output**

```output
given:cart-empty
when:add-S
then:line-S
pass
```

The three methods return the three lines. The line `S` matches expected `S`, so the print is `pass`. No browser started. Cucumber did not run here. This is not command output.

The second program asks for M in Then while the line is S. Guess the last line before you read it.

```java SizeFail.java run
public class SizeFail {
    static String givenCart() {
        return "given:cart-empty";
    }

    static String whenAdd() {
        return "when:add-S";
    }

    static String thenLine(String size) {
        return "then:line-" + size;
    }

    public static void main(String[] args) {
        // Then expects M, but the line is S
        String line = "S";
        String expected = "M";
        System.out.println(givenCart());
        System.out.println(whenAdd());
        System.out.println(thenLine(line));
        if (line.equals(expected)) {
            System.out.println("pass");
        } else {
            System.out.println("fail");
        }
    }
}
```

**Expected output**

```output
given:cart-empty
when:add-S
then:line-S
fail
```

The Then line is still `then:line-S`, because S is on the cart. Expected is `M`, so the line is `fail`. Given and When did not disappear. No browser starts. The jar was not imported in this file.

Try it yourself. The line is `M` and expected is `M` too. What are the last two lines?

:::answer
`then:line-M` and `pass`. Then now matches the line. The first two lines stay `given:cart-empty` and `when:add-S` as long as the add method still says S. The second program fails because the line is S and expected is M.
:::

## Common mistakes

- Writing the scenario line and putting no method behind it. The line does not run itself.
- Showing a `css` locator in Given or Then.
- Skipping the whole scenario when Then is wrong. That is a fail.
- Importing the Cucumber jar in this build. It is not here.
- Reversing the order of Given, When, and Then.

## Summary

- **Three lines.** Given is the state, When is the action, Then is the result. A non-programmer can read them.
- **Method.** Each line calls a method. A line with no method does no work.
- **Pass.** `given:cart-empty`, `when:add-S`, `then:line-S`, then `pass` when the size is S.
- **Fail.** When Then expects M and the line is S, `fail` comes after the same three lines.
- **No jar.** Cucumber does not run here. The Gherkin fence is the shape. No browser starts.

The next chapter is Flaky Tests. There one check passes and fails with no product change.

## Practice

1. The cart is empty, size S is added, and the line is S. What are the four prints?

:::answer
`given:cart-empty`, `when:add-S`, `then:line-S`, and `pass`. The three methods return the three lines. Pass is there because the line matches expected S. The locator is not in these lines. No browser starts.
:::

2. The line is S and Then expects M. What is the result, and why do the first three lines stay?

:::answer
The last line is `fail`. `then:line-S` stays because the actual size is S. Given and When say the state was empty and the add was S. Remove them and you cannot see which line broke. The fail is not a skip.
:::

## Interview Q&A

:::qa
What is a scenario?
---
A scenario is three lines a non-programmer can read. Given is the starting state, When is the action, and Then is the result. Each line calls a method. A locator does not appear in those lines. It stays inside the method. In this lesson an empty cart, add S, and line S are those three lines.
:::

:::qa
What does Cucumber do?
---
Cucumber is the tool that maps a Gherkin line to a Java method. You write the line. The tool finds the matching method. The jar is not in this build, so the program calls the methods directly and prints given, when, and then. You run the real map on your machine. This chapter does not.
:::

:::qa
Why does Then M with line S fail?
---
Then asks for the size the check wants. The line is the size on the cart. S and M are different, so equals returns a fail. The Then line still prints then:line-S, so the actual size shows. Given and When stay so the state and the action do not disappear. This is not a skip.
:::

:::qa
Why does this chapter run neither a browser nor Cucumber?
---
The Cucumber jar is not on the classpath, so an import would not compile here. The Gherkin fence is the shape of the scenario, not command output. The program calls three methods in plain Java. No browser starts. You bring the jar onto your machine. This build does not.
:::
