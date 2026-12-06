---
title: "Spring Security and JWT"
slug: spring-security-jwt
section: spring
description: "Learn Spring Security and JWT by tracing order 12 and amount 100 through a token check and a role check."
tags: [security, jwt, authorization]
---

## Introduction

Spring Security and JWT is a rule you should be able to say out loud in a backend interview. A security filter can stop a request before it reaches the method. A JWT is a token of three parts: header, payload, and signature. A picture that helps: the gate checks the id card first, and only then checks whether that card may enter room 12. Keep order 12 and amount 100 on a scrap of paper while you read, because small numbers make the rule visible. By the end you should trace those two numbers without guessing.

The chapter walks four stops: Authentication and authorization, Filter chain, JWT shape, and 401 and 403. Each stop uses order 12 and amount 100 so the story stays concrete. The edge case that should stay in your notes is this: no token is 401, and a token with the wrong role is 403. Those are not the same status. A correct answer names the happy path and that edge. Skip the edge and the answer sounds memorised instead of ready.

## 1. Authentication and authorization

:::company
name: Google
url: https://www.google.com/
hi: Google ke ek seekhne wale scene mein a system like Google could check a token and a role before an order is read. Yeh Google ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Security aur JWT sirf padhai ka example hai.
en: In a public learning example, a system like Google could check a token and a role before an order is read. This is not a private number and not an internal design from Google.
:::

:::steps
title: Authentication and authorization
subtitle: Like Google showing who and what before order 12
nodes: Token | User | Identity
captions: presented | parsed | known
pill: ok | focus
step: 1. Token | Put order 12 and amount 100 on the node Token. Authentication means the server now believes which user this request belongs to. | focus: 0
step: 2. User | Move to User and run the sample. Order 12 moves forward only after the user is taken from the token, and amount 100 is not shown before that. | focus: 1
step: 3. Identity | On the last node Identity, check the boundary. Sending a user id in the body is not authentication, because anyone can type id 12. | focus: 2
:::

Learn the rule by executing it once. Authentication is identity. Authorization is permission. First who, then what is allowed. The execution is small on purpose: order 12, amount 100. A USER can read order 12. A GUEST cannot read amount 100 on that same route. After that execution, Authentication and authorization is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Showing a login page with 403 is wrong when the user is already logged in and only the role is too weak. If you describe only the green case, a reviewer will ask what Authentication and authorization does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

### 1.1 Who you are

:::steps
title: Who you are
subtitle: Like Google and Who you are
nodes: Token | User | Identity
captions: presented | parsed | known
pill: ok | focus
step: 1. Token | Put order 12 and amount 100 on the node Token. Authentication means the server now believes which user this request belongs to. | focus: 0
step: 2. User | Move to User and run the sample. Order 12 moves forward only after the user is taken from the token, and amount 100 is not shown before that. | focus: 1
step: 3. Identity | On the last node Identity, check the boundary. Sending a user id in the body is not authentication, because anyone can type id 12. | focus: 2
:::

Who you are means this in plain words. Authentication means the server now believes which user this request belongs to. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Order 12 moves forward only after the user is taken from the token, and amount 100 is not shown before that. If you cannot recompute that by hand, the definition is still foggy.

The boundary for Who you are is the case people skip. Sending a user id in the body is not authentication, because anyone can type id 12. Say that failing case in the same breath as the success case for order 12 with amount 100. A happy path alone sounds memorised.

### 1.2 What you may do

:::steps
title: What you may do
subtitle: Like Google and What you may do
nodes: Role | Rule | Allow
captions: USER | read order | 200
pill: ok | focus
step: 1. Role | Put order 12 and amount 100 on the node Role. Authorization means this identity is or is not allowed to do this action. | focus: 0
step: 2. Rule | Move to Rule and run the sample. Role USER can read order 12 and amount 100. Role GUEST receives 403. | focus: 1
step: 3. Allow | On the last node Allow, check the boundary. Being an admin does not have to mean seeing every amount. Tie the rule to the action, not only to login. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. Role USER can read order 12 and amount 100. Role GUEST receives 403. Call this part What you may do. Authorization means this identity is or is not allowed to do this action. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. Being an admin does not have to mean seeing every amount. Tie the rule to the action, not only to login. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave What you may do unfinished if you skip that line.

