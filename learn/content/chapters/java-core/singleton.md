---
title: "Eager Singleton"
slug: singleton
section: java-core
description: "Eager singleton class initialization par ek shared object banata hai aur lazy double-checked locking mein volatile zaroori hai; tests mein shared mutable state se bachein."
tags: ["singleton", "static", "volatile", "test"]
code: java
template: concept
---

## Why it matters

Kabhi-kabhi lagta hai ki poore program mein kisi class ka sirf ek hi shared object hona chahiye. Sunne mein bada saaf lagta hai—jab tak aap unit tests nahi likhte. Agar Test A ne us ek global object ki koi field badal di, to Test B ke paas Test A ka bacha hua data aa jaata hai aur test bina kisi wajah ke fail hone lagte hain.

JVM level par eager singleton kaise banta hai—aur global mutable state tests ko kaise todta hai—yeh samajhte hi clear ho jaata hai ki Spring jaise frameworks `static` globals ke bajay constructor parameters se dependencies kyun pass karte hain.

## Definition

**Eager singleton** JVM ke class initialize karte hi ek single shared instance bana deta hai.

Ise teen cheezein lock karti hain: ek `private static final` field (`ONE = new Desk()`) jo class initialization par object bana deti hai, ek **`private` constructor** taaki bahar se koi `new Desk()` na likh sake, aur ek `static get()` method jo hamesha wahi `ONE` reference wapas karta hai. Jab object pehli call par hi banana ho, to **lazy double-checked locking singleton** `private static volatile ConfigDesk instance;` ke saath `synchronized` block ke bahar aur andar do baar `null` check karta hai.

## How it works

### Class initialization se ek hi instance kaise milta hai

Jaise hi code pehli baar `Desk` ko chhoota hai, JVM `get()` return karne se pehle static initializers chala deta hai. Kyunki `ONE` class initialization par ek hi baar banta hai, har thread aur har caller ko bina kisi extra lock ke bilkul wahi ek object milta hai:

```java
class Desk {
    private static final Desk ONE = new Desk(); // class initialization par banta hai
    private Desk() {}                           // bahar se "new Desk()" rokta hai
    static Desk get() { return ONE; }
}
```

Aap `Desk.get()` chahe jitni baar call karo, Java dubara `new Desk()` nahi chalata—har baar wahi `ONE` reference de deta hai.

### Double-checked locking wala lazy singleton (aur `volatile` kyun zaroori hai)

Kai baar object banana heavy hota hai (jaise config load karna) aur aap chahte ho ki woh tabhi bane jab pehli baar `getInstance()` call ho (**lazy initialization**). Poore `getInstance()` method ko `synchronized` karne se har agli read par bhi lock ka kharcha lagta rehta hai.

**Double-checked locking** object ban jaane ke baad lock lene se bachaati hai:

```java
class ConfigDesk {
    private static volatile ConfigDesk instance;
    private ConfigDesk() {}

    static ConfigDesk getInstance() {
        if (instance == null) {                  // pehla check (bina lock)
            synchronized (ConfigDesk.class) {
                if (instance == null) {          // doosra check (lock ke andar)
                    instance = new ConfigDesk();
                }
            }
        }
        return instance;
    }
}
```

Yahan `private static volatile ConfigDesk instance;` mein **`volatile` lagana mandatory kyun hai**? Andar se `instance = new ConfigDesk()` teen low-level steps mein chalta hai: (1) memory allocate karna, (2) constructor chala kar fields initialize karna, aur (3) `instance` mein reference assign karna. Bina `volatile` ke JIT compiler ya CPU **steps 2 aur 3 ko reorder** kar sakte hain—yani constructor khatam hone se *pehle* hi `instance` mein non-`null` address likh diya jaaye! Usi pal agar Thread B bahar wala `if (instance == null)` check kare, to use `instance != null` dikhega aur use ek **half-initialized (adhoora bana) object** mil jayega jiske fields abhi `null` hain.

`volatile` is instruction reordering ko rokta hai aur constructor poora hone + `volatile` write se lekar har thread ke `volatile` read tak **happens-before** guarantee banata hai, taaki har caller ko poora tayyar `ConfigDesk` hi mile.

### Asli trade-off: global mutable state

