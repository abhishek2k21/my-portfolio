---
title: "API design"
slug: api-design
section: system-design
description: "Resource-oriented HTTP contracts: 2xx/4xx/5xx retry semantics, status codes, aur client-server trade-offs."
tags: ["api","http","status"]
code: none
---

## Why it matters

Do programs ke beech ek clear contract hona zaroori hai: sahi resource name aur ek standard status code. Sirf verbs ka dher laga dena kaafi nahi hota. Resource ka naam ek noun hota hai aur HTTP method action batata hai—`GET` data padhta hai, `2xx` batata hai ki call successful rahi, `4xx` ka matlab hai client ne kuch galat bheja hai jise server accept nahi karega, aur `5xx` server ki failure dikhata hai. Client isi status class ko dekh kar decide karta hai ki retry karna hai ya rukna hai. `400` ko retry karne ka matlab wahi galti dubara bhejna hai, jabki `500` ya `503` ko bounded limit aur exponential backoff ke saath retry karne se transient error recover ho sakta hai. Asli production systems mein yeh farq client SDK ki retry policy aur outage ke blast radius ko control karne mein dikhta hai.

## Definition

API woh formal contract hai jiske zariye ek program doosre program se data ya koi action request karta hai.

Resource ka naam hamesha noun rakho, jaise `/orders` ya `/orders/12`, aur kaam HTTP method se batao. `GET` sirf read karne ke liye hota hai; isse kabhi payment charge ya record create nahi hona chahiye, kyunki read retry karne par koi side effect nahi aana chahiye. `POST` naya resource create karta hai, isliye bina idempotency key ke `POST` ko repeat karna unsafe hai—network timeout ke baad retry karne se duplicate order ban sakta hai.

Jab URL kisi single resource ko point kare, tab path mein ID rakho, jaise `/orders/12` ya `/orders/12/items`. `/orders` ya `/health` jaise collection endpoints ko fake ID ki zaroorat nahi hoti. Status codes ko teen clear classes mein baanto: `2xx` (`200 OK`, `201 Created`) success ke liye, `4xx` (`400 Bad Request`, `404 Not Found`, `429 Too Many Requests`) client error ya rate limit ke liye, aur `5xx` (`500 Internal Server Error`, `503 Service Unavailable`) server failure ke liye.

Asli requirement bilkul simple hai: client ko success, apni khud ki galti, aur server outage ke beech farq samajh aana chahiye. Isse retry storms rukte hain aur debugging tez hoti hai.

## Example

Brute ka matlab pehla seedha tarika hai. Brute design mein har endpoint verb-based RPC hota hai (`/getOrder`, `/chargeOrder`) aur har failure ko `200 OK` ke andar `{ "ok": false, "error": "bad_input" }` mein chhupa diya jaata hai. Proxy, CDN, aur client SDK sab `200` dekh kar maante hain ki call safal rahi, isliye monitoring alerts miss hote hain aur client retry logic andha ho jaata hai.

Better ka matlab usse behtar kadam hai, jo ab bhi ek kharabi chhodta hai. Better design mein resource nouns (`/orders/12`) aur sahi status codes (`200`, `201`, `400`, `404`, `500`) use hote hain, lekin client har non-200 response ko retry karta hai ya `POST /orders` bina `Idempotency-Key` ke bhejta hai. Isse `400` par bekaar retries badhte hain aur network timeout par duplicate orders create ho jaate hain.

Optimal ka matlab production-ready contract hai jahan resource paths, HTTP methods, status classes, aur retry rules ek saath kaam karte hain. Neeche diya gaya architecture diagram ek `GET` read aur `POST` write ke beech ka safar dikhata hai.

:::diagram
title: API gateway routes reads and idempotent writes
caption: Client sends GET /orders/12 for reads and POST /orders with an Idempotency-Key for writes; gateway enforces status classes and retry safety.
lane: Client SDK | API Gateway | Order Service | Orders DB
:::

Neeche ek realistic HTTP contract hai jo `GET /orders/12` aur `POST /orders` ke liye status codes aur headers define karta hai:

```http
GET /orders/12 HTTP/1.1
Host: api.example.com
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: private, max-age=30

{"orderId": "12", "status": "PAID", "totalInr": 499}
```

Aur client jab `POST` se naya order banata hai ya galat payload bhejta hai, toh error contract machine-readable hona chahiye:

```json
{
  "error": {
    "code": "INVALID_QUANTITY",
    "message": "quantity must be >= 1",
    "retryable": false,
    "requestId": "req_9f2a1c"
  }
}
```

Ab capacity aur latency ke numbers dekho. Maan lo service 2,000 RPS serve karti hai jisme 5% `4xx` errors hain (100 RPS). Agar client galti se `4xx` ko 3 baar retry kare, toh bekaar load 300 RPS badh jaata hai.

| Metric | Assumption | Result |
| --- | --- | --- |
| Baseline traffic | 2,000 RPS total (80% GET, 20% POST) | 1,600 GET/s, 400 POST/s |
| Client error rate | 5% of total traffic returns `400`/`404` | 100 failed req/s |
| Misconfigured `4xx` retry | 3 retries per `4xx` | +300 wasted RPS (+15% load) |
| Proper `4xx` no-retry | 0 retries on `400`/`404`, retry only `5xx`/`429` | 0 wasted RPS on bad input |
| Gateway + service p99 | 2 ms gateway + 18 ms service + 8 ms DB | 28 ms total p99 latency |

Trade-off yeh hai: seedha `404 Not Found` valid client ki madad karta hai kyunki use turant pata chalta hai ki order id exist nahi karti. Lekin public ya multi-tenant API mein `404` kisi attacker ko valid IDs enumerate karne ka signal de sakta hai. Sensitive resources par kai teams `404` aur `403` ko ek hi `404` mein fold karti hain taaki existence leak na ho. Dono sides interview mein clear bolni chahiye.

## Dry run

Ek client `POST /orders` bhejta hai `{ "itemId": "sku-9", "qty": 0 }` ke saath. Request API Gateway se Order Service par jaati hai. Validation check dekhta hai `qty < 1`, isliye DB ko touch kiye bina `400 Bad Request` aur `"retryable": false` return hota hai. Client SDK status class `4xx` dekhta hai aur retry nahi karta; wasted retries `0` rehte hain.

Agle second client `GET /orders/12` bhejta hai. Order Service DB se row padh kar `200 OK` aur JSON body lautati hai. Agar beech mein DB connection pool 100 ms ke liye saturate ho jaaye aur service `503 Service Unavailable` (`Retry-After: 1`) bheje, toh client `5xx` class dekh kar jitter ke saath ek bounded retry karta hai aur agla attempt `200 OK` par safal ho jaata hai.

## Common mistakes

- Har `4xx` response ko retry karna. `400` aur `404` client ki galti hain; wahi request dubara bhejne se server phir mana karega aur CPU waste hoga.
- State change ya payment charge karne ke liye `GET` use karna. Browsers, proxies, aur prefetches `GET` ko repeat kar sakte hain, jisse double charge ho sakta hai.
- Har error ko `200 OK` aur JSON `"error"` field mein chhupana. Isse HTTP metrics, alerts, aur CDN caching sab toot jaate hain.
- URL path mein verbs daalna (`/createOrder`, `/deleteOrderById`) jab HTTP method (`POST`, `DELETE`) aur noun (`/orders`, `/orders/12`) pehle se action clear karte hain.

## Summary

- **Noun + Method.** Resource ka naam noun rakho (`/orders/12`) aur kaam HTTP method (`GET`, `POST`, `DELETE`) se dikhao; path mein verbs repeat mat karo.
- **Status classes.** `2xx` safalta hai, `4xx` client ki galti hai (retry mat karo, `429` chhod kar), aur `5xx` server failure hai (bounded retry with backoff).
- **Safe vs unsafe.** `GET` idempotent aur read-only hona chahiye; `POST` naya kaam karta hai isliye retry safety ke liye `Idempotency-Key` chahiye.
- **Machine-readable errors.** `4xx`/`5xx` body mein stable error `code`, `requestId`, aur `retryable` flag do taaki clients blind parsing na karein.
- **404 vs enumeration.** Seedha `404` debugging aasaan karta hai, lekin multi-tenant APIs mein unauthorized IDs par `404` return karke existence leak rokni padti hai.

