---
title: "AuthN and AuthZ"
slug: authn-authz
section: system-design
description: "Authentication (401) vs Authorization (403), stateless JWT vs stateful sessions, revocation, and RBAC contracts."
tags: ["authn","authz","jwt"]
code: none
---

## Why it matters

Every protected API request needs answers to two distinct questions: "Who are you?" (Authentication — AuthN) and "Are you allowed to do this?" (Authorization — AuthZ). Mixing them up causes security bugs and wrong HTTP status codes: an invalid token must return `401 Unauthorized`, while a valid user lacking permission must return `403 Forbidden`. In production, a core architectural choice is whether to check a central session store (Redis) on every request or verify a signed stateless JWT locally—and how to revoke access quickly when an account is compromised.

## Definition

Authentication (AuthN) verifies the caller's identity; Authorization (AuthZ) decides whether that verified identity may perform an action on a specific resource.

In a stateful session, the server issues an opaque `sessionId` stored in Redis; every request looks up the session in Redis, making instant logout and revocation trivial. In a stateless JWT (JSON Web Token), claims (`sub`, `role`, `exp`) are cryptographically signed (RS256/EdDSA); any service can verify the token locally using cached JWKS public keys without a database hop, though the token remains valid until expiry unless a revocation list is checked.

RBAC (Role-Based Access Control) binds permissions to roles (`clerk`, `manager`, `admin`), while ABAC (Attribute-Based Access Control) also checks attributes like `tenantId`, resource owner, or IP.

The requirement is clear: keep identity and policy checks low-latency while ensuring compromised sessions can be blocked within minutes.

## Example

Brute means the first naive approach. In a brute design, every microservice queries a central SQL `users` and `sessions` table on every request. At 10,000 RPS, the database connection pool saturates and AuthN latency climbs past 20 ms.

Better means an improved step that still leaves a flaw. In a better design, the system issues a 24-hour stateless JWT and verifies the signature at the gateway. Latency drops, but if an employee leaves or a token leaks, that JWT remains valid for up to 24 hours because there is no revocation mechanism.

Optimal means a hybrid architecture: short-lived JWT access tokens (5–15 min TTL) verified locally via JWKS at the API Gateway, paired with stateful refresh tokens in Redis and a small JTI revocation denylist for immediate blocks. The diagram below shows the AuthN and AuthZ flow.

:::diagram
title: Gateway verifies JWT before RBAC check
caption: API Gateway verifies the JWT signature locally via cached JWKS (401 on failure), then checks RBAC policy (403 on denial) before forwarding.
lane: Client (Bearer JWT) | API Gateway (JWKS AuthN) | Policy Check (RBAC AuthZ) | Order Service
:::

Below is a realistic HTTP request and `403` AuthZ denial contract when a `clerk` role attempts to issue a refund:

```http
POST /orders/12/refund HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9...

HTTP/1.1 403 Forbidden
Content-Type: application/json

{"error": "FORBIDDEN_ACTION", "requiredPermission": "order:refund", "role": "clerk"}
```

The decoded JWT claims and RBAC policy configuration look like this:

```json
{
  "jwtClaims": {
    "sub": "user_482",
    "tenantId": "t_9",
    "role": "clerk",
    "jti": "tok_77a1c",
    "exp": 1768471800
  },
  "rbacPolicy": {
    "clerk": ["order:read", "order:create"],
    "manager": ["order:read", "order:create", "order:refund"]
  }
}
```

Now check the latency and store load math at 10,000 RPS:

| Metric | Assumption | Result |
| --- | --- | --- |
| Stateful Redis session | 10,000 RPS, 1 Redis GET/req (1.5 ms) | 10,000 Redis ops/s; instant revocation |
| Stateless JWT (JWKS cached) | 10,000 RPS, local EdDSA verify (0.3 ms) | 0 Redis ops/s; stale window = token TTL |
| Hybrid (10-min JWT + refresh) | 10,000 RPS + refresh every 10 min | 0.3 ms auth p99 + ~17 refresh req/s |
| Denylist size (revoked JTIs) | 500 revocations/hour, 10-min TTL | ~83 active keys in Redis (~8 KB RAM) |

The trade-off has two sides. Pure stateful sessions give instant revocation, but add a central Redis lookup and network hop to every request. Pure stateless JWTs scale with zero network hops, but cannot be revoked before expiry. Short-lived JWTs plus a small Redis JTI denylist balance both.

## Dry run

A user with the `clerk` role sends `POST /orders/12/refund` with a Bearer JWT. The API Gateway parses the header and verifies the EdDSA signature and `exp` timestamp against cached JWKS keys (`0.3 ms`). The token is valid, so AuthN succeeds (`user_482`, `role: clerk`).

