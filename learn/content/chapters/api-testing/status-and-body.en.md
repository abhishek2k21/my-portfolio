---
title: "Status and Body"
slug: status-and-body
section: api-testing
description: "An exact status match and reading a body by key. This is direct Java, not a library act. No network."
tags: [status, body, parser]
---

## Introduction

You need both the status and the body. StatusMatch compares the actual number with the expected number: pass 201 on 201, and fail expected 201 actual 400 when 400 arrives instead. BodyCheck splits the string id=10;state=PLACED. id is 10, state is PLACED, and name is missing. This is not a concept model. It is direct Java. There is no REST Assured name. There is no socket. This is not Flipkart order JSON. It is a classroom body. You see the key and the value apart. The parser is small and deterministic.

A fresher equals the whole body as one string. One space fails it. A key read is better. In a response like Flipkart the field order can change. Your parser does not depend on order. It depends on the key. name is missing because the key is absent. Tell missing apart from an empty value. An empty value can be amount=. Missing means the key is gone. The two bugs differ. The program prints missing when the key is not found.

## 1. Read by key

### 1.1 Three keys

BodyCheck splits the body on semicolons, then each part on the first equals sign. The key is on the left and the value is on the right. id=10 gives id and 10. state=PLACED gives state and PLACED. There is no part for name, so missing. JSON like Flipkart would use curly braces. You learn semicolons now so the logic shows without a parser library. When JSON arrives, the split character will change and the loop will stay: find the key, take the value, and if it is absent say missing. That is the skill. A library hides that loop. You have seen the loop.

The first equals sign matters because a value can contain =. Do not split the whole string on every equals. indexOf takes the first one. A signed value like Flipkart can contain =. The classroom value is simple for now. Keep the habit right. An empty value and missing are different. An empty tail after amount= is empty, which is the next negative chapter. name is missing because there is no token like amount=. In the report write missing key name, not empty name. The wrong word makes the developer fix the wrong thing.

It reads a body string by key. No network. id and state are found. name is missing.

```java BodyCheck.java run
public class BodyCheck {
    static String read(String body, String key) {
        String[] parts = body.split(";");
        for (String part : parts) {
            int eq = part.indexOf('=');
            if (eq > 0 && part.substring(0, eq).equals(key)) {
                return part.substring(eq + 1);
            }
        }
        return "missing";
    }

    public static void main(String[] args) {
        // Lesson body. No HTTP call.
        String body = "id=10;state=PLACED";
        System.out.println("id " + read(body, "id"));
        System.out.println("state " + read(body, "state"));
        System.out.println("name " + read(body, "name"));
    }
}
```

**Expected output**

```output
id 10
state PLACED
name missing
```

### 1.2 The status match

The judge method in StatusMatch takes two integers. If they are equal, pass and the number. If not, fail expected X actual Y. Both numbers are in the line. You read them with the family in mind: 400 is client, 201 is success. A create like Flipkart might return 201. You treat 400 as a payload bug unless the body says the server returned 500. Here the actual is 400, so client. The program does not print the family. It compares exactly. You write the family yourself in the report. Two layers: the program is exact, and you add the family.

You write the expected number. The actual number comes from the response. In this lesson you also supply the actual number because no response arrived. 400 did not come from a Flipkart server. You passed 400 into the method. This is a unit of the test. Integration is when a real response arrives, and that is not this page. The unit is useful because you see the message format. Anyone can read fail expected 201 actual 400. Not everyone can read a bare fail. The format is the quality.

Pass when the actual status matches the expected status. 400 when 201 was required is fail. No call is made.

```java StatusMatch.java run
public class StatusMatch {
    static String judge(int actual, int expected) {
        if (actual == expected) {
            return "pass " + actual;
        }
        return "fail expected " + expected + " actual " + actual;
    }

    public static void main(String[] args) {
        // Two lesson checks. No socket.
        System.out.println(judge(201, 201));
        System.out.println(judge(400, 201));
    }
}
```

**Expected output**

```output
pass 201
fail expected 201 actual 400
```

## 2. Both together

### 2.1 The order of checks

The order is status, then key, then value. If the status is 400, the body HTML will look like a missing key. Write skip. The Postman chapter said this. A 500 page like Flipkart would be HTML. Do not treat it as JSON. Run StatusMatch first. If it passes, run BodyCheck. name missing means something when the status is 200 or 201. Otherwise missing is a false story. In the report write skipped body because status 400. Skip is not a fail.

Check the value only after the key is found. If state expects PLACED and PAID arrives, that is a value fail, not missing. BodyCheck returns the value for now. It does not compare. You compare in your note or in a new class. A Flipkart state machine is not yours. The classroom expected state is PLACED. If read returns PLACED, pass the value. If it returns PAID, fail expected PLACED actual PAID. Keep the format like the status line so people read one style. Two styles make the suite slower to read.

