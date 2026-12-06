---
title: "API Contracts"
slug: contracts
section: api-testing
description: "A contract is the keys and states a consumer relies on. id, state, and amount. PLACED and PAID are allowed."
tags: [contract, consumer, schema]
---

## Introduction

A contract is the agreement between a producer and a consumer: which keys will exist and which values are allowed. ContractCheck looks for id, state, and amount in the body. All three is pass contract. A missing amount is fail missing amount. Missing id and amount is fail missing id,amount. ConsumerExpect calls PLACED and PAID pass and UNKNOWN fail. This is not a live order API from Zerodha. It is a classroom order. There is no schema server. There is no socket. The list is in your code.

A fresher writes asserts by looking at a response, not from a list first. Tomorrow the producer removes a key and your test breaks only after the user has already broken. The contract is written first. On a trading API like Zerodha, state means money. You claim no state machine of theirs. You keep two allowed states. UNKNOWN is a fail. The missing key's name is in the fail line so you know what left. Saying only fail contract is weak.

## 1. The keys

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: The keys
subtitle: Like Zerodha showing id, state, amount
nodes: All | One | Two | Order
captions: pass | amount | id | fixed
pill: ok | focus
step: 1. All | All three keys are pass contract. | focus: 0
step: 2. One | If only amount is gone, that name appears. | focus: 1
step: 3. Two | id and amount join with a comma. | focus: 2
step: 4. Order | The names follow the list order. | focus: 3
:::

### 1.1 The list

:::steps
title: The list
subtitle: Like Zerodha and The list
nodes: All | One | Two | Order
captions: pass | amount | id | fixed
pill: ok | focus
step: 1. All | All three keys are pass contract. | focus: 0
step: 2. One | If only amount is gone, that name appears. | focus: 1
step: 3. Two | id and amount join with a comma. | focus: 2
step: 4. Order | The names follow the list order. | focus: 3
:::

ContractCheck keeps id, state, and amount in the need array. A key that is not in the body as key= gets its name joined. An empty list is pass contract. One name is fail missing amount. Two names are fail missing id,amount. The order is the array order, not the body order. Keys in a response like Zerodha can arrive in any order. Your fail order is stable. A stable order matches the output and is easy to read. The third sample body has state=PLACED, so state does not appear in the name. id and amount do. You can see that a present key stays hidden and a missing key shows.

Whether the value is right is not this program's job. amount=0 is still pass contract because the key exists. The value's negative was the previous chapter. The contract is presence. A Zerodha amount of 0 is a separate bug. Do not stuff it into this line. Two asserts: keys present, then value in range. One assert will hide both. The third sample body is state=PLACED, amount missing, id missing. The line is fail missing id,amount. state is present, so it is not in the list. That exactness is what you want.

Pass when id, state, and amount are all present. A missing key is named in the fail line.

```java ContractCheck.java run
public class ContractCheck {
    static String missing(String body) {
        String[] need = {"id", "state", "amount"};
        String out = "";
        for (String key : need) {
            if (!body.contains(key + "=")) {
                if (!out.isEmpty()) {
                    out = out + ",";
                }
                out = out + key;
            }
        }
        if (out.isEmpty()) {
            return "pass contract";
        }
        return "fail missing " + out;
    }

    public static void main(String[] args) {
        // Lesson contract. No schema server is called.
        System.out.println(missing("id=10;state=PLACED;amount=100"));
        System.out.println(missing("id=10;state=PLACED"));
        System.out.println(missing("state=PLACED"));
    }
}
```

**Expected output**

```output
pass contract
fail missing amount
fail missing id,amount
```

### 1.2 Allowed states

:::steps
title: Allowed states
subtitle: Like Zerodha and Allowed states
nodes: Placed | Paid | Unknown | List
captions: pass | pass | fail | short
pill: ok | focus
step: 1. Placed | PLACED is pass. | focus: 0
step: 2. Paid | PAID is pass. | focus: 1
step: 3. Unknown | UNKNOWN is fail. | focus: 2
step: 4. List | The allow list is short. | focus: 3
:::

