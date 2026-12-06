---
title: File IO
slug: file-io
section: java-core
description: Path and Files, writing a small text file, and a missing file check.
tags: [files, nio, io]
---

## Introduction

Abhishek, revision ka ek chhota note disk pe rakhna hai. Do lines: `java` aur `sql`. Program band hone ke baad bhi woh text file mein rehna chahiye. Abhi tak ke programs sirf screen pe likhte the. File ka matlab hai bytes kisi path pe hon. Path woh naam hai jahan aap un bytes ko dhoondhoge. Naam hone se bytes apne aap nahi ban jaate.

Is chapter mein teen sawal hain. `Path` aur `Files` purane file handle se kaise alag hain? Chhoti file ko `writeString` aur `readString` kaise likhte aur padhte hain? Missing file `exists` pe false kyun deti hai, aur `IOException` ko chhupana kyun bura hai?

Do program hain. Pehla `note.txt` likhta hai, wahi text padh kar screen pe deta hai, aur `true` print karta hai kyunki file ban chuki hai. Doosra ek aisa naam dekhta hai jo kisi ne likha hi nahi, aur `false` print karta hai. `main` pe `throws Exception` pehli file mein hai. Woh lesson ke liye theek hai. Asli app exception ko pakad kar batati hai ki note save nahi hua.

Backend mein export, log, aur config file yahi se aate hain. Chhoti file seedhi methods se chal jaati hai. Badi file ko line se padhna padta hai, aur khula reader band karna padta hai. Yahan dono aadatein hain: pehle chhoti file, phir band karne ka rule.

## 1. Path and Files

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: trade note ka path alag rakhe aur bytes tab likhe jab save sach mein ho.
en: Swiggy keeps a trade-note path separate from the bytes and write those bytes only when the save succeeds. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Path then bytes
subtitle: Jaise Swiggy trade note ka pata alag rakhe
nodes: Path | Write | Bytes
captions: note.txt | save | text on disk
pill: ok | path is not the file
step: 1. Naam banao | Path.of file khud nahi banata | focus: 0
step: 3. Bytes likho | Write ke baad hi note disk pe hota hai | focus: 2
step: 2. Write | "Path then bytes" mein Write Path aur Bytes ke beech hai. Neeche likha "save" batata hai ki is stop pe kya dekhna hai: Write ka matlab yahan save hai. | focus: 1
:::

### 1.1 Modern NIO.2

:::steps
title: Modern NIO.2
subtitle: Jaise Modern NIO.2 ko chhote example se trace karo
nodes: java.nio.file | Path | Files | java.io.File
captions: shuru | check | result | edge
pill: ok | trace
step: 1. java.nio.file | wala package NIO.2 kehte hain. | focus: 0
step: 2. Path | us location pe kaam karne wale static methods hain: likho, padho, hai ya nahi. | focus: 1
step: 3. Files | Purani ab bhi language mein hai. | focus: 2
step: 4. java.io.File | Purana code usse milta rahega. | focus: 3
:::

`java.nio.file` wala package NIO.2 kehte hain. `Path` location hai. `Files` us location pe kaam karne wale static methods hain: likho, padho, hai ya nahi. Purani `java.io.File` ab bhi language mein hai. Purana code usse milta rahega. Naya code `Path` aur `Files` se likho. `File` ek hi type mein naam aur kai operations mila deti thi. Naya design naam ko `Path` rakhta hai aur kaam ko `Files` pe.

`Path.of("note.txt")` ek path banata hai. Yeh call file nahi banati. Yeh call disk pe kuch nahi likhti. Yeh sirf ek object hai jiske paas woh relative naam hai. Relative ka matlab: naam current working directory se judta hai. Woh directory woh folder hai jahan se aap `java NoteFile` chalate ho. Source code jis folder mein hai, wahan file banegi hi, yeh zaroori nahi. Aap home se command chalaoge to `note.txt` home mein banegi. Jis folder mein aap file dekhna chahte ho, wahan se chalao.

