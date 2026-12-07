---
title: File IO
slug: file-io
section: java-core
description: Path and Files, writing a small text file, and a missing file check.
tags: [files, nio, io]
---

## Why it matters

Abhishek, revision ka ek chhota note disk pe rakhna hai. Do lines: `java` aur `sql`. Program band hone ke baad bhi woh text file mein rehna chahiye. Abhi tak ke programs sirf screen pe likhte the. File ka matlab hai bytes kisi path pe hon. Path woh naam hai jahan aap un bytes ko dhoondhoge. Naam hone se bytes apne aap nahi ban jaate.

Is chapter mein teen sawal hain. `Path` aur `Files` purane file handle se kaise alag hain? Chhoti file ko `writeString` aur `readString` kaise likhte aur padhte hain? Missing file `exists` pe false kyun deti hai, aur `IOException` ko chhupana kyun bura hai?

Do program hain. Pehla `note.txt` likhta hai, wahi text padh kar screen pe deta hai, aur `true` print karta hai kyunki file ban chuki hai. Doosra ek aisa naam dekhta hai jo kisi ne likha hi nahi, aur `false` print karta hai. `main` pe `throws Exception` pehli file mein hai. Woh lesson ke liye theek hai. Asli app exception ko pakad kar batati hai ki note save nahi hua.

## Definition

Path ek location hai. Files operations ki class hai: write, read, aur exists. Paths.get ya Path.of Path banata hai. Missing file read ko NoSuchFileException throw karwati hai. exists throw karne ki jagah false lautaata hai. try-with-resources stream ko band karta hai chahe body safal ho ya throw kare. Yahan ke samples current directory use karte hain.

## Example

Brute force byte array use karta hai aur stream close karna bhoolta hai. Better step Files.write aur Files.readString hain, jo aapke liye kholte aur band karte hain. Optimal check us read se pehle jo throw na kare, Files.exists hai. try-with-resources optimal hai jab aap khud stream pakde ho. Missing-file exception pakad kar aage badhna tabhi sahi hai jab absence normal jawab ho.

#### 1.1 Modern NIO.2

Import do hain: `java.nio.file.Files` aur `java.nio.file.Path`. Poora naam likh kar bhi chalega. Import file ko padhne layak rakhta hai. `java.io` ke `FileReader` ko is chapter ke run program mein nahi laaya. Jab line se padhna ho, tab reader aata hai, aur uske saath band karne ka rule.

#### 1.2 A path is not the bytes

`readString` bytes ko `String` banata hai. File na ho to yeh method `NoSuchFileException` deta hai, jo `IOException` ki family mein hai. Isliye "pehle path bana, phir padh lo" kaafi nahi. Path hamesha ban sakta hai. Padhna tab hi chalega jab file ho, ya jab aap exception sambhalo.

Do alag sawal hain. Kya naam disk pe maujood hai? Uske liye `exists`. Andar ka text kya hai? Uske liye read, jab aapko text chahiye aur file honi chahiye. Missing file wala program sirf pehla sawal poochta hai. Note wala program likhta hai, phir padhta hai, phir pehla sawal poochta hai. Likhne ke baad jawab `true` hai.

#### 2.1 writeString and readString

`Files.writeString(path, "java\nsql\n")` poori string disk pe likh deta hai. File na ho to banata hai. File pehle se ho to uska purana text hata kar yeh naya text rakh deta hai. Andar do lines hain kyunki `\n` newline hai. Pehle `java`, phir line khatam, phir `sql`, phir line khatam. Ant ki newline string ka hissa hai.

```java NoteFile.java run
import java.nio.file.Files;
import java.nio.file.Path;

public class NoteFile {
    public static void main(String[] args) throws Exception {
        Path path = Path.of("note.txt");
        // Two lines of revision, then read them back
        Files.writeString(path, "java\nsql\n");
        String text = Files.readString(path);
        System.out.print(text);
        System.out.println(Files.exists(path));
    }
}
```

**Expected output**

```output
java
sql
true
```

```bash
javac NoteFile.java
java NoteFile
```

Experiment ke baad `note.txt` aap delete kar sakte ho. Program use delete nahi karta. Delete karna ho to woh alag call hai, is lesson ke output ka hissa nahi.

#### 2.2 try-with-resources for a Reader

`writeString` aur `readString` file kholte hain, kaam karte hain, aur return se pehle band kar dete hain. Aapke haath mein reader nahi rehta. Isliye in do calls pe aapko `close` dikhai nahi deta. Method ke andar woh ho jaata hai.

