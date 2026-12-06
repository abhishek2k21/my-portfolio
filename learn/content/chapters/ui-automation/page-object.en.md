---
title: "Page Object"
slug: page-object
section: ui-automation
description: "A page class keeps the locators and the method names the user action. The test does not repeat the steps."
tags: [page-object, pom]
---

## Introduction

A page object is a class that keeps one screen's locators and that screen's actions. The test does not say find css #user. The test says log in with demo. The locator, the wait, and the click hide inside the method. The lesson screen is a ride request. This is not a private app from Uber. It is a classroom page with a user field, a password field, and a login button. PageAction prints the user locator, login submitted for demo, and stay for an empty user. PageSplit separates two pages: LoginPage submits and HomePage says the title is visible. Both are concept models. No browser opens.

A fresher writes the whole html inside the test method. When the button changes, ten tests change. A page object changes in one place. It is the constant from the locator chapter, grown into a class. The wait stays inside the method, not inside the test. If login fails, the test learns that the method returned stay. It does not learn which div it was. An app like Uber holds many screens. You claim no real screens. You keep two classroom pages so the split is visible. Do not put the whole app in one class.

## 1. What the class does

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: What the class does
subtitle: Like Uber showing a login method
nodes: Field | Method | Full | Empty
captions: css | submit | go | stay
pill: ok | focus
step: 1. Field | USER is a locator field. | focus: 0
step: 2. Method | submit is the name of the action. | focus: 1
step: 3. Full | demo and lesson print login submitted. | focus: 2
step: 4. Empty | An empty user prints stay. | focus: 3
:::

### 1.1 Fields and an action

:::steps
title: Fields and an action
subtitle: Like Uber and Fields and an action
nodes: Field | Method | Full | Empty
captions: css | submit | go | stay
pill: ok | focus
step: 1. Field | USER is a locator field. | focus: 0
step: 2. Method | submit is the name of the action. | focus: 1
step: 3. Full | demo and lesson print login submitted. | focus: 2
step: 4. Empty | An empty user prints stay. | focus: 3
:::

PageAction shows three things. The USER constant is css #user. submit returns login submitted when both user and pass are filled. An empty user returns stay. The output is three lines. A click is not happening here. A decision is happening: the action completed or it did not. The visible check from the wait chapter will move inside the method when you attach a real driver. An if is enough now. A request screen like Uber would not allow an empty pickup. The classroom does not allow an empty user. You do not put a real rider id. demo and lesson are classroom words.

Name the method in the user's language. submit is sound. clickCssUserButton is weak because it speaks html. When you read the test you should see the screen, not the DOM. If the name is html, the page object has failed. The locator field can stay private. The test should not read it directly. In the lesson the field is static so main can print it. Later the field will sit on an object. The idea is the same: the test does not see the string. Tests for an app like Uber grow long when the string sits in every method. One field, many calls.

A page object holds locator strings and one action. An empty user stays. A demo user prints login submitted.

```java PageAction.java run
public class PageAction {
    static final String USER = "css #user";

    static String submit(String user, String pass) {
        if (user.isEmpty() || pass.isEmpty()) {
            return "stay";
        }
        return "login submitted";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(USER);
        System.out.println(submit("demo", "lesson"));
        System.out.println(submit("", "lesson"));
    }
}
```

**Expected output**

```output
css #user
login submitted
stay
```

### 1.2 Two pages

:::steps
title: Two pages
subtitle: Like Uber and Two pages
nodes: Login | Home | Return | Stop
captions: submit | title | word | one
pill: ok | focus
step: 1. Login | LoginPage returns login submitted. | focus: 0
step: 2. Home | HomePage returns title visible. | focus: 1
step: 3. Return | Each page returns its own result. | focus: 2
step: 4. Stop | An unknown page is a separate line. | focus: 3
:::

