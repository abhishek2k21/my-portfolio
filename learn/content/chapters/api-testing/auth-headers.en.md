---
title: "Auth Headers"
slug: auth-headers
section: api-testing
description: "An auth header carries a token the server already trusts. A missing header is 401, and a wrong token is 401. The test does not print the token."
tags: ["auth", "header"]
code: java
template: concept
---

## Why it matters

Without the header the request still looks as if it reached the card, and you can treat it as 200. The server does not know that request, so the answer should be 401. A wrong token is 401 too, because the trust sits on the value that was already known. The test does not write that value on the screen. Where you'll see this in a real job: a copy of the token stays in the report, so this page prints only 200 or 401, and the lesson token desk-40 is not a production secret.

## Definition

An auth header is the line that carries a token with the request. The English term is Authorization header. The token is a value the server already trusts. If the header is missing, the status is 401. If the token is wrong, the status is 401. If the header is Authorization and the token matches the lesson value, the status is 200. Tiny example: when the header is present and the token is desk-40, the line is 200. A null header prints 401. A wrong token also prints 401. The test does not print the token value. desk-40 is a lesson token, not a production secret.

## How it works

### The trust already exists, and the test does not create it

The server does not invent the token inside this request. Something already trusts that value. The test checks the trust. It does not create a new one. On this page the trusted value is desk-40. It is a lesson token. It is not a production secret. Do not leave it in a report, a log, or a screenshot, even though the value is fake. The habit is the one you will use on a real token. The program compares and prints only the status. `println` does not touch the token. The output is 200 or 401, not desk-40.

The header name is Authorization. Any other name, or null, counts as missing. On a missing header the server cannot identify the request, so the status is 401. 401 is the client family. The server did not break. The client did not send the thing the server trusts. 404 is about an id. 401 is about identity. Do not put them on one ticket.

### A wrong token is also 401, and it is a different row

If the header is present and the token is not desk-40, the status is still 401. The number is the same. The row is not. On a missing header you say the header was absent. On a wrong token you say the header was there and the value was not in the trusted list. If you write only 401, the developer does not know whether to add the header or to change the value. The second program sends a null header first, then Authorization with a wrong token. Both lines are 401. The token text does not appear in the output. The word `wrong` is in the source for the compare, not for the print.

The first program returns 200 only when the name is Authorization and the token is desk-40. Both conditions are required together. A right name with a wrong token is not 200. A right token with a null name is not 200 either. The order is name first, then value. Reverse that and a null token becomes a message about the wrong header. In this code both paths return 401, and the message is one number. The prose keeps the row name.

### The lesson value is in the source, not on the screen

desk-40 is in the source because the compare needs a value. It is not a production secret. If it were a real key, the file would keep it in git. The lesson value is short and obvious, so nobody copies it and treats it as live. The test still does not print it. The reason is that a print lands in a log. A log gets shared. It is enough to say whether Authorization was present. Write the value only when it is the lesson word and you are teaching it on purpose. The output fence does not contain the value.

The build does not call a server. No socket opens. `allow` takes two strings and returns a number. A real server matches the token against its own store. Here the store is one literal. The result stays the same on every machine.

| | Missing header | Wrong token |
| --- | --- | --- |
| What it is | Authorization never arrived | The name is right and the value is not trusted |
| Syntax | header null, status `401` | token does not match, status `401` |
| When to use | When the request has no header | When the header is present and the value differs |
| Speed or memory | One null check | One `equals`, and the value is not printed |
| Common pitfall | Calling 401 a 500 | Writing the token into the output |

Pick both rows, because the number 401 is the same and the fix is not. On a missing header, add the header. On a wrong value, change the token, and do not print it.

## Example

The first program sends the header Authorization and the lesson token. Before the output, guess whether the line is 200 or 401, and whether the token is printed.

