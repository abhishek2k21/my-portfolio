---
title: "Postman Collections"
slug: postman-collections
section: api-testing
description: "A collection is a folder of requests. The lesson holds login, create, and fetch. The Postman UI does not open."
tags: [postman, collection, requests]
---

## Introduction

A Postman collection is a named folder of requests. The lesson collection is called lesson-orders. It holds three requests: login, create, and fetch. PostmanCount prints that, including requests 3. FolderOrder prints auth, orders, and negative as 1, 2, and 3. Both are concept models because the Postman app does not run here. This is not a private collection export from Paytm. It is a classroom folder. No request goes onto the network. You learn the name and the order. You will open the UI later when the tool is installed.

A fresher treats a collection as a test plan. A collection is a group of requests. A plan is scope. They differ. Login comes first because create may need a token. Fetch comes after create because the id comes from create. That order is a data dependency, not a secret company flow. A wallet API like Paytm would also start with auth. You claim no order of theirs. You keep a classroom order so the output stays stable. An environment variable name comes later. For now, the request names.

## 1. The name

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: The name
subtitle: Like Paytm showing lesson-orders
nodes: Login | Create | Fetch | Count
captions: auth | post | get | three
pill: ok | focus
step: 1. Login | The first request is login. | focus: 0
step: 2. Create | The second is create. | focus: 1
step: 3. Fetch | The third is fetch. | focus: 2
step: 4. Count | The count prints as 3. | focus: 3
:::

### 1.1 Three requests

:::steps
title: Three requests
subtitle: Like Paytm and Three requests
nodes: Login | Create | Fetch | Count
captions: auth | post | get | three
pill: ok | focus
step: 1. Login | The first request is login. | focus: 0
step: 2. Create | The second is create. | focus: 1
step: 3. Fetch | The third is fetch. | focus: 2
step: 4. Count | The count prints as 3. | focus: 3
:::

PostmanCount prints collection lesson-orders first, then requests 3, then each name. The count is the array length, not a hard-coded 3, so a new name would change the count with it. If you add a fourth name the line becomes requests 4 and the expected output changes. That is why the sample stays locked. A collection like Paytm can hold dozens of requests. You learn from three. Each request can have its own method: login POST, create POST, fetch GET. The program does not print the method. That is the next detail. For now, the name and the count.

Name requests after behaviour. login, create, fetch. request1 is weak. Do not copy real Paytm endpoint names. Classroom names are enough. The collection name is also lesson-orders, not production orders. A wrong name makes someone think of a live host. Write in a comment that this is a model. The concept-model comment is in the program. Also write in the report that Postman did not run. Do not show a fake green collection run. The print is your run.

Postman is not running here. The collection name and three request names are printed.

```java PostmanCount.java run
public class PostmanCount {
    public static void main(String[] args) {
        // concept-model
        String[] names = {"login", "create", "fetch"};
        System.out.println("collection lesson-orders");
        System.out.println("requests " + names.length);
        for (String name : names) {
            System.out.println("request " + name);
        }
    }
}
```

**Expected output**

```output
collection lesson-orders
requests 3
request login
request create
request fetch
```

### 1.2 Folders

:::steps
title: Folders
subtitle: Like Paytm and Folders
nodes: Auth | Orders | Negative | Num
captions: 1 | 2 | 3 | order
pill: ok | focus
step: 1. Auth | Folder 1 is auth. | focus: 0
step: 2. Orders | Folder 2 is orders. | focus: 1
step: 3. Negative | Folder 3 is negative. | focus: 2
step: 4. Num | The number shows a fixed order. | focus: 3
:::

FolderOrder numbers three folders. Auth is first because of the token. Orders is in the middle because it is the happy path. Negative is last because you read it after the happy path, not before. This is a Postman UI tree, as a model. On an app like Paytm, keeping a negative folder apart is useful so nobody treats it as smoke. Smoke is small. Negative can be a whole folder. Do not make them one folder. The program prints the order. It does not send a request. The UI does not open.

Also write the request order inside a folder. Auth holds only login. Orders holds create then fetch. Negative holds empty amount and a bad type, which are a later chapter. You claim no real Paytm negative set. You keep two names. A collection makes sense when you can show the tree to someone else without opening the app. The print is that tree. If you must change the order, change the array and the expected output, not quietly. A quiet order looks different on the next machine.

Folder order inside the collection is fixed: auth, orders, negative. The Postman UI does not open.

```java FolderOrder.java run
public class FolderOrder {
    public static void main(String[] args) {
        // concept-model
        String[] folders = {"auth", "orders", "negative"};
        for (int i = 0; i < folders.length; i++) {
            System.out.println((i + 1) + " " + folders[i]);
        }
    }
}
```