### 2.2 Brittleness

If the body is state=PLACED;id=10, the parser still returns id 10 because it looks at every part. Equal on the whole string fails on that order. Flipkart JSON keys can arrive in any order. Your loop is fine. An extra space before id=10 can miss the equals match. The classroom body has no space. You know a space can be a bug. Trim only when the contract allows space. Without a contract, trim hides it. The sample does not trim. The output gives the exact keys.

On a duplicate key the first one wins, because the loop returns. Two ids, the first. A Flipkart response should not contain a duplicate. If it does, that is a separate bug. Your parser will quietly take the first. You can put a duplicate in a test, in a new class. The sample has no duplicate. The three output lines stay locked. In the new class, keep two ids and write that first wins, and write one assert that a duplicate itself should fail. Two separate checks.

## 3. The report format

### 3.1 One style

Keep one style. pass 201. fail expected 201 actual 400. skipped body because status 400. Build lesson-42 lives in the notebook, not in the program, so the output stays short. Not a Flipkart build number. People get faster when they read one style. In two styles they keep translating. Give the team one format. Here the format is the program's. Copy it into your notes. Do not add a new adjective. pass instead of OK. fail instead of BAD. Two words are enough for the whole track.

A body line uses the same style. pass state PLACED. fail expected PLACED actual PAID. missing key name is different because there is no actual value. Write fail missing name. Do not write expected PLACED for name. The wrong expected result causes the wrong fix. Flipkart field names are your classroom keys: id and state. amount arrives later in the contract. For now, two keys and one missing. Those are the three BodyCheck lines. Read them as three rows of the report.

### 3.2 What to leave out

Keep the report short. The relevant key and the status. Pasting a whole Flipkart response can bring both a secret and noise. The classroom body is small, so the program keeps it whole. In a real response, keep only the failing key. Remove card, address, and phone. Do not write the host. Write the lesson path. That is safety. The parser can show you the whole body because it is your code. The report that people read does not get the whole body. Two audiences. Code and log are different.

