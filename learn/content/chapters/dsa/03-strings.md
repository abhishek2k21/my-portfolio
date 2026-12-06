---
title: Strings
slug: strings
section: dsa
description: Character frequency aur anagram check with a 26-slot count.
tags: [strings, anagram, frequency]
---

## Introduction

String ek line hai characters ki. Aap `length` aur `charAt` pehle se jaante ho. DSA mein aksar sawal yeh hota hai: har letter kitni baar aaya, aur do words mein wahi letters hain ya nahi? Sort karke compare kar sakte ho. Chhoti alphabet pe usse sasta ek array hai. Chhabbees slots. Ek slot ek letter.

Is chapter mein teen sawal hain. `a` se `z` tak ko `0` se `25` tak number kyun banaya jaata hai, aur ek word us array mein kaise girta hai? Anagram ka matlab kya hai, aur ek hi array pe plus phir minus kyun kaafi hai? Yeh `26` slots kab toot te hain, aur map kab safer hai?

Do programs hain. Pehla word `aabbc` hai. `a` do baar, `b` do baar, `c` ek baar. Doosra `listen` aur `silent` ko same maanta hai, `rat` aur `car` ko nahi. Dono programs sirf chhote English letters maan ke chalte hain. Bada letter abhi mat bhejna. Woh limit ant mein saaf hogi.

Yeh count baad mein hashing ka chhota bhai lagega. Abhi `HashMap` ki zaroorat nahi. Fixed alphabet ho to array seedha aur tez hota hai. Pehle yahi haath mein lo.

## 1. A count of letters

:::company
name: Google Maps
hi: Google Maps yeh khule mein karta hai: koi jagah search karta hai aur map route dikhata hai. Diagram yahi dikhata hai: dish name ke letters ki ginti 26 slots mein rakhta hai aur order ko bhool hai.
en: Google Maps counts the letters in a dish name with 26 slots and ignore the order of those letters. In public, a person searches a place and the map draws a route.
:::

:::steps
title: Letter counts
subtitle: Jaise Google Maps dish name ke har letter ki ginti rakhe
nodes: a | b | c
captions: 2 | 2 | 1
pill: ok | 26 slots
step: 1. Slot | letter minus a, a ka index 0 | focus: 0
step: 3. aabbc | a do baar, b do baar, c ek baar | focus: 2
step: 3. Baaki | Jo letter nahi aaya, uski ginti zero | focus: 2
step: 2. b | "Letter counts" mein b a aur c ke beech hai. Neeche likha "2" batata hai ki is stop pe kya dekhna hai: b ka matlab yahan 2 hai. | focus: 1
:::

Frequency ka matlab hai ginti. Letter ka order bhool jao. Sirf yeh yaad rakho kaun kitni baar aaya. Order baad mein anagram ke liye bhi nahi chahiye.

### 1.1 26 slots

:::steps
title: 26 slots
subtitle: Jaise 26 slots ko chhote example se trace karo
nodes: a | z | 26 | new int[26]
captions: shuru | check | result | edge
pill: ok | trace
step: 1. a | English ke chhote letters se tak hain. | focus: 0
step: 2. z | unke liye khane banata hai. | focus: 1
step: 3. 26 | Naye slots se shuru hote hain. | focus: 2
step: 4. new int[26] | Jo letter aaya hi nahi, uski ginti rehti hai. | focus: 3
:::

English ke chhote letters `a` se `z` tak `26` hain. `new int[26]` unke liye `26` khane banata hai. Index `0` ka matlab `a`. Index `1` ka matlab `b`. Index `25` ka matlab `z`. Naye `int` slots `0` se shuru hote hain. Jo letter aaya hi nahi, uski ginti `0` rehti hai. Aapko pehle se `0` bharne ki zaroorat nahi.

Index letter se kaise banta hai? `char` andar se ek number hai. `'b'` ki jagah `'a'` se ek aage hai. `'c'` do aage hai. Isliye `letter - 'a'` us letter ka slot hai. `'a' - 'a'` hai `0`. `'b' - 'a'` hai `1`. `'c' - 'a'` hai `2`. Yeh maths ajeeb lag sakti hai. Yeh sirf zero point shift hai. `'a'` ko hum zero maan lete hain, taaki array ki shuru se match ho.

```text
count[letter - 'a']++;
```

Kyun array, list kyun nahi? Slot ki ginti pehle se pata hai. Badhegi nahi. `O(1)` mein us slot tak pahunchte ho, kyunki index seedha hisaab se milta hai. Koi search nahi. Koi sort nahi. Ek letter, ek increment. Word ki length `n` ho to poora count ek loop hai, `O(n)`. Extra space `26` hai. Woh `n` ke saath nahi badhti. Fixed alphabet pe space `O(1)` hai, chahe word lakh letters ka ho. Sirf `26` khane hain.

Yeh `O(1)` tab toot jaata hai jab alphabet fixed na ho. Ant wala section wahi baat karega. Abhi wada yeh hai: sirf `a` se `z`.

### 1.2 Read a word

Word `aabbc` hai. Loop `i = 0` se `length` tak chalta hai. `charAt(i)` us jagah ka letter deta hai. String pe `length()` method hai, array wala field nahi. Parentheses bhoolna compile error hai. Yeh Java core ka farak yahan bhi zinda hai.

