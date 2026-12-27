---
title: JVM memory aur GC
slug: jvm-memory
section: java-core
description: Local variables stack par, objects heap par rehte hain (jab tak JIT escape analysis optimize na kare), final assignment lock karta hai, finally exit par chalta hai (JVM halt ke alawa), aur finalize deprecated hai.
tags: [stack, heap, final, gc]
template: concept
---

## Why it matters

Jab koi Java service `StackOverflowError` ya `OutOfMemoryError` ke saath crash hoti hai, to andaze se fix nahi hota—aapko dekhna padta hai ki JVM memory ka kaun sa hissa bhara aur kyun. Saath hi `final`, `finally`, aur `finalize` dekhne mein ek jaise lagte hain, par Java mein teenon ka kaam bilkul alag hai.

Ek baar aap whiteboard par dekh lo ki method ka stack frame heap ke objects ko kaise point karta hai—aur Garbage Collector kaise decide karta hai ki kaun sa object zinda hai—to memory errors aur yeh interview trio dono bilkul saaf ho jayenge.

## Definition

JVM runtime memory ko **stack** (har thread ka apna, method call frames ke liye) aur **heap** (saare threads ke beech shared, objects ke liye) mein baantta hai:
- Stack active method ke local primitives aur object references rakhta hai; method return hote hi uska frame pop ho jaata hai.
- Heap `new` se bane objects ko rakhta hai (jab tak JIT escape analysis non-escaping object ko stack ya registers mein na rakhe); jab kisi **GC root** (jaise active stack frame ya static field) se us object tak koi rasta na bache, tab **Garbage Collection (GC)** use saaf kar deta hai.
- `final` variable ko dubara assign hone se rokta hai (ya method overriding aur class inheritance band karta hai).
- `finally` `try` ke saath lagne wala cleanup block hai jo `try` se bahar nikalte waqt chalta hai (jab tak `System.exit(...)` na chale ya JVM crash na ho).
- `finalize` ek deprecated `Object` method hai jise cleanup ke liye kabhi use nahi karna chahiye—uski jagah `try-with-resources` ya `finally` use karein.

## How it works

### Stack frame, heap, aur GC roots ko trace karna

Socho `main` ke andar yeh do lines chalti hain:

```java
int local = 3;         // value 3 seedha main ke stack frame mein rehti hai
Box box = new Box(3);  // "box" reference stack par hai; Box(3) object heap par hai
```

Ab dekho memory mein kya hota hai. JVM `main` ke liye ek stack frame banata hai. Us frame ke andar `local` seedha `3` rakhta hai. Jab `new Box(3)` chalta hai, to JVM shared **heap** par `Box` object ke liye jagah banata hai, usmein `n = 3` rakhta hai, aur `main` ke stack frame mein `box` variable ke andar sirf uska address (reference) daalta hai.

Garbage Collector **GC roots**—jaise active stack variables, static fields, aur running threads—se shuru karke har reference ko follow karta hai. Jis object tak woh pahunch paata hai woh zinda hai. Jaise hi `box` scope se bahar jaata hai (ya `main` return hokar stack frame pop hota hai), `Box(3)` par kisi GC root se koi arrow nahi bachta, aur GC use reclaim kar sakta hai. Dhyan rakhna, production mein `System.gc()` mat chalana—yeh JVM ko sirf ek hint deta hai aur heavy stop-the-world pauses la sakta hai.

Yahi split dono famous errors ko samjhata hai: infinite recursion stack frames bharti jaati hai jab tak thread ka stack bhar na jaaye (`StackOverflowError`), jabki bahut saare reachable objects (jaise bina limit ka cache) heap bhar dete hain aur GC jagah khaali nahi kar paata (`OutOfMemoryError: Java heap space`—halanki `OutOfMemoryError` heap ke bahar bhi aa sakta hai, jaise bahut zyada classes load hone par `OutOfMemoryError: Metaspace`).

