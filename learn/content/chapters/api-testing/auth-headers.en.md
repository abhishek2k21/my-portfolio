---
title: "Auth Headers"
slug: auth-headers
section: api-testing
description: "Authorization with demo-token is pass. An empty token is fail. A wrong name is fail. 401 names a missing header. No request is sent."
tags: [auth, header, token]
---

## Introduction

The auth header name is Authorization and the value is a token. The lesson value is demo-token. HeaderCheck prints three cases: pass demo token, fail empty token, and fail wrong header. AuthMissing prints pass when the header is present and fail 401 missing header when it is not. This is not a live IRCTC login. It is a classroom ticket API. No request is sent. 401 here is a name you use when the header is absent. A server did not send this 401. You wrote the condition. There is no real key in this file.

A fresher sticks the token in the URL or pastes it into the report. Both are wrong. Keep the name in the header. In the report write only present or missing, and write the value only when it is the lesson word. A session id on a site like IRCTC is very sensitive. You learn from a classroom word. The wrong header name X-Other fails because the contract asks for Authorization. A custom name is not fine until the lesson contract says so. Here the contract is Authorization.

## 1. Name and value

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Name and value
subtitle: Like IRCTC showing Authorization and demo-token
nodes: Ok | Empty | Wrong | Stop
captions: pass | blank | name | no call
pill: ok | focus
step: 1. Ok | The right name and demo-token is pass. | focus: 0
step: 2. Empty | An empty value is fail empty token. | focus: 1
step: 3. Wrong | X-Other is fail wrong header. | focus: 2
step: 4. Stop | No request is sent. | focus: 3
:::

### 1.1 Three results

:::steps
title: Three results
subtitle: Like IRCTC and Three results
nodes: Ok | Empty | Wrong | Stop
captions: pass | blank | name | no call
pill: ok | focus
step: 1. Ok | The right name and demo-token is pass. | focus: 0
step: 2. Empty | An empty value is fail empty token. | focus: 1
step: 3. Wrong | X-Other is fail wrong header. | focus: 2
step: 4. Stop | No request is sent. | focus: 3
:::

HeaderCheck looks at the name first. If it is not Authorization, fail wrong header, even when the value is right. If the name is right and the value is empty, fail empty token. If the name is right and the value is demo-token, pass. A third branch returns fail unexpected for any other value, and the sample does not take it. A client like IRCTC would send a token. You print nothing except demo-token. The order of checks matters: name first, empty next, exact value last. The reverse order can call empty a wrong header. The message would be wrong.

The word Bearer is not in this lesson. The value is only demo-token. Read a real scheme later, when you have a project. You claim no IRCTC header format. You lock the name Authorization. Mixing a scheme breaks the sample. In the assignment you can pass Bearer demo-token in a new class if you change the expected result. Do not add Bearer to the old file. The three lines stay locked. A new scheme is a new test.

Authorization with demo-token is pass. An empty token is fail. A wrong name is fail. The token is a lesson word.

```java HeaderCheck.java run
public class HeaderCheck {
    static String check(String name, String value) {
        if (!name.equals("Authorization")) {
            return "fail wrong header";
        }
        if (value.isEmpty()) {
            return "fail empty token";
        }
        if (value.equals("demo-token")) {
            return "pass demo token";
        }
        return "fail unexpected";
    }

    public static void main(String[] args) {
        // The token is a lesson word. No request leaves this program.
        System.out.println(check("Authorization", "demo-token"));
        System.out.println(check("Authorization", ""));
        System.out.println(check("X-Other", "demo-token"));
    }
}
```

**Expected output**

```output
pass demo token
fail empty token
fail wrong header
```

### 1.2 Missing

:::steps
title: Missing
subtitle: Like IRCTC and Missing
nodes: Present | Absent | Code | Body
captions: pass | 401 | name | skip
pill: ok | focus
step: 1. Present | A present header is pass header present. | focus: 0
step: 2. Absent | Absent is fail 401 missing header. | focus: 1
step: 3. Code | 401 is the client family. | focus: 2
step: 4. Body | On 401, skip the body. | focus: 3
:::

AuthMissing takes a boolean. true is pass header present. false is fail 401 missing header. 401 is the client family from the HTTP chapter. You do not read the body. An IRCTC error might be HTML. Write skip. This status name comes from your condition, not from a socket. There is no URL in the program. You keep present apart from the value. Present means the name arrived. Whether the value is right is HeaderCheck's job. Two programs, two questions. One question: is it there. The second: is the value right.

Do not mix 401 and 403. 401 means the system does not know who you are, a missing header or a bad token. 403 means it knows and you are not allowed. 403 is not in the lesson. You only join 401 to missing. A wrong token can be unexpected in HeaderCheck, and the sample does not show it. In the report write the exact words: missing header, not forbidden. Forbidden is the area of 403. The wrong word sends the ticket to the wrong team.

A present header is pass. A missing header is fail 401. That is a status name, not a live HTTP response.

```java AuthMissing.java run
public class AuthMissing {
    static String gate(boolean present) {
        if (present) {
            return "pass header present";
        }
        return "fail 401 missing header";
    }

    public static void main(String[] args) {
        // No Authorization header is sent anywhere.
        System.out.println(gate(true));
        System.out.println(gate(false));
    }
}
```

**Expected output**

```output
pass header present
fail 401 missing header
```

## 2. The secret

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: The secret
subtitle: Like IRCTC showing the value stays out of the report
nodes: Code | Report | Log | Note
captions: lesson | present | no | team
pill: ok | focus
step: 1. Code | The code contains only demo-token. | focus: 0
step: 2. Report | The report says present or missing. | focus: 1
step: 3. Log | The log does not get the value. | focus: 2
step: 4. Note | A real key stays in the team note. | focus: 3
:::

### 2.1 Where to write it

:::steps
title: Where to write it
subtitle: Like IRCTC and Where to write it
nodes: Code | Report | Log | Note
captions: lesson | present | no | team
pill: ok | focus
step: 1. Code | The code contains only demo-token. | focus: 0
step: 2. Report | The report says present or missing. | focus: 1
step: 3. Log | The log does not get the value. | focus: 2
step: 4. Note | A real key stays in the team note. | focus: 3
:::

demo-token may be printed because it is fake. A real IRCTC session should not be printed. If you see one by mistake, remove it from the line and say it should be rotated. The classroom has nothing to rotate. Write the habit. pass header present is enough in the report. Writing the value again is a leak. A log is a leak too. Test output is saved in CI. This course does not send a header, and you still keep the output clean. The program output is clean. Do not ruin it by putting a real key in the assignment.

Do not put the token in the URL query. ?token=demo-token gets printed in logs. A header is better because many servers log the query apart from headers. This is a common mistake on a site like IRCTC. In the classroom you also keep the token out of the query. HeaderCheck does not look at a query. If someone sends a query, that is outside this test. A separate bug: token in query. Do not merge it with the header bug. Two leaks, two tickets.

### 2.2 Which request

:::steps
title: Which request
subtitle: Like IRCTC and Which request
nodes: Login | Create | Fetch | Neg
captions: issues | sends | sends | maybe
pill: ok | focus
step: 1. Login | Login creates a token. It may not send the header. | focus: 0
step: 2. Create | Create sends the header. | focus: 1
step: 3. Fetch | Fetch sends it too. | focus: 2
step: 4. Neg | On a negative, the header is its own case. | focus: 3
:::

Not every request needs the header. Login issues the token. Create and fetch use it. In the negative folder one request expects 401 without the header. On a booking flow like IRCTC, login is separate from the ticket. You keep that split in the classroom. The collection folders already said this: auth, orders, negative. The header test sits on orders, not on login. An assert on the wrong request gives a wrong fail. Write the name: request create, header Authorization.

