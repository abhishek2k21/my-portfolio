---
title: Input padhna
slug: reading-input
section: java-core
description: Scanner keyboard se ek line ya poora number padhta hai aur use us variable mein rakhta hai jise aap store karna jaante ho.
tags: [scanner, input]
template: concept
---

## Why it matters

File mein hardcoded greeting har naye user ko greet nahi kar sakti. Aur jab beginners `nextInt()` ke turant baad `nextLine()` call karte hain, to naam aksar khali aata hai—kyunki pichla newline input stream mein hi atka reh jaata hai.

Command-line tools mein yeh classic trap aata hai, jabki web servers keyboard pe `Scanner` use hi nahi karte (woh network se requests alag tarike se padhte hain).

Interview mein `nextLine()` vs `nextInt()`, leftover newline kyun bachti hai, aur `System.in` wale `Scanner` ko close karne se poore process ka input kyun band ho jaata hai—yeh sab poocha jaata hai.

## Definition

`Scanner` ek utility class hai jo kisi input source se text ya numbers padhti hai—is chapter mein woh source aapka keyboard (`System.in`) hai. Aap isse agli line ya agla poora number maangte ho aur use ek variable mein store kar lete ho.

Jab program `Scanner` call pe pahunchta hai, to woh tab tak rukta hai jab tak user kuch type karke Enter na dabaye.

Chhota example: `String name = scanner.nextLine();` ek line input ka wait karta hai aur use `name` mein store karta hai.

## How it works

### Scanner banana

`import java.util.Scanner;` compiler ko batata hai ki `Scanner` class kahan hai, aur `Scanner scanner = new Scanner(System.in);` keyboard se juda ek scanner banata hai. (`new` aur objects hum aage detail mein padhenge; abhi itna samjho ki yeh ready-to-use `Scanner` banata hai.)

`main` mein `System.in` ke liye **ek hi** `Scanner` rakho. Ek hi stream pe do scanners banane se dono buffer share karte hain aur input aapas mein gadbad ho jaata hai.

### nextLine aur nextInt

`nextLine()` Enter dabane tak poori line padh kar `String` deta hai (aur newline ko bhi consume kar leta hai). `nextInt()` sirf poora number padhta hai aur agle space ya newline pe ruk jaata hai—woh newline ko buffer mein hi chhod deta hai.

Isi bachi hui newline ki wajah se `nextInt()` ke turant baad `nextLine()` khali `String` de deta hai. Dono ko saath use karne par ya to `nextInt()` ke baad ek extra `scanner.nextLine()` call karke bachi newline hatao, ya sab kuch `nextLine()` se padh kar baad mein number mein convert karo.

Input aane tak program wait karta hai. Neeche diye gaye runnable examples mein input (`Meera` ya `84`) pehle se diya hua hai taaki output fixed rahe; apni machine pe run karte waqt aap khud type karke Enter dabana.

Ek aur zaroori baat: chhote programs mein `System.in` wale `Scanner` ko **close mat karo**—close karne se poore JVM process ke liye `System.in` band ho jaata hai aur dubara nahi khulta. Program khatam hone par OS khud cleanup kar lega.

Asli job mein yeh yahan dikhega: internal CLI tools operator se input lene ke liye `Scanner` use karte hain, jabki backend web services keyboard nahi padhtin—woh network pe HTTP requests leti hain (jo aage Spring Boot mein aayega).

### nextInt aur nextLine

| | nextInt | nextLine |
| --- | --- | --- |
| Kya hai | Ek poora number padhta hai | Line ka baaki hissa, spaces samet |
| Syntax | `int marks = scanner.nextInt();` | `String name = scanner.nextLine();` |
| Kab use karo | Akeli age ya marks, sirf digits | Poora naam, ya text jisme spaces hon |
| Speed ya memory | Whitespace pe rukta hai; newline chhodta hai | Newline tak poora padh leta hai |
| Common pitfall | Digits ki jagah letters pe error | `nextInt()` ke baad agla `nextLine()` khali aana |

Kaun sa chunoon? Naam ya sentence ke liye `nextLine()` aur akele whole number ke liye `nextInt()` use karo. Dono saath use karne hon to `nextInt()` ke baad ek extra `scanner.nextLine()` call karke bachi newline saaf karo, phir text padho.

## Example

Program naam maangta hai. Output guess karo agar insaan Meera type karke Enter dabaye.

```java GreetStudent.java run stdin:Meera
import java.util.Scanner;

public class GreetStudent {
    public static void main(String[] args) {
        // nextLine reads until the user presses Enter
        Scanner scanner = new Scanner(System.in);
        String name = scanner.nextLine();
        System.out.println("Hello, " + name);
    }
}
```

**Expected output**

```output
Hello, Meera
```

`import` `Scanner` ko dikhata hai. `new Scanner(System.in)` use keyboard se jodta hai. `nextLine` `Meera` deta hai. `+` fixed greeting aur naam ko ek `String` mein jodta hai, jise `println` likhta hai. Insaan `Arjun` type kare to line `Hello, Arjun` hoti hai. Class file nahi badli.

Ab program marks maangta hai. Output guess karo agar insaan 84 type kare.

```java ReadMarks.java run stdin:84
import java.util.Scanner;

public class ReadMarks {
    public static void main(String[] args) {
        // nextInt reads a whole number and stops at the next space
        Scanner scanner = new Scanner(System.in);
        int marks = scanner.nextInt();
        System.out.println(marks);
    }
}
```

**Expected output**

```output
84
```

