---
title: "Negative API Cases"
slug: negative-cases
section: api-testing
description: "An empty amount, type abc, and qty -1 all fail. Missing and empty differ. No request is sent."
tags: [negative, validation, api]
---

## Introduction

A negative case is where a bad input has a bad result as the expected result, a clear error, not a crash. NegativeCase prints three rows: fail amount required, fail amount type, and fail qty range. EmptyField prints fail missing amount when the key is absent, fail empty amount when amount= is blank, and pass amount present on amount=100. This is not a live fare API from Ola. It is a classroom ride request. No socket. Three bad inputs are three different words. One word, invalid, hides them.

A fresher treats every negative as one 400. 400 is the family. The reason inside differs. Required, type, and range are all client, and each fix differs. On an app like Ola an empty amount, an amount that is text, and a negative qty can all happen. You do not put them in one ticket. The header 401 is not this chapter's topic. Here the body is the topic. Clean the header first, then these rows. One wrong thing per row.

## 1. Three rows

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Three rows
subtitle: Like Ola showing required, type, range
nodes: Empty | Type | Range | Split
captions: required | abc | qty | three
pill: ok | focus
step: 1. Empty | An empty amount is required. | focus: 0
step: 2. Type | abc is a type fail. | focus: 1
step: 3. Range | qty -1 is a range fail. | focus: 2
step: 4. Split | Three lines are three bugs. | focus: 3
:::

### 1.1 Different words

:::steps
title: Different words
subtitle: Like Ola and Different words
nodes: Empty | Type | Range | Split
captions: required | abc | qty | three
pill: ok | focus
step: 1. Empty | An empty amount is required. | focus: 0
step: 2. Type | abc is a type fail. | focus: 1
step: 3. Range | qty -1 is a range fail. | focus: 2
step: 4. Split | Three lines are three bugs. | focus: 3
:::

NegativeCase takes a field and a value. amount and an empty string is required. amount and abc is type. qty and -1 is range. Anything else is pass, and the sample does not take it. A fare request like Ola has both amount and qty. Do not put all three mistakes in one field. Three calls, three lines. The expected status can be 400 on all of them, and the message should differ. If you only assert 400, a type bug looks like a required bug. Write the message or the reason inside the code. The program prints the reason, not only 400.

Range and type differ. abc is not a number. -1 is a number outside the range. The boundary chapter joins here. An Ola qty from 1 to 4 can be a classroom range, not their rule. -1 is excluded. 0 might be excluded too, and it is not in the sample. You can run 0 in a new class. Do not change the old three lines. Do not call abc a range. Range is when the value can be parsed. If it cannot, it is type. Order: type first, then range. The reverse order will call abc a range.

Three negative rows: empty amount, type abc, and qty -1. Each fail uses a different word.

```java NegativeCase.java run
public class NegativeCase {
    static String run(String field, String value) {
        if (field.equals("amount") && value.isEmpty()) {
            return "fail amount required";
        }
        if (field.equals("amount") && value.equals("abc")) {
            return "fail amount type";
        }
        if (field.equals("qty") && value.equals("-1")) {
            return "fail qty range";
        }
        return "pass";
    }

    public static void main(String[] args) {
        // Lesson negatives. No request is sent.
        System.out.println(run("amount", ""));
        System.out.println(run("amount", "abc"));
        System.out.println(run("qty", "-1"));
    }
}
```

**Expected output**

```output
fail amount required
fail amount type
fail qty range
```

### 1.2 Missing and empty

:::steps
title: Missing and empty
subtitle: Like Ola and Missing and empty
nodes: Miss | Blank | Full | Word
captions: no key | amount= | 100 | clear
pill: ok | focus
step: 1. Miss | id=1 has no amount key. | focus: 0
step: 2. Blank | amount=; is an empty value. | focus: 1
step: 3. Full | amount=100 is pass. | focus: 2
step: 4. Word | The three words differ. | focus: 3
:::

EmptyField looks for amount= first. If it is absent, fail missing amount. If it is present and the body has amount=; or ends with amount=, fail empty amount. Otherwise pass amount present. id=1 is missing. amount=;id=1 is empty. amount=100;id=1 is pass. Both bugs appear in a request like Ola. The client forgot the key, or sent the key and not the value. The server fix differs. Your assert differs. The missing name from BodyCheck is the same idea. Here the detail is on amount. The two programs are one story.

amount=0 is not empty. It is the value 0, a range question. The sample does not call it empty because a digit follows, not nothing. A fare of 0 like Ola can be a separate bug. Do not call it required. You can make amount=0 a range fail in a new class. Here a presence-only check would say pass amount present. That is why there are two programs. EmptyField is presence. NegativeCase is meaning. Without presence, meaning can be a lie. Key first, then what the value means.