`i = 0` pe `'a'`. `count[0]` ek hota hai. `i = 1` pe phir `'a'`. `count[0]` do ho jaata hai. `i = 2` pe `'b'`. `count[1]` ek. `i = 3` pe phir `'b'`. `count[1]` do. `i = 4` pe `'c'`. `count[2]` ek. Baaki slots `0` rehte hain. Program sirf pehle teen slots print karta hai. Woh `a`, `b`, aur `c` hain. Output `2`, `2`, `1` hai.

Kyun teeno alag lines? Taaki aap har letter ki ginti alag padh sako. Ek string `"2 2 1"` bhi sahi hoti, lekin is course ka style ek value, ek line hai. `println` yahi karta hai.

Agar word khali ho, to loop ek baar bhi nahi chalta. Teenon prints `0` rehte. Yeh crash nahi hai. Khali word mein koi letter nahi. Ginti zero hi honi chahiye. `charAt` khali string pe tab hi girta hai jab aap `0` padho. Loop condition `i < s.length()` usse bachati hai. Length zero ho to body nahi chalti.

```java CharFreq.java run
public class CharFreq {
    public static void main(String[] args) {
        // lesson sample
        String s = "aabbc";
        int[] count = new int[26];
        for (int i = 0; i < s.length(); i++) count[s.charAt(i) - 'a']++;
        System.out.println(count[0]);
        System.out.println(count[1]);
        System.out.println(count[2]);
    }
}
```

**Expected output**

```output
2
2
1
```

Word `aabbc` hai. `count[0]` letter `a` hai, do baar. `count[1]` letter `b` hai, do baar. `count[2]` letter `c` hai, ek baar. Baaki `23` slots zero hain. Unhe program print nahi karta.

## 2. Anagrams

:::company
name: Zomato
hi: Zomato yeh khule mein karta hai: diner restaurant se order karta hai aur delivery partner wahi order laata hai. Diagram yahi dikhata hai: do dish names ko same maanta hai jab letter counts match karein, chahe spelling ka order alag ho.
en: Zomato treats two dish names as the same letters when the counts match, even if the order of letters differs. In public, a diner orders from a restaurant and a delivery partner brings that order.
:::

:::steps
title: Plus then minus
subtitle: Jaise Zomato do dish names ki letter ginti milaye
nodes: l | i | s | t | e | n
captions: slot | slot | slot | slot | slot | slot
pill: ok | all zero
step: 1. Pehla naam | Har letter ke slot mein plus ek | focus: 0
step: 2. Doosra naam | Usi slot mein minus ek | focus: 1
step: 3. Anagram | Har slot zero bache to true | focus: 2
step: 4. t | "Plus then minus" mein t s aur e ke beech hai. Neeche likha "slot" batata hai ki is stop pe kya dekhna hai: t ka matlab yahan slot hai. | focus: 3
step: 5. e | "Plus then minus" mein e t aur n ke beech hai. Neeche likha "slot" batata hai ki is stop pe kya dekhna hai: e ka matlab yahan slot hai. | focus: 4
step: 6. n | "Plus then minus" mein n aakhri stop hai, e ke baad. Neeche likha "slot" batata hai ki is stop pe kya dekhna hai: n ka matlab yahan slot hai. | focus: 5
:::

Anagram ka matlab hai do strings mein wahi letters, wahi ginti, order kuch bhi. Jagah badal sakti hai. Extra letter nahi aa sakta. Letter kam nahi ho sakta.

### 2.1 Same letters

:::steps
title: Same letters
subtitle: Jaise Same letters ko chhote example se trace karo
nodes: listen | silent | l, i, s, t, e, n | rat
captions: shuru | check | result | edge
pill: ok | trace
step: 1. listen | aur ko alag order mein padho. | focus: 0
step: 2. silent | Dono mein ek-ek baar hain. | focus: 1
step: 3. l, i, s, t, e, n | Koi dohra nahi, koi gayab nahi. | focus: 2
step: 4. rat | Sirf line ulti-sidhi hai. | focus: 3
:::

`listen` aur `silent` ko alag order mein padho. Dono mein `l, i, s, t, e, n` ek-ek baar hain. Koi dohra nahi, koi gayab nahi. Sirf line ulti-sidhi hai. Yeh anagram hai. `rat` aur `car` mein `a` aur `r` common lagte hain. Phir bhi `rat` ke paas `t` hai aur `car` ke paas `c` hai. Ginti match nahi karti. Yeh anagram nahi hai.

Length pehli gate hai. Alag length ho to anagram ho hi nahi sakta, kyunki letters ki kul ginti alag hai. `isAnagram` shuru mein `a.length() != b.length()` pe `false` lautata hai. Yeh sirf shortcut nahi hai. Neeche wala loop sirf `a.length()` tak chalta hai aur usi `i` pe `b.charAt(i)` padhta hai. Agar `b` chhota ho, to yeh padhna crash karega. Agar `b` lamba ho, to aakhri extra letters kabhi minus nahi honge. Length check dono nuqsan rokta hai. Alag length pe seedha `false` sahi jawab bhi hai.

Same length ka matlab anagram nahi hai. `rat` aur `car` same length hain, phir bhi alag hain. Length sirf pehli chhanni hai. Andar ki ginti doosri chhanni hai. Dono chahiye.

Sort karke bhi compare kar sakte ho. Dono words ke letters ko order mein rakho, phir strings barabar dekho. Woh bhi sahi hai. Sort `O(n log n)` ke aas-paas hota hai. Count ek loop mein khatam hota hai, fixed alphabet pe. Isliye yahan count hai. Sort wala raasta galat nahi hai. Yeh chapter usse chhota bill dikha raha hai.

