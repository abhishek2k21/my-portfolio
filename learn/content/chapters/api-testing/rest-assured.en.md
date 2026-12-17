---
title: "REST Assured"
slug: rest-assured
section: api-testing
description: "REST Assured is a Java library that sends a request and checks the status and the body in the test method. The chain is read as given, when, and then."
tags: ["rest-assured", "given-when-then"]
code: none
template: concept
---

## Why it matters

A Java test needs the request and the check in one method. If you mix setup, the call, and the assert on one long line, the fail loses its place. Given keeps the base address, when reads the path, and then checks the status and the name. Where you'll see this in a real job, a tester reads that chain from top to bottom, so 200 and Meera sit on then. An interviewer asks whether a wrong number blames the setup or the check.

## Definition

REST Assured is a Java library that sends an HTTP request and checks the response in the test method. The English term is REST Assured. Three calls make one chain. Given is the setup. When is the action. Then is the assert.

A small example keeps the base `https://example.com`, reads the path `/cards/1`, asks for status 200, and matches the JSON path `name` to Meera. The status is one question. The name is a second question. Both are written on `then()`, so a 200 with the wrong name does not become a pass. The path is not the body. The path says which card was requested.

## How it works

### Three calls are one chain

`given()` starts the request setup. `baseUri` keeps the host and the scheme, such as `https://example.com`. The path does not belong in that call, because the host stays the same across tests and the path changes per card. `when()` starts the action. `get("/cards/1")` reads that card. It does not create a card. `then()` starts the check after the response arrives. `statusCode(200)` asks for the exact number. `body("name", equalTo("Meera"))` reads the JSON path `name` and matches the value with Hamcrest.

The order stays fixed because then needs the response, the response comes from when, and when needs the base from given. You cannot run then before given. Each dot returns the previous object, so you can break the line and a reader still walks from top to bottom. The middle value reaches the screen when you call `extract()`. The check in this chapter does not need extract. It stops on `then()`, because the question is the result, not a copy of the middle.

`equalTo` asks for the value you wrote. Meera and meera differ, because letter case is part of the value. If the server sends small letters, the matcher fails, and that fail is right when the contract writes Meera with a capital M. Do not treat the path `/cards/1` as the body. `name` is a field inside the response. If you join them into one string, you will read the address as the name.

### 200 and the name keep separate blame

If the server returns 500, `statusCode(200)` fails. The host can be right and the path can be right. The fail is on the check, not on the base. You do not blame given when the number is wrong. If the server returns 200 and the name is Asha, the status part passes and the `body` part fails. The message names the path `name`. Do not read the whole body by eye when the matcher can show expected and actual. The matcher asks for Meera and finds Asha, so the ticket is about the field.

Both checks sit on one `then()` so the first green does not hide the second bug. If you write only `statusCode(200)`, the wrong name slips through. If you write only the name, a 500 can still carry an old name and look like a pass, because the server sent a stale copy and then failed. The chain asks for both. `log().all()` can show a copy of the request. That is not the check. Do not put the log in the place of the assert, because a log is not green by itself and an assert is.

### The library lands on the test classpath

Maven adds two artifacts, and both use version 5.5.0. `io.rest-assured:rest-assured` supplies the chain. `io.rest-assured:json-schema-validator` is for a schema check, and the next chapter uses it. The scope is `test`, because these jars do not ship to the users of the app. They are needed only when the tests run. If the two versions differ, the schema class will not compile with the chain. The chain in this chapter does not call the schema class. The jar is in the pom so the version is written in one place.

Without the static import `io.restassured.RestAssured.given`, `given()` does not compile. Without the static import `org.hamcrest.Matchers.equalTo`, `equalTo` does not compile. Hamcrest arrives with REST Assured, so do not pin a different Hamcrest version. The method sits under `@Test` so the runner calls it once. The full runner lifecycle comes in the Test Frameworks course. Here it is enough that the method runs when the test runs, and that the chain is written inside that method.

### The first broken part belongs in the report

A 500 and a wrong name are both fails, and the tickets differ. On 500 you look at the server. On a wrong name you look at the field `name`. The chain writes the first expectation that broke. If two checks break together, the first line can be the status and the second line can be the name. Keep both lines in the report. The single word fail does not give the developer a path, so copy the path from the message.

The host `example.com` is the address for this lesson. You can change the base in your own project, but the sample on this page is written for this host. The path `/cards/1` is a lesson path too. The letters Meera come from the contract, not from a collection title. If the title changes, the chain does not change, because the expected value is written inside the method.

