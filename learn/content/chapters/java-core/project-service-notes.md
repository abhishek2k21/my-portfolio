---
title: "Project: Service notes"
slug: project-service-notes
section: java-core
description: Record file mein likha jata hai aur wapas padha jata hai. Do threads ek locked counter mein jodti hain, aur print tab tak rukta hai jab tak dono khatam na hon.
tags: [project, records, files, threads]
template: concept
---

## Why it matters

Service note ek value hai, ek file, aur ek count jise ek se zyada thread update kar sake. Inmein se har ek ka chapter tha. Yeh project unhe ek jagah rakhta hai, race ke bina aur aise path ke bina jo sirf ek laptop pe ho. Interviewer record ka `toString` chahta hai, `Files` se round trip, aur total se pehle `synchronized` aur `join`. Asli job mein: Meera ki 40 wali note store hoti hai aur print hoti hai, aur do adds 2 pe khatam hote hain.

## Definition

Service note record hai jisme naam aur fee hain. Program naam file mein likhta hai aur wapas padhta hai, phir record print karta hai. Desk notes ko synchronized method se ginti hai. Do threads woh method call karti hain, dono join hoti hain, aur total ek baar print hota hai.

Mess counter ki kitaab aur uske bagal ki tally socho. Kitaab Meera ki line rakhti hai. Tally tabhi badalti hai jab ek insaan pencil pakde. Aap tally tab padhte ho jab dono pencil rakh chuke hon.

Chhota example: file Meera print karti hai, aur record `Note[name=Meera, fee=40]` print karta hai.

## How it works

### Note aur file

`record Note(String name, int fee)` records chapter ka carrier hai. `new Note("Meera", 40)` dono components store karta hai. `name()` Meera hai. `toString` `Note[name=Meera, fee=40]` hai. Setter nahi hai. Alag fee naya record hota.

`Files.writeString` `note.name()` aur newline `Path.of("notes.txt")` pe rakhta hai. `Files.readString` woh text return karta hai, newline ke saath. `System.out.print` use likhta hai, isliye line Meera hai aur cursor agli line pe hai. `System.out.println(note)` phir record ka text print karta hai. Do lines disk se naam hain aur memory se record. Woh milte hain kyunki file `name()` se bhari thi.

Path relative hai. Run ki temp directory file rakhti hai. `main` `throws Exception` likhta hai kyunki file methods checked `IOException` throw karti hain. Yahan reader nahi chahiye. Note ek chhoti string hai, jo file chapter ka `readString` case hai. Lamba log `BufferedReader` use karta. Yeh note ek line hai.

### Locked tally

`Desk.add` `synchronized` ke andar `total = total + 1` karta hai. Do threads `new Thread(desk::add)` hain. Method reference bound form hai. Dono threads ek desk share karti hain, isliye ek lock share karti hain. `start` unhe schedule karta hai. Har ek pe `join` tab tak rukta hai jab tak woh `add` return na kare. Print dono join ke baad hai, isliye woh 2 hai. `synchronized` ke bina dono threads 0 padh sakti hain aur dono 1 likh sakti hain. `join` ke bina print kisi add se pehle chal sakta hai. Sample dono use karta hai.

Yeh pool nahi hai. Concurrency chapter ka pool `Future` return karta hai. Yahan har thread khud add hai, aur result field hai, main pe ek baar padha. `ConcurrentHashMap` ek integer ke liye galat tool hai. Increment ke ird-gird lock multithreading chapter ka tool hai.

Do programs alag hain. File program thread start nahi karta. Tally program disk ko nahi chhuta. Asli service dono ek process mein karti. Unhe alag rakhna har output ko stable rakhta hai: "Meera" count ke saath interleave nahi hota. Tally ki aakhri line ek number hai.

Note ke components pe `final` record ka rule hai, `finally` nahi, aur `finalize` nahi. Is project mein kuch `finalize` call nahi karta. File `writeString` aur `readString` khud band karte hain. Koi reader khula nahi bachta.

| | record | file | synchronized desk |
| --- | --- | --- | --- |
| Kya hai | Naam aur fee, immutable | Disk pe naam | Counter jise do threads update karein |
| Syntax | `record Note(String name, int fee)` | `Files.writeString` aur `readString` | `synchronized void add()` |
| Kab use karo | Note jo print aur compare karo | Line jo method ke baad bhi rahe | Do adds jo dono ginen |
| Speed ya memory | Ek chhota object | Ek line ke bytes | Ek lock, desk |
| Common pitfall | Setter dhoondhna | Absolute path | join se pehle total print karna |

Kis tukde ki taraf haath badhe? Note ki shape record hai. Jo line tik ke rahe woh file hai. Shared tally synchronized method hai, aur print `join` ka intezaar karta hai. Ek naam store karne ke liye sealed pass ya text-block query zaroori nahi. Woh tools available rehte hain. Yeh project woh teen use karta hai jo note ko sach mein chahiye.

Record ka `equals` do `Note("Meera", 40)` values ko equal maanta. Sample `toString` print karta hai, jo stable hai aur dono components dikhata hai. Woh map print nahi karta.

## Example

File aur record, phir tally. Lines guess karo.

```java ServiceNotes.java run
import java.nio.file.Files;
import java.nio.file.Path;

public class ServiceNotes {
    public static void main(String[] args) throws Exception {
        // the name goes to disk, the record stays in memory
        Note note = new Note("Meera", 40);
        Path path = Path.of("notes.txt");
        Files.writeString(path, note.name() + "\n");
        System.out.print(Files.readString(path));
        System.out.println(note);
    }
}

record Note(String name, int fee) {}
```

**Expected output**

```output
Meera
Note[name=Meera, fee=40]
```

