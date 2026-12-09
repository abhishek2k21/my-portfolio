---
title: Records
slug: records
section: java-core
description: Record ka state header mein hota hai. Fields construction ke baad fixed rehte hain. equals values compare karta hai.
tags: [record, equals, tostring]
template: concept
---

## Why it matters

Jo class sirf naam aur marks uthaye, use phir bhi constructor chahiye. Accessors chahiye. `equals`, `hashCode`, aur `toString` bhi chahiye. Inmein se ek bhoolna aasaan hai. Record unhe header se likhta hai. Interviewer canonical constructor chahta hai. Accessor ka naam chahta hai. Aur yeh chahta hai ki record setters wala bean kyun nahi hai. Asli job mein: Meera ki 86 wali do cards wahi text print karti hain. Dono equal compare hoti hain.

## Definition

Record woh class hai jiska state header ki components ki list hai. English term record hai. Fields construction ke baad fixed rehte hain. `equals` values compare karta hai. Compiler constructor likhta hai. Har component ka accessor likhta hai. `hashCode` aur `toString` bhi likhta hai. Aap setters nahi likhte.

Chhota example: `new Card("Meera", 86)` Meera print karta hai. Phir `Card[name=Meera, marks=86]` print hota hai. Wahi values wali doosri card se `equals` true hai.

## How it works

### Header kya deta hai

`record Card(String name, int marks) {}` do components declare karta hai. `new Card("Meera", 86)` canonical constructor call karta hai. `name()` Meera return karta hai. Accessor `name()` hai. Yeh `getName()` nahi hai. `toString` ka form `Card[name=Meera, marks=86]` hai. Woh text stable hai. Aap use print kar sakte ho. `equals` components compare karta hai. Doosra `new Card("Meera", 86)` equal hai. `hashCode` `equals` se milta hai. Yeh object chapter ka contract hai. Cards ka `HashSet` do equal cards mein se ek rakhta hai. Yeh sample set ki jagah `equals` print karta hai. Isliye line seedha true hai.

Components final hain. `name(String)` setter nahi hai. Marks badalne hon to naya `Card` banao. Yeh wahi idea hai jo `String` ka hai. `LocalDate` bhi purani value edit nahi karta. Record ke extra methods ho sakte hain. Compact constructor value check kar sakta hai. Is chapter ke programs header ko jaisa hai waisa use karte hain. Extra check nahi hai. Isliye 86 waisa hi store hota hai.

Record interface implement kar sakta hai. Woh aapki doosri class extend nahi kar sakta. Woh pehle se `java.lang.Record` extend karta hai. Enum ki shape bhi aisi hai. Enum pehle se `Enum` extend karta hai. Sealed chapter record ko permitted type bana sakta hai. Yeh chapter sirf card banata hai.

### JavaBean nahi

Bean ke paas no-arg constructor hoti hai. `get` aur `set` methods hoti hain. Fields aksar mutable hote hain. Record ke paas setters nahi hain. No-arg constructor bhi nahi hai, jab tak aap extra constructors na likho. Woh extra constructors canonical pe khatam hone chahiye. Jo framework setters maange, woh class chahta hai. Jo carrier aap list mein daalo, compare karo, aur print karo, woh record chahta hai. Setters mat jodo. Aap type se ladoge.

`equals` components use karta hai. Identity nahi. Alag se bane do cards Meera aur 86 ke saath equal hain. Meera aur 70 wali card Meera aur 86 wali se equal nahi hai. Doosra program false print karta hai. Phir `marks()` se 86. Alag marks alag cards hain. Naam mile tab bhi. Yeh `==` ka ulta hai. `==` do alag objects pe false hota hai, tab bhi jab values milen. Values ke liye `equals` use karo. Object chapter yeh line pehle se keh chuka hai.

Record phir bhi class hai. Woh `ArrayList` ka element type ho sakta hai. Woh `var` local ho sakta hai. `var card = new Card("Meera", 86)` `Card` infer karta hai. Sample `Card` likhta hai taaki type page pe ho. Static fields allowed hain. Components ke alawa instance fields nahi hain. State header hai.

| | record | class jo aap likho | JavaBean |
| --- | --- | --- | --- |
| Kya hai | Header se carrier | Type jo aap bharo | Mutable property bag |
| Syntax | `record Card(String name, int marks)` | fields, constructor, equals | get aur set, aksar no-arg constructor |
| Kab use karo | Naam aur marks jo compare aur print karo | Behaviour, mutable fields | Framework jo setters maange |
| Speed ya memory | Final components, ek object | Jo aap allocate karo | Aksar zyada mutable state |
| Common pitfall | getName ya setter dhoondhna | hashCode bhoolna | Use karna jab data na badle |

Kaun sa chunoon? Jo data aap banao aur edit na karo, woh record hai. Behaviour aur chhupe mutable fields class rehte hain. Setter wali API bean rehti hai. Record ko bean mat banao.

Printed form header ke component names use karta hai. `marks` ka naam badlo to `toString` badalta hai. Jo test string ko band kare, woh header ke saath chale. `equals` bhi usi header ke saath chalta hai.

## Example

Do equal cards, phir do jo marks se alag hon. Lines guess karo.

```java CardRecord.java run
public class CardRecord {
    public static void main(String[] args) {
        // the record writes equals, hashCode, and toString
        Card a = new Card("Meera", 86);
        Card b = new Card("Meera", 86);
        System.out.println(a.name());
        System.out.println(a);
        System.out.println(a.equals(b));
    }
}

record Card(String name, int marks) {}
```

