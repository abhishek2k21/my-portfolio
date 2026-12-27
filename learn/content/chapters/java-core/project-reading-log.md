---
title: "Project: Reading log"
slug: project-reading-log
section: java-core
description: Titles file mein ek line pe likhe jaate hain aur list mein wapas padhe jaate hain. Title mile to yes, na mile to no.
tags: [project, files, list]
template: concept
---

## Why it matters

Jo `ArrayList` `main` khatam hote hi RAM se gayab ho jaaye, woh asli reading log nahi hai. Book titles ko save rakhne ke liye aapko unhein disk par ek file mein likhna hoga, wapas list mein padhna hoga, aur bina crash hue search karna hoga—chahe title mile ya na mile.

Yeh chhota project aapke padhe hue chaar core concepts—`ArrayList`, `StringBuilder`, `Path`/`Files`, aur try-with-resources ke saath `BufferedReader`—ko ek saath joddta hai. Interviews mein yahan do cheezein check hoti hain: kya aap early return par reader band karte ho, aur kya missing title ko bina exception feke cleanly handle karte ho.

## Definition

Reading log ek simple text file hai jismein har line par ek book title hota hai. Hamara program `StringBuilder` se lines jodta hai, `Files.writeString` se `books.txt` mein likhta hai, `BufferedReader` se wapas ek nayi list mein padhta hai, aur file mein search karke title milne par `"yes"` aur na milne par `"no"` return karta hai.

## How it works

### Pehle list ko disk par likhna, phir wapas padhna

Shuruat ek `ArrayList<String>` se hoti hai jismein `"Java"` aur `"Mess"` isi order mein hain. `Files.writeString` call karne se pehle hum loop mein `null` ya blank titles skip karte hain (taaki `"null"` ya khaali lines `books.txt` mein na likhi jaayein) aur valid titles ko `StringBuilder` se jodkar har ek ke baad `'\n'` lagate hain. Loop mein `String` par `+=` kyun nahi? Kyunki har iteration mein naya `String` copy banta hai, jabki `StringBuilder` ek hi buffer mein jod kar aakhir mein `"Java\nMess\n"` de deta hai.

Dhyan do ki humne `Path.of("books.txt")` relative path liya hai. Ismein kisi laptop ka `/Users/...` path hardcoded nahi hai, isliye yeh kisi bhi working directory ya temporary test folder mein aaram se chal jaata hai.

Wapas padhte waqt `Files.newBufferedReader(note)` ko try-with-resources mein rakhte hain. Har `readLine()` call aakhir ka `'\n'` hata kar seedha title deta hai—pehle `"Java"`, phir `"Mess"`, aur file khatam hone par `null`. `while (line != null)` loop `null` aane se pehle hi ruk jaata hai taaki `null` list mein na ghuse. Loop ke baad `back.get(0)` `"Java"` milta hai aur `back.size()` `2` aata hai—bilkul original list jaisa.

### Bina crash aur bina handle leak ke search karna

Ab `find(Path note, String want)` ko trace karo. Pehle yeh `want` validate karta hai: agar `want == null || want.isBlank()` ho, to turant `"no"` return kar deta hai. Warna try-with-resources mein `BufferedReader` kholta hai aur har non-null line ko `line.equals(want)` se check karta hai. Strings chapter yaad karo: text compare karne ke liye hamesha `.equals()` lagate hain, `==` nahi, kyunki `readLine()` heap par naya `String` object banata hai jiska reference string literal se match nahi karega.

Ab dekho yahan ek smart baat: jab `find(note, "Mess")` ko doosri line par `"Mess"` milta hai, to woh loop ke beech se hi `return "yes";` kar deta hai. Kya isse khula hua file handle leak ho jayega? Bilkul nahi—kyunki `reader` `try (...)` header mein declare hai, block se bahar nikalte hi Java apne aap `reader.close()` chala deta hai, chahe beech mein `return` hi kyun na hua ho. Aur jab `find(note, "Lab")` ko kuch nahi milta, to `readLine()` `null` deta hai, loop khatam hota hai, aur method `"no"` return karta hai. Title na milna ek normal result hai, koi exception nahi.

