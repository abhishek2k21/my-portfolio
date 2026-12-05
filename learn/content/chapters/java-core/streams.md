---
title: Streams API
slug: streams
section: java-core
description: Stream pipelines: filter, map, sum, count, and flatMap.
tags: [streams, filter, map]
---

## Introduction

Abhishek, chaar bills hain: 50, 120, 80, aur 200. Aap unme se woh rakhna chahte ho jo 100 ya usse upar hon, unka count chahiye, aur unka total. Ek tarika loop hai, `if` andar, do variables bahar. Woh chalega. Stream wahi kaam ek line ki tarah likhta hai: source, phir filter, phir jod. Line ek collection nahi hai. Woh kaam ka order hai.

Is chapter mein teen sawal hain. Stream list se alag kyun hai? `filter` aur `map` beech ke steps hain aur `sum` ant ka step kyun hai? `flatMap` list ke andar ki list ko kaise kholta hai, aur ek stream do baar kyun nahi chalti?

Do program hain. Pehla bade bills ginta hai aur unhe jodta hai: count 2, total 320. Doosra do groups `A` `B` aur `C` ko ek string `A-B-C` banata hai. Output neeche hai. Pehle jod khud karo, phir match karo.

Backend mein yahi pipeline report banati hai. Paid orders, unka amount, unki sankhya. Loop galat nahi hai. Stream tab padhti hai jab steps ke naam saaf hon: kaun sa filter hai, kaun sa badlav hai, ant mein kya nikalna hai. Yahan wahi naam seekhne hain.

## 1. A pipeline not a collection

:::company
name: Flipkart
hi: Ek system jaise Flipkart orders ko ek rupee amount se upar filter kare aur unka total nikale. Yeh Flipkart ka internal code nahi hai.
en: A system like Flipkart's could filter orders over a rupee amount and total what remains. This is an analogy, not Flipkart's source.
:::

:::steps
title: A line of work
subtitle: Jaise Flipkart bills ki line se kaam kare, list ko kaate bina
nodes: List | Stream | Result
captions: source | pipeline | terminal
pill: ok | not a copy
step: 1. Source list rehti hai | stream() naya store nahi hai | focus: 0
step: 2. Ant wala step chalaata hai | Beech ka step result nahi deta | focus: 1
step: 3. Result | Yeh node Result hai. Picture mein iska kaam terminal hai. | focus: 2
:::

### 1.1 Source

:::steps
title: Source
subtitle: Jaise Source ko chhote example se trace karo
nodes: List | amounts.stream() | add | List.of(50, 120, 80, 200)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. List | Source woh jagah hai jahan se items aate hain. | focus: 0
step: 2. amounts.stream() | Is chapter mein source ek hai. | focus: 1
step: 3. add | us list se ek stream banata hai. | focus: 2
step: 4. List.of(50, 120, 80, 200) | List apni jagah rehti hai. | focus: 3
:::

Source woh jagah hai jahan se items aate hain. Is chapter mein source ek `List` hai. `amounts.stream()` us list se ek stream banata hai. List apni jagah rehti hai. Stream list ki copy nahi hai jisme aap `add` kar sako. Aap stream pe `add` nahi karte. Aap uspe steps lagate ho.

`List.of(50, 120, 80, 200)` ek fixed list hai. Usme naya bill `add` nahi hoga. Yeh source ke liye kaafi hai, kyunki hum list badalna nahi chahte. Hum uske upar se padhna chahte hain. Array se bhi stream banti hai. File se bhi. Aaj source list hai, taaki numbers aankhon ke saamne hon.

Doosra program ka source `groups` hai. Woh list hai, aur har item khud ek list hai. Pehla group `A` aur `B`. Doosra group sirf `C`. Source ab bhi ek `stream()` call hai. Andar ki lists baad mein `flatMap` kholega. Source khud nahi kholta. Source sirf bahar wali list deta hai.

