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
name: Zomato
hi: Ek system jaise Zomato dish name ke letters ki ginti 26 slots mein rakh sakta hai aur order ko bhool sakta hai. Yeh Zomato ka search code nahi hai.
en: A system like Zomato could count the letters in a dish name with 26 slots and ignore the order of those letters. This is not Zomato's search code.
:::

:::steps
title: Letter counts
subtitle: Jaise Zomato dish name ke har letter ki ginti rakhe
nodes: a | b | c
captions: 2 | 2 | 1
pill: ok | 26 slots
step: 1. Slot | letter minus a, a ka index 0 | focus: 0
step: 2. aabbc | a do baar, b do baar, c ek baar | focus: 2
step: 3. Baaki | Jo letter nahi aaya, uski ginti zero | focus: 2
step: 4. b | Yeh node b hai. Picture mein iska kaam 2 hai. | focus: 1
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
hi: Ek system jaise Zomato do dish names ko same maan sakta hai jab letter counts match karein, chahe spelling ka order alag ho. Yeh Zomato ka menu rule nahi hai.
en: A system like Zomato could treat two dish names as the same letters when the counts match, even if the order of letters differs. This is not a Zomato menu rule.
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
step: 4. t | Yeh node t hai. Picture mein iska kaam slot hai. | focus: 3
step: 5. e | Yeh node e hai. Picture mein iska kaam slot hai. | focus: 4
step: 6. n | Yeh node n hai. Picture mein iska kaam slot hai. | focus: 5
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
name: Zomato
hi: Ek system jaise Zomato sirf a se z ke dish letters pe 26 slots use kare, aur mixed text pe map safer maan le. Yeh Zomato ka text stack nahi hai.
en: A system like Zomato could use 26 slots only for dish letters from a to z, and a map when the name mixes other characters. This is not Zomato's text stack.
:::

:::steps
title: Alphabet promise
subtitle: Jaise Zomato a se z pe array rakhe aur baaki pe map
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
2. [First Unique Character in a String](https://leetcode.com/problems/first-unique-character-in-a-string/). Do scans `O(n)`. Pehle ginti, phir left se pehla count `1`.
3. [Ransom Note](https://leetcode.com/problems/ransom-note/). Magazine ki ginti `O(n)`. Note usse zyada maange to false.
4. [Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/). Sab strings ke pehle characters. Khali list aur ek string alag hain.
5. [Is Subsequence](https://leetcode.com/problems/is-subsequence/). Do pointers `O(n)`. Yeh substring nahi hai. Beech ke characters chhoot sakte hain.
6. [Longest Palindrome by concatenating](https://leetcode.com/problems/longest-palindrome/). Counts `O(n)`. Ek odd count beech mein baith sakta hai.
7. [Reverse String](https://leetcode.com/problems/reverse-string/). Do pointers in place `O(n)` time `O(1)` space.
## Summary

- **1. A count of letters.** Sirf yeh yaad rakho kaun kitni baar aaya.
- **2. Anagrams.** Anagram ka matlab hai do strings mein wahi letters, wahi ginti, order kuch bhi.
- **3. Limits.** Wada toote to array galat slot pe jaata hai, ya seedha girta hai.
- `letter - 'a'` sirf `a` se `z` ke liye hai. Anagram se pehle length check karo. Plus aur minus ke baad har slot zero hona chahiye.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. `'d' - 'a'` kaun sa index hai? `count` us index pe kya rakhta hai, letter ya ginti?

:::answer
`'d' - 'a'`, `count` se shuru karo. `O(1)` mein us slot tak pahunchte ho, kyunki index seedha hisaab se milta hai. Word ki length `n` ho to poora count ek loop hai, `O(n)`. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

2. `aabbc` mein `count[2]` `1` kyun hai, aur `count[3]` print kyun nahi hota?

:::answer
`aabbc`, `count[2]`, `1`, `count[3]` se shuru karo. Yeh count baad mein hashing ka chhota bhai lagega. Fixed alphabet ho to array seedha aur tez hota hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

3. `listen` aur `silent` anagram hain. Ek letter ki position alag hone se count kyun nahi bigadta?

:::answer
`listen`, `silent` se shuru karo. `listen` aur `silent` ko alag order mein padho. Dono mein `l, i, s, t, e, n` ek-ek baar hain. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

4. `rat` aur `car` same length hain, phir bhi `false` kyun hai? Kaun se slots zero nahi bachte?

:::answer
`rat`, `car`, `false` se shuru karo. Khali string do ho to length same hai, loop nahi chalta, saare slots zero hain, jawab `true` hai. Yeh edge case method ke rule se nikalta hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

5. Length check hata do aur `b` ko chhota kar do. Code galat `false` dega, ya gir sakta hai? Kyun?

:::answer
`b`, `false` se shuru karo. Alag length ho to anagram ho hi nahi sakta, kyunki letters ki kul ginti alag hai. `isAnagram` shuru mein `a.length() != b.length()` pe `false` lautata hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
:::

6. `"Ab"` is `26` slot wale count pe kyun unsafe hai? Map us case mein kya alag karta hai?

:::answer
`"Ab"`, `26` se shuru karo. Agar problem bole ki case matter nahi karta, to pehle dono strings ko chhote letters mein badlo, phir yeh array chalao. Yahan count bhi case sunega, aur capital pe gir bhi sakta hai. Khali input, ek item, aur missing value bhi check karo. Method crash kiye bina khatam honi chahiye, aur missing case normal jawab hona chahiye.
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
