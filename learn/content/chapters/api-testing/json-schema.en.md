---
title: "JSON Schema"
slug: json-schema
section: api-testing
description: "A JSON schema names the required fields and their types. A status of 200 can still fail when fee is missing."
tags: ["schema", "json"]
code: java
template: concept
---

## Why it matters

Status 200 can show the name Meera while the fee is still absent. The client will read the fee and stop, because a required field did not arrive. The schema writes the list first: name is text, and fee is a number. An extra city is allowed, and a number in the name field is not. Where you'll see this in a real job: a broken shape hides behind a 200, so the checker looks at fields and types, not only at the status.

## Definition

A JSON schema is the list that names the required fields and their types. The English term is JSON schema. A response can be status 200 and still fail the schema. On this page name and fee are required. Name must be text. Fee must be present. City is extra, so Pune does not change the result. Tiny example: name Meera, fee 40, and city Pune print ok. A missing fee prints `missing fee`. A name whose type is number prints `reject name`. This is a small checker, not the Everit or networknt library.

## How it works

### The required list is written first

A schema is not built by staring at one response. It says first which key must arrive and what type it has. On this page name is required and the type is text. Fee is required and the type is a number, and the sample value is 40. City is not on the required list. If the server adds city, the client does not break, because the client does not rely on that key. That is why program 1 still prints ok with city Pune. Calling an extra field a fail is the wrong schema. Dropping a required field breaks the right schema.

200 does not replace this list. The server can accept the request and forget the fee in the body. The status check stays green. The schema check says `missing fee`. The two checks are different. If you assert only the status, the absent fee slips through. The client later reads that fee as a number and stops on null. The schema brings that stop into the test, before it reaches a user.

### Type is part of the list too

Name is text. If the body sends a number in the name, such as the JSON number 40, that is not text. The checker does not accept it. In the program the type is the word `text` or `number`, because there is no real JSON parser here. If `nameKind` is number, the method returns `reject name`, even when fee 40 is present. That third print sits in the second program so you can see that a missing fee is not the only rule. A wrong type is its own line. Do not give both one word, invalid. The tickets differ: the fee is absent, or the type of name is wrong.

The value 40 is read only when fee is not null. Null means the key is absent. An empty string can be a different case. The missing fee on this page is null, so the absence of the key stays clear. The method looks at fee first, then at the type of name. If fee is null, the result is `missing fee`, and that same call does not go on to the type. The second call sends a number name with a fee, so the type line shows on its own.

### This is not Everit

Everit and networknt are libraries that read a schema file and check a whole body against it. Those jars are not on this page. The checker is one method. It looks at the required fee and the type of name, and it leaves an extra city alone. That is enough to show the idea: 200 does not prove the shape. A real library knows more rules, such as a range on a number. Those rules are not written here. You learn from the small method that required and type are different questions. The build does not call a server. The body is arguments, not JSON from a network.

| | Schema check | Status only |
| --- | --- | --- |
| What it is | Required fields and their types | The number 200 |
| Syntax | name is text, fee is present | `200` |
| When to use | When the client relies on a key | When you only ask about accept |
| Speed or memory | A method over two fields | One integer |
| Common pitfall | Calling extra city a fail | Treating 200 as a schema pass |

Pick the schema check for the shape, because 200 does not bring the fee back. Pick the status when the question is only accept. They are different lines in a report.

## Example

The first program sends name Meera, fee 40, and the extra city Pune. Before the output, guess whether the line is ok or missing.

```java SchemaOk.java run
public class SchemaOk {
    static String check(String name, String nameKind, String fee, String city) {
        if (fee == null) {
            return "missing fee";
        }
        if ("number".equals(nameKind)) {
            return "reject name";
        }
        if (name == null || name.isEmpty()) {
            return "missing name";
        }
        return "ok";
    }

    public static void main(String[] args) {
        // name and fee are required; extra city is allowed
        System.out.println(check("Meera", "text", "40", "Pune"));
    }
}
```

**Expected output**

```output
ok
```

Fee 40 is present, the type of name is text, and the name is Meera. City Pune is not required, so the line is ok. The method does not turn city into a fail. This is a small checker, not Everit or networknt. The build does not call a server.

The second program removes the fee first, then makes the name a number. Before the output, guess the first line, and guess the second line.

```java SchemaMiss.java run
public class SchemaMiss {
    static String check(String name, String nameKind, String fee, String city) {
        if (fee == null) {
            return "missing fee";
        }
        if ("number".equals(nameKind)) {
            return "reject name";
        }
        if (name == null || name.isEmpty()) {
            return "missing name";
        }
        return "ok";
    }

    public static void main(String[] args) {
        // a missing fee fails, and a number is not accepted in the name field
        System.out.println(check("Meera", "text", null, "Pune"));
        System.out.println(check("40", "number", "40", "Pune"));
    }
}
```

**Expected output**

```output
missing fee
reject name
```

In the first call fee is null, so the line is `missing fee`. Even a status of 200 would still be this fail. In the second call the fee is present and the type of name is number, so the line is `reject name`. A number is not accepted in the name field. City is on both calls and does not change the result.

Try it yourself. Fee is null and the name Meera is text. What is the first line? The type of name is number and the fee is 40. What is the second line?

:::answer
The first line is `missing fee`, because the required fee is absent. The second line is `reject name`, because the type of name is number and the schema asks for text. City Pune is extra, so the first program stays ok. This is not Everit or networknt.
:::

## Common mistakes

- Treating status 200 as a schema pass when the fee is missing.
- Calling the extra city a fail when it is not on the required list.
- Treating a number in the name field as text.
- Joining a missing fee and a wrong type into one word.
- Importing Everit or networknt. This is a small method, not those libraries.

## Summary

- **Schema.** It names required fields and their types. Name is text. Fee is a number.
- **200 is not enough.** If the status is 200 and the fee is absent, the result is `missing fee`.
- **Extra.** City is not required. The first program still prints ok with Pune.
- **Type.** A number is not accepted in the name. The second line is `reject name`.
- **Small checker.** This is not Everit or networknt. The build does not call a server.

The next chapter is Auth Headers. A header that carries a token, and 401, come there.

## Practice

1. What is the result for name Meera, fee 40, and city Pune?

:::answer
The result is ok. The name is text and the fee is present. City is extra, so it does not break ok. The schema looks at the required list. It does not treat every key in the body as required.
:::

2. What prints when the fee is missing, and what prints when the name is a number?

:::answer
A missing fee prints `missing fee`. A name whose type is number, with the fee present, prints `reject name`. The lines are different. Status 200 does not turn either of them into ok.
:::

## Interview Q&A

:::qa
What does a JSON schema name?
---
A JSON schema names the required fields and their types. On this page name is text and fee is a required number. City is not on that list, so an extra city stays ok. The schema is not written by staring at a response. It is written first, so a missing field shows up in the test.
:::

:::qa
Why does status 200 not pass the schema?
---
The server can accept the request and forget the fee. The status check stays green. The schema says `missing fee`, because the client relies on that field. The two checks are different. If you assert only 200, the absent fee slips through and the client later stops on null.
:::

:::qa
Why is a number in the name field rejected?
---
The schema keeps the type of name as text. A JSON number is a different type, even when the digits are 40. The method returns `reject name` when `nameKind` is number. The type still fails when the fee is present on that call. A missing fee is a different line. Do not join them into one word.
:::

:::qa
Why is this not Everit or networknt?
---
Everit and networknt read a schema file. Those jars are not on this page. The checker is one method that looks at the fee and the type of name. It leaves an extra city alone. The build does not call a server. The idea is that 200 does not prove the shape.
:::
