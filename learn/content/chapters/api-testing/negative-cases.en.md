---
title: "Negative API Cases"
slug: negative-cases
section: api-testing
description: "A negative case sends a bad body on purpose and expects 400. A 200 on a negative amount fails the assertion."
tags: ["negative", "validation"]
code: none
template: concept
---

## Why it matters

The happy path shows 200 for an amount of 40. If a bad amount also comes back as 200, you can call it a pass, because the number is green. A negative case expects the opposite. A missing amount is 400, an empty amount is 400, and a negative amount is 400 too. Where you'll see this in a real job, a 200 on bad input creates the wrong fee, so the expected status is 4xx, not success. An interviewer asks why 200 is a fail on the negative row.

## Definition

A negative case is a request sent bad on purpose. The English term is negative case. The expected status is 4xx, not 200. The server should reject it. A missing field, an empty field, and a negative number are separate rows. All three can return status 400, and the reasons differ.

A small example is three POST calls. If the body has no amount key, the check is `statusCode(400)`. If the amount is `""`, it is 400 again. If the amount is `-1`, it is 400 again. If the server returns 200 for a negative amount, the third test fails. That fail is right, because the test caught a wrong accept.

## How it works

### Bad on purpose, and the expected result is a reject

A happy case sends good input and asks for 200. A negative case sends bad input and asks for 400. A 200 on bad input is not a success. It is a bug. The server accepted an amount it should have rejected. That is why the third chain writes `statusCode(400)`. If the actual status is 200, the message says expected was 400 and actual was 200. Do not call that fail a mistake in the test. The test caught the product.

400 is the validation code. The client sent a bad body, and the server understood it and refused. 404 is a missing id. 401 is the header. 500 is a server crash. Do not turn a negative case into a 500. A crash is not expected. A clean 400 is expected. `contentType("application/json")` is set because the body is JSON. Without a content type the server can return 415, and you will think the amount rule failed. 415 is a different ticket. Do not file it on the 400 row.

### Missing, empty, and negative are separate rows

Missing means the JSON has no `amount` key. The body is `{"name":"Meera"}`. Empty means the key is present and the value is `""`. The body is `{"name":"Meera","amount":""}`. Negative means the key is present and the number is below zero. The body is `{"name":"Meera","amount":-1}`. All three chains call `post("/cards")` and ask for `statusCode(400)`. The number can be the same. The body differs, so the row differs.

If you assert only 400 and leave the body difference out of the report, the developer looks in the wrong place. On missing, the form field must be added. On empty, the empty string must be rejected after the key is present. On negative, the range must stop a number below zero from becoming a fee. There are three fixes. One status turns them into one bug when you drop the row name.

Each test writes its own body string. Do not edit one shared string in the middle. If the first test removes amount from the string and the second test reads that same string, the empty row becomes missing. You will think the server rejected an empty value, when the key was absent. Its own body stops that lie.

### 200 does not turn a negative amount into a pass

The amount `-1` is below zero. A fee should not be negative. If the server returns 400, the negative case passes. If the server returns 200, `statusCode(400)` fails. The sample result is that failed assertion. The expected status code was 400. The actual status was 200. A green number does not pass this test, because green was not expected. The question is reversed. The happy path asks for 200. This path asks for 400. One assert cannot serve both.

If you run the negative row through the happy method, a 400 makes that method fail, because it asked for 200. Here 400 is expected. 200 is unexpected. If you mix both in one folder, the reader reads the expected value backwards. The test name should be the row name, such as missing, empty, or negative. The name `post card` turns all three into one happy call.

| | Missing amount | Empty amount | Negative amount |
| --- | --- | --- | --- |
| What it is | The key `amount` is absent | The key is present and the value is an empty string | The number is below zero |
| Syntax | `{"name":"Meera"}` and 400 | `amount` `""` and 400 | `amount` `-1` and 400 |
| When to use | When the client omits the field | When the client sends an empty string | When the client sends a minus number |
| Speed or memory | One POST, a short body | One POST, an empty value | One POST, a bad range |
| Common pitfall | Calling empty a missing key | Treating 415 as 400 | Calling 200 a pass on this row |

Keep the three rows apart, because status 400 can be the same and the fix differs. If a negative amount comes back as 200, pick the fail, because 400 was expected.

## Example

Three POST calls ask for 400 with their own body. The first body has no amount at all.

