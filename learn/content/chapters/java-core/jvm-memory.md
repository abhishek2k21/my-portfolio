---
title: JVM memory aur GC
slug: jvm-memory
section: java-core
description: Local int call ke saath rehta hai. Object heap pe rehta hai. final doosri assignment rokta hai, finally phir bhi chalta hai, aur finalize tool nahi hai.
tags: [stack, heap, final, gc]
template: concept
---

## Why it matters

Local `int` aur heap pe bana `Box` ek hi tarah ki memory mein nahi rehte. `final`, `finally`, aur `finalize` ko aapas mein milana bhi ek classic interview trap hai. `final` assignment ka rule hai, `finally` woh block hai jo `try` ke baad hamesha chalta hai, aur `finalize` ek deprecated method hai jise garbage collector shayad call kare—aap ise kabhi use nahi karte. Asli job mein: ek pass mark jo dubara assign na ho sake, ek log line jo `try` ke baad print honi hi chahiye, aur ek object jise collector tab reclaim kar sake jab koi variable uski taraf point na kare.

## Definition

Stack current method call ke local variables rakhta hai, jabki heap `new` se bane objects rakhta hai. Method return hote hi local variable khatam ho jata hai, lekin heap wala object tab tak rehta hai jab tak koi reachable reference uski taraf point kare. Garbage collection un heap objects ko wapas leta hai jin tak koi live reference nahi pahunch sakta. Alag se, `final` ka matlab hai sirf ek baar assignment, `finally` ka matlab hai `try` ke baad chalne wala block, aur `finalize` koi close method nahi hai jise aap memory free karne ke liye call karein.

Chhota example: ek local `3` aur ek `Box` jiska field `3` hai, dono `3` print karte hain—ek stack pe hai aur doosra heap pe.

## How it works

### Stack aur heap

`int local = 3` likhne se `3` seedha `main` ke stack frame mein store hota hai. `new Box(3)` likhne se object heap pe allocate hota hai, aur `main` ke frame mein maujood local variable `box` uska reference rakhta hai. `local` aur `box.n` dono `3` print karte hain, par yeh alag-alag storage hai; `box.n` badalne se `local` nahi badlega.

Jab `main` return karta hai, to uska frame pop ho jata hai aur `local` uske saath chala jata hai. Agar koi aur variable `Box` ki taraf point nahi kar raha, to woh unreachable ho jata hai aur garbage collector use apne schedule pe wapas le sakta hai—aapki chuni hui kisi line pe nahi. Yeh sample `System.gc()` call nahi karta, kyunki woh sirf ek hint hai aur collector se output expect karne wale tests reliable nahi hote.

Stack overflow aur out-of-memory error do alag failures hain. Jo recursion kabhi rukti nahi, woh stack frames bharti jati hai jab tak `StackOverflowError` na aa jaaye. Bahut saare live objects heap bhar dete hain jab tak `OutOfMemoryError` na aa jaaye. Yeh chapter dono ko run karke nahi dikhata, kyunki rukne wali na ho to woh recursion demo nahi balki crash hai; uska fix aapke method mein ek sahi base case hota hai.

Yaad rakho ki references stack frame mein rehte hain aur asli objects heap pe. `ArrayList` ek object hai aur list variable sirf uska reference hai. Variable ko clear ya `null` karne ka matlab yeh nahi ki collector chal gaya; iska matlab sirf itna hai ki aapne apna reference chhod diya.

### final, finally, finalize

`final int pass = 40` sirf ek assignment allow karta hai, isliye doosri baar `pass = 0` likhne par code compile nahi hota. Class ke aage `final` lagane se subclass nahi ban sakti, jaisa inheritance chapter mein dikhaya tha; yahan yeh ek local variable ko lock karta hai.

`try { ... } finally { ... }` mein `try` block `try` print karta hai aur `finally` block `finally` print karta hai. Bina `catch` ke aur bina kisi exception ke bhi `finally` bahar nikalte waqt zaroor chalta hai. `finally` ke andar se kabhi `return` mat karo, kyunki wahan ka `return` us value ko dabaa deta hai jo `try` bhejna chahta tha.

`finalize` `Object` ka ek method hai jise collector object wapas lene se pehle call kar sakta hai, lekin yeh deprecated hai kyunki ho sakta hai yeh kabhi chale hi na ya bahut der se chale. Files ya readers band karne ke liye yeh `try-with-resources` ka badal bilkul nahi hai, isliye ise chhod do.

