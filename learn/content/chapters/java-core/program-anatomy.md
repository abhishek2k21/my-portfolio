---
title: Program ka shape
slug: program-anatomy
section: java-core
description: Jo Java program aap chalate ho woh class ke andar main se shuru hota hai, aur System.out.println usi se ek line likhta hai.
tags: [class, main, println]
template: concept
---

## Why it matters

Sahi words galat order mein hon to file start nahi hoti—JVM ek exact `main` header dhoondhti hai aur `Main` naam ke method ko ignore kar deti hai.

Isi tarah, agar log likhte waqt `println` ki jagah `print` use ho jaaye, to do alag events ek hi row mein chipak jaate hain aur padhne wale ko samajh nahi aata ki ek request kahan khatam hui.

Interview mein `public`, `static`, `void`, `main`, aur `String[] args` har word ka reason alag se poocha jaata hai (sirf ek ratti hui line bolna kaafi nahi), aur `print` vs `println` ka farak bhi aata hai.

## Definition

Har runnable Java program `main` naam ke method se shuru hota hai, jo ek **class** (code rakhne ka named container) ke andar hota hai. Program chalate waqt JVM `main` ko dhoondh kar sabse pehle call karti hai.

`System.out.println` us method se terminal pe ek line print karta hai aur cursor ko agli line pe le jaata hai.

Chhota example: `main` ke andar `System.out.println("Order: paneer roll");` woh line print karta hai aur line wahin khatam karta hai.

## How it works

### Class naam wala dabba hai

`public class OrderSlip` ek public class declare karta hai, isliye file ka naam `OrderSlip.java` hona zaroori hai. `public` ka matlab hai ki JVM—jo file ke bahar se aati hai—is class ko dekh aur load kar sakti hai.

Seekhte waqt ek file mein ek hi `public class` rakho. Aage classes wale chapter mein aap class ko objects ke blueprint ki tarah use karoge; abhi ke liye class ko `main` ke aas-paas ka zaroori outer wrapper samjho, jiske bina method akela nahi chal sakta.

### main ka header, ek word ek baar

JVM bilkul yahi signature dhoondhti hai: `public static void main(String[] args)`.

- **`public`:** JVM ko class ke bahar se `main` call karne deta hai.
- **`static`:** Method ko class se jodta hai taaki bina koi object banaye (`new` seekhe bina) pehle hi din se `main` chal sake.
- **`void`:** Batata hai ki `main` JVM ko koi value wapas return nahi karta—woh apna kaam karke khatam ho jaata hai.
- **`main`:** Woh exact naam jise JVM entry point ke roop mein search karti hai.
- **`String[] args`:** Command line se aane wale extra words ka array. Aaj aap isko ignore kar sakte ho, par is parameter ko hata nahi sakte—header badla to woh alag method ban jayega aur JVM use start point nahi maanegi.

### println aur print

`System` standard library ki class hai aur `out` woh output stream hai jo aapke terminal se judi hoti hai.

- `println(...)` text likh kar aakhir mein newline daalta hai.
- `print(...)` text likhta hai aur cursor ko usi line pe chhod deta hai.
- Khaali `println()` sirf ek blank newline print karta hai.

Default mein `println` use karo, jab tak aapko jaan-boojh kar usi line pe aage na likhna ho.

Asli job mein yeh yahan dikhega: backend services apne logs line-by-line likhti hain—ek missing newline do alag request logs ko ek unreadable row mein chipka deti hai.

### print, println, aur printf

| | print | println | printf |
| --- | --- | --- | --- |
| Kya hai | Text likhta hai, line pe rukta hai | Text likhta hai, line khatam karta hai | Format string ke slots bharta hai |
| Syntax | `System.out.print("Gate ")` | `System.out.println("Walk in")` | `System.out.printf("Marks: %d%n", 86)` |
| Kab use karo | Ek line ke tukde jodne | Log, slip, aam output | Number ki fixed formatting ke liye |
| Speed ya memory | Chhota | Wahi, plus newline | Format padhta hai; log line ke liye theek |
| Common pitfall | Agla log isi line pe chipak jaata hai | Do baar bulao to khali line | `%d` ke saath `double`, ya `%n` bhoolna |

Kaun sa chunoon? Normal lines ke liye `println`, tukde jodne ke liye `print`, aur jab number formatting (jaise decimal ke baad 2 digits) zaroori ho tab `printf` use karo. `printf` mein newline ke liye hamesha `%n` lagao, kyunki woh har OS pe sahi kaam karta hai.

## Example

Canteen ko dish aur counter wali slip chahiye. Output guess karo. Do lines, pehle dish.

```java OrderSlip.java run
public class OrderSlip {
    public static void main(String[] args) {
        // A canteen slip: one fact per line
        System.out.println("Order: paneer roll");
        System.out.println("Counter: 4");
    }
}
```

**Expected output**

```output
Order: paneer roll
Counter: 4
```

Class ka naam file se milta hai. `main` shuruat hai. Pehli call dish likhti hai aur line khatam karti hai. Doosri counter likhti hai aur line khatam karti hai. Abhi variable nahi hai. Quotes ka text screen ka text hai.

Ab gate pe `Gate A` ek line pe chahiye aur `Walk in` agle line pe. Guess karo line break kahan girta hai.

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

