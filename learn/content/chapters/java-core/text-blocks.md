---
title: Text blocks
slug: text-blocks
section: java-core
description: Teen quotes multi-line string rakhti hain. Incidental indent hatt jaati hai. Block phir bhi String hai, user input ka template nahi.
tags: [text-block, string, sql]
template: concept
---

## Why it matters

`\n` aur escaped quotes se likhi query padhna mushkil hai aur ginna aasaan nahi. Text block woh string hai jo woh line breaks rakhti hai jo aap dekhte ho. Interviewer teen quotes chahta hai, kaun si indent hatt-ti hai, aur yeh user ke naam ki jagah kyun nahi hai. Asli job mein: do line ka select `select name` aur `from card` print hota hai, leading spaces ke bina.

## Definition

Text block `"""` aur newline se shuru hota hai, aur `"""` pe khatam. Content `String` hai. Java incidental indent hataata hai, woh spaces jo har content line aur closing delimiter share karein. Escape sequences phir bhi chalti hain. Block format string nahi hai aur query builder nahi hai.

Card pe copy ki hui nazm socho jiska left margin kat diya gaya ho. Lines order mein rehti hain. Jo margin har line ne share kiya woh nazm ka hissa nahi. Jo naam student ne type kiya woh us nazm ki line nahi. Aap use ab bhi block ke bahar jodte ho ya bind karte ho.

Chhota example: jiski content lines `select name` aur `from card` hon, string ko `print` karne pe woh do lines aati hain.

## How it works

### Jo margin chala jata hai

Opening `"""` ke baad line break hona chahiye. Content agli line se shuru hota hai. Sample mein dono content lines aur closing `"""` utne hi spaces se indent hain, method body ki indent. Woh shared indent incidental hai. Woh hatt jaati hai. Printed lines mein leading spaces nahi. `System.out.print` use hota hai, `println` nahi, isliye akeli trailing newline woh hai jispe block khud khatam hota hai. Expected output do lines hain aur doosre println se extra khaali line nahi.

Jo line closing delimiter se zyada indent ho, woh extra spaces rakhti hai. `from card` `select name` se chaar spaces dayein hota to woh chaar rehte. Sample dono lines closing quotes se milata hai, isliye dono wahi margin khote hain. Us margin mein tabs aur spaces mat milao. Ginti nahi milegi, aur space bachega.

Result ordinary `String` hai. Aap use us method ko de sakte ho jo `String` le. `length` bache characters ginti hai, lines ke beech ki newline bhi. Sample text print karta hai, length nahi, kyunki lines woh hain jo aapko dekhni hain.

### Template nahi

Text block interpolate nahi karta. `$name` ya `{name}` woh characters hain, Meera ka naam nahi. Value chahiye to concatenate karo, ya woh method use karo jise aap pehle se bharosa karte ho. Student ke type kiye naam ko block mein mat jodo SQL banane ke liye. Naam mein quote query badal deta hai. Sample ki query mein koi input nahi. Woh fixed string hai.

Escape sequences phir bhi lagti hain. `\"` quote hai. Jo line `\` pe khatam ho woh aage jaati hai. Jab block ka maqsad escapes se bachna ho to inki kam zaroorat padti hai. JSON object `{"name":"Meera"}` ek content line pe fit hota hai. `print` se line woh object hai aur block ki apni trailing newline. Extra indent nahi.

Text block file nahi hai. File chapter bytes disk pe likhta hai. Block source code hai jo class load hone pe string banta hai. Query badalna program badalna hai. Jo note user save kare woh `Files.writeString` mein hai, har note ke liye naya text block nahi.

Opening delimiter ki position margin set nahi karti. Closing delimiter karti hai, sabse kam indent wali content line ke saath. Closing `"""` us indent pe rakho jo aap hatwana chahte ho. Use column 0 pe rakho to body ki indent string mein rehti hai, jo aam hairani hai. Samples closer ko content jitni indent pe rakhte hain.

| | text block | escaped string | file |
| --- | --- | --- | --- |
| Kya hai | Source mein multi-line String | `\n` wali ek line | Disk pe bytes |
| Syntax | `"""` phir lines phir `"""` | `"select name\n"` | `Files.writeString` |
| Kab use karo | Fixed query ya fixed JSON line | Chhota ek-line message | Note jo run ke baad bhi rahe |
| Speed ya memory | Ek String, indent compile time pe hatt-ti hai | Run time pe wahi String | Path aur read |
| Common pitfall | Yeh ummeed ki `$name` Meera ban jaaye | Chooka hua escape | Block ko saved file maan lena |

Kaun sa chunoon? Source mein fixed multi-line literal text block hai. User ki value uske bahar rehti hai. Saved note file hai. Ek line ka message normal string reh sakta hai.

Block phir bhi immutable hai, jaise har `String`. In samples mein `print` apni newline nahi jodta. `println` ek aur jodta, aur expected output khaali line dikhata. Programs `print` use karte hain.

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

Query ki dono content lines closing delimiter ki indent share karti hain, isliye margin hatt jata hai. `print` block ki newline rakhta hai aur apni nahi jodta. JSON line ek content line hai. Andar ke quotes ordinary characters hain kyunki woh closing delimiter nahi. Closing `"""` agli line pe hai. Kisi string mein student ka type kiya value nahi.

Khud try karo. Do content lines `select name` aur `from card` hain, closing `"""` se mili hui. Printed lines kya hain, aur kya woh spaces se shuru hoti hain?

:::answer
select name, phir from card. Shared indent hatt jaati hai, isliye leading spaces nahi. print block ki ending newline ke baad doosri newline nahi jodta. Jo line closer se aage indent ho woh extra spaces rakhti. Yeh query usse aage indent nahi hai.
:::

## Common mistakes

- Block ke andar `$name` se value ki ummeed.
- Closing `"""` ko column 0 pe rakhna aur output mein body ki indent reh jaana.
- Incidental margin mein tabs aur spaces milana.
- `println` use karke khaali line pe hairaan hona.
- User input ko SQL block mein jodna.
- Block ko aisi file maan lena jise agli run padh sake.

## Summary

- **Quotes.** `"""` apni line pe khulta hai aur apni line pe band hota hai.
- **Query.** Print `select name` phir `from card` hai, leading spaces ke bina.
- **Margin.** Closer ke saath shared indent hatt jaati hai.
- **JSON.** `{"name":"Meera"}` ek content line hai. Andar ke quotes rehte hain.
- **Fixed.** Type kiya naam interpolate nahi hota. User text block ke bahar rehta hai.

Aage sealed type un classes ka naam leta hai jo use implement kar sakti hain, aur switch har ek ko likh sakta hai.

## Practice

1. Text block jiski content `select name` aur `from card` ho, closing delimiter se mili hui, `print` se. Lines kya hain, aur leading spaces kyun nahi?

:::answer
select name, phir from card. Content aur closing """ ki shared indent incidental hai aur hatt jaati hai. print string ko jaisi hai waisi likhta hai, us newline ke saath jo block pehle se rakhta hai, aur doosri nahi jodta. println khaali line jodta. Opening """ ke baad newline hai, isliye content agli source line se shuru hota hai.
:::

2. Block jiski akeli content line `{"name":"Meera"}` ho. Kya print hota hai, aur kya `{name}` badalta hai?

:::answer
{"name":"Meera"}. Braces aur quotes characters hain. Text block interpolate nahi karta. Program mein kuch name ko variable se nahi badalta. Naam student se aaya hota to woh block ke bahar concatenate hota ya query parameter ke roop mein bind hota, SQL ya JSON mein paste nahi.
:::

## Interview Q&A

:::qa
Text block kaun si indent hatata hai?
---
Incidental indent: woh spaces jo har content line aur closing delimiter share karein. SqlBlock mein do lines aur closer ek line mein hain, isliye printed query mein leading spaces nahi. Jo line aur dayein ho woh extra spaces rakhti hai. Opening delimiter woh margin set nahi karta. Closer ko column 0 pe rakhna method body ki indentation string mein rakhta hai, jo aam taur pe woh nahi jo aap chahte the. Us margin mein tabs aur spaces nahi milne chahiye.
:::

:::qa
println nahi, print kyun?
---
Block last content line ke baad newline se khatam hota hai. print woh string likhta hai aur rukta hai. println ek aur newline likhta, aur output woh khaali line dikhata jo query mein nahi. Expected text select name, phir from card hai, aur JSON line ke liye wahi idea. Do SQL lines ke beech ki newline string ka character hai, print ne use nahi banaya.
:::

:::qa
Kya text block variables daalta hai?
---
Nahi. $name aur {name} characters hain. JSON sample {"name":"Meera"} isliye print karta hai kyunki woh characters source mein hain, isliye nahi ki variable substitute hua. Value concatenate karo, ya string ke bagal mein pass karo. Student ka type kiya naam SQL block mein mat paste karo. Us naam mein quote query badal deta. Samples fixed literals hain, unme input nahi.
:::

:::qa
Yeh file se alag kaise hai?
---
Text block source hai jo class load hone pe String banta hai. Use badalna recompile karna hai. File chapter ki file working directory mein bytes hain, Files.writeString se likhi aur readString ya BufferedReader se padhi. Jo note user save kare woh file mein hai. Jo query program hamesha chalaye woh block mein reh sakti hai. Block immutable hai, jaise koi bhi String.
:::

:::qa
Teen quotes aur newline kyun?
---
""" block shuru karta hai, aur uske baad ka line break content shuru karta hai. Closing """ use khatam karta hai. Ek quote ordinary string hai aur \n ke bina lines pe nahi fail sakti. Block isliye hai taaki query query jaisi dikhe. Escapes tab bhi chalte hain jab quote ya continued line chahiye, aur JSON sample ko escape nahi chahiye kyunki andar ke quotes delimiter nahi. Delimiter apni line pe teen quotes hain.
:::
