---
title: Collections List & Set
slug: collections-list-set
section: java-core
description: ArrayList, a little LinkedList, HashSet, aur why duplicates disappear.
tags: [arraylist, hashset, collections]
---

## Introduction

Collection ek object hai jo kai values ek saath rakhta hai. Array ki length fixed hoti hai. Collection badh sakti hai. `List` order rakhti hai aur duplicate allow karti hai. `Set` duplicate hata deti hai. Abhishek, gaane ki playlist mein wahi gaana do baar aa sakta hai, isliye woh `List` hai. Tags mein `java` do baar likhne ka koi matlab nahi, isliye woh `Set` hai.

Is chapter mein teen hisse hain. Pehle `List` aur `Set` ka idea, bina kisi lambi class ke. Phir `ArrayList`: `add`, `get`, `remove`, aur yeh baat ki `LinkedList` roz ki list ka default kyun nahi hai. Ant mein `HashSet` aur `LinkedHashSet`. Order wahan matter karta hai jahan user tags usi silsile mein dekhega jis silsile mein unhe pehli baar add kiya gaya.

`equals` aur `hashCode` set ke faisle ka asal rule hain. `String` yeh methods pehle se sahi rakhta hai, isliye doosri `"java"` gayab ho jaati hai. Aapka khud ka class, jaise UPI handle, tab tak set mein ek nahi banta jab tak aap yeh do methods usi field se na likho. Woh example prose mein hai. Alag Java file nahi.

Programs `java.util` se aate hain, isliye import likha hai. `java.lang` ki tarah yeh package automatic nahi hai. Variable ka type interface rakho, `List` ya `Set`. Object `ArrayList` ya `LinkedHashSet` rakho. Kal ko implementation badle, to caller ka type na badle. Yeh wahi idea hai jo `Payment` variable pe UPI aur Card ke saath tha.

## 1. The collection idea

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: cart ek list ho jisme wahi shirt do baar reh sake, aur tags ki set duplicate hata de.
en: Google Maps keeps a cart as a list and unique style tags as a set. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Cart list, tag set
subtitle: Jaise Google Maps cart mein do shirts rakhe aur tag ek baar
nodes: Cart | Shirt | Tag
captions: List | order | Set
pill: ok | choose
step: 1. Cart list hai | Wahi shirt do baar reh sakti hai | focus: 0
step: 3. Tag set hai | Doosri copy chip nahi banti | focus: 2
step: 2. Shirt | "Cart list, tag set" mein Shirt Cart aur Tag ke beech hai. Neeche likha "order" batata hai ki is stop pe kya dekhna hai: Shirt ka matlab yahan order hai. | focus: 1
:::

### 1.1 List keeps order and duplicates

:::steps
title: List keeps order and duplicates
subtitle: Jaise List keeps order and duplicates ko chhote example se trace karo
nodes: List | add | "Asha" | new List
captions: shuru | check | result | edge
pill: ok | trace
step: 1. List | ek ordered collection hai. | focus: 0
step: 2. add | Jo pehle hua, woh chhote index pe rehta hai, jab tak aap beech mein hataao ya daalo nahi. | focus: 1
step: 3. "Asha" | Index 0 se shuru hota hai. | focus: 2
step: 4. new List | Doosri jagah index 1 hai. | focus: 3
:::

`List` ek ordered collection hai. Jo pehle `add` hua, woh chhote index pe rehta hai, jab tak aap beech mein hataao ya daalo nahi. Index 0 se shuru hota hai. Doosri jagah index 1 hai. Wahi value do baar add ho to list do baar rakhti hai. Playlist mein `"Asha"` do baar isliye size 3 hai, 2 nahi.

`List` ek interface hai. Aap `new List` nahi kar sakte. `ArrayList` us interface ki aam class hai. `LinkedList` doosri class hai. Dono `List` ke methods dete hain: `add`, `get`, `remove`, `size`, `contains`. Program variable ko `List<String>` rakhta hai aur object `ArrayList` banata hai. `get` index se value deta hai. `remove(0)` index 0 hataata hai, value `"0"` nahi.

List tab chuno jab order kaam ka ho ya duplicate sach ho. Order ki items, gaane ki line, ek response ki rows. UPI aur Card dono ek hi user ke saved methods ho sakte hain, aur order wohi ho jo user ne unhe joda. Duplicate tab bhi list mein reh sakta hai jab business use allow kare, jaise wahi gaana do baar. Set us doosri Asha ko hata deta. Playlist ke liye yeh galat hota.

`get` galat index pe `IndexOutOfBoundsException` deta hai. Khali list pe `get(0)` yahi karega. Size se pehle check karo, ya exception chapter wala catch tabhi likho jab aap us case ka message jaante ho. Khaali catch se is exception ko mat nigalna. Index ki galti chhup jaayegi aur agli line galat item padhegi.

### 1.2 Set keeps unique items