Dono `print` calls ek line share karti hain, `Gate` ke baad space ke saath. Khaali `println` us line ko khatam karta hai. Aakhri `println` `Walk in` apni line pe likhta hai. `println` jaldi laga doge to `A` neeche gir jayega.

### Khud try karo

Aap `Counter: 4` aur `Order: paneer roll` ek line pe chahte ho, beech mein space. Kaun si calls use karoge?

:::answer
Counter ke liye `print`, space aur order ke liye `print`, phir line khatam karne ko `println`. Do `println` facts ko alag lines pe rakh denge. Sirf `print` line kabhi khatam nahi karta, isliye agla output isi pe chipak jayega.
:::

Do lines guess karo. `%d` int hai. `%.2f` point ke baad do digit rakhta hai. `%n` line khatam karta hai.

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

`86` `86.00` nahi banta, kyunki `%d` poora number hai. `18.5` `18.50` banta hai kyunki `%.2f` do jagah maangta hai. Specifiers ulta karo to program run time pe fail hota hai. Format aur value milni chahiye.

Class ke naam ke baad ke words `args` mein aate hain. Command `java SlipArgs Rahul 3` hai. `args.length` batata hai kitne words aaye. `args[0]` pehla word hai.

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

`Rahul` koi variable nahi jo aapne declare kiya. Yeh text hai jo launcher ne array mein rakha. `java SlipArgs` bina extra words ke chalao to `args.length` 0 hai aur `args[0]` hai hi nahi. Bounds ka idea array chapter naam dega. Yahan do words pass karo.

## Common mistakes

- `static void public main` likhna. Header ka order us signature ka hissa hai jo JVM dhoondhti hai. `public static void main(String[] args)` follow karo.
- Method ka naam `Main` rakhna. JVM chhota naam chahti hai. Capital M woh method hai jo JVM start nahi karti.
- `print` use karke sochna ki agla log neeche aayega. `print` newline nahi lagata.
- Print statements `main` ke bahar rakhna aur ummeed rakhna ki woh chalenge. JVM `main` bulati hai. Method ke bahar chhoda code script nahi hai.

## Summary

- **Shuruat.** Jo program aap chalate ho woh `main` se shuru hota hai, us class ke andar jiska file naam milta hai.
- **public.** JVM public method ko dekh aur bula sakti hai.
- **static aur void.** `static` bina object chalta hai. `void` ka matlab `main` value return nahi karta.
- **args.** `String[] args` header mein rehna chahiye, chahe aap words ignore karo.
- **Lines.** `println` line khatam karta hai. `print` nahi karta.

Aage aap dish aur counter ko quotes ke bajaye naam wale slots mein rakho ge. Woh slots variables hain.

## Practice

1. File compile hoti hai, aur `java OrderSlip` kehta hai `main` nahi mili. Method `public static void Main(String[] args)` likha hai. Kya galat hai?

:::answer
Naam `Main` hai, capital M ke saath. JVM `main` chhote akshar mein dhoondhti hai, parameter `String[] args` ke saath. Method ka naam badlo. Class `OrderSlip` reh sakti hai. Sirf method ka naam galat tha.
:::

2. Log mein `OK` aur phir `saved` ek hi line pe chahiye. Code do `println` calls use karta hai. Kya badloge?

:::answer
Pehli call ko `print` karo taaki line khatam na ho, aur doosri call `println` rakho agar `saved` ke baad line khatam karni ho. Do `println` calls hamesha do lines banati hain.
:::

## Interview Q&A

:::qa
main static kyun hai?
---
JVM ko ek shuruati method bulana hota hai usse pehle ki aapke program ne object banaya ho. `static` ka matlab method class se juda hai, isliye call ko `new` nahi chahiye. Objects baad mein aayenge. `main` static isliye rehta hai kyunki woh entry hai, isliye nahi ki har method static hona chahiye.
:::

:::qa
public static void main(String[] args) ka har word kya karta hai?
---
`public` JVM ko bulane deta hai. `static` call ko bina object ke hone deta hai. `void` ka matlab koi value return nahi. `main` zaroori naam hai. `String[] args` command-line ke extra words rakhta hai. In hisso ko hatao ya order badlo to JVM method ko shuruat nahi maanegi.
:::

:::qa
print aur println mein farak kya hai?
---
`print` text likhta hai aur cursor usi line pe chodta hai. `println` text likhta hai aur phir newline. Khaali `println()` sirf newline likhta hai. Jab tak jaan boojh kar ek line na jodni ho, logs aur slips `println` se padhne mein aasaan hain.
:::

:::qa
Sirf print karna tha to program class mein kyun hai?
---
Java chalane wala code methods mein rakhta hai, aur methods classes mein rehte hain. File ke upar koi alag script nahi jo apne aap chale. Class dabba hai. `main` woh method hai jo JVM bulati hai. Print us method ke andar ek statement hai.
:::

:::qa
Class public ho aur file ka naam alag ho to kya hota hai?
---
`javac` file ko reject karta hai. Public class usi naam ki file mein honi chahiye, capitals ke saath. Ya file ka naam badlo ya class ka, taaki mil jaayein, phir compile karo. Compiler ne jo class file likhne se mana kiya, JVM use dekhti hi nahi.
:::
