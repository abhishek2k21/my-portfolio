---
title: gRPC and GraphQL
slug: api-styles
section: system-design
description: REST is the public default. gRPC is for calls inside. GraphQL is for when the client picks the fields.
tags: [rest, grpc, graphql]
template: concept
code: none
---

## Why it matters

Right after mentioning REST, people often jump straight to GraphQL or gRPC without specifying who the client is. An interviewer wants to hear that a browser, a mobile phone, and an internal microservice each ask for a different kind of contract. In a real job, a public endpoint returns JSON so any external client can read it easily, whereas a compact binary call between two internal services can be much cheaper and faster. Rather than assuming a specific company's traffic, this chapter uses a simple lesson assumption: a single user card is 400 bytes of JSON, the mobile screen only needs 80 bytes of it, and the remaining 320 bytes are wasted over the wire.

## Definition

Choosing an API style means deciding who controls the shape of the bytes sent over the wire: REST exposes a resource and an HTTP verb, gRPC provides a typed call to a specific method, and GraphQL lets the client send a query picking the exact fields it wants.

All three styles answer the same underlying question: who is the client? A public client expects a standard URL, an HTTP status code, and JSON, whereas two services owned by your team can share a generated method name, and multiple UI screens often slice the same underlying data into different subsets of fields.

Consider the basic arithmetic in our model. Out of a 400-byte card, only 80 bytes are useful for the mobile view: REST sends all 400 bytes, while GraphQL can send just 80 bytes, saving 320 bytes per call. This is a lesson assumption, so changing the card size changes the savings.

## How it works

### REST on the outside

A public endpoint like `/cards/1` returns JSON along with a standard HTTP status code indicating whether the card was found. Browsers, `curl`, and third-party clients can all read it immediately without any generated client code, and caches or proxies understand the request just by inspecting the URL. The downside is payload bloat when responses grow large.

In our lesson model, the full card is 400 bytes. If a mobile screen only displays the name and the fee, 80 bytes would be enough, meaning 320 bytes are wasted on every request. Across 100 such requests, that adds up to 32,000 extra bytes (`100 × 320 = 32,000`). Again, this is not a live benchmark—it is a baseline assumption so you can swap in your own numbers and recalculate.

REST fits best when the resource model is stable and clients are diverse. Versioning is handled through the URL path or headers, and adding a new optional field does not break older clients as long as they ignore unknown fields—though adding a new required field will break them.

### gRPC on the inside

Two internal services that you own can share a strongly typed method such as `GetCard(id)`, with client and server code generated from a contract file. Because the payload is binary, it is much more compact than JSON, and timeouts or retries sit cleanly on the RPC call itself. However, browsers do not speak raw gRPC directly, so you should not expose it to the public internet without a gateway translating it to JSON. Internally, where you control both sides, typed contracts catch mismatched fields early at compile time.

An internal service can certainly still use REST if call volume is low and human-readable JSON makes debugging easier. gRPC shines when call volume is high and both sides share generated contracts. This chapter does not force every internal call onto gRPC—the right choice depends on your traffic and team—and your public edge can still serve REST or JSON via a gateway.

### GraphQL when the shape belongs to the client

When mobile and web clients need different slices of the same card, GraphQL accepts a query on a single endpoint and returns only the requested fields. Sending 80 bytes instead of 400 is the core win in our example. The trade-off is that HTTP caches can no longer key simply off the URL because every query can look different, and a deeply nested query can hit the database in many places at once. To protect your origin, you must enforce query depth limits and execution timeouts.

| | REST | gRPC | GraphQL |
| --- | --- | --- | --- |
| What it is | A resource and a verb | A typed method | The client's query |
| Syntax | GET `/cards/1` | `GetCard` | `{ card { name fee } }` |
| When to use | Public clients | Two services you own | Many screens, different fields |
| Speed or memory | 400 byte JSON, in this lesson | A smaller binary body | 80 bytes when the client cuts |
| Common pitfall | A fat response | Handing it straight to a browser | Not capping query depth |

