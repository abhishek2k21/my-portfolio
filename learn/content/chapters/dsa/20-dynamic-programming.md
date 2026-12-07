---
title: Dynamic Programming
slug: dynamic-programming
section: dsa
description: Stairs memo and tabulation, a tiny 0/1 knapsack, and Kadane.
tags: [dp, knapsack, stairs]
---

## Why it matters

Dynamic programming ka seedha matlab yeh hai: bada jawab chhote jawabon se banta hai, aur wahi chhota jawab baar baar maanga jaata hai. Aap use ek baar nikal kar rakh lete ho. Agli baar tree ko phir se nahi chalate. Rakhne ki jagah ek variable bhi ho sakti hai, ek array bhi.

Abhishek, aap recursion dekh chuke ho. Wahan method chhote input pe khud ko call karti thi. Stairs ke sawal mein bhi chhota input hai: `n` seedhiyon tak pahunchne ke tareeke, `n - 1` aur `n - 2` ke tareekon ka jod hain. Farq yeh hai ki is chapter ka code woh tree banata nahi. Woh do numbers ko aage sarkata hai. Doosra program ek chhota knapsack hai. Har capacity ka best value ek `int` array mein pada rehta hai.

Is chapter ke do numbers yaad rakhne layak hain. `ways(4)` ki value `5` hai. `ways(2)` ki value `2` hai. Knapsack mein do items hain. Pehle ka weight `2` aur value `3` hai. Doosre ka weight `3` aur value `4` hai. Capacity `5` hai. Best value `7` hai, kyunki dono items ek saath samaate hain. Output neeche hai. Pehle haath se jod kar dekho, phir print se milao.

## Definition

Dynamic programming chhota jawab bacha ke use dobara use karta hai. n tak stairs chadne ke tareeke, n - 1 ke tareeke plus n - 2 ke tareeke hain, kyunki aakhri step ek seedhi thi ya do. 0-1 knapsack har item pe skip ya take chunta hai, aur item ko do baar nahi leta. Memoization table ko recursive call se bharta hai. Tabulation use loop se bharta hai. Kadane best subarray sum ka one-pass version hai.

## Example

Stairs ki brute force recursion wahi n baar baar jodti hai, exponential calls. Better memo har n ko pehli baar store karta hai, isliye har state ek baar solve hoti hai. Optimal stairs loop sirf aakhri do jawab rakhta hai, O(n) time aur O(1) extra space. Knapsack ka brute force har subset try karta hai. Optimal 0-1 loop capacity ko peeche chalta hai taaki item ek baar lage, O(items * capacity) time.

#### 2.1 One step or two

`ways(4)` ka matlab `ways(3) + ways(2)` hai. `3 + 2 = 5`. Paanch raaste yeh hain.

`1+1+1+1`

`1+1+2`

`1+2+1`

`2+1+1`

`2+2`

Inme se koi raasta do baar nahi hai. `2+2` ek hi baar hai. `1+1+2` aur `2+1+1` alag hain kyunki double step alag jagah hai. Ginti paanch hai, isliye `ways(4)` print karega `5`.

#### 2.2 Two variables

`ways(2)` loop mein jaata hi nahi. `n <= 2` true hai, method turant `2` return karti hai. `main` pehle `ways(4)` print karti hai, phir `ways(2)`. Do lines `5` aur `2` hain.

```java ClimbStairs.java run
public class ClimbStairs {
    static int ways(int n) {
        if (n <= 2) return n;
        int a = 1, b = 2;
        for (int i = 3; i <= n; i++) {
            int c = a + b;
            a = b;
            b = c;
        }
        return b;
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(ways(4));
        System.out.println(ways(2));
    }
}
```

**Expected output**

```output
5
2
```

#### 3.1 Weight and value

Chaar choices haath se likh lo.

Kuch na lo. Weight `0`, value `0`.

Sirf pehla. Weight `2`, value `3`. Capacity `5` mein samaata hai.