| | REST Assured chain | Manual socket |
| --- | --- | --- |
| What it is | A library that sends the request and checks it on `then()` | `HttpURLConnection`, where you read the status yourself |
| Syntax | `given().baseUri(...).when().get(...).then()` | `openConnection`, then `getResponseCode` |
| When to use | When one test needs the status and a JSON path | When the project does not have this library |
| Speed or memory | One call, then a matcher | One call, then your own compare |
| Common pitfall | Writing `statusCode` on `given()` | Letting the number pass and never reading the name |

In this course, pick the chain, because the status and the name stay on one `then()` and the fail keeps the field name. Pick a manual socket when the jar is not in the project.

## Example

The pom pins both jars at version 5.5.0, and the scope is test.

```xml
<dependency>
    <groupId>io.rest-assured</groupId>
    <artifactId>rest-assured</artifactId>
    <version>5.5.0</version>
    <scope>test</scope>
</dependency>
<dependency>
    <groupId>io.rest-assured</groupId>
    <artifactId>json-schema-validator</artifactId>
    <version>5.5.0</version>
    <scope>test</scope>
</dependency>
```

The chain below is the main example of this chapter. `given` keeps the base, `when` reads card 1, and `then` asks for status 200 and the name Meera. JUnit 5 calls the method. The detail of that runner comes in the Test Frameworks course.

```java
import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.equalTo;

import org.junit.jupiter.api.Test;

class ReadCardTest {
    @Test
    void nameIsMeera() {
        given().baseUri("https://example.com")
            .when().get("/cards/1")
            .then().statusCode(200).body("name", equalTo("Meera"));
    }
}
```

The result below is a sample, and this page does not call a server.

```output
status 200
name Meera
```

`baseUri` sets the host, so `get` writes only the path. `statusCode(200)` is the first assert. `body("name", equalTo("Meera"))` is the second assert. If both pass, the method ends and the runner calls it a pass. If the name is Asha, the second assert fails, even when the status is 200. If the status is 500, the first assert fails, even when the name is Meera.

Try it yourself. The status is 200 and the JSON path `name` is Asha. Which matcher fails, and why is given not to blame?

:::answer
`body("name", equalTo("Meera"))` fails, because Asha is not Meera. `statusCode(200)` can still pass. The base and the path can be fine. The blame is on the name check inside `then()`, not on `given()`.
:::

## Common mistakes

- Writing `statusCode` above `given()`. The status is part of the response, not part of the setup.
- Keeping only `statusCode(200)` and dropping `name`, so Asha becomes a pass.
- Treating Meera and meera as the same value. `equalTo` checks case too.
- Forgetting the static imports, so `given` and `equalTo` do not compile.
- Pinning two different versions. The schema class later drifts away from the chain.

## Summary

- **Library.** REST Assured sends the request and checks the response on `then()` inside the test method.
- **Three calls.** Given keeps the base, when reads the path, and then asks for the status and the name.
- **Both asserts.** Status 200 and the name Meera belong together, or a wrong field turns green.
- **Version.** `rest-assured` and `json-schema-validator` are both 5.5.0, with test scope.
- **Blame.** A wrong number or a wrong name fails on `then()`, not on the base.

The next chapter is Status and Body. There one chain checks the status, the name, and the fee together.

## Practice

1. Which two asserts are written after `get("/cards/1")`, and which call holds them?

:::answer
`statusCode(200)` and `body("name", equalTo("Meera"))` are written there. Both sit on `then()`. Given only keeps the base. When only reads the path. The check runs after the response arrives.
:::

2. The server sends the name Asha and status 200. Does the method pass or fail, and why?

:::answer
The method fails. `equalTo("Meera")` does not accept Asha. The status assert can pass. The name assert fails the chain, so the wrong field does not stay hidden.
:::

## Interview Q&A

:::qa
What does a REST Assured chain do?
---
REST Assured sends an HTTP request and checks the response in the test method. `given()` keeps the base address, `when().get` reads the path, and `then()` checks the status and a JSON path. In this lesson the status is 200 and the name is Meera. Both asserts stay on one then.
:::

:::qa
Why are given, when, and then separate?
---
Given is what is fixed before the call, such as the host. When is the action, such as GET. Then is the assert, and it runs after the response arrives. If one line holds all three, the fail line cannot say whether the path was wrong or the name was wrong. The order works only after the response is already there.
:::

:::qa
What does `body("name", equalTo("Meera"))` compare?
---
It matches the value at the JSON path `name` to Meera. Hamcrest `equalTo` asks for those letters, and it treats a lowercase meera as different. The path `/cards/1` is not part of this compare. The path says which card was requested. The name is a field inside the response.
:::

:::qa
Why is the scope of both jars test?
---
`rest-assured` and `json-schema-validator` at version 5.5.0 are needed when tests run, not by the users of the app. Test scope keeps them on the test classpath. Keep both versions the same, or the schema class will not match the chain. The chain in this chapter does not call the schema class. The version stays written in one place in the pom.
:::
