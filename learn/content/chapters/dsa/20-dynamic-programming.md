---
title: Dynamic Programming
slug: dynamic-programming
section: dsa
description: Stairs memo aur tabulation, 0/1 knapsack, Kadane, LCS, Coin Change, Edit Distance, aur LIS.
tags: [dp, knapsack, stairs]
---

## Why it matters

Dynamic programming chhota jawab store karta hai taaki aap use dobara na gino, aur un chhote jawabon se bada jawab banta hai. Jab wahi chhota sawal baar-baar aata hai, to aap use ek baar nikaal kar kisi variable ya array mein rakh lete ho.

Aap recursion dekh chuke ho jahan method chhote input par khud ko call karti thi. Stairs ka sawal bhi yahi karta hai—`n` seedhiyon ke tareeke `n - 1` aur `n - 2` ke tareekon ka jod hain—lekin is chapter ka code poora tree banane ke bajaye sirf do numbers ko aage sarkata hai.

Doosra program ek chhota knapsack hai jo har capacity ki best value ek `int` array mein rakhta hai. `ways(4)` ki value `5` aur `ways(2)` ki `2` hai; knapsack mein weights `2` aur `3` aur values `3` aur `4` hain, aur capacity `5` par best value `7` milti hai kyunki dono items aa jaate hain.

Asli kaam mein jo chhota hisaab baar-baar aaye, use ek baar nikaal kar table mein rakh lo.

## Definition

Dynamic programming chhote jawab store karta hai taaki unhein dobara compute na karna pade. Stairs mein aakhri kadam ek ya do seedhi ka hota hai, isliye `ways(n) = ways(n - 1) + ways(n - 2)`. 0-1 knapsack har item ke liye skip ya take chunta hai aur kisi item ko do baar nahi leta. Memoization table ko recursion se bharta hai, tabulation loop se bharta hai, aur Kadane best subarray sum ka one-pass tarika hai. Chhota example `ways(4)` hai, jiska jawab `5` hai.

## Example

Stairs ki brute-force recursion wahi `n` baar-baar ginti hai, jisse calls exponential ho jaati hain. Better memo har `n` ko pehli baar store karta hai taaki har state ek hi baar solve ho, jabki optimal loop sirf aakhri do jawab rakhta hai aur `O(n)` time tatha `O(1)` extra space mein chalta hai.

Knapsack ka brute force har subset try karta hai, jabki optimal 0-1 loop capacity par peeche se chalta hai taaki har item ek hi baar use ho aur time `O(items * capacity)` rahe.

#### 1.1 One step or two

`ways(4)` ka matlab `ways(3) + ways(2)` (`3 + 2 = 5`) hai, jiske paanch alag raaste hain: `1+1+1+1`, `1+1+2`, `1+2+1`, `2+1+1`, aur `2+2`. Koi raasta repeat nahi hota (`1+1+2` aur `2+1+1` mein double step ki jagah alag hai), isliye `ways(4)` `5` print karta hai. Base case mein `ways(0) = 1` (0 seedhi par khade rehne ka `1` tarika) aur negative `n` par `0` return hota hai taaki recurrence har jagah sahi chale.

#### 1.2 Two variables and long overflow

`a = 1` aur `b = 1` shuru mein `ways(0)` aur `ways(1)` hain, aur loop `i = 2` se chalta hai. `ways(46)` par `2,971,215,073` 32-bit `int` ki limit (`2,147,483,647`) tod kar overflow kar jaata hai, isliye `ClimbStairs` `long` use karta hai.

```java ClimbStairs.java run
public class ClimbStairs {
    static long ways(int n) {
        if (n < 0) return 0;
        if (n <= 1) return 1;
        long a = 1, b = 1;
        for (int i = 2; i <= n; i++) {
            long c = a + b;
            a = b;
            b = c;
        }
        return b;
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(ways(4));
        System.out.println(ways(2));
        System.out.println(ways(0));
    }
}
```

**Expected output**

```output
5
2
1
```

#### 2.1 Weight and value

Chaar choices hain: kuch na lena (weight `0`, value `0`), sirf pehla lena (weight `2`, value `3`), sirf doosra lena (weight `3`, value `4`), ya dono lena (weight `5`, value `7`), aur yeh sab capacity `5` mein aa jaate hain. Best value `7` hai kyunki koi teesra item hai hi nahi.

