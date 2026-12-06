---
title: "Forms and actions"
slug: forms-and-actions
section: nextjs
code: js
description: "A server action runs on the server when the form submits. Name and amount are validated there. pending stops a double click. Success goes to a receipt."
tags: [nextjs, server-action, form, pending]
---

## Introduction

Start with the definition, then place it on a real screen. This definition is A server action. A server action is a function that runs on the server when a form is submitted, so the secret stays off the client and the input is checked again. A Razorpay form prints empty:name, empty:amount for 0, and ok:Asha:50 when both fields are usable. A browser required attribute is not enough. The action trims and rejects empty or non-positive amounts. While it runs, show pending and disable the button. On ok, go to a receipt so refresh does not pay twice. This is a concept-model. When you speak, keep the action separate from the browser check.

In review, hunt for this pattern first. The payment key is imported into the client form so it can call the bank directly. Anyone who loads the page can read the client bundle. Post the form to a server action that holds the key. Razorpay's sample returns ok or empty without putting a key in the browser. The form posts to a server action. The secret stays on the server.

## 1. Check on the server

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. In this lesson, it handles a payment form validated on the server. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Check on the server
subtitle: Like Razorpay showing how name and amount are rejected in the action
nodes: Name | Zero | Ok
captions: empty | amount | 50
pill: ok | focus
step: 1. Name | Without a name the result is empty:name. | focus: 0
step: 2. Zero | Amount 0 is empty:amount. | focus: 1
step: 3. Ok | Asha and 50 are ok. | focus: 2
:::

### 1.1 Trim and amount

:::steps
title: Trim and amount
subtitle: Like Razorpay and Trim and amount
nodes: Name | Zero | Ok
captions: empty | amount | 50
pill: ok | focus
step: 1. Name | Without a name the result is empty:name. | focus: 0
step: 2. Zero | Amount 0 is empty:amount. | focus: 1
step: 3. Ok | Asha and 50 are ok. | focus: 2
:::

Validate again is the idea to name first. Read the form fields on the server, trim strings, and reject a missing name or an amount that is not a positive number. Razorpay prints empty:name, empty:amount, and ok:Asha:50. Spaces around Asha are trimmed before ok. Zero is not a payment. Return a small result the form can show. Do not throw for a blank name. When you speak, keep empty separate from ok.

Retire this slip before it becomes a habit. The action trusts the client and charges whatever string arrives. A request can skip the browser checks. Repeat the checks in the action. A Razorpay post of amount 0 should be empty:amount even if the button was forced. The server action validates again. The browser check is only early help.

This file is a concept model, not the real React or Next runtime. The server action trims name and amount and returns empty or ok. Read the print as a stand-in for the screen, because CI does not start the framework.

```js PayAction.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function pay(form) {
  const name = String(form.get("name") || "").trim();
  const amount = String(form.get("amount") || "").trim();
  if (!name) return "empty:name";
  if (!amount || Number(amount) <= 0) return "empty:amount";
  return "ok:" + name + ":" + amount;
}
console.log(pay(new Map()));
console.log(pay(new Map([["name", "Asha"], ["amount", "0"]])));
console.log(pay(new Map([["name", " Asha "], ["amount", "50"]])));
```

**Expected output**

```output
empty:name
empty:amount
ok:Asha:50
```

### 1.2 The secret stays here

:::steps
title: The secret stays here
subtitle: Like Razorpay and The secret stays here
nodes: Key | Form | Result
captions: server | fields | small
pill: ok | focus
step: 1. Key | The key stays in the server action. | focus: 0
step: 2. Form | The form sends only name and amount. | focus: 1
step: 3. Result | The result is a small ok or empty. | focus: 2
:::

Give the picture a name before you touch the tools. The name is Keep the key. The action can use a server-only key. The form posts fields, not the key. Razorpay ok:Asha:50 does not include a secret in the printed result. If the key appears in the client bundle, the action file was imported by a client component. Mark server-only modules so a client import fails the build. When you speak, keep the key separate from the fields.

