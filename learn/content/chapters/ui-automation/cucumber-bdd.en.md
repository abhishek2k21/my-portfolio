---
title: "Cucumber and BDD"
slug: cucumber-bdd
section: ui-automation
description: "Each feature line matches a Java method. @Given, @When, and @Then call a Cart, and assertEquals checks size S."
tags: ["cucumber", "gherkin", "scenario"]
code: none
template: concept
---

## Why it matters

A Java method does not read clearly for a non-programmer, so the scenario is written as three lines. If the line's text differs from the method by even one word, the step stays undefined, and `assertEquals` never runs. An interviewer asks how `@Given` joins a line to a method. Where you'll see this in a real job, an empty cart and size S are a story a product person can also read, and a failure shows both the expected S and the actual size. Without the glue, the three lines are only text.

## Definition

Cucumber is the tool that joins one Gherkin line to a Java method. The language of the line is called Gherkin, and the join is called glue. `@Given`, `@When`, and `@Then` come from `io.cucumber.java.en`. The annotation's string equals the feature line.

The small example is a cart. Given clears the cart. When adds size `S`. Then checks `assertEquals("S", cart.size())`. The three methods run on one step object, so Then can see the add from When.

## How it works

### Three lines are three jobs

Given is the starting state. In this scenario the cart should be empty, so the line is `Given the cart is empty`. When is the action. The shopper adds size S, so the line is `When the shopper adds size S`. Then is the result. The cart should hold size S, so the line is `Then the cart holds size S`. A non-programmer reads the three lines. A programmer reads the method. The two should not be tangled in one paragraph. The feature file is `.feature`. The step class is `.java`.

The order matters because Then needs the size When stored. Without Given, When can see an old size. Without When, Then will treat an empty cart as S and fail. The three words are three questions: what the start was, what the action was, and what the result should be.

### The annotation text equals the line

`@Given("the cart is empty")` runs only when the feature line is exactly that. One extra word, or `blank` in place of `empty`, makes the step undefined. Cucumber does not call the method. The report says undefined, not an assertion failure. The difference exists so you do not call a glue mistake a product mistake. `assertEquals` runs only when the Then line matches and the call reaches the method.

`io.cucumber.java.en` is the package that holds these three annotations. Version `7.20.1` is `cucumber-java` in the pom. Import `Given` from another package and the feature will not see it. The method is public, because Cucumber calls it through reflection. A private method does not join the glue.

### One step object is the scenario's memory

Cucumber builds one `CartSteps` object for the scenario and calls the three methods on that same object, in order. The `cart` field lives on that object. Given calls `clear`, When calls `add("S")`, and Then reads `size()`. Build a new `Cart` inside Then and the add disappears, so the size comes back empty. `assertEquals` then fails, even if When was right. The field is the scenario's memory for that reason. A static cart would hand one size to two scenarios. Do not use one. Each scenario gets its own object.

`Cart` is a small class. `clear` sets the size to an empty string. `add` replaces the size with the next value. `size` returns that string. The story is the cart's size. A UI can call a page from inside this same step later. Here the size comes straight from the cart, so the glue stays visible.

### assertEquals asks for size S

`assertEquals("S", cart.size())` keeps expected first. If the cart stored `S`, the method stays quiet and the step passes. If the cart stored `M`, JUnit throws `AssertionFailedError`, expected S and actual M. That failure happens only when the method ran. An undefined step is different from this failure, because the method never ran. In an interview, say the two apart.

Many sizes are written through one method later. In this scenario the line and the annotation both stay on size S, so the match is visible. A line about M stays undefined until an annotation exists for it.

| | Feature line | Step method |
| --- | --- | --- |
| What it is | The text a non-programmer reads | The Java that calls the Cart |
| Syntax | `Then the cart holds size S` | `@Then("the cart holds size S")` |
| When you use it | When the story changes | When the size rule changes |
| Speed or memory | A short file, no jar of its own | One object, three methods, one field |
| Common pitfall | Changing one word and leaving the line | Building a new Cart inside Then |

Pick the feature file for the line, and the step method for the work, because the reader and the runner are different. The annotation string joins them.

## Example

`cucumber-java` 7.20.1 brings the annotations.

```xml
<dependency>
  <groupId>io.cucumber</groupId>
  <artifactId>cucumber-java</artifactId>
  <version>7.20.1</version>
  <scope>test</scope>
</dependency>
```

The feature file is this.

```gherkin
Feature: Cart size

  Scenario: Shopper adds one shirt
    Given the cart is empty
    When the shopper adds size S
    Then the cart holds size S
```

The steps join those lines to methods. `assertEquals` checks size S.

```java
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;
import static org.junit.jupiter.api.Assertions.assertEquals;

public class CartSteps {
    private final Cart cart = new Cart();

    @Given("the cart is empty")
    public void theCartIsEmpty() {
        cart.clear();
    }

    @When("the shopper adds size S")
    public void theShopperAddsSizeS() {
        cart.add("S");
    }

    @Then("the cart holds size S")
    public void theCartHoldsSizeS() {
        assertEquals("S", cart.size());
    }
}

class Cart {
    private String size = "";

    void clear() {
        size = "";
    }

    void add(String next) {
        size = next;
    }

    String size() {
        return size;
    }
}
```

What does the report show when the three steps pass? Guess first. The text below is a sample.

```output
Scenario: Shopper adds one shirt
Given the cart is empty
When the shopper adds size S
Then the cart holds size S
1 Scenarios (1 passed)
3 Steps (3 passed)
```

Cucumber built one `CartSteps`. Given called `clear`, When called `add("S")`, and Then ran `assertEquals("S", cart.size())` and stayed quiet. The three steps passed, so the scenario passed. If the line were `Then the cart holds size M`, this Then method would not be called, because the annotation text does not match. If the cart held `M` and the line stayed S, `assertEquals` would fail, expected S and actual M.

Try it yourself. Inside Then, build `new Cart()` and read `size()`. What does the assert do?

:::answer
A new `Cart` keeps an empty size. The `S` from the When object is not on this new cart. `assertEquals("S", cart.size())` fails, because the actual value is an empty string. Keep the same `cart` field that was built on the class, so Given, When, and Then share one memory.
:::

## Common mistakes

- Changing one word in the feature line and leaving the old `@Then`, so the step stays undefined.
- Building a new `Cart` inside Then, so the `S` from When disappears.
- Importing `Given` from a package other than `io.cucumber.java.en`.
- Keeping the step method private, so Cucumber cannot call it.
- Calling an undefined step an `assertEquals` failure. The method never ran.

## Summary

- **Gherkin.** The three lines say the state, the action, and the result, not a Java method.
- **Glue.** The annotation string equals the line, or the step stays undefined.
- **Cart.** `@When` calls `cart.add("S")` and `@Then` calls `assertEquals("S", cart.size())`.
- **One object.** One `CartSteps` for the scenario gives the three methods one field.
- **Fail.** On the wrong size, the assert writes expected S and the actual size.

The next chapter is Flaky Tests, where a fixed sleep moves the result.

## Practice

1. Which method matches `Then the cart holds size S`, and what does the method check?

:::answer
The line matches `theCartHoldsSizeS` through `@Then("the cart holds size S")`. The method runs `assertEquals("S", cart.size())`. If the cart holds `S`, the step passes. If the text differs by one word, the method is not called and the step stays undefined.
:::

2. Why should Given and Then not use different `Cart` objects?

:::answer
Cucumber builds one `CartSteps` for the scenario. `cart` is a field on that object. Given calls `clear` and When calls `add("S")`. Then reads that same field. A new `Cart` inside Then sees an empty size and `assertEquals` fails, even though When stored `S` correctly.
:::

## Interview Q&A

:::qa
How does Cucumber join a line to a method?
---
The feature line and the annotation string must be equal. `@Given("the cart is empty")` runs `theCartIsEmpty` on that line. `@When` calls `cart.add("S")` and `@Then("the cart holds size S")` calls `assertEquals("S", cart.size())`. The annotations come from `io.cucumber.java.en`. A difference of one word leaves the step undefined.
:::

:::qa
Why are Given, When, and Then separate?
---
Given is the starting state, here an empty cart. When is the action, here adding size S. Then is the result, here holding size S. The three methods are separate so a failure can say whether the state was wrong, the action was wrong, or the assert was wrong. A non-programmer reads the three lines. A programmer reads the `Cart`.
:::

:::qa
Why does the step object's field matter?
---
Cucumber builds one `CartSteps` for one scenario and calls the three methods on it. The `cart` field stays alive from Given through Then, so `add("S")` is visible to the assert. A new `Cart` inside Then wipes that add. A static cart would hand one size to two scenarios, so the field stays on the instance.
:::

:::qa
How is an undefined step different from an assert failure?
---
An undefined step happens when the feature line matches no annotation. The method never runs, so there is no `assertEquals` message. An assert failure happens when the line matches and `cart.size()` is not `S`. The message writes expected S and the actual size. The first mistake is the glue. The second mistake is the cart's data.
:::