Sirf doosra. Weight `3`, value `4`. Yeh bhi samaata hai.

Dono. Weight `2 + 3 = 5`, value `3 + 4 = 7`. Capacity ke barabar hai, isliye samaata hai.

Best value `7` hai. Code yahi `dp[5]` mein rakhega. `7` se bada number is input pe possible nahi, kyunki teesra item hai hi nahi aur item do baar nahi liya ja sakta.

#### 3.2 Loop capacity from the right

Pehla item, value `3`, weight `2`. Har step pe `dp[c - 2]` abhi `0` hai.

`c = 5`: take `0 + 3 = 3`. `dp[5]` ban ke `3`.

`c = 4`: take `3`. `dp[4]` ban ke `3`.

`c = 3`: take `3`. `dp[3]` ban ke `3`.

`c = 2`: take `3`. `dp[2]` ban ke `3`.

Doosra item, weight `3`, value `4`. Loop `c = 5, 4, 3` chalti hai.

`c = 3`: `dp[0] + 4 = 4`. `dp[3]` ban ke `4`.

> Yaad rakho: capacity ki loop right se left chalti hai, taaki `dp[c - weight]` abhi is item se update na hua ho. Warna wahi item do baar jud jaata hai.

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

#### 4.2 Bottom-up, and the knapsack memo

