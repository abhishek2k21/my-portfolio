---
title: Hashing
slug: hashing
section: dsa
description: Two sum with a map, the first unique character, aur hash collisions.
tags: [hashmap, two-sum, frequency]
---

## Introduction

Array mein ek number dhoondhna ho to aap shuru se end tak chal sakte ho. Woh chalna sahi hai. Woh har baar shuru se hota hai jab aap naya sawal poochte ho. Hash is dohrane ko yaad se badal deta hai. Jo cheez ek baar dekh li, use ek key bana do. Agli baar key poocho. Map kehta hai yeh key hai ya nahi, aur uske saath jo value rakhi thi woh bhi de deta hai. Java mein yeh kaam `HashMap` karta hai. Aap hash function khud nahi likhte. Aap `put`, `get`, aur `containsKey` use karte ho.

Is chapter mein teen sawal hain. Two sum mein number ko index se kaise yaad rakhte hain, aur partner pehle aa chuka hai ya nahi, yeh kaise poochte hain? Ek string mein har character ki frequency ginne ke baad pehla unique character kaise milta hai? Tez lookup ke badle extra memory kyun dete hain, aur map ko seedha print kyun nahi karte?

Pehla array `2, 7, 11, 15` hai aur target `9` hai. `2 + 7` hai. Unke indexes `0` aur `1` hain. Program `0,1` print karta hai, values nahi. Doosra array `1, 2, 3` hai aur target `7` hai. Koi do alag numbers `7` nahi banate, isliye program `none` print karta hai. String `aabbc` mein `a` do baar hai, `b` do baar hai, aur `c` ek baar hai. Left se pehla unique character `c` hai. Program wahi ek character print karta hai.

Map ki key aur map ki value alag shabd hain array ki value se. Two sum mein map ki key array ka number hai, aur map ki value us number ka index hai. "Value" dono jagah hai. Padhte waqt yeh alag rakho, warna aap index ko number samajh loge aur number ko index. Programs map ko `println` nahi karte. Woh indexes ki string banate hain, ya ek character print karte hain. `HashMap` ka andar ka order har run pe wahi rahe, yeh wada nahi hai.

## 1. Remember what you saw

:::company
name: Swiggy
hi: Ek system jaise Swiggy restaurant id ko HashMap mein rakh kar partner id seedha poochh sakta hai. Yeh Swiggy ka internal id nahi hai.
en: A system like Swiggy could store a restaurant id in a HashMap and ask whether the partner id was already seen. This is not Swiggy's internal id.
:::

:::steps
title: Restaurant id already seen
subtitle: Jaise Swiggy restaurant id HashMap se dhoondhe
nodes: put 2 at 0 | need 7 | return 0,1
captions: key 2 | lookup | indexes
pill: ok | found
step: 1. Pehla number | 2 index 0 pe store hota hai, need 7 map mein nahi | focus: 1
step: 2. Partner milta hai | 7 ka need 2 hai, map purana index 0 de deta hai | focus: 1
step: 3. put 2 at 0 | Yeh node put 2 at 0 hai. Picture mein iska kaam key 2 hai. | focus: 0
step: 4. return 0,1 | Yeh node return 0,1 hai. Picture mein iska kaam indexes hai. | focus: 2
:::

Two sum ka sawal yeh hai: do alag indexes dhoondo jinpe numbers ka sum target ho. Array sorted hai, yeh wada nahi hai. Isliye dono ends wale pointers yahan seedha nahi chalenge. Map original order mein yaad rakhta hai.

### 1.1 Key to index

:::steps
title: Key to index
subtitle: Jaise Key to index ko chhote example se trace karo
nodes: seen | Map<Integer, Integer> | 2 | 0
captions: shuru | check | result | edge
pill: ok | trace
step: 1. seen | Key woh number hai jo aap pehle hi dekh chuke ho. | focus: 0
step: 2. Map<Integer, Integer> | Value us number ka index hai. | focus: 1
step: 3. 2 | index pe hai to map mein key aur value hai. | focus: 2
step: 4. 0 | Baad mein koi partner maange to haan kehta hai aur index de deta hai. | focus: 3
:::

`seen` ek `Map<Integer, Integer>` hai. Key woh number hai jo aap pehle hi dekh chuke ho. Value us number ka index hai. `2` index `0` pe hai to map mein key `2` aur value `0` hai. Baad mein koi partner `2` maange to `containsKey` haan kehta hai aur `get` index `0` de deta hai. Aap array ko phir se shuru se nahi chalate.

Loop left se right hai. Current index `i` hai aur current number `a[i]` hai. Jo partner chahiye woh `target - a[i]` hai. Ise `need` kehte hain. `need` map mein pehle se ho to pair mil gaya. Map wali value purana index hai. `i` naya index hai. Method in dono ko comma se jod kar string bana deta hai. Space nahi hai. Isliye print `0,1` hai, `0, 1` nahi.

