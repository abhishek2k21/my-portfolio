---
title: "HTTP for Testers"
slug: http-for-testers
section: api-testing
description: "Method, path, status, and body. 2xx is success, 4xx is client, and 5xx is server. No request is sent."
tags: [http, status, api]
---

## Introduction

Four words matter for an HTTP tester: method, path, status, and body. The method says what to do, such as POST. The path says where, such as /lesson/orders. The status number says what the server answered. The body is the data inside, such as amount=100. StatusFamily prints 200 and 201 as success, 400, 401, and 404 as client, and 500 as server. RequestLine prints the three parts. Neither program opens a socket. This is not a live payment API from Razorpay. It is a classroom order. The codes are data, not a response.

A fresher treats only 200 as pass and treats 201 as fail. 201 created is still in the success family. 401 is in the client family, which means something is missing in the request, not that the server crashed. 500 is the server family. The family is how you first decide which side owns the bug. A payment API like Razorpay will use these families. You claim no exact code list of theirs. You learn six lesson codes. The program prints them in a fixed order. There is no HttpURLConnection. Even if you import it, do not call it. There is no call here.

## 1. The status family

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: The status family
subtitle: Like Razorpay showing the group of a number
nodes: Success | Client | Server | Other
captions: 2xx | 4xx | 5xx | rest
pill: ok | focus
step: 1. Success | 200 and 201 are success. | focus: 0
step: 2. Client | 400, 401, and 404 are client. | focus: 1
step: 3. Server | 500 is server. | focus: 2
step: 4. Other | The rest are other. | focus: 3
:::

### 1.1 Three groups

:::steps
title: Three groups
subtitle: Like Razorpay and Three groups
nodes: Success | Client | Server | Other
captions: 2xx | 4xx | 5xx | rest
pill: ok | focus
step: 1. Success | 200 and 201 are success. | focus: 0
step: 2. Client | 400, 401, and 404 are client. | focus: 1
step: 3. Server | 500 is server. | focus: 2
step: 4. Other | The rest are other. | focus: 3
:::

The family method in StatusFamily puts a number in a group. 200 through 299 is success. 400 through 499 is client. 500 through 599 is server. The rest is other. Main runs six codes. The output is those six lines. Seeing 201 as success tells you a create can still be a pass. A create order like Razorpay often returns 201. You claim no contract of theirs. In the lesson you keep 201 as success when the expected result is a create. If the expected result is 200 and 201 arrives, that is a separate case, even inside the same family. Family is the first filter. The exact code is the second.

401 and 404 are both client, and the bugs differ. 401 means auth is missing or wrong. 404 means the path is wrong or the resource is absent. Do not put them in one ticket. On an API like Razorpay, 401 is often about a header. 404 is about a path. You will name 401 in the header chapter. Here only the family matters. The program prints both as client. Your report should still write the exact code: 401 client, not 404. Without the exact code the developer opens the wrong file. Start with the family. Finish with the code.

This is real Java. The status codes are data. No socket opens. 2xx is success, 4xx is client, and 5xx is server.

```java StatusFamily.java run
public class StatusFamily {
    static String family(int code) {
        if (code >= 200 && code <= 299) {
            return "success";
        }
        if (code >= 400 && code <= 499) {
            return "client";
        }
        if (code >= 500 && code <= 599) {
            return "server";
        }
        return "other";
    }

    public static void main(String[] args) {
        // Lesson codes only. No request is sent.
        int[] codes = {200, 201, 400, 401, 404, 500};
        for (int code : codes) {
            System.out.println(code + " " + family(code));
        }
    }
}
```

**Expected output**

```output
200 success
201 success
400 client
401 client
404 client
500 server
```

### 1.2 Parts of a request

:::steps
title: Parts of a request
subtitle: Like Razorpay and Parts of a request
nodes: Method | Path | Body | Send
captions: POST | orders | 100 | none
pill: ok | focus
step: 1. Method | POST is for a create. | focus: 0
step: 2. Path | The path is /lesson/orders. | focus: 1
step: 3. Body | The body is amount=100. | focus: 2
step: 4. Send | Nothing is sent. | focus: 3
:::

RequestLine prints three lines: method POST, path /lesson/orders, and body amount=100. That is the classroom shape of a create. GET does not ask for a body. POST does. Match the method to the body. A GET with a body is a different lesson, not this one. A charge like Razorpay would be a POST. You do not guess their path. /lesson/orders is yours. Amount 100 is a classroom value, not real money. The program comment says nothing is sent. Opening a URL would break the rule of this chapter. Print the string. Do not open a socket.

A field in the path query and a field in the body are different. amount=100 is the body. ?amount=100 would be the query. Do not mix them in one test unless the contract says so. An API like Razorpay chooses one style. In the classroom you choose the body because create data lives in the body. A query can wait for a later read. One style for now. When you join the request line to a status, the full check appears: POST this path, expect 201, body contains id. StatusFamily and RequestLine are separate programs so you can see the parts apart.