### 2.2 Plus then minus

Ek hi array dono words ko sambhal leta hai. Pehle word ka letter slot mein `+1` karta hai. Doosre word ka usi index wala letter `-1` karta hai. Order alag ho to bhi ant mein farak nahi padta. Plus aur minus total dekhte hain, position nahi.

`listen` aur `silent` pe har letter ek baar plus hota hai aur ek baar minus. Kabhi ek hi `i` pe dono same letter nahi hote. Koi baat nahi. `l` pehli string ke start mein hai aur doosri ke beech mein. Slot ko position se matlab nahi. Ant mein har slot `0` hai. Loop `for (int c : count)` koi non-zero nahi dhundhta. Method `true` lautat hai.

`rat` aur `car` pe `r` plus hota hai, phir `c` minus. `a` plus, `a` minus, `a` wapas `0`. `t` plus, `r` minus. Ab `r` wapas `0` hai, lekin `t` ek pe atka hai aur `c` minus ek pe. Koi ek non-zero kaafi hai. Method `false` lautat hai. Poora array zero hona chahiye. Ek bacha hua letter anagram ko tod deta hai.

```text
count[a.charAt(i) - 'a']++;
count[b.charAt(i) - 'a']--;
```

Do alag arrays bhi bana sakte the. Pehle word ki frequency, doosre ki frequency, phir slot slot compare. Woh bhi sahi hai. Plus-minus usi compare ko ek array mein sikod deta hai. Kam memory, kam loops. Samajh thodi gehri hai, isliye upar wala trace zaroori hai. Pehle `rat` aur `car` ko paper pe `26` ki jagah sirf `a, c, r, t` likh ke chalao. Poora `26` likhne ki zaroorat nahi. Jo slot chhuta hi nahi, woh zero hi rehta hai.

`println` boolean ko `true` ya `false` likhta hai, `1` ya `0` nahi. Output ke words yahi hain. Inhe string samajh ke quotes mat dhundhna. `println` quotes nahi lagata.

```java AnagramCheck.java run
public class AnagramCheck {
    static boolean isAnagram(String a, String b) {
        if (a.length() != b.length()) return false;
        int[] count = new int[26];
        for (int i = 0; i < a.length(); i++) {
            count[a.charAt(i) - 'a']++;
            count[b.charAt(i) - 'a']--;
        }
        for (int c : count) if (c != 0) return false;
        return true;
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(isAnagram("listen", "silent"));
        System.out.println(isAnagram("rat", "car"));
    }
}
```

**Expected output**

```output
true
false
```

Pehli line `listen` aur `silent` hai. Same letters, same ginti. Anagram hai. Doosri line `rat` aur `car` hai. `t` aur `c` match nahi karte. Anagram nahi hai.

## 3. Limits

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: sirf a se z ke dish letters pe 26 slots use kare, aur mixed text pe map safer maan le.
en: Swiggy uses 26 slots only for dish letters from a to z, and a map when the name mixes other characters. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Alphabet promise
subtitle: Jaise Swiggy a se z pe array rakhe aur baaki pe map
nodes: a–z | A | map
captions: 26 slots | out of range | any key
pill: warn | lowercase
step: 1. Chhota letter | letter minus a seedha slot hai | focus: 0
step: 2. Capital A | Index 0 se 25 ke bahar, array girti hai | focus: 1
step: 3. Map | Anjaan character naya key ban jaata hai | focus: 2
:::

Yeh array ek wade pe khada hai. Wada toote to array galat slot pe jaata hai, ya seedha girta hai. Wada pehchaan na aana hi is tool ki seema hai.

### 3.1 Lowercase only here

:::steps
title: Lowercase only here
subtitle: Jaise Lowercase only here ko chhote example se trace karo
nodes: 'A' - 'a' | A | 0 | 25
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 'A' - 'a' | Bada chhote se pehle ki encoding mein baitha hai. | focus: 0
step: 2. A | Farq negative hai, ya kam se kam se ke bahar. | focus: 1
step: 3. 0 | Woh beech mein girta hai. | focus: 2
step: 4. 25 | is method ke liye allowed input nahi hai. | focus: 3
:::

`'A' - 'a'` zero nahi hota. Bada `A` chhote `a` se pehle ki encoding mein baitha hai. Farq negative hai, ya kam se kam `0` se `25` ke bahar. `count[negative]` crash karta hai. `ArrayIndexOutOfBoundsException` aati hai. Program `false` nahi lautaata. Woh beech mein girta hai. `"Listen"` is method ke liye allowed input nahi hai.

Space, digit, aur comma bhi bahar hain. `'1' - 'a'` bhi `26` slots mein nahi girta. Is chapter ke words saaf hain: `aabbc`, `listen`, `silent`, `rat`, `car`. Koi space nahi, koi capital nahi. Jab aap khud try karo, pehle yahi style rakho.

Agar problem bole ki case matter nahi karta, to pehle dono strings ko chhote letters mein badlo, phir yeh array chalao. Woh alag kadam hai. Is code mein woh kadam nahi hai. Use chup chap maan mat lena. `equals` bhi case sunta hai. Yahan count bhi case sunega, aur capital pe gir bhi sakta hai.

