---
title: StringBuilder
slug: string-builder
section: java-core
description: StringBuilder ek badalne wala buffer hai, taaki loop har pass pe naya String na banaye.
tags: [stringbuilder, stringbuffer, append]
template: concept
---

## Why it matters

Roll call jo har student pe `plus = plus + name` kare, har pass pe ab tak ke naam naye `String` mein copy karti hai. Teen naam theek dikhte hain. Sau naam ki list badhti hui line baar baar copy karti hai. Purani lines garbage ban jati hain. Matlab koi variable unhe pakadta nahi. Screen pe sahi text hai. Isliye bug galat jawab nahi hai. Bug cost hai. Interviewer yeh chahta hai. `+` copy kyun karta hai. `length` ke saath `capacity` ka matlab kya hai. `StringBuffer` pe lock kab chahiye. Asli job mein receipt ki line order items ke loop mein banti hai.

## Definition

StringBuilder characters ka ek buffer hai jo badal sakta hai. `append`, `insert`, `delete`, aur `reverse` usi buffer ko badalte hain. `toString` buffer ko naye `String` mein copy karta hai jab aapko pichhle chapter wala fixed text chahiye. English mein is buffer ko `StringBuilder` kehte hain.

Chhota example: `new StringBuilder().append("chai").append(" 20").toString()` `String` `chai 20` hai.

## How it works

### Loop copy kyun karta hai

`String` badalta nahi. `plus = plus + name` `plus` ko edit nahi kar sakta. Woh naya `String` banata hai jisme ab tak ka sab hai. Phir `plus` us naye object pe point karta hai. Purana object chhoot jata hai. Pehle pass pe pehla naam copy hota hai. Doosre pass pe pehla aur doosra copy hota hai. Copies judti jati hain. Teen tukdon wala ek expression, jaise greeting, ek hi join hai. Woh theek hai. Nuksan loop ke andar assignment ka hai. Har pass naya `String` khatam karta hai.

`StringBuilder` ek `char` buffer rakhta hai. Woh ek count bhi rakhta hai ki kitne slots use ho rahe hain. `append` khali slots mein likhta hai. Jab shabd fit ho, naya buffer nahi banta. Aapka variable usi object pe rehta hai. Switch karne ki wajah yahi hai. Ek buffer. Kai edits. Aakhir mein ek `String`.

### length aur capacity

`length()` batata hai kitne characters use mein hain. `capacity()` batata hai buffer grow se pehle kitne characters samayega. `new StringBuilder()` capacity 16 aur length 0 se shuru hota hai. `"samosa"` append karne pe length 6 hoti hai. Capacity 16 rehti hai. Spare room isliye hai taaki agla chhota append sasta pade.

Jab text fit na ho, buffer badhta hai. JDK ka rule `(oldCapacity * 2) + 2` hai. 16 se agla size 34 hai. Dono numbers print kar sakte ho. Yeh specified hain. Yeh har run pe badalne wala hash nahi hai. `new StringBuilder("idli")` buffer ko word ki length plus 16 pe set karta hai. Isliye `"idli"` capacity 20 se shuru hota hai. `ensureCapacity` jaldi room maang sakta hai agar line lambi honi hai. Zaroori nahi. Growth bina us call ke bhi hoti hai.

Dono numbers mat mila dena. Capacity 16 ka matlab text 16 characters nahi hai. `toString` sirf `length()` characters copy karta hai. Spare slots copy nahi hote.

### Edits

`append` end pe jodta hai. `insert(index, text)` tail ko right shift karta hai aur us index pe likhta hai. `delete(start, end)` range hatata hai. End index exclusive hai. `substring` wala hi rule hai. `reverse` buffer ko usi jagah palat deta hai. Inme se kisi ke baad bhi variable usi builder pe point karta hai. Yeh `trim` ka ulta hai. `trim` purana `String` chhod kar naya deta tha.

`toString` builder ko khali nahi karta. Uske baad aur append kar sakte ho. Jo `String` aap le chuke ho, woh fixed rehta hai. `String` badal nahi sakta. Baad ke appends agle `toString` mein dikhte hain.

### String, StringBuilder, aur StringBuffer

`StringBuffer` ke paas wahi `append`, `insert`, `delete`, `reverse`, `length`, `capacity`, aur `toString` hain. Farak lock ka hai. Lock ka matlab ek waqt pe ek hi kaam likh sake, taaki likhai fat na jaaye. `StringBuffer` ki har edit synchronized hai. Do threads ek buffer share kar saken bina write ko faade. Thread ka matlab ek alag kaam hai jo doosre kaam ke saath chal sakta hai. Threads Multithreading chapter mein aate hain. Tab tak aap buffer threads mein share nahi karte. Lock sirf cost hai.

| | String | StringBuilder | StringBuffer |
| --- | --- | --- | --- |
| Kya hai | Fixed text | Mutable buffer, bina lock | Mutable buffer, lock ke saath |
| Syntax | `"chai" + " 20"` | `box.append("chai")` | `box.append("chai")` |
| Kab use karo | Naam, id, result jo edit nahi hoga | Ek thread pe text jodne ka loop | Buffer jo do threads sach mein share karein |
| Speed ya memory | Har join pe naya object | Spare capacity mein edit | Wahi edits, aur lock |
| Common pitfall | Loop mein `plus = plus + name` | `toString` bhoolna jab method ko String chahiye | Ek thread pe aadat se use karna |

Kaun sa chunoon? Jo value rukni chahiye, woh `String` hai. Ek thread pe loop mein jo line banti hai, woh `StringBuilder` hai. `StringBuffer` tab chuno jab do threads wahi buffer share karein. Ek thread ko lock nahi chahiye.

Builder ko method mein bhejna buffer share karta hai. Method ko reference ki copy milti hai. `append` object ko edit karta hai. Pass-by-value ki woh kahani Methods chapter ki hai. Yahan yaad rakho. `append` har us variable ko dikhta hai jo usi builder pe point kare. Variable ko dubara assign karna, `box = new StringBuilder()`, us variable ko naye buffer pe le jata hai. Purana buffer jaisa tha waisa rehta hai.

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
