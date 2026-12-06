---
title: Two Pointers
slug: two-pointers
section: dsa
description: Sorted pair sum from both ends, aur palindrome check.
tags: [two-pointers, pair, palindrome]
---

## Introduction

Do numbers ek line mein baithe hain, aur woh line sorted hai: chhota left pe, bada right pe. Pair dhoondhne ka seedha tarika har number ko har doosre number se jodna hai. Woh kaam karta hai, lekin same region ko baar baar chhuta hai. Two pointers is kaam ko ek walk bana dete hain. Ek pointer left end pe khada hota hai. Doosra pointer right end pe khada hota hai. Dono beech ki taraf aate hain, aur har step pe ek index chhoot jaata hai.

Is chapter mein teen sawal hain. Sorted array pe dono ends se pair ka sum kaise check hota hai, aur kaun sa pointer hilta hai? Palindrome pe wahi do ends characters pe kaise lagte hain? Yeh sum wala rule kab toot jaata hai, jab data sorted nahi hota?

Yahan pointer ka matlab memory address nahi hai. Jo pointer C mein address rakhta hai, woh is chapter ka topic nahi hai. Yahan pointer ek index hai. `i` array ki ek jagah dikhata hai. `j` doosri jagah dikhata hai. Naam isliye pointer hai kyunki dono jagah dikhate hain, aur dono sirf ek kadam chalte hain. Aap `int` variables pehle se jaante ho. Naya hissa yeh faisla hai ki kaun sa variable badhe aur kaun sa ghate.

Main examples chhote rakhunga, taaki aap ungli se trace kar sako. Array `1, 2, 4, 7` hai. Isme `2 + 4` target `6` banata hai, isliye pair hai. Koi do alag numbers `10` nahi banate. String `level` aage se aur peeche se same hai, isliye palindrome hai. String `java` pehle character pe hi toot jaati hai. Program yahi chaar lines print karega. Pehle table haath se chalao, phir output se milao.

## 1. Both ends

:::company
name: Swiggy
hi: Swiggy yeh khule mein karta hai: customer khana order karta hai, restaurant accept karta hai, aur delivery partner wahi order le jaata hai. Diagram yahi dikhata hai: sorted price list ke do ends se ek chhoti aur ek badi price jod kar pair dhoondh hai.
en: Swiggy adds a small price and a large price from the two ends of a sorted price list. In public, a customer places a food order, the restaurant accepts it, and a delivery partner carries that order.
:::

:::steps
title: Sorted price pair
subtitle: Jaise Swiggy ki sorted price list ke do ends
nodes: Left 1 | Right 7 | Right 4 | Pair 2+4
captions: i = 0 | sum 8 | sum 5 | sum 6
pill: ok | target 6
step: 1. Pehli jodi | 1 aur 7 ka sum 8 hai, right end 7 se 4 pe aata hai | focus: 0
step: 2. Left badhta hai | 1 aur 4 ka sum 5 hai, left end 1 se 2 pe badhta hai | focus: 1
step: 3. Pair milta hai | 2 aur 4 ka sum 6 hai, walk yahin ruk jaati hai | focus: 2
step: 4. Pair 2+4 | "Sorted price pair" mein Pair 2+4 aakhri stop hai, Right 4 ke baad. Neeche likha "sum 6" batata hai ki is stop pe kya dekhna hai: Pair 2+4 ka matlab yahan sum 6 hai. | focus: 3
:::

Pair sum mein dono pointers array ke do ends se shuru hote hain. Beech ke indexes tab tak chhupe rehte hain jab tak koi end unki taraf na aaye.

### 1.1 Sorted array

:::steps
title: Sorted array
subtitle: Jaise Sorted array ko chhote example se trace karo
nodes: 1, 2, 4, 7 | 1 | 2 | 4
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 1, 2, 4, 7 | Sorted ka matlab hai agla number pichhle se bada hai, ya kam se kam barabar hai. | focus: 0
step: 2. 1 | Is order ki wajah se aap har pair khole bina faisla kar sakte ho. | focus: 1
step: 3. 2 | Jo index abhi left pointer pe hai, woh bache hue hisse ka sabse chhota number hai. | focus: 2
step: 4. 4 | Jo index right pointer pe hai, woh bache hue hisse ka sabse bada number hai. | focus: 3
:::

Sorted ka matlab hai agla number pichhle se bada hai, ya kam se kam barabar hai. `1, 2, 4, 7` is order pe khara hai. Is order ki wajah se aap har pair khole bina faisla kar sakte ho. Jo index abhi left pointer pe hai, woh bache hue hisse ka sabse chhota number hai. Jo index right pointer pe hai, woh bache hue hisse ka sabse bada number hai. Yeh do baatein sirf sorted array deti hai. Unsorted array mein end sirf "aakhri slot" hota hai, sabse bada number nahi.

Sochiye ek scale. Left pan abhi ka chhota number hai. Right pan abhi ka bada number hai. Dono ka sum target se milao. Sum exactly target hai to pair mil gaya. Sum target se kam hai to left pan ko aur chhota karne ka koi faayda nahi, kyunki woh pehle se sabse chhota hai aur right pan pehle se sabse bada hai. Chhota sum tabhi badhta hai jab left pointer right ki taraf badhe. Sorted line mein naya left number purane se bada hota hai, isliye sum upar jaata hai.

Sum target se zyada ho to right pan ko chhota karna padta hai. Right pointer left ki taraf aata hai. Naya right number purane se chhota hota hai, isliye sum neeche aata hai. Dono pointers ek saath beech ki taraf aate hain. Koi pointer peeche nahi lautta. Ek baar left index chhoot gaya, woh number kisi baad ke pair mein nahi aata. Ek baar right index chhoot gaya, woh bhi nahi aata. Yahi "ek walk" hai.

Char numbers pe nested loops yeh pairs dekhte hain: `1` ke saath `2`, `4`, aur `7`, phir `2` ke saath `4` aur `7`, phir `4` ke saath `7`. Two pointers har step pe ek index hata dete hain, aur us index ko dobara shuru se scan nahi karte. Chhoti list pe farak chhota dikhta hai. Lambi sorted list pe yahi habit kaam aati hai, kyunki har index ek direction mein jaata hai. Sort khud alag kaam hai. Is file ka array pehle se sorted hai, isliye method ke andar sort nahi likha.

### 1.2 Which side moves