`Files` ke methods aksar `IOException` throw karte hain. Yeh checked exception hai. Compiler aapse kehta hai: pakdo, ya `throws` se aage badhao. `NoteFile` ka `main` `throws Exception` likhta hai. `Exception` us `IOException` ko dhak leti hai. Chhoti file ke liye yeh theek hai. Program fail hoga to stack terminal pe dikhega. Asli app is throws ko user tak nahi le jaati. Woh baat section 3 mein hai.

Import do hain: `java.nio.file.Files` aur `java.nio.file.Path`. Poora naam likh kar bhi chalega. Import file ko padhne layak rakhta hai. `java.io` ke `FileReader` ko is chapter ke run program mein nahi laaya. Jab line se padhna ho, tab reader aata hai, aur uske saath band karne ka rule.

### 1.2 A path is not the bytes

Path ek pata hai. Andar ka text us pata mein apne aap nahi pada hota. `Path.of("no-such-note.txt")` ek bilkul theek path hai. Us naam ki file na ho tab bhi path object ban jaata hai. Bytes tab aate hain jab koi `writeString` ya koi aur write kare. Bytes tab tak nahi hain jab tak write safal na ho. `exists` pata poochta hai: is waqt kya wahan file hai? Woh bytes nahi laata.

`readString` bytes ko `String` banata hai. File na ho to yeh method `NoSuchFileException` deta hai, jo `IOException` ki family mein hai. Isliye "pehle path bana, phir padh lo" kaafi nahi. Path hamesha ban sakta hai. Padhna tab hi chalega jab file ho, ya jab aap exception sambhalo.

Do alag sawal hain. Kya naam disk pe maujood hai? Uske liye `exists`. Andar ka text kya hai? Uske liye read, jab aapko text chahiye aur file honi chahiye. Missing file wala program sirf pehla sawal poochta hai. Note wala program likhta hai, phir padhta hai, phir pehla sawal poochta hai. Likhne ke baad jawab `true` hai.

Text ka encoding `writeString` aur `readString` mein UTF-8 hai, jab tak aap alag charset na do. `java` aur `sql` ASCII mein hain, UTF-8 unhe waisa hi rakhta hai. Hindi akshar baad mein isi encoding pe theek rahenge. Abhi do English words hain. Dono methods ko alag charset mat de dena, warna padhne pe text bigad sakta hai. Sample default pe hai, dono taraf UTF-8.

## 2. Write and read

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: chhota trade note writeString se likhe aur wahi text readString se wapas padhe.
en: Netflix writes a short trade note with writeString and read the same text back with readString. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Save a trade note
subtitle: Jaise Netflix ek note file mein likhe
nodes: Note | File | Read
captions: two lines | note.txt | same text
pill: ok | written
step: 1. Note likho | java aur sql disk pe chale jaate hain | focus: 0
step: 2. Wapas padho | Screen wahi text dikhati hai aur exists true hai | focus: 1
step: 3. Read | "Save a trade note" mein Read aakhri stop hai, File ke baad. Neeche likha "same text" batata hai ki is stop pe kya dekhna hai: Read ka matlab yahan same text hai. | focus: 2
:::

### 2.1 writeString and readString