`Set` duplicate nahi rakhti. Doosri baar wahi value `add` karo to set waise ka waisa rehta hai, aur `add` false return karta hai. Size nahi badhta. `Tags` mein `"java"` do baar aata hai aur size 2 hai, kyunki doosri `"java"` new item nahi bani. `"sql"` alag hai, isliye rehti hai.

Set ke paas index wala `get` nahi hota. "Teesra tag" koi sawal nahi, jab tak aapne koi aisi set na chuni ho jo order rakhti hai aur aap use list mein na badlo. `contains` poochhta hai ki value andar hai ya nahi. `Tags` mein `contains("sql")` true hai. Yeh list ke `get` se alag sawal hai. List position poochhti hai. Set membership poochhti hai.

`HashSet` uniqueness rakhti hai, order ka wada nahi karti. `LinkedHashSet` uniqueness rakhti hai aur jis order mein pehli baar add hua, woh order walk karte waqt deti hai. `TreeSet` sorted order rakhti hai. Is chapter ke program ko stable print chahiye, isliye `LinkedHashSet` hai. `HashSet` ko prose mein samjho, taaki join ki line `java,sql` ko bharosa mil sake.

Set tab chuno jab doosri copy ka koi matlab na ho. Tags, unique user ids, ek baar process ho chuke payment ids. Playlist ke liye set galat hai. Tag ke liye list tab galat hai jab doosri `"java"` screen pe do chip na ban jaye. Tool sawal se chuno, naam ki awaaz se nahi.

## 2. List

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: cart ek list ho jisme wahi shirt do baar reh sake, aur tags ki set duplicate hata de.
en: Zomato keeps a cart as a list and unique style tags as a set. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Cart index
subtitle: Jaise Zomato cart ka pehla item hataye aur baaki khisak jaayein
nodes: First | Middle | Shift
captions: remove 0 | get | left
pill: ok | ArrayList
step: 1. Teen items add | Order aur duplicate dono rehte hain | focus: 0
step: 2. Index 0 hatao | Baaki items ek jagah aage aa jaate hain | focus: 1
step: 3. Shift | "Cart index" mein Shift aakhri stop hai, Middle ke baad. Neeche likha "left" batata hai ki is stop pe kya dekhna hai: Shift ka matlab yahan left hai. | focus: 2
:::

### 2.1 ArrayList add get remove

:::steps
title: ArrayList add get remove
subtitle: Jaise ArrayList add get remove ko chhote example se trace karo
nodes: ArrayList | add | get | remove(0)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. ArrayList | andar ek array rakhti hai jo bharne pe badi array mein copy ho jaata hai. | focus: 0
step: 2. add | Aapko length pehle se nahi batani. | focus: 1
step: 3. get | ant mein lagana aam taur pe sasta hai. | focus: 2
step: 4. remove(0) | index se seedha hai, isliye beech ki value padhna tez hai. | focus: 3
:::

`ArrayList` andar ek array rakhti hai jo bharne pe badi array mein copy ho jaata hai. Aapko length pehle se nahi batani. `add` ant mein lagana aam taur pe sasta hai. `get` index se seedha hai, isliye beech ki value padhna tez hai. `remove(0)` shuru ki value hataata hai aur baaki sab ko ek index aage khiskata hai. Lambi list pe shuru se hataana mehnga hai. Ant se hataana sasta hai.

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

Pehle list khali hai. Teen `add` ke baad andar `Asha`, `Raga`, `Asha` hai. `size` 3 hai. `get(1)` beech ki value hai, `Raga`. `remove(0)` pehli `Asha` hataata hai. Ab list `Raga`, `Asha` hai. `get(0)` ab `Raga` hai. Teesri line bhi `Raga` hai. Yeh doosri `Asha` nahi hai. Log yeh soch ke atak jaate hain ki remove kaam nahi kara, kyunki `Raga` phir se dikha. Index 0 pe naya malik aa gaya.

`remove` ke do roop hain. `remove(0)` int hai, isliye index hai. `remove("Asha")` object hai, isliye pehli matching value hatt jaati hai. `songs.remove(0)` gaane ka naam `"0"` nahi dhoondhta. Integer aur index ki yeh takraar tab aur chubhti hai jab list `List<Integer>` ho. `remove(0)` index 0 hataata hai. Value 0 hatani ho to `remove(Integer.valueOf(0))` likho. Is program ki list `String` ki hai, isliye `remove(0)` saaf index hai.

`ArrayList<>` diamond hai, generics wale chapter jaisa. Baayi side `List<String>` type batati hai. `String` duplicate allowed hai kyunki list hai, `equals` duplicate ko nahi hataata. Do `"Asha"` alag slots hain. `contains("Asha")` true hota, size phir bhi 3 rehti jab tak remove na ho.

