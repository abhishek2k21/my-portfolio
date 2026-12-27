---
title: Program ka Structure
slug: program-anatomy
section: java-core
description: Har runnable Java program ek class ke andar main se shuru hota hai, aur System.out terminal pe lines likhta hai.
tags: [class, main, println]
template: concept
---

## Why it matters

Aapki `.java` file mein baaki sab kuch sahi ho, par agar aapne galti se `Main` ka `M` capital likh diya ya `String[] args` hata diya, to JVM program start hi nahi karegi. Isi tarah logs mein `println` ki jagah `print` laga diya to alag-alag log lines ek hi line mein chipak jaati hain.

CLI tools aur backend services startup flags `String[] args` se leti hain aur output standard stream pe likhti hain—isliye ratne ke bajaye yeh samajhna zaroori hai ki `main` ka har ek keyword wahan kyun hai.

## Definition

Har runnable Java program **`main`** method se shuru hota hai, jo ek **`class`** ke andar likha hota hai. Agar woh class `public` hai (jaise hamare programs mein), to uska naam `.java` file ke naam se exact match hona chahiye; non-public top-level class pe ye rule nahi lagta.

`public static void main(String[] args)` woh standard entry-point signature hai jise JVM sabse pehle dhoondhti hai, aur `System.out.println(...)` terminal pe text print karke cursor nayi line pe le jaata hai.

## How it works

### Java har cheez ko class mein kyun rakhti hai?

Agar aapne Python ya C dekhi hai, to shayad lage ki seedha file ke top par `System.out.println("Hi")` kyun nahi likh sakte? Java mein loose top-level functions allowed hi nahi hain. Har executable line kisi method ke andar honi chahiye, aur har method kisi `class` ke andar. Jab aap `public class OrderSlip` banate ho, to aap us container ka naam fix kar rahe ho—isi wajah se `javac` maangta hai ki file ka naam bhi exact `OrderSlip.java` ho.

### `public static void main(String[] args)` ko ek-ek karke samjho

In paanchon words ko ratna band karo—har word JVM ke ek seedhe sawaal ka jawab deta hai:

- **`public`**: JVM aapki class ke bahar se `main` call karti hai. Agar `main` `public` nahi hoga, to JVM ko use call karne ki permission hi nahi milegi.
- **`static`**: Startup ka scene socho—jab aap `java OrderSlip` chalate ho, tab tak `OrderSlip` ka koi object `new` se bana hi nahi hai! `static` lagane se `main` class se jud jaata hai aur JVM bina object banaye seedha `OrderSlip.main(...)` call kar sakti hai.
- **`void`**: `main` khatam hone par program end ho jaata hai. Yeh JVM ko koi value return nahi karta, isliye return type `void` hai.
- **`main`**: Yeh bas exact lowercase naam hai jise JVM dhoondhne ke liye programmed hai. `Main` likhoge to JVM use normal method samajh kar ignore kar degi.
- **`String[] args`**: Terminal mein class name ke baad jo words dete ho (jaise `java SlipArgs Rahul 3`), woh is `String` array mein aate hain. Ise hata doge to woh ek alag overloaded method ban jayega aur JVM use run nahi karegi.

Ek classic interview detail: modifiers ko aage-peeche karke `static public void main(String[] args)` likhna **compile error nahi hai**—yeh bilkul normal compile aur run hota hai (`public static` bas standard convention hai), jabki return type `void` hamesha `main` ke theek pehle rehna chahiye.

### `print` vs `println` vs `printf`

| | print | println | printf |
| --- | --- | --- | --- |
| Kya hai | Text likh kar usi line pe rehta hai | Text likh kar newline deta hai | Placeholders ke saath formatted text likhta hai |
| Syntax | `System.out.print("Gate ")` | `System.out.println("Walk in")` | `System.out.printf("Marks: %d%n", 86)` |
| Kab use karo | Ek line ko tukdon mein jodna | Logs, slips, normal output | Fixed decimals (`%.2f`) ya aligned tables |
| Common pitfall | Agla log isi line se chipak jaana | Bina argument `println()` call se blank line aati hai (do `println("x")` calls se nahi) | `double` pe `%d` lagana (`\n` bhi chalta hai, par platform line separator ke liye `%n` behtar hai) |

Normal output ke liye `println` default rakho, ek hi line tukdon mein jodni ho to `print` use karo, aur decimals ya columns format karne hon to `%n` (platform-specific line separator: Linux/macOS par `\n` aur Windows par `\r\n`) ke saath `printf` chalao.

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

Dono `print` calls ek hi line par rehte hain, empty `println()` line end karta hai, aur `Walk in` nayi line par aata hai.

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

`%.2f` `18.5` ko `18.50` banata hai. Galat specifier (jaise `18.5` ke saath `%d`) runtime pe exception deta hai.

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

`args.length` `2` hai, jahan `args[0]` mein `"Rahul"` aur `args[1]` mein `"3"` hai.

### Khud try karo

Aapko `Counter: 4` aur `Order: paneer roll` ek hi line mein space ke saath print karne hain. Kaun se calls use karoge?

:::answer
`System.out.print("Counter: 4");` aur phir `System.out.println(" Order: paneer roll");` use karo. Pehle call par `println` lagane se dono alag lines par aa jayenge.
:::

## Common mistakes

- `Main(String[] args)` mein `M` capital likhna—JVM sirf lowercase `main` ko entry point maanti hai.
- `String[] args` hata dena ya `void` return type badal dena, jisse launcher ko `main` milta hi nahi (dhyaan rahe ki `static public void main(String[] args)` likhna error nahi hai, bas `void` hamesha `main` ke theek pehle hona chahiye).
- Logs mein `print` use karna, jisse alag-alag messages ek hi row mein chipak jaate hain.
- Executable code ko `main` (ya kisi method) ke bahar seedha class body mein likh dena.

## Summary

- Runnable Java program ek `class` ke andar `main` se shuru hota hai; sirf `public` top-level class ka naam `.java` file se match hona zaroori hai.
- `public` JVM ko access deta hai, `static` bina object banaye chalata hai, aur `void` kuch return nahi karta.
- `String[] args` command-line arguments rakhta hai aur `main` signature mein rehna zaroori hai.
- `println` newline lagata hai, `print` usi line pe rehta hai, aur `printf` `%d`, `%.2f`, `%n` se format karta hai.
- Executable statements methods ke andar likhe jaate hain, seedha class body mein nahi.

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

### Interview me ye bolo:

- "JVM bina object banaye entry point call karne ke liye `public static void main(String[] args)` signature dhoondhta hai."
- "`public` aur `static` ka order aage-peeche likhna legal hai—`static public void main(String[] args)` bilkul sahi compile hota hai."
- "`println` print karne ke baad nayi line mein le jaata hai, jabki `print` cursor ko usi line par rakhta hai."
