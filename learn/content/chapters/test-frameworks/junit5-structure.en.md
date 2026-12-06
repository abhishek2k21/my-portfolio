---
title: "JUnit 5 Structure"
slug: junit5-structure
section: test-frameworks
description: "The @Test model is two methods that main calls. They print pass adds to 4 and pass adds zero. There is no jar."
tags: [junit, test, structure]
---

## Introduction

In JUnit 5 a test is a method that @Test marks. There is no annotation here because there is no jar. JunitShape keeps two methods, testAdd and testZero, and main calls them to print pass adds to 4 and pass adds zero. JunitOrder prints those same names as method 1 and method 2 in a fixed order. Both are concept models. There is no internal test runner from Google. This is a classroom calculator. 2 plus 2 and 2 plus 0. No framework starts. The if is the assert.

A fresher treats the whole class as one test. The class is a folder. The method is one test. The name should state behaviour, not test1. Reading adds to 4 tells you what broke. A codebase like Google can hold a thousand methods. You learn from two. Lifecycle methods come later. For now, two tests, one class, and one main that runs them in order. A real runner does not promise order. In this model the order is fixed so the output matches. Know the difference.

## 1. The method

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: The method
subtitle: Like Google showing one behaviour one method
nodes: Add | Zero | Name | Call
captions: 4 | 0 | words | main
pill: ok | focus
step: 1. Add | 2 plus 2 is pass adds to 4. | focus: 0
step: 2. Zero | 2 plus 0 is pass adds zero. | focus: 1
step: 3. Name | The name states the result. | focus: 2
step: 4. Call | main calls both. | focus: 3
:::

### 1.1 Two checks

:::steps
title: Two checks
subtitle: Like Google and Two checks
nodes: Add | Zero | Name | Call
captions: 4 | 0 | words | main
pill: ok | focus
step: 1. Add | 2 plus 2 is pass adds to 4. | focus: 0
step: 2. Zero | 2 plus 0 is pass adds zero. | focus: 1
step: 3. Name | The name states the result. | focus: 2
step: 4. Call | main calls both. | focus: 3
:::

testAdd expects actual 4. testZero expects actual 2. They are separate methods because the questions differ. Put both ifs in one method and a fail will not say which one broke. A library like Google keeps tests small. You keep them small in the classroom too. main only calls. The logic lives in the methods. That is the runner's job: find and run. Here you are the finder, with a direct call. An annotation will find them later. For now you write the call.

A test prefix is not required when an annotation exists. The prefix is here so you can see which method is a test. adds to 4 is the result. testAdd is the code name. Both are useful. A Google style might use long descriptive names. You claim nothing. You keep a classroom name that shows up in the output. If the name is test1, the output is also test1 and the reader gets stuck. The output is your report until a runner exists.

There is no JUnit @Test here. Main calls two methods and they print pass. There is no jar.

```java JunitShape.java run
public class JunitShape {
    static String testAdd() {
        int actual = 2 + 2;
        if (actual == 4) {
            return "pass adds to 4";
        }
        return "fail adds to 4";
    }

    static String testZero() {
        int actual = 2 + 0;
        if (actual == 2) {
            return "pass adds zero";
        }
        return "fail adds zero";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(testAdd());
        System.out.println(testZero());
    }
}
```

**Expected output**

```output
pass adds to 4
pass adds zero
```

### 1.2 The order

:::steps
title: The order
subtitle: Like Google and The order
nodes: First | Second | Fixed | Real
captions: add | zero | array | runner
pill: ok | focus
step: 1. First | method 1 is adds to 4. | focus: 0
step: 2. Second | method 2 is adds zero. | focus: 1
step: 3. Fixed | The array order is locked. | focus: 2
step: 4. Real | A real runner does not promise order. | focus: 3
:::

JunitOrder numbers the array from 1. First adds to 4, then adds zero. That is the model's order, not a JUnit promise. Real JUnit 5 can run methods in any order unless you ask for order. Ask for order only when the second test uses the first test's data, and that is a smell. A suite like Google keeps tests independent. You should too. The model order is fixed because the output must match. Independence means the result does not depend on order. Both ideas sit together.

If you reverse the array, the output breaks. The sample stays locked. You can change order in a new class and write a new expected result. There is no Google test-order document here. You have a classroom array. The comment says concept-model because @Test is missing. Without the comment someone will think this is a real runner. The comment tells the truth. The output is still useful: two names, fixed lines.

The order of two test methods is fixed. An array stands in for the annotation.

