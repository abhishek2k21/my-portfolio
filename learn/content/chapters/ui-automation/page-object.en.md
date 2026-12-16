---
title: "Page Object"
slug: page-object
section: ui-automation
description: "A page object keeps one page's locators and actions in one class. The test calls the action, not the locator."
tags: ["page-object", "locator", "action"]
code: java
template: concept
---

## Why it matters

Copy the locator string into every test, and a changed button id becomes an edit in ten places. The test should show the user's job, not an html address. An interviewer asks where the locator lives and why the test method does not hold that string. Where you'll see this in a real job, sign in on the login screen is one method, and the cart total lives in a second class. No browser starts in this chapter, and sign in does not open Chrome.

## Definition

A page object is the class that keeps one page's locators and that page's actions in one place. That is the English term: page object. The test calls the action. The test does not hold the locator string.

A small example is login. `LoginPage.signIn("Meera")` prints `signed-in Meera`. The second class is `CartPage`. `total` returns `40`. The test does not know `css #cart-total`. Both classes sit in one file, and the public class name matches the file.

## How it works

### One page, one class

One screen's fields and buttons stay in that class. A login page holds the name, the password, and the button. This lesson shows only `signIn`, so the idea fits in one method. The method name is in the user's language. `signIn` is right. `clickCssName` is wrong, because it speaks html. While you read the test, you should see the job, not the DOM. If the name is html, the page object has lost its job.

Inside the class the locator is a local string. `signIn` checks that the string starts with `css ` and that the name is not empty. Then it returns `signed-in` joined with the name. The test method never sees this string. It only writes `LoginPage.signIn("Meera")`. When the id changes tomorrow, you change one class. Ten tests that pasted the string would change in ten places. That is the saving. No browser starts in this chapter. `signIn` does not open a window. This is not command output. The print is the lesson's fixed result.

### The test does not hold the locator

The public class name matches the file. In `LoginSign.java` the public class is `LoginSign`. `LoginPage` is not public, so it can live in that same file. Java allows one public type in a file. Make the page class public as well and the second public class in that file will not compile. In this lesson both are together so you can read where the string is and where the test is. The word `css` does not appear in the test class's `main`.

The split exists so the kind of change stays different. A changed button id changes the page class. A changed expected name changes the test. If both live in one method, every small design change also touches the test. A reviewer should be able to see the difference. The locator line is in the page class. The name line is in the test. No browser starts from these lines.

### A second page is a second class

A cart is not a login. Do not put its total on the login method. `CartPage` is a second class. `total` keeps the locator `css #cart-total` inside the class and returns the lesson value `40`. The test prints `CartPage.total()`. It does not know the address of the field. If the total is wrong, you open the page class. The test does not need to hunt for the locator. `40` is not a sum the test computes. The page class knows the number. The test only asks for the number.

Put the whole app in one class and that class owns every screen. Change the login button and the cart methods shift in the same file. Two classes exist so a change on two screens stays separate. In this file the public class is `CartTotal`. `CartPage` is in the same file, and it is not public. That is the same rule as the login file.

### Work hidden inside the action

On a real driver, `signIn` would hold the locator, the wait, and the click. The wait was the previous chapter. An if is enough here, because no browser starts. The idea is that those three things stay outside the test. The test reads `signed-in Meera`. It does not read which div that was. An empty name can make the method return `stay`. In this program the name is `Meera`, so that path does not run. You can see that the action returns a result, not a locator.

Keep the page class small. One method does one job. `signIn` signs in. The total is a different method, on a different page. If one method both prints the locator and computes the total, the test is looking at html again. The return value should be in the user's language. `signed-in Meera` tells you who got in. `css #name` does not.

| | Page class | Locator in the test |
| --- | --- | --- |
| What it is | One page's locators and actions | The string pasted into every test |
| Syntax | `LoginPage.signIn("Meera")` | `css #name` inside the test |
| When to use | When more than one test touches that page | Do not keep it there in this lesson |
| Speed or memory | The string is in one place, one edit | The same string in every test, on every edit |
| Common pitfall | Putting the whole app in one class | A changed id breaks ten tests |

