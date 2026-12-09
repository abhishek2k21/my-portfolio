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

After REST, people jump to GraphQL or gRPC. They do not say who the client is. An interviewer wants to hear that a browser, a phone, and an internal service ask for different contracts. Where you'll see this in a real job is a public desk that returns JSON. Every client can read it. A small binary call between two services can be cheaper. This chapter does not assume a company's traffic. The lesson assumption is this. One user card is 400 bytes of JSON. The phone needs 80 bytes of that. The other 320 bytes are waste on that screen.

## Definition

An API style is the choice of who writes the shape of the bytes. REST is a resource and a verb. gRPC is a typed call to one method. GraphQL is a query in which the client picks the fields.

The three are different answers to the same question. Who is the client. A public client wants a URL, a status, and JSON. Two services you own can share the name of one method. Many screens cut the same data into different fields.

Here is the small arithmetic. Of a 400 byte card, 80 bytes are the useful part. REST sends 400. GraphQL can send 80. The difference is 320 bytes on one call. This is a lesson assumption. Change the card size and the difference changes.

## How it works

### REST on the outside

The public path `/cards/1` returns JSON. The status code says separately whether the card was found. A browser, curl, and a new client can read it without generated code. A cache and a proxy understand the call by looking at the URL. This is not cheap when the response is fat.

The lesson card is 400 bytes. If the screen shows only the name and the fee, 80 bytes are enough. 320 bytes are wasted on every request. On one hundred such screens that is 32000 extra bytes. 100 times 320 is 32000. This is not a live graph. It is an assumption so you can change the size and multiply again.

REST is the right fit when the resource is stable and the clients differ. The version travels in the path or in a header. A new field does not break an old client if that client ignores an extra field. A new required field does break an old client.

### gRPC on the inside

Two services you write yourself can share one method. `GetCard(id)`. Code is generated from a contract file. The payload is binary. It is smaller than JSON. A browser does not speak it directly. The timeout and the retry sit on this same call. Do not open gRPC on the public internet until a gateway turns it into JSON. Inside, where you own the code on both sides, a typed call catches a wrong field early.

An internal service can still be REST. If the calls are few and reading JSON is cheap while you debug. gRPC wins when the calls are many and the contract is generated on both sides. This chapter does not lock the inside to gRPC. That choice depends on the load and the team. The public edge can still be REST, or JSON on a gateway.

### GraphQL when the shape belongs to the client

The phone and the web cut the same card differently. GraphQL takes a query on one endpoint and returns those fields. Sending 80 out of 400 is the gain in this lesson. The cost is that a cache does not key off the URL. Each query can differ. A deep query can touch the database in many places. That is why you need a depth limit and a time limit. Without them one client can write a query that tires the origin.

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