`hasPair` shuru mein `i` ko `0` pe rakhta hai aur `j` ko `a.length - 1` pe. Char slots hain, isliye `j` shuru mein `3` hai. Loop ki condition `i < j` hai. Dono ek hi slot pe aa gaye to ruk jao. Ek slot ko khud ke saath jodna pair nahi hota. `7 + 7` tabhi `14` hai jab array mein do alag `7` hon. Is array mein `7` ek hi hai. Agar condition `i <= j` hoti, to pointer khud se mil kar jhootha `true` de sakta tha. `i < j` us jhooth ko rokta hai.

Target `6` ki walk seedhi hai. Pehle `1 + 7 = 8`. `8` target se bada hai, isliye right pointer `7` ko chhod kar `4` pe aa jaata hai. Phir `1 + 4 = 5`. `5` target se chhota hai, isliye left pointer `1` ko chhod kar `2` pe aa jaata hai. Phir `2 + 4 = 6`. Sum target ke barabar hai, method `true` return kar deta hai. Baaki slots nahi dekhe jaate. `main` isi call ko pehle print karta hai.

`1` ko chhodna safe isliye tha kyunki `1` ka sabse bada partner `7` tha, aur woh sum `8` ban chuka tha. Uske baad `7` hatt gaya. `1` ke saath jo partners bache hain, woh `7` se chhote hain, isliye unka sum `8` se bhi chhota hoga. Target `6` unme se ek pe mil bhi jaaye, jaise `1 + 4` nahi mila aur `2 + 4` mil gaya, to left badhne ke baad hi woh pair dikhta hai. Right se ek bada number hatane ke baad left ko mauka milta hai.

Target `10` nayi call hai. `i` aur `j` method ke local variables hain, isliye pehli call ke pointers doosri call mein nahi bachte. Phir se `i` zero pe hai aur `j` aakhri index pe hai. `1 + 7 = 8`, jo `10` se chhota hai. `1` ka sabse bada partner bhi kam pad gaya, isliye `1` kabhi `10` nahi bana sakta. Left badhta hai. `2 + 7 = 9`, phir bhi kam. `2` bhi hatt jaata hai. `4 + 7 = 11`, jo zyada hai, isliye `7` is `4` ke liye bada hai. Right pointer left aata hai aur `i` se mil jaata hai. Loop rukta hai. Method `false` return karta hai.

`4 + 2` aur `1 + 4` is call mein alag se check nahi hote, aur unki zaroorat bhi nahi. `2` pehle hi isliye chhoot chuka hai kyunki `2 + 7` sirf `9` tha. `7` us waqt sabse bada available partner tha. Chhota partner sum ko `10` tak nahi le jaata. Yahi sorted order ka faayda hai: jo pair chhota pad gaya, uska left number poori tarah retire ho jaata hai.

```java PairSum.java run
public class PairSum {
    static boolean hasPair(int[] a, int target) {
        int i = 0, j = a.length - 1;
        while (i < j) {
            int sum = a[i] + a[j];
            if (sum == target) return true;
            if (sum < target) i++;
            else j--;
        }
        return false;
    }
    public static void main(String[] args) {
        // lesson sample
        int[] a = {1, 2, 4, 7};
        System.out.println(hasPair(a, 6));
        System.out.println(hasPair(a, 10));
    }
}
```

**Expected output**

```output
true
false
```

Pehli line target `6` hai, isliye `true`. Doosri line target `10` hai, isliye `false`. Java `boolean` ko quotes ke bina print karta hai. Array `1, 2, 4, 7` mein pair `2 + 4` hai, aur `10` ka koi pair nahi hai. Agar doosri line `true` aa jaye, to ya to target badal gaya hai, ya array ka order sorted nahi raha. Method khud sort nahi karta.

## 2. Palindrome

:::company
name: Netflix
hi: Netflix yeh khule mein karta hai: viewer play dabata hai aur woh title stream hona shuru hota hai. Diagram yahi dikhata hai: ek order code ke do ends ke letters milakar dekhe ki code ulta bhi wahi hai.
en: Netflix compares letters at both ends of an order code to see if the code reads the same backward. In public, a viewer presses play and that title starts streaming.
:::

:::steps
title: Ends of an order code
subtitle: Jaise Netflix ke order code ke do ends
nodes: l at 0 | e at 1 | v in middle
captions: matches l | matches e | no partner
pill: ok | level
step: 1. Pehli jodi | index 0 ka l index 4 ke l se milta hai, dono pointers beech aate hain | focus: 0
step: 2. Beech akela | e aur e milte hain, odd length ka v bina partner ke reh jaata hai | focus: 1
step: 3. v in middle | "Ends of an order code" mein v in middle aakhri stop hai, e at 1 ke baad. Neeche likha "no partner" batata hai ki is stop pe kya dekhna hai: v in middle ka matlab yahan no partner hai. | focus: 2
:::

Palindrome pe bhi do ends hain. Farq yeh hai ki yahan sum nahi banta. Yahan do characters ki jodi match honi chahiye, aur dono pointers hamesha saath chalte hain.

### 2.1 Compare chars

:::steps
title: Compare chars
subtitle: Jaise Compare chars ko chhote example se trace karo
nodes: level | l | e | v
captions: shuru | check | result | edge
pill: ok | trace
step: 1. level | Palindrome ka matlab hai string aage se padho ya peeche se, characters same order mein aayein. | focus: 0
step: 2. l | Peeche se bhi wahi paanch characters hain. | focus: 1
step: 3. e | aage se se shuru hoti hai aur peeche se se shuru hoti hai. | focus: 2
step: 4. v | ka matlab hai yeh do jagah same letter nahi hain. | focus: 3
:::

Palindrome ka matlab hai string aage se padho ya peeche se, characters same order mein aayein. `level` aage se `l`, `e`, `v`, `e`, `l` hai. Peeche se bhi wahi paanch characters hain. `java` aage se `j` se shuru hoti hai aur peeche se `a` se shuru hoti hai. Pehli jodi hi alag hai.

`i` index `0` se chalta hai. `j` `s.length() - 1` se chalta hai. `charAt` us index ka `char` deta hai. `s.charAt(i) != s.charAt(j)` ka matlab hai yeh do jagah same letter nahi hain. Ek mismatch kaafi hai. Method usi waqt `false` return kar deta hai. Baaki string dekhne se woh mismatch theek nahi hota, isliye aage compare karna bekaar hai.

Jab dono characters barabar hon, tab `i` ek badhta hai aur `j` ek ghatta hai. Sum wale code mein kabhi sirf `i` badhta tha aur kabhi sirf `j` ghatta tha. Palindrome mein aisa adha step nahi hota. Mirror ke dono side saath chalte hain. Left ko aage badha kar right ko wahin rok doge to aap agli jodi ko mirror nahi bana rahe. Aap ek letter ko doosri jagah ke letter se mila rahe ho.

