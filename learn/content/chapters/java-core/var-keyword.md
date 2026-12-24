---
title: var
slug: var-keyword
section: java-core
description: var compiler se pehli value ka type padhta hai. Type uske baad fixed rehta hai. Field pe var nahi chalega.
tags: [var, local, inference]
template: concept
---

## Why it matters

Local variable par bahut lamba type likhne se line bhari lagti hai aur asli value chhup jati hai. `var` compiler ko right-hand side dekh kar woh type khud likhne deta hai, bina variable ko dynamic banaye. Interview mein do baatein zaroor poochhi jaati hain: `var` sirf local variables ke liye hai, aur ek baar tay hone ke baad type fixed rehta hai. Asli job mein aap `var name = "Meera"` (jo ab bhi `String` hai) ya `var names = new ArrayList<String>()` (jo ab bhi strings ki list hai) likhte ho.

## Definition

`var` ek local-variable declaration hai jo compiler se pehli value dekh kar type samajhne ko kehta hai. Ek baar type tay ho jaye to woh fixed rehta hai—baad mein koi alag type assign karne par code compile nahi hoga—aur `var` ko class fields, method parameters, ya return types ke liye use nahi kar sakte.

Chhota example: `var name = "Meera"` ek `String` hai jo `Meera` print karta hai, aur `var marks = 86` ek `int` hai jo `86` print karta hai.

## How it works

### Compiler type likhta hai

Compile hone ke baad `var name = "Meera"` bilkul `String name = "Meera"` jaisa hi hota hai, aur `var marks = 86` ek primitive `int` hai (`Integer` nahi) kyunki `86` ek `int` literal hai. `var` lagane se `toString` ya `equals` nahi badalta, aur baad mein `name = 86` likhna compile nahi hoga kyunki `name` pakka `String` hai.

`var` ke saath usi line par value dena zaroori hai: `var name;` mein padhne ke liye kuch nahi hai aur `var n = null;` bhi fail hota hai kyunki `null` ka koi type nahi hota.

Generics aur diamond operator ab bhi utne hi zaroori hain. `var names = new ArrayList<String>()` se compiler `ArrayList<String>` samajhta hai, isliye `names.add("Meera")` chalta hai aur `names.add(86)` mana ho jata hai. Agar aap `new ArrayList<>()` mein type na likhein, to compiler `Object` ki list maan lega—isliye right side par type argument zaroor likho.

### var kahan illegal hai

Class fields, method parameters, aur return types par `var` illegal hai, kyunki callers aur class file ko inke types bina constructor ya method body dekhe pata hone chahiye. Is chapter ke programs mein `var` sirf `main` ke andar use hua hai.

Java ka `var` JavaScript ke `var` jaisa dynamic nahi hai—yahan type compile time par hi lock ho jata hai, aur refactoring tools ko bhi woh `String` ya `int` hi dikhta hai.

Naye Java versions mein lambda parameters par `var` chal sakta hai, par yahan uski zaroorat nahi hai. Jab right-hand side par koi aisi method call ho jiska return type naam se saaf na ho—jaise `var x = helper()`—tab `var` ke bajaye explicit type likhna zyada readable hota hai; jabki `var card = new Card("Meera", 86)` bilkul saaf hai kyunki `Card` right side par dikh raha hai.

| | var local | explicit local | field |
| --- | --- | --- | --- |
| Kya hai | Compiler type likhta hai | Aap type likhte ho | Aapko type likhna hi hai |
| Syntax | `var name = "Meera"` | `String name = "Meera"` | `String name;` |
| Kab use karo | Right-hand side type dikhaye | Line type ke naam se saaf ho | Hamesha explicit |
| Speed ya memory | Explicit local jaisa | Wahi | Field object pe hai |
| Common pitfall | Sochna ki type baad mein badal sakta hai | Bahut lamba type value chhupa de | Field pe `var`, jo compile nahi hota |

Kaun sa chunoon? Right-hand side `new ArrayList<String>()` ho to `var` padhne layak hai. String literal ho to bhi theek hai. Right-hand side dhundhle naam wali method ho to type likho. Field pe kabhi nahi.

Stack chapter ab bhi lagta hai. `var marks = 86` frame mein local `int` hai. `var names = new ArrayList<String>()` local reference hai. List object heap pe hai. `var` kuch move nahi karta.

## Example

Naam aur marks, phir ek element ki list. Lines guess karo.

```java VarLocal.java run
public class VarLocal {
    public static void main(String[] args) {
        // var is still a String and an int
        var name = "Meera";
        var marks = 86;
        System.out.println(name);
        System.out.println(marks);
    }
}
```

**Expected output**

```output
Meera
86
```

```java VarList.java run
import java.util.ArrayList;

public class VarList {
    public static void main(String[] args) {
        // var is still ArrayList of String
        var names = new ArrayList<String>();
        names.add("Meera");
        System.out.println(names.get(0));
    }
}
```