:::steps
title: writeString and readString
subtitle: Jaise writeString and readString ko chhote example se trace karo
nodes: Files.writeString(path, "jav | \n | java | sql
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Files.writeString(path, "jav | poori string disk pe likh deta hai. | focus: 0
step: 2. \n | File na ho to banata hai. | focus: 1
step: 3. java | File pehle se ho to uska purana text hata kar yeh naya text rakh deta hai. | focus: 2
step: 4. sql | Andar do lines hain kyunki newline hai. | focus: 3
:::

`Files.writeString(path, "java\nsql\n")` poori string disk pe likh deta hai. File na ho to banata hai. File pehle se ho to uska purana text hata kar yeh naya text rakh deta hai. Andar do lines hain kyunki `\n` newline hai. Pehle `java`, phir line khatam, phir `sql`, phir line khatam. Ant ki newline string ka hissa hai.

`Files.readString(path)` wahi characters wapas `String` mein lata hai, ant ki newline ke saath. Yeh method chhoti file ke liye hai. Poori file memory mein aa jaati hai. Revision ka do-line note theek hai. Ek badi log file, sau megabyte, is tarike se mat padhna. Uske liye line ka loop hota hai, reader ke saath. Yahan note chhota hai, isliye ek string kaafi hai.

`System.out.print(text)` extra newline nahi jodta. `println` jodta. Text mein ant ki newline pehle se hai, isliye `sql` ke baad cursor agle line pe hai. Phir `println(Files.exists(path))` us line pe `true` likhta hai. Agar aap `println(text)` kar dete, to text ki newline ke baad `println` ek aur khaali line de deta, aur `true` uske baad aata. Sample `print` isliye hai taaki `true` seedha `sql` ke agle line pe ho.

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

Screen pe pehli line `java` hai, doosri `sql` hai, teesri `true` hai. `true` file ke text ka hissa nahi hai. Woh `exists` ka jawab hai, write ke baad. Disk pe `note.txt` mein sirf `java`, newline, `sql`, newline hai. File us folder mein milegi jahan se aapne `java NoteFile` chalaya. Dobara chalaoge to wahi text overwrite hoga. Output phir wahi teen lines rahenge.

```bash
javac NoteFile.java
java NoteFile
```

Experiment ke baad `note.txt` aap delete kar sakte ho. Program use delete nahi karta. Delete karna ho to woh alag call hai, is lesson ke output ka hissa nahi.

### 2.2 try-with-resources for a Reader

`writeString` aur `readString` file kholte hain, kaam karte hain, aur return se pehle band kar dete hain. Aapke haath mein reader nahi rehta. Isliye in do calls pe aapko `close` dikhai nahi deta. Method ke andar woh ho jaata hai.

Jab aap line se padhna chahein, aap `BufferedReader` maangte ho. `Files.newBufferedReader(path)` reader deta hai. Woh file ko khula rakhta hai jab tak `close` na ho. Bhool gaye to file lock rehti hai, aur doosra program use overwrite na kar paaye. Exception beech mein aaye to bhi close hona chahiye. `try-with-resources` yahi karta hai. Resource ko `try` ke bracket mein likhte ho. Block khatam ho, ya exception bahar aaye, `close` chalega.

Shape yeh hai. Yeh run program nahi hai. Yeh woh form hai jab ek line padhni ho.

```text
try (BufferedReader reader = Files.newBufferedReader(path)) {
    String line = reader.readLine();
}
```

`readLine` ek line deta hai, ant ki newline hata kar. Aur line na ho to `null` deta hai. Poori file ke liye loop tab tak chalta hai jab tak `null` na aaye. Sample yeh loop nahi chalaata, kyunki `readString` do lines ek saath laata hai. Jab note bada ho, tab reader aur yeh `try` use karna. Bracket ke bina reader kholna aur `close` ko last line pe chhod dena kamzor hai. Exception us last line se pehle nikal gayi to `close` hoga hi nahi. `try-with-resources` us bhool ko compiler ke structure se kam karta hai.

`try` ke bracket mein kai resources ho sakte hain, semicolon se alag. Band hona ulta order mein hota hai: jo last khula, woh pehle band. Is note ko ek reader kaafi hai. Yaad yeh rakho ki jo cheez `Closeable` ho, use is form mein kholo jab aap use khud pakadte ho. `writeString` aapke liye khol aur band kar deta hai, isliye `NoteFile` mein `try` dikhai nahi deta.

## 3. Missing files

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: missing trade note pe exists se false dekhe aur IOException ko chhupaye nahi.
en: IRCTC treats a missing trade note as exists false and still surface an IOException instead of hiding it. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Missing note
subtitle: Jaise IRCTC gayab note ko false maane
nodes: Name | Exists | Result
captions: never written | check | false
pill: warn | file missing
step: 1. Naam poochho | Path ban sakta hai bina file ke | focus: 0
step: 2. Jawab false | exists exception nahi deta | focus: 1
step: 3. Result | "Missing note" mein Result aakhri stop hai, Exists ke baad. Neeche likha "false" batata hai ki is stop pe kya dekhna hai: Result ka matlab yahan false hai. | focus: 2
:::

### 3.1 exists

:::steps
title: exists
subtitle: Jaise exists ko chhote example se trace karo
nodes: Files.exists(path) | no-such-note.txt | false | MissingFile
captions: shuru | check | result | edge
pill: ok | trace
step: 1. Files.exists(path) | poochta hai ki yeh path is waqt ek maujood file hai ya nahi. | focus: 0
step: 2. no-such-note.txt | is program ne kabhi likha nahi. | focus: 1
step: 3. false | Yeh method missing ko normal jawab maanta hai, error nahi. | focus: 2
step: 4. MissingFile | missing file pe checked exception nahi phenkta. | focus: 3
:::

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

`exists` ke turant baad `readString` karna ek race chhodta hai. Beech mein koi file delete kar de to read phir bhi fail hoga. Chhoti script mein yeh door ki baat hai. Phir bhi `exists` ko "ab padhna pakka safe hai" mat samajhna. `exists` ka matlab hai: is pal pe naam maujood hai. Read alag call hai. Sirf jaanch karni ho, jaise config optional hai, to `exists` sahi sawal hai. Text chahiye hi chahiye, to read karo aur missing ko exception se sambhalo.

`NoteFile` write ke baad `exists` isliye `true` hai kyunki write usi path pe ho chuka hai. `MissingFile` write karta hi nahi. Dono programs ka farak yahi hai.

### 3.2 Do not hide IOException

:::steps
title: Do not hide IOException
subtitle: Jaise Do not hide IOException ko chhote example se trace karo
nodes: writeString | readString | IOException | catch
captions: shuru | check | result | edge
pill: ok | trace
step: 1. writeString | Disk full ho, folder permission na de, path ek directory ho file ki jagah, ya file beech mein gayab ho jaaye. | focus: 0
step: 2. readString | Use khaali mein mat daalo. | focus: 1
step: 3. IOException | Khaali catch ka matlab hai: humne error dekha aur chup ho gaye. | focus: 2
step: 4. catch | Caller sochta hai note save ho gaya. | focus: 3
:::

`writeString` aur `readString` fail ho sakte hain. Disk full ho, folder permission na de, path ek directory ho file ki jagah, ya file beech mein gayab ho jaaye. Tab `IOException` aati hai. Use khaali `catch` mein mat daalo. Khaali catch ka matlab hai: humne error dekha aur chup ho gaye. Caller sochta hai note save ho gaya. Disk pe kuch nahi hai. Yeh bug shant rehta hai aur baad mein bada hota hai.

Lesson ka `main` `throws Exception` rakhta hai. Compiler khush, aur fail hone pe JVM stack trace chhap deta hai. Aap seekh rahe ho, stack aapko line dikhata hai. Yeh asli app ka shape nahi hai. Asli app `IOException` pakadti hai, log mein wajah likhti hai, aur user ko bolti hai ki note save nahi hua. Success ka message tab print hota hai jab write return kar chuka ho, exception ke bina. `catch` ke andar kaam hona chahiye: log, message, ya aage throw. Khaali block kaam nahi hai.

`throws Exception` bahut bada jaal hai. Usme har checked exception chhip sakti hai, `IOException` ke alawa bhi. Chhoti `main` pe yeh theek hai, kyunki poora program wahi method hai. Ek service method pe `throws Exception` mat chhod dena. Wahan `throws IOException` zyada sach bolta hai, ya `catch` usi jagah hai jahan aap user ko jawab dete ho. Sample pehla raasta dikhata hai: declare karo, chhupao mat.

> Yaad rakho: Path sirf pata hai, bytes write se aate hain. IOException ko khaali catch mein mat chhupana. Lesson ki main throws laga sakti hai. Asli app error pakad kar batati hai.

Permission aur missing alag hain. Missing pe `exists` false de sakta hai. Permission pe read exception de sakta hai chahe naam maujood ho. Dono ko ek `if` se mat nibaah dena. `exists` false ho to file nahi bani. Exception aaye to kaam adhoora chhoot gaya, use dikhao.

## Summary

- **1. Path and Files.** `java.nio.file` wala package NIO.2 kehte hain.
- **2. Write and read.** `Files.writeString(path, "java\nsql\n")` poori string disk pe likh deta hai.
- **3. Missing files.** `Files.exists(path)` poochta hai ki yeh path is waqt ek maujood file hai ya nahi.
- Path sirf pata hai, bytes write se aate hain. IOException ko khaali catch mein mat chhupana. Lesson ki main throws laga sakti hai. Asli app error pakad kar batati hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `Path.of("note.txt")` file kab banata hai? Kab nahi? Working directory ka matlab kya hai?

:::answer
**Jawab:** `Path.of("note.txt")` file nahi banata. Woh sirf `Path` banata hai, naam store karta hai. Bytes tab aate hain jab koi likhe, jaise `Files.writeString`. Working directory woh folder hai jahan se JVM start hua. Relative path usi folder se judta hai.

`Path` pata hai. `Files.exists` poochta hai is waqt us pate pe file hai ya nahi.

`Path.of("scratch-note.txt")` relative naam rakhta hai, likhta kuch nahi. Pehli line `exists` se `false`. Doosri line `isAbsolute()` se `false`, naam root pe nahi, working directory pe latka hai. Teesri line file ka naam `scratch-note.txt`. `writeString` phir `hi` aur newline likhta hai, chauthi line `true`.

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

**Edges:** Write se pehle path sirf naam hai, bytes nahi. Ek `writeString` ek file banata hai. Yahan `null` naam nahi diya; `Path.of` ko asli string chahiye. `exists` ki had agla pal hai: beech mein koi file hata de to baad ka `readString` phir bhi fail ho sakta hai.
:::

2. `writeString` purani file hone pe naya text kaise rakhta hai? String ke ant ki newline output mein kya karti hai?

:::answer
**Jawab:** `writeString` naya text is tarah rakhta hai ki poori file badal deta hai. Purane bytes append nahi hote, hat jaate hain. String `"java\nsql\n"` ke ant ki newline asli character hai, isliye agla print `sql` se chipakta nahi, agli line pe shuru hota hai.

Overwrite ka matlab naya string hi poori file hai.

Pehla `writeString` `old` aur newline rakhta hai. Doosra `writeString` `java`, newline, `sql`, newline rakhta hai. `readString` sirf doosra string laata hai. `print` use likhta hai. Ant mein newline pehle se hai, isliye `END` apni line pe aata hai. Screen `java`, phir `sql`, phir `END`. File mein `END` nahi hai.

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

**Edges:** Pehli write missing file bana deti hai. Ek purani file extend nahi hoti, replace hoti hai. Khaali string likhoge to file khaali rahegi aur `END` pehli line pe chipkega. Had ant ki newline hai: hata doge to `END` `sql` ke saath jud jaayega.
:::

3. `print(text)` aur `println(text)` is note pe alag screen kyun dete? `true` file ke andar likhta hai ya screen pe?

:::answer
**Jawab:** `print(text)` characters likh kar ruk jaata hai. `println(text)` wahi characters likhta hai aur ek extra newline laga deta hai. Is note ke ant mein newline pehle se hai, isliye `println` ek khaali line bana deta hai. `true` screen pe `Files.exists` ka jawab hai. File ke andar woh character nahi likha jaata.

`text` disk se padha hua string hai: `java`, newline, `sql`, newline.

`print(text)` `java`, newline, `sql`, newline likhta hai, cursor agli line pe hai, tab pehla `MARKER` aata hai. `println(text)` note dubara likhta hai aur ek newline aur laga deta hai, isliye doosre `MARKER` se pehle khaali line dikhti hai. `exists` `true` hai kyunki write ho chuka hai. `contains("true")` `false` hai kyunki file mein sirf note hai.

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

**Edges:** File ki ek ant newline kaafi hai ki `print` ke baad `MARKER` apni line pe aaye. Khaali file mein note ki koi line nahi hoti, aur `""` likhne ke baad bhi `exists` `true` ho sakta hai. Screen ka `true` file ka hissa nahi. Had yeh hai: jo string pehle se newline pe khatam ho, uspe `println` khaali line de deta hai.
:::

4. `writeString` reader kyun nahi maangta, aur `BufferedReader` `try-with-resources` kyun maangta hai?

:::answer
**Jawab:** `writeString` reader nahi maangta, kyunki woh file kholta hai, likhta hai, aur return se pehle band kar deta hai. `newBufferedReader` wala `BufferedReader` tab tak khula rehta hai jab tak `close` na ho, isliye `try-with-resources` chahiye. Block khatam ho ya exception bahar nikle, `close` chalega.

`try-with-resources` ka matlab resource `try` ke bracket mein likha hai. `readLine` ek line deta hai, newline hata kar, aur line na bache to `null`.

`writeString` `java\nsql\n` rakhta hai, us call pe `main` ke haath mein reader nahi. `try` ke andar pehla `readLine` `java` likhta hai, doosra `sql`, teesra `null` hai isliye teesri line `true`. Block khatam, reader band. Doosri file `""` hai, usme line nahi, pehla `readLine` `null`, aakhri line `true`.

```java ReaderCloseAnswer.java run
import java.io.BufferedReader;
import java.nio.file.Files;
import java.nio.file.Path;

public class ReaderCloseAnswer {
    public static void main(String[] args) throws Exception {
        Path path = Path.of("lines.txt");
        Files.writeString(path, "java\nsql\n");
        try (BufferedReader reader = Files.newBufferedReader(path)) {
            // readLine drops the newline and returns null when the file is finished
            System.out.println(reader.readLine());
            System.out.println(reader.readLine());
            System.out.println(reader.readLine() == null);
        }
        Path empty = Path.of("empty.txt");
        Files.writeString(empty, "");
        try (BufferedReader reader = Files.newBufferedReader(empty)) {
            System.out.println(reader.readLine() == null);
        }
    }
}
```

```output
java
sql
true
true
```

**Edges:** Khaali file pe pehla `readLine` `null` deta hai. Ek line pehle woh line aayegi, phir `null`. Yeh run `null` reader nahi kholta. Had yeh hai: `newBufferedReader` kholo aur `close` baad ki line pe chhod do, beech ki exception `close` ko chhod degi. `try` wala roop use nahi chhodta.
:::

5. `MissingFile` exception kyun nahi deta? `readString` usi missing path pe kya karega?

:::answer
**Jawab:** `MissingFile` exception nahi deta, kyunki `Files.exists` missing path ko ordinary jawab `false` maanta hai. Usi path pe `readString` `NoSuchFileException` deta hai, jo `IOException` ki family hai, kyunki bytes maange gaye aur wahin nahi the.

`exists` haan ya na ka sawal hai. `readString` text ki demand hai. Naam gayab ho to "na" mil sakta hai, bytes phir bhi nahi milte.

`Path.of("no-such-note.txt")` naam rakhta hai. Program use likhta nahi. `exists` `false` likhta hai, throw nahi karta. `readString` fail hota hai, `NoSuchFileException` wala catch chalta hai, doosri line `NoSuchFileException`. `read-ok` print nahi hota.

```java MissingExistsAnswer.java run
import java.nio.file.Files;
import java.nio.file.NoSuchFileException;
import java.nio.file.Path;

public class MissingExistsAnswer {
    public static void main(String[] args) {
        Path path = Path.of("no-such-note.txt");
        // exists treats a missing name as false. readString treats it as a failure.
        System.out.println(Files.exists(path));
        try {
            Files.readString(path);
            System.out.println("read-ok");
        } catch (NoSuchFileException ex) {
            System.out.println("NoSuchFileException");
        } catch (Exception ex) {
            System.out.println(ex.getClass().getSimpleName());
        }
    }
}
```

```output
false
NoSuchFileException
```

**Edges:** Missing path `exists` ke liye `false` hai, exception nahi. Usi naam ki ek file bana doge to `exists` `true` hoga. Yahan `null` path nahi diya. Had `readString` hai jab text zaroori ho: gayab hona `NoSuchFileException` ban jaata hai, aur khaali `catch` us failure ko chhupaye nahi.
:::

6. Khaali `catch` note save ko jhoot kaise banata hai? `throws Exception` lesson ki `main` pe theek kyun hai aur service method pe dhyaan kyun maangta hai?

:::answer
**Jawab:** Khaali `catch` note save ko jhoot bana deta hai, kyunki write throw karne ke baad bhi word `saved` wahi pada rehta hai. Caller success sunta hai. Disk pe note nahi hota. Lesson ki `main` pe `throws Exception` theek hai, kyunki wahi poora program hai aur fail hone pe stack trace dikhta hai. Service method ko zyada dhyaan chahiye: `throws IOException` likho, ya wahi catch karo jahan wajah log ho aur user ko pata chale save nahi hua.

Khaali `catch` woh handler hai jo exception dekh kar kuch karta hi nahi.

`createDirectory` `not-a-file` ko folder banata hai. Folder pe `writeString` `IOException` deta hai. Pehla `catch` khaali hai, `status` `"saved"` rehta hai. Pehli do lines `saved` aur `false` hain, kyunki directory pe `isRegularFile` false hai. Doosri koshish `catch` ke andar `honest` ko `not-saved` karti hai, teesri line sach bolti hai.

```java EmptyCatchAnswer.java run
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class EmptyCatchAnswer {
    public static void main(String[] args) throws Exception {
        Path path = Path.of("not-a-file");
        Files.createDirectory(path);
        String status = "saved";
        try {
            Files.writeString(path, "note");
        } catch (IOException ex) {
            // Empty catch keeps the success word even though the write failed
        }
        System.out.println(status);
        System.out.println(Files.isRegularFile(path));
        String honest = "saved";
        try {
            Files.writeString(path, "note");
        } catch (IOException ex) {
            honest = "not-saved";
        }
        System.out.println(honest);
    }
}
```

```output
saved
false
not-saved
```

**Edges:** Ek fail write success nahi keh sakti. Jo file sach mein likh gayi, woh saved keh sakti hai. Catch ke andar `null` log ho aur agli line saved kahe, to woh bhi jhoot hai. `throws Exception` ki had service method hai: caller ko pata nahi chalta kaun si checked failure sambhalni hai. Lesson ki `main` pe yahi chauda `throws` sirf shortcut hai taaki stack trace dikhe.
:::

## Assignment

Ek chhota note likho, do lines, apne do topics ke naam. `Path.of` se relative naam do, `writeString` se likho, `readString` se padho, aur `print` se wahi text screen pe do taaki extra khaali line na aaye. Uske baad `exists` print karo. `main` pe `throws Exception` rakh sakte ho. File us folder mein dekho jahan se `java` command chali. Doosri baar chala kar dekho text overwrite hota hai, screen phir wahi rehti hai.

Doosri file mein ek aisa naam lo jo aapne banaya na ho. Sirf `exists` print karo. `false` aana chahiye. Us missing naam pe `readString` tabhi lagana jab aap exception dekhna chahte ho. Assignment ki final file mein woh call mat chhodo agar aap `false` wali line chahte ho. `try-with-resources` ko ek alag trial mein try karo: ek line `readLine` se padho aur `try` ke bracket mein reader rakho. Jo trial output badal de use final file mein mat rakhna jab tak aap expected lines khud na likh lo.

Khaali `catch` mat likhna. Agar `catch` likho to usme kam se kam exception ka message print ho. Bonus: comment mein ek line likho ki service mein aap user ko kya dikhaoge jab disk note save na kar paaye. `java.util.Date` yahan nahi aata. Path aur bytes alag rakho.

## Q&A

:::qa
Path aur file ke bytes mein farak kya hai?
---
`Path` location ka naam hai. `Path.of("note.txt")` object bana deta hai chahe disk pe file na ho. Bytes tab aate hain jab write safal ho. `readString` un bytes ko text banata hai. Bina write ke read missing file pe exception deta hai.

`exists` bytes nahi laata. Woh poochta hai naam maujood hai ya nahi. Missing pe `false` aata hai, exception nahi. Do sawal alag rakho: kya file hai, aur andar kya likha hai. Path dono sawalon se pehle ban sakta hai.
:::

:::qa
NIO.2 purane File se kya badalta hai?
---
Naya code `java.nio.file.Path` aur `Files` use karta hai. Naam alag hai, kaam `Files` ke static methods mein hai: `writeString`, `readString`, `exists`. Purani `java.io.File` purane code mein milegi. Naya note usi se shuru mat karo.

`Files` ke kai methods `IOException` throw karte hain, jo checked hai. `NoteFile` use `main` ke `throws Exception` se aage badalta hai. Yeh lesson ke liye theek hai. Working directory woh folder hai jahan se program chalta hai, hamesha source ka folder nahi. `note.txt` wahi banegi.
:::

:::qa
writeString aur readString kis kaam ke liye hain?
---
Chhoti poori file ke liye. `writeString` string likh deta hai, file na ho to banata hai, ho to purana text hata deta hai. `readString` poori file ek `String` mein laata hai, UTF-8 se. Do lines `java` aur `sql` iske liye theek hain.

Badi log isme mat daalo. Poori file memory mein aa jaati hai. Badi file line se padho, reader se. `print` isliye hai kyunki string ke ant mein newline pehle se hai. `println(text)` ek extra khaali line de deta. `true` screen pe hai, file ke text mein nahi.
:::

:::qa
try-with-resources Reader ke liye kyun hai?
---
`writeString` aur `readString` khud kholte aur band karte hain. Aapke paas `close` nahi bachta. `BufferedReader` aap khud pakadte ho. Use band na karo to file lock reh sakti hai. Exception aaye to last line wala `close` chhoot sakta hai.

`try` ke bracket mein reader likhte ho. Block khatam hone pe ya exception pe `close` hota hai. `readLine` ek line deta hai aur ant pe `null`. Is chapter ka run program yeh loop nahi chalaata, kyunki note `readString` se poora aa jaata hai. Jab aap reader kholo, tab yeh `try` use karo.
:::

:::qa
exists missing file pe exception kyun nahi deta?
---
`exists` ka kaam haan ya naa batana hai. `no-such-note.txt` na ho to `false` sahi jawab hai, error nahi. Isliye `MissingFile` mein `throws` nahi hai. `readString` usi path pe `NoSuchFileException` dega, kyunki use text chahiye aur text hai nahi.

`exists` ke baad turant read ko pakka mat samajhna. Beech mein file hatt sakti hai. Sirf jaanch karni ho to `exists` kaafi hai. Text zaroori ho to read karo aur exception ko us jagah sambhalo jahan aap use dikha sako. `note.txt` ka `true` doosre naam ko `true` nahi karta.
:::

:::qa
IOException ko khaali catch mein kyun nahi daalna chahiye?
---
Khaali catch error ko dekhta hai aur chup ho jaata hai. Aap success print kar doge jab disk pe note hai hi nahi. Bug baad mein milta hai. Catch ke andar log likho, user ko bolo save nahi hua, ya exception ko aage throw karo. Khaali block inme se kuch nahi karta.

Lesson ki `main` `throws Exception` rakh sakti hai. Fail hone pe stack dikhta hai, chhupta nahi. Asli app har method pe itna bada `throws` mat de. Wahan `IOException` pakdo jahan user ko jawab dena hai, ya `throws IOException` se sach bolo. Chhupana alag hai, declare karna alag.
:::