`nextInt` digits ko `int` mein parse karta hai aur `marks` mein rakhta hai. Print number dikhata hai, "marks" shabd nahi. Insaan `eighty` type kare to `nextInt` use parse nahi kar pata. Program input mismatch se fail hota hai. Slot ka type aur typing ki shape milni chahiye.

### Khud try karo

Aapko pehle age chahiye phir naam, aur aap age ke liye `nextInt` phir naam ke liye `nextLine` bulate ho. Naam khali aata hai. Kyun?

:::answer
`nextInt` newline ko stream mein chhod deta hai. Agla `nextLine` us bache khali tukde ko padh kar khali string de deta hai. Naam pehle `nextLine` se padho, ya `nextInt` ke baad ek `nextLine` se bachi line phenko aur phir asli naam ke liye `nextLine` dubara bulao.
:::

Pehle age type karo, Enter, phir naam. `nextInt` 17 padhta hai aur newline chhodta hai. Extra `nextLine` us newline ko khaata hai. Agla `nextLine` Rahul padhta hai. `+` greeting jodta hai, jo operators mein aaya tha.

```java NameAfterAge.java run stdin:17|Rahul
import java.util.Scanner;

public class NameAfterAge {
    public static void main(String[] args) {
        // nextInt leaves the newline; the next nextLine eats it
        Scanner scanner = new Scanner(System.in);
        int age = scanner.nextInt();
        scanner.nextLine();
        String name = scanner.nextLine();
        System.out.println("Hello, " + name);
        System.out.println(age);
    }
}
```

**Expected output**

```output
Hello, Rahul
17
```

Extra `nextLine` chhod do to naam khali aata hai, kyunki woh call sirf bachi newline khaati hai. Fix upar wali extra call hai, doosra scanner nahi.

## Common mistakes

- `import java.util.Scanner;` bhoolna. Naam `Scanner` default naam mein nahi hai.
- Insaan ne shabd type kiya ho aur `nextInt` bulana. Parse fail hota hai. Slot `int` hai, isliye text digits hona chahiye.
- `System.in` pe do scanners kholna aur aadhi line doosre ko de dena.
- Scanner close karke usi process mein `System.in` phir padhna. Is scanner ko close karna standard input band karta hai.

## Summary

- **Ruko.** `System.in` pe `Scanner` tab tak rukta hai jab tak insaan type karke Enter na dabaye.
- **Line.** `nextLine` poori line `String` mein deta hai, newline character ke bina.
- **Number.** `nextInt` poora number deta hai aur line ka baaki hissa, newline samet, chhod deta hai.
- **Store.** Result ko milte type ke variable mein rakho, phir print ya hisaab karo.
- **Ek scanner.** `System.in` pe ek scanner rakho, aur chhote program mein use sirf safai ke liye close mat karo.

Aage typed age ek raasta chunegi: vote, ya abhi nahi. Input slot bharta hai. Conditional line chunta hai.

## Practice

1. Program jo bhi naam type ho use greet kare. `System.out.println("Hello, Meera");` galat fix kyun hai?

:::answer
Woh line hamesha Meera ko greet karti hai, chahe desk pe Arjun ho. `nextLine` se `String` mein padho, phir us variable ko greeting se jodo. Har student ke liye naya literal compile karna input nahi hai.
:::

2. `nextInt` chalta hai aur insaan `84 marks` type karta hai. Agar variable `nextInt` ka result hai to `marks` mein kya hai?

:::answer
Usme 84 hai. `nextInt` space pe rukta hai aur digits parse karta hai. Shabd `marks` stream mein intezaar karta rehta hai. Baad ka `nextLine` ya `next` use dekhega. `int` variable mein woh shabd kabhi nahi aata.
:::

## Interview Q&A

:::qa
Terminal program mein Scanner kahan se padhta hai?
---
Us source se jo aap constructor ko dete ho. `new Scanner(System.in)` keyboard padhta hai, standard input. Program `nextLine` ya `nextInt` pe tab tak rukta hai jab tak input na aaye. File ya network request alag source hai aur aksar alag calls maangti hai. Woh calls baad mein aayengi.
:::

:::qa
nextInt ke baad nextLine kabhi khali string kyun deta hai?
---
`nextInt` number padhta hai aur newline se pehle rukta hai. Newline reh jaati hai. Agla `nextLine` us khali bache hue hisse ko kha kar "" de deta hai. Extra `nextLine` se use phenko, ya sirf lines padho aur number line se parse karo.
:::

:::qa
System.in wale Scanner ko close karna chahiye?
---
Chhote seekhne wale program mein nahi, aur tab nahi jab process ko standard input ab bhi chahiye. Us scanner pe `close` `System.in` band karta hai. `main` ka khatam hona kaafi hai. Files pe khole scanners baad ke chapter mein close karte hain, kyunki woh process-wide keyboard nahi hain.
:::

:::qa
nextInt ko letters milen to kaun sa exception dikhta hai?
---
Input mismatch. Token poora number nahi hai, isliye `int` mein nahi aa sakta. Program ruk jaata hai jab tak aap us failure ko catch na karo, jo abhi aaya nahi. Line padh kar text check karo, ya insaan se digits type karwao.
:::

:::qa
Kya Scanner se Spring service JSON body padhti hai?
---
Nahi. `Scanner` stream ka aasaan reader hai, is course mein aksar terminal. Web service HTTP request framework se padhti hai. HTTP woh tarika hai jis se request aati hai. JSON text ki ek shape hai. Framework woh library hai jo request padh leti hai. Spring baad ka toolkit hai. Idea sirf itna milta hai ki bytes aate hain aur value ban jaate hain. Jo class aap bulati ho woh `Scanner` nahi hai.
:::