```java
import static io.restassured.RestAssured.given;

import org.junit.jupiter.api.Test;

class MissingAmountTest {
    @Test
    void missingAmountIs400() {
        given().baseUri("https://example.com")
            .contentType("application/json")
            .body("{\"name\":\"Meera\"}")
            .when().post("/cards")
            .then().statusCode(400);
    }
}
```

The second body keeps amount as an empty string.

```java
import static io.restassured.RestAssured.given;

import org.junit.jupiter.api.Test;

class EmptyAmountTest {
    @Test
    void emptyAmountIs400() {
        given().baseUri("https://example.com")
            .contentType("application/json")
            .body("{\"name\":\"Meera\",\"amount\":\"\"}")
            .when().post("/cards")
            .then().statusCode(400);
    }
}
```

The third body sends amount `-1` and asks for 400. If the server returns 200, this test fails.

```java
import static io.restassured.RestAssured.given;

import org.junit.jupiter.api.Test;

class NegativeAmountTest {
    @Test
    void negativeAmountIs400() {
        given().baseUri("https://example.com")
            .contentType("application/json")
            .body("{\"name\":\"Meera\",\"amount\":-1}")
            .when().post("/cards")
            .then().statusCode(400);
    }
}
```

The result below is a sample, and this page does not call a server. On a negative amount the actual status came back as 200.

```output
1 expectation failed.
Expected status code <400> but was <200>.
```

`statusCode(400)` did not accept 200. This fail is not a gap in the test. The server accepted a minus amount, so the assertion broke. The missing row and the empty row pass their own 400 when the server rejects them. Do not join them to this fail. Their bodies differ.

Try it yourself. The amount is `-1` and the server returns 200. Does the test pass or fail, and what was the expected number?

:::answer
The test fails. The expected status was 400. The actual status was 200. The message writes both numbers. 200 is not a pass on this row, because a negative case asks for a reject.
:::

## Common mistakes

- Expecting 200 from a negative case, because the happy tests ask for 200.
- Joining a missing amount and an empty amount into one body.
- Dropping `contentType`, then reading a 415 as the amount's 400.
- Calling a 200 on a negative amount a pass.
- Calling 400 a 500. Validation is not a server crash.

## Summary

- **Negative.** A POST that is bad on purpose expects 400, not 200.
- **Missing.** When the amount key is absent, the test writes `statusCode(400)`.
- **Empty.** When the amount is an empty string, a separate test asks for 400 again.
- **Minus.** Amount `-1` also asks for 400. An actual 200 fails the assertion.
- **Own body.** Each test keeps its own JSON string, so the row name stays true.

The next chapter is Test Data. Each row brings its own card there, not the previous test's id.

## Practice

1. How do the missing-amount body and the empty-amount body differ, and which status is expected?

:::answer
The missing body is `{"name":"Meera"}`, and it has no amount key. The empty body is `{"name":"Meera","amount":""}`, and the key is present with an empty value. Both tests write `statusCode(400)`. The fix differs, so the row differs.
:::

2. What does the test do when the server returns 200 for amount `-1`?

:::answer
`statusCode(400)` fails. The message writes expected 400 and actual 200. That fail is right, because the server accepted a bad amount. A green status does not turn this row into a pass.
:::

## Interview Q&A

:::qa
What does a negative case expect?
---
A negative case sends a request that is bad on purpose and expects 400, not 200. A 200 on bad input is a bug, because the server accepted an amount it should have rejected. The happy path asks for 200. The negative path asks for a reject. Do not give both one expected status. The content type should be JSON, or 415 becomes a separate ticket.
:::

:::qa
Why are a missing amount and an empty amount different when both are 400?
---
Missing means the key amount is not in the body at all. Empty means the key is present and the value is an empty string. The number can be the same, and the fix differs. An omitted field is added on the form. An empty string is rejected after the key exists. If you write only 400, the developer looks in the wrong place. Each test writes its own body.
:::

:::qa
Why is 200 a fail on a negative amount?
---
The amount is below zero, so the chain writes `statusCode(400)`. If the actual status is 200, the assertion fails. The message shows expected 400 and actual 200. A green status does not pass this row. The fail is not a mistake in the test. The server accepted a minus amount, and the test caught it.
:::

:::qa
Why not call 400 a 500?
---
400 means the server read the body and refused it on validation. 500 means the server itself broke. A negative amount is a client mistake, not a crash. If you write 500, the developer reads a crash log instead of the form. A clean 400 is expected. Forgetting the content type returns 415, and that is not a 500 either.
:::