Method, path, and body are three lines. Nothing is sent. This is a classroom HTTP line.

```java RequestLine.java run
public class RequestLine {
    public static void main(String[] args) {
        // Lesson request parts. Nothing is sent.
        System.out.println("method POST");
        System.out.println("path /lesson/orders");
        System.out.println("body amount=100");
    }
}
```

**Expected output**

```output
method POST
path /lesson/orders
body amount=100
```

## 2. What pass means

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: What pass means
subtitle: Like Razorpay showing the expected status
nodes: Family | Exact | Case | Write
captions: group | number | one | both
pill: ok | focus
step: 1. Family | Look at the group first. | focus: 0
step: 2. Exact | Then the expected number. | focus: 1
step: 3. Case | 201 and 200 can be separate cases. | focus: 2
step: 4. Write | Write both in the report. | focus: 3
:::

### 2.1 The exact code

:::steps
title: The exact code
subtitle: Like Razorpay and The exact code
nodes: Family | Exact | Case | Write
captions: group | number | one | both
pill: ok | focus
step: 1. Family | Look at the group first. | focus: 0
step: 2. Exact | Then the expected number. | focus: 1
step: 3. Case | 201 and 200 can be separate cases. | focus: 2
step: 4. Write | Write both in the report. | focus: 3
:::

Family is not the whole meaning of pass. If a create expects 201, 200 is still success and the case can still fail. Write the expected number. Family only stops you from treating 500 like 400. API docs like Razorpay write the expected code. You claim no private docs page. You write a lesson expected result: POST /lesson/orders expects 201. If 200 arrives, the fail is expected 201 actual 200. That line looks like StatusMatch later. Here you start from the family so you do not call 500 a client bug.

A status without the body can be unfinished. 200 with a body of error=true is a bad pattern. Do not call that a pass. In the lesson the body amount=100 is one line and the status is another. Both should match. A response like Razorpay would contain an id. You will keep id=10 as a classroom value when the body chapter arrives. For now the request line treats the body as input, not as a response. Keep the words clear. You send a request body. You read a response body. In this chapter you do not send. You only write.

### 2.2 No socket

:::steps
title: No socket
subtitle: Like Razorpay and No socket
nodes: Data | Print | Import | Later
captions: codes | lines | none | tool
pill: ok | focus
step: 1. Data | The codes live in an array. | focus: 0
step: 2. Print | The print is the result. | focus: 1
step: 3. Import | There is no java.net import. | focus: 2
step: 4. Later | Postman is a model in the next chapter. | focus: 3
:::

The strict rule of this chapter: no network call. The codes in StatusFamily live in an array. There is no URL. There is no HttpURLConnection. Reaching a Razorpay server is not the job of this page. Do not poke their API from home either, unless you have a test key and permission. The classroom has no such permission. The print is enough. If the assignment contains a real host, treat that as wrong. A lesson host can be a word. It cannot be a call.

The tool comes later. A Postman collection in the next chapter is a concept model because Postman will not run here. REST Assured is a model later too. Right now you can say the HTTP words without a tool. That is the real skill of a fresher. Do not show a Razorpay dashboard screenshot in an interview unless it is your own test account. Show the six lines. Say 401 is client and 500 is server. Say 201 can be success. That is enough.

## 3. The report

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: The report
subtitle: Like Razorpay showing the code and the family
nodes: Method | Path | Status | Body
captions: POST | path | code | text
pill: ok | focus
step: 1. Method | Write the method. | focus: 0
step: 2. Path | Write the path. | focus: 1
step: 3. Status | Actual and expected status. | focus: 2
step: 4. Body | The relevant part of the body. | focus: 3
:::

### 3.1 Four facts

:::steps
title: Four facts
subtitle: Like Razorpay and Four facts
nodes: Method | Path | Status | Body
captions: POST | path | code | text
pill: ok | focus
step: 1. Method | Write the method. | focus: 0
step: 2. Path | Write the path. | focus: 1
step: 3. Status | Actual and expected status. | focus: 2
step: 4. Body | The relevant part of the body. | focus: 3
:::

An API bug line is shorter than a UI bug line and more exact. Method POST, path /lesson/orders, expected 201, actual 500, body amount=100. On a payment like Razorpay you do not put a card number in this line. The classroom amount is enough. 500 is the server family, so you check your payload first and then the server. If the payload is amount=abc, write the client case first and do not blame 500. The family gives you that order. Also write the family word in the report: actual 500 server.

A header enters this line when the code is 401. The header chapter is separate for now. On 401, write whether the header is present or missing. Do not write the value. Write demo-token only when it is the lesson word, not a real key. A live Razorpay key never belongs in this report. If you see one by mistake, remove it from the line and say the key should be rotated. The classroom has no key. You can work from the status and the path. This safety is part of HTTP testing, not an extra.