| | File | List | Search |
| --- | --- | --- | --- |
| Kya hai | Disk par ek line mein ek title | Memory mein working copy | Scan jo `yes` ya `no` de |
| Key call | `Files.writeString(note, body)` | `back.add(line)` | `line.equals(want)` |
| Lifecycle | Program band hone ke baad bhi rahe | Sirf RAM mein rehti hai | Pehli match ya EOF par ruke |
| Common pitfall | Machine-specific path hardcode karna | Titles ke beech `'\n'` bhoolna | `.equals()` ki jagah `==` lagana |

## Example

Do titles save karke pehla title aur count print karo, phir ek hit (`"Mess"`) aur ek miss (`"Lab"`) chalao.

```java ReadingLog.java run
import java.io.BufferedReader;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;

public class ReadingLog {
    public static void main(String[] args) throws Exception {
        // titles on disk, then a count
        Path note = Path.of("books.txt");
        ArrayList<String> titles = new ArrayList<String>();
        titles.add("Java");
        titles.add("Mess");
        StringBuilder body = new StringBuilder();
        for (String title : titles) {
            if (title == null || title.isBlank()) {
                continue; // skip null/blank titles so "null" is never written
            }
            body.append(title);
            body.append('\n');
        }
        Files.writeString(note, body.toString());
        ArrayList<String> back = new ArrayList<String>();
        try (BufferedReader reader = Files.newBufferedReader(note)) {
            String line = reader.readLine();
            while (line != null) {
                if (!line.isBlank()) {
                    back.add(line);
                }
                line = reader.readLine();
            }
        }
        System.out.println(back.get(0));
        System.out.println(back.size());
    }
}
```

**Expected output**

```output
Java
2
```

```java FindTitle.java run
import java.io.BufferedReader;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;

public class FindTitle {
    public static void main(String[] args) throws Exception {
        // build the file from the list, then search with null/blank validation
        Path note = Path.of("books.txt");
        ArrayList<String> titles = new ArrayList<String>();
        titles.add("Java");
        titles.add("Mess");
        StringBuilder body = new StringBuilder();
        for (String title : titles) {
            if (title != null && !title.isBlank()) {
                body.append(title).append('\n');
            }
        }
        Files.writeString(note, body.toString());
        System.out.println(find(note, "Mess"));
        System.out.println(find(note, "Lab"));
    }

    static String find(Path note, String want) throws Exception {
        if (want == null || want.isBlank()) {
            return "no";
        }
        try (BufferedReader reader = Files.newBufferedReader(note)) {
            String line = reader.readLine();
            while (line != null) {
                if (line.equals(want)) {
                    return "yes";
                }
                line = reader.readLine();
            }
        }
        return "no";
    }
}
```

**Expected output**

```output
yes
no
```

`ReadingLog` `"Java\nMess\n"` likhta hai aur `readLine()` har `'\n'` hata deta hai, isliye `back.get(0)` `"Java"` aur `back.size()` `2` aata hai. `FindTitle` mein `"Mess"` doosri line par match hokar turant `"yes"` return karta hai aur reader close ho jaata hai, jabki `"Lab"` `null` tak jaakar `"no"` return karta hai.

### Khud try karo

File mein `"Java\nMess\n"` rakha hai. `find(note, "Mess")` kya return karega, aur `find(note, "Lab")` kya return karega?

:::answer
`"yes"`, phir `"no"`. `equals` doosri line par `"Mess"` se match hokar turant return karta hai. `"Lab"` kisi line se match nahi hota, isliye loop `null` par khatam hota hai aur method `"no"` return karta hai. Missing title exception nahi hai, aur dono cases mein try-with-resources reader ko close kar deta hai.
:::

## Common mistakes