### Heap generations, Metaspace, aur sizing flags

Generational GCs heap ko age ke hisaab se baantti hain: naye objects **Young Generation** (**Eden** + **Survivor** `S0`/`S1`) mein bante hain jahan minor GC fast aur frequent hoti hai; kai collections bach jaane wale objects **Old (Tenured) Generation** mein promote ho jaate hain. Class metadata heap ke bahar native memory **Metaspace** mein rehta hai (jisne Java 7 ke `PermGen` ko replace kiya). Startup par size tune karne ke liye `-Xms` (initial heap), `-Xmx` (max heap, jaise `-Xmx512m`), aur `-Xss` (per-thread stack size) flags lagte hain.

:::diagram
title: Stack frame se Heap object tak
caption: Local primitives aur reference variable thread ke stack frame mein rehte hain; asli Box object shared heap par rehta hai jab tak GC use collect na kare.
lane: Stack (main) -> int local = 3 | ref box -> | Heap -> Box(3) | Unreachable par GC
:::

### `final`, `finally`, aur `finalize` ka asli farak

In teen keywords mein sirf shuru ke paanch akshar common hain—kaam bilkul alag hai. `final` compile-time par pabandi lagata hai: `final int pass = 40;` matlab `pass` ko sirf ek hi baar value di ja sakti hai. Object variables par dhyan rakhein: `final` kisi object ko immutable **nahi** banata—yeh sirf reference variable ko dubara assign hone se rokta hai, jabki heap par rakha object ab bhi mutate ho sakta hai (jaise `final List<String>` ko naya list assign nahi kar sakte, par usmein `.add("Java")` ab bhi chalega). `finally` runtime ki guarantee hai: `try` chahe normal khatam ho, exception aaye, ya beech mein `return` ho, `finally` zaroor chalega—sirf tab rukta hai jab `System.exit(...)` JVM ko band kare ya process crash ho (aur `finally` ke andar kabhi `return` mat likhna, warna woh `try` ki exception ko chupchap daba deta hai). Aur `finalize()` `Object` ka ek purana hook tha jise GC shayad object hatane se pehle chalata tha—yeh deprecated hai kyunki iski koi guarantee nahi ki yeh kab ya kabhi chalega bhi ya nahi.

| | `final` | `finally` | `finalize` |
| --- | --- | --- | --- |
| Kya hai | Single-assignment / non-overridable modifier | `try` ke baad cleanup block | Deprecated `Object` GC hook |
| Syntax | `final int pass = 40;` | `try { } finally { }` | Use mat karo |
| Kab use karo | Constants, non-reassignable variables (heap object ab bhi mutate ho sakta hai) | Guaranteed cleanup (ya `try-with-resources`) | Naye code mein kabhi nahi |
| Common pitfall | `final` se heap object ko immutable maan lena | `finally` se return karna (exceptions dab jaati hain) | Files ya sockets band karne ke liye use karna |

## Example

Pehle stack local `int` aur heap-allocated `Box` object ko compare karein.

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

- `local` seedha `main` ke stack frame mein rehta hai; `box` ek stack reference hai jo heap par `Box` object ko point karta hai.

Ab `final` aur `finally` ko action mein dekhein.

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

- `pass` ko `40` ke baad reassign nahi kiya ja sakta, aur `finally` bina `catch` block ke bhi `try` ke baad chalta hai.

### Khud try karo

`final int pass = 40` ke baad kya print hota hai, aur agar agli line `pass = 0` likhein to kya hoga?

:::answer
`40` print hota hai, aur `pass = 0` compile nahi hota kyunki `final` sirf ek assignment allow karta hai.
:::

## Common mistakes