**Expected output**

```output
Meera
Card[name=Meera, marks=86]
true
```

```java CardMatch.java run
public class CardMatch {
    public static void main(String[] args) {
        // different marks are not equal
        Card a = new Card("Meera", 86);
        Card b = new Card("Meera", 70);
        System.out.println(a.equals(b));
        System.out.println(a.marks());
    }
}

record Card(String name, int marks) {}
```

**Expected output**

```output
false
86
```

`name()` accessor hai. Printed card dono components header order mein likhta hai. `equals` true hai jab dono components milen. Marks alag hon to `equals` false hai. Pehli card pe `marks()` ab bhi 86 hai. Koi setter nahi hai jo compare karte waqt `a` ko badal sake.

Khud try karo. Do `new Card("Meera", 86)`. `equals` kya return karta hai? `toString` kaisa dikhta hai?

:::answer
true. toString Card[name=Meera, marks=86] hai. Values milti hain, isliye equals milta hai. Do objects alag allocation hain, phir bhi. == false hota. 70 marks wali card equal nahi hai. Accessor name() hai, getName() nahi.
:::

## Common mistakes

- Record pe `getName()` call karna. Accessor `name()` hai.
- Setter ki ummeed rakhna. Naya record banao.
- Same values wali do cards pe `==` use karna.
- Yeh bhoolna ki alag marks `equals` ko false karte hain.
- Mutable instance field jodna. Header hi state hai.
- Record ko bean maan lena kyunki framework ne `setMarks` manga.

## Summary

- **Header.** `record Card(String name, int marks)` poora state hai.
- **Accessor.** `name()` Meera print karta hai. `getName` nahi hai.
- **Text.** `toString` `Card[name=Meera, marks=86]` hai.
- **Equals.** Wahi values true hain. Marks 86 aur 70 false hain.
- **Fixed.** Fields construction ke baad fixed rehte hain. Naye marks nayi card hain.

Aage switch expression ek grade de sakta hai. Classic form agli case mein gir sakta hai. Arrow form ek case ke baad rukta hai.

## Practice

1. `new Card("Meera", 86)` ko `name()` se print karo, phir card khud se, phir wahi values wali doosri card se `equals`. Teen lines kya hain?

:::answer
Meera, phir Card[name=Meera, marks=86], phir true. name() woh accessor hai jo record likhta hai. toString components likhta hai. equals woh components compare karta hai, isliye wahi values wali doosri allocation milti hai. == nahi milta. Card pe setter nahi hai.
:::

2. Ek card Meera 86 hai aur doosri Meera 70. `equals` kya print karta hai? Pehli card pe `marks()` kya print karta hai?

:::answer
false, phir 86. Naam milte hain aur marks nahi, isliye equals false hai. marks() pehli card ka component padhta hai. Woh ab bhi 86 hai. Records mutable fields share nahi karte. Alag marks alag value hai. Yeh pehli card ka edit nahi hai.
:::

## Interview Q&A

:::qa
Record ke liye compiler kya likhta hai?
---
Header se woh canonical constructor likhta hai. Har component ka private final field likhta hai. Component ke naam wala accessor likhta hai. equals, hashCode, aur toString bhi likhta hai. Card[name=Meera, marks=86] woh toString hai. equals true hai jab do cards ka naam aur marks same hon. hashCode equals se milta hai, isliye HashSet unmein se ek rakhta hai. Aap woh methods nahi likhte jab tak behaviour badalna na ho. Yeh chapter unhe badalta nahi.
:::

:::qa
setName kyun nahi hai?
---
Components final hain. Card value hai. Naya naam naya Card hai. String bhi purani value edit nahi karta. LocalDate nayi value return karta hai. Setter equals ki kahani tod deta hai. HashSet mein baithi card apna hash badal sakti hai. Data jagah pe badalna ho to class likho. Bean-shaped API ke liye record pe setter mat jodo.
:::

:::qa
Record JavaBean se alag kaise hai?
---
Bean aam taur pe mutable class hai. Usme no-arg constructor hota hai, aur get aur set methods hoti hain. Record ke paas name() aur marks() hain. getName aur setMarks nahi hain. Is chapter ke form mein no-arg constructor nahi hai. Jo framework setters se properties inject kare, woh bean chahta hai. Cards ki list jise aap sort, print, aur compare karo, woh record chahti hai. Printed form aur equals header se aate hain. Bean yeh muft nahi deta.
:::

:::qa
equals kya compare karta hai?
---
Components, order mein, value se. Do new Card("Meera", 86) objects equal hain. 70 marks wali card 86 marks wali se equal nahi hai, bhale naam Meera ho. == operator identity dekhta hai. Do alag objects pe woh false hai. Object chapter ka rule ab bhi hai. Values ke liye equals use karo. hashCode milna chahiye. Record dono likhta hai taaki woh alag na ho jaayein.
:::

:::qa
Kya record class extend kar sakta hai?
---
Woh aapki likhi class extend nahi kar sakta. Woh pehle se java.lang.Record extend karta hai. Woh interfaces implement kar sakta hai. Enum ki yahi seema Enum ke saath hai. Extra instance fields allowed nahi hain. Components ke bagal mein mutable counter nahi chhupa sakte. Static members allowed hain. Compact constructor validate kar sakta hai. Is chapter ki cards woh values leti hain jo unhe di jaayein. Sealed chapter record ko permitted implementation ka naam de sakta hai.
:::
