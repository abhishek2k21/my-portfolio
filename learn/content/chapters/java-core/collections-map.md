---
title: Collections Map
slug: collections-map
section: java-core
description: HashMap keys and values, overwrite, aur a small word count.
tags: [hashmap, map, collections]
---

## Why it matters

Abhishek, socho aapke phone mein do naam hain. Riya ka number 80000 hai. Aapka number pehle 90000 tha, phir 91111 ho gaya. Aman ka number aapke paas hai hi nahi. Is problem ko list se bhi likh sakte ho, lekin har baar poori line gineni padegi. Map seedha naam se number nikalta hai. Naam key hai. Number value hai.

Is chapter mein teen sawal hain. Key aur value list se alag kyun hain? HashMap mein same key dobara daalne se purani value ka kya hota hai? Map ke andar chalte kaise hain jab print ka order pakka nahi hota?

Main examples chhote rakhunga. Phone book teen baar `put` karta hai aur do keys bachti hain. Word count ek chhoti list mein `java` ko do baar ginta hai. Dono program poori file hain, `main` ke saath. Output neeche likha hai. Pehle teen line khud likh kar dekho, phir chalao.

Backend job mein yahi table roz aata hai. User id se profile, item code se price, word se uska count. Database bhi aksar ek key se row dhoondhti hai. Yahan ki aadat seedhi hai. Pehle key socho, phir value socho. Same key pe naya `put` nayi value hai, naya dost nahi.

:::diagram
title: HashMap ka teaching bin
caption: Yeh chhota bin picture hai, kisi product ka data nahi. Key ka teaching hash bin choose karta hai. java aur jar ek hi bin mein chain hain. map alag bin mein hai.
lane: bin 0 empty
lane: bin 1 | map
lane: bin 2 | java | jar
lane: bin 3 empty
:::

## Definition

Map value ko key ke neeche rakhta hai. HashMap get aur containsKey ka jawab key ke hashCode aur equals se deta hai. Missing key pe get null lautaata hai, jo stored null value bhi ho sakta hai, isliye presence ka test containsKey hai. Keys unique hain. Same key ka doosra put value replace kar deta hai.

:::diagram
title: HashMap ka teaching bin
caption: Yeh chhota bin picture hai, kisi product ka data nahi. Key ka teaching hash bin choose karta hai. java aur jar ek hi bin mein chain hain. map alag bin mein hai.
lane: bin 0 empty
lane: bin 1 | map
lane: bin 2 | java | jar
lane: bin 3 empty
:::

## Example

Brute force key ke liye pairs ki list scan karta hai. Us lookup ke liye better aur optimal structure map hai: ek put, phir key se get. Map banana setup cost hai. Har baad ki lookup expected constant time hai. Poora map print karke uske order pe bharosa karna brute mistake hai. HashMap ka order jawab ka hissa nahi hai.

#### 1.1 Not a list

| | List | Map |
| --- | --- | --- |
| Dhoondhne ka naam | index, 0 se | key, jaise naam |
| Same cheez dobara | list mein ho sakti hai | same key ek value rakhti hai |
| Order | index ka order | HashMap mein pakka nahi |

String keys case maanti hain. `"Abhishek"` aur `"abhishek"` do keys hain. Java unhe ek nahi maanta. Jo spelling aap `put` mein likhte ho, wahi spelling `get` mein chahiye.

#### 1.2 put and get

`size()` keys ginta hai, `put` ki calls nahi. Teen baar `put` ho aur do keys hon, to size 2 hai. Yeh agle section ka phone book hai. Pehle methods ke naam haath mein hon: `put`, `get`, `size`.

#### 2.1 Same key overwrites

Neeche wali file poora phone book hai. Teen `put`, phir size, phir Abhishek ki value, phir ek naam jo book mein hai hi nahi.

```java PhoneBook.java run
import java.util.HashMap;
import java.util.Map;

public class PhoneBook {
    public static void main(String[] args) {
        Map<String, String> book = new HashMap<>();
        book.put("Abhishek", "90000");
        book.put("Riya", "80000");
        // Same key again: old number is replaced
        book.put("Abhishek", "91111");
        System.out.println(book.size());
        System.out.println(book.get("Abhishek"));
        System.out.println(book.getOrDefault("Aman", "missing"));
    }
}
```

**Expected output**

```output
2
91111
missing
```

```bash
javac PhoneBook.java
java PhoneBook
```

`book` ko seedha `println` mat dena. `HashMap` ka order har run pe wahi rahe, yeh wada nahi hai. Isliye yeh program size aur jaani hui keys print karta hai. Un teen lines ka order hamesha yahi rahega.