ConsumerExpect allows two states. PLACED and PAID pass. UNKNOWN fails. A new state fails until you add it to the list. An order like Zerodha might be CANCELLED. You do not allow it until the lesson says so. A quiet pass will break the consumer. Fail is better. You keep the list short. The sample has three lines. CANCELLED should fail in a new class. Do not turn it into a pass in the old file.

If the state key is present and the value is UNKNOWN, presence passes and the value fails. Two lines. A Zerodha consumer wants both. Do not stuff both into one program in this sample. ContractCheck is presence. ConsumerExpect is the value. Together they are the whole contract. In an interview say: presence first, allowed values second. Do not call UNKNOWN missing. The key is there. The value is wrong. Keep the words apart.

The consumer accepts PLACED and PAID. UNKNOWN is fail. These are classroom states.

```java ConsumerExpect.java run
public class ConsumerExpect {
    static String expect(String state) {
        if (state.equals("PLACED") || state.equals("PAID")) {
            return "pass state " + state;
        }
        return "fail state " + state;
    }

    public static void main(String[] args) {
        // Allowed states for the lesson consumer. No network.
        System.out.println(expect("PLACED"));
        System.out.println(expect("PAID"));
        System.out.println(expect("UNKNOWN"));
    }
}
```

**Expected output**

```output
pass state PLACED
pass state PAID
fail state UNKNOWN
```

## 2. The consumer

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: The consumer
subtitle: Like Zerodha showing the one who relies on it
nodes: Producer | Consumer | Test | Both
captions: sends | reads | list | agree
pill: ok | focus
step: 1. Producer | The producer sends the keys. | focus: 0
step: 2. Consumer | The consumer relies on them. | focus: 1
step: 3. Test | The test keeps the list. | focus: 2
step: 4. Both | Both should see the list. | focus: 3
:::

### 2.1 Who breaks

:::steps
title: Who breaks
subtitle: Like Zerodha and Who breaks
nodes: Producer | Consumer | Test | Both
captions: sends | reads | list | agree
pill: ok | focus
step: 1. Producer | The producer sends the keys. | focus: 0
step: 2. Consumer | The consumer relies on them. | focus: 1
step: 3. Test | The test keeps the list. | focus: 2
step: 4. Both | Both should see the list. | focus: 3
:::

The consumer is the code that opens an order by id and does the next step from state. The producer is the one that sends the JSON. The contract sits between them. The test keeps the consumer's list in code. An app like Zerodha might have producer and consumer as different teams. You claim no teams of theirs. In the classroom you keep one list both can read. When the list changes, both tests change together. If only the consumer test changes, the producer will not know. Write a version. lesson-contract-1. On the next change, lesson-contract-2.

A breaking change removes an old key or changes what a state means. A new optional key is not breaking, until a consumer treats it as required. Making amount required is breaking if it used to be optional. A change like Zerodha needs a release note. In the classroom write the note: amount is now required. Without the note, ContractCheck will fail suddenly and people will think the test is wrong. The test is right. The contract changed. The note shows that difference.

### 2.2 The word schema

:::steps
title: The word schema
subtitle: Like Zerodha and The word schema
nodes: List | File | Server | Now
captions: keys | later | no | code
pill: ok | focus
step: 1. List | The list is an array for now. | focus: 0
step: 2. File | A file can come later. | focus: 1
step: 3. Server | There is no schema server. | focus: 2
step: 4. Now | The code is the contract for now. | focus: 3
:::

A schema can be a formal file. Here it is an array. You claim no OpenAPI file from Zerodha. You start with three strings. When a file arrives, the test should read that file, not a copy. Two copies forget to stay together. For now, one array, one truth. A server that serves a schema is not here. A call is forbidden. You run a local list. Once the local list makes sense, a remote schema is easier. The reverse is hard.