Java `char` compare case dekhta hai. `'L'` aur `'l'` barabar nahi hain. `Level` is method mein palindrome nahi banega, kyunki pehla character capital hai aur aakhri small hai. Is file ke samples pure small letters hain. Space bhi character hai. Yeh method space, comma, ya digit ko skip nahi karta. Jo index string mein hai, woh compare mein aata hai. Interview kabhi kehta hai sirf letters rakho aur baaki hata do. Woh alag safai hai. Is program mein woh safai nahi hai, aur sample strings mein hatane layak kuch hai bhi nahi.

### 2.2 Meet in the middle

`level` ki length `5` hai, isliye `j` shuru mein `4` hai. Index `0` ka `l` index `4` ke `l` se milta hai. `i` `1` ho jaata hai, `j` `3` ho jaata hai. Index `1` ka `e` index `3` ke `e` se milta hai. `i` `2` ho jaata hai, `j` `2` ho jaata hai. Ab `i < j` false hai. Loop rukta hai. Beech ka `v` akela reh gaya. Odd length mein beech wala character apna hi mirror hota hai. Use doosre character ki zaroorat nahi. Koi mismatch mila nahi, isliye method `true` return karta hai.

`java` ki length `4` hai, isliye `j` shuru mein `3` hai. Index `0` pe `j` hai aur index `3` pe `a` hai. Yeh dono barabar nahi. Method turant `false` return karta hai. Beech ke `a` aur `v` is call mein `charAt` se compare hi nahi hote. Even length mein koi akela middle character nahi hota. Agar string `abba` hoti, to pehle `a` aur `a`, phir `b` aur `b`, phir pointers mil jaate, aur result `true` hota. Woh string is file mein nahi hai. Print sirf `level` aur `java` ka hai.

Ek letter ki string, jaise `a`, mein `i` aur `j` dono `0` hote hain. Loop ek baar nahi chalta. Mismatch ka mauka hi nahi banta, isliye result `true` hota hai. Yeh program us string ko print nahi karta. Rule samajhne ke liye kaafi hai: jab tak koi jodi na toote, method end tak `true` hi maanta hai. Dono pointers beech mein milte hain, ya ek character pe tik jaate hain. Wahi "meet in the middle" hai.

```java PalindromeCheck.java run
public class PalindromeCheck {
    static boolean isPal(String s) {
        int i = 0, j = s.length() - 1;
        while (i < j) {
            if (s.charAt(i) != s.charAt(j)) return false;
            i++;
            j--;
        }
        return true;
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(isPal("level"));
        System.out.println(isPal("java"));
    }
}
```

**Expected output**

```output
true
false
```

Pehli line `level` hai, isliye `true`. Doosri line `java` hai, isliye `false`. `level` palindrome hai kyunki uske ends `l` se `l` aur phir `e` se `e` milte hain, aur beech ka `v` akela reh jaata hai. `java` palindrome nahi hai kyunki `j` aur `a` pehli hi check pe alag hain. Dono lines `boolean` hain, pair sum wale program ki tarah. Sawal badal gaya hai, print ka type nahi.

## 3. When this fails

:::company
name: IRCTC
hi: IRCTC yeh khule mein karta hai: passenger train book karta hai aur site us booking ka PNR dikhati hai. Diagram yahi dikhata hai: unsorted price list pe ends ko min aur max maan le to asli pair chhoot hai.
en: IRCTC misses a real pair if unsorted prices are treated as a minimum at the left end and a maximum at the right end. In public, a passenger books a train and the site shows that booking's PNR.
:::

:::steps
title: Unsorted ends miss the pair
subtitle: Jaise IRCTC ki unsorted price list ke ends
nodes: 7 left | 2 right | 4+2
captions: sum 9 | dropped | real pair 6
pill: warn | false
step: 1. Right hat jaata hai | 7 aur 2 ka sum 9 hai, rule right end 2 ko hata deta hai | focus: 0
step: 2. Pair chhoot gaya | 4 aur 2 target 6 tha, kyunki right end sabse bada nahi tha | focus: 1
step: 3. 4+2 | "Unsorted ends miss the pair" mein 4+2 aakhri stop hai, 2 right ke baad. Neeche likha "real pair 6" batata hai ki is stop pe kya dekhna hai: 4+2 ka matlab yahan real pair 6 hai. | focus: 2
:::

Dono ends ka sum tab ek honest walk hai jab aap har step pe yeh keh sako: left pe bacha hua sabse chhota hai, right pe bacha hua sabse bada hai. Yeh sentence sorted array ka hai. Uske bina wahi `if` galat index ko retire kar deta hai.

### 3.1 Unsorted data

:::steps
title: Unsorted data
subtitle: Jaise Unsorted data ko chhote example se trace karo
nodes: 7, 1, 4, 2 | 6 | 4 + 2 | 2
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 7, 1, 4, 2 | Agar bina sort kiye wahi ends wala code chalao, to value pe hai aur value pe hai. | focus: 0
step: 2. 6 | Code right pointer ko left karega, kyunki use lagta hai right end bada number hai. | focus: 1
step: 3. 4 + 2 | Agle step 7 + 4 = 11, phir bhi bada, right pointer phir left. | focus: 2
step: 4. 2 | Pointers mil jaate hain aur method bol deta hai. | focus: 3
:::

Array `7, 1, 4, 2` lo, target `6`. Isme `4 + 2` hai, indexes `2` aur `3`. Agar bina sort kiye wahi ends wala code chalao, to `i` value `7` pe hai aur `j` value `2` pe hai. Sum `9` hai, target se bada. Code right pointer ko left karega, kyunki use lagta hai right end bada number hai. `2` hatt jaata hai. Agle step `7 + 4 = 11`, phir bhi bada, right pointer phir left. Phir `7 + 1 = 8`, phir bhi bada. Pointers mil jaate hain aur method `false` bol deta hai. Pair array mein tha. Rule ne use phenk diya.

Galti addition ki nahi thi. Galti is belief ki thi ki right end sabse bada bacha hua number hai. Is array mein right end `2` hai, jo chhota hai, aur `7` left end pe baitha bada number hai. Bada sum dekh kar right ko hatana tabhi sahi hai jab right se left tak numbers chhote hote jaayein. Yahan `4`, `2` ke left mein hai aur unka sum exactly `6` hai. Code ne `2` ko "zyada bada partner" samajh kar hata diya. Sorted maanne ki aadat unsorted data pe jhooth bolti hai.