```java StairsMemo.java run
public class StairsMemo {
    static int topDown(int n, int[] memo) {
        // 0 means this step is not filled yet; stair answers start at 1
        if (n <= 2) return n;
        if (memo[n] != 0) return memo[n];
        memo[n] = topDown(n - 1, memo) + topDown(n - 2, memo);
        return memo[n];
    }
    static int bottomUp(int n) {
        if (n <= 2) return n;
        int[] dp = new int[n + 1];
        dp[1] = 1;
        dp[2] = 2;
        for (int i = 3; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];
        return dp[n];
    }
    public static void main(String[] args) {
        int n = 4;
        System.out.println(topDown(n, new int[n + 1]));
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

#### 5.2 Why the space is O(1)

Khali array pe `a[0]` crash hai. Ek element pe loop nahi chalti, wahi element best hai. Zero akela `{0}` print `0` hai.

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

> Yaad rakho: memoization recursion ko yaad dilati hai. Tabulation chhote index se table bharti hai. Stairs dono se `5` deti hai. Knapsack memo `7` deta hai, `O(nW)`. Kadane ek walk mein `6` deta hai, space `O(1)`, aur all-negative pe sabse kam bura element.

## Dry run

ways(2) 2 hai. ways(3) hai ways(2) + ways(1) = 2 + 1 = 3. ways(4) hai 3 + 2 = 5. Program 5 print karta hai, phir 2. Knapsack items ka weight 2 aur 3 hai, value 3 aur 4, capacity 5. Dono lo: weight 5, value 7. Cell dp[5] 7 print karta hai. Memoized stairs calls wahi 5 print karti hain, aur 5 ka bottom-up 8 print karta hai kyunki ways(5) = ways(4) + ways(3) = 5 + 3. Kadane phir classic row pe 6 print karta hai aur jab har value negative ho to -1.

## Common mistakes

- Knapsack capacity ko aage bharna, jis se ek item kai baar liya ja sake. 0-1 ke liye peeche chalo.
- Memo mein zero ko khaali bhi maan lena aur asli zero jawab bhi. Yeh stairs memo yeh tabhi kar sakta hai kyunki stored answers 1 se shuru hote hain. Knapsack memo khaali ke liye -1 use karta hai.
- All-negative subarray bhoolna. Best sum negative ho sakta hai. Woh zero nahi hai.
- Use dynamic programming kehna jab kuch reuse nahi ho raha. Ek loop bina overlapping subproblem ke sirf ek loop hai.

## Summary

- **1. Reuse a smaller answer.** Overlap ka matlab hai wahi chhota sawal kai branches mein wapas aata hai.
- **2. Stairs.** `1` phir `2` alag raasta hai, `2` phir `1` alag raasta hai.
- **3. Knapsack.** Item ki value woh faayda hai jo aap rakhna chahte ho.
- **4. Memoization and tabulation.** Upar wala stairs code pehle se bottom-up hai, do variables ke saath.
- **5. Kadane, the third classic.** Kadane wahi DP hai jisme state chhoti hai.

## Practice

1. `ways(1)`, `ways(2)`, `ways(3)`, aur `ways(4)` ki values kya hain? `ways(4)` ke paanch raaste likho.

:::answer
**Jawab:** `ways(1) = 1`, `ways(2) = 2`, `ways(3) = 3`, `ways(4) = 5`. `ways(4)` ke paanch raaste: `1+1+1+1`, `1+1+2`, `1+2+1`, `2+1+1`, aur `2+2`. `ways(3)` ke teen `1+1+1`, `1+2`, `2+1` hain. `3 + 2 = 5`. Koi raasta do baar nahi hai. `1+1+2` aur `2+1+1` alag hain.

```java Dsa20Q1.java run
public class Dsa20Q1 {
    static int ways(int n) {
        if (n <= 2) return n;
        int a = 1, b = 2;
        for (int i = 3; i <= n; i++) {
            int c = a + b;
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

2. ClimbStairs mein `a` aur `b` shuru mein `1` aur `2` kyun hain?

:::answer
**Jawab:** `a = 1` aur `b = 2` isliye hain kyunki yeh `ways(1)` aur `ways(2)` hain. Loop `i = 3` se chalti hai. Pehle chakkar se pehle do base answers haath mein hone chahiye. `a` purana chhota hai, `b` usse ek seedhi aage.

```java Dsa20Q2.java run
public class Dsa20Q2 {
    public static void main(String[] args) {
        // a is ways(1) and b is ways(2) before i starts at 3
        int a = 1;
        int b = 2;
        System.out.println(a);
        System.out.println(b);
    }
}
```

**Expected output**

```output
1
2
```
:::

3. `ways(2)` loop mein enter kyun nahi karta?

:::answer
**Jawab:** `ways(2)` loop mein enter nahi karta kyunki `n <= 2` true hai aur method turant `2` return karti hai. Loop ki shuruaat `i = 3` hai. `3 <= 2` false hai, isliye `i = 3` wala chakkar `n = 2` pe chalta hi nahi.

```java Dsa20Q3.java run
public class Dsa20Q3 {
    public static void main(String[] args) {
        // n <= 2 returns before i = 3
        int n = 2;
        System.out.println(3 <= n);
        System.out.println(n);
    }
}
```

**Expected output**

```output
false
2
```
:::

## Interview Q&A

:::qa
Dynamic programming mein overlap aur store ka matlab kya hai?
---
Overlap ka matlab hai wahi chhota sawal kai jagah wapas aata hai. Stairs mein `ways(2)` ko `ways(4)` bhi maangta hai aur `ways(3)` bhi. Agar har baar recursion se gino, to wahi jod dohrata hai. Chhote `n` pe jawab sahi rehta hai aur kaam phir bhi badh jaata hai. Store karna us dohrane ko rokta hai.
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
Capacity `5` pe dono items aate hain. Weight `2 + 3 = 5`. Value `3 + 4 = 7`. Doosre item ki loop jab `c = 5` dekhti hai, `dp[2]` pehle item ka `3` hai. `3 + 4 = 7`, jo sirf pehle item ke `3` se bada hai. `dp[5]` ban ke `7`.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) — Easy
2. [House Robber](https://leetcode.com/problems/house-robber/) — Medium
3. [Coin Change](https://leetcode.com/problems/coin-change/) — Medium
4. [Longest Increasing Subsequence](https://leetcode.com/problems/longest-increasing-subsequence/) — Medium
5. [Unique Paths](https://leetcode.com/problems/unique-paths/) — Medium
6. [Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/) — Medium
