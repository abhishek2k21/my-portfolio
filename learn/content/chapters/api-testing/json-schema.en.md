---
title: "JSON Schema"
slug: json-schema
section: api-testing
description: "A JSON schema names the required fields and their types. A body that has a name and no fee still fails the schema."
tags: ["schema", "json"]
code: none
template: concept
---

## Why it matters

Status 200 and the name Meera can both show up, and the fee can still be missing. The client will read the fee as a number and stop on null. An `equalTo` on one path can forget the type, because you wrote only the value. A schema writes the list first: name is a string, and fee is an integer. Where you'll see this in a real job, a broken shape hides behind a 200, so the checker reads fields and types. An interviewer asks why an extra field does not fail.

## Definition

A JSON schema is the document that names the required fields and their types. The English term is JSON schema. The response status can be 200 and the schema can still fail.

On this page `card-schema.json` treats name as a string and fee as an integer. Both are required. `additionalProperties` is true, so an extra city does not break the schema. A small example: the name Meera and the fee 40 match the schema. If the body has only the name and the fee is missing, the schema fails. This is not a hand-rolled key loop. It is `matchesJsonSchemaInClasspath`.

## How it works

### The schema is written before the response

A schema is not built by looking at one body. It says first which key must arrive and what type that key has. The `required` array holds `name` and `fee`. `properties` holds the type of those keys. The type of name is `string`, because the screen needs a word. The type of fee is `integer`, because the amount is added. The string `"40"` is not an integer. If the client adds it as a number, the total goes wrong, so the schema stops that shape in the test.

`additionalProperties` is true because the client does not rely on every new key. If the server adds `city`, such as Pune, the client does not break. Calling an extra key a fail is the wrong list. Keep the required list short: only the keys the next step reads. True means an extra key is allowed. If you set it to false, a body with city fails even when name and fee are right. That is a different contract. In this lesson the extra key is allowed.

200 does not replace this list. The server can accept the request and forget the fee. The status check can stay green. The schema check says the fee is missing. The two checks differ. If you assert only the status, the missing fee slips through. If you write only `body("name", equalTo("Meera"))`, the fee can stay absent, because that line does not look past the name. The schema matches the whole body to the list.

### A classpath file, not a loop

`body(matchesJsonSchemaInClasspath("card-schema.json"))` reads the file from the test classpath. In Maven that file is `src/test/resources/card-schema.json`. The name must match the method argument. If you keep it in the wrong folder, the matcher does not find the file and the test fails on file-not-found, not on the shape. The static import is `io.restassured.module.jsv.JsonSchemaValidator.matchesJsonSchemaInClasspath`. That class comes from `json-schema-validator` 5.5.0, which is already in the pom from the REST Assured chapter. Do not pin a different version.

A hand-rolled loop looks only at the key name. If the fee key is present and the value is the text `"40"`, the loop can call it a pass. The schema asks for an integer, so the text fails. The loop forgets the type. The schema keeps the type in the list. That is why the main example is not a loop. The matcher matches the schema file to the body. Do not write the keys as Java `if` statements when the file already holds required and type.

A missing fee and a wrong type are different tickets. On missing, `required` breaks, because fee is in the array and the key is not in the body. On a wrong type, `properties.fee.type` breaks, because the key is present and the value is not an integer. Do not give both one word, invalid. The sample on this page shows a missing fee, so the required fail stays clear. The name Meera does not stop that fail. An extra city does not stop it either, because an extra key does not bring a required key back.

### Status does not take the place of the schema

A schema does not read the status code. It reads the shape of the body. You can keep `statusCode(200)` on the same `then()` when you need both questions. The schema alone does not say the server accepted the request. The status alone does not say the fee is an integer. The previous chapter kept the number and the path apart. Here the list keeps the types of those paths in one file, so each test does not repeat its own `equalTo`.

Do not turn the file into a copy of one response. Today's body can have city and tomorrow's body can omit it. The schema keeps required stable. If you save a sample JSON in place of the schema, city becomes required and the next response without city fails. `additionalProperties` true stops that lie. The required array holds only name and fee.

| | Schema file | equalTo on name only |
| --- | --- | --- |
| What it is | A list of required keys and their types | One value at one path |
| Syntax | `matchesJsonSchemaInClasspath("card-schema.json")` | `body("name", equalTo("Meera"))` |
| When to use | When many fields and types belong together | When one value needs an exact match |
| Speed or memory | One file, one matcher for the whole body | One path, and the rest of the body is unseen |
| Common pitfall | Turning an extra city into a required key | Letting a missing fee pass |

