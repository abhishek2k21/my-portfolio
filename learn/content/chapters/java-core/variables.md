---
title: Variables aur types
slug: variables
section: java-core
description: Variable ek naam wala slot hai jo ek declared type ki ek value rakhta hai. Type batata hai slot mein kya baith sakta hai.
tags: [variables, types, int, string]
template: concept
---

## Why it matters

Population ko `int` mein daalo to line compile nahi hoti. `Integer.MAX_VALUE` se ek aage jodo to counter negative ho jaata hai. Exception nahi aata.

Order id jo lagbhag do arab se badi ho, yahi bug hai. Fee jis type mein fraction ke bits na hon, wahi bug hai. Yeh us program mein hota hai jo order aur fee rakhta hai.

Interviewer har primitive ki bit width aur range sunta hai. Range `-2^(n-1)` se `2^(n-1)-1` kyun hai, yeh alag sawal hai. `L` aur `f` kyun hain, yeh alag sawal hai. Narrowing cast truncate karti hai, yeh bhi alag hai. Boxed `Integer` ki equality Wrapper Classes ka topic hai. Yahan use mat kholo.

## Definition

Variable ek naam wala slot hai. Woh ek declared type ki ek value rakhta hai. Aap pehle type chunte ho. Phir naam. Phir `=` se value rakh sakte ho.

Type faisla karta hai slot mein kya allowed hai. Baad ki assignment value badal deti hai. Doosra slot nahi banati.

Ise labelled dabba samjho, kyunki dabba sach mein ek value rakhta hai. Label naam hai, `roll`. Dabbe ki shape type hai, `int`, isliye sirf poora number fit hota hai. Aaj andar `17` hai. Aap 17 ki jagah 18 rakh sakte ho. Number wale dabbe mein "Meera" nahi rakh sakte.

Chhota example: `int roll = 17;` slot banata hai. Naam `roll` hai. Type `int` hai. Andar 17 hai.

## How it works

### Declaration aur initialisation

`int roll = 17;` ek line mein declare aur initialise karta hai. `int roll;` slot banata hai aur use khali chodta hai.

Java local variable ko print nahi karne degi jab use kabhi value na mili ho. Padhne se pehle value rakho.

`=` assignment hai. Algebra wala barabar nahi. `roll = 18;` ka matlab hai slot mein 18 rakho.

Naam letter, `_`, ya `$` se shuru hota hai. Uske baad letters, digits, `_`, aur `$` chalenge. `roll2` theek hai. `2roll` nahi. Java keywords naam nahi ban sakte. `r` se behtar `rollNumber` hai. Capitals matter karte hain. `Roll` aur `roll` do slots hain.

### Range tedhi kyun dikhti hai

Bit 0 ya 1 hota hai. Byte 8 bits hai, isliye `2^8 = 256` patterns. Signed integer two's complement use karta hai. Upar wala bit negative mark karta hai.

Yeh 256 patterns `-2^(n-1)` se `2^(n-1)-1` tak hain. 8 bits pe yeh -128 se 127 hai. Zero ek non-negative pattern leta hai. Isliye negative side pe ek extra value hai. +128 nahi hai.

Yahi rule badhta hai. 32-bit `int` -2147483648 se 2147483647 tak hai. Top pe 1 jodo to bits neeche lapet jaate hain. Java exception nahi deta. Yahi chup wrap hai. Production mein counter isi se negative ho jaata hai. Production ka matlab hai woh program jo log sach mein chala rahe hain.

| type | bits | range |
| --- | --- | --- |
| byte | 8 | -128 se 127 |
| short | 16 | -32768 se 32767 |
| int | 32 | -2147483648 se 2147483647 |
| long | 64 | -2^63 se 2^63-1 |
| char | 16 | 0 se 65535, unsigned |
| float | 32 | lagbhag ±3.4×10^38, har integer nahi |
| double | 64 | lagbhag ±1.8×10^308 |
| boolean | language fix nahi karti | true ya false |

