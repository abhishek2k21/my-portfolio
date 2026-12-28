---
title: "XML API"
slug: xml-api
section: spring
description: "XML is text made of tags. DocumentBuilder reads a tag, a split does not, and a missing fee prints missing."
tags: ["xml", "parser", "documentbuilder"]
code: java
template: concept
---

## Why it matters

Picture a box with a label on it, and the same label again to close the box. An XML tag is that label: `<fee>40</fee>` means 40 inside the fee box.

Sometimes a card payload arrives as XML tags whose order can change later. Splitting the raw string on `>` only reads the right fee until a new tag is inserted in the middle—after that, the same array index silently reads the wrong field without throwing any exception. Interviewers want to hear both why you need a real XML parser and why `DOCTYPE` declarations must be disabled. Where you'll see this in a real job: `<card><name>Meera</name><fee>40</fee></card>` extracts `Meera` and `40`, while a missing `<fee>` tag prints `missing`.

## Definition

XML is a text format built from tags, where each element has a start tag, inner text, and an end tag. An XML parser turns that text into a tree so you can look up fields by tag name rather than by string-split position.

`DocumentBuilder` is the standard JDK parser used in this chapter to read a card and extract the text of `name` or `fee`.

Tiny example: the `<name>` tag yields `Meera`, and the `<fee>` tag yields `40`.

## How it works

### Tags are a tree

`<card>` opens the root element and `</card>` closes it, with `name` and `fee` nested inside. `DocumentBuilderFactory` creates a `DocumentBuilder`, which parses the XML text into a `Document` tree. Calling `getElementsByTagName("fee")` finds the fee element regardless of whether it appears first or third, and `getTextContent()` returns its inner text (`Meera` for `name`, `40` for `fee`).

String-splitting on `>` breaks because it never looks up tag names—pieces like `Meera</name` stay attached, and inserting `<id>7</id>` in the middle shifts the index so your code reads `7` instead of `40`. A parser always finds `40` from the `fee` tag, handles attributes like `<fee currency="INR">40</fee>` cleanly (returning `40` because attributes are separate from the text node), and decodes entities like `&amp;` into `&` instead of leaving `amp` behind.

### The doctype stays off

A `DOCTYPE` declaration at the top of an XML document can define external rules that point to a file outside the document; if the parser reads that file, its contents can leak into an element. That is why we call `setFeature("http://apache.org/xml/features/disallow-doctype-decl", true)` on the factory *before* calling `newDocumentBuilder()`—setting it afterward has no effect on an already-created builder.

Because the card XML in this chapter has no doctype, parsing reaches `name` and `fee` normally, whereas any payload starting with `<!DOCTYPE` is rejected immediately. In Spring MVC, XML request bodies can be mapped automatically via `Jaxb2RootElementHttpMessageConverter`; there is no HTTP server or Spring import here, so we run the JDK's `DocumentBuilder` directly.

### A missing tag does not throw

When the `<fee>` element is completely absent, `getElementsByTagName("fee")` returns an empty list whose `getLength()` is `0` and `item(0)` is `null`. Calling `getTextContent()` on `null` would throw a `NullPointerException`, so `MissingFee` checks the length first and prints `missing` when it is `0` (ignoring `Meera` since the check is for the fee).

An empty `<fee></fee>` is a different case: the element exists with length `1` and an empty string as its text, so never confuse a missing tag with an empty tag. Also avoid calling `getTextContent()` on the parent `<card>` element, which concatenates all inner text into `"Meera40"`—query the specific `<fee>` element instead.

JSON uses braces (`{"name":"Meera","fee":40}`) whereas XML uses start and end tags for the same two fields. Both parsers build a tree, though XML tags take more bytes; pick the parser that matches the payload format your endpoint receives.

### XML in a Spring API: dependency and produces/consumes

The honest picture: for a new API, JSON (ch12) is the default. XML still shows up when an old system (a bank, a government service, a SOAP service) speaks only XML, or when a config/feed file is XML. In a new project, choose XML only when the other side demands it.

