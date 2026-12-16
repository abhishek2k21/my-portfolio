---
title: "Status and Body"
slug: status-and-body
section: api-testing
description: "Status and body are two checks. A status of 200 with a state other than paid is still a fail."
tags: ["status", "body"]
code: java
template: concept
---

## Why it matters

Status 200 looks green on its own. If the body state is draft, the card is not paid yet, and you can still call it a pass. There are two checks. The number says the server accepted the request, and the body says the id is 1 and the state is paid. Where you'll see this in a real job: a wrong state hides behind a 200, so the ticket writes both lines, the number and then the field.

## Definition

Status and body are two checks on one response. The English terms are status check and body check. The status is a number. The body is the fields. Each has its own expected value. If the status is 200 and the state is not paid, the case fails. Tiny example: the body `id=1;state=paid` prints 200, 1, and paid. If the state is draft and the status is 200, the line is fail. This page reads fields by key. The build does not call a server.

## How it works

### Two questions, one response

One response holds two questions, not one. The first question: did the server accept the request. The answer is the status. The second question: is the field inside the one the client relies on. The answer is the body. 200 is a yes to the first question. It is not a yes to the second. A paid card has status 200, id 1, and state paid. A draft card can still have status 200, because the server read the request and did not refuse it. The state is draft, and the expected state is paid. The case fails. If you assert only the number, draft becomes a pass. That is the bug this page shows.

Id and state live in one string, split by a semicolon. The key is before `=`, and the value is after it. `id=1` yields the id and 1. `state=paid` yields the state and paid. If the order in the body changes, the loop still searches by key, not by position. An assert on position is weak, because a server can change field order and the facts stay the same. The key name stays stable. The index does not.

### A wrong state does not save a 200

`PaidBody` prints three lines: 200, then the id, then the state. The 200 is not a field pulled out of the body. In this model the status is its own value and the body is its own string. Do not join them into one string, or you will read the number as a field. In a report the first line is the status. The next lines are the body. A reader can tell which check belongs to which part.

`DraftBody` takes status 200 and state draft. Pass means the status is 200 and the state is paid. Draft is not paid, so the result is fail. Both conditions sit in one if. The status is true and the state is false, so the whole if is false. The check does reach the state, because the status matched. The result is still fail. You cannot say that 200 was enough. The message is fail. The word draft is not in the output, because the question is the result. The prose names the state as the reason.

A wrong name is the same rule. A 200 does not turn a wrong field into a pass. The field in this program is the state. If the name were Asha where Meera was expected, the result would still be fail. A later chapter will talk about field types. Here the point is that status and body are two checks.

### A missing key and a wrong value differ

If the key `state` is not in the body at all, the loop returns an empty string. An empty string is not paid, so the body check fails. That is a missing key. Draft is a wrong value. Both fail, and the reasons differ. On a missing key you say the key is absent. On draft you say the value is not the expected one. One word, invalid, hides both. The second program shows draft, not a missing key, so that 200 plus a wrong value stays clear. When the parser does not find a key it returns `""`. It does not crash. A crash would stop the next line. An empty value lets the next check run.

The build does not call a server. The body is a string written inside `main`. There is no JSON library. Split is enough, because the lesson body is small and fixed. On a larger body the loop is the same: find the key, take the value, compare it with expected. A library hides that loop. You have already seen the loop.

| | Status check | Body check |
| --- | --- | --- |
| What it is | A compare of the number | A compare of a field |
| Syntax | `200` | `id=1` and `state=paid` |
| When to use | When you ask whether the request was accepted | When you ask whether the field is right |
| Speed or memory | One integer compare | A small loop over keys |
| Common pitfall | Treating 200 as the whole pass | Comparing the whole body as one string |

Pick both checks. Do not pick only the status, because a 200 with state draft is still a fail. Do not pick only the body, because a 500 can carry an old name that would look like a pass.

## Example

The first program prints the status and two fields. Before the output, guess the three lines.

