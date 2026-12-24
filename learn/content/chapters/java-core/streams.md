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

Filter, map, reduce, phir group. Teen lines guess karo.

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

Meera 5 hai. Rahul 5 hai. Ram 3 hai. Filter use gira deta hai. 5 + 5 = 10. Pehli line 10 hai. `size` ab bhi 3 hai. Source ne Ram nahi khoya. Doosri pipeline length se group karti hai. Key 5 Meera aur Rahul rakhta hai. Sort print ko stable banata hai. Group ki list ka order hash map pe test nahi banana chahiye. Source order Meera, Ram, Rahul tha. Grouped line alphabetical hai.

`count` bhi terminal hai. Woh pipeline chalata hai aur lambi naam ginta hai.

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

Meera aur Rahul filter se guzarte hain. Ram nahi guzarta. `count` 2 hai. List ka size 3 rehta hai. Stream ne `remove` nahi kiya.

Khud try karo. Wahi teen naam, aur filter `length() > 3` hai. Lengths ka sum kya hai, aur kya Ram `names` mein hai?

:::answer
Sum 10 hai. Ram list mein hai. filter source se nahi hatata. size 3 rehta hai. Doosri stream Ram ko phir dekh sakti hai. Use gayab chahiye to collect se nayi list banao, pipeline ke andar remove mat call karo.
:::

## Common mistakes

- `filter` se `ArrayList` se delete ki ummeed.
- Pipeline bina terminal operation, isliye kuch nahi chalta.
- `reduce` ke baad stream dubara use karna. `stream()` phir call karo.
- `groupingBy` map print karke key order assert karna.
- Stream wale `map` ko collection wale `Map` se milana.
- `Arrays.stream` ko arrays chapter mein chhupana. Woh yahan hai.

## Summary

- **Pipeline.** `stream`, phir intermediate steps, phir ek terminal operation.
- **Lazy.** `filter` aur `map` intezaar karte hain. `reduce` aur `collect` walk chalate hain.
- **Source.** List ka size 3 rehta hai. Ram ab bhi hai.
- **Sum.** 3 se badi lengths 10 tak judti hain. `Integer::sum` reducer hai.
- **Group.** `groupingBy` map banata hai. Print se pehle nikali hui list sort karo.

Aage gayab naam `Optional` hai. Woh null nahi hai jise aap test karna bhool jao.

## Practice

1. Naam Meera, Ram, aur Rahul hain. `length() > 3` filter, length pe map, 0 se sum reduce. Number kya hai, aur baad mein `names.size()` kya hai?

:::answer
10, aur size 3 hai. Meera aur Rahul 5 5 dete hain. Ram sum se filter ho jata hai aur list mein rehta hai. Stream ne remove nahi kiya. Nayi list, agar collect karo, alag hogi.
:::

2. Un naam pe `groupingBy(String::length)`, phir key 5 ki list, sorted. Kya print hota hai?

:::answer
[Meera, Rahul]. Dono ki length 5 hai. Ram ki length 3 hai aur doosri key ke neeche hai. Sort do naam alphabetical banata hai. Map khud print nahi hota, kyunki HashMap key order ka vaada nahi karta.
:::

## Interview Q&A

:::qa
Intermediate aur terminal mein farak kya hai?
---
filter aur map intermediate hain. Woh stream return karte hain aur source abhi nahi chalte. reduce aur collect terminal hain. Woh poori pipeline ek baar chalate hain. Stream jise aap khatam na karo, kuch nahi karti. Terminal operation ke baad stream khatam hai. Doosre sawal ke liye names.stream() phir call karo. List woh hai jo pipelines ke beech aap rakhte ho.
:::

:::qa
List ka size 3 kyun raha?
---
Stream padhti hai. Woh remove nahi karti. Ram filter pe fail hua, isliye uski length nahi judi, aur woh apne index pe hai. Lambi naam ka naya collection chahiye to collect banata hai. Asli roll agle sawal ke liye rehti hai. Yeh Iterator.remove ka ulta hai, jo list ko jaan boojh kar edit karta hai.
:::

:::qa
Yahan reduce kya karta hai?
---
reduce(0, Integer::sum) 0 se shuru karta hai aur har length jodta hai. Filter aur map ke baad lengths 5 aur 5 hain. Result 10 hai. Integer::sum do ints jodne ka method reference hai. Lambda (a, b) -> a + b wahi reducer hai. 0 maayne rakhta hai. Khali pipeline 0 deti, throw nahi karti.
:::

:::qa
Grouped list print se pehle sort kyun?
---
groupingBy map use karta hai. HashMap key order ka vaada nahi karta, aur group ki list ka order bhi test mein band nahi karna chahiye. Key 5 nikalo, ArrayList mein copy karo, aur Collections.sort. Print phir [Meera, Rahul] hai. Map khud print karna flaky test hota. Yahi rule HashSet aur HashMap pe pehle laga.
:::

:::qa
Arrays.stream kahan aata hai?
---
Yahan. Arrays chapter Arrays.sort aur fixed asList view pe ruka. Array pe pipeline stream hai, isliye yeh chapter hai. Arrays.stream(row) phir filter aur reduce wahi shape hai jo names.stream() ki hai. Source array hai. Pipeline array ko bhi mutate nahi karti.
:::
