---
title: var
slug: var-keyword
section: java-core
description: var compiler se local variable ka type likhwata hai. Variable phir bhi String ya int hai. Fields pe var nahi chalega.
tags: [var, local, inference]
template: concept
---

## Why it matters

Local pe lamba type ka naam us value ko chhupa sakta hai jiski aapko parwah hai. `var` compiler ko right-hand side se woh type likhne deta hai. Yeh variable ko dynamic nahi banata, aur field pe allowed nahi hai. Interviewer "sirf local" aur "type phir bhi fixed hai" chahta hai. Asli job mein: `var name = "Meera"` `String` hai, aur `var names = new ArrayList<String>()` phir bhi strings ki list hai.

## Definition

`var` local-variable declaration hai. Compiler type initializer se nikalta hai. Us line ke baad variable ka asli type hai. Alag type assign karna compile nahi hota. Fields, parameters, ya method ke return type ke liye `var` nahi hai.

Labelled jar socho. `var` dukaan ko woh label chhapne deta hai jo aap andar rakhte ho. Jar phir bhi jam ka jar hai. Baad mein chammach daal kar yeh nahi keh sakte ki label badal gaya. Khali jar chhod kar dukaan se andaza bhi nahi karwa sakte.

Chhota example: `var name = "Meera"` Meera print karta hai. `var marks = 86` 86 print karta hai. Ek `String` hai. Ek `int` hai.

## How it works

### Compiler type likhta hai

`var name = "Meera"` compile hone ke baad wahi hai jo `String name = "Meera"` hai. `var marks = 86` `int` hai, `Integer` nahi, kyunki literal 86 `int` hai. Print value hai. `var` `toString` ya `equals` ko nahi badalta. Baad mein `name = 86` compile nahi hota, kyunki `name` `String` hai. Sample woh assignment try nahi karta.

`var` ko initializer chahiye. `var name;` ke paas infer karne ko kuch nahi, isliye woh compile nahi hota. `var n = null;` bhi fail hota hai, kyunki null ka type nahi hai. Variable ko usi line pe value do.

Diamond aur generic ab bhi maayne rakhte hain. `var names = new ArrayList<String>()` `ArrayList<String>` infer karta hai. `names.add("Meera")` legal hai. `names.add(86)` nahi, kyunki element type `String` hai. `get(0)` Meera print karta hai. `var` ke saath `new ArrayList<>()` likho to compiler `Object` ki list infer kar sakta hai, aur string ka add chalta hai jabki baad ka `get` `Object` hai. Type argument likho. `var` generics nahi hataata. Generics chapter ab bhi lagta hai.

### var kahan illegal hai

Field `var` nahi ho sakti. Class file ko field ka type chahiye bina us constructor ko dekhe jo shayad chala hi na ho. Parameter `var` nahi ho sakta. Caller ko type chahiye. Return type `var` nahi ho sakta. Method ke caller ko type chahiye. Is chapter ke programs `var` sirf `main` ke andar use karte hain.

`var` JavaScript wala `var` nahi hai aur dynamic language nahi hai. Type compile time pe fixed hai. "Jo bhi yeh ho" ka runtime lookup nahi hai. Refactoring tools phir bhi `String` dekhte hain.

Lambda ka parameter baad ke Java mein `var` use kar sakta hai, aur is chapter ko woh form nahi chahiye. Sample ke locals kaafi hain. `var` us method call ke left pe mat rakho jiska return type aap naam dena nahi chahte agar woh line hi akeli documentation ho. `var card = new Card("Meera", 86)` theek hai jab `Card` right pe ho. `var x = helper()` padhna mushkil hai. Jab right-hand side saaf na ho, explicit type lo.

| | var local | explicit local | field |
| --- | --- | --- | --- |
| Kya hai | Compiler type likhta hai | Aap type likhte ho | Aapko type likhna hi hai |
| Syntax | `var name = "Meera"` | `String name = "Meera"` | `String name;` |
| Kab use karo | Right-hand side type dikhaye | Line type ke naam se saaf ho | Hamesha explicit |
| Speed ya memory | Explicit local jaisa | Wahi | Field object pe hai |
| Common pitfall | Sochna ki type baad mein badal sakta hai | Bahut lamba type value chhupa de | Field pe `var`, jo compile nahi hota |

Kaun sa chunoon? Right-hand side `new ArrayList<String>()` ya string literal ho to `var` padhne layak hai. Right-hand side dhundhle naam wali method ho to type likho. Field pe kabhi nahi.

Stack chapter ab bhi lagta hai. `var marks = 86` frame mein local `int` hai. `var names = new ArrayList<String>()` local reference hai, aur list object heap pe hai. `var` kuch move nahi karta.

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