Agar sawal sirf haan ya na poochta hai, to pehle sort kar sakte ho, phir yahi pointers chala sakte ho. Sort ke baad yahi numbers `1, 2, 4, 7` ban jaate hain, aur target `6` pe `true` milta hai. Sort values ka order badal deta hai. Agar sawal original jagah maangta hai, jaise "kaun se index the", to sirf sort kar dena woh jagah mita deta hai. `4` sort ke baad doosri jagah pe nahi rehta jab tak aap purana index us value ke saath save na karo. Haan ya na wale program ko original index ki zaroorat nahi, isliye `PairSum` indexes print hi nahi karta. Woh `true` ya `false` deta hai.

### 3.2 Use a map instead

:::steps
title: Use a map instead
subtitle: Jaise Use a map instead ko chhote example se trace karo
nodes: 1, 2, 4, 7 | n | O(n) | O(1)
captions: shuru | check | result | edge
pill: ok | trace
step: 1. 1, 2, 4, 7 | Original index chahiye aur array ko hilana mana hai, to map us yaad ko rakhta hai. | focus: 0
step: 2. n | Jo number dekh liya, uska index map mein rakh do. | focus: 1
step: 3. O(n) | Agle number pe poocho: target minus yeh number pehle aa chuka hai kya? | focus: 2
step: 4. O(1) | Aa chuka hai to pair mil gaya, aur map purana index de deta hai. | focus: 3
:::

Original index chahiye aur array ko hilana mana hai, to map us yaad ko rakhta hai. Left se right chalo. Jo number dekh liya, uska index map mein rakh do. Agle number pe poocho: target minus yeh number pehle aa chuka hai kya? Aa chuka hai to pair mil gaya, aur map purana index de deta hai. Array ka order wahi rehta hai. Yeh agle hashing chapter ka kaam hai. Yahan itna dekho ki two pointers har pair sawal ka tool nahi hain. Tool us waqt fit hai jab ends ka matlab clear ho.

Nested loops bhi sahi jawaab de dete hain, chahe array sorted ho ya na ho. Bahar wala index ek number pakde, andar wala uske right ko check kare. Char numbers pe yeh padhne mein bhi aasaan hai. Lambi list pe pairs tez badhte hain, kyunki har naya number purane sab ke saath judta hai. Sorted two pointers har index ko ek direction mein chhodte hain. Map har index ko ek baar dekhta hai aur extra memory mein key rakhta hai. Palindrome pe map ki zaroorat nahi, kyunki string ka order khud sawal hai. Usme ends se compare karna hi seedha hai. Sum pe pehle yeh poocho: array sorted hai kya, aur jawaab mein index chahiye kya. Us hisaab se tool chuno.

> Yaad rakho: pair sum ke two pointers tab sahi chalte hain jab array sorted ho. Left tab badhta hai jab sum chhota ho, right tab ghatta hai jab sum bada ho. Palindrome pe dono ends ke characters milte hain, aur ek mismatch poori string ko false kar deta hai.

## Complexity

`1, 2, 4, 7` pe pair sum ke pointers sirf andar aate hain. Har index left se ya right se ek baar chhoot sakta hai. Loop body `n` se zyada baar nahi chalti. Time `O(n)`, extra space `O(1)`, do integers. Nested pairs `O(n^2)` hote. Target `6` teesre step pe milta hai. Target `10` pointers ke milne pe false hai.

Khali array pe `j` `-1` hai, `i < j` false, `O(1)` mein false. Ek element pair nahi hai. Duplicates sorted hon to `2, 2` target `4` tabhi true hai jab do alag slots hon. `i < j` same slot ko pair nahi banne deta.

Palindrome `level` aadhe comparisons karta hai, time `O(n)`, space `O(1)` agar characters ko jagah pe padho. Ulti copy `O(n)` space hai, zaroori nahi. Unsorted pair pe yeh rule galat hai. Tab map average `O(n)` time aur `O(n)` space, ya nested `O(n^2)` time `O(1)` space.

| Kaam | Time | Space | Kyun |
| --- | --- | --- | --- |
| Sorted pair sum | `O(n)` | `O(1)` | Dono ends andar. Har index ek direction mein ek baar. |
| Palindrome | `O(n)` | `O(1)` | Aadhe pairs. Ulti string banani space ko `O(n)` kar deti hai. |
| Unsorted fallback, map | `O(n)` | `O(n)` | Average hash. Worst chain `O(n)` lookup ho sakti hai. |
| Unsorted fallback, loops | `O(n^2)` | `O(1)` | Har jodi. Chhoti list pe theek, lambi list pe dheema. |

## Interview practice

Neeche public problems hain, isi chapter ke shape ki. Link statement kholta hai. Code se pehle edge case ka naam lo. Company box sirf analogy hai. Yeh naam LeetCode ke public titles hain.

1. [Two Sum II](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/). Sorted hai isliye ends chalenge. 1-index wapas dena. Ek element aur khali input pair nahi dete.

:::answer
**Jawab:** 1-based indexes `1` aur `2`.

`2, 7, 11, 15`, target `9`. `2 + 15 = 17`, right peeche. `2 + 11 = 13`, right peeche. `2 + 7 = 9`, ruk jao. Print `i + 1` aur `j + 1`, yaani `1` aur `2`. Array sorted hai isliye ends chal sakte hain. 0-based `0` aur `1` sawal ka format nahi.

```java Dsa07I1.java run
public class Dsa07I1 {
    public static void main(String[] args) {
        // ends move inward, then add 1 for the 1-based answer
        int[] a = {2, 7, 11, 15};
        int target = 9;
        int i = 0;
        int j = a.length - 1;
        while (i < j) {
            int sum = a[i] + a[j];
            if (sum == target) break;
            if (sum < target) i++;
            else j--;
        }
        System.out.println(i + 1);
        System.out.println(j + 1);
    }
}
```

**Expected output**

```output
1
2
```

**Time and space:** Walk `O(n)` time aur `O(1)` space hai.

**Edges:** Ek element aur khali input pair nahi dete. Do same numbers tabhi chalenge jab indexes alag hon. Unsorted ho to pehle sort, lekin 1-based original index phir alag se bachana padega.
:::

2. [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/). Letters aur digits ke alawa skip. Khali string true hai. Case fold karo.

:::answer
**Jawab:** `true`.