**Expected output**

```output
Meera
```

`name` `String` hai kyunki literal string hai. `marks` `int` hai kyunki 86 int literal hai. List ka type argument `String` hai. Isliye `add` naam leta hai. `get` naam return karta hai. `var` ne use "koi bhi object" nahi banaya. Field `var` se compile nahi hoti. Isliye kisi program ne aisa field nahi likha.

Khud try karo. `var marks = 86`. Kya print hota hai? Agli line `marks = "Meera"` ho sakti hai?

:::answer
86. marks int hai, isliye String assign karna compile nahi hota. var ne type ek baar pehli value se padha. Iska matlab yeh nahi ki variable baad mein alag type rakh sake. Doosri line jo doosra int assign kare, jaise 90, compile hoti hai. Yeh sample dubara assign nahi karta.
:::

## Common mistakes

- Field ko `var` se declare karna.
- Bina initializer `var name;` likhna.
- Yeh maan lena ki `var` pehle string rakh sakta hai aur phir int.
- `var` ke saath `new ArrayList<>()` likhna, jisse element type saaf na rahe.
- `var` tab use karna jab right-hand side aisi method ho jiska type dikhe nahi.
- `var` ko `equals` ya `toString` ka change maan lena.

## Summary

- **Naam.** `var name = "Meera"` `String` hai. Print Meera hai.
- **Marks.** `var marks = 86` `int` hai. Print 86 hai.
- **List.** `var names = new ArrayList<String>()` phir bhi strings rakhti hai. `get(0)` Meera hai.
- **Fixed.** Baad mein alag type ki assignment compile nahi hoti.
- **Local.** Fields, parameters, aur return types explicit rehte hain.

Aage record chhota carrier hai. Fields construction ke baad fixed rehte hain. `equals`, `hashCode`, aur `toString` aapke liye likhe hote hain.

## Practice

1. `var name = "Meera"` aur `var marks = 86`. Kya print hota hai? Compiler ne kaun se types chune?

:::answer
Meera, phir 86. name String hai kyunki literal string hai. marks int hai kyunki 86 int literal hai, Integer object nahi. var ne nayi tarah ki value nahi banayi. Baad mein marks = "Meera" compile nahi hota.
:::

2. `var names = new ArrayList<String>()` phir `add("Meera")` aur `get(0)`. Kya print hota hai? Field pe var illegal kyun hai?

:::answer
Meera. Type argument String ab bhi hai, isliye get String return karta hai. var ne sirf left pe ArrayList likhna chhoda. Field var use nahi kar sakti, kyunki class ko field ka type batana hai. Parameters aur return types bhi isi wajah se explicit hain.
:::

## Interview Q&A

:::qa
Kya var run time pe type badalta hai?
---
Nahi. Compiler type pehli value se padhta hai. Uske baad variable wahi type hota hai. var name = "Meera" String hai. var marks = 86 int hai. marks ko String assign karna compile nahi hota. Types ka runtime switch nahi hai. equals, hashCode, aur toString inferred type jaisa hi behave karte hain. var dynamic language feature nahi hai.
:::

:::qa
Field var kyun nahi ho sakti?
---
Field ka type class ka hissa hai. Doosra code use bina ek constructor ke assignment dekhe padhta hai. var ko usi line pe pehli value chahiye taaki compiler type dekh sake. Fields baad mein constructor mein assign ho sakti hain. Yeh inference ke liye der hai, aur bikhra hua hai. Parameters explicit hain taaki callers unke against compile kar saken. Return types bhi explicit hain. var method ke andar rehta hai.
:::

:::qa
var aur diamond ke saath kya bigadta hai?
---
var names = new ArrayList<>() compiler ko kam deta hai. List Object ki list ban sakti hai. Add string leta hai. get Object return karta hai. Baad ka use jo String expect kare use cast chahiye, warna woh fail hota hai. Right pe new ArrayList<String>() likho. var phir ArrayList of String infer karta hai. add("Meera") ke baad get(0) Meera print karta hai. Generics gayab nahi hue.
:::

:::qa
Explicit type kab saaf hota hai?
---
Jab right-hand side aisi method call ho jiska naam type na bataye. var x = lookup() padhne wale ko lookup kholne pe majboor karta hai. String name = lookup() unhe type bata deta hai. var constructor call ke liye achha hai. Literal ke liye bhi achha hai, kyunki type line pe hai. Field ke liye yeh kharab hai. Field use kar hi nahi sakti. Dhundhli method ki akeli line ke liye bhi explicit type behtar hai.
:::

:::qa
var local kahan rehta hai?
---
Stack frame mein, jaise koi bhi local. var marks = 86 frame mein int hai. var names = new ArrayList<String>() frame mein reference hai. List object heap pe hai. var khaas slot allocate nahi karta. Garbage collection bhi nahi badalta. Memory chapter ka split ab bhi theek hai. Sirf local ke type ki spelling badli.
:::