`char` unsigned hai kyunki woh UTF-16 code unit rakhta hai, negative count nahi. `boolean` sirf true ya false hai. Language bit width ka promise nahi karti. "boolean ek bit hai" mat kaho jaise spec ne kaha ho.

Nanga number jaise `1400000000` `int` hai. Jo value fit na ho, jaise `3000000000`, use `L` chahiye. Bina `L` compiler use `int` maan kar reject karta hai. `1.5` `double` hai. `float` slot ko `1.5f` chahiye. Suffix isliye hai kyunki default literal zyada chaudi type hai. Chupchap narrowing bits fenk degi.

Widening, jaise `int` se `double`, is size ki value rakhti hai. Cast nahi maangti. `86.9` ko `int` mein narrowing fraction zero ki taraf giraati hai. Cast maangti hai, kyunki aap jaan boojh kar jaankari fenk rahe ho.

### int, long, double, aur float

| | int | long | double | float |
| --- | --- | --- | --- | --- |
| Kya hai | 32-bit poora number | 64-bit poora number | 64-bit fraction | 32-bit fraction |
| Syntax | `int n = 17;` | `long n = 3000000000L;` | `double fee = 18.5;` | `float fee = 18.5f;` |
| Kab use karo | Count, index, marks | Do arab se badi id | Asli fraction, jaise average | Is course mein lagbhag kabhi nahi |
| Speed ya memory | Aam CPU width | Do words; integer exact rehta hai | 2^53 ke baad har integer exact nahi | Aur kam exact integers |
| Common pitfall | Overflow bina error ke lapetta hai | Badi literal pe `L` bhoolna | Do paise pe `==` | `float fee = 18.5;` compile nahi hota |

Kaun sa chunoon? Aam count ke liye `int`. Number do arab ke aage ja sake to `long`. Fraction sach ho to `double`. `float` tab tak chhodo jab tak library na maange. Paise ko poore paise mein `int` ya `long` rakho.

### Primitive aur reference

| | primitive | reference (String aur doosre objects) |
| --- | --- | --- |
| Kya hai | Value slot mein baithti hai | Slot object ka reference rakhta hai |
| Syntax | `int roll = 17;` | `String name = "Meera";` |
| Kab use karo | Number, `boolean`, ek `char` | Text, aur baad mein har object |
| Speed ya memory | Object header nahi | Heap pe object; `null` ho sakta hai |
| Common pitfall | `int` mein `null` ki ummeed | `==` se identity compare, text nahi |

Kaun sa chunoon? Naam `String` hai. Count primitive hai. Boxed `Integer` ki equality alag sawal hai. Woh Wrapper Classes chapter mein aayegi.

### String primitive nahi hai

`String` text rakhta hai, double quotes mein: `String name = "Meera";`. `String` object type hai. Variable us text ko refer karta hai.

Baad mein use `null` diya ja sakta hai. `null` ka matlab hai koi text nahi. Primitive `int` kabhi `null` nahi ho sakta. Aaj `null` ki zaroorat nahi. Yeh dekhna hai ki `"Meera"` aur `'M'` alag hain.

Text banana aur badalna strings wale chapter ka kaam hai. Yahan aap use store karke print karte ho.

### Jab type galat box ho

Counts ke liye `int` use karo jinhe aap exact jodoge. `double` tab jab fraction sach ho, jaise marks ka average. `10.5` ko `int` mein mat daalo. Compiler use chupchap fraction giraane ke bajaye reject karta hai.

`long` tab jab number lagbhag do arab se aage ja sake. `boolean` haan-ya-na fact ke liye, jaise "fee paid." Naam ke liye `String`.

Asli job mein yeh yahan dikhega. Order id jo `int` se badi ho jaye `long` ban jaati hai. Galat type ki fee production mein ek rupaye ki ladai ban jaati hai.

:::diagram
title: Ek naam wala slot
caption: Slot ka naam roll hai, type int hai, aur andar value 17 hai. Type box ki shape hai, doosri value nahi.
lane: roll | int | 17
:::

