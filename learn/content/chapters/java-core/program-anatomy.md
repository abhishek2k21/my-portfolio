---
title: Program ka Structure
slug: program-anatomy
section: java-core
description: Har runnable Java program ek class ke andar main se shuru hota hai, aur System.out terminal pe lines likhta hai.
tags: [class, main, println]
template: concept
---

## Why it matters

Sahi words galat signature mein hone par JVM program start hi nahi karti—woh lowercase `main(String[] args)` dhoondhti hai aur `Main` ko ignore kar deti hai. Isi tarah `println` ki jagah `print` use karne se alag-alag logs ek hi line mein chipak jaate hain.

Asli job mein yeh yahan dikhega: CLI tools aur services startup flags `String[] args` se padhte hain aur structured log lines standard output par likhte hain.

## Definition

Har runnable Java program **`main`** method se shuru hota hai, jo ek **`class`** ke andar hota hai aur jiska naam `.java` file se match karta hai.

- `public static void main(String[] args)` woh exact entry point hai jise JVM sabse pehle call karti hai.
- `System.out.println(...)` terminal pe text print karke line end karta hai.

## How it works

### 1. Class Wrapper

`public class OrderSlip` ek public container declare karta hai, isliye file ka naam `OrderSlip.java` hona chahiye. Java mein loose top-level functions nahi hote—har executable statement kisi method ke andar aur har method kisi class ke andar hota hai.

### 2. `public static void main(String[] args)` ka Matlab

- **`public`:** JVM ko class ke bahar se `main` call karne deta hai.
- **`static`:** JVM ko bina koi object banaye seedha class par `main` chalane deta hai.
- **`void`:** `main` JVM ko koi value return nahi karta.
- **`main`:** Exact lowercase entry-point naam jise JVM dhoondhti hai.
- **`String[] args`:** Startup par pass kiye gaye command-line arguments ka array. Ise hatane par JVM use entry point nahi maanti.

### 3. `print` vs `println` vs `printf`

| | print | println | printf |
| --- | --- | --- | --- |
| Kya hai | Text likh kar usi line pe rehta hai | Text likh kar newline deta hai | Placeholders ke saath formatted text likhta hai |
| Syntax | `System.out.print("Gate ")` | `System.out.println("Walk in")` | `System.out.printf("Marks: %d%n", 86)` |
| Kab use karo | Ek line ko tukdon mein jodna | Logs, slips, normal output | Fixed decimals (`%.2f`) ya aligned tables |
| Common pitfall | Agla log isi line se chipak jaana | Do baar call pe extra blank line | `double` pe `%d` ya `%n` ki jagah `\n` |

Kaun sa chunein? Normal lines ke liye `println`, ek hi line mein tukde jodne ke liye `print`, aur formatted numbers ke liye `%n` (OS-independent newline) ke saath `printf` use karo.

## Example

Pehle `print` aur `println` se line breaks ka control dekho.

```java PrintVersusPrintln.java run
public class PrintVersusPrintln {
    public static void main(String[] args) {
        // print stays on the line; println ends it
        System.out.print("Gate ");
        System.out.print("A");
        System.out.println();
        System.out.println("Walk in");
    }
}
```

**Expected output**

```output
Gate A
Walk in
```

- Dono `print` calls ek hi line par rehte hain, empty `println()` line end karta hai, aur `Walk in` nayi line par aata hai.

Ab `printf` se numbers format karo (`%d` `int` ke liye, `%.2f` do decimals ke liye, `%n` newline ke liye).

```java PrintfDemo.java run
public class PrintfDemo {
    public static void main(String[] args) {
        // %d is an int, %.2f is a double with two decimals, %n ends the line
        System.out.printf("Marks: %d%n", 86);
        System.out.printf("Fee: %.2f%n", 18.5);
    }
}
```

**Expected output**

```output
Marks: 86
Fee: 18.50
```

- `%.2f` `18.5` ko `18.50` banata hai. Galat specifier (jaise `18.5` ke saath `%d`) runtime pe exception deta hai.

Aakhir mein, `String[] args` se startup arguments padho (`java SlipArgs Rahul 3`).

```java SlipArgs.java run args:Rahul|3
public class SlipArgs {
    public static void main(String[] args) {
        // args are the words after the class name
        System.out.println(args.length);
        System.out.println(args[0]);
        System.out.println(args[1]);
    }
}
```

**Expected output**

```output
2
Rahul
3
```

- `args.length` `2` hai, jahan `args[0]` mein `"Rahul"` aur `args[1]` mein `"3"` hai.

### Khud try karo

Aapko `Counter: 4` aur `Order: paneer roll` ek hi line mein space ke saath print karne hain. Kaun se calls use karoge?

:::answer
`System.out.print("Counter: 4");` aur phir `System.out.println(" Order: paneer roll");` use karo. Pehle call par `println` lagane se dono alag lines par aa jayenge.
:::

## Common mistakes

- **`Main` capital likhna:** JVM sirf lowercase `main(String[] args)` ko entry point maanti hai.
- **Modifiers ka order bigaadna:** Hamesha `public static void main(String[] args)` likho.
- **Logs mein `print` use karna:** Newline na hone se alag-alag log entries ek hi row mein chipak jaati hain.
- **Method ke bahar statements likhna:** Executable code `main` (ya kisi aur method) ke andar hona chahiye, seedha class body mein nahi.

## Summary

- Runnable Java program ek `class` ke andar `main` se shuru hota hai, aur class ka naam `.java` file se match karta hai.
- `public` JVM ko access deta hai, `static` bina object banaye chalata hai, aur `void` kuch return nahi karta.
- `String[] args` command-line arguments rakhta hai aur `main` signature mein rehna zaroori hai.
- `println` newline lagata hai, `print` usi line pe rehta hai, aur `printf` `%d`, `%.2f`, `%n` se format karta hai.
- Executable statements methods ke andar likhe jaate hain, seedha class body mein nahi.

Aage aap values ko **variables** mein store karna seekhoge taaki numbers aur text hardcode na karne padein.

## Practice

1. `OrderSlip.java` compile ho jaati hai, par `java OrderSlip` kehta hai `main` nahi mila. Header `public static void Main(String[] args)` hai. Kya galti hai?

:::answer
`Main` mein `M` capital hai. Java case-sensitive hai aur JVM sirf lowercase `main(String[] args)` dhoondhti hai. `Main` ko `main` karke dubara compile karo.
:::

## Interview Q&A

:::qa
main static kyun hota hai?
---
JVM startup par bina koi object banaye `main` call karti hai. `static` lagane se `main` class se bind ho jaata hai aur `new` ke bina call ho sakta hai.
:::

:::qa
public static void main(String[] args) ke har word ka kya matlab hai?
---
`public` JVM ko bahar se access deta hai, `static` bina object banaye run karne deta hai, `void` matlab no return value, `main` exact entry-point naam hai, aur `String[] args` command-line arguments rakhta hai.
:::

:::qa
print, println, aur printf mein kya farak hai?
---
`print` cursor ko usi line pe rakhta hai, `println` newline add karta hai, aur `printf` `%d`, `%.2f`, aur `%n` jaise placeholders se formatted output likhta hai.
:::

:::qa
Agar public class ka naam .java file se alag ho to kya hota hai?
---
`javac` compile error deta hai. `public class` ko exact usi naam (case ke saath) ki `.java` file mein save karna zaroori hai.
:::