Pick the schema for the shape, because a missing fee and a wrong type are both caught from the file. Pick `equalTo` for an exact match of one value. Both can sit on one `then()`.

## Example

The schema file keeps name as a string, fee as an integer, and extra keys allowed.

```json
{
  "type": "object",
  "required": ["name", "fee"],
  "properties": {
    "name": { "type": "string" },
    "fee": { "type": "integer" }
  },
  "additionalProperties": true
}
```

The check matches that classpath file to the whole body. The file name is `card-schema.json`.

```java
import static io.restassured.RestAssured.given;
import static io.restassured.module.jsv.JsonSchemaValidator.matchesJsonSchemaInClasspath;

import org.junit.jupiter.api.Test;

class CardSchemaTest {
    @Test
    void bodyMatchesCardSchema() {
        given().baseUri("https://example.com")
            .when().get("/cards/1")
            .then().body(matchesJsonSchemaInClasspath("card-schema.json"));
    }
}
```

The body below is a sample, and this page does not call a server. This body is missing fee. The name is Meera. The schema fails on this body.

```json
{
  "name": "Meera"
}
```

```output
1 expectation failed.
Response body doesn't match expectation.
Expected: the content to match the given JSON schema.
error: object has missing required properties (["fee"])
missing: ["fee"]
```

Fee is in `required`, and fee is not in the body, so the keyword required fails. A right name does not save this line. `additionalProperties` true allows city, and it does not stand in for fee. There is no hand-rolled loop here. The matcher reads the schema file.

Try it yourself. The body is `{"name":"Meera","fee":40,"city":"Pune"}`. Does the schema pass or fail, and what changes when fee is absent?

:::answer
City is extra and `additionalProperties` is true, fee is an integer, and name is a string, so the schema passes. If fee is absent, required fails, even when city is present. An extra key does not repair a missing fee.
:::

## Common mistakes

- Treating status 200 as a schema pass when fee is missing.
- Calling an extra city a fail when `additionalProperties` is true.
- Treating the fee string `"40"` as an integer.
- Keeping the schema file outside `src/test/resources`, so the classpath cannot find it.
- Writing a hand-rolled loop over keys and skipping the type check.

## Summary

- **Schema.** A document of required fields and their types. Name is a string, and fee is an integer.
- **Matcher.** `matchesJsonSchemaInClasspath("card-schema.json")` matches the whole body to the classpath file.
- **Extra.** `additionalProperties` is true, so city still passes.
- **Missing fee.** A body with only the name fails on required.
- **Not a loop.** The type lives in the file. A key name alone does not prove the shape.

The next chapter is Auth Headers. The Authorization header and 401 come there.

## Practice

1. Which types does `card-schema.json` give name and fee, and why does an extra city pass?

:::answer
Name is a string and fee is an integer. Both are in `required`. `additionalProperties` is true, so city passes even though it is not in the required list. An extra key fails when that flag is false.
:::

2. The body is only `{"name":"Meera"}`. What does the schema say?

:::answer
The schema fails, because fee is required and the body has no fee. The message shows a missing fee. The name Meera does not stop this fail. Status 200 does not turn this shape into a pass either.
:::

## Interview Q&A

:::qa
What does a JSON schema name?
---
A JSON schema names the required fields and their types. On this page name is a string and fee is an integer. Both are required. `additionalProperties` is true, so an extra city does not fail. A schema is not written by looking at a response. It is written first, so a missing field shows up in the test.
:::

:::qa
Where does `matchesJsonSchemaInClasspath` read the file?
---
It reads `card-schema.json` from the test classpath. In Maven the file is `src/test/resources/card-schema.json`. The class is `io.restassured.module.jsv.JsonSchemaValidator`, and the jar is `json-schema-validator` 5.5.0. In the wrong folder the test fails on a missing file before it fails on the shape. The matcher matches the whole body to that file.
:::

:::qa
Why does a missing fee fail when the name is Meera?
---
Fee is in the `required` array. The sample body has only the name. The keyword required breaks, and the message writes a missing fee. The type of name can be a correct string. One right field does not take the place of another required key. Status 200 does not prove the shape of the body.
:::

:::qa
Why is a hand-rolled key check not a schema?
---
A loop can see that the fee key is present, and it can call a pass even when the value is the text `"40"`. The schema asks for an integer, so the text fails. Type and presence are different questions. The file keeps both in one place. A Java `if` leaves that list unfinished when you compare only the key name.
:::
