---
title: "Auth Headers"
slug: auth-headers
section: api-testing
description: "The Authorization header carries the token with the request. A missing header and a wrong token both come back as status 401."
tags: ["auth", "header"]
code: none
template: concept
---

## Why it matters

Without the header the request still reaches the card, and you can treat it as a 200. The server cannot tell who the caller is, so the answer should be 401. A wrong token is 401 too, because the trust sits on the value that was already accepted. If you write only the number, the developer does not know whether to add the header or to change the value. Where you'll see this in a real job, a copy of the token stays in the report, so the test prints the status and not the token value. An interviewer asks why a missing header is not a 500.

## Definition

An auth header is the line that carries the token with the request. The English term is the Authorization header. The token is the value the server already trusts. The test does not create a new trust. It checks that the header is present and that the value matches that trusted token.

A small example, `.header("Authorization", "Bearer desk-40")`, asks for status 200. desk-40 is a lesson token. If the header is missing, the sample status is 401. If the token is wrong, the sample status is 401. The number is the same. The row is different. `Bearer` is the scheme word that comes before the token.

## How it works

### The header first, the body after

The `header` call sits on `given()`, because the header is fixed before the call. `when().get("/cards/1")` runs after the header is already on the request. `then().statusCode(200)` runs when the server has accepted that token. Do not write the header on `then()`. Then reads the response. The header is part of the request.

The name must be `Authorization`. Any other name, such as `Auth`, is missing as far as the server is concerned. The server looks up that name in its list. On the wrong name it never reads the token. Put the name right first, then the value. One space sits between `Bearer` and the token. Without the space the server cannot split the scheme from the value, and 401 can arrive even when the token is right. The sample writes the space: `Bearer desk-40`.

The server does not invent the token inside this request. Someone already trusts that value. The test checks that trust. A match does not mean you write the token to `log()` or to `System.out`. A print lands in the log, and the log gets shared. The assert only needs to know whether the status was 200 or 401. Write the value on the screen when you are teaching the header line on purpose, not in the output fence.

### A missing header is 401

If the header call is absent, `Authorization` never arrives on the request. The server cannot tell who the caller is. The status is 401. 401 is the client family. The server did not break. The client did not send the thing the server trusts. 404 is about the id. 500 is a server failure. 401 is about identity. Do not write a missing header as 500, or the developer will hunt a desk crash and skip the header on the form.

The test for this row asks for `statusCode(401)`. If 401 arrives, this test passes, because that was expected. If 200 arrives, this test fails, because the card should not be returned without the header. Pass does not mean the header is fine. On this row, pass means the server sent the right reject. Do not join the two results into one word.

### A wrong token is also 401, on a different row

If the header is present and the value is not the trusted token, the status is 401 again. The number is the same, and the fix differs. On missing, you add the header. On a wrong token, you change the value, not the name. If you write only 401, the developer does not know which line to open. Name the row in the report: missing header, or wrong token. The second test asks for `statusCode(401)` together with `header("Authorization", "Bearer wrong")`.

`wrong` is the bad token in the sample. Do not leave it in the output when the log is shared. It lives in the source so the test has a different value. If it does not match the trusted value, 401 is right. If it matches, that test is wrong, because you turned the bad value into the trusted one. Do not read both strings from one variable, or the wrong-token row will also send desk-40 and you will see 200 instead of 401.

The gap between 401 and 200 should be the first line of the report. A tester often reads the name in the body and forgets the header. The name Meera can still arrive when the header is missing, if an old copy stayed in the body. Status 401 does not let that copy become a pass. Check the header first, then the body. The wrong order shows a paid card for a request the server does not know.

| | Missing header | Wrong token |
| --- | --- | --- |
| What it is | `Authorization` never arrived | The name is right, and the value is not trusted |
| Syntax | no header call, `statusCode(401)` | `Bearer wrong`, `statusCode(401)` |
| When to use | When the request has no header at all | When the header is present and the value differs |
| Speed or memory | One request, rejected before the body | One request, then a value compare |
| Common pitfall | Calling 401 a 500 | Writing the token into the output |

Pick both rows, because the number 401 is the same and the fix differs. On missing, add the header. On a wrong value, change the token, and do not print it.

## Example

The first chain reads the card with the header and asks for 200.