**Expected output**

```output
1 auth
2 orders
3 negative
```

## 2. A variable name

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: A variable name
subtitle: Like Paytm showing token and id
nodes: Token | Id | Name | Not
captions: auth | create | lesson | secret
pill: ok | focus
step: 1. Token | Login stores a token name. | focus: 0
step: 2. Id | Create stores an id name. | focus: 1
step: 3. Name | The name is lesson-token. | focus: 2
step: 4. Not | The value is not a real key. | focus: 3
:::

### 2.1 What gets stored

:::steps
title: What gets stored
subtitle: Like Paytm and What gets stored
nodes: Token | Id | Name | Not
captions: auth | create | lesson | secret
pill: ok | focus
step: 1. Token | Login stores a token name. | focus: 0
step: 2. Id | Create stores an id name. | focus: 1
step: 3. Name | The name is lesson-token. | focus: 2
step: 4. Not | The value is not a real key. | focus: 3
:::

The idea of collection variables: after login, a token name is saved, and after create, an id. The next request reads that name. The classroom values are demo-token and 10. A live Paytm token will not appear here. You write the variable name and leave a real value in a secret manager. A lesson value may be printed because it is fake. A real value should not be printed. The program does not print variables yet. Write in your notebook: lesson-token and lesson-id. The name stays. The value can change.

A hard-coded id 10 can break every run if create returns a new id. That is why a variable exists. It is like data-driven UI: one flow, changing values. An order id like Paytm would be new each time. You lock 10 only when it is a body example, not a live create. Create does not run in this chapter. Id 10 is a label. When you write Postman tests, you will look for id=10 in a body, not on the network. The next chapter's program does that. The collection is structure first. The test is the assert later.

### 2.2 The environment

:::steps
title: The environment
subtitle: Like Paytm and The environment
nodes: Local | Lesson | Prod | Pick
captions: name | host | no | one
pill: ok | focus
step: 1. Local | Local is an environment name. | focus: 0
step: 2. Lesson | The host is lesson-host. | focus: 1
step: 3. Prod | Production is not the default. | focus: 2
step: 4. Pick | One environment at a time. | focus: 3
:::

A Postman environment is a set of variables: baseUrl and token. The lesson baseUrl is lesson-host, not a real https domain. Do not make production the default. Do not write a real Paytm host here. Pick one environment at a time, or you will think local is running while the request goes somewhere else. No request goes out here, and the habit still matters. The program does not print the host in this chapter. Write one notebook line: environment lesson, baseUrl lesson-host. The environment is separate from the collection. The collection is requests. The environment is values.

Commit an environment file to git only when the values are lesson values. Do not commit a real token. A Paytm key would stay in history. A classroom file may contain only the words lesson-host and demo-token. If you must share the file, read the values first. This is the secret rule from the UI framework. A collection JSON is shared too. It should hold the variable name, not the token value. The name is safe. The value is not. In the model you do not print braces. You keep the concept simple.

## 3. Not running it

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: Not running it
subtitle: Like Paytm showing the print is the run
nodes: App | Print | Say | Later
captions: closed | lines | model | install
pill: ok | focus
step: 1. App | The Postman app is closed. | focus: 0
step: 2. Print | The Java print shows the collection. | focus: 1
step: 3. Say | In an interview, say model. | focus: 2
step: 4. Later | Install is later work. | focus: 3
:::

### 3.1 The truth

:::steps
title: The truth
subtitle: Like Paytm and The truth
nodes: App | Print | Say | Later
captions: closed | lines | model | install
pill: ok | focus
step: 1. App | The Postman app is closed. | focus: 0
step: 2. Print | The Java print shows the collection. | focus: 1
step: 3. Say | In an interview, say model. | focus: 2
step: 4. Later | Install is later work. | focus: 3
:::

The truth is that you did not open a Postman window. You printed names in Java. You claim no collection runner from Paytm. In an interview say: you modeled a collection with three requests and three folders. You did not send them. When you install the tool, build these same names. Do not change the order without a reason. If there is a reason, the expected output changes too, because the order is the test here. The test of a collection is that the names and the count stay stable.

If someone asks for a collection export, you can write the classroom JSON shape in a notebook, with no secret in a file. Name, item names, folder names. Do not ask for or send an exported Paytm file. That may be their data. Your data is three strings. The program gives those strings. Copy them into your note. In the next chapter you will put a status check on those same names. A collection without a test is a list. The test is the next page.

### 3.2 A review