Stream items ko store karke nahi rakhti jaise list rakhti hai. Jab tak ant ka step na aaye, yeh sochna behtar hai ki line tayyar hai, chali nahi. Woh baat agle subsection mein ek chhoti si hai. Yahan itna rakho: `stream()` source se line banata hai. List wahi ki wahi rehti hai. 50 ab bhi list mein hai, chahe filter use baad mein chhod de.

### 1.2 Intermediate and terminal

Beech ke steps ko intermediate kehte hain. `filter`, `map`, `mapToInt`, `flatMap` beech ke hain. Woh naya stream return karte hain. Woh result ka number nahi dete. Ant ke steps ko terminal kehte hain. `sum`, `count`, `reduce` ant ke hain. Woh number ya ek value dete hain, stream nahi. Unke baad us line pe aur step nahi lagta.

`collect` bhi terminal hai. Woh naya `List` bana sakta hai jab aap items ko wapas dabbe mein rakhna chahein. Is chapter ke programs woh nahi karte. Unhe ek count, ek total, ya ek judi hui string chahiye. `sum`, `count`, aur `reduce` uske liye kaafi hain. Naam `collect` pehchaan lo, taaki baad ki file mein naya na lage.

Beech ke steps tab chalte hain jab ant wala step unhe maange. Yeh laziness hai. Aap `filter` likhte ho, list usi waqt nahi ghoomi jaati. `sum` ya `count` call hote hi walk shuru hota hai. Agar aap filter likh kar stream ko kahin terminal tak na le jao, to filter ka kaam hota hi nahi. Is program mein terminal hai, isliye kaam hota hai.

Ek stream ek baar terminal ke baad khatam hai. Doosri baar `count` chahiye to source se naya `stream()` banao. Order wale program mein yahi hai: pehle pipeline `sum` pe khatam, doosri pipeline alag `stream()` se `count` pe. Dono baar list se shuru. Detail section 3 mein hai. Yahan farak yaad rakho: beech wala step stream deta hai, ant wala step result deta hai.

## 2. filter and map

:::company
name: Flipkart
hi: Ek system jaise Flipkart orders ko ek rupee amount se upar filter kare aur unka total nikale. Yeh Flipkart ka internal code nahi hai.
en: A system like Flipkart's could filter orders over a rupee amount and total what remains. This is an analogy, not Flipkart's source.
:::

:::steps
title: Orders over the line
subtitle: Jaise Flipkart 100 rupaye ya usse upar ke orders rakhe
nodes: Bill | Filter | Total
captions: 120 | >= 100 | 320
pill: ok | kept
step: 1. 50 aur 80 bahar | Filter list se item nahi hataata | focus: 1
step: 2. 120 aur 200 judte hain | Count 2 hai aur total 320 hai | focus: 1
step: 3. Bill | Yeh node Bill hai. Picture mein iska kaam 120 hai. | focus: 0
step: 4. Total | Yeh node Total hai. Picture mein iska kaam 320 hai. | focus: 2
:::

### 2.1 filter

:::steps
title: filter
subtitle: Jaise filter ko chhote example se trace karo
nodes: filter | Predicate | test | amounts
captions: shuru | check | result | edge
pill: ok | trace
step: 1. filter | Pichhle chapter ka yahan chhupa hua hai. | focus: 0
step: 2. Predicate | Jo item predicate pe true de, woh aage jaata hai. | focus: 1
step: 3. test | Jo false de, woh is pipeline se bahar hai. | focus: 2
step: 4. amounts | List se item delete nahi hota. | focus: 3
:::

`filter` ek `Predicate` leta hai. Pichhle chapter ka `test` yahan chhupa hua hai. Jo item predicate pe true de, woh aage jaata hai. Jo false de, woh is pipeline se bahar hai. List se item delete nahi hota. 50 ab bhi `amounts` mein hai. Woh is total mein nahi hai.

`amount -> amount >= 100` keh raha hai: 100 aur usse upar rakho. 50 bahar. 120 andar. 80 bahar. 200 andar. Do items bachte hain. `count` unhe ginta hai, isliye pehli line 2 hai. Condition `>` hoti to 100 barabar wala bill gir jaata. Yahan `>=` hai. Sample mein 100 koi bill hai nahi, phir bhi sign dhyan se padho. Galat sign do bills ka total badal deta hai.

