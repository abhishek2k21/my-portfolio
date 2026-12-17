---
title: "Status and Body"
slug: status-and-body
section: api-testing
description: "Status and body are two checks on one response. A status of 200 with state draft still fails the assert that expects paid."
tags: ["status", "body"]
code: none
template: concept
---

## Why it matters

Status 200 looks green on its own, and the body state can still be draft. The server accepted the request, but the card is not paid yet. If you assert only the number, the wrong state becomes a pass. The name Meera and the fee 40 are facts in that same response. Where you'll see this in a real job, a wrong state hides behind a 200, so the ticket writes the number first and then the field. An interviewer asks why 200 is not the whole pass.

## Definition

A status check and a body check are two questions on one response. The English terms are status check and body check. The status is a number. The body is the fields. Each field has its own expected value.

A small example asks for status 200 on card 1, asks for the name Meera, and asks for the fee 40. All three are written on one `then()`. A second chain asks for the state `paid`. The sample body has the state `draft`, so that assert fails. 200 did not save the wrong state. The number is the first question. The field is the second question.

## How it works

### Two questions, one response

One response holds two questions. The first question is whether the server accepted the request. The answer is the status. The second question is whether the field inside is the one the client relies on. The answer is the body. 200 is a yes to the first question. It is not a yes to the second. A paid card can have status 200, the name Meera, and the fee 40. A draft card can still have status 200, because the server read the request and did not reject it. The state is `draft` and the expected state is `paid`. The case fails.

If you write only `statusCode(200)`, draft becomes a pass. That is the bug the second chain shows. The first chain asks for three facts: the number 200, the name Meera, and the fee 40. The fee is a JSON number, not text. `equalTo(40)` asks for the number 40. The string `"40"` does not pass that matcher, because the type differs. The type itself is the topic of the next schema chapter. Here it is enough that the fee matcher matches a number.

### Each path keeps its own matcher

`body("name", equalTo("Meera"))` looks only at the path `name`. `body("fee", equalTo(40))` looks only at the path `fee`. The calls stay apart because the fail message writes the name of that path. If you `equalTo` the whole body as one long string, a change in field order fails the test even when the facts stay the same. If the server adds a new field, the whole string breaks again. The path name stays stable. An index does not. You do not read the name with `body("[0]")` when you already know the object's key.

Two `body` calls chain on one `then()`. If the first fails, the second can still appear in the report, because REST Assured collects the remaining expectations too. Do not read only the first line. If the fee is wrong and the name is right, the message shows fee. If the name is wrong, the message shows name. One word, invalid, hides both, so copy the path into the report.

Do not join the status to the body in one string. 200 is not a field. Check it with `statusCode`. Check the body fields with `body`. If you mix the number and the JSON on one line, you will read 200 as a name. In a report, keep the status as the first line. Keep the fields on the next lines. A reader can tell which check belongs to which part.

### Draft fails the assert that expects paid

The second chain writes `body("state", equalTo("paid"))` next to status 200. The sample body has `name` Meera, `fee` 40, and `state` draft. The status assert can pass. The name is not in this chain. The state assert fails, because draft is not paid. The sample result is a failed assertion. That is not a bug in the test. The test caught a bug in the product. Expected was paid. Actual is draft. A green status does not turn this row into a pass.

State and name are different fields. Meera can be right while draft is still wrong. The fee 40 can be right while state remains its own question. That is why three passes on the first chain do not pass the second chain. The second chain keeps a different expected value. Join the two chains in one test only when that one response must include state as well. In this lesson they stay apart so that 200 plus the right name, and 200 plus the wrong state, both stay visible.

A missing key is a different fail. If the body has no `state` at all, the path matcher does not find the value paid and it fails. Draft means the key is present and the value is wrong. Missing means the key is absent. The tickets differ. The sample on this page shows draft, not a missing key, so that 200 plus a wrong value stays clear. A developer should see that the value must change, not that the key must be added.

| | Status check | Body check |
| --- | --- | --- |
| What it is | A compare of the response number | A compare of one JSON path |
| Syntax | `statusCode(200)` | `body("name", equalTo("Meera"))` and `body("fee", equalTo(40))` |
| When to use | When you ask whether the request was accepted | When you ask whether the field is right |
| Speed or memory | One integer compare | One matcher per path, not the whole string |
| Common pitfall | Treating 200 as the whole pass | Comparing the whole body as one string |

Pick both checks. Do not pick only the status, because a 200 with state draft still fails the assert that expects paid. Do not pick only the body, because a 500 can arrive with an old name.

## Example

