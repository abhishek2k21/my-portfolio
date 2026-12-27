---
title: Input Read Karna
slug: reading-input
section: java-core
description: Scanner standard input se lines aur numbers padhta hai, aur nextInt() ke baad bache newline ko handle karna zaroori hai.
tags: [scanner, input]
template: concept
---

## Why it matters

Code mein values hardcode karne se aap sirf ek hi case test kar paate ho. Lekin jaise hi aap terminal se live input lena shuru karte ho, lagbhag har koi ek ajeeb bug mein phans jaata hai: `nextInt()` se number padhne ke baad `nextLine()` call karte hi Java prompt skip karke empty string `""` de deta hai.

Real projects mein `Scanner` zyada-tar CLI tools, coding rounds, aur chhote scripts mein dikhta hai—backend web APIs `System.in` nahi padhtin, woh network par HTTP aur JSON requests leti hain. Phir bhi `Scanner` ka buffer samajh lena shuruat mein kaafi headache bacha deta hai.

## Definition

**`Scanner`** (`java.util.Scanner`) ek standard-library helper hai jo keyboard (`System.in`) jaise input source se text aur numbers parse karta hai.

Jab aap `new Scanner(System.in)` banate ho, to woh sirf standard input se judta hai; program pehle read call (`nextLine()`, `nextInt()`, etc.) par block hota hai jab tak user input type karke Enter na dabaye. Jo value milti hai use aap matching variable mein rakh lete ho—`nextLine()` ke liye `String`, aur `nextInt()` ke liye `int`.

## How it works

### Ek hi Scanner rakho aur use band mat karo

Kyunki `Scanner` `java.util` package mein hai, file ke upar `import java.util.Scanner;` likhna zaroori hai. Poore program mein `System.in` par **ek** hi `Scanner` rakho—do alag scanners ek hi `System.in` par apna-apna buffer bana kar ek doosre ka input chura lete hain.

Ek aur baat: chhote programs mein `System.in` par `scanner.close()` mat chalao. `Scanner` close karne par poore JVM process ke liye `System.in` band ho jaata hai aur aap use dubara nahi khol sakte.

### `nextInt()` aur `nextLine()` ke beech ka newline trap

Ab dekho andar hota kya hai. Jab user `17` type karke Enter dabata hai, to input stream mein `17\n` jaata hai. `nextInt()` sirf `17` padhta hai aur `\n` se theek pehle ruk jaata hai, yaani woh newline buffer mein hi chhoot jaati hai. Agla `nextLine()` us bachi `\n` ko dekh kar turant `""` return kar deta hai (aur agar user ne ek hi line par `17 Rahul` likha ho, to `nextLine()` `" Rahul"` yani usi line ka bacha hissa padh leta hai).

Ise fix karne ka simple tareeka hai ki `nextInt()` ke turant baad ek extra `scanner.nextLine()` call karke us leftover newline ko phenk do. Ya phir sab kuch `nextLine()` se padh kar baad mein numbers parse kar lo.

| | `nextInt()` | `nextLine()` |
| --- | --- | --- |
| Kya padhta hai | Ek whole number (whitespace pe rukta hai) | Spaces ke saath poori bachi line |
| Syntax | `int marks = scanner.nextInt();` | `String name = scanner.nextLine();` |
| Buffer behavior | Trailing newline stream mein chhodta hai | Newline ko consume karke hata deta hai |
| Common pitfall | Non-digits par `InputMismatchException` | `nextInt()` ke baad bachi `\n` (`""`) ya usi line ka bacha hissa padhna |

## Example

Pehle `nextLine()` se ek poori line padho (`stdin: Meera`).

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

`nextLine()` `"Meera"` padhta hai aur aakhri newline ko consume kar leta hai.

Ab `nextInt()` ke baad `String` padho bina leftover newline ki wajah se naam khoye (`stdin: 17`, phir `Rahul`).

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