When a token expires, do a new login. Do not reuse the old header. The lesson has no expiry. An IRCTC session would expire. You do not run a clock. You write one line: an expired token is a later case, not this sample. The three sample lines do not depend on time. Time would make them flaky. The header check is deterministic because it is a string compare. Do not call the current time. That would change the output.

## 3. The 401 report

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: The 401 report
subtitle: Like IRCTC showing the name of missing
nodes: Request | Header | Code | Skip
captions: create | absent | 401 | body
pill: ok | focus
step: 1. Request | The request is create. | focus: 0
step: 2. Header | Authorization is missing. | focus: 1
step: 3. Code | 401 is expected on this negative. | focus: 2
step: 4. Skip | The body is skipped. | focus: 3
:::

### 3.1 The facts

:::steps
title: The facts
subtitle: Like IRCTC and The facts
nodes: Request | Header | Code | Skip
captions: create | absent | 401 | body
pill: ok | focus
step: 1. Request | The request is create. | focus: 0
step: 2. Header | Authorization is missing. | focus: 1
step: 3. Code | 401 is expected on this negative. | focus: 2
step: 4. Skip | The body is skipped. | focus: 3
:::

A 401 report: request create, header Authorization missing, expected 401, actual 401, body skipped. If actual 200 arrives without a header, the fail is expected 401 actual 200: the server left it open. An API like IRCTC should not give a ticket without a token. In the classroom you expect the same. 200 without a header is a security bug, not a success. Do not call it pass. Even though the family is success, the expected code was 401. The exact code wins.

Do not write the value in the report even on a fail. fail empty token is enough. demo-token appears in the lesson pass line only because it is a public classroom word. Not a real IRCTC cookie. In the assignment, choose your own word, such as lesson-token-2, and keep it in the pass line. Do not keep a real booking id. Let the program compare strings. Do not give it a network.

### 3.2 The wrong place

:::steps
title: The wrong place
subtitle: Like IRCTC and The wrong place
nodes: Query | Body | Header | Pick
captions: leak | maybe | yes | one
pill: ok | focus
step: 1. Query | The query is a leak. | focus: 0
step: 2. Body | The body only when the contract says so. | focus: 1
step: 3. Header | The header is the lesson home. | focus: 2
step: 4. Pick | Pick one place. | focus: 3
:::

A token should have one home. In the lesson that home is the header. Not the query. The body only when a contract clearly says the login password is in the body, not the token. A password and a token differ. An IRCTC login might put a password in the body and later calls might use a header. Do not make them one field. The login request is not the header test. The create request is the header test. The collection folders remind you. The wrong folder is the wrong assert.

Two headers together, Authorization and X-Other, are not an automatic pass when the contract asks for one. An extra header might be ignored or not. The contract says. In the lesson do not make the extra a case yet. The sample sends X-Other alone and fails. Both together belong in a new class. There is no claim about extra IRCTC headers. You learn one required name. If the required name is missing, 401. If it is present and the value is right, pass. Extra comes later.

## 4. Before negatives

:::company
name: IRCTC
url: https://www.irctc.co.in
hi: IRCTC ki public site https://www.irctc.co.in/ train ticket bechti hai aur booking ke baad PNR dikhati hai. Is chapter ke numbers lesson values hain, IRCTC ka private data nahi.
en: IRCTC's public site at https://www.irctc.co.in/ sells train tickets and shows a PNR after booking. The numbers in this chapter are lesson values, not private data from IRCTC.
:::

:::steps
title: Before negatives
subtitle: Like IRCTC showing the header is its own row
nodes: Happy | Miss | Empty | Type
captions: token | 401 | blank | later
pill: ok | focus
step: 1. Happy | demo-token is the happy path. | focus: 0
step: 2. Miss | Missing is 401. | focus: 1
step: 3. Empty | Empty is a different fail. | focus: 2
step: 4. Type | The amount type is in the next chapter. | focus: 3
:::

