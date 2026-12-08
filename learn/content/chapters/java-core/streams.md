---
title: Streams API
slug: streams
section: java-core
description: Stream pipelines: filter, map, sum, count, and flatMap.
tags: [streams, filter, map]
---

## Why it matters

Abhishek, chaar bills hain: 50, 120, 80, aur 200. Aap unme se woh rakhna chahte ho jo 100 ya usse upar hon, unka count chahiye, aur unka total. Ek tarika loop hai, `if` andar, do variables bahar. Woh chalega. Stream wahi kaam ek line ki tarah likhta hai: source, phir filter, phir jod. Line ek collection nahi hai. Woh kaam ka order hai.

Is chapter mein teen sawal hain. Stream list se alag kyun hai? `filter` aur `map` beech ke steps hain aur `sum` ant ka step kyun hai? `flatMap` list ke andar ki list ko kaise kholta hai, aur ek stream do baar kyun nahi chalti?

Do program hain. Pehla bade bills ginta hai aur unhe jodta hai: count 2, total 320. Doosra do groups `A` `B` aur `C` ko ek string `A-B-C` banata hai. Output neeche hai. Pehle jod khud karo, phir match karo.

Backend mein yahi pipeline report banati hai. Paid orders, unka amount, unki sankhya. Loop galat nahi hai. Stream tab padhti hai jab steps ke naam saaf hon: kaun sa filter hai, kaun sa badlav hai, ant mein kya nikalna hai. Yahan wahi naam seekhne hain.

## Definition

Stream source pe ek pipeline hai, nayi collection nahi. filter un elements ko rakhta hai jo test pass karein. map har element ko doosri value banata hai. flatMap har element ko stream banata hai aur unhe flat karta hai. Pipeline tab tak kuch nahi karti jab tak terminal operation na ho, jaise collect, count, ya reduce. Stream ek baar use hoti hai.

## Example

Brute force har loop mein list ko nayi list mein copy karta hai. Better pipeline filter ka naam leti hai, phir map, phir ek terminal operation. Optimal pipeline stream ko do baar call nahi karti aur sort nahi karti jab tak jawab ko order na chahiye. flatMap optimal hai jab har element kai elements banaye. map se collect ki gayi nested list nested hi rehti.

#### 1.1 Source

Source woh jagah hai jahan se items aate hain. Is chapter mein source ek `List` hai. `amounts.stream()` us list se ek stream banata hai. List apni jagah rehti hai. Stream list ki copy nahi hai jisme aap `add` kar sako. Aap stream pe `add` nahi karte. Aap uspe steps lagate ho.

`List.of(50, 120, 80, 200)` ek fixed list hai. Usme naya bill `add` nahi hoga. Yeh source ke liye kaafi hai, kyunki hum list badalna nahi chahte. Hum uske upar se padhna chahte hain. Array se bhi stream banti hai. File se bhi. Aaj source list hai, taaki numbers aankhon ke saamne hon.

Doosra program ka source `groups` hai. Woh list hai, aur har item khud ek list hai. Pehla group `A` aur `B`. Doosra group sirf `C`. Source ab bhi ek `stream()` call hai. Andar ki lists baad mein `flatMap` kholega. Source khud nahi kholta. Source sirf bahar wali list deta hai.

#### 2.1 filter

`filter` ek `Predicate` leta hai. Pichhle chapter ka `test` yahan chhupa hua hai. Jo item predicate pe true de, woh aage jaata hai. Jo false de, woh is pipeline se bahar hai. List se item delete nahi hota. 50 ab bhi `amounts` mein hai. Woh is total mein nahi hai.

#### 2.2 map and sum

`map` har item ko badalta hai. Bill 120 rahe ya uska do guna, yeh `map` ka kaam hai. `filter` items hataata hai. `map` items ki sankhya nahi badalta, unki shape badalta hai. Dono beech ke steps hain. Dono ko ek naam mat do.

`map` se `Stream<Integer>` bhi ban sakta hai. Phir jodne ke liye `reduce` likhna padta. `mapToInt` chhota hai jab ant mein kul number chahiye. Boxing kam hoti hai. Aapko abhi boxing ki poori kahani nahi chahiye. Itna kaafi hai: `sum` chahiye to `mapToInt`, phir `sum`.

