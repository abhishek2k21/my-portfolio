---
title: "API versioning"
slug: api-versioning
section: spring
description: "v1 returns only the fee. v2 returns the fee and the tax. Both look the card up by {id}; an unknown id and an unmapped version both have sample status 404."
tags: ["versioning", "v1", "v2"]
code: none
template: concept
---

## Why it matters

Think of two editions of the same textbook. Students with the old edition keep reading the old pages; new students buy the new edition. You do not tear pages out of the old book.

An older mobile app was built when a card only returned its `fee`, whereas the newer app also reads `tax`. If you add `tax` directly to the same response body, the older app may crash or treat `fee` as the entire total. Versioning keeps the old response shape working for existing clients while newer clients adopt the updated shape. Interviewers commonly ask about URI (path), header, and media-type versioning. Where you'll see this in a real job: `/v1/cards/{id}` returns only `fee`, `/v2/cards/{id}` returns both `fee` and `tax`, an unknown id returns 404, and `/v9/cards/{id}` has no mapped method at all.

## Definition

An API version is a label that locks the shape of a request and response so older clients keep reading the old structure while newer clients read new fields. Here, `v1` is the shape containing only `fee`, and `v2` is the shape containing both `fee` and `tax`. Both mappings can live side by side because their URL paths are different.

A small example: for card `c1`, `v1` returns `{"fee":40}`, while `v2` returns `{"fee":40,"tax":4}`.

## How it works

### The old shape and the new field

The `v1` response body contains only `fee`, with no `tax` field anywhere in the JSON, so the old client reads that number and displays `40`. The `v2` response body includes both `fee` and `tax`, allowing the new client to read tax `4` and compute a total. Both endpoints describe the same card—the new field simply wasn't pushed into the old contract.

Adding `tax` into `v1` is risky because you never know whether an old app ignores unknown fields or rejects them. If it ignores `tax`, it may display a total without tax; if it rejects unknown fields, the screen breaks. Versioning removes that guesswork: the old client calls `/v1/cards/{id}` and the new client calls `/v2/cards/{id}`, so each receives the exact JSON it was built for.

`@GetMapping("/v1/cards/{id}")` returns a `FeeOnly` record holding only `fee`, while `@GetMapping("/v2/cards/{id}")` returns a `FeeTax` record holding `fee` and `tax`. The `{id}` in the path is not decoration: both methods look the card up in a small map through `Cards.lookup(id)` (`c1` has fee 40 and tax 4; `c2` has fee 70 and tax 7), so `/v1/cards/c2` returns `{"fee":70}`, not the same 40 for every id. The id is omitted from the body, so `v1` truly contains only the fee. Jackson turns the record components into JSON keys, so an extra field never appears unless the record defines it.

An unknown id, such as `/v1/cards/c9`, finds nothing in the map, so `lookup` answers 404 through a `ResponseStatusException`. That 404 is different from the unmapped-version 404 below: here the method is mapped, the card simply does not exist.

### A version that is not mapped has status 404

Because there is no `@GetMapping` for `/v9/cards/c1`, Spring finds no handler method for that path and returns status `404`. This `404` is not a custom return value from a `v9` method—the missing mapping itself is the response, telling the client that this version does not exist on the API.

You can remove `v1` once no clients call it anymore, but until then both methods remain active. Whenever you need to add a breaking or structural change, add a new mapping instead of altering the old one. Keeping `v1` untouched ensures `FeeOnly` never accidentally picks up `v2`'s `tax` field.

Deprecation must be honest and announced, not silent. Mark v1 as deprecated in the OpenAPI document (chapter 17), add `Deprecation` and `Sunset` response headers that name the removal date, and watch the logs to see who still calls v1. Until the sunset date, v1 keeps returning the exact old shape. After removal, calls to `/v1/cards/{id}` get 404 because nothing is mapped, or a deliberate 410 Gone if you keep a tombstone method that says the version is retired. What you must never do is keep the v1 URL and quietly change its shape.

### URI, header, and media type