PageSplit shows that one class is one screen. LoginPage submits. HomePage shows a title. Put both in one UberPage and the class swells, and every change gets risky. Small classes are sound. The output is two lines: LoginPage login submitted and HomePage title visible. Unknown page exists in the method and does not run in this sample. You can run that branch in the assignment. An app like Uber has map, request, and trip as different pages. You do not copy their names. You keep two classroom names so the rule shows: one screen, one class.

The test joins two pages. It calls login, then checks the home title. The joining code lives in the test, not in the page class. A page class should not import the next page and build the flow. Otherwise you get one large god class. The flow can later be the test or a small journey class. Two separate returns are enough now. A trip flow like Uber is long. Two steps are enough in the classroom. The concept model exists because a real page class holds a driver. Here a string stands in for the driver.

Two pages return different actions. The login page submits. The home page says the title is visible.

```java PageSplit.java run
public class PageSplit {
    static String home(String page) {
        if (page.equals("LoginPage")) {
            return "login submitted";
        }
        if (page.equals("HomePage")) {
            return "title visible";
        }
        return "unknown page";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println("LoginPage " + home("LoginPage"));
        System.out.println("HomePage " + home("HomePage"));
    }
}
```

**Expected output**

```output
LoginPage login submitted
HomePage title visible
```

## 2. Keep the test thin

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Keep the test thin
subtitle: Like Uber showing the test only names the action
nodes: Data | Call | Expect | Out
captions: demo | method | word | css
pill: ok | focus
step: 1. Data | The test supplies the data. | focus: 0
step: 2. Call | The test calls the method. | focus: 1
step: 3. Expect | The test checks the expected result. | focus: 2
step: 4. Out | CSS stays out of the test. | focus: 3
:::

### 2.1 What stays in the test

:::steps
title: What stays in the test
subtitle: Like Uber and What stays in the test
nodes: Data | Call | Expect | Out
captions: demo | method | word | css
pill: ok | focus
step: 1. Data | The test supplies the data. | focus: 0
step: 2. Call | The test calls the method. | focus: 1
step: 3. Expect | The test checks the expected result. | focus: 2
step: 4. Out | CSS stays out of the test. | focus: 3
:::

Three lines are enough in the test. Data: demo and lesson. Call: submit. Expect: login submitted. The CSS line is not in the test. It is in the PageAction field. If you also write css inside the expected result, the page object is unfinished. The expected result is the user's outcome, not the locator. login submitted is sound. css #user is not sound as an expected result. On an app like Uber the rider sees an outcome, not html. Your assert should speak that language too. The program does not assert yet. It prints. A later framework chapter will turn the if into pass or fail. Here the print is the check.

Data comes from the test, not from the page. Do not hard-code the demo user inside the page. Every new user would demand a new class. Take method arguments. PageAction does that: submit(user, pass). An empty string is stay. That negative case lives in the page because the rule belongs to the screen: do not continue without a user. A business rule that crosses pages stays in the test or in a journey. Think about the split. A fare rule like Uber is not a page object. It is the calculation that lived in a unit test. A page object is only the screen.

### 2.2 What stays in the page

:::steps
title: What stays in the page
subtitle: Like Uber and What stays in the page
nodes: Locator | Wait | Click | Return
captions: string | state | act | word
pill: ok | focus
step: 1. Locator | The string is a field on the page. | focus: 0
step: 2. Wait | The visible check is inside the method. | focus: 1
step: 3. Click | The click is in that same method. | focus: 2
step: 4. Return | The method returns a word for the result. | focus: 3
:::

The inside order of a page method is locator, wait, action, return. The string from the locator chapter. The visible check from the wait chapter. Then the click. Then a word the test can understand. In the concept model the wait is an if and the click is a return. With a real driver the wait will be WebDriverWait and the click will be element.click. You do not import those now. A real driver for an app like Uber is not here. You learn the order. If the order is wrong, the test starts speaking html again. If the order is right, the test stays small when the screen changes.

Do not hide the return behind an exception when stay is expected. An empty user is a valid negative path. An exception is for when the page itself is missing. The two differ. stay prints so the test can decide pass or fail. The page should not say pass or fail when that decision belongs to the test. Sometimes a page returns a boolean. The lesson uses a word because it is easy to read. An error message like Uber will later become the expected text of an assertion. For now the words login submitted and stay are enough.