Import `java.util.List` aur `java.util.ArrayList` dono hain. `List` interface hai, `ArrayList` class. Ek ko import kiya aur doosre ko bhool gaye to compiler usi bhool ko bolega. Star import `java.util.*` yahan zaroori nahi. Do lines saaf dikhti hain.

### 2.2 When LinkedList is the wrong default

`LinkedList` nodes ki chain hai. Har node value rakhti hai aur agle peechhe ka link. Beech mein lagana tab sasta padta hai jab aapke paas woh node pehle se ho. `List` ke `get(i)` mein `LinkedList` shuru se i kadam chalti hai. Index 500 padhna 500 kadam hai. `ArrayList` ka `get(500)` ek seedha index hai.

Playlist, API ki rows, order ki items, saved UPI aur Card methods: in sab mein aap index padhte ho aur ant mein add karte ho. `ArrayList` yahi kaam achha karti hai. `LinkedList` yahan default isliye galat hai kyunki naam "link" modern lagta hai, par index wala kaam slow hai aur har node extra memory khati hai. Do links har item pe. Chhoti list pe farak nahi dikhta. Badi list pe `get` ka loop dikhta hai.

`ArrayDeque` dono kinaron pe add aur remove ke liye aksar `LinkedList` se seedha hota hai. Use is chapter mein program nahi banana. Naam itna hai ki jab koi "queue chahiye" bole to pehla jawab `LinkedList` na ho. Roz ki list `ArrayList` hai. Nap lo, phir badlo. Bina nap ke `LinkedList` chunna ek aadat hai jo code review mein sawal ban jaati hai.

`LinkedList` `List` bhi hai aur deque bhi. Aap use `List` variable mein rakh sakte ho, jaise `ArrayList` ko rakha. Methods same dikhenge. Time same nahi hoga. Interface same hone ka matlab cost same hona nahi hai. `Playlist` ne `ArrayList` isliye chuna kyunki `get` aur ant mein `add` uska kaam hai. `remove(0)` us chhoti list pe theek hai. Hazaar gaano pe shuru se baar baar remove karna ho to design alag sochna, `LinkedList` ko andhe banakar nahi.

## 3. Set

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: cart ek list ho jisme wahi shirt do baar reh sake, aur tags ki set duplicate hata de.
en: Swiggy keeps a cart as a list and unique style tags as a set. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Unique style tags
subtitle: Jaise Swiggy ek style tag ko do baar na dikhaye
nodes: Tag | Equals | Chip
captions: java | hashCode | once
pill: ok | unique
step: 1. java do baar aata hai | Set size nahi badhti | focus: 0
step: 2. Pehli add ka order | LinkedHashSet chip ka silsila rakhti hai | focus: 1
step: 3. Chip | "Unique style tags" mein Chip aakhri stop hai, Equals ke baad. Neeche likha "once" batata hai ki is stop pe kya dekhna hai: Chip ka matlab yahan once hai. | focus: 2
:::

### 3.1 HashSet

:::steps
title: HashSet
subtitle: Jaise HashSet ko chhote example se trace karo
nodes: HashSet | add | hashCode | equals
captions: shuru | check | result | edge
pill: ok | trace
step: 1. HashSet | andar hash table rakhti hai. | focus: 0
step: 2. add | value ka se bucket chunta hai, phir us bucket mein se dekhta hai ki wahi value pehle se hai ya nahi. | focus: 1
step: 3. hashCode | Dono methods ek dusre se jude hue hone chahiye. | focus: 2
step: 4. equals | true ho to same hona chahiye. | focus: 3
:::

`HashSet` andar hash table rakhti hai. `add` value ka `hashCode` se bucket chunta hai, phir us bucket mein `equals` se dekhta hai ki wahi value pehle se hai ya nahi. Dono methods ek dusre se jude hue hone chahiye. `equals` true ho to `hashCode` same hona chahiye. `hashCode` same ho aur `equals` false ho, to woh do alag values ek bucket mein reh sakti hain. `equals` true ho aur `hashCode` alag ho, to set doosri copy ko dhoond hi nahi payegi aur duplicate reh jayega.

`String` yeh contract pehle se poora karta hai. Do `"java"` literals same text hain, `equals` true hai, `hashCode` same hai, isliye set ek hi rakhti hai. `Tags` isi wajah se size 2 karti, chahe usne `LinkedHashSet` chuna ho. `HashSet` bhi size 2 hi karti. Farak order ka hai. `HashSet` walk ka order nahi batati. Print `sql,java` bhi ho sakta hai aur `java,sql` bhi. Jo line stable honi ho, uspe `HashSet` ka order mat likho.

Khud ka class is contract ke bina identity se chalta hai. Socho ek `UpiHandle` jisme sirf `String value` hai, aur aap `equals` aur `hashCode` nahi likhte. `new UpiHandle("abhi@upi")` do baar set mein daalo. Dono objects alag hain, chahe text same ho. Set size 2 rakhegi. Aap sochte ho ek user ek baar hai. Set do users dekhti hai. `equals` ko text se likho, aur `hashCode` ko usi text se. Phir doosra `add` size nahi badalta. `String` tags pe yeh kaam pehle se hota hai, isliye `Tags` ko extra methods nahi likhne pade.

