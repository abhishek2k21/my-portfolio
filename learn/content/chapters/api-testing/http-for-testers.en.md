---
title: "HTTP for Testers"
slug: http-for-testers
section: api-testing
description: "An HTTP response has a status code and a body. 2xx means accepted, 4xx means the client was rejected, and 5xx means the server failed."
tags: ["http", "status"]
code: java
template: concept
---

## Why it matters

A card desk returns id 1 when the card is there, and id 9 tells you nothing if you only read a name. A tester who skips the status code writes the bug report on the wrong side. The status code is the number on the response, and the body is the text that rides with it. 200 means the card was found, 404 means the id is missing, 400 means the name was blank, and 500 means the server failed. Where you'll see this in a real job: the ticket starts with that number, because a missing id and a failed server are different work even when the body is empty.

## Definition

An HTTP response is the answer that comes back after a request. It has two parts: a status code and a body. The status code is a number. The body is the text with it, such as a card name. The English terms are status code and body. The first digit is the family. 2xx means the server accepted the request. 4xx means the client sent something the server rejects. 5xx means the server failed. Tiny example: id 1 is in the list, so the status is 200. Id 9 is missing, so the status is 404. A blank name gets status 400. This page prints those numbers from methods. No socket opens.

## How it works

### Two parts of a response

A response is the answer after a request. The status code is a number. The body is the text with that number, such as a card name. Testers often stop at the body, because a name is easy to see and a number looks small. The reason runs the other way. The number comes first because it stays stable. A body can be long, and the order of fields can change. If id 1 is in the list, the status is 200. If id 9 is not in the list, the status is 404. In both cases the body can be empty. If you read only the body, the two answers look the same. The status says whether the server accepted the request, rejected what the client sent, or failed itself. A report therefore starts with the number.

Do not treat only 200 as accepted. Codes from 200 through 299 are 2xx. A first digit of 2 means the server accepted the request. This page uses 200 because the card is already in the list. The ticket still needs the exact number, because mistakes inside one group can differ. Accepted does not mean every body field is the one you hoped for.

### Why the first digit is a family

Codes from 400 through 499 are 4xx. The client sent something the server rejects. The server read the request and refused it. 404 means the id is not in the list. 400 means the name is blank. Both are 4xx, and the numbers differ so the ticket opens the right file. Codes from 500 through 599 are 5xx. The server failed. Calling that a 400 sends the developer to the form instead of the desk.

The family is the first filter, and the exact code is the second. 200 is found, 404 is missing, 400 is blank, and 500 is the server. The body comes after the number. If a name is still in the body and the status is 404, that name can be an old copy.

### The program decides, and it does not call

The programs do not open a socket. `FoundCard` keeps a small list that holds id 1. A found id returns 200. Id 9 returns 404 after the loop. `BlankName` uses `isBlank`, which is true for an empty string and for spaces only, because a space is not a name. An empty string returns 400, not 404, because the field is present and the letters are not. The numbers live in the methods. The build does not call a server. A real call can change when a host is down, so the lesson would change with it. The model prints the same lines on every machine. A tool that sends a request comes in a later chapter. Do not call a 400 a 500.

One copy of the request is curl. GET reads the path `/cards/1`.

```sh
curl -i https://example.com/cards/1
```

```output
HTTP/1.1 200
{"name":"Meera"}
```

| | 2xx | 4xx | 5xx |
| --- | --- | --- | --- |
| What it is | The server accepted the request | The client sent something the server rejects | The server failed |
| Syntax | `200` for a found card | `404` missing id, `400` blank name | `500` when the desk fails |
| When to use | When the id is in the list | When the id is absent or the name is blank | When the request is fine and the desk breaks |
| Speed or memory | One number, no second call | Do not send the bad body again | A retry spends another call |
| Common pitfall | Treating only `200` as accepted | Calling `404` a server crash | Blaming the client's name |

Pick the exact code from the family that matches the fact. Use 2xx on accept, 4xx on a client mistake, and 5xx on a server failure, because the first digit is the group.

## Example

The first program looks for an id in the list. Before the output, guess which number arrives for id 1, and which number arrives for id 9.