| | stack | heap |
| --- | --- | --- |
| Kya hai | Current call ke locals | new se allocate objects |
| Syntax | `int local = 3` | `new Box(3)` |
| Kab use karo | Ek number, ek reference | Box, list, map |
| Speed ya memory | Har call pe ek frame | Jab tak unreachable na ho |
| Common pitfall | Sochna ki object local ke andar hai | Collector ko print ke liye bulana |

| | final | finally | finalize |
| --- | --- | --- | --- |
| Kya hai | Ek assignment | Block jo phir bhi chale | Deprecated collector hook |
| Syntax | `final int pass = 40` | `try { } finally { }` | Use call mat karo |
| Kab use karo | Marks jo 40 rehni chahiye | Line jo print honi hi hai | Naye code mein kabhi nahi |
| Speed ya memory | Compile-time rule | Bahar nikalte waqt chalta hai | Turant free nahi |
| Common pitfall | Ise finally se milana | Isse return karna | Ise file band karne ke liye use karna |

Kaun sa chunoon? Local number stack pe hai. Object heap pe hai. Jo value na badle woh `final` hai. Jo block chalna hi chahiye woh `finally` hai. File band karna try-with-resources hai. `finalize` woh hai jise aap unused chhodte ho.

Collector ke roots woh stack frames aur static fields hain jo ab bhi objects ki taraf dikhate hain. Unse woh fields ke peeche chalta hai. Jahan tak nahi pahunchta, use wapas le sakta hai. `WhereLives` padhne ke liye woh trace nahi chahiye. Yeh samajhne ke liye chahiye ki aakhri reference chhodna kyun maayne rakhta hai. Aur `finalize` file band karne ki galat jagah kyun hai.

## Example

Pehle ek local variable aur heap object ko compare karte hain, aur phir `final` aur `finally` ka behavior dekhte hain. Output dekhne se pehle guess karein.

```java WhereLives.java run
public class WhereLives {
    public static void main(String[] args) {
        // the int is local; the object is on the heap
        int local = 3;
        Box box = new Box(3);
        System.out.println(local);
        System.out.println(box.n);
    }
}

class Box { int n; Box(int n) { this.n = n; } }
```

**Expected output**

```output
3
3
```

```java FinalThree.java run
public class FinalThree {
    public static void main(String[] args) {
        // final blocks a second assignment; finally still runs
        final int pass = 40;
        System.out.println(pass);
        try {
            System.out.println("try");
        } finally {
            System.out.println("finally");
        }
    }
}
```

**Expected output**

```output
40
try
finally
```

`WhereLives` mein `local` seedha `main` ke stack frame mein rehta hai, jabki `box` heap par bane `Box` object ka reference rakhta hai jiska field `n` `3` hai—isliye dono alag storage se `3` print karte hain. `FinalThree` mein `pass` `final` hai, isliye `40` print hota hai aur dubara assign karne par code compile nahi hoga. `try` block `try` print karta hai aur bina `catch` ya exception ke bhi `finally` block chal kar `finally` print karta hai. Kisi bhi program mein `finalize` call nahi kiya gaya hai.

Khud try karo: `final int pass = 40` ke baad kya print hota hai, aur agar agli line `pass = 0` likhein to kya hoga?

:::answer
`40` print hota hai, aur `pass = 0` compile nahi hota kyunki `final` sirf ek baar assignment allow karta hai. `finally` ek bilkul alag keyword hai—`try` ke baad wala block hamesha chalta hai aur `finally` print karta hai. `finalize` teesra keyword hai, jo ek deprecated collector hook hai aur jise `Box` jaise objects free karne ke liye kabhi call nahi karna chahiye.
:::

## Common mistakes

- Yeh kehna ki `Box` object khud local variable ke andar rehta hai; stack frame mein sirf heap object ka reference hota hai.
- `System.gc()` call karke turant collection ya fixed output ki ummeed rakhna.
- `StackOverflowError` dikhane ke liye bina base case wali recursion chalana, jo program ko crash kar deti hai.
- Files ya readers band karne ke liye `try-with-resources` ke bajay `finalize` par bharosa karna.
- `finally` block se value `return` karna, jo `try` ki return value ya exception ko chhupa deta hai.
- `final` local variable ko pehli assignment ke baad dubara assign karne ki koshish karna.

