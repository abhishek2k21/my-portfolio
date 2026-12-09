---
title: File I/O
slug: file-io
section: java-core
description: Path file ka naam hai. Files.writeString aur Files.readString poora text le jaate hain. BufferedReader ek line padhta hai aur try-with-resources use band karta hai.
tags: [path, files, bufferedreader]
template: concept
---

## Why it matters

Jo note sirf variable mein rehta hai, program khatam hote hi mar jata hai. Gate log ko disk pe baithna padta hai taaki agli run use padh sake. `java.nio.file` aaj ka tareeka hai: `Path` file ka naam hai, aur `Files` use padhta aur likhta hai. Interviewer chhoti text file ke liye `Path` aur `Files` chahta hai, haath se bana `FileInputStream` nahi, aur reader band hona chahiye. Asli job mein: `note.txt` mein ek line ki slip, phir do student ke naam ek-ek line padhna.

## Definition

`Path` file ya directory ka naam hai. Woh file ke bytes nahi hai. `Files.writeString` aur `Files.readString` chhoti poori text ek call mein copy karte hain. `Files.newBufferedReader` `BufferedReader` kholta hai jo har `readLine` pe ek line deta hai. Reader try-with-resources mein jaata hai taaki block khatam hone pe `close` chale.

Mess office ka labelled folder socho. Label `Path` hai. Andar ka kagaz text hai. Aap ya to poori sheet badalte ho, ya naam line by line padhte ho. Kaam khatam hone pe folder wapas rakhte ho. Label kagaz nahi hai.

Chhota example: `note.txt` mein `hello` likho aur wapas padho. Print `hello` hai.

## How it works

### Path aur poora text

`Path.of("note.txt")` working directory ke hisaab se relative path hai. Site har program ko apni temp directory mein chalati hai, isliye yeh file wahan banti hai aur aapke project ko nahi chhuhti. `Files.writeString(note, "hello")` file na ho to banata hai, ho to contents badal deta hai. `Files.readString(note)` poora text return karta hai. Print `hello` dikhata hai. Us string mein extra newline nahi, isliye jo line dikhti hai wahi shabd hai jo aapne likha.

Yeh methods `IOException` throw karti hain, jo checked hai. `main` `throws Exception` likhta hai. Yahan yeh allowed hai kyunki sample ka kaam file hai, naya catch nahi. Asli gate service catch karke failure record karti. Exceptions chapter `throw`, `throws`, aur try-with-resources pehle se sikha chuka hai.

`Path` `java.io.File` nahi hai. `File` purana type hai. Naya code `Path` use karta hai. Path absolute ho sakta hai, par yeh sample relative rehta hai taaki sirf temp directory badle. Jis program ka output milna chahiye usme machine-specific folder hard-code mat karo.

### Ek line ek baar

`"Meera\nRahul\n"` ke saath `Files.writeString` do lines store karta hai. `Files.newBufferedReader(note)` us path ke liye reader kholta hai. `try (BufferedReader reader = ...)` ke andar `readLine` ek line ka text newline ke bina return karta hai. Pehli call Meera hai. Doosri Rahul. Teesri call null deti, matlab aur lines nahi. Sample do pe rukta hai, isliye null print nahi hota.

Try-with-resources wahi form hai jo exceptions chapter se hai. Block khatam hone pe `close` chalta hai. Aap sirf close karne wala `finally` nahi likhte. `BufferedReader` `AutoCloseable` implement karta hai. Close uske neeche ka file channel bhi band karta hai. Jo reader din bhar ke loop mein khula reh jaaye, service ke handles khatam ho jaate hain.

`readLine` `Files.readString` nahi hai. Poori-string wali call chhoti note ke liye sahi hai. Reader tab sahi hai jab file lambi ho ya aap kuch lines ke baad rukna chahte ho. `Files.lines` lines ki stream deta hai. Streams ka chapter pehle aa chuka hoga jab yeh chapter uske baad aaye. Yeh chapter reader use karta hai taaki close code mein dikhe.

Ek hi path ko aise mat padho aur likho ki aadhi line pe depend karo. Yeh sample pehle likhta hai, phir padhta hai. Write method tab return karti hai jab bytes file ko de diye jaate hain. Teaching program ke liye itna kaafi hai. Production log flush ke baare mein bhi sochega aur do processes ke ek saath likhne ke baare mein bhi. Woh is chapter se aage hai.

| | Path | writeString / readString | BufferedReader |
| --- | --- | --- | --- |
| Kya hai | File ka naam | Ek call mein poora text | Har readLine pe ek line |
| Syntax | `Path.of("note.txt")` | `Files.writeString(note, "hello")` | `try (BufferedReader reader = Files.newBufferedReader(note))` |
| Kab use karo | Har file operation | Chhoti note | Naam ki list, lamba log |
| Speed ya memory | Chhota, sirf naam | Poori file ek string mein | Buffer, ek line ek baar |
| Common pitfall | Sochna ki Path bytes rakhta hai | Bade log pe use karna | Close bhoolna, ya aakhri line ke baad null print karna |

Kaun sa chunoon? File ka naam `Path` se do. Chhoti slip `writeString` aur `readString` hai. Line-wise list try-with-resources mein `BufferedReader` hai.

In `Files` methods ka default charset UTF-8 hai. Sample ke naam plain English hain, isliye bytes aur text milte hain. Jab tak file UTF-8 na ho, charset pass mat karo.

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

`note.txt` aur `lines.txt` alag naam hain, har program ki apni temp directory mein. `writeString` file ko replace karta hai. `readString` `hello` return karta hai, extra newline ke bina. Doosre program mein do `\n` text ko lines mein kaat te hain, aur `readLine` unhe hata deta hai. Try block reader band karta hai bhale kuch throw na ho. `main` `throws Exception` likhta hai taaki checked `IOException` ko jagah mile.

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
Path.of("note.txt") working directory ke against resolve hota hai. Is site pe har program apni temp directory mein chalta hai, isliye file wahan banti hai aur uske saath mit jaati hai. Home folder jaisa absolute path build machine pe fail hoga, jahan woh folder hai hi nahi. Relative naam sample ko imaan daar bhi rakhte hain: path woh naam hai jo aapne chuna, woh machine nahi jisme aap login ho.
:::
