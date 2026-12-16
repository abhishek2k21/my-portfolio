---
title: "REST Assured"
slug: rest-assured
section: api-testing
description: "REST Assured is a Java library that sends a request and checks the response in the test method. This page models given, when, and then with plain methods."
tags: ["rest-assured", "given-when-then"]
code: java
template: concept
---

## Why it matters

A Postman script lives in another language, and a Java test wants the same check inside a method. Without names you mix setup, the call, and the assert on one line. Given keeps the path, when is the action, and then is the check. Three methods stay apart so a fail on 500 does not blame the setup. Where you'll see this in a real job: the chain is read in that order, so status 200 and the name Meera arrive on then, not on given.

## Definition

REST Assured is a Java library that sends a request and checks the response in the test method. The English term is REST Assured. Given is the setup. When is the action. Then is the assert. On this page those three jobs are plain methods, because the jar is not on this classpath. Tiny example: the path `/cards/1` gets status 200, and the name Meera is printed. Status 500 makes then say fail. The real chain is in a text fence. It does not compile here, and the build does not call a server.

## How it works

### Three words are three jobs

Given is what is fixed before the call. On this page that is the path `/cards/1`. The path is not the body. The path says which card was asked for. When is the action. Here the action is get, which means read, not create. Then is the check. The status should be 200, and the name should be Meera. The three methods stay apart because one method that holds all three cannot say whether the path was wrong, the action was wrong, or the assert was wrong. Each return is its own question. `givenPath` returns a string. `whenGet` returns a number. `thenName` returns a name. You can print the value in the middle.

The library writes the three words as one chain. The chain is short to read and long to debug, because the middle value stays off the screen until you break the line. On this page the methods are already broken apart. The reason is that the jar is not on this classpath. If you write `import io.restassured`, the compile fails. There is no import. Plain Java methods keep the same names as the parts of the chain.

### 200 and Meera, then fail on 500

The first program gives the path, takes the status, and prints the name. If the path is `/cards/1`, the status is 200, because this model treats that id as found. If the status is 200, the name is Meera. There are two lines: the number, then the name. Both are facts for then. The second program takes status 500. Every status other than 200 is fail, and this sample uses 500. 500 means the server failed. Then does not call that a pass. The setup can be fine and then can still fail. That is why the fail lives inside `thenStatus`, not inside `givenPath`.

The real line is below. It is an example. The jar is not on this classpath, so this is not a Java fence and it is not executed.

```text
given().when().get("/cards/1").then().statusCode(200);
```

`given()` starts the setup. `when()` starts the action. `get` reads the path. `then()` starts the check. `statusCode(200)` asks for the exact number. `whenGet` on this page does not open a socket. It compares the path string and returns 200. The build does not call a server. `/cards/1` is a lesson path, not a live host.

### Do not treat the chain as a spell

A chain is three sentences, not one spell. Without given, when does not know what was asked. Without when, then has no number. Without then, you print the path and call it a pass. The order stays fixed for that reason. You cannot run then before given, because the check needs a status and the status comes from the action. In the model, `main` calls given first, then when, then then. That is the order of the chain.

A fail on 500 matters so you do not only watch the happy path. The library writes the happy path and the fail in the same then. Expected is 200. Actual is 500. The result is fail. The message on this page is one word. A real library can show both expected and actual. The point here is that 500 is not a pass. The second program shows that.

| | Plain methods | REST Assured chain |
| --- | --- | --- |
| What it is | Methods named given, when, and then | A library that sends a request and checks it |
| Syntax | `givenPath`, `whenGet`, `thenName` | `given().when().get("/cards/1").then().statusCode(200)` |
| When to use | When the jar is not on the classpath | When the library is in the project |
| Speed or memory | A method call only, no socket | The time of a real call |
| Common pitfall | Treating the chain as one spell | Importing `io.restassured` when the jar is absent |

Pick the plain methods on this page, because the jar is not on this classpath and the build does not call a server. Pick the chain when the library is actually installed.

## Example

