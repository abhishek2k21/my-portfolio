---
title: Generics
slug: generics
section: java-core
description: Type-safe Box, generic methods, aur a simple bound.
tags: [generics, type-safety]
---

## Why it matters

Generics compiler se type ka wada karwate hain. Abhishek, ek dabba jo kabhi naam rakhe aur kabhi score, bina bataye, woh dabba aage jaake galat cast pe girta hai. `Box<String>` keh deta hai: is dabbe mein `String` hai. `get` usi type ko lautata hai. Aap `(String)` khud nahi likhte. Compiler galat type ko compile se pehle rok deta hai.

Is chapter mein teen hisse hain. Pehle yeh, ki bina generics ke type kho jaata hai aur compiler check kya karta hai. Phir ek generic class, `Box<T>`, aur yeh baat ki `new T()` aasaan nahi hai. Ant mein bound: `T extends Comparable<T>`, jisse `bigger` number bhi le sake aur text bhi. Wildcards ka ek chhota note ant mein hai. Unhe lamba nahi karna.

Backend mein list of orders, list of payments, aur ek helper jo do amounts mein se bada chune, sab generics pe tikte hain. `List<String>` aur `List<Integer>` alag wade hain. UPI ka id text hai. Card ka fee number hai. Dono ko ek hi raw list mein daaloge to baad mein cast ki bhet mein milenge. Generic list woh bhet compile time pe rok deti hai.

## Definition

Generic class ya method type parameter leta hai, angle brackets mein, jaise Box<String>. Compiler check karta hai ki aap String andar rakho aur String baahar lo. Run time pe parameter erase ho jaata hai: box objects rakhta hai, aur compiler ke daale casts check karte hain. Bound jaise T extends Number kehta hai type Number hona chahiye ya Number ka child.

## Example

Brute force Object ki raw list use karta hai aur har read pe cast. Cast run time pe fail hoti hai agar kisi ne galat type rakha. Better aur optimal declaration List<String> ya Box<String> hai, taaki galti compile time pe fail ho. Bound optimal hai jab method ko Number ka method chahiye jaise intValue. Unbounded T intValue nahi bula sakta.

#### 1.1 Raw types lose the type

Generics se pehle collections `Object` rakhte the. Aap `String` daalte, `Object` nikalte, aur khud cast karte. Cast sahi ho to chalta. Cast galat ho to `ClassCastException` runtime pe aati. Program compile ho chuka hota tha. Customer ke request pe girta tha.

Raw type woh purani likhai hai jisme aap `Box` likhte ho aur `<String>` nahi likhte.

```text
Box name = new Box("Abhishek");
```

Raw type isliye ab bhi compiler mein hai kyunki purana code chalta rehna chahiye. Aapka naya `Box` us raste se na guzre. Agar koi library raw type return kare, to use seedha apni list mein mat bikhrao. Ek boundary pe type lagao, phir andar generic use karo.

#### 2.1 Box of T

`T` type parameter hai. Class ke naam ke baad `<T>` likhte hi class ke andar `T` ek type ki tarah chalta hai. `Box` use store karti hai, return karti hai, aur yeh nahi jaanti ki `T` `String` hai ya `Integer`. Jo `new` karega, woh batayega.

```java BoxDemo.java run
class Box<T> {
    private final T value;

    Box(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

public class BoxDemo {
    public static void main(String[] args) {
        // same Box class, two different type arguments
        Box<String> name = new Box<>("Abhishek");
        Box<Integer> score = new Box<>(10);
        System.out.println(name.get());
        System.out.println(score.get());
    }
}
```

**Expected output**

```output
Abhishek
10
```

`name` ek `Box<String>` hai. Constructor ko `"Abhishek"` milta hai. `get` wahi text lautata hai. `score` ek `Box<Integer>` hai. `10` pehle autobox hoke `Integer` banta hai, phir dabbe mein jaata hai. `println` us `Integer` ko `10` dikhata hai. Do lines yahi hain.

`new Box<>("Abhishek")` mein dahine side brackets khaali hain. Ise diamond kehte hain. Compiler baayi side se `String` padh leta hai. Aap `new Box<String>("Abhishek")` bhi likh sakte ho. Diamond us dohraane ko hata deta hai. Baayi side pe brackets khaali nahi chhod sakte. `Box name` raw ho jayega.

#### 2.2 You cannot new T easily

```text
T item = new T();
```

