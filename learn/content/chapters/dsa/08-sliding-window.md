---
title: Sliding Window
slug: sliding-window
section: dsa
description: Fixed window ka sabse bada sum, aur sabse lambi substring bina repeat letter ke.
tags: [sliding-window, substring]
---

## Why it matters

Ek lambi line mein aapko aksar ek chhota lagataar tukda dekhna hota hai, jahan beech ka number chhodkar agla nahi utha sakte. Is tukde ko window kehte hain—array par subarray aur string par substring—aur sawal yeh hai ki iske start aur end edges ko aise kaise hilaayein ki poori line baar-baar shuru se na jodni pade.

Is chapter mein teen sawal hain: fixed-size window par pehla sum kaise banta hai aur agla sum purane se kaise slide hota hai, repeat letter na ho to start aage kaise kudta hai, aur fixed window aur grow-shrink window mein kya farq hai aur memory mein kya rakhte hain.

## Definition

Sliding window ek lagataar hissa hai jo line par aage badhta hai. Fixed window ki length `k` constant rehti hai—aap naya right value jodte ho aur left se nikla purana value ghataate ho—jabki variable window right par badhti hai aur left ko tab tak aage laati hai jab tak hissa phir valid na ho. Dono ek hi pass mein chalte hain.

Chhota example: `{2, 1, 5}` ka sum `8` hai; ek slot slide karne par `2` nikalta hai aur `1` aata hai, jisse naya sum `7` ban jaata hai.

:::diagram
title: Size 3 ki window ek slot sarki
caption: Row 2, 1, 5, 1, 3 hai. Pehli window 2 + 1 + 5 = 8. Ek slot right: 2 nikalta hai, 1 aata hai, sum 7 hota hai.
lane: [2 1 5] | 1 | 3
lane: 2 | [1 5 1] | 3
:::

## Example

Brute matlab pehla slow tarika—yahan har `k`-length window ko shuru se jodna, jo lagbhag `n * k` additions leta hai. Better matlab steps ginna: fixed window ek running sum rakhta hai aur har step par `O(1)` mein update karta hai. Optimal matlab tight family ka naam bolna, jaise `O(n)` time aur `O(1)` extra space—aur unique-character window bhi isi optimal family mein aata hai jahan left edge zero par restart kiye bina pichhli copy ke turant baad kudta hai.

### 1. Fixed size

Fixed window ki width pehle se pata hoti hai—is program mein `k = 3` hai, isliye ek baar mein teen numbers andar rehte hain aur right se naya number aane par left se ek purana nikal jaata hai.

#### 1.1 First window

Agar `k` array ki length se bada ho to pehla loop `a[i]` par bahar chala jaayega aur crash karega, par is file mein `k = 3` aur length `5` hai (aur `k >= 1` maana gaya hai) isliye sample safe hai.

#### 1.2 Slide

Kyunki `7` `best` (`8`) se bada nahi hai, `best` `8` par hi rehta hai—yeh tabhi badalta hai jab naya sum strictly bada ho, kyunki program ko sirf sabse bada sum chahiye, index nahi.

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

Sirf ek hi line print hoti hai kyunki sawal sabse bada sum maangta hai, windows ki list nahi: `2, 1, 5, 1, 3` par `k = 3` ke teen sums `8`, `7`, aur `9` hain, jisme aakhri window `5, 1, 3` (`9`) jeet jaati hai.

### 2. A moving start

Agli window ke liye koi fixed `k` nahi diya jaata, balki rule yeh hai ki substring mein koi letter do baar na aaye. End har step ek aage badhta hai, jabki start wahin rehta hai jab tak rule poora ho aur kisi letter ke repeat hote hi aage kud jaata hai.

#### 2.1 No repeat

`longest` method substring nahi balki uski length return karta hai: `abca` ke liye `abc` aur `bca` dono ki length `3` hai, jabki `bbbb` mein do `b` saath nahi reh sakte isliye sabse lambi safe window `1` ki hai.

#### 2.2 Last index of a letter

```java UniqueWindow.java run
import java.util.Arrays;
public class UniqueWindow {
    static int longest(String s) {
        int[] last = new int[128];
        Arrays.fill(last, -1);
        int start = 0, best = 0;
        for (int i = 0; i < s.length(); i++) {
            int c = s.charAt(i);
            if (last[c] >= start) start = last[c] + 1;
            last[c] = i;
            int len = i - start + 1;
            if (len > best) best = len;
        }
        return best;
    }
    public static void main(String[] args) {
        // lesson sample (handles mixed case like "abA" via 128 ASCII slots)
        System.out.println(longest("abca"));
        System.out.println(longest("bbbb"));
        System.out.println(longest("abA"));
    }
}
```

**Expected output**

```output
3
1
3
```

Pehli line `abca` hai (`3`), doosri `bbbb` (`1`), aur teesri `abA` (`3`—kyunki `'A'` aur `'a'` alag ASCII codes hain, isliye `128` slots wala table bina crash kiye mixed-case aur ASCII characters sambhal leta hai; poora Unicode ho to `HashMap` use karte hain). `best` chhoti window ke saath neeche nahi aata.

### 3. Name the difference

Dono programs ek line pe chalte hain. Dono mein right edge aage badhti hai. Farq width ka hai, aur us cheez ka hai jo aap extra variables mein rakhte ho.

#### 3.1 Generic shrink template