`A man, a plan, a canal: Panama` ke ends pe `A` aur `a` hain. Case fold ke baad dono `a` hain. Comma, space, aur colon beech mein skip ho jaate hain, pointers sirf letter ya digit pe rukte hain. Aakhiri letters `amanaplanacanalpanama` ban jaate hain, aur har jodi milti hai. Khali string pe koi jodi toot-ti hi nahi, isliye `true`. Commas ko letter maan ke compare karoge to pehli hi alag character pe `false` aa jaayega.

```java Dsa07I2.java run
public class Dsa07I2 {
    public static void main(String[] args) {
        // skip anything that is not a letter or a digit, then fold case
        String s = "A man, a plan, a canal: Panama";
        int i = 0;
        int j = s.length() - 1;
        boolean ok = true;
        while (i < j) {
            while (i < j && !Character.isLetterOrDigit(s.charAt(i))) i++;
            while (i < j && !Character.isLetterOrDigit(s.charAt(j))) j--;
            if (Character.toLowerCase(s.charAt(i)) != Character.toLowerCase(s.charAt(j))) ok = false;
            i++;
            j--;
        }
        System.out.println(ok);
    }
}
```

**Expected output**

```output
true
```

**Time and space:** Walk `O(n)` time aur `O(1)` space hai.

**Edges:** Khali string `true`. Ek letter `true`. Sirf punctuation `true`. Case alag ho to fold ke bina `false` ho sakta hai.
:::

