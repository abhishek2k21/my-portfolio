---
title: "AuthN and AuthZ"
slug: authn-authz
section: system-design
description: "Authentication (401) vs Authorization (403), stateless JWT vs stateful sessions, revocation, aur RBAC contracts."
tags: ["authn","authz","jwt"]
code: none
---

## Why it matters

Har protected API request ko do alag sawalon ka jawab chahiye: "Tum kaun ho?" (Authentication — AuthN) aur "Kya tum yeh action kar sakte ho?" (Authorization — AuthZ). In dono ko mix karne se security bugs aur galat HTTP status codes aate hain: invalid token par `401 Unauthorized` jaana chahiye, aur valid user ke unauthorized action par `403 Forbidden`. Production mein bada architectural decision yeh hota hai ki har request par central session store (Redis) check karein ya signed stateless JWT locally verify karein—aur jab kisi user ka password reset ya account compromise ho, toh token turant revoke kaise ho.

## Definition

Authentication (AuthN) caller ki identity verify karne ka process hai; Authorization (AuthZ) verified identity ko specific resource ya action ki permission dene ya rokne ka process hai.

Stateful session mein server login par ek random opaque `sessionId` banata hai aur use Redis mein store karta hai; har request par gateway Redis se session lookup karta hai, jisse instant logout/revocation aasaan hota hai. Stateless JWT (JSON Web Token) mein user claims (`sub`, `role`, `exp`) cryptographic signature (RS256/EdDSA) ke saath token ke andar hote hain; koi bhi service JWKS public key se bina DB call ke verify kar sakti hai, par token expiry tak valid rehta hai jab tak explicit revocation list na ho.

RBAC (Role-Based Access Control) permissions ko roles (`clerk`, `manager`, `admin`) se jodta hai, jabki ABAC (Attribute-Based Access Control) resource owner, tenant ID, ya IP jaise attributes bhi check karta hai.

Requirement yeh hai: identity aur permission checks kam latency mein chalein, aur compromised sessions minutes ke andar block ho sakein.

## Example

Brute ka matlab pehla seedha tarika hai. Brute design mein har microservice har request par central SQL `users` aur `sessions` table ko query karta hai. 10,000 RPS par database connection pool saturate ho jaata hai aur AuthN latency 20 ms+ pahunch jaati hai.

Better ka matlab ek step aage hai, lekin ek kharabi ke saath. Better design mein 24-hour expiry wala stateless JWT use hota hai aur gateway signature verify karke request aage bhejta hai. Latency toh kam hoti hai, par agar employee resign kare ya account hack ho, toh 24 hours tak purana JWT valid rehta hai kyunki koi revocation check nahi hai.

Optimal ka matlab hybrid architecture hai: short-lived JWT access tokens (5–15 min TTL) + JWKS local verification API Gateway par + Redis-backed refresh tokens aur sensitive actions (refund, password change) ke liye revocation denylist. Neeche diya gaya diagram AuthN aur AuthZ flow dikhata hai.

:::diagram
title: Gateway verifies JWT before RBAC check
caption: API Gateway verifies the JWT signature locally via cached JWKS (401 on failure), then checks RBAC policy (403 on denial) before forwarding.
lane: Client (Bearer JWT) | API Gateway (JWKS AuthN) | Policy Check (RBAC AuthZ) | Order Service
:::

Neeche ek realistic HTTP request aur `403` AuthZ denial contract hai jab `clerk` role `/refund` call karta hai:

```http
POST /orders/12/refund HTTP/1.1
Host: api.example.com
Authorization: Bearer eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9...

HTTP/1.1 403 Forbidden
Content-Type: application/json

{"error": "FORBIDDEN_ACTION", "requiredPermission": "order:refund", "role": "clerk"}
```

Aur decoded JWT claims + RBAC policy config aise dikhte hain:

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

Ab latency aur store load ka math dekho 10,000 RPS API traffic par:

| Metric | Assumption | Result |
| --- | --- | --- |
| Stateful Redis session | 10,000 RPS, 1 Redis GET/req (1.5 ms) | 10,000 Redis ops/s; instant revocation |
| Stateless JWT (JWKS cached) | 10,000 RPS, local EdDSA verify (0.3 ms) | 0 Redis ops/s; stale window = token TTL |
| Hybrid (10-min JWT + refresh) | 10,000 RPS + refresh every 10 min | 0.3 ms auth p99 + ~17 refresh req/s |
| Denylist size (revoked JTIs) | 500 revocations/hour, 10-min TTL | ~83 active keys in Redis (~8 KB RAM) |

Trade-off yeh hai: pure stateful sessions instant revocation dete hain par har request par central Redis lookup aur network hop jodte hain. Pure stateless JWT zero network hop par scale karta hai, par expiry se pehle revoke nahi hota. Short-lived JWT + tiny Redis JTI denylist dono ke fayde balance karta hai.

## Dry run

Ek user `clerk` role wale JWT ke saath `POST /orders/12/refund` bhejta hai. API Gateway pehle `Authorization: Bearer ...` header parse karta hai aur cached JWKS public key se signature + `exp` check karta hai (`0.3 ms`). Token valid hai, isliye AuthN pass hota hai (`user_482`, `role: clerk`).

Agle step mein AuthZ middleware `clerk` role ke permissions (`order:read`, `order:create`) ko required permission `order:refund` se match karta hai. Match nahi milta, isliye gateway Order Service ko call kiye bina `403 Forbidden` return karta hai. Agar wahi token expired ya tampered hota, toh pehle hi step par `401 Unauthorized` return hota.

