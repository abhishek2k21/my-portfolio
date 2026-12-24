---
title: File I/O
slug: file-io
section: java-core
description: Path file ka naam hai, Files poora text likhta aur padhta hai, aur BufferedReader ek line padhta hai.
tags: [path, files, bufferedreader]
template: concept
---

## Why it matters

Jo data sirf kisi variable mein rakha hota hai, woh program band hote hi khatam ho jata hai, jabki disk par save kiya gaya log agli baar program chalne par bhi mil jata hai. Java mein files ke saath kaam karne ka naya tareeka `java.nio.file` hai: `Path` file ka naam aur pata batata hai, aur `Files` use padhta aur likhta hai. Interview mein aapse chhoti text file ke liye `FileInputStream` ke bajaye `Path` aur `Files` ki ummeed ki jaati hai, aur yeh bhi ki aap reader ko sahi se band karein. Asli job mein aap `note.txt` mein ek chhoti slip likh kar, usme se student ke naam ek-ek line karke wapas padhenge.

## Definition

`Path` kisi file ya directory ke address ka naam hota hai, woh khud file ke bytes nahi hota. `Files.writeString` aur `Files.readString` ek hi call mein chhoti text file ko poora likh ya padh sakte hain, jabki `Files.newBufferedReader` ek `BufferedReader` kholta hai jo har `readLine` call par ek line deta hai. Is reader ko try-with-resources mein rakha jata hai taaki block khatam hote hi `close` apne aap chal jaaye. English mein ise file I/O kehte hain.

Chhota example: `note.txt` mein `hello` likhiye aur wapas padhiye, jisse `hello` print hota hai.

## How it works

### Path aur poora text

`Path.of("note.txt")` current working directory ke hisaab se ek relative path banata hai. Yeh site har program ko uski apni temporary directory mein chalati hai, isliye file wahin banti hai aur aapke project ko nahi chhuhti. `Files.writeString(note, "hello")` agar file nahi hai toh nayi bana deta hai aur agar pehle se hai toh uska content replace kar deta hai, aur `Files.readString(note)` poora text bina kisi extra newline ke wapas de deta hai.

Yeh `Files` methods `IOException` throw karte hain, jo ek checked exception hai. Yahan `main` par `throws Exception` likha gaya hai taaki example seedha file par focus kar sake, jabki ek asli service use catch karke log karti hai. `throw`, `throws`, aur try-with-resources aap exceptions chapter mein pehle hi padh chuke hain.

Dhyaan rakhein ki `Path` purane `java.io.File` ki jagah aaya hai, isliye naye code mein hamesha `Path` use karein. Path absolute bhi ho sakta hai, lekin hamare examples relative path use karte hain taaki kisi bhi machine ya temp directory par bina hard-coded folder ke output bilkul same aaye.

### Ek line ek baar

`"Meera\nRahul\n"` ke saath `Files.writeString` chalane par file mein do lines save hoti hain, aur `Files.newBufferedReader(note)` us path ke liye ek reader khol deta hai. `try (BufferedReader reader = ...)` ke andar `readLine()` har baar bina newline ke ek line deta hai: pehli call par `Meera`, doosri par `Rahul`, aur agar teesri call ki jaaye toh `null` milta hai jo batata hai ki file khatam ho gayi hai. Hamara sample do calls par ruk jata hai, isliye `null` print nahi hota.

Try-with-resources wahi pattern hai jo exceptions chapter mein tha: `BufferedReader` `AutoCloseable` ko implement karta hai, isliye block khatam hote hi `close()` apne aap chal jata hai aur neeche ka file handle bhi band ho jata hai—sirf band karne ke liye `finally` likhne ki zaroorat nahi. Agar koi service din bhar chalne wale loop mein readers khule chhod de, toh uske file handles khatam ho jaate hain.