A consumer test does not replace the producer's unit test. The producer keeps the list in its tests. The consumer keeps it too. Sharing one file is better. A monorepo like Zerodha might do that. You claim nothing. In the classroom you keep one class ContractCheck that both can read. Do not write a duplicate key list inside ConsumerExpect. The state list is separate. The key list is separate. Two lists, two questions. Do not merge them.

## 3. The name of the fail

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: The name of the fail
subtitle: Like Zerodha showing which key left
nodes: Word | Keys | State | Ver
captions: fail | names | UNKNOWN | v1
pill: ok | focus
step: 1. Word | fail missing plus the names. | focus: 0
step: 2. Keys | Keys joined by a comma. | focus: 1
step: 3. State | fail state UNKNOWN is separate. | focus: 2
step: 4. Ver | The version is in the note. | focus: 3
:::

### 3.1 The line

:::steps
title: The line
subtitle: Like Zerodha and The line
nodes: Word | Keys | State | Ver
captions: fail | names | UNKNOWN | v1
pill: ok | focus
step: 1. Word | fail missing plus the names. | focus: 0
step: 2. Keys | Keys joined by a comma. | focus: 1
step: 3. State | fail state UNKNOWN is separate. | focus: 2
step: 4. Ver | The version is in the note. | focus: 3
:::

The line should be enough for the producer to know which key left. fail missing id,amount is sound. fail contract is weak. The state fail is a separate line. A Zerodha producer needs both. Do not write them in one paragraph. Two lines. Version lesson-contract-1 sits in the note. The program does not print the version so the output stays on the keys. You add the note. When the list changes, change the version and keep the old output in the old class. The old class is the old contract. That is history.

An extra key does not break the contract until the list calls it required. If the body has note=hi and also id, state, and amount, that is pass. The sample has no extra. You know the loop only looks at the need array. Extra is ignored. Zerodha might send an extra field. Do not fail it without a list entry. Ignore is safe when the consumer does not read it. If the consumer reads it, add it to the list. Reading it quietly, while it is not in the list, is a bug. The test will not fail. So review the consumer code and the list together.

### 3.2 Close of the track

:::steps
title: Close of the track
subtitle: Like Zerodha and Close of the track
nodes: Http | Tool | Body | List
captions: family | model | keys | states
pill: ok | focus
step: 1. Http | Family and the exact code. | focus: 0
step: 2. Tool | Postman and REST Assured as models. | focus: 1
step: 3. Body | You read by key. | focus: 2
step: 4. List | The contract list. | focus: 3
:::

The API track closes. You learned the status family, modeled a collection, modeled a Postman test, showed the REST Assured name with an if, read a body by key, checked a header with demo-token, split three negative reasons, and now the contract's missing keys. You did not touch a Zerodha server. You did not touch anyone's. The next track is a model of JUnit and TestNG. An annotation name will arrive and the jar will not. The checks will stay. The name will change.

The last sentence: a contract names the keys and the allowed values before the user breaks. You print the missing names. You fail unknown states. You do not call the network. Zerodha is the story. That sentence is enough for an interview. The program lines sit behind it. You will have run them when the build checks Java, or you can run them yourself. The output is exact. The list is short. A short list tells the truth.

## 4. The version

:::company
name: Zerodha
url: https://zerodha.com
hi: Zerodha ki public site https://zerodha.com/ broker site hai jahan account khol kar order place hota hai. Is chapter ke numbers lesson values hain, Zerodha ka private data nahi.
en: Zerodha's public site at https://zerodha.com/ is a broker site where a person can open an account and place an order. The numbers in this chapter are lesson values, not private data from Zerodha.
:::

:::steps
title: The version
subtitle: Like Zerodha showing do not erase the old contract
nodes: Old | New | Note | Both
captions: v1 | v2 | why | tests
pill: ok | focus
step: 1. Old | The old class is the old list. | focus: 0
step: 2. New | The new class is the new list. | focus: 1
step: 3. Note | The note says what changed. | focus: 2
step: 4. Both | Both tests in one release note. | focus: 3
:::

