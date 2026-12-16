---
title: "API Contracts"
slug: contracts
section: api-testing
description: "A contract is the fields and the allowed values the client may rely on. A missing name is reported as missing name. The state mystery is rejected."
tags: ["contract", "fields"]
code: java
template: concept
---

## Why it matters

The client reads the name and takes the next step because the state is paid. If the name is absent, the client breaks. If the state is mystery, the client treats it as paid and does the wrong work. The contract writes the list first: name is required, and state paid is allowed. Where you'll see this in a real job: the user breaks after a response changes, and the test runs only later, so a missing key and an unknown state are both rejects.

## Definition

A contract is the list of fields and the allowed values the client may rely on. The English term is contract. If a required key is absent, the client breaks. An unknown state breaks the client too, because that value is not on the list. On this page state paid is allowed, so the line is ok. If the name is absent, the line is `missing name`. If the state is mystery, the line is reject. Tiny example: three results, ok, then missing name, then reject. The build does not call a server.

## How it works

### The client relies on the list, not on a sample

A contract is not one sample response. A sample can show paid today and mystery tomorrow. The client writes code from that sample, and then the producer removes a key. A test built from the sample breaks only after the user has already broken. The contract is written first. On this page the client relies on two things. The name must be present. The state must be paid. Paid is ok in program 1. Without the name, program 2 says `missing name`. Mystery is not paid inside `stateCheck`, so the line is reject.

Allowed values are a list because the client relies on the value of a field, not only on the key's name. The presence of name is one thing the client reads. State paid is the second. Mystery is not a third allowed value. It sits outside the list. Calling an outside value ok breaks the contract. Calling the inside value paid a reject also breaks the contract. Program 1 says ok for paid so the allowed side is visible.

### A missing key and an unknown state break in different ways

A missing name means the key is not there. The client will read `name` and find null. That is a crash, not a wrong state. That is why the line is `missing name`, not only reject. Reject is for the state, when the key is present and the value is not on the list. Mystery sits inside the state key. Do not call it missing. The developer should know whether to add the field or to remove the value. There are two methods: `nameCheck` and `stateCheck`. If you join both in one method, the first fail hides the second.

The state check says ok only for paid. A second allowed value is not printed on this page, because the sample is paid. Mystery is clearly outside. Earlier on this course, draft was the wrong expected value when paid was required. The question here is different: mystery is not on the contract list at all. The client cannot write a branch for it. Treating an unknown state as a default paid is the bug that reject stops.

### The list stays stable, and the body order does not

A contract keeps the key name stable. Whether name arrives before state in the body, the client reads by key. The programs on this page do not split a whole body string. They take the fact directly: whether name is present, and which state it is. The reason is that a contract is a list of fields, not an order of bytes. A change of order does not break the contract. Removing a key does. A value that leaves the list does too.

The build does not call a server. No schema file opens here. An earlier chapter's small checker looked at field types. Here the question is the client's list: which key is required, and which value is allowed. The ideas sit next to each other. The code stays apart, so missing name and reject stay on different lines.

| | Required key | Allowed value |
| --- | --- | --- |
| What it is | The client cannot run without this key | The client knows only these values |
| Syntax | absent name prints `missing name` | state `paid` is ok, `mystery` is reject |
| When to use | When the field must be read | When the next step depends on the state |
| Speed or memory | One null check | One `equals` |
| Common pitfall | Calling a missing key only reject | Treating an unknown state as paid |

Pick the required key when the field is absent, because the client will read null. Pick the allowed value when the state is outside the list, because mystery is not paid.

## Example

The first program looks at state paid. Before the output, guess whether the line is ok or reject.

```java PaidContract.java run
public class PaidContract {
    static String check(String state) {
        if (state.equals("paid")) {
            return "ok";
        }
        return "reject";
    }

    public static void main(String[] args) {
        // paid is a value the client may rely on
        System.out.println(check("paid"));
    }
}
```

**Expected output**

```output
ok
```

State paid is on the list, so the line is ok. The client may rely on this value. The build does not call a server.

The second program removes the name and sends state mystery. Before the output, guess the first line, and guess the second line.

```java BrokenContract.java run
public class BrokenContract {
    static String nameCheck(String name) {
        if (name == null) {
            return "missing name";
        }
        return "ok";
    }

    static String stateCheck(String state) {
        if (state.equals("paid")) {
            return "ok";
        }
        return "reject";
    }

    public static void main(String[] args) {
        // a missing name and an unknown state both break the client
        System.out.println(nameCheck(null));
        System.out.println(stateCheck("mystery"));
    }
}
```

**Expected output**

```output
missing name
reject
```

The first line is missing name, because the key is null. The second line is reject, because mystery is not paid. Both break the client, in different ways. One word, fail, would hide both.

Try it yourself. What prints when name is null? What prints when the state is mystery? What does the first program say when the state is paid?

:::answer
A null name prints `missing name`. State mystery prints reject. State paid prints ok, because that is an allowed value. A missing key and an unknown state are different lines. The client breaks on both.
:::

## Common mistakes

- Treating a sample response as the contract, then watching the client break on tomorrow's missing key.
- Calling a missing name only reject, so the absent key stays hidden.
- Treating state mystery as paid, because some default is wanted.
- Joining the name check and the state check in one if, so the first fail hides the second.
- Reading the contract from a live server. The build does not call a server.

## Summary

- **Contract.** It is the list of fields and allowed values the client relies on.
- **Paid.** State paid is allowed, so the first program prints ok.
- **Missing.** If the name is absent, the line is `missing name`, not only reject.
- **Unknown.** State mystery is not on the list, so the line is reject.
- **Apart.** The two breaks differ. The build does not call a server.

The next course is Test Frameworks, which is already open.

## Practice

1. What is the result for state paid, and why may the client rely on it?

:::answer
The result is ok. Paid is an allowed value on this page. The client can write the next step on that value. Mystery is not on the list, so paid and mystery are not one result.
:::

2. Which two lines arrive when the name is absent and the state is mystery?

:::answer
The first line is `missing name`, because the key is null. The second line is reject, because mystery is not paid. Both break the client. The fix for a missing key and the fix for an unknown state differ.
:::

## Interview Q&A

:::qa
What is an API contract?
---
A contract is the list of fields and the allowed values the client may rely on. On this page name is required and state paid is allowed. A sample response is not the contract, because the producer can remove a key tomorrow. The list is written first. The build does not call a server.
:::

:::qa
Why are a missing name and state mystery different?
---
A missing name means the key is not there, so the client reads null and the line is `missing name`. Mystery means the key state is present and the value is not on the list, so the line is reject. Both break the client, and the fixes differ. One word, fail, does not say whether to add the field or to drop the value.
:::

:::qa
Why is state paid ok?
---
Paid is an allowed value. The client can write the next step on it. `check("paid")` returns ok. Mystery is not on that list, so `stateCheck` returns reject. Treating an unknown state as a default paid breaks the contract, because the client never promised that value.
:::

:::qa
Why does a contract not rely on the order of the body?
---
The client reads by the key name, not by the order of bytes. Whether name arrives before state, the contract holds as long as the required key is present and the value is allowed. A change of order does not break the client. Removing a key does. The programs on this page take the fact directly. They do not depend on the order of a whole string.
:::