#### 2.2 getOrDefault and null

`containsKey` seedha sawal hai: kya yeh key map mein hai? Value kya hai, yeh alag sawal hai. Jab value null ho sakti ho, tab `get` akela kaafi nahi. `containsKey` bataata hai key hai. Phir value padho. Jab aap sure ho ki value kabhi null nahi rakhi, tab `getOrDefault` missing key ko saaf tarike se handle karta hai.

```java WordCount.java run
import java.util.HashMap;
import java.util.Map;

public class WordCount {
    public static void main(String[] args) {
        String[] words = {"java", "sql", "java"};
        Map<String, Integer> counts = new HashMap<>();
        for (String word : words) {
            // Absent word counts as 0, then we add one
            counts.put(word, counts.getOrDefault(word, 0) + 1);
        }
        System.out.println(counts.get("java"));
        System.out.println(counts.get("sql"));
    }
}
```

**Expected output**

```output
2
1
```

`HashMap` ek thread se padho aur likho, jitna yeh chapter hai. Do threads ek saath `put` karein to yeh class us shared map ki suraksha nahi karti. Threads wala chapter baad mein hai. Yahan ek `main` kaafi hai.

> Yaad rakho: same key pe naya put purani value hata deta hai, aur HashMap ko seedha print mat karna, uska order pakka nahi hota.

#### 3.1 entrySet

Loop ka shape yeh hai. Yeh poori file nahi hai. Yeh woh hissa hai jo aap `main` ke andar likhte ho jab pairs padhne hon. Is chapter ka koi run program is loop ko print nahi karta.

```text
for (Map.Entry<String, String> row : book.entrySet()) {
    String name = row.getKey();
    String phone = row.getValue();
}
```

`values()` sirf values deta hai, keys ke bina. Phone numbers ki list chahiye aur naam nahi, tab woh kaam aata hai. Count ya pair dekhna ho to `entrySet` zyada useful hai, kyunki key batati hai yeh number kis cheez ka hai.

#### 3.2 TreeMap is sorted keys

`TreeMap` har `put` pe keys ko jagah deta rehta hai, isliye plain lookup se thoda zyada kaam karta hai. Jab tak aapko sorted walk nahi chahiye, `HashMap` pe raho. Jab chahiye, tab `TreeMap` choose karo, `"kyunki map hai"` isliye nahi.

## Dry run

PhoneBook 2 print karta hai. Yeh entries ki count hai, ya ek naam ke neeche rakhi value. put calls aur woh get dhoondo jo print ko value deta hai. WordCount 2 print karta hai. Do words ne ek count share kiya, ya do alag words gine gaye, aur printed number woh value hai jo code ne chuni. Number samjhane ke liye map sort mat karo. Counter padho.

## Common mistakes

- get ka null, aur yeh na pata hona ki key gayab hai ya value null hai.
- Mutable object ko key banana, phir use badalna. Map use phir nahi dhoondh pata.
- Test mein HashMap ke iteration order pe bharosa.
- get ki value pe == jab value text ho. equals use karo.

## Summary

- **1. Key and value.** Jagah ka number hota hai: 0, phir 1, phir 2.
- **2. HashMap habits.** Same key pe doosri baar `put` karoge to purani value hatt jaati hai.
- **3. Walking the map.** Kabhi aapko har pair dekhna hota hai, ek jaani hui key nahi.
- same key pe naya put purani value hata deta hai, aur HashMap ko seedha print mat karna, uska order pakka nahi hota.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. Phone book mein `put` teen baar hota hai aur `size` 2 kyun hai?

:::answer
**Jawab:** Teen `put` ke baad size `2` hai kyunki map rows ko key se ginti hai, call se nahi. Pehla `put` nayi key `Abhishek` banata hai. Doosra nayi key `Riya` banata hai. Teesra `put` wahi `Abhishek` key pe value badal deta hai.

```java PhoneSizeAnswer.java run
import java.util.HashMap;
import java.util.Map;

public class PhoneSizeAnswer {
    public static void main(String[] args) {
        // the third put replaces a key, so size stays 2
        Map<String, String> book = new HashMap<>();
        book.put("Abhishek", "90000");
        book.put("Riya", "80000");
        book.put("Abhishek", "91111");
        System.out.println(book.size());
        System.out.println(book.containsKey("Abhishek"));
        System.out.println(book.containsKey("Riya"));
    }
}
```

**Expected output**