### 3.2 The word idempotent

:::steps
title: The word idempotent
subtitle: Like Razorpay and The word idempotent
nodes: POST | GET | Again | Care
captions: create | read | twice | row
pill: ok | focus
step: 1. POST | POST twice can create two orders. | focus: 0
step: 2. GET | GET twice is the same read. | focus: 1
step: 3. Again | Running again depends on the method. | focus: 2
step: 4. Care | A shared id behaves like shared data. | focus: 3
:::

Running POST twice can create two lesson orders. GET twice reads. Protect test data with that difference. Each POST should bring its own amount or its own lesson id, or the second test will read the first order. This is the same idea as the shared coupon in UI. A charge like Razorpay landing twice would be bad, so in the classroom you also refuse a second POST without a new key. There is no call here, and the habit starts now. RequestLine prints once. A loop arrives later in data-driven API work.

Read GET as safe. A wrong path can still return 404. Safe means the data does not change. It does not mean the status is always 200. Write the expected result. A fetch like Razorpay can return 200 and a body id. 404 can also be a valid expected result when the resource is absent. The negative case comes later. For now remember this: the method says the side effect, the status says the result, and the body says the detail. Three columns. Do not write them in one cell.

## 4. A collection next

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: A collection next
subtitle: Like Razorpay showing a group of requests
nodes: Tool | Model | Names | No
captions: postman | print | three | ui
pill: ok | focus
step: 1. Tool | Postman is the next chapter. | focus: 0
step: 2. Model | It will be a concept model. | focus: 1
step: 3. Names | Three request names will print. | focus: 2
step: 4. No | The UI will not open. | focus: 3
:::

### 4.1 What comes next

:::steps
title: What comes next
subtitle: Like Razorpay and What comes next
nodes: Tool | Model | Names | No
captions: postman | print | three | ui
pill: ok | focus
step: 1. Tool | Postman is the next chapter. | focus: 0
step: 2. Model | It will be a concept model. | focus: 1
step: 3. Names | Three request names will print. | focus: 2
step: 4. No | The UI will not open. | focus: 3
:::

In the next chapter you will keep requests in a collection. Login, create, and fetch. The order is fixed. Postman the product will not run. A Java array will run, with a concept-model comment. A team like Razorpay will keep a collection. You claim no file of theirs. You learn three names. The HTTP status is already yours. A collection is only a folder of those requests. Without the status, a collection is a pretty list. Family first, then the folder.

In an interview, say this much for now: you group status codes into success, client, and server, then you still assert the exact code. 201 can be success. 401 is client. 500 is server. You do not call the network in this lesson. Amount 100 is a classroom value, not a Razorpay charge. Then show the six lines. If they ask for a live call, say you have no test key and you do not call without permission. That refusal is a skill too.

### 4.2 A checklist

:::steps
title: A checklist
subtitle: Like Razorpay and A checklist
nodes: Code | Family | Exact | Safe
captions: number | group | expect | no call
pill: ok | focus
step: 1. Code | Write the actual code. | focus: 0
step: 2. Family | Write the family. | focus: 1
step: 3. Exact | Write the expected code. | focus: 2
step: 4. Safe | Do not write a key or a card. | focus: 3
:::

Every API note has four things. The actual code, the family, the expected code, and the classroom part of the body. No card number. No key. Do not copy a Razorpay test card here either. Lesson amount=100 is enough. A StatusFamily line is the actual result. You write the expected result. They are different. When they match, it is a pass. That will stay the rule for later tools. The tool will change. The four things will not.