Array bhi `new T[10]` se nahi banta. Erasure ko array ka runtime component type chahiye hota hai, jo `T` ke paas nahi hai. Is chapter ko array ki yeh limit ek line mein kaafi hai. `Box` ek value rakhta hai, array of `T` nahi.

`private final T value` isliye theek hai kyunki `T` yahan ek field ka type hai, ek naya instance nahi. Field reference rakhti hai. `new` reference banane ki koshish hai. Dono ko ek mat samajhna. Store karna erasure ke baad bhi chal jaata hai. `new T()` nahi chalta.

#### 3.1 extends Comparable

`compareTo` negative deta hai jab baaya chhota ho, zero jab barabar ho, positive jab baaya bada ho. `bigger` tab `a` return karta hai jab `a.compareTo(b) >= 0`. Warna `b` return karta hai. Barabar pe baaya wala rehta hai, kyunki `>=` hai.

```java MaxNumber.java run
public class MaxNumber {
    static <T extends Comparable<T>> T bigger(T a, T b) {
        if (a.compareTo(b) >= 0) {
            return a;
        }
        return b;
    }

    public static void main(String[] args) {
        // the bound lets us call compareTo
        System.out.println(bigger(3, 8));
        System.out.println(bigger("java", "jdk"));
    }
}
```

**Expected output**

```output
8
jdk
```

#### 3.2 A one-line note on wildcards

Wildcard `?` ka matlab hai "koi type, jiska naam main nahi le raha". `List<?>` ek aisi list hai jisme item ka type anjaan hai. Aap size poochh sakte ho. Aap `String` andar nahi daal sakte, kyunki compiler ko nahi pata us jagah `String` legal hai ya nahi.

> Yaad rakho: Box<T> type ka wada compiler check karta hai. new T() erasure ki wajah se nahi banta. Bound mein extends likhte hain, chahe seema ek interface ho.

## Dry run

BoxDemo Abhishek print karta hai. Box text ke liye bana, naam andar gaya, aur wahi type baahar aaya. Agar box raw hota, galat put compile ho jaata aur get baad mein fail hota. MaxNumber 8 print karta hai. Method ne Numbers compare kiye aur bada wala lautaaya. Do arguments chalo aur return dekhne se pehle bolo kaun sa 8 hai.

## Common mistakes

- Compiler ko chup karane ke liye raw type. Aapne bug ko run time pe taal diya.
- new T() ya new T[n]. Erasure ka matlab type construction ke liye maujood nahi.
- Bahut chauda bound, phir andar cast. Bound ko cast ki zaroorat khatam karni chahiye.
- Generic boxes ko == se compare karna. Yeh box objects compare karta hai, andar ki values nahi.

## Summary

- **1. Why generics.** Generics se pehle collections `Object` rakhte the.
- **2. A generic class.** Class ke naam ke baad `<T>` likhte hi class ke andar `T` ek type ki tarah chalta hai.
- **3. Bounds.** `<T extends Comparable<T>>` ka matlab hai: `T` aisa type ho jo apne jaise type se compare ho sake.
- Box<T> type ka wada compiler check karta hai. new T() erasure ki wajah se nahi banta. Bound mein extends likhte hain, chahe seema ek interface ho.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. Raw `Box` type ke saath `get` ka type kyun kho jaata hai? Galat cast runtime pe kya exception deti hai?

:::answer
**Jawab:** Raw `Box` pe `get` ka type kho jaata hai kyunki aap `<String>` likhte hi nahi. Compiler andar `String` ka wada nahi rakhta. `get` erasure ke baad `Object` jaisa loose result deta hai. Galat cast, jaise us text ko `Integer` banana, runtime pe `ClassCastException` deti hai. 1.

```java RawCastAnswer.java run
class LooseBox<T> {
    private final T value;

    LooseBox(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

public class RawCastAnswer {
    public static void main(String[] args) {
        // a raw box forgets the type, so a wrong cast fails at runtime
        LooseBox raw = new LooseBox("Abhishek");
        System.out.println((String) raw.get());
        try {
            Integer score = (Integer) raw.get();
            System.out.println(score);
        } catch (ClassCastException ex) {
            System.out.println(ex.getClass().getSimpleName());
        }
        LooseBox rawNull = new LooseBox(null);
        System.out.println(String.valueOf((Integer) rawNull.get()));
    }
}
```

**Expected output**

```output
Abhishek
ClassCastException
null
```
:::

2. `Box<String>` ko `Box<Object>` ki jagah pass karna compiler kyun rokta hai?

