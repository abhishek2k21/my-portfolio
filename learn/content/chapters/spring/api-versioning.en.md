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

Think of two editions of the same textbook. Students with the old edition keep reading the old pages; new students buy the new edition. You do not tear pages out of the old book.

An older mobile app was built when a card only returned its `fee`, whereas the newer app also reads `tax`. If you add `tax` directly to the same response body, the older app may crash or treat `fee` as the entire total. Versioning keeps the old response shape working for existing clients while newer clients adopt the updated shape. Interviewers commonly ask about URI (path), header, and media-type versioning. Where you'll see this in a real job: `/v1/cards/{id}` returns only `fee`, `/v2/cards/{id}` returns both `fee` and `tax`, and `/v9/cards/{id}` has no mapped method at all.

## Definition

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

Deprecation must be honest and announced, not silent. Mark v1 as deprecated in the OpenAPI document (chapter 17), add `Deprecation` and `Sunset` response headers that name the removal date, and watch the logs to see who still calls v1. Until the sunset date, v1 keeps returning the exact old shape. After removal, calls to `/v1/cards/{id}` get 404 because nothing is mapped, or a deliberate 410 Gone if you keep a tombstone method that says the version is retired. What you must never do is keep the v1 URL and quietly change its shape.

### URI, header, and media type

Path versioning puts the version right in the URL, such as `/v1/cards/{id}`, which makes it immediately visible in logs, bookmarks, and `@GetMapping` annotations. Any developer can read it at a glance, and an unmapped version like `v9` naturally returns `404` with no hidden default.

Header versioning keeps the URL unchanged at `/cards/{id}` while the client sends a header like `Api-Version: 1` on every request. If a caller forgets the header, the server has to fall back to a hidden default version, and caches can accidentally serve an old response to a new client if they omit the header from their cache key. It works well when URLs cannot change, though it is rarely the first choice for a beginner-friendly API.

Media-type versioning keeps the URL at `/cards/{id}` and puts the version in the `Accept` header: `Accept: application/vnd.library.v2+json`. In Spring this is the `produces` attribute on `@GetMapping`. It is the most REST-pure option, but it is hard to test by typing a URL in a browser, and an `Accept` value that matches no method gives 406 Not Acceptable, not a silent default. Query versioning (`?version=1`) also exists; query values are easily dropped from shared links, so it is rarely the first choice.

Pick one strategy per API. The code below shows header and media-type classes as alternatives; if you stack path, header, and media-type mappings on the same path, one request can match two methods and Spring fails with an ambiguous mapping.

| | URI (path) | Header | Media type |
| --- | --- | --- | --- |
| What it is | The version in the URL path | The version in a custom header | The version in the `Accept` media type |
| Syntax | `/v1/cards/{id}` | `Api-Version: 1` | `Accept: application/vnd.library.v1+json` |
| When to use | A fresher API, visible in the URL | When the path must stay the same | When one URL must serve many shapes |
| Speed or memory | A direct mapping | The header is read on every call | Content negotiation picks the method |
| Common pitfall | Deleting the old path too early | A forgotten header and a hidden default | No match gives 406; hard to test in a browser |

Choose path versioning for a fresher API, because the version is obvious in the URL and `@GetMapping` maps directly to it.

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

// Alternatives below: pick ONE strategy per API. Do not stack all three
// on the same path, or one request can match two methods at once.
@RestController
class CardHeaderVersions {
    @GetMapping(value = "/cards/{id}", headers = "Api-Version=1")
    FeeOnly v1(@PathVariable String id) {
        return new FeeOnly(40);
    }

    @GetMapping(value = "/cards/{id}", headers = "Api-Version=2")
    FeeTax v2(@PathVariable String id) {
        return new FeeTax(40, 4);
    }
}

@RestController
class CardMediaVersions {
    @GetMapping(value = "/cards/{id}", produces = "application/vnd.library.v1+json")
    FeeOnly v1(@PathVariable String id) {
        return new FeeOnly(40);
    }

    @GetMapping(value = "/cards/{id}", produces = "application/vnd.library.v2+json")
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
- Removing v1 while some client still calls it, or deprecating silently with no document note and no `Sunset` date.
- Switching a path version to a header version just so the URL looks the same, when a fresher can read the path directly.
- Stacking path, header, and media-type versioning on one path. Pick one strategy, or mappings turn ambiguous.

## Summary

- **v1 and v2.** `/v1/cards/{id}` returns `FeeOnly`, and the JSON holds only fee `40`; `/v2/cards/{id}` returns `FeeTax`, with fee `40` and tax `4`.
- **404.** No method is mapped on `/v9/cards/{id}`, so the sample status is `404`.
- **Path and old client.** A fresher API keeps the version in the URL, so the mapping is visible, and v1 stays until no client calls that shape.
- **Strategies.** URI, header, and media type (`Accept` + `produces`) all work; pick one per API. No media-type match is 406.
- **Deprecation.** Announce it in the document with a `Sunset` date, keep the old shape until then, then remove it (404, or a deliberate 410).

The next chapter is Spring Data JPA, where a repository method finds a row from its name.

## Practice

1. A card has fee 55 and tax 6. What are the bodies of `/v1/cards/c3` and `/v2/cards/c3`, and what does `/v3/cards/c3` return?

:::answer
v1 returns `{"fee":55}` only, because `FeeOnly` has no tax field. v2 returns `{"fee":55,"tax":6}`. `/v3/cards/c3` has no mapped method, so it returns 404; nobody wrote a v3 method that returns that number.
:::

2. Your API uses media-type versioning. A client sends `GET /cards/c3` with `Accept: application/vnd.library.v9+json`. What status comes back, and why is it not the v1 shape?

:::answer
406 Not Acceptable. No method produces the v9 media type, so content negotiation fails honestly. Falling back to the v1 shape silently would hand the client a contract it never asked for; that hidden default is the bug this chapter warns about.
:::

## Interview Q&A

:::qa
Why are v1 and v2 separate?
---
v1 locks only the fee, so the old client keeps reading that shape. v2 locks fee and tax for the new client, and adding tax to v1 could break or mislead the old app.
:::

:::qa
URI, header, or media-type versioning: which do you pick?
---
URI versioning first: `/v1/cards/{id}` is visible in the URL, the logs, and `@GetMapping`. Header (`Api-Version: 1`) and media type (`Accept: application/vnd.library.v1+json` with `produces`) keep one URL, but a forgotten header needs a default and an unmatched media type returns 406.
:::

:::qa
Why is an unknown version a 404?
---
No method is mapped on `/v9/cards/{id}`, so Spring finds no handler and answers 404. That is the honest signal; a fake v9 method returning 404 would pretend the version exists.
:::

:::qa
How do you deprecate v1 honestly?
---
Mark it deprecated in the OpenAPI document, send `Deprecation` and `Sunset` headers with the removal date, and watch the logs for remaining callers. Keep the old shape working until the sunset date, then remove it so calls get 404, or a deliberate 410 Gone.
:::

:::qa
Can you use two versioning strategies together?
---
No, pick one per API. Stacking path, header, and media-type mappings on the same path lets one request match two methods, and Spring fails with an ambiguous mapping.
:::
