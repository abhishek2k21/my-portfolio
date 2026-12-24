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

Do line ki query, phir ek line ka JSON object. Text guess karo.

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

Query ki dono content lines closing delimiter ki indent share karti hain. Isliye margin hatt jata hai. `print` block ki newline rakhta hai. Apni nahi jodta. JSON line ek content line hai. Andar ke quotes ordinary characters hain. Woh closing delimiter nahi hain. Closing `"""` agli line pe hai. Kisi string mein student ka type kiya value nahi hai.

Khud try karo. Do content lines `select name` aur `from card` hain. Closing `"""` se mili hui hain. Printed lines kya hain? Kya woh spaces se shuru hoti hain?

:::answer
select name, phir from card. Shared indent hatt jaati hai, isliye leading spaces nahi. print block ki ending newline ke baad doosri newline nahi jodta. Jo line closer se aage indent ho woh extra spaces rakhti hai. Yeh query usse aage indent nahi hai.
:::

## Common mistakes

- Block ke andar `$name` se value ki ummeed.
- Closing `"""` ko column 0 pe rakhna, aur output mein body ki indent reh jaana.
- Incidental margin mein tabs aur spaces milana.
- `println` use karke khaali line pe hairaan hona.
- User input ko SQL block mein jodna.
- Block ko aisi file maan lena jise agli run padh sake.

## Summary

- **Quotes.** `"""` apni line pe khulta hai aur apni line pe band hota hai.
- **Query.** Print `select name` phir `from card` hai. Leading spaces nahi hain.
- **Margin.** Jo indent har line share karti hai, woh hatt jaati hai.
- **JSON.** `{"name":"Meera"}` ek content line hai. Andar ke quotes rehte hain.
- **Outside.** Type kiya naam interpolate nahi hota. Runtime value block ke bahar se jodi jaati hai.

Aage sealed type un types ka naam leta hai jo use implement kar sakte hain. Switch har permitted type likh sakta hai.

## Practice

1. Text block jiski content `select name` aur `from card` ho, closing delimiter se mili hui, `print` se. Lines kya hain? Leading spaces kyun nahi?

:::answer
select name, phir from card. Content aur closing """ ki shared indent incidental hai aur hatt jaati hai. print string ko jaisi hai waisi likhta hai, us newline ke saath jo block pehle se rakhta hai. Doosri newline nahi jodta. println khaali line jodta. Opening """ ke baad newline hai, isliye content agli source line se shuru hota hai.
:::

2. Block jiski akeli content line `{"name":"Meera"}` ho. Kya print hota hai? Kya `{name}` badalta hai?

:::answer
{"name":"Meera"}. Braces aur quotes characters hain. Text block interpolate nahi karta. Program mein kuch name ko variable se nahi badalta. Naam student se aaya hota to woh block ke bahar concatenate hota, ya query parameter ke roop mein bind hota. SQL ya JSON mein paste nahi hota.
:::

## Interview Q&A

:::qa
Text block kaun si indent hatata hai?
---
Incidental indent. Woh spaces jo har content line aur closing delimiter share karein. SqlBlock mein do lines aur closer ek line mein hain, isliye printed query mein leading spaces nahi. Jo line aur dayein ho woh extra spaces rakhti hai. Opening delimiter woh margin set nahi karta. Closer ko column 0 pe rakhna method body ki indentation string mein rakhta hai. Aam taur pe woh indent nahi hai jo aap chahte the. Us margin mein tabs aur spaces nahi milne chahiye.
:::

:::qa
println nahi, print kyun?
---
Block last content line ke baad newline se khatam hota hai. print woh string likhta hai aur rukta hai. println ek aur newline likhta. Output woh khaali line dikhata jo query mein nahi. Expected text select name hai, phir from card. JSON line ke liye wahi idea hai. Do SQL lines ke beech ki newline string ka character hai. print ne use nahi banaya.
:::

:::qa
Kya text block variables daalta hai?
---
Nahi. $name aur {name} characters hain. JSON sample {"name":"Meera"} isliye print karta hai kyunki woh characters source mein hain. Variable substitute nahi hua. Value bahar se concatenate karo. Ya string ke bagal mein pass karo. Student ka type kiya naam SQL block mein mat paste karo. Us naam mein quote query badal deta hai. Samples fixed literals hain. Unme input nahi hai.
:::

:::qa
Yeh file se alag kaise hai?
---
Text block source hai. Class load hone pe woh String banta hai. Use badalna recompile karna hai. File chapter ki file working directory mein bytes hain. Files.writeString se likhi jaati hain. readString ya BufferedReader se padhi jaati hain. Jo note user save kare woh file mein hai. Jo query program hamesha chalaye woh block mein reh sakti hai. Block immutable hai, jaise koi bhi String.
:::

:::qa
Teen quotes aur newline kyun?
---
""" block shuru karta hai. Uske baad ka line break content shuru karta hai. Closing """ use khatam karta hai. Ek quote ordinary string hai. Woh \n ke bina lines pe nahi fail sakti. Block isliye hai taaki query query jaisi dikhe. Escapes tab bhi chalte hain jab quote ya continued line chahiye. JSON sample ko escape nahi chahiye. Andar ke quotes delimiter nahi hain. Delimiter apni line pe teen quotes hain.
:::
