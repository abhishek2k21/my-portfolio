---
title: Text blocks
slug: text-blocks
section: java-core
description: Text blocks (""") source code mein multi-line strings saaf rakhte hain aur shared incidental indentation apne aap hata dete hain.
tags: [text-block, string, sql]
template: concept
---

## Why it matters

Agar aapne kabhi purani Java mein 5 line ki SQL query ya JSON likhne ki koshish ki hai, to dard samajhte hoge: `"{\n" + "  \"name\": \"Meera\"\n" + "}"`. Har quote par `\"` lagao, har line par `\n` jodo, aur ek `+` chhoota to poora block toot gaya. Java 15 ke text blocks aapko bina quote escape kiye seedha multi-line SQL, JSON, ya HTML likhne dete hain.

## Definition

**Text block** ek multi-line `String` literal hai jo `"""` aur uske turant baad ek newline se khulta hai aur `"""` par band hota hai.

Compile time par `javac` sabhi lines mein common leading whitespace—jise **incidental indentation** kehte hain—khud kaat deta hai, taaki aapka code method ke andar neatly indented rahe par `String` mein faltu spaces na aayein. Text blocks bilkul normal immutable `String` banate hain, variables interpolate **nahi** karte (`$name` aur `{name}` jaise hain waise hi rehte hain), aur jab closing `"""` apni alag line par ho to end mein ek `\n` bhi jud jaata hai.

## How it works

### Compiler incidental indentation kaise kaat-ta hai

`javac` ka rule bilkul seedha hai. Woh har non-blank content line *aur* closing `"""` wali line ko dekhta hai, sabse kam common leading spaces ginta hai, aur har line ke shuru se utne hi spaces hata deta hai.

```java
String sql = """
        select name
        from card
        """; // closing """ column 8 par hai, content ke barabar -> 0 leading spaces!
```

Ab socho agar aapne closing `"""` ko khiskakar bilkul left mein column `0` par rakh diya to kya hoga? Common prefix `0` ho jayega, aur aapke method ki saari indentation `sql` ke andar ghus jayegi! Isliye closing `"""` ko content ke saath align rakho, aur margin mein tabs aur spaces kabhi mix mat karo.

Aakhri line par ek aur dhyan dene wali baat: jab `"""` apni alag line par hota hai, to uske theek pehle ek `\n` pehle se maujood hota hai. Isi wajah se `System.out.print(sql)` do saaf lines print karta hai, jabki `System.out.println(sql)` ek aur newline jodkar neeche ek khaali line chhod deta hai.

### Text blocks vs. escaped strings vs. files

| | Text block | Escaped string | File on disk |
| --- | --- | --- | --- |
| Kya hai | Multi-line `String` literal | `\n` wali single-line `String` | Disk par persistent bytes |
| Syntax | `""" ... """` | `"select name\n"` | `Files.writeString` |
| Kab use karo | Fixed SQL, JSON, HTML | Chhote single-line messages | Runs ke beech saved user data |
| Common pitfall | `$var` interpolation expect karna | `\"` ya `\n` escapes bhoolna | Raw user input SQL mein jodna |

Source code mein static multi-line templates ke liye text blocks rakho. Jab runtime values daalni hon, to `.formatted(...)` ya SQL prepared statements use karo—kabhi bhi raw user input ko `+` se SQL text block mein mat jodo.

## Example

Pehle clean alignment ke saath do-line ki SQL query likhein aur `System.out.print` se print karein.

```java SqlBlock.java run
public class SqlBlock {
    public static void main(String[] args) {
        // incidental indent is removed
        String sql = """
                select name
                from card
                """;
        System.out.print(sql);
    }
}
```

**Expected output**

```output
select name
from card
```

Agla, inner double quotes escape kiye bina ek JSON snippet likhein.

```java JsonBlock.java run
public class JsonBlock {
    public static void main(String[] args) {
        // the closing quotes sit on their own line
        String json = """
                {"name":"Meera"}
                """;
        System.out.print(json);
    }
}
```

**Expected output**

```output
{"name":"Meera"}
```

### Khud try karo

Do content lines, `select name` aur `from card`, closing `"""` ke saath align hain. Kya print hoga, aur kya lines spaces se shuru hongi?

:::answer
`select name` aur phir `from card`, bina kisi leading space ke kyunki shared incidental indentation compile time par hatt jaati hai.
:::

## Common mistakes

- `""" ... """` ke andar `$name` ya `{name}` jaise variable interpolation ki ummeed karna—Java unhe plain text hi rakhta hai, isliye `.formatted(...)` ya query parameters use karo.
- Closing `"""` ko column `0` par rakh dena, jisse surrounding method ki indentation `String` ke andar aa jaati hai.
- Leading margin mein tabs aur spaces mix karna, jisse compiler ka indentation stripping bigad jaata hai.
- Jis block ka closing `"""` apni line par ho uspe `println` call kar dena—isse ek extra `\n` judkar khaali line print hoti hai.

## Summary

- Text block `"""` + newline se khulta hai aur `"""` par band hota hai, aur ek standard immutable `String` banata hai.
- Closing `"""` (aur sabse kam indented line) tak ki shared incidental indentation apne aap hatt jaati hai.
- Text block ke andar inner double quotes (`"`) ko escape karne ki zaroorat nahi hoti.
- Text blocks variables (`$x`, `{x}`) interpolate nahi karte; runtime values bahar se pass karein.
- Closing `"""` ko apni line par rakhne se trailing newline aati hai (`print` extra blank line se bachata hai).

## Practice

1. Ek text block mein `select name` aur `from card` closing `"""` ke saath align hain, aur `System.out.print` se print hote hain. Kya output hoga, aur leading spaces kyun nahi hain?

:::answer
`select name` phir `from card`. Shared incidental indentation compile time par hatt jaati hai, aur `print` extra blank line jode bina block ki trailing newline use karta hai.
:::

2. Ek text block ki single content line `{"name":"Meera"}` hai. Kya print hoga, aur kya `{name}` replace hoga?

:::answer
`{"name":"Meera"}`. `{name}` replace nahi hota kyunki Java text blocks variable interpolation nahi karte.
:::

## Interview Q&A

:::qa
Text block kaun si indentation hatata hai?
---
Yeh incidental indentation hatata hai—yani sabhi non-blank content lines aur closing `"""` delimiter mein common leading whitespace. Jo line aur right mein indented ho, uske extra spaces bache rehte hain.
:::

:::qa
Newline par khatam hone wale block par println ke bajaye print kyun use karte hain?
---
Jab closing `"""` apni line par ho, to text block pehle se `\n` par khatam hota hai. `println` ek doosra newline jodkar extra blank line print kar deta hai.
:::

:::qa
Kya text block variables interpolate karta hai?
---
Nahi. Text blocks plain `String` literals hain. Dynamic values ke liye `String.formatted(...)` ya prepared statement parameters use karein, aur untrusted input kabhi SQL text blocks mein concatenate na karein.
:::

:::qa
Opening """ ke baad newline kyun zaroori hai?
---
Java opening `"""` ke turant baad line terminator maangta hai taaki content block agli line se saaf shuru ho; opening line par hi content likhne se compile error aata hai.
:::

### Interview me ye bolo:

- "Text blocks (`"""`) multi-line JSON, SQL, aur HTML ko bina `\n` aur `\"` clutter ke saaf rakhne dete hain."
- "Closing `"""` ki column position hi tay karti hai ki har line ke aage se kitni common indentation strip hogi."
- "Text block runtime par normal `String` hi hota hai jis par `.formatted(...)` aur `.equals(...)` seedha chalte hain."
