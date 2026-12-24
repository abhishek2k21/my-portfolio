---
title: Streams
slug: streams
section: java-core
description: Stream filter, map, aur reduce karta hai bina source list ko badle, aur terminal operation tak kuch nahi chalta.
tags: [stream, filter, map, reduce]
template: concept
---

## Why it matters

Ek aisa loop jo filter bhi kare aur total bhi, yeh chhupa deta hai ki kaun si line naam rakh rahi hai aur kaun si jod rahi hai. Stream har step ka saaf naam deti hai: lambe naam filter karo, har ek ko uski length mein map karo, aur un lengths ko sum mein reduce karo—bina source list ko badle. Interview mein lazy versus terminal operations aur `Collectors.groupingBy` zaroor pooche jate hain. Asli job mein: bina haath se index loop likhe pass marks ka total nikalna, aur asli list ko uske baad bhi waisa ka waisa rakhna.

## Definition

Stream kisi source (jaise list ya array) par chalne wali ek pipeline hoti hai. `filter` aur `map` jaise intermediate steps sirf batate hain ki kya karna hai, jabki `reduce` ya `collect` jaise terminal step poori pipeline ko chalate hain—aur source list bilkul nahi badalti.

Chhota example: Meera, Ram, aur Rahul mein se `3` se badi length wale naam rakh kar unki lengths jodne par sum `10` aata hai, aur list ka `size()` `3` hi rehta hai.

## How it works

### Aakhir tak lazy

`names.stream()`, `filter(...)`, ya `map(...)` likhne se list par kaam turant shuru nahi hota. Sab kuch lazy rehta hai jab tak `reduce`, `collect`, `count`, `forEach`, ya `sum` jaisa koi terminal operation na call ho; tabhi data par ek baar poora kaam chalta hai. Agar aap terminal operation lagana bhool jao, to na koi kaam hoga aur na koi error aayega.

Neeche wale example mein `filter(name -> name.length() > 3)` Ram (length `3`) ko hata deta hai aur Meera aur Rahul ko rakhta hai. Phir `map(String::length)` har bache hue naam ko `int` mein badalta hai, aur `reduce(0, Integer::sum)` `0` se shuru karke sabko jodta hai (`5 + 5 = 10`). `Integer::sum` pichhle chapter ka method reference hai, jo `(a, b) -> a + b` lambda ke barabar hai.

Kyunki stream apne source ko edit nahi karti, pipeline ke baad bhi `names.size()` `3` hi rehta hai aur Ram ab bhi list mein hai. Agar aapko lambe naamon ki ek nayi list chahiye, to `collect` se nayi list banao—asli list waisi hi rahegi.

### groupingBy

`Collectors.groupingBy(String::length)` har length se us length wale naamon ki list ka ek `Map` banata hai. Default mein yeh `HashMap` deta hai, isliye poora map print karke kisi fixed key order ki ummeed mat rakho; ek key nikalo aur us list ko sort karo. Length `5` ke liye sort karne par `[Meera, Rahul]` milta hai, jabki Ram key `3` ke neeche rehta hai.

Stream ke `map` ko collection wale `Map` se mat milao: stream par `map` elements ko transform karta hai, jabki `groupingBy` unhe ek `Map` mein group karta hai.

Ek stream sirf ek baar chalti hai. Terminal operation chalne ke baad aap use dubara use nahi kar sakte; doosri pipeline ke liye `names.stream()` phir se call karo. List wahi rehti hai jise aap aage ke liye rakhte ho.

| | filter | map | reduce | groupingBy |
| --- | --- | --- | --- | --- |
| Kya hai | Kuch elements rakhna | Har element ko doosra banana | Elements ko ek value mein modna | Lists ka map banana |
| Syntax | `filter(name -> name.length() > 3)` | `map(String::length)` | `reduce(0, Integer::sum)` | `collect(Collectors.groupingBy(String::length))` |
| Kab use karo | Pass marks, lambi naam | Length, fee | Sum, count | Length se naam, city se orders |
| Speed ya memory | Intermediate, lazy | Intermediate, lazy | Terminal, pipeline chalati hai | Terminal, map banata hai |
| Common pitfall | Bhoolna ki yeh aakhir nahi | Sochna ki source edit hota hai | Terminal nahi, isliye kuch nahi chalta | Map print karke key order ki ummeed |

Steps ko intermediate calls se bayaan karo. Ek terminal pe khatam karo. Haath ka loop mat milao jo list se remove bhi kare. Stream padhti hai. Woh `remove` nahi karti.

`Arrays.stream` array pe yahan aata hai, arrays wale chapter mein nahi. `Arrays.stream(row)` wahi pipeline hai. Source array hai. Sample list use karta hai.

## Example

Pehle filter, map, reduce, aur phir length ke hisaab se group karte hain. Teeno output lines guess karein.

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

`"Meera"` aur `"Rahul"` dono ki length `5` hai, jabki `"Ram"` ki length `3` hone ke kaaran `filter` use hata deta hai. Bachi hui lengths ko jodne par `5 + 5 = 10` aata hai, aur `names.size()` `3` hi rehta hai kyunki streams source list ko nahi badaltin. Doosri pipeline naamon ko length ke hisaab se group karti hai, key `5` ki list nikalti hai, aur use `[Meera, Rahul]` mein sort karti hai taaki output `HashMap` ke order par nirbhar na rahe.