```java NoteCount.java run
public class NoteCount {
    public static void main(String[] args) throws Exception {
        // both adds finish before the print
        Desk desk = new Desk();
        Thread a = new Thread(desk::add);
        Thread b = new Thread(desk::add);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(desk.total());
    }
}

class Desk {
    private int total;
    synchronized void add() { total = total + 1; }
    int total() { return total; }
}
```

**Expected output**

```output
2
```

`writeString` Meera aur newline store karta hai. `readString` woh text return karta hai. `print` Meera dikhata hai aur agli line pe rehta hai kyunki newline file mein thi. `println(note)` record ka text dikhata hai, fee ab bhi 40. Tally 0 se shuru hoti hai. Har `add` desk ke lock ke neeche ek jodta hai. Dono join khatam hote hain, phir print 2 hai.

Khud try karo. Do threads ek desk pe `synchronized add` call karti hain, phir dono join hoti hain. `total()` kya hai?

:::answer
2. Har add field ko ek se badhata hai, aur lock do updates ko ek write mein girne se rokta hai. join intezaar karta hai taaki print jaldi na chale. Bina synchronized desk count kho sakta hai. Yeh nahi khota. File program alag hai aur is number ko nahi badalta.
:::

## Common mistakes

- Note pe setter. Naya record banao.
- `join` se pehle total print karna.
- Bina `synchronized` `int` share karna.
- `notes.txt` ke liye absolute path.
- Yeh ummeed ki `readString` woh newline hata dega jo aapne likhi. `print` use rakhta hai.
- File band karne ke liye `finalize` call karna. `Files` methods write khatam karti hain.

## Summary

- **Record.** `Note[name=Meera, fee=40]` printed value hai. `name()` Meera hai.
- **File.** Disk ki line Meera hai. `readString` use wapas laata hai.
- **Lock.** `add` us ek desk pe synchronized hai jo dono threads share karti hain.
- **Join.** Dono threads print se pehle khatam hoti hain. Total 2 hai.
- **Split.** File program aur tally program dono ka output stable hai.

Yeh Java Core track ka aakhir hai: note, file, aur count, har ek pichhle chapter ke tool se.

## Practice

1. `new Note("Meera", 40)` naam aur newline ke roop mein likha jata hai, `readString` se wapas padha jata hai, `print` se, phir record print hota hai. Do lines kya hain?

:::answer
Meera, phir Note[name=Meera, fee=40]. writeString naam aur newline store karta hai. print woh text likhta hai, isliye newline pehli line khatam karti hai. Record pe println generated toString use karta hai, jisme fee hai. Setter nahi hai. Path working directory mein notes.txt hai.
:::

2. Do threads `desk::add` call karti hain, dono start aur join hoti hain, aur `total()` print hota hai. Number kya hai, aur method synchronized kyun hai?

:::answer
2. Har call ek jodti hai. synchronized poore increment ke liye desk ka lock rakhta hai taaki do reads aur writes ek na ho jaayein. Dono threads pe join print se pehle chalta hai, isliye number race nahi hai. Lock ke bina total 1 ho sakta hai. join ke bina woh jaldi print ho sakta hai.
:::

## Interview Q&A

:::qa
Note record kyun hai?
---
Woh naam aur fee uthati hai aur setters nahi chahti. Compiler constructor, name(), fee(), equals, hashCode, aur toString likhta hai. Printed form Note[name=Meera, fee=40] woh toString hai, isliye test use band kar sakta hai. setFee wala bean us note ko badal sakta tha jo disk pe likh chuki ho aur memory aur file ko alag chhod de. Nayi fee naya Note hai. File naam store karti hai, jo woh hissa hai jo agli read ko line ke roop mein chahiye.
:::

:::qa
File kya sabit karti hai?
---
Ki naam write aur read se bacha. readString woh characters return karta hai jo writeString ne store kiye, newline ke saath. print Meera dikhata hai. Record print memory ki value dikhata hai, fee ke saath. Path relative hai, isliye run ki temp directory file rakhti hai. Absolute path us machine pe fail hota jahan woh folder na ho. Note chhoti hai, isliye readString sahi call hai. Lamba log BufferedReader aur try-with-resources use karta.
:::

:::qa
Print se pehle threads join kyun hoti hain?
---
start tab return karta hai jab thread schedule ho, jab add khatam ho tab nahi. Bina join ke main pe print 0 ya 1 dekh sakta hai. join tab tak rukta hai jab tak us thread ka run return na kare. Do join, phir ek println, 2 ko fact banate hain. Yahi intezaar gate counter ke liye use hua tha. Method reference desk::add synchronized method chunti hai. Reference lock nahi leta. Method leti hai.
:::

:::qa
ConcurrentHashMap nahi, synchronized kyun?
---
Shared state ek integer hai, keys ka set nahi. ConcurrentHashMap entries ke concurrent puts ke liye hai, jo concurrency chapter ne bus aur lab fees ke liye use kiya. Ek field ka increment read aur write hai jo saath hone chahiye. add pe synchronized woh pair hai. Map ko phir bhi key ka faisla chahiye, aur map print karna order ki problem wapas laata. Yahan print ek number hai.
:::

:::qa
Is project ne ek output mein kya milane se mana kiya?
---
File ki lines aur thread tally. Do threads Meera print karein jab main count print kare to order aisa hoga jise test band na kar sake. Ek program note ko main pe likhta aur padhta hai. Doosra do threads start karta hai, unhe join karta hai, aur 2 print karta hai. Production service dono kar sakti hai, aur total publish karne se pehle phir bhi join ya koi aur intezaar karti. finalize se kuch band nahi hota. Record components pe final immutability ka rule hai, aur finally zaroori nahi kyunki Files methods I/O khatam karti hain.
:::
