---
title: JVM memory aur GC
slug: jvm-memory
section: java-core
description: Local int call ke saath rehta hai. Object heap pe rehta hai. final doosri assignment rokta hai, finally phir bhi chalta hai, aur finalize tool nahi hai.
tags: [stack, heap, final, gc]
template: concept
---

## Why it matters

Local `int` aur heap pe `Box` ek hi storage nahi hain, aur `final`, `finally`, aur `finalize` ko milana classic interview trap hai. `final` assignment ka rule hai. `finally` woh block hai jo phir bhi chalta hai. `finalize` woh method hai jise garbage collector shayad call kare, aur aap use use nahi karte. Asli job mein: pass marks jo dubara assign na ho, log ki line jo try ke baad print honi hi hai, aur object jise collector tab le sake jab koi variable uski taraf na dikhaye.

## Definition

Stack current call ke locals rakhta hai. Heap objects rakhta hai. Garbage collection un heap objects ko wapas leta hai jin tak koi live reference nahi pahunch sakta. `final` ka matlab ek assignment hai. `finally` ka matlab `try` ke baad ka block hai. `finalize` close method nahi hai aur woh tool nahi hai jise yeh chapter call karna sikhaye.

Stack ko haath ki slip samjho aur heap ko shelf. Method return kare to slip gayab hai. Shelf ka box tab tak rehta hai jab tak kisi ki slip uska naam le, aur phir collector use le sakta hai. Aap shelf ke paas khade hokar `finalize` nahi chillate.

Chhota example: local `3` aur `Box` jiska field `3` hai, dono `3` print karte hain. Ek local hai. Ek field hai.

## How it works

### Stack aur heap

`int local = 3` `main` ke frame mein 3 rakhta hai. `new Box(3)` object ko heap pe allocate karta hai aur local variable `box` mein reference rakhta hai. `box.n` field padhta hai. Dono prints 3 hain. Woh ek hi 3 nahi hain. Field badalne se local nahi badalta, aur sample dono mein se kisi ko nahi badalta.

`main` return kare to frame pop hota hai. Local `int` uske saath jata hai. `Box` unreachable ho jata hai agar aur kuch uski taraf na dikhaye. Collector unreachable objects wapas leta hai. Woh us line pe nahi chalta jo aap chuno, aur yeh sample `System.gc` call nahi karta. Jo test collector se print expect kare woh flake karta hai.

Stack overflow out-of-memory error se alag failure hai. Jo recursion kabhi return na kare, frames bharti hai jab tak `StackOverflowError` na ho. Bahut saare live objects heap bharte hain jab tak `OutOfMemoryError` na ho. Yeh chapter dono mein se koi nahi chalata. Jo recursion return na kare woh demo nahi hai. Woh crash hai. Fix base case hai, jo aapke methods ke saath hai, us program ke saath nahi jo marne ke liye bana ho.

References frame mein rehte hain. Object heap pe rehta hai. `ArrayList` object hai. List variable reference hai. Variable clear karna yeh nahi ki collector chal gaya. Iska matlab hai aapne apna reference chhoda.

### final, finally, finalize

`final int pass = 40` ek assignment allow karta hai. Doosra `pass = 0` compile nahi hota. Sample 40 print karta hai aur dubara assign nahi karta. Variable pe `final` `finally` nahi hai. Class pe `final` ka matlab koi subclass nahi, jo inheritance chapter pehle se ek shabd ke roop mein dikha chuka hai. Yahan sample local hai.

`try { System.out.println("try"); } finally { System.out.println("finally"); }` try print karta hai, phir finally. Catch nahi hai kyunki kuch throw nahi hota. `finally` phir bhi chalta hai. Exceptions chapter ne yeh us gate ke liye sikhaya jo band hona hi hai. Wahi block woh line print karta hai jo dono taraf chahiye. `finally` se return mat karo. Wahan ka return us value ki jagah le leta hai jo try dena chahta tha.

`finalize` `Object` pe method hai jise collector object wapas lene se pehle call kar sakta hai. Woh deprecated hai. Woh kabhi na chale. Woh uske baad chale jab aapko close chahiye tha. Woh try-with-resources ka badal nahi hai, aur woh method nahi hai jise aap file free karne ke liye call karo. File chapter ne reader ko try-with-resources se band kiya. Woh tool hai. `finalize` woh shabd hai jise baaki do se milana nahi hai. Yeh chapter use override nahi karta aur call nahi karta.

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

Collector ke roots woh stack frames aur static fields hain jo ab bhi objects ki taraf dikhate hain. Unse woh fields ke peeche chalta hai. Jahan tak nahi pahunchta, use wapas le sakta hai. `WhereLives` padhne ke liye woh trace nahi chahiye. Yeh samajhne ke liye chahiye ki aakhri reference chhodna kyun maayne rakhta hai aur `finalize` gate band karne ki galat jagah kyun hai.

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

