---
title: Sliding Window
slug: sliding-window
section: dsa
description: Fixed window ka sabse bada sum, aur sabse lambi substring bina repeat letter ke.
tags: [sliding-window, substring]
---

## Why it matters

Ek lambi line hai. Aapko usme ek chhota tukda dekhna hai. Tukda lagataar hota hai. Beech ka number chhod kar agla nahi utha sakte. Is tukde ka naam window hai. Array pe yeh subarray hai. String pe yeh substring hai. Edges do hain, start aur end. Unhe aise hilao ki poori line har baar shuru se na jodni pade.

Is chapter mein teen sawal hain. Fixed size ki window pe pehla sum kaise banta hai? Agla sum purane sum se kaise slide hota hai? Repeat letter na ho, to start kaise aage kudti hai? Fixed window aur grow-shrink window alag kaise hain? Memory mein kya rakhte ho?

## Definition

Sliding window ek contiguous hissa hai jo line pe chalta hai. English term sliding window hai. Fixed window ki length `k` constant hoti hai. Aap naya right value jodte ho. Jo value left se giri, use ghataate ho. Variable window right pe badhti hai. Left tab tak aage jaati hai jab tak hissa phir valid na ho. Dono ek pass hain.

Chhota example: `{2, 1, 5}` ka sum `8` hai. `2` niklo, `1` aao, naya sum `7` hai.

:::diagram
title: Size 3 ki window ek slot sarki
caption: Row 2, 1, 5, 1, 3 hai. Pehli window 2 + 1 + 5 = 8. Ek slot right: 2 nikalta hai, 1 aata hai, sum 7 hota hai.
lane: [2 1 5] | 1 | 3
lane: 2 | [1 5 1] | 3
:::

## Example

Brute matlab pehla slow tarika. Yahan brute har `k`-length window ko shuru se jodta hai. Yeh lagbhag `n` guna `k` additions hain. Better matlab aap steps gino. Fixed window running sum rakhta hai aur use har step pe `O(1)` mein update karta hai. Optimal matlab tight family ka naam, jaise `O(n)` time aur `O(1)` extra space. Unique-character window usi optimal family mein hai. Left edge current letter ki pichhli copy ke turant baad kudta hai. Zero pe restart nahi karta.

### 1. Fixed size

Fixed window ki width pehle se pata hai. Is program mein width `k` hai, aur `k` ki value `3` hai. Teen numbers andar hain. Ek naya number right se aata hai to ek purana number left se nikalta hai. Width `3` hi rehti hai.

#### 1.1 First window

Agar `k` array ki length se bada ho, to pehla loop `a[i]` pe aisi jagah maangega jo hai hi nahi, aur program crash karega. Is file mein `k` `3` hai aur length `5` hai, isliye pehli window andar hai. `k` kam se kam `1` bhi maana hua hai. Yeh checks method ke andar likhe nahi hain. Sample unhe toda nahi hai.

#### 1.2 Slide

`7` `best` se bada nahi hai. `best` `8` pe rehta hai. `best` tabhi badalta hai jab naya sum strictly bada ho. Barabar sum pe purana `best` reh jaata hai. Is program ko index nahi chahiye, sirf sabse bada sum chahiye, isliye barabar hone pe print nahi badalta.

```java WindowSum.java run
public class WindowSum {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {2, 1, 5, 1, 3};
        int k = 3;
        int sum = 0;
        for (int i = 0; i < k; i++) sum += a[i];
        int best = sum;
        for (int i = k; i < a.length; i++) {
            sum += a[i] - a[i - k];
            if (sum > best) best = sum;
        }
        System.out.println(best);
    }
}
```

**Expected output**

```output
9
```

Ek hi line hai, kyunki sawal sabse bada sum maangta hai, windows ki list nahi. Array `2, 1, 5, 1, 3` aur window `3` pe teen sums `8`, `7`, aur `9` hain. `9` jeetta hai. Woh aakhri window `5, 1, 3` hai. Pehli window `8` best ki shuruaat thi. Beech ki window `7` use hara nahi paayi.

### 2. A moving start

Agli window ki width koi `k` nahi deta. Rule yeh hai: substring mein koi letter do baar nahi aana chahiye. End har step ek aage badhta hai. Start wahin rehti hai jab tak rule poora ho, aur aage kud jaati hai jab koi letter window ke andar doosri baar dikhe.