To turn a record into an XML body in Spring MVC you need Jackson's XML module. This course is Boot 4.2.0 (interview baseline Boot 3.x); the parent manages the version:

```xml
<dependency>
    <groupId>tools.jackson.dataformat</groupId>
    <artifactId>jackson-dataformat-xml</artifactId>
</dependency>
```

On Boot 3.x the groupId was `com.fasterxml.jackson.dataformat`, with the same artifact `jackson-dataformat-xml`. Then declare on the mapping that the method takes and gives XML:

```java
@GetMapping(value = "/card", produces = MediaType.APPLICATION_XML_VALUE)
Card card() {
    return new Card("Meera", 40);
}

@PostMapping(value = "/card", consumes = MediaType.APPLICATION_XML_VALUE,
             produces = MediaType.APPLICATION_XML_VALUE)
Card save(@RequestBody Card card) {
    return card;
}
```

`produces` is the response format and `consumes` is the request format. With the dependency, a caller sending `Accept: application/xml` gets status 200 and an XML body. Without the dependency no converter can write XML, so a method with `produces = application/xml` does not fall back to JSON: the answer is **406 Not Acceptable**. Likewise, send an XML body to `consumes = application/xml` with no dependency and no converter can read it, so the status is **415 Unsupported Media Type**. The point is simple: writing XML in `produces`/`consumes` is not enough, you also need the `jackson-dataformat-xml` dependency. This chapter's runnable samples use the JDK parser because they teach reading tags with no server; in a real API the converter above does the work.

| | XML | JSON |
| --- | --- | --- |
| What it is | Text of tags, a start and an end | Text of braces, a name and a value |
| Syntax | `<fee>40</fee>` | `"fee": 40` |
| When to use | The caller sent tags | The course body that already uses braces |
| Performance or memory | The parser builds a tree, and tags are longer | The parser builds a tree, with no tags |
| Common pitfall | Splitting on `>` and reading an index | Expecting tags when braces arrived |

Which one should you pick? When tags arrive, pick `DocumentBuilder` because the field is found by name, and when braces arrive, pick JSON because the course body already uses that shape.

## Example

A full card, with name and fee. Guess both lines.

```java ParseCard.java run
import java.io.ByteArrayInputStream;
import java.nio.charset.StandardCharsets;
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Element;

public class ParseCard {
    public static void main(String[] args) throws Exception {
        // a parser reads the tags; doctype declarations are refused
        String xml = "<card><name>Meera</name><fee>40</fee></card>";
        Element card = parse(xml);
        System.out.println(card.getElementsByTagName("name").item(0).getTextContent());
        System.out.println(card.getElementsByTagName("fee").item(0).getTextContent());
    }

    static Element parse(String xml) throws Exception {
        DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
        factory.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);
        var builder = factory.newDocumentBuilder();
        var doc = builder.parse(new ByteArrayInputStream(xml.getBytes(StandardCharsets.UTF_8)));
        return doc.getDocumentElement();
    }
}
```

**Expected output**

```output
Meera
40
```

The first line is the text of the name element. The second line is the text of the fee element. The parser did not count tag order. It looked up the name `name` and the name `fee`. The feature is set on the factory, before the builder. The card has no doctype, so the parse stops at this text. No server listens for these bytes on HTTP.

Now the fee tag is absent. Guess the one line. There should be no exception.

```java MissingFee.java run
import java.io.ByteArrayInputStream;
import java.nio.charset.StandardCharsets;
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.Element;
import org.w3c.dom.NodeList;

public class MissingFee {
    public static void main(String[] args) throws Exception {
        // no fee element prints missing and does not throw
        String xml = "<card><name>Meera</name></card>";
        Element card = parse(xml);
        NodeList fees = card.getElementsByTagName("fee");
        if (fees.getLength() == 0) {
            System.out.println("missing");
            return;
        }
        System.out.println(fees.item(0).getTextContent());
    }

    static Element parse(String xml) throws Exception {
        DocumentBuilderFactory factory = DocumentBuilderFactory.newInstance();
        factory.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);
        var builder = factory.newDocumentBuilder();
        var doc = builder.parse(new ByteArrayInputStream(xml.getBytes(StandardCharsets.UTF_8)));
        return doc.getDocumentElement();
    }
}
```