## 3. Antipatterns

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: Antipatterns
subtitle: Like Uber showing a god class and an html name
nodes: Many | Split | Flow | Small
captions: screens | pages | test | ok
pill: ok | focus
step: 1. Many | Do not put many screens in one class. | focus: 0
step: 2. Split | Each screen gets its own class. | focus: 1
step: 3. Flow | Keep the flow in the test. | focus: 2
step: 4. Small | A small class contains the change. | focus: 3
:::

### 3.1 One large class

:::steps
title: One large class
subtitle: Like Uber and One large class
nodes: Many | Split | Flow | Small
captions: screens | pages | test | ok
pill: ok | focus
step: 1. Many | Do not put many screens in one class. | focus: 0
step: 2. Split | Each screen gets its own class. | focus: 1
step: 3. Flow | Keep the flow in the test. | focus: 2
step: 4. Small | A small class contains the change. | focus: 3
:::

A god class holds login, map, payment, and profile methods together. Any change touches that file. Review gets hard. PageSplit is the answer. Two small classes. You add a third when there is a third screen. Do not create fifty methods in advance. An app like Uber is large. Your classroom has two pages. When you write the Selenium flow, the test will call these classes. A locator will not appear in the middle of the test. If it does, the page object rule broke. Move it back into a method.

A second antipattern is a jungle of inheritance. Everything sits in BasePage and the child holds nothing. Inheritance is fine when the shared behaviour is real, such as open. Otherwise composition or simple fields are enough. The lesson has no inheritance. Add it when a second screen uses the same open. You claim no base class from Uber. Keep it simple. A fresher should learn fields and methods first. Inheritance is an extra interview question, not the first design.

### 3.2 An html name

:::steps
title: An html name
subtitle: Like Uber and An html name
nodes: Bad | Good | Read | Fix
captions: css | task | aloud | rename
pill: ok | focus
step: 1. Bad | clickDivTwo is a weak button name. | focus: 0
step: 2. Good | requestRide names the task. | focus: 1
step: 3. Read | Read the test out loud. | focus: 2
step: 4. Fix | If you hear html, rename the method. | focus: 3
:::

Read the test out loud. If you hear div, span, or xpath, the name is wrong. You should hear ride, login, or fare. This small review stops many bugs. submit passes that test. clickCssUserButton fails it. On a screen like Uber the button text changes and the task does not. Keep the name on the task. The string can change on its own. The locator chapter's rule now applies to the method name. The two chapters are one design.

If a team will not drop old html names, write a new method with the right name and let the old method call it. Renaming everything in one sprint is risky. A wrapper is fine. Write why in a comment. In the concept model you can start with the right name because no old suite is breaking. You claim no legacy code from Uber. In the classroom you start with the right name. This is the cheap moment. Changing the habit later is expensive.

## 4. The flow ahead

:::company
name: Uber
url: https://www.uber.com
hi: Uber ki public site https://www.uber.com/ pe rider trip request karta hai aur pickup point dikhta hai. Is chapter ke numbers lesson values hain, Uber ka private data nahi.
en: Uber's public site at https://www.uber.com/ lets a rider request a trip and see a pickup point. The numbers in this chapter are lesson values, not private data from Uber.
:::

:::steps
title: The flow ahead
subtitle: Like Uber showing the test will join the pages
nodes: Call | Wait | Click | Model
captions: page | state | act | print
pill: ok | focus
step: 1. Call | The test will call a page method. | focus: 0
step: 2. Wait | The method will wait inside. | focus: 1
step: 3. Click | Then the click result arrives. | focus: 2
step: 4. Model | A browser still will not open. | focus: 3
:::

### 4.1 Selenium comes next