The first program runs the path, the status, and the name through three methods. Before the output, guess which number arrives, and which name.

```java CardChain.java run
public class CardChain {
    static String givenPath() {
        return "/cards/1";
    }

    static int whenGet(String path) {
        if ("/cards/1".equals(path)) {
            return 200;
        }
        return 404;
    }

    static String thenName(int status) {
        if (status == 200) {
            return "Meera";
        }
        return "missing";
    }

    public static void main(String[] args) {
        // plain methods stand in for given, when, and then
        String path = givenPath();
        int status = whenGet(path);
        System.out.println(status);
        System.out.println(thenName(status));
    }
}
```

**Expected output**

```output
200
Meera
```

The path is `/cards/1`, so `whenGet` returns 200. The status is 200, so `thenName` returns Meera. The second line is the name, not the status. No socket opened. The jar is not on this classpath.

The second program gives status 500 to then. Before the output, guess whether the line is pass or fail.

```java StatusFail.java run
public class StatusFail {
    static String thenStatus(int status) {
        if (status == 200) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // a status of 500 fails the then step
        System.out.println(thenStatus(500));
    }
}
```

**Expected output**

```output
fail
```

The status is 500 and the expected status is 200, so then says fail. Given could have been fine. The fail is on the check. The build does not call a server, and the chain in the text fence was not executed.

Try it yourself. What does `thenStatus(500)` print, and does `whenGet` call a host?

:::answer
The print is fail, because 500 is not the expected 200. `whenGet` compares the path string and returns a number. It does not open a socket. The jar is not on this classpath. The build does not call a server.
:::

## Common mistakes

- Writing `import io.restassured`. The jar is not on this classpath, so the compile fails.
- Mixing given, when, and then into one method, so the place of the fail disappears.
- Treating the text line of the chain as a run on this page. It is an example.
- Calling status 500 a pass because the method ran.
- Treating the path as the body. `/cards/1` is the card that was asked for, not the name in the response.

## Summary

- **Library.** REST Assured sends a request and checks the response in the test method.
- **Three words.** Given is setup, when is the action, and then is the check.
- **Model.** This page uses plain methods. The jar is not on this classpath.
- **Lines.** The first program prints 200 and Meera. Then says fail on 500.
- **No call.** The chain is in text. The build does not call a server.

The next chapter is Status and Body. A 200 and a wrong state are two separate checks there.

## Practice

1. Which two lines print for `/cards/1`, and which method returns the name?

:::answer
The first line is 200 and the second is Meera. `whenGet` returns the status because the path matched. `thenName` returns Meera because the status is 200. `givenPath` only returns the path string. Three methods do three jobs.
:::

2. What does then say for status 500, and where is the jar?

:::answer
Then says fail, because the expected status is 200 and the actual status is 500. The jar is not on this classpath, so there is no `io.restassured` import. The chain in the text fence is an example. The build does not call a server.
:::

## Interview Q&A

:::qa
What does REST Assured do?
---
REST Assured is a Java library that sends a request and checks the response in the test method. Given is the setup, when is the action, and then is the assert. On this page those three jobs are plain methods, because the jar is not on this classpath. An import of `io.restassured` would not compile here.
:::

:::qa
Why are given, when, and then separate?
---
Given fixes the path, when runs the action, and then checks the status or the name. If one method holds all three, the fail line cannot say whether the path was wrong or the assert was wrong. `main` calls given first, then when, then then. That is the order of the chain.
:::

:::qa
Why is status 500 a fail when the method ran?
---
A method that ran is not a pass. Then asks for 200. The actual status is 500, so the result is fail. 500 means the server failed. The setup can be fine and the check can still fail. The fail lives inside `thenStatus`, not inside given.
:::

:::qa
Why is the real chain not executed on this page?
---
The line `given().when().get("/cards/1").then().statusCode(200)` sits in a text fence. The jar is not on this classpath, so this is not a Java file and there is no `io.restassured` import. `whenGet` compares the path. The build does not call a server, so the output stays the same on every machine.
:::
