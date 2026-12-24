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

Maan lo canteen ko dish aur counter wali ek printed slip chahiye. Pehle output guess karo: do lines hongi, pehle dish aur phir counter.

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

Class ka naam file (`OrderSlip.java`) se match karta hai, aur `main` program ka entry point hai. Pehli `println` call dish print karke line khatam karti hai, aur doosri counter ko agli line pe print karti hai—abhi koi variable nahi hai, isliye quotes ke andar ka text bilkul waise hi screen pe dikhta hai.

Ab maan lo gate display pe `Gate A` ek line pe aur `Walk in` agli line pe dikhana hai. Guess karo line break kahan padega.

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

Dono `print` calls ek hi line share karti hain, jismein `Gate` ke baad wala space bhi shaamil hai. Khaali `println()` us line ko khatam karta hai, aur aakhri `println` `Walk in` ko apni nayi line pe likhta hai. Agar aapne pehle hi `println` laga diya hota, to `A` agli line pe chala jaata.

### Khud try karo

Aap `Counter: 4` aur `Order: paneer roll` ko ek hi line pe, beech mein ek space ke saath print karna chahte ho. Kaun si calls use karoge?

:::answer
Counter ke liye `print`, beech ke space aur order ke liye `print`, aur phir line khatam karne ke liye `println` use karo. Do `println` calls dono ko alag lines pe bhej dengi, jabki sirf `print` use karne se line khatam nahi hogi aur agla output usi pe chipak jaayega.
:::

Ab in do lines ka output guess karo: `%d` ek `int` ke liye hai, `%.2f` decimal ke baad do digits rakhta hai, aur `%n` line khatam karta hai.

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

`86` bina decimal ke print hota hai kyunki `%d` poora number dikhata hai, jabki `18.5` `18.50` ban jaata hai kyunki `%.2f` do decimal places fix karta hai. Agar specifiers ulte kar diye to program runtime pe crash ho jaayega—format aur value ka type match hona zaroori hai.

Class ke naam ke baad command line pe diye gaye words `args` mein aate hain. Is command `java SlipArgs Rahul 3` mein `args.length` batata hai ki kitne words aaye, aur `args[0]` pehla word rakhta hai.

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

`Rahul` aapka likha koi variable nahi hai, balki command-line text hai jo launcher ne `args` array mein daala hai. Agar aap `java SlipArgs` bina kisi extra word ke chalao, to `args.length` `0` hoga aur `args[0]` padhne par error aayega (array bounds hum Arrays chapter mein padhenge).

## Common mistakes

- `static void public main` likhna: modifiers ka order JVM ke dhoondhe jaane wale signature ka hissa hai, isliye hamesha `public static void main(String[] args)` likho.
- Method ka naam `Main` rakhna: Java case-sensitive hai, aur JVM sirf lowercase `main` ko hi entry point maanti hai.
- `print` use karke sochna ki agla log agli line pe aayega: `print` kabhi newline nahi lagata.
- Print statements ko `main` ke bahar seedha class ke andar chhod dena: executable code hamesha method ke andar rehta hai aur JVM `main` se shuru karti hai.

## Summary

- **Shuruat:** Har runnable Java program `main` method se shuru hota hai, jo apni file se match karne wali class ke andar hota hai.
- **`public`:** JVM ko class ke bahar se `main` call karne ki permission deta hai.
- **`static` aur `void`:** `static` bina object banaye `main` ko chalne deta hai, aur `void` batata hai ki `main` koi value return nahi karta.
- **`args`:** `String[] args` ko `main` ke header mein rakhna zaroori hai, chahe aap command-line arguments use na bhi karo.
- **Lines:** `println` line khatam karta hai, jabki `print` cursor ko usi line pe rakhta hai.

Agle chapter mein aap dish aur counter jaisi values ko quotes mein likhne ke bajaye named memory slots mein store karoge, jinhe **variables** kehte hain.

## Practice

1. File compile ho jaati hai, lekin `java OrderSlip` kehta hai ki `main` nahi mila—code mein `public static void Main(String[] args)` likha hai. Kya galat hai?

:::answer
Method ka naam capital `M` ke saath `Main` likha hai. JVM sirf lowercase `main` (parameter `String[] args` ke saath) dhoondhti hai, isliye `Main` ko `main` karne se yeh theek ho jaayega aur class ka naam `OrderSlip` hi rahega.
:::

2. Ek log line mein `OK saved` ek hi line pe aana chahiye, lekin code mein do `println` calls likhi hain. Kya badloge?

:::answer
Pehli call ko `print("OK ")` kar do taaki woh usi line pe ruke, aur doosri call ko `println("saved")` rakho taaki `saved` ke baad line khatam ho jaaye. Do `println` calls hamesha do alag lines banati hain.
:::

## Interview Q&A

:::qa
main static kyun hota hai?
---
JVM ko program ke koi bhi object banne se pehle entry-point method call karna hota hai. `main` ko `static` rakhne se woh class se jud jaata hai aur JVM use bina `new` ke chala sakti hai. (Aage aap jo methods banaoge un sabka `static` hona zaroori nahi—sirf `main` entry point hone ki wajah se `static` rehta hai.)
:::

:::qa
public static void main(String[] args) ka har word kya karta hai?
---
`public` JVM ko bahar se call karne deta hai, `static` bina object banaye chalne deta hai, `void` batata hai ki koi value return nahi hogi, `main` woh exact entry-point naam hai jo JVM dhoondhti hai, aur `String[] args` startup pe diye gaye command-line arguments rakhta hai. `String[] args` hatane ya badalne se JVM use entry point nahi maanegi.
:::

:::qa
print aur println mein kya farak hai?
---
`print` text likh kar cursor ko usi line pe chhod deta hai, jabki `println` text ke baad ek newline daalta hai (aur khaali `println()` sirf ek blank newline print karta hai). Logs aur slips ke liye default mein `println` use karo, jab tak ek hi line kai calls se na banani ho.
:::

:::qa
Sirf ek line print karne ke liye bhi program ko class mein kyun wrap karte hain?
---
Java mein executable code hamesha methods ke andar hota hai aur methods classes ke andar hote hain—top-level loose scripts allowed nahi hain. Class zaroori outer container hai, `main` entry-point method hai, aur `System.out.println` uske andar ki statement hai.
:::

:::qa
Agar class public ho aur file ka naam alag ho, to kya hota hai?
---
`javac` compile error dekar file reject kar deta hai. Ek `public class` ko capital letters samet bilkul usi naam ki `.java` file mein save karna hota hai, isliye dobara compile karne se pehle file ya class ka naam match karna padega.
:::