#### 2.2 Loop capacity from the right

Capacity ka loop right se left chalta hai taaki `dp[c - weight]` abhi current item se update na hua ho, warna wahi item do baar jud sakta hai.

Pehla item (value `3`, weight `2`) `c = 5` se `c = 2` tak `dp` ko `3` bana deta hai, jisse array `0, 0, 3, 3, 3, 3` hota hai. Doosre item (weight `3`, value `4`) par `dp[5]` `dp[2] + 4 = 7`, `dp[4]` `dp[1] + 4 = 4`, aur `dp[3]` `dp[0] + 4 = 4` ho jaata hai; aakhri array `0, 0, 3, 4, 4, 7` banta hai aur `dp[5]` `7` print hota hai.

> Yaad rakho: 0-1 knapsack mein capacity peeche chalti hai. Aage chalog to wahi item do baar lag sakta hai.

```java KnapsackDemo.java run
public class KnapsackDemo {
    public static void main(String[] args) {
        // lesson sample
        int[] w = {2, 3};
        int[] v = {3, 4};
        int cap = 5;
        int[] dp = new int[cap + 1];
        for (int i = 0; i < w.length; i++) {
            for (int c = cap; c >= w[i]; c--) {
                int take = dp[c - w[i]] + v[i];
                if (take > dp[c]) dp[c] = take;
            }
        }
        System.out.println(dp[5]);
    }
}
```

**Expected output**

```output
7
```

#### 3.1 Bottom-up, and the knapsack memo

`StairsMemo` wahi `5` do tarikon se deta hai: `topDown` recursion se table bharta hai (`memo[n] != 0` ka matlab jawab pehle se stored hai, kyunki stairs ke jawab `1` se shuru hote hain), aur `bottomUp` chhote index se array bharta hai jahan `bottomUp(5)` `8` (`5 + 3`) deta hai. Dono `long` return karte hain taaki `n = 46` par overflow na ho.

```java StairsMemo.java run
public class StairsMemo {
    static long topDown(int n, long[] memo) {
        // 0 means this step is not filled yet; stair answers start at 1
        if (n < 0) return 0;
        if (n <= 1) return 1;
        if (memo[n] != 0) return memo[n];
        memo[n] = topDown(n - 1, memo) + topDown(n - 2, memo);
        return memo[n];
    }
    static long bottomUp(int n) {
        if (n < 0) return 0;
        if (n <= 1) return 1;
        long[] dp = new long[n + 1];
        dp[0] = 1;
        dp[1] = 1;
        for (int i = 2; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
        return dp[n];
    }
    public static void main(String[] args) {
        int n = 4;
        System.out.println(topDown(n, new long[n + 1]));
        System.out.println(bottomUp(n));
        System.out.println(bottomUp(5));
    }
}
```

**Expected output**

```output
5
5
8
```

Knapsack memo `-1` se shuru hota hai.
`0` yahan asli value ho sakti hai, isliye khali ka nishaan `-1` hai.
`go` skip aur take mein se bada rakhta hai.
Item ek baar hi try hota hai, kyunki agla call `i + 1` pe jaata hai.
Print `7` hai.

```java KnapsackMemo.java run
import java.util.Arrays;
public class KnapsackMemo {
    static int go(int i, int c, int[] w, int[] v, int[][] memo) {
        if (i == w.length || c == 0) return 0;
        if (memo[i][c] != -1) return memo[i][c];
        int skip = go(i + 1, c, w, v, memo);
        int take = 0;
        if (w[i] <= c) take = v[i] + go(i + 1, c - w[i], w, v, memo);
        memo[i][c] = Math.max(skip, take);
        return memo[i][c];
    }
    public static void main(String[] args) {
        // -1 marks an empty slot because 0 is a real value
        int[] w = {2, 3};
        int[] v = {3, 4};
        int cap = 5;
        int[][] memo = new int[w.length][cap + 1];
        for (int[] row : memo) Arrays.fill(row, -1);
        System.out.println(go(0, cap, w, v, memo));
    }
}
```

**Expected output**

```output
7
```

#### 4.1 Why the space is O(1)

