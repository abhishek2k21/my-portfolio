---
title: "Negative API Cases"
slug: negative-cases
section: api-testing
description: "A negative case sends a bad request on purpose and expects a 4xx, not a 200. A missing amount and an empty amount are different rows."
tags: ["negative", "validation"]
code: java
template: concept
---

## Why it matters

The happy path shows 200 for an amount of 40. If a bad amount also returns 200, you can call it a pass, because the number looks green. A negative case expects the opposite: a missing amount is 400, an empty amount is also 400 with a different row, and a 200 on a negative amount is a fail. Where you'll see this in a real job: a 200 on bad input moves money, so the expected result is a 4xx, not a success.

## Definition

A negative case is a request sent bad on purpose. The English term is negative case. The expected result is a 4xx, not a 200. The server should reject it. A missing field and an empty field are different rows. Both can have status 400, and the reasons differ. Tiny example: if the amount key is absent, the line is 400. If the amount is `""`, the line is 400 again. If the amount is negative and the server returns 200, the line is fail. The build does not call a server.

## How it works

### Bad on purpose, and the expected result is bad too

A happy case sends good input and asks for 200. A negative case sends bad input and asks for a 4xx. A 200 on bad input is not a success. It is a bug. The server accepted something it should have rejected. That is why the second program says fail for 200 and a negative amount. Pass would mean the status is from 400 through 499. The program does not print that pass line. It prints the fail line, because the question is that 200 cannot save a negative amount.

The 4xx family comes from an earlier idea on this course. Here the exact code is 400, because the validation is on the client's body. 404 is a missing id. 401 is a header. 400 is a field. Do not turn a negative case into a 500. The server did not break. The client sent a bad amount, and the server should answer with a clean reject. A crash is not the expected result. A clean 400 is.

### Missing and empty are different rows

Missing means the key amount is not in the body at all. Empty means the key is present and the value is `""`. Both methods return 400. The number is the same. The code is not. The `missing` method models a key that is absent. The `empty` method looks at the length of the string. If you join them in one if, the ticket cannot say whether the client left the field out or sent an empty string. The fix differs. A left-out field is added on the form. An empty string is rejected after the key is already there.

The program prints two lines, both 400. A reader can think there is no difference. The difference is in the methods, not in the output number. That is why the prose keeps the row name: the first line is missing, the second is empty. Write the name in the report too, not only 400. If you assert only 400, an empty bug looks like a missing bug. The developer looks in the wrong place.

### A negative amount does not ask for 200

The amount `-1` is less than zero. A fee or an amount should not be negative. If the server returns 400, the negative case passes. If the server returns 200, the case fails, because the expected result was a 4xx and the actual result was a 2xx. `check` looks at that first: the amount is negative and the status is 200, so the result is fail. The second branch is pass on a 4xx. `main` runs only the first branch. You see that a green status does not turn the negative row into a pass.

The build does not call a server. The amounts are arguments to the methods. No host accepts or rejects these rows. The model writes a decision you can read. A real server can return a different message. The lesson status stays fixed, so the output does not change.

| | Missing amount | Empty amount |
| --- | --- | --- |
| What it is | The key amount is not there | The key is there and the value is empty |
| Syntax | `missing()` returns `400` | `empty("")` returns `400` |
| When to use | When the client leaves the field out | When the client sends an empty string |
| Speed or memory | One return, no call | One `isEmpty` |
| Common pitfall | Calling both one row | Treating 200 as a pass on a negative amount |

Keep the rows apart, because the number 400 is the same and the fix is not. If a negative amount returns 200, pick fail, because the expected result was a 4xx.

## Example

The first program runs a missing amount and an empty amount. Before the output, guess which number both lines are.

```java AmountRows.java run
public class AmountRows {
    static int missing() {
        return 400;
    }

    static int empty(String amount) {
        if (amount.isEmpty()) {
            return 400;
        }
        return 200;
    }

    public static void main(String[] args) {
        // a missing amount and an empty amount are different rows, both 400
        System.out.println(missing());
        System.out.println(empty(""));
    }
}
```

**Expected output**

```output
400
400
```

The first line is a missing key, so it is 400. The second line is an empty string, so it is 400. The methods differ. The number is the same. The build does not call a server.

The second program looks at 200 on a negative amount. Before the output, guess whether the line is pass or fail.

```java NegativeAmount.java run
public class NegativeAmount {
    static String check(int status, int amount) {
        if (amount < 0 && status == 200) {
            return "fail";
        }
        if (amount < 0 && status >= 400 && status <= 499) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // a negative amount must not come back as 200
        System.out.println(check(200, -1));
    }
}
```

**Expected output**

```output
fail
```

The amount is `-1` and the status is 200. The expected result was a 4xx, so the line is fail. 200 did not turn bad input into a pass. A 400 would make the same method say pass. That call is not here.

Try it yourself. What number arrives when the amount is missing? What number arrives when the amount is empty? If the server returns 200 for a negative amount, what is the result?

:::answer
Missing is 400 and empty is 400. The rows differ and the number is the same. The result for 200 on a negative amount is fail, because the expected result was a 4xx. A green status does not save this row.
:::

## Common mistakes

- Expecting 200 from a negative case, because the other tests ask for 200.
- Joining a missing amount and an empty amount into one row.
- Asserting only 400 and dropping the row name.
- Calling a 200 on a negative amount a pass.
- Calling 400 a 500. Validation is not a server crash.

## Summary

- **Negative.** A request that is bad on purpose expects a 4xx, not a 200.
- **Missing.** If the amount key is absent, the status is 400.
- **Empty.** If the amount is an empty string, the status is 400, and the row is different.
- **Fail.** If the server returns 200 for a negative amount, the result is fail.
- **Model.** Both programs decide in methods. The build does not call a server.

The next chapter is Test Data. Each case brings its own row there, not a shared name.

## Practice

1. Which statuses arrive for a missing amount and an empty amount, and why are the rows different?

:::answer
Both are 400. Missing means the key is not there. Empty means the key is there and the value is an empty string. The fix differs, so the row differs. Only the number is the same.
:::

2. What is the result when a negative amount comes back as status 200?

:::answer
The result is fail. A negative case asks for a 4xx. 200 means the server accepted a bad amount. That is not a pass. The method returns fail on the first branch.
:::

## Interview Q&A

:::qa
What does a negative case expect?
---
A negative case sends a bad request on purpose and expects a 4xx, not a 200. A 200 on bad input is a bug, because the server accepted something it should have rejected. The happy path asks for 200. The negative path asks for a reject. Do not give both one expected result.
:::

:::qa
Why are a missing amount and an empty amount different when both are 400?
---
Missing means the key amount is not in the body. Empty means the key is present and the value is an empty string. The number is the same and the fix is not. A left-out field gets added. An empty string is rejected after the key is already there. If you write only 400, the developer looks in the wrong place.
:::

:::qa
Why is 200 on a negative amount a fail?
---
The amount is less than zero, so the server should return a 4xx. If 200 arrives, the actual result differs from the expected result and the line is fail. A green status does not turn this row into a pass. The method says pass only when the status is from 400 through 499. That call is not printed in this program.
:::

:::qa
Why does this page not send the request?
---
The build does not call a server. The amounts are arguments to the methods. The model writes a decision that stays the same on every machine. A real host can return a different message and the output would change. The lesson 400 and the fail stay fixed, so the row name stays clear.
:::