`put` check ke baad hota hai. Pehle poocho, phir current number ko map mein daalo. Ulta karoge to current number khud ko dhoondh lega. Socho array mein sirf `5` ho aur target `10` ho. `need` bhi `5` hai. Agar aap pehle `put` kar do aur phir poocho, to map kehta hai `5` mil gaya, aur woh isi index ka `5` hai. Do alag jagah nahi thi. Check pehle ho to map mein abhi `5` nahi hai, pair nahi milta, phir `5` store hota hai. Loop khatam, answer `none`. Yeh case is file ka print nahi hai. Yeh line ki order ka reason hai.

Do alag `5` hon aur target `10` ho, to pehla `5` check ke baad store hota hai. Doosra `5` check pe pehle wale ko dhoondh leta hai. Dono indexes alag hain. Pair sach hai. Isliye "pehle check, phir put" same index ko rokti hai aur do copies ko nahi rokti. Is chapter ke samples mein repeat number nahi hai. Rule phir bhi code mein dikh raha hai.

### 1.2 Two sum

Pehli call `2, 7, 11, 15` hai, target `9`. `i = 0`, number `2`, `need` `7`. Map khali hai. `7` nahi milta. `2` ko index `0` ke saath store karo. `i = 1`, number `7`, `need` `2`. `2` map mein hai, index `0`. Method `0` aur `1` ko jod kar `0,1` return kar deta hai. `11` aur `15` is call mein store hi nahi hote, kyunki pair mil chuka hai. `main` yeh string print karta hai.

Chhota index pehle isliye aata hai kyunki pehle wala number pehle store hua tha aur `i` baad wala index hai. Array `7, 2` hota aur target `9` hota to pehle `7` store hota, phir `2` use dhoondh leta, aur string phir bhi pehle purana index aur phir naya index hoti. Is file ka array `2` se shuru hota hai, isliye `0,1` hai. Values `2` aur `7` print nahi hoti. Sawal jagah ka hai.

Doosri call `1, 2, 3` hai, target `7`. `i = 0`, number `1`, `need` `6`. `6` nahi hai. `1` index `0` pe store. `i = 1`, number `2`, `need` `5`. `5` nahi hai. `2` index `1` pe store. `i = 2`, number `3`, `need` `4`. `4` nahi hai. `3` index `2` pe store. Loop khatam. Method `none` return karta hai. Yeh `null` nahi hai aur `-1` bhi nahi hai. Yeh wohi word hai jo `println` doosri line pe likhta hai.

`1 + 2 + 3` teen numbers ka sum hai. Sawal do numbers ka hai. `1 + 2` sirf `3` hai, `1 + 3` sirf `4` hai, `2 + 3` sirf `5` hai. Koi jodi `7` nahi hai, isliye `none` sahi hai. Map mein end tak teen keys hain. Unhe print karne ki zaroorat nahi, kyunki answer "koi pair nahi" hai. Keys kis order mein andar padi hain, usse `none` nahi badalta.

```java TwoSum.java run
import java.util.HashMap;
import java.util.Map;
public class TwoSum {
    static String find(int[] a, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < a.length; i++) {
            int need = target - a[i];
            if (seen.containsKey(need)) return seen.get(need) + "," + i;
            seen.put(a[i], i);
        }
        return "none";
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(find(new int[]{2, 7, 11, 15}, 9));
        System.out.println(find(new int[]{1, 2, 3}, 7));
    }
}
```

**Expected output**

```output
0,1
none
```

Pehli line indexes hain. `2` aur `7` index `0` aur `1` pe hain, aur unka sum `9` hai. Comma ke baad space nahi hai, kyunki code `","` jodta hai. Doosri line `none` hai. `1, 2, 3` mein `7` ka koi pair nahi hai. Map khud print nahi hua. Agar `println(seen)` laga doge to line ka order JDK ke hisaab se badal sakta hai, aur expected output pakka nahi rehta.

## 2. Count then scan

:::company
name: Swiggy
hi: Ek system jaise Swiggy pehle har restaurant id ki ginti HashMap mein kare, phir pehli id chune jo ek baar aayi. Yeh Swiggy ka asli count nahi hai.
en: A system like Swiggy could count each restaurant id in a HashMap, then scan in order for the first id that appears once. This is not a real Swiggy count.
:::

:::steps
title: First id that appears once
subtitle: Jaise Swiggy pehle count kare phir left se scan
nodes: a x2 | b x2 | c x1
captions: skip | skip | first unique
pill: ok | answer c
step: 1. Poori ginti | a do baar, b do baar, c ek baar, pehli scan answer nahi chunti | focus: 0
step: 2. String ka order | left se a aur b chhodo, pehla count 1 wala letter c hai | focus: 1
step: 3. c x1 | Yeh node c x1 hai. Picture mein iska kaam first unique hai. | focus: 2
:::

Unique character ka sawal two sum se alag hai. Yahan partner nahi dhoondh rahe. Yahan ginna hai ki har letter kitni baar aaya, phir left se woh pehla letter chunna hai jo sirf ek baar aaya.

### 2.1 Frequency