:::steps
title: A review
subtitle: Like Paytm and A review
nodes: Names | Order | Secret | Model
captions: clear | fixed | out | comment
pill: ok | focus
step: 1. Names | The names are behaviour. | focus: 0
step: 2. Order | Auth first, negative after. | focus: 1
step: 3. Secret | The token value stays outside. | focus: 2
step: 4. Model | The comment says concept-model. | focus: 3
:::

Four review questions. Are the names better than request1? Did negative slip into smoke? Is a token value in the file? Does the comment say Postman did not run? Do not share a collection without four yes answers. A team like Paytm would review this way. In the classroom you do it yourself. Run both PostmanCount and FolderOrder. Match the output. If it does not match, you changed the array. Return to the locked sample.

Do not use the collection in place of a test plan. A plan has scope and exit. A collection has requests. You can write in the plan: this round runs the lesson-orders collection. Do not paste the whole JSON into the plan. A link is enough. A Paytm plan is not your plan. Your plan is the page you learned in the first track. The collection is one tool for that page. The tool does not replace the page.

## 4. The next test

:::company
name: Paytm
url: https://paytm.com
hi: Paytm ki public site https://paytm.com/ pe recharge aur payment options browser mein dikhte hain. Is chapter ke numbers lesson values hain, Paytm ka private data nahi.
en: Paytm's public site at https://paytm.com/ shows recharge and payment options a person can start in the browser. The numbers in this chapter are lesson values, not private data from Paytm.
:::

:::steps
title: The next test
subtitle: Like Paytm showing a status assert
nodes: Status | Body | Name | Model
captions: 200 | id | request | print
pill: ok | focus
step: 1. Status | 200 will pass. | focus: 0
step: 2. Body | id=10 will pass. | focus: 1
step: 3. Name | The request name will stay. | focus: 2
step: 4. Model | Postman still will not run. | focus: 3
:::

### 4.1 What will be checked

:::steps
title: What will be checked
subtitle: Like Paytm and What will be checked
nodes: Status | Body | Name | Model
captions: 200 | id | request | print
pill: ok | focus
step: 1. Status | 200 will pass. | focus: 0
step: 2. Body | id=10 will pass. | focus: 1
step: 3. Name | The request name will stay. | focus: 2
step: 4. Model | Postman still will not run. | focus: 3
:::

In the next chapter you will check status and body on the collection's request names. 200 passes and 500 fails. A body with id=10 passes, and a body without id fails. That is a model of pm.test. A Paytm script editor will not open. A Java if will. You already understand the collection, so you know the home of the test: which request and which folder. Without a home, an assert is a number. With a home, it is a case.

Today's assignment is to write the collection tree, three folders and three requests, plus one environment line for lesson-host. Write a new Java class only if you want to print a fourth folder number. Do not edit FolderOrder. Do not attach a Paytm export. Keep the concept-model comment. Fixed output. No network. That is the pattern for the rest of the API chapters.

### 4.2 One minute

:::steps
title: One minute
subtitle: Like Paytm and One minute
nodes: Folder | Order | Secret | Truth
captions: names | auth | out | model
pill: ok | focus
step: 1. Folder | A collection is a folder of requests. | focus: 0
step: 2. Order | Auth, orders, negative. | focus: 1
step: 3. Secret | The token value stays outside. | focus: 2
step: 4. Truth | The app did not run. | focus: 3
:::

One minute: a collection is a folder of requests, not the test plan. The lesson has login, create, and fetch, inside auth, orders, and negative. You keep token values out. You did not open Postman. Paytm is the story, not the export. Then show the first two lines of PostmanCount. That is enough. Do not write a long JSON on the whiteboard. Write the names. If the names stay, the JSON can be built later.

