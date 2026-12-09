---
title: "Project: Reading log"
slug: project-reading-log
section: java-core
description: Titles file mein ek line pe likhe jaate hain aur list mein wapas padhe jaate hain. Title mile to yes, na mile to no.
tags: [project, files, list]
template: concept
---

## Why it matters

Jo list program ke saath mar jaaye woh log nahi hai. Titles file mein baithne chahiye taaki baad ki read wahi lines dekhe. Yeh project list, loop, aur `Path` ko saath use karta hai. Interviewer pehle file likhna chahta hai. Reader band hona chahta hai. Gayab title bina crash ke chahta hai. Asli job mein: do titles, Java aur Mess. Ginti 2 hai. Search Mess pe yes kehti hai aur Lab pe no.

## Definition

Reading log ek text file hai. Ek title ek line. Program lines banata hai, `Files.writeString` se likhta hai, aur `BufferedReader` se wapas padhta hai. Search un lines pe chalti hai. Title file mein ho to yes. Na ho to no. Program line nahi ghadta.

Chhota example: Java phir Mess, likhe aur wapas padhe. Pehla title Java hai. Ginti 2 hai.

## How it works

### Pehle likho, phir padho

`ArrayList<String>` Java aur Mess us order mein rakhta hai. `StringBuilder` har title append karta hai. Phir newline append karta hai. `Files.writeString` woh text `Path.of("books.txt")` pe rakhta hai. Path working directory ke hisaab se hai. Site program ko temp directory mein chalati hai. Isliye file project ko nahi chhuhti.

Read try-with-resources use karti hai. Yeh exceptions chapter ka form hai. `readLine` newline ke bina line return karti hai. File khatam ho to null aata hai. Loop har non-null line doosri list mein jodta hai. Pehla element Java hai. Size 2 hai. Source list aur disk ki list milti hain. Write ne wahi order use kiya. Har title ke baad newline thi. `get(0)` file ko dubara nahi chalta.

`StringBuilder` jodne ka sahi tool hai. Loop mein `String` jodna zyada copy karta hai. Strings chapter woh line pehle se keh chuka hai. File ko ek khatam string milti hai.

### Search jo miss kar sake

`find` wahi tarah ka reader kholta hai. Lines tab tak chalti hain jab tak ek `equals` se wanted title na mile. `equals` object chapter ki value compare hai. `==` nahi. Mess doosri line se milta hai. Method aage padhe bina yes return karti hai. Lab kisi line se nahi milta. Loop null pe khatam hota hai. Method no return karti hai. Gayab title normal result hai. Yeh exception nahi hai. Optional chapter ka dabba gayab naam ke liye bhi fit hota. Yeh project yes aur no do shabd use karta hai taaki print saaf ho.

Reader tab band hota hai jab try block khatam ho. Andar se yes return pe bhi band hota hai. try-with-resources bahar nikalte waqt `close` phir bhi chalata hai. Title jaldi milne se file leak nahi hoti.

`readLine` ka aakhri null mat print karo. Loops null pe rukte hain. Titles ka `HashSet` mat print karo. List ka order file ka order hai. Woh order aapne likha. Woh order stable hai.

| | file | list | search |
| --- | --- | --- | --- |
| Kya hai | Disk pe ek title ek line | Memory mein kaam ki copy | Walk jo yes ya no de |
| Syntax | `Files.writeString(note, body)` | `back.add(line)` | `line.equals(want)` |
| Kab use karo | Log ek list se aage jiye | Pehla title aur ginti | Mess hai, Lab nahi |
| Speed ya memory | Text ke bytes | Ek string har line | Pehli match pe rukti hai |
| Common pitfall | Path jo sirf ek laptop pe ho | Titles ke beech newline bhoolna | Do alag String objects pe == |

Kis tukde ki taraf haath badhe? Jo copy tik ke rahe woh file hai. Ginti aur pehla title us list se aate hain jo padhte waqt bhari. Yes ya no har line pe `equals` se aata hai. Teenon mein se koi doosre ki jagah nahi leta.

Main method `throws Exception` likhti hai kyunki `IOException` checked hai. Service catch karke failure record karti. Yeh project path, lines, aur ginti page pe rakhta hai.

## Example