:::steps
title: Frequency
subtitle: Jaise Frequency ko chhote example se trace karo
nodes: count | Map<Character, Integer> | aabbc | a
captions: shuru | check | result | edge
pill: ok | trace
step: 1. count | Value us character ki ginti hai. | focus: 0
step: 2. Map<Character, Integer> | se count hota hai, aur use likh deta hai. | focus: 1
step: 3. aabbc | Ab key maujood hai, purana count hai, naya count hai. | focus: 2
step: 4. a | Same key pe naya purani value ki jagah aa jaata hai. | focus: 3
:::

`count` ek `Map<Character, Integer>` hai. Key character hai. Value us character ki ginti hai. String `aabbc` hai. Pehla `a` aata hai. Map mein `a` nahi hai. `getOrDefault(c, 0)` missing key pe `0` deta hai. `0 + 1` se count `1` hota hai, aur `put` use likh deta hai. Doosra `a` aata hai. Ab key maujood hai, purana count `1` hai, naya count `2` hai. Same key pe naya `put` purani value ki jagah aa jaata hai. Yeh overwrite hi ginti badhati hai.

`b` pe wahi hota hai. Pehli baar `1`, doosri baar `2`. `c` ek hi baar aata hai, isliye uski value `1` rehti hai. Loop ke baad map mein teen keys hain: `a` ki `2`, `b` ki `2`, `c` ki `1`. Itna pehli scan ka kaam hai. Is scan mein answer decide nahi hota. Pehle `a` ko dekhte waqt aapko nahi pata ki aage ek aur `a` hai. Use unique bol dena jaldi hai.

`get` missing key pe `null` deta hai. `null` pe `+ 1` karoge to woh number nahi hai, program crash karega. `getOrDefault` us missing key ko `0` maan leta hai, jab aap yeh jaante ho ki count kabhi jaan ke `null` store nahi ho raha. Is program mein har value ek `int` count hai. Pehli baar `0 + 1`, uske baad purana count `+ 1`. `char` jab map ki key banta hai tab `Character` ban jaata hai, aur count `Integer` hai. Is line mein aapko alag se box karne ki zaroorat nahi. Java woh conversion kar leti hai.

Ek hi scan mein "pehla unique" tab nikalta jab aap aage ka poora hisa pehle se jaante. Aap nahi jaante. Isliye ginti poori honi chahiye. Set sirf itna kehta hai ki letter pehle dikha ya nahi. Woh yeh nahi batata ki baad mein woh letter cancel hoga. Count cancel ko number se dikhata hai: `2` ka matlab unique nahi, `1` ka matlab unique hai.

### 2.2 First unique

Doosra loop phir string pe left se chalta hai, map ki keys pe nahi. Index `0` pe `a` hai, count `2`, chhodo. Index `1` pe phir `a`, count `2`, chhodo. Index `2` pe `b`, count `2`, chhodo. Index `3` pe phir `b`, count `2`, chhodo. Index `4` pe `c`, count `1`. Yahi pehla unique hai. `answer` us character pe set hota hai aur `break` loop ko rok deta hai. Baaki string dekhne ki zaroorat nahi, kyunki "pehla" mil chuka hai.

`answer` shuru mein `'?'` hai. Yeh placeholder hai. Agar poori string mein har letter do ya usse zyada baar aaya ho, to doosra loop `answer` ko badalta hi nahi, aur `println` `?` likh deta hai. `aabb` aisi string hoti. Is file ki string `aabbc` hai, isliye `c` milta hai aur `?` output mein nahi aata. Placeholder isliye hai taaki variable bina value ke na reh jaye. `char` ko `null` nahi de sakte.

Map ko iterate karke "pehla" mat chuno. `HashMap` keys ko string ke order mein nahi ghumata. Aaj `c` pehle aa jaye aur kal `a` pehle. `a` unique hai bhi nahi, lekin order ka wada hi nahi hai. Doosra loop string ka order pakadta hai. Index `0` se start hai, isliye jo unique sabse left hai wahi jeetta hai. `c` is string mein aakhri bhi hai aur pehla unique bhi, kyunki usse pehle ke letters repeat ho chuke hain.

```java FirstUnique.java run
import java.util.HashMap;
import java.util.Map;
public class FirstUnique {
    public static void main(String[] args) {
        // lesson sample
        String s = "aabbc";
        Map<Character, Integer> count = new HashMap<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            count.put(c, count.getOrDefault(c, 0) + 1);
        }
        char answer = '?';
        for (int i = 0; i < s.length(); i++) {
            if (count.get(s.charAt(i)) == 1) {
                answer = s.charAt(i);
                break;
            }
        }
        System.out.println(answer);
    }
}
```

**Expected output**

```output
c
```

Ek character hai, quotes ke bina. String `aabbc` mein `a` do baar hai, `b` do baar hai, aur `c` ek baar hai. Left se pehla letter jiska count `1` hai, woh `c` hai. Map print nahi hua. `?` bhi print nahi hua, kyunki unique letter mil gaya.

## 3. The trade

:::company
name: Swiggy
hi: Ek system jaise Swiggy HashMap se tez restaurant-id lookup le aur uske badle extra memory de. Yeh Swiggy ka server size nahi hai.
en: A system like Swiggy could trade extra memory for a fast restaurant-id lookup in a HashMap. This is not a claim about Swiggy's servers.
:::

:::steps
title: Fast lookup, extra memory
subtitle: Jaise Swiggy ki HashMap restaurant-id lookup
nodes: Key | HashMap | Hit
captions: partner id | stored ids | no rescan
pill: ok | trade
step: 1. Key poocho | need map mein hai ya nahi, array dubara scan nahi | focus: 0
step: 2. Extra jagah | jitne ids dekh chuke ho, unki entries map mein baith sakti hain | focus: 1
step: 3. Hit | Yeh node Hit hai. Picture mein iska kaam no rescan hai. | focus: 2
:::

Map tez isliye lagta hai kyunki aap poori list dubara nahi chalte. Us tez ke badle jagah lagti hai. Jagah aur order dono ki seema jaan lo, tab hash choose karo.

### 3.1 Fast lookup

:::steps
title: Fast lookup
subtitle: Jaise Fast lookup ko chhote example se trace karo
nodes: need | containsKey | get | HashMap
captions: shuru | check | result | edge
pill: ok | trace
step: 1. need | Two sum bina map ke bhi ban jaata hai. | focus: 0
step: 2. containsKey | Bahar wala index ek number pakde, andar wala uske right ko dekhe, sum target se milao. | focus: 1
step: 3. get | Char numbers pe yeh theek hai. | focus: 2
step: 4. HashMap | Har naya number purane numbers se compare hota hai. | focus: 3
:::

Two sum bina map ke bhi ban jaata hai. Bahar wala index ek number pakde, andar wala uske right ko dekhe, sum target se milao. Char numbers pe yeh theek hai. Har naya number purane numbers se compare hota hai. Lambi array pe yahi compare tez badhte hain. Map wala tarika har index pe ek `need` poochta hai. `containsKey` aur `get` us key ko dhoondhte hain. Aap partner ko array mein khud scan nahi karte. Java `HashMap` andar hash use karta hai, phir `equals` se key confirm karta hai. Integer key pe yeh kaam class pehle se karti hai. Aapko apna hash likhne ki zaroorat is chapter mein nahi hai.

"Tez" ka matlab yeh nahi ki ek line ka code hamesha chhoti list pe tez dikhega. `2, 7, 11, 15` pe nested loop bhi turant `0,1` nikaal leta. Farq us din dikhta hai jab array lambi ho aur aap har number ka partner baar baar shuru se dhoondh rahe ho. Pattern yeh hai: exact key chahiye, order nahi chahiye, to map fit hai. Two sum mein partner exact number hai, `target - a[i]`. Isliye hash fit hai.

Hash sorted order nahi deta. Aap map se "is number se agla bada number" seedha nahi maang sakte. Woh sawal order ka hai. Stack wala next greater baad mein aata hai, kyunki wahan "agla bada" chahiye, exact partner nahi. Yahan `9` ke liye `2` ka partner exactly `7` hai. Exact sawal hash ka hai. Galat sawal pe hash lagane se code chhote naam ka ban jaata hai aur jawab galat rehta hai.

### 3.2 Extra memory

Map extra jagah leta hai. Two sum mein jitne numbers aap dekh chuke ho, unki entries map mein baith sakti hain, jab tak pair mil kar return na ho jaye. Pehli call jaldi return ho jaati hai, isliye `11` aur `15` store nahi hote. Doosri call mein teeno numbers store hote hain, kyunki pair milta hi nahi. Nested loops ke paas array ke ilawa kuch variables hote hain. Woh extra jagah bachate hain aur compare zyada karte hain. Map compare bachata hai aur jagah leta hai. Interview mein yahi trade bolo: ek walk, extra memory mein dekhe hue numbers.

Frequency wale program mein extra jagah alag shape mein hai. Map mein har alag character ek entry hai, poori string ki copy nahi. `aabbc` mein teen entries hain, paanch characters ke liye. Doosri scan nayi memory nahi banati. Woh purani ginti padhti hai aur string ka order use karti hai. Yahan bhi trade hai. Ek scan kaam nahi karti, kyunki ginti baad mein badal sakti hai. Do scans aur ek chhota map milkar pehla unique nikalte hain.

Map ko `System.out.println` mat dena. Order stable nahi hai. Test us line pe fail ho sakta hai bina aapke logic ke galat hue. Jo jawab chahiye, use khud banao. Two sum mein woh jawab do indexes ki string hai. First unique mein woh jawab ek `char` hai. Dono programs wahi print karte hain. Debug karte waqt bhi map ka poora dump expected output mat banao. Ek key `get` karke dekho. Woh line aapke control mein hai.

> Yaad rakho: HashMap ko seedha print mat karna, order stable nahi hota. Two sum pehle partner dhoondhta hai, phir current number store karta hai, aur indexes `0,1` ki tarah print karta hai. First unique pehle ginti poori karta hai, phir string ke order mein pehla count `1` chunta hai.

## 4. Collisions, load factor, and resize

:::company
name: IRCTC
hi: Ek system jaise IRCTC ek PNR ko chhote bucket number mein badal sakta hai, aur do PNR ek hi bucket mein ja sakte hain. Yeh IRCTC ka private hash nahi hai.
en: A system like IRCTC could turn a PNR into a small bucket number, and two PNRs can land in the same bucket. This is not IRCTC's private hash.
:::

:::steps
title: Two keys, one bucket
subtitle: Jaise IRCTC do PNR ko ek bucket mein rakhe
nodes: Key 1 | Key 5 | Probe 2 | Size 8
captions: bucket 1 | same bucket | next free slot | after resize
pill: ok | load 0.75
step: 1. Key 1 | 1 % 4 bucket 1 hai | focus: 0
step: 2. Key 5 and 9 | Dono bhi bucket 1 mein girte hain, chain length 3 | focus: 1
step: 3. Open address | Slot 1 bhara hai, 5 agle khali slot 2 pe jaata hai | focus: 2
step: 4. Resize | 4 entries se pehle capacity 4 se 8 ho jaati hai | focus: 3
:::

Hash ka wada yeh nahi hai ki har key ka bucket alag hoga. Bucket kam hain, keys zyada ho sakti hain. Jab do keys ek hi bucket maangein, use collision kehte hain. Collision error nahi hai. Use sambhalne ke do seedhe tareeke hain: chaining, aur open addressing.

### 4.1 Chaining and open addressing

:::steps
title: Chaining and open addressing
subtitle: Jaise Chaining and open addressing ko chhote example se trace karo
nodes: 4 | key % 4 | 1 | 5
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 4 | Chhote table ki length rakho. | focus: 0
step: 2. key % 4 | Keys , , aur sab dete hain, kyunki , , aur teeno hain. | focus: 1
step: 3. 1 | Teen alag keys, ek bucket. | focus: 2
step: 4. 5 | Chaining mein bucket ek list hai, ek akela slot nahi. | focus: 3
:::

Chhote table ki length `4` rakho. Bucket number `key % 4` hai. Keys `1`, `5`, aur `9` sab `1` dete hain, kyunki `1 % 4`, `5 % 4`, aur `9 % 4` teeno `1` hain. Teen alag keys, ek bucket. Yahi collision hai.

Chaining mein bucket ek list hai, ek akela slot nahi. `1`, phir `5`, phir `9` usi list mein judte hain. Dhoondhne wala code pehle bucket nikalta hai, phir list ke andar `equals` se sahi key pakadta hai. Is sample mein bucket `1` ki lambai `3` hai. Baaki buckets `0` hain. Average mein list chhoti rehti hai jab table bada ho. Worst mein saari keys ek list mein gir sakti hain, aur lookup `O(n)` ho jaata hai. Average `put` aur `get` ko `O(1)` isi liye kehte hain ki achhi hash aur bade table pe list chhoti rehti hai. Woh `O(1)` har bure input ka wada nahi hai.

Open addressing mein list nahi hoti. Har key seedha array ke ek slot mein baithti hai. Agar slot bhara ho, to agla slot dekho. Ise linear probing kehte hain. Sample: pehle key `1` slot `1` pe baith chuki hai. Key `5` bhi slot `1` maangti hai. Slot bhara hai, isliye index `(1 + 1) % 4` yaani `2` dekho. Slot `2` khali hai, `5` wahi baithta hai. Program yahi index `2` print karta hai.

Probe mein ek naya darr hai: delete. Slot ko seedha khali kar doge to baad wali key tak ka rasta toot jaata hai. `5` slot `2` pe isliye pahuncha kyunki slot `1` bhara dikha. Agar `1` ko mitakar slot `1` ko khali mark kar do, agla search `5` ko slot `1` pe ruk kar "nahi mila" keh dega. Isliye open addressing mein delete ko tombstone chahiye, ek nishaan ki "yahan koi tha, aage dekhte raho". Is file mein delete nahi hai. Interview mein tombstone ka naam lo.

Chaining delete seedha hai. List mein se node hatao. Agla bucket nahi toot-ta. Extra memory list ke nodes ki hai. Open addressing extra nodes nahi banati, lekin table jaldi bharne pe probe lambi ho jaati hai. Dono average `O(1)` hain jab load control mein ho. Dono worst `O(n)` hain.

### 4.2 Load factor and how Java's HashMap resizes

:::steps
title: Load factor and how Java's HashMap resizes
subtitle: Jaise Load factor and how Java's HashMap resizes ko chhote example se trace karo
nodes: 3 | 4 | 3 / 4 | 0.75
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 3 | Load factor bhare hue slots aur table ki length ka ratio hai. | focus: 0
step: 2. 4 | keys aur length ka load hai, yaani . | focus: 1
step: 3. 3 / 4 | Java ka default load factor bhi hai. | focus: 2
step: 4. 0.75 | Yeh number HashMap ke public javadoc (https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html) mein likha hai. | focus: 3
:::

Load factor bhare hue slots aur table ki length ka ratio hai. `3` keys aur length `4` ka load `3 / 4` hai, yaani `0.75`. Java `HashMap` ka default load factor bhi `0.75` hai. Yeh number [HashMap ke public javadoc](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/HashMap.html) mein likha hai. Jab entries is ratio se aage badhne wali hon, table bada ho jaata hai.

Is demo ka rule wahi ratio hai, integer mein: agli entry tab resize karti hai jab `(n + 1) * 4 > cap * 3`. `n` hai `3`, `cap` hai `4`. Left `16` hai, right `12` hai. `16 > 12`, isliye capacity `8` ho jaati hai. Program teesri line `8` print karta hai. Double isliye, kyunki `HashMap` ki capacity power of two rehti hai. Nayi table pe har purani key ka bucket dobara nikalta hai. Purane bucket number naye table pe sahi nahi rehte, kyunki `%` ka divisor badal gaya.

Resize `O(n)` kaam hai, kyunki har entry ek baar move hoti hai. Woh har `put` pe nahi hota. Kai `put` ek sasti average cost rakhte hain, aur kabhi-kabhi ek `put` resize ka bill deta hai. Is average ko amortized `O(1)` kehte hain. Amortized ka matlab hai: ek mehngi call ko uske baad ki sasti calls ke saath baant lo. Interview mein "har put O(1) hai" mat kehna jab tak average ya amortized na bolo. Ek bura hash, jaise har key ka `hashCode` zero, chain ko `O(n)` bana deta hai. Java apne andar chaining use karti hai. Yeh file `HashMap` ke private source ko copy nahi karti. Yeh wahi do ideas chhoti ginti pe dikhati hai.

```java CollisionDemo.java run
public class CollisionDemo {
    public static void main(String[] args) {
        // keys 1, 5 and 9 share bucket 1 when the table length is 4
        int size = 4;
        int[] chain = new int[size];
        for (int k : new int[]{1, 5, 9}) chain[k % size]++;
        System.out.println(chain[1]);
        int[] slot = new int[size];
        java.util.Arrays.fill(slot, -1);
        slot[1] = 1;
        int key = 5;
        int i = key % size;
        while (slot[i] != -1) i = (i + 1) % size;
        slot[i] = key;
        System.out.println(i);
        int n = 3;
        int cap = 4;
        if ((n + 1) * 4 > cap * 3) cap = cap * 2;
        System.out.println(cap);
    }
}
```

**Expected output**

```output
3
2
8
```

Pehli line chain ki lambai hai. Doosri line open addressing ka slot hai. Teesri line resize ke baad ki capacity hai. `HashMap` ko `println` mat karna. Uska order stable nahi hota, aur yeh teen numbers uske `toString` se nahi aate. Yeh teen numbers aapke hisaab se aate hain.

> Yaad rakho: collision do keys ka ek bucket hai. Chaining list rakhti hai. Open addressing agla khali slot dhundhti hai, aur delete pe tombstone chahiye. Load factor `0.75` pe table double hota hai. Average `O(1)`, worst `O(n)`, resize amortized.

## Complexity

Two sum `2, 7, 11, 15` target `9` pe har index ek `need` poochta hai aur ek `put` karta hai. Average `HashMap` get aur put `O(1)` hain, isliye poora scan average `O(n)` time hai. Map mein dekhe hue numbers baithte hain, space `O(n)`. Nested scan `O(n^2)` time `O(1)` space hai. `put` se pehle `containsKey` zaroori hai, warna akela `5` target `10` pe jhootha pair ban jaata hai.

`aabbc` ki frequency do scans hai, time `O(n)`. Alag letters `k` hain, yahan `3`, space `O(k)`. Fixed `a` se `z` ho to `26` slots `O(1)` space.

Collision bucket `1` mein `1, 5, 9` ki chain `3` hai. Average chain chhoti hai, lookup `O(1)`. Saari keys ek chain mein hon to lookup `O(n)`. Open addressing agla slot `2` deta hai. Load `0.75` pe capacity `4` se `8` hoti hai. Resize `O(n)` hai, kai puts pe amortized `O(1)`. Public javadoc yahi default likhta hai.

| Kaam | Time | Space | Kyun |
| --- | --- | --- | --- |
| Two sum with a map | `O(n) average` | `O(n)` | Ek scan. Worst hash `O(n)` per lookup. |
| Two sum with loops | `O(n^2)` | `O(1)` | Har jodi. Extra map nahi. |
| Frequency, then scan | `O(n)` | `O(k)` | Do walks. `k` alag keys. Print map ko seedha mat dena. |
| Chaining lookup | `O(1) average, O(n) worst` | `O(n)` | List ke nodes. Load control mein ho to list chhoti. |
| Open addressing | `O(1) average, O(n) worst` | `O(n)` | Probe. Delete pe tombstone, warna aage ki key toot ti hai. |
| Resize at 0.75 | `O(n), amortized O(1)` | `O(n)` | Capacity double. Purane buckets dobara nikalte hain. |

## Interview practice

Neeche public problems hain, isi chapter ke shape ki. Link statement kholta hai. Code se pehle edge case ka naam lo. Company box sirf analogy hai. Yeh naam LeetCode ke public titles hain.

1. [Two Sum](https://leetcode.com/problems/two-sum/). Map average `O(n)`. Same index ko pair mat banana. Do copies of one value allowed hain.
2. [Group Anagrams](https://leetcode.com/problems/group-anagrams/). Count key `O(nk)`. Sort key `O(nk log k)`. Khali string apna group.
3. [Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/). Counts `O(n)`, phir heap `O(n log k)`. Order of ties alag ho sakta hai.
4. [Longest Consecutive Sequence](https://leetcode.com/problems/longest-consecutive-sequence/). Set average `O(n)`. Sirf us number se shuru karo jiska `x - 1` missing ho.
5. [Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/). Prefix sum ki frequency `O(n)`. Zero aur negative prefix ko bhoolna galat count deta hai.
6. [First Unique Character](https://leetcode.com/problems/first-unique-character-in-a-string/). Do scans `O(n)`. Koi unique na ho to `-1`.
7. [Contains Duplicate](https://leetcode.com/problems/contains-duplicate/). Set average `O(n)` time `O(n)` space. Sort `O(n log n)` time `O(1)` extra ho sakta hai.
8. [Design HashMap](https://leetcode.com/problems/design-hashmap/). Chaining khud likho. Collision aur resize ka bill bolo.
## Summary

- **1. Remember what you saw.** Two sum ka sawal yeh hai: do alag indexes dhoondo jinpe numbers ka sum target ho.
- **2. Count then scan.** Unique character ka sawal two sum se alag hai.
- **3. The trade.** Map tez isliye lagta hai kyunki aap poori list dubara nahi chalte.
- **4. Collisions, load factor, and resize.** Hash ka wada yeh nahi hai ki har key ka bucket alag hoga.
- HashMap ko seedha print mat karna, order stable nahi hota. Two sum pehle partner dhoondhta hai, phir current number store karta hai, aur indexes `0,1` ki tarah print karta hai. First unique pehle ginti poori karta hai, phir string ke order mein pehla count `1` chunta hai.
- collision do keys ka ek bucket hai. Chaining list rakhti hai. Open addressing agla khali slot dhundhti hai, aur delete pe tombstone chahiye. Load factor `0.75` pe table double hota hai. Average `O(1)`, worst `O(n)`, resize amortized.
## Practice Questions

1. `2, 7, 11, 15` aur target `9` pe `need` pehle kiska `7` banta hai, aur answer `0,1` kab return hota hai?

:::answer
`2, 7, 11, 15`, `9`, `need`, `7` se shuru karo. Pehle poocho, phir current number ko map mein daalo. Ulta karoge to current number khud ko dhoondh lega. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. `put` se pehle `containsKey` kyun hai? Sirf `5` aur target `10` pe ulta order same index ko pair kyun bana deta?

:::answer
`put`, `containsKey`, `5`, `10` se shuru karo. Pehle poocho, phir current number ko map mein daalo. Ulta karoge to current number khud ko dhoondh lega. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. `1, 2, 3` aur target `7` `none` kyun hai? Teenon ka sum `6` is sawal ka answer kyun nahi?

:::answer
`1, 2, 3`, `7`, `none`, `6` se shuru karo. Pehle poocho, phir current number ko map mein daalo. Ulta karoge to current number khud ko dhoondh lega. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. `aabbc` ki pehli scan mein `a` ki value `1` se `2` kaise banti hai, aur `getOrDefault` `0` kyun deta hai?

:::answer
`aabbc`, `a`, `1`, `2` se shuru karo. `count` ek `Map<Character, Integer>` hai. `getOrDefault(c, 0)` missing key pe `0` deta hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. Doosra loop map ki keys pe kyun nahi chalta? String ke order se pehla unique kaise pakka hota hai?

:::answer
Sawal ke sample se shuru karo. Doosra loop phir string pe left se chalta hai, map ki keys pe nahi. Index `1` pe phir `a`, count `2`, chhodo. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. `'?'` output mein kab aata, aur `aabbc` mein woh print kyun nahi hota?

:::answer
`'?'`, `aabbc` se shuru karo. `count` ek `Map<Character, Integer>` hai. `getOrDefault(c, 0)` missing key pe `0` deta hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

7. Map tez lookup ke badle kaun si extra cheez leta hai, aur use seedha print karna answer ko kyun hila deta hai?

:::answer
Sawal ke sample se shuru karo. Two sum mein number ko index se kaise yaad rakhte hain, aur partner pehle aa chuka hai ya nahi, yeh kaise poochte hain? Ek string mein har character ki frequency ginne ke baad pehla unique character kaise milta hai? Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

## Assignment

`HashPractice.java` likho. Public class file ke naam se milao. Pehla method two sum hai. Array `3, 1, 4` rakho aur target `5` rakho. `3` pehle store hoga, index `0`. `1` uske baad store hoga, index `1`. `4` aayega to `need` `1` hai, jo index `1` pe pada hai. Method `1,2` return kare, space ke bina. Ek aur call `1, 2, 3` target `10` pe `none` de, kyunki `1 + 2`, `1 + 3`, aur `2 + 3` mein se koi `10` nahi. `put` hamesha check ke baad karna. Map ko print mat karna.

Doosra hissa first unique ka hai. String `swiss` rakho. `s` teen baar hai, `w` ek baar hai, `i` ek baar hai. Left se pehla unique `w` hai, kyunki pehla `s` repeat ho chuka hai aur `w` usse pehle aata hai `i` se. Pehle poori ginti banao, phir string ko left se dekho. `main` teen lines print kare: `1,2`, phir `none`, phir `w`. Character pe quotes mat lagana. `println` khud ek character likh dega.

## Q&A

:::qa
Two sum mein map number ko index se kyun yaad rakhta hai?
---
Sawal values ka sum hai, lekin print indexes maangta hai. `2` aur `7` ka sum `9` hai, aur program `0,1` likhta hai. Map ki key number hai, map ki value us number ki jagah hai. Partner `target - a[i]` hai. Woh key pehle se maujood ho to purana index mil jaata hai, aur current `i` doosra index hai.

Array sorted hai, yeh maana nahi gaya. Isliye dono ends wale pointers yahan seedha nahi chal sakte. Map original order mein yaad rakhta hai. Nested loop bhi sahi indexes nikaal sakta hai. Map har number ka partner array mein dubara scan kiye bina poochta hai.
:::

:::qa
containsKey se pehle put kar dena kya bigaadta hai?
---
Current number map mein aa jaata hai, phir aap usi number ko partner ki tarah dhoondhte ho. Target us number ka dugna ho to `need` current number hi hai. Map haan keh deta hai, lekin doosri jagah hai hi nahi. Ek akela `5` target `10` pe jhootha pair ban jaata hai.

Code pehle `need` poochta hai, jab current number abhi map mein nahi hai. Phir `put` karta hai. Do alag `5` hon to pehla store ho chuka hota hai aur doosra use dhoondh leta hai. Wahi order same index ko rokta hai aur do copies ko maan leta hai. Is file ke samples mein repeat nahi hai, lekin line ki order yahi bachati hai.
:::

:::qa
First unique ke liye do baar string kyun chalti hai?
---
Pehli baar aap ginte ho. Pehla `a` aate waqt aage ek aur `a` baaki hai. Use unique kehna jaldi hai. Jab poori ginti ban jaaye, tab `a` ki value `2` hai, `b` ki `2` hai, aur `c` ki `1` hai. Tab jaakar "ek baar" ka matlab pakka hai.

Doosri baar aap string ko left se padhte ho, map ko nahi. "Pehla" string ka order hai. `HashMap` ka order string ka order nahi hota. Keys pe chaloge to `c` pehle bhi aa sakta hai aur baad mein bhi. Index `0` se scan `a` aur `b` ko chhod kar `c` pe rukti hai. Wahi print hota hai.
:::

:::qa
getOrDefault yahan 0 kyun leta hai?
---
Pehli baar koi letter aata hai to uski key map mein hoti hi nahi. `get` us pe `null` deta hai. `null` mein `1` jodna crash hai, kyunki `null` number nahi hai. `getOrDefault(c, 0)` missing key ko `0` maan leta hai. `0 + 1` se pehli ginti `1` ban jaati hai.

Doosri baar key maujood hoti hai, isliye default use nahi hota. Purana count milta hai aur usme `1` judta hai. `put` same key ki purani value ki jagah naya count likh deta hai. Is program ki values jaan ke `null` nahi hain. Woh hamesha ek count hain.
:::

:::qa
HashMap ko seedha print karna answer kyun hila deta hai?
---
`HashMap` keys ko ek fixed order mein ghumane ka wada nahi karta. Aaj ki run mein ek order dikhe aur doosri run mein doosra. Logic sahi ho tab bhi expected output ki line match nahi karegi. Isliye dono programs map ko `println` nahi karte.

Two sum apni string khud banata hai, pehle purana index, phir comma, phir naya index. First unique ek `char` print karta hai jo doosri scan ne chuna. Dono lines aapke code ke control mein hain. Debug mein bhi poora map dump mat karo. Ek key `get` karke dekho.
:::

:::qa
Tez lookup ke saath extra memory ka trade kya hai?
---
Map dekhe hue numbers ya letters ko alag se rakhta hai. Two sum mein har dekha hua number ek entry ho sakta hai, jab tak pair mil kar method return na ho jaye. Nested loops woh extra entries nahi rakhte. Woh andar wale loop mein compare karte hain. Chhoti array pe dono turant jawab de dete hain. Lambi array pe map repeat scan hatata hai aur jagah leta hai.

Frequency map poori string ki copy nahi rakhta. Woh har alag character ki ek ginti rakhta hai. `aabbc` mein teen entries hain. Doosri scan nayi jagah nahi maangti. Exact key wale sawal pe yeh trade theek hai. "Agla bada number" jaise order wale sawal pe hash akela order nahi dega.
:::