:::answer
**Jawab:** Compiler `Box<String>` ko `Box<Object>` ki jagah pass nahi karne deta, kyunki generic type invariant hota hai. `String` `Object` ka subtype hai. `Box<String>` `Box<Object>` ka subtype nahi hai.

```java BoxInvarianceAnswer.java run
class Slot<T> {
    private final T value;

    Slot(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

public class BoxInvarianceAnswer {
    public static void main(String[] args) {
        // Box<String> and Box<Object> stay separate types
        Slot<String> name = new Slot<>("Abhishek");
        Slot<Object> slot = new Slot<>(Integer.valueOf(10));
        System.out.println(name.get());
        System.out.println(slot.get());
    }
}
```

**Expected output**

```output
Abhishek
10
```
:::

3. `BoxDemo` mein `name.get()` `Abhishek` kyun deta hai, aur `score` ke `10` ko `Integer` kaun banata hai?

:::answer
**Jawab:** `name.get()` `Abhishek` isliye deta hai kyunki constructor ne wahi `String` store kiya aur `get` use lautata hai. `score` ke `10` ko `Integer` autobox banata hai. Constructor `T` maangta hai, `T` yahan `Integer` hai, aur `int` seedha type argument nahi ban sakta. Compiler `Integer.valueOf(10)` laga deta hai.

```java TypedBoxAnswer.java run
class NameBox<T> {
    private final T value;

    NameBox(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

public class TypedBoxAnswer {
    public static void main(String[] args) {
        // 10 is autoboxed to Integer before the box stores it
        NameBox<String> name = new NameBox<>("Abhishek");
        NameBox<Integer> score = new NameBox<>(10);
        System.out.println(name.get());
        System.out.println(score.get());
        System.out.println(score.get().getClass().getSimpleName());
    }
}
```

**Expected output**

```output
Abhishek
10
Integer
```
:::

## Interview Q&A

:::qa
Generics se type safe kaise rehti hai?
---
`Box<String>` compiler se kehta hai ki andar text hai. `get` `String` deta hai, `Object` nahi, aur aap khud cast nahi likhte. `Box<Integer>` mein text daalne ki koshish compile pe rukti hai. Galat cast ka `ClassCastException` us request tak pahunchta hi nahi. Raw `Box` yeh wada hata deta hai. `get` loose ho jaata hai aur warning aati hai.
:::

:::qa
Type erasure ka Box pe kya asar hai?
---
Compiler brackets se check karta hai, phir bytecode mein `Box<String>` aur `Box<Integer>` aksar ek hi `Box` ban jaate hain. Runtime pe asli type parameter mita hua hota hai. Isliye check compile ka hai, JVM ke har `get` pe alag se nahi. Erasure ki wajah se `new T()` nahi chalta.
:::

:::qa
Box<String> Box<Object> kyun nahi hai?
---
`String` ek `Object` hai, par `Box<String>` ek `Box<Object>` nahi hai. Agar hota, to koi us box mein `Integer` daal sakta, aur jo code `String` expect kar raha tha woh cast pe girta. Compiler yeh conversion band karta hai. Ise invariance kehte hain. `name` ko `score` mein nahi daal sakte. Dono `Box` hain, type parameter alag hai.
:::

:::qa
new T() kyun nahi likh sakte?
---
`T item = new T();` compile nahi hota. Erasure `T` ka class naam hata deti hai, aur language yeh nahi maan sakti ki har type ka khali constructor hai. `Integer` us andaze mein nahi banta. Array `new T[10]` bhi isi family ki limit hai. `Box` isliye constructor mein value leta hai. `"Abhishek"` caller banata hai.
:::

:::qa
Comparable bound pe extends kyun hai, implements kyun nahi?
---
Type parameter ki seema `extends` se likhi jaati hai, chahe seema class ho ya interface. `T extends Comparable<T>` sahi hai. `T implements Comparable<T>` generic bound mein nahi chalega. `Comparable` interface hi hai. Likhai ka keyword phir bhi `extends` hai. Bound ke baad `compareTo` call legal hai.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Generics](https://docs.oracle.com/javase/tutorial/java/generics/index.html)
2. [Generic types](https://docs.oracle.com/javase/tutorial/java/generics/types.html)
3. [Generic methods](https://docs.oracle.com/javase/tutorial/java/generics/methods.html)
4. [Bounded type parameters](https://docs.oracle.com/javase/tutorial/java/generics/bounded.html)
5. [Type erasure](https://docs.oracle.com/javase/tutorial/java/generics/erasure.html)
6. [Wildcards](https://docs.oracle.com/javase/tutorial/java/generics/wildcards.html)