**Expected output**

```output
missing
```

The list length is 0, so `missing` is printed and the method returns. `item(0)` is not called, so there is no crash on null. The name `Meera` is in the tree and does not appear on this line. An empty fee tag would have length 1 and empty text. Here the tag itself is absent.

Try it yourself. If the XML is `<card><name>Meera</name><fee></fee></card>`, does the `MissingFee` check print `missing`, or empty text?

:::answer
Not `missing`. `<fee></fee>` is an element, so the length is 1 and `getTextContent` returns an empty string. The print is a blank line. `missing` is for `getLength` 0, which means there is no fee tag at all. Missing and empty are different.
:::

## Common mistakes

- Splitting the card on `>` and treating a fixed index as the fee. A new tag moves the index.
- Calling `setFeature` after `newDocumentBuilder`. That builder never sees the feature.
- Calling `item(0).getTextContent` with no length check. A missing tag crashes on null.
- Calling `getTextContent` on the card element to read the fee. Every inner text joins into one string.
- Choosing XML in a new API for no reason. JSON is the default; XML is for when the other system (bank/SOAP/legacy service) demands it.
- Writing `produces = application/xml`, forgetting the dependency, and expecting a JSON fallback. Without `jackson-dataformat-xml` the answer is 406 Not Acceptable, not JSON.

## Summary

- **Tags.** XML is a start tag, text, and an end tag, and the parser builds a tree from that.
- **Read by name.** `getElementsByTagName` finds a field by name, not by the index of a piece.
- **Doctype off.** The disallow-doctype feature is set on the factory before the builder exists.
- **Missing fee.** Length 0 prints `missing`, and the method is not called on null.
- **JSON/XML in an API.** The course already uses a brace body, and when tags arrive, run the parser; the `jackson-dataformat-xml` dependency plus `produces`/`consumes` turns a record into XML (200), and without the dependency `produces = application/xml` gives 406 Not Acceptable, not a JSON fallback; JSON is the default for a new API, and XML is for old systems.

The next chapter is Validation.

## Practice

1. New input: the `ParseCard` parser reads the `fee` tag from XML `<card><name>Rahul</name><fee>60</fee></card>`. What prints?

:::answer
60. The parser finds the element by the tag name `fee` and returns its text `60`, whatever the order.
:::

2. New input: an old bank service accepts only XML. You wrote `produces = MediaType.APPLICATION_XML_VALUE` on the method, but the `jackson-dataformat-xml` dependency is not in the pom. The caller sends `Accept: application/xml`. What status comes back, and what is the fix?

:::answer
406 Not Acceptable, with no JSON fallback, because without the dependency no converter can write XML. The fix is to add the `jackson-dataformat-xml` dependency (groupId `tools.jackson.dataformat` on Boot 4, `com.fasterxml.jackson.dataformat` on Boot 3.x); then the same call returns 200 and an XML body.
:::
## Interview Q&A

:::qa
Why not read an XML body by splitting the string?
---
Splitting never asks for the tag name, so a new tag makes the same index read a different value. A parser finds the element by name, so `fee` stays correct when the order changes.
:::

:::qa
Why is disallow-doctype-decl true?
---
A DOCTYPE can point at an outside file and the parser may read it and leak the text (XXE). Turning the feature on rejects a document with a doctype before parsing.
:::

:::qa
How do you serve XML from a Spring API?
---
Add the `jackson-dataformat-xml` dependency and write `application/xml` in `produces`/`consumes` on the mapping. The record then converts to an XML body, just like JSON. Forget the dependency and a `produces = application/xml` method does not give JSON: the answer is 406 Not Acceptable.
:::

:::qa
When is XML used, and when JSON?
---
JSON is the default for a new API because it is smaller and simpler. XML appears with old systems, bank/SOAP services, or XML config/feeds, where the other side decides the format.
:::