```java FoundCard.java run
public class FoundCard {
    static int statusFor(int id) {
        int[] cards = {1};
        for (int card : cards) {
            if (card == id) {
                return 200;
            }
        }
        return 404;
    }

    public static void main(String[] args) {
        // a found card is 200 and a missing id is 404
        System.out.println(statusFor(1));
        System.out.println(statusFor(9));
    }
}
```

**Expected output**

```output
200
404
```

The first line is 200, because id 1 is in the list. The second line is 404, because id 9 is still missing after the loop. Both numbers are status codes. The body is not printed in this program, so you can see the number on its own. The build does not call a server. The list is data, not a network answer.

The second program looks at a blank name. Before the output, guess whether an empty string prints 200 or 400.

```java BlankName.java run
public class BlankName {
    static int statusFor(String name) {
        if (name.isBlank()) {
            return 400;
        }
        return 200;
    }

    public static void main(String[] args) {
        // a blank name is a client mistake, so the status is 400
        System.out.println(statusFor(""));
    }
}
```

**Expected output**

```output
400
```

An empty string is blank, so the method returns 400. That is not 404. A missing id is a different mistake. A blank name is a client mistake, so the family is 4xx and the exact code is 400. A name with letters would be 200. That line does not run here.

Try it yourself. `statusFor(1)` is followed by `statusFor(9)`, and a blank name sits in a separate method. What number does id 9 get, and what number does an empty name get?

:::answer
Id 9 is not in the list, so the print is 404. An empty name is blank, so the print is 400. 404 is a missing id. 400 is an empty field from the client. Both are 4xx, and the ticket still writes the exact code apart. The build does not call a server.
:::

## Common mistakes

- Reading only the body and skipping the status code, so 200 and 404 look the same.
- Treating only 200 as accepted, when a first digit of 2 means the whole 2xx group is accepted.
- Calling a missing id a 500. 404 is a client mistake, not a server failure.
- Calling a blank name a 404. The field is empty, the id is not missing, so the code is 400.
- Opening a socket on this page. The build does not call a server. The numbers live in the methods.

## Summary

- **Two parts.** A response has a status code and a body, and the report starts with the number.
- **2xx.** A first digit of 2 means the server accepted the request, even if a field is a later question.
- **4xx.** The client sent something the server rejects. A missing id is 404. A blank name is 400.
- **5xx.** The server failed. Do not call a good request a 400, or the developer walks to the form.
- **Model.** The programs look at a small list and a string. The build does not call a server.

The next chapter is Postman Collections. A named list of requests and the order inside a folder come there.

## Practice

1. Which statuses arrive for id 1 and id 9, and why are they not one family?

:::answer
Id 1 gets 200, because the card is in the list. Id 9 gets 404, because the id is still missing after the loop ends. 200 is 2xx, which means accepted. 404 is 4xx, which means a missing id from the client. The families differ, so the tickets differ too.
:::

2. Why is a blank name 400, and not 404 or 500?

:::answer
A blank name is empty. The client sent a field with no letters, so the server rejects it and the code is 400. 404 happens when the id is not in the list at all. 500 happens when the desk itself fails. An empty field is a client mistake.
:::

## Interview Q&A

:::qa
What are the two parts of an HTTP response?
---
An HTTP response has a status code, which is a number, and a body, which is the text with it, such as a card name. The number comes first because it stays stable and the order of the body can change. A report starts with the status. If you read only the body, a found card and a missing id look the same.
:::

:::qa
What do 2xx, 4xx, and 5xx mean?
---
2xx means the server accepted the request. 4xx means the client sent something the server rejects. 5xx means the server failed. The first digit is the family. Write the exact code after that, because 400 and 404 are both 4xx and the mistakes differ.
:::

:::qa
Why is a missing id 404, and not 500?
---
404 means the id is not in the card list. The server read the request and refused it, so this is the client family. 500 happens when the desk itself cannot answer, even if the id is real. Calling a missing id a 500 sends the developer to the wrong place.
:::

:::qa
Which code does a blank name get, and why is that different from 404?
---
A blank name gets 400, because the client sent an empty field. 404 arrives when the id is not in the list at all. Both are 4xx, and the tickets still differ. 400 points at the form field. 404 points at the list of ids.
:::
