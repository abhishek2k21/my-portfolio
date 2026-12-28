---
title: "XML API"
slug: xml-api
section: spring
description: "XML tags ka text hai. DocumentBuilder tag padhta hai, split nahi, aur gayab fee missing deta hai."
tags: ["xml", "parser", "documentbuilder"]
code: java
template: concept
---

## Why it matters

Socho ek dabba jisper label laga hai aur dabbe ke andar wahi label band karne ke liye dobara hai. XML tag wahi label hai: `<fee>40</fee>` matlab fee wale dabbe mein 40.

Kabhi-kabhi card ka data XML tags mein aata hai, jinka order aage chal kar badal sakta hai. Agar aap raw string ko `>` par split karoge, toh sahi fee tabhi tak milegi jab tak beech mein koi naya tag na aa jaaye—naya tag aate hi wahi index bina kisi exception ke koi aur field padh lega. Interviewer yeh dono cheezein sunna chahta hai: parser kyun zaroori hai aur `DOCTYPE` kyun band rakha jaata hai. Asli job mein: `<card><name>Meera</name><fee>40</fee></card>` se `Meera` aur `40` milte hain, aur `<fee>` tag na hone par `missing` print hota hai.

## Definition

XML tags se bana ek text format hai, jisme har element ka ek start tag, beech ka text, aur ek end tag hota hai. XML parser us text ko ek tree mein badal deta hai taaki aap kisi field ko string-split ke index ke bajay uske tag ke naam se maang sakein.

`DocumentBuilder` is chapter mein chalne wala standard JDK parser hai jo card padh kar `name` ya `fee` ka text wapas deta hai.

Chhota example: `<name>` tag `Meera` deta hai, aur `<fee>` tag `40` deta hai.

## How it works

### Tags ek tree hain

`<card>` root element ko shuru karta hai aur `</card>` use band karta hai, jiske andar `name` aur `fee` alag elements hain. `DocumentBuilderFactory` ek `DocumentBuilder` banata hai, jo XML text ko padh kar ek `Document` tree banata hai. `getElementsByTagName("fee")` `fee` element ko dhoondh leta hai chahe woh pehle aaye ya teesre number par, aur `getTextContent()` uska andar ka text (`name` par `Meera` aur `fee` par `40`) lautata hai.

`>` par split karna isliye fail hota hai kyunki woh tag ka naam nahi poochta—`Meera</name` jaise tukde chipke reh jaate hain, aur beech mein `<id>7</id>` aate hi wahi index `40` ke bajay `7` padhne lagta hai. Parser hamesha `fee` tag ke naam se `40` nikalta hai, `<fee currency="INR">40</fee>` jaise attributes ko alag rakh kar text `40` hi deta hai, aur `&amp;` jaise entities ko `&` mein badal deta hai jabki split mein `amp` reh jaata hai.

### Doctype band hai

XML document ke shuru mein `DOCTYPE` declaration aisi external rules de sakta hai jo kisi baahari file ka pata batayein; agar parser us file ko padh le toh uska text element ke andar leak ho sakta hai. Isliye hum `newDocumentBuilder()` call karne se *pehle* factory par `setFeature("http://apache.org/xml/features/disallow-doctype-decl", true)` lagate hain—builder banne ke baad lagane ka koi asar nahi hota.

Kyunki is chapter ke card XML mein koi doctype nahi hai, parse aaram se `name` aur `fee` tak pahunchta hai, jabki `<!DOCTYPE` se shuru hone wala koi bhi payload turant reject ho jaata hai. Spring MVC mein XML request body `Jaxb2RootElementHttpMessageConverter` se map ho sakti hai; yahan koi HTTP server ya Spring import nahi hai, isliye hum seedha JDK ka `DocumentBuilder` chala rahe hain.

### Missing tag exception throw nahi karta

Jab `<fee>` element bilkul gayab ho, toh `getElementsByTagName("fee")` ek khali list deta hai jiski `getLength()` `0` aur `item(0)` `null` hoti hai. `null` par `getTextContent()` call karne se `NullPointerException` aata hai, isliye `MissingFee` pehle length check karta hai aur `0` hone par `missing` print karke return kar jaata hai (`Meera` print nahi hota kyunki sawal fee ka tha).

