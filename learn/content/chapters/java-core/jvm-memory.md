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

Local aur field, phir `final` aur `finally`. Lines guess karo.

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

`local` frame hai. `box` reference hai. `box.n` heap pe field hai. Dono values 3 hain. `pass` final hai. Print 40 hai. Doosri assignment compile nahi hoti. Try try print karta hai. Finally finally print karta hai. Exception nahi hai. Catch nahi hai. `finalize` kisi program mein nahi hai.

Khud try karo. `final int pass = 40`. Kya print hota hai? Agli line `pass = 0` ho to kya hota hai?

:::answer
40 print hota hai. pass = 0 compile nahi hota. final ek assignment allow karta hai. finally alag shabd hai. try ke baad ka block phir bhi chalta hai aur finally print karta hai. finalize teesra shabd hai. Aap use Box free karne ke liye call nahi karte.
:::

## Common mistakes

- Yeh kehna ki `Box` local variable ke andar rehta hai. Local reference rakhta hai.
- `System.gc` call karke collector se output ki line expect karna.
- Stack overflow dikhane ke liye unbounded recursion chalana.
- `finalize` ko file band karne ka tareeka maan lena.
- `finally` se return karke try ki value chhupana.
- `final` local ko doosri baar assign karna.

## Summary

- **Local.** `int local = 3` frame mein rehta hai. Print 3 hai.
- **Heap.** `new Box(3)` object hai. `box.n` bhi 3 hai.
- **final.** `pass` 40 hai. Doosri assignment compile nahi hoti.
- **finally.** Block try ke baad finally print karta hai, bina catch ke bhi.
- **finalize.** Deprecated hai. Close method nahi hai. Is chapter mein call nahi hota.

Aage `var` compiler ko pehli value se local ka type padhne deta hai. Type uske baad fixed rehti hai.

## Practice

1. `int local = 3` aur field `n` wala `new Box(3)`. Do printed lines kya hain? Object kahan rehta hai?

:::answer
3, phir 3. Local int main ke frame mein hai. Box heap pe hai, aur box reference rakhta hai. Do 3 alag values hain. main return kare to frame jata hai. Box tab wapas ho sakta hai jab koi reachable cheez uski taraf na dikhaye. Sample collector call nahi karta.
:::

2. `final int pass = 40`, phir try jo try print kare aur finally jo finally print kare. Teen lines kya hain? finalize unmein se ek kyun nahi hai?

:::answer
40, try, finally. final doosri assignment rokta hai. finally try se bahar nikalte waqt chalta hai. finalize deprecated method hai jise collector shayad call kare. Yeh program use override nahi karta aur call bhi nahi karta. File try-with-resources se band hoti hai. File chapter pehle se woh form use kar chuka hai.
:::

## Interview Q&A

:::qa
Local int kahan rehta hai, aur Box kahan?
---
Int main ke stack frame mein rehta hai. new Box object ko heap pe allocate karta hai, aur local variable box uska reference rakhta hai. local aur box.n print karne se 3 aur 3 aata hai. Woh ek hi storage nahi hain. main return kare to frame hata diya jata hai. Object tab tak rehta hai jab tak koi reachable reference uski taraf dikhaye. Collector jis tak nahi pahunchta use apni schedule pe wapas leta hai.
:::

:::qa
final, finally, aur finalize mein farak kya hai?
---
Local pe final ek assignment allow karta hai. final int pass = 40 40 print karta hai, aur pass = 0 compile nahi hota. finally woh block hai jo try khatam hone pe chalta hai, isliye sample try print karta hai phir finally. finalize deprecated Object method hai jise collector object wapas lene se pehle call kar sakta hai. Woh close method nahi hai. Woh kabhi na chale. Yeh chapter use call nahi karta. Reader ko try-with-resources se band karo.
:::

:::qa
GC root kya hai?
---
Root woh jagah hai jise collector live maanta hai. Stack frame ke references, aur static fields. Unse woh fields ke peeche doosre objects tak jata hai. Jis object tak root se koi path nahi, woh unreachable hai aur wapas ho sakta hai. Aakhri variable chhodna jo Box ki taraf dikhata tha, Box ko unreachable banata hai. Iska matlab yeh nahi ki us line pe memory free ho gayi. System.gc hint hai, print statement nahi. Yeh sample use call nahi karta.
:::

:::qa
Recursion se StackOverflowError demo kyun nahi?
---
Jo method bina base case ke khud ko call kare, woh stack frames bharti hai jab tak thread StackOverflowError se mar na jaaye. Woh crash hai, stable output wala example nahi. OutOfMemoryError heap ka bharna hai un objects se jo ab bhi reachable hain. Dono errors alag hain. Dono mein se koi us program mein nahi aata jo yeh site chalati hai. Local aur heap object dikhao. Crash ko shabdon mein samjhao.
:::

:::qa
File band karne ki jagah finalize galat kyun hai?
---
Collector use tab call karta hai jab call kare, aur us pal nahi jab aap padh kar khatam ho chuke ho. Process file khuli chhod kar exit kar sakta hai. finalize isi wajah se deprecated hai. try-with-resources close tab chalata hai jab block khatam ho, safalta pe bhi aur throw pe bhi. File chapter ne BufferedReader ke liye wahi form use kiya. final aur finally woh shabd hain jo aap use karte ho. finalize woh shabd hai jise aap pehchaan kar chhod dete ho.
:::
