---
title: "Notification system"
slug: notification-system
section: system-design
description: "Push aur email on hain aur SMS off hai, isliye 2 jobs banti hain, aur event IDs 7, 8, 7, 9 se unique sends 3 rehti hain."
tags: ["notification", "dedupe", "preference"]
code: none
---

## Why it matters

Ek single event (jaise fee reminder ya password reset) kai delivery channels pe fan out ho sakta hai, aur ek network retry wahi notification dobara bhej sakta hai. Interviewer poochta hai ki duplicate send kaise rokte hain, user preferences kaise respect hoti hain, aur urgent alerts bulk digests ke peeche kaise nahi atakte. Is lesson mein push `1`, SMS `0`, aur email `1` hone se `2` jobs banti hain, aur event IDs `[7, 8, 7, 9]` mein `7` do baar aane par unique sends `3` rehti hain.

## Definition

Notification system ek event ko user ke allowed channels (`push`, `sms`, `email`) ke hisaab se alag-alag delivery jobs mein todta hai. Preference row ek shared database ya Redis store mein rehti hai, kisi ek app process ki memory mein nahi — warna Machine A pe SMS band karne ke baad bhi Machine B SMS bhej degi.

Har job priority queue mein jaati hai taaki urgent password reset (`high` priority) weekly digest (`low` priority) ke peeche na atke. Per-user rate limit ek bug ko 100 SMS bhejne se rokti hai aur SMS provider bill bachati hai. Retries (exponential backoff ke saath) aur provider webhooks dono ek hi `event_id` dubara la sakte hain, isliye shared dedupe store `event_id` check karke duplicate sends ko drop karta hai.

| | Push | SMS | Email |
| --- | --- | --- | --- |
| Kya hai | App ka banner | Phone pe text | Inbox ka letter |
| Speed | App ho to fast | Phone pe fast | Der se khul sakta hai |
| Cost | App ke through sasta | Har message pe paisa | SMS se sasta, muft nahi |
| Common pitfall | App na ho to nahi pahunchta | Bug loop 100 SMS bhej sakta hai | Urgent alert late dikh sakta hai |

## Example

Brute tarika hai request thread ke andar hi teeno channels pe synchronously call karna, bina shared preferences aur bina dedupe ke: checkout slow hota hai, SMS opt-out ignore hota hai, aur retry pe user ko do SMS milte hain.

Better tarika hai async queue aur shared preference row (`{1, 0, 1}` -> `2` jobs) lagana, par ek hi FIFO queue aur bina `event_id` dedupe ke — jisse password reset weekly digest ke peeche ruk jaata hai aur webhook retry duplicate bhej deta hai.

Optimal tarika hai shared preference store + priority queues (`high` vs `bulk`) + per-user rate limit + shared `event_id` dedupe table jo `[7, 8, 7, 9]` ko `3` unique sends mein badalta hai.

:::diagram
title: Ek event allowed channels tak jaata hai
caption: Fee due ek event hai. Shared preference row channels filter karti hai, priority queue urgent job aage rakhti hai, aur dedupe store sirf nayi event ID bhejta hai.
lane: event | preference | priority queue | provider
:::

Shared preference aur dedupe ledger ka SQL contract aisa dikhta hai:

```sql illustrative
CREATE TABLE user_notification_prefs (
  user_id      UUID PRIMARY KEY,
  push_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  sms_enabled  BOOLEAN NOT NULL DEFAULT FALSE,
  email_enabled BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE notification_dedup (
  event_id     TEXT NOT NULL,
  channel      TEXT NOT NULL,
  sent_at      TIMESTAMPTZ NOT NULL,
  PRIMARY KEY (event_id, channel)
);
```

Router se priority queue mein jaane wala dispatch contract:

```json
{
  "event_id": "evt_7",
  "user_id": "u_42",
  "priority": "high",
  "allowed_channels": ["push", "email"],
  "skipped_channels": ["sms"]
}
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Allowed channel jobs | `prefs = {push: 1, sms: 0, email: 1}` | `2` jobs (`push`, `email`) |
| Unique sends | Arrivals `[7, 8, 7, 9]` with dedup | `3` unique sends (`7` deduped) |
| Per-user SMS cap | Max `5` SMS/user/hour | Blocks 100-SMS infinite loop bug |
| Priority queue SLA | Separate `high` and `bulk` queues | Reset `< 1 s`; digest `< 5 min` |
| Dedup store (24h TTL) | 10M events/day × 64 B/key | 640 MB/day in Redis/DB |

## Dry run

Maan lo `evt_7` ("fee due") user `u_42` ke liye aata hai. Notification router shared `user_notification_prefs` padhta hai: push `1`, SMS `0`, email `1` — isliye `2` jobs (`push`, `email`) banti hain aur SMS skip hota hai. Dono jobs `high` priority queue mein jaati hain taaki weekly digest ke peeche na rukein. Worker `notification_dedup` mein `(evt_7, push)` aur `(evt_7, email)` insert karke send karta hai. Jab retry ya provider webhook se `[7, 8, 7, 9]` mein doosri baar `7` aata hai, to primary key conflict use skip kar deta hai, aur total unique sends `3` rehti hain.

## Common mistakes

- User preference sirf ek app server ki memory mein rakhna; doosri machine purana SMS setting use kar legi.
- Event `7` ki doosri arrival ko alag send maan lena; dedupe ke saath `[7, 8, 7, 9]` se `3` unique sends hoti hain.
- SMS off (`0`) hone par bhi SMS job queue mein daal dena.
- Password reset aur weekly digest ko ek hi FIFO queue mein daalna.
- Per-user rate limit na lagana, jisse ek retry bug 100 SMS bhej kar user aur bill dono kharab kare.

## Summary

- **Channel filtering.** Shared preference `{1, 0, 1}` se sirf `2` jobs (`push`, `email`) banti hain.
- **Shared state.** Preferences aur dedupe keys shared store mein rehti hain, process memory mein nahi.
- **Priority queues.** Password reset aur OTP high-priority queue mein weekly digest se aage chalte hain.
- **Event-ID dedupe.** Retries aur duplicate webhooks `[7, 8, 7, 9]` mein se `7` ko skip karke `3` unique sends rakhte hain.
- **Rate limiting.** Per-user caps bug loops aur runaway SMS bills ko rokte hain.

## Practice

1. Agar user ke preferences `{push: 1, sms: 0, email: 1}` hon to kitni jobs banengi, aur agar SMS bhi `1` kar dein to kitni?

:::answer
`{1, 0, 1}` pe `2` jobs (`push` aur `email`) banengi. Agar SMS bhi `1` ho jaaye (`{1, 1, 1}`), to `3` jobs banengi.
:::

2. Jab event IDs `[7, 8, 7, 9]` aati hain to unique sends `3` kyun rehti hain?

:::answer
Pehli baar `7` aane par `notification_dedup` mein record insert hota hai (`unique = 1`), `8` par `2`, doosri baar `7` aane par primary key conflict use skip karta hai, aur `9` par `3` hota hai.
:::

3. Password reset aur weekly digest ko alag priority queues mein kyun rakhte hain?

:::answer
Weekly digest mein lakhon bulk jobs ho sakti hain. Agar dono ek hi FIFO queue mein hon to urgent password reset lakhon digests ke peeche atak jaayega.
:::

## Interview Q&A

:::qa
Ek event se 2 jobs kaise banti hain jab event ek hi hai?
---
Event sirf trigger hai ("fee due"). Router shared preference row padhta hai (`push=1, sms=0, email=1`) aur har enabled channel ke liye ek alag delivery job banata hai, isliye 1 event se 2 jobs banti hain.
:::

:::qa
Notification preferences ko app memory ke bajaye shared store mein kyun rakhte hain?
---
Multi-server deployment mein user Machine A pe SMS band kar sakta hai aur agla event Machine B pe aa sakta hai. Shared DB ya Redis store ensure karta hai ki har worker same preferences padhe.
:::

:::qa
Retry aur duplicate provider webhooks ko kaise handle karte ho?
---
Har dispatch ke saath ek unique `event_id + channel` key `notification_dedup` table ya Redis set mein store hoti hai. Retry ya duplicate webhook aane par key pehle se maujood milti hai aur doosri send skip ho jaati hai.
:::

:::qa
Priority queues notification latency ko kaise protect karti hain?
---
OTP aur password resets `high` priority queue mein jaate hain jinke paas dedicated workers hote hain, jabki marketing aur weekly digests `low` priority queue mein rehte hain taaki bulk spikes urgent alerts ko block na karein.
:::

:::qa
Per-user rate limiting notification system mein kyun zaroori hai?
---
Kisi upstream bug ya retry storm mein ek user ko seconds mein 100 SMS jaa sakte hain. Per-user sliding-window limit (e.g. max 5 SMS/hour) user fatigue aur SMS provider cost dono ko bachati hai.
:::

## Problems

Ab yeh padho. Yeh AWS, PostgreSQL, HTTP, MDN, aur Redis ke pages hain jin pe yeh course khada hai.

1. [Amazon SNS mobile push and SMS](https://docs.aws.amazon.com/sns/latest/dg/welcome.html)
2. [Amazon SQS FIFO and deduplication](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/FIFO-queues.html)
3. [PostgreSQL composite primary keys](https://www.postgresql.org/docs/current/ddl-constraints.html)
4. [Redis rate limiting patterns](https://redis.io/glossary/rate-limiting/)
5. [HTTP 429 Too Many Requests (RFC 6585)](https://www.rfc-editor.org/rfc/rfc6585.html)
6. [MDN Web Push API](https://developer.mozilla.org/en-US/docs/Web/API/Push_API)