:::steps
title: Selenium comes next
subtitle: Like Uber and Selenium comes next
nodes: Call | Wait | Click | Model
captions: page | state | act | print
pill: ok | focus
step: 1. Call | The test will call a page method. | focus: 0
step: 2. Wait | The method will wait inside. | focus: 1
step: 3. Click | Then the click result arrives. | focus: 2
step: 4. Model | A browser still will not open. | focus: 3
:::

The next chapter is a Selenium flow: open, find, wait, click. The page object wraps that flow in a method. Without the page object those four steps get copied into every test. Read the two chapters together. On a booking flow like Uber those four steps sit on every button. Write them once. The concept model remains because there is no driver. You will see from the print that the order is right. A real jar is a later concern. Design comes first.

Playwright also has a page, with a slightly different name and the same idea. Auto-wait is its extra. You learn the page object before the tool so a tool change does not break the design. You claim no stack from Uber. You learn the boundary of the class. The test keeps data and the expected result. The page keeps the locator and the wait. Say that split in one minute in an interview. Then show the three lines from PageAction. An empty user is stay, the negative case. A demo user is login submitted, the happy path.

### 4.2 A checklist

:::steps
title: A checklist
subtitle: Like Uber and A checklist
nodes: One | Name | Data | Model
captions: screen | task | args | comment
pill: ok | focus
step: 1. One | One class, one screen. | focus: 0
step: 2. Name | The method name is the task. | focus: 1
step: 3. Data | The user is an argument, not a constant. | focus: 2
step: 4. Model | The comment says concept-model. | focus: 3
:::

Four questions: is the class one screen? Is the method name free of html? Is the data an argument? Does the comment say concept-model? Do not make the class the base of a suite without four yes answers. A review like that would matter daily on an app like Uber. In the classroom you ask yourself. Run the unknown branch of PageSplit in the assignment, and do not edit the old file. New class. Fixed output. Browser closed. That is the rhythm of the UI track.

When this is clear, the Selenium flow is only the order of these methods. You will not learn a brand new idea. You will join the old locator and the old wait into one line. The page object is the home of that line. Without a home the line scatters into every test. The Uber name here only says a ride screen holds many actions and splitting them into pages is sound. There is no screenshot of a private screen. The print is your screenshot.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The test names the action. The page keeps the locator. | The test names the action. The page keeps the locator.
line: One class is one screen. | One class, one screen.
line: An empty user stays on the page. | An empty user stays.
line: I do not put CSS in the expected result. | CSS stays out of the expected result.
line: The method name should not be html. | The method name should not be html.
line: No browser opens for this model. | No browser opens for this model.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. What the class does.** PageAction shows three things. The USER constant is css #user. submit returns login submitted when both user and pass are filled. An empty user returns stay. The output is three lines. A click is not happening here. A decision is happening: the action completed or it did not. The visible check from the wait chapter will move inside the method when you attach a real driver. An if is enough now. A request screen like Uber would not allow an empty pickup. The classroom does not allow an empty user. You do not put a real rider id. demo and lesson are classroom words.
- **2. Keep the test thin.** Three lines are enough in the test. Data: demo and lesson. Call: submit. Expect: login submitted. The CSS line is not in the test. It is in the PageAction field. If you also write css inside the expected result, the page object is unfinished. The expected result is the user's outcome, not the locator. login submitted is sound. css #user is not sound as an expected result. On an app like Uber the rider sees an outcome, not html. Your assert should speak that language too. The program does not assert yet. It prints. A later framework chapter will turn the if into pass or fail. Here the print is the check.
- **3. Antipatterns.** A god class holds login, map, payment, and profile methods together. Any change touches that file. Review gets hard. PageSplit is the answer. Two small classes. You add a third when there is a third screen. Do not create fifty methods in advance. An app like Uber is large. Your classroom has two pages. When you write the Selenium flow, the test will call these classes. A locator will not appear in the middle of the test. If it does, the page object rule broke. Move it back into a method.
- **4. The flow ahead.** The next chapter is a Selenium flow: open, find, wait, click. The page object wraps that flow in a method. Without the page object those four steps get copied into every test. Read the two chapters together. On a booking flow like Uber those four steps sit on every button. Write them once. The concept model remains because there is no driver. You will see from the print that the order is right. A real jar is a later concern. Design comes first.

