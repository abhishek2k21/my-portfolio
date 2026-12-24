---
title: StringBuilder
slug: string-builder
section: java-core
description: StringBuilder ek badalne wala buffer hai, taaki loop har pass pe naya String na banaye.
tags: [stringbuilder, stringbuffer, append]
template: concept
---

## Why it matters

Agar aap loop ke andar `plus = plus + name` karke naamon ko jodte ho, to har iteration mein ab tak ka poora text ek naye `String` mein copy hota hai. Teen naamon mein farak nahi dikhta, par sau naamon pe hazaaron temporary garbage objects ban jaate hain—output sahi dikhta hai, isliye asli bug galat answer nahi balki bekaar memory aur speed cost hai.

Interview mein `+` loop mein copy kyun banata hai, `length()` aur `capacity()` mein kya farak hai, aur `StringBuffer` pe lock kab chahiye—yeh sab poocha jaata hai.

Asli job mein yeh yahan dikhega: order items ke loop mein multi-line receipt ya CSV row banana.

## Definition

**`StringBuilder`** ek mutable character buffer hai jismein aap `append`, `insert`, `delete`, aur `reverse` se usi buffer ko in-place edit kar sakte ho, bina har baar naya object banaye. Jab aakhir mein ek immutable `String` chahiye ho, tab `.toString()` call kar lo.

Chhota example: `new StringBuilder().append("chai").append(" 20").toString()` ek `String` `"chai 20"` banata hai.

## How it works

### Loop copy kyun karta hai

Kyunki `String` immutable hai, `plus = plus + name` purane `plus` ko edit nahi kar sakta—woh har baar ek naya `String` banata hai, `plus` ko uspe point karta hai, aur purane ko garbage collection ke liye chhod deta hai. (Ek line ki greeting mein `+` use karna bilkul theek hai; dikkat loop ke andar `+=` repeat karne mein hai.)

`StringBuilder` ke paas ek internal character buffer aur used slots ka count hota hai. `append` seedha khali slots mein likh deta hai—ek hi buffer, kai edits, aur aakhir mein ek `.toString()`.

### length aur capacity

`length()` batata hai abhi kitne characters store hain, jabki `capacity()` batata hai resize hone se pehle buffer mein kul kitni jagah hai. `new StringBuilder()` `length() == 0` aur `capacity() == 16` se start hota hai; `"samosa"` append karne ke baad `length()` `6` ho jaati hai aur `capacity()` `16` hi rehti hai.

Jab text current capacity se zyada ho jaaye, to JDK buffer ko `(oldCapacity * 2) + 2` formula se badhata hai (yani `16` se seedha `34`). `new StringBuilder("idli")` ki starting capacity `4 + 16 = 20` hoti hai. Agar aapko pehle se pata ho ki text lamba hoga to `ensureCapacity(...)` call kar sakte ho, warna yeh khud bhi grow ho jaata hai. Yaad rakho: `toString()` sirf `length()` wale characters copy karta hai, extra spare capacity nahi.

### Edits

`append(...)` aakhir mein jodta hai, `insert(index, text)` baaki text ko right shift karke beech mein daalta hai, `delete(start, end)` `[start, end - 1]` range hatata hai (`substring` ki tarah end exclusive), aur `reverse()` buffer ko in-place palat deta hai. Har operation usi `StringBuilder` object ko badalta hai.

`toString()` call karne se builder khali **nahi** hota—aap uske baad bhi aur `append` karke dubara `toString()` le sakte ho.

### String, StringBuilder, aur StringBuffer

`StringBuffer` mein bilkul wahi methods hain jo `StringBuilder` mein hain, bas uska har method `synchronized` (locked) hota hai taaki multiple threads ek hi buffer ko bina data kharab kiye share kar sakein. Single thread pe woh lock sirf extra cost hai, isliye jab tak do threads ek buffer share na karein, `StringBuilder` hi use karo.

| | String | StringBuilder | StringBuffer |
| --- | --- | --- | --- |
| Kya hai | Immutable text | Mutable buffer, bina lock | Mutable buffer, lock ke saath |
| Syntax | `"chai" + " 20"` | `box.append("chai")` | `box.append("chai")` |
| Kab use karo | Naam, ID, constant jo badlega nahi | Single thread pe loop mein text jodna | Jab multiple threads ek hi buffer share karein |
| Speed ya memory | Har join pe naya object | Spare capacity mein in-place edit | Wahi edits, plus synchronization lock |
| Common pitfall | Loop mein `+` use karna | `String` chahiye hone par `.toString()` bhoolna | Single thread pe aadat se use karna |

Kaun sa chunoon? Fixed text ke liye `String`, single thread pe loop mein text banane ke liye `StringBuilder`, aur sirf jab multiple threads ek hi buffer mutate karein tab `StringBuffer`.