- File likhne se pehle hi use padhne ki koshish karna, jisse `NoSuchFileException` aa jaata hai.
- `StringBuilder` mein har title ke baad `'\n'` lagana bhoolna, jisse `"Java"` aur `"Mess"` milkar ek hi line `"JavaMess"` ban jaate hain aur size `1` ho jaata hai.
- `line != null` par loop rokne ke bajay `readLine()` ka aakhri `null` list mein daalna ya print kar dena.
- Titles ko `.equals()` ke bajay `==` se compare karna, jo text ke bajay memory reference check karta hai.
- `BufferedReader` ko bina try-with-resources ke kholna, jisse early `"yes"` return par file handle khula reh jaata hai.
- Relative `Path.of("books.txt")` ke bajay koi aisa absolute path likhna jo sirf aapke laptop par chalta ho.

## Summary

- `StringBuilder` `"Java"` aur `"Mess"` ko `'\n'` ke saath jodkar ek string banata hai jo `books.txt` mein likhi jaati hai.
- Try-with-resources mein `BufferedReader` se padhne par newlines hat jaati hain aur index `0` par `"Java"` ke saath size `2` milta hai.
- `ArrayList` use karne se titles ka wahi insertion aur file order bana rehta hai.
- `line.equals(want)` se search karne par `"Mess"` turant `"yes"` deta hai aur reader bhi cleanly band hota hai.
- `"Lab"` na milne par `"no"` return karna missing title ko normal lookup result ki tarah handle karta hai.

## Practice

1. Titles `"Java"` aur `"Mess"` har ek ke baad newline ke saath likhe jaate hain aur list mein wapas padhe jaate hain. `get(0)` kya hai? Size kya hai?

:::answer
`"Java"`, aur `2`. Builder har title aur newline append karta hai. `readLine` newline hataata hai aur loop `null` par rukta hai, isliye koi `null` element nahi aata. Order bilkul add karne ke order jaisa rehta hai.
:::

2. File mein `"Java"` aur `"Mess"` hain. `find` pehle `"Mess"` aur phir `"Lab"` dhoondhta hai. Do results kya honge?

:::answer
`"yes"`, phir `"no"`. `"Mess"` doosri line se equal hai, isliye method `"yes"` return karta hai. `"Lab"` kisi line se match nahi karta, isliye loop ke baad `"no"` return hota hai. Dono paths par reader close hota hai aur missing title throw nahi karta.
:::

## Interview Q&A

:::qa
List ko memory mein rakhne ke bajay file mein kyun likhte hain?
---
`main` return hote hi RAM wali `ArrayList` gayab ho jaati hai. `books.txt` mein likhne se titles disk par save rehte hain taaki baad mein `newBufferedReader` aur `readLine` unhein wapas laa sakein—`"Java"` aur count `2` ke saath.
:::

:::qa
`find` exception throw karne ke bajay `"no"` kyun return karta hai?
---
Log mein koi title na milna ek normal lookup result hai, koi I/O failure nahi. `readLine()` ke `null` aane par `"no"` return karne se caller ko har missing title par exception catch nahi karna padta.
:::

:::qa
File body banane ke liye `StringBuilder` kyun use kiya?
---
Har `append` ek hi reusable buffer mein likhta hai, jabki loop mein `String` par `+` karne se har baar naya object banta hai. Saath hi har title ke baad `'\n'` zaroori hai—warna `readLine()` sab ko ek hi line samjhega aur size `1` aayega.
:::

:::qa
Path ko relative kyun rakha gaya hai?
---
`Path.of("books.txt")` current working directory ke hisaab se resolve hota hai. Isse har run (chahe temporary test folder hi kyun na ho) mein file wahin banti aur padhi jaati hai, aur hardcoded home-folder paths par fail nahi hoti.
:::

:::qa
Jab `find` beech mein hi early return kar deta hai tab reader kaun band karta hai?
---
Try-with-resources. Kyunki `reader` `try (...)` header mein declare hota hai, block se bahar nikalte waqt Java apne aap `close()` chala deta hai—chahe loop ke andar se `"yes"` return hi kyun na hua ho.
:::

### Interview me ye bolo:

- "File read/write logic aur list search logic ko alag rakhne se code saaf aur easily testable rehta hai."
- "File se lines padhte waqt `.strip()` aur blank-line check lagane se trailing spaces search ko kharab nahi karte."
- "Tests aur demos mein temporary files use karke cleanup karna runs ko repeatable banata hai."
