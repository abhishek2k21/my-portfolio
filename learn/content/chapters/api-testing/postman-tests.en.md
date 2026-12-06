---
title: "Postman Tests"
slug: postman-tests
section: api-testing
description: "A model of pm.test: status 200 passes, 500 fails, and a body with id=10 passes. No Postman script runs."
tags: [postman, assert, status]
---

## Introduction

A Postman test is the small assert that runs after a response arrives. The lesson has two checks. PostmanCheck calls status 200 pass status 200 and calls 500 fail status 500. PostmanBody calls the body id=10;state=PLACED pass id 10 and calls a body without id fail missing id. Both are concept models. The Postman script editor did not open. There is no live collect API from PhonePe. This is a classroom payment with amount 100 and id 10. You do not send a request. You supply a status and a body string. The assert runs on that string.

Without the collection this assert has no home. The home is the create request, in the orders folder. You also name the test after behaviour: status is 200, body has id 10. test1 is weak. An app like PhonePe can put many asserts on one request. You keep two programs so status and body do not mix. One fail should say which check broke. It is the same idea as an atomic UI case. Here too, one check is one question.

## 1. The status check

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: The status check
subtitle: Like PhonePe showing 200 and 500
nodes: Pass | Fail | Home | Word
captions: 200 | 500 | create | line
pill: ok | focus
step: 1. Pass | 200 is pass status 200. | focus: 0
step: 2. Fail | 500 is fail status 500. | focus: 1
step: 3. Home | This test belongs to the create request. | focus: 2
step: 4. Word | The line includes the number. | focus: 3
:::

### 1.1 Two numbers

:::steps
title: Two numbers
subtitle: Like PhonePe and Two numbers
nodes: Pass | Fail | Home | Word
captions: 200 | 500 | create | line
pill: ok | focus
step: 1. Pass | 200 is pass status 200. | focus: 0
step: 2. Fail | 500 is fail status 500. | focus: 1
step: 3. Home | This test belongs to the create request. | focus: 2
step: 4. Word | The line includes the number. | focus: 3
:::

PostmanCheck looks only at the status. 200 is the expected result on this happy path. If 500 arrives, the line fails and includes the actual number so you can recall the family: 500 is server. A collect like PhonePe might return 200. You claim no code of theirs. You keep 200 as the lesson expected result. If a create expects 201, this program has the wrong expected result. The sample stays locked at 200. Write 201 in a new class. Do not edit the old file. Both lines are fixed. There is no HTTP call.

The status check ignores the body. That is why there is a second program. A pass on 200 alone can miss an error body. Run both checks. A response like PhonePe can have a fine status and an error in the body. In the classroom you keep both lines. In the report, write which check failed. tests failed 1 is weak. The name status is 200 failed is useful. Also write the collection request name: create. Without the request you do not know where to look.

This models a pm.test check. 200 is pass. 500 is fail. No Postman script runs.

```java PostmanCheck.java run
public class PostmanCheck {
    static String test(int status) {
        if (status == 200) {
            return "pass status 200";
        }
        return "fail status " + status;
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(test(200));
        System.out.println(test(500));
    }
}
```

**Expected output**

```output
pass status 200
fail status 500
```

### 1.2 The body check

:::steps
title: The body check
subtitle: Like PhonePe and The body check
nodes: Has | Miss | Key | Split
captions: id | none | 10 | status
pill: ok | focus
step: 1. Has | id=10 is pass id 10. | focus: 0
step: 2. Miss | Without id, the line is fail missing id. | focus: 1
step: 3. Key | Only id is checked. | focus: 2
step: 4. Split | State can be a separate check. | focus: 3
:::

PostmanBody looks for contains id=10. The first string has the id, so pass. The second has only state=PLACED, so fail missing id. A present state does not replace the id. A payment id like PhonePe is its own field. Do not make state the pass condition of this check. A separate test: body has state PLACED. Two tests, two fails. Even if one string contains two keys, two asserts are better. One assert hides two questions. The atomic rule from UI applies here too.

contains can be loose. id=10 can also match inside id=100 if you only search a shorter piece. The lesson id=10 is fine because the sample is small. The real parser comes later as BodyCheck, which splits key=value. Postman tests are modeled with contains for now. Know the limit. There is no long PhonePe JSON here. You use a semicolon body so you can read it without a library. A JSON library is not this chapter's jar. A string is enough. When the key sits on a boundary, use a parser, not contains.

If the body contains id=10 the result is pass. If the id is absent the result is fail. This models a Postman test.