Method mein `StringBuilder` pass karne par Java reference ki copy bhejta hai—isliye method ke andar `append()` caller ke buffer ko badal deta hai, jabki `box = new StringBuilder()` sirf local parameter ko naye buffer pe point karta hai.

## Example

Teen naam, ek baar `+` se aur ek baar builder se. Dono lines guess karo. Phir yeh dekho ki woh equal hain ya nahi.

```java JoinNames.java run
public class JoinNames {
    public static void main(String[] args) {
        // + builds a new String each pass; append keeps one buffer
        String[] names = {"Meera", "Rahul", "Aman"};
        String plus = "";
        for (int i = 0; i < names.length; i++) {
            if (i > 0) {
                plus = plus + ", ";
            }
            plus = plus + names[i];
        }
        StringBuilder box = new StringBuilder();
        for (int i = 0; i < names.length; i++) {
            if (i > 0) {
                box.append(", ");
            }
            box.append(names[i]);
        }
        System.out.println(plus);
        System.out.println(box.toString());
        System.out.println(plus.equals(box.toString()));
    }
}
```

**Expected output**

```output
Meera, Rahul, Aman
Meera, Rahul, Aman
true
```

Letters milte hain. `equals` true hai. Cost output mein nahi dikhti. Chhota test problem chhupa deta hai. Har `plus = plus + ...` ne ek `String` chhoda. Har `append` ne `box` mein likha. Loop ka fix builder hai. `+` ek greeting ke liye rakho.

Slip ek hi buffer pe badalti hai. Prefix, cut, suffix, phir palat. Teen lines guess karo.

```java EditSlip.java run
public class EditSlip {
    public static void main(String[] args) {
        // insert, delete, and reverse edit this buffer
        StringBuilder slip = new StringBuilder("paneer");
        slip.insert(0, "extra ");
        System.out.println(slip.toString());
        slip.delete(0, 6);
        slip.append(" roll");
        System.out.println(slip.toString());
        slip.reverse();
        System.out.println(slip.toString());
    }
}
```

**Expected output**

```output
extra paneer
paneer roll
llor reenap
```

`insert(0, "extra ")` `paneer` ko right shift karta hai. `"extra "` chhe characters hai. `delete(0, 6)` woh prefix hatata hai aur `paneer` chhodta hai. End index exclusive hai. `append` suffix usi object pe jodta hai. `reverse` un characters ko usi jagah palat-ta hai. Aakhri line doosra board nahi hai. `String` ko inme se har step ke liye naya object chahiye hota.

Capacity room hai. Length text hai. Aakhri line `StringBuffer` hai, wahi appends ke saath.

```java CapacityNote.java run
public class CapacityNote {
    public static void main(String[] args) {
        // capacity is the room; length is how much text sits in it
        StringBuilder box = new StringBuilder();
        System.out.println(box.capacity());
        box.append("samosa");
        System.out.println(box.length());
        System.out.println(box.capacity());
        box.append("0123456789!");
        System.out.println(box.length());
        System.out.println(box.capacity());
        StringBuilder named = new StringBuilder("idli");
        System.out.println(named.capacity());
        StringBuffer twin = new StringBuffer();
        twin.append("gate");
        twin.append(" A");
        System.out.println(twin.toString());
    }
}
```

**Expected output**

```output
16
6
16
17
34
20
gate A
```

Khali builder mein 16 ki jagah hai. Length 0 hai. Pehli print 16 hai. `"samosa"` unme se 6 slots leti hai. Room 16 rehta hai. `"0123456789!"` 11 aur characters hain. Length 17 ho jati hai. Woh fit nahi. Capacity `(16 * 2) + 2` ho jati hai, yani 34. `"idli"` ek `String` se banta hai. Uska room `4 + 16` hai, yani 20. `StringBuffer` `gate A` print karta hai. Letters wahi hain jo builder print karta. Lock hi farak hai. Is program mein ek thread hai. Lock yahan kuch nahi kharidta.

Khud try karo. Builder mein `"idli"` hai. Aap `append(" vada")` karte ho. `toString` do baar print karte ho. Beech mein koi aur edit nahi. Dono lines kya hain?

:::answer
Dono lines `idli vada` hain. `toString` current buffer copy karta hai aur use khali nahi karta. Doosri print wahi builder padhti hai. Kisi ne use edit nahi kiya. Baad ka `append` us call ke baad, agle `toString` mein dikhega.
:::

## Common mistakes