Woh extra `scanner.nextLine()` `nextInt()` ki bachi newline clear karta hai, isliye `name` ko `""` ke bajaye `"Rahul"` milta hai.

### Khud try karo

Aap `scanner.nextInt()` call karte ho aur user `84 marks` type karta hai. `marks` mein kya aayega?

:::answer
`marks` mein `84` aayega. `nextInt()` `84` ke baad space pe ruk jaata hai, aur `marks` word agle `next()` ya `nextLine()` ke liye buffer mein bacha rehta hai.
:::

## Common mistakes

- `import java.util.Scanner;` likhna bhoolna—`java.lang` ki tarah `java.util` automatic import nahi hota.
- `nextInt()` ke turant baad bina buffer clear kiye `nextLine()` chalana, jo bachi `\n` ko `""` ke roop mein (ya number ke baad usi line par likha bacha text) padh leta hai.
- `nextInt()` ko letters ya symbols dena, jo runtime par `InputMismatchException` se crash karta hai.
- Program ke beech mein `System.in` par `scanner.close()` chala dena, jisse poore JVM ka standard input band ho jaata hai.

## Summary

- `Scanner(System.in)` standard input ko wrap karta hai aur read calls (`nextLine()`, `nextInt()`) par input aane tak block hota hai.
- `nextLine()` poori line ko `String` ke roop mein padhta hai aur newline consume karta hai.
- `nextInt()` whole number parse karta hai aur trailing newline buffer mein chhod deta hai.
- `nextInt()` ke baad `nextLine()` chalane se pehle ek extra `scanner.nextLine()` se bachi newline clear karo.
- `System.in` par ek hi `Scanner` rakho aur stdin zaroori ho to `close()` mat karo.

## Practice

1. Ek CLI program `nextInt()` se `int` ID padhta hai, phir `nextLine()` se customer name, aur naam hamesha blank aata hai. Kyun, aur kaise fix karoge?

:::answer
`nextInt()` ne trailing newline buffer mein chhodi, jise `nextLine()` ne turant padh kar `""` return kar diya. Naam padhne se pehle `nextInt()` ke turant baad ek extra `scanner.nextLine()` call karo.
:::

## Interview Q&A

:::qa
nextInt() ke baad nextLine() aksar empty string kyun return karta hai?
---
`nextInt()` sirf digits padhta hai aur baaki characters (Enter dabane par `\n`) buffer mein chhod deta hai. Agla `nextLine()` us bachi `\n` ko consume karke `""` return kar deta hai (ya agar user ne number ke baad usi line par text likha ho, to us line ka bacha hissa padhta hai). Pehle ek extra `scanner.nextLine()` se use clear karo.
:::

:::qa
Kya System.in par bane Scanner ko close karna chahiye?
---
Nahi, jab tak process ko standard input chahiye—`close()` karne se poore JVM ke liye `System.in` band ho jaata hai aur dubara nahi khulta. (Files par bane scanners zaroor close karo.)
:::

:::qa
Agar nextInt() ko digits ke bajaye letters milein to kya hoga?
---
Runtime par `InputMismatchException` aata hai kyunki token `int` mein parse nahi ho sakta. `hasNextInt()` check karo ya `nextLine()` se padh kar safely parse karo.
:::

:::qa
Kya backend web services user requests padhne ke liye Scanner use karti hain?
---
Nahi. `Scanner` CLI/stream input ke liye hai; Spring Boot jaise web frameworks network par HTTP requests padh kar JSON payloads ko Java objects mein deserialize karte hain.
:::

### Interview me ye bolo:

- "`nextInt()` sirf number padhta hai aur trailing delimiter buffer mein chhod deta hai, isliye turant baad wala `nextLine()` khali string (ya usi line ka bacha hua text) padh leta hai."
- "`Scanner` sirf Enter par hi nahi, apne configured delimiter (default whitespace) ya stream close hone tak input ka wait karta hai."
- "`InputMismatchException` se bachne ke liye `nextInt()` se pehle `hasNextInt()` check lagana safe practice hai."