| | Eager singleton | Lazy DCL singleton | Parameter se naya object (DI) |
| --- | --- | --- | --- |
| Kya hai | Class initialization par bana `static final` object | Pehli call par `volatile` + lock se bana object | Har caller/test ke liye naya instance |
| Test isolation | Test A ke changes Test B mein leak hote hain | Yahan bhi global state tests mein leak hoti hai | Har test ko isolated state milti hai |
| Thread safety | JVM class initialization se safe | Sirf tab safe jab `instance` `volatile` ho | Default mein har caller ke liye alag |
| Common pitfall | Shared mutable state se tests tootna | `volatile` bhoolna (half-initialized read) | Galti se `static` fields chhod dena |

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

Java mein `enum` Singleton (`enum AppConfig { INSTANCE; }`) sabse safe option hai kyunki aam taur par classic `private` constructor ko reflection (`setAccessible(true)`), ya—agar singleton class `Serializable` (bina `readResolve()`) ya `Cloneable` implement kare—to deserialization ya `clone()` tod sakte hain, jabki JVM `enum` ko in teeno se bachata hai.

```java EnumSingletonDemo.java run
public class EnumSingletonDemo {
    enum AppConfig {
        INSTANCE;
        String env() { return "prod"; }
    }

    public static void main(String[] args) {
        // JVM guarantees a single enum constant per classloader
        System.out.println(AppConfig.INSTANCE == AppConfig.INSTANCE);
        System.out.println(AppConfig.INSTANCE.env());
    }
}
```

**Expected output**

```output
true
prod
```

Aakhir mein, `LazyDeskDemo` do concurrent threads ke beech `private static volatile ConfigDesk instance;` ke saath double-checked locking dikhata hai.

```java LazyDeskDemo.java run
public class LazyDeskDemo {
    public static void main(String[] args) throws Exception {
        // two threads call getInstance(); volatile + double-checked locking creates one ConfigDesk
        ConfigDesk[] seen = new ConfigDesk[2];
        Thread a = new Thread(() -> seen[0] = ConfigDesk.getInstance());
        Thread b = new Thread(() -> seen[1] = ConfigDesk.getInstance());
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println(seen[0] == seen[1]);
        System.out.println(seen[0].mode());
    }
}

class ConfigDesk {
    private static volatile ConfigDesk instance;
    private final String mode;

    private ConfigDesk() {
        this.mode = "prod";
    }

    static ConfigDesk getInstance() {
        if (instance == null) {
            synchronized (ConfigDesk.class) {
                if (instance == null) {
                    instance = new ConfigDesk();
                }
            }
        }
        return instance;
    }

    String mode() {
        return mode;
    }
}
```

**Expected output**

```output
true
prod
```

Dono threads ko bilkul wahi ek `ConfigDesk` reference (`true`) milta hai, aur `volatile` guarantee karta hai ki `mode()` hamesha poora initialized `"prod"` dikhe.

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
- Double-checked locking mein static field par `volatile` bhool jaana, jisse instruction reordering ki wajah se doosre thread ko half-initialized object dikh sakta hai.

## Summary

- Eager singleton class initialization par `private static final Desk ONE = new Desk()` safely instantiate karta hai.
- `private` constructor bahar ki classes ko `new` se doosra instance banane se rokta hai.
- `Desk.get()` hamesha `ONE` return karta hai, isliye ek call mein `setLabel("desk")` agli calls par dikhta hai.
- Lazy double-checked locking mein `private static volatile ConfigDesk instance;` zaroori hai taaki reordering se constructor khatam hone se pehle adhoora object bahar na dikhe.
- Testable backend code mein dependencies ko parameters se pass karein jab tak ek global instance sach mein zaroori na ho.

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

:::qa
Double-checked locking lazy Singleton mein volatile lagana mandatory kyun hai?
---
Bina `volatile` ke compiler ya CPU `instance = new ConfigDesk()` ko reorder kar sakte hain jisse constructor ke fields initialize karne se pehle hi `instance` mein non-null reference likh diya jaaye. Tab bahar wala `if (instance == null)` check karne wale doosre thread ko half-initialized object mil sakta hai. `volatile` is reordering ko rokta hai aur object banne se lekar agle har read tak *happens-before* guarantee deta hai.
:::

### Interview me ye bolo:

- "Java mein `enum` Singleton sabse safe hota hai kyunki JVM khud use reflection aur serialization attacks se bacha leta hai."
- "Lazy double-checked locking mein `volatile` lagana mandatory hai warna reordering ki wajah se doosre thread ko half-initialized object mil sakta hai."
- "Sirf `private` constructor reflection ko nahi rok paata, aur real apps mein Spring DI container ke singletons unit testing ke liye zyada clean hote hain."