```java JunitOrder.java run
public class JunitOrder {
    public static void main(String[] args) {
        // concept-model
        String[] tests = {"adds to 4", "adds zero"};
        for (int i = 0; i < tests.length; i++) {
            System.out.println("method " + (i + 1) + " " + tests[i]);
        }
    }
}
```

**Expected output**

```output
method 1 adds to 4
method 2 adds zero
```

## 2. What the class does

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: What the class does
subtitle: Like Google showing one group
nodes: Class | Methods | Helper | Main
captions: name | two | none | calls
pill: ok | focus
step: 1. Class | The class is the group of calculator tests. | focus: 0
step: 2. Methods | Two methods are two questions. | focus: 1
step: 3. Helper | A helper waits until both use it. | focus: 2
step: 4. Main | main is the model of the runner. | focus: 3
:::

### 2.1 One subject

:::steps
title: One subject
subtitle: Like Google and One subject
nodes: Class | Methods | Helper | Main
captions: name | two | none | calls
pill: ok | focus
step: 1. Class | The class is the group of calculator tests. | focus: 0
step: 2. Methods | Two methods are two questions. | focus: 1
step: 3. Helper | A helper waits until both use it. | focus: 2
step: 4. Main | main is the model of the runner. | focus: 3
:::

The class name should state the subject. JunitShape is fine for this page. PriceMathTest would be better if this were production. A repo like Google finds tests by package and class together. In the classroom you keep one class. Do not put two subjects in one class, login and math. Split. It is like a page object: one thing, one home. Make a helper only when both tests use it. There is no helper yet. Both methods are direct. Direct is fine.

The methods are static in this model so main can call them without an object. Real JUnit runs instance methods, a new object per test, so fields are not shared. There are no fields here, so static is fine. Tests at Google would be instance methods. Note the difference. When you add a field, do not keep it static, or the second test will see the first test's value. That is shared data, a cousin of flaky. There is no field yet. It is safe.

### 2.2 What you do not import

:::steps
title: What you do not import
subtitle: Like Google and What you do not import
nodes: Jar | Anno | If | Comment
captions: missing | none | works | model
pill: ok | focus
step: 1. Jar | The junit-jupiter jar is absent. | focus: 0
step: 2. Anno | @Test will break the compile. | focus: 1
step: 3. If | The if does pass and fail. | focus: 2
step: 4. Comment | concept-model is written. | focus: 3
:::

Do not import org.junit.jupiter.api.Test. The class will not be found. A Google monorepo would have the jar. This machine does not. You write an if. The comment says an annotation would be here. The reader knows this is not a tutorial copy that cannot run. It can run, with javac. The output matches. That is the course rule. When you build a Maven project, take the dependency from the docs. Do not invent a version.

Display name and tags come later. For now the method name is the display. A report like Google would be long. You work from two lines. Tags such as smoke and nightly arrive as a model in the TestNG chapter. JUnit 5 has tags too. Grab the structure once. Then tags. Then a separate chapter for assertions, because assertEquals is a different question. Structure first: method, class, call.

## 3. Independent

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Independent
subtitle: Like Google showing do not live on order
nodes: Alone | Suite | Share | Fix
captions: pass | same | no | own
pill: ok | focus
step: 1. Alone | Each test should run alone. | focus: 0
step: 2. Suite | The suite should show the same result. | focus: 1
step: 3. Share | A shared field is a smell. | focus: 2
step: 4. Fix | Own data inside the method. | focus: 3
:::

### 3.1 Why

:::steps
title: Why
subtitle: Like Google and Why
nodes: Alone | Suite | Share | Fix
captions: pass | same | no | own
pill: ok | focus
step: 1. Alone | Each test should run alone. | focus: 0
step: 2. Suite | The suite should show the same result. | focus: 1
step: 3. Share | A shared field is a smell. | focus: 2
step: 4. Fix | Own data inside the method. | focus: 3
:::

testAdd does not need testZero. Each builds its own actual value. A parallel suite like Google is safe only when that is true. You are not running parallel yet. You are building the habit. If testZero depended on a static total from testAdd, a new order would fail it. The model has nothing like that. You can see the numbers live inside each method, not outside. That is independence. Show that in an interview.

A setup method comes later, before each test. Shared setup is fine when it builds fresh data and does not read leftover data. Like BeforeEach at Google. It is not here. Note it: fresh, not leftover. The two methods are small enough that they do not need setup. Write setup when there is duplication. Do not write it in advance. An empty setup is like an empty framework folder.

