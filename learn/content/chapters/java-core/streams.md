---
title: Streams
slug: streams
section: java-core
description: Stream by default source ko mutate kiye bina lazy intermediate operations (filter, map) aur ek terminal operation (reduce, collect) se collections process karta hai.
tags: [stream, filter, map, reduce]
template: concept
---

## Why it matters

Socho jab aap ek normal `for` loop se list process karte ho: ek temporary list banao, `if` lagao, value badlo, aur accumulator mein jodo—sab kuch ek hi block mein uljha rehta hai. Chhah mahine baad koi woh loop padhe, to har line trace karni padti hai yeh samajhne ke liye ki code kar kya raha hai, aur ek galti se laga `.remove()` original list ko bhi bigaad deta hai.

`Stream` iska ulta approach deta hai: aap har step ko ek saaf pipeline ki tarah likhte ho (`filter`, phir `map`, phir `reduce`), aur Java stateless operations ko ek hi pass mein chala deta hai bina original collection ko mutate kiye (jab tak aap lambda mein khud side-effect na likhein, jo ek anti-pattern hai; stateful operations jaise `sorted`, `distinct`, ya `groupingBy` pehle elements buffer karte hain).

## Definition

**`Stream<T>`** kisi source (jaise `List`, `Set`, ya `Arrays.stream(arr)`) par chalne wali ek single-use data-processing pipeline hai. Yeh koi data structure nahi hai jo elements store kare; yeh sirf source se values lekar operations ki chain se guzarta hai.

Har stream pipeline mein do tarah ke operations hote hain:
- **Intermediate operations** (`filter`, `map`, `sorted`) **lazy** hote hain—woh ek nayi `Stream` return karte hain aur tab tak kuch nahi chalate jab tak pipeline ka end na aa jaye.
- **Terminal operations** (`reduce`, `collect`, `count`, `forEach`) poori pipeline se data kheench kar final result banate hain aur stream ko band kar dete hain.

## How it works

### Lazy evaluation aur single-use rule ko trace karna

Maan lo `names` mein `["Meera", "Ram", "Rahul"]` hai, aur tumne yeh likha:

```java
int total = names.stream()
    .filter(n -> n.length() > 3)   // intermediate (lazy)
    .map(String::length)           // intermediate (lazy)
    .reduce(0, Integer::sum);      // terminal (execution trigger karta hai)
```

Agar aap `.map(String::length)` par hi ruk jao aur `.reduce(...)` na lagao, to kuch bhi execute nahi hoga—Java ne sirf recipe note ki hai. Jaise hi `.reduce(0, Integer::sum)` chalta hai, har element ek-ek karke pipeline se guzarta hai:
- `"Meera"` `length() > 3` pass karta hai, `5` mein map hota hai, aur `0` mein judta hai (`0 + 5 = 5`).
- `"Ram"` `length() > 3` (`3 > 3` `false`) par fail hota hai, isliye woh wahin ruk jata hai aur `map` tak pahunchta hi nahi.
- `"Rahul"` pass hota hai, `5` mein map hota hai, aur `5` mein judta hai (`5 + 5 = 10`).

Yahan do baatein pakki samajh lo. Pehli, `names` list mein ab bhi teeno strings maujood hain (`names.size()` `3` hai). Doosri, ek baar `.reduce(...)` khatam ho gaya to woh `Stream` consume ho chuki—agar usi `Stream` variable par dubara `.count()` call karoge to `IllegalStateException` aayega. Nayi pipeline ke liye bas dubara `names.stream()` call karo.

### `flatMap` se nested lists flatten karna aur short-circuiting

Agar aapka data nested ho—jaise alag-alag batches ke students wali `List<List<String>>`—to `.map(List::stream)` har chhoti list ko stream banakar `Stream<Stream<String>>` de dega. **`flatMap(List::stream)`** un saari andar wali streams ko kholkar ek seedhi, flat `Stream<String>` bana deta hai taaki aage ke steps ko ek-ek naam seedha mile.

Kyunki stream elements ko lazily ek-ek karke kheenchti hai, **short-circuit operations** kaam poora hote hi baaki list padhe bina wahin ruk jaate hain:
- **`limit(n)`** (intermediate): `n` elements milte hi aage ke upstream items maangna band kar deta hai.
- **`anyMatch(predicate)`** (terminal): pehla matching item milte hi turant `true` lauta deta hai.
- **`findFirst()`** (terminal): pipeline mein us tak pahunchne wala pehla element `Optional<T>` (jo ch44 me detail me hai) mein dekar baaki sab skip kar deta hai.

### Core stream operations ek nazar mein

| | filter | map | reduce | groupingBy |
| --- | --- | --- | --- | --- |
| Kya hai | Matching elements rakhta hai | Har element transform karta hai | Ek value mein fold karta hai | `Map<K, List<V>>` mein group karta hai |
| Syntax | `filter(n -> n.length() > 3)` | `map(String::length)` | `reduce(0, Integer::sum)` | `collect(Collectors.groupingBy(...))` |
| Phase | Intermediate (lazy) | Intermediate (lazy) | Terminal | Terminal |
| Common pitfall | Terminal op bhoolna | `Map` type se confuse hona | Identity value chhodna | `HashMap` se sorted keys expect karna |

