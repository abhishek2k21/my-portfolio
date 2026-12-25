---
title: JVM memory aur GC
slug: jvm-memory
section: java-core
description: Local variables stack par, objects heap par rehte hain, final assignment lock karta hai, finally hamesha chalta hai, aur finalize deprecated hai.
tags: [stack, heap, final, gc]
template: concept
---

## Why it matters

Variables kahan rehte hain yeh samajhna production services mein memory leaks aur `OutOfMemoryError` rokne mein madad karta hai. `final`, `finally`, aur `finalize` mein confuse hona bhi ek classic Java interview trap hai.

Asli job mein yeh yahan dikhega: retained caches ki wajah se heap full hona diagnose karna, database connections ya locks ko `finally` / `try-with-resources` mein band karna, aur deprecated `finalize()` hooks se bachna.

## Definition

JVM runtime memory ko **stack** (per-thread method frames) aur **heap** (shared object storage) mein baantta hai:
- **Stack:** Active method call ke local primitives aur object references rakhta hai; method return hote hi pop ho jaata hai.
- **Heap:** `new` se bane objects rakhta hai; jab kisi **GC root** (stack frames, static fields) se reachable na rahe, tab **Garbage Collection (GC)** ise reclaim karta hai.
- **`final`:** Reassignment (variable), overriding (method), ya subclassing (class) ko rokta hai.
- **`finally`:** `try` ke baad wala block jo exit par hamesha chalta hai.
- **`finalize`:** Ek deprecated `Object` hook—resource cleanup ke liye ise kabhi use na karein.

## How it works

### 1. Stack vs Heap

```text
int local = 3;         // seedha main ke stack frame mein store hota hai
Box box = new Box(3);  // "box" reference stack par hai; Box object heap par hai
```

- **GC Roots:** Garbage collector active stack references aur static fields se live objects trace karta hai. Unreachable heap objects GC ke liye eligible ho jaate hain—`System.gc()` par bharosa na karein, woh sirf ek hint hai.
- **Errors:** Infinite recursion call stack bhar deti hai (`StackOverflowError`), jabki bahut saare live objects heap bhar dete hain (`OutOfMemoryError`).

:::diagram
title: Stack frame se Heap object tak
caption: Local primitives aur reference variable thread ke stack frame mein rehte hain; asli Box object shared heap par rehta hai jab tak GC use collect na kare.
lane: Stack (main) -> int local = 3 | ref box -> | Heap -> Box(3) | Unreachable par GC
:::

### 2. `final`, `finally`, `finalize`

| | `final` | `finally` | `finalize` |
| --- | --- | --- | --- |
| Kya hai | Single-assignment / non-overridable modifier | `try` ke baad cleanup block | Deprecated `Object` GC hook |
| Syntax | `final int pass = 40;` | `try { } finally { }` | Use mat karo |
| Kab use karo | Constants, immutable references | Guaranteed cleanup (ya `try-with-resources`) | Naye code mein kabhi nahi |
| Common pitfall | `finally` se confuse karna | `finally` se return karna (exceptions dab jaati hain) | Files/sockets band karne ke liye use karna |

Kaun sa chunein? Jo value na badle uske liye `final`, guaranteed cleanup ke liye `finally` (ya `try-with-resources`), aur `finalize` ko bilkul unused chhod dein.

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

- **Objects ko stack par samajhna:** Stack frame mein sirf reference rehta hai; `new Box(3)` heap par allocate hota hai.
- **Production mein `System.gc()` call karna:** Yeh JVM ko sirf ek hint hai aur mehnge stop-the-world pauses la sakta hai.
- **`finally` se return karna:** `finally` ke andar `return` likhne se `try` ki exception ya return value chupchap overwrite ho jaati hai.
- **`finalize()` mein resources band karna:** `finalize()` deprecated aur non-deterministic hai; hamesha `try-with-resources` use karein.

## Summary

- Local primitives (`int local = 3`) thread ke stack frame par rehte hain aur method return hote hi khatam ho jaate hain.
- Objects (`new Box(3)`) heap par rehte hain aur GC roots se unreachable hone par GC dwara reclaim kiye jaate hain.
- `final` compile time par hi variable (`pass = 40`) ko dubara assign karne se rokta hai.
- `finally` bina `catch` block ke bhi `try` se bahar nikalte waqt hamesha chalta hai.
- `finalize` deprecated hai aur files ya resources band karne ke liye kabhi use nahi karna chahiye.

Aage `var` Java 10 mein aaye local variable type inference ko samjhayega.

## Practice

1. `int local = 3` aur `Box box = new Box(3)` diye gaye hain; kya print hoga aur dono kahan rehte hain?

:::answer
`3` aur `3`. `local` `main` ke stack frame mein rehta hai, jabki `Box` object heap par rehta hai aur `box` stack par uska reference rakhta hai.
:::

2. `final int pass = 40`, `try` jo `try` print kare, aur `finally` jo `finally` print kare—kya print hoga?

:::answer
`40`, `try`, aur `finally`. `final` `pass` ko `40` par lock karta hai, aur `finally` `try` se nikalte waqt har haal mein chalta hai.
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
`final` reassignment/overriding/subclassing rokne wala modifier hai; `finally` `try` ke baad cleanup block hai jo hamesha chalta hai; `finalize` ek deprecated `Object` method hai jise GC object reclaim karne se pehle call kar sakta hai (ise kabhi use na karein—`try-with-resources` use karein).
:::

:::qa
GC root kya hota hai?
---
GC root woh shuruati point hai jise collector live maanta hai—jaise active stack frame references, static fields, aur JNI references. Saare GC roots se unreachable koi bhi heap object garbage collection ke liye eligible hota hai.
:::

:::qa
StackOverflowError aur OutOfMemoryError mein kya farak hai?
---
`StackOverflowError` tab aata hai jab thread ka call stack bhar jaaye (jaise bina base case wali infinite recursion), jabki `OutOfMemoryError` tab aata hai jab heap reachable objects se bhar jaaye jinhe GC reclaim nahi kar sakta.
:::