3. [Container With Most Water](https://leetcode.com/problems/container-with-most-water/). Chhoti height wala pointer hatao. Time `O(n)`. Har jodi `O(n^2)` hai.

:::answer
**Jawab:** area `49` hai.

Heights `1, 8, 6, 2, 5, 4, 8, 3, 7`. Shuru `min(1, 7) * 8 = 8`. Chhoti height left hai, `i` aage. `min(8, 7) * 7 = 49`. Ab right chhoti hai, `j` peeche. Aage koi width itna area nahi banati. Har pair `O(n^2)` hai. Chhoti side hataane ka walk `O(n)` hai, kyunki width kam hone pe lambi height hi area bacha sakti hai.

```java Dsa07I3.java run
public class Dsa07I3 {
    public static void main(String[] args) {
        // drop the pointer on the shorter side
        int[] h = {1, 8, 6, 2, 5, 4, 8, 3, 7};
        int i = 0;
        int j = h.length - 1;
        int best = 0;
        while (i < j) {
            int area = Math.min(h[i], h[j]) * (j - i);
            if (area > best) best = area;
            if (h[i] < h[j]) i++;
            else j--;
        }
        System.out.println(best);
    }
}
```

**Expected output**

```output
49
```

**Time and space:** Walk `O(n)` time aur `O(1)` space hai.

**Edges:** Do heights se kam pe area `0`. Barabar heights pe koi ek side hata sakte ho. Unsorted heights yahan normal hain, sort mat karo, index hi width hai.
:::

4. [3Sum](https://leetcode.com/problems/3sum/). Sort `O(n log n)`, phir har index pe pair scan. Duplicates skip karo warna same triple baar baar aayegi.

:::answer
**Jawab:** `-1 -1 2` aur `-1 0 1`.

Sort ke baad `-4, -1, -1, 0, 1, 2`. `i` pe `-1`, left aur right ` -1` aur `2` sum `0`. Phir `0` aur `1` sum `0`. Duplicate `-1` ko `i` pe skip karo, warna wahi triple phir aayegi. Sort `O(n log n)`, har index pe pair scan, total `O(n^2)`.

```java Dsa07I4.java run
public class Dsa07I4 {
    public static void main(String[] args) {
        // sort, then a pair scan that skips duplicate values
        int[] a = {-1, 0, 1, 2, -1, -4};
        java.util.Arrays.sort(a);
        for (int i = 0; i < a.length; i++) {
            if (i > 0 && a[i] == a[i - 1]) continue;
            int l = i + 1;
            int r = a.length - 1;
            while (l < r) {
                int sum = a[i] + a[l] + a[r];
                if (sum == 0) {
                    System.out.println(a[i] + " " + a[l] + " " + a[r]);
                    l++;
                    r--;
                    while (l < r && a[l] == a[l - 1]) l++;
                    while (l < r && a[r] == a[r + 1]) r--;
                } else if (sum < 0) {
                    l++;
                } else {
                    r--;
                }
            }
        }
    }
}
```

**Expected output**

```output
-1 -1 2
-1 0 1
```

**Time and space:** Time `O(n^2)` hai aur sort ke alawa extra space `O(1)` hai, output alag.

**Edges:** Teen se kam elements pe koi triple nahi. Sab zero `0 0 0` ek baar. Duplicates skip na karo to same triple do baar aati hai. Unsorted input pe pehle sort.
:::

5. [Remove Duplicates from Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/). Ek slow pointer `O(n)` time `O(1)` space. Unsorted pe pehle sort alag bill hai.

:::answer
**Jawab:** length `2`, values `1, 2`.

`1, 1, 2` pe slow `w` `1` se shuru, kyunki pehla number unique prefix hai. Doosra `1` pehle wale jaisa hai, skip. `2` alag hai, index `1` pe likho. Nayi length `2`. Unsorted pe yahi padosi test galat hai, pehle sort alag bill hai.

```java Dsa07I5.java run
public class Dsa07I5 {
    public static void main(String[] args) {
        // slow pointer writes the next new value
        int[] a = {1, 1, 2};
        int w = 1;
        for (int i = 1; i < a.length; i++) {
            if (a[i] != a[w - 1]) a[w++] = a[i];
        }
        System.out.println(w);
        System.out.println(a[0]);
        System.out.println(a[1]);
    }
}
```

**Expected output**

```output
2
1
2
```

**Time and space:** Sorted input pe `O(n)` time aur `O(1)` space hai.

**Edges:** Khali array length `0`. Ek element length `1`. Sab unique ho to length poori rehti hai. Duplicates ke beech unique ho to bhi sorted hona zaroori hai.
:::

6. [Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/). Do pointers ya do prefix max `O(n)`. Har jodi `O(n^2)` hai.

:::answer
**Jawab:** paani `6` hai.

Do pointers, har side ka ab-tak max. Chhoti side decide karti hai us column ka paani, kyunki doosri side kam se kam utni unchi hai. Har pair dekhna `O(n^2)` hai. Do prefix max arrays bhi `O(n)` time hain, space `O(n)`. Yahan extra arrays nahi.

```java Dsa07I6.java run
public class Dsa07I6 {
    public static void main(String[] args) {
        // the shorter side decides how much water this column can hold
        int[] h = {0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1};
        int lo = 0;
        int hi = h.length - 1;
        int leftMax = 0;
        int rightMax = 0;
        int water = 0;
        while (lo < hi) {
            if (h[lo] < h[hi]) {
                if (h[lo] >= leftMax) leftMax = h[lo];
                else water += leftMax - h[lo];
                lo++;
            } else {
                if (h[hi] >= rightMax) rightMax = h[hi];
                else water += rightMax - h[hi];
                hi--;
            }
        }
        System.out.println(water);
    }
}
```

**Expected output**

```output
6
```

**Time and space:** Walk `O(n)` time aur `O(1)` extra space hai.

**Edges:** Khali aur ek column pe paani `0`. Do columns ke beech width `0` hai is formula mein. Unsorted heights normal hain. Negative height is sawal ka wada nahi.
:::

7. [Sort Colors](https://leetcode.com/problems/sort-colors/). Teen pointers, ek walk `O(n)` `O(1)`. Sirf teen values.

:::answer
**Jawab:** `0, 0, 1, 1, 2, 2`.

`lo` agla zero, `hi` agla two, `mid` scan. `2` `hi` se swap, `mid` ruka rehta hai. `0` `lo` se swap, dono aage. `1` pe sirf `mid` aage. Teen values ka wada hai. Chaar values ho to yeh teen buckets kam padte hain.

```java Dsa07I7.java run
public class Dsa07I7 {
    public static void main(String[] args) {
        // three pointers, one walk, only 0 1 2
        int[] a = {2, 0, 2, 1, 1, 0};
        int lo = 0;
        int mid = 0;
        int hi = a.length - 1;
        while (mid <= hi) {
            if (a[mid] == 0) {
                int t = a[lo];
                a[lo] = a[mid];
                a[mid] = t;
                lo++;
                mid++;
            } else if (a[mid] == 1) {
                mid++;
            } else {
                int t = a[hi];
                a[hi] = a[mid];
                a[mid] = t;
                hi--;
            }
        }
        for (int x : a) System.out.println(x);
    }
}
```

**Expected output**

```output
0
0
1
1
2
2
```

**Time and space:** Ek walk `O(n)` time aur `O(1)` space hai.

**Edges:** Khali array pe kuch nahi. Ek value wahi rehti hai. Sirf `1` ho to `mid` sirf aage badhta hai. `0` aur `2` ke order input pe depend karta hai, output nahi.
:::
## Summary

- **1. Both ends.** Pair sum mein dono pointers array ke do ends se shuru hote hain.
- **2. Palindrome.** Yahan do characters ki jodi match honi chahiye, aur dono pointers hamesha saath chalte hain.
- **3. When this fails.** Dono ends ka sum tab ek honest walk hai jab aap har step pe yeh keh sako: left pe bacha hua sabse chhota hai, right pe bacha hua sabse bada hai.
- pair sum ke two pointers tab sahi chalte hain jab array sorted ho. Left tab badhta hai jab sum chhota ho, right tab ghatta hai jab sum bada ho. Palindrome pe dono ends ke characters milte hain, aur ek mismatch poori string ko false kar deta hai.
- Trace dubara padho, khali input aur ek item ka case bhi.
## Practice Questions

1. Array `1, 2, 4, 7` aur target `6` pe kaun si values milti hain, aur pointers wahan tak kaise pahunchte hain?

:::answer
**Jawab:** values `2` aur `4` milti hain. Sum `6` hai.

`i` `1` pe hai, `j` `7` pe. `1 + 7 = 8`, target `6` se bada, isliye `j` `4` pe aa jaata hai. `1 + 4 = 5`, target se chhota, isliye `i` `2` pe aa jaata hai. `2 + 4 = 6`. Yahi pair. `7` pehle hatt chuka tha kyunki woh `1` ke saath already zyada tha. `1` baad mein hatta kyunki `4` ke saath woh kam pad gaya.

```java Dsa07Q1.java run
public class Dsa07Q1 {
    public static void main(String[] args) {
        // 1+7 is too big, 1+4 is too small, 2+4 hits
        int[] a = {1, 2, 4, 7};
        int target = 6;
        int i = 0;
        int j = a.length - 1;
        System.out.println(a[i] + a[j]);
        j--;
        System.out.println(a[i] + a[j]);
        i++;
        System.out.println(a[i] + a[j]);
        System.out.println(a[i]);
        System.out.println(a[j]);
    }
}
```

**Expected output**

```output
8
5
6
2
4
```

**Time and space:** Sorted ends `O(n)` time aur `O(1)` space hain.

**Edges:** Khali array aur ek element pe `i < j` jhoot hai, pair nahi. Duplicate `3, 3` target `6` pe tabhi chalega jab do alag indexes hon. Unsorted input pe yeh move galat number hata sakta hai.
:::

2. Target `10` pe `1` ko pehle step ke baad kyun chhod dete hain, jabki `1 + 7` abhi `8` hi hai?

:::answer
**Jawab:** `1` isliye chhoot jaata hai kyunki uska sabse bada partner `7` hai aur `1 + 7 = 8` abhi `10` se kam hai.

Pehli line `8` hai. Left pointer aage badhta hai, `1` peeche reh jaata hai. Agli line `2 + 7 = 9`, woh bhi `10` se kam. `1` ke jo partners `7` ke left mein bachte, woh `7` se chhote hain, isliye unka sum `8` se bhi chhota hoga. `8` already kam hai. `1` ko rakhne se `10` nahi banta.

```java Dsa07Q2.java run
public class Dsa07Q2 {
    public static void main(String[] args) {
        // 1+7 is 8, still short of 10, so 1 is retired
        int[] a = {1, 2, 4, 7};
        int i = 0;
        int j = 3;
        System.out.println(a[i] + a[j]);
        i++;
        System.out.println(a[0]);
        System.out.println(a[i] + a[j]);
    }
}
```

**Expected output**

```output
8
1
9
```

**Time and space:** Walk `O(n)` time aur `O(1)` space hai.

**Edges:** Target itna chhota ho ki pehle hi ends match kar jaayein, to left nahi badhta. Ek element pe partner hai hi nahi. Duplicates sorted hon to barabar sum `i` ko tabhi badhata hai jab sum abhi chhota ho.
:::

3. Sum target se bada ho to `j` kyun ghatta hai? `i` ko badhane se us sum ka kya hota, array sorted ho to?

:::answer
**Jawab:** `j` isliye ghatta hai kyunki right end bada number hai. `i` badhaoge to sum aur bada ho jaata hai.

Target `6` pe `1 + 7 = 8`, yeh zyada hai. `j` ko `4` pe lao to `1 + 4 = 5`, sum neeche aata hai. `i` ko badha ke `2 + 7 = 9` karo to sum `8` se bhi upar chala jaata hai. Sorted line mein naya left purane left se bada hota hai, naya right purane right se chhota hota hai. Zyada sum ko neeche laane ka kaam right pointer ka hai.

```java Dsa07Q3.java run
public class Dsa07Q3 {
    public static void main(String[] args) {
        // growing i makes 9, shrinking j makes 5
        int[] a = {1, 2, 4, 7};
        System.out.println(a[0] + a[3]);
        System.out.println(a[1] + a[3]);
        System.out.println(a[0] + a[2]);
    }
}
```

**Expected output**

```output
8
9
5
```

**Time and space:** Faisla `O(1)` time aur `O(1)` space hai. Poori walk `O(n)` time hai.

**Edges:** Sum barabar ho to koi pointer pair ke baad hi aage badhe. Unsorted row pe bada end right pe hone ka wada toot jaata hai. Ek element pe shrink karne ko doosra index nahi.
:::

4. Unsorted `7, 1, 4, 2` aur target `6` pe ends wala rule `2` ko kyun hata deta hai, jabki `4 + 2` maujood hai?

:::answer
**Jawab:** ends `7 + 2 = 9` banate hain, rule `2` ko hata deta hai. Asli pair `4 + 2 = 6` usi `2` pe depend karta hai.

Sorted maanne ki wajah se right end bacha hua sabse bada number hona chahiye. Yahan `2` aakhri slot hai, sabse bada nahi. `9 > 6` dekh ke `j` peeche aata hai aur `2` gayab ho jaata hai. `4` beech mein pada hai, uska partner ab window se bahar hai. Rule tabhi safe hai jab left se right numbers badhte hon.

```java Dsa07Q4.java run
public class Dsa07Q4 {
    public static void main(String[] args) {
        // ends sum to 9, while 4+2 is the real pair
        int[] a = {7, 1, 4, 2};
        System.out.println(a[0] + a[3]);
        System.out.println(a[2] + a[3]);
    }
}
```

**Expected output**

```output
9
6
```

**Time and space:** Galat row pe bhi walk `O(n)` time aur `O(1)` space hai, jawab unreliable hai. Sahi unsorted raasta map se `O(n)` time aur `O(n)` space hai.

**Edges:** Khali aur ek element pe pair nahi. Duplicates sorted hon to do alag indexes chal sakte hain. Unsorted duplicates pe end rule phir bhi partner chhod sakta hai.
:::

5. `"level"` mein beech ka `v` kisi se compare kyun nahi hota, aur `"java"` pehli check pe hi false kyun hai?

:::answer
**Jawab:** `v` ka partner nahi hai kyunki pointers index `2` pe milte hain. `"java"` pehle check pe `false` hai kyunki `j` aur `a` alag hain.

`level` length `5`. Index `0` aur `4` dono `l`. Index `1` aur `3` dono `e`. Phir `i` aur `j` dono `2`. `2 < 2` jhoot hai, loop rukta hai. Beech ka `v` akela hai. `"java"` length `4`, index `0` `j` hai aur index `3` `a` hai. Barabar nahi, turant `false`. Beech ke letters is call mein compare hi nahi hote.

```java Dsa07Q5.java run
public class Dsa07Q5 {
    public static void main(String[] args) {
        // v is the meeting point, j and a fail at once
        System.out.println("level".charAt(2));
        System.out.println(2 < 2);
        System.out.println("java".charAt(0));
        System.out.println("java".charAt(3));
        System.out.println("java".charAt(0) == "java".charAt(3));
    }
}
```

**Expected output**

```output
v
false
j
a
false
```

**Time and space:** Palindrome walk `O(n)` time aur `O(1)` space hai.

**Edges:** Khali string aur ek character `true` hain, loop chalta hi nahi. Do characters pe ek hi check hota hai. Space ya capital is seedhe compare mein alag character hai.
:::

6. Loop `i < j` kyun hai? Ek hi index ko khud se jodna pair kyun nahi maana jaata?

:::answer
**Jawab:** `i < j` isliye hai taaki do indexes alag hon. Ek hi index ko khud se jodna pair nahi.

`{7}` pe `i` aur `j` dono `0` hain. `0 < 0` jhoot hai, loop nahi chalta. `7 + 7 = 14` tabhi pair hai jab array mein do alag `7` hon. `i <= j` hota to yahi akela `7` khud se mil kar jhootha hit de sakta tha. Do slots chahiye.

```java Dsa07Q6.java run
public class Dsa07Q6 {
    public static void main(String[] args) {
        // equal indexes are not a pair, even if 7+7 is 14
        int[] a = {7};
        int i = 0;
        int j = 0;
        System.out.println(i < j);
        System.out.println(a[0] + a[0]);
    }
}
```

**Expected output**

```output
false
14
```

**Time and space:** Condition `O(1)` time aur `O(1)` space hai. Poori pair walk `O(n)` time hai.

**Edges:** Khali array pe `j` `-1` jaisa start bhi loop nahi chalata. Do same values alag indexes pe sachcha pair ho sakte hain. Unsorted hone se yeh `i < j` rule nahi badalta, move rule badalta hai.
:::

7. Sirf haan ya na chahiye ho to sort ke baad two pointers theek hain. Original index chahiye ho to sort akela kyun kam padta hai?

:::answer
**Jawab:** sort values ka order badal deta hai, original index nahi bachata. `7` index `0` se index `3` pe chala jaata hai.

`7, 1, 4, 2` sort ke baad `1, 2, 4, 7`. Sirf haan ya na chahiye ho to values kaafi hain, pair `1 + something` isi sorted line pe nikal sakta hai. Original index chahiye ho to sort se pehle index alag rakhna padta hai, ya map mein value ka index. Sort akela bataata hai number kahan chala gaya, yeh nahi ki woh shuru mein kahan tha.

```java Dsa07Q7.java run
public class Dsa07Q7 {
    public static void main(String[] args) {
        // 7 starts at index 0 and lands at index 3 after the sort
        int[] a = {7, 1, 4, 2};
        java.util.Arrays.sort(a);
        int at = -1;
        for (int i = 0; i < a.length; i++) if (a[i] == 7) at = i;
        System.out.println(0);
        System.out.println(at);
    }
}
```

**Expected output**

```output
0
3
```

**Time and space:** Sort `O(n log n)` time hai. Index map `O(n)` extra space hai. Yes/no two pointers uske baad `O(n)` time aur `O(1)` extra hain.

**Edges:** Khali aur ek element pe index bachane ko pair hai hi nahi. Duplicates pe map sirf ek index rakhe to doosra kho sakta hai, list of indexes rakho. Pehle se sorted input pe index phir bhi tab badalta hai jab equals swap hon.
:::

## Assignment

`PairPractice.java` likho. Public class ka naam file ke naam jaisa rakho, aur `main` ka shape wahi rakho jo pehle chapters mein hai. Andar ek sorted array rakho: `1, 3, 5, 8`. Ek method do pointers se yeh bataye ki do alag indexes ka sum target ke barabar hai ya nahi. `main` target `8` pe `true` print kare, kyunki `3 + 5` hai. Target `20` pe `false` print kare. `1 + 8` sirf `9` hai, `3 + 8` sirf `11` hai, aur `5 + 8` sirf `13` hai, isliye `20` nahi banta. `i` ko `j` ke barabar mat aane dena.

Uske baad ek method string ke dono ends se characters compare kare, bilkul is chapter wale palindrome ki tarah. `main` `"noon"` pe `true` print kare aur `"note"` pe `false` print kare. `noon` mein pehle `n` `n` se milta hai, phir `o` `o` se. `note` mein pehla `n` aakhri `e` se nahi milta. Space skip mat karna, aur method ke andar sort mat likhna. Array pehle se sorted hai. Chaar lines isi order mein aani chahiye: pehle dono sum, phir dono strings.

## Q&A

:::qa
Sorted array pe pair sum two pointers se kaise nikalta hai?
---
Left pointer sabse chhote bache hue number pe hota hai aur right pointer sabse bade pe. Dono ka sum target se chhota ho to left aage badhta hai, kyunki naya left number bada hota hai. Sum bada ho to right peeche aata hai, kyunki naya right number chhota hota hai. Sum barabar ho to pair mil gaya.

Har step ek index ko hata deta hai, isliye wahi index dobara scan nahi hota. Yeh tab sahi hai jab array sorted ho. `i < j` isliye rehta hai taaki ek hi slot khud ke saath pair na ban jaye. Is chapter ka program indexes nahi deta. Woh `true` ya `false` deta hai.
:::

:::qa
Target 6 wali walk mein pehle 1 aur 7 kyun judte hain?
---
Pointers ends se shuru hote hain, beech se nahi. Isliye pehli jodi `1` aur `7` hai, chahe asli pair `2` aur `4` ho. Unka sum `8` hai, target se bada, isliye `7` hatta hai. Phir `1` aur `4` ka sum `5` hai, target se chhota, isliye `1` hatta hai. Teesri jodi `2` aur `4` hai, sum `6` hai, aur method ruk jaata hai.

Aap seedha `2` pe isliye nahi jaate kyunki shuru mein aapko nahi pata ki left ka kaun sa number kaam ka hai. Walk yeh pata chalne ka tarika hai. Chhoti list pe aap pair pehle se dekh lete ho. Code ko woh pehle se nahi dikha hota.
:::

:::qa
Palindrome check sum wale two pointers se alag kaise hai?
---
Palindrome mein har step dono characters ko dekhta hai. Woh barabar hain to `i` badhta hai aur `j` ghatta hai, dono ek saath. Woh alag hain to turant `false`. Yahan "sum chhota hai isliye sirf left badhao" wala faisla hai hi nahi. String ka order khud answer hai, isliye sort karna us order ko kharab kar deta hai.

`level` odd length hai, isliye beech ka `v` bina partner ke reh jaata hai aur result `true` hota hai. `java` even length hai, lekin pehli jodi `j` aur `a` hi alag hai, isliye andar ke letters dekhe nahi jaate. Case bhi matter karta hai. Capital aur small same letter is method mein barabar nahi hain.
:::

:::qa
i aur j ek hi index pe mil jaayein to loop kyun rukta hai?
---
Dono variables us waqt ek hi slot dikha rahe hote hain. Pair ke liye do alag jagah chahiye. `i < j` tootte hi loop khatam hai, chahe sum abhi target se kam ho. Ek number ko do baar jod doge to aap array mein ek extra copy bana rahe ho jo hai nahi.

Palindrome pe yahi rukna middle hai. Odd string ka beech wala character khud se match maanga jaata, jo bekaar hai. Even string mein pointers ek doosre ko cross karte hue milte hain, jab har jodi check ho chuki ho. Dono sawal mein `i < j` ka matlab hai "abhi do alag jagah bachi hain".
:::

:::qa
Array sorted na ho to yahi code false kyun de sakta hai jab pair maujood ho?
---
Code yeh maanta hai ki right end sabse bada bacha hua number hai. Sorted line pe yeh sach hai. Unsorted line pe right end sirf aakhri slot hai. Sum bada dikhe aur aap us slot ko hata do, to ho sakta hai wahi slot asli pair ka chhota hissa ho. `7, 1, 4, 2` aur target `6` mein `2` aakhri pe hai. `7 + 2` bada hai, code `2` hata deta hai, aur `4 + 2` kabhi dikhta hi nahi.

Haan ya na kaafi ho to pehle sort kar lo, phir pointers chalao. Original index chahiye ho to sort values ko naya order de deta hai. Tab map, ya index save karke sort, us jagah ko yaad rakhta hai. Two pointers ko sorted order chahiye. Order nahi hai to pehle order banao, ya doosra tool lo.
:::

:::qa
Nested loops hamesha theek hain, phir two pointers kyun seekhne?
---
Nested loops sahi hain. Bahar ek index, andar uske right ka index, sum check. Chhoti list pe yahi likhna seedha bhi hai. Lambi list pe andar wala loop har naye number ke liye purane hisse ko phir se chalta hai. Two pointers, sorted array pe, har index ko ek baar chhodte hain. Padhne wale ke liye dono ka jawab same hona chahiye. Farq itna hai ki doosra walk chhoti hai.

Interview mein sirf naam "two pointers" bol dena kaafi nahi. Aapko yeh kehna hai ki array sorted hai, left sum badhane ke liye hai, right sum ghatane ke liye hai, aur same index pair nahi hai. Yeh teen line aap is chapter ke `6` aur `10` se nikaal sakte ho. Palindrome pe alag line hai: characters match na karein to false, match karein to dono pointers beech ki taraf.
:::
