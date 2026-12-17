---
title: "Postman Collections"
slug: postman-collections
section: api-testing
description: "A collection is a named list of requests. A folder groups one job, and the order in the folder is the order you run."
tags: ["postman", "collection"]
code: java
template: concept
---

## Why it matters

Three requests get lost in separate files when they do not share one name. Create, read, and delete are one card job, and delete can still run first if nobody writes the order. A collection is the name of that list, and a folder keeps that one job together. The order in the folder is the order you run, because a runner walks from top to bottom. Where you'll see this in a real job: a delete that sits before create has no card to remove, so the check says reject.

## Definition

A collection is a named list of requests. The English term is collection. A folder is a group inside that list for one job. On this page the collection is named desk-cards, and the folder is named cards. The folder holds three requests: create, then read, then delete. The order is the order you run. If delete sits before create, the result is reject, because the card does not exist yet. Tiny example: the first line is create, the second is read, and the third is delete. The second program places delete first and prints reject. This list is a model. The Postman window does not open here.

## How it works

### A name gives the list a home

Without a name, three requests are three separate notes. The next tester cannot tell that they are one job. The collection name desk-cards binds them into one list. The name comes from the behaviour, not from request1, because request1 does not say whether a card is created or removed. Create makes the card. Read reads that card. Delete removes that card. The three names sit in one folder, because all three are one job. A second job, such as login, needs its own folder. If you mix two jobs in one folder, the order stops meaning anything. A reader cannot tell which line belongs to which job.

A collection is not a test plan. A plan says which folder this round will run. A collection is the requests. Do not give both ideas one word. Do not paste the whole JSON into the plan. The name is enough. The JSON below is the shape, not a run. The build does not call a server.

### Folder order is run order

A runner reads a folder from top to bottom. There is no hidden sort. The first name in the array runs first. Writing create, read, delete is writing the order. Read comes after create, because the id comes from create. Delete is last, because the card has to exist before it can be removed. If you drag delete to the top, the next run deletes first. There is no card to remove. The check looks at two names. If the first is delete and the second is create, the method returns reject. That is not a network answer. It is a decision about order, and it stays the same on every machine.

On the right order the method can return ok. The program does not print that line, because the question is the wrong order. Expect ok when create comes first. Expect reject when delete comes first. Both results live in one method, so the rule stays in one place. The output shows only reject, because that is the call that runs.

### The JSON shape is an example, not a call

The JSON below is a small collection shape. `info.name` is the name of the list. The outer `item` is the folder. The three inner `name` fields are the requests. That is the order written in the file. Postman does not import this file here, and the build does not call a server. The shape is here so you can see the name and the order in a file, not only in a Java array. The check on a response comes in a later chapter. Here you have the home, not the check.

One saved request does not remember an order. Save create alone, read alone, and delete alone, and the next person can run any of them first. The folder exists because the sequence of the three calls stays written in one place. When the sequence breaks, the next case cannot see the card from the first case. That is why delete first is reject. The collection name desk-cards only calls the list. It does not say whether the card was created. The name is for finding the list. The order is for running it. Do not write both jobs on one line, or a reader treats the name as the result.

```json
{
  "info": {
    "name": "desk-cards"
  },
  "item": [
    {
      "name": "cards",
      "item": [
        { "name": "create" },
        { "name": "read" },
        { "name": "delete" }
      ]
    }
  ]
}
```

The read request has its own shape. The method is GET and the url is card 1.

```json
{
  "name": "read",
  "request": {
    "method": "GET",
    "header": [],
    "url": {
      "raw": "https://example.com/cards/1",
      "protocol": "https",
      "host": ["example", "com"],
      "path": ["cards", "1"]
    }
  }
}
```

| | Collection | Folder |
| --- | --- | --- |
| What it is | A named list of requests | The requests for one job |
| Syntax | `info.name` desk-cards | create, read, delete inside |
| When to use | When the whole list needs a name | When one job needs an order |
| Speed or memory | One small JSON file | Three names, with the order written |
| Common pitfall | Treating the name as the check | Placing delete before create |

Pick the folder when order matters, because the folder order is the run order. The collection is the name of the list, not the check.

## Example

The first program prints the three names in the folder. Before the output, guess which name comes first, and which name comes last.

```java RequestNames.java run
public class RequestNames {
    public static void main(String[] args) {
        // a folder runs create, then read, then delete
        String[] names = {"create", "read", "delete"};
        for (String name : names) {
            System.out.println(name);
        }
    }
}
```

**Expected output**

```output
create
read
delete
```

The first line is create, because the card is made first. The second is read, because the id comes after create. The third is delete, because the card is removed later. The array order is the run order. The build does not call a server.

The second program places delete before create. Before the output, guess whether the line is ok or reject.

```java DeleteFirst.java run
public class DeleteFirst {
    static String check(String first, String second) {
        if (first.equals("delete") && second.equals("create")) {
            return "reject";
        }
        return "ok";
    }

    public static void main(String[] args) {
        // delete before create has no card to remove
        System.out.println(check("delete", "create"));
    }
}
```

**Expected output**

```output
reject
```

The first name is delete and the second is create, so the method returns reject. There is no card to remove yet. The right order would be create, then delete, and that call is not here. The Postman window did not open.

Try it yourself. The folder order is delete, then create. What does the check print, and what does the rule say when create comes first?

:::answer
If delete comes first, the print is reject, because the card was never created. If create comes first, the same method returns ok, because delete has a card to remove. The program runs only the reject call. The build does not call a server.
:::

## Common mistakes

- Treating the collection name as a test. The name is the list, not a status check.
- Putting delete at the top of the folder and still expecting a pass.
- Naming requests request1 and request2, because the name does not say the job.
- Treating the JSON as a live run. It is a shape. Postman does not run here.
- Mixing two jobs in one folder, so the order stops meaning anything.

## Summary

- **Collection.** It is a named list of requests. On this page the name is desk-cards.
- **Folder.** A folder groups one job. The cards job holds three requests.
- **Order.** Folder order is run order. Create, then read, then delete.
- **Reject.** If delete comes before create, there is no card, so the check says reject.
- **Shape.** A small JSON shows the name and the order. The build does not call a server.

The next chapter is Postman Tests. A script check for status and name on the request comes there.

## Practice

1. In what order do the three folder names print, and why is read in the middle?

:::answer
The order is create, read, delete. Create makes the card. Read reads that card, so it sits in the middle. Delete is last, because the card has to exist first. The array order is the run order.
:::

2. What prints when delete comes before create, and why?

:::answer
The print is reject. Delete needs a card to remove, and create has not run yet. The method compares two names. This is not a server answer. The build does not call a server.
:::

## Interview Q&A

:::qa
What is a Postman collection?
---
A collection is a named list of requests. On this page the name is desk-cards. It is not a test plan, and it is not a status check. A plan says which folder this round will run. A collection holds the requests you call by one name.
:::

:::qa
How does a folder group one job?
---
A folder keeps the requests for one job together. The cards folder holds create, read, and delete. A second job needs its own folder. If you mix two jobs in one folder, the order stops meaning anything, because a reader cannot tell which line belongs to which job.
:::

:::qa
Why is folder order the run order?
---
A runner reads the list from top to bottom. There is no hidden sort. Create is first because the card is made. Read comes later because the id comes from create. Delete is last because the card has to exist first. If delete moves to the top, the next run deletes first.
:::

:::qa
Why does the request JSON write the method and the url?
---
The folder name calls the list. It does not say the call is GET or that the path is `/cards/1`. The method and the url stay inside the request, so the next person can read the same card. The name read is not enough, because a name does not state the behaviour.
:::