### 4.1 A separate case

:::steps
title: A separate case
subtitle: Like IRCTC and A separate case
nodes: Happy | Miss | Empty | Type
captions: token | 401 | blank | later
pill: ok | focus
step: 1. Happy | demo-token is the happy path. | focus: 0
step: 2. Miss | Missing is 401. | focus: 1
step: 3. Empty | Empty is a different fail. | focus: 2
step: 4. Type | The amount type is in the next chapter. | focus: 3
:::

The three header results start the negative folder, and the amount negatives are separate. Do not merge them. A bad IRCTC ticket amount would be 400. A missing header would be 401. If one request is wrong in both, two bugs hide. One wrong thing per request. One happy path. One missing. One empty. The next chapter is amount required, type, and range. Clean the header first. Then the body negatives. Debug follows that order.

Assignment: a new class that passes on lesson-token-2, fails empty on a blank value, and fails wrong header on the name Cookie. Not a concept model. Direct Java. No IRCTC URL. Do not edit HeaderCheck.java. Three lines. Do not write a real PNR. Cookie is not required in this lesson. Fail is correct. You will see that the name match is exact. cookie and Cookie can differ. The sample asks for exact Authorization. Keep the case exact too.

### 4.2 Remember

:::steps
title: Remember
subtitle: Like IRCTC and Remember
nodes: Name | Value | 401 | Out
captions: auth | demo | missing | report
pill: ok | focus
step: 1. Name | Authorization is exact. | focus: 0
step: 2. Value | demo-token is a lesson word. | focus: 1
step: 3. 401 | 401 names missing. | focus: 2
step: 4. Out | The value stays out of the report. | focus: 3
:::

Four lines: the name is exact, the value is a lesson, the code for missing is 401, and the value stays out of the report. IRCTC is the story. There is no call. That is the auth chapter. In the negative chapter you will read bad body values. Do not relearn the header there. Lock it once here. Then the amount. Then the contract that says which keys must exist. The header is also a required key, apart from the body.

In an interview say: you send Authorization only on the calls that need it, you expect 401 when it is missing, and you never print a real token. The lesson word is demo-token. You did not call IRCTC. Then show the three lines. Say Bearer syntax only when you have seen it in a project. You have not seen it here. The truth is short and enough.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: The header name is Authorization. | The name is Authorization.
line: The lesson token is demo-token. | The lesson token is demo-token.
line: A missing header expects 401. | Missing expects 401.
line: I do not put the token in the URL. | The token stays out of the URL.
line: I do not print a real session. | No real session in the print.
line: I did not call IRCTC. | No call to IRCTC.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Name and value.** HeaderCheck looks at the name first. If it is not Authorization, fail wrong header, even when the value is right. If the name is right and the value is empty, fail empty token. If the name is right and the value is demo-token, pass. A third branch returns fail unexpected for any other value, and the sample does not take it. A client like IRCTC would send a token. You print nothing except demo-token. The order of checks matters: name first, empty next, exact value last. The reverse order can call empty a wrong header. The message would be wrong.
- **2. The secret.** demo-token may be printed because it is fake. A real IRCTC session should not be printed. If you see one by mistake, remove it from the line and say it should be rotated. The classroom has nothing to rotate. Write the habit. pass header present is enough in the report. Writing the value again is a leak. A log is a leak too. Test output is saved in CI. This course does not send a header, and you still keep the output clean. The program output is clean. Do not ruin it by putting a real key in the assignment.
- **3. The 401 report.** A 401 report: request create, header Authorization missing, expected 401, actual 401, body skipped. If actual 200 arrives without a header, the fail is expected 401 actual 200: the server left it open. An API like IRCTC should not give a ticket without a token. In the classroom you expect the same. 200 without a header is a security bug, not a success. Do not call it pass. Even though the family is success, the expected code was 401. The exact code wins.
- **4. Before negatives.** The three header results start the negative folder, and the amount negatives are separate. Do not merge them. A bad IRCTC ticket amount would be 400. A missing header would be 401. If one request is wrong in both, two bugs hide. One wrong thing per request. One happy path. One missing. One empty. The next chapter is amount required, type, and range. Clean the header first. Then the body negatives. Debug follows that order.

