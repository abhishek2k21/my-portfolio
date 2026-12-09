---
title: "AuthN and AuthZ"
slug: authn-authz
section: system-design
description: "Revoking session 12 leaves 2 rows, and refund is missing from the clerk list so the allow print is 0."
tags: ["authn","authz","jwt"]
template: concept
code: java
---

## Why it matters

A fresher opens the college login so the fee page will show. Login says who this person is. The refund button asks what this person may do. Those are not the same question. A design that lets every clerk who can log in also refund is the wrong design. A session stores a row on the server and puts only the id in the cookie. This lesson's sessions are 11, 12, and 13. Removing 12 leaves 2. The clerk role has read and pay. refund is not in that list, so the allow print is 0. An interviewer asks when a token cannot be forgotten. Where you'll see this in a real job: the fee login, the clerk's counter, and the first check at a gateway all sit on this split. This is not a measured login count from an app.

## Definition

AuthN, short for authentication, answers who you are. AuthZ, short for authorization, answers what you may do. A session is a row on the server, and the cookie holds only that row's id. A JWT is a signed token that carries claims. A claim is one fact inside the token, such as a user id. OAuth 2.0 is the grant in which the user approves an app at an authorization server. In RBAC a role holds permissions and a user holds roles.

Picture a counter notebook. The notebook keeps the row, and the hand holds only the slip number. Tear up the row and the slip is finished. A JWT is a signed stamp on that slip, which any counter can read without the notebook.

A tiny example: sessions 11, 12, and 13. `SessionLeft` removes 12 and prints 2.

## How it works

### Why a session row, and why the cookie holds only the id

After login is accepted, the server writes a row. The browser does not receive the whole row. Only the id goes into the cookie. A cookie is the small value the browser sends back on the next request. The server looks the row up by that id. The row can hold the user, an expiry, and extra facts. Revoke means deleting the row. When the same cookie arrives after the delete, the row is gone and the login is gone.

This lesson's rows are 11, 12, and 13. Revoke is 12. `SessionLeft` looks at each id. For an id that is not 12, `left` grows by one. It counts 11, skips 12, and counts 13. The print is 2. The code does not build a new array. It only counts. The ids are not printed.

With many machines the row has to live in a shared store. The next request can land on a machine that never saw the login. A local row is invisible there. The student looks logged out, or the machine treats a missing row as anonymous. Both are wrong. A shared row shows the same login to every machine. The delete shows up on every machine too. That is why one revoke works everywhere.

### Why a JWT skips the lookup, and why it cannot be forgotten

A JWT is a signed token. The signature is the check that the token was not edited. Any machine can read the signature with the public key. It does not need to find a row. That is why a JWT fits many machines. It does not need the shared lookup a session needs.

The cost is that you cannot forget the token before it expires. A valid signature inside the time window is accepted. A denylist of revoked token ids brings the lookup back, and only that list kills a stolen token at once. Without the list, the stolen token lives until expiry. A short expiry shrinks the window. It does not kill the token before the clock. A claim can also carry a permission, and that old permission stays until the token dies, while a session row shows a new right as soon as the row changes.

### OAuth 2.0 is not a password store

OAuth 2.0 is a grant. The user approves an app at an authorization server, and the app receives a token. The app is not the password store. The fee app shows the token instead of keeping the college password. Write that password into the app database and one leak opens the whole login. The token later serves AuthN. It does not by itself allow every action. AuthZ still looks at permissions.

### RBAC checks the permission, not the name

RBAC means role-based access control. A role is a bundle of permissions. A user holds roles. The clerk role has read and pay. refund is not in that list. `RoleAllow` walks `allowed`. The `action` is refund. `allow` starts at 0. It becomes 1 when a name is equal. read is not equal, pay is not equal, so the print stays 0. If the action were pay, the print would be 1. The file's action is refund, so the file prints 0.

Do not check the person's name. A new clerk would otherwise need a new condition in every check. Give the role, and keep the permission list in one place. refund is missing, so allow is 0.

### The gateway checks once

An API gateway is the door in front of the services. It can check the token or the session id once, so each service does not repeat the parse. This lesson's picture is that door: client, gateway, session row. A service should still not trust a naked call from inside, and that is a separate caution. The check can sit in one process first. When services split, it moves to the gateway. The next chapter is that move.

:::diagram
title: The gateway reads the session row
caption: The client sends only the session id, and the gateway checks the shared session row before the request reaches a service.
lane: client | gateway | session row
:::

| | session | JWT |
| --- | --- | --- |
| What it is | A server row, with only the id in the cookie | A signed token that carries claims |
| Where state lives | A shared store, so every machine sees the row | Inside the token, checked by the signature |
| How you revoke | Delete the row. 12 is gone and 2 remain | Not until expiry, unless a denylist brings the lookup back |
| When to use | When you must forget at once, such as logout | Many machines, without a row on every call |
| Common pitfall | Keeping the row in one machine's local memory | Adding a denylist and still saying there is no lookup |