```java
import static io.restassured.RestAssured.given;

import org.junit.jupiter.api.Test;

class LessonHeaderTest {
    @Test
    void bearerTokenIsAccepted() {
        given().baseUri("https://example.com")
            .header("Authorization", "Bearer desk-40")
            .when().get("/cards/1")
            .then().statusCode(200);
    }
}
```

Remove the header and the expected status is 401. Change the token and the expected status is 401 again.

```java
import static io.restassured.RestAssured.given;

import org.junit.jupiter.api.Test;

class RejectHeaderTest {
    @Test
    void missingHeader() {
        given().baseUri("https://example.com")
            .when().get("/cards/1")
            .then().statusCode(401);
    }

    @Test
    void wrongToken() {
        given().baseUri("https://example.com")
            .header("Authorization", "Bearer wrong")
            .when().get("/cards/1")
            .then().statusCode(401);
    }
}
```

The result below is a sample, and this page does not call a server.

```output
Bearer desk-40 -> 200
missing header -> 401
wrong token -> 401
```

The first line passes when the name is `Authorization`, the scheme is `Bearer`, and the value matches the trusted token. The second line asks for 401 when the header is absent. The third line asks for 401 when the header carries the wrong value. The output is not a full dump of the token. It is the row name and the status. The 200 line should not arrive without the header.

Try it yourself. The header is absent, and a separate test sends `Bearer wrong`. What is the expected status for both, and why is the fix different?

:::answer
Both expect 401. On the first row you add the header. On the second row you change the value, not the name. The number is the same, so write the row name in the report. Do not call 401 a 500.
:::

## Common mistakes

- Calling a missing header a 500. 401 is the client's identity, not a server failure.
- Treating a wrong token and a missing header as one row, only because the number is 401.
- Deleting the space between `Bearer` and the token.
- Writing the header on `then()`. The header travels on the request with `given()`.
- Printing the token in the log. The assert needs the status, not a copy of the value.

## Summary

- **Header.** `Authorization` carries the token with the request, after the scheme `Bearer`.
- **200.** When `Bearer desk-40` matches, the first chain asks for status 200.
- **Missing.** When the header is absent, the test expects status 401.
- **Wrong.** When the header is present and the token is wrong, the test expects 401 again.
- **Separate row.** The number is the same and the fix differs, so the report names the row.

The next chapter is Negative API Cases. A body that is bad on purpose expects 400 there, not 200.

## Practice

1. Which status does the `Bearer desk-40` chain ask for, and which call sets the header?

:::answer
The chain asks for status 200. The header sits on `given()`, through `header("Authorization", "Bearer desk-40")`. `when()` sends the GET after that. `then()` checks the status. The header is not part of then.
:::

2. Which status do the missing header and `Bearer wrong` expect?

:::answer
Both tests write `statusCode(401)`. The first test does not call `header` at all. The second test sends the header, and the value is not the trusted token. A 401 is a pass on these rows. A 200 is a fail on these rows.
:::

## Interview Q&A

:::qa
What does the Authorization header carry?
---
The Authorization header carries the token the server already trusts. On this page the name is `Authorization` and the value is `Bearer desk-40`. The test does not create a new trust. It checks that the header is present and whether the status is 200. The header sits on `given()`, not on the response.
:::

:::qa
Why are a missing header and a wrong token both 401?
---
On a missing header the server cannot tell who the caller is. On a wrong token the header is present and the value is not in the trusted list. Both are client mistakes, so the status is 401, not 500. The number is the same and the fix differs. Add the header when it is missing. Change the token when the value is wrong. Name the row in the report.
:::

:::qa
Why is `Bearer` written before the token?
---
`Bearer` is the scheme word. The server splits the scheme and the token on the space. Without the space it cannot read the value, and 401 can arrive even with the right token. The first chain in the sample writes `Bearer desk-40`. A wrong scheme, such as the token alone, can be a separate reject. The name `Authorization` has to be right too.
:::

:::qa
Why does the test not write the token in the log?
---
The log gets shared, and a copy of the token travels with that share. The assert needs the status: 200 or 401. The value stays in the source for the compare. The output fence keeps the row name and the status, not a dump of the token. The same habit applies to a live value. Whether the header was present is enough for the report when the status is clear.
:::