Path versioning puts the version right in the URL, such as `/v1/cards/{id}`, which makes it immediately visible in logs, bookmarks, and `@GetMapping` annotations. Any developer can read it at a glance, and an unmapped version like `v9` naturally returns `404` with no hidden default.

Header versioning keeps the URL unchanged at `/cards/{id}` while the client sends a header like `Api-Version: 1` on every request. If a caller forgets the header, the server has to fall back to a hidden default version, and caches can accidentally serve an old response to a new client if they omit the header from their cache key. It works well when URLs cannot change, though it is rarely the first choice for a beginner-friendly API.

Media-type versioning keeps the URL at `/cards/{id}` and puts the version in the `Accept` header: `Accept: application/vnd.library.v2+json`. In Spring this is the `produces` attribute on `@GetMapping`. It is the most REST-pure option, but it is hard to test by typing a URL in a browser, and an `Accept` value that matches no method gives 406 Not Acceptable, not a silent default. Query versioning (`?version=1`) also exists; query values are easily dropped from shared links, so it is rarely the first choice.

Pick one strategy per API. The code below shows header and media-type classes as alternatives. Stacking path, header, and media-type mappings on the same path does **not** fail startup: their conditions differ, so they are not identical mappings. When one request matches several methods, Spring picks the most specific match — a mapping narrowed by a header or `produces` condition beats a plain path mapping. That winner is decided by specificity rules the client cannot see, so which shape a client gets is hard to predict. The truly ambiguous case is two methods with identical mappings (same path, method, and conditions): that one does fail at startup.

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
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

record FeeOnly(int fee) {}

record FeeTax(int fee, int tax) {}

// One small store, so every version reads the same card by its id.
final class Cards {
    private static final Map<String, FeeTax> BY_ID = Map.of(
            "c1", new FeeTax(40, 4),
            "c2", new FeeTax(70, 7));

    static FeeTax lookup(String id) {
        FeeTax card = BY_ID.get(id);
        if (card == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "card not found");
        }
        return card;
    }
}

@RestController
class CardVersions {
    @GetMapping("/v1/cards/{id}")
    FeeOnly v1(@PathVariable String id) {
        return new FeeOnly(Cards.lookup(id).fee());
    }

    @GetMapping("/v2/cards/{id}")
    FeeTax v2(@PathVariable String id) {
        return Cards.lookup(id);
    }
}

// Alternatives below: pick ONE strategy per API. Stacking all three on
// the same path still starts; the most specific match silently wins.
@RestController
class CardHeaderVersions {
    @GetMapping(value = "/cards/{id}", headers = "Api-Version=1")
    FeeOnly v1(@PathVariable String id) {
        return new FeeOnly(Cards.lookup(id).fee());
    }

    @GetMapping(value = "/cards/{id}", headers = "Api-Version=2")
    FeeTax v2(@PathVariable String id) {
        return Cards.lookup(id);
    }
}

@RestController
class CardMediaVersions {
    @GetMapping(value = "/cards/{id}", produces = "application/vnd.library.v1+json")
    FeeOnly v1(@PathVariable String id) {
        return new FeeOnly(Cards.lookup(id).fee());
    }

