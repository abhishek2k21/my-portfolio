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

After REST, people name GraphQL or gRPC without saying who the client is. An interviewer wants to hear that a browser, a phone, and an internal service ask for different contracts. Where you'll see this in a real job: the public desk returns JSON, because every client can read it. A small binary call can be cheaper between two services. This chapter does not claim a company's traffic. The lesson assumption is that one user card is 400 bytes of JSON and the phone needs 80 bytes of that. The other 320 bytes are waste on that screen.

## Definition

An API style is the choice of who writes the shape of the bytes. REST is a resource and a verb. gRPC is a typed call of one method. GraphQL is a query where the client picks the fields.

Think of a menu. REST serves the whole plate. gRPC asks the kitchen for one fixed plate, by name. GraphQL lets the customer say which dishes they want.

A tiny example: of a 400 byte card, 80 bytes matter. REST sends 400. GraphQL can send 80.

## How it works

### REST on the outside

A public path `/cards/1` returns JSON. The status code says whether the card was found. A browser, curl, and a new client can read it without generated code. A cache and a proxy can understand the URL. This is not cheap when the response is fat. The lesson card is 400 bytes. If the screen shows only the name and the fee, 80 bytes are enough, and 320 bytes are wasted on every request. On one hundred such screens that is 32000 extra bytes. This is not a live graph. It is an assumption, so you can change the size and multiply again.

REST is the right fit when the resource is stable and the clients differ. A version can live on the path or a header. A new field does not break an old client if that client ignores extra fields.

### gRPC on the inside

Two services you write yourself can share one method: `GetCard(id)`. A contract file generates the code. The payload is binary, smaller than JSON, and a browser does not speak it directly. The timeout and the retry sit on this call. Do not open gRPC on the public internet until a gateway turns it into JSON. Inside, where you own both sides, a typed call catches a wrong field early.

### GraphQL when the shape belongs to the client

A phone and the web cut the same card differently. GraphQL takes a query on one endpoint and returns those fields. Sending 80 out of 400 is the gain in this lesson. The loss is that a cache cannot key on the URL, because each query can differ. A deep query can touch the database in many places. You need a depth limit and a time limit. Without them, one client can write a query that tires the origin.

| | REST | gRPC | GraphQL |
| --- | --- | --- | --- |
| What it is | A resource and a verb | A typed method | The client's query |
| Syntax | GET `/cards/1` | `GetCard` | `{ card { name fee } }` |
| When to use | Public clients | Two services you own | Many screens, different fields |
| Speed or memory | 400 byte JSON, in this lesson | A smaller binary body | 80 bytes when the client cuts |
| Common pitfall | A fat response | Handing it straight to a browser | Not capping query depth |

Which one should you pick? REST on the outside. gRPC inside when both services are yours. GraphQL when one body of data must feed many screens in different shapes, and you can cap the query. Do not put all three on every endpoint.


## Example

One card, two clients. The phone wants the name and the fee. The web wants the whole card.

The lesson card is 400 bytes. The phone fields are 80 bytes. REST sends 400 on every phone call. GraphQL can send 80. The gap is 320 bytes on one call. On 100 phone calls, REST sends 32000 extra bytes. This is not a measurement. Change the inputs and the gap changes.

gRPC can send this card in binary, and the phone knows the contract only if you generate code. That is heavy for a client that only saw a poster. Between an internal fee service and a card service, it fits.

Try it yourself. If the phone needs 200 bytes instead of 80, how many bytes are still wasted on one REST call?

:::answer
400 minus 200 is 200 bytes. The earlier 320 is wrong for this new input. REST still sends the whole card. GraphQL can send 200 if the query asks for those fields.
:::


## Common mistakes

- Calling GraphQL the replacement for every public API.
- Opening gRPC straight to the browser.
- Calling 32000 bytes a measured bill from an app.
- Not capping query depth.
- Adding a new required field to a REST response and breaking an old client.
- Mixing the three styles on one endpoint.

## Summary

- **REST.** The public card is JSON. In this lesson it is 400 bytes.
- **Waste.** The phone needs 80, so 320 are extra, and 100 calls make 32000.
- **gRPC.** A typed call for two internal services, not for a browser.
- **GraphQL.** The client picks the fields, and you must cap the depth.
- **Assumption.** 400 and 80 are lesson inputs. Change them and the gap changes.

## Practice

1. The phone needs 80 bytes and REST sends 400. How many are extra on one call?

:::answer
320 bytes. 400 minus 80. This is a lesson assumption, not a capture from an app. One hundred calls make 32000 extra bytes.
:::


2. Why not put gRPC on a public poster?

:::answer
The client needs generated code and a binary contract. A browser and a new partner do not read that directly. A gateway can return JSON. Two internal services can keep gRPC.
:::


## Interview Q&A

:::qa
Which of REST, gRPC, and GraphQL is the first choice?
---
REST for public clients, because a URL, a status, and JSON can be read without generated code. gRPC is for when you own both services and you want a smaller payload. GraphQL is for when many screens cut the same data into different fields. In this lesson the card is 400 bytes and the phone needs 80, so GraphQL saves 320. That number is an assumption.
:::


:::qa
When is GraphQL not cheap?
---
When the query is deep and one request touches many tables. The client picks the shape, and the server cost can hide. Without a depth limit and a time limit, one query can tire the origin. A cache is also harder, because the URL is not stable. If the screens ask for the same fields, REST stays simpler.
:::


:::qa
Why is 32000 bytes not a production bill?
---
It is 100 calls times 320, and 320 itself is 400 minus 80. All three inputs are written in the lesson. A real card size will differ. In an interview, say the inputs first, then subtract, then multiply. Someone who memorized 32000 will be wrong at the next size.
:::


:::qa
Why can an internal service still be REST?
---
If the calls are few and JSON is cheap to read while debugging. gRPC wins when the calls are many and the contract is generated on both sides. This chapter does not forbid REST inside. That choice depends on the load and the team. The public edge can still be REST, or JSON at a gateway.
:::