Chhoti note ke liye `Files.readString` sahi rehta hai, jabki lambi log file ke liye ya kuch lines padh kar rukne ke liye `BufferedReader` behtar hai. `Files.lines` bhi lines ki ek stream deta hai (jo streams chapter mein aata hai), lekin yahan hum `BufferedReader` dikha rahe hain taaki reader ka band hona code mein saaf dikhe.

Ek hi file ko aise mat padhiye aur likhiye ki aadhi likhi line par depend karna pade. Yeh sample pehle likhna poora karta hai aur phir padhta hai, jo seekhne ke liye kaafi hai; production logs mein flush aur ek saath likhne wale do processes ka dhyaan rakhna padta hai, jo is chapter se aage ki baat hai.

| | Path | writeString / readString | BufferedReader |
| --- | --- | --- | --- |
| Kya hai | File ka naam | Ek call mein poora text | Har readLine pe ek line |
| Syntax | `Path.of("note.txt")` | `Files.writeString(note, "hello")` | `try (BufferedReader reader = Files.newBufferedReader(note))` |
| Kab use karo | Har file operation | Chhoti note | Naam ki list, lamba log |
| Speed ya memory | Chhota, sirf naam | Poori file ek string mein | Buffer, ek line ek baar |
| Common pitfall | Sochna ki Path bytes rakhta hai | Bade log pe use karna | Close bhoolna, ya aakhri line ke baad null print karna |

File ka naam `Path` se dein, chhoti slip ke liye `writeString` aur `readString` use karein, aur line-by-line padhne ke liye try-with-resources mein `BufferedReader` lagayein.

In `Files` methods ka default charset UTF-8 hota hai, isliye plain English text bina kisi alag charset argument ke bilkul sahi chalta hai.

## Example

Ek shabd ki file, phir do lines. Prints guess karo.

```java NoteFile.java run
import java.nio.file.Files;
import java.nio.file.Path;

public class NoteFile {
    public static void main(String[] args) throws Exception {
        // the file lives in this run's working directory
        Path note = Path.of("note.txt");
        Files.writeString(note, "hello");
        System.out.println(Files.readString(note));
    }
}
```

**Expected output**

```output
hello
```

```java LineRead.java run
import java.io.BufferedReader;
import java.nio.file.Files;
import java.nio.file.Path;

public class LineRead {
    public static void main(String[] args) throws Exception {
        // two lines, read one at a time
        Path note = Path.of("lines.txt");
        Files.writeString(note, "Meera\nRahul\n");
        try (BufferedReader reader = Files.newBufferedReader(note)) {
            System.out.println(reader.readLine());
            System.out.println(reader.readLine());
        }
    }
}
```

**Expected output**

```output
Meera
Rahul
```

`note.txt` aur `lines.txt` alag naam hain. Har program ki apni temp directory hoti hai. `writeString` file ko replace karta hai. `readString` `hello` return karta hai, extra newline ke bina. Doosre program mein do `\n` text ko lines mein kaat te hain. `readLine` unhe hata deta hai. Try block reader band karta hai bhale kuch throw na ho. `main` `throws Exception` likhta hai taaki checked `IOException` ko jagah mile.

Khud try karo. Do `readLine` calls ke baad teesri call kya deti, aur kya sample use print karta hai?

:::answer
null. Jab agli line na ho to readLine null return karta hai. Sample teesri baar call nahi karta, isliye null print nahi hota. Us null ko print karna ek aisi line jodta jo expected output mein nahi hai. Jo lines likhi hain, unhe padh kar ruko.
:::

## Common mistakes

- Naye code mein `java.io.File` use karna jab yeh chapter `Path` sikhata hai.
- Sochna ki `Path.of` file padh leta hai. Woh sirf naam banata hai.
- Aakhir ke baad `readLine` call karke null print karna.
- `BufferedReader` kholna aur kabhi band na karna.
- Multi-gigabyte log pe `readString`. Reader use karo.
- Absolute path jo ek laptop pe hai aur temp directory mein nahi.

## Summary