    @GetMapping(value = "/cards/{id}", produces = "application/vnd.library.v2+json")
    FeeTax v2(@PathVariable String id) {
        return Cards.lookup(id);
    }
}
```

The sample below shows the bodies of `/v1/cards/c1`, then `/v2/cards/c1`, then `/v1/cards/c2`, and finally the status of `/v1/cards/c9`.

```output
{"fee":40}
{"fee":40,"tax":4}
{"fee":70}
404
```

The first line is v1. `FeeOnly` holds only `fee`, so tax does not appear in the JSON. The second line is v2. `FeeTax` holds fee `40` and tax `4`. The third line shows that `{id}` is really used: `c2` has fee `70`, not `c1`'s `40`. The fourth line is the unknown id `c9`: the method is mapped, but the map holds no such card, so `lookup` answers 404. The id is not in the body. The old client can read the first line. The new client can take the tax from the second line.

Now the path is `/v9/cards/c1`. Guess whether a method is mapped on this path or the status is `404`, before you read the next result.

```output
404
```

No `@GetMapping` was written for `v9`. No method takes this request. Status `404` is the sample of that gap. It is not the result of some `return 404`. v1 and v2 are mapped, so their status in this sample is not `404`.

Try it yourself. New input: `GET /v2/cards/c2` and `GET /v2/cards/c9`. What does each return?

:::answer
`/v2/cards/c2` returns `{"fee":70,"tax":7}`, because `lookup` takes the `c2` card from the map. `/v2/cards/c9` returns 404, because `c9` is not in the map and `lookup` throws a `ResponseStatusException`. No id gets a hardcoded fee.
:::

## Common mistakes

- Adding tax to the v1 body. The old client can break or show the wrong total.
- Writing a method for `v9` that returns `404`. An unknown version is not mapped at all.
- Hiding a default for a missing header or query and handing the old shape to a new client.
- Removing v1 while some client still calls it, or deprecating silently with no document note and no `Sunset` date.
- Ignoring `{id}` and returning a hardcoded fee for every card. Look the card up by id; an unknown id gets 404, not a fake card.
- Stacking path, header, and media-type versioning on one path. It does not fail startup — the most specific match silently wins, so clients cannot predict which shape they get. Pick one strategy. Only identical mappings (same path, method, and conditions) fail at startup as ambiguous.

## Summary

- **v1 and v2.** Both look the card up by `{id}` in the map (`c1`: fee 40, tax 4; `c2`: fee 70, tax 7). `/v1/cards/c1` returns `FeeOnly`, and the JSON holds only fee `40`; `/v2/cards/c1` returns `FeeTax`, with fee `40` and tax `4`.
- **Two kinds of 404.** An unknown id (`/v1/cards/c9`) reaches a mapped method but finds no card, so `lookup` answers 404. No method is mapped on `/v9/cards/{id}` at all, so the sample status there is also `404`.
- **Path and old client.** A fresher API keeps the version in the URL, so the mapping is visible, and v1 stays until no client calls that shape.
- **Strategies.** URI, header, and media type (`Accept` + `produces`) all work; pick one per API. Stacking them does not fail startup — the most specific match wins — but that winner is hard for clients to predict. No media-type match is 406.
- **Deprecation.** Announce it in the document with a `Sunset` date, keep the old shape until then, then remove it (404, or a deliberate 410).

The next chapter is Spring Data JPA, where a repository method finds a row from its name.

## Practice

1. New input: `/v1/cards/c2`, `/v2/cards/c2`, `/v1/cards/c9`, and `/v3/cards/c2`. What does each return?

:::answer
`/v1/cards/c2` returns `{"fee":70}` only, because `FeeOnly` has no tax field and `c2`'s fee in the map is 70. `/v2/cards/c2` returns `{"fee":70,"tax":7}`. `/v1/cards/c9` returns 404 because `c9` is not in the map. `/v3/cards/c2` also returns 404, but for the other reason: no method is mapped on v3 at all.
:::

2. Your API uses media-type versioning. A client sends `GET /cards/c2` with `Accept: application/vnd.library.v9+json`. What status comes back, and why is it not the v1 shape?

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
Why are an unknown version and an unknown id both 404?
---
For different reasons. No method is mapped on `/v9/cards/{id}`, so Spring finds no handler and answers 404; a fake v9 method returning 404 would pretend the version exists. An unknown id, such as `/v1/cards/c9`, reaches a mapped method but the lookup finds no card, so the code answers 404 with a `ResponseStatusException`.
:::

:::qa
How do you deprecate v1 honestly?
---
Mark it deprecated in the OpenAPI document, send `Deprecation` and `Sunset` headers with the removal date, and watch the logs for remaining callers. Keep the old shape working until the sunset date, then remove it so calls get 404, or a deliberate 410 Gone.
:::

:::qa
Can you use two versioning strategies together?
---
Pick one per API. Stacking path, header, and media-type mappings on the same path does not fail startup, because their conditions differ; when a request matches several methods, Spring picks the most specific match, so the winning shape is hard for clients to predict. Only two identical mappings — same path, method, and conditions — fail at startup as ambiguous.
:::