Shape yeh hai. Yeh run program nahi hai. Yeh woh form hai jab ek line padhni ho.

```text
try (BufferedReader reader = Files.newBufferedReader(path)) {
    String line = reader.readLine();
}
```

#### 3.1 exists

`Files.exists(path)` poochta hai ki yeh path is waqt ek maujood file hai ya nahi. `no-such-note.txt` is program ne kabhi likha nahi. Jawab `false` hai. Exception nahi aati. Yeh method missing ko normal jawab maanta hai, error nahi. Isliye `MissingFile` ke `main` pe `throws` nahi hai. `exists` missing file pe checked exception nahi phenkta.

```java MissingFile.java run
import java.nio.file.Files;
import java.nio.file.Path;

public class MissingFile {
    public static void main(String[] args) {
        // This path was never written
        Path path = Path.of("no-such-note.txt");
        System.out.println(Files.exists(path));
    }
}
```

**Expected output**

```output
false
```

Agar aap pehle se us naam ki file bana chuke ho usi folder mein, to yeh line `true` ho sakti hai. Lesson ka output `false` tab hai jab woh naam maujood na ho. Test se pehle us naam ko mat banao. `NoteFile` `note.txt` banata hai, `no-such-note.txt` nahi. Dono naam alag hain. Ek ka `true` doosre ko `true` nahi karta.

`NoteFile` write ke baad `exists` isliye `true` hai kyunki write usi path pe ho chuka hai. `MissingFile` write karta hi nahi. Dono programs ka farak yahi hai.

#### 3.2 Do not hide IOException

> Yaad rakho: Path sirf pata hai, bytes write se aate hain. IOException ko khaali catch mein mat chhupana. Lesson ki main throws laga sakti hai. Asli app error pakad kar batati hai.

Permission aur missing alag hain. Missing pe `exists` false de sakta hai. Permission pe read exception de sakta hai chahe naam maujood ho. Dono ko ek `if` se mat nibaah dena. `exists` false ho to file nahi bani. Exception aaye to kaam adhoora chhoot gaya, use dikhao.

## Dry run

NoteFile java print karta hai. File likhi gayi aur phir padhi gayi, aur java woh text hai ya extension jo program ne print ki. Code mein path dekho aur woh bytes jo likhe gaye. MissingFile false print karta hai. exists false tha, isliye program ne read try nahi kiya. Us path pe read false print karne ki jagah throw karta.

## Common mistakes

- Aise path ko padhna jo missing ho sakta hai aur exception ko normal 'nahi hai' jawab banana.
- Relative path jo us folder pe depend kare jahan se aapne java chalaya. Sample ka folder working directory hai.
- Stream khol kar close se pehle return. try-with-resources har exit pe band karta hai.
- Bina charset text likhna aur phir doosre se padhna. Jab text pure ASCII na ho to UTF-8 bolo.

## Summary

- **1. Path and Files.** `java.nio.file` wala package NIO.2 kehte hain.
- **2. Write and read.** `Files.writeString(path, "java\nsql\n")` poori string disk pe likh deta hai.
- **3. Missing files.** `Files.exists(path)` poochta hai ki yeh path is waqt ek maujood file hai ya nahi.
- Path sirf pata hai, bytes write se aate hain. IOException ko khaali catch mein mat chhupana. Lesson ki main throws laga sakti hai. Asli app error pakad kar batati hai.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `Path.of("note.txt")` file kab banata hai? Kab nahi? Working directory ka matlab kya hai?

:::answer
**Jawab:** `Path.of("note.txt")` file nahi banata. Woh sirf `Path` banata hai, naam store karta hai. Bytes tab aate hain jab koi likhe, jaise `Files.writeString`. Working directory woh folder hai jahan se JVM start hua. Relative path usi folder se judta hai. `Path` pata hai.

```java PathOnlyAnswer.java run
import java.nio.file.Files;
import java.nio.file.Path;

public class PathOnlyAnswer {
    public static void main(String[] args) throws Exception {
        Path path = Path.of("scratch-note.txt");
        // Path.of only stores the name. The file appears at writeString.
        System.out.println(Files.exists(path));
        System.out.println(path.isAbsolute());
        System.out.println(path.getFileName());
        Files.writeString(path, "hi\n");
        System.out.println(Files.exists(path));
    }
}
```

```output
false
false
scratch-note.txt
true
```
:::

2. `writeString` purani file hone pe naya text kaise rakhta hai? String ke ant ki newline output mein kya karti hai?

