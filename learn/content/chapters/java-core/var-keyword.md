---
title: var
slug: var-keyword
section: java-core
description: var keyword compile time par initializer se local variable ka static type infer karta hai aur Java ko strongly typed rakhta hai.
tags: [var, local, inference]
template: concept
---

## Why it matters

Jab aap `Map<String, List<OrderItem>> ordersByCity = new HashMap<String, List<OrderItem>>();` likhte ho, to ek hi line par wahi lamba type do baar likhna padta hai. Is shor mein asli logic chhup jaata hai. Java 10 mein `var` isi ko saaf karne ke liye aaya—compiler right-hand side dekhkar khud left side ka exact type pakad leta hai, aur Java ki compile-time type safety mein ek percent ki bhi kami nahi aati.

Ek baar aap yeh dekh lo ki `javac` `.class` file mein andar likhta kya hai, to aapko turant samajh aa jayega ki `var` kab code ko clean banata hai aur kab chupchaap bug la sakta hai.

## Definition

**`var`** Java 10+ mein **local variable type inference** ke liye ek reserved type name hai (strict keyword nahi hai, taaki purana code jahan kisi variable ka naam `var` tha woh toote nahi).

Jab aap `var` likhte ho, compiler right-hand side ke initializer se exact static type nikalta hai aur us variable par hamesha ke liye lock kar deta hai. `var` ko usi line par initialize karna zaroori hai (`var x;` aur `var x = null;` dono compile error dete hain), aur aap isse sirf methods, loops, ya blocks ke local variables par use kar sakte ho (saath hi Java 11+ mein lambda parameters par bhi jab har parameter `var` use kare, jaise `(var x, var y) -> ...`, jo `(@NonNull var x) -> ...` jaise annotations lagane ke liye kaam aata hai)—class fields, method parameters, ya return types par nahi.

## How it works

### Compiler bytecode mein asliyat mein kya likhta hai

Ab ek sawaal aata hai—kya `var` Java ko Python ya JavaScript jaisa dynamic bana deta hai? Bilkul nahi. `var` sirf compile-time ki suvidha hai, runtime par iska koi wajood nahi.

Chalo trace karte hain ki `javac` jab `var name = "Meera";` aur `var marks = 86;` dekhta hai to kya karta hai. Pehle woh `"Meera"` (`String` literal) aur `86` (`int` literal) ko check karta hai. Phir bytecode mein variable ka type seedha `String` aur `int` likh deta hai. Agar aap `javap` se `.class` file kholkar dekhoge, to `var` kahin dikhega hi nahi—inferred static type bilkul wahi hota hai jo `String name = "Meera";` aur `int marks = 86;` likhne par hota. (Dhyaan do: dono `.class` files byte-for-byte same hongi, iski guarantee nahi hai, kyunki line numbers ya `LocalVariableTable` jaisa debug metadata alag ho sakta hai; jo identical hai woh compiler ka inferred type hai.) Type lock ho chuka hai, isliye agli line par `marks = "Meera";` likhne par compile error aayega, aur memory layout (stack primitive vs. heap object reference) mein bhi koi farq nahi padta.

```java
var name = "Meera";                  // javac ne String lock kiya; name = 86 compile nahi hoga
var names = new ArrayList<String>(); // javac ne ArrayList<String> lock kiya
var bad = new ArrayList<>();         // PITFALL: diamond <> ko left se kuch nahi mila -> ArrayList<Object>!
```

Yahan 90% log ek galti karte hain: aam taur par `ArrayList<String> list = new ArrayList<>();` chalta hai kyunki diamond `<>` left side se `<String>` udhaar le leta hai. Par jab left mein `var` ho, to udhaar lene ke liye kuch bachta hi nahi, isliye `var bad = new ArrayList<>();` chupchaap `ArrayList<Object>` ban jaata hai. `var` ke saath generic type argument hamesha right-hand side par rakho.

### Kab `var` madad karta hai aur kab readability bigaadta hai

| | `var` local | Explicit local | Field / Parameter |
| --- | --- | --- | --- |
| Type resolution | Compile time par infer | Explicitly likha | Explicit hona zaroori |
| Syntax | `var name = "Meera"` | `String name = "Meera"` | `private String name;` |
| Kab use karo | RHS par type saaf dikhe (`new ...`, literal) | RHS vague method ho (`lookup()`) | Hamesha required |
| Common pitfall | Khali diamond `new ArrayList<>()` | Verbose generic boilerplate | `var` use karna (compile error) |

Cheh mahine baad khud ka code padhne ki socho. Agar right-hand side `new ArrayList<String>()` ya `"Meera"` hai, to type saamne hi dikh raha hai—wahan `var` clutter hatata hai. Par agar right-hand side `var x = process(input);` hai, to padhne wale ko `process()` ke andar jaakar dekhna padega ki `x` aakhir hai kya—aisi jagah explicit type likhna hi behtar hai.

## Example

Pehle `var` se ek `String` aur ek primitive `int` infer karein.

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

Agla, right-hand side par `<String>` rakhkar `ArrayList<String>` infer karein.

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

### Khud try karo

`var marks = 86`. Kya print hoga, aur kya agli line `marks = "Meera"` ho sakti hai?

:::answer
`86` print hoga, aur `marks = "Meera"` compile nahi hoga kyunki `marks` primitive `int` ke roop mein lock ho chuka hai.
:::

## Common mistakes

- Class fields, method parameters, ya return types par `var` lagana—sirf local variables (aur Java 11+ lambda parameters) mein `var` allowed hai.
- `var x;` bina initializer ke likhna ya `var x = null;` dena, jisse compiler ko type infer karne ke liye kuch nahi milta.
- `var` ke saath khali diamond (`var list = new ArrayList<>()`) likhna, jo chupchaap `ArrayList<String>` ke bajaye `ArrayList<Object>` infer kar leta hai.
- `var data = fetch();` jaise unclear method calls par `var` lagakar return type ko code padhne walon se chhupana.

## Summary

- `var` compile time par initializer se local variable ka static type infer karta hai.
- Inferred type permanently lock ho jaata hai (`var marks = 86` `int` hai aur baad mein `String` nahi rakh sakta).
- `var` ko hamesha declaration line par hi non-`null` expression se initialize karein.
- Khali diamond `<>()` ke bajaye generic type arguments right par rakhein (`new ArrayList<String>()`).
- Class fields, method parameters, aur return types par `var` mana hai (halanki Java 11+ lambdas mein `(var x, var y) -> ...` allow karta hai jab saare parameters `var` use karein, khaaskar annotations lagane ke liye).

## Practice

1. Aap `var name = "Meera";` aur `var marks = 86;` likhte hain. Kya print hoga, aur compiler ne kaun se types infer kiye?

:::answer
`Meera`, phir `86`. Compiler ne `name` ke liye `String` aur `marks` ke liye primitive `int` infer kiya.
:::

2. Aap `var names = new ArrayList<String>();` likhte hain, `add("Meera")` call karte hain, aur `names.get(0)` print karte hain. Kya print hoga, aur class field par `var` illegal kyun hai?

:::answer
`Meera`. Class fields class ke public/binary contract ka hissa hote hain aur constructors mein initialize ho sakte hain, isliye unke types explicit hone chahiye.
:::

## Interview Q&A

:::qa
Kya var Java ko dynamically typed banata hai?
---
Nahi. `var` sirf compile-time type inference hai. Compiler initializer se exact static type nikal kar bytecode mein likhta hai; incompatible type reassign karne par code compile nahi hota.
:::

:::qa
Class field mein var kyun nahi use kar sakte?
---
Field types class contract ka hissa hote hain jinhein external callers bina constructor body dekhe padhte hain, aur fields aksar inline ke bajaye constructors mein initialize hoti hain.
:::

:::qa
Jab aap var list = new ArrayList<>() likhte hain to kya hota hai?
---
Right par koi type argument na hone se compiler `ArrayList<String>` ke bajaye `ArrayList<Object>` infer kar leta hai. `var` ke saath right par hamesha type parameter rakhein.
:::

:::qa
Kya var memory allocation ya performance badalta hai?
---
Nahi. `var marks = 86` ab bhi stack par primitive `int` hai, aur `var names = new ArrayList<String>()` ab bhi heap object ka stack reference hai. Yeh sirf source syntax badalta hai.
:::

### Interview me ye bolo:

- "`var` dynamic typing nahi hai; compiler initializer dekh kar compile time par hi exact static type lock kar deta hai."
- "`var` sirf local variables ke liye hai jahan turant non-null value di gayi ho (aur Java 11+ lambda parameters par agar sab `var` use karein, annotations ke liye)—fields, method parameters, ya return types par allowed nahi hai."
- "`var list = new ArrayList<>();` mat likho kyunki type info na hone par woh `ArrayList<Object>` ban jaata hai."