```java OrderStream.java run
import java.util.List;

public class OrderStream {
    public static void main(String[] args) {
        List<Integer> amounts = List.of(50, 120, 80, 200);
        // Keep bills of 100 or more, then add them
        int total = amounts.stream()
                .filter(amount -> amount >= 100)
                .mapToInt(amount -> amount)
                .sum();
        long count = amounts.stream().filter(amount -> amount >= 100).count();
        System.out.println(count);
        System.out.println(total);
    }
}
```

**Expected output**

```output
2
320
```

```bash
javac OrderStream.java
java OrderStream
```

List ko baad mein print karo to chaar numbers wahi rahenge. Filter ne list nahi kaati. Usne sirf pipeline ke andar items chhode. Yeh farak loop wale code se bhi hai jab loop list se `remove` karta hai. Yahan `remove` hai hi nahi.

#### 3.1 flatMap

Agar groups khaali hon, to `reduce` shuruaati `""` hi dega. Koi naam nahi, koi dash nahi. Is sample mein teen naam hain, isliye result `A-B-C` hai.

```java FlatNames.java run
import java.util.List;

public class FlatNames {
    public static void main(String[] args) {
        List<List<String>> groups = List.of(List.of("A", "B"), List.of("C"));
        // Open each inner list into one stream of names
        String joined = groups.stream()
                .flatMap(List::stream)
                .reduce("", (left, right) -> left.isEmpty() ? right : left + "-" + right);
        System.out.println(joined);
    }
}
```

**Expected output**

```output
A-B-C
```

#### 3.2 You cannot reuse a spent stream

Terminal operation ke baad stream spent hai. Us object pe doosra terminal call `IllegalStateException` deta hai. Message mein likha hota hai ki stream pe operation ho chuka hai ya woh band hai. Yeh tab aata hai jab aap ek hi stream ko `count` bhi karo aur `sum` bhi. Java doosri baar walk nahi karti usi object pe.

Agar aap beech ki stream variable mein rakhte ho, jaise filter ke baad wala stream, to uspe ek hi terminal lagana. Doosra chahiye to filter dubara likho, source se. Thodi likhai do baar hoti hai. Woh doosri walk ka sahi roop hai. Ek variable ko do kaam mein baantna yahan shortcut nahi hai.

> Yaad rakho: beech ka step naya stream deta hai, ant ka step result. Uske baad wahi stream dubara mat chalao. Naya kaam ho to source se naya stream() lo.

## Dry run

OrderStream 2 print karta hai. Yeh filter aur map ke baad ki count hai, ya size. Source list se shuru karo, filter jo giraaye use kaato, aur jo bache use gino. FlatNames A-B-C print karta hai. Har andar ka naam ek sequence mein flat hua aur join hua. Agar print nested hota, wahan map use hua jahan flatMap chahiye tha.

## Common mistakes

- Stream ko doosri baar use karna. Yeh IllegalStateException deta hai.
- Yeh sochna ki filter original list badal deta hai. Nahi badalta.
- Beech mein terminal operation, jis se pipeline ka baaki hissa judta hi nahi.
- map jahan har element khud collection ho. Aapko flatMap chahiye tha.

## Summary

- **1. A pipeline not a collection.** Source woh jagah hai jahan se items aate hain.
- **2. filter and map.** Pichhle chapter ka `test` yahan chhupa hua hai.
- **3. flatMap and reuse.** Jab ek item khud ek list ho, to `map(List::stream)` ek stream of streams bana dega.
- beech ka step naya stream deta hai, ant ka step result. Uske baad wahi stream dubara mat chalao. Naya kaam ho to source se naya stream() lo.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `amounts.stream()` list ki copy kyun nahi hai? Filter ke baad list mein 50 rehta hai ya nahi?

:::answer
**Jawab:** `amounts.stream()` list ki copy nahi hai. Yeh usi list pe ek pipeline kholta hai. Aap stream pe `add` nahi karte. Filter `50` ko sirf is pipeline se bahar karta hai. List ke index `0` pe `50` rehta hai, aur size `4` rehti hai. 1.

```java StreamNotCopyAnswer.java run
import java.util.List;

public class StreamNotCopyAnswer {
    public static void main(String[] args) {
        // filter builds a count; the source list still starts with 50
        List<Integer> amounts = List.of(50, 120, 80, 200);
        long count = amounts.stream().filter(amount -> amount >= 100).count();
        System.out.println(count);
        System.out.println(amounts.get(0));
        System.out.println(amounts.size());
        System.out.println(List.<Integer>of().stream().count());
    }
}
```

**Expected output**

```output
2
50
4
0
```
:::

2. Intermediate aur terminal mein farak kya hai? `filter` kis side hai, `sum` kis side?