`hashCode` ko `equals` ke bina, ya ulta, mat chhodna. Ek ko badla to doosre ko usi fields se badlo. Mutable field pe `hashCode` banaoge aur set mein daalne ke baad field badloge, to object galat bucket mein atak jayega. `contains` use nahi dhoondega. Set mein woh value rakho jo add ke baad badalti nahi, jaise `String`, ya `final` fields wala handle.

`HashSet` ek `null` allow karti hai. Doosra `null` naya item nahi banta. `List` kai `null` rakh sakti hai. `Tags` ke program mein null nahi hai. Payment id ko null set mein daalna aksar bug hota hai. Add se pehle check karo.

### 3.2 LinkedHashSet order

:::steps
title: LinkedHashSet order
subtitle: Jaise LinkedHashSet order ko chhote example se trace karo
nodes: LinkedHashSet | "java" | "sql" | String.join
captions: shuru | check | result | edge
pill: ok | trace
step: 1. LinkedHashSet | hash table ke saath ek chain rakhti hai jo insertion order yaad rakhti hai. | focus: 0
step: 2. "java" | Doosri chain mein nahi judti, kyunki woh duplicate hai. | focus: 1
step: 3. "sql" | us chain ko chalta hai, isliye print hai. | focus: 2
step: 4. String.join | Comma ke aage space nahi hai, kyunki join ka separator hai. | focus: 3
:::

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

`size` 2 hai. `contains("sql")` true hai. Teesri line order dikhati hai: pehle `java`, phir `sql`. `HashSet` hota to pehli do lines yahi rehti, teesri line ka order wada nahi hota. Program ne `LinkedHashSet` isliye chuna kyunki output ki teesri line ek fixed order hai. User jo tag pehle banata hai, screen pe wahi pehle dikhe, to yahi set theek hai.

`String.join(",", tags)` static method hai. Woh set ko walk karta hai aur beech mein comma lagata hai. Set khud comma nahi jaanti. Join ko order usi collection se milta hai jo aap dete ho. `LinkedHashSet` woh order insertion se deti hai. List dete to list ka order aata, duplicates ke saath. Yahan duplicates pehle hi kat chuke hain.

Memory `HashSet` se thodi zyada hai, kyunki chain ke links extra hain. Tags ki screen, saved payment labels, ek form ke unique chips: yahan woh extra cost theek hai. Jab order kisi ko dikhta hi nahi aur sirf `contains` chahiye, `HashSet` kaafi hai. Sorted order chahiye ho to `TreeSet` alag choice hai. Is program ko sort nahi chahiye. Use pehli baar wala order chahiye.

Variable `Set<String>` hai. `main` `LinkedHashSet` ke khaas methods pe depend nahi karta. Woh `add`, `size`, `contains`, aur ek walk karta hai. Walk ka order implementation ka wada hai. Type ko `Set` rakhne se aap galat method, jaise index wala `get`, likh hi nahi sakte. Compiler rok dega. Woh rok set ke idea ko code mein rakhti hai.

> Yaad rakho: List order aur duplicate rakhti hai. Set duplicate hata deti hai. HashSet ka order wada nahi hai. LinkedHashSet pehli add ka order rakhti hai. Apne object ka set equals aur hashCode ke bina identity se chalta hai.

## Summary

- **1. The collection idea.** Jo pehle `add` hua, woh chhote index pe rehta hai, jab tak aap beech mein hataao ya daalo nahi.
- **2. List.** `ArrayList` andar ek array rakhti hai jo bharne pe badi array mein copy ho jaata hai.
- **3. Set.** `add` value ka `hashCode` se bucket chunta hai, phir us bucket mein `equals` se dekhta hai ki wahi value pehle se hai ya nahi.
- List order aur duplicate rakhti hai. Set duplicate hata deti hai. HashSet ka order wada nahi hai. LinkedHashSet pehli add ka order rakhti hai. Apne object ka set equals aur hashCode ke bina identity se chalta hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `Playlist` size 3 kyun hai jab `"Asha"` do baar hai? `List` duplicate ko kyun nahi hatati?

:::answer
**Jawab:** `Playlist` ka size `3` hai chahe `"Asha"` do baar hai, kyunki `List` duplicate nahi hatati. List order aur har add ko alag slot mein rakhti hai. `equals` yahan size nahi ghatata. Do `"Asha"` do jagah hain.

