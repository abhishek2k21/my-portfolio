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

Card ki body kabhi tags mein aati hai, aur tag ka order kal badal sakta hai. `>` pe split tab tak sahi fee deta hai jab tak beech mein naya tag na aa jaaye. Naya tag aate hi wahi index doosri field padh leta hai, bina kisi exception ke. Interviewer parser kyun hai, aur doctype band kyun hai, yeh dono sunna chahta hai. Asli job mein `<card><name>Meera</name><fee>40</fee></card>` se Meera aur 40 aate hain, aur fee tag na ho to missing aata hai.

## Definition

XML text ki woh body hai jo tags se banti hai. Har element ka ek start tag, beech ka text, aur ek end tag hota hai. English mein is body ko XML kehte hain. Parser us text ko tree banata hai. Aap field tag ke naam se maangte ho, tukde ke number se nahi.

`DocumentBuilder` woh parser hai jo is chapter mein chalta hai. Woh card padhta hai aur name ya fee ka text wapas deta hai.

Chhota example: name tag `Meera` deta hai, aur fee tag `40` deta hai.

## How it works

### Tags ek tree hain

`<card>` start hai aur `</card>` end hai. Beech mein name aur fee alag elements hain. `DocumentBuilderFactory` ek builder banata hai. `DocumentBuilder` text padh kar `Document` banata hai. Document ka root element card hai. `getElementsByTagName("fee")` fee element dhoondhta hai, chahe woh pehla ho ya teesra. `getTextContent` us element ka text deta hai. Name pe yeh `Meera` hai. Fee pe yeh `40` hai.

Split isliye toot-ta hai kyunki woh naam nahi poochta. Card ki string ko `>` pe kaato to tukde chipak kar reh jaate hain, jaise `Meera</name`. Fee ka text alag tabhi milta hai jab aap index yaad rakho. Beech mein `<id>7</id>` daal do to wahi index ab `7` padhta hai. Parser ab bhi tag naam `fee` se `40` nikalta hai. Attribute `<fee currency="INR">40</fee>` mein text ab bhi `40` hai, kyunki attribute tag ka hissa hai aur text alag node hai. Split us attribute se hil jaata hai. `&amp;` parser mein ek character `&` ban jaata hai. Split letters `amp` chhod deta hai. Sawal tag ka naam hai, tukde ka number nahi.

### Doctype band hai

DOCTYPE document ke shuru ka declaration hai. Woh parser ko extra rule de sakta hai, aur un rules mein bahar ki file ka pata ho sakta hai. Parser agar woh file padhe to uska text element ke andar aa sakta hai. Isliye factory pe `setFeature` se `http://apache.org/xml/features/disallow-doctype-decl` true hota hai. Feature builder banne se pehle lagta hai. `newDocumentBuilder` ke baad set karo to woh builder purani setting le chuka hota hai. Dono programs pehle feature set karte hain, phir builder banate hain.

Is chapter ke card mein doctype nahi hai, isliye parse name aur fee tak pahunchta hai. Jo body `<!DOCTYPE` se shuru ho, woh name padhne se pehle reject hoti hai. Woh reject wala document yahan run nahi hota, kyunki print ka contract card ka text hai. Feature phir bhi dono programs mein laga hai, taaki aadat sample ke saath rahe.

Spring MVC mein XML body `Jaxb2RootElementHttpMessageConverter` se argument mein bhar sakti hai. Yahan koi server nahi hai aur koi Spring import nahi hai. `DocumentBuilder` text khud padhta hai. Converter ka naam isliye hai taaki interview mein woh type yaad rahe. Chalane wala code JDK ka parser hai.

### Gayab tag throw nahi karti

`getElementsByTagName` khali list deti hai jab fee element ho hi nahi. `getLength` 0 hai. `item(0)` null hai. Null pe `getTextContent` `NullPointerException` throw karti hai. Program 2 length pehle check karta hai. 0 ho to `missing` print karta hai aur return kar jaata hai. Name `Meera` document mein maujood hai. Woh print nahi hota, kyunki sawal fee ka tha.

