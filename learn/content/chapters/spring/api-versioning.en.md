---
title: "API versioning"
slug: api-versioning
section: spring
description: "v1 returns only the fee. v2 returns the fee and the tax. A version with no mapped method has sample status 404."
tags: ["versioning", "v1", "v2"]
code: none
template: concept
---

## Why it matters

The old phone app was built when the card showed only the fee. The new app also reads the tax. Add tax to the same body and the old app can break, or it can treat the fee as the whole total. A version keeps the old shape alive while any client still calls it. An interviewer asks about path, header, and query. Where you'll see this in a real job, `/v1/cards/{id}` returns only the fee, `/v2/cards/{id}` returns the fee and the tax, and no method is mapped on `/v9/cards/{id}`.

## Definition

A version is a name that locks the shape of the response. In English it is called an API version. The old client keeps reading the old shape. The new client reads the new field. v1 is the shape that holds only the fee. v2 is the shape that holds both the fee and the tax. Both mappings can live together, because their paths differ.

A small example: v1 returns `{"fee":40}`. v2 returns `{"fee":40,"tax":4}`.

## How it works

### The old shape and the new field

The v1 body holds only `fee`. The name tax is not in that JSON. The old client reads that number and shows fee `40`. The v2 body holds both `fee` and `tax`. The new client can read tax `4` and build a total. Both talk about the same card. The difference is that the new field was not pushed into the old body.

Putting tax into v1 is a risk because you do not know whether the old app ignores an unknown field or rejects it. If it ignores the field, it can show a total without the tax. If it rejects the field, the screen fails. The version removes that guess. The old client calls `/v1/cards/{id}`. The new client calls `/v2/cards/{id}`. Each receives the text it was built for.

`@GetMapping("/v1/cards/{id}")` returns `FeeOnly`. The record holds only `fee`. `@GetMapping("/v2/cards/{id}")` returns `FeeTax`. The record holds `fee` and `tax`. The path `{id}` names the card in both. The id is not in the body, so v1 really is only the fee. Jackson turns the record fields into JSON names. An extra field does not appear in the JSON unless the method writes it.

### A version that is not mapped has status 404

There is no `@GetMapping` for `/v9/cards/c1`. Spring does not pick a method for that path. The sample status is `404`. This is not a method's return value. No `v9` method returns `404` and pretends the version has a name. The missing mapping is the answer. The client learns that this version is not on this API.

Remove v1 when no client calls it. Until then both methods stay. When you need a new field, do not break the old mapping. Add a new mapping. The old mapping's source stays closed, and the new record holds the new field. That is why `FeeOnly` on v1 does not grow v2's `tax`.

### Path, header, and query

A path version is written in the URL. `/v1/cards/{id}` shows up in the log, in a bookmark, and in the mapping. `@GetMapping` sits directly on that path. A fresher can read it. A wrong version such as `v9` is not mapped, so the status is `404`. There is no hidden default.

A header version keeps the URL the same. The client sends `Api-Version: 1`, and the path stays `/cards/{id}`. The header must go on every call. Forget the header and the server needs a default, and the default becomes a hidden version. A cache can also forget the header in its key, so an old body can reach a new client. This is useful when the URL must not change. It is not the first choice for a fresher API.

A query version hangs `?version=1` after the path. The query can fall off when someone shares a link. If a cache strips the query, the wrong shape comes back again. A missing query also needs a default. The default is a hidden version again. The query is visible in a test, and people drop it from a production link.

| | Path | Header | Query |
| --- | --- | --- | --- |
| What it is | The version in the URL path | The version in a header | The version in the query |
| Syntax | `/v1/cards/{id}` | `Api-Version: 1` | `/cards/{id}?version=1` |
| When to use | A fresher API, visible in the URL | When the path must stay the same | When the old path must not change |
| Speed or memory | A direct mapping | The header is read on every call | The query string is parsed |
| Common pitfall | Deleting the old path too early | A forgotten header and a hidden default | The query is stripped and the shape changes |

Choose the path for a fresher API, because the version is visible in the URL and `@GetMapping` sits directly on that path.

This page does not start a server.

## Example

Guess whether the body of `/v1/cards/c1` holds the tax or only the fee, before you read the result.

