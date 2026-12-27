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

An older mobile app was built when a card only returned its `fee`, whereas the newer app also reads `tax`. If you add `tax` directly to the same response body, the older app may crash or treat `fee` as the entire total. Versioning keeps the old response shape working for existing clients while newer clients adopt the updated shape. Interviewers commonly ask about path, header, and query versioning. Where you'll see this in a real job: `/v1/cards/{id}` returns only `fee`, `/v2/cards/{id}` returns both `fee` and `tax`, and `/v9/cards/{id}` has no mapped method at all.

## Definition

Think of API versioning like keeping both a classic 2-pin wall socket and a newer 3-pin socket on the same power strip: older appliances keep plugging into the 2-pin outlet safely while newer appliances use the 3-pin outlet with the extra ground wire.

An API version is a label that locks the shape of a request and response so older clients keep reading the old structure while newer clients read new fields. Here, `v1` is the shape containing only `fee`, and `v2` is the shape containing both `fee` and `tax`. Both mappings can live side by side because their URL paths are different.

A small example: `v1` returns `{"fee":40}`, while `v2` returns `{"fee":40,"tax":4}`.

## How it works

### The old shape and the new field

The `v1` response body contains only `fee`, with no `tax` field anywhere in the JSON, so the old client reads that number and displays `40`. The `v2` response body includes both `fee` and `tax`, allowing the new client to read tax `4` and compute a total. Both endpoints describe the same card—the new field simply wasn't pushed into the old contract.

Adding `tax` into `v1` is risky because you never know whether an old app ignores unknown fields or rejects them. If it ignores `tax`, it may display a total without tax; if it rejects unknown fields, the screen breaks. Versioning removes that guesswork: the old client calls `/v1/cards/{id}` and the new client calls `/v2/cards/{id}`, so each receives the exact JSON it was built for.

`@GetMapping("/v1/cards/{id}")` returns a `FeeOnly` record holding only `fee`, while `@GetMapping("/v2/cards/{id}")` returns a `FeeTax` record holding `fee` and `tax`. In both methods, `{id}` in the path identifies the card and is omitted from the body, so `v1` truly contains only the fee. Jackson turns the record components into JSON keys, so an extra field never appears unless the record defines it.

### A version that is not mapped has status 404

Because there is no `@GetMapping` for `/v9/cards/c1`, Spring finds no handler method for that path and returns status `404`. This `404` is not a custom return value from a `v9` method—the missing mapping itself is the response, telling the client that this version does not exist on the API.

You can remove `v1` once no clients call it anymore, but until then both methods remain active. Whenever you need to add a breaking or structural change, add a new mapping instead of altering the old one. Keeping `v1` untouched ensures `FeeOnly` never accidentally picks up `v2`'s `tax` field.

### Path, header, and query

Path versioning puts the version right in the URL, such as `/v1/cards/{id}`, which makes it immediately visible in logs, bookmarks, and `@GetMapping` annotations. Any developer can read it at a glance, and an unmapped version like `v9` naturally returns `404` with no hidden default.

Header versioning keeps the URL unchanged at `/cards/{id}` while the client sends a header like `Api-Version: 1` on every request. If a caller forgets the header, the server has to fall back to a hidden default version, and caches can accidentally serve an old response to a new client if they omit the header from their cache key. It works well when URLs cannot change, though it is rarely the first choice for a beginner-friendly API.

Query versioning appends `?version=1` after the path. Query parameters are easily dropped when links are shared or stripped by caches, and a missing query parameter again forces a hidden default. While easy to spot in tests, query versions are often lost in production links.

| | Path | Header | Query |
| --- | --- | --- | --- |
| What it is | The version in the URL path | The version in a header | The version in the query |
| Syntax | `/v1/cards/{id}` | `Api-Version: 1` | `/cards/{id}?version=1` |
| When to use | A fresher API, visible in the URL | When the path must stay the same | When the old path must not change |
| Speed or memory | A direct mapping | The header is read on every call | The query string is parsed |
| Common pitfall | Deleting the old path too early | A forgotten header and a hidden default | The query is stripped and the shape changes |

Choose path versioning for a fresher API, because the version is obvious in the URL and `@GetMapping` maps directly to it.

In `pom.xml`, Boot 4.2.0 uses `spring-boot-starter-webmvc` (Boot 3 uses `spring-boot-starter-web`). Path versioning (`/v1/...`, `/v2/...`) works identically in both Boot 3 and Boot 4.2.0 (Boot 4 also adds native `version` attribute support on `@RequestMapping`, though explicit `/v1/` and `/v2/` paths remain the clearest starter pattern):

```xml
<!-- Spring Boot 4.2.0 (Boot 3 uses spring-boot-starter-web) -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc</artifactId>
</dependency>
```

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

1. Which fields are in the body of `/v1/cards/c7` and of `/v2/cards/c7`?

:::answer
`v1` holds only `fee`, value `40`. `FeeOnly` does not hold `tax`, so `tax` does not appear in the JSON. `v2` holds `fee` `40` and `tax` `4`. The `{id}` (`c7`) on both paths names the card and is not a body field. The old client reads `v1`; the new client reads `v2`.
:::

2. Why is the status of `/v3/cards/c7` `404`, when no method returns that number?

:::answer
There is no `@GetMapping` on `/v3/cards/{id}`. The request never reaches a controller method, so `404` is the status of the missing mapping—not the return value of a `v3` method. `v1` and `v2` are mapped, so they return their JSON bodies. Do not give an unknown version a fake method.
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

### Say this in the interview:
- "Version an API whenever a response shape changes in a way that could break existing clients—keep `v1` intact while rolling out `v2`."
- "Path versioning (`/v1/cards/{id}`) is the most transparent option for debugging, logs, and caching; unmapped versions naturally return `404`."
- "Works identically in Spring Boot 3 (`spring-boot-starter-web`) and Boot 4.2.0 (`spring-boot-starter-webmvc`)."