If HTML arrives, stop at the status. BodyCheck will say missing on HTML, which is a lie. Look at the content type or the first character first. If it is { or id=, use the parser. If it is <, skip. An error page like Flipkart can start with <. The classroom body does not. In the assignment, pass an HTML string and show that the parser says missing, and write a note that this is a lie because the status was 500. New class. Do not put HTML into the old output.

## 4. Headers next

### 4.1 What comes next

The next chapter is the header. It comes after status and body because 401 is often the header, not the body. An API like Flipkart would ask for a token. You will use demo-token. Not a real key. This parser does not read a header. A separate program will. Remember the order: status, body, and the header when the code is 401. On 401, skip the body and check the header. On 201, do not assume the header passed. The header has its own assert.

Assignment: a new class that prints state and id from the body state=PAID;id=10, and name as missing. Also pass on status 200 expected 200 and fail on 404 expected 200. Do not write concept-model. This is direct Java. Do not write a URL. Do not paste Flipkart JSON. Do not edit BodyCheck.java. You write the output. When it matches, you have done both a key read and a status compare, without a library.

### 4.2 Remember

Four lines to remember. Expected and actual in one style. Read by key. Do not read the body when the status fails. Do not open a socket. A Flipkart server is not in those four. Your classroom string is. You can close this chapter by saying the four lines. The parser is small. A small parser is understandable. A large library waits until the small one can come out of your mouth.

The header is the next small parser, of a name and a value. Then three negative rows. Then the contract's missing keys. All direct Java, until you take a tool's name. Flipkart stays the story, not the API. You keep saying the difference between the story and the code. That is what separates a fresher from a senior: an exact line, no live call, and no invented host.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: I read the body by key, not as one big string. | Read by key.
line: fail expected 201 actual 400 is a clear line. | Expected and actual in one line.
line: I skip the body when the status is not success. | Skip the body when status is not success.
line: Missing means the key is gone.
line: This parser is direct Java, not a library act. | Direct Java, not a library act.
line: I do not paste a live response into the report. | No live response in the report.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Read by key.** BodyCheck splits the body on semicolons, then each part on the first equals sign. The key is on the left and the value is on the right. id=10 gives id and 10. state=PLACED gives state and PLACED. There is no part for name, so missing. JSON like Flipkart would use curly braces. You learn semicolons now so the logic shows without a parser library. When JSON arrives, the split character will change and the loop will stay: find the key, take the value, and if it is absent say missing. That is the skill. A library hides that loop. You have seen the loop.
- **2. Both together.** The order is status, then key, then value. If the status is 400, the body HTML will look like a missing key. Write skip. The Postman chapter said this. A 500 page like Flipkart would be HTML. Do not treat it as JSON. Run StatusMatch first. If it passes, run BodyCheck. name missing means something when the status is 200 or 201. Otherwise missing is a false story. In the report write skipped body because status 400. Skip is not a fail.
- **3. The report format.** Keep one style. pass 201. fail expected 201 actual 400. skipped body because status 400. Build lesson-42 lives in the notebook, not in the program, so the output stays short. Not a Flipkart build number. People get faster when they read one style. In two styles they keep translating. Give the team one format. Here the format is the program's. Copy it into your notes. Do not add a new adjective. pass instead of OK. fail instead of BAD. Two words are enough for the whole track.
- **4. Headers next.** The next chapter is the header. It comes after status and body because 401 is often the header, not the body. An API like Flipkart would ask for a token. You will use demo-token. Not a real key. This parser does not read a header. A separate program will. Remember the order: status, body, and the header when the code is 401. On 401, skip the body and check the header. On 201, do not assume the header passed. The header has its own assert.
- **5. Edge.** Show a duplicate in a new class.

## Practice Questions

1. What does BodyCheck return for the three keys?

:::answer
**Answer:** id 10, state PLACED, name missing.

1. The split is on semicolons.
2. The first equals sign is used.
3. id is found even if the order changes.
4. This is not a concept model.

**Edges:** This is not Flipkart JSON.
:::

2. What does StatusMatch do with 400 and 201?

:::answer
**Answer:** fail expected 201 actual 400. 201 and 201 is pass 201.

1. You write the family yourself.
2. 400 is client.
3. This 400 did not come from a server.
4. The format is the quality.

**Edges:** A bare fail is weak.
:::

3. Why do you not read the body on status 400?

:::answer
**Answer:** HTML will look like a missing key. Write skip. Skip is not a fail.

1. A 500 page can also be HTML.
2. Status first, then the body.
3. If it starts with <, skip.
4. Do not put HTML into the old output.

**Edges:** missing means something when the status is success.
:::

4. Why not equal the whole body?

:::answer
**Answer:** It breaks on order and space. A key read is free of order.

1. id is found even if state comes first.
2. Trim hides a bug when there is no contract.
3. On a duplicate, the first wins.
4. A duplicate can be a bug of its own.

**Edges:** Show a duplicate in a new class.
:::

5. What is the difference between missing and empty?

:::answer
**Answer:** missing means the key is gone. empty means nothing after amount=.

1. name is missing in this sample.
2. The wrong word in the report is the wrong fix.
3. The negative chapter will show empty.
4. The two bugs differ.

**Edges:** Write fail missing name, not expected PLACED for name.
:::

6. Why do you not paste the whole body in the report?

:::answer
**Answer:** Secret and noise. Only the failing key. No host. No card.

1. Code and the log are different audiences.
2. The classroom body is small, so the program keeps it.
3. Write the lesson path.
4. Do not paste a Flipkart response.

**Edges:** The build lives in the notebook.
:::

## Assignment

Write a new class that prints state and id from state=PAID;id=10 and name as missing. Pass on status 200 expected 200 and fail on 404 expected 200. Direct Java, no concept-model comment, and no URL. Do not edit BodyCheck.java. Do not paste Flipkart JSON.

## Q&A

:::qa
Why do you read the body by key?
---
Equal on the whole string breaks on order and space. The loop looks at every part. id 10 and state PLACED are found. name is missing.

This is direct Java, not a library act. It is not Flipkart JSON. There is no socket.
:::

:::qa
What is the format of the status line?
---
pass 201 when they match. fail expected 201 actual 400 when they do not. Both numbers are in the line.

You add the family in the report. The program only compares exactly. A bare fail is weak.
:::

:::qa
Why skip the body when the status fails?
---
HTML builds a false story that looks like a missing key. Write skipped body because status 400. Skip is not a fail.

A 500 page can also be HTML. Status first, then the parser.
:::

:::qa
Why are missing and empty different?
---
missing means the key is gone. empty means the value is blank. The wrong word causes the wrong fix.

name is missing in this sample. amount= empty belongs to a later chapter.
:::

:::qa
What does the parser do on a duplicate key?
---
It returns the first. A duplicate can be a bug of its own. The sample has no duplicate.

In a new class keep two ids and write a separate assert. Do not break the old three lines.
:::

:::qa
Why not the whole body in the report?
---
Secret and noise. The failing key and the status are enough. Remove the card and the host.

The code can see the whole body. The log should not. There are two audiences.
:::