Say the trap out loud so you can hear it. The action file is imported into a use client button for convenience. That pulls the server module toward the browser. Pass the action to the form as the action prop from a server component, or keep the form as a server form. A Razorpay button should submit fields, not bundle the key. The secret stays inside the server action. The form only posts fields.

## 2. Pending

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. In this lesson, it handles a payment form validated on the server. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: Pending
subtitle: Like Razorpay showing how a second click is stopped
nodes: Pending | Error | Ok
captions: busy | retry | done
pill: ok | focus
step: 1. Pending | pending means it is running. | focus: 0
step: 2. Error | error:retry offers a retry. | focus: 1
step: 3. Ok | ok is success. | focus: 2
:::

### 2.1 Three statuses

:::steps
title: Three statuses
subtitle: Like Razorpay and Three statuses
nodes: Pending | Error | Ok
captions: busy | retry | done
pill: ok | focus
step: 1. Pending | pending means it is running. | focus: 0
step: 2. Error | error:retry offers a retry. | focus: 1
step: 3. Ok | ok is success. | focus: 2
:::

One case you can retell is enough to show that you understand Pending. While the action runs, the status is pending and the submit button is disabled. Error and ok are the endings. Razorpay prints pending, error:retry, and ok. Clear pending on both endings or the button stays dead. A client hook can read the form status. The action itself still returns the result. When you speak, keep pending separate from the ending.

Write the wrong move down, then replace it. The button stays enabled, so two clicks send two charges. The first request is still running when the second submit happens. Disable submit while pending. A Razorpay pay button should not charge 50 twice because it was double-clicked. I disable the button while the action is pending.

This file is a concept model, not the real React or Next runtime. An action can be pending, error, or ok, and the three are different. Read the print as a stand-in for the screen, because CI does not start the framework.

```js ActionStatus.js run
"use strict";
// concept-model: Node stand-in for a framework idea. This file is not the real React or Next runtime.
function label(status) {
  if (status === "pending") return "pending";
  if (status === "error") return "error:retry";
  if (status === "ok") return "ok";
  return "rejected";
}
console.log(label("pending"));
console.log(label("error"));
console.log(label("ok"));
```

**Expected output**

```output
pending
error:retry
ok
```

### 2.2 A receipt

:::steps
title: A receipt
subtitle: Like Razorpay and A receipt
nodes: Ok | Get | Error
captions: go | safe | stay
pill: ok | focus
step: 1. Ok | After ok, go to the receipt. | focus: 0
step: 2. Get | The receipt is a GET page. | focus: 1
step: 3. Error | On error, stay on the form. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is Redirect after ok. After ok, redirect to a receipt page that is a GET, so refresh does not resubmit the payment. Razorpay ok:Asha:50 can become a receipt URL, not another post. On error, stay on the form and show error:retry so the user can fix the amount. This is the post-redirect-get pattern. The action posts. The receipt is a normal page. When you speak, keep the post separate from the receipt.

In review, hunt for this pattern first. Success leaves the form in place, and refresh pays again. The browser may repeat the last POST. Redirect to a GET receipt after ok. A Razorpay user who refreshes the receipt should see the same payment, not a new one. After ok I redirect to a receipt. After error I stay on the form.

## 3. A hidden id

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. In this lesson, it handles a payment form validated on the server. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: A hidden id
subtitle: Like Razorpay showing how an order id travels with the form
nodes: Hide | See | Check
captions: ui | user | server
pill: ok | focus
step: 1. Hide | A hidden field is hidden from the UI. | focus: 0
step: 2. See | The user can still see the value. | focus: 1
step: 3. Check | The server checks the id again. | focus: 2
:::

### 3.1 The field is not a secret

:::steps
title: The field is not a secret
subtitle: Like Razorpay and The field is not a secret
nodes: Hide | See | Check
captions: ui | user | server
pill: ok | focus
step: 1. Hide | A hidden field is hidden from the UI. | focus: 0
step: 2. See | The user can still see the value. | focus: 1
step: 3. Check | The server checks the id again. | focus: 2
:::