Kadane har index par do choices dekhta hai: is element se naya stretch shuru karna, ya ise purane stretch mein jodna, jabki `best` kabhi peeche nahi jaata. Classic array par best sum `6` (`4 + -1 + 2 + 1`) hai. All-negative array `{-3, -1, -2}` par best sum `-1` hota hai, zero nahi; khali array par `a[0]` crash karega, aur ek element par loop chale bina wahi element best hoga.

```java KadaneDemo.java run
public class KadaneDemo {
    static int maxSum(int[] a) {
        // cur is the stretch ending here; best never moves backward
        int best = a[0];
        int cur = a[0];
        for (int i = 1; i < a.length; i++) {
            cur = Math.max(a[i], cur + a[i]);
            best = Math.max(best, cur);
        }
        return best;
    }
    public static void main(String[] args) {
        System.out.println(maxSum(new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}));
        System.out.println(maxSum(new int[]{-3, -1, -2}));
    }
}
```

**Expected output**

```output
6
-1
```

#### 5.1 2D DP: LCS, Coin Change, Edit Distance, and LIS

2D DP ko aise samjhein jaise do shopping lists ko grid par milana ho—har cell `dp[i][j]` batata hai ki pehli string ke `i` aur doosri ke `j` letters mein sabse lamba common subsequence (LCS) kitna hai. Agar letters match hon to `1 + dp[i - 1][j - 1]`, warna `max(dp[i - 1][j], dp[i][j - 1])` lete hain (`O(m * n)` time aur space).

```java LcsDemo.java run
public class LcsDemo {
    static int lcs(String a, String b) {
        int m = a.length(), n = b.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (a.charAt(i - 1) == b.charAt(j - 1)) dp[i][j] = 1 + dp[i - 1][j - 1];
                else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
        return dp[m][n];
    }
    public static void main(String[] args) {
        // "ace" appears in order inside "abcde"
        System.out.println(lcs("abcde", "ace"));
    }
}
```

**Expected output**

```output
3
```

Coin Change (minimum coins) mein `dp[0] = 0` aur baaki entries ko `amount + 1` se initialize karte hain (yeh safe sentinel `Integer.MAX_VALUE + 1` overflow se bachata hai). Agar `dp[amount]` `amount + 1` hi rahe to amount nahi ban sakta aur `-1` return hota hai.

```java CoinChangeDemo.java run
import java.util.Arrays;

public class CoinChangeDemo {
    static int minCoins(int[] coins, int amount) {
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);
        dp[0] = 0;
        for (int x = 1; x <= amount; x++) {
            for (int coin : coins) {
                if (coin <= x && dp[x - coin] + 1 < dp[x]) {
                    dp[x] = dp[x - coin] + 1;
                }
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
    public static void main(String[] args) {
        // 11 = 5 + 5 + 1 (3 coins); amount 3 with coin 2 is unreachable (-1)
        System.out.println(minCoins(new int[]{1, 2, 5}, 11));
        System.out.println(minCoins(new int[]{2}, 3));
    }
}
```

**Expected output**

```output
3
-1
```

Edit Distance ek 2D `dp[m + 1][n + 1]` table banata hai jahan `dp[i][j]` pehli string ke `i` letters ko doosri ke `j` letters mein badalne ke minimum edits (insert, delete, replace) rakhta hai.

```java EditDistanceDemo.java run
public class EditDistanceDemo {
    static int minDistance(String a, String b) {
        int m = a.length(), n = b.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) dp[i][0] = i;
        for (int j = 0; j <= n; j++) dp[0][j] = j;
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (a.charAt(i - 1) == b.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1];
                } else {
                    dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));
                }
            }
        }
        return dp[m][n];
    }
    public static void main(String[] args) {
        // "horse" -> "ros" takes 3 edits
        System.out.println(minDistance("horse", "ros"));
    }
}
```

**Expected output**

```output
3
```

Longest Increasing Subsequence (LIS) ka `O(n²)` tarika `dp[i]` ko index `i` par khatam hone wali sabse lambi strictly increasing subsequence ki lambai maanta hai (jabki `O(n log n)` tarika binary search ke saath ek alag `tails` array use karta hai, jo `dp[i]` nahi hai).