```java LessonAuth.java run
public class LessonAuth {
    static int allow(String headerName, String token) {
        if (headerName == null || !headerName.equals("Authorization")) {
            return 401;
        }
        if (token == null || !token.equals("desk-40")) {
            return 401;
        }
        return 200;
    }

    public static void main(String[] args) {
        // lesson token desk-40 is not printed; it is not a production secret
        System.out.println(allow("Authorization", "desk-40"));
    }
}
```

**Expected output**

```output
200
```

The name is Authorization and the token matches the lesson value, so the line is 200. The token is not in the output. desk-40 is a lesson token, not a production secret. The build does not call a server.

The second program removes the header first, then sends a wrong token. Before the output, guess which number both lines are.

```java AuthReject.java run
public class AuthReject {
    static int allow(String headerName, String token) {
        if (headerName == null || !headerName.equals("Authorization")) {
            return 401;
        }
        if (token == null || !token.equals("desk-40")) {
            return 401;
        }
        return 200;
    }

    public static void main(String[] args) {
        // a missing header is 401, and a wrong token is 401; the token is not printed
        System.out.println(allow(null, "desk-40"));
        System.out.println(allow("Authorization", "wrong"));
    }
}
```

**Expected output**

```output
401
401
```

The first line is a missing header, so it is 401. The second line has the header and the token is not the trusted value, so it is 401 again. The rows differ. The token text is not in the output.

Try it yourself. What number arrives when the header is null? What number arrives when Authorization is present and the token is wrong? Why is desk-40 absent from the output?

:::answer
Both are 401. The first row is a missing header. The second row is a wrong token. The number is the same and the fix is not. The test does not print the token, so the output is only 401. desk-40 is a lesson token, not a production secret.
:::

## Common mistakes

- Calling a missing header a 500. 401 is the client's identity, not a server failure.
- Treating a wrong token and a missing header as one row, only because the number is 401.
- Printing the token with `println`. The test does not print the value.
- Treating desk-40 as a production secret. It is a lesson token.
- Checking the token and skipping the header name. The name must be Authorization.

## Summary

- **Header.** Authorization carries a token the server already trusts.
- **200.** If the name is Authorization and the lesson token matches, the status is 200.
- **401.** A missing header is 401. A wrong token is 401 too.
- **No print.** The test does not print the token value. The output is only the status.
- **Lesson.** desk-40 is a lesson token, not a production secret. The build does not call a server.

The next chapter is Negative API Cases. A request that is bad on purpose expects a 4xx there, not a 200.

## Practice

1. Which status arrives for Authorization and the lesson token, and why is the token absent from the output?

:::answer
The status is 200, because the name is Authorization and the token matches the lesson value. The token is not in the output, because the test does not print it. desk-40 is a lesson token, not a production secret. The compare is in the source, not on the screen.
:::

2. Which statuses arrive for a missing header and a wrong token?

:::answer
Both are 401. The first line has a null header. The second line has the right name and a token that is not the trusted value. The number is the same and the rows differ. Do not call 401 a 500.
:::

## Interview Q&A

:::qa
What does an auth header carry?
---
An auth header carries a token the server already trusts. On this page the name is Authorization. The test does not create a new trust. It checks that the header is present and that the value matches the lesson token. On a match the status is 200. The build does not call a server.
:::

:::qa
Why are a missing header and a wrong token both 401?
---
On a missing header the server cannot identify the request. On a wrong token the header is present and the value is not in the trusted list. Both are client mistakes, so the status is 401, not 500. The number is the same and the fix is not. Write the row name in the report, not only 401.
:::

:::qa
Why does the test not print the token?
---
A print lands in a log, and a log gets shared. The test only needs to know whether the header was present and whether the value matched. The output is 200 or 401. desk-40 is a lesson token, not a production secret, and it is still not written on the screen. The same habit should hold for a real key.
:::

:::qa
Why is desk-40 not a production secret?
---
desk-40 is the lesson token on this page so the compare has a value. It is not a key from a live store. Do not treat it like a real secret in git, and do not write it in the output. If the value were real, it would stay in the file history. The lesson value is short so nobody copies it and treats it as live.
:::