A missing amount key is missing. An empty amount= is empty. amount=100 is pass.

```java EmptyField.java run
public class EmptyField {
    static String check(String body) {
        if (!body.contains("amount=")) {
            return "fail missing amount";
        }
        if (body.contains("amount=;") || body.endsWith("amount=")) {
            return "fail empty amount";
        }
        return "pass amount present";
    }

    public static void main(String[] args) {
        // Three lesson bodies. Nothing is posted.
        System.out.println(check("id=1"));
        System.out.println(check("amount=;id=1"));
        System.out.println(check("amount=100;id=1"));
    }
}
```

**Expected output**

```output
fail missing amount
fail empty amount
pass amount present
```

## 2. One wrong thing

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: One wrong thing
subtitle: Like Ola showing one row one bug
nodes: Row | Second | Hide | Split
captions: one | later | no | cases
pill: ok | focus
step: 1. Row | One row, one bad value. | focus: 0
step: 2. Second | The second mistake is a second row. | focus: 1
step: 3. Hide | Together they hide. | focus: 2
step: 4. Split | Three rows, three fixes. | focus: 3
:::

### 2.1 Do not combine

:::steps
title: Do not combine
subtitle: Like Ola and Do not combine
nodes: Row | Second | Hide | Split
captions: one | later | no | cases
pill: ok | focus
step: 1. Row | One row, one bad value. | focus: 0
step: 2. Second | The second mistake is a second row. | focus: 1
step: 3. Hide | Together they hide. | focus: 2
step: 4. Split | Three rows, three fixes. | focus: 3
:::

If amount is abc and qty is -1 in one body, you do not know which error arrived first. The server might return one message. The second bug will escape. Validation like Ola might stop at the first error. You send three separate bodies, three separate calls in the model. Each call is one bug. After a fix, only that row passes, not the others. If a mixed body passes, you will think everything is fine. That is a lie. Split rows show the truth.

Do not turn the happy path into a negative row. amount=100 is separate. NegativeCase has a pass branch the sample does not take. You keep it apart on purpose. An Ola fare of 100 is a classroom value. If you put the happy path in the negative folder, people will treat it as smoke. You remember the folders: negative is last. Smoke is separate. This chapter's program models the negative folder. The happy path was in the status chapter. Do not merge them again.

### 2.2 The expected error

:::steps
title: The expected error
subtitle: Like Ola and The expected error
nodes: Code | Word | Crash | Write
captions: 400 | reason | no | both
pill: ok | focus
step: 1. Code | 400 can be the expected status. | focus: 0
step: 2. Word | The reason should differ. | focus: 1
step: 3. Crash | A crash is not the expected result. | focus: 2
step: 4. Write | Write both, the code and the reason. | focus: 3
:::

A negative pass means the error is the one you wrote. A 500 is a fail, because you expected a client error. Do not call an Ola server crash a negative pass. That is a different bug. Your assert should ask for two things: status 400 and reason amount required. If one is present and the other is not, fail. The program prints the reason for now, not the status number, because the number lived in the previous chapter. Add 400 in your note. Together they are the full expected result. Only the reason, or only 400, is thin.

A crash means a stack trace. Do not make it the expected result. If an Ola app crashes, that is a bug, not the pass of a negative case. Do not paste the whole stack into the report. The first line and the request name. No token. The classroom has no stack. The program returns fail amount required, not an exception. If you add a throw, the output changes and the test looks like a crash. Do not add it. Return a string. The string is the assert.

## 3. Before the contract

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: Before the contract
subtitle: Like Ola showing which key must exist
nodes: Need | Miss | List | Pass
captions: three | amount | names | all
pill: ok | focus
step: 1. Need | id, state, and amount are all required. | focus: 0
step: 2. Miss | The missing name will appear. | focus: 1
step: 3. List | More than one will join with a comma. | focus: 2
step: 4. Pass | All three is pass contract. | focus: 3
:::

### 3.1 The keys

:::steps
title: The keys
subtitle: Like Ola and The keys
nodes: Need | Miss | List | Pass
captions: three | amount | names | all
pill: ok | focus
step: 1. Need | id, state, and amount are all required. | focus: 0
step: 2. Miss | The missing name will appear. | focus: 1
step: 3. List | More than one will join with a comma. | focus: 2
step: 4. Pass | All three is pass contract. | focus: 3
:::

The next chapter's contract will ask for three keys. In this chapter the value is wrong. In the contract the key is absent. They sit next to each other and they differ. An Ola ride response should have id and state. You also ask for amount in the classroom. The program will print the missing names. Clean the negative values first. Then the list of keys. Without the list you keep writing a new assert every time you look at a response. The list is written once.