## Practice Questions

1. What does a page object hide from the test?

:::answer
**Answer:** The locator, the wait, and the click. The test keeps the data, the call, and the expected result.

1. CSS should not sit in the test.
2. The method name is the task.
3. An empty user returns stay.
4. No browser starts.

**Edges:** Do not write the locator as the expected result.
:::

2. Why do you avoid many screens in one class?

:::answer
**Answer:** Every change touches that file. One screen, one class. The flow stays in the test.

1. LoginPage and HomePage are separate.
2. A god class makes review hard.
3. Unknown page is a separate return.
4. Do not copy real Uber screen names.

**Edges:** Do not create fifty methods in advance.
:::

3. What is the output of PageAction?

:::answer
**Answer:** css #user, then login submitted, then stay.

1. demo and lesson are the happy path.
2. An empty user is the negative path.
3. This is a concept model.
4. There is no real rider id.

**Edges:** The field can move onto an object later.
:::

4. Why do you avoid hard-coding data in the page class?

:::answer
**Answer:** Every new user would demand a new class. Take an argument. The page is the screen. The data belongs to the test.

1. submit takes user and pass.
2. A fare calculation is not a page object.
3. Keep a cross-page rule in the journey.
4. The negative path is stay, not an exception.

**Edges:** Use an exception when the page itself is missing.
:::

5. How do you check a method name?

:::answer
**Answer:** Read the test out loud. If you hear div or xpath, rename. If you hear ride or login, it is sound.

1. submit passes.
2. clickCssUserButton fails.
3. You can leave an old name as a wrapper.
4. In the classroom, start with the right name.

**Edges:** The string can change. The task name stays.
:::

6. Why is inheritance not the first design?

:::answer
**Answer:** Everything in BasePage and an empty child is a jungle. Fields and methods come first.

1. Consider inheritance when open is truly shared.
2. The lesson has no inheritance.
3. Simple fields are enough.
4. There is no claim of an Uber base class.

**Edges:** It is an extra interview question, not the first rule.
:::

## Assignment

Write the idea of two small classes: RequestPage and TripPage. Each needs one method name in the user's language. Then write a new Java class that prints unknown page for an unknown page and ride requested for RequestPage. Keep a concept-model comment. Do not edit PageSplit.java. Do not open a browser. Do not copy a real Uber screen.

## Q&A

:::qa
What is the benefit of a page object?
---
The locator and the wait stay in one place. When the button changes, one class changes, not ten tests. The test keeps the data and the expected result.

The method name is the task, not the html. An empty user returns stay. This is a classroom page, not a private Uber app. No browser starts.
:::

:::qa
What is a god class?
---
One class that holds methods for many screens. Every change can break that file. The answer is one screen, one class.

Keep the flow in the test. A page should not import the next page and build the journey. PageSplit shows two small returns.
:::

:::qa
Why should CSS stay out of the test?
---
CSS is a locator, not a result. The test should expect login submitted. Expecting css #user leaves the page object unfinished.

A rider sees an outcome. The assert should speak that language. The program prints for now. Pass and fail come later.
:::

:::qa
Why is the data an argument?
---
A hard-coded demo user turns every new account into a new class. submit takes user and pass. The page knows the screen rule, not the list of accounts.

A calculation such as fare stays in a unit test. A page object is only the screen. Keep a cross-page rule in the journey.
:::

:::qa
When is inheritance a sound choice?
---
When the shared behaviour is real, such as open. Putting everything in BasePage is a jungle. Learn fields and methods first.

The lesson has no inheritance. There is no claim of an Uber base class. In an interview this is an extra question.
:::

:::qa
What is the concept-model page object standing in for?
---
A driver and element.click. Here you have a string and an if. The name is the one that can later take a real body.

Do not import the driver. Do not open a browser. The output is fixed. Design first, the jar later.
:::

