---
title: Input Read Karna
slug: reading-input
section: java-core
description: Scanner standard input se lines aur numbers padhta hai, aur nextInt() ke baad bache newline ko handle karna zaroori hai.
tags: [scanner, input]
template: concept
---

## Why it matters

Hardcoded values sirf ek fixed case test karti hain. CLI input padhte waqt `nextInt()` ke turant baad `nextLine()` call karne par woh silently `""` de deta hai kyunki `nextInt()` buffer mein trailing newline chhod deta hai.

Asli job mein yeh yahan dikhega: internal CLI tools operator input ke liye `Scanner` use karte hain, jabki backend web APIs `System.in` ke bajaye network se HTTP/JSON requests leti hain.

## Definition

**`Scanner`** (`java.util.Scanner`) ek utility class hai jo input source—jaise keyboard (`System.in`)—se text aur numbers parse karti hai.

- `new Scanner(System.in)` standard input se judta hai aur Enter dabane tak wait karta hai.
- Returned value ko matching variable (`nextLine()` ke liye `String`, `nextInt()` ke liye `int`) mein store karo.

## How it works

### 1. Ek Scanner, Aur `System.in` Pe Close Mat Karo

`java.util.Scanner;` import karo aur `System.in` par **ek** hi `Scanner` rakho—do scanners alag-alag buffering karke input chura lete hain. Chhote programs mein `scanner.close()` mat chalao, kyunki woh poore JVM process ke liye `System.in` band kar deta hai.

### 2. `nextInt()` vs `nextLine()` aur Leftover Newline

`nextInt()` sirf digits padhta hai aur whitespace/newline se pehle ruk jaata hai, jisse woh newline stream mein hi reh jaati hai. Agla `nextLine()` us bachi newline ko kha kar empty string `""` return kar deta hai.

Ise theek karne ke liye text padhne se pehle ek extra `scanner.nextLine()` call karo, ya sab kuch `nextLine()` se padh kar baad mein parse karo.

| | `nextInt()` | `nextLine()` |
| --- | --- | --- |
| Kya padhta hai | Ek whole number (whitespace pe rukta hai) | Spaces ke saath poori bachi line |
| Syntax | `int marks = scanner.nextInt();` | `String name = scanner.nextLine();` |
| Buffer behavior | Trailing newline stream mein chhodta hai | Newline ko consume karke hata deta hai |
| Common pitfall | Non-digits par `InputMismatchException` | `nextInt()` ke turant baad `""` dena |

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

- `nextLine()` `"Meera"` padhta hai aur newline consume kar leta hai.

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

- Extra `scanner.nextLine()` `nextInt()` ki bachi newline clear karta hai, isliye `name` ko `""` ke bajaye `"Rahul"` milta hai.

### Khud try karo

Aap `scanner.nextInt()` call karte ho aur user `84 marks` type karta hai. `marks` mein kya aayega?

:::answer
`marks` mein `84` aayega. `nextInt()` `84` ke baad space pe ruk jaata hai, aur `marks` word agle `next()` ya `nextLine()` ke liye buffer mein bacha rehta hai.
:::

## Common mistakes

- **`import java.util.Scanner;` bhoolna:** `java.util` `java.lang` ki tarah automatic import nahi hota.
- **`nextInt()` ke turant baad `nextLine()` chalana:** Bachi newline padh kar `""` de deta hai.
- **`nextInt()` ko letters dena:** Runtime par `InputMismatchException` throw hota hai.
- **Program ke beech `Scanner(System.in)` close karna:** Poore JVM process ke liye `System.in` band ho jaata hai.

## Summary

- `Scanner(System.in)` keyboard/standard input padhta hai aur Enter dabane tak wait karta hai.
- `nextLine()` poori line ko `String` ke roop mein padhta hai aur newline consume karta hai.
- `nextInt()` whole number parse karta hai aur trailing newline buffer mein chhod deta hai.
- `nextInt()` ke baad `nextLine()` chalane se pehle ek extra `scanner.nextLine()` se bachi newline clear karo.
- `System.in` par ek hi `Scanner` rakho aur stdin zaroori ho to `close()` mat karo.

Aage aap input values ke hisaab se code path choose karne ke liye **conditionals** (`if`, `else`, aur `switch`) seekhoge.

## Practice

1. Ek CLI program `nextInt()` se `int` ID padhta hai, phir `nextLine()` se customer name, aur naam hamesha blank aata hai. Kyun, aur kaise fix karoge?

:::answer
`nextInt()` ne trailing newline buffer mein chhodi, jise `nextLine()` ne turant padh kar `""` return kar diya. Naam padhne se pehle `nextInt()` ke turant baad ek extra `scanner.nextLine()` call karo.
:::

## Interview Q&A

:::qa
nextInt() ke baad nextLine() empty string kyun return karta hai?
---
`nextInt()` sirf digits padhta hai aur newline buffer mein chhod deta hai. Agla `nextLine()` turant us newline ko dekh kar `""` return kar deta hai. Pehle ek extra `scanner.nextLine()` se use clear karo.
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