```java LisDemo.java run
import java.util.Arrays;

public class LisDemo {
    static int lis(int[] a) {
        int n = a.length, best = 0;
        int[] dp = new int[n];
        Arrays.fill(dp, 1);
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < i; j++) {
                if (a[j] < a[i]) dp[i] = Math.max(dp[i], dp[j] + 1);
            }
            if (dp[i] > best) best = dp[i];
        }
        return best;
    }
    public static void main(String[] args) {
        // {2, 3, 7, 101} has length 4
        System.out.println(lis(new int[]{10, 9, 2, 5, 3, 7, 101, 18}));
    }
}
```

**Expected output**

```output
4
```

## Dry run

`ways(0)` `1`, `ways(1)` `1`, `ways(2)` `2`, `ways(3)` `3`, aur `ways(4)` `5` hai.
Program `5`, `2`, aur `1` print karta hai.
Knapsack items ka weight `2` aur `3` hai, value `3` aur `4`, capacity `5`.
Dono lo: weight `5`, value `7`.
Cell `dp[5]` `7` print karta hai.
Memoized stairs wahi `5` print karti hain.
`bottomUp(5)` `8` print karta hai.
Kadane classic row pe `6` print karta hai, aur jab har value negative ho to `-1`.
2D DP mein `LcsDemo` `"abcde"` aur `"ace"` ke liye `dp[i][j]` bhar kar `3` (`a`, `c`, `e`) deta hai, aur `EditDistanceDemo` `"horse"` ko `"ros"` mein `3` edits (`h` ko `r` se replace, `r` delete, `e` delete) mein badalta hai.

## Common mistakes

- Knapsack capacity ko aage bharna. Isse ek item kai baar liya ja sakta hai. 0-1 ke liye peeche chalo.
- Memo mein zero ko khali bhi maan lena aur asli zero jawab bhi. Stairs memo yeh tabhi kar sakta hai kyunki answers `1` se shuru hote hain. Knapsack memo khali ke liye `-1` use karta hai.
- All-negative subarray bhoolna. Best sum negative ho sakta hai. Woh zero nahi hai.
- Use dynamic programming kehna jab kuch reuse nahi ho raha. Ek loop bina overlapping subproblem ke sirf ek loop hai.

## Summary

- **Store the small answer.** Jo chhota sawal baar baar aaye, use ek baar nikal kar rakh lo.
- **Stairs.** `ways(4)` paanch raaste hain, `ways(0) = 1` aur negative par `0` hai, aur `n = 46` par `int` overflow se bachne ke liye `long` use hota hai.
- **Knapsack and 2D DP.** Capacity `5` pe knapsack `7` deta hai; LCS (`O(m * n)`), Edit Distance (`"horse"` se `"ros"` = `3`), Coin Change (`dp[0] = 0`, na ban sake to `-1`), aur `O(n²)` `dp[i]` LIS (`4`) sab chhote states reuse karte hain.
- **Memo and table.** Top-down aur bottom-up stairs dono `5` dete hain. `bottomUp(5)` `8` hai.
- **Kadane.** Current stretch yahin se shuru ho sakta hai, ya purane stretch mein jud sakta hai. All-negative pe jawab `-1` hai.

Agla chapter trie hai.
Trie prefixes ka tree hai.

## Practice

1. `ways(1)`, `ways(2)`, `ways(3)`, aur `ways(4)` ki values kya hain? `ways(4)` ke paanch raaste likho.

:::answer
**Jawab:** `ways(1) = 1`, `ways(2) = 2`, `ways(3) = 3`, `ways(4) = 5`. Paanch raaste `1+1+1+1`, `1+1+2`, `1+2+1`, `2+1+1`, aur `2+2` hain. `ways(3)` ke teen raaste `1+1+1`, `1+2`, aur `2+1` hain. `3 + 2 = 5`.

```java Dsa20Q1.java run
public class Dsa20Q1 {
    static long ways(int n) {
        if (n < 0) return 0;
        if (n <= 1) return 1;
        long a = 1, b = 1;
        for (int i = 2; i <= n; i++) {
            long c = a + b;
            a = b;
            b = c;
        }
        return b;
    }
    public static void main(String[] args) {
        // ways(4) is ways(3) + ways(2)
        System.out.println(ways(1));
        System.out.println(ways(2));
        System.out.println(ways(3));
        System.out.println(ways(4));
    }
}
```

**Expected output**

```output
1
2
3
5
```
:::

2. ClimbStairs mein `a` aur `b` shuru mein `1` aur `1` kyun hain?