Do titles save aur ginti, phir ek hit aur ek miss. Lines guess karo.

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
            body.append(title);
            body.append('\n');
        }
        Files.writeString(note, body.toString());
        ArrayList<String> back = new ArrayList<String>();
        try (BufferedReader reader = Files.newBufferedReader(note)) {
            String line = reader.readLine();
            while (line != null) {
                back.add(line);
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

public class FindTitle {
    public static void main(String[] args) throws Exception {
        // yes when the line matches, no when it never does
        Path note = Path.of("books.txt");
        Files.writeString(note, "Java\nMess\n");
        System.out.println(find(note, "Mess"));
        System.out.println(find(note, "Lab"));
    }

    static String find(Path note, String want) throws Exception {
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

Builder Java likhta hai, phir newline, phir Mess, phir newline. Reader har newline hataata hai aur shabd rakhta hai. Index 0 Java hai. Size 2 hai. Mess doosri line se equal hai. `find` yes return karti hai. Bahar nikalte waqt reader band hota hai. Lab kisi line se equal nahi. `find` no return karti hai. File raw dump ki tarah print nahi hoti. Jo lines maayne rakhti hain woh program print karta hai.

Khud try karo. File `Java\nMess\n` hai. Mess ke liye `find` kya return karti hai? Lab ke liye?

:::answer
yes, phir no. equals Mess ko doosri line pe milata hai aur turant return karta hai. Lab koi line nahi, isliye loop khatam hota hai aur method no return karti hai. Gayab title exception nahi hai. Reader dono cases mein band hota hai kyunki try-with-resources block se bahar aate waqt close chalata hai.
:::

## Common mistakes

- Write se pehle file padhna, aur missing path pe fail hona.
- Newline bhoolna, isliye do titles ek line ban jaayein.
- `readLine` ke aakhir wale null ko print karna.
- Titles ko `==` se compare karna.
- Jaldi return ke baad reader khula chhodna. try-with-resources hi close hai.
- Absolute path jo ek machine pe ho aur temp directory mein na ho.

## Summary

- **Write.** Java aur Mess `books.txt` mein jaate hain, ek title ek line.
- **Read.** Wapas pehli line Java hai. Size 2 hai.
- **Order.** List file ke peeche chalti hai. File adds ke peeche chalti hai.
- **Hit.** Mess yes return karta hai. `equals` compare hai.
- **Miss.** Lab no return karta hai. Gayab title throw nahi hai.

Aage do threads ek counter share kar sakti hain. `start` `run` jaisi call nahi hai.

## Practice

1. Titles Java aur Mess har ek ke baad newline ke saath likhe jaate hain aur list mein padhe jaate hain. `get(0)` kya hai? Size kya hai?

:::answer
Java, aur 2. Builder har title aur newline append karta hai. readLine newline hataata hai aur loop null pe rukta hai, isliye null element nahi hai. Order add ka order hai. File is run ki working directory mein rehti hai, jo temp directory hai.
:::

2. File mein Java aur Mess hain. `find` Mess dhoondhti hai, phir Lab. Do results kya hain?

:::answer
yes, phir no. Mess doosri line se equal hai, isliye method yes return karti hai. Lab kisi line se equal nahi, isliye loop ke baad method no return karti hai. Reader dono paths pe band hota hai. Gayab title throw nahi karta. == do alag padhi strings ke liye galat compare hota.
:::

## Interview Q&A

:::qa
List rakhne ki jagah file kyun likhte ho?
---
main return kare to list gayab hai. File woh log hai jise agli read khol sake. writeString characters store karta hai. newBufferedReader aur readLine unhe ek line ek baar wapas laate hain. Pehla recovered title Java hai aur ginti 2 hai, jo do adds se milti hai. Jo program sirf memory ki list print kare woh yeh nahi dikhata ki bytes ek round trip se bache. Yeh project woh round trip karta hai.
:::

:::qa
find throw karne ki jagah no kyun return karti hai?
---
Jo title log mein nahi woh normal jawab hai. Lab I/O failure nahi hai. Loop tab khatam hota hai jab readLine null return kare, aur method no return karti hai. Mess equals milte hi yes return karti hai. try-with-resources us return pe bhi reader band karta hai. Gayab title pe throw har caller ko us case ko catch karne pe majboor karta jo exceptional nahi. Optional chapter gayab value ka doosra tareeka hai. Yahan yes aur no kaafi hain.
:::

:::qa
Body ke liye StringBuilder kyun?
---
Har append ek buffer mein jodta hai. String pe title + newline ka loop har baar nayi string copy karta hai. Strings chapter us kaam ke liye builder pehle se pasand kar chuka hai. Khatam toString woh hai jo writeString ko milta hai, Mess ke baad newline bhi. Un newlines ke bina readLine ek line dekhta aur size 1 hota. Newlines format ka hissa hain, sajaawat nahi.
:::

:::qa
Path relative kyun hai?
---
Path.of("books.txt") working directory ke against resolve hota hai. Yahan har program apni temp directory mein chalta hai, isliye file wahan banti hai aur uske saath gayab ho jaati hai. Home folder ka absolute path build machine pe fail hota hai. Relative naam sample ko seedha bhi rakhte hain. Path woh naam hai jo aapne chuna. readString aur reader write ke baad wahi path use karte hain, isliye unhe woh bytes dikhte hain jo is program ne abhi store kiye.
:::

:::qa
find jaldi return kare to reader kaun band karta hai?
---
try-with-resources. Reader try header mein declare hai, isliye close tab chalta hai jab block se bahar niklo. Loop ke andar se yes return pe bhi close chalta hai. Sirf close call karne wala finally nahi chahiye. Exceptions chapter ne yahi form dikhaya. Yeh project use asli file pe karta hai. Band na hua reader handle pakde rehta hai. Jaldi hit close ko skip nahi kar sakti.
:::