Variable-size window ek illi (caterpillar) ki tarah chalti hai: uska sar (`right`) ek-ek kadam aage badhta hai, aur uski poochh (`left`) `while` loop mein aage aati hai. `best` kahan update karna hai, yeh **maximum** vs **minimum** window par depend karta hai:
- **Maximum window** (tab shrink karo jab window *invalid* ho): `while` loop ke **baad** `best` update karo, jab window phir valid ho jaaye.
- **Minimum window** (tab shrink karo jab window *valid* ho): `while` loop ke **andar** `best` update karo, `a[left]` hataane aur `left++` karne se pehle.

```text
// Maximum valid window:
int left = 0;
for (int right = 0; right < n; right++) {
    // 1. a[right] ko window mein jodo
    while (/* window invalid hai */) {
        // 2. a[left] ko window se hatao
        left++;
    }
    // 3. ab window valid hai -> best (max) update karo
}

// Minimum valid window:
int left = 0;
for (int right = 0; right < n; right++) {
    // 1. a[right] ko window mein jodo
    while (/* window valid hai */) {
        // 2. abhi window valid hai -> best (min) update karo
        // 3. a[left] ko window se hatao
        left++;
    }
}
```

#### 3.2 What you store

> Yaad rakho: fixed window ki width nahi badalti. Naya number aata hai aur purana `a[i - k]` nikalta hai. Repeat wale letter wali window ki start aage kudti hai, end peeche nahi aata, aur answer length hai, substring ki poori copy nahi.

## Dry run

Row `{2, 1, 5, 1, 3}` par `k = 3` ke saath pehli window `2 + 1 + 5 = 8` banti hai; `2` ghatakar `1` jodne par `7` aur `1` ghatakar `3` jodne par `9` milta hai, isliye `best` `9` print hota hai. `abca` par window `abc` (length `3`) tak badhti hai phir doosra `a` start ko aage kheenchta hai; `bbbb` par har repeat start ko current `b` par le aata hai (`1`); aur `abA` mein `'a'` aur `'A'` ke ASCII codes alag hone se teeno unique rehte hain—program `3`, `1`, phir `3` print karta hai.

## Common mistakes

- Galat left value ghatana. Jo value jaati hai woh `a[i - k]` hai, `a[i]` nahi.
- Pehli window poori hone se pehle `best` update karna.
- Unique-window start ko peeche le jaana. Start sirf aage badhta hai.
- Fixed `k` us problem par use karna jiski window chhoti-badi hoti hai. Update se pehle window ka type tay karo.

## Summary

- **1. Fixed size.** Width `k` pehle se pata hoti hai; `a[i]` jodkar aur `a[i - k]` ghatakar slide karo.
- **2. A moving start.** No-repeat substring mein repeat milte hi (`last[c] >= start`) `start` `last[c] + 1` par kudta hai, peeche kabhi nahi jaata.
- **3. Shrink template.** Maximum window mein invalid `while` ke baad `best` update karo; minimum window mein valid `while` ke andar `best` update karo.
- Fixed window running sum rakhti hai, jabki variable window validity (last-seen indexes ya counts) track karke length batati hai.
- **Edge cases.** `k = 1` par sabse bada element answer hai, ek hi window khud best hoti hai, aur khali array ya `k > n` par fixed window nahi ban sakti.

## Practice

1. Array `4, 2, 1, 7, 8` aur `k = 3` pe teeno windows ka sum kya hai, aur `best` pehle `7` kyun banta hai?

:::answer
**Jawab:** teen sums `7`, `10`, aur `16` hain. `best` pehle `7` banta hai kyunki pehli window hi shuruaat hai. Indexes `0..2`: `4 + 2 + 1 = 7`. Slide: `7 + 7 - 4 = 10`, phir `10 + 8 - 2 = 16`.

```java Dsa08Q1.java run
public class Dsa08Q1 {
    public static void main(String[] args) {
        // first window seeds best, later windows are 10 then 16
        int[] a = {4, 2, 1, 7, 8};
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
7
10
16
```
:::

2. Array `5, 3, 6, 2, 9` par `i = 4` aur `k = 3` ke liye sum mein se `a[1]` (`3`) kyun ghatta hai? `a[2]` (`6`) us waqt window ke andar kyun rehta hai?

:::answer
**Jawab:** `a[1]` (`3`) isliye ghatta hai kyunki `i - k = 1`, woh slot ab window se bahar hai. `a[2]` (`6`) andar rehta hai kyunki nayi window ka start `i - k + 1 = 2` hai.

```java Dsa08Q2.java run
public class Dsa08Q2 {
    public static void main(String[] args) {
        // i-k leaves, i-k+1 is the new start and stays
        int[] a = {5, 3, 6, 2, 9};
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
3
6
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
3. [Minimum Size Subarray Sum](https://leetcode.com/problems/minimum-size-subarray-sum/) — Medium (§3.1 minimum shrink template se solve hota hai)
4. [Longest Repeating Character Replacement](https://leetcode.com/problems/longest-repeating-character-replacement/) — Medium (§3.1 maximum shrink template + int[128]/HashMap freq se solve hota hai; HashMap ch09 mein)
5. [Permutation in String](https://leetcode.com/problems/permutation-in-string/) — Medium (fixed window / §3.1 shrink template + int[128]/HashMap freq se solve hota hai; HashMap ch09 mein)
6. [Max Consecutive Ones III](https://leetcode.com/problems/max-consecutive-ones-iii/) — Medium (§3.1 maximum shrink template se solve hota hai)
