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

Yeh program user se naam maang kar use greet karta hai. Output guess karo agar user `Meera` type karke Enter dabaye.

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

`import` `Scanner` ko visible banata hai, `new Scanner(System.in)` use keyboard se jodta hai, aur `nextLine()` `"Meera"` return karta hai. `+` operator `"Hello, "` aur `name` ko jodkar ek `String` banata hai jise `println` print karta hai. Agar koi `Arjun` type kare, to wahi compiled class `Hello, Arjun` print karegi.

Ab program marks ko integer ke roop mein padhta hai. Output guess karo agar user `84` type kare.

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

`nextInt()` digits ko `int` mein parse karke `marks` mein `84` store karta hai. Agar user digits ke bajaye `"eighty"` type kare, to `nextInt()` `InputMismatchException` throw karta hai kyunki input `int` type se match nahi karta.

### Khud try karo

Aapko pehle `nextInt()` se age aur phir `nextLine()` se naam padhna hai, lekin naam khali aa raha hai. Kyun?

:::answer
`nextInt()` digits padh kar newline character ko input stream mein hi chhod deta hai. Agla `nextLine()` turant us bachi hui newline ko padh kar empty string `""` return kar deta hai. Ise fix karne ke liye `nextInt()` ke baad ek extra `scanner.nextLine()` call karke newline hatao aur phir asli naam padho.
:::

Pehle age type karke Enter dabao aur phir naam type karo: `nextInt()` `17` padh kar newline chhodta hai, extra `scanner.nextLine()` us newline ko consume karta hai, aur doosra `nextLine()` `Rahul` padhta hai.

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

Agar aap woh extra `scanner.nextLine()` hata do, to `name` `""` aayega kyunki woh sirf bachi hui newline padhega.

## Common mistakes

- `import java.util.Scanner;` bhoolna: `Scanner` `java.util` package mein hai, yeh `String` ya `System` ki tarah automatic available nahi hota.
- Jab user text type kare tab `nextInt()` call karna: `nextInt()` ko poore numbers ke digits chahiye, text pe yeh `InputMismatchException` dekar crash hota hai.
- `System.in` pe do `Scanner` objects banana: dono alag buffer rakhte hain aur ek doosre ka input chura lete hain.
- `Scanner(System.in)` close karke usi program mein dubara input padhne ki koshish karna: close karne se poore JVM process ke liye `System.in` band ho jaata hai.

## Summary

- **Wait for input:** `System.in` pe laga `Scanner` program ko tab tak rokta hai jab tak user type karke Enter na dabaye.
- **Line:** `nextLine()` poori line `String` mein deta hai aur newline ko consume kar leta hai.
- **Number:** `nextInt()` ek poora number padhta hai aur uske baad ki newline ko buffer mein chhod deta hai.
- **Store:** Mili hui value ko matching type ke variable mein store karo, phir print ya calculate karo.
- **One scanner:** `System.in` pe ek hi `Scanner` rakho aur chhote programs mein use close mat karo.

Agle chapter mein aap padhi hui values—jaise age—ka use karke **conditionals** se decide karoge ki kaun sa code block chalega.

## Practice

1. Program ko jo bhi naam type ho use greet karna chahiye. `System.out.println("Hello, Meera");` galat approach kyun hai?

:::answer
`"Meera"` hardcode karne se program har user ko Meera hi bolega. Iski jagah `scanner.nextLine()` se naam ko `String` mein padh kar `"Hello, "` ke saath jodo, taaki wahi compiled class har user ke liye kaam kare.
:::

2. `nextInt()` chalta hai aur user `84 marks` type karta hai. `marks` variable mein kya store hoga?

:::answer
`marks` mein `84` store hoga. `nextInt()` `84` ke baad wale space pe ruk jaata hai aur `marks` word stream mein aage ke `next()` ya `nextLine()` ke liye pada rehta hai—`int` variable mein woh word kabhi nahi aata.
:::

## Interview Q&A

:::qa
Terminal program mein Scanner kahan se padhta hai?
---
Yeh us input source se padhta hai jo aap constructor mein pass karte ho—`new Scanner(System.in)` keyboard (standard input) se padhta hai aur `nextLine()` ya `nextInt()` pe tab tak block rehta hai jab tak input na aaye. Files ya network requests ke liye alag APIs use hoti hain.
:::

:::qa
nextInt ke baad nextLine kabhi empty string kyun return karta hai?
---
`nextInt()` sirf integer digits padhta hai aur uske baad wali newline ko buffer mein chhod deta hai. Agla `nextLine()` usi newline ko padh kar `""` return kar deta hai. Ise `nextInt()` ke baad ek extra `scanner.nextLine()` call karke saaf karo, ya sab kuch `nextLine()` se padh kar parse karo.
:::

:::qa
Kya System.in wale Scanner ko close karna chahiye?
---
Chhote programs mein ya jab process mein kahin aur bhi standard input chahiye ho tab nahi—kyunki `Scanner(System.in)` ko close karne se poore JVM process ke liye `System.in` band ho jaata hai. (Files pe khole gaye scanners ko close karna zaroori hota hai, jo aage aayega.)
:::

:::qa
Agar nextInt ko letters mil jaayein to kaun sa exception aata hai?
---
`InputMismatchException`—kyunki input token valid whole number nahi hai, isliye program crash ho jaata hai jab tak aap use handle na karo. Safe tarike ke liye pehle `nextLine()` se padh kar validate karo ya `hasNextInt()` check karo.
:::

:::qa
Kya Spring service JSON request body padhne ke liye Scanner use karti hai?
---
Nahi. `Scanner` simple stream/terminal input ke liye hai, jabki Spring Boot jaisa web framework network se HTTP requests padhta hai aur JSON ko automatically Java objects mein convert kar deta hai.
:::