Which one should you pick? REST on the outside. gRPC inside when both services are yours. GraphQL when one set of data must reach many screens in different shapes, and you can cap the depth of a query. Do not put all three on every endpoint. If the screens ask for the same fields, REST stays simple.

## Example

One card, two clients. The phone wants the name and the fee. The web wants the whole card.

The lesson card is 400 bytes. The phone fields are 80 bytes. REST sends 400 on every phone call. GraphQL can send 80. The difference is 320 bytes on one call. On 100 phone calls, 32000 extra bytes travel on REST. This is not a measurement. Change the inputs and the difference changes. Say 400 first. Then subtract 80. Then multiply by 100.

gRPC can send this same card in binary. The phone knows that contract only when you generate code. That is heavy for a client that only has a public poster. Between an internal fee service and a card service it is a good fit. Do not hand binary straight to a browser.

Try it yourself. If the phone needs 200 bytes instead of 80, how many bytes are still wasted on one REST call?

:::answer
400 minus 200 is 200 bytes. The old 320 is wrong for this new input. REST still sends the whole card. GraphQL can send 200 if the query asks for those fields.
:::

## Common mistakes

- Calling GraphQL a replacement for every public API. It earns its place when many screens want different fields.
- Opening gRPC straight to a browser. A browser does not speak the binary contract directly.
- Calling 32000 bytes a measured bill from an app. It is 100 times 320.
- Not capping query depth. One deep query tires the origin.
- Adding a new required field to a REST response and breaking an old client.
- Mixing the three styles on one endpoint. Each client has a different contract.

## Summary

- REST is JSON for a public card. In this lesson that is 400 bytes. The URL and the status are readable without generated code.
- The phone needs 80, so 320 are extra. On one hundred calls, 32000 extra bytes travel on REST.
- gRPC is a typed call for two services you own. `GetCard` is not handed straight to a browser.
- GraphQL lets the client pick fields, and you must cap the depth. Sending 80 out of 400 is the gain.
- 400 and 80 are lesson inputs. If the phone needs 200, the waste is 200, not 320. Change them and the difference changes.

The next chapter separates a deep page into offset and cursor. Here the topic is still the size of one card, not the depth of a list.

## Practice

1. The phone needs 80 bytes and REST sends 400. How many are extra on one call?

:::answer
320 bytes. 400 minus 80. This is a lesson assumption, not a capture from an app. On one hundred calls there are 32000 extra bytes. 100 times 320 is 32000.
:::

2. Why not put gRPC on a public poster?

:::answer
The client needs generated code and a binary contract. A browser and a new partner do not read it directly. A gateway can return JSON. Two internal services can keep gRPC. `GetCard` is a good fit between those two.
:::

## Interview Q&A

:::qa
Which choice comes first among REST, gRPC, and GraphQL?
---
REST for public clients, because a URL, a status, and JSON can be read without generated code. gRPC when the service on both sides is yours and you want a smaller payload. GraphQL when many screens cut the same data into different fields. In this lesson the card is 400 bytes and the phone needs 80, so GraphQL saves 320. That number is an assumption.
:::

:::qa
When is GraphQL not the cheap choice?
---
When the query is deep and one request touches many tables. The client picks the shape, and the server cost can hide. Without a depth limit and a time limit, one query tires the origin. A cache is also hard, because the URL does not stay stable. If the screens ask for the same fields, REST stays simple. The gain of 80 bytes does not erase the cost of a deep query.
:::

:::qa
Why not call 32000 bytes a production bill?
---
It is 100 calls times 320, and 320 itself is 400 minus 80. All three inputs are written in the lesson. A real app will have a different card size. In an interview, say the inputs first, then subtract, then multiply. A person who memorized 32000 will be wrong at the next size. If the phone needs 200, the waste is 200, and the sum for one hundred calls changes.
:::

:::qa
Why can an internal service still be REST?
---
If the calls are few and reading JSON is cheap while you debug. gRPC wins when the calls are many and the contract is generated on both sides. This chapter does not lock the inside to gRPC. That choice depends on the load and the team. The public edge can still be REST, or JSON on a gateway. Do not hand `GetCard` straight to a browser.
:::
