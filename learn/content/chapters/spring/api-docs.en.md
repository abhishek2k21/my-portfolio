---
title: "OpenAPI docs"
slug: api-docs
section: spring
description: "OpenAPI records the path, the method, and the required field. Swagger UI draws that document. The document is not the server."
tags: ["openapi", "swagger", "contract"]
code: java
template: concept
---

## Why it matters

Another team cannot check your method until the path, the HTTP method, and the required field sit in one file. A person reads a README paragraph, and the word required can fall out of it with no tool noticing. Swagger UI turns that file into a form, and the drawing is not proof of the running server. An interviewer wants the gap between the contract and the method. Where you'll see this in a real job: GET `/cards` says name is required, a blank name is 400, and Meera is 200.

## Definition

OpenAPI is a document a machine can read. It records the path, the HTTP method, and the required fields. The English name for this document is an OpenAPI contract. Swagger UI draws that same document on a page. The document is not the running server. The server is the method that runs on a request. Change the file and leave the method, and the drawing stays old.

Tiny example: the contract says `GET /cards`, and the field `name` is required.

## How it works

### Three facts live in the file

The contract locks three things. The path is `/cards`. The HTTP method is GET. The field `name` is required. The JSON below is a small OpenAPI `3.0.3` document. It is not a response from a running server. It is the text a tool reads.

```json
{
  "openapi": "3.0.3",
  "info": { "title": "Cards", "version": "1" },
  "paths": {
    "/cards": {
      "get": {
        "parameters": [
          { "name": "name", "in": "query", "required": true, "schema": { "type": "string" } }
        ],
        "responses": { "200": { "description": "one card" } }
      }
    }
  }
}
```

`openapi` names the version. Under `paths` sits `/cards`. `get` is the HTTP method. Inside `parameters`, `name` is on the query and `required` is true. A tool can reject a call that omits name. A README line that says the name is needed can be edited, and no parser catches the loss. Program 1 prints those two facts: `GET /cards`, then `name required`. It does not serve the file on a socket.

Program 2 applies that required rule to two names. An empty string is 400. `Meera` is 200. Those are the same numbers the validation chapter prints for a blank name and a real name. The reason here is the contract. The annotation on the running method lives in the validation chapter. This chapter does not write that annotation again. If the document says name is required and the method does not check, the UI still shows required and the server can still return 200. That gap is the bug.

### Swagger UI is a drawing

`springdoc-openapi` publishes the document, often at `/v3/api-docs`. Swagger UI reads that file and draws a form. The real annotations on a method are `io.swagger.v3.oas.annotations.Operation` and `@Parameter(required = true)`. They are not imported here, because the program is plain JDK and no server starts.

The drawing is only as true as the file. Delete the method and leave the document, and the UI still lists GET `/cards`. Add a check in the method and leave the document old, and the UI shows name as optional while the server can return 400. The try button on the UI is a real call. These programs do not press it. They print the contract line and the status the rule would give.

### A README, a document, and a page

A README is one paragraph. The words can move. OpenAPI is the contract another program can read. Swagger UI is a picture of that contract. The picture does not run the method. Do not open the UI and say the server does what the form shows. The proof is that the required field in the document and the check in the method both name `name`.

| | README paragraph | OpenAPI document | Swagger UI |
| --- | --- | --- | --- |
| What it is | A paragraph for a person | A machine reads path, method, and field | The page of that document |
| Syntax | plain lines | `openapi` `3.0.3` JSON | a page that reads the JSON |
| When to use | A story for one person | Another program must check | You want to look at the contract |
| Performance or memory | No parse | A small JSON file | It draws the file and does not run the method |
| Common pitfall | required falls out and no tool sees it | The file drifts from the method | Treating the drawing as the server |

Which one should you pick? Pick the OpenAPI document for another program because the path, the method, and the required field are written there, keep the README for the human story, and open Swagger UI only to look.

## Example

Two lines of the contract. Guess them before the output.