Khali `<fee></fee>` ek alag case hai: wahan element maujood hota hai, length `1` hoti hai, aur text khali string hoti hai—isliye missing tag aur khali tag ko ek mat samajhna. Parent `<card>` par `getTextContent()` lagana bhi galat hai kyunki woh andar ka saara text jod kar `"Meera40"` bana deta hai; fee alag tabhi milti hai jab aap seedha `<fee>` element se poocho.

JSON braces (`{"name":"Meera","fee":40}`) use karta hai jabki XML unhi do fields ke liye start aur end tags use karta hai. Dono parsers tree banate hain, par XML tags zyada bytes lete hain—aapko jo format mile, usi ke hisaab se reader chalao.

### Spring API mein XML: dependency aur produces/consumes

Sach yeh hai: nayi API ke liye JSON (ch12) default hai. XML tab bhi milta hai jab purana system (bank, sarkari service, SOAP service) sirf XML bolta ho, ya config/feed file XML mein ho. Naye project mein XML tabhi chuno jab doosri taraf wala system maange.

Spring MVC mein record ko XML body banana ho to Jackson ka XML module chahiye. Course Boot 4.2.0 hai (interview baseline Boot 3.x); parent version manage karta hai:

```xml
<dependency>
    <groupId>tools.jackson.dataformat</groupId>
    <artifactId>jackson-dataformat-xml</artifactId>
</dependency>
```

Boot 3.x par groupId `com.fasterxml.jackson.dataformat` tha, artifact wahi `jackson-dataformat-xml`. Phir mapping par batao ki yeh method XML leti aur deti hai:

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

`produces` jawab ka format hai, `consumes` request ka. Dependency ke saath caller `Accept: application/xml` bheje to status 200 aur XML body milegi. Dependency ke bina koi converter XML likh hi nahi sakta, isliye `produces = application/xml` wali method JSON par fallback nahi karti: jawab **406 Not Acceptable** hota hai. Isi tarah `consumes = application/xml` par XML body bhejo aur dependency na ho, to koi converter use padh nahi sakta aur status **415 Unsupported Media Type** hota hai. Matlab saaf hai: `produces`/`consumes` mein XML likhna kaafi nahi, `jackson-dataformat-xml` dependency bhi chahiye. Is chapter ke chalne wale samples JDK parser use karte hain kyunki woh bina server ke tag padhna sikhate hain; asli API mein upar wala converter kaam karta hai.

| | XML | JSON |
| --- | --- | --- |
| Kya hai | Tags wala text, start aur end | Braces wala text, naam aur value |
| Syntax | `<fee>40</fee>` | `"fee": 40` |
| Kab use karo | Caller tags bheje | Course ki body jo braces use karti hai |
| Speed ya memory | Parser tree banata hai, tags lambe | Parser tree banata hai, tags nahi |
| Common pitfall | `>` pe split karke index padhna | Tags expect karna jab braces aaye hon |

Kaun sa chunoon? Tags aayein to `DocumentBuilder` chuno kyunki field naam se milti hai, aur braces aayein to JSON chuno kyunki course ki body pehle se wahi shape use karti hai.

## Example

Poora card, name aur fee ke saath. Dono lines guess karo.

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

Pehli line name element ka text hai. Doosri line fee element ka text hai. Parser ne tags ka order nahi ginna. Usne naam `name` aur naam `fee` dhoondhe. Feature factory pe set hai, builder se pehle. Card mein doctype nahi hai, isliye parse yahin tak aata hai. Koi server in bytes ko HTTP pe nahi sunta.

Ab fee tag gayab hai. Ek line guess karo. Exception nahi aani chahiye.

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

List ki length 0 hai, isliye `missing` print hota hai aur method return kar jaati hai. `item(0)` call nahi hota, isliye null pe crash nahi hota. Name `Meera` tree mein hai aur is line mein nahi aata. Khali fee tag hota to length 1 hoti aur text khali hota. Yahan tag hi nahi hai.

Khud try karo. XML `<card><name>Meera</name><fee></fee></card>` ho to `MissingFee` wala check `missing` print karega, ya khali text?

