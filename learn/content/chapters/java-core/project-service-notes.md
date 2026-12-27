---
title: "Project: Service notes"
slug: project-service-notes
section: java-core
description: Record file mein likha jata hai aur wapas padha jata hai. Do threads ek locked counter mein jodti hain. Print tab hota hai jab dono khatam ho jaayein.
tags: [project, records, files, threads]
template: concept
---

## Why it matters

Asli backend services mein koi ek feature akela kaam nahi karta. Ek hi request mein aap incoming data ko immutable `record` mein rakhte ho, `Files` se disk par ek line save karte ho, aur ek shared counter badhate ho jise multiple threads access kar rahi hoti hain—bina kisi race condition ke aur bina kisi aise absolute file path ke jo sirf aapke laptop par chale. Yeh mini-project teeno cheezon ko ek saath jodd kar dikhata hai.

## Definition

Yeh project teen building blocks ko ek service story ke chhote, saaf programs mein milata hai: ek immutable `Note` record (`name` aur `fee`) jise compact constructor validate karta hai, ek relative file round-trip (`Path.of("notes.txt")`) jo `note.name() + "," + note.fee()` likhkar wapas padhta hai, aur ek `Desk` counter jise do threads notes process karte waqt `synchronized` lock ke andar badhati hain. Main thread `desk.total()` print karne se pehle dono threads par `join()` call karta hai taaki note count hamesha `2` hi aaye.

## How it works

### Record ko relative file mein likhna aur wapas padhna

`record Note(String name, int fee)` hamara immutable data carrier hai. Jab aap `new Note("Meera", 40)` banate ho, to `note.name()` `"Meera"` deta hai aur `note.toString()` `Note[name=Meera, fee=40]` print karta hai. Ismein koi setters nahi hote—agar baad mein fee badalni ho, to purana object mutate karne ke bajaye naya `Note` banaya jaata hai.

Note save karne ke liye `Files.writeString(Path.of("notes.txt"), note.name() + "," + note.fee() + "\n")` current working directory mein `"Meera,40\n"` likh deta hai. Humne `/Users/...` jaisa absolute path kyun nahi liya? Kyunki absolute path kisi teammate ki machine ya CI server par turant fail ho jaata hai. `writeString` aur `readString` dono file ko andar se khud kholkar band kar dete hain, isliye ek chhoti line ke liye `BufferedReader` ya `close()` likhne ki zaroorat nahi—bas `main` par `throws Exception` laga do taaki checked `IOException` handle ho jaaye. Dhyan dena ki `System.out.print` `"Meera,40\n"` ko bina extra blank line jode print karta hai, aur `System.out.println(note)` uske theek neeche record print kar deta hai.

### Shared counter ko lock karna aur `join` se intezaar karna

Doosre program mein do worker threads ek hi `Desk` object par ek-ek `Note` record karti hain (`desk.record(...)`). `Desk` ke andar `synchronized void record(...)` `total = total + 1` karta hai taaki processed notes count hon. Yahan `synchronized` lagana itna zaroori kyun hai? Kyunki bytecode mein `total = total + 1` ek step nahi, teen steps hain: `total` padho, `1` jodo, aur wapas likho. Agar `desk` par lock na ho, to dono threads ek hi waqt par `0` padhengi aur dono `1` likhkar ek update kha jaayengi!

`a.start()` aur `b.start()` sirf threads ko schedule karte hain—agar `main` intezaar na kare, to woh aage badhkar `0` ya `1` print kar sakta hai. `a.join()` aur `b.join()` `main` ko tab tak rokte hain jab tak dono threads `record()` poora na kar lein, isliye `desk.total()` pakka `2` print karta hai. File persistence aur concurrent note counter ko alag chhote programs mein rakhne se har responsibility saaf aur samajhne mein aasaan rehti hai.

| | record | file | synchronized desk |
| --- | --- | --- | --- |
| Kya hai | Naam aur fee, immutable | Disk pe naam | Counter jise do threads update karein |
| Syntax | `record Note(String name, int fee)` | `Files.writeString` aur `readString` | `synchronized void record(...)` |
| Kab use karo | Note jo print aur compare karo | Line jo method ke baad bhi rahe | Do `record` calls jo dono ginen |
| Speed ya memory | Ek chhota object | Ek line ke bytes | Ek lock, desk |
| Common pitfall | Setter dhoondhna | Absolute path | join se pehle total print karna |