- **Path.** `Path.of("note.txt")` working directory mein file ka naam hai.
- **Poora text.** `writeString` `hello` rakhta hai. `readString` use print karta hai.
- **Lines.** `Meera\nRahul\n` do `readLine` calls se wapas aata hai.
- **Close.** try-with-resources `BufferedReader` band karta hai.
- **Checked.** `IOException` checked hai. Yeh `main` `throws Exception` likhta hai.

Aage ek chhota project reading log rakhta hai: titles disk pe, ek line ek, order mein wapas padhna.

## Practice

1. `Files.writeString(Path.of("note.txt"), "hello")` phir usi path pe `Files.readString`. Kya print hota hai?

:::answer
hello. writeString file ko us exact text se banata ya replace karta hai. readString wahi characters return karta hai. Argument mein extra newline nahi, isliye printed line ek shabd hai. Path working directory ke hisaab se relative hai, jo is run ke liye temp directory hai.
:::

2. File mein `Meera\nRahul\n` hai. try-with-resources ke andar do `readLine` calls. Kya print hota hai, aur reader kab band hota hai?

:::answer
Meera, phir Rahul. readLine newline hata deta hai. Reader tab band hota hai jab try block khatam hota hai, kyunki try-with-resources close call karta hai. Sirf close karne wala finally nahi chahiye. Teesri readLine null deti aur is print ka hissa nahi hai.
:::

## Interview Q&A

:::qa
Path aur file ke contents mein farak kya hai?
---
Path.of naam banata hai. Woh file nahi kholta aur bytes nahi rakhta. Files.writeString aur Files.readString woh calls hain jo disk ko chhu te hain. Path aisi file ki taraf ishara kar sakta hai jo abhi hai hi nahi. writeString use banata hai. Missing file pe readString IOException throw karta hai, khaas taur pe NoSuchFileException, jo IOException hai. Sample pehle likhta hai, isliye read ko text milta hai.
:::

:::qa
readString kab, aur BufferedReader kab?
---
readString chhoti note ke liye hai jise aap ek string chahte ho. hello file wahi case hai. BufferedReader line-wise text ke liye hai, ya aisi file ke liye jise ek saath load nahi karna chahiye. readLine line break ke bina ek line deta hai, aur aakhir mein null. Files.lines lines ki stream hai aur stream chapter ke saath hai. Yeh chapter reader dikhata hai taaki close page pe ho.
:::

:::qa
Reader try-with-resources mein kyun hai?
---
Exceptions chapter ne yeh form har AutoCloseable ke liye sikhaya. BufferedReader ek hai. Close tab chalta hai jab block khatam hota hai, normal path pe bhi aur throw pe bhi. Sirf close call karne wala finally usi idea ki purani spelling hai. Band na hua reader file handle pakde rehta hai. Jo service har request pe ek khole aur close bhool jaaye, aakhir mein fail hoti hai. Sample ka block chhota hai aur phir bhi yeh form use karta hai, taaki aadat dikhe.
:::

:::qa
main Exception throw kyun karta hai?
---
writeString, readString, aur newBufferedReader checked IOException throw karte hain. Kisi ko use catch karna hai ya declare karna hai. Sample main pe throws Exception likhta hai taaki chapter path aur lines pe focus kare. Service catch karti, log karti, aur decide karti ki retry karna hai ya nahi. Khali catch se exception nigal lena missing file chhupa deta. Exceptions chapter woh galti pehle se cover kar chuka hai.
:::

:::qa
Path relative kyun hai?
---
Path.of("note.txt") working directory ke against resolve hota hai. Is site pe har program apni temp directory mein chalta hai, isliye file wahan banti hai aur uske saath mit jaati hai. Home folder jaisa absolute path build machine pe fail hoga, jahan woh folder hai hi nahi. Relative naam sample ko seedha rakhte hain. Path woh naam hai jo aapne chuna, woh machine nahi jisme aap login ho.
:::
