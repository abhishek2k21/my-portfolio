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

Sometimes a card payload arrives as XML tags whose order can change later. Splitting the raw string on `>` only reads the right fee until a new tag is inserted in the middle—after that, the same array index silently reads the wrong field without throwing any exception. Interviewers want to hear both why you need a real XML parser and why `DOCTYPE` declarations must be disabled. Where you'll see this in a real job: `<card><name>Meera</name><fee>40</fee></card>` extracts `Meera` and `40`, while a missing `<fee>` tag prints `missing`.

## Definition

Think of XML like labeled shipping boxes: each item sits inside a box with a start label (`<fee>`) and an end label (`</fee>`). Instead of counting "third box from the left," you ask for the box labeled `fee`.

XML is a text format built from tags, where each element has a start tag, inner text, and an end tag. An XML parser turns that text into a tree so you can look up fields by tag name rather than by string-split position.

`DocumentBuilder` is the standard JDK parser used in this chapter to read a card and extract the text of `name` or `fee`.

Tiny example: the `<name>` tag yields `Meera`, and the `<fee>` tag yields `40`.

## How it works

### Tags are a tree

`<card>` opens the root element and `</card>` closes it, with `name` and `fee` nested inside. `DocumentBuilderFactory` creates a `DocumentBuilder`, which parses the XML text into a `Document` tree. Calling `getElementsByTagName("fee")` finds the fee element regardless of whether it appears first or third, and `getTextContent()` returns its inner text (`Meera` for `name`, `40` for `fee`).

String-splitting on `>` breaks because it never looks up tag names—pieces like `Meera</name` stay attached, and inserting `<id>7</id>` in the middle shifts the index so your code reads `7` instead of `40`. A parser always finds `40` from the `fee` tag, handles attributes like `<fee currency="INR">40</fee>` cleanly (returning `40` because attributes are separate from the text node), and decodes entities like `&amp;` into `&` instead of leaving `amp` behind.

### The doctype stays off

A `DOCTYPE` declaration at the top of an XML document can define external rules that point to a file outside the document; if the parser reads that file, its contents can leak into an element. That is why we call `setFeature("http://apache.org/xml/features/disallow-doctype-decl", true)` on the factory *before* calling `newDocumentBuilder()`—setting it afterward has no effect on an already-created builder.

Because the card XML in this chapter has no doctype, parsing reaches `name` and `fee` normally, whereas any payload starting with `<!DOCTYPE` is rejected immediately. In Spring Boot 3 and Spring Boot 4.2.0, XML request and response bodies are handled automatically when you add `jackson-dataformat-xml` to `pom.xml` (Boot 4.2.0 manages Jackson 3's XML module while Boot 3 manages Jackson 2's, both via the same starter coordinate without a manual version):

```xml
<!-- Spring Boot 4.2.0 (also works in Boot 3; BOM manages the version) -->
<dependency>
    <groupId>com.fasterxml.jackson.dataformat</groupId>
    <artifactId>jackson-dataformat-xml</artifactId>
</dependency>
```

There is no HTTP server or Spring dependency in the runnable snippets below, so we run the JDK's `DocumentBuilder` directly.

### A missing tag does not throw

When the `<fee>` element is completely absent, `getElementsByTagName("fee")` returns an empty list whose `getLength()` is `0` and `item(0)` is `null`. Calling `getTextContent()` on `null` would throw a `NullPointerException`, so `MissingFee` checks the length first and prints `missing` when it is `0` (ignoring `Meera` since the check is for the fee).

An empty `<fee></fee>` is a different case: the element exists with length `1` and an empty string as its text, so never confuse a missing tag with an empty tag. Also avoid calling `getTextContent()` on the parent `<card>` element, which concatenates all inner text into `"Meera40"`—query the specific `<fee>` element instead.

JSON uses braces (`{"name":"Meera","fee":40}`) whereas XML uses start and end tags for the same two fields. Both parsers build a tree, though XML tags take more bytes; pick the parser that matches the payload format your endpoint receives.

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
- Treating a missing `<fee>` and an empty `<fee></fee>` as one result. The first is missing, and the second is empty text.

## Summary

- **Tags.** XML is a start tag, text, and an end tag, and the parser builds a tree from that.
- **Read by name.** `getElementsByTagName` finds a field by name, not by the index of a piece.
- **Doctype off.** The disallow-doctype feature is set on the factory before the builder exists.
- **Missing fee.** Length 0 prints `missing`, and the method is not called on null.
- **JSON is another shape.** The course already uses a brace body. When tags arrive, run the parser.

The next chapter is Validation.

## Practice

1. What is printed for the fee of `<card><name>Rohan</name></card>`, and why is there no exception?

:::answer
The print is `missing`. The fee element list is empty, so the length is 0, and the program writes `missing` and returns. `item(0)` is not called, so `getTextContent` is not thrown on null. The name `Rohan` stays in the tree and is not printed for this question.
:::

2. A split treated the third piece as the fee on `<card><name>Asha</name><fee>75</fee></card>`, then `<id>9</id>` was inserted in the middle. What does the parser read for fee?

:::answer
The split index now reads `9` (the id), because the order of pieces changed. `DocumentBuilder` still looks up the tag name `fee` and returns `75`. The field name is the stable question, and the index is not. A new tag does not change what the parser is asked.
:::

## Interview Q&A

:::qa
Why should an XML body not be read with a split?
---
A split does not ask for the tag name. It cuts the string into pieces, and the fee shows up only while the index stays put. An id tag in the middle makes that same index read another value. An attribute and an amp entity move the pieces as well. DocumentBuilder finds the element by name, so the fee stays the fee when the order changes.
:::

:::qa
Why is disallow-doctype-decl true?
---
A DOCTYPE can give the parser extra rules, and those rules can name a file outside the document. The parser can read that file and place the text inside an element. With the feature set, a document that has a doctype is rejected before name is read. setFeature is called on the factory, before newDocumentBuilder. The card in this chapter has no doctype, so Meera and 40 are printed.
:::

:::qa
Why does the program not throw when the fee element is absent?
---
getElementsByTagName returns an empty list and getLength is 0. item(0) on that list is null, and getTextContent on null crashes. MissingFee checks the length, prints missing, and returns. An empty fee tag is different: the element is there and the text is empty. For a missing tag, missing is the right answer.
:::

:::qa
Which reader matches the body, XML or JSON?
---
When the body has tags, use DocumentBuilder or Jackson XML (`jackson-dataformat-xml` in Spring Boot 3 and 4.2.0), because that reads the tree of start and end tags. When the body has braces, use JSON, because the course already returns name and fee in that shape. Both parsers build a tree. The choice is the shape of the text that arrived, not a speed label.
:::

### Say this in the interview:
- "Never parse XML with `String.split` because inserting a new tag shifts array indexes; an XML parser looks up fields by tag name."
- "Always set `disallow-doctype-decl` to `true` on `DocumentBuilderFactory` before calling `newDocumentBuilder()` to block XXE/DOCTYPE attacks."
- "In Spring Boot 3 and 4.2.0, adding `jackson-dataformat-xml` lets Spring MVC bind XML request and response bodies automatically."