Next, the AuthZ middleware checks the `clerk` role's permissions (`order:read`, `order:create`) against the required permission `order:refund`. It does not match, so the gateway immediately returns `403 Forbidden` without calling the Order Service. If the token had been expired or tampered with, the first step would have returned `401 Unauthorized`.

## Common mistakes

- Returning `403` for a missing/invalid token or `401` for an unauthorized role; `401` is an identity failure (AuthN) and `403` is a permission failure (AuthZ).
- Issuing stateless JWTs with a 7-day or 30-day TTL and no revocation denylist, leaving stolen tokens usable for weeks.
- Storing sensitive PII or secrets inside JWT claims; standard JWTs are base64-encoded (readable by anyone), not encrypted (unless using JWE).
- Checking only the role (`clerk`) while ignoring resource ownership (`tenantId` / `userId`), allowing Tenant A to read Tenant B's order (IDOR vulnerability).

## Summary

- **AuthN vs AuthZ.** AuthN (`401`) verifies identity; AuthZ (`403`) checks permissions and resource ownership for that verified user.
- **Stateful vs stateless.** Stateful sessions allow instant revocation at the cost of a Redis hit per request; stateless JWTs verify locally in 0.3 ms.
- **Hybrid pattern.** Short-lived JWTs (5–15 min) + stateful refresh tokens + a small JTI denylist deliver both low latency and fast revocation.
- **RBAC + ABAC.** Combine role permissions (`order:refund`) with ownership checks (`tenantId` or `ownerId`) to prevent cross-tenant IDOR bugs.
- **Denylist math.** With a 10-minute JWT TTL, 500 revocations/hour require only ~83 active keys (~8 KB RAM) in Redis.

The next chapter covers backpressure and dead-letter queues (DLQ) for handling traffic spikes and poison messages.

## Practice

1. If a user presents a valid JWT for `POST /orders/12/refund` but their `clerk` role lacks `order:refund`, which HTTP status code should be returned?

:::answer
`403 Forbidden`. The user's identity is authenticated (AuthN passed), but their role lacks permission for the action (AuthZ failed). `401` is only for missing or invalid credentials.
:::

2. At 10,000 RPS, how does central store load compare between stateful Redis sessions and cached-JWKS stateless JWTs?

:::answer
Stateful Redis sessions execute 10,000 Redis GETs/s (one per request). Cached-JWKS stateless JWTs verify locally with 0 Redis ops/s on API calls, hitting the store only on token refresh (~17 req/s for a 10-minute TTL).
:::

3. With a 10-minute JWT TTL and 500 revocations per hour, roughly how many keys sit in the Redis JTI denylist at any moment?

:::answer
Each revoked `jti` only needs to be stored for its remaining TTL (at most 10 minutes = 1/6 hour), so roughly `500 / 6 ≈ 83` active keys sit in the denylist at any time.
:::

4. Why is RBAC alone insufficient when accessing `/orders/12` in a multi-tenant API?

:::answer
RBAC only checks whether the role has `order:read`; it does not stop a `clerk` in Tenant A from reading Tenant B's order `12`. Enforcing `order.tenantId == claims.tenantId` (ABAC/ownership) is required to prevent IDOR leaks.
:::

## Interview Q&A

:::qa
What is the difference between 401 Unauthorized and 403 Forbidden?
---
`401 Unauthorized` (unauthenticated) is returned when credentials or tokens are missing, malformed, or expired. `403 Forbidden` is returned when the caller is authenticated, but their role or policy does not allow the requested action.
:::

:::qa
How can you revoke a stateless JWT before it expires?
---
Keep access token TTLs short (5–15 minutes) and store refresh tokens statefully in Redis/DB so logout blocks future refreshes. For immediate revocation, store revoked `jti` values in a Redis denylist with a TTL equal to the token's remaining lifetime.
:::

:::qa
Should every microservice verify the JWT, or only the API Gateway?
---
The API Gateway verifies the external JWT at the edge and forwards trusted identity context (`X-User-Id`, `X-Tenant-Id`, `X-Roles`) or a signed internal token. In zero-trust architectures, internal services also verify mTLS or short-lived internal JWTs.
:::

:::qa
What data should never be placed inside a standard JWT?
---
Passwords, API secrets, credit card numbers, or sensitive PII. A standard JWT (JWS) is signed and base64url-encoded, not encrypted—anyone who intercepts the token can decode and read the payload.
:::

:::qa
When should you choose RBAC vs ABAC?
---
RBAC works well for coarse-grained roles like admin, editor, and viewer. Use ABAC (or RBAC + ownership checks) when access depends on dynamic attributes such as `tenantId`, `ownerId`, resource status, or time/IP constraints.
:::

## Problems

Read these next. They are the AWS, PostgreSQL, HTTP, MDN, and Redis docs behind this course.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