This program shows What you may do with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java JwtRoleCheck.java run
public class JwtRoleCheck {
    public static void main(String[] args) {
        // concept-model allows USER to read order 12 and rejects GUEST
        String user = "USER";
        String guest = "GUEST";
        String allow = (user.equals("USER") || user.equals("ADMIN")) ? "200 order 12" : "403";
        String deny = (guest.equals("USER") || guest.equals("ADMIN")) ? "200 order 12" : "403";
        System.out.println(allow + " " + deny);
    }
}
```

**Expected output**

```output
200 order 12 403
```

## 2. Filter chain

:::company
name: Google
url: https://www.google.com/
hi: Google ke ek seekhne wale scene mein a system like Google could check a token and a role before an order is read. Yeh Google ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Security aur JWT sirf padhai ka example hai.
en: In a public learning example, a system like Google could check a token and a role before an order is read. This is not a private number and not an internal design from Google.
:::

:::steps
title: Filter chain
subtitle: Like Google showing order 12 passing through filters
nodes: Enter | Filter | Method
captions: http | check | controller
pill: ok | focus
step: 1. Enter | Put order 12 and amount 100 on the node Enter. Every request walks the chain from the top. The method is at the end. | focus: 0
step: 2. Filter | Move to Filter and run the sample. The request for order 12 sees the controller with amount 100 only if earlier filters did not stop it. | focus: 1
step: 3. Method | On the last node Method, check the boundary. Leaving a health url outside the chain is a separate rule. Do not mix it with the order api rule. | focus: 2
:::

Hold the helper story to one order. The filter chain is an ordered list. Each filter can pass the request on or stop it. Do the arithmetic or the status check out loud. Order 12 and amount 100 reach the method only when both the token filter and the role filter pass. That concrete line is the whole point of studying Filter chain with amount 100.

Before you close the page, say the break without looking. If the filter order is wrong, the role check runs before the token and the user is still null. Then say the success sample again: order 12, amount 100, under the name Filter chain. If either sentence is missing, the revision is not done.

### 2.1 A request passes filters

:::steps
title: A request passes filters
subtitle: Like Google and A request passes filters
nodes: Enter | Filter | Method
captions: http | check | controller
pill: ok | focus
step: 1. Enter | Put order 12 and amount 100 on the node Enter. Every request walks the chain from the top. The method is at the end. | focus: 0
step: 2. Filter | Move to Filter and run the sample. The request for order 12 sees the controller with amount 100 only if earlier filters did not stop it. | focus: 1
step: 3. Method | On the last node Method, check the boundary. Leaving a health url outside the chain is a separate rule. Do not mix it with the order api rule. | focus: 2
:::

Read this as a bug you want to prevent. Every request walks the chain from the top. The method is at the end. The safe walk uses order 12 and amount 100. The request for order 12 sees the controller with amount 100 only if earlier filters did not stop it. That is A request passes filters with the numbers still visible, not a definition floating alone.

Interviews stall on the edge, not on the definition. Leaving a health url outside the chain is a separate rule. Do not mix it with the order api rule. Keep amount 100 as the good input for A request passes filters, then show the input that must not follow the same branch. That pair is the answer.

### 2.2 Stop on failure

:::steps
title: Stop on failure
subtitle: Like Google and Stop on failure
nodes: Check | Fail | Status
captions: token or role | stop | 401 or 403
pill: ok | focus
step: 1. Check | Put order 12 and amount 100 on the node Check. On failure the filter writes the response and does not continue the chain. The controller is not called. | focus: 0
step: 2. Fail | Move to Fail and run the sample. The method that would return amount 100 for order 12 does not run when the token is empty. | focus: 1
step: 3. Status | On the last node Status, check the boundary. Skipping a second check inside the controller is wrong when the row level rule is different from the route rule. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. The method that would return amount 100 for order 12 does not run when the token is empty. On the right write the name Stop on failure. On failure the filter writes the response and does not continue the chain. The controller is not called. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Skipping a second check inside the controller is wrong when the row level rule is different from the route rule. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain Stop on failure.

## 3. JWT shape

:::company
name: Google
url: https://www.google.com/
hi: Google ke ek seekhne wale scene mein a system like Google could check a token and a role before an order is read. Yeh Google ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Security aur JWT sirf padhai ka example hai.
en: In a public learning example, a system like Google could check a token and a role before an order is read. This is not a private number and not an internal design from Google.
:::

:::steps
title: JWT shape
subtitle: Like Google showing a three part token before order 12
nodes: Header | Payload | Signature
captions: alg | claims | check
pill: ok | focus
step: 1. Header | Put order 12 and amount 100 on the node Header. The three parts are joined by dots. The header names the algorithm, the payload holds claims, and the signature is made with a secret. | focus: 0
step: 2. Payload | Move to Payload and run the sample. Access to order 12 is granted only when the three parts exist and the signature verifies before amount 100 is read. | focus: 1
step: 3. Signature | On the last node Signature, check the boundary. Allowing algorithm none removes the signature, and anyone can build a payload. | focus: 2
:::

Start from the sample, then attach the name. Order 12 carries amount 100. The signature is checked before order 12 is read. Amount 100 is not a secret stored in the payload. Call this part JWT shape. A JWT has a header, a payload, and a signature. The signature shows the payload was not edited. A fresher should be able to repeat those two sentences without a slide.

Now break the sample on purpose. The payload is base64, not encrypted. Anything you put there can be read by the client. Order 12 with amount 100 can still be the success row in your notes, but the boundary shows what the code must refuse or redo. Leave JWT shape unfinished if you skip that line.

### 3.1 Three parts

:::steps
title: Three parts
subtitle: Like Google and Three parts
nodes: Header | Payload | Signature
captions: alg | claims | check
pill: ok | focus
step: 1. Header | Put order 12 and amount 100 on the node Header. The three parts are joined by dots. The header names the algorithm, the payload holds claims, and the signature is made with a secret. | focus: 0
step: 2. Payload | Move to Payload and run the sample. Access to order 12 is granted only when the three parts exist and the signature verifies before amount 100 is read. | focus: 1
step: 3. Signature | On the last node Signature, check the boundary. Allowing algorithm none removes the signature, and anyone can build a payload. | focus: 2
:::

A reviewer asks what Three parts changes for a single request. The three parts are joined by dots. The header names the algorithm, the payload holds claims, and the signature is made with a secret. You answer with the sample, not with a diagram full of arrows. Access to order 12 is granted only when the three parts exist and the signature verifies before amount 100 is read. Order 12 and amount 100 stay on the page until the result is obvious.

Check the rule twice. First with amount 100 on order 12, which should pass the happy path of Three parts. Then apply this break: Allowing algorithm none removes the signature, and anyone can build a payload. Both checks belong in the spoken answer. Keep the name Three parts tied to order 12 and amount 100 so the revision stays concrete.

### 3.2 Do not put the secret in the token

:::steps
title: Do not put the secret in the token
subtitle: Like Google and Do not put the secret in the token
nodes: Secret | Sign | Payload
captions: server only | makes signature | no password
pill: ok | focus
step: 1. Secret | Put order 12 and amount 100 on the node Secret. The secret stays only on the server. It does not go in the payload, or anyone who reads the token reads the secret. | focus: 0
step: 2. Sign | Move to Sign and run the sample. Order 12 and amount 100 can be claims, but a database password cannot be a claim. | focus: 1
step: 3. Payload | On the last node Payload, check the boundary. Do not write the whole token in the log. A leaked signature can be sent again until it expires. | focus: 2
:::

Learn the rule by executing it once. The secret stays only on the server. It does not go in the payload, or anyone who reads the token reads the secret. The execution is small on purpose: order 12, amount 100. Order 12 and amount 100 can be claims, but a database password cannot be a claim. After that execution, Do not put the secret in the token is a thing you did, not a heading you memorised.

The failure mode is part of the feature. Do not write the whole token in the log. A leaked signature can be sent again until it expires. If you describe only the green case, a reviewer will ask what Do not put the secret in the token does when the input is missing, empty, zero, late, or repeated. Use the break you just read, not a vague promise.

## 4. 401 and 403

:::company
name: Google
url: https://www.google.com/
hi: Google ke ek seekhne wale scene mein a system like Google could check a token and a role before an order is read. Yeh Google ka private number nahi hai, kyunki andar ka design humein pata nahi, aur Spring Security aur JWT sirf padhai ka example hai.
en: In a public learning example, a system like Google could check a token and a role before an order is read. This is not a private number and not an internal design from Google.
:::

:::steps
title: 401 and 403
subtitle: Like Google showing order 12 without a token returning 401
nodes: Empty | Filter | 401
captions: no token | stops | unauthorized
pill: ok | focus
step: 1. Empty | Put order 12 and amount 100 on the node Empty. Send 401 when the token is absent, expired, or the signature is wrong. | focus: 0
step: 2. Filter | Move to Filter and run the sample. With an empty token, amount 100 for order 12 is not read, and the response is 401 missing token. | focus: 1
step: 3. 401 | On the last node 401, check the boundary. Do not write in the 401 body that the user does not exist, or you hand out a list of usernames. | focus: 2
:::

Picture a whiteboard. On the left write order 12 and amount 100. An empty token on order 12 returns 401. A GUEST role returns 403. Amount 100 is returned in neither case. On the right write the name 401 and 403. 401 means no identity was found. 403 means an identity was found but the action is forbidden. The two sides belong together, or the answer is only a slogan.

A service that only rehearses the success path will ship the bug. Turning both into 404 leaves the client unsure whether to log in or to ask for permission. Write the bad input under the good one. The good one stays order 12 and amount 100 while you explain 401 and 403.

### 4.1 Missing token is 401

:::steps
title: Missing token is 401
subtitle: Like Google and Missing token is 401
nodes: Empty | Filter | 401
captions: no token | stops | unauthorized
pill: ok | focus
step: 1. Empty | Put order 12 and amount 100 on the node Empty. Send 401 when the token is absent, expired, or the signature is wrong. | focus: 0
step: 2. Filter | Move to Filter and run the sample. With an empty token, amount 100 for order 12 is not read, and the response is 401 missing token. | focus: 1
step: 3. 401 | On the last node 401, check the boundary. Do not write in the 401 body that the user does not exist, or you hand out a list of usernames. | focus: 2
:::

Separate the word from the effect. The word is Missing token is 401. The effect on the sample is next. Send 401 when the token is absent, expired, or the signature is wrong. With an empty token, amount 100 for order 12 is not read, and the response is 401 missing token. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

Put the boundary next to the result. Do not write in the 401 body that the user does not exist, or you hand out a list of usernames. Do not invent a private metric for a company while you explain it. The only numbers you need are order 12 and amount 100, plus the break that Missing token is 401 must handle.

This program shows Missing token is 401 with the JDK only. It is a concept-model because the framework jars are not on the classpath. The printed line is fixed, so you can match it by hand for order 12 and amount 100.

```java JwtNoToken.java run
public class JwtNoToken {
    public static void main(String[] args) {
        // concept-model rejects an empty token before amount 100 is read
        String token = "";
        System.out.println(token.isEmpty() ? "401 missing token order 12" : "200 amount 100");
    }
}
```

**Expected output**

```output
401 missing token order 12
```

### 4.2 Wrong role is 403

:::steps
title: Wrong role is 403
subtitle: Like Google and Wrong role is 403
nodes: User | Role | 403
captions: known | too weak | forbidden
pill: ok | focus
step: 1. User | Put order 12 and amount 100 on the node User. 403 is used when the server knows who you are, but this action is not allowed. | focus: 0
step: 2. Role | Move to Role and run the sample. A GUEST cannot read amount 100 for order 12, so the status is 403, not 401. | focus: 1
step: 3. 403 | On the last node 403, check the boundary. A retry does not fix 403. Change the role or do not send the request. | focus: 2
:::

Hold the helper story to one order. 403 is used when the server knows who you are, but this action is not allowed. Do the arithmetic or the status check out loud. A GUEST cannot read amount 100 for order 12, so the status is 403, not 401. That concrete line is the whole point of studying Wrong role is 403 with amount 100.

Before you close the page, say the break without looking. A retry does not fix 403. Change the role or do not send the request. Then say the success sample again: order 12, amount 100, under the name Wrong role is 403. If either sentence is missing, the revision is not done.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: Authentication means the server now believes which user this request belongs to. | Authentication means the server now believes which user this request belongs to.
line: Authorization means this identity is or is not allowed to do this. | Authorization means this identity is or is not allowed to do this action.
line: Every request walks the chain from the top The method is at. | Every request walks the chain from the top. The method is at the end.
line: On failure the filter writes the response and does not continue the. | On failure the filter writes the response and does not continue the chain. The controller is not called.
line: The three parts are joined by dots The header names the algorithm,. | The three parts are joined by dots. The header names the algorithm, the payload holds claims, and the signature is made with a secret.
line: The secret stays only on the server It does not go in. | The secret stays only on the server. It does not go in the payload, or anyone who reads the token reads the secret.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Authentication and authorization.** Who you are means this in plain words. Authentication means the server now believes which user this request belongs to. Walk the numbers before you add tool names. Order id is 12 and the amount is 100. Order 12 moves forward only after the user is taken from the token, and amount 100 is not shown before that. If you cannot recompute that by hand, the definition is still foggy.
- **2. Filter chain.** Read this as a bug you want to prevent. Every request walks the chain from the top. The method is at the end. The safe walk uses order 12 and amount 100. The request for order 12 sees the controller with amount 100 only if earlier filters did not stop it. That is A request passes filters with the numbers still visible, not a definition floating alone.
- **3. JWT shape.** A reviewer asks what Three parts changes for a single request. The three parts are joined by dots. The header names the algorithm, the payload holds claims, and the signature is made with a secret. You answer with the sample, not with a diagram full of arrows. Access to order 12 is granted only when the three parts exist and the signature verifies before amount 100 is read. Order 12 and amount 100 stay on the page until the result is obvious.
- **4. 401 and 403.** Separate the word from the effect. The word is Missing token is 401. The effect on the sample is next. Send 401 when the token is absent, expired, or the signature is wrong. With an empty token, amount 100 for order 12 is not read, and the response is 401 missing token. Anyone who can only say the word, and cannot show order 12 and amount 100, is not ready for the interview yet.

## Practice Questions

1. Explain Who you are using order 12 and amount 100. What is the direct result, and what breaks at the boundary?

:::answer
**Answer:** Direct answer: Authentication means the server now believes which user this request belongs to. Sample: Order 12 moves forward only after the user is taken from the token, and amount 100 is not shown before that.

1. Write the inputs: order id 12 and amount 100. The node Token holds that sample.
2. Apply the rule: Authentication means the server now believes which user this request belongs to.
3. Compute the sample result: Order 12 moves forward only after the user is taken from the token, and amount 100 is not shown before that.
4. After that, write the boundary: Sending a user id in the body is not authentication, because anyone can type id 12.

**Edges:** Boundary: Sending a user id in the body is not authentication, because anyone can type id 12. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

2. A reviewer asks you to dry-run What you may do. Start from order 12 with amount 100. What do you write on the page?

:::answer
**Answer:** Direct answer: Authorization means this identity is or is not allowed to do this action. Sample: Role USER can read order 12 and amount 100. Role GUEST receives 403.

1. Write the inputs: order id 12 and amount 100. The node Role holds that sample.
2. Apply the rule: Authorization means this identity is or is not allowed to do this action.
3. Compute the sample result: Role USER can read order 12 and amount 100. Role GUEST receives 403.
4. After that, write the boundary: Being an admin does not have to mean seeing every amount. Tie the rule to the action, not only to login.

**Edges:** Boundary: Being an admin does not have to mean seeing every amount. Tie the rule to the action, not only to login. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

3. Why does A request passes filters change the outcome for amount 100 on order 12, and which input must be treated differently?

:::answer
**Answer:** Direct answer: Every request walks the chain from the top. The method is at the end. Sample: The request for order 12 sees the controller with amount 100 only if earlier filters did not stop it.

1. Write the inputs: order id 12 and amount 100. The node Enter holds that sample.
2. Apply the rule: Every request walks the chain from the top. The method is at the end.
3. Compute the sample result: The request for order 12 sees the controller with amount 100 only if earlier filters did not stop it.
4. After that, write the boundary: Leaving a health url outside the chain is a separate rule. Do not mix it with the order api rule.

**Edges:** Boundary: Leaving a health url outside the chain is a separate rule. Do not mix it with the order api rule. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

4. Walk Stop on failure by hand. The id is 12 and the amount is 100. Where can this still fail?

:::answer
**Answer:** Direct answer: On failure the filter writes the response and does not continue the chain. The controller is not called. Sample: The method that would return amount 100 for order 12 does not run when the token is empty.

1. Write the inputs: order id 12 and amount 100. The node Check holds that sample.
2. Apply the rule: On failure the filter writes the response and does not continue the chain. The controller is not called.
3. Compute the sample result: The method that would return amount 100 for order 12 does not run when the token is empty.
4. After that, write the boundary: Skipping a second check inside the controller is wrong when the row level rule is different from the route rule.

**Edges:** Boundary: Skipping a second check inside the controller is wrong when the row level rule is different from the route rule. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

5. In a code reading of Three parts, what happens to order 12, and what do you say about the bad input?

:::answer
**Answer:** Direct answer: The three parts are joined by dots. The header names the algorithm, the payload holds claims, and the signature is made with a secret. Sample: Access to order 12 is granted only when the three parts exist and the signature verifies before amount 100 is read.

1. Write the inputs: order id 12 and amount 100. The node Header holds that sample.
2. Apply the rule: The three parts are joined by dots. The header names the algorithm, the payload holds claims, and the signature is made with a secret.
3. Compute the sample result: Access to order 12 is granted only when the three parts exist and the signature verifies before amount 100 is read.
4. After that, write the boundary: Allowing algorithm none removes the signature, and anyone can build a payload.

**Edges:** Boundary: Allowing algorithm none removes the signature, and anyone can build a payload. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

6. Teach Do not put the secret in the token to a fresher with one success case, order 12 with amount 100, and one failure.

:::answer
**Answer:** Direct answer: The secret stays only on the server. It does not go in the payload, or anyone who reads the token reads the secret. Sample: Order 12 and amount 100 can be claims, but a database password cannot be a claim.

1. Write the inputs: order id 12 and amount 100. The node Secret holds that sample.
2. Apply the rule: The secret stays only on the server. It does not go in the payload, or anyone who reads the token reads the secret.
3. Compute the sample result: Order 12 and amount 100 can be claims, but a database password cannot be a claim.
4. After that, write the boundary: Do not write the whole token in the log. A leaked signature can be sent again until it expires.

**Edges:** Boundary: Do not write the whole token in the log. A leaked signature can be sent again until it expires. Do not treat a zero, missing, empty, or repeated input as the success path. Order 12 with amount 100 is only the happy path.
:::

## Assignment

Write a short note on Spring Security and JWT. Trace order 12 with amount 100, then name one boundary where the input is missing, zero, late, or repeated. Use at least four lines, and do not invent a private number for Google.

## Q&A

:::qa
What is A request passes filters, in one definition a fresher can repeat?
---
Every request walks the chain from the top. The method is at the end. The sample for this answer is order 12 with amount 100. The request for order 12 sees the controller with amount 100 only if earlier filters did not stop it. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Leaving a health url outside the chain is a separate rule. Do not mix it with the order api rule. Do not invent a private number or an internal design for Google, because you do not have that data. You may say that a system like Google could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
How do you dry-run Stop on failure on order 12 with amount 100?
---
On failure the filter writes the response and does not continue the chain. The controller is not called. The sample for this answer is order 12 with amount 100. The method that would return amount 100 for order 12 does not run when the token is empty. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Skipping a second check inside the controller is wrong when the row level rule is different from the route rule. Do not invent a private number or an internal design for Google, because you do not have that data. You may say that a system like Google could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What bug ships if the team ignores the boundary of Three parts?
---
The three parts are joined by dots. The header names the algorithm, the payload holds claims, and the signature is made with a secret. The sample for this answer is order 12 with amount 100. Access to order 12 is granted only when the three parts exist and the signature verifies before amount 100 is read. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Allowing algorithm none removes the signature, and anyone can build a payload. Do not invent a private number or an internal design for Google, because you do not have that data. You may say that a system like Google could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Why is the happy path alone a weak interview answer for Do not put the secret in the token?
---
The secret stays only on the server. It does not go in the payload, or anyone who reads the token reads the secret. The sample for this answer is order 12 with amount 100. Order 12 and amount 100 can be claims, but a database password cannot be a claim. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Do not write the whole token in the log. A leaked signature can be sent again until it expires. Do not invent a private number or an internal design for Google, because you do not have that data. You may say that a system like Google could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
What must you refuse to invent about a real company while explaining Who you are?
---
Authentication means the server now believes which user this request belongs to. The sample for this answer is order 12 with amount 100. Order 12 moves forward only after the user is taken from the token, and amount 100 is not shown before that. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Sending a user id in the body is not authentication, because anyone can type id 12. Do not invent a private number or an internal design for Google, because you do not have that data. You may say that a system like Google could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

:::qa
Which small numbers do you write for What you may do, and why those numbers?
---
Authorization means this identity is or is not allowed to do this action. The sample for this answer is order 12 with amount 100. Role USER can read order 12 and amount 100. Role GUEST receives 403. That small dry run should come before any big architecture word, so the listener can see the rule.

Then say the boundary. Being an admin does not have to mean seeing every amount. Tie the rule to the action, not only to login. Do not invent a private number or an internal design for Google, because you do not have that data. You may say that a system like Google could use this rule on an ordinary order. The success case and the break both belong in the answer.
:::