:::answer
**Jawab:** Intermediate operation naya stream return karta hai aur wait karta hai. Terminal operation pipeline ko chalata hai aur result deta hai, jaise `int`. `filter` intermediate side pe hai. `sum` terminal side pe hai. 1. `amounts.stream()` source line hai. Yeh bhi result nahi hai. 2.

```java TerminalSumAnswer.java run
import java.util.List;

public class TerminalSumAnswer {
    public static void main(String[] args) {
        // filter is intermediate; sum is the terminal that yields 320
        List<Integer> amounts = List.of(50, 120, 80, 200);
        int total = amounts.stream()
                .filter(amount -> amount >= 100)
                .mapToInt(amount -> amount)
                .sum();
        int onlySmall = List.of(50).stream()
                .filter(amount -> amount >= 100)
                .mapToInt(amount -> amount)
                .sum();
        System.out.println(total);
        System.out.println(onlySmall);
    }
}
```

**Expected output**

```output
320
0
```
:::

3. Laziness ka matlab is pipeline mein kya hai? `filter` kab chalta hai?

:::answer
**Jawab:** Is pipeline mein laziness ka matlab hai: beech ka step tab tak items ko nahi chhuata jab tak terminal operation unhe kheench na le. `filter` `stream()` likhte hi nahi chalta. Woh `sum` ke waqt chalta hai. 1. `amounts` char bills hai: `50`, `120`, `80`, `200`. 2.

```java LazyFilterAnswer.java run
import java.util.List;

public class LazyFilterAnswer {
    public static void main(String[] args) {
        // filter is recorded first and runs only when sum pulls values
        List<Integer> amounts = List.of(50, 120, 80, 200);
        var pending = amounts.stream().filter(amount -> {
            System.out.println("see " + amount);
            return amount >= 100;
        });
        System.out.println("before");
        int total = pending.mapToInt(amount -> amount).sum();
        System.out.println(total);
    }
}
```

**Expected output**

```output
before
see 50
see 120
see 80
see 200
320
```
:::

## Interview Q&A

:::qa
Stream collection se alag kaise hai?
---
List items store karti hai. Aap index se unhe padh sakte ho aur, mutable list ho to, add kar sakte ho. Stream store nahi karti. `stream()` source se ek pipeline banata hai. `filter` list se bill nahi hataata. Woh pipeline ke andar item ko aage jaane deta hai ya nahi.
:::

:::qa
Intermediate aur terminal operation mein farak kya hai?
---
Intermediate step naya stream return karta hai. `filter`, `map`, `mapToInt`, aur `flatMap` isi side hain. Unke baad aap aur steps laga sakte ho. Terminal step result deta hai: `sum` ek kul, `count` ek sankhya, `reduce` ek judi hui value. Uske baad us stream pe step nahi lagta. `collect` bhi terminal hai.
:::

:::qa
Laziness ka matlab yahan kya hai?
---
Beech ke steps likhte hi list nahi ghoomti. `filter` tab chalta hai jab `sum` ya `count` jaisa terminal use maange. Aap filter likh kar stream ko terminal tak na le jao, to woh condition chalti hi nahi. Kaam ant wale call pe hota hai. Isliye ek lambi chain ek walk hai, har step ki alag walk nahi.
:::

:::qa
filter aur map alag kaam kyun karte hain?
---
`filter` sankhya kam karta hai. Jo predicate pe false hai woh aage nahi jaata. 50 aur 80 is total mein nahi hain. 120 aur 200 hain. List khud nahi badalti. `map` har bache hue item ko badalta hai. Sankhya wahi rehti hai, shape badalti hai.
:::

:::qa
flatMap kab chahiye hota hai?
---
Jab har item khud kai items ho. Groups ki list mein andar lists hain. `map` se andar ki stream bahar ki stream ke andar reh jaati hai. `flatMap` us layer ko khol deta hai. `A`, `B`, aur `C` ek lambi stream ban jaate hain, group ke order mein. `List::stream` har inner list ko stream banata hai.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Streams](https://docs.oracle.com/javase/tutorial/collections/streams/index.html)
2. [Stream](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Stream.html)
3. [Reduction](https://docs.oracle.com/javase/tutorial/collections/streams/reduction.html)
4. [Collections](https://docs.oracle.com/javase/tutorial/collections/index.html)
5. [Collectors](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/Collectors.html)
6. [Lambda expressions](https://docs.oracle.com/javase/tutorial/java/javaOO/lambdaexpressions.html)