### 4.1 Two files

:::steps
title: Two files
subtitle: Like Zerodha and Two files
nodes: Old | New | Note | Both
captions: v1 | v2 | why | tests
pill: ok | focus
step: 1. Old | The old class is the old list. | focus: 0
step: 2. New | The new class is the new list. | focus: 1
step: 3. Note | The note says what changed. | focus: 2
step: 4. Both | Both tests in one release note. | focus: 3
:::

When the contract changes, do not break the old test. Make a new class. A client like Zerodha may still have an old app reading the old response. Leave lesson-contract-1 as ContractCheck. lesson-contract-2 in a new class can make amount required, or allow a new state. Write the note. Without the note someone will think you fixed a bug. You changed the agreement. An agreement change is a separate commit. A bug fix is separate.

Both versions can run while an old client exists. The tests should run both. You claim no Zerodha versioning scheme. You work with -1 and -2. When the old client is gone, remove the old test, with a note. Removing it quietly loses history. ContractCheck stays as long as this page stays. Do not overwrite it from homework.

### 4.2 The assignment

:::steps
title: The assignment
subtitle: Like Zerodha and The assignment
nodes: Add | Fail | Note | Old
captions: key | state | text | lock
pill: ok | focus
step: 1. Add | A new key note is required. | focus: 0
step: 2. Fail | CANCELLED is fail state. | focus: 1
step: 3. Note | One line on what changed. | focus: 2
step: 4. Old | Do not touch the old class. | focus: 3
:::

Assignment: a new class whose need array is id, state, amount, and note. A body without note is fail missing note. On the consumer side CANCELLED is fail state CANCELLED. Not a concept model. Direct Java. No Zerodha URL. Do not edit ContractCheck.java. In the note write that lesson-contract-2 adds note and still rejects CANCELLED. Two or three output lines. No real order id.

The API track ends here. You have status, a collection, asserts, a body parser, a header, negatives, and a contract. The stories ran from Zerodha back through Razorpay. The calls did not. The next track will model JUnit structure. You will give these same pass and fail lines the name of a test method. The jar will be missing again. The if will remain. You are ready.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A contract names the keys before the user breaks. | Name the keys before the user breaks.
line: I print the missing key names. | Print the missing names.
line: Unknown states fail. | Unknown states fail.
line: Presence and allowed values are two checks. | Two checks.
line: I do not call a schema server. | No schema server call.
line: An old contract stays until the old client is gone. | The old contract stays with the old client.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The keys.** ContractCheck keeps id, state, and amount in the need array. A key that is not in the body as key= gets its name joined. An empty list is pass contract. One name is fail missing amount. Two names are fail missing id,amount. The order is the array order, not the body order. Keys in a response like Zerodha can arrive in any order. Your fail order is stable. A stable order matches the output and is easy to read. The third sample body has state=PLACED, so state does not appear in the name. id and amount do. You can see that a present key stays hidden and a missing key shows.
- **2. The consumer.** The consumer is the code that opens an order by id and does the next step from state. The producer is the one that sends the JSON. The contract sits between them. The test keeps the consumer's list in code. An app like Zerodha might have producer and consumer as different teams. You claim no teams of theirs. In the classroom you keep one list both can read. When the list changes, both tests change together. If only the consumer test changes, the producer will not know. Write a version. lesson-contract-1. On the next change, lesson-contract-2.
- **3. The name of the fail.** The line should be enough for the producer to know which key left. fail missing id,amount is sound. fail contract is weak. The state fail is a separate line. A Zerodha producer needs both. Do not write them in one paragraph. Two lines. Version lesson-contract-1 sits in the note. The program does not print the version so the output stays on the keys. You add the note. When the list changes, change the version and keep the old output in the old class. The old class is the old contract. That is history.
- **4. The version.** When the contract changes, do not break the old test. Make a new class. A client like Zerodha may still have an old app reading the old response. Leave lesson-contract-1 as ContractCheck. lesson-contract-2 in a new class can make amount required, or allow a new state. Write the note. Without the note someone will think you fixed a bug. You changed the agreement. An agreement change is a separate commit. A bug fix is separate.

