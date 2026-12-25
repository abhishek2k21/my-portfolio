---
title: Streams
slug: streams
section: java-core
description: Stream source ko mutate kiye bina lazy intermediate operations (filter, map) aur ek terminal operation (reduce, collect) se collections process karta hai.
tags: [stream, filter, map, reduce]
template: concept
---

## Why it matters

Ek hi `for` loop mein filter, transform, aur accumulate karna code ka intent chhupata hai aur off-by-one ya mutation bugs laata hai. `Stream` har step ko declaratively likhne deta hai aur original collection ko bilkul nahi chhedta.

Asli job mein yeh yahan dikhega: DTO lists transform karna, active records filter karna, invoice totals sum karna, ya `Collectors.groupingBy` se orders ko status ke hisaab se group karna.

## Definition

**`Stream<T>`** kisi source (`List`, `Set`, ya `Arrays.stream(arr)`) par chalne wali ek single-use data-processing pipeline hai.
- **Intermediate operations** (`filter`, `map`, `sorted`) **lazy** hote hain—woh nayi `Stream` return karte hain aur abhi execute nahi hote.
- **Terminal operations** (`reduce`, `collect`, `count`, `forEach`) ek single pass trigger karte hain aur final result dete hain.
- Streams kabhi underlying source collection ko **mutate nahi kartin**.

## How it works

### 1. Lazy Evaluation aur Single-Use Rule

`names.stream().filter(...).map(...)` call karne se sirf pipeline ka description banta hai, koi element process nahi hota. Execution tabhi shuru hota hai jab koi terminal operation chale—agar terminal operation chhoot gaya, to kuch nahi chalega.

```text
int total = names.stream()
    .filter(n -> n.length() > 3)   // intermediate (lazy)
    .map(String::length)           // intermediate (lazy)
    .reduce(0, Integer::sum);      // terminal (execution trigger karta hai)
```

Ek baar terminal operation khatam hone par woh `Stream` consume ho jaati hai. Doosri pipeline chalane ke liye phir se `.stream()` call karein.

### 2. Core Stream Operations

| | filter | map | reduce | groupingBy |
| --- | --- | --- | --- | --- |
| Kya hai | Matching elements rakhta hai | Har element transform karta hai | Ek value mein fold karta hai | `Map<K, List<V>>` mein group karta hai |
| Syntax | `filter(n -> n.length() > 3)` | `map(String::length)` | `reduce(0, Integer::sum)` | `collect(Collectors.groupingBy(...))` |
| Phase | Intermediate (lazy) | Intermediate (lazy) | Terminal | Terminal |
| Common pitfall | Terminal op bhoolna | `Map` type se confuse hona | Identity value chhodna | `HashMap` se sorted keys expect karna |

`Collectors.groupingBy(...)` default mein `HashMap` return karta hai—deterministic output order ke liye nikali hui lists ya keys ko sort karein.

## Example

Pehle 3 se lambe naamon ko filter karein, `reduce` se unki lengths sum karein, verify karein ki `names.size()` nahi badla, aur length ke hisaab se group karein.

```java MarkStream.java run
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

public class MarkStream {
    public static void main(String[] args) {
        // the source list is not edited
        ArrayList<String> names = new ArrayList<String>();
        names.add("Meera");
        names.add("Ram");
        names.add("Rahul");
        int letters = names.stream()
                .filter(name -> name.length() > 3)
                .map(String::length)
                .reduce(0, Integer::sum);
        System.out.println(letters);
        System.out.println(names.size());
        Map<Integer, List<String>> by = names.stream()
                .collect(Collectors.groupingBy(String::length));
        ArrayList<String> five = new ArrayList<String>(by.get(5));
        Collections.sort(five);
        System.out.println(five);
    }
}
```

**Expected output**

```output
10
3
[Meera, Rahul]
```

- `"Ram"` (length `3`) sum se filter ho gaya (`5 + 5 = 10`), lekin `names.size()` `3` hi raha.

