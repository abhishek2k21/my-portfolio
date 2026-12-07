---
title: Collections List & Set
slug: collections-list-set
section: java-core
description: ArrayList, a little LinkedList, HashSet, aur why duplicates disappear.
tags: [arraylist, hashset, collections]
---

## Why it matters

Collection ek object hai jo kai values ek saath rakhta hai. Array ki length fixed hoti hai. Collection badh sakti hai. `List` order rakhti hai aur duplicate allow karti hai. `Set` duplicate hata deti hai. Abhishek, gaane ki playlist mein wahi gaana do baar aa sakta hai, isliye woh `List` hai. Tags mein `java` do baar likhne ka koi matlab nahi, isliye woh `Set` hai.

Is chapter mein teen hisse hain. Pehle `List` aur `Set` ka idea, bina kisi lambi class ke. Phir `ArrayList`: `add`, `get`, `remove`, aur yeh baat ki `LinkedList` roz ki list ka default kyun nahi hai. Ant mein `HashSet` aur `LinkedHashSet`. Order wahan matter karta hai jahan user tags usi silsile mein dekhega jis silsile mein unhe pehli baar add kiya gaya.

`equals` aur `hashCode` set ke faisle ka asal rule hain. `String` yeh methods pehle se sahi rakhta hai, isliye doosri `"java"` gayab ho jaati hai. Aapka khud ka class, jaise UPI handle, tab tak set mein ek nahi banta jab tak aap yeh do methods usi field se na likho. Woh example prose mein hai. Alag Java file nahi.

## Definition

List order rakhti hai aur duplicates allow karti hai. ArrayList growable array hai. LinkedList chain hai. Set duplicates ko equals aur hashCode se reject karta hai. HashSet order promise nahi karta. Aap variable mein interface chunte ho, List ya Set, aur new pe class, ArrayList ya HashSet.

## Example

Brute force array use karta hai aur 'kya yeh pehle se hai' ke liye haath se search. Better step List hai jab order matter kare aur duplicates allowed hon. Optimal 'pehle se hai' test, jab order matter na kare, Set hai: duplicate pe add false lautaata hai. Har membership test ke liye list scan karna brute cost hai, har baar list ki length jitna.

#### 1.1 List keeps order and duplicates

`get` galat index pe `IndexOutOfBoundsException` deta hai. Khali list pe `get(0)` yahi karega. Size se pehle check karo, ya exception chapter wala catch tabhi likho jab aap us case ka message jaante ho. Khaali catch se is exception ko mat nigalna. Index ki galti chhup jaayegi aur agli line galat item padhegi.

#### 1.2 Set keeps unique items

`Set` duplicate nahi rakhti. Doosri baar wahi value `add` karo to set waise ka waisa rehta hai, aur `add` false return karta hai. Size nahi badhta. `Tags` mein `"java"` do baar aata hai aur size 2 hai, kyunki doosri `"java"` new item nahi bani. `"sql"` alag hai, isliye rehti hai.

Set tab chuno jab doosri copy ka koi matlab na ho. Tags, unique user ids, ek baar process ho chuke payment ids. Playlist ke liye set galat hai. Tag ke liye list tab galat hai jab doosri `"java"` screen pe do chip na ban jaye. Tool sawal se chuno, naam ki awaaz se nahi.

#### 2.1 ArrayList add get remove

```java Playlist.java run
import java.util.ArrayList;
import java.util.List;

public class Playlist {
    public static void main(String[] args) {
        // remove(0) shifts the later items left
        List<String> songs = new ArrayList<>();
        songs.add("Asha");
        songs.add("Raga");
        songs.add("Asha");
        System.out.println(songs.size());
        System.out.println(songs.get(1));
        songs.remove(0);
        System.out.println(songs.get(0));
    }
}
```

**Expected output**

```output
3
Raga
Raga
```

`ArrayList<>` diamond hai, generics wale chapter jaisa. Baayi side `List<String>` type batati hai. `String` duplicate allowed hai kyunki list hai, `equals` duplicate ko nahi hataata. Do `"Asha"` alag slots hain. `contains("Asha")` true hota, size phir bhi 3 rehti jab tak remove na ho.

Import `java.util.List` aur `java.util.ArrayList` dono hain. `List` interface hai, `ArrayList` class. Ek ko import kiya aur doosre ko bhool gaye to compiler usi bhool ko bolega. Star import `java.util.*` yahan zaroori nahi. Do lines saaf dikhti hain.

#### 2.2 When LinkedList is the wrong default

`LinkedList` nodes ki chain hai. Har node value rakhti hai aur agle peechhe ka link. Beech mein lagana tab sasta padta hai jab aapke paas woh node pehle se ho. `List` ke `get(i)` mein `LinkedList` shuru se i kadam chalti hai. Index 500 padhna 500 kadam hai. `ArrayList` ka `get(500)` ek seedha index hai.