Which one should I pick? A session when logout and an instant revoke matter, with the row in a shared store. A JWT when many machines read the token without a lookup, and keep the expiry short. Add a denylist and the lookup comes back.


## Example

The sessions that remain, first. Then the permission. Guess: 2, then 0.

```java SessionLeft.java run
public class SessionLeft {
    public static void main(String[] args) {
        // revoke session 12 and count the rows that remain
        int[] sessions = {11, 12, 13};
        int revoke = 12;
        int left = 0;
        for (int id : sessions) if (id != revoke) left += 1;
        System.out.println(left);
    }
}
```

**Expected output**

```output
2
```

`sessions` holds 11, 12, and 13. `revoke` is 12. `left` starts at 0. The loop sets `left` to 1 on 11, skips 12, and sets `left` to 2 on 13. `println` writes 2. The ids are not printed. Only the count that remains is printed.

```java RoleAllow.java run
public class RoleAllow {
    public static void main(String[] args) {
        // clerk may read and pay, and refund is absent
        String[] allowed = {"read", "pay"};
        String action = "refund";
        int allow = 0;
        for (String name : allowed) if (name.equals(action)) allow = 1;
        System.out.println(allow);
    }
}
```

**Expected output**

```output
0
```

`allowed` holds read and pay. `action` is refund. `allow` is 0. The loop sets 1 only when a name is equal. refund equals neither. The print stays 0. The code does not return early. It walks the whole list.

Try it yourself. If the action were pay, what would the print be?

:::answer
1. pay is in the list, so `equals` is true once and `allow` becomes 1. The file's action is refund, so `RoleAllow` prints 0.
:::


## Common mistakes

- Treating login as a permission. AuthN says who you are. AuthZ says what you may do.
- Keeping the session row in one machine's local memory. The next machine will not see the login.
- Revoking a JWT by deleting it. It stays valid until expiry, unless a denylist exists.
- Keeping the "no lookup" gain after you add a denylist. The denylist brings the lookup back.
- Checking the clerk's name. Check the permission. refund is not in the list, so the print is 0.

## Summary

- **Two questions.** AuthN says who you are. AuthZ says which action is allowed.
- **Session.** The cookie holds only the id. Delete the row. Removing 12 leaves 11 and 13, and the count is 2.
- **JWT.** The signature is checked with no lookup, and the token is not forgotten before expiry.
- **RBAC.** The clerk has read and pay. refund is missing, so allow is 0.
- **Gateway.** The token can be checked once in front. The row must be shared for many machines.

The next chapter is Monolith and services. The check can sit in one process first, and move to the gateway when services split.

## Practice

1. Why does `SessionLeft` print 2?

:::answer
The rows are 11, 12, and 13. Revoke is 12. The loop counts the ids that are not 12. 11 and 13 remain, so left is 2. The code does not print the ids. With many machines that row has to live in a shared store, or the next machine will not see the login.
:::


2. Why does `RoleAllow` print 0 for a clerk refund?

:::answer
The allowed list is read and pay. The action is refund. No name is equal, so allow stays 0. If the action were pay, the print would be 1. The file keeps refund. The check is the permission, not a person's name.
:::


## Interview Q&A

:::qa
What is the difference between AuthN and AuthZ?
---
AuthN says who you are. Login does that job. AuthZ says what you may do. The refund button is the second question. Giving a refund to every clerk who can log in is wrong. The clerk has read and pay. refund is missing, so `RoleAllow` prints 0. The two checks stay separate.
:::


:::qa
What remains when session 12 is revoked?
---
The rows are 11, 12, and 13. The cookie holds only the id, not the whole row. Revoke deletes the row. `SessionLeft` skips 12 and counts the rest, so the print is 2. With many machines the row has to live in a shared store. A local row is invisible on the next machine, and both a false logout and an anonymous accept are wrong.
:::


:::qa
Why is a JWT hard to forget at once?
---
A JWT is a signed token. Any machine reads the signature with the public key, with no row. Until expiry, and while the signature is valid, the token stays accepted. A denylist stores revoked ids and brings the lookup back. Add the list and the "no lookup" gain is gone. A short expiry shrinks the window. It does not kill the token before the clock.
:::


:::qa
Why does OAuth 2.0 not hand the app the password?
---
OAuth 2.0 is a grant. The user approves the app at an authorization server, and the app receives a token. The app does not become the password store. Write the college password into the fee app's database and one leak opens the whole login. The token serves AuthN. RBAC still decides each action. A gateway can check that token once, in front of the services.
:::
