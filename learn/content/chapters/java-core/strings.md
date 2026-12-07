---
title: Strings
slug: strings
section: java-core
description: String methods, equals versus ==, immutability, aur StringBuilder.
tags: [string, equals, stringbuilder]
---

## Why it matters

`String` text rakhta hai, lekin yeh primitive nahi hai. Yeh ek class hai. Variable us object ka reference rakhta hai. Double quotes wala literal, jaise `"Abhishek"`, ek `String` object banata hai. Single quotes sirf `char` ke liye hain. `"A"` aur `'A'` same cheez nahi.

Is chapter mein teen sawal hain. `String` immutable kyun hai, aur `trim` purane text ko chhedta kyun nahi? `equals` aur `==` alag sawal kyun poochte hain? Loop mein `+` mahanga kyun padta hai, aur `StringBuilder` us copy ko kaise bachata hai?

Examples ek naam saaf karte hain, phir do alag objects ko compare karte hain, phir ek sheher ka naam jodte hain. Dono files poori hain. Output neeche hai. Methods ko call karke dekho, phir socho: purana variable badla, ya naya object bana?

Backend mein naam, email, aur city har request pe `String` hain. `==` se email compare karoge to kabhi-kabhi sahi dikhega aur kabhi galat. `equals` letters dekhta hai. Yeh chapter wahi farak haath mein deta hai, taaki login ka check bharose layak ho.

## Definition

String ek object hai jo text rakhta hai. Yeh immutable hai: toUpperCase jaisa method naya String lautaata hai aur purana waisa hi chhodta hai. == references compare karta hai, characters nahi. equals characters compare karta hai. StringBuilder woh mutable buffer hai jab aap loop mein bahut saara text jod rahe ho.

## Example

Brute force lamba text loop ke andar + se banata hai. Har + ab tak ka text naye String mein copy karta hai. Us loop ke liye better aur optimal tool StringBuilder hai, jo ek buffer mein append karta hai. Ek comparison ke liye optimal check equals hai, == nahi. == woh brute mistake hai jo sirf tab pass hoti hai jab dono variables ek hi object pe point karein.

#### 1.1 Immutability

Immutable ka matlab hai: object banne ke baad uske andar ke letters badalte nahi. `trim`, `toLowerCase`, aur `substring` purane `String` ko edit nahi karte. Woh naya `String` return karte hain. Aap naya reference pakad ke rakhte ho. Purana reference purane object pe hi rehta hai.

#### 1.2 Useful methods

`length()` ek method hai, isliye parentheses hain. Array pe `length` field thi. `String` pe method hai. `"Abhishek"` mein `8` characters hain. Index `0` se `7` tak. Space count mein tabhi aata hai jab woh string mein ho. `clean` pe spaces hat chuki hain, isliye length `8` hai, `12` nahi.

`substring(0, 0)` khali string deta hai. `substring(0, 8)` poora `"Abhishek"` deta hai, kyunki end length ke barabar ho sakta hai. `substring(0, 9)` crash karega, `StringIndexOutOfBoundsException`. Length se aage mat jaana. Crash wala call is chapter ke program mein nahi hai.

```java UserName.java run
public class UserName {
    public static void main(String[] args) {
        // trim removes spaces on both sides
        String raw = "  Abhishek  ";
        String clean = raw.trim();
        System.out.println(clean);
        System.out.println(clean.length());
        System.out.println(clean.toLowerCase());
        System.out.println(clean.substring(0, 3));
    }
}
```

**Expected output**

```output
Abhishek
8
abhishek
Abh
```

Pehli line trimmed text hai, quotes ke bina. Doosri line method `length()` hai. Teesri line naya lower-case string hai. Chauthi line teen characters hain, end index chhod kar. `raw` print nahi hua. Agar use print karte to kinare ke spaces dikhte.

### 2. Comparing text

Do naam same dikhte hain. Sawal yeh hai ki aap letters compare kar rahe ho, ya yeh ki dono variables ek hi object ko point kar rahe hain. Java mein yeh do alag operators aur methods hain.

#### 2.1 equals

`equals` ek method hai. `String` usme letters compare karta hai. Same characters, same order, same length ho to result `true` hota hai. Ek letter alag ho to `false`. Case bhi matter karta hai. `"Java".equals("java")` false hai. Case hatana ho to pehle `toLowerCase()` se naya string lo, phir `equals` karo.