## Practice Questions

1. What are the three HeaderCheck lines?

:::answer
**Answer:** pass demo token, fail empty token, fail wrong header.

1. The name is checked first.
2. X-Other fails even when the value is right.
3. Bearer is not in this sample.
4. No request is sent.

**Edges:** There is no claim of an IRCTC header format.
:::

2. What status name belongs to a missing header?

:::answer
**Answer:** 401. Skip the body. This is your condition, not a socket's answer.

1. 401 is the client family.
2. 403 forbidden is different.
3. Present and the value are two questions.
4. There is no URL in the program.

**Edges:** 200 without a header is a security bug.
:::

3. Why not put the token in the URL?

:::answer
**Answer:** The query gets printed in logs. The header is the better home.

1. Two leaks, two tickets.
2. Do not write the value in the report.
3. demo-token is fake, so it may be printed.
4. A real session should not be printed.

**Edges:** Keep CI output clean.
:::

4. Why is this test not on the login request?

:::answer
**Answer:** Login issues the token. Create and fetch use it. The wrong request is the wrong fail.

1. The folders are auth, orders, and negative.
2. Write the name request create.
3. Expiry is not in this sample.
4. Do not call the current time.

**Edges:** The negative without a header expects 401.
:::

5. What is the difference between 401 and 403?

:::answer
**Answer:** 401 means the system does not know who you are. 403 means it knows and you are not allowed. 403 is not in the lesson.

1. Write missing header, not forbidden.
2. The wrong word is the wrong team.
3. IRCTC might use both. No claim.
4. Keep the exact words.

**Edges:** Forbidden is the area of 403.
:::

6. Why is the name Cookie not a pass?

:::answer
**Answer:** The contract asks for Authorization. Cookie is not an exact match.

1. The case of the match should be exact.
2. Show Cookie as fail in a new class.
3. Do not break the old three lines.
4. Do not write a PNR.

**Edges:** There is one required name.
:::

## Assignment

New class: pass on lesson-token-2, fail empty on a blank value, fail wrong header on the name Cookie. Direct Java, no concept-model, no URL, and no real PNR. Do not edit HeaderCheck.java. Write three output lines.

## Q&A

:::qa
What is the lesson check for the Authorization header?
---
If the name is Authorization and the value is demo-token, pass. An empty value is fail empty. A wrong name is fail wrong header.

No request is sent. This is not an IRCTC login. There is no real key in the file.
:::

:::qa
What do you expect when the header is missing?
---
401. Skip the body. 200 without a header is a security bug, not a pass.

401 is the client family. 403 is different. Write missing header in the report.
:::

:::qa
Why do you keep the token out of the URL?
---
The query gets printed in logs. The header is a better home. Two places are two tickets.

No real value in the report. demo-token is printed only because it is fake.
:::

:::qa
Why is the header not the same on login and create?
---
Login issues the token. Create uses it. An assert on the wrong request is a wrong fail.

The folders remind you. Expiry is not in this sample. Do not run a clock.
:::

:::qa
What is the difference between 401 and 403?
---
401 means identity is unknown. 403 means identity is known and permission is not. The lesson only joins 401 to missing.

Keep the word forbidden for 403. The wrong word sends the ticket to the wrong team.
:::

:::qa
Why is Bearer not on this page?
---
Mixing a scheme breaks the sample. A new scheme is a new class. Say it when you have seen it in a project.

Here the value is only demo-token. Do not recite syntax in an interview that you have not run.
:::