#### 3.1 HashSet

`HashSet` ek `null` allow karti hai. Doosra `null` naya item nahi banta. `List` kai `null` rakh sakti hai. `Tags` ke program mein null nahi hai. Payment id ko null set mein daalna aksar bug hota hai. Add se pehle check karo.

#### 3.2 LinkedHashSet order

`LinkedHashSet` hash table ke saath ek chain rakhti hai jo insertion order yaad rakhti hai. Pehli `"java"`, phir `"sql"`. Doosri `"java"` chain mein nahi judti, kyunki woh duplicate hai. `String.join` us chain ko chalta hai, isliye print `java,sql` hai. Comma ke aage space nahi hai, kyunki join ka separator `","` hai.

```java Tags.java run
import java.util.LinkedHashSet;
import java.util.Set;

public class Tags {
    public static void main(String[] args) {
        // a repeated java tag does not grow the set
        Set<String> tags = new LinkedHashSet<>();
        tags.add("java");
        tags.add("sql");
        tags.add("java");
        System.out.println(tags.size());
        System.out.println(tags.contains("sql"));
        System.out.println(String.join(",", tags));
    }
}
```

**Expected output**

```output
2
true
java,sql
```

Variable `Set<String>` hai. `main` `LinkedHashSet` ke khaas methods pe depend nahi karta. Woh `add`, `size`, `contains`, aur ek walk karta hai. Walk ka order implementation ka wada hai. Type ko `Set` rakhne se aap galat method, jaise index wala `get`, likh hi nahi sakte. Compiler rok dega. Woh rok set ke idea ko code mein rakhti hai.

> Yaad rakho: List order aur duplicate rakhti hai. Set duplicate hata deti hai. HashSet ka order wada nahi hai. LinkedHashSet pehli add ka order rakhti hai. Apne object ka set equals aur hashCode ke bina identity se chalta hai.

## Dry run

Playlist 3 print karta hai. Yeh adds ke baad ka size hai, ya ek index ki value. File ke adds gino, list ne jo duplicate rakha use samet, aur 3 se milao. Tags 2 print karta hai. Set repeated tag gira deta, isliye 2 ka matlab do unique tags bache. Agar aapne wahi word do baar add kiya, doosra add set nahi badhaya.

## Common mistakes

- Yeh expect karna ki HashSet insertion order mein print kare. Woh yeh promise nahi karta.
- List tab jab agla sawal sirf 'kya maine yeh dekha hai'. Woh sawal Set maangta hai.
- Apne type pe equals aur hashCode bhoolna, jis se Set do equal values ko alag maane.
- for-each chalte hue list se remove karna. Yeh ConcurrentModificationException deta hai.

## Summary

- **1. The collection idea.** Jo pehle `add` hua, woh chhote index pe rehta hai, jab tak aap beech mein hataao ya daalo nahi.
- **2. List.** `ArrayList` andar ek array rakhti hai jo bharne pe badi array mein copy ho jaata hai.
- **3. Set.** `add` value ka `hashCode` se bucket chunta hai, phir us bucket mein `equals` se dekhta hai ki wahi value pehle se hai ya nahi.
- List order aur duplicate rakhti hai. Set duplicate hata deti hai. HashSet ka order wada nahi hai. LinkedHashSet pehli add ka order rakhti hai. Apne object ka set equals aur hashCode ke bina identity se chalta hai.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `Playlist` size 3 kyun hai jab `"Asha"` do baar hai? `List` duplicate ko kyun nahi hatati?

:::answer
**Jawab:** `Playlist` ka size `3` hai chahe `"Asha"` do baar hai, kyunki `List` duplicate nahi hatati. List order aur har add ko alag slot mein rakhti hai. `equals` yahan size nahi ghatata. Do `"Asha"` do jagah hain. 1. Pehla `add("Asha")` index `0` bharta hai. 2.

```java PlaylistSizeAnswer.java run
import java.util.ArrayList;
import java.util.List;

public class PlaylistSizeAnswer {
    public static void main(String[] args) {
        // a list keeps both Asha entries
        List<String> songs = new ArrayList<>();
        songs.add("Asha");
        songs.add("Raga");
        songs.add("Asha");
        System.out.println(songs.size());
        System.out.println(songs.get(0));
        System.out.println(songs.get(2));
    }
}
```

**Expected output**

```output
3
Asha
Asha
```
:::

2. `get(1)` `Raga` kyun hai? `remove(0)` ke baad `get(0)` phir `Raga` kyun hai, doosri `Asha` kyun nahi?