`equals` ko `=` mat samajhna. `=` assign hai. `equals` sawal poochta hai aur `boolean` deta hai. `if` ki condition mein wahi `boolean` chahiye. Naam check, city check, code check, sab `equals` se honge.

#### 2.2 The == trap

```text
String a = new String("java");
String b = new String("java");
boolean sameObject = a == b;
boolean sameLetters = a.equals(b);
```

`sameObject` false rahega. `sameLetters` true rahega. Program yeh dono line print karta hai, aur saath mein ek `StringBuilder` bhi chalata hai. Builder agle section mein hai. File wahi pe aayegi, jab append ka reason clear ho.

> Yaad rakho: text compare karna ho to `equals` use karo. `==` poochta hai ki reference same object pe hai ya nahi.

### 3. Building text

Naam jodna, path jodna, aur log line jodna roz ka kaam hai. Chhoti jagah `+` theek hai. Loop mein wahi `+` naye objects ki line laga deta hai.

#### 3.1 Why + in a loop is costly

`String` immutable hai, isliye `line + i` purane `line` ko lamba nahi karta. Woh naya `String` banata hai. Purane saare letters naye object mein copy hote hain, phir naya hissa copy hota hai. Purana object peeche chhoot jaata hai.

```text
String line = "";
for (int i = 0; i < 1000; i++) {
    line = line + i;
}
```

Yeh sketch hai, poori file nahi. Har `+` naya `String` hai. `line` har baar naye object ko point karta hai. Purane objects baad mein garbage ho jaate hain. Result sahi hai. Raasta mehnga hai.

#### 3.2 StringBuilder

`println` builder ko print karte waqt uska text le leta hai. Aapko beech mein `toString()` khud likhne ki zaroorat nahi, jab tak aap `String` variable na chahte ho. `String done = city.toString();` likhoge to wahan ek `String` banega, ek baar. Loop ke har chakkar mein nahi.

Compare wala program dono ideas ek saath dikhata hai. Pehle do `String` objects, `==` false, `equals` true. Phir builder se sheher ka naam.

```java CompareNames.java run
public class CompareNames {
    public static void main(String[] args) {
        // two objects, same letters, different references
        String a = new String("java");
        String b = new String("java");
        System.out.println(a == b);
        System.out.println(a.equals(b));
        StringBuilder city = new StringBuilder("Ben");
        city.append("galuru");
        System.out.println(city);
    }
}
```

**Expected output**

```output
false
true
Bengaluru
```

`false` reference ka jawab hai. `true` letters ka jawab hai. `Bengaluru` builder ka buffer hai. Teen line teen sawal hain. Unhe ek result mat samajhna.

## Dry run

UserName Abhishek print karta hai. Yeh us method ke baad ka text hai jo file call karti hai, jaise trim ya case change. Call se pehle wala variable aur printed value ko milao. CompareNames false print karta hai. Characters match nahi hue, ya code ne aisi comparison use ki jo characters nahi dekhti. Use badalne se pehle padho kaun sa method false laaya.

## Common mistakes

- Text ko == se compare karna aur use equal kehna kyunki pool mein ek baar chal gaya.
- Yeh expect karna ki toUpperCase original variable badal de. Returned String use karna padta hai.
- Null String pe method call karna. Yeh NullPointerException deta hai.
- Badi report loop mein + se banana aur hairaan hona ki yeh slow kyun hai.

## Summary

- **1. String is an object.** Jab type class ho, value seedha box mein nahi baithti.
- **2. Comparing text.** Sawal yeh hai ki aap letters compare kar rahe ho, ya yeh ki dono variables ek hi object ko point kar rahe hain.
- **3. Building text.** Naam jodna, path jodna, aur log line jodna roz ka kaam hai.
- text compare karna ho to `equals` use karo. `==` poochta hai ki reference same object pe hai ya nahi.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `raw.trim()` call karke `raw` ko print karo to spaces kyun rehti hain? Result kahan jaata hai?

:::answer
**Jawab:** Spaces `raw` pe isliye rehti hain kyunki `trim` purane text ko edit nahi karta. Result ek naya String hai, aur us call ne use kisi variable mein rakha hi nahi. 1. `raw` ki value `" Abhishek "` hai. Kinare pe do do spaces hain.

```java StrTrimAnswer.java run
public class StrTrimAnswer {
    public static void main(String[] args) {
        // trim returns a new String; raw still points at the old text
        String raw = "  Abhishek  ";
        raw.trim();
        System.out.println(raw);
        String clean = raw.trim();
        System.out.println(clean);
    }
}
```

**Expected output**

```output
  Abhishek  
Abhishek
```
:::

2. `"Abhishek"` pe `substring(0, 3)` `"Abh"` kyun hai? Index `3` include kyun nahi hota?

:::answer
**Jawab:** `"Abhishek"` pe `substring(0, 3)` `"Abh"` hai kyunki end index `3` range mein shamil nahi. Indexes `0`, `1`, aur `2` aate hain: `A`, `b`, `h`. 1. String ke characters zero se ginte hain. `A` index `0`, `b` index `1`, `h` index `2`, `i` index `3`. 2.

```java StrSubAnswer.java run
public class StrSubAnswer {
    public static void main(String[] args) {
        // end index 3 is excluded, so only indexes 0, 1, and 2 are copied
        String name = "Abhishek";
        System.out.println(name.substring(0, 3));
        System.out.println(name.charAt(3));
    }
}
```

**Expected output**

```output
Abh
i
```
:::

3. `length()` parentheses maangta hai, array ka `length` nahi. Dono mein farak kya hai?

:::answer
**Jawab:** `length()` parentheses maangta hai kyunki String pe yeh method hai. Array ka `length` field hai, isliye `steps.length` parentheses ke bina likhte hain. 1. Method call ka matlab hai: object se kaam karwao aur result lo. `"Abhishek".length()` aath characters gin kar `8` deta hai. 2.

```java StrLenAnswer.java run
public class StrLenAnswer {
    public static void main(String[] args) {
        // length() is a method on the String; length on an array is a field
        String name = "Abhishek";
        int[] steps = {3000, 5200, 4100, 8000, 2500, 6000, 7000};
        System.out.println(name.length());
        System.out.println(steps.length);
    }
}
```

**Expected output**

```output
8
7
```
:::

## Interview Q&A

:::qa
String immutable hone ka matlab kya hai?
---
Immutable ka matlab hai object ke andar ke letters baad mein badalte nahi. `trim` aur `toLowerCase` purane `String` ko edit nahi karte. Woh naya `String` return karte hain. Aap naya reference save karo to naya text milta hai. Purana variable purana text hi dikhata hai.
:::

:::qa
substring(0, 3) "Abh" kyun deta hai?
---
`substring` ka start index andar hota hai aur end index bahar. `0` se shuru, `3` se pehle rukna, iska matlab indexes `0`, `1`, aur `2` hain. `"Abhishek"` mein yeh `A`, `b`, `h` hain. `i` index `3` pe hai, isliye woh is call mein nahi aata. End ko length ke barabar rakh sakte ho, usse aage nahi.
:::

:::qa
equals aur == text pe alag kyun hain?
---
`equals` letters compare karta hai. `String` is method mein characters, order, aur length dekhta hai. Same text ho to `true`. `==` objects pe reference compare karta hai. Dono variables ek hi object ko point karte hon to `true`. Alag objects, same letters, to `==` false rehta hai aur `equals` true hota hai.
:::

:::qa
String pool ko lightly samajhne ka sahi tareeka kya hai?
---
Literal `"java"` ko JVM ek pool mein rakh sakti hai, taaki wahi text doosri baar naya object na bane. Do variables bina `new` ke same literal pakadte hain to `==` true ho sakta hai. Yeh sharing hai. Yeh "letters barabar hain" ka proof nahi hai. `new String("java")` pool se alag object bana sakta hai.
:::

:::qa
Loop mein + costly kyun padta hai?
---
Har `+` naya `String` banata hai, kyunki purana `String` badal nahi sakta. Naye object mein purane saare letters copy hote hain, phir naya hissa. Loop ka agla chakkar phir se copy karta hai. Chakkar badhte hain to copy bhi badhti hai. Do ya teen hisse jodne mein yeh cost chhoti hai.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Strings](https://docs.oracle.com/javase/tutorial/java/data/strings.html)
2. [String](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html)
3. [StringBuilder](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/StringBuilder.html)
4. [Comparing strings](https://docs.oracle.com/javase/tutorial/java/data/comparestrings.html)
5. [Characters](https://docs.oracle.com/javase/tutorial/java/data/characters.html)
6. [Numbers and strings](https://docs.oracle.com/javase/tutorial/java/data/index.html)