Agle example mein `count()` ek terminal operation hai jo pipeline chalakar lambe naamon ko ginta hai.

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

`"Meera"` aur `"Rahul"` filter pass karte hain jabki `"Ram"` nahi karta, isliye `count` `2` aata hai aur `names.size()` `3` hi rehta hai kyunki stream kabhi `remove` nahi karti.

Khud try karo: wahi teen naam hain aur filter `name.length() > 3` hai. Lengths ka sum kya hoga, aur kya `"Ram"` ab bhi `names` mein hai?

:::answer
Sum `10` hoga aur `"Ram"` ab bhi `names` mein hai. `filter` source list se elements nahi hatata, isliye `names.size()` `3` rehta hai aur doosri stream ko bhi `"Ram"` dikhega. Agar aapko `"Ram"` ke bina nayi list chahiye toh pipeline mein `remove` chalane ke bajaye `collect` se nayi list banayein.
:::

## Common mistakes

- Yeh ummeed karna ki `filter` `ArrayList` se elements delete kar dega.
- Bina terminal operation ke pipeline likhna, jisse kuch bhi execute nahi hota.
- `reduce` jaise terminal operation ke baad usi stream ko dubara use karna, jabki `stream()` phir se call karna chahiye.
- `groupingBy` se mile map ko seedha print karke kisi fixed key order ki ummeed karna.
- Stream ke `map` operation aur collection ke `Map` interface mein confuse hona.
- `Arrays.stream` ko sirf arrays tak seemit samajhna—yeh bilkul wahi stream pipeline model use karta hai.

## Summary

- **Pipeline structure:** `stream()` se shuru karein, intermediate steps jodein, aur ek terminal operation par khatam karein.
- **Lazy execution:** `filter` aur `map` tab tak intezaar karte hain jab tak `reduce`, `collect`, ya `count` jaisa terminal operation pipeline na chalaye.
- **Non-mutating:** Source list waisi ki waisi rehti hai (`names.size()` `3` rehta hai aur `"Ram"` list mein rehta hai).
- **Reduction:** `reduce(0, Integer::sum)` map ki hui lengths ko `10` mein fold karta hai.
- **Grouping:** `groupingBy` ek `Map` banata hai; deterministic output ke liye nikali hui list ko print karne se pehle sort karein.

Aage `Optional` missing value ko saaf taur par dikhata hai, taaki aap `null` check karna bhool kar crash na karein.

## Practice

1. `Meera`, `Ram`, aur `Rahul` ke saath aap `length() > 3` filter karte hain, `String::length` par map karte hain, aur `0` tatha `Integer::sum` se reduce karte hain. Result kya hoga, aur baad mein `names.size()` kya rahega?

:::answer
`10`, aur `names.size()` `3` rahega. `"Meera"` aur `"Rahul"` `5` aur `5` dete hain, jabki `"Ram"` pipeline se filter ho jata hai par `names` mein bana rehta hai kyunki streams `remove` nahi kartin.
:::

2. Unhi naamon par `groupingBy(String::length)` chalakar key `5` ki list nikalte hain aur sort karte hain. Kya print hoga?

:::answer
`[Meera, Rahul]`. `"Meera"` aur `"Rahul"` dono ki length `5` hai (jabki `"Ram"` key `3` par hai), aur sort karne se `HashMap` ke key order par depend kiye bina alphabetical order milta hai.
:::

## Interview Q&A

:::qa
Intermediate aur terminal operations mein kya farak hai?
---
`filter` aur `map` jaise intermediate operations ek nayi `Stream` return karte hain aur lazy hote hain—woh khud source data par nahi chalte. `reduce`, `collect`, aur `count` jaise terminal operations poori pipeline ko ek baar chalate hain aur final result dete hain. Terminal operation chalne ke baad stream khatam ho jaati hai, isliye agle kaam ke liye dubara `names.stream()` call karein.
:::

:::qa
Filtering ke baad bhi names.size() 3 kyun raha?
---
Kyunki streams source ko sirf padhti hain aur usmein se kuch remove nahi kartin. `"Ram"` `filter` predicate mein fail hua, isliye uski length sum mein nahi judi, par woh `names` mein apni jagah par raha. Agar aapko sirf matching naamon ki alag list chahiye toh `collect` se nayi collection banayein.
:::

:::qa
Yahan reduce(0, Integer::sum) kya karta hai?
---
Yeh `0` ki identity value se shuru karke har mapped length (`5 + 5`) ko jodta hai aur `10` deta hai. `Integer::sum` ek method reference hai jo `(a, b) -> a + b` ke barabar hai, aur `0` identity hone se khali stream par bhi exception ke bajaye `0` milta hai.
:::

:::qa
MarkStream mein print karne se pehle grouped list ko sort kyun kiya?
---
`Collectors.groupingBy` default mein `HashMap` return karta hai, jo key order ki guarantee nahi deta, aur test ko kisi unspecified map order par nahi tikaana chahiye. Key `5` ki list ko `ArrayList` mein nikalkar `Collections.sort` karne se `[Meera, Rahul]` hamesha ek hi order mein print hota hai.
:::

:::qa
Arrays.stream streams mein kaise fit hota hai?
---
`Arrays.stream(row)` ek array par stream banata hai taaki aap `names.stream()` ki tarah hi `filter`, `map`, aur `reduce` chain kar sakein, aur list stream ki tarah hi yeh bhi underlying array ko mutate nahi karta.
:::