## Example

Volunteer Meera ka card stored facts se chapna chahta hai, ek jami hui sentence se nahi. Output guess karo. Naam, phir roll, phir marks.

```java StudentCard.java run
public class StudentCard {
    public static void main(String[] args) {
        // One named slot for each fact on the card
        String name = "Meera";
        int roll = 17;
        double marks = 86.5;
        System.out.println(name);
        System.out.println(roll);
        System.out.println(marks);
    }
}
```

**Expected output**

```output
Meera
17
86.5
```

Har variable banta hai, bharta hai, aur print hota hai. `marks` fraction rakhta hai kyunki type `double` hai. Print se pehle `roll = 18` karo to screen 18 dikhati hai. Purana 17 gaya. Slot ab bhi ek hai.

Doosra program population, paid flag, aur section letter rakhta hai. Teen lines guess karo.

```java TypeDemo.java run
public class TypeDemo {
    public static void main(String[] args) {
        // long needs L; char uses single quotes
        long population = 1400000000L;
        boolean paid = true;
        char section = 'B';
        System.out.println(population);
        System.out.println(paid);
        System.out.println(section);
    }
}
```

**Expected output**

```output
1400000000
true
B
```

`L` population ko `long` mein rakhta hai. `true` word true bankar print hota hai. `'B'` B bankar print hota hai. `"B"` ek character ki `String` hoti, alag type, chahe dikhne mein milti ho.

### Khud try karo

Aapne `int marks = 86.5;` likha. Compiler kya karta hai, aur kaun sa type theek karta hai?

:::answer
Compiler line reject karta hai. `86.5` mein fraction hai, aur `int` sirf poore numbers rakhta hai. Fraction chahiye to `double marks = 86.5;` likho. Sach mein poora number chahiye to khud `int marks = 86;` likho. Java se ummeed mat rakho ki woh `.5` chupchap gira de.
:::

Wrap guess karo. Top `int` plus one, phir 128 ka `byte` cast.

```java OverflowDemo.java run
public class OverflowDemo {
    public static void main(String[] args) {
        // Two's complement wraps past the top bit
        int top = Integer.MAX_VALUE;
        System.out.println(top);
        System.out.println(top + 1);
        byte low = (byte) 128;
        System.out.println(low);
    }
}
```

**Expected output**

```output
2147483647
-2147483648
-128
```

`2147483647 + 1` error nahi hai. Bits minimum `int` pe lapet jaate hain. `(byte) 128` +128 nahi rakh sakta, isliye wahi wrap -128 deta hai.

Widening ko cast nahi chahiye. Narrowing fraction girati hai aur cast maangti hai.

```java CastDemo.java run
public class CastDemo {
    public static void main(String[] args) {
        // Widening keeps the value; narrowing drops the fraction
        int rupees = 100;
        double widened = rupees;
        int narrowed = (int) 86.9;
        System.out.println(widened);
        System.out.println(narrowed);
    }
}
```

**Expected output**

```output
100.0
86
```

`100` `100.0` banta hai kyunki is range ka har `int` `double` mein fit hota hai. `86.9` `86` banta hai kyunki cast fraction zero ki taraf fenk deta hai. Yeh 87 pe round nahi karta.

Cast chhote slot mein copy karta hai aur jo fit na ho use gira deta hai. `(int) 86.5` 86 hai, 87 nahi. Yeh truncate karta hai. Round nahi karta. `'A'` as `int` 65 hai, code unit. `(byte) 200` 200 nahi rakh sakta, isliye bits -56 pe lapet jaate hain.

```java CastMore.java run
public class CastMore {
    public static void main(String[] args) {
        // A cast toward a smaller type drops what does not fit
        System.out.println((int) 86.5);
        System.out.println((int) 'A');
        System.out.println((byte) 200);
    }
}
```

**Expected output**

```output
86
65
-56
```