When the names are stable, the next question is the assert. What status is expected. Which key is in the body. Both will print from Java in the next chapter, still without a network. You keep the collection before the assert because an assert has no home without a request name. A dashboard like Paytm can show asserts. You show the home first. The home is named lesson-orders.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A collection is a folder of requests, not the test plan. | A folder of requests, not the plan.
line: The lesson requests are login, create, and fetch. | login, create, and fetch.
line: Auth comes before the happy path. | Auth before the happy path.
line: I keep the token value out of the file. | The token value stays out of the file.
line: I did not open Postman. | Postman stayed closed.
line: The print is the run. | The print is the run.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. The name.** PostmanCount prints collection lesson-orders first, then requests 3, then each name. The count is the array length, not a hard-coded 3, so a new name would change the count with it. If you add a fourth name the line becomes requests 4 and the expected output changes. That is why the sample stays locked. A collection like Paytm can hold dozens of requests. You learn from three. Each request can have its own method: login POST, create POST, fetch GET. The program does not print the method. That is the next detail. For now, the name and the count.
- **2. A variable name.** The idea of collection variables: after login, a token name is saved, and after create, an id. The next request reads that name. The classroom values are demo-token and 10. A live Paytm token will not appear here. You write the variable name and leave a real value in a secret manager. A lesson value may be printed because it is fake. A real value should not be printed. The program does not print variables yet. Write in your notebook: lesson-token and lesson-id. The name stays. The value can change.
- **3. Not running it.** The truth is that you did not open a Postman window. You printed names in Java. You claim no collection runner from Paytm. In an interview say: you modeled a collection with three requests and three folders. You did not send them. When you install the tool, build these same names. Do not change the order without a reason. If there is a reason, the expected output changes too, because the order is the test here. The test of a collection is that the names and the count stay stable.
- **4. The next test.** In the next chapter you will check status and body on the collection's request names. 200 passes and 500 fails. A body with id=10 passes, and a body without id fails. That is a model of pm.test. A Paytm script editor will not open. A Java if will. You already understand the collection, so you know the home of the test: which request and which folder. Without a home, an assert is a number. With a home, it is a case.

## Practice Questions

1. What is the difference between a collection and a test plan?

:::answer
**Answer:** A collection is a folder of requests. A plan is scope and exit.

1. The lesson name is lesson-orders.
2. The three requests are login, create, and fetch.
3. The Postman app did not run.
4. There is no claim of a Paytm export.

**Edges:** Do not paste the whole JSON into the plan.
:::

2. Why is the folder order auth, orders, then negative?

:::answer
**Answer:** Token first, happy path in the middle, negative after. Smoke and negative are different.

1. The program prints 1, 2, and 3.
2. Do not change the order quietly.
3. Do not turn negative into smoke.
4. No request is sent.

**Edges:** The UI does not open.
:::

3. Why do you not commit the variable value?

:::answer
**Answer:** A real token would stay in history. The name lesson-token is safe. demo-token is only a classroom value.

1. A live Paytm token will not appear.
2. Id 10 is a label until create runs.
3. The environment is separate from the collection.
4. baseUrl is lesson-host.

**Edges:** Production is not the default.
:::

4. Where does requests 3 in PostmanCount come from?

:::answer
**Answer:** From the array length, not from a hard-coded number.

1. A fourth name would change the expected output.
2. The sample stays locked.
3. The names are behaviour.
4. request1 is weak.

**Edges:** The method is not printed in this program.
:::

5. What is the truth about running Postman?

:::answer
**Answer:** You did not run it. You modeled three requests and three folders. You did not send them.

1. Install comes later.
2. Write that Postman did not run in the report.
3. Do not show a fake green collection run.
4. The print is the run.

**Edges:** Do not send an exported company file.
:::

6. Why are the environment and the collection separate?

:::answer
**Answer:** The collection is requests. The environment is values. One environment at a time.

1. The habit stops the wrong-host risk.
2. The program does not print the host.
3. The word lesson-host is enough.
4. Do not write a real domain.

**Edges:** Commit only when the values are lesson values.
:::

## Assignment

Write a collection tree in your notebook: auth/login, orders/create, orders/fetch, and two negative names. Add an environment line for lesson-host. Then write a new Java class that prints a fourth folder reports as number 4, with the first three. Concept model, no network. Do not edit FolderOrder.java. Do not attach a Paytm export.

## Q&A

:::qa
What is a Postman collection?
---
A named folder of requests. lesson-orders holds login, create, and fetch. It is not a test plan.

The app does not run here. Java prints. There is no Paytm export. Nothing goes onto the network.
:::

:::qa
What does the folder order mean?
---
Auth first for the token. Orders for the happy path. Negative after so it does not become smoke. The numbers 1, 2, and 3 are fixed.

A quiet order change shows up on the next machine. Change it together with the expected output.
:::

:::qa
How do you keep a token variable?
---
Write the name lesson-token. Keep a real value in a secret manager. The classroom demo-token may be printed because it is fake.

Id 10 is a label until create runs. A hard-coded id breaks when a new id arrives.
:::

:::qa
Why is the environment separate from the collection?
---
Requests in one place, values in another. baseUrl is lesson-host. Production is not the default. One environment at a time.

You do not write a real Paytm host. The wrong-host risk still exists as a habit even when there is no call.
:::

:::qa
Did you run the collection?
---
No. I printed names. The report line says Postman did not run. I do not show a fake green run.

After install I will build these same names. The order will not change without a reason.
:::

:::qa
What is a collection without an assert?
---
A list. The assert arrives in the next chapter on status and body, still without a network. Home first, test after.

An assert has no home without a request name. That is why the collection comes first.
:::