`name` `String` hai kyunki literal string hai. `marks` `int` hai kyunki 86 int literal hai. List ka type argument `String` hai, isliye `add` naam leta hai aur `get` naam return karta hai. `var` ne use "koi bhi object" nahi banaya. Field `var` se compile nahi hoti, isliye kisi program ne aisa field nahi likha.

Khud try karo. `var marks = 86`. Kya print hota hai, aur agli line `marks = "Meera"` ho sakti hai?

:::answer
86. marks int hai, isliye String assign karna compile nahi hota. var ne type ek baar initializer se nikala. Iska matlab yeh nahi ki variable baad mein alag type rakh sake. Doosri line jo doosra int assign kare, jaise 90, compile hoti. Yeh sample dubara assign nahi karta.
:::

## Common mistakes

- Field ko `var` se declare karna.
- Bina initializer `var name;`.
- Yeh maan lena ki `var` dynamic type hai jo pehle string phir int rakh sake.
- `var` ke saath `new ArrayList<>()`, jisse element type dhundhla ho.
- `var` tab use karna jab right-hand side aisi method ho jiska type dikhe nahi.
- `var` ko `equals` ya `toString` ka change maan lena.

## Summary

- **Naam.** `var name = "Meera"` `String` hai. Print Meera hai.
- **Marks.** `var marks = 86` `int` hai. Print 86 hai.
- **List.** `var names = new ArrayList<String>()` phir bhi strings rakhti hai. `get(0)` Meera hai.
- **Fixed.** Baad mein alag type ki assignment compile nahi hoti.
- **Local.** Fields, parameters, aur return types explicit rehte hain.

Aage record chhota immutable carrier hai, `equals`, `hashCode`, aur `toString` aapke liye likhe hote hain.

## Practice

1. `var name = "Meera"` aur `var marks = 86`. Kya print hota hai, aur compiler ne kaun se types chune?

:::answer
Meera, phir 86. name String hai kyunki literal string hai. marks int hai kyunki 86 int literal hai, Integer object nahi. var ne nayi tarah ki value nahi banayi. Baad mein marks = "Meera" compile nahi hota.
:::

2. `var names = new ArrayList<String>()` phir `add("Meera")` aur `get(0)`. Kya print hota hai, aur field pe var illegal kyun hai?

:::answer
Meera. Type argument String ab bhi hai, isliye get String return karta hai. var ne sirf left pe ArrayList likhna chhoda. Field var use nahi kar sakti, kyunki class ko field ka type batana hai. Parameters aur return types bhi isi wajah se explicit hain.
:::

## Interview Q&A

:::qa
Kya var run time pe type badalta hai?
---
Nahi. Compiler type initializer se nikalta hai aur phir variable wahi type hota hai. var name = "Meera" String hai. var marks = 86 int hai. marks ko String assign karna compile nahi hota. Types ka runtime switch nahi hai. equals, hashCode, aur toString inferred type jaisa hi behave karte hain. var dynamic language feature nahi hai.
:::

:::qa
Field var kyun nahi ho sakti?
---
Field ka type class ka hissa hai. Doosra code use bina ek constructor ke assignment dekhe padhta hai. var ko usi line pe initializer chahiye taaki compiler type dekh sake. Fields baad mein constructor mein assign ho sakti hain, aur yeh is language ke inference ke liye der aur bikhra hua hai. Parameters aur return types explicit hain taaki callers unke against compile kar saken. var method ke andar rehta hai.
:::

:::qa
var aur diamond ke saath kya bigadta hai?
---
var names = new ArrayList<>() compiler ko kam deta hai, aur list Object ki list ban sakti hai. Add string leta hai, aur get Object return karta hai, isliye baad ka use jo String expect kare use cast chahiye ya woh fail hota hai. Right pe new ArrayList<String>() likho. var phir ArrayList of String infer karta hai, aur add("Meera") ke baad get(0) Meera print karta hai. Generics gayab nahi hue.
:::

:::qa
Explicit type kab saaf hota hai?
---
Jab right-hand side aisi method call ho jiska naam type na bataye. var x = lookup() padhne wale ko lookup kholne pe majboor karta hai. String name = lookup() unhe bata deta hai. var constructor call ya literal ke liye achha hai, jahan type line pe ho. Woh field ke liye kharab hai, jo use kar hi nahi sakti, aur us line ke liye jo dhundhli method ka akela ishara ho.
:::

:::qa
var local kahan rehta hai?
---
Stack frame mein, jaise koi bhi local. var marks = 86 frame mein int hai. var names = new ArrayList<String>() frame mein reference hai, aur list object heap pe hai. var khaas slot allocate nahi karta aur garbage collection nahi badalta. Memory chapter ka split ab bhi theek hai. Sirf local ke type ki spelling badli.
:::