Har tool apni jagah bilkul fit baithta hai: `record` immutable data rakhta hai, `Files` ek-line ki I/O sambhalta hai, aur `synchronized` method ek shared `int` ko bachata hai (ek akela integer ke liye `ConcurrentHashMap` lagana faltu complexity hoti).

## Example

### Sab mila kar ek service flow kaise banta hai

Neeche ke dono programs ek hi chhoti backend service ke do layers hain:
1. **Data + storage (`ServiceNotes`):** immutable `record` mein note banata hai aur `Files.writeString` / `Files.readString` se disk par save aur read karta hai.
2. **Concurrency guard (counter):** shared request count ko `synchronized` method mein protect karta hai taaki do worker threads ke writes kabhi ek-doosre ko overwrite na karein.

Pehle file aur record, phir counter. Output dekhne se pehle khud trace karo.

```java ServiceNotes.java run
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;

public class ServiceNotes {
    public static void main(String[] args) throws Exception {
        // the note (name and fee) goes to disk, the record stays in memory
        Note note = new Note("Meera", 40);
        Path path = Path.of("notes.txt");
        Files.writeString(path, note.name() + "," + note.fee() + "\n", StandardCharsets.UTF_8);
        System.out.print(Files.readString(path, StandardCharsets.UTF_8));
        System.out.println(note);
    }
}

record Note(String name, int fee) {
    Note {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("name cannot be blank");
        }
        if (fee < 0) {
            throw new IllegalArgumentException("fee cannot be negative");
        }
    }
}
```

**Expected output**

```output
Meera,40
Note[name=Meera, fee=40]
```

```java NoteCount.java run
public class NoteCount {
    public static void main(String[] args) throws Exception {
        // two threads each record one processed note; both finish before print
        Desk desk = new Desk();
        Thread a = new Thread(() -> desk.record(new Note("Meera", 40)));
        Thread b = new Thread(() -> desk.record(new Note("Raj", 60)));
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(desk.total());
    }

    record Note(String name, int fee) {
        Note {
            if (name == null || name.isBlank()) {
                throw new IllegalArgumentException("name cannot be blank");
            }
            if (fee < 0) {
                throw new IllegalArgumentException("fee cannot be negative");
            }
        }
    }
}

class Desk {
    private int total;
    synchronized void record(NoteCount.Note note) { total = total + 1; }
    int total() { return total; }
}
```

**Expected output**

```output
2
```

Ab verify karo ki compact constructor galat input (`null`, negative fee) ko disk par save hone se pehle hi reject kar deta hai.

```java InvalidNoteDemo.java run
public class InvalidNoteDemo {
    public static void main(String[] args) {
        // compact constructor blocks null/blank name and negative fee
        try {
            new Note(null, -500);
        } catch (IllegalArgumentException e) {
            System.out.println("Rejected: " + e.getMessage());
        }
    }

    record Note(String name, int fee) {
        Note {
            if (name == null || name.isBlank()) {
                throw new IllegalArgumentException("name cannot be blank");
            }
            if (fee < 0) {
                throw new IllegalArgumentException("fee cannot be negative");
            }
        }
    }
}
```

**Expected output**

```output
Rejected: name cannot be blank
```

### Khud try karo

Do threads ek desk pe `synchronized record` call karti hain, phir dono join hoti hain. `total()` kya hai?

:::answer
`2`. Har `record` call desk ke lock ke andar field ko ek se badhata hai taaki koi update miss na ho, aur `join` ensure karta hai ki `main` dono threads ke khatam hone ke baad hi print kare.
:::

## Common mistakes

