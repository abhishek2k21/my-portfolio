---
title: "API versioning"
slug: api-versioning
section: spring
description: "A version keeps the old shape for an old client and adds a new field for a new client. v9 is 404."
tags: ["versioning", "v1", "v2"]
code: java
template: concept
---

## Why it matters

The old phone app was built when the card showed only the fee. The new app also reads tax. Add tax to the only body and the old app can break, or it can show the wrong total. A version keeps the old shape alive while any client still calls it. An interviewer wants both parts: the three places a version can live, and when v1 may be removed. Where you'll see this in a real job: v1 returns `fee:40`, v2 returns `fee:40 tax:4`, and v9 returns 404.

## Definition

A version is a name that locks the shape of a response. An old client keeps reading the old shape. A new client reads the new field. The English name for this is an API version.

v1 is the shape that has only the fee. v2 is the shape that has both the fee and the tax. Both clients can run at the same time, because their paths differ.

Tiny example: v1 prints `fee:40`. v2 prints `fee:40 tax:4`.

## How it works

### The old shape, and the new field

The v1 line is `fee:40`. That line does not contain the word tax. The old client reads that line and shows fee 40. The v2 line is `fee:40 tax:4`. The new client can read tax 4 and build a total. Both lines are the same card. The difference is that the new field does not enter the old line.

Putting tax into v1 is wrong because you do not know whether the old app ignores an unknown field or rejects it. If it ignores the field, it can show a total with no tax. If it rejects the field, the screen fails. A version removes the guess. The old client calls v1. The new client calls v2. Each receives the text it was built for.

### Three places to write the version

The first place is a path prefix. `/v1/cards` and `/v2/cards` are different paths. `@RequestMapping("/v1/cards")` on a class is the old method. `@RequestMapping("/v2/cards")` is the new method. RequestMappingHandlerMapping chooses the method from the path. A log shows `/v1` or `/v2`. A gateway can route on that same path. The pitfall is a link inside v2 that still points at `/v1`, or a client that calls `/cards` with no prefix and receives 404. The prefix has to be on every URL.

The second place is an Accept header. The path stays one, `/cards`. The client sends `Accept: application/vnd.cards.v1+json` or `application/vnd.cards.v2+json`. The method is written `@GetMapping(path = "/cards", produces = "application/vnd.cards.v2+json")`. ContentNegotiationManager chooses the method whose produces value matches the header. The pitfall is a client that sends `Accept: */*`, or forgets the header. Choose the default on purpose. Otherwise the answer can be 406. These programs do not print 406. They branch on the version string, the way a path does.

The third place is a query parameter. `/cards?version=1` keeps one path and puts the version after the question mark. `@RequestParam("version")` reads that key. The pitfall is a client that drops the parameter. A silent default hides which shape went out. A cache that keys only the path can store one body for every version. A query is easy to try and easy to forget.

### v9, and removing v1

v9 was never published. It has no method. The answer is 404. Do not turn v9 into v2. A new field in the wrong client's hands is a broken client. 404 says plainly that this version does not exist. Program 2 sends only `v9` and prints `404`. No server starts.

Shipping v2 does not delete v1. You count calls to `/v1/cards`. A log, a counter, or a changelog needs one written record. When no client calls v1, you write the date, the count you saw, which is zero, and who checked. After that written line, the v1 method comes off. Until that line exists, v1 stays and returns `fee:40`, with no tax. After removal, v1 is also 404, like v9. A spoken decision does not reach the next person. The written note is the guard.

| | path prefix /v1 | Accept header | query parameter |
| --- | --- | --- | --- |
| What it is | The version is part of the URL | The version is in a header, one path | The version is after `?` |
| Syntax | `@RequestMapping("/v1/cards")` | `produces` and `Accept` | `@RequestParam("version")` |
| When to use | The version shows in logs and a gateway | One URL, many shapes | A quick trial |
| Performance or memory | Each version has its own URL | A missed header can be 406 | A cache can keep one body for the path |
| Common pitfall | A link forgets the prefix | `Accept: */*` picks the wrong shape | The parameter falls off |

Which one should you pick? Pick the path prefix because the version is visible in the URL, v9 matches no method, and the program can print 404 for a version string it does not know.

## Example

First v1, then v2. Guess both lines. The first line must not contain tax.