Hidden field is the idea to name first. A hidden field carries an id the user did not type. It is not a secret. The server must check that this user may pay that id. A Razorpay form can post amount 50 and an order id, and the action looks up the order before charging. Never treat type=hidden as authorisation. The visible amount is still validated. A hidden id does not skip the empty checks. When you speak, keep a hidden id separate from a secret.

Retire this slip before it becomes a habit. The action charges the hidden order id without checking ownership. The user can edit the field in the request. Load the order on the server and confirm it belongs to this session. A Razorpay charge should not pay someone else's order because the hidden field said so. A hidden field is not a secret. I check the id on the server.

### 3.2 How to say it

:::steps
title: How to say it
subtitle: Like Razorpay and How to say it
nodes: Action | Check | Pending
captions: server | again | button
pill: ok | focus
step: 1. Action | The action runs on the server. | focus: 0
step: 2. Check | Validation runs again. | focus: 1
step: 3. Pending | pending turns the button off. | focus: 2
:::

Give the picture a name before you touch the tools. The name is The sentence. The form posts to a server action, the action validates, pending blocks a second click, and ok redirects to a receipt. Razorpay's two files show the field checks and the three statuses. Mention that the key stays on the server. Mention a hidden id is checked, not trusted. When you speak, keep the action separate from the receipt.

Say the trap out loud so you can hear it. The answer says the HTML form is enough security. The browser can be skipped. The action is the check that matters. Say the server validates, then pending, then the receipt. A Razorpay button without a server check can be forced to send amount 0. I validate on the server, show pending, and redirect to a receipt after ok.

## 4. One charge

:::company
name: Razorpay
url: https://razorpay.com
hi: Razorpay ki public site https://razorpay.com/ payment links aur orders ka public description deti hai. Is chapter ke numbers lesson values hain, Razorpay ka private data nahi.
en: Razorpay's public site at https://razorpay.com/ describes payment links and orders a business can create. In this lesson, it handles a payment form validated on the server. The numbers in this chapter are lesson values, not private data from Razorpay.
:::

:::steps
title: One charge
subtitle: Like Razorpay showing why the same key does not create a second payment
nodes: Key | Replay | New
captions: once | same | other
pill: ok | focus
step: 1. Key | Each attempt has one key. | focus: 0
step: 2. Replay | The same key returns the same result. | focus: 1
step: 3. New | A new key is a new attempt. | focus: 2
:::

### 4.1 An idempotency key

:::steps
title: An idempotency key
subtitle: Like Razorpay and An idempotency key
nodes: Key | Replay | New
captions: once | same | other
pill: ok | focus
step: 1. Key | Each attempt has one key. | focus: 0
step: 2. Replay | The same key returns the same result. | focus: 1
step: 3. New | A new key is a new attempt. | focus: 2
:::

One case you can retell is enough to show that you understand Idempotency. An idempotency key lets the server treat a repeated post as the same payment, so a retry does not charge twice. A Razorpay retry of ok:Asha:50 with the same key should return the first receipt, not create another 50. The key is for one attempt. A new payment the user asks for gets a new key. Pending plus a key is stronger than pending alone, because the network can retry after the button is enabled. When you speak, keep the same key separate from a new key.

Write the wrong move down, then replace it. The key is the user name, so two different payments for Asha collapse into one. The name is not unique to the attempt. Use a random id created when the form opened, stored with that attempt. Razorpay should not refuse a second 50 for Asha later in the day because the key was her name. The idempotency key is unique to the attempt, not the customer name.

### 4.2 The model

:::steps
title: The model
subtitle: Like Razorpay and The model
nodes: Map | Next | Comment
captions: form | real | model
pill: ok | focus
step: 1. Map | The model reads the form as a Map. | focus: 0
step: 2. Next | A real action takes FormData. | focus: 1
step: 3. Comment | The comment says concept-model. | focus: 2
:::

