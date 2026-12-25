---
title: Text blocks
slug: text-blocks
section: java-core
description: Text blocks (""") source code mein multi-line strings saaf rakhte hain aur shared incidental indentation apne aap hata dete hain.
tags: [text-block, string, sql]
template: concept
---

## Why it matters

`\n` aur escaped quotes (`\"`) ke saath multi-line SQL, JSON, ya HTML likhne se queries padhna mushkil hota hai aur bugs aate hain. Text blocks aapko clean formatting aur unescaped quotes ke saath seedha multi-line `String` literals likhne dete hain.

Asli job mein yeh yahan dikhega: Java source mein SQL queries, JSON test fixtures, GraphQL payloads, ya email templates embed karna.

## Definition

**Text block** ek multi-line `String` literal hai jo `"""` aur ek newline se shuru hota hai aur `"""` par band hota hai.
- Sabhi content lines aur closing `"""` mein common **incidental indentation** compile time par hatt jaati hai.
- **No interpolation:** Text blocks plain `String` literals hain (`$name` aur `{name}` literal rehte hain).
- **Trailing newline:** Closing `"""` apni line par rakhne se ek trailing `\n` shamil hota hai (isliye extra blank line se bachne ke liye `println` ke bajaye `print` use karein).

## How it works

### 1. Incidental Indentation aur Delimiter Placement

Closing `"""` (aur sabse kam indented content line) decide karte hain ki kitna leading whitespace hatega. `"""` ko content ke saath align karne se poora shared margin hatt jata hai; `"""` ko column `0` par rakhne se method body ki indentation string ke andar reh jaati hai.

```text
String sql = """
        select name
        from card
        """; // content ke saath aligned -> koi leading spaces nahi
```

Leading margin mein tabs aur spaces kabhi mix na karein.

### 2. Text Block vs. Escaped String vs. File

| | Text block | Escaped string | File on disk |
| --- | --- | --- | --- |
| Kya hai | Multi-line `String` literal | `\n` wali single-line `String` | Disk par persistent bytes |
| Syntax | `""" ... """` | `"select name\n"` | `Files.writeString` |
| Kab use karo | Fixed SQL, JSON, HTML | Chhote single-line messages | Runs ke beech saved user data |
| Common pitfall | `$var` interpolation expect karna | `\"` ya `\n` escapes bhoolna | Raw user input SQL mein jodna |

Kaun sa chunein? Source mein fixed multi-line literals ke liye text blocks use karein, aur runtime values ko prepared statements ya `.formatted(...)` se safely bind karein—raw user input kabhi SQL mein concatenate na karein.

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

- **Variable interpolation expect karna:** `""" ... """` ke andar `$name` ya `{name}` literal rehta hai; runtime values `.formatted(...)` ya query parameters se dein.
- **Closing `"""` ko column `0` par rakhna:** Isse surrounding method ki indentation string ke andar reh jaati hai.
- **Margins mein tabs aur spaces mix karna:** Isse indentation stripping inconsistent ho jaati hai.
- **Newline-terminated block par `println` call karna:** Ek doosra trailing newline judkar extra blank line print hoti hai.

## Summary

- Text block `"""` + newline se khulta hai aur `"""` par band hota hai, aur ek standard immutable `String` banata hai.
- Closing `"""` (aur sabse kam indented line) tak ki shared incidental indentation apne aap hatt jaati hai.
- Text block ke andar inner double quotes (`"`) ko escape karne ki zaroorat nahi hoti.
- Text blocks variables (`$x`, `{x}`) interpolate nahi karte; runtime values bahar se pass karein.
- Closing `"""` ko apni line par rakhne se trailing newline aati hai (`print` extra blank line se bachata hai).

Aage `Sealed classes` restrict karta hai ki kaun se subtypes interface implement kar sakte hain taaki `switch` expressions completeness ke liye check ho sakein.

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