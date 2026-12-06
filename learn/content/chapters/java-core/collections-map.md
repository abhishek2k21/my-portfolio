---
title: Collections Map
slug: collections-map
section: java-core
description: HashMap keys and values, overwrite, aur a small word count.
tags: [hashmap, map, collections]
---

## Introduction

Abhishek, socho aapke phone mein do naam hain. Riya ka number 80000 hai. Aapka number pehle 90000 tha, phir 91111 ho gaya. Aman ka number aapke paas hai hi nahi. Is problem ko list se bhi likh sakte ho, lekin har baar poori line gineni padegi. Map seedha naam se number nikalta hai. Naam key hai. Number value hai.

Is chapter mein teen sawal hain. Key aur value list se alag kyun hain? HashMap mein same key dobara daalne se purani value ka kya hota hai? Map ke andar chalte kaise hain jab print ka order pakka nahi hota?

Main examples chhote rakhunga. Phone book teen baar `put` karta hai aur do keys bachti hain. Word count ek chhoti list mein `java` ko do baar ginta hai. Dono program poori file hain, `main` ke saath. Output neeche likha hai. Pehle teen line khud likh kar dekho, phir chalao.

Backend job mein yahi table roz aata hai. User id se profile, item code se price, word se uska count. Database bhi aksar ek key se row dhoondhti hai. Yahan ki aadat seedhi hai. Pehle key socho, phir value socho. Same key pe naya `put` nayi value hai, naya dost nahi.

## 1. Key and value

:::company
name: Swiggy
hi: Swiggy restaurant id se kitchen dhoondh sake. Id key hai, kitchen value hai. Yeh khule mein dikhta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai.
en: Swiggy looks up a kitchen from a restaurant id. That is the same idea as a map. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Id to kitchen
subtitle: Jaise Swiggy ek restaurant id se kitchen dhundhe
nodes: Id | Map | Kitchen
captions: key | lookup | value
pill: ok | one pair
step: 1. Id key hai | Customer restaurant choose karta hai | focus: 0
step: 3. Kitchen value hai | Ek id ek kitchen rakhti hai | focus: 2
step: 2. Map | "Id to kitchen" mein Map Id aur Kitchen ke beech hai. Neeche likha "lookup" batata hai ki is stop pe kya dekhna hai: Map ka matlab yahan lookup hai. | focus: 1
:::

### 1.1 Not a list

:::steps
title: Not a list
subtitle: Jaise Not a list ko chhote example se trace karo
nodes: get(0) | "Abhishek" | "91111" | "chawal"
captions: shuru | check | result | edge
pill: ok | trace
step: 1. get(0) | Jagah ka number hota hai: 0, phir 1, phir 2. | focus: 0
step: 2. "Abhishek" | Aap bolte ho to pehla item milta hai. | focus: 1
step: 3. "91111" | Agar Riya ka number us line mein kahin hai aur aap index bhool gaye, to aapko har item dekhna padega. | focus: 2
step: 4. "chawal" | Set mein same value do baar nahi rehti, lekin "Riya ka number kya hai" uska sawal nahi hota. | focus: 3
:::

List ek line hai. Jagah ka number hota hai: 0, phir 1, phir 2. Aap `get(0)` bolte ho to pehla item milta hai. Agar Riya ka number us line mein kahin hai aur aap index bhool gaye, to aapko har item dekhna padega. Set usse alag hai. Set mein same value do baar nahi rehti, lekin "Riya ka number kya hai" uska sawal nahi hota. Set sirf value rakhta hai.

Map do hisson ki cheez rakhta hai. Key woh hissa hai jis se aap dhoondhte ho. Value woh hissa hai jo us key ke saath pada hai. Phone book mein `"Abhishek"` key hai aur `"91111"` value hai. Kirane ki list mein `"chawal"` key ho sakti hai aur price value. Ek key ek waqt pe ek value rakhti hai. Do alag keys ki value same ho sakti hai. Riya aur Aman dono ka number 80000 ho sakta hai, kyunki keys alag hain. Do Abhishek keys nahi ho sakti.

| | List | Map |
| --- | --- | --- |
| Dhoondhne ka naam | index, 0 se | key, jaise naam |
| Same cheez dobara | list mein ho sakti hai | same key ek value rakhti hai |
| Order | index ka order | HashMap mein pakka nahi |

`Map` ek interface hai. `HashMap` ek class hai jo us interface ko implement karti hai. Aap variable ka type `Map` rakhte ho aur object `new HashMap<>()` se banate ho. Kal agar sorted keys chahiye, to object `TreeMap` ho sakta hai aur variable ka type wahi `Map` reh sakta hai. Is chapter ke programs `HashMap` use karte hain, kyunki unhe sirf key se value chahiye, sorted walk nahi.

String keys case maanti hain. `"Abhishek"` aur `"abhishek"` do keys hain. Java unhe ek nahi maanta. Jo spelling aap `put` mein likhte ho, wahi spelling `get` mein chahiye.

### 1.2 put and get

`put(key, value)` ek pair rakhta hai. `get(key)` us pair ki value lautata hai. Dono methods map ko index se nahi, key se samajhte hain. Key ka type aur value ka type aap generics se likhte ho. Phone book `Map<String, String>` hai: naam bhi text, number bhi text. Word count `Map<String, Integer>` hai: word text hai, count number hai. Integer wrapper isliye hai kyunki generic type object maangta hai. `int` seedha type parameter nahi banta. Yeh wrapper chapter ki baat yahan chhoti si yaad hai.

`HashMap` key ko dhoondhne ke liye `hashCode` use karta hai, phir `equals` se confirm karta hai. `String` yeh dono methods pehle se sahi rakhta hai, isliye `"java"` aur `"java"` ek key hain. Agar aap baad mein apni class ko key banao, to `equals` aur `hashCode` dono likhne padenge, aur dono ek doosre se agree karenge. Is chapter mein keys `String` hain, isliye woh kaam `String` pehle se karta hai.

Ek aur aadat: key ko map mein daalne ke baad mat badlo. String badalta nahi, woh safe hai. Agar key ek aisa object ho jiske field aap `put` ke baad change kar do, to map use purani jagah dhoondhta rahega aur `get` khali haath aa sakta hai. Abhi ke programs mein yeh scene hai nahi. Rule yaad rakho jab apni class key bane.

`size()` keys ginta hai, `put` ki calls nahi. Teen baar `put` ho aur do keys hon, to size 2 hai. Yeh agle section ka phone book hai. Pehle methods ke naam haath mein hon: `put`, `get`, `size`.

## 2. HashMap habits

:::company
name: Netflix
hi: Netflix restaurant id se kitchen dhoondh sake. Id key hai, kitchen value hai. Yeh khule mein dikhta hai: viewer play dabata hai aur woh title stream hona shuru hota hai.
en: Netflix looks up a kitchen from a restaurant id. That is the same idea as a map. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Same id, new note
subtitle: Jaise Netflix usi restaurant id pe naya kitchen note kare
nodes: Id | Put | Kitchen
captions: key | overwrite | last
pill: ok | replace
step: 1. Pehli put note karti hai | Id ke saath purana kitchen | focus: 0
step: 2. Doosri put badal deti hai | Size nahi badhta, value nayi hai | focus: 1
step: 3. Kitchen | "Same id, new note" mein Kitchen aakhri stop hai, Put ke baad. Neeche likha "last" batata hai ki is stop pe kya dekhna hai: Kitchen ka matlab yahan last hai. | focus: 2
:::

### 2.1 Same key overwrites

:::steps
title: Same key overwrites
subtitle: Jaise Same key overwrites ko chhote example se trace karo
nodes: put | String | ArrayList.add | size()
captions: shuru | check | result | edge
pill: ok | trace
step: 1. put | Same key pe doosri baar karoge to purani value hatt jaati hai. | focus: 0
step: 2. String | Phone book mein pehla Abhishek ko 90000 deta hai. | focus: 1
step: 3. ArrayList.add | Teesra usi key pe 91111 likh deta hai. | focus: 2
step: 4. size() | Beech mein Riya ka 80000 apni jagah rehta hai. | focus: 3
:::

Same key pe doosri baar `put` karoge to purani value hatt jaati hai. Nayi row nahi banti. Phone book mein pehla `put` Abhishek ko 90000 deta hai. Teesra `put` usi key pe 91111 likh deta hai. Beech mein Riya ka 80000 apni jagah rehta hai. Map mein Abhishek ek hi baar hai. Uske paas naya number hai. Purana number kahin save nahi hua. Agar dono numbers chahiye, to value ek list honi chahiye, ya do alag keys. Is program ki value ek `String` hai, isliye ek number jeetta hai: jo last `put` hua.

Yeh woh jagah hai jahan log bug chhupate hain. Woh sochte hain `put` hamesha add karta hai, jaise `ArrayList.add`. Map add bhi karta hai aur replace bhi. Farak key pe hai. Nayi key add hai. Purani key replace hai. `size()` se aap yeh farak dekh sakte ho. Add pe size badhta hai. Replace pe size wahi rehta hai.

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

Pehli line 2 hai kyunki keys do hain: Abhishek aur Riya. Teen `put` calls theen rows nahi banati. Doosri line 91111 hai, 90000 nahi, kyunki doosra number usi key pe baad mein aaya. Teesri line `missing` hai kyunki Aman kabhi `put` nahi hua. Riya ki value 80000 map mein padi hai. Hum use print nahi karte, isliye output mein Riya ka number nahi dikhta. Woh gayab nahi hui.

```bash
javac PhoneBook.java
java PhoneBook
```

`book` ko seedha `println` mat dena. `HashMap` ka order har run pe wahi rahe, yeh wada nahi hai. Isliye yeh program size aur jaani hui keys print karta hai. Un teen lines ka order hamesha yahi rahega.

### 2.2 getOrDefault and null

`get` missing key pe `null` lautata hai. `System.out.println` us `null` ko word `null` bana kar dikha deta hai. Crash tab hota hai jab aap us result pe method call kar do, jaise length. Phone book mein Aman missing hai. `book.get("Aman")` null hai. `getOrDefault("Aman", "missing")` us null ki jagah woh text de deta hai jo aap doosre argument mein likhte ho. Program isi wajah se teesri line pe `missing` likhta hai, `null` nahi.

Default tabhi milta hai jab key absent ho. Agar key maujood hai aur uski value jaan ke `null` store ki hai, to `getOrDefault` bhi `null` hi dega. Woh default nahi dega. Andar ka rule yeh hai: pehle value dekho, aur agar value null hai to `containsKey` se poocho ki key hai ya nahi. Key hai aur value null hai, to result null hai. Key hai hi nahi, to result default hai. Is phone book ki values null nahi hain. Aman ki key hi nahi hai. Isliye default dikhta hai.

`containsKey` seedha sawal hai: kya yeh key map mein hai? Value kya hai, yeh alag sawal hai. Jab value null ho sakti ho, tab `get` akela kaafi nahi. `containsKey` bataata hai key hai. Phir value padho. Jab aap sure ho ki value kabhi null nahi rakhi, tab `getOrDefault` missing key ko saaf tarike se handle karta hai.

Word count isi habit pe khada hai. Naya word pehli baar aata hai to uska count map mein hota hi nahi. `get` null deta. Null pe `+ 1` karoge to crash hoga, kyunki null number nahi hai. `getOrDefault(word, 0)` missing word ko 0 maanta hai. Phir `+ 1` usse 1 bana deta hai. Doosri baar wahi word aata hai to purana count milta hai, usme 1 judta hai, aur `put` nayi sankhya likh deta hai. Same key overwrite karti hai, aur yahan overwrite hi count badhati hai.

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

Pehli baar `java`: default 0, put 1. Phir `sql`: default 0, put 1. Phir `java` dubara: map 1 deta hai, put 2. Ant mein `get("java")` 2 hai aur `get("sql")` 1 hai. Array mein teen words the. Map mein do keys hain. Hum poori map print nahi karte. Hum woh keys print karte hain jinhe hum naam se jaante hain, isliye output har run pe yahi do lines hain.

`HashMap` ek thread se padho aur likho, jitna yeh chapter hai. Do threads ek saath `put` karein to yeh class us shared map ki suraksha nahi karti. Threads wala chapter baad mein hai. Yahan ek `main` kaafi hai.

> Yaad rakho: same key pe naya put purani value hata deta hai, aur HashMap ko seedha print mat karna, uska order pakka nahi hota.

## 3. Walking the map

:::company
name: IRCTC
hi: IRCTC restaurant id se kitchen dhoondh sake. Id key hai, kitchen value hai. Yeh khule mein dikhta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai.
en: IRCTC looks up a kitchen from a restaurant id. That is the same idea as a map. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Walk every pair
subtitle: Jaise IRCTC har id aur kitchen ek saath dekhe
nodes: Entry | Id | Kitchen
captions: entrySet | key | value
pill: ok | walk
step: 1. Entry pair hai | Id aur kitchen ek saath milte hain | focus: 0
step: 2. Sorted alag choice hai | TreeMap tab jab key order chahiye | focus: 1
step: 3. Kitchen | "Walk every pair" mein Kitchen aakhri stop hai, Id ke baad. Neeche likha "value" batata hai ki is stop pe kya dekhna hai: Kitchen ka matlab yahan value hai. | focus: 2
:::

### 3.1 entrySet

:::steps
title: entrySet
subtitle: Jaise entrySet ko chhote example se trace karo
nodes: entrySet | getKey() | getValue() | main
captions: shuru | check | result | edge
pill: ok | trace
step: 1. entrySet | Kabhi aapko har pair dekhna hota hai, ek jaani hui key nahi. | focus: 0
step: 2. getKey() | Woh set hai jisme har item ek entry hai. | focus: 1
step: 3. getValue() | Entry pe naam deta hai aur uske saath wali value. | focus: 2
step: 4. main | Phone book ho to key dost ka naam hai aur value number. | focus: 3
:::

Kabhi aapko har pair dekhna hota hai, ek jaani hui key nahi. Uske liye `entrySet` hai. Woh set hai jisme har item ek entry hai. Entry pe `getKey()` naam deta hai aur `getValue()` uske saath wali value. Phone book ho to key dost ka naam hai aur value number. Word count ho to key word hai aur value count.

Loop ka shape yeh hai. Yeh poori file nahi hai. Yeh woh hissa hai jo aap `main` ke andar likhte ho jab pairs padhne hon. Is chapter ka koi run program is loop ko print nahi karta.

```text
for (Map.Entry<String, String> row : book.entrySet()) {
    String name = row.getKey();
    String phone = row.getValue();
}
```

`book.entrySet()` pairs deta hai. Har `row` ek pair hai. `name` key hai. `phone` value hai. Aap inhe alag variables mein rakh kar apna kaam kar sakte ho: ek line banao, total jodo, ya ek key skip karo. `keySet()` sirf keys deta hai, phir aap `get` se value nikalte ho. `entrySet` dono ek saath deta hai, isliye walk ke liye yahi seedha hai.

Agar is loop ke andar `println` laga do aur map `HashMap` ho, to lines ka order aaj ek ho sakta hai aur kal doosra. JDK us order ka wada nahi karta. Isliye is chapter mein us print ka expected output nahi hai. Jo numbers humein chahiye, woh hum `get` se ek key karke nikalte hain. Woh order humne `println` ki lines se pakda hai, map ke andar ke order se nahi.

`values()` sirf values deta hai, keys ke bina. Phone numbers ki list chahiye aur naam nahi, tab woh kaam aata hai. Count ya pair dekhna ho to `entrySet` zyada useful hai, kyunki key batati hai yeh number kis cheez ka hai.

### 3.2 TreeMap is sorted keys

:::steps
title: TreeMap is sorted keys
subtitle: Jaise TreeMap is sorted keys ko chhote example se trace karo
nodes: TreeMap | Map | put | get
captions: shuru | check | result | edge
pill: ok | trace
step: 1. TreeMap | Farak yeh hai ki keys sorted rehti hain. | focus: 0
step: 2. Map | String keys hon to walk A se Z ki taraf jaata hai. | focus: 1
step: 3. put | Integer keys hon to chhota number pehle aata hai. | focus: 2
step: 4. get | Agar phone book hota aur keys Abhishek aur Riya hoti, to walk pehle Abhishek phir Riya deta, spelling ke order mein. | focus: 3
:::

`TreeMap` bhi `Map` hai. `put` aur `get` uspe bhi hain. Farak yeh hai ki keys sorted rehti hain. String keys hon to walk A se Z ki taraf jaata hai. Integer keys hon to chhota number pehle aata hai. Agar phone book `TreeMap` hota aur keys Abhishek aur Riya hoti, to walk pehle Abhishek phir Riya deta, spelling ke order mein. `HashMap` yeh order nahi maanta.

`TreeMap` tab lo jab sorted keys us collection ki pehchan hon. Ek screen jo names hamesha A se Z dikhati hai. Ek table jispe aap hamesha sabse chhoti key ya sabse badi key poochte ho. `firstKey` aur `lastKey` wahi dete hain, jab map khaali na ho. Ek baar print karna ho aur phir order bhoolna ho, to list ko sort kar lena kaafi hai. Sirf lookup chahiye, order nahi, to `HashMap` kaafi hai. Phone number dhoondhna `HashMap` ka kaam hai. Naam hamesha sorted rakhna `TreeMap` ka kaam ho sakta hai.

Insertion order alag cheez hai. Woh sorted order nahi hai. Jo pehle `put` hua woh pehle dikhe, yeh `LinkedHashMap` karta hai. Is chapter ke programs use nahi karte. Naam yaad rakho taaki `HashMap` ko majboor karke order na mangao. Teen options seedhe hain. Order se matlab nahi: `HashMap`. Jis order mein daala usi order mein chahiye: `LinkedHashMap`. Keys sorted chahiye: `TreeMap`.

`TreeMap` ki key comparable honi chahiye, ya aap constructor mein comparator dete ho. `String` aur `Integer` comparable hain. `TreeMap` null key nahi leta. `put(null, "90000")` uspe `NullPointerException` dega. `HashMap` ek null key rakh leta hai. Is phone book mein null key hai hi nahi. Dono classes ko ek mat samajhna jab key missing ki jagah key null ho.

`TreeMap` har `put` pe keys ko jagah deta rehta hai, isliye plain lookup se thoda zyada kaam karta hai. Jab tak aapko sorted walk nahi chahiye, `HashMap` pe raho. Jab chahiye, tab `TreeMap` choose karo, `"kyunki map hai"` isliye nahi.

## Summary

- **1. Key and value.** Jagah ka number hota hai: 0, phir 1, phir 2.
- **2. HashMap habits.** Same key pe doosri baar `put` karoge to purani value hatt jaati hai.
- **3. Walking the map.** Kabhi aapko har pair dekhna hota hai, ek jaani hui key nahi.
- same key pe naya put purani value hata deta hai, aur HashMap ko seedha print mat karna, uska order pakka nahi hota.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. Phone book mein `put` teen baar hota hai aur `size` 2 kyun hai?

:::answer
**Jawab:** Teen `put` ke baad size `2` hai kyunki map rows ko key se ginti hai, call se nahi. Pehla `put` nayi key `Abhishek` banata hai. Doosra nayi key `Riya` banata hai. Teesra `put` wahi `Abhishek` key pe value badal deta hai. Nayi row nahi banti, isliye size nahi badhti.

`put` list ke `add` jaisa hamesha naya item nahi hai. Nayi key add hai. Purani key replace hai.

1. `put("Abhishek", "90000")` size `1` karta hai.
2. `put("Riya", "80000")` size `2` karta hai.
3. `put("Abhishek", "91111")` size `2` pe chhod deta hai. Pehli line `2`.
4. `containsKey("Abhishek")` true hai. Key gayab nahi hui, value badli.
5. `containsKey("Riya")` true hai. Beech wali key apni jagah hai.

`size()` se yeh farak dikhta hai. Add pe size badhti hai. Replace pe size wahi rehti hai.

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

**Edges:** Khali map ka size `0` hai. Ek hi `put` size `1` karta hai. Doosri baar bilkul wahi key aur wahi value ho to size phir bhi nahi badhti. `null` key `HashMap` mein ek baar reh sakti hai. Doosri `null` key replace hai, nayi row nahi. `TreeMap` null key nahi leta.
:::

2. `get("Abhishek")` 90000 kyun nahi deta? Riya ki value map mein rehti hai ya hatt jaati hai?

:::answer
**Jawab:** `get("Abhishek")` `90000` nahi deta kyunki teesra `put` usi key pe `91111` likh chuka hai. Purana number kahin save nahi hota. Riya ki value map mein rehti hai. Uski key alag hai, isliye Abhishek wala replace use nahi chhedta.

1. Pehla `put` Abhishek ko `90000` deta hai.
2. Riya ko `80000` milta hai. Yeh doosri key hai.
3. Teesra `put` Abhishek ki value `91111` kar deta hai. `90000` hatt jaata hai.
4. `get("Abhishek")` jo last likha gaya wahi deta hai. Pehli line `91111`.
5. `get("Riya")` `80000` hai. Doosri line `80000`. Size ab bhi `2` hai, teesri line.

Dono numbers chahiye hon to value ek list honi chahiye, ya do alag keys. Is program ki value ek `String` hai, isliye last `put` jeetta hai.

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

**Edges:** Key ho hi na, jaise Aman, to `get` null deta hai. Yeh `90000` wala masla nahi hai. Ek hi put ke baad `get` wahi pehli value deta hai. Khali string key `""` alag key hai, `Abhishek` se nahi milti. Doosri baar same number `91111` likho to `get` phir `91111` hi rahega.
:::

3. Aman ke liye `getOrDefault` `missing` kyun likhta hai? Seedha `get("Aman")` kya lautata?

:::answer
**Jawab:** Aman ke liye `getOrDefault` `missing` likhta hai kyunki woh key kabhi `put` nahi hui. Method doosra argument tab deta hai jab key absent ho. Seedha `get("Aman")` `null` lautata hai. `println` us null ko word `null` bana kar dikha deta hai. Crash tab hota hai jab us result pe method call kar do.

1. Book mein sirf `Abhishek` aur `Riya` hain. Aman ki row nahi hai.
2. `getOrDefault("Aman", "missing")` andar dekhta hai: key absent hai. Woh `"missing"` return karta hai. Pehli line `missing`.
3. `get("Aman")` koi value nahi paata aur `null` return karta hai.
4. `String.valueOf` us null ko text `null` banata hai. Doosri line `null`.
5. `null.length()` likhoge to `NullPointerException` aayegi. Print khud safe hai. Agli method call safe nahi.

Default tabhi milta hai jab key gayab ho. Value jaan ke null ho to agla sawal hai.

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

**Edges:** Khali map pe har naam missing hai, default hi milta hai. Ek hi key Aman ho aur value `"90000"` ho to `getOrDefault` default nahi deta, value deta hai. `containsKey("Aman")` abhi false hai. Key null ho to `HashMap` use ek key ki tarah rakh sakta hai. Missing aur null value ko `get` akela alag nahi kar pata.
:::

4. Key maujood ho aur value `null` ho, to `getOrDefault` default kyun nahi deta?

:::answer
**Jawab:** Key maujood ho aur value `null` ho, to `getOrDefault` default nahi deta. Woh `null` hi deta hai. Rule yeh hai: pehle mapping dekho. Mapping hai, chahe value null ho, to result wahi value hai. Default tab aata hai jab key hai hi nahi.

1. `put("Aman", null)` key ko book mein daalta hai. Value jaan ke null hai.
2. `getOrDefault("Aman", "missing")` key paata hai. Woh `"missing"` pe jaata hi nahi. Pehli line `null`.
3. `containsKey("Aman")` true hai. Doosri line `true`. Key hai, yeh `get` se alag sawal hai.
4. `remove("Aman")` mapping hata deta hai.
5. Ab key absent hai. `getOrDefault` `"missing"` deta hai. Teesri line `missing`.

`get` akela null pe yeh nahi batata ki key thi ya nahi. `containsKey` woh sawal poochta hai.

```java NullValueAnswer.java run
import java.util.HashMap;
import java.util.Map;

public class NullValueAnswer {
    public static void main(String[] args) {
        // a stored null is a real mapping, so the default stays unused
        Map<String, String> book = new HashMap<>();
        book.put("Aman", null);
        System.out.println(String.valueOf(book.getOrDefault("Aman", "missing")));
        System.out.println(book.containsKey("Aman"));
        book.remove("Aman");
        System.out.println(book.getOrDefault("Aman", "missing"));
    }
}
```

**Expected output**

```output
null
true
missing
```

**Edges:** Khali map pe `getOrDefault` seedha default deta hai, `containsKey` false hota hai. Ek hi non-null value ho to wahi print hota hai. Doosri baar `put("Aman", null)` phir se null mapping bana deta hai. `TreeMap` null key pe girta hai. `HashMap` null value ek key pe rakh leta hai.
:::

5. Word count mein pehli `java` ke baad count 1 kyun hota hai, aur doosri `java` ke baad 2?

:::answer
**Jawab:** Pehli `java` ke baad count `1` hota hai kyunki key absent thi, `getOrDefault` ne `0` diya, aur `0 + 1` se `put` ne `1` likha. Doosri `java` ke baad count `2` hota hai kyunki map ab `1` deta hai, `1 + 1` banta hai `2`, aur same key pe naya `put` purani sankhya hata kar `2` likh deta hai.

1. Array `java`, `sql`, `java` hai. Teen words, loop teen baar.
2. Pehli `java`: key nahi hai, default `0`, `put` `1`. Pehli line `java 1`.
3. `sql`: key nahi hai, default `0`, `put` `1`. Doosri line `sql 1`.
4. Doosri `java`: `getOrDefault` ab default nahi, stored `1` deta hai. `1 + 1` hai `2`.
5. `put("java", 2)` replace hai. Size nahi badhti. Teesri line `java 2`.

`get` seedha use karte to pehli baar null aata, aur `null + 1` compile nahi hota jab tak unbox crash na kare. Default `0` wahi crash rokta hai.

```java MapCountAnswer.java run
import java.util.HashMap;
import java.util.Map;

public class MapCountAnswer {
    public static void main(String[] args) {
        // an absent word starts at 0, then each repeat adds one
        String[] words = {"java", "sql", "java"};
        Map<String, Integer> counts = new HashMap<>();
        for (String word : words) {
            counts.put(word, counts.getOrDefault(word, 0) + 1);
            System.out.println(word + " " + counts.get(word));
        }
    }
}
```

**Expected output**

```output
java 1
sql 1
java 2
```

**Edges:** Khali array pe loop ek baar bhi nahi chalta, koi line nahi chhapti. Ek hi word `java` ho to output sirf `java 1` hai. Doosri alag spelling, jaise `Java` bade J se, nayi key hai, kyunki `String` match case-sensitive hai. `null` word `HashMap` ki key ban sakta hai, par `getOrDefault` se pehle us array entry ko check karo.
:::

6. `HashMap` ko seedha print karna is chapter ke run program mein kyun nahi hai? Sorted keys chahiye to kaun si map loge?

:::answer
**Jawab:** Is chapter ka run program `HashMap` ko seedha print nahi karta kyunki `HashMap` ke walk ka order wada nahi hai. Aaj ki line kal doosri ho sakti hai. Programs size aur jaani hui keys `get` se nikalte hain. Sorted keys chahiye to `TreeMap` lo. `String` keys A se Z ki taraf chalti hain.

1. `entrySet` har item ko ek pair banata hai. `getKey()` naam deta hai, `getValue()` number.
2. `HashMap` pe us loop ka print expected output nahi ban sakta, kyunki order fixed nahi.
3. Yahan map `TreeMap` hai. `put("Riya", "80000")` pehle hota hai, phir Abhishek.
4. Walk insertion order nahi dekhti. Woh key ka sort dekhti hai. `Abhishek` `Riya` se pehle aata hai.
5. Pehli line `Abhishek 91111`. Doosri line `Riya 80000`.

`LinkedHashMap` teesra rasta hai: jis order mein `put` hua. Sorted aur insertion order alag cheezein hain.

```java SortedKeysAnswer.java run
import java.util.Map;
import java.util.TreeMap;

public class SortedKeysAnswer {
    public static void main(String[] args) {
        // TreeMap walks keys in sorted order even if Riya was put first
        TreeMap<String, String> book = new TreeMap<>();
        book.put("Riya", "80000");
        book.put("Abhishek", "91111");
        for (Map.Entry<String, String> row : book.entrySet()) {
            System.out.println(row.getKey() + " " + row.getValue());
        }
    }
}
```

**Expected output**

```output
Abhishek 91111
Riya 80000
```

**Edges:** Khali `TreeMap` pe `firstKey()` `NoSuchElementException` deta hai. Ek hi key ho to walk ek hi line chapti hai. `put(null, "90000")` `TreeMap` pe `NullPointerException` hai. `HashMap` ek null key rakh leta hai. Doosri baar same key value replace karti hai, sort us key ko do baar nahi dikhata.
:::

## Assignment

Ek chhoti kirana list banao, apne naam ki file mein. Teen items `HashMap` mein daalo: aata, chawal, aur tel. Price aap khud choose karo, `Integer` value rakho. Phir aata ki price doosri baar `put` karke badal do. Teen cheezein print karo, isi order mein: map ka size, aata ki nayi price, aur ek item jo map mein hai hi nahi uske liye `getOrDefault` se koi saaf default jaise `not stocked`. Poora map `println` mat karna.

Doosri file mein teen words ki array lo. Ek word do baar aaye, jaise revision list mein `java` do baar aaya tha. `getOrDefault` se count badhao. Ant mein sirf un do words ko `get` se print karo jinhe aap naam se jaante ho. Pehle paper pe likho har `put` ke baad count kya hoga, phir program chalao aur lines match karo.

Dono files ka naam public class se match hona chahiye. `main` ka shape wahi rakho jo pichhle chapters mein hai. Keys `String` rakho. Price ya count ko `String` mat banao. Bonus: `containsKey` se aata ke liye true print karo aur ek missing key ke liye false. Map ko poora print karke order guess mat karna.

## Q&A

:::qa
HashMap aur ArrayList mein farak kya hai?
---
ArrayList index se chalti hai. Pehli jagah 0 hai, uske baad 1. Same value do jagah ho sakti hai, aur `add` hamesha ek naya item lagata hai. HashMap key se chalti hai. Key naam hai, value uske saath ka data. Same key do baar nahi rehti.

Interview mein ek line kaafi hai: list position rakhti hai, map pair rakhta hai. Phone number dhoondhna map ka kaam hai. Bills ki line jisme order index se hai, list ka kaam hai. Dono ko `get` se mat milao. List ka `get` index maangta hai. Map ka `get` key maangta hai.
:::

:::qa
Same key pe put dobara karne se kya hota hai?
---
Purani value hatt jaati hai aur nayi value usi key pe baith jaati hai. Size nahi badhta. Phone book mein Abhishek pehle 90000 hai, phir 91111. `size` 2 rehta hai kyunki Riya alag key hai aur Abhishek ek hi key hai.

Agar aapko purana number bhi chahiye, to value ko ek `String` mat rakho. Value ek list ho sakti hai jisme dono numbers hon. Is chapter ka program ek value rakhta hai, isliye last `put` jeetta hai. `put` ko `add` mat samajhna. Nayi key pe woh add hai. Purani key pe woh replace hai.
:::

:::qa
get aur getOrDefault mein farak kya hai?
---
`get` missing key pe `null` deta hai. `getOrDefault` missing key pe woh value deta hai jo aap default kehte ho. Phone book mein Aman ke liye default `missing` hai, isliye teesri line wahi hai. Agar key maujood hai, to dono methods wahi stored value dete hain.

Dhyaan yeh hai ki stored value khud `null` ho sakti hai. Us case mein `getOrDefault` default nahi deta, `null` deta hai, kyunki key absent nahi hai. Jab value kabhi null nahi hoti, jaise word count ka number, tab `getOrDefault(word, 0)` missing ko 0 bana deta hai aur `+ 1` safe rehta hai.
:::

:::qa
HashMap ko seedha print karna theek kyun nahi maana jaata?
---
`HashMap` keys ko ek andar ke structure mein rakhta hai jiska walk order A se Z nahi hota aur insertion order bhi nahi hota. Aaj `println(book)` ek order dikha sakta hai. Doosri machine ya doosra run doosra order dikha sakta hai. Lesson ka expected output tab pakka nahi rehta.

Jo value chahiye use `get` se lo. Har pair dekhna ho to `entrySet` se chalo, aur print tab karo jab aapne order wala map choose kiya ho. Sorted keys ke liye `TreeMap` hai. Daalne ke order ke liye `LinkedHashMap` hai. `HashMap` tab hai jab order se matlab nahi.
:::

:::qa
entrySet se map kaise walk karte hain?
---
`entrySet` har pair ko ek entry banata hai. Loop mein `getKey` key deta hai aur `getValue` value. Phone book ho to naam aur number ek saath milte hain. `keySet` sirf keys deta hai, phir alag se `get` karna padta hai. Jab key aur value dono chahiye, `entrySet` seedha hai.

Walk ka order `HashMap` pe lesson ke output jaisa fix mat maano. Loop sahi hai. Uske print ki lines ko expected output mat banao jab tak map `TreeMap` ya `LinkedHashMap` na ho. Is chapter ke run programs jaani hui keys `get` se print karte hain.
:::

:::qa
TreeMap kab choose karoge aur HashMap kab?
---
`HashMap` tab jab kaam yeh ho: is key ki value kya hai. Phone lookup, word count, id se naam. Order ki zaroorat nahi. `TreeMap` tab jab keys ka sorted hona collection ka hissa ho. Naam hamesha A se Z, ya number keys pehle chhoti phir badi. `firstKey` aur `lastKey` usi sorted map pe samajh aate hain.

`TreeMap` null key nahi leta. `HashMap` ek null key rakh sakta hai. Keys `String` hon to `TreeMap` unhe spelling se rakhta hai. Ek baar ki list sort karni ho to poori map ko `TreeMap` banana zaroori nahi. Order har `put` ke baad chahiye, tab `TreeMap` sahi choice hai.
:::