:::answer
**Jawab:** `writeString` naya text is tarah rakhta hai ki poori file badal deta hai. Purane bytes append nahi hote, hat jaate hain. String `"java\nsql\n"` ke ant ki newline asli character hai, isliye agla print `sql` se chipakta nahi, agli line pe shuru hota hai.

```java WriteReplaceAnswer.java run
import java.nio.file.Files;
import java.nio.file.Path;

public class WriteReplaceAnswer {
    public static void main(String[] args) throws Exception {
        Path path = Path.of("twice.txt");
        Files.writeString(path, "old\n");
        Files.writeString(path, "java\nsql\n");
        // The second write replaces the whole file. The string ends with a newline.
        System.out.print(Files.readString(path));
        System.out.println("END");
    }
}
```

```output
java
sql
END
```
:::

3. `print(text)` aur `println(text)` is note pe alag screen kyun dete? `true` file ke andar likhta hai ya screen pe?

:::answer
**Jawab:** `print(text)` characters likh kar ruk jaata hai. `println(text)` wahi characters likhta hai aur ek extra newline laga deta hai. Is note ke ant mein newline pehle se hai, isliye `println` ek khaali line bana deta hai. `true` screen pe `Files.exists` ka jawab hai.

```java PrintVsPrintlnAnswer.java run
import java.nio.file.Files;
import java.nio.file.Path;

public class PrintVsPrintlnAnswer {
    public static void main(String[] args) throws Exception {
        Path path = Path.of("screen-note.txt");
        Files.writeString(path, "java\nsql\n");
        String text = Files.readString(path);
        System.out.print(text);
        System.out.println("MARKER");
        System.out.println(text);
        System.out.println("MARKER");
        // exists is a screen answer. The letters t-r-u-e are not in the file.
        System.out.println(Files.exists(path));
        System.out.println(Files.readString(path).contains("true"));
    }
}
```

```output
java
sql
MARKER
java
sql

MARKER
true
false
```
:::

## Interview Q&A

:::qa
Path aur file ke bytes mein farak kya hai?
---
`Path` location ka naam hai. `Path.of("note.txt")` object bana deta hai chahe disk pe file na ho. Bytes tab aate hain jab write safal ho. `readString` un bytes ko text banata hai. Bina write ke read missing file pe exception deta hai. `exists` bytes nahi laata. Woh poochta hai naam maujood hai ya nahi.
:::

:::qa
NIO.2 purane File se kya badalta hai?
---
Naya code `java.nio.file.Path` aur `Files` use karta hai. Naam alag hai, kaam `Files` ke static methods mein hai: `writeString`, `readString`, `exists`. Purani `java.io.File` purane code mein milegi. Naya note usi se shuru mat karo. `Files` ke kai methods `IOException` throw karte hain, jo checked hai. `NoteFile` use `main` ke `throws Exception` se aage badalta hai.
:::

:::qa
writeString aur readString kis kaam ke liye hain?
---
Chhoti poori file ke liye. `writeString` string likh deta hai, file na ho to banata hai, ho to purana text hata deta hai. `readString` poori file ek `String` mein laata hai, UTF-8 se. Do lines `java` aur `sql` iske liye theek hain. Badi log isme mat daalo. Poori file memory mein aa jaati hai.
:::

:::qa
try-with-resources Reader ke liye kyun hai?
---
`writeString` aur `readString` khud kholte aur band karte hain. Aapke paas `close` nahi bachta. `BufferedReader` aap khud pakadte ho. Use band na karo to file lock reh sakti hai. Exception aaye to last line wala `close` chhoot sakta hai. `try` ke bracket mein reader likhte ho. Block khatam hone pe ya exception pe `close` hota hai.
:::

:::qa
exists missing file pe exception kyun nahi deta?
---
`exists` ka kaam haan ya naa batana hai. `no-such-note.txt` na ho to `false` sahi jawab hai, error nahi. Isliye `MissingFile` mein `throws` nahi hai. `readString` usi path pe `NoSuchFileException` dega, kyunki use text chahiye aur text hai nahi. `exists` ke baad turant read ko pakka mat samajhna. Beech mein file hatt sakti hai.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [File I/O](https://docs.oracle.com/javase/tutorial/essential/io/index.html)
2. [The path class](https://docs.oracle.com/javase/tutorial/essential/io/path.html)
3. [Files](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Files.html)
4. [Path](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/Path.html)
5. [Creating and reading](https://docs.oracle.com/javase/tutorial/essential/io/file.html)
6. [Try-with-resources](https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html)
