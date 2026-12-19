---
title: Queues
slug: queues
section: system-design
description: "Queue producer ko dheeme consumer se alag karti hai. 25/sec pe 300 jobs ka backlog 12 seconds mein drain hota hai."
tags: [queue, backlog, drain]
code: none
---

## Why it matters

Agar ek API handler dheeme kaam—jaise PDF banana, video resize karna, ya email bhejna—ke khatam hone ka wait kare, to user bhi wait karta hai aur traffic spike mein connection pools bhar jaate hain. Producer aur consumer ke beech queue rakhne se HTTP call turant `202 Accepted` return kar sakti hai, aur workers backlog ko asynchronously khatam karte hain. Interview mein aapko queue depth, drain time, aur failure handling batani hoti hai. Is lesson ke model mein peak depth `3` tak jaati hai aur `25` jobs/sec par `300` jobs ka backlog `12` seconds mein saaf hota hai.

## Definition

Message queue ek durable buffer hai jo **producers** (jo kaam daalte hain) ko **consumers** (jo kaam nikaal kar chalate hain) se alag rakhta hai:

- **Queue depth:** Buffer mein abhi kitne pending messages pade hain. Depth tab badhti hai jab arrival rate consumer ke completion rate se zyada ho.
- **Drain time:** `ceil(depth / completion_rate)` seconds—jab naye arrivals ruk jaayein ya capacity se kam hon, to worker pool backlog ko kitni der mein khatam karega. Queue kaam ko tez nahi karti; woh wait ko request path se buffer pe shift karti hai.
- **At-least-once delivery:** Broker ek hi message ko do baar de sakta hai (jaise agar consumer acknowledge karne se pehle crash ho jaaye). Isliye handlers **idempotent** hone chahiye taaki duplicate delivery dobara side effect na kare.
- **Dead-letter queue (DLQ):** Ek alag quarantine queue jahan poison messages (jo baar-baar fail hon) `max_receives` retries ke baad bheje jaate hain taaki woh peeche ke sahi messages ko na rokein.

## Example

Interview mein **brute**, **better**, aur **optimal** ke order mein samjhao:

- **Brute:** Dheema kaam seedha HTTP request thread ke andar chalana. Agar ek job `800 ms` leti hai aur `300` requests ek saath aa jaayein, to request threads block ho jaate hain, timeouts failte hain, aur user spinner dekhta rehta hai.
- **Better:** Web server process ke andar in-memory queue mein jobs daalna. API tez jawab deti hai, par process restart hone par saare pending jobs kho jaate hain aur aap consumers ko web tier se alag scale nahi kar sakte.
- **Optimal:** **Durable distributed queue** (jaise SQS ya RabbitMQ) use karo jisme **visibility timeouts**, **idempotent consumers**, **autoscaled worker pools**, aur poison messages ke liye **DLQ** ho. Producer `202 Accepted` ke saath job ID deta hai aur workers backlog ko steady rate pe drain karte hain.

:::diagram
title: Durable queue aur DLQ ke zariye producer dheeme consumer se alag hota hai
caption: Producers jobs enqueue karke turant 202 Accepted return karte hain. Workers batches uthate hain, success par ack karte hain, aur baar-baar fail hone wale jobs ko DLQ mein bhejte hain.
lane: api producer | durable queue | worker pool | dead-letter queue
:::

Yahan HTTP async job contract, SQS-style queue config, aur response payload hai:

```http
POST /v1/exports HTTP/1.1
Host: api.example.com
Content-Type: application/json

{ "account_id": "acct_901", "format": "csv" }
```

```json
{
  "job_id": "job_7741",
  "status": "ACCEPTED",
  "status_url": "/v1/exports/job_7741"
}
```

```yaml
queue:
  name: exports-jobs
  visibility_timeout_sec: 30
  message_retention_sec: 345600
  receive_wait_time_sec: 20
  redrive_policy:
    dead_letter_target: exports-jobs-dlq
    max_receive_count: 5
```

| Metric | Assumption | Result |
| --- | --- | --- |
| Peak burst depth | Events `+1, +1, +1, -1, +1, -1` | Max depth = `3`, final depth = `2` |
| Backlog drain time | `300` queued jobs, `25` jobs/sec drain | `ceil(300 / 25) = 12` seconds |
| Slower consumer drain | `300` queued jobs, `20` jobs/sec drain | `ceil(300 / 20) = 15` seconds |
| Poison message quarantine | `max_receive_count = 5`, `30 s` visibility | Max `~150 s` ke baad DLQ mein |
| Producer HTTP latency | Sirf enqueue (`2 ms` broker ACK) | `202 Accepted` `< 10 ms` mein |

## Dry run

Chhe enqueue/dequeue events ke burst aur phir 300-job backlog drain ko trace karo. Pehle teen lagataar enqueue events (`+1, +1, +1`) queue depth ko `1`, `2`, aur `3` tak le jaate hain, jisse peak depth `3` ho jaati hai. Ek worker ek job dequeue karta hai (`-1`), jisse depth `2` hoti hai par peak `3` rehti hai. Agla enqueue (`+1`) depth phir `3` karta hai, aur aakhri dequeue (`-1`) depth ko `2` pe chhodta hai. Ab maan lo ek spike mein `300` export jobs jama ho gayi hain jabki worker pool `25` jobs/sec khatam karta hai. `300 / 25` karne par bilkul `12` seconds (`ceil((300 + 25 - 1) / 25) = 12`) lagte hain backlog saaf hone mein. Agar ek worker beech kaam mein crash ho jaaye, to uska `30 s` visibility timeout khatam hota hai, broker message doosre worker ko deta hai, aur `5` failed attempts ke baad poison message `exports-jobs-dlq` mein chala jaata hai.