- Lambi line `plus = plus + name` se banana aur teen naam ke test se faisla karna.
- Builder ki `capacity` print karke use text ki length kehna.
- `toString` bhool kar builder us method ko dena jise `String` chahiye. Builder pe `equals` `String.equals` nahi hai.
- `delete` ko aise use karna jaise end index shamil ho. Woh exclusive hai, `substring` ki tarah.
- Ek thread pe `StringBuffer` isliye chunna kyunki naam safe lagta hai. Lock us buffer ke liye hai jise do threads share karein.
- Sochna ki `append` naya builder deta hai jise store karna zaroori hai. Woh isi ko edit karta hai. Return wahi buffer hai, isliye chaining chalti hai. Akela `append` use pehle hi badal chuka hota hai.

## Summary

- **Ek buffer.** `append`, `insert`, `delete`, aur `reverse` usi `StringBuilder` ko edit karte hain.
- **Copy.** Loop mein `plus = plus + name` har pass naya `String` banata hai. Ek join ka woh bill nahi hota.
- **Room aur text.** `capacity` buffer ka size hai. `length` use ho rahe characters hain. Growth `(old * 2) + 2` hai.
- **toString.** Yeh fixed `String` copy karta hai aur builder ko chhod deta hai.
- **Lock.** `StringBuffer` wahi API hai aur lock jodta hai. Ek thread `StringBuilder` use kare.

Agla chapter Methods hai. Wahan aap kaam ke block ko naam doge, use values doge, aur value wapas loge.

## Practice

1. `String line = "";` aur array `chai`, phir `idli` hai. Loop `line = line + item;` hai, comma nahi. Loop ke baad `line` mein kya hai? Do item literals ke alawa assignments ne kitne `String` objects banaye?

:::answer
line mein chaiidli hai. Pehli assignment chai ka String banati hai. Doosri chaiidli ka String banati hai aur purana line chhod deti hai. Assignments se do naye String objects hain. Doosre ne chai ko phir copy kiya. StringBuilder dono shabd ek buffer mein append karta hai. toString ek baar call hota hai. Letters dono taraf mil sakte hain. Copy woh hissa hai jo output chhupata hai.
:::

2. Builder ki `length` 6 hai aur `capacity` 16. Aap ek character append karte ho. Uske baad `length` aur `capacity` kya hain?

:::answer
length 7 hai. capacity 16 rehti hai, kyunki 7 us room mein fit hai jo 16 se shuru hua. Capacity tab badhti hai jab nayi length use paar kare. 16 se agla size 34 hai. Woh jump tab tak intezaar karta hai jab length 17 na ho. toString phir bhi 7 characters copy karega, 16 nahi.
:::

## Interview Q&A

:::qa
Loop ke andar plus copy kyun karta hai, jab ek plus expression theek hai?
---
String badal nahi sakta. Isliye plus = plus + name naya String banata hai aur plus ko uspe point karta hai. Har pass ab tak ka text copy karta hai. Teen tukdon wala ek expression ek baar khatam hota hai. Loop us khatam ko dohrata hai. StringBuilder ek buffer ki spare capacity mein likhta hai. toString aakhir mein ek baar copy karta hai. Print hue letters dono taraf mil sakte hain.
:::

:::qa
length aur capacity mein farak kya hai?
---
length un characters ki ginti hai jo use mein hain. capacity yeh hai ki buffer grow se pehle kitne rakh sakta hai. Khali StringBuilder capacity 16 aur length 0 se shuru hota hai. samosa append karne pe length 6 hoti hai aur capacity 16 rehti hai. 16 ke baad JDK (oldCapacity * 2) + 2 se badhta hai, isliye agli capacity 34 hai. toString length characters copy karta hai, spare slots nahi.
:::

:::qa
StringBuffer kab chunoge, StringBuilder kyun nahi?
---
StringBuffer tab chuno jab do threads wahi ek buffer share karein. Uski edits synchronized hain. Methods StringBuilder se milte hain: append, insert, delete, reverse, aur toString. Ek thread pe lock sirf cost hai, isliye receipt ka loop StringBuilder use kare. Threads Multithreading chapter ka topic hain. Jab tak buffer share na karo, lock nahi chahiye.
:::

:::qa
Kya toString builder ko khali karta hai?
---
Nahi. toString current characters ko naye String mein copy karta hai aur buffer ko jaisa tha waisa chhodta hai. Beech mein edit na ho to doosra toString wahi line print karta hai. Jo String aap le chuke ho, woh nahi badalta. Aage ke appends sirf baad ke toString mein dikhte hain. Khali buffer chahiye to setLength(0) ya naya builder. Is chapter ke programs ko uski zaroorat nahi.
:::

:::qa
delete(0, 6) chhe characters index 1 se kyun nahi hain?
---
Indexes 0 se shuru hote hain, aur end exclusive hai, substring wala hi rule. delete(0, 6) index 0 se 5 tak hatata hai. Jo builder paneer se shuru ho, insert(0, "extra ") aage chhe characters rakhta hai, aur delete(0, 6) woh prefix hata deta hai. Delete ke baad bhi variable usi builder pe point karta hai.
:::
