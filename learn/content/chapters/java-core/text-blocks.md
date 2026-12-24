---
title: Text blocks
slug: text-blocks
section: java-core
description: Teen quotes multi-line string rakhti hain. Jo indent har line share karti hai, woh hatt jaati hai. Runtime value bahar se jodi jaati hai.
tags: [text-block, string, sql]
template: concept
---

## Why it matters

`\n` aur escaped quotes ke saath likhi gayi query padhna mushkil hota hai aur usme galti karna bahut aasaan hai. Text block aapko multi-line `String` ko bilkul waise hi likhne deta hai jaise woh dikhti hai. Interview mein triple-quote syntax, kaun si indentation hatt-ti hai, aur yeh poochha jata hai ki text block user ke naam ke liye template kyun nahi hai. Asli job mein aap do line ki SQL query (`select name` aur `from card`) bina kisi extra leading space ke saaf-saaf likh aur print kar sakte ho.

## Definition

Text block `"""` aur ek newline se shuru hota hai aur `"""` par khatam hota hai, aur isse ek normal `String` banti hai. Jo indentation har content line aur closing `"""` mein common hoti hai (incidental indent), woh apne aap hatt jaati hai, jabki runtime values ab bhi bahar se jodni padti hain kyunki yeh koi format string ya template nahi hai.

Chhota example: agar content lines `select name` aur `from card` hon, to `print` karne par yahi do lines bina extra spaces ke dikhti hain.

## How it works

### Jo margin chala jata hai

Opening `"""` ke turant baad line break hona zaroori hai, aur content agli line se shuru hota hai. Sample mein dono content lines aur closing `"""` method body ki ek hi indent par hain, isliye woh common margin hatt jata hai aur output mein koi leading space nahi aata. Dhyaan rahe ki code `println` ke bajaye `System.out.print` use karta hai, kyunki block ke end mein closing `"""` se pehle ek newline pehle se maujood hai.

Agar koi line closing delimiter se zyada aage indented ho, to uske extra spaces bache rahenge—jaise agar `from card` `select name` se chaar spaces aage hota, to woh chaar spaces output mein dikhte. Is margin mein tabs aur spaces ko kabhi mix mat karo.

Iska result ek aam `String` hi hota hai, isliye `length()` bache hue saare characters (beech ki newline samet) ginta hai.

### Template nahi

Text block apne aap variables interpolate nahi karta: `$name` ya `{name}` sirf plain characters hain, Meera ka naam nahi. Agar aapko runtime value chahiye, to use bahar se concatenate karo ya kisi safe method se pass karo—aur student ka type kiya hua naam kabhi seedha SQL text block mein mat jodo, kyunki naam mein aaya ek quote poori query badal sakta hai.