## Common mistakes

- Invalid/missing token par `403` aur unauthorized role par `401` bhejna; `401` identity failure (AuthN) hai aur `403` permission failure (AuthZ) hai.
- Stateless JWT ko 7 days ya 30 days ka TTL dena bina revocation denylist ke, jisse stolen token hafton tak chalta rehta hai.
- JWT payload mein sensitive PII ya secrets rakhna; JWT base64-encoded hota hai (readable by anyone), encrypted nahi (jab tak JWE na ho).
- Sirf role (`clerk`) check karna aur resource ownership (`tenantId` / `userId`) bhool jaana, jisse Tenant A ka user Tenant B ka order padh leta hai (IDOR bug).

## Summary

- **AuthN vs AuthZ.** AuthN (`401`) identity verify karta hai; AuthZ (`403`) verified user ke permissions aur resource ownership check karta hai.
- **Stateful vs stateless.** Stateful sessions instant revocation dete hain par har request par Redis hit karte hain; stateless JWT 0.3 ms mein locally verify hota hai.
- **Hybrid pattern.** Short-lived JWT (5–15 min) + stateful refresh token + tiny JTI denylist low latency aur fast revocation dono deta hai.
- **RBAC + ABAC.** Role permissions (`order:refund`) ke saath `tenantId` ya `ownerId` check lagao taaki cross-tenant access (IDOR) na ho.
- **Denylist math.** 10-minute JWT TTL par 500 revocations/hour sirf ~83 active keys (~8 KB RAM) leti hain.

Agla chapter queues mein backpressure aur dead-letter queues (DLQ) se poison messages handle karna dikhata hai.

## Practice

1. Agar ek user valid JWT ke saath `/orders/12/refund` call kare jiske liye uske `clerk` role mein permission nahi hai, toh kaunsa HTTP status code return hona chahiye?

:::answer
`403 Forbidden`. User ki identity verify ho chuki hai (AuthN pass), lekin uske paas `order:refund` permission nahi hai (AuthZ fail). `401` sirf missing ya invalid credentials par jaata hai.
:::

2. 10,000 RPS par stateless JWT (JWKS cached) aur stateful Redis session mein central store load ka kya farq hota hai?

:::answer
Stateful Redis session har request par 1 lookup karta hai (10,000 Redis ops/s). Stateless JWT mein gateway locally signature verify karta hai (0 Redis ops/s), aur sirf token refresh par (~17 req/s agar TTL 10 min ho) store hit hota hai.
:::

3. 10-minute TTL wale JWTs ke saath agar 500 users per hour logout ya revoke hon, toh Redis JTI denylist mein ek waqt par kitni keys rahengi?

:::answer
Kyunki har key sirf bache hue TTL (max 10 min = 1/6 hour) tak rakhni hoti hai, ek samay par lagbhag `500 / 6 ≈ 83` active keys hi denylist mein rahengi.
:::

4. Sirf RBAC check kafi kyun nahi hota jab multi-tenant API mein `/orders/12` access ho raha ho?

:::answer
RBAC sirf yeh check karta hai ki role ko `order:read` allow hai ya nahi; woh yeh nahi rokta ki Tenant A ka clerk Tenant B ka order `12` padh le. Resource ownership (`order.tenantId == claims.tenantId`) check karne ke liye ABAC/ownership check zaroori hai.
:::

## Interview Q&A

:::qa
401 Unauthorized aur 403 Forbidden mein kya farq hai?
---
`401 Unauthorized` (actually unauthenticated) tab aata hai jab request mein valid token ya credentials missing ya expired hon. `403 Forbidden` tab aata hai jab caller authenticated ho chuka hai, par uske role ya policy ke paas requested action ki permission nahi hai.
:::

:::qa
Stateless JWT ko expiry se pehle kaise revoke kiya ja sakta hai?
---
Access token ka TTL chhota (5–15 min) rakho aur refresh tokens ko Redis/DB mein store karo taaki logout par refresh block ho jaaye. Immediate revocation ke liye revoked token IDs (`jti`) ko unke remaining TTL ke saath ek chhoti Redis denylist mein rakhte hain.
:::

:::qa
Microservices mein JWT signature har service verify kare ya sirf API Gateway?
---
API Gateway edge par external JWT verify karke internal user context headers (`X-User-Id`, `X-Tenant-Id`, `X-Roles`) ya signed internal token aage bhej sakta hai. Zero-trust environments mein internal services bhi mTLS ya short-lived internal JWT verify karti hain.
:::

:::qa
JWT mein kaun sa data kabhi nahi rakhna chahiye?
---
Passwords, API secrets, credit card numbers, ya sensitive PII. Standard JWT (JWS) sirf signed aur base64url-encoded hota hai, encrypted nahi—koi bhi client payload decode karke padh sakta hai.
:::

:::qa
RBAC aur ABAC mein kab kaunsa chunein?
---
RBAC simple admin/editor/viewer roles ke liye best hai. Jab rules dynamic attributes par depend karein—jaise "sirf apna order cancel kar sake", "sirf business hours mein", ya "same `tenantId`"—tab ABAC ya RBAC + ownership checks use karte hain.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke official docs hain jin par yeh course khada hai.

1. [Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html)
2. [CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)
3. [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
4. [DynamoDB partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.Partitions.html)
5. [PostgreSQL high availability](https://www.postgresql.org/docs/current/high-availability.html)
6. [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
7. [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
8. [Redis client-side caching](https://redis.io/docs/latest/develop/use/client-side-caching/)