Khali string do ho to length same hai, loop nahi chalta, saare slots zero hain, jawab `true` hai. Do khali strings anagram maan sakte ho. Koi letter nahi, isliye koi farak nahi. Yeh edge case method ke rule se nikalta hai. Alag se likhne ki zaroorat nahi padi.

### 3.2 When a map is safer

:::steps
title: When a map is safer
subtitle: Jaise When a map is safer ko chhote example se trace karo
nodes: HashMap | 26 | n | O(n)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. HashMap | Map tab lo jab aapko pata na ho kaun se characters aayenge. | focus: 0
step: 2. 26 | key mein woh character rakhta hai jo sach mein dikha. | focus: 1
step: 3. n | Uske liye ka wada nahi chahiye. | focus: 2
step: 4. O(n) | Digit, space, Hindi letter, ya emoji, jo bhi aaye, ek entry ban sakti hai. | focus: 3
:::

Map tab lo jab aapko pata na ho kaun se characters aayenge. `HashMap` key mein woh character rakhta hai jo sach mein dikha. Uske liye `26` ka wada nahi chahiye. Digit, space, Hindi letter, ya emoji, jo bhi aaye, ek entry ban sakti hai. Array unpe girta hai. Map girta nahi. Woh naya key bana leta hai.

Map ka bill bada hai. Har update pe hash hota hai. Memory `26` fixed nahi rehti. Jo characters aaye, unki ginti ke saath badhti hai. Worst case mein alag characters `n` ho sakte hain. Space `O(n)` ho jaati hai. Fixed English alphabet pe yeh extra bill bekaar hai. Array sasta aur saaf hai.

Faisla input ke wade se karo. Problem statement "lowercase English" bole to `26` slots sahi hain. "Koi bhi string" bole to map, ya koi aur structure jo range pe depend na ho. Galat tool se tez code bhi galat hai. `listen` pe array jeetta hai. Mixed text pe wahi array interview ko yeh dikhata hai ki aapne wada padha hi nahi.

> Yaad rakho: `letter - 'a'` sirf `a` se `z` ke liye hai. Anagram se pehle length check karo. Plus aur minus ke baad har slot zero hona chahiye.

Agla chapter recursion hai. Wahan count nahi, call ka dher hai. Yeh `26` slots wahan kaam nahi aayenge. Unhe yahin pe pakka kar lo. Ek word haath se count karo. Phir do words ko plus minus se milao.

## Complexity

`a` se `z` tak `26` slots hain. Word ki lambai `n` ho to count ek loop hai, time `O(n)`. Slots `n` ke saath nahi badhte, isliye space `O(1)` hai jab alphabet fixed ho. Anagram ka plus-then-minus bhi do words pe `O(n)` time hai, wahi tray.

Sort karke compare karna sahi hai, lekin time `O(n log n)` hai. Map tab chahiye jab letter `a` se `z` ke bahar ho. Alag characters `k` hain. Space `O(k)` hai, worst mein `O(n)`. Khali string do khali counts barabar hai, anagram hai. Ek letter ka farq ant mein ek slot non-zero chhodta hai. Case alag ho to pehle ek rule se lower karo, warna `A` aur `a` do slots hain.

| Kaam | Time | Space | Kyun |
| --- | --- | --- | --- |
| Count 26 letters | `O(n)` | `O(1)` | Fixed alphabet. Slot seedha index se milta hai. |
| Plus then minus | `O(n)` | `O(1)` | Pehla word jodta hai, doosra ghataata hai. Ant mein sab zero hona chahiye. |
| Sort and compare | `O(n log n)` | `O(n)` | Sahi jawab, bada bill. Copy banaoge to space bhi `O(n)` hai. |
| Map for an open alphabet | `O(n)` | `O(k)` | `k` alag characters. Worst `k = n`. Hash average `O(1)` per update. |

## Interview practice

Neeche public problems hain, isi chapter ke shape ki. Link statement kholta hai. Code se pehle edge case ka naam lo. Company box sirf analogy hai. Yeh naam LeetCode ke public titles hain.