`\"` ya line-continuation `\` jaise escape sequences ab bhi kaam karte hain, par text block mein inki zaroorat bahut kam padti hai. `JsonBlock` mein `{"name":"Meera"}` bina kisi quote ko escape kiye ek line mein aa jata hai.

Text block disk par rakhi koi file nahi hai, balki source code hai jo class load hone par `String` banta hai. Agar user ka note save karna hai to uske liye `Files.writeString` use karo, har note ke liye naya text block nahi.

Aakhri baat: margin kitna hatega yeh opening `"""` nahi, balki closing `"""` (aur sabse kam indented line) tay karta hai. Agar aap closing `"""` ko column 0 par rakh doge, to method body ki poori indent string ke andar reh jayegi—isliye humare samples closing `"""` ko content ke barabar rakhte hain.

| | text block | escaped string | file |
| --- | --- | --- | --- |
| Kya hai | Source mein multi-line String | `\n` wali ek line | Disk pe bytes |
| Syntax | `"""` phir lines phir `"""` | `"select name\n"` | `Files.writeString` |
| Kab use karo | Fixed query ya fixed JSON line | Chhota ek-line message | Note jo run ke baad bhi rahe |
| Speed ya memory | Ek String, indent compile time pe hatt-ti hai | Run time pe wahi String | Path aur read |
| Common pitfall | Yeh ummeed ki `$name` Meera ban jaaye | Chooka hua escape | Block ko saved file maan lena |

Kaun sa chunoon? Source mein fixed multi-line literal text block hai. User ki value uske bahar rehti hai. Saved note file hai. Ek line ka message normal string reh sakta hai.

Block phir bhi immutable hai. Har `String` aisa hi hai. In samples mein `print` apni newline nahi jodta. `println` ek aur jodta. Expected output phir khaali line dikhata. Programs `print` use karte hain.

## Example

Yahan do line ki SQL query aur uske baad ek line ka JSON object hai, dono text blocks mein likhe gaye hain. Output guess karein.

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

`SqlBlock` mein dono lines closing `"""` ke barabar indented hain, isliye common margin saaf hatt jata hai aur `System.out.print(sql)` block ki apni trailing newline ke saath text print karta hai (bina extra khaali line jode). `JsonBlock` mein andar ke double quotes bina escape kiye literal rehte hain kyunki sirf `"""` block ko band karta hai.

Khud try karo: do content lines `select name` aur `from card` closing `"""` ke barabar align hain. Kya print hoga, aur kya lines spaces se shuru hongi?

:::answer
`select name` aur phir `from card`, bina kisi leading space ke kyunki shared incidental indent hatt jaati hai. `println` ke bajaye `print` use karne se block ki apni ending newline ke baad doosri newline nahi judti (agar koi line closing `"""` se aur aage indented hoti toh uske extra spaces bache rehte).
:::

## Common mistakes

- Text block ke andar `$name` ya `{name}` se variable interpolate hone ki ummeed karna.
- Closing `"""` ko column `0` par rakhna, jisse method body ki indentation string ke andar reh jaati hai.
- Shared leading margin mein tabs aur spaces ko mix karna.
- `"""` se pehle newline wale text block par `System.out.println` call karna, jisse ek anchaahi khaali line print ho jaati hai.
- Raw user input ko seedha SQL text block mein concatenate karna.
- Text block ko compiled `String` literal ke bajaye disk par saved file ki tarah samajhna.

## Summary

- **Triple quotes:** Text block `"""` aur ek newline se khulta hai aur `"""` par band hota hai.
- **Clean queries:** `SqlBlock` bina leading spaces ke `select name` aur `from card` print karta hai.
- **Incidental indent:** Har content line aur closing `"""` mein common leading spaces apne aap hatt jaate hain.
- **Unescaped quotes:** Text block ke andar `{"name":"Meera"}` ko `\"` escapes ki zaroorat nahi hoti.
- **No interpolation:** Text blocks literal strings hain, isliye runtime values bahar se jodni padti hain.

Aage `sealed` types batate hain ki kaun se subtypes unhe implement ya extend kar sakte hain taaki `switch` ki completeness check ho sake.

## Practice

1. Ek text block mein `select name` aur `from card` closing `"""` ke barabar align hain, aur use `System.out.print` se print kiya jata hai. Output kya hoga, aur leading spaces kyun nahi hain?

:::answer
`select name` phir `from card`. Content lines aur closing `"""` mein common indentation incidental hai aur compile time par hatt jaati hai. `print` string ko uski apni trailing newline ke saath likhta hai, bina `println` ki tarah extra khaali line jode.
:::

2. Ek text block ki akeli content line `{"name":"Meera"}` hai. Kya print hoga, aur kya `{name}` badal jayega?

:::answer
`{"name":"Meera"}`. Braces aur quotes literal characters hain kyunki Java text blocks variable interpolation nahi karte; koi bhi dynamic value literal ke bahar concatenate karni hogi ya query parameter ke roop mein bind karni hogi.
:::

## Interview Q&A

:::qa
Text block kaun si indentation hatata hai?
---
Yeh incidental indentation hatata hai—yani woh leading whitespace jo har content line aur closing `"""` mein common ho. `SqlBlock` mein dono lines aur closing `"""` ek hi column mein hain isliye koi leading space nahi bachta, jabki aur aage indented line apne extra spaces rakhti hai. Closing `"""` ko column `0` par rakhne se method body ki indent string mein reh jaati hai, aur us margin mein tabs tatha spaces mix nahi karne chahiye.
:::

:::qa
Yahan println ke bajaye print kyun use kiya?
---
Kyunki closing `"""` apni alag line par hai, text block ke end mein pehle se ek trailing newline character hota hai. `print` sirf block ki exact lines likhta hai, jabki `println` ek doosri newline jodkar extra khaali line print kar deta.
:::

:::qa
Kya text block variables ko interpolate karta hai?
---
Nahi. `$name` ya `{name}` literal characters maane jaate hain—`JsonBlock` `{"name":"Meera"}` isliye print karta hai kyunki wahi text source mein likha hai, na ki kisi variable substitution ki wajah se. Runtime values ko bahar se jodein ya bind karein, aur raw user input ko kabhi SQL block mein paste na karein.
:::

:::qa
Text block file padhne se kaise alag hai?
---
Text block source code hai jo compile hokar ek immutable `String` literal banta hai—use badalne ke liye source edit karke recompile karna padta hai. Disk par bytes store karne ke liye `Files.writeString` aur `Files.readString` use hote hain, jahan user ke notes ya runtime data rakhe jaate hain.
:::

:::qa
Text block mein """ ke baad newline kyun zaroori hai?
---
Opening `"""` ke baad line break batata hai ki content agli line se shuru ho raha hai taaki multi-line SQL ya JSON bina `\n` escapes ke saaf dikhe. Zaroorat par standard escapes ab bhi kaam karte hain, aur block ke andar single `"` quotes (`JsonBlock` ki tarah) ko escape nahi karna padta kyunki sirf teen quotes block ko band karte hain.
:::