Pick the page class. The test calls the action and does not hold the locator string. The id changes in one place.

## Example

The first program signs Meera in. Guess the print before you read it.

```java LoginSign.java run
class LoginPage {
    static String signIn(String name) {
        String locator = "css #name";
        if (locator.startsWith("css ") && name.length() > 0) {
            return "signed-in " + name;
        }
        return "stay";
    }
}

public class LoginSign {
    public static void main(String[] args) {
        // the test calls signIn and does not hold the locator
        System.out.println(LoginPage.signIn("Meera"));
    }
}
```

**Expected output**

```output
signed-in Meera
```

`LoginPage` holds the locator. The name `Meera` is not empty, and the string starts with `css `, so the return is `signed-in Meera`. `LoginSign` only makes the call. Its `main` has no locator word. No browser started. This is not command output.

The second program asks for the cart total. Guess the number before you read it. Also look at whether the test knows the locator.

```java CartTotal.java run
class CartPage {
    static int total() {
        String locator = "css #cart-total";
        int price = 40;
        if (locator.equals("css #cart-total")) {
            return price;
        }
        return 0;
    }
}

public class CartTotal {
    public static void main(String[] args) {
        // the test prints the total and does not know the locator
        System.out.println(CartPage.total());
    }
}
```

**Expected output**

```output
40
```

`CartPage.total` matches the locator and returns `40`. `CartTotal` prints that number. The public class's `main` has no `css`. The second screen is a second class. The login page is not in this file. No browser starts. `40` is the lesson total, not a bill from a live cart.

Try it yourself. What does `signIn("")` return, and where does the locator stay?

:::answer
`stay`. The name length is 0, so the `signed-in` return does not run. The locator still stays inside `LoginPage`. The test still does not hold it. An empty name is the page class's decision, not the test's.
:::

## Common mistakes

- Writing `css #name` inside the test method, instead of in the page class.
- Naming the method `clickCssName`, so the test reads html.
- Putting the cart total on `LoginPage`. Two screens get tangled in one class.
- Making both classes public. One file allows one public type.
- Treating `signIn` as a browser start. This chapter opens no window.

## Summary

- **One class.** A page object keeps one page's locators and actions in one class.
- **The test's job.** The test calls `signIn`. It does not hold the locator string.
- **Meera.** `LoginPage.signIn("Meera")` prints `signed-in Meera`.
- **Second page.** `CartPage.total` returns `40`, and the test does not know `css #cart-total`.
- **One public.** The public class name matches the file. The page class in that file is not public.

The next chapter is A Selenium Flow. There one check runs from the session through quit.

## Practice

1. Which class holds `css #name`, `LoginSign` or `LoginPage`? What does the test print?

:::answer
The locator is in `LoginPage`. `LoginSign` only calls `signIn("Meera")` and prints `signed-in Meera`. That string is not in the public class's main. When the id changes, the edit is in the page class.
:::

2. Why does the cart test print `40` without knowing the locator?

:::answer
`CartPage.total` keeps the locator inside the class and returns the lesson value `40`. `CartTotal` only prints that number. The test does not know `css #cart-total`. If the total is wrong, you open the page class, not the test.
:::

## Interview Q&A

:::qa
What is a page object?
---
A page object is a class that keeps one page's locators and that page's actions. The test calls the action, such as signIn. The test does not hold the locator string. When the id changes, one class changes, not every test. The method name sounds like the user's job, not like html.
:::

:::qa
Why does the test not hold the locator?
---
The locator stays inside the page class so a design change is in one place. The test keeps the expected result, such as signed-in Meera or a total of 40. If the string is in the test, every copy breaks when the id changes. A reviewer should also see that the locator line and the result line are separate.
:::

:::qa
Why are login and cart different classes?
---
They are two screens. Put the cart total on the login method and one class owns the whole app. Change the login button and the cart methods shift in the same file. A separate class means a separate change. In this lesson each page class sits with the public test class in its own file.
:::

:::qa
Why does the public class name match the file?
---
Java keeps one public type in a source file, and that name has to match the file name. The page class is not public, so it can stay in the same file. Make both public and the file will not compile. No browser starts in this chapter. The classes only return the lesson result.
:::
