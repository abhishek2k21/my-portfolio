---
title: Variables aur types
slug: variables
section: java-core
description: Variable ek naam wala slot hai jo ek declared type ki ek value rakhta hai. Type batata hai slot mein kya baith sakta hai.
tags: [variables, types, int, string]
template: concept
---

## Why it matters

Agar aap kisi desh ki population `int` mein daalne ki koshish karo, to code compile hi nahi hoga—aur agar koi counter `Integer.MAX_VALUE` ke baad 1 add kare, to woh bina kisi exception ke chupchaap negative ho jaata hai.

Do arab se badi order ID mein yahi overflow bug aata hai, aur kisi integer type mein fee rakhne se decimal paise gayab ho jaate hain.

Interview mein har primitive ki bit width aur range, signed range `-2^(n-1)` se `2^(n-1)-1` kyun hoti hai, `L` aur `f` suffix ka kya kaam hai, aur narrowing cast truncate kaise karti hai—yeh sab poocha jaata hai. (Boxed `Integer` equality Wrapper Classes chapter mein aayegi.)

## Definition

**Variable** memory mein ek naam wala slot hai jo ek declared type ki ek value rakhta hai. Aap pehle type chunte ho, phir naam dete ho, aur chaho to `=` se starting value rakh dete ho.

Type strictly decide karta hai ki us slot mein kya aa sakta hai; baad mein nayi value assign karne se naya slot nahi banta, bas purani value badal jaati hai. Ise ek labelled dabbe ki tarah samjho: `roll` label hai, `int` shape hai jo sirf poora number leti hai—aap `17` ki jagah `18` rakh sakte ho, par `"Meera"` nahi rakh sakte.

Chhota example: `int roll = 17;` ek `int` slot `roll` banata hai jismein `17` store hai.

## How it works

### Declaration aur initialisation

`int roll = 17;` ek hi line mein variable declare aur initialise karta hai, jabki `int roll;` sirf slot banakar use khali chhodta hai. Java kisi aise local variable ko print ya read nahi karne deta jisko pehle koi value na mili ho.

Yaad rakho ki `=` **assignment** hai, algebra wala barabar nahi: `roll = 18;` ka matlab hai slot mein `18` daal do. Variable naam letter, `_`, ya `$` se shuru ho sakta hai, Java keyword nahi ho sakta, aur case-sensitive hota hai (`Roll` aur `roll` do alag variables hain). `r` ki jagah `rollNumber` jaise clear naam rakho.

### Range tedhi kyun dikhti hai

Ek bit mein `0` ya `1` hota hai, isliye 8-bit `byte` mein `2^8 = 256` patterns bante hain. Signed integers **two's complement** use karte hain jahan sabse upar wala bit sign batata hai. Kyunki `0` ek non-negative pattern le leta hai, 8 bits `-128` se `127` (`-2^(n-1)` se `2^(n-1)-1`) cover karte hain—ek extra negative value aur `+128` nahi.

Yahi rule 32-bit `int` (`-2,147,483,648` se `2,147,483,647`) pe bhi lagta hai. Max ke baad `1` jodne par bits bina kisi error ke neeche wrap ho jaate hain—production mein counters isi tarah negative hote hain.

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

`char` unsigned hota hai kyunki woh UTF-16 character code rakhta hai, negative count nahi. `boolean` sirf `true` ya `false` dikhata hai—Java spec iski bit width fix nahi karti, isliye *"boolean 1 bit ka hota hai"* mat kaho.

`1400000000` jaisa bina suffix wala number default mein `int` hota hai, isliye `3000000000L` ke peeche `L` lagana padta hai (varna compiler reject kar dega). Isi tarah `1.5` default `double` hai, to `float` ke liye `1.5f` zaroori hai. Widening (`int` se `double`) bina cast ke ho jaati hai, jabki narrowing (`86.9` ko `int` banana) decimal ko zero ki taraf gira deti hai aur explicit cast maangti hai taaki galti se data loss na ho.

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

Maan lo humein Meera ka student card hardcoded sentence ke bajaye stored variables se print karna hai. Output guess karo: pehle naam, phir roll number, aur phir marks.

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

Har variable declare hota hai, value leta hai, aur print hota hai. `marks` apna decimal `.5` isliye rakhta hai kyunki uska type `double` hai. Agar print se pehle aap `roll = 18;` kar do, to usi slot mein `17` ki jagah `18` aa jaata hai.

Doosra program population, fee paid flag, aur section letter store karta hai. Teeno lines ka output guess karo.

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

`L` suffix Java ko batata hai ki `1400000000L` ek `long` hai, `paid` `true` print hota hai, aur `'B'` `B` print hota hai (yaad rahe ki double quotes mein `"B"` ek character ki `String` hogi, jo bilkul alag type hai).

### Khud try karo

Agar aap `int marks = 86.5;` likho, to compiler kya karega aur kaun sa type ise theek karega?

:::answer
Compiler is line ko reject kar dega kyunki `86.5` ek fractional `double` literal hai aur `int` sirf poore numbers rakhta hai. Agar decimal chahiye to `double marks = 86.5;` likho, ya poora number chahiye to `int marks = 86;` likho—Java `.5` ko chupchaap nahi girata.
:::