:::answer
**Jawab:** `get(1)` `Raga` hai kyunki add ka order `0` pe `Asha`, `1` pe `Raga`, `2` pe doosri `Asha` hai. `remove(0)` ke baad `get(0)` phir `Raga` hai kyunki pehli `Asha` hat-ti hai aur baaki items ek index left khisak jaate hain. Doosri `Asha` gayab nahi hoti.

```java RemoveShiftAnswer.java run
import java.util.ArrayList;
import java.util.List;

public class RemoveShiftAnswer {
    public static void main(String[] args) {
        // remove(0) shifts Raga into index 0 and the second Asha into index 1
        List<String> songs = new ArrayList<>();
        songs.add("Asha");
        songs.add("Raga");
        songs.add("Asha");
        System.out.println(songs.size());
        System.out.println(songs.get(1));
        songs.remove(0);
        System.out.println(songs.get(0));
        System.out.println(songs.get(1));
    }
}
```

**Expected output**

```output
3
Raga
Raga
Asha
```
:::

3. `remove(0)` index hataata hai ya value `"0"`? `List<Integer>` pe yeh farak kyun aur bada hai?

:::answer
**Jawab:** `remove(0)` index hatata hai, value `"0"` nahi. Argument `int` hai, isliye overload index wala hai. `List<Integer>` pe yeh farak aur bada hai kyunki `0` number bhi ho sakta hai aur index bhi. `remove(0)` value `0` ko nahi dhoondhta. Woh slot `0` hataata hai. 1.

```java RemoveIndexAnswer.java run
import java.util.ArrayList;
import java.util.List;

public class RemoveIndexAnswer {
    public static void main(String[] args) {
        // remove(0) deletes index 0; valueOf(0) deletes the number 0
        List<Integer> nums = new ArrayList<>();
        nums.add(10);
        nums.add(0);
        nums.add(30);
        nums.remove(0);
        System.out.println(nums.get(0));
        nums.remove(Integer.valueOf(0));
        System.out.println(nums.get(0));
    }
}
```

**Expected output**

```output
0
30
```
:::

## Interview Q&A

:::qa
List aur Set mein farak kya hai?
---
`List` order rakhti hai aur duplicate allow karti hai. `Playlist` mein `Asha` do baar hai, size 3 hai, aur `get(1)` `Raga` hai. Index 0 se shuru hota hai. `remove(0)` pehli jagah hatata hai, naam `"0"` nahi. `Set` duplicate hata deti hai. `Tags` mein doosri `java` size nahi badhati, size 2 rehta hai, aur `contains("sql")` true hota hai.
:::

:::qa
ArrayList roz ki list kyun hai, aur LinkedList default kyun nahi?
---
`ArrayList` andar array rakhti hai. Ant mein `add` aam taur pe sasta hai aur `get` index se seedha hai. Playlist `get` karti hai aur ant mein gaana jodti hai, isliye `ArrayList` theek hai. `remove(0)` baaki items ko khiskata hai. Chhoti list pe yeh theek hai. Badi list pe shuru se baar baar hatana mehnga hai.
:::

:::qa
Playlist ki teesri line Raga kyun hai?
---
Add ke baad list `Asha`, `Raga`, `Asha` hai. Size 3 print hota hai. `get(1)` beech wala `Raga` print karta hai. `remove(0)` index 0 ki `Asha` hataata hai. Bachi hui list `Raga`, `Asha` hai. Naya index 0 `Raga` hai, isliye teesri line phir `Raga` hai. Yeh doosri `Asha` ka print nahi hai.
:::

:::qa
HashSet aur LinkedHashSet mein kya farak hai?
---
Dono duplicate hataate hain, `equals` aur `hashCode` se. `Tags` ka size 2 aur `contains("sql")` true `HashSet` pe bhi rehta. `HashSet` walk ka order nahi batati. Join `sql,java` bhi ho sakta hai. `LinkedHashSet` pehli add ka order chain mein rakhti hai. Doosri `java` chain mein nahi aati.
:::

:::qa
equals aur hashCode set mein kyun zaroori hain?
---
`HashSet` bucket `hashCode` se chunti hai aur pakki pehchaan `equals` se karti hai. `equals` true ho to `hashCode` same hona chahiye. `String` yeh contract poora karta hai, isliye do `"java"` ek item hain. Aap sirf `equals` likho aur `hashCode` chhod do, to same text do buckets mein reh sakta hai aur duplicate set mein bach jaata hai.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Collections](https://docs.oracle.com/javase/tutorial/collections/index.html)
2. [The List interface](https://docs.oracle.com/javase/tutorial/collections/interfaces/list.html)
3. [The Set interface](https://docs.oracle.com/javase/tutorial/collections/interfaces/set.html)
4. [ArrayList](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayList.html)
5. [HashSet](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashSet.html)
6. [The Collection interface](https://docs.oracle.com/javase/tutorial/collections/interfaces/collection.html)