:::answer
**Jawab:** `a = 1` aur `b = 1` isliye hain kyunki yeh `ways(0)` aur `ways(1)` hain. Loop `i = 2` se chalti hai, isliye `ways(2) = 1 + 1 = 2` aur `ways(0) = 1` recurrence se bilkul match karte hain.

```java Dsa20Q2.java run
public class Dsa20Q2 {
    public static void main(String[] args) {
        // a is ways(0) and b is ways(1) before i starts at 2
        long a = 1;
        long b = 1;
        System.out.println(a);
        System.out.println(b);
    }
}
```

**Expected output**

```output
1
1
```
:::

3. Naye inputs `n = 6`, `n = 0`, aur `n = -1` ke liye `ways(n)` kya return karega, aur `n = 46` par `long` kyun chahiye?

:::answer
**Jawab:** `ways(6) = 13`, `ways(0) = 1`, aur `ways(-1) = 0`. `ways(46)` `2,971,215,073` hai jo `int` ki limit `2,147,483,647` se bada hai, isliye `long` overflow rokta hai.

```java Dsa20Q3.java run
public class Dsa20Q3 {
    static long ways(int n) {
        if (n < 0) return 0;
        if (n <= 1) return 1;
        long a = 1, b = 1;
        for (int i = 2; i <= n; i++) {
            long c = a + b;
            a = b;
            b = c;
        }
        return b;
    }
    public static void main(String[] args) {
        // test new inputs and overflow at n = 46
        System.out.println(ways(6));
        System.out.println(ways(0));
        System.out.println(ways(-1));
        System.out.println(ways(46));
    }
}
```

**Expected output**

```output
13
1
0
2971215073
```
:::

## Interview Q&A

:::qa
Dynamic programming mein overlap aur store ka matlab kya hai?
---
Overlap ka matlab hai wahi chhota sawal kai jagah wapas aata hai. Stairs mein `ways(2)` ko `ways(4)` bhi maangta hai aur `ways(3)` bhi. Agar har baar recursion se gino, to wahi jod dohrata hai. Store karna us dohrane ko rokta hai. Agla read table se hota hai, naye tree se nahi.
:::

:::qa
Climbing stairs mein aakhri kadam do groups kyun banata hai?
---
Aakhri kadam ya to ek seedhi ka hota hai ya do seedhi ka. Ek seedhi wale saare raste `n - 1` tak ke raston ke baad aate hain. Do seedhi wale saare raste `n - 2` tak ke raston ke baad aate hain. Aakhri kadam alag hai, isliye yeh do groups ek dusre mein nahi ghus te.
:::

:::qa
Do variables wala loop array se kam memory kyun leta hai?
---
`ways(i)` ko sirf `ways(i - 1)` aur `ways(i - 2)` chahiye. `ways(i - 3)` seedha nahi chahiye, woh pehle hi `ways(i - 1)` ke andar jud chuka hai. Do dabbe kaafi hain. `a` purana hai, `b` naya hai, `c` unka jod hai, phir dabbe ek kadam sarakte hain.
:::

:::qa
0/1 knapsack mein item do baar kyun nahi liya jaata?
---
0/1 ka matlab hai chhodo, ya ek poora item lo. Tukda nahi, aur duplicate nahi. Is demo mein weight `2` wala item ek hi baar hai. Capacity `4` ho tab bhi uski value `3` hai, `6` nahi. `6` tab banta hai jab wahi weight do baar jod diya jaye.
:::

:::qa
Is knapsack mein dp[5] saat kyun hai, dp[4] char kyun hai?
---
Capacity `5` pe dono items aate hain. Weight `2 + 3 = 5`. Value `3 + 4 = 7`. Doosre item ki loop jab `c = 5` dekhti hai, `dp[2]` pehle item ka `3` hai. `3 + 4 = 7`, jo sirf pehle item ke `3` se bada hai. `dp[4]` pe sirf value `4` wala item aata hai, kyunki weight `2` wala us capacity ke saath nahi judta.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) — Easy
2. [House Robber](https://leetcode.com/problems/house-robber/) — Medium
3. [Coin Change](https://leetcode.com/problems/coin-change/) — Medium
4. [Longest Increasing Subsequence](https://leetcode.com/problems/longest-increasing-subsequence/) — Medium
5. [Unique Paths](https://leetcode.com/problems/unique-paths/) — Medium
6. [Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/) — Medium
