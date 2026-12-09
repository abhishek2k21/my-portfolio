---
title: Streams
slug: streams
section: java-core
description: Stream filter, map, aur reduce karta hai bina source list ko badle. Terminal operation tak kuch nahi chalta. groupingBy lists ka map banata hai.
tags: [stream, filter, map, reduce]
template: concept
---

## Why it matters

Loop jo filter bhi kare aur total bhi, chhupa deta hai kaun si line naam rakhti hai aur kaun si jodti hai. Stream steps ka naam leti hai: lambi naam filter karo, har ek ko length pe map karo, lengths ko sum pe reduce karo. Source list ka size wahi rehta hai. Interviewer lazy versus terminal chahta hai, aur `groupingBy`. Asli job mein pass marks ka jod bina haath se likhe index ke, aur roll uske baad bhi saabit.

## Definition

Stream source pe pipeline hai. Intermediate operations, jaise `filter` aur `map`, kaam bayaan karti hain. Terminal operation, jaise `reduce` ya `collect`, pipeline chalati hai. Source mutate nahi hota.

Chai ki chhanni aur counter socho, chai ka naya jar nahi. Pattiyan bartan mein rehti hain. Aap ginte ho jo chhanni se guzra. Bartan nahi phenkte.

Chhota example: Meera, Ram, aur Rahul, length 3 se badi rakho, lengths jodo. Sum 10 hai. List ka size 3 rehta hai.

## How it works

### Aakhir tak lazy

`names.stream()` list nahi chalta. `filter` nahi chalta. `map` nahi chalta. `reduce` terminal hai, isliye walk wahan hoti hai, ek baar. Terminal operation na call karo to kuch nahi chalta. Isliye stream variable jise aap khatam karna bhool jao, na kaam karta hai na error deta hai. Hamesha `reduce`, `collect`, `count`, `forEach`, ya `sum` pe khatam karo.

`filter(name -> name.length() > 3)` Ram ko gira deta hai, length 3. Meera aur Rahul rehte hain. `map(String::length)` har bache ko int banata hai. `reduce(0, Integer::sum)` 0 se shuru karke jodta hai. 5 + 5 = 10. `Integer::sum` pichhle chapter ka method reference hai. Lambda `(a, b) -> a + b` wahi reduce hai.

Source woh copy nahi jise aap edit karo. Pipeline ke baad `names.size()` ab bhi 3 hai. Ram list mein hai. Lambi naam ki nayi list chahiye to `collect` banata hai. Original rehta hai.

### groupingBy

`Collectors.groupingBy(String::length)` length se un naam ki `Map` banata hai. Map `HashMap` hai jab tak aap doosra na maango. Map print karke key order ki ummeed mat rakho. Ek key nikalo aur us list ko sort karo. Length 5 Meera aur Rahul hai. Sort ke baad `[Meera, Rahul]`. Ram 3 ke neeche hai aur print nahi hota.

Stream ka `map` collection wala map nahi hai. Stream pe `map` elements badalta hai. `groupingBy` `Map` mein collect karta hai. Dono shabd takraate hain. Zor se "transform" kaho `map` ke liye aur "group" `groupingBy` ke liye.

Stream ek baar hai. Terminal operation ke baad use dubara use nahi karte. Doosri pipeline ke liye `names.stream()` phir call karo. List woh hai jo aap rakhte ho.

| | filter | map | reduce | groupingBy |
| --- | --- | --- | --- | --- |
| Kya hai | Kuch elements rakhna | Har element ko doosra banana | Elements ko ek value mein modna | Lists ka map banana |
| Syntax | `filter(name -> name.length() > 3)` | `map(String::length)` | `reduce(0, Integer::sum)` | `collect(Collectors.groupingBy(String::length))` |
| Kab use karo | Pass marks, lambi naam | Length, fee | Sum, count | Length se naam, city se orders |
| Speed ya memory | Intermediate, lazy | Intermediate, lazy | Terminal, pipeline chalati hai | Terminal, map banata hai |
| Common pitfall | Bhoolna ki yeh aakhir nahi | Sochna ki source edit hota hai | Terminal nahi, isliye kuch nahi chalta | Map print karke key order ki ummeed |

Kaun sa chunoon? Steps ko intermediate calls se bayaan karo. Ek terminal pe khatam karo. Haath ka loop mat milao jo list se remove bhi kare. Stream padhti hai. Woh `remove` nahi karti.

`Arrays.stream` array pe yahan aata hai, arrays wale chapter mein nahi. `Arrays.stream(row)` wahi pipeline hai, source array. Sample list use karta hai.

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

Meera 5 hai aur Rahul 5. Ram 3 hai aur filter use gira deta hai. 5 + 5 = 10. `size` ab bhi 3 hai, isliye source ne Ram nahi khoya. Doosri pipeline length se group karti hai. Key 5 Meera aur Rahul rakhta hai. Sort print ko stable banata hai, kyunki group ki list ka order hash map pe test nahi banana chahiye. Source order Meera, Ram, Rahul tha. Grouped line alphabetical hai.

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

Meera aur Rahul filter se guzarte hain. Ram nahi. `count` 2 hai. List ka size 3 rehta hai, kyunki stream ne `remove` nahi kiya.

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

Aage gayab naam `Optional` hai, null nahi jise aap test karna bhool jao.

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