### 3.2 One method fails

:::steps
title: One method fails
subtitle: Like Google and One method fails
nodes: Red | Green | Name | Next
captions: one | other | read | fix
pill: ok | focus
step: 1. Red | If one method fails, the other can still run. | focus: 0
step: 2. Green | The other can stay pass. | focus: 1
step: 3. Name | The name says which one. | focus: 2
step: 4. Next | The fix is in that method. | focus: 3
:::

If testAdd fails and testZero passes, you look only at the add rule. The whole class is not red. A report like Google shows the method name. Your println does too. That is why there are two calls, not one combined call. In the assignment you can give testAdd a wrong expected result and show a fail, in a new class. Leave the old file passing. Two pass lines are this page's lock. A fail sample lives in the assertions chapter, 90 versus 100.

Two asserts inside one method are fine when they are two parts of one behaviour. 2 plus 2 and a name check are different questions. Do not merge them. A Google style often says one assert per test. Take that as a smell, not a law. If there are two asserts, ask whether they are one question. If not, split. Here each method is one assert. It is clear.

## 4. Assert next

:::company
name: Google
url: https://www.google.com
hi: Google ki public site https://www.google.com/ query leti hai aur results ki list dikhati hai. Is chapter ke numbers lesson values hain, Google ka private data nahi.
en: Google's public site at https://www.google.com/ takes a query and shows a list of results. The numbers in this chapter are lesson values, not private data from Google.
:::

:::steps
title: Assert next
subtitle: Like Google showing expected and actual
nodes: Eq | Throw | Name | Model
captions: 100 | qty | total | if
pill: ok | focus
step: 1. Eq | 100 passes, 90 fails. | focus: 0
step: 2. Throw | bad will throw. | focus: 1
step: 3. Name | total is the name. | focus: 2
step: 4. Model | Still no jar. | focus: 3
:::

### 4.1 What comes next

:::steps
title: What comes next
subtitle: Like Google and What comes next
nodes: Eq | Throw | Name | Model
captions: 100 | qty | total | if
pill: ok | focus
step: 1. Eq | 100 passes, 90 fails. | focus: 0
step: 2. Throw | bad will throw. | focus: 1
step: 3. Name | total is the name. | focus: 2
step: 4. Model | Still no jar. | focus: 3
:::

The next chapter models assertEquals and assertThrows. Expected total 100 passes. 90 fails with the numbers. A bad qty throws and the catch says pass. Tests at Google would use these two assertions a lot. You do not see their code. You see an if and a catch. Structure is this chapter. The message is the next one. Together they make a test. Without structure the message is a script. Without a message the structure is an empty method.

Assignment: in a new class, run 3 plus 1 like pass adds to 4, and produce a fail line from a wrong expected result. concept-model. Do not edit JunitShape.java. Do not copy a Google test class. Two lines. The name is the behaviour. No import. When that runs, you can say the difference between a method and a class. That is this chapter's exam.

### 4.2 What you say

:::steps
title: What you say
subtitle: Like Google and What you say
nodes: Method | Class | Order | Jar
captions: one | group | fixed | none
pill: ok | focus
step: 1. Method | One test is one method. | focus: 0
step: 2. Class | The class is the group. | focus: 1
step: 3. Order | The model is fixed. The runner is not. | focus: 2
step: 4. Jar | No jar. An if. | focus: 3
:::

One minute: a JUnit test is a method. The class groups them. You ran two methods from main because the jar is not here. The names are adds to 4 and adds zero. A real runner may reorder them, so you keep tests independent. Google is the story. Then show the two pass lines. That is enough. Do not write the @Test import on the whiteboard. It will not run.

The data-driven chapter will show three cases in one loop. The structure stays: one method, many rows. Right now two methods, one row each. Know both shapes. Google would use parameterized tests. First grab the direct method. Then the loop. A loop without a name is only numbers. With a name, those are cases.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A test is a method. The class is the group. | A method, and a group.
line: The names are adds to 4 and adds zero. | adds to 4 and adds zero.
line: A real runner may reorder methods. | A runner may reorder.
line: I keep each test independent. | Each test stays independent.
line: I did not import JUnit. | No JUnit import.
line: The if is the assert for now. | The if is the assert.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The method.** testAdd expects actual 4. testZero expects actual 2. They are separate methods because the questions differ. Put both ifs in one method and a fail will not say which one broke. A library like Google keeps tests small. You keep them small in the classroom too. main only calls. The logic lives in the methods. That is the runner's job: find and run. Here you are the finder, with a direct call. An annotation will find them later. For now you write the call.
- **2. What the class does.** The class name should state the subject. JunitShape is fine for this page. PriceMathTest would be better if this were production. A repo like Google finds tests by package and class together. In the classroom you keep one class. Do not put two subjects in one class, login and math. Split. It is like a page object: one thing, one home. Make a helper only when both tests use it. There is no helper yet. Both methods are direct. Direct is fine.
- **3. Independent.** testAdd does not need testZero. Each builds its own actual value. A parallel suite like Google is safe only when that is true. You are not running parallel yet. You are building the habit. If testZero depended on a static total from testAdd, a new order would fail it. The model has nothing like that. You can see the numbers live inside each method, not outside. That is independence. Show that in an interview.
- **4. Assert next.** The next chapter models assertEquals and assertThrows. Expected total 100 passes. 90 fails with the numbers. A bad qty throws and the catch says pass. Tests at Google would use these two assertions a lot. You do not see their code. You see an if and a catch. Structure is this chapter. The message is the next one. Together they make a test. Without structure the message is a script. Without a message the structure is an empty method.

## Practice Questions

1. What does JunitShape print?

:::answer
**Answer:** pass adds to 4 and pass adds zero.

1. There are two methods.
2. main models the runner.
3. There is no @Test import.
4. There is no claim of a Google runner.

**Edges:** There is a concept-model comment.
:::

2. What is the difference between the class and the method?

:::answer
**Answer:** The class is the group. The method is one test.

1. Two subjects do not share one class.
2. The name is the behaviour.
3. A helper waits for duplication.
4. Static is in the model because there is no field.

**Edges:** When you add a field, do not keep it static.
:::

3. Why does real JUnit not promise order?

:::answer
**Answer:** Methods should be independent. Asking for order is a smell of shared data.

1. The model order is fixed for the output.
2. Reversing the array breaks the output.
3. A new class gets a new expected result.
4. Independence means the result does not depend on order.

**Edges:** Both ideas sit together.
:::

4. Why no import?

:::answer
**Answer:** The class is not on the path. The compile will break. An if is enough.

1. Do not invent a version.
2. The comment tells the truth.
3. Maven waits until you have a project.
4. The output matches.

**Edges:** Do not write a tutorial that cannot run.
:::

5. What happens to the class when one method fails?

:::answer
**Answer:** Only that method is red. The other can stay pass. The name says which one.

1. That is why there are two calls.
2. The fail sample is in the next chapter.
3. Leave the old file passing.
4. One assert, one question.

**Edges:** If there are two asserts, ask about a split.
:::

6. Why is there no setup yet?

:::answer
**Answer:** There is no duplication. An empty setup is like an empty folder. Fresh data comes later.

1. Something like BeforeEach should be fresh.
2. Leftover is shared data.
3. The numbers are inside the methods for now.
4. Do not write it in advance.

**Edges:** There is no claim of a Google style. There is an idea.
:::

## Assignment

New class: a pass line from 3 plus 1 and a fail line from a wrong expected result. concept-model, no import. Do not edit JunitShape.java. Do not copy a Google test. The name is the behaviour. Two lines.

## Q&A

:::qa
What is a JUnit test?
---
A method that a runner executes. Here main executes it because there is no jar. The class is the group, not the test.

The name should look like adds to 4. test1 is weak. There is a concept-model comment. There is no claim of a Google runner.
:::

:::qa
Why does a real runner not give you order?
---
Tests should be independent. Asking for order is a smell of shared state. The model's array is fixed for the output.

The result should not depend on order. That is independence.
:::

:::qa
Why no @Test import?
---
The class is missing. The compile will break. The if shows the same job. You do not invent a version.

When you have a Maven project, take it from the docs. Here the comment tells the truth.
:::

:::qa
When are two asserts in one method fine?
---
When they are two parts of one behaviour. If they are different questions, split. It is a smell, not a law.

Here each method is one assert. A fail stops on one name.
:::

:::qa
What is the difference between a static method and an instance method here?
---
The model is static because there is no field. Real JUnit builds a new object per test so fields are not shared.

When you add a field, do not keep it static. That is shared data.
:::

:::qa
Why do you not write a setup method yet?
---
There is no duplication. An empty setup is useless. Write it when both tests need the same fresh data.

Reading leftover is a bad setup. Fresh is what you want.
:::