1. Pehla `add("Asha")` index `0` bharta hai.
2. `add("Raga")` index `1` bharta hai.
3. Doosra `add("Asha")` index `2` bharta hai. Purani `Asha` hat-ti nahi.
4. `size()` teen slots ginta hai. Pehli line `3`.
5. `get(0)` pehli `Asha` hai. `get(2)` doosri `Asha` hai. Dono lines `Asha` hain, alag index pe.

Set hota to doosri `Asha` size nahi badhati. Yahan dabba list hai, isliye teesra add ginti mein aata hai.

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

**Edges:** Khali list ka size `0` hai, `get(0)` uspe girta hai. Ek hi `add("Asha")` size `1` karta hai. Teesri baar wahi naam size `4` kar dega. `null` bhi list mein ek slot le sakta hai, aur do `null` do slots hain. Duplicate hatana set ka kaam hai.
:::

2. `get(1)` `Raga` kyun hai? `remove(0)` ke baad `get(0)` phir `Raga` kyun hai, doosri `Asha` kyun nahi?

:::answer
**Jawab:** `get(1)` `Raga` hai kyunki add ka order `0` pe `Asha`, `1` pe `Raga`, `2` pe doosri `Asha` hai. `remove(0)` ke baad `get(0)` phir `Raga` hai kyunki pehli `Asha` hat-ti hai aur baaki items ek index left khisak jaate hain. Doosri `Asha` gayab nahi hoti. Woh agle index `1` pe chali jaati hai.

1. Teen add ke baad size `3` hai. Pehli line `3`.
2. Index `1` seedha beech ki value hai. Doosri line `Raga`.
3. `remove(0)` index `0` ki `Asha` hataata hai. Yeh value `"0"` nahi dhoondhta.
4. Shift ke baad list `Raga`, `Asha` hai. Naya index `0` `Raga` hai. Teesri line `Raga`.
5. Doosri `Asha` ab index `1` pe hai. Chauthi line `Asha`.

Log soch lete hain remove kaam nahi kara, kyunki `Raga` phir se dikha. Asal mein index `0` ka naya malik aa gaya.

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

**Edges:** Khali list pe `remove(0)` `IndexOutOfBoundsException` deta hai. Ek hi item pe `remove(0)` list khaali kar deta hai, aur uske baad `get(0)` girta hai. Do same naam ho aur beech wala hat jaaye to dono kinare wale apni jagah shift karte hain. `remove("Asha")` index nahi, pehli matching value hatata hai.
:::

3. `remove(0)` index hataata hai ya value `"0"`? `List<Integer>` pe yeh farak kyun aur bada hai?

:::answer
**Jawab:** `remove(0)` index hatata hai, value `"0"` nahi. Argument `int` hai, isliye overload index wala hai. `List<Integer>` pe yeh farak aur bada hai kyunki `0` number bhi ho sakta hai aur index bhi. `remove(0)` value `0` ko nahi dhoondhta. Woh slot `0` hataata hai.

1. Shuruaat `10`, `0`, `30` hai. Index `0` ki value `10` hai. Index `1` ki value number `0` hai.
2. `nums.remove(0)` int literal hai. Index `0` se `10` nikalta hai. List ab `0`, `30` hai.
3. `get(0)` ab number `0` hai. Pehli line `0`. Yeh woh zero hai jo pehle index `1` pe tha.
4. Value `0` hatani ho to `remove(Integer.valueOf(0))` likho. Yeh `Object` overload hai.
5. Number `0` hatta, `30` index `0` pe aa gaya. Doosri line `30`.

`Playlist` ki list `String` ki thi, isliye `remove(0)` saaf index tha. Integer list pe wahi line dhokha de sakti hai.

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

**Edges:** Khali list pe index remove girta hai. Ek hi item `0` ho to `remove(0)` use index samajh kar hata deta hai, chahe aap value samajh rahe ho. `remove(Integer.valueOf(0))` khali list pe kuch nahi hatata aur false deta hai. Duplicate `0` ho to value wala remove pehla match hatata hai, baaki reh jaate hain.
:::

4. `LinkedList` ko roz ki playlist ya order list ka default kyun nahi banana chahiye?

:::answer
**Jawab:** Roz ki playlist ya order list ka default `LinkedList` nahi hona chahiye, kyunki wahan kaam index se padhna aur ant mein add karna hai. `ArrayList` ka `get(i)` seedha slot hai. `LinkedList` ka `get(i)` pehle node se `i` kadam chalti hai. Result same ho sakta hai. Mehnat same nahi hoti.

1. Teen naam dono lists mein same hain: `Asha`, `Raga`, `Asha`. Size `3`.
2. `ArrayList.get(1)` index `1` seedha padhta hai. Pehli line `Raga`.
3. `LinkedList.get(1)` head se ek link aage jaati hai, phir `Raga` padhti hai. Doosri line bhi `Raga`.
4. Chhoti list pe farak dikhta nahi. Index `500` pe `ArrayList` ek jump hai aur `LinkedList` `500` nodes chalti hai.
5. Har linked node value ke saath do links rakhti hai. Extra memory bhi hai. Ant mein `add` `ArrayList` pe aam taur pe sasta hai.