```java ReadContract.java run
public class ReadContract {
    public static void main(String[] args) {
        // the contract records method, path, and that name is required
        String method = "GET";
        String path = "/cards";
        boolean nameRequired = true;
        System.out.println(method + " " + path);
        System.out.println(nameRequired ? "name required" : "name optional");
    }
}
```

**Expected output**

```output
GET /cards
name required
```

The first line is the method and the path. The second line is the required field. `nameRequired` is true, so the optional line is not printed. This print is the facts of the document. No port opens, and Swagger UI is not drawn here.

Now a blank name, then Meera. Guess both statuses.

```java NameStatus.java run
public class NameStatus {
    public static void main(String[] args) {
        // a blank name fails the contract; Meera passes it
        System.out.println(status(""));
        System.out.println(status("Meera"));
    }

    static int status(String name) {
        if (name == null || name.isBlank()) {
            return 400;
        }
        return 200;
    }
}
```

**Expected output**

```output
400
200
```

An empty string is blank, so the status is 400. `Meera` has letters, so the status is 200. This rule is what the document says with `name` required. It is not a status code from a live server. The method `status` returns a number, and `main` prints it. Spaces are blank too, because `isBlank` fails them as well. This program sends an empty string.

Try it yourself. The document says name is required, and the method does not check. What does the UI show, and what can the server return?

:::answer
The UI shows required, because it reads the document, not the method. The server can return 200 when the method lets a blank name through. The document and the method can disagree. The proof is that both call `name` required. The drawing alone does not make the server return 400.
:::

## Common mistakes

- Treating a README line as the contract. A tool does not read that paragraph as a required field.
- Believing Swagger UI means the method exists. The UI draws the file.
- Writing name as required in the document and adding no check in the method. The UI shows required, and the server can return 200.
- Adding the check in the method and leaving the document old. The UI shows optional, and the server can return 400.
- Treating these prints as a live HTTP call. No server starts here.

## Summary

- **Contract.** OpenAPI writes the path, the HTTP method, and the required field in one file.
- **Machine.** Another program can read that JSON. A tool does not read a README paragraph.
- **Drawing.** Swagger UI turns the document into a form and does not run the method by itself.
- **Gap.** The document and the method can disagree. The UI keeps showing the old file.
- **Name.** A blank name is 400 on this rule, and Meera is 200, with no live server.

The next chapter is API versioning.

## Practice

1. What does `ReadContract` print, and why is that not a server response?

:::answer
The first line is `GET /cards`. The second line is `name required`. Both are facts of the contract, because `nameRequired` is true. No socket opens and no UI is drawn. The OpenAPI JSON keeps those same facts as a file. The print is a short reading of that file.
:::

2. What does `NameStatus` print for a blank name and for Meera?

:::answer
First `400`, then `200`. An empty string fails `isBlank`, so the status is 400. `Meera` has letters, so the status is 200. This is the same required rule the document states for name. The number is a print from `main`, not an HTTP status from a running server.
:::

## Interview Q&A

:::qa
What does an OpenAPI document lock?
---
It locks the path, the HTTP method, and the required fields. In this chapter the path is /cards, the method is GET, and name is required. The JSON is openapi 3.0.3, and it is not a response from a running server. Another program can read that file and check a call. A README paragraph is not the same lock, because the words can fall out.
:::

:::qa
Why is Swagger UI not the server?
---
Swagger UI reads the OpenAPI file and draws a form. springdoc-openapi often serves that file at /v3/api-docs. If the method is gone and the file remains, the UI still shows the old GET. The try button can be a real call. The programs in this chapter do not press that button. They print the contract line and the status of the rule.
:::

:::qa
What do blank-name 400 and Meera 200 say here?
---
They are the result of the contract's required name. An empty string fails, so the status is 400. Meera passes, so the status is 200. The validation chapter prints those same numbers for a blank name and a real name. The annotation is not written again here. The print is a method return, not a packet from a live server.
:::

:::qa
What do you see when the document says required and the method does not check?
---
Swagger UI reads the document, so name shows as required. The server runs the method, so it can return 200 when the check is missing. That gap is the bug. The proof is that the document and the method both call name required. The UI alone does not change the method.
:::