Start with the definition, then place it on a real screen. This definition is The stand-in. The stand-in uses a Map with get. A real server action receives FormData. The checks are the same. PayAction.js and ActionStatus.js print the Razorpay lesson results. CI does not charge a card. The prints are labels. In the app, return the same empty and ok strings the form can render, then redirect on ok. When you speak, keep the model separate from a live charge.

In review, hunt for this pattern first. ok:Asha:50 is described as a real Razorpay payment id. It is a lesson label built from the name and the amount. Say the action could return ok after checks. Do not invent a payment. Razorpay is the picture of a pay form, not a quoted charge. The prints are lesson results for validation and status, not a live payment.

## Speak it

Shadowing means you hear a line and speak with it, a little behind the voice. Do not wait for the whole paragraph. Five to ten lines is one sitting. Say them at 0.75× first if you freeze, then at 1×.

:::speak
voice: en-US
line: A server action runs when the form submits. | The secret is not in the client bundle.
line: I validate the name and the amount again on the server. | A browser check alone is not enough.
line: Pending disables the button so a second click does not pay twice. | On error the button should open again.
line: After ok I redirect to a receipt so refresh does not pay again. | The receipt is a GET page.
line: A hidden id is not a secret. I check it on the server. | The user can change the field in the request.
line: Zero is not a payment. Empty name is not ok. | They are two different empty results.
:::

Checklist for this drill: pace (not a race), a pause at the comma, stress on the important word, no long umm, and the sound you usually swap. One note on the phone is enough. Then stop.

## Summary

- **1. Check on the server.** Validate again is the idea to name first. Read the form fields on the server, trim strings, and reject a missing name or an amount that is not a positive number. Razorpay prints empty:name, empty:amount, and ok:Asha:50. Spaces around Asha are trimmed before ok. Zero is not a payment. Return a small result the form can show. Do not throw for a blank name. When you speak, keep empty separate from ok.
- **2. Pending.** One case you can retell is enough to show that you understand Pending. While the action runs, the status is pending and the submit button is disabled. Error and ok are the endings. Razorpay prints pending, error:retry, and ok. Clear pending on both endings or the button stays dead. A client hook can read the form status. The action itself still returns the result. When you speak, keep pending separate from the ending.
- **3. A hidden id.** Hidden field is the idea to name first. A hidden field carries an id the user did not type. It is not a secret. The server must check that this user may pay that id. A Razorpay form can post amount 50 and an order id, and the action looks up the order before charging. Never treat type=hidden as authorisation. The visible amount is still validated. A hidden id does not skip the empty checks. When you speak, keep a hidden id separate from a secret.
- **4. One charge.** One case you can retell is enough to show that you understand Idempotency. An idempotency key lets the server treat a repeated post as the same payment, so a retry does not charge twice. A Razorpay retry of ok:Asha:50 with the same key should return the first receipt, not create another 50. The key is for one attempt. A new payment the user asks for gets a new key. Pending plus a key is stronger than pending alone, because the network can retry after the button is enabled. When you speak, keep the same key separate from a new key.

## Practice Questions

1. What is a server action?

:::answer
**Answer:** A server action is a function that runs on the server when the form submits, so the browser does not need the secret.

1. An empty form is empty:name.
2. Amount 0 is empty:amount.
3. Asha and 50 are ok.

**Edges:** Do not keep the action in the client bundle with a secret.
:::

2. Why show a pending status?

:::answer
**Answer:** pending means the request is running, and the button should be off so a second click does not go out.

1. pending is the first line.
2. error:retry offers a retry.
3. ok is success.

**Edges:** Leaving pending forever traps the user.
:::

3. What is the idea of useFormStatus?

:::answer
**Answer:** Form status tells you that this submit is pending, so the button can disable itself.

1. When status is pending, the button is off.
2. On ok or error, the button opens.
3. This is a client hook, used with the server action.

