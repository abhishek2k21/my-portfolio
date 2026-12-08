---
title: JVM Memory & GC
slug: jvm-memory-gc
section: java-core
description: Stack versus heap, garbage collection, and the errors that mean memory trouble.
tags: [jvm, heap, gc]
---

## Why it matters

Program chal raha hai, iska matlab JVM memory use kar rahi hai. Kuch values method ke andar chhoti zindagi jeeti hain. Kuch objects methods ke beech shared rehte hain. Jab koi object kisi ko nahi chahiye, garbage collector use hata sakta hai. Aap `free` nahi likhte. Aap reference chhodte ho, collector kaam karta hai.

Is chapter mein teen sawal hain. Stack aur heap alag kyun hain? Collector unreachable object ko kaise dhundhta hai, aur young aur old ka simple matlab kya hai? Memory ki dikkat `OutOfMemoryError` aur `StackOverflowError` mein kaise banti hai, aur ek list jo sirf badhti hai leak kyun kehlaati hai?

Dono programs khatam hote hain. Koi infinite recursion nahi hai. Koi list ko tab tak nahi bharte jab tak process crash ho. `System.gc` ek hint hai, command nahi. Hum use call nahi karte. Pehle socho har line kiski zindagi chhoti hai, phir output dekho.

## Definition

Method call ke local variables stack frame mein rehte hain. Frame tab jaata hai jab method return kare. new se bane objects heap pe rehte hain. Garbage collection heap object ko tab leti hai jab koi live reference use na pahuncha sake. Static list jo sirf objects jodti hai un objects ko class ki zindagi tak reachable rakhti hai. Yeh amal mein leak hai: collector unhe nahi le sakta.

## Example

Brute force Runtime numbers print karke unhe leak kehta hai. Better picture stack frame aur heap object ka farak hai. Optimal fix us cache ke liye jo sirf badhe, ek raasta baahar hai: remove, clear, ya bounded size. System.gc ek request hai, promise nahi. Optimal aadat reference chhodna hai, collector se bheek nahi.

#### 1.1 Local variables

Har thread ki apni stack hoti hai. Method call ek frame push karti hai. Frame ke andar parameters aur local variables rehte hain. Method return karti hai to frame pop ho jaata hai. Agli call naya frame laati hai. Socho bartan ki ek dher, sabse upar wala bartan abhi wala method hai. Kaam khatam, bartan hata do.

`main` ke andar `String name` bhi ek local variable hai. Variable khud us frame mein hai jo `main` ka hai. `"Abhishek"` ek `String` object hai. Object heap pe rehta hai. Variable us object ko point karta hai. `println` pehle `4` likhta hai, phir naam. Dono lines isliye aati hain kyunki recursion ruk jaati hai aur `main` aage badhta hai.

```java StackDemo.java run
public class StackDemo {
    static int depth(int left) {
        if (left == 0) {
            return 0;
        }
        return 1 + depth(left - 1);
    }

    public static void main(String[] args) {
        // four calls, then stop. This is not an infinite recursion.
        System.out.println(depth(4));
        String name = "Abhishek";
        System.out.println(name);
    }
}
```

**Expected output**

```output
4
Abhishek
```

Stack chhoti hoti hai, heap ke muqable. Frames ke liye woh theek hai. Hazaar objects store karne ki jagah stack nahi hai. Objects heap pe jaate hain. Local variable sirf unka address, ya primitive value, frame mein rakhta hai. `int left` ki value frame mein hai. `name` ka address frame mein hai. Characters object mein hain.

#### 1.2 Objects

Do threads ek hi object ko heap pe dekh sakti hain. Concurrency chapter ka counter isi wajah se careful tha. Object shared hai. Stack shared nahi hai. Jab aap socho "yeh variable private hai", to poochho: variable local hai, ya object kisi static field ya doosri thread ke haath mein hai? Local hona aur object ka private hona alag baatein hain.

#### 2.1 Unreachable objects

Aap object ko free nahi karte. Aap reference hataate ho. Local variable method ke end pe khud hatt jaata hai. List mein se `remove` ya `clear` andar ke references hataata hai. `null` assign karna bhi reference todta hai. Jab aakhri reference ja chuka ho, object unreachable hai. Collector uski memory ko baad ke objects ke liye wapas le sakta hai.