Assignment: a new class that prints 204 as success, 403 as client, and 503 as server. Do not use HttpURLConnection. Do not write a Razorpay URL. Three output lines. Do not edit StatusFamily.java. Then write one line on why 204 can still fail a case that expected 201, even though both are success. Both ideas together. Family and the exact code.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: 201 can still be a success. | 201 can be success.
line: 401 is a client problem. 500 is a server problem. | 401 client. 500 server.
line: I write the method, the path, and the body. | Method, path, and body.
line: I do not send a request in this lesson. | No request is sent.
line: I will not put a live key in the report. | No live key in the report.
line: Family first, then the exact code. | Family first, then the exact code.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The status family.** The family method in StatusFamily puts a number in a group. 200 through 299 is success. 400 through 499 is client. 500 through 599 is server. The rest is other. Main runs six codes. The output is those six lines. Seeing 201 as success tells you a create can still be a pass. A create order like Razorpay often returns 201. You claim no contract of theirs. In the lesson you keep 201 as success when the expected result is a create. If the expected result is 200 and 201 arrives, that is a separate case, even inside the same family. Family is the first filter. The exact code is the second.
- **2. What pass means.** Family is not the whole meaning of pass. If a create expects 201, 200 is still success and the case can still fail. Write the expected number. Family only stops you from treating 500 like 400. API docs like Razorpay write the expected code. You claim no private docs page. You write a lesson expected result: POST /lesson/orders expects 201. If 200 arrives, the fail is expected 201 actual 200. That line looks like StatusMatch later. Here you start from the family so you do not call 500 a client bug.
- **3. The report.** An API bug line is shorter than a UI bug line and more exact. Method POST, path /lesson/orders, expected 201, actual 500, body amount=100. On a payment like Razorpay you do not put a card number in this line. The classroom amount is enough. 500 is the server family, so you check your payload first and then the server. If the payload is amount=abc, write the client case first and do not blame 500. The family gives you that order. Also write the family word in the report: actual 500 server.
- **4. A collection next.** In the next chapter you will keep requests in a collection. Login, create, and fetch. The order is fixed. Postman the product will not run. A Java array will run, with a concept-model comment. A team like Razorpay will keep a collection. You claim no file of theirs. You learn three names. The HTTP status is already yours. A collection is only a folder of those requests. Without the status, a collection is a pretty list. Family first, then the folder.

## Practice Questions

1. Which family holds 200, 201, 401, and 500?

:::answer
**Answer:** 200 and 201 are success. 401 is client. 500 is server.

1. The program prints six lines.
2. 404 is also client.
3. Family is not the exact code.
4. No socket opens.

**Edges:** Do not treat 201 as fail only because it is not 200.
:::

2. What are the three parts of the request line?

:::answer
**Answer:** method POST, path /lesson/orders, body amount=100. Nothing is sent.

1. This lesson's GET does not ask for a body.
2. Query and body are different.
3. 100 is a classroom amount.
4. You do not guess a Razorpay path.

**Edges:** Opening a URL breaks the rule.
:::

3. Why are 401 and 404 not one ticket?

:::answer
**Answer:** 401 is auth. 404 is the path or the resource. Both are client, and the bugs differ.

1. Write the exact code in the report.
2. Family first, code after.
3. Do not write the header value on a 401.
4. A live key never belongs in the report.

**Edges:** Do not call 500 a client bug.
:::

4. Why is POST twice dangerous?

:::answer
**Answer:** Two orders can be created. Each call should bring its own key. GET twice is a read.

1. This is like a shared coupon.
2. There is no call here.
3. Build the habit now.
4. A loop comes later.

**Edges:** Do not land a real charge twice.
:::

5. Why is 200 with error=true not a pass?

:::answer
**Answer:** Status and body should both match. A bad pattern is not a pass.

1. Request body and response body are different.
2. This chapter does not send.
3. id=10 arrives later.
4. Write the expected result.

**Edges:** Family is the first filter.
:::

6. Why do you not make a live API call?

:::answer
**Answer:** There is no permission and no test key. The classroom print is enough. A real host in the assignment is wrong.

1. HttpURLConnection is not here.
2. A Razorpay server is not the target.
3. The refusal is a skill too.
4. Show the six lines.

**Edges:** A lesson host can be a word, not a call.
:::

## Assignment

Write a new class that prints 204 as success, 403 as client, and 503 as server. No network import. No Razorpay URL. Do not edit StatusFamily.java. Also write one paragraph on why 204 can still fail a case that expected 201 even though both are in the success family. Do not write a card number.

## Q&A

:::qa
What does a status code family tell you?
---
2xx is success, 4xx is client, and 5xx is server. 201 can be success. 401 is client. 500 is server. Family is the first filter.

Write the exact expected code separately. 200 can fail when 201 was required. No socket opens. This is not a live Razorpay API.
:::

:::qa
What is the difference between 401 and 500?
---
401 is client, an auth problem in the request. 500 is server. Do not put them in one ticket. 404 is also client, and it is a path bug.

Write both the exact code and the family in the report. Do not write the header value.
:::

:::qa
Which parts of a request do you write?
---
Method, path, and body. The lesson is POST /lesson/orders with amount=100. Nothing is sent. GET in this lesson does not ask for a body.

The query is different. You do not guess a real path. The amount is a classroom value.
:::

:::qa
Why is running POST twice different from GET?
---
POST can create two orders. GET reads again. Each POST should bring its own key. That is flaky in the same way as shared data.

There is no call in this chapter. The habit starts in the writing.
:::

:::qa
Why is a network call forbidden in this lesson?
---
There is no permission and no test key. The codes live in an array. Reaching a Razorpay server is not the job of the page.

Do not call in homework without permission either. The refusal is a skill. The print is enough.
:::

:::qa
What do you call 200 with error=true?
---
Not a pass. Status and body both need an expected result. The bad pattern is its own bug.

Keep the words request body and response body apart. In this chapter you do not send.
:::