Agla, terminal operation ke roop mein `count()` use karein.

```java LongNames.java run
import java.util.ArrayList;

public class LongNames {
    public static void main(String[] args) {
        // count is terminal, the list is unchanged
        ArrayList<String> names = new ArrayList<String>();
        names.add("Meera");
        names.add("Ram");
        names.add("Rahul");
        long count = names.stream().filter(name -> name.length() > 3).count();
        System.out.println(count);
        System.out.println(names.size());
    }
}
```

**Expected output**

```output
2
3
```

### Khud try karo

Unhi teen naamon aur `name.length() > 3` ke saath lengths ka sum kya hoga, aur kya `"Ram"` ab bhi `names` mein hai?

:::answer
`10`, aur haan, `"Ram"` ab bhi `names` mein hai kyunki streams kabhi apne source collection ko mutate nahi kartin.
:::

## Common mistakes

- **Terminal operation chhodna:** `collect`, `reduce`, `count`, ya `forEach` ke bina intermediate steps kabhi execute nahi hote.
- **Consumed stream reuse karna:** Usi `Stream` par doosra operation chalane se `IllegalStateException` aata hai; dubara `.stream()` call karein.
- **`filter` se source se remove hone ki ummeed:** Streams read-only pipelines hain; nayi filtered list banane ke liye `collect(Collectors.toList())` use karein.
- **`forEach` ke andar external state mutate karna:** Stream lambdas se shared collections ya counters ko modify karne se bachein.

## Summary

- `Stream` lazy intermediate operations (`filter`, `map`) ko chain karta hai aur ek terminal operation (`reduce`, `collect`, `count`) par khatam hota hai.
- Streams kabhi source collection ko mutate nahi kartin—filtering ke baad bhi `names.size()` `3` rehta hai.
- Har `Stream` single-use hoti hai; doosri pipeline ke liye dubara `.stream()` call karein.
- `reduce(0, Integer::sum)` ek identity value se shuru karke elements ko ek single result mein fold karta hai.
- `Collectors.groupingBy(...)` ek `Map<K, List<V>>` banata hai (default mein `HashMap`).

Aage `Optional` bina raw `null` return kiye potentially absent values (jaise `findFirst()` results) ko safely handle karta hai.

## Practice

1. `Meera`, `Ram`, aur `Rahul` ke saath aap `length() > 3` filter karte hain, `String::length` par map karte hain, aur `0` tatha `Integer::sum` se reduce karte hain. Result kya hoga, aur baad mein `names.size()` kya rahega?

:::answer
`10`, aur `names.size()` `3` rahega.
:::

2. Unhi naamon par `groupingBy(String::length)` chalakar key `5` ki list nikalte hain aur sort karte hain. Kya print hoga?

:::answer
`[Meera, Rahul]`.
:::

## Interview Q&A

:::qa
Intermediate aur terminal operations mein kya farak hai?
---
Intermediate operations (`filter`, `map`) lazy hote hain aur ek nayi `Stream` return karte hain. Terminal operations (`reduce`, `collect`, `count`) pipeline par execution trigger karte hain aur final value ya side effect dekar stream ko consume kar dete hain.
:::

:::qa
Filtering ke baad names.size() 3 kyun raha?
---
Streams apne underlying source ko modify nahi kartin. `filter` sirf pipeline ke andar non-matching elements ko skip karta hai; chhoti list ke liye `collect` se nayi list banayein.
:::

:::qa
reduce(0, Integer::sum) kya karta hai?
---
Yeh identity value `0` se shuru karta hai aur `Integer.sum` use karke har element ko combine karta hai. Agar stream khali ho, to yeh safely `0` return karta hai.
:::

:::qa
Terminal operation ke baad Stream reuse kyun nahi kar sakte?
---
`Stream` ek one-shot pipeline hai, data structure nahi. Ek baar terminal operation chalne ke baad usi `Stream` ko dubara use karne par `IllegalStateException` throw hota hai.
:::