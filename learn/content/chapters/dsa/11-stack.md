---
title: Stack
slug: stack
section: dsa
description: Valid parentheses, aur next greater element with a stack.
tags: [stack, parentheses, next-greater]
---

## Why it matters

Stack beech se nahi khulta. Aap ek hi end pe add karte ho. Aap usi end se remove karte ho.

Plates ka dher yahi rule dikhata hai. Nayi plate upar rakho. Plate usi upar se uthao. Beech ki plate tab tak nahi nikalta jab tak upar ki plates na hatt jaayein. Is rule ka naam last in, first out hai.

`push` upar rakhta hai. `pop` upar se hatata hai. `peek` upar dekhta hai, use hataye bina.

Teen sawal yeh hain. Parentheses mein `(` push kyun hota hai aur `)` pop kyun hota hai? Next greater right se scan kyun hota hai, aur chhote candidates kyun girte hain? Khali stack do programs mein do alag matlab kyun rakhta hai?

`(())` mein har open ka close milta hai. End pe stack khali hai, isliye print `true` hai. `(()` mein ek `(` reh jaata hai, isliye print `false` hai. Array `2, 1, 3` hai. Jawab `3`, `3`, aur `-1` hai.

## Definition

Stack last in, first out hai. Push nayi cheez usi end pe jodta hai jahan se pop hatata hai. Beech seedha nahi nikalta.

Parentheses tab theek hain jab har closer ko top pe ek opener mile, aur ant mein stack khali ho. Is file mein sirf `(` push hota hai. Koi aur character closer ki tarah pop maangta hai.

Next greater un numbers ko rakhta hai jinhe apne right mein ek bada number chahiye. Na mile to jawab `-1` hai.

:::diagram
title: Jo aakhir mein aaya, pehle nikalta hai
caption: Pehle 1 push hota hai, phir 2, phir 3. Top 3 hai. pop 3 lautata hai, aur 2 naya top ban jaata hai. 1 abhi bhi neeche hai.
lane: top 3
lane: 2
lane: bottom 1
:::

## Example

Teen tarike hain. Brute matlab seedha tarika jo sahi jawab deta hai, chahe slow ho ya extra jagah le. Better matlab usi jawab ka sasta kadam. Optimal matlab sabse sasta sahi tarika.

Next greater ka brute har index se right ki taraf scan karta hai. Yeh O(n²) hai. Better aur optimal stack candidates ko decreasing order mein rakhta hai. Current value badi ho to chhote candidates pop hote hain. Har index ek baar push hota hai aur ek baar pop hota hai. Time O(n) hai. Stack ki extra space O(n) hai.

Ek hi bracket kind pe counter kaam kar sakta hai. Mixed kinds ko opener stack pe chahiye. Yahi stack is check ka optimal tool hai.

### 1. Last in first out

Upar wali cheez pehle nikalti hai. Sabse baad wala `(` sabse pehle `)` se milna chahiye.

#### 1.2 Parentheses

`(())` pehle `(` push karta hai. Doosra `(` phir push hota hai. Stack pe do open hain. Upar wala naya hai. Pehla `)` pop karta hai. Ek `(` bachta hai. Doosra `)` phir pop karta hai. Stack khali hai. `isEmpty` `true` deta hai.

`(()` do push se shuru hota hai. Ek `)` ek pop karta hai. Ek `(` reh jaata hai. String khatam hoti hai. `isEmpty` false hai. Beech mein crash nahi hua, kyunki close ke waqt open pada tha. Galti end ki bachi hui cheez hai.

```java ValidParens.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class ValidParens {
    static boolean ok(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '(') stack.push(c);
            else {
                if (stack.isEmpty()) return false;
                stack.pop();
            }
        }
        return stack.isEmpty();
    }
    public static void main(String[] args) {
        // lesson sample
        System.out.println(ok("(())"));
        System.out.println(ok("(()"));
    }
}
```

**Expected output**

```output
true
false
```

Pehli line `(())` hai, `true`. Doosri line `(()` hai, `false`. `true` aur `false` quotes ke bina print hote hain.

Khali string pe loop chalta hi nahi. `isEmpty` `true` hai. Ek akela `)` khali stack dekhta hai aur `pop` se pehle `false` return karta hai.

### 2. Next greater

Yahan stack characters nahi rakhta. Woh numbers rakhta hai. Har index ke right pe pehla strictly bada number chahiye. Na mile to `-1`.

#### 2.1 Scan from the right

Array `2, 1, 3` hai. `2` ka next greater `3` hai. Beech ka `1` chhota hai, isliye woh `2` ka jawab nahi hai. `1` ka next greater bhi `3` hai. `3` ke right mein koi index nahi, isliye `-1`. Teen `println` yahi order dikhate hain.

#### 2.2 Drop smaller candidates

Scan right se chalti hai. `3` pehle stack pe chadhata hai. Uska jawab `-1` hai, kyunki stack khali tha.

Phir `1` aata hai. Top `3` hai. `3` bada hai, isliye `1` ka jawab `3` hai. `1` khud push ho jaata hai.

Phir `2` aata hai. Top `1` hai. `1` chhota hai, isliye pop. Ab top `3` hai. `3` bada hai, isliye `2` ka jawab `3` hai. `peek` use hataye bina padhta hai. Jo chhota pop ho chuka, woh wapas nahi aata.

```java NextGreater.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class NextGreater {
    public static void main(String[] args) {
        // lesson sample
        int[] a = {2, 1, 3};
        int[] ans = new int[a.length];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int i = a.length - 1; i >= 0; i--) {
            while (!stack.isEmpty() && stack.peek() <= a[i]) stack.pop();
            ans[i] = stack.isEmpty() ? -1 : stack.peek();
            stack.push(a[i]);
        }
        System.out.println(ans[0]);
        System.out.println(ans[1]);
        System.out.println(ans[2]);
    }
}
```

**Expected output**

```output
3
3
-1
```

`ans[0]` `3` hai. `ans[1]` `3` hai. `ans[2]` `-1` hai. `int` mein `null` nahi jaata. "Nahi mila" ko `-1` se likha jaata hai.

## Dry run

`(())` pe stack ke saath chalo. Opener push hota hai. Closer pop karta hai. End pe stack khali hai, isliye pehli line `true` hai. `(()` ek `(` chhod kar khatam hota hai, isliye doosri line `false` hai.

Next greater `2, 1, 3` pe right se chalta hai. `3` ka jawab `-1` hai. `1` ko `3` milta hai. `2` se pehle chhota `1` girta hai, phir `3` uska jawab banta hai. Printed lines `3`, `3`, `-1` hain. Khali stack pe `pop` failure hai, zero nahi.

## Common mistakes

- Khali stack pe `pop`. `pop` se pehle `isEmpty` dekho.
- Aakhri empty check bhoolna. Bacha hua `(` matlab brackets valid nahi.
- Values rakhna jab next greater ko wahi number chahiye jo `peek` dega, ya index rakhna jab code value maangta hai. Baad mein jo padhna hai, wahi rakho.
- Yahan queue use karna. Sabse naya opener wahi hai jo pehle close hona chahiye.

## Summary

- **Same end.** Push aur pop ek hi upar wale end se hote hain. Beech seedha nahi nikalta.
- **Parentheses.** `(` push hota hai. Doosra character pop maangta hai. End pe stack khali hona chahiye.
- **Next greater.** Right se scan hota hai. Chhota ya barabar candidate pop hota hai. Bada `peek` jawab hai.
- **Khali stack.** Close aate waqt khali stack `false` hai. Next greater mein khali stack ka matlab `-1` hai.
- **Sample.** `(())` `true` hai. `(()` `false` hai. `2, 1, 3` ke jawab `3`, `3`, `-1` hain.

Agla chapter queue hai. Wahan jo pehle aaya, woh pehle nikalta hai.

## Practice

1. `(())` mein push aur pop kis order mein hote hain, aur end pe stack khali kyun hai?

:::answer
**Jawab:** order push, push, pop, pop hai. End pe stack khali hai, isliye `true`. Pehla `(` push. Doosra `(` push. Pehla `)` andar wala open hatata hai. Doosra `)` bahar wala open hatata hai. Size `0` hai.

```java Dsa11Q1.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11Q1 {
    public static void main(String[] args) {
        // two pushes then two pops leave the stack empty
        String s = "(())";
        Deque<Character> stack = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '(') stack.push('(');
            else stack.pop();
        }
        System.out.println(stack.isEmpty());
        System.out.println(stack.size());
    }
}
```

**Expected output**

```output
true
0
```
:::

2. `(()` end pe `false` kyun hai, jabki ek `)` ne pop kar liya?

:::answer
**Jawab:** `false`, kyunki ek `(` reh jaata hai. Do push hue the aur ek pop hua. Beech mein close ka open maujood tha, isliye crash nahi. Galti end ki bachi hui cheez hai. `isEmpty` `false` hai.

```java Dsa11Q2.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11Q2 {
    public static void main(String[] args) {
        // one open remains after a single pop
        String s = "(()";
        Deque<Character> stack = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '(') stack.push('(');
            else stack.pop();
        }
        System.out.println(stack.isEmpty());
        System.out.println(stack.size());
    }
}
```

**Expected output**

```output
false
1
```
:::

3. Khali stack pe `)` aaye to `pop` se pehle `isEmpty` kyun dekhte hain?

:::answer
**Jawab:** `isEmpty` pehle isliye hai kyunki khali `ArrayDeque` pe `pop` exception deta hai. `)` ka jawab `false` hai, crash nahi. Method turant `false` return karta hai. `pop` chalta hi nahi.

```java Dsa11Q3.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11Q3 {
    public static void main(String[] args) {
        // empty close returns false and never pops
        Deque<Character> stack = new ArrayDeque<>();
        String s = ")";
        boolean ok = true;
        for (int i = 0; i < s.length() && ok; i++) {
            if (s.charAt(i) == '(') stack.push('(');
            else if (stack.isEmpty()) ok = false;
            else stack.pop();
        }
        if (ok) ok = stack.isEmpty();
        System.out.println(ok);
    }
}
```

**Expected output**

```output
false
```
:::

## Interview Q&A

:::qa
Stack last in first out kaise rakhta hai?
---
`push` nayi cheez usi end pe rakhta hai jahan se `pop` hatata hai. Jo sabse baad aayi, woh sabse pehle jaati hai. Beech ki cheez tab tak nahi nikalta jab tak upar ki na hatt jaaye. Parentheses mein sabse naya `(` sabse pehle `)` se milna chahiye. Yeh files `ArrayDeque` use karti hain.
:::

:::qa
(()) valid kyun hai aur (() kyun nahi?
---
`(())` do baar push karta hai, phir do baar pop. Har close ke waqt stack pe ek `(` pada hota hai. End pe koi `(` nahi bachta, isliye `isEmpty` true hai. `(()` do push aur ek pop ke baad ek `(` chhodta hai, isliye `false` hai.
:::

:::qa
Next greater right se kyun scan hota hai?
---
Next ka matlab us index ke right mein pehla bada number hai. Right se chalne pe woh right numbers pehle candidates ban kar rehte hain. Jab left wala number aata hai, uske right ka hisaab pehle se pada hota hai. `3` sabse pehle dekha jaata hai, aur uska jawab `-1` hai.
:::

:::qa
Chhote candidates stack se kyun hatate hain?
---
Upar wala number current se chhota ya barabar hai to woh current ka next greater nahi ban sakta. `2` ke saamne `1` pada tha. `1` chhota hai, isliye pop. `3` bada hai, isliye ruk jaata hai. `peek` use hataye bina answer bana deta hai.
:::

:::qa
-1 kab likhte hain?
---
Jab chhote candidates hatane ke baad stack khali ho, tab current ke right mein koi strictly bada number nahi bacha. Code `-1` likhta hai. `3` pe yahi hota hai, kyunki scan ki shuruaat mein stack khali hai. `int` mein `null` nahi jaata.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Valid Parentheses](https://leetcode.com/problems/valid-parentheses/) — Easy
2. [Min Stack](https://leetcode.com/problems/min-stack/) — Medium
3. [Daily Temperatures](https://leetcode.com/problems/daily-temperatures/) — Medium
4. [Next Greater Element I](https://leetcode.com/problems/next-greater-element-i/) — Easy
5. [Evaluate Reverse Polish Notation](https://leetcode.com/problems/evaluate-reverse-polish-notation/) — Medium
6. [Largest Rectangle in Histogram](https://leetcode.com/problems/largest-rectangle-in-histogram/) — Hard
