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

Kabhi-kabhi lagta hai ki poore program mein kisi class ka sirf ek hi shared object hona chahiye. Sunne mein bada saaf lagta hai—jab tak aap unit tests nahi likhte. Agar Test A ne us ek global object ki koi field badal di, to Test B ke paas Test A ka bacha hua data aa jaata hai aur test bina kisi wajah ke fail hone lagte hain.

JVM level par eager singleton kaise banta hai—aur global mutable state tests ko kaise todta hai—yeh samajhte hi clear ho jaata hai ki Spring jaise frameworks `static` globals ke bajay constructor parameters se dependencies kyun pass karte hain.

## Definition

**Eager singleton** JVM ke class load aur initialize karte hi ek single shared instance bana deta hai.

Ise teen cheezein lock karti hain: ek `private static final` field (`ONE = new Desk()`) jo class load hote hi object bana deti hai, ek **`private` constructor** taaki bahar se koi `new Desk()` na likh sake, aur ek `static get()` method jo hamesha wahi `ONE` reference wapas karta hai.

## How it works

### Class-load initialization se ek hi instance kaise milta hai

Jaise hi code pehli baar `Desk` ko chhoota hai, JVM `get()` return karne se pehle static initializers chala deta hai. Kyunki `ONE` class load par ek hi baar banta hai, har thread aur har caller ko bina kisi extra lock ke bilkul wahi ek object milta hai:

```text
class Desk {
    private static final Desk ONE = new Desk(); // class load par banta hai
    private Desk() {}                           // bahar se "new Desk()" rokta hai
    static Desk get() { return ONE; }
}
```

Aap `Desk.get()` chahe jitni baar call karo, Java dubara `new Desk()` nahi chalata—har baar wahi `ONE` reference de deta hai.

### Asli trade-off: global mutable state

| | Eager singleton | Parameter se naya object (DI) |
| --- | --- | --- |
| Kya hai | Ek global `static` instance | Har caller/test ke liye naya instance |
| Test isolation | Test A ke changes Test B mein leak hote hain | Har test ko isolated state milti hai |
| Memory / Speed | Ek object thodi memory bachata hai; `get()` tez nahi hota | Clean boundaries, aasaan mocking |
| Common pitfall | Shared mutable state se tests tootna | Galti se `static` fields chhod dena |

Testable code mein objects ko constructor parameters (dependency injection) se pass karo taaki har test apna fresh, isolated instance bana sake. Singleton tabhi chuno jab domain mein sach mein ek global instance chahiye ho aur uski state immutable ho ya tests ke beech reset hoti ho.

## Example

Pehle dekho, ek line mein `Desk.get()` ko mutate karne par agli `Desk.get()` call mein woh badlav turant dikhta hai kyunki dono `ONE` par point karti hain.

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

`Desk.get().setLabel("desk")` `ONE` par likhta hai, isliye doosri `Desk.get().label()` call `""` ke bajay `desk` print karti hai.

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

Dono calls ek hi `ONE` instance par jaati hain aur deterministic string `"desk"` return karti hain.

### Khud try karo

Agar do alag `new Desk()` instances hote aur pehla `label` ko `"desk"` set karta, to doosre instance ka `label()` kya return karta, aur yahan `Desk` ke bahar `new Desk()` compile kyun nahi hoga?

:::answer
Doosre `Desk` instance ka apna `label` field hota aur woh `""` return karta. `Desk` ke bahar `new Desk()` compile nahi hota kyunki constructor `private` hai.
:::

## Common mistakes

- Har service ya helper ke liye default mein Singleton bana dena—global mutable state unit tests mein leak hota hai aur mocking ko dardnak bana deta hai.
- Constructor `public` chhod dena, jisse koi bhi `new Desk()` karke `get()` ko bypass kar sakta hai.
- `get()` ke andar `return new Desk();` likhna, jisse `ONE` return hone ke bajay har call par naya object ban jaata hai.
- Yeh kehna ki singleton "tez" hai ya "memory bachata hai"—ek chhote object ki memory bachana na ke barabar hai, aur `static` field return karne se code fast nahi hota.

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