Dono kinare ki queue chahiye ho to pehla naam `ArrayDeque` rakho, `LinkedList` nahi. Interface `List` same hone ka matlab cost same hona nahi hai.

```java ArrayListPickAnswer.java run
import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;

public class ArrayListPickAnswer {
    public static void main(String[] args) {
        // both lists return Raga; the cost of get is what differs
        List<String> songs = new ArrayList<>();
        songs.add("Asha");
        songs.add("Raga");
        songs.add("Asha");
        List<String> chain = new LinkedList<>();
        chain.add("Asha");
        chain.add("Raga");
        chain.add("Asha");
        System.out.println(songs.get(1));
        System.out.println(chain.get(1));
        System.out.println(songs.size());
    }
}
```

**Expected output**

```output
Raga
Raga
3
```

**Edges:** Khali `LinkedList` pe `get(0)` girta hai, bilkul `ArrayList` ki tarah. Ek hi item pe dono `get(0)` wahi item dete hain, aur linked list ka walk shunya kadam hai. Duplicate `Asha` dono mein rehti hai, kyunki dono `List` hain. Set chahiye ho to list ki implementation mat badlo. Dabba hi badlo.
:::

5. `Tags` mein `add("java")` do baar hai aur size 2 kyun hai? `contains("sql")` kya poochhta hai?

:::answer
**Jawab:** `add("java")` do baar hone pe size `2` isliye rehti hai kyunki `Set` duplicate nahi rakhti. Doosri `"java"` pehle se maujood value ke `equals` se milti hai, isliye naya item nahi banta. `contains("sql")` yeh poochta hai: kya yeh value set mein hai? Index nahi poochta.

1. Pehli `"java"` set mein aati hai. Size `1`.
2. `"sql"` nayi value hai. Size `2`.
3. Doosri `"java"` match hai. Size `2` pe hi rehti hai. Pehli line `2`.
4. `contains("sql")` true hai. Doosri line `true`. `"sql"` pehli add se maujood hai.
5. `LinkedHashSet` pehli add ka order rakhti hai: `java`, phir `sql`. `String.join` beech mein comma lagata hai, space nahi. Teesri line `java,sql`.
6. `"mongo"` kabhi add nahi hui. Chauthi line `false`.

`String` ka `equals` aur `hashCode` pehle se text pe jude hain. Isliye doosri copy kat-ti hai.

```java TagSetAnswer.java run
import java.util.LinkedHashSet;
import java.util.Set;

public class TagSetAnswer {
    public static void main(String[] args) {
        // the second java is a duplicate, so the size stays 2
        Set<String> tags = new LinkedHashSet<>();
        tags.add("java");
        tags.add("sql");
        tags.add("java");
        System.out.println(tags.size());
        System.out.println(tags.contains("sql"));
        System.out.println(String.join(",", tags));
        System.out.println(tags.contains("mongo"));
    }
}
```

**Expected output**

```output
2
true
java,sql
false
```

**Edges:** Khali set ka size `0` hai aur `contains` false hai. Ek hi `"java"` size `1` rakhti hai, join ki line sirf `java` hoti hai, comma nahi. Doosri `null` `HashSet` aur `LinkedHashSet` mein naya item nahi banti. Pehli `null` ek item hai. `contains` missing pe false hai, exception nahi.
:::

6. `HashSet` hota to size aur `contains` kya rehte, aur `String.join` ki line ka order kyun wada nahi hota?

:::answer
**Jawab:** `HashSet` hota to size aur `contains` wahi rehte. Size `2` hai, `contains("sql")` true hai, `contains("java")` true hai. `String.join` ki line ka order wada nahi hota. `HashSet` hash table hai. Walk ka order insertion order nahi hai, aur har run pe wahi rahe, yeh bhi wada nahi hai. Isliye yeh program join print nahi karta.

1. Pehli `"java"` ek bucket mein jaati hai.
2. `"sql"` apne hash se bucket chunti hai. Size `2`.
3. Doosri `"java"` same hash aur `equals` true paati hai. Size nahi badhti. Pehli line `2`.
4. `contains` wahi hash aur `equals` se dhoondhta hai. `"sql"` milti hai. Doosri line `true`.
5. `"java"` bhi milti hai. Teesri line `true`.
6. Join `java,sql` bhi ho sakta hai aur `sql,java` bhi. Jo line stable honi ho, uspe yeh order mat likho.

`LinkedHashSet` tab lo jab pehli add ka order screen pe chahiye.

```java HashSetOrderAnswer.java run
import java.util.HashSet;
import java.util.Set;

public class HashSetOrderAnswer {
    public static void main(String[] args) {
        // size and contains stay stable; join order would not
        Set<String> tags = new HashSet<>();
        tags.add("java");
        tags.add("sql");
        tags.add("java");
        System.out.println(tags.size());
        System.out.println(tags.contains("sql"));
        System.out.println(tags.contains("java"));
    }
}
```