A wrong value and a missing key together are two rows. amount=abc is one row. A missing amount key is the second. An Ola client can make both mistakes. Do not hide both in one body. EmptyField shows missing and empty. NegativeCase shows type and range. Together, four bugs. Four tickets or four rows. Not one invalid ticket. That is the quality of negative testing.

### 3.2 The assignment

:::steps
title: The assignment
subtitle: Like Ola and The assignment
nodes: New | Zero | Word | No
captions: class | range | reason | url
pill: ok | focus
step: 1. New | A new class. | focus: 0
step: 2. Zero | amount=0 is a range fail. | focus: 1
step: 3. Word | Print the reason. | focus: 2
step: 4. No | No URL. | focus: 3
:::

Assignment: print a range fail for amount=0, type for abc, and required for empty. Direct Java. No Ola URL. Do not edit NegativeCase.java. Three lines. Do not call 0 required. Think type first, then range. Write the order in a comment. Fixed output. Do not write a real fare. 0 is a classroom value.

This chapter closes on three reasons, missing apart from empty, one row one bug, and 500 is not a negative pass. Ola is the story. There is no call. The next chapter is the contract list. There you will see the key names that must exist, before the value is right. First the key is present, then the value is right. That is the order EmptyField and NegativeCase show together.

## 4. What you say

:::company
name: Ola
url: https://www.olacabs.com
hi: Ola ki public site https://www.olacabs.com/ pe rider pickup set karke cab request karta hai. Is chapter ke numbers lesson values hain, Ola ka private data nahi.
en: Ola's public site at https://www.olacabs.com/ lets a rider set a pickup and request a cab. The numbers in this chapter are lesson values, not private data from Ola.
:::

:::steps
title: What you say
subtitle: Like Ola showing three words
nodes: Three | Split | Empty | No
captions: rows | bugs | key | call
pill: ok | focus
step: 1. Three | required, type, and range. | focus: 0
step: 2. Split | One row, one bug. | focus: 1
step: 3. Empty | missing and empty differ. | focus: 2
step: 4. No | No call. | focus: 3
:::

### 4.1 One minute

:::steps
title: One minute
subtitle: Like Ola and One minute
nodes: Three | Split | Empty | No
captions: rows | bugs | key | call
pill: ok | focus
step: 1. Three | required, type, and range. | focus: 0
step: 2. Split | One row, one bug. | focus: 1
step: 3. Empty | missing and empty differ. | focus: 2
step: 4. No | No call. | focus: 3
:::

One minute: negative tests expect a clear client error, not a crash. You split required, type, and range. You also split a missing key from an empty value. You do not send the request. Ola is the story. Then the three NegativeCase lines and the three EmptyField lines. That is enough. Saying only 400 is thin. Say the reason.

If they ask how many negatives are enough, say as many as there are different reasons. Not infinite strings. abc is one type representative. -1 is one range representative. Empty is one required representative. Equivalence applies here too. Every bad Ola input is not your homework. Three representatives and missing versus empty. That is the set.

### 4.2 The list next

:::steps
title: The list next
subtitle: Like Ola and The list next
nodes: Keys | Names | Allow | Done
captions: id | missing | states | track
pill: ok | focus
step: 1. Keys | id, state, amount. | focus: 0
step: 2. Names | The absent name will print. | focus: 1
step: 3. Allow | PLACED and PAID are allowed. | focus: 2
step: 4. Done | Then the API track closes. | focus: 3
:::

The contract chapter is the last in this track. It will say which keys must exist and which states are allowed. An Ola ride can be PLACED or PAID in the classroom. UNKNOWN fails. You will read that list after the negative values. A list without negatives is thin, and negatives without a list are thin too. You want both. Then the API track ends. JUnit in the next track will give these same checks the name of an annotation, without the jar.