## Practice Questions

1. What does ContractCheck do on the three bodies?

:::answer
**Answer:** pass contract, fail missing amount, and fail missing id,amount.

1. The order is the array's.
2. state is present in the third.
3. The value is not checked.
4. There is no schema server.

**Edges:** There is no claim of a Zerodha OpenAPI file.
:::

2. Why is UNKNOWN a fail?

:::answer
**Answer:** It is not in the allow list. PLACED and PAID are.

1. A new state fails until you add it.
2. CANCELLED fails in a new class.
3. UNKNOWN is not missing.
4. Two lines, presence and value.

**Edges:** Do not quietly pass it.
:::

3. Why can amount=0 still pass the contract?

:::answer
**Answer:** The key is present. The value range is a separate assert.

1. Do not merge the two asserts.
2. 0 is a separate bug.
3. Presence first.
4. The third sample line is missing id and amount.

**Edges:** One assert will hide both.
:::

4. What is a breaking change?

:::answer
**Answer:** Removing an old key or changing what a state means. A new optional key is not breaking.

1. Making amount required can be breaking.
2. Write the note.
3. Without the note the test looks wrong.
4. Change the version.

**Edges:** An agreement change is not a bug fix.
:::

5. Why does an extra key not fail?

:::answer
**Answer:** The loop only looks at the need array. Ignore is safe when the consumer does not read it.

1. If it reads it, add it to the list.
2. Reading it quietly is a bug.
3. The test will not fail then.
4. Review the code and the list together.

**Edges:** Zerodha might send an extra field. No claim.
:::

6. Why do you not overwrite the old contract?

:::answer
**Answer:** An old client reads the old response. A new class is the new list. Without a note, history is lost.

1. Leave lesson-contract-1 in place.
2. -2 is a new class.
3. Do not change the sample from homework.
4. The two commits are separate.

**Edges:** Removing it quietly is bad.
:::

## Assignment

A new class whose keys are id, state, amount, and note. Without note, fail missing note. On CANCELLED, fail state CANCELLED. Direct Java, no URL. Do not edit ContractCheck.java. Write the note: lesson-contract-2 adds note and still rejects CANCELLED. Do not write a Zerodha order id.

## Q&A

:::qa
What is an API contract?
---
The list of keys and allowed values a consumer relies on. id, state, and amount. PLACED and PAID. UNKNOWN fails.

This is not a live Zerodha API. There is no schema server. The list is in the code. The missing name is in the line.
:::

:::qa
Why is fail contract weak?
---
The producer does not know which key left. fail missing id,amount says it. The state fail is a separate line.

The version is in the note. The program does not print the version so the output stays on the keys.
:::

:::qa
Why does amount=0 pass the contract?
---
The key exists. The value range is a separate assert. One assert hides both.

Presence first, allowed value after. UNKNOWN is not missing.
:::

:::qa
Why is a breaking change different from a bug fix?
---
The agreement changed, not a bug. You need a note and a version. Do not break the old test while an old client exists.

A new optional key is not breaking. Making a key required can be breaking.
:::

:::qa
Why do you ignore an extra key?
---
The loop only looks at the need array. It is safe when the consumer does not read it. If the consumer reads it, add it to the list.

Reading it quietly is a bug the test will not catch. Review the code and the list together.
:::

:::qa
Why are there two lists?
---
Keys are one question. Allowed states are another. Do not write a duplicate key list inside ConsumerExpect.

Producer and consumer can share one file. Two copies forget to stay together.
:::

