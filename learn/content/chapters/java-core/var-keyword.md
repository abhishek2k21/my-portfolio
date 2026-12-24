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

Pehle `String` aur `int` ke liye type infer karte hain, aur phir `ArrayList<String>` ke liye. Output lines guess karein.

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

`"Meera"` se `name` `String` infer hota hai, `86` se `marks` `int` infer hota hai, aur right side par `<String>` hone ki wajah se `names` `ArrayList<String>` infer hota hai—isliye `add` `String` leta hai aur `get(0)` bina cast ke `"Meera"` return karta hai. Class field ko `var` se declare karne par compile error aata, isliye dono examples mein `var` sirf `main` ke andar rakha gaya hai.

Khud try karo: `var marks = 86`. Kya print hoga, aur kya agli line `marks = "Meera"` ho sakti hai?

:::answer
`86` print hoga, aur `marks = "Meera"` compile nahi hoga. Compiler ne pehli value `86` se `marks` ka type `int` tay karke lock kar diya hai, isliye usmein `String` assign nahi kiya ja sakta (halanki `90` jaisa doosra `int` assign karne par code compile ho jayega).
:::

## Common mistakes

- Class field, method parameter, ya return type ko `var` se declare karne ki koshish karna.
- Bina usi line par initializer diye `var name;` likhna.
- Yeh samajhna ki `var` dynamic hai aur pehle `String` aur baad mein `int` rakh sakta hai.
- `var` ke saath khali diamond (`var names = new ArrayList<>()`) likhna, jo `ArrayList<String>` ke bajaye `ArrayList<Object>` infer kar leta hai.
- Tab `var` use karna jab right-hand side par kisi aisi method ki call ho jiska return type padhne wale ko saaf na dikhe.
- Yeh maan lena ki `var` se `equals` ya `toString` ka behaviour badal jata hai.

## Summary

- **String inference:** `var name = "Meera"` ka static type `String` hai aur yeh `Meera` print karta hai.
- **Primitive inference:** `var marks = 86` ka static type `int` hai aur yeh `86` print karta hai.
- **Generic list inference:** `var names = new ArrayList<String>()` `ArrayList<String>` hi rehta hai, isliye `get(0)` `Meera` return karta hai.
- **Fixed type:** Baad mein alag type assign karne par compile time error aata hai.
- **Local only:** Fields, parameters, aur return types hamesha explicit hi likhe jaate hain.

Aage `record` ek chhota immutable data carrier hai jiske fields construction ke baad fixed rehte hain aur `equals`, `hashCode`, tatha `toString` apne aap generate hote hain.

## Practice

1. Aap `var name = "Meera";` aur `var marks = 86;` likhte hain. Kya print hoga, aur compiler ne kaun se types infer kiye?

:::answer
`Meera`, phir `86`. Compiler ne `name` ke liye `String` aur `marks` ke liye primitive `int` (`Integer` nahi) infer kiya, isliye baad mein `marks = "Meera"` likhna compile nahi hoga.
:::

2. Aap `var names = new ArrayList<String>();` likhkar `add("Meera")` call karte hain aur `names.get(0)` print karte hain. Kya print hoga, aur class field par `var` illegal kyun hai?

:::answer
`Meera`. Right-hand side par `<String>` hone ki wajah se `names` ka type `ArrayList<String>` hai aur `get(0)` `String` return karta hai. Class field par `var` isliye illegal hai kyunki uska type class ke signature ka hissa hota hai aur bina constructors ya initializers dekhe explicit hona zaroori hai (yahi rule parameters aur return types par bhi lagta hai).
:::

## Interview Q&A

:::qa
Kya var runtime par variable ka type badalta hai?
---
Nahi. `var` sirf compile-time type inference hai: compiler initializer se type padhta hai (`"Meera"` ke liye `String`, `86` ke liye `int`) aur bytecode mein wahi type lock kar deta hai. Baad mein `marks` ko `String` assign karne par compile error aata hai, aur `equals`, `hashCode`, tatha `toString` bilkul explicit type ki tarah hi behave karte hain.
:::

:::qa
Class field mein var kyun nahi use kar sakte?
---
Field ka type class ke contract ka hissa hota hai jise doosre classes bina constructor body dekhe padhte hain, aur fields aksar declaration line ke bajaye constructor ke andar initialize hoti hain. Isi wajah se method parameters aur return types bhi explicit rehte hain, aur `var` sirf local variables tak seemit hai.
:::

:::qa
var aur diamond operator ko milane par kya galti hoti hai?
---
`var names = new ArrayList<>()` likhne par compiler ko element type ka koi hint nahi milta, isliye woh `ArrayList<Object>` maan leta hai—`add("Meera")` toh chal jayega, lekin `get(0)` `String` ke bajaye `Object` return karega. `var` ke saath right side par hamesha `<String>` jaise type argument likhein (`new ArrayList<String>()`).
:::

:::qa
Explicit type var se zyada saaf kab hota hai?
---
Jab right-hand side par kisi aisi method ki call ho jiske naam se return type pata na chale—`var x = lookup()` padhne wale ko `lookup` kholne par majboor karta hai, jabki `String name = lookup()` type turant dikha deta hai. `var` tab use karein jab right side par type saaf ho, jaise literal ya `new ArrayList<String>()`.
:::

:::qa
var local variable memory mein kahan rehta hai?
---
Bilkul wahi stack frame slot mein jahan ek explicit local variable rehta hai: `var marks = 86` stack par primitive `int` hai, aur `var names = new ArrayList<String>()` heap par bane `ArrayList` ka stack reference hai. `var` sirf source syntax badalta hai, memory layout ya garbage collection nahi.
:::