Remember the three rows and the three empty lines today. Do not stuff them into the one word invalid. Required, type, and range are different fixes. A missing key and an empty value are different too. Ola is the story, not a live fare. The numbers are a classroom. No call was made. That is what you say in an interview. The contract program will then name the missing keys, before the value is judged right. Presence first, then meaning. You are ready because the three representatives are already in your hands.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A negative case expects a clear client error. | A clear client error, not a crash.
line: Required, type, and range are three different fails. | Three different fails.
line: A missing key is not an empty value. | Missing is not empty.
line: One row holds one mistake. | One row, one mistake.
line: 500 is not a pass for a negative test. | 500 is not a negative pass.
line: I did not send the ride request. | The ride request was not sent.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Three rows.** NegativeCase takes a field and a value. amount and an empty string is required. amount and abc is type. qty and -1 is range. Anything else is pass, and the sample does not take it. A fare request like Ola has both amount and qty. Do not put all three mistakes in one field. Three calls, three lines. The expected status can be 400 on all of them, and the message should differ. If you only assert 400, a type bug looks like a required bug. Write the message or the reason inside the code. The program prints the reason, not only 400.
- **2. One wrong thing.** If amount is abc and qty is -1 in one body, you do not know which error arrived first. The server might return one message. The second bug will escape. Validation like Ola might stop at the first error. You send three separate bodies, three separate calls in the model. Each call is one bug. After a fix, only that row passes, not the others. If a mixed body passes, you will think everything is fine. That is a lie. Split rows show the truth.
- **3. Before the contract.** The next chapter's contract will ask for three keys. In this chapter the value is wrong. In the contract the key is absent. They sit next to each other and they differ. An Ola ride response should have id and state. You also ask for amount in the classroom. The program will print the missing names. Clean the negative values first. Then the list of keys. Without the list you keep writing a new assert every time you look at a response. The list is written once.
- **4. What you say.** One minute: negative tests expect a clear client error, not a crash. You split required, type, and range. You also split a missing key from an empty value. You do not send the request. Ola is the story. Then the three NegativeCase lines and the three EmptyField lines. That is enough. Saying only 400 is thin. Say the reason.

## Practice Questions

1. What are the three negative reasons?

:::answer
**Answer:** amount required, amount type, and qty range.

1. 400 alone is not enough.
2. abc is not a range.
3. -1 is a number.
4. Three calls are three bodies.

**Edges:** This is not a live Ola fare.
:::

2. What is the difference between missing amount and empty amount?

:::answer
**Answer:** missing has no key. empty has amount= and no value.

1. id=1 is missing.
2. amount=; is empty.
3. amount=100 is pass.
4. amount=0 is not empty.

**Edges:** 0 is a range question.
:::

3. Why not two mistakes in one body?

:::answer
**Answer:** The server might return one message. The second bug will escape.

1. Separate calls are separate bugs.
2. A pass on a mixed body can be a lie.
3. The happy path is not in the negative folder.
4. Stopping at the first error is possible.

**Edges:** Three rows show the truth.
:::

4. Why is 500 not a pass for a negative case?

:::answer
**Answer:** You expected a client error. A crash is a different bug.

1. Do not paste the whole stack.
2. The program returns a string.
3. Do not add a throw.
4. Write both the reason and 400.

**Edges:** A crash is not the expected result.
:::

5. How many negatives are enough?

:::answer
**Answer:** As many as there are different reasons. abc is one type, -1 one range, empty one required.

1. Not infinite strings.
2. Equivalence applies here.
3. Every Ola input is not the homework.
4. It is a set of representatives.

**Edges:** Missing versus empty is an extra split.
:::

6. What is the order of type and range?

:::answer
**Answer:** Type first, then range. If it cannot be parsed, do not call it range.

1. abc is type.
2.  -1 is range.
3. 0 belongs in a new class.
4. Write the order in a comment.

**Edges:** The reverse order will call abc a range.
:::

## Assignment

New class: required on an empty amount, type on abc, and range on 0. Direct Java, no URL, and no throw. Do not edit NegativeCase.java. Do not write an Ola fare. Three lines. Write the order in a comment: type then range.

## Q&A

:::qa
What does a negative API case expect?
---
A clear client error, not a crash. required, type, and range are different words. 400 alone is thin.

This is not a live Ola fare. No call is made. One row is one bug.
:::

:::qa
Why are a missing amount and an empty amount different?
---
A missing key is a different bug from a blank value. The server fix differs. The assert differs.

id=1 is missing. amount=; is empty. amount=100 is pass. 0 is not empty.
:::

:::qa
Why not two mistakes in one body?
---
The first error can hide the second. A pass on a mixed body can be a lie.

Separate calls. The happy path is not in the negative folder. Smoke is separate.
:::

:::qa
Why do you not call 500 a negative pass?
---
You expected 400 and a reason. A crash is a different bug. You do not paste the whole stack.

The program returns a string. A throw would make the output look like a crash.
:::

:::qa
How many negative cases are enough?
---
As many as there are different reasons. One representative per class. abc, -1, and empty. Not every string.

Equivalence applies. You do not promise to cover every Ola input.
:::

:::qa
Why does type come before range?
---
If it cannot be parsed, range has no meaning. Calling abc a range is the wrong fix.

-1 parses and is outside. 0 can be its own class. Show it in a new file.
:::