## Common mistakes

- Client ko yeh bol dena ki kaam `COMPLETED` ho gaya jabki queue ne sirf message accept (`202 Accepted`) kiya hai.
- At-least-once delivery ke neeche non-idempotent consumers likhna, jisse retry par duplicate emails ya double charges ho jaayein.
- Dead-Letter Queue (DLQ) ke bina poison messages ko queue ke sir par hamesha retry karte rehna.
- Yeh maan lena ki queue raw processing throughput badhati hai; woh sirf overflow buffer karti hai aur bursts ko smooth karti hai.
- `visibility_timeout` ko worker ke p99 processing time se chhota rakhna, jisse samay se pehle duplicate deliveries hone lagein.

## Summary

- **Decoupling:** Queue kaam buffer karti hai taaki producers dheeme consumers ka wait kiye bina `202 Accepted` pe khatam ho sakein.
- **Peak vs. final depth:** `+1, +1, +1, -1, +1, -1` ki sequence peak depth `3` tak jaati hai, bhale hi aakhri depth `2` rahe.
- **Drain math:** `25` jobs/sec par `300` jobs saaf hone mein `12` seconds lagte hain; rate `20` jobs/sec ho to `15` seconds lagte hain.
- **Idempotency:** At-least-once delivery ka matlab hai handler ko ek hi message do baar mil sakta hai, isliye use replay-safe hona chahiye.
- **DLQ isolation:** Baar-baar fail hone wale poison messages ko `max_receive_count` attempts ke baad DLQ mein bhejo taaki baaki jobs chalti rahein.

## Practice

1. `enqueue, enqueue, enqueue, dequeue, enqueue, dequeue` sequence ke liye peak queue depth aur final queue depth kya hogi?

:::answer
Peak queue depth `3` hai (teesre enqueue aur chauthe enqueue ke baad), jabki aakhri dequeue ke baad final queue depth `2` hai.
:::

2. Agar `300` jobs ka backlog `25` jobs/sec ke bajaye `20` jobs/sec par drain ho, to kitna time lagega?

:::answer
`15` seconds (`ceil(300 / 20) = 15`), jabki `25` jobs/sec par `12` seconds lagte the.
:::

3. Jab producer ne job sirf ek hi baar enqueue ki hai, tab bhi queue consumer ko idempotent kyun hona chahiye?

:::answer
Distributed queues aksar at-least-once delivery deti hain. Agar worker side effects poora karne ke baad message acknowledge (delete) karne se pehle crash ho jaaye, ya visibility timeout khatam ho jaaye, to broker wahi message doosre worker ko dobara bhej deta hai.
:::

## Interview Q&A

:::qa
Queue use karne par HTTP producer asal mein kis cheez ka wait karta hai?
---
Woh sirf queue broker ke message ko durably accept aur acknowledge karne ka wait karta hai, consumer ke kaam khatam karne ka nahi. Isse API jaldi `202 Accepted` return kar paati hai aur client baad mein status poll ya listen karta hai.
:::

:::qa
Backlog drain time kaise nikaalte hain, aur agar arrivals capacity se zyada rahein to kya hoga?
---
Drain time `ceil(backlog_depth / consumer_rate)` hota hai. `25` jobs/sec par `300` jobs ke liye yeh `12` seconds hai. Agar arrival rate lagataar `25` jobs/sec se upar rahe, to queue bina ruke badhti jaayegi jab tak aap consumers autoscale na karein ya producer par backpressure/rate limiting na lagayein.
:::

:::qa
Poison message kya hota hai aur aap use queue ko rokne se kaise bachaate hain?
---
Poison message ek kharab ya unprocessable job hai jo har attempt pe fail hoti hai. Isolation ke bina retries use baar-baar wapas daalte hain. Aap `max_receive_count` (jaise `5`) aur redrive policy lagate hain jo use inspection ke liye Dead-Letter Queue (DLQ) mein bhej deti hai.
:::

:::qa
Agar `visibility_timeout` bahut kam set kiya jaaye to kya hota hai?
---
Agar ek job ko chalne mein `40` seconds lagte hain par `visibility_timeout` `30` seconds hai, to broker maan leta hai ki worker mar gaya aur `t = 30 s` par wahi message doosre worker ko dikha deta hai—jisse do workers ek saath wahi kaam chala dete hain.
:::

:::qa
Kya queue lagane se system ka throughput badh jaata hai?
---
Nahi. Queue jobs ko tez process nahi karti; woh traffic bursts ko absorb karti hai taaki producers responsive rahein aur workers steady rate pe kaam karein. Throughput badhane ke liye aapko consumer pool scale karna hoga ya worker logic tez karni hogi.
:::

## Problems

Durable queues, visibility timeouts, aur HTTP async responses par yeh official docs padho:

1. [Amazon SQS Developer Guide](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html)
2. [SQS Visibility Timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html)
3. [SQS Dead-Letter Queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html)
4. [HTTP 202 Accepted (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/202)
5. [HTTP Semantics (RFC 9110)](https://www.rfc-editor.org/rfc/rfc9110.html)
6. [Redis Streams Introduction](https://redis.io/docs/latest/develop/data-types/streams/)