#### 2.1 No repeat

`longest` method length return karta hai, substring khud nahi. `abca` ka answer `3` hai. Aap `abc` bhi keh sakte ho aur `bca` bhi. Dono ki length `3` hai. Program letters print nahi karta, sirf woh length. `bbbb` ka answer `1` hai. Do `b` ek window mein nahi reh sakte, isliye sabse lambi safe window ek character ki hai.

#### 2.2 Last index of a letter

```java UniqueWindow.java run
import java.util.Arrays;
public class UniqueWindow {
    static int longest(String s) {
        int[] last = new int[26];
        Arrays.fill(last, -1);
        int start = 0, best = 0;
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i) - 'a';
            if (last[c] >= start) start = last[c] + 1;
            last[c] = i;
            int len = i - start + 1;
            if (len > best) best = len;
        }
        return best;
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(longest("abca"));
        System.out.println(longest("bbbb"));
    }
}
```

**Expected output**

```output
3
1
```

Pehli line `abca` hai. Sabse lambi unique window ki length `3` hai. Doosri line `bbbb` hai. Wahan length `1` hai. Program substring print nahi karta. `abc` aur `bca` dono `3` hain, isliye sirf number kaafi hai. `best` chhoti window ke saath neeche nahi aata, isliye `bbbb` ke beech mein length `1` hi rehti hai aur wahi print hoti hai.

### 3. Name the difference

Dono programs ek line pe chalte hain. Dono mein right edge aage badhti hai. Farq width ka hai, aur us cheez ka hai jo aap extra variables mein rakhte ho.

#### 3.2 What you store

> Yaad rakho: fixed window ki width nahi badalti. Naya number aata hai aur purana `a[i - k]` nikalta hai. Repeat wale letter wali window ki start aage kudti hai, end peeche nahi aata, aur answer length hai, substring ki poori copy nahi.

## Dry run

Row {2, 1, 5, 1, 3} hai aur k 3 hai. Pehli window 2 + 1 + 5 = 8 hai. 2 ghatao aur 1 jodo, sum 7 hai. 1 ghatao aur 3 jodo, sum 9 hai. Best 9 hai, yahi akeli printed line hai. abca pe window abc tak badhti hai, length 3, phir doosra a start ko aage kheenchta hai. bbbb pe har repeat start ko current b pe le aata hai, isliye best length 1 hai. Program 3, phir 1 print karta hai.

## Common mistakes

- Galat left value ghatana. Jo value jaati hai woh a[i - k] hai, a[i] nahi.
- Pehli window poori hone se pehle best update karna.
- Unique-window start ko peeche le jaana. Start sirf aage badhta hai.
- Fixed k us problem pe use karna jiski window badhti aur ghat-ti hai. Update se pehle window ka naam lo.

## Summary

- **1. Fixed size.** Is program mein width `k` hai, aur `k` ki value `3` hai.
- **2. A moving start.** Rule yeh hai: substring mein koi letter do baar nahi aana chahiye.
- **3. Name the difference.** Farq width ka hai, aur us cheez ka hai jo aap extra variables mein rakhte ho.
- fixed window ki width nahi badalti. Naya number aata hai aur purana `a[i - k]` nikalta hai. Repeat wale letter wali window ki start aage kudti hai, end peeche nahi aata, aur answer length hai, substring ki poori copy nahi.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. Array `2, 1, 5, 1, 3` aur `k = 3` pe teeno windows ka sum kya hai, aur `best` pehle `8` kyun banta hai?

:::answer
**Jawab:** teen sums `8`, `7`, aur `9` hain. `best` pehle `8` banta hai kyunki pehli window hi shuruaat hai. Indexes `0..2`: `2 + 1 + 5 = 8`. Slide: `8 + 1 - 2 = 7`, window `1, 5, 1`.

```java Dsa08Q1.java run
public class Dsa08Q1 {
    public static void main(String[] args) {
        // first window seeds best, later windows are 7 then 9
        int[] a = {2, 1, 5, 1, 3};
        int k = 3;
        int sum = a[0] + a[1] + a[2];
        System.out.println(sum);
        sum += a[3] - a[0];
        System.out.println(sum);
        sum += a[4] - a[1];
        System.out.println(sum);
    }
}
```

**Expected output**

```output
8
7
9
```
:::