**Expected output**

```output
2
true
true
```

**Edges:** Khali `HashSet` pe `contains` false hai aur size `0` hai. Ek hi tag size `1` rakhti hai. Doosri `null` size nahi badhati. Pehli `null` ek item hai. Missing `"mongo"` false hai. Order ka koi edge print mat karo, kyunki wahi cheez wada nahi hai.
:::

7. `UpiHandle` bina `equals` aur `hashCode` ke same text pe set size 2 kyun rakhegi?

:::answer
**Jawab:** `UpiHandle` bina `equals` aur `hashCode` ke same text pe size `2` rakhegi, kyunki default identity hai. Do `new` do objects hain. Text same hone ka set ko pata hi nahi. `equals` true ho to `hashCode` bhi same hona chahiye. Dono text se likho, tab doosra `add` size nahi badalta.

1. `PlainHandle` methods override nahi karta. Pehla `abhi@upi` ek object hai. Doosra `new` doosra object hai.
2. Identity alag hai, isliye set dono rakhti hai. Pehli line `2`.
3. `KeyedHandle` `equals` ko `value` se likhta hai aur `hashCode` ko usi `value` se.
4. Doosra `abhi@upi` pehle wale ke barabar hai. Size `1` rehti hai. Doosri line `1`.
5. Wahi `PlainHandle` reference do baar add karo to identity match karti hai. Teesri line `1`. Bina `equals` ke bhi same object duplicate nahi banta.

Text same hai aur object naya hai, yahi asli dhokha hai.

```java HandleEqualsAnswer.java run
import java.util.HashSet;
import java.util.Set;

class PlainHandle {
    final String value;

    PlainHandle(String value) {
        this.value = value;
    }
}

class KeyedHandle {
    final String value;

    KeyedHandle(String value) {
        this.value = value;
    }

    public boolean equals(Object other) {
        if (!(other instanceof KeyedHandle)) {
            return false;
        }
        return value.equals(((KeyedHandle) other).value);
    }

    public int hashCode() {
        return value.hashCode();
    }
}

public class HandleEqualsAnswer {
    public static void main(String[] args) {
        // identity keeps two objects; text equality keeps one
        Set<PlainHandle> plain = new HashSet<>();
        plain.add(new PlainHandle("abhi@upi"));
        plain.add(new PlainHandle("abhi@upi"));
        Set<KeyedHandle> keyed = new HashSet<>();
        keyed.add(new KeyedHandle("abhi@upi"));
        keyed.add(new KeyedHandle("abhi@upi"));
        Set<PlainHandle> same = new HashSet<>();
        PlainHandle one = new PlainHandle("abhi@upi");
        same.add(one);
        same.add(one);
        System.out.println(plain.size());
        System.out.println(keyed.size());
        System.out.println(same.size());
    }
}
```

**Expected output**

```output
2
1
1
```

**Edges:** Do alag text, `abhi@upi` aur `riya@upi`, `KeyedHandle` pe bhi size `2` rakhte hain. Khali set size `0` hai. `value` null ho to `hashCode` aur `equals` dono ko null sambhalna chahiye, warna `add` gir sakta hai. Set mein daalne ke baad `value` badalna mat, warna object galat bucket mein atak jaata hai.
:::

## Assignment

`Labels.java` likho. Ek `List<String>` banao aur usme yeh labels is order mein daalo: `"upi"`, `"card"`, `"upi"`, `"card"`, `"upi"`. Size print karo. Woh 5 hona chahiye, kyunki list duplicate rakhti hai.

Phir ek `LinkedHashSet<String>` banao aur list ki har value usme `add` karo. Set ka size print karo. Woh 2 hona chahiye. `String.join(",", set)` print karo. Line `upi,card` honi chahiye, kyunki pehli baar `upi` pehle aaya aur `card` uske baad, aur doosri copies set mein nahi aati.

Rules:

- Variable ka type `List` aur `Set` rakho. `new` pe `ArrayList` aur `LinkedHashSet` rakho.
- `HashSet` se yeh assignment mat chalana. Order ki line wahi set banati hai jo insertion yaad rakhti hai.
- Index `remove` ko is assignment mein mat milana. Kaam duplicate hatane ka hai, pehli value hatane ka nahi.
- Apna class set mein tabhi daalna jab `equals` aur `hashCode` likh chuke ho. Is assignment ke labels `String` hain, isliye woh kaam `String` pehle se karta hai.
- Poora solution yahan nahi hai. Input order aur expected lines upar hain. Program compile ho aur teen prints yeh kahani dikhayein: list lambi hai, set chhoti hai, order pehli add ka hai.