- `Note` mein setter lagane ki koshish karna—records immutable hote hain, isliye value badalne par naya `Note` banao.
- `a.join()` aur `b.join()` se pehle hi `desk.total()` print kar dena, jisse worker threads ke saath race hokar `0` ya `1` print ho sakta hai.
- Bina `synchronized` ke multiple threads se shared `int` badhana, jisme dono threads ek hi value padhkar ek doosre ka update overwrite kar deti hain.
- Relative `Path.of("notes.txt")` ke bajaye hardcoded absolute path use karna.
- Jab file mein pehle se `\n` likha ho tab `Files.readString(path)` par `println` call karna, jisse ek extra khaali line print hoti hai.

## Summary

- `Note[name=Meera, fee=40]` record ke generated `toString()` se aata hai, aur `note.name()` `"Meera"` deta hai.
- `Files.writeString` aur `Files.readString` relative path par file I/O saaf tareeke se karte hain bina koi stream khula chhode.
- `synchronized void record(...)` shared `Desk` ko lock karta hai taaki do concurrent increments kabhi ek na hon.
- `a.join()` aur `b.join()` `main` ko dono threads ke khatam hone tak rokte hain, jisse pakka `2` print hota hai.
- File round-trip aur threaded counter ko alag chhote programs mein rakhne se har example ek responsibility par focused rehta hai: disk I/O vs. thread synchronization.

## Practice

1. `new Note("Meera", 40)` `"Meera,40\n"` ke roop mein likha jata hai, `readString` se wapas padha jata hai, `print` se, phir record print hota hai. Do lines kya hain?

:::answer
`Meera,40`, phir `Note[name=Meera, fee=40]`. `writeString` naam, fee, aur newline store karta hai, `print` bina extra blank line ke use likhta hai, aur `println(note)` record ka generated `toString()` print karta hai.
:::

2. Do threads `desk.record(...)` se do notes record karti hain, dono start aur join hoti hain, aur `total()` print hota hai. Number kya hai? Method synchronized kyun hai?

:::answer
`2`. Har call ek jodti hai, `synchronized` poore read-modify-write ke liye desk ka lock pakadta hai taaki updates khoye na jaayein, aur `join` ensure karta hai ki `main` dono threads ke baad hi print kare.
:::

## Interview Q&A

:::qa
Note record kyun hai?
---
Yeh naam aur fee carry karta hai aur banne ke baad badalna nahi chahiye. Compiler constructor, `name()`, `fee()`, `equals`, `hashCode`, aur `toString` (`Note[name=Meera, fee=40]`) khud likhta hai. Mutable bean hota to memory aur disk file aapas mein alag ho sakte the.
:::

:::qa
File round-trip kya sabit karta hai?
---
Yeh sabit karta hai ki naam disk par likhkar wapas sahi salamat padha gaya: `readString` wahi characters deta hai jo `writeString` ne store kiye the, `\n` ke saath, aur relative `Path` har machine par chalta hai.
:::

:::qa
Print se pehle threads join kyun hoti hain?
---
`start()` tabhi return kar deta hai jab thread schedule ho jaati hai, `record()` khatam hone par nahi. Bina `join()` ke `main` worker threads ke poora hone se pehle hi `0` ya `1` print kar sakta hai.
:::

:::qa
ConcurrentHashMap nahi, synchronized kyun?
---
Shared state sirf ek akela `int` counter hai, key-value map nahi. Ek field par read-modify-write ko protect karne ke liye `Desk` par `synchronized` method sabse seedha aur sahi tool hai.
:::

:::qa
File persistence aur concurrent counting ko alag chhote programs mein kyun rakha hai?
---
Isliye nahi ki `join()` ke baad output interleave ho jaata—`main` dono threads ke khatam hone ka wait karta hai, isliye sequential output deterministic hota hai. Alag rakhne se har runnable example ek responsibility par focused rehta hai: disk I/O vs. thread synchronization.
:::

### Interview me ye bolo:

- "Immutable payloads ke liye `record`, safe IDs/counters ke liye `AtomicInteger`, aur clean branching ke liye `switch` expression modern Java service ka core combo hai."
- "Compact constructor mein validation rakhne se invalid data service ke andar ghusne se pehle hi ruk jaata hai."
- "`Files` API ke saath persistence ko business rules se alag rakhna code ko clean banata hai."