#### 3.1 A static list that only grows

```text
static List<String> orders = new ArrayList<>();
orders.add("order-1");
orders.add("order-2");
```

```java LeakSketch.java run
import java.util.ArrayList;
import java.util.List;

public class LeakSketch {
    public static void main(String[] args) {
        // Local list: add two names, then drop them with clear.
        List<String> held = new ArrayList<>();
        held.add("order-1");
        held.add("order-2");
        System.out.println(held.size());
        held.clear();
        System.out.println(held.size());
    }
}
```

**Expected output**

```output
2
0
```

Cache likhte waqt yahi sawal poochho. Kya is map mein purani entry nikalne ka rasta hai? Kya key request ke baad bhi padi rahegi? Agar jawab "hamesha add, kabhi remove" hai, to aap leak likh rahe ho, chahe class ka naam `Cache` ho. Naam se memory nahi chhootti. Reference se chhootti hai.

#### 3.2 OutOfMemoryError versus StackOverflowError

| Error | Jagah | Aam wajah |
| --- | --- | --- |
| OutOfMemoryError | heap | reachable objects jo chhoote nahi, ya bahut badi allocation |
| StackOverflowError | ek thread ki stack | recursion jo rukti nahi |

Dono `Error` hain. Inhe pakad ke ignore karna ilaaj nahi hai. `OutOfMemoryError` ke baad process aksar beemar hi rehta hai. `StackOverflowError` us thread ka stack bataata hai, heap ko khali nahi karta. Log mein stack trace padho. Heap error pe poochho: kaun si collection badh rahi hai? Stack error pe poochho: kaun si method khud ko bula rahi hai?

Heap ka maximum number print karke seekhna is chapter ka raasta nahi. Woh number aapki machine pe alag hoga, aur woh GC ka rule nahi batata. Rule yeh hai: chhoti zindagi stack frame aur young object mein rakho, lambi zindagi sirf tab rakho jab sach mein chahiye, aur recursion ko ek aisi rukawat do jo zaroor aaye.

> Yaad rakho: local variables stack frame mein rehte hain, objects heap pe. Collector unreachable object hata sakta hai. `System.gc` sirf hint hai. `OutOfMemoryError` heap ki dikkat hai. `StackOverflowError` stack ki dikkat hai. Is page ka code dono errors se pehle ruk jaata hai.

## Dry run

StackDemo 4 print karta hai. Recursive ya nested call ne frames banaye, aur 4 woh depth hai ya woh value jo frames return hone pe bachi. Method return ke baad frames gayab hain. Printed 4 returned value hai, aisa frame nahi jise aap ab bhi chhu sako. LeakSketch 2 print karta hai. Local list ne do items rakhe. clear, ya method ka ant, unhe chhodta hai. Unhi items ki static list phir bhi reachable rehti.

## Common mistakes

- Local variable ko heap leak kehna. Frame method ke saath marta hai.
- Static collection jo sirf jodti hai.
- Application code mein System.gc() ko fix maan lena.
- OutOfMemoryError ko slow collector se milana. Ek ka matlab heap request poori nahi kar saka. Doosre ka matlab collector kaam kar raha hai.

## Summary

- **1. Stack and heap.** Frame ke andar parameters aur local variables rehte hain.
- **2. Garbage collection.** Jo object kisi zinda reference se pahunch ke bahar hai, use collector hata sakta hai.
- **3. Leaks and errors.** Java mein leak ka matlab C wala bhoola hua `free` nahi hai.
- local variables stack frame mein rehte hain, objects heap pe. Collector unreachable object hata sakta hai. `System.gc` sirf hint hai. `OutOfMemoryError` heap ki dikkat hai. `StackOverflowError` stack ki dikkat hai. Is page ka code dono errors se pehle ruk jaata hai.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `depth(4)` chaar kyun return karti hai, aur har call ka `left` alag kyun hai?

:::answer
**Jawab:** `depth(4)` 4 isliye return karti hai kyunki har call `1 + depth(left - 1)` deti hai, aur `depth(0)` 0 deti hai. 1 ki chaar jod 4 banati hain.

```java StackDepthAnswer.java run
public class StackDepthAnswer {
    static int depth(int left) {
        if (left == 0) {
            return 0;
        }
        return 1 + depth(left - 1);
    }

    public static void main(String[] args) {
        // Each call keeps its own left. depth(4) adds one four times.
        System.out.println(depth(4));
        System.out.println(depth(0));
        System.out.println(depth(1));
    }
}
```