1. [Valid Anagram](https://leetcode.com/problems/valid-anagram/). Length alag ho to turant false, `O(1)` mein. Counts `O(n)`.

:::answer
**Jawab:** `true`.

`eat` aur `tea` ki length `3` hai, gate pass. `e, a, t` plus hote hain aur `t, e, a` minus. Har slot zero. Length alag hoti to loop se pehle `false`. Sort bhi kaam karta hai, uska bill `n log n` hai.

```java Dsa03I1.java run
public class Dsa03I1 {
    public static void main(String[] args) {
        // length gate, then plus and minus
        String a = "eat";
        String b = "tea";
        if (a.length() != b.length()) {
            System.out.println(false);
            return;
        }
        int[] count = new int[26];
        for (int i = 0; i < a.length(); i++) {
            count[a.charAt(i) - 'a']++;
            count[b.charAt(i) - 'a']--;
        }
        boolean ok = true;
        for (int c : count) if (c != 0) ok = false;
        System.out.println(ok);
    }
}
```

**Expected output**

```output
true
```

**Time and space:** Count `O(n)` time aur `O(1)` space hai.

**Edges:** Khali strings `true`. Ek letter ka farq `false`. Capital is fixed array se bahar gir sakta hai.
:::

2. [First Unique Character in a String](https://leetcode.com/problems/first-unique-character-in-a-string/). Do scans `O(n)`. Pehle ginti, phir left se pehla count `1`.

:::answer
**Jawab:** index `0`.

`leetcode` pe pehli scan: `e` teen baar, `l, t, c, o, d` ek-ek. Doosri scan left se chalti hai. Index `0` ka `l` count `1` hai, wahin ruk jao. `e` baad mein aata hai aur uska count `3` hai, use chuno mat. Do scans isliye ki pehli unique tab pata chalti hai jab poori ginti ban chuki ho.

```java Dsa03I2.java run
public class Dsa03I2 {
    public static void main(String[] args) {
        // count, then the first index whose tally is 1
        String s = "leetcode";
        int[] count = new int[26];
        for (int i = 0; i < s.length(); i++) count[s.charAt(i) - 'a']++;
        int ans = -1;
        for (int i = 0; i < s.length(); i++) {
            if (count[s.charAt(i) - 'a'] == 1) {
                ans = i;
                break;
            }
        }
        System.out.println(ans);
    }
}
```

**Expected output**

```output
0
```

**Time and space:** Do scans `O(n)` time aur `O(1)` space hain fixed alphabet pe.

**Edges:** Khali string `-1`. Sab repeat hon to `-1`. Ek letter usi ka index `0` hai.
:::

3. [Ransom Note](https://leetcode.com/problems/ransom-note/). Magazine ki ginti `O(n)`. Note usse zyada maange to false.

:::answer
**Jawab:** `true`.

Magazine `aab` se `a` do aur `b` ek milta hai. Note `aa` do `a` maangta hai, dono maujood hain, `b` bachta hai. Note `aaa` hota to teesra `a` slot `0` pe maangta aur `false` hota. Magazine ki ginti pehle banao, phir note usse kharch kare.

```java Dsa03I3.java run
public class Dsa03I3 {
    public static void main(String[] args) {
        // magazine supplies letters, the note spends them
        String magazine = "aab";
        String note = "aa";
        int[] count = new int[26];
        for (int i = 0; i < magazine.length(); i++) count[magazine.charAt(i) - 'a']++;
        boolean ok = true;
        for (int i = 0; i < note.length(); i++) {
            int slot = note.charAt(i) - 'a';
            if (count[slot] == 0) ok = false;
            else count[slot]--;
        }
        System.out.println(ok);
    }
}
```

**Expected output**

```output
true
```

**Time and space:** Count `O(n)` time aur `O(1)` space hai `26` letters pe.

**Edges:** Khali note `true` hai, kuch maanga hi nahi. Khali magazine aur non-empty note `false`. Extra magazine letters burai nahi karte.
:::

4. [Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/). Sab strings ke pehle characters. Khali list aur ek string alag hain.

:::answer
**Jawab:** `"fl"`.

Column `0`: `f`, `f`, `f` milte hain. Column `1`: `l`, `l`, `l` milte hain. Column `2`: `o`, `o`, aur `i`. `i` alag hai, ruk jao. Prefix `fl` hai. Khali list pe koi pehla string nahi. Ek string poori khud hi prefix hai.

```java Dsa03I4.java run
public class Dsa03I4 {
    public static void main(String[] args) {
        // stop at the first column that disagrees
        String[] words = {"flower", "flow", "flight"};
        int i = 0;
        while (i < words[0].length()) {
            char c = words[0].charAt(i);
            boolean same = true;
            for (int w = 1; w < words.length; w++) {
                if (i >= words[w].length() || words[w].charAt(i) != c) same = false;
            }
            if (!same) break;
            i++;
        }
        System.out.println(words[0].substring(0, i));
    }
}
```

**Expected output**

```output
fl
```

**Time and space:** Columns `O(S)` time hain jahan `S` sab strings ki lambai ka jod hai, extra space `O(1)` hai prefix alag se banane se pehle.

**Edges:** Khali list alag case hai. Ek string apna poora text return karti hai. Koi common column na ho to khali string.
:::

5. [Is Subsequence](https://leetcode.com/problems/is-subsequence/). Do pointers `O(n)`. Yeh substring nahi hai. Beech ke characters chhoot sakte hain.

:::answer
**Jawab:** `true`.

Pattern `abc`, text `ahbgdc`. `a` index `0` pe milta hai, pattern pointer `1`. `b` text ke `b` pe milta hai, pointer `2`. Beech ka `h` skip. `c` aakhri `c` pe milta hai. Pointer pattern ki length ke barabar ho gaya. Yeh substring nahi: `abc` text mein lagatar nahi hai, beech ke letters chhoot sakte hain.

```java Dsa03I5.java run
public class Dsa03I5 {
    public static void main(String[] args) {
        // pattern pointer only moves on a hit, text pointer always moves
        String pattern = "abc";
        String text = "ahbgdc";
        int p = 0;
        for (int i = 0; i < text.length() && p < pattern.length(); i++) {
            if (text.charAt(i) == pattern.charAt(p)) p++;
        }
        System.out.println(p == pattern.length());
    }
}
```

**Expected output**

```output
true
```

**Time and space:** Do pointers `O(n)` time aur `O(1)` space hain.

**Edges:** Khali pattern `true`. Khali text aur non-empty pattern `false`. Order bigad jaaye to pointer ant tak nahi pahunchta.
:::

6. [Longest Palindrome by concatenating](https://leetcode.com/problems/longest-palindrome/). Counts `O(n)`. Ek odd count beech mein baith sakta hai.

:::answer
**Jawab:** length `7`.

`abccccdd`: `a` ek, `b` ek, `c` chaar, `d` do. Even hissa: `c` ke `4` aur `d` ke `2`, jod `6`. Odd counts `a` aur `b` hain. Unme se ek beech mein baith sakta hai, `+1`, total `7`. Doosra odd apna even hissa `0` deta hai. Counts ek walk mein ban jaate hain.

```java Dsa03I6.java run
public class Dsa03I6 {
    public static void main(String[] args) {
        // pairs from every count, plus one odd center
        String s = "abccccdd";
        int[] count = new int[26];
        for (int i = 0; i < s.length(); i++) count[s.charAt(i) - 'a']++;
        int length = 0;
        boolean odd = false;
        for (int c : count) {
            length += c / 2 * 2;
            if (c % 2 == 1) odd = true;
        }
        if (odd) length++;
        System.out.println(length);
    }
}
```

**Expected output**

```output
7
```

**Time and space:** Count `O(n)` time aur `O(1)` space hai.

**Edges:** Khali string length `0`. Ek letter length `1`. Sab even hon to beech wala extra `+1` nahi lagta.
:::

7. [Reverse String](https://leetcode.com/problems/reverse-string/). Do pointers in place `O(n)` time `O(1)` space.

:::answer
**Jawab:** `o, l, l, e, h`.

`h e l l o` ke ends `h` aur `o` badalte hain: `o e l l h`. Phir `e` aur `l`: `o l l e h`. Pointers beech mein milte hain, teesra `l` apni jagah rehta hai. Doosri array nahi banti.

```java Dsa03I7.java run
public class Dsa03I7 {
    public static void main(String[] args) {
        // swap ends until they meet
        char[] s = {'h', 'e', 'l', 'l', 'o'};
        int i = 0;
        int j = s.length - 1;
        while (i < j) {
            char t = s[i];
            s[i] = s[j];
            s[j] = t;
            i++;
            j--;
        }
        for (char c : s) System.out.println(c);
    }
}
```

**Expected output**

```output
o
l
l
e
h
```

**Time and space:** In-place reverse `O(n)` time aur `O(1)` extra space hai.

**Edges:** Khali array pe loop nahi chalta. Ek character wahi rehta hai. Do characters ek swap mein palat jaate hain.
:::
## Summary

- **1. A count of letters.** Sirf yeh yaad rakho kaun kitni baar aaya.
- **2. Anagrams.** Anagram ka matlab hai do strings mein wahi letters, wahi ginti, order kuch bhi.
- **3. Limits.** Wada toote to array galat slot pe jaata hai, ya seedha girta hai.
- `letter - 'a'` sirf `a` se `z` ke liye hai. Anagram se pehle length check karo. Plus aur minus ke baad har slot zero hona chahiye.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `'d' - 'a'` kaun sa index hai? `count` us index pe kya rakhta hai, letter ya ginti?

:::answer
**Jawab:** index `3` hai. `count` us slot pe ginti rakhta hai, letter nahi.

`'d' - 'a'` char codes ka farq hai. `a` slot `0`, `b` slot `1`, `c` slot `2`, `d` slot `3`. Slot ke andar `++` ek number badhata hai. Demo ek baar `'d'` daalta hai, isliye print `3` phir `1`. Slot mein character `'d'` store nahi hota. Letter sirf index chunne ka kaam karta hai.

```java Dsa03Q1.java run
public class Dsa03Q1 {
    public static void main(String[] args) {
        // 'd' lands in slot 3, and the slot stores a tally
        int index = 'd' - 'a';
        int[] count = new int[26];
        count[index]++;
        System.out.println(index);
        System.out.println(count[index]);
    }
}
```

**Expected output**

```output
3
1
```

**Time and space:** Ek letter ka update `O(1)` time aur `O(1)` space hai, `26` slots fixed hain.

**Edges:** Khali word pe koi increment nahi, har slot `0`. Ek letter ek slot ko `1` karta hai. Capital `'D'` is hisaab se `0` se `25` ke bahar chala jaata hai.
:::

2. `aabbc` mein `count[2]` `1` kyun hai, aur `count[3]` print kyun nahi hota?

:::answer
**Jawab:** `count[2]` `1` hai kyunki `c` ek baar aaya. `count[3]` `0` hai aur chapter ka program use print nahi karta.

`aabbc` ki walk: index `0` pe `a` slot `0` ko `1`, index `1` pe `a` use `2` karta hai, index `2` pe `b` slot `1` ko `1`, index `3` pe `b` use `2` karta hai, index `4` pe `c` slot `2` ko `1`. `d` kabhi nahi aaya, slot `3` zero rehta hai. Lesson sirf pehle teen slots print karta hai, isliye `count[3]` output mein nahi dikhta. Woh missing letter nahi, unprinted zero hai.

```java Dsa03Q2.java run
public class Dsa03Q2 {
    public static void main(String[] args) {
        // c is slot 2 once, d is slot 3 and stays zero
        String s = "aabbc";
        int[] count = new int[26];
        for (int i = 0; i < s.length(); i++) count[s.charAt(i) - 'a']++;
        System.out.println(count[2]);
        System.out.println(count[3]);
    }
}
```

**Expected output**

```output
1
0
```

**Time and space:** Poora count `O(n)` time aur `O(1)` space hai.

**Edges:** Khali string pe teeno printed slots `0` rehte hain. Ek hi `c` ho to `count[2]` `1` hai. Do `c` hon to wahi slot `2` ho jaata hai.
:::

3. `listen` aur `silent` anagram hain. Ek letter ki position alag hone se count kyun nahi bigadta?

:::answer
**Jawab:** position count ko nahi bigaadti. Jawab `true` hai. Pehle characters `l` aur `s` alag hain, phir bhi slots zero pe laut aate hain.

`listen` ka `l` index `0` pe hai. `silent` ka `l` index `2` pe hai. Plus aur minus letter ka slot chunte hain, `i` ki jagah nahi. `l` ek baar `+1` aur ek baar `-1`, chahe dono events alag index pe hon. `s, i, t, e, n` ka bhi yahi hisaab hai. Ant mein koi slot non-zero nahi bachta.

```java Dsa03Q3.java run
public class Dsa03Q3 {
    public static void main(String[] args) {
        // position never enters the slot math
        String a = "listen";
        String b = "silent";
        int[] count = new int[26];
        for (int i = 0; i < a.length(); i++) {
            count[a.charAt(i) - 'a']++;
            count[b.charAt(i) - 'a']--;
        }
        boolean ok = true;
        for (int c : count) if (c != 0) ok = false;
        System.out.println(ok);
        System.out.println(a.charAt(0));
        System.out.println(b.charAt(0));
    }
}
```

**Expected output**

```output
true
l
s
```

**Time and space:** Plus-minus `O(n)` time aur `O(1)` space hai fixed `26` pe.

**Edges:** Length alag ho to anagram nahi. Khali dono strings `true`. Ek extra repeat, jaise do `l`, ant mein woh slot `0` nahi rehta.
:::

4. `rat` aur `car` same length hain, phir bhi `false` kyun hai? Kaun se slots zero nahi bachte?

:::answer
**Jawab:** `false`. Non-zero slots `c` pe `-1` aur `t` pe `1` hain. `a` aur `r` wapas `0` hain.

Length dono ki `3` hai, pehli gate pass ho jaati hai. `i = 0`: `r` plus, `c` minus. `i = 1`: `a` plus, `a` minus, `a` phir `0`. `i = 2`: `t` plus, `r` minus, `r` phir `0`, `t` `1` pe atka rehta hai, `c` `-1` pe. Ek bacha hua letter kaafi hai. Same length sirf total letters ka count milata hai, identity nahi.

```java Dsa03Q4.java run
public class Dsa03Q4 {
    public static void main(String[] args) {
        // same length, leftover c and t
        String a = "rat";
        String b = "car";
        int[] count = new int[26];
        for (int i = 0; i < a.length(); i++) {
            count[a.charAt(i) - 'a']++;
            count[b.charAt(i) - 'a']--;
        }
        boolean ok = true;
        for (int c : count) if (c != 0) ok = false;
        System.out.println(ok);
        System.out.println(count['c' - 'a']);
        System.out.println(count['t' - 'a']);
        System.out.println(count['a' - 'a']);
        System.out.println(count['r' - 'a']);
    }
}
```

**Expected output**

```output
false
-1
1
0
0
```

**Time and space:** Check `O(n)` time aur `O(1)` space hai.

**Edges:** Khali strings `true` deti hain. Ek letter `a` aur `b` length mein barabar hain aur `false` dete hain. Do same words `true` dete hain.
:::

5. Length check hata do aur `b` ko chhota kar do. Code galat `false` dega, ya gir sakta hai? Kyun?

:::answer
**Jawab:** code galat `false` nahi deta, crash karta hai.

`a` `"abc"` hai, `b` `"ab"` hai. Length check hataoge to loop `i` ko `0, 1, 2` tak le jaata hai kyunki woh `a.length()` dekhta hai. `i = 2` pe `b.charAt(2)` padhta hai. `b` mein index `2` hai hi nahi. `StringIndexOutOfBoundsException` aati hai. Lambi `b` hoti to crash ki jagah aakhri extra letters kabhi minus nahi hote, aur jawab chup chaap galat ho sakta tha. Chhoti `b` seedha girti hai.

```java Dsa03Q5.java run
public class Dsa03Q5 {
    public static void main(String[] args) {
        // shorter second word, index walks off its end
        String a = "abc";
        String b = "ab";
        int[] count = new int[26];
        try {
            for (int i = 0; i < a.length(); i++) {
                count[a.charAt(i) - 'a']++;
                count[b.charAt(i) - 'a']--;
            }
            System.out.println("ran");
        } catch (StringIndexOutOfBoundsException ex) {
            System.out.println("crash");
        }
    }
}
```

**Expected output**

```output
crash
```

**Time and space:** Length check khud `O(1)` time aur `O(1)` space hai. Bina uske chhoti string pe crash `O(1)` mein hi ho sakta hai.

**Edges:** Dono khali hon to loop chalta hi nahi. Ek letter aur khali string length gate pe `false` honi chahiye, gate hataoge to `charAt` gir sakta hai.
:::

6. `"Ab"` is `26` slot wale count pe kyun unsafe hai? Map us case mein kya alag karta hai?

:::answer
**Jawab:** `"Ab"` is `26` array pe crash hai. Map `'A'` aur `'b'` ko alag keys pe `1` aur `1` rakhta hai.

`'A' - 'a'` negative number hai, `0` se `25` ke bahar. `count[negative]` `ArrayIndexOutOfBoundsException` deta hai. Map key ke taur pe asli character rakhta hai. `'A'` aur `'a'` alag keys hain jab tak aap khud lower na karo. Fixed array tabhi safe hai jab wada ho ki har letter `a` se `z` hai.

```java Dsa03Q6.java run
public class Dsa03Q6 {
    public static void main(String[] args) {
        // capital A is outside 0..25, a map keeps the real char
        String s = "Ab";
        int[] count = new int[26];
        try {
            count[s.charAt(0) - 'a']++;
            System.out.println("ok");
        } catch (ArrayIndexOutOfBoundsException ex) {
            System.out.println("crash");
        }
        java.util.Map<Character, Integer> map = new java.util.HashMap<>();
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            map.put(ch, map.getOrDefault(ch, 0) + 1);
        }
        System.out.println(map.get('A'));
        System.out.println(map.get('b'));
    }
}
```

**Expected output**

```output
crash
1
1
```

**Time and space:** Array update `O(1)` time aur `O(1)` space hai. Map average `O(n)` time aur `O(k)` space hai, `k` alag characters.

**Edges:** Khali string dono tools pe khaali count hai. Ek capital akela array ko gira deta hai. Sirf lowercase pe array aur map same jawab dete hain.
:::

## Assignment

`WordCheck.java` likho. Word `"abba"` ki frequency nikaalo, `26` slots mein, sirf chhote letters. `a` ki ginti aur `b` ki ginti do alag lines pe print karo. Dono `2` hone chahiye.

Phir ek method `isAnagram` likho, isi chapter wale plus-minus rule se. Pehle length check. Phir ek array. Ant mein koi slot non-zero ho to `false`. `isAnagram("abc", "bca")` print karo. Woh `true` hona chahiye. `isAnagram("abc", "abd")` print karo. Woh `false` hona chahiye. `d` aur `c` match nahi karte.

Capital letter mat bhejna. File ka naam aur public class same rakho. Method `static` rakh sakte ho, jaise chapter ke program mein hai. Poora solution yahan se copy mat karna. `"abba"` aur `"abc"` ka count paper pe banao, phir code likho.

```text
2
2
true
false
```

## Q&A

:::qa
char minus 'a' interview mein kaise samjhaoge?
---
`char` ek number hai. Chhote letters ek ke baad ek encode hote hain. `'a'` ko zero maan lo to `'b'` ek hai aur `'z'` pachees hai. Wahi number array ka index ban jaata hai. Slot ke andar ginti rehti hai, letter nahi.

Yeh tab hi bolna jab input `a` se `z` ho. Bada letter is hisaab se `0` se `25` ke bahar chala jaata hai. Wahan array crash karti hai. Trick ko universal mat kehna. Use wade ke saath kehna.
:::

:::qa
Do alag frequency arrays aur plus-minus mein farak kya hai?
---
Do arrays mein aap pehle word ko ek tray mein ginte ho aur doosre ko doosri tray mein. Phir har index pe barabar dekhte ho. Samajhna seedha hai. Space do trays ki hai.

Plus-minus ek tray hai. Pehla word jodta hai, doosra ghataata hai. Barabar letters zero pe laut aate hain. Kam code hai, wahi `O(n)` time hai. Paper pe pehle do trays se samajh lo. Phir ek tray mein sikodo. Dono ka jawab same hona chahiye.
:::

:::qa
Anagram check mein sort kab choose karoge?
---
Jab alphabet ka wada na ho aur aap map nahi likhna chahte. Letters ko sort karke do strings compare kar sakte ho. Case aur ajeeb characters bhi sort ho jaate hain, bas compare ka rule clear rakho. Time `O(n log n)` ke kareeb hai, count wale `O(n)` se bada.

Jab problem saaf kahe lowercase English, tab `26` slots behtar hain. Sort galat nahi hai. Woh bas zyada kaam karta hai jahan seedha index mil sakta tha. Interviewer agar "count use karo" bole to sort mat dikhao.
:::

:::qa
true aur false print hone ka matlab kya hai?
---
`isAnagram` boolean lautat hai. `System.out.println` boolean ko words mein likhta hai. `true` ka matlab method ne `true` return kiya. Quotes nahi aati. Yeh `String` nahi hai jo aapne banayi ho.

Agar aap `1` aur `0` expect kar rahe ho, to output galat lagega jabki method sahi hai. Java mein boolean ka print yahi hai. Integer chahiye ho to alag se `1` ya `0` print karo. Is chapter ka program seedha boolean print karta hai.
:::

:::qa
Khali string aur ek letter wale string ko anagram method kaise dekhega?
---
Do khali strings ki length `0` hai. Loop nahi chalta. Saare slots zero hain. Jawab `true` hai. Koi letter na hona bhi same ginti hai.

Ek letter `"a"` aur `"b"` length mein barabar hain. `a` plus hota hai, `b` minus. Do slots non-zero rehte hain. Jawab `false` hai. `"a"` aur `"a"` plus minus karke zero ho jaate hain. Jawab `true` hai. Base cases alag se likhne ki zaroorat nahi. Wahi loop unhe cover karta hai.
:::

:::qa
Map ko 26 slots se replace karna hamesha upgrade kyun nahi hai?
---
Upgrade tab hota hai jab input ka set bada ya anjaan ho. Wahan array girti hai aur map chal jaata hai. Known lowercase word pe map bhi sahi jawab dega, lekin zyada code aur zyada constant cost ke saath. Fixed `26` pe seedha index sasta hai.

Interview mein pehle wada dohrao. "Sirf a se z hai?" Haan ho to array. Nahi ho to map. Yeh ek line yeh dikhati hai ki aapne tool ko problem se chuna, aadat se nahi.
:::