Filter ka order list ka order hai, jab stream sequential ho. Hum `parallelStream` use nahi kar rahe. `stream()` ek ke baad ek chalta hai. 120 pehle aata hai, 200 baad mein, kyunki list mein 120 pehle hai. `count` order ko nahi dikhata. `sum` bhi order se nahi badalta, kyunki in numbers ka jod ulta karne se total wahi rehta hai. `flatMap` wale program mein order dikhega, kyunki string judne ka order matter karta hai.

### 2.2 map and sum

`map` har item ko badalta hai. Bill 120 rahe ya uska do guna, yeh `map` ka kaam hai. `filter` items hataata hai. `map` items ki sankhya nahi badalta, unki shape badalta hai. Dono beech ke steps hain. Dono ko ek naam mat do.

`sum` seedha `Stream<Integer>` pe nahi milta. Woh `IntStream` pe milta hai, jisme primitive `int` hota hai. `mapToInt(amount -> amount)` har bill ko usi number ke primitive roop mein rakhta hai. Lambda identity hai: jo aaya wahi gaya. Phir `sum` un ints ko jodta hai. 120 aur 200 ka jod 320 hai. 50 aur 80 filter mein reh gaye.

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

`count` lambi sankhya `long` hai, isliye variable `long` hai. Value 2 hai. `sum` `int` deta hai is call pe, value 320. Pehle print count hai, phir total, kyunki `println` usi order mein hain. Pipeline mein `sum` pehle likha hai aur `count` baad mein. Chalane ka order source code ka order hai: pehle total banta hai, phir count, phir dono print hote hain. Dono pipelines alag hain. Ek `stream()` doosre ke baad khatam ho chuka hota hai, isliye doosri baar phir se `amounts.stream()` hai.

```bash
javac OrderStream.java
java OrderStream
```

List ko baad mein print karo to chaar numbers wahi rahenge. Filter ne list nahi kaati. Usne sirf pipeline ke andar items chhode. Yeh farak loop wale code se bhi hai jab loop list se `remove` karta hai. Yahan `remove` hai hi nahi.

## 3. flatMap and reuse

:::company
name: Flipkart
hi: Ek system jaise Flipkart orders ko ek rupee amount se upar filter kare aur unka total nikale. Yeh Flipkart ka internal code nahi hai.
en: A system like Flipkart's could filter orders over a rupee amount and total what remains. This is an analogy, not Flipkart's source.
:::

:::steps
title: Open each group
subtitle: Jaise Flipkart order groups ko ek lambi line mein khole
nodes: Groups | Flat | Joined
captions: A B, C | flatMap | A-B-C
pill: ok | one pass
step: 1. Andar ki list khulti hai | A, phir B, phir C | focus: 0
step: 2. Spent stream band hai | Doosra count nayi stream maangta hai | focus: 1
step: 3. Joined | Yeh node Joined hai. Picture mein iska kaam A-B-C hai. | focus: 2
:::

### 3.1 flatMap

:::steps
title: flatMap
subtitle: Jaise flatMap ko chhote example se trace karo
nodes: map | map(List::stream) | A | B
captions: shuru | check | result | edge
pill: ok | trace
step: 1. map | ek item ko ek item banata hai. | focus: 0
step: 2. map(List::stream) | Jab ek item khud ek list ho, to ek stream of streams bana dega. | focus: 1
step: 3. A | Bahar wali stream ke andar aur streams. | focus: 2
step: 4. B | Aap unhe ek lambi stream chahte ho: pehle , phir , phir . | focus: 3
:::

`map` ek item ko ek item banata hai. Jab ek item khud ek list ho, to `map(List::stream)` ek stream of streams bana dega. Bahar wali stream ke andar aur streams. Aap unhe ek lambi stream chahte ho: pehle `A`, phir `B`, phir `C`. Woh `flatMap` karta hai. Woh andar ki stream ko khol kar bahar ki stream mein bichha deta hai.