`final` slot ek baar set hota hai. Constant ka naam `UPPER_SNAKE_CASE` hota hai, taaki padhne wala dekhe yeh counter nahi hai.

```java PassMark.java run
public class PassMark {
    public static void main(String[] args) {
        // final means this slot is set once
        final int PASS_MARK = 40;
        System.out.println(PASS_MARK);
    }
}
```

**Expected output**

```output
40
```

`PASS_MARK = 41` compile nahi hota. Compiler doosri assignment rokta hai, JVM nahi. Yahi `final` ka matlab hai.

## Common mistakes

- `=` ko dimaag mein "barabar hai" samajhna. Woh value rakhta hai. Comparison baad ka operator hai.
- `int` se bade `long` literal pe `L` bhoolna. Line program chalne se pehle fail hoti hai.
- Naam ke liye `'Meera'` likhna. Single quotes ek `char` hain. Naam ko `"Meera"` aur type `String` chahiye.
- Local variable ko value se pehle padhna. Declare karo, value rakho, phir print karo.

## Summary

- **Slot.** Variable ek naam jagah hai ek value ke liye, aur type batata hai wahan kya baith sakta hai.
- **Assign.** `=` slot mein value rakhta hai aur jo pehle tha use hata deta hai.
- **Poore numbers.** `int` aam poora number hai. `L` wala `long` bade numbers rakhta hai.
- **Doosre facts.** `double` fraction rakhta hai, `boolean` true ya false hai, aur `char` single quotes mein ek character hai.
- **Text.** Double quotes wali `String` text ka object type hai, primitive nahi.

Aage operators in slots ki values se naya value banayenge, jaise cart ka total. Slots rehte hain. Hisaab naya hai.

## Practice

1. Sheher ki population `1400000000` hai aur aapne use `int` mein rakha. Kya tootta hai, aur kya likhoge?

:::answer
Woh number 32-bit `int` mein nahi aata. `long population = 1400000000L;` likho. `L` literal ko `long` banata hai. Bina uske compiler digits ko `int` maanta hai aur overflow reject karta hai.
:::

2. Naam ke saath fee-paid fact aur section letter chahiye. Kaun se types chunoge?

:::answer
Fee ke liye `boolean paid`, ek letter jaise `'B'` ke liye `char section`, aur naam ke liye `String name`. `int` true ya false nahi rakhta. `char` poora naam nahi rakhta. Har fact ko apna box milta hai.
:::

## Interview Q&A

:::qa
Variable kya hai?
---
Variable ek naam wala slot hai jiska type declare hai aur jo ek value rakhta hai. Naam se aap use pakadte ho. Type batata hai kya store ho sakta hai. `=` wali assignment value badalti hai. Iska matlab mathematical barabar nahi hai.
:::

:::qa
int marks = 86.5 compile kyun nahi hota?
---
`86.5` fraction ki wajah se `double` literal hai. `int` sirf poore numbers rakhta hai. Java assignment mana karti hai, `.5` nahi girati. Use `double` mein rakho, ya 86 likho agar sach mein poora number chahiye.
:::

:::qa
long kab chuno, int kab?
---
`long` tab jab value `int` ki had, lagbhag do arab, se aage ja sake, jaise badi ginti ya population. Literal pe `L` lagao. Aam counts, rolls, aur loop indexes ke liye `int` rakho taaki code aam width pe rahe.
:::

:::qa
String primitive se kaise alag hai?
---
`int`, `double`, `boolean`, aur `char` jaise primitives value seedha rakhte hain aur `null` nahi ho sakte. `String` text ka object type hai, double quotes mein. Variable us object ko refer karta hai. Single quotes mein ek character `char` hai, `String` nahi.
:::

:::qa
Legal variable name ke rules kya hain?
---
Letter, `_`, ya `$` se shuru karo. Phir letters, digits, `_`, ya `$`. Digit se shuru mat karo. `class` ya `int` jaisa keyword mat use karo. `roll` aur `Roll` alag hain. `rollNumber` jaisa padhne layak naam rakho.
:::