Bonus: wahi unique labels `HashSet` mein daal ke join do baar chalao aur dekho ki order pakka `upi,card` rehta hai ya nahi. Jo bhi dikhe, use expected output mat bana lena. Wada `LinkedHashSet` ka hai.

## Q&A

:::qa
List aur Set mein farak kya hai?
---
`List` order rakhti hai aur duplicate allow karti hai. `Playlist` mein `Asha` do baar hai, size 3 hai, aur `get(1)` `Raga` hai. Index 0 se shuru hota hai. `remove(0)` pehli jagah hatata hai, naam `"0"` nahi.

`Set` duplicate hata deti hai. `Tags` mein doosri `java` size nahi badhati, size 2 rehta hai, aur `contains("sql")` true hota hai. Set ke paas index wala `get` nahi hota. Gaane ki line list hai. Unique tags set hain. UPI aur Card ki saved list tab list hai jab user ka joda hua order dikhana ho.
:::

:::qa
ArrayList roz ki list kyun hai, aur LinkedList default kyun nahi?
---
`ArrayList` andar array rakhti hai. Ant mein `add` aam taur pe sasta hai aur `get` index se seedha hai. Playlist `get` karti hai aur ant mein gaana jodti hai, isliye `ArrayList` theek hai. `remove(0)` baaki items ko khiskata hai. Chhoti list pe yeh theek hai. Badi list pe shuru se baar baar hatana mehnga hai.

`LinkedList` index tak chalte hue kadam ginti hai. `get(500)` paanch sau nodes ka safar hai. Har node extra links rakhti hai. Naam modern lage, isliye use default mat banao. Dono kinaron ki queue ho to `ArrayDeque` aksar seedha hota hai. Pehle `ArrayList`. Nap ke baad hi badlo.
:::

:::qa
Playlist ki teesri line Raga kyun hai?
---
Add ke baad list `Asha`, `Raga`, `Asha` hai. Size 3 print hota hai. `get(1)` beech wala `Raga` print karta hai. `remove(0)` index 0 ki `Asha` hataata hai. Bachi hui list `Raga`, `Asha` hai. Naya index 0 `Raga` hai, isliye teesri line phir `Raga` hai.

Yeh doosri `Asha` ka print nahi hai. Remove ke baad index badal jaate hain. `remove(0)` value se nahi, jagah se hatata hai. `remove("Asha")` hota to pehli matching value hatt jaati. `List<Integer>` mein `remove(0)` index hi rehta hai. Value 0 hatani ho to `Integer.valueOf(0)` dena padta hai.
:::

:::qa
HashSet aur LinkedHashSet mein kya farak hai?
---
Dono duplicate hataate hain, `equals` aur `hashCode` se. `Tags` ka size 2 aur `contains("sql")` true `HashSet` pe bhi rehta. `HashSet` walk ka order nahi batati. Join `sql,java` bhi ho sakta hai.

`LinkedHashSet` pehli add ka order chain mein rakhti hai. Doosri `java` chain mein nahi aati. `String.join(",", tags)` isliye `java,sql` print karta hai, comma ke bina space ke. User ko tags usi silsile mein dikhane hon to `LinkedHashSet` chuno. Sirf membership chahiye ho to `HashSet` kaafi hai. Sorted chahiye ho to `TreeSet` alag hai.
:::

:::qa
equals aur hashCode set mein kyun zaroori hain?
---
`HashSet` bucket `hashCode` se chunti hai aur pakki pehchaan `equals` se karti hai. `equals` true ho to `hashCode` same hona chahiye. `String` yeh contract poora karta hai, isliye do `"java"` ek item hain. Aap sirf `equals` likho aur `hashCode` chhod do, to same text do buckets mein reh sakta hai aur duplicate set mein bach jaata hai.

Socho `UpiHandle` jisme sirf ek text field ho aur dono methods na hon. Do `new UpiHandle("abhi@upi")` set mein size 2 denge, kyunki identity alag hai. `equals` aur `hashCode` us text se likhoge to size 1 hogi. Set mein daalne ke baad woh field mat badalna. Bucket purana pad jayega aur `contains` kho jayega.
:::

:::qa
List variable aur ArrayList object alag kyun rakhe?
---
`List<String> songs = new ArrayList<>()` type ko interface pe rakhta hai aur object ko class pe. `main` `add`, `get`, `remove`, aur `size` use karta hai. Yeh sab `List` pe hain. Kal ko implementation badle, to variable ka type na badle. Yahi pattern `Set` aur `LinkedHashSet` pe hai, aur `Payment` pe UPI ya Card rakhne jaisa hai.

`new List` compile nahi hota, kyunki `List` interface hai. `ArrayList` concrete class hai. Diamond baayi side se `String` padh leta hai. `LinkedList` ko yahan isliye nahi rakha kyunki `get` wala kaam `ArrayList` seedha karti hai. Interface same hai. Cost same nahi hai.
:::