The first chain asks for three facts. The status is 200, the name is Meera, and the fee is 40. Guess whether the chain passes when all three match.

```java
import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.equalTo;

import org.junit.jupiter.api.Test;

class PaidCardTest {
    @Test
    void nameAndFee() {
        given().baseUri("https://example.com")
            .when().get("/cards/1")
            .then().statusCode(200)
                .body("name", equalTo("Meera"))
                .body("fee", equalTo(40));
    }
}
```

The result below is a sample, and this page does not call a server.

```output
status 200
name Meera
fee 40
```

`statusCode(200)` reads the number. The first `body` matches the path `name` to Meera. The second `body` matches the path `fee` to the number 40. If all three pass, the method passes. State is not in this chain, so draft does not break this method.

The second chain asks for the state paid. The sample body has the state draft. Guess whether it passes or fails.

```json
{
  "name": "Meera",
  "fee": 40,
  "state": "draft"
}
```

```java
import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.equalTo;

import org.junit.jupiter.api.Test;

class DraftStateTest {
    @Test
    void stateShouldBePaid() {
        given().baseUri("https://example.com")
            .when().get("/cards/1")
            .then().statusCode(200)
                .body("state", equalTo("paid"));
    }
}
```

```output
1 expectation failed.
JSON path state doesn't match.
Expected: paid
  Actual: draft
```

Status 200 can arrive with that sample body. `equalTo("paid")` does not accept draft, so the assertion fails. The name Meera and the fee 40 do not stop this fail, because this chain does not read those paths. The path of the fail is `state`. Expected is paid. Actual is draft.

Try it yourself. The status is 200, the name is Meera, the fee is 40, and the state is draft. What does the first chain do, and what does the second chain do?

:::answer
The first chain passes, because it reads the status, the name, and the fee, not the state. The second chain fails, because `body("state", equalTo("paid"))` does not match draft. 200 can be the same in both. The body question stays separate.
:::

## Common mistakes

- Calling `statusCode(200)` a pass when the state is draft.
- Using `equalTo` on the whole JSON string, so a field order change breaks the test.
- Matching the fee to the string `"40"` when the body holds the number 40.
- Joining status and body on one line, then reading 200 as a field.
- Treating the failed assertion as a mistake in the test when expected was paid and actual was draft.

## Summary

- **Two checks.** The status is a number and the body is JSON paths. Each has its own expected value.
- **Three facts.** The first chain asks for status 200, the name Meera, and the fee 40 together.
- **Draft.** The second chain asks for state paid, the sample body has draft, and the assertion fails.
- **Path.** Each `body` call keeps one path name, not the order of the whole string.
- **200 is not enough.** A green status does not turn a wrong state into a pass.

The next chapter is JSON Schema. Required fields and their types are checked from a schema file there.

## Practice

1. Which three facts does the first chain ask for?

:::answer
Status 200, the name Meera, and the fee 40. `statusCode(200)` reads the number. `body("name", equalTo("Meera"))` reads the name. `body("fee", equalTo(40))` reads the numeric fee. State is not in this chain.
:::

2. The sample body has state draft and the chain asks for `equalTo("paid")`. What is the result?

:::answer
The assertion fails. The message names the path `state`, shows expected paid, and shows actual draft. Status 200 does not stop this fail. The name Meera and the fee 40 do not stop it either, because this assert does not read them.
:::

## Interview Q&A

:::qa
Why are status and body separate checks?
---
The status says whether the server accepted the request. The body says whether a JSON path matches the expected value. 200 can be a yes to the first question and still a no to the second. A 200 with state draft is a fail when paid was expected. One assert cannot hide both questions.
:::

:::qa
Why does the assertion fail when the state is draft?
---
The second chain writes `body("state", equalTo("paid"))`. The sample body keeps the state draft. Paid and draft are different values, so the matcher fails. Status 200 can arrive with that body. A green number does not turn a wrong field into a pass. The fail shows a bug in the product.
:::

:::qa
Why not compare the whole body as one string?
---
A server can change field order and can add a new field, while the name and the fee stay the same. `equalTo` on the whole string fails on that order. `body("name", ...)` and `body("fee", ...)` read by path. The fail message writes the name of that path. Reading by index is weak, because the index can change.
:::

:::qa
Why is the fee 40 not a string?
---
In the sample body the fee is the JSON number 40. `equalTo(40)` asks for that number. The string `"40"` has a different type, so the number matcher does not pass it. Status 200 does not repair the type. The message for the path `fee` says which value arrived. Write the actual number in the report, not text in quotes.
:::