2. `i = 4` pe sum mein se `a[1]` kyun ghatta hai? `a[2]` us waqt window ke andar kyun rehta hai?

:::answer
**Jawab:** `a[1]` isliye ghatta hai kyunki `i - k = 1`, woh slot ab window se bahar hai. `a[2]` andar rehta hai kyunki nayi window ka start `i - k + 1 = 2` hai. `i = 4`, `k = 3`.

```java Dsa08Q2.java run
public class Dsa08Q2 {
    public static void main(String[] args) {
        // i-k leaves, i-k+1 is the new start and stays
        int[] a = {2, 1, 5, 1, 3};
        int i = 4;
        int k = 3;
        System.out.println(i - k);
        System.out.println(i - k + 1);
        System.out.println(a[1]);
        System.out.println(a[2]);
    }
}
```

**Expected output**

```output
1
2
1
5
```
:::

3. `best` ko zero se shuru karna is program mein kyun zaroori nahi, aur negative windows pe woh shuruaat kyun jhoothi ho sakti hai?

:::answer
**Jawab:** is positive program mein zero se shuru karna zaroori nahi, pehli window ka sum hi best hai. Negative windows pe zero jhoot bolta hai. `{-3, -1, -2}`, `k = 2`. Pehli window `-4`. Doosri `-3`. Asli best `-3` hai.

```java Dsa08Q3.java run
public class Dsa08Q3 {
    public static void main(String[] args) {
        // real best is -3, and 0 would beat every real window
        int[] a = {-3, -1, -2};
        int k = 2;
        int sum = a[0] + a[1];
        int best = sum;
        sum += a[2] - a[0];
        if (sum > best) best = sum;
        System.out.println(best);
        System.out.println(0 > best);
    }
}
```

**Expected output**

```output
-3
true
```
:::

## Interview Q&A

:::qa
Fixed window mein purana sum dubara kyun nahi jodte?
---
Agli window purani window se sirf do jagah alag hoti hai. Ek naya number right se aata hai. Ek purana number left se nikalta hai. Beech ke numbers dono windows mein hote hain. Unhe dubara jodna wahi kaam do baar karna hai. `sum += a[i] - a[i - k]` wahi do jagah update karta hai.
:::

:::qa
a[i - k] exactly kaun sa number hai?
---
`i` nayi window ka end hai. Window ki width `k` hai, isliye nayi window ka start `i - k + 1` hai. Jo number us start se ek kadam pehle pada hai, woh ab bahar hai. Uska index `i - k` hai. Use sum se hataate hain.
:::

:::qa
Unique window mein start peeche kyun nahi jaati?
---
End `i` sirf aage badhta hai, aur start bhi sirf aage jaati hai ya rukti hai. Peeche jaane ki zaroorat nahi, kyunki jo letter start se pehle chhoot gaya, woh is window ka hissa nahi raha. Use dubara andar laane se wahi repeat wapas aa sakta hai jise aap hata chuke ho.
:::

:::qa
last[c] >= start ka matlab kya hai?
---
`last[c]` us letter ki pichhli jagah hai. Woh start ke barabar ya start se badi hai to pichhli copy abhi window ke andar hai. Naya letter repeat hai. Start ko `last[c] + 1` pe le jao, purani copy ke turant baad. Phir `last[c]` ko current index se update karo.
:::

:::qa
Fixed window aur grow-shrink window mein store alag kyun hai?
---
Fixed window ka sawal sum hai. Sum ek number hai. Naya aaya, purana gaya, wahi number update ho jaata hai. Poori window ki list rakhne ki zaroorat nahi. `k` pata hai aur `i` pata hai, isliye window ki jagah bhi nikal jaati hai. Unique window ka sawal yeh hai ki koi letter andar do baar to nahi.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Maximum Average Subarray I](https://leetcode.com/problems/maximum-average-subarray-i/) — Easy
2. [Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) — Medium
3. [Minimum Size Subarray Sum](https://leetcode.com/problems/minimum-size-subarray-sum/) — Medium
4. [Longest Repeating Character Replacement](https://leetcode.com/problems/longest-repeating-character-replacement/) — Medium
5. [Permutation in String](https://leetcode.com/problems/permutation-in-string/) — Medium
6. [Max Consecutive Ones III](https://leetcode.com/problems/max-consecutive-ones-iii/) — Medium