```output
4
0
1
```
:::

2. `String name` ka variable kahan rehta hai, aur `String` object kahan rehta hai?

:::answer
**Jawab:** Variable `String name` `main` ke stack frame mein rehta hai aur ek reference pakde rehta hai. `String` object, `"Abhishek"` ke characters, heap pe rehte hain. Reference chhota value hai jo batata hai object kahan hai. `main` return kare to frame chala jaata hai.

```java NameHeapAnswer.java run
public class NameHeapAnswer {
    public static void main(String[] args) {
        String name = "Abhishek";
        // The variable sits in the frame. The characters sit on the heap.
        System.out.println(name);
        System.out.println(name.length());
        System.out.println("".length());
        name = null;
        System.out.println(name == null);
    }
}
```

```output
Abhishek
8
0
true
```
:::

3. Unreachable ka matlab kya hai, aur `System.gc` use guarantee kyun nahi banata?

:::answer
**Jawab:** Unreachable ka matlab koi root references ke peeche object tak nahi pahunchta. Roots mein zinda stack locals aur static fields aate hain. `System.gc` ise guarantee nahi banata. Woh hint hai, runtime use nazarandaaz kar sakta hai.

```java UnreachableHintAnswer.java run
public class UnreachableHintAnswer {
    public static void main(String[] args) {
        String order = new String("order-1");
        System.out.println(order);
        order = null;
        System.gc();
        // gc is a hint. The reference is already null either way.
        System.out.println(order == null);
    }
}
```

```output
order-1
true
```
:::

## Interview Q&A

:::qa
Stack aur heap mein farak kya hai?
---
Stack har thread ki apni hoti hai. Method call ek frame rakhti hai. Parameters aur local variables us frame mein rehte hain. Method return karti hai to frame hatt jaata hai. `int` ki value yahin padti hai. Reference variable ka address bhi yahin padta hai. Heap shared hoti hai. `new` se bana object wahan rehta hai.
:::

:::qa
Garbage collector object ko kab hata sakta hai?
---
Jab object kisi root se pahunch ke bahar ho. Roots mein zinda method ke local variables aur static fields aate hain. Inse jo chain banti hai, woh objects reachable hain. Jinki chain toot chuki hai, woh unreachable hain. Collector unki memory baad mein reuse kar sakta hai. Aap `free` nahi likhte. Aap reference chhodte ho.
:::

:::qa
System.gc likhne se memory kyun nahi khali maan leni chahiye?
---
`System.gc` JVM ko ek hint deta hai. JVM us hint ko chala bhi sakti hai aur chhod bhi sakti hai. Yeh button nahi hai jo leak ko theek kar de. Agar aapne object ko static list mein pakda hua hai, to collector use chhod nahi sakta, chahe aap hint kitni baar do.
:::

:::qa
Young aur old generation ka simple matlab kya hai?
---
Naye objects young area mein aate hain. Zyada tar ki zindagi chhoti hoti hai, isliye wahan ki safai tez aur aksar hoti hai. Jo object kai safaaiyon ke baad bhi kisi root se juda hai, use old area ki taraf promote kar diya jaata hai. Old area kam safa hota hai.
:::

:::qa
Java mein memory leak kaise ho sakta hai jab GC hai?
---
Collector sirf unreachable object hata sakta hai. Agar aap reference pakde rehte ho, to object reachable rehta hai. `static` list jo har request pe `add` karti hai aur kabhi `remove` nahi karti, leak ka seedha sample hai. Objects request ke khatam hone ke baad bhi list ki wajah se zinda rehte hain. `LeakSketch` yeh leak nahi karta.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Garbage collection](https://docs.oracle.com/en/java/javase/21/gctuning/introduction-garbage-collection-tuning.html)
2. [The JVM](https://docs.oracle.com/javase/tutorial/getStarted/intro/definition.html)
3. [Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)
4. [Getting started](https://docs.oracle.com/javase/tutorial/getStarted/index.html)
5. [Runtime](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Runtime.html)
6. [Stack and heap in the language tour](https://docs.oracle.com/javase/tutorial/java/javaOO/objects.html)