:::answer
`missing` nahi. `<fee></fee>` element hai, isliye length 1 hai aur `getTextContent` khali string deta hai. Print khali line hai. `missing` tab hai jab `getLength` 0 ho, matlab fee tag ho hi nahi. Gayab aur khali alag hain.
:::

## Common mistakes

- Card ko `>` pe split karke fixed index ko fee maan lena. Naya tag index hila deta hai.
- `setFeature` ko `newDocumentBuilder` ke baad call karna. Woh builder feature nahi dekhta.
- Length check ke bina `item(0).getTextContent` call karna. Gayab tag pe null crash karta hai.
- Card element pe `getTextContent` call karke fee padhna. Andar ka saara text ek string mein jud jaata hai.
- Nayi API mein bina wajah XML chunna. JSON default hai; XML tab jab doosra system (bank/SOAP/purani service) maange.
- `produces = application/xml` likh kar dependency bhool jaana aur JSON fallback ki ummeed karna. Bina `jackson-dataformat-xml` ke jawab 406 Not Acceptable hai, JSON nahi.

## Summary

- **Tags.** XML start tag, text, aur end tag se banta hai, aur parser usse tree banata hai.
- **Naam se padho.** `getElementsByTagName` field naam se dhoondhta hai, tukde ke index se nahi.
- **Doctype band.** Factory pe disallow-doctype feature builder se pehle lagta hai.
- **Gayab fee.** Length 0 pe `missing` print hota hai, aur null pe method call nahi hoti.
- **JSON/API mein XML.** Braces wali body course pehle se use karti hai, tags aayein to parser chalao; `jackson-dataformat-xml` dependency + `produces`/`consumes` se record XML banta hai (200), bina dependency ke `produces = application/xml` par 406 Not Acceptable milta hai, JSON fallback nahi; nayi API mein JSON default hai aur XML purane system ke liye hai.

Agla chapter Validation hai.

## Practice

1. Naya input: XML `<card><name>Rahul</name><fee>60</fee></card>` par `ParseCard` wala parser `fee` tag padhe to kya print hoga?

:::answer
60. Parser tag ke naam `fee` se element dhoondhta hai aur uska text `60` deta hai, order jo bhi ho.
:::

2. Naya input: ek purani bank service sirf XML leti hai. Tumne method par `produces = MediaType.APPLICATION_XML_VALUE` likh diya, par `jackson-dataformat-xml` dependency pom mein nahi hai. Caller `Accept: application/xml` bhejta hai. Status kya hoga, aur fix kya hai?

:::answer
Status 406 Not Acceptable hoga, JSON fallback nahi milega, kyunki bina dependency ke koi converter XML likh nahi sakta. Fix: `jackson-dataformat-xml` dependency jodo (Boot 4 mein groupId `tools.jackson.dataformat`, Boot 3.x mein `com.fasterxml.jackson.dataformat`); tab wahi call 200 aur XML body degi.
:::
## Interview Q&A

:::qa
XML body ko split se kyun nahi padhna chahiye?
---
Split tag ka naam nahi poochta, isliye naya tag aate hi index doosri value padh leta hai. Parser naam se element dhoondhta hai, isliye order badalne par bhi `fee` wahi rehti hai.
:::

:::qa
disallow-doctype-decl true kyun hai?
---
DOCTYPE bahar ki file ka pata de sakta hai aur parser use padhkar text leak kar sakta hai (XXE). Feature on karne se doctype wala document parse se pehle reject ho jaata hai.
:::

:::qa
Spring API mein XML kaise dete hain?
---
`jackson-dataformat-xml` dependency jodo aur mapping par `produces`/`consumes` mein `application/xml` likho. Phir record XML body mein badal jaata hai, bilkul JSON ki tarah. Dependency bhool gaye to `produces = application/xml` wali method JSON nahi deti: jawab 406 Not Acceptable hota hai.
:::

:::qa
XML kab use hota hai, JSON kab?
---
Nayi API mein JSON default hai kyunki woh chhota aur simple hai. XML purane system, bank/SOAP service, ya XML config/feed ke saath milta hai, jahan format doosri taraf tay karti hai.
:::
