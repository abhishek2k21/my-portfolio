---
title: "Eager Singleton"
slug: singleton
section: java-core
description: "Eager singleton class load par static field ke zariye ek shared object banata hai; tests mein shared mutable state ka dhyaan rakhein."
tags: ["singleton", "static", "test"]
code: java
template: concept
---

## Why it matters

Singletons har caller ko bilkul wahi ek instance dete hain, jisse ek unit test ka badla hua state agle test ko chupchap tod sakta hai.

Asli job mein yeh yahan dikhega: samajhna ki Spring jaise frameworks testability bachane ke liye `static` global singletons ke bajay dependency injection (constructor parameters) se singleton-scoped beans kyun manage karte hain.

## Definition

**Eager singleton** JVM ke class initialize karte hi ek single shared instance banata hai.
- Ek `private static final` field (`ONE = new Desk()`) class-load time par eagerly object banati hai.
- Constructor **`private`** hota hai taaki bahar ki classes `new Desk()` na call kar sakein.
- `static get()` method hamesha wahi `ONE` reference return karta hai.

## How it works

### 1. Class-Load Initialization aur Private Constructor

Pehli baar jab koi code `Desk` ko reference karta hai, JVM `get()` return karne se pehle `static` field `ONE = new Desk()` initialize kar deta hai:

```text
class Desk {
    private static final Desk ONE = new Desk(); // class load par banta hai
    private Desk() {}                           // bahar se "new Desk()" rokta hai
    static Desk get() { return ONE; }
}
```

- `Desk.get()` kabhi doosra instance nahi banata—har baar wahi `ONE` reference deta hai.

### 2. Asli Trade-Off: Global Mutable State

| | Eager singleton | Parameter se naya object (DI) |
| --- | --- | --- |
| Kya hai | Ek global `static` instance | Har caller/test ke liye naya instance |
| Test isolation | Test A ke changes Test B mein leak hote hain | Har test ko isolated state milti hai |
| Memory / Speed | Ek object thodi memory bachata hai; `get()` tez nahi hota | Clean boundaries, aasaan mocking |
| Common pitfall | Shared mutable state se tests tootna | Galti se `static` fields chhod dena |

Kaun sa chunein? Tests ko isolated rakhne ke liye instances ko parameters (dependency injection) se pass karein. Singleton tabhi use karein jab domain mein sach mein ek global instance chahiye ho aur state immutable ho ya tests ke beech reset ho.

## Example

Pehle, ek call mein `Desk.get()` mutate karne par agli call mein turant dikhta hai kyunki dono `ONE` ko hit karti hain.

```java SharedDesk.java run
public class SharedDesk {
    public static void main(String[] args) {
        // one static object: the write is visible on the next call
        Desk.get().setLabel("desk");
        System.out.println(Desk.get().label());
    }
}

class Desk {
    private static final Desk ONE = new Desk();
    private String label = "";

    private Desk() {
    }

    static Desk get() {
        return ONE;
    }

    void setLabel(String label) {
        this.label = label;
    }

    String label() {
        return label;
    }
}
```

**Expected output**

```output
desk
```

- `Desk.get().setLabel("desk")` `ONE` ko mutate karta hai, isliye doosri `Desk.get().label()` call `""` ke bajay `desk` print karti hai.

Ab `DeskId` `Desk.get()` par `id()` ko do baar call karta hai aur dono baar `desk` paata hai.

```java DeskId.java run
public class DeskId {
    public static void main(String[] args) {
        // two calls return the same object, so both lines are the word desk
        System.out.println(Desk.get().id());
        System.out.println(Desk.get().id());
    }
}

class Desk {
    private static final Desk ONE = new Desk();

    private Desk() {
    }

    static Desk get() {
        return ONE;
    }

    String id() {
        return "desk";
    }
}
```

**Expected output**

```output
desk
desk
```

- Dono calls ek hi `ONE` instance ko hit karti hain aur deterministic string `"desk"` return karti hain.

### Khud try karo

Agar do alag `new Desk()` instances hote aur pehla `label` ko `"desk"` set karta, to doosre instance ka `label()` kya return karta, aur yahan `Desk` ke bahar `new Desk()` compile kyun nahi hoga?

:::answer
Doosre `Desk` instance ka apna `label` field hota aur woh `""` return karta. `Desk` ke bahar `new Desk()` compile nahi hota kyunki constructor `private` hai.
:::

## Common mistakes

- **Default mein singletons use karna:** Global mutable state unit tests mein leak hota hai aur mocking mushkil banata hai.
- **Constructor `public` chhodna:** Callers `new Desk()` se `get()` ko bypass kar sakte hain.
- **`get()` ke andar `new` call karna:** `ONE` return karne ke bajay har call par naya object ban jaata hai.
- **Singletons ko "tez" batana:** `static` field return karne se execution tez nahi hota; asli design asar shared global state ka hai.

## Summary

- Eager singleton class load hone par `private static final Desk ONE = new Desk()` instantiate karta hai.
- `private` constructor bahar ki classes ko doosra instance banane se rokta hai.
- `Desk.get()` hamesha `ONE` return karta hai, isliye ek call mein `setLabel("desk")` agli calls par dikhta hai.
- `DeskId` usi ek shared instance se deterministically do baar `desk` print karta hai.
- Testable backend code mein dependencies ko parameters se pass karein jab tak ek global instance sach mein zaroori na ho.

Aage `Observer` dikhayega ki ek event (`drop`) multiple subscribers (`mail` aur `sms`) ko kaise notify karta hai.

## Practice

1. `SharedDesk` kya print karta hai, aur doosri `Desk.get().label()` call `""` return kyun nahi karti?

:::answer
Yeh `desk` print karta hai. Dono `Desk.get()` calls bilkul wahi `ONE` instance return karti hain, isliye pehli call mein set kiya gaya `"desk"` label doosri call padhti hai.
:::

2. `DeskId` kya print karta hai, aur "memory bachana" singleton use karne ki acchi wajah kyun nahi hai?

:::answer
Yeh do baar `desk` print karta hai. Ek object ki memory bachana na ke barabar hai aur `get()` ko tez nahi banata, jabki global mutable state test isolation ko nuksaan pahunchata hai.
:::

## Interview Q&A

:::qa
Eager singleton kab banta hai, aur get() kya karta hai?
---
JVM `ONE = new Desk()` tab banata hai jab class pehli baar initialize hoti hai (`get()` return karne se pehle). `get()` wahi existing `ONE` reference return karta hai, aur `private` constructor bahar se `new` calls rokta hai.
:::

:::qa
Eager singleton unit tests ko kaise nuksaan pahuncha sakta hai?
---
Kyunki yeh global mutable state ki tarah kaam karta hai: agar Test A singleton par koi field mutate kare, to explicit reset ke bina Test B ko wahi dirty state dikhegi. Constructor parameters se fresh instances pass karne se tests isolated rehte hain.
:::

:::qa
DeskId identity hash ke bajay do baar desk kyun print karta hai?
---
`id()` fixed string `"desk"` return karta hai taaki output har run mein deterministic rahe, jabki `SharedDesk` `setLabel`/`label` ke zariye prove karta hai ki dono calls ek hi instance share karti hain.
:::

:::qa
Memory bachana singleton chunne ki acchi wajah kyun nahi hai?
---
Ek instance se bachne wali memory chhoti hoti hai aur `get()` tez nahi hota. Asli asar yeh hai ki shared global state callers aur tests ko aapas mein jod deta hai.
:::