```output
2
true
true
```
:::

2. `get("Abhishek")` 90000 kyun nahi deta? Riya ki value map mein rehti hai ya hatt jaati hai?

:::answer
**Jawab:** `get("Abhishek")` `90000` nahi deta kyunki teesra `put` usi key pe `91111` likh chuka hai. Purana number kahin save nahi hota. Riya ki value map mein rehti hai. Uski key alag hai, isliye Abhishek wala replace use nahi chhedta. 1. Pehla `put` Abhishek ko `90000` deta hai.

```java KeyReplaceAnswer.java run
import java.util.HashMap;
import java.util.Map;

public class KeyReplaceAnswer {
    public static void main(String[] args) {
        // the later number on Abhishek wins; Riya stays
        Map<String, String> book = new HashMap<>();
        book.put("Abhishek", "90000");
        book.put("Riya", "80000");
        book.put("Abhishek", "91111");
        System.out.println(book.get("Abhishek"));
        System.out.println(book.get("Riya"));
        System.out.println(book.size());
    }
}
```

**Expected output**

```output
91111
80000
2
```
:::

3. Aman ke liye `getOrDefault` `missing` kyun likhta hai? Seedha `get("Aman")` kya lautata?

:::answer
**Jawab:** Aman ke liye `getOrDefault` `missing` likhta hai kyunki woh key kabhi `put` nahi hui. Method doosra argument tab deta hai jab key absent ho. Seedha `get("Aman")` `null` lautata hai. `println` us null ko word `null` bana kar dikha deta hai.

```java MissingKeyAnswer.java run
import java.util.HashMap;
import java.util.Map;

public class MissingKeyAnswer {
    public static void main(String[] args) {
        // Aman was never put, so the default stands in for null
        Map<String, String> book = new HashMap<>();
        book.put("Abhishek", "91111");
        book.put("Riya", "80000");
        System.out.println(book.getOrDefault("Aman", "missing"));
        System.out.println(String.valueOf(book.get("Aman")));
    }
}
```

**Expected output**

```output
missing
null
```
:::

## Interview Q&A

:::qa
HashMap aur ArrayList mein farak kya hai?
---
ArrayList index se chalti hai. Pehli jagah 0 hai, uske baad 1. Same value do jagah ho sakti hai, aur `add` hamesha ek naya item lagata hai. HashMap key se chalti hai. Key naam hai, value uske saath ka data. Same key do baar nahi rehti.
:::

:::qa
Same key pe put dobara karne se kya hota hai?
---
Purani value hatt jaati hai aur nayi value usi key pe baith jaati hai. Size nahi badhta. Phone book mein Abhishek pehle 90000 hai, phir 91111. `size` 2 rehta hai kyunki Riya alag key hai aur Abhishek ek hi key hai. Agar aapko purana number bhi chahiye, to value ko ek `String` mat rakho.
:::

:::qa
get aur getOrDefault mein farak kya hai?
---
`get` missing key pe `null` deta hai. `getOrDefault` missing key pe woh value deta hai jo aap default kehte ho. Phone book mein Aman ke liye default `missing` hai, isliye teesri line wahi hai. Agar key maujood hai, to dono methods wahi stored value dete hain. Dhyaan yeh hai ki stored value khud `null` ho sakti hai.
:::

:::qa
HashMap ko seedha print karna theek kyun nahi maana jaata?
---
`HashMap` keys ko ek andar ke structure mein rakhta hai jiska walk order A se Z nahi hota aur insertion order bhi nahi hota. Aaj `println(book)` ek order dikha sakta hai. Doosri machine ya doosra run doosra order dikha sakta hai. Lesson ka expected output tab pakka nahi rehta. Jo value chahiye use `get` se lo.
:::

:::qa
entrySet se map kaise walk karte hain?
---
`entrySet` har pair ko ek entry banata hai. Loop mein `getKey` key deta hai aur `getValue` value. Phone book ho to naam aur number ek saath milte hain. `keySet` sirf keys deta hai, phir alag se `get` karna padta hai. Jab key aur value dono chahiye, `entrySet` seedha hai.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [The Map interface](https://docs.oracle.com/javase/tutorial/collections/interfaces/map.html)
2. [HashMap](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html)
3. [Collections](https://docs.oracle.com/javase/tutorial/collections/index.html)
4. [Object as a key](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)
5. [Map implementations](https://docs.oracle.com/javase/tutorial/collections/implementations/map.html)
6. [The Set interface](https://docs.oracle.com/javase/tutorial/collections/interfaces/set.html)