`local` frame hai. `box` reference hai. `box.n` heap pe field hai. Dono values 3 hain. `pass` final hai, isliye print 40 hai aur doosri assignment compile nahi hoti. Try try print karta hai. Finally finally print karta hai, bina exception aur bina catch ke. `finalize` kisi program mein nahi hai.

Khud try karo. `final int pass = 40`. Kya print hota hai, aur agli line `pass = 0` ho to kya hota hai?

:::answer
40 print hota hai. pass = 0 compile nahi hota. final ek assignment allow karta hai. finally alag shabd hai: try ke baad ka block phir bhi chalta hai aur finally print karta hai. finalize teesra shabd hai, aur aap use Box free karne ke liye call nahi karte.
:::

## Common mistakes

- Yeh kehna ki `Box` local variable ke andar rehta hai. Local reference rakhta hai.
- `System.gc` call karke collector se output ki line expect karna.
- Stack overflow "dikhane" ke liye unbounded recursion chalana.
- `finalize` ko file band karne ka tareeka maan lena.
- `finally` se return karke try ki value chhupana.
- `final` local ko doosri baar assign karna.

## Summary

- **Local.** `int local = 3` frame mein rehta hai. Print 3 hai.
- **Heap.** `new Box(3)` object hai. `box.n` bhi 3 hai.
- **final.** `pass` 40 hai. Doosri assignment compile nahi hoti.
- **finally.** Block try ke baad finally print karta hai, bina catch ke bhi.
- **finalize.** Deprecated, close method nahi, is chapter mein call nahi.

Aage `var` compiler ko local ka type likhne deta hai, aur sirf local ka.

## Practice

1. `int local = 3` aur field `n` wala `new Box(3)`. Do printed lines kya hain, aur object kahan rehta hai?

:::answer
3, phir 3. Local int main ke frame mein hai. Box heap pe hai, aur box reference rakhta hai. Do 3 alag values hain. main return kare to frame jata hai. Box tab wapas ho sakta hai jab koi reachable cheez uski taraf na dikhaye. Sample collector call nahi karta.
:::

2. `final int pass = 40`, phir try jo try print kare aur finally jo finally print kare. Teen lines kya hain, aur finalize unmein se ek kyun nahi hai?

:::answer
40, try, finally. final doosri assignment rokta hai. finally try se bahar nikalte waqt chalta hai. finalize deprecated method hai jise collector shayad call kare, aur yeh program use override nahi karta na call karta hai. File try-with-resources se band hoti hai, jo file chapter pehle se use kar chuka hai.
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
Local pe final ek assignment allow karta hai. final int pass = 40 40 print karta hai, aur pass = 0 compile nahi hota. finally woh block hai jo try khatam hone pe chalta hai, isliye sample try print karta hai phir finally. finalize deprecated Object method hai jise collector object wapas lene se pehle call kar sakta hai. Woh close method nahi hai, woh kabhi na chale, aur yeh chapter use call nahi karta. Reader ko try-with-resources se band karo.
:::

:::qa
GC root kya hai?
---
Root woh jagah hai jise collector live maanta hai: stack frame ke references, aur static fields. Unse woh fields ke peeche doosre objects tak jata hai. Jis object tak root se koi path nahi, woh unreachable hai aur wapas ho sakta hai. Aakhri variable chhodna jo Box ki taraf dikhata tha, Box ko unreachable banata hai. Iska matlab yeh nahi ki us line pe memory free ho gayi. System.gc hint hai, print statement nahi, aur yeh sample use call nahi karta.
:::

:::qa
Recursion se StackOverflowError demo kyun nahi?
---
Jo method bina base case ke khud ko call kare, woh stack frames bharti hai jab tak thread StackOverflowError se mar na jaaye. Woh crash hai, stable output wala example nahi. OutOfMemoryError heap ka bharna hai un objects se jo ab bhi reachable hain. Dono errors alag hain, aur dono mein se koi us program mein nahi aata jo yeh site chalati hai. Local aur heap object dikhao. Crash ko shabdon mein samjhao.
:::

:::qa
File band karne ki jagah finalize galat kyun hai?
---
Collector use tab call karta hai jab call kare, aur us pal nahi jab aap padh kar khatam ho chuke ho. Process file khuli chhod kar exit kar sakta hai. finalize isi wajah se deprecated hai. try-with-resources close tab chalata hai jab block khatam ho, safalta pe bhi aur throw pe bhi. File chapter ne BufferedReader ke liye wahi form use kiya. final aur finally woh shabd hain jo aap use karte ho. finalize woh shabd hai jise aap pehchaan kar chhod dete ho.
:::
