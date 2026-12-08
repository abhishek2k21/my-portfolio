---
title: Variables aur types
slug: variables
section: java-core
description: Variable ek naam wala slot hai jo ek declared type ki value rakhta hai. Type batata hai slot mein kya baith sakta hai.
tags: [variables, types, int, string]
template: concept
---

## Why it matters

Attendance wala volunteer margin mein likhta hai "Meera, roll 17, 86.5 marks" aur program se wahi wapas sunna chahta hai. Agar har fact sirf quotes ke andar hai, to aap do marks jod nahi sakte aur fee check nahi kar sakte. Har fact ka naam chahiye. Woh naam variable hai. Yahan galat type agle chapter mein galat bill ban jaata hai, isliye hisaab se pehle slot seekho.

## Definition

Variable ek naam wala slot hai jo ek declared type ki ek value rakhta hai. Aap pehle type chunte ho, phir naam, phir `=` se value rakh sakte ho. Type faisla karta hai slot mein kya allowed hai. Baad ki assignment value badal deti hai. Doosra slot nahi banati.

Hostel almari ka labelled box socho. Label naam hai, `roll`. Box ki shape type hai, `int`, isliye sirf poora number fit hota hai. Aaj andar `17` hai. Aap 17 nikaal kar 18 rakh sakte ho. Number wale box mein "Meera" nahi rakh sakte.

Chhota example: `int roll = 17;` slot banata hai jiska naam `roll` hai, type `int` hai, aur andar 17 hai.

## How it works

### Declaration aur initialisation

`int roll = 17;` ek line mein declare aur initialise karta hai. `int roll;` slot banata hai aur use khali chodta hai. Java local variable ko print nahi karne degi jab use kabhi value na mili ho. Padhne se pehle value rakho. `=` assignment hai, algebra wala barabar nahi. `roll = 18;` ka matlab hai "slot mein 18 rakho."

Naam letter, `_`, ya `$` se shuru hota hai. Uske baad letters, digits, `_`, aur `$` chalenge. `roll2` theek hai. `2roll` nahi. Java keywords naam nahi ban sakte. `r` se behtar `rollNumber` hai. Capitals matter karte hain: `Roll` aur `roll` do slots hain.

### Pehle jo primitives use karoge

`int` 32-bit poora number rakhta hai, jaise marks ya cups ki ginti. `long` bada poora number rakhta hai aur literal pe `L` chahiye, jaise `1400000000L`, kyunki nanga number `int` hota hai aur woh population `int` mein nahi aati. `double` point wala number rakhta hai, jaise `86.5`. `boolean` `true` ya `false` rakhta hai, yes aur no shabd nahi. `char` single quotes mein ek character rakhta hai, jaise `'B'`. Double quotes `char` nahi hain.

`byte` aur `short` chhote poore numbers ke liye hain. Jab tak library majboor na kare, inhe chhod do. `float` chhota fractional type hai jise `F` chahiye. Is course mein paise aur marks jaan boojh kar `int` ya `double` hain. `float` se shuru mat karo.

### String primitive nahi hai

`String` text rakhta hai, double quotes mein: `String name = "Meera";`. `String` object type hai. Variable us text ko refer karta hai. Baad mein use `null` diya ja sakta hai, matlab koi text nahi, jo primitive `int` kabhi nahi ho sakta. Aaj `null` ki zaroorat nahi. Yeh dekhna hai ki `"Meera"` aur `'M'` alag hain. Text banana aur badalna strings wale chapter ka kaam hai. Yahan aap use store karke print karte ho.

### Jab type galat box ho

Counts ke liye `int` use karo jinhe aap exact jodoge. `double` tab jab fraction sach ho, jaise marks ka average. `10.5` ko `int` mein mat daalo. Compiler use chupchap fraction giraane ke bajaye reject karta hai. `long` tab jab number lagbhag do arab se aage ja sake. `boolean` haan-ya-na fact ke liye, jaise "fee paid." Naam ke liye `String`. Asli job mein yeh yahan dikhega: order id jo `int` se badi ho jaye `long` ban jaati hai, aur galat type ki fee production mein ek rupaye ki ladai ban jaati hai.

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