Khali `<fee></fee>` alag case hai. Element maujood hai, length 1 hai, text khali string hai. Program 2 woh case nahi hai. Us XML mein fee tag hai hi nahi. Gayab tag aur khali tag ko ek result mat samajhna. Parent card pe `getTextContent` bhi galat hai. Woh andar ke saare text jod deta hai, isliye `Meera40` ek hi string ban sakti hai. Fee tabhi alag milti hai jab aap fee element se poocho.

JSON braces wala text hai. Course pehle se `{"name":"Meera","fee":40}` jaisi body return karta hai. XML wahi do fields tags mein likhta hai. JSON mein end tag nahi hota. XML mein har start ka end hota hai. Dono parsers tree banate hain. Tags zyada bytes lete hain. Faisla shape ka hai. Jo body aaye, usi ka reader chalao.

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
- Gayab `<fee>` aur khali `<fee></fee>` ko ek hi result samajhna. Pehla missing hai, doosra khali text hai.

## Summary

- **Tags.** XML start tag, text, aur end tag se banta hai, aur parser usse tree banata hai.
- **Naam se padho.** `getElementsByTagName` field naam se dhoondhta hai, tukde ke index se nahi.
- **Doctype band.** Factory pe disallow-doctype feature builder se pehle lagta hai.
- **Gayab fee.** Length 0 pe `missing` print hota hai, aur null pe method call nahi hoti.
- **JSON alag shape.** Braces wali body course pehle se use karti hai. Tags aayein to parser chalao.

Agla chapter Validation hai.

## Practice

1. `<card><name>Meera</name></card>` pe fee ka print kya hai, aur exception kyun nahi aati?

:::answer
Print `missing` hai. Fee element ki list khali hai, length 0 hai, isliye program `missing` likh kar return karta hai. `item(0)` call nahi hota, isliye null pe `getTextContent` throw nahi karti. Name tree mein rehta hai aur is sawal ka print nahi hai.
:::

2. Split ne teesre tukde ko fee maan liya, phir beech mein `<id>7</id>` aa gaya. Parser fee kya padhega?

:::answer
Split wala index ab `7` ya id padh sakta hai, kyunki tukdon ka order badal gaya. `DocumentBuilder` ab bhi tag naam `fee` dhoondhta hai aur `40` deta hai, jab woh element maujood ho. Isliye field ka naam index se zyada bharosemand hai. Naya tag parser ka sawal nahi badalta.
:::

## Interview Q&A

:::qa
XML body ko split se kyun nahi padhna chahiye?
---
Split tag ka naam nahi poochta. Woh string ko tukdon mein kaat-ta hai, aur fee tabhi milti hai jab index wahi rahe. Beech mein id tag aa jaaye to wahi index doosri value padh leta hai. Attribute aur amp entity bhi tukde hila dete hain. DocumentBuilder naam se element dhoondhta hai, isliye order badalne pe fee wahi rehti hai.
:::

:::qa
disallow-doctype-decl true kyun hai?
---
DOCTYPE parser ko extra rule de sakta hai, aur un rules mein bahar ki file ka pata ho sakta hai. Parser woh file padh kar text element mein daal sakta hai. Feature true ho to doctype wala document name se pehle reject hota hai. setFeature factory pe lagta hai, newDocumentBuilder se pehle. Is chapter ke card mein doctype nahi hai, isliye Meera aur 40 print hote hain.
:::

:::qa
Fee element na ho to program throw kyun nahi karta?
---
getElementsByTagName khali list deti hai aur getLength 0 hota hai. item(0) us list pe null hai, aur null pe getTextContent crash karti hai. MissingFee length check karta hai, missing print karta hai, aur return kar jaata hai. Khali fee tag alag hai: element hota hai aur text khali hota hai. Gayab tag pe missing hi sahi jawab hai.
:::

:::qa
XML aur JSON mein se body ka reader kaun sa hai?
---
Tags hon to DocumentBuilder, kyunki start aur end tag ka tree wahi banata hai. Braces hon to JSON, kyunki course ki body pehle se name aur fee us shape mein return karti hai. Dono parsers tree banate hain. Faisla speed ka naam nahi, aayi hui text ki shape ka hai. Spring MVC XML argument Jaxb2RootElementHttpMessageConverter se bharta hai. Yahan woh converter nahi chalta.
:::