Agla chapter dikhata hai ki `POST` retries ko idempotency keys se kaise safe banaya jaata hai taaki network timeout par duplicate kaam na ho.

## Practice

1. Agar ek API `400 Bad Request` return kare jab client `qty: -5` bheje, toh client SDK ko kya karna chahiye?

:::answer
Client SDK ko retry nahi karna chahiye. `400` ek `4xx` client error hai; wahi payload dubara bhejne se server phir reject karega. Error user ya caller ko dikhao aur request fix karo.
:::

2. `GET /orders/12` aur `POST /orders` mein retry behavior alag kyun hota hai?

:::answer
`GET /orders/12` read-only aur safe hai, isliye timeout par retry karne se server state nahi badalti. `POST /orders` naya order create karta hai; bina `Idempotency-Key` ke retry karne se duplicate orders ban sakte hain.
:::

3. 2,000 RPS par agar 5% requests `400` return karein aur client har `400` ko 3 baar retry kare, toh kitna extra traffic aayega?

:::answer
5% of 2,000 = 100 failed requests/s. Har ek par 3 retries karne se 300 extra requests/s aayengi, jo total traffic ko 2,300 RPS (+15% wasted load) bana dega.
:::

4. Multi-tenant system mein kisi doosre user ka `/orders/99` maangne par `403` ki jagah `404` kyun diya jaata hai?

:::answer
`403 Forbidden` attacker ko confirm kar deta hai ki order `99` exist karta hai. `404 Not Found` dene se missing aur unauthorized dono cases ek jaise dikhte hain aur ID enumeration rukta hai.
:::

## Interview Q&A

:::qa
Resources nouns kyun hone chahiye, verbs kyun nahi?
---
URL cheez ka address hai aur HTTP method action batata hai. `GET /orders/12` aur `DELETE /orders/12` ek hi resource path par alag operations clean tarike se express karte hain. Path mein verbs daalne se `/getOrder`, `/fetchOrderDetails` jaise inconsistent endpoints badhte hain aur HTTP semantics bekaar ho jaate hain.
:::

:::qa
400, 404, 429, aur 503 mein retry policy kya honi chahiye?
---
`400` aur `404` ko kabhi blindly retry mat karo kyunki request hi galat ya missing resource par hai. `429 Too Many Requests` aur `503 Service Unavailable` transient hain: inhe `Retry-After` header ya exponential backoff with jitter aur max retry cap (jaise 2–3 attempts) ke saath retry karna chahiye.
:::

:::qa
Har error ko 200 OK ke andar JSON error field mein bhejne ka nuksan kya hai?
---
Load balancers, API gateways, aur monitoring tools HTTP status codes par alerts aur error-rate SLOs track karte hain. Sab kuch `200` bhejne se 5xx outages dashboards par zero dikhte hain, CDN galat response cache kar sakta hai, aur client SDKs ko har body parse karni padti hai.
:::

:::qa
GET request se state change kyun nahi karna chahiye?
---
HTTP spec ke hisaab se `GET` safe hai. Browsers, link prefetchers, aur reverse proxies `GET` URLs ko bina user ke pooche dubara call kar sakte hain. Agar `GET /orders/12/cancel` state badal de, toh ek crawler ya browser prefetch order cancel kar sakta hai.
:::

:::qa
API versioning ke common tarike aur trade-offs kya hain?
---
Teen main tarike hain: URI path (`/v1/orders`), header (`Accept: application/vnd.api+json;version=1`), aur query param (`?version=1`). Path versioning sabse visible aur CDN/routing friendly hai, jabki header versioning URLs ko clean rakhta hai par browser ya curl debugging thodi mushkil karta hai.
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