```java CardVersions.java run
public class CardVersions {
    public static void main(String[] args) {
        // v1 keeps fee only; v2 adds the extra field for a new client
        System.out.println(body("v1"));
        System.out.println(body("v2"));
    }

    static String body(String version) {
        if ("v1".equals(version)) {
            return "fee:40";
        }
        if ("v2".equals(version)) {
            return "fee:40 tax:4";
        }
        return "404";
    }
}
```

**Expected output**

```output
fee:40
fee:40 tax:4
```

The first line is v1. `fee:40` does not contain the word tax. The old client reads that. The second line is v2. `tax:4` is the new field. The `v1` branch returns early, so the new field is not joined into it. No server sends these strings over HTTP.

Now version v9. Guess the one line.

```java UnknownVersion.java run
public class UnknownVersion {
    public static void main(String[] args) {
        // v9 was never published, so the answer is 404
        System.out.println(answer("v9"));
    }

    static String answer(String version) {
        if ("v1".equals(version) || "v2".equals(version)) {
            return "200";
        }
        return "404";
    }
}
```

**Expected output**

```output
404
```

`v9` is neither v1 nor v2, so the result is `404`. The method does not guess the v2 shape. Giving an unknown version the tax line hands a new field to the wrong client. 404 says the version does not exist.

Try it yourself. v2 has shipped, and the log still shows `/v1/cards`. Can you remove v1?

:::answer
No. You remove v1 only when no client calls it. The log still shows `/v1/cards`, so the old shape stays `fee:40`, with no tax. Do not remove the method until the date, the zero count, and the checker's name are written down. v9 is different, because it was never published.
:::

## Common mistakes

- Adding v2's tax into the v1 line. The old client does not expect that word.
- Treating v9 as v2. An unknown version is 404, not the new field.
- Removing v1 the day v2 ships, while the log still shows old calls.
- Keeping the removal decision only in speech. Without a date and a zero count, the next person deletes the wrong method.
- Leaving a silent default on a query or on `Accept: */*`. Which shape went out stays hidden.

## Summary

- **Two shapes.** v1 is only `fee:40`. v2 is `fee:40 tax:4`. The old line has no tax.
- **Path.** `/v1` and `/v2` are different mappings, and the version shows in the log.
- **Header and query.** Accept keeps one URL. A forgotten `version` query leaves a silent default.
- **v9.** A version that was never published is 404, not the v2 shape.
- **Retire.** Remove v1 only when no client calls it, and write the date and the zero count.

The next chapter is Spring Data JPA.

## Practice

1. What is the first line of `CardVersions`, and why does it contain no tax?

:::answer
The first line is `fee:40`. The `v1` branch returns that and does not add the new field. Tax is only on the second line, which is `v2`. An old client can read the first line. Both lines are in one program, and the shapes differ.
:::

2. What does `UnknownVersion` print for `v9`, and why is it not v2?

:::answer
The print is `404`. `v9` is neither v1 nor v2, so no published shape matches. Handing out the v2 tax line would give a new field to an unknown client. 404 says plainly that this version does not exist. No server starts.
:::

## Interview Q&A

:::qa
Why keep a version when a new field is needed?
---
The old client was built for fee:40. The new client also reads tax. Adding tax to the only body can break the old app, or it can show the wrong total. v1 keeps the old line, with no tax. v2 keeps the new line. Each client calls its own shape.
:::

:::qa
What is the difference between a path prefix, an Accept header, and a query?
---
A path prefix puts the version in /v1/cards, so logs and a gateway can see it. An Accept header keeps one path and chooses the method with produces. A missed header can be 406. A query puts version after the question mark, and the client can drop it. The program in this chapter branches the way a path does.
:::

:::qa
Why is v9 a 404, and not v2?
---
v9 was never published, so it has no method. Treating it as v2 would hand the tax field to an unknown client. 404 says the version does not exist. UnknownVersion prints that word. No server listens for that call on a socket.
:::

:::qa
When do you remove v1?
---
Not on the day v2 ships. You count calls to /v1/cards. When no client calls it, you write the date, the zero count, and the name of the person who checked. The method comes off after that note. Before the note, v1 still returns fee:40, with no tax. A spoken decision does not reach the next person.
:::