```java PaidBody.java run
public class PaidBody {
    static String field(String body, String key) {
        String[] parts = body.split(";");
        for (String part : parts) {
            int cut = part.indexOf('=');
            String left = part.substring(0, cut);
            if (left.equals(key)) {
                return part.substring(cut + 1);
            }
        }
        return "";
    }

    public static void main(String[] args) {
        // status and body are both read: 200, id 1, state paid
        String body = "id=1;state=paid";
        System.out.println(200);
        System.out.println(field(body, "id"));
        System.out.println(field(body, "state"));
    }
}
```

**Expected output**

```output
200
1
paid
```

The first line is status 200. The second is the id, from the key `id`. The third is the state paid. The loop walks by key, not by position. The build does not call a server. The body is a lesson string.

The second program takes status 200 and state draft. Before the output, guess whether a 200 passes or fails.

```java DraftBody.java run
public class DraftBody {
    static String check(int status, String state) {
        if (status == 200 && "paid".equals(state)) {
            return "pass";
        }
        return "fail";
    }

    public static void main(String[] args) {
        // 200 with state draft is still a fail
        System.out.println(check(200, "draft"));
    }
}
```

**Expected output**

```output
fail
```

The status is 200 and the state is draft, not paid. The if is false, so the line is fail. 200 did not save the case. The expected state was paid. This is the second check, not a replacement for the first.

Try it yourself. The status is 200 and the state is draft. What is the result, and why does id 1 not change it?

:::answer
The result is fail. Pass needs status 200 and state paid. Draft is not paid. Id 1 is a different field. A wrong state does not become a pass because the id is right. The two checks stay apart.
:::

## Common mistakes

- Calling status 200 a pass when the state is draft.
- Comparing the whole body as one long string, so a field order change becomes a fail.
- Joining status and body on one line, then reading the number as a field.
- Hiding a missing key and a wrong value under one word, invalid.
- Treating the body string as a live response. The build does not call a server.

## Summary

- **Two checks.** The status is a number and the body is fields. Each has its own expected value.
- **200 is not enough.** If the status is 200 and the state is not paid, the case fails.
- **Paid.** The first program prints 200, id 1, and state paid.
- **Draft.** The second program prints fail, because the state is draft.
- **Key.** The loop searches by key, not by position. The build does not call a server.

The next chapter is JSON Schema. Required fields and their types come there.

## Practice

1. Which three lines arrive for `id=1;state=paid`?

:::answer
The lines are 200, 1, and paid. 200 is the status. 1 comes from the key id. paid comes from the key state. The loop splits on the semicolon and takes the key at the first `=`.
:::

2. What is the result for status 200 and state draft?

:::answer
The result is fail. Pass needs the state to be paid. Draft is not the expected value. Status 200 alone is not a pass. This is a body-check fail, even after the status check would have passed.
:::

## Interview Q&A

:::qa
Why are status and body separate checks?
---
The status says whether the server accepted the request. The body says whether a field matches what was expected. 200 can be a yes to the first question and still a no to the second. A 200 with state draft is a fail, because the expected state is paid. One assert cannot hide both.
:::

:::qa
Why is 200 with state draft not a pass?
---
The server did not reject the request, so the status is 200. The state the client relies on is paid, and the body says draft. Both conditions sit in one if. The status is true and the state is false, so the result is fail. A number-only check would turn this bug green.
:::

:::qa
Why read the body by key, and not as one whole string?
---
A server can change field order while the facts stay the same. Comparing the whole string fails on that order. The loop splits on the semicolon, takes the key before the first `=`, and returns the value for that key. An assert on an index is weak. The key name stays stable.
:::

:::qa
What is the difference between a missing key and a draft value?
---
A missing key means `state` is not in the body, and the loop returns an empty string. Draft means the key is present and the value is not the expected paid. Both fail, and the tickets differ. One word, invalid, hides both reasons. The build does not call a server. The body is a lesson string.
:::