`List::stream` method reference hai. Har inner list ka `stream()` call hota hai. Pehli inner list `A` aur `B` deti hai. Doosri `C` deti hai. `flatMap` teeno ko ek ke baad ek rakhta hai. Sequential stream list ka order rakhti hai, isliye `A` `B` se pehle hai aur `B` `C` se pehle. Group ka order bhi wahi hai jo `List.of` mein hai.

`reduce` ant ka step hai. Shuruaat `""` hai, khaali string. Har naye naam pe dekho: kya left khaali hai? Pehli baar left khaali hai, to result sirf `A` hai, dash nahi. Phir left `A` hai aur right `B` hai, to `A-B`. Phir left `A-B` hai aur right `C` hai, to `A-B-C`. Khaali check isliye hai taaki shuru mein ek extra dash na lage. Bina check ke string `-A-B-C` ban sakti thi, kyunki shuruaat khaali string thi aur dash uske baad judta.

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

Teen akshar aur beech mein do dash. `A` ke pehle dash nahi, `C` ke baad dash nahi. Yeh `isEmpty` wale check ka asar hai. Groups ko ulta likhoge to string ka order badlega, kyunki `flatMap` source ka order rakhta hai. `map` ki jagah `flatMap` hata doge to yeh line compile usi tarah nahi hogi, kyunki `reduce` ko `String` chahiye aur `map(List::stream)` strings ki stream nahi dega. Woh streams ki stream dega. `flatMap` woh extra layer hataata hai.

### 3.2 You cannot reuse a spent stream

:::steps
title: You cannot reuse a spent stream
subtitle: Jaise You cannot reuse a spent stream ko chhote example se trace karo
nodes: IllegalStateException | count | sum | OrderStream
captions: shuru | check | result | edge
pill: ok | trace
step: 1. IllegalStateException | Terminal operation ke baad stream spent hai. | focus: 0
step: 2. count | Us object pe doosra terminal call deta hai. | focus: 1
step: 3. sum | Message mein likha hota hai ki stream pe operation ho chuka hai ya woh band hai. | focus: 2
step: 4. OrderStream | Yeh tab aata hai jab aap ek hi stream ko bhi karo aur bhi. | focus: 3
:::

Terminal operation ke baad stream spent hai. Us object pe doosra terminal call `IllegalStateException` deta hai. Message mein likha hota hai ki stream pe operation ho chuka hai ya woh band hai. Yeh tab aata hai jab aap ek hi stream ko `count` bhi karo aur `sum` bhi. Java doosri baar walk nahi karti usi object pe.

`OrderStream` isliye do baar `amounts.stream()` likhta hai. Pehli line filter karke `sum` karti hai. Woh stream khatam. Doosri line naya stream banati hai, filter karti hai, `count` karti hai. List dono baar source hai. List spent nahi hoti. Stream hoti hai. Log in dono ko ek maan lete hain aur sochte hain list ek baar padh kar khatam ho gayi. List chaar bills ke saath wahi hai.

Agar aap beech ki stream variable mein rakhte ho, jaise filter ke baad wala stream, to uspe ek hi terminal lagana. Doosra chahiye to filter dubara likho, source se. Thodi likhai do baar hoti hai. Woh doosri walk ka sahi roop hai. Ek variable ko do kaam mein baantna yahan shortcut nahi hai.

`parallelStream` is chapter mein nahi hai. Woh alag threads pe tukde karta hai aur har total ko tez nahi bana deta. Chhote chaar bills pe uski zaroorat nahi. Order bhi aapka dhyan maangta hai. Jab tak aap `stream()` se result sahi na nikal lo, parallel mat lagana. Agle threads wale chapter ka kaam alag hai. Yahan pipeline seedhi rakho.

> Yaad rakho: beech ka step naya stream deta hai, ant ka step result. Uske baad wahi stream dubara mat chalao. Naya kaam ho to source se naya stream() lo.

## Summary

- **1. A pipeline not a collection.** Source woh jagah hai jahan se items aate hain.
- **2. filter and map.** Pichhle chapter ka `test` yahan chhupa hua hai.
- **3. flatMap and reuse.** Jab ek item khud ek list ho, to `map(List::stream)` ek stream of streams bana dega.
- beech ka step naya stream deta hai, ant ka step result. Uske baad wahi stream dubara mat chalao. Naya kaam ho to source se naya stream() lo.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `amounts.stream()` list ki copy kyun nahi hai? Filter ke baad list mein 50 rehta hai ya nahi?

:::answer
`amounts.stream()` se shuru karo. Filter ka order list ka order hai, jab stream sequential ho. 120 pehle aata hai, 200 baad mein, kyunki list mein 120 pehle hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. Intermediate aur terminal mein farak kya hai? `filter` kis side hai, `sum` kis side?

:::answer
`filter`, `sum` se shuru karo. Beech ke steps ko intermediate kehte hain. `filter`, `map`, `mapToInt`, `flatMap` beech ke hain. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. Laziness ka matlab is pipeline mein kya hai? `filter` kab chalta hai?

:::answer
`filter` se shuru karo. Backend mein yahi pipeline report banati hai. Stream tab padhti hai jab steps ke naam saaf hon: kaun sa filter hai, kaun sa badlav hai, ant mein kya nikalna hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. 100 se upar ke bills kaun se hain? `count` 2 aur `sum` 320 kaise bante hain?

:::answer
`count`, `sum` se shuru karo. Abhishek, chaar bills hain: 50, 120, 80, aur 200. Aap unme se woh rakhna chahte ho jo 100 ya usse upar hon, unka count chahiye, aur unka total. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. `mapToInt` ke bina `sum` is chain pe seedha kyun nahi lagta? `map` aur `filter` ka kaam alag kaise hai?

:::answer
`mapToInt`, `sum`, `map`, `filter` se shuru karo. `filter` aur `map` beech ke steps hain aur `sum` ant ka step kyun hai? `flatMap` list ke andar ki list ko kaise kholta hai, aur ek stream do baar kyun nahi chalti? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. `flatMap` `A-B-C` kaise banata hai? Pehle dash kyun nahi lagta? Spent stream doosri baar `count` kyun nahi de sakti?

:::answer
`flatMap`, `A-B-C`, `count` se shuru karo. `filter` aur `map` beech ke steps hain aur `sum` ant ka step kyun hai? `flatMap` list ke andar ki list ko kaise kholta hai, aur ek stream do baar kyun nahi chalti? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

## Assignment

Chaar ya paanch bill amounts ki fixed list banao, `List.of` se. Kam se kam ek amount limit se chhota ho aur do limit ya usse upar. Limit aap choose karo, sample ki 100 rakh sakte ho ya 500. `stream` se filter karo, `mapToInt` se `sum` lo, aur alag `stream()` se `count` lo. Pehle count print karo, phir total. Paper pe dono numbers likho, phir output milao. List ko `remove` mat karna. Baad mein chaaron numbers print karke dikhao ki source wahi hai, yeh chaar `println` extra hon to unhe assignment ke ant mein rakho aur expected lines khud likho.

Doosri file mein do chhote groups banao, strings ke. Ek group mein do naam, doosre mein ek. `flatMap(List::stream)` se kholo aur `reduce` se dash se jodo, jaise sample khaali string se shuru karta hai. Ek line print ho, pehle naam ke aage dash na ho. Groups ka order badal kar ek baar aur chalao, taaki aap dekho string source ke order ko follow karti hai.

`parallelStream` mat lagana. Ek hi stream variable pe `sum` aur `count` dono mat call karna. Dono files ka naam public class se match karo. Bonus: khaali list pe wahi `reduce` chalao aur dekho khaali string aati hai. Us line ko comment mein rakh sakte ho agar output ko ek hi line rakhna ho.

## Q&A

:::qa
Stream collection se alag kaise hai?
---
List items store karti hai. Aap index se unhe padh sakte ho aur, mutable list ho to, add kar sakte ho. Stream store nahi karti. `stream()` source se ek pipeline banata hai. `filter` list se bill nahi hataata. Woh pipeline ke andar item ko aage jaane deta hai ya nahi.

`List.of` wali list fixed hai, usme `add` hoga hi nahi. Stream pe `add` hota hi nahi. Kaam steps ka hai: source, beech ke steps, ant ka result. Report nikalni ho to stream padhti hai. Items ko baad ke liye rakhna ho to list rakho, ya terminal `collect` se nayi list banao.
:::

:::qa
Intermediate aur terminal operation mein farak kya hai?
---
Intermediate step naya stream return karta hai. `filter`, `map`, `mapToInt`, aur `flatMap` isi side hain. Unke baad aap aur steps laga sakte ho. Terminal step result deta hai: `sum` ek kul, `count` ek sankhya, `reduce` ek judi hui value. Uske baad us stream pe step nahi lagta.

`collect` bhi terminal hai. Woh items ko naye dabbe mein rakh sakta hai. Is chapter ke programs use nahi karte, kyunki unhe list nahi, number ya ek string chahiye. Beech wala step akela result nahi hai. Ant wala step pipeline ko chalaata hai.
:::

:::qa
Laziness ka matlab yahan kya hai?
---
Beech ke steps likhte hi list nahi ghoomti. `filter` tab chalta hai jab `sum` ya `count` jaisa terminal use maange. Aap filter likh kar stream ko terminal tak na le jao, to woh condition chalti hi nahi. Kaam ant wale call pe hota hai.

Isliye ek lambi chain ek walk hai, har step ki alag walk nahi. `OrderStream` mein filter aur `mapToInt` tab chalte hain jab `sum` unhe khichta hai. Doosri pipeline apna `count` khud chalaati hai. Laziness ka matlab yeh nahi ki result purana padha rehta. Matlab yeh hai ki beech ka step intezaar karta hai.
:::

:::qa
filter aur map alag kaam kyun karte hain?
---
`filter` sankhya kam karta hai. Jo predicate pe false hai woh aage nahi jaata. 50 aur 80 is total mein nahi hain. 120 aur 200 hain. List khud nahi badalti. `map` har bache hue item ko badalta hai. Sankhya wahi rehti hai, shape badalti hai.

`mapToInt(amount -> amount)` shape ko primitive `int` banata hai taaki `sum` mil sake. Woh bill ki rakam nahi badalta. Identity map hai. `sum` `Stream<Integer>` pe seedha nahi lagta. Jod 120 + 200 = 320 hai. `count` unhi do pe 2 hai. Dono ke liye alag stream banta hai.
:::

:::qa
flatMap kab chahiye hota hai?
---
Jab har item khud kai items ho. Groups ki list mein andar lists hain. `map` se andar ki stream bahar ki stream ke andar reh jaati hai. `flatMap` us layer ko khol deta hai. `A`, `B`, aur `C` ek lambi stream ban jaate hain, group ke order mein.

`List::stream` har inner list ko stream banata hai. Phir `reduce` unhe dash se jodta hai. Khaali shuruaat pe pehla naam bina dash ke aata hai, kyunki left khaali hai. Result `A-B-C` hai. Khaali source pe `reduce` wahi khaali string dega jo aapne shuruaat mein di.
:::

:::qa
Spent stream dobara kyun nahi chalti?
---
Terminal call ke baad stream khatam hai. Usi object pe doosra `count` ya `sum` `IllegalStateException` deta hai. Java usi pipeline ko doosri baar nahi chalaati. `OrderStream` isliye `amounts.stream()` do baar likhta hai. Ek baar `sum` ke liye, ek baar `count` ke liye.

List dono baar maujood rehti hai. Spent stream hai, spent list nahi. Filter dubara likhna padta hai kyunki naya stream naya walk hai. Ek variable mein stream rakh kar do results nikalna is API mein shortcut nahi hai. Chhote data pe `parallelStream` ki zaroorat nahi, aur is chapter mein use hai hi nahi.
:::