Ab guess karo ki `Integer.MAX_VALUE` mein `1` jodne par aur `128` ko `byte` mein cast karne par kya hota hai.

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

`2147483647 + 1` koi error nahi deta—two's complement mein `1` jodne par bits ghoom kar sabse chhote `int` (`-2147483648`) pe aa jaate hain. Isi tarah `byte` `+128` nahi rakh sakta, isliye `(byte) 128` wrap ho kar `-128` ban jaata hai.

Widening bina cast ke apne aap ho jaati hai, jabki narrowing decimal hissa gira deti hai aur explicit cast maangti hai.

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

`100` aaraam se `100.0` ban jaata hai, jabki `(int) 86.9` `86` banta hai kyunki cast decimal ko zero ki taraf truncate karta hai, `87` pe round nahi karta.

Chhote type mein cast karne par sirf utna hi bachta hai jo fit ho sake: `(int) 86.5` `86` ban jaata hai, `(int) 'A'` `65` (UTF-16 code unit) deta hai, aur `(byte) 200` `-56` pe wrap hota hai kyunki `200`, `127` se bada hai.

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

`final` variable sirf ek baar set hota hai. Constants ka naam `UPPER_SNAKE_CASE` mein rakha jaata hai taaki code padhne wale ko turant pata chale ki yeh value change nahi hogi.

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

Agar aap `PASS_MARK = 41;` likho to code compile hi nahi hoga—compiler program chalne se pehle hi `final` ki shart enforce kar deta hai.

## Common mistakes

- `=` ko "barabar hai" samajh lena: `=` slot mein value store karta hai, jabki comparison ke liye `==` operator use hota hai.
- `int` ki range se bade `long` literal ke peeche `L` bhoolna: code run hone se pehle hi compile error de deta hai.
- Naam ke liye single quotes mein `'Meera'` likhna: single quotes sirf ek `char` ke liye hain, jabki text ke liye double quotes (`"Meera"`) aur `String` type chahiye.
- Kisi local variable ko value assign kiye bina padhna ya print karna: use karne se pehle hamesha initialise karo.

## Summary

- **Slot:** Variable ek named memory slot hai jiska declared type decide karta hai ki usmein kya store ho sakta hai.
- **Assign:** `=` slot mein nayi value rakhta hai aur purani value hata deta hai.
- **Poore numbers:** Aam poore numbers ke liye `int`, aur do arab se bade numbers ke liye `long` (`L` suffix ke saath) use karo.
- **Doosre primitives:** `double` decimals ke liye, `boolean` `true`/`false` ke liye, aur `char` single quotes mein ek character ke liye hota hai.
- **Text:** Double quotes mein likhi `String` text ke liye ek object reference type hai, primitive nahi.

Agle chapter mein aap **operators** ki madad se variables ki values se nayi values nikaloge—jaise cart ka total calculate karna.

## Practice

1. Agar koi `long population = 3000000000;` bina `L` ke likhe, to kya error aayega aur aap kaise fix karoge?

:::answer
Bina `L` ke compiler `3000000000` ko `int` literal maanta hai, jo `Integer.MAX_VALUE` se bada hone ki wajah se compile error deta hai. Peeche `L` lagane (`long population = 3000000000L;`) se Java ko pata chalta hai ki yeh `long` literal hai.
:::

2. Aapko fee paid status, ek single-letter section, aur student ka naam store karna hai. Kaun se types chunoge?

:::answer
Fee status ke liye `boolean paid`, ek letter jaise `'B'` ke liye `char section`, aur naam ke liye `String name`. `int` true/false nahi rakh sakta aur `char` poora naam nahi rakh sakta.
:::

## Interview Q&A

:::qa
Variable kya hota hai?
---
Variable ek named memory slot hai jiska declared type hota hai aur jo ek value store karta hai. Naam se aap use access karte ho, type decide karta hai kya store ho sakta hai, aur `=` us slot ki value update karta hai—equality test nahi karta.
:::

:::qa
int marks = 86.5 compile kyun nahi hota?
---
`86.5` ek `double` literal hai aur Java `.5` ko chupchaap gira kar use `int` mein fit nahi karti. Fraction rakhne ke liye `double marks = 86.5;` use karo, ya poora number chahiye to `86` likho.
:::

:::qa
long kab chuno aur int kab?
---
`long` tab chuno jab value `int` ki ~2.14 arab limit se upar ja sake—jaise badi database IDs, timestamps, ya population—aur bade literals pe `L` lagao. Aam counts, marks, aur loop indexes ke liye `int` rakho.
:::

:::qa
String primitive se kaise alag hai?
---
`int`, `double`, `boolean`, aur `char` jaise primitives value ko seedha slot mein rakhte hain aur `null` nahi ho sakte. `String` double quotes mein likha text ke liye ek object type hai, jiska variable object ka reference rakhta hai (aur `null` ho sakta hai), jabki single quotes mein ek character `char` hota hai.
:::

:::qa
Legal variable name ke rules kya hain?
---
Naam letter, `_`, ya `$` se shuru hona chahiye, aur uske baad letters, digits, `_`, ya `$` aa sakte hain. Digit se shuru nahi kar sakte, `class` ya `int` jaise Java keywords use nahi kar sakte, aur naam case-sensitive hote hain (`roll` aur `Roll` alag hain).
:::