## Summary

- **Stack local.** `int local = 3` `main` ke stack frame mein rehta hai aur `3` print karta hai.
- **Heap object.** `new Box(3)` heap par object banata hai, aur `box.n` bhi `3` print karta hai.
- **`final`.** `pass` `40` rehta hai kyunki `final` compile time par hi doosri assignment rok deta hai.
- **`finally`.** `finally` block bina `catch` ke bhi `try` ke baad chalta hai aur `finally` print karta hai.
- **`finalize`.** Yeh `Object` ka ek deprecated method hai, close mechanism nahi, aur is chapter mein ise call nahi kiya gaya.

Aage `var` compiler ko pehli value se local variable ka type infer karne deta hai, aur uske baad type fixed rehta hai.

## Practice

1. `int local = 3` aur field `n` wala `new Box(3)` diya gaya hai. Do printed lines kya hongi, aur dono kahan rehte hain?

:::answer
`3`, aur phir `3`. Local `int` `main` ke stack frame mein rehta hai, jabki `Box` object heap par rehta hai aur `box` uska reference rakhta hai. Jab `main` return karta hai, stack frame pop ho jata hai aur jab koi reachable reference `Box` ki taraf point nahi karta to woh garbage collection ke liye eligible ho jata hai.
:::

2. `final int pass = 40`, phir `try` jo `try` print kare aur `finally` jo `finally` print kare—teen lines kya hongi, aur `finalize` inmein shaamil kyun nahi hai?

:::answer
`40`, `try`, aur `finally`. `final` `pass` par doosri assignment rokta hai, aur `finally` `try` se bahar nikalte waqt har haal mein chalta hai. `finalize` ek deprecated collector hook hai jise yeh program na override karta hai aur na call karta hai; files aur readers `try-with-resources` se band kiye jaate hain.
:::

## Interview Q&A

:::qa
Local int kahan rehta hai, aur Box object kahan rehta hai?
---
Primitive `int` seedha `main` ke stack frame mein rehta hai, jabki `new Box(3)` heap par `Box` object allocate karta hai aur `box` stack frame mein uska reference rakhta hai. `local` aur `box.n` print karne par alag-alag memory areas se `3` aur `3` aata hai. Jab `main` return karta hai to stack frame khatam ho jata hai, aur heap object tab tak rehta hai jab tak koi reachable reference uski taraf point kare.
:::

:::qa
final, finally, aur finalize mein kya farak hai?
---
`final` ek local variable ko sirf ek assignment tak seemit karta hai (`final int pass = 40` `40` print karta hai, aur `pass = 0` compile nahi hota). `finally` woh block hai jo `try` se bahar nikalte waqt hamesha chalta hai (`try` phir `finally` print karta hai). `finalize` `Object` ka ek deprecated method hai jise garbage collector object reclaim karne se pehle shayad call kare, par iske turant chalne ki koi guarantee nahi—resources band karne ke liye hamesha `try-with-resources` use karein.
:::

:::qa
GC root kya hota hai?
---
GC root woh shuruati point hai jise garbage collector live maanta hai, jaise active stack frames ke references aur static fields. Collector in roots se references follow karta hai, aur jis heap object tak kisi bhi root se rasta nahi milta woh reclaim hone ke liye eligible ho jata hai. `Box` ka aakhri reference chhodne se woh unreachable ho jata hai, halanki collection JVM ke apne schedule par hoti hai.
:::

:::qa
StackOverflowError aur OutOfMemoryError mein kya farak hai?
---
`StackOverflowError` tab aata hai jab thread ka call stack bhar jaaye—jaise bina base case wali infinite recursion se—jabki `OutOfMemoryError` tab aata hai jab heap live, reachable objects se bhar jaaye jinhe collector reclaim nahi kar sakta. Dono program ko crash karte hain aur stable output nahi dete, isliye inhe live run karne ke bajay conceptually samjhaya jata hai.
:::

:::qa
File band karne ke liye finalize galat jagah kyun hai?
---
Garbage collection apne schedule par chalti hai—ya JVM exit hone tak shayad chale hi na—isliye `finalize` par bharosa karne se files khuli reh sakti hain. Isi unpredictability ki wajah se `finalize` deprecated hai. `try-with-resources` block khatam hote hi turant `close()` call karta hai, chahe block normally khatam ho ya exception ke saath.
:::