```java
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

record FeeOnly(int fee) {}

record FeeTax(int fee, int tax) {}

@RestController
class CardVersions {
    @GetMapping("/v1/cards/{id}")
    FeeOnly v1(@PathVariable String id) {
        return new FeeOnly(40);
    }

    @GetMapping("/v2/cards/{id}")
    FeeTax v2(@PathVariable String id) {
        return new FeeTax(40, 4);
    }
}
```

The JSON below is a sample of the bodies of the two mapped methods.

```output
{"fee":40}
{"fee":40,"tax":4}
```

The first line is v1. `FeeOnly` holds only `fee`, so tax does not appear in the JSON. The second line is v2. `FeeTax` holds fee `40` and tax `4`. `{id}` names the card on both paths. The id is not in the body. The old client can read the first line. The new client can take the tax from the second line.

Now the path is `/v9/cards/c1`. Guess whether a method is mapped on this path or the status is `404`, before you read the next result.

```output
404
```

No `@GetMapping` was written for `v9`. No method takes this request. Status `404` is the sample of that gap. It is not the result of some `return 404`. v1 and v2 are mapped, so their status in this sample is not `404`.

Try it yourself. If you add tax to v1's `FeeOnly`, what risk does the old client take?

:::answer
The old client can ignore the unknown field and show a total without the tax, or it can reject the field and fail the screen. You do not know that app's code. Leave v1 on `FeeOnly`. The tax stays in v2's `FeeTax`. The new client calls `/v2/cards/{id}`.
:::

## Common mistakes

- Adding tax to the v1 body. The old client can break or show the wrong total.
- Writing a method for `v9` that returns `404`. An unknown version is not mapped at all.
- Hiding a default for a missing header or query and handing the old shape to a new client.
- Removing v1 while some client still calls it.
- Switching a path version to a header version just so the URL looks the same, when a fresher can read the path directly.

## Summary

- **v1.** `/v1/cards/{id}` returns `FeeOnly`, and the JSON holds only fee `40`.
- **v2.** `/v2/cards/{id}` returns `FeeTax`, with fee `40` and tax `4`.
- **404.** No method is mapped on `/v9/cards/{id}`, so the sample status is `404`.
- **Path.** A fresher API keeps the version in the URL, so the mapping is visible.
- **Old client.** v1 stays until no client calls that shape.

The next chapter is Spring Data JPA, where a repository method finds a row from its name.

## Practice

1. Which fields are in the body of `/v1/cards/c1` and of `/v2/cards/c1`?

:::answer
v1 holds only `fee`, value `40`. `FeeOnly` does not hold tax, so tax does not appear in the JSON. v2 holds `fee` `40` and `tax` `4`. The `{id}` on both paths names the card. The id is not a body field. The old client reads v1. The new client reads v2.
:::

2. Why is the status of `/v9/cards/c1` `404`, when no method returns that number?

:::answer
There is no `@GetMapping` on this path. The request never reaches a method. `404` is the status of that gap, not the return of a `v9` method. v1 and v2 are mapped, so they return their bodies. Do not give an unknown version a fake method.
:::

## Interview Q&A

:::qa
Why are v1 and v2 separate?
---
v1 locks only the fee, so the old client keeps reading that shape. v2 locks the fee and the tax, so the new client can read tax `4`. Put tax into v1 and the old app can ignore or reject the unknown field. A separate `@GetMapping` returns a separate record. Both stay together while the old client still calls.
:::

:::qa
Why is an unknown version a 404?
---
No method is mapped on `/v9/cards/{id}`. The framework does not pick a method for that path. The sample status is `404`. That is not a method's `return`. If you add a v9 method that returns `404`, the version looks mapped. The honest signal is that the path does not exist.
:::

:::qa
For a fresher API, do you choose path, header, or query?
---
Choose the path. `/v1/cards/{id}` shows up in the URL, in the log, and on `@GetMapping`. The header `Api-Version` is required on every call, and a miss becomes a hidden default. The query `?version=1` can fall off a link. A fresher can read the path directly. Choose a header when the path must not change.
:::

:::qa
When do you remove v1?
---
When no client calls `/v1/cards/{id}`. Until then the old mapping stays, because v2 with tax is not the old app's contract. A new field arrives on a new mapping. Do not add tax to the old `FeeOnly`. Check the log to see whether v1 calls are still arriving.
:::