**Edges:** Do not mark the whole page pending.
:::

4. Where does validation run?

:::answer
**Answer:** A browser check is early feedback. The server action still trims and checks the amount.

1. empty:name is the server result.
2. Amount 0 is rejected.
3. A client check can be bypassed.

**Edges:** Do not trust only the HTML required attribute.
:::

5. When do you redirect?

:::answer
**Answer:** After success, go to a receipt page so a refresh does not send a second payment.

1. ok:Asha:50 is success.
2. A refresh can run the post again.
3. A receipt GET page is a safe refresh.

**Edges:** A redirect on error can lose the message.
:::

6. What does a hidden field hold?

:::answer
**Answer:** A hidden field holds an id the user does not type, such as an order id, and the server checks it again.

1. The user types the amount.
2. The id travels with the form.
3. The server does not accept the id without checking it.

**Edges:** Do not treat a hidden field as a secret. The user can see it.
:::

## Assignment

Write one small file yourself today and run it. Write a pay function that turns a blank name into empty:name and Asha with 50 into ok:Asha:50. Match your output with the sample in this chapter. If a line differs, look at the check first and the value second. This is not an interview task from Razorpay. It is your practice, so do not invent a private number.

## Q&A

:::qa
How does a form post call a function on the server?
---
The direct answer is this. A server action is a function that runs on the server when the form submits, so the browser does not need the secret. An empty form is empty:name. A small Razorpay scene makes the point concrete. Amount 0 is empty:amount. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not keep the action in the client bundle with a secret. It matters because a later review gets stuck on this part. Asha and 50 are ok. If that part is missing, the happy path still sounds fine and the review fails later. When the payment runs on the server, use a server action.
:::

:::qa
Why can a double click create two payments?
---
The direct answer is this. pending means the request is running, and the button should be off so a second click does not go out. pending is the first line. A small Razorpay scene makes the point concrete. error:retry offers a retry. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Leaving pending forever traps the user. It matters because a later review gets stuck on this part. ok is success. If that part is missing, the happy path still sounds fine and the review fails later. While the action runs, show pending and clear it when finished.
:::

:::qa
How does the button know the form is pending?
---
The direct answer is this. Form status tells you that this submit is pending, so the button can disable itself. When status is pending, the button is off. A small Razorpay scene makes the point concrete. On ok or error, the button opens. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not mark the whole page pending. It matters because a later review gets stuck on this part. This is a client hook, used with the server action. If that part is missing, the happy path still sounds fine and the review fails later. When only the pay button is busy, read that form's status.
:::

:::qa
Why is a browser check alone not enough?
---
The direct answer is this. A browser check is early feedback. The server action still trims and checks the amount. empty:name is the server result. A small Razorpay scene makes the point concrete. Amount 0 is rejected. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not trust only the HTML required attribute. It matters because a later review gets stuck on this part. A client check can be bypassed. If that part is missing, the happy path still sounds fine and the review fails later. When you write the action, validate again on the server.
:::

:::qa
Why not leave the same form up after success?
---
The direct answer is this. After success, go to a receipt page so a refresh does not send a second payment. ok:Asha:50 is success. A small Razorpay scene makes the point concrete. A refresh can run the post again. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. A redirect on error can lose the message. It matters because a later review gets stuck on this part. A receipt GET page is a safe refresh. If that part is missing, the happy path still sounds fine and the review fails later. When the payment is ok, show a receipt. On error, stay on the form.
:::

:::qa
How does an order id travel in the form?
---
The direct answer is this. A hidden field holds an id the user does not type, such as an order id, and the server checks it again. The user types the amount. A small Razorpay scene makes the point concrete. The id travels with the form. Stop there if the interviewer nods, and add the scene only when they ask for a case.

Name the edge as well. Do not treat a hidden field as a secret. The user can see it. It matters because a later review gets stuck on this part. The server does not accept the id without checking it. If that part is missing, the happy path still sounds fine and the review fails later. When you send an order id, verify it again on the server.
:::

