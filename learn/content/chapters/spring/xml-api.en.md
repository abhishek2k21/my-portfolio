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

A card body sometimes arrives as tags, and the tag order can change later. A split on `>` keeps the right fee only until a new tag appears in the middle. The same index then reads a different field, and no exception tells you. An interviewer wants both reasons: why a parser, and why a doctype stays off. Where you'll see this in a real job: `<card><name>Meera</name><fee>40</fee></card>` yields Meera and 40, and a missing fee tag yields missing.

## Definition

XML is a text body built from tags. Each element has a start tag, the text in the middle, and an end tag. The English name for this body is XML. A parser turns that text into a tree. You ask for a field by the tag name, not by the number of a piece.

`DocumentBuilder` is the parser this chapter runs. It reads the card and hands back the text of name or fee.

Tiny example: the name tag yields `Meera`, and the fee tag yields `40`.

## How it works

### Tags are a tree

`<card>` is the start and `</card>` is the end. Between them, name and fee are separate elements. `DocumentBuilderFactory` creates a builder. `DocumentBuilder` reads the text and builds a `Document`. The document's root element is card. `getElementsByTagName("fee")` finds the fee element whether it is first or third. `getTextContent` returns that element's text. On name it is `Meera`. On fee it is `40`.

A split fails because it never asks for a name. Cut the card string on `>` and the pieces stay stuck together, such as `Meera</name`. The fee text is separate only while you remember an index. Insert `<id>7</id>` in the middle and that same index now reads `7`. The parser still returns `40` from the tag named `fee`. In `<fee currency="INR">40</fee>` the text is still `40`, because the attribute belongs to the tag and the text is a separate node. A split shifts when that attribute appears. `&amp;` becomes one character `&` in the parser. A split leaves the letters `amp`. The question is the tag name, not the piece number.

### The doctype stays off

A DOCTYPE is a declaration at the start of a document. It can give the parser extra rules, and those rules can name a file outside the document. If the parser reads that file, the file's text can land inside an element. That is why `setFeature` turns `http://apache.org/xml/features/disallow-doctype-decl` to true on the factory. The feature has to be set before the builder exists. Call it after `newDocumentBuilder` and that builder already kept the old setting. Both programs set the feature first, then create the builder.

The card in this chapter has no doctype, so the parse reaches name and fee. A body that starts with `<!DOCTYPE` is rejected before name is read. That rejected document is not run here, because the print contract is the card text. The feature is still set in both programs, so the habit stays with the sample.

Inside Spring MVC an XML body can fill an argument through `Jaxb2RootElementHttpMessageConverter`. There is no server here and no Spring import. `DocumentBuilder` reads the text itself. The converter is named so the type is there for an interview. The code that runs is the JDK parser.

### A missing tag does not throw

`getElementsByTagName` returns an empty list when the fee element is not there at all. `getLength` is 0. `item(0)` is null. `getTextContent` on null throws `NullPointerException`. Program 2 checks the length first. When it is 0, the program prints `missing` and returns. The name `Meera` is in the document. It is not printed, because the question was the fee.

An empty `<fee></fee>` is a different case. The element is present, the length is 1, and the text is an empty string. Program 2 is not that case. That XML has no fee tag at all. Do not treat a missing tag and an empty tag as one result. `getTextContent` on the parent card is also wrong. It joins every text inside, so `Meera40` can become one string. The fee stays separate only when you ask the fee element.

JSON is text in braces. The course already returns a body shaped like `{"name":"Meera","fee":40}`. XML writes the same two fields in tags. JSON has no end tag. XML has an end for every start. Both parsers build a tree. Tags take more bytes. The choice is the shape. Run the reader that matches the body you received.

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

1. What is printed for the fee of `<card><name>Meera</name></card>`, and why is there no exception?

:::answer
The print is `missing`. The fee element list is empty, so the length is 0, and the program writes `missing` and returns. `item(0)` is not called, so `getTextContent` is not thrown on null. The name stays in the tree and is not the print for this question.
:::

2. A split treated the third piece as the fee, then `<id>7</id>` was inserted in the middle. What does the parser read for fee?

:::answer
The split index can now read `7` or the id, because the order of pieces changed. `DocumentBuilder` still looks up the tag name `fee` and returns `40` when that element is present. The field name is the stable question, and the index is not. A new tag does not change what the parser is asked.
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
When the body has tags, use DocumentBuilder, because that is the tree of start and end tags. When the body has braces, use JSON, because the course already returns name and fee in that shape. Both parsers build a tree. The choice is the shape of the text that arrived, not a speed label. Spring MVC fills an XML argument with Jaxb2RootElementHttpMessageConverter. That converter does not run here.
:::