- Yeh maan lena ki `Box box = new Box(3)` `Box` object ko stack par banata hai—stack frame mein sirf `box` reference rehta hai, jabki asli object heap par banta hai.
- Application code mein turant safai ke liye `System.gc()` call karna, jo JVM ko sirf ek hint deta hai aur mehnge stop-the-world pauses la sakta hai.
- `finally` ke andar `return` likh dena, jo `try` block se aane wali exception ya return value ko chupchap overwrite kar deta hai.
- Files ya database connections band karne ke liye `finalize()` override karna—yeh deprecated aur non-deterministic hai, isliye hamesha `try-with-resources` use karein.

## Summary

- Local primitives (`int local = 3`) seedha thread ke stack frame mein rehte hain aur method return hote hi gayab ho jaate hain.
- Objects (`new Box(3)`) normally shared heap par rehte hain (jab tak JIT escape analysis allocation hata na de) aur kisi GC root se unreachable hone par GC ke liye eligible ho jaate hain.
- `final` compile time par variable (`pass = 40`) ko dubara assign karne se rokta hai, par `final` reference ka heap object (jaise `final List<String>`) ab bhi mutate ho sakta hai.
- `finally` bina `catch` block ke bhi `try` se bahar nikalte waqt chalta hai (sirf `System.exit(...)` ya JVM crash ko chhodkar).
- `finalize` deprecated hai aur resource cleanup ke liye kabhi use nahi karna chahiye.

## Practice

1. `int local = 3` aur `Box box = new Box(3)` diye gaye hain; kya print hoga aur dono kahan rehte hain?

:::answer
`3` aur `3`. `local` `main` ke stack frame mein rehta hai, jabki `Box` object heap par rehta hai aur `box` stack par uska reference rakhta hai.
:::

2. `final int pass = 40`, `try` jo `try` print kare, aur `finally` jo `finally` print kare—kya print hoga?

:::answer
`40`, `try`, aur `finally`. `final` `pass` ko `40` par lock karta hai, aur `finally` `try` se nikalte waqt chalta hai (jab tak `System.exit(...)` na chale ya JVM crash na ho).
:::

## Interview Q&A

:::qa
Local int aur Box object kahan rehte hain?
---
Local primitive `int` seedha method ke stack frame mein rehta hai. `new Box(3)` `Box` object ko heap par allocate karta hai, jabki stack frame mein local variable `box` uska reference rakhta hai.
:::

:::qa
final, finally, aur finalize mein kya farak hai?
---
`final` reassignment/overriding/subclassing rokne wala modifier hai; `finally` `try` ke baad cleanup block hai jo exit par chalta hai (jab tak `System.exit(...)` na chale ya JVM crash na ho); `finalize` ek deprecated `Object` method hai jise GC object reclaim karne se pehle call kar sakta hai (ise kabhi use na karein—`try-with-resources` use karein).
:::

:::qa
GC root kya hota hai?
---
GC root woh shuruati point hai jise collector live maanta hai—jaise active stack frame references, static fields, aur JNI references. Saare GC roots se unreachable koi bhi heap object garbage collection ke liye eligible hota hai.
:::

:::qa
StackOverflowError aur OutOfMemoryError mein kya farak hai?
---
`StackOverflowError` tab aata hai jab thread ka call stack bhar jaaye (jaise bina base case wali infinite recursion), jabki `OutOfMemoryError` tab aata hai jab koi memory region bhar jaaye—sabse aam heap ka reachable objects se bharna hai jinhe GC reclaim nahi kar sakta, par **Metaspace** jaise native regions mein bhi `OutOfMemoryError` aa sakta hai.
:::

### Interview me ye bolo:

- "Har thread ka apna stack hota hai aur objects shared heap par bante hain (halanki JIT registers aur escape analysis ismein optimize kar sakte hain)."
- "Reference par `final` lagane se sirf reference reassign hona rukta hai; andar ka object (jaise `final List`) abhi bhi mutate ho sakta hai."
- "GC sirf unreachable objects saaf karta hai—agar `static` map ya listener list mein purane references pade rahein to Java mein bhi memory leak hota hai."