Ek chhota sa point `Collectors.groupingBy(...)` ke baare mein: yeh default mein `HashMap` banata hai, jisme keys ka koi fixed order nahi hota. Agar aapko fixed order mein output chahiye, to nikali hui lists ya keys ko baad mein sort kar lo.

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

Aakhiri example mein `flatMap` se `List<List<String>>` ko flatten karein aur dekhein kaise `limit`, `anyMatch`, aur `findFirst` beech mein hi short-circuit hokar ruk jaate hain.

```java FlatShortStream.java run
import java.util.List;
import java.util.stream.Collectors;

public class FlatShortStream {
    public static void main(String[] args) {
        // flatMap flattens nested lists; limit short-circuits upstream work
        List<List<String>> batches = List.of(
                List.of("Meera", "Ram"),
                List.of("Rahul", "Asha", "Dev")
        );

        List<String> topTwoLong = batches.stream()
                .flatMap(List::stream)
                .filter(name -> {
                    System.out.println("checking " + name);
                    return name.length() >= 4;
                })
                .limit(2)
                .collect(Collectors.toList());
        System.out.println(topTwoLong);

        boolean hasThreeLetter = batches.stream()
                .flatMap(List::stream)
                .anyMatch(name -> name.length() == 3);
        System.out.println(hasThreeLetter);

        String firstA = batches.stream()
                .flatMap(List::stream)
                .filter(name -> name.startsWith("A"))
                .findFirst()
                .orElse("none");
        System.out.println(firstA);
    }
}
```

**Expected output**

```output
checking Meera
checking Ram
checking Rahul
[Meera, Rahul]
true
Asha
```

Trace lines par gaur karo: jaise hi `"Rahul"` par `limit(2)` ko doosra match mila, pipeline wahin ruk gayi—`"Asha"` aur `"Dev"` check bhi nahi hue.

### Khud try karo

Unhi teen naamon aur `name.length() > 3` ke saath lengths ka sum kya hoga, aur kya `"Ram"` ab bhi `names` mein hai?

:::answer
`10`, aur haan, `"Ram"` ab bhi `names` mein hai kyunki stream operations khud apne source collection ko mutate nahi kartin (haan, `forEach` ya `map` ke andar likha lambda external ya source state badal *sakta* hai, jo ek anti-pattern hai aur usse bachna chahiye).
:::

## Common mistakes

- Terminal operation (`collect`, `reduce`, `count`, ya `forEach`) lagana bhool jana; iske bina intermediate steps kabhi execute nahi hote.
- Terminal operation chalne ke baad usi `Stream` ko dubara use karna, jisse `IllegalStateException` aata hai—nayi pipeline ke liye hamesha `.stream()` dubara call karein.
- Yeh sochna ki `filter(...)` original `List` se elements delete kar dega; stream operations khud source ko mutate nahi kartin, isliye filtered copy ke liye `collect(Collectors.toList())` use karein.
- `forEach(...)` ke andar bahar ki kisi list ya counter ko mutate karna, jo streams ke stateless design ko todta hai aur parallel hone par bugs laata hai.
- Nested lists par `flatMap(List::stream)` ke bajay `map(List::stream)` laga dena, jisse flat elements ke bajay `Stream<Stream<T>>` ban jaati hai.

## Summary

- `Stream` lazy intermediate operations (`filter`, `map`, `flatMap`, `limit`) ko chain karta hai aur ek terminal operation (`reduce`, `collect`, `count`, `findFirst`) par khatam hota hai.
- Stream operations source collection ko mutate nahi kartin (`names.size()` filtering ke baad bhi `3` rehta hai); lambdas ke andar external ya source state mutate karne se bachein.
- Har `Stream` single-use hoti hai; doosri pipeline ke liye dubara `.stream()` call karein.
- `flatMap` nested collections ko ek flat stream mein kholta hai, aur short-circuit ops (`limit`, `anyMatch`, `findFirst`) jawaab milte hi aage ke elements padhna rok dete hain.
- `reduce(0, Integer::sum)` elements ko ek value mein fold karta hai, aur `Collectors.groupingBy(...)` ek `Map<K, List<V>>` banata hai.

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
Stream operations by default apne underlying source ko modify nahi kartin (haan, `forEach` ya `map` ke andar likha lambda external ya source state badal sakta hai, jo ek anti-pattern hai). `filter` sirf pipeline ke andar non-matching elements ko skip karta hai; chhoti list ke liye `collect` se nayi list banayein.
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

:::qa
map aur flatMap mein kya farak hai, aur short-circuit operations kya karte hain?
---
`map` har element ko ek output value mein badalta hai (1-to-1), jabki `flatMap` har element ki inner `Stream` ko kholkar ek single flat stream mein jod deta hai (1-to-many, jaise `List<List<String>>` se `Stream<String>`). `limit`, `anyMatch`, aur `findFirst` jaise short-circuit operations condition poori hote hi upstream elements kheenchana band kar dete hain.
:::

### Interview me ye bolo:

- "Stream mein `filter`, `map`, aur `flatMap` lazy hote hain—jab tak `toList()` ya `findFirst()` jaisa terminal operation na chale tab tak kuch execute nahi hota."
- "`flatMap` nested lists ko ek single stream mein flatten karta hai, aur `anyMatch`, `findFirst`, `limit` short-circuit hokar jaldi ruk jaate hain."
- "Ek `Stream` sirf ek baar consume ho sakti hai; dobara terminal operation chalane par `IllegalStateException` aata hai."