```java PostmanBody.java run
public class PostmanBody {
    static String test(String body) {
        if (body.contains("id=10")) {
            return "pass id 10";
        }
        return "fail missing id";
    }

    public static void main(String[] args) {
        // concept-model
        System.out.println(test("id=10;state=PLACED"));
        System.out.println(test("state=PLACED"));
    }
}
```

**Expected output**

```output
pass id 10
fail missing id
```

## 2. The test name

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: The test name
subtitle: Like PhonePe showing write the behaviour
nodes: Status | Body | Request | Folder
captions: 200 | id | create | orders
pill: ok | focus
step: 1. Status | The name is status is 200. | focus: 0
step: 2. Body | The name is body has id 10. | focus: 1
step: 3. Request | The request is create. | focus: 2
step: 4. Folder | The folder is orders. | focus: 3
:::

### 2.1 A strong name

:::steps
title: A strong name
subtitle: Like PhonePe and A strong name
nodes: Status | Body | Request | Folder
captions: 200 | id | create | orders
pill: ok | focus
step: 1. Status | The name is status is 200. | focus: 0
step: 2. Body | The name is body has id 10. | focus: 1
step: 3. Request | The request is create. | focus: 2
step: 4. Folder | The folder is orders. | focus: 3
:::

The name matters when the test fails. Reading status is 200 tells you what broke. Reading test1 tells you nothing. A suite like PhonePe can hold a hundred tests. The name is the first help. The collection request name is the second help. Write both. If the folder is negative, the name should sound negative too: empty amount is 400. Do not hide a negative behind a happy-path name. The program line pass status 200 is already in that style. Make your test title the same style.

No secret in the name. No token value in the name. id 10 is a classroom value, so it can sit in the name. A real customer id cannot. A PhonePe user id will not appear here. If the id is dynamic, do not put the number in the name. Put the key name: body has id. The value is a separate assert. In the sample the value is locked because the output must match. In a project with dynamic ids, contains id=10 will go bad. Use a variable then. Here you do not need a variable. It is a label.

### 2.2 Many tests on one request

:::steps
title: Many tests on one request
subtitle: Like PhonePe and Many tests on one request
nodes: One | Two | Order | Stop
captions: status | body | both | enough
pill: ok | focus
step: 1. One | The first test is the status. | focus: 0
step: 2. Two | The second test is the body. | focus: 1
step: 3. Order | Status first, then the body. | focus: 2
step: 4. Stop | Two are enough in this lesson. | focus: 3
:::

Two tests on one request are sound. Run the status first. If the status is 500, the body assert may be nonsense, and you still might run it so both show in the report. The lesson rule: if the status fails, skip the body check and write skipped because status. Do not turn skip into fail. A 500 response like PhonePe might be HTML, not JSON. The body assert would then say missing id, which is the wrong story. Status first. Then the body. The programs are separate so you can see both apart. A runner will skip later. For now, write the decision.

Add a third test only when there is a third question, such as time under 800 ms. Do not stuff it into the status test. Performance is a different type, from the first track. There is no PhonePe latency number here. Do not make 800 a lesson on this page. Two asserts are enough. Too many asserts make one request like the 12-step UI case. Split them. Status is one. Body is one. Time comes later, in another chapter, with another tool.

## 3. Not a script

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: Not a script
subtitle: Like PhonePe showing the if is the test
nodes: Editor | If | Out | Same
captions: closed | check | lines | idea
pill: ok | focus
step: 1. Editor | The Postman editor is closed. | focus: 0
step: 2. If | if status == 200 is the pass. | focus: 1
step: 3. Out | Each program has its lines. | focus: 2
step: 4. Same | The idea matches pm.test. | focus: 3
:::

### 3.1 Why Java

:::steps
title: Why Java
subtitle: Like PhonePe and Why Java
nodes: Editor | If | Out | Same
captions: closed | check | lines | idea
pill: ok | focus
step: 1. Editor | The Postman editor is closed. | focus: 0
step: 2. If | if status == 200 is the pass. | focus: 1
step: 3. Out | Each program has its lines. | focus: 2
step: 4. Same | The idea matches pm.test. | focus: 3
:::

pm.test is a function where you write an expect. Here the function name is test and the expect is a println. Do not copy a script from a PhonePe workspace. You write an if. The concept-model comment says this is not Postman. The output is exact. If you paste their JavaScript into this file, it will not run as Java. Do not mix languages. A Java if is enough. When Postman is installed, write the same if in their syntax.

Tests are pass only when you have run them. Saving them with the collection is not a run. A saved test like PhonePe is not green until a response arrives. Here you supplied the response as a string. That is a run, not a save. Say the difference in an interview. The test is saved as a name. The model ran. The live call did not. Three separate sentences. Merging them becomes a lie.

### 3.2 The data

:::steps
title: The data
subtitle: Like PhonePe and The data
nodes: Status | Body | Both | None
captions: int | string | given | socket
pill: ok | focus
step: 1. Status | The status is an int. | focus: 0
step: 2. Body | The body is a string. | focus: 1
step: 3. Both | You supply both. | focus: 2
step: 4. None | No socket opens. | focus: 3
:::

The data is in your hands. That is why the test is deterministic. A live response can change tomorrow. The lesson response does not. A PhonePe sandbox is not the target here either. You will use a sandbox when you have a key and this is not the course page. This page has an int and a string. HeaderCheck will take demo-token later. For now, status and body. Neither program contains a URL. You can look and see. There is no URL. That is the review question in the assignment too.

If the body is large, assert only the part that is the rule. Equal on the whole body is brittle. One extra space fails it. In JSON like PhonePe the field order can change. contains or a key read is better. The lesson body is small, so you can see the whole string. Still keep the key habit. id is one key. state is another. Separate asserts. The next REST Assured model will show the same thing under the name given when then, without the library.

## 4. A library next

:::company
name: PhonePe
url: https://www.phonepe.com
hi: PhonePe ki public site https://www.phonepe.com/ UPI payment ka public description deti hai. Is chapter ke numbers lesson values hain, PhonePe ka private data nahi.
en: PhonePe's public site at https://www.phonepe.com/ describes UPI payments a person sends from a phone. The numbers in this chapter are lesson values, not private data from PhonePe.
:::

:::steps
title: A library next
subtitle: Like PhonePe showing given when then
nodes: Given | When | Then | If
captions: setup | call | check | model
pill: ok | focus
step: 1. Given | Given is the setup. | focus: 0
step: 2. When | When is the call. | focus: 1
step: 3. Then | Then is the check. | focus: 2
step: 4. If | Here an if does the check. | focus: 3
:::

### 4.1 The names

:::steps
title: The names
subtitle: Like PhonePe and The names
nodes: Given | When | Then | If
captions: setup | call | check | model
pill: ok | focus
step: 1. Given | Given is the setup. | focus: 0
step: 2. When | When is the call. | focus: 1
step: 3. Then | Then is the check. | focus: 2
step: 4. If | Here an if does the check. | focus: 3
:::

REST Assured says given, when, then. Given is headers and body. When is POST. Then is status and field. In this course when is not a call. Then is the same if you wrote in PostmanCheck. There is no PhonePe client library here. The next chapter, with Amazon as the story, will model that name. First understand that then means assert. The name is pretty. The work is still status and body. The tool will change. The work will not.

Assignment: a new class that prints pass status 201 on 201 and fail status 404 on 404. A second method passes on state=PLACED and fails on an empty body. Concept model. Do not edit PostmanCheck.java. Do not write a PhonePe URL. Four lines, or two and two from two methods. When they match, you are ready for the REST Assured name, not for the library. The library will stay missing. The if will stay.

### 4.2 What you say

:::steps
title: What you say
subtitle: Like PhonePe and What you say
nodes: Home | Status | Body | Truth
captions: create | 200 | id | model
pill: ok | focus
step: 1. Home | The test sits on the create request. | focus: 0
step: 2. Status | 200 passes, 500 fails. | focus: 1
step: 3. Body | id=10 passes, missing fails. | focus: 2
step: 4. Truth | The script editor did not open. | focus: 3
:::

One minute: you put asserts on a named request. Status 200 passes and 500 fails. Body id 10 passes and a missing id fails. You did not open Postman. PhonePe is the story. The codes are a lesson. Then show the four lines from the two programs. That is enough. Do not recite pm.test syntax until the editor is open. Say the idea. The idea is one check, one question, and an exact output.

When the editor opens, put this same if inside their function. Status first. Body after, only when the status passes. Do not call skip a fail. A PhonePe sandbox waits until you have a key. This page has no key. You are still a tester without a key, because you can write the expected result. Writing the expected result comes before the tool. That is the thread of the whole course.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Status 200 passes. Status 500 fails. | 200 passes. 500 fails.
line: A missing id is its own fail. | A missing id fails on its own.
line: I name the test after the check. | The name matches the check.
line: I skip the body check when the status fails. | Skip the body when the status fails.
line: I did not open the Postman editor. | The editor stayed closed.
line: One check asks one question. | One check, one question.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The status check.** PostmanCheck looks only at the status. 200 is the expected result on this happy path. If 500 arrives, the line fails and includes the actual number so you can recall the family: 500 is server. A collect like PhonePe might return 200. You claim no code of theirs. You keep 200 as the lesson expected result. If a create expects 201, this program has the wrong expected result. The sample stays locked at 200. Write 201 in a new class. Do not edit the old file. Both lines are fixed. There is no HTTP call.
- **2. The test name.** The name matters when the test fails. Reading status is 200 tells you what broke. Reading test1 tells you nothing. A suite like PhonePe can hold a hundred tests. The name is the first help. The collection request name is the second help. Write both. If the folder is negative, the name should sound negative too: empty amount is 400. Do not hide a negative behind a happy-path name. The program line pass status 200 is already in that style. Make your test title the same style.
- **3. Not a script.** pm.test is a function where you write an expect. Here the function name is test and the expect is a println. Do not copy a script from a PhonePe workspace. You write an if. The concept-model comment says this is not Postman. The output is exact. If you paste their JavaScript into this file, it will not run as Java. Do not mix languages. A Java if is enough. When Postman is installed, write the same if in their syntax.
- **4. A library next.** REST Assured says given, when, then. Given is headers and body. When is POST. Then is status and field. In this course when is not a call. Then is the same if you wrote in PostmanCheck. There is no PhonePe client library here. The next chapter, with Amazon as the story, will model that name. First understand that then means assert. The name is pretty. The work is still status and body. The tool will change. The work will not.

## Practice Questions

1. What does PostmanCheck do on 200 and 500?

:::answer
**Answer:** pass status 200 and fail status 500. The body is ignored.

1. The sample expected status is locked at 200.
2. Write 201 in a new class.
3. 500 is the server family.
4. No call is made.

**Edges:** There is no claim of a PhonePe code.
:::

2. What does PostmanBody do when the id is absent?

:::answer
**Answer:** fail missing id. state=PLACED alone is not a pass.

1. id and state are separate asserts.
2. contains can be loose.
3. A parser comes later.
4. A semicolon body does not need a library.

**Edges:** One assert hides two questions.
:::

3. Why do you skip the body check when the status fails?

:::answer
**Answer:** On 500 the body might be HTML. missing id would be the wrong story. Skip is a different word.

1. Do not turn skip into fail.
2. Run the status first.
3. Write the request name.
4. tests failed 1 is weak.

**Edges:** The name status is 200 is useful.
:::

4. What is the difference between a saved test and a run?

:::answer
**Answer:** Save is the name. A run is when the response was checked. Here you supplied the response as a string.

1. The live call did not happen.
2. Keep the three sentences apart.
3. The editor did not open.
4. A Java if is enough.

**Edges:** Do not paste JavaScript into this Java file.
:::

5. Why is equal on the whole body brittle?

:::answer
**Answer:** One space or a field order change causes a fail. A key assert is better.

1. id is one key. state is another.
2. The lesson body is small.
3. A JSON library jar is not required.
4. REST Assured is the next name.

**Edges:** A time assert is not this page's topic.
:::

6. Why is the test name test1 weak?

:::answer
**Answer:** It tells you nothing on a fail. status is 200 tells you. Also write the request name.

1. A negative name should sound negative.
2. No secret in the name.
3. If the id is dynamic, do not put the number in the name.
4. 10 is locked in the sample.

**Edges:** Write folder orders and request create.
:::

## Assignment

Write a new class: pass status 201 on 201, fail status 404 on 404. A second method passes on state=PLACED and fails on an empty body. Concept model, no URL, no Postman import. Do not edit PostmanCheck.java. Do not write a PhonePe endpoint. Match the output.

## Q&A

:::qa
What is a Postman test on this page?
---
An if that prints pass or fail on a status or a body string. 200 passes, 500 fails. id=10 passes, a missing id fails.

The editor did not open. No PhonePe API ran. It is a concept model. The request name is create.
:::

:::qa
Why not one assert for status and body?
---
The fail would not say which part broke. There are two programs. Status first. If the status fails, skip the body. Do not call it fail.

A 500 body might be HTML. missing id on that body is the wrong story.
:::

:::qa
What is the limit of contains?
---
A short key can match inside a longer key. id=10 is fine in this sample. On a boundary, use a parser.

BodyCheck later splits key=value. A JSON jar is not needed yet.
:::

:::qa
What is the difference between saved and run?
---
Saved is the name. A run is when the string was checked. The live call is a third fact, and it did not happen here.

Keep the three sentences apart. Merging them is a lie.
:::

:::qa
What should the test name look like?
---
status is 200 or body has id 10. Not test1. Together with request create and folder orders.

No secret in the name. If the id is dynamic, drop the number and keep the key name.
:::

:::qa
Why do you not memorize pm.test syntax yet?
---
The editor is not open. The idea is an if. When the tool is installed, put that if in their function.

JavaScript does not run inside this Java file. Do not mix languages.
:::

