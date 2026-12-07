---
title: Stack
slug: stack
section: dsa
description: Valid parentheses, aur next greater element with a stack.
tags: [stack, parentheses, next-greater]
---

## Why it matters

Stack ek line nahi hai jisme aap kahin se bhi nikaal lo. Yeh plates ka dher hai. Jo plate aapne sabse baad mein rakhi, woh sabse pehle uthegi. Is rule ka naam last in, first out hai. `push` plate rakhta hai. `pop` upar wali plate hataata hai. `peek` upar wali plate dekhta hai, use hataye bina. Beech ki plate seedha nahi nikalta, jab tak upar ki plates na hatt jaayein.

Is chapter mein teen sawal hain. Parentheses mein `(` push kyun hota hai aur `)` pop kyun hota hai? Next greater element right se scan kyun hota hai, aur chhote candidates stack se kyun girte hain? Khali stack do programs mein do alag matlab kyun rakhta hai, aur `-1` kab likha jaata hai?

Pehli string `(())` hai. Har open ka close milta hai, aur end pe stack khali hai, isliye `true`. Doosri string `(()` hai. Ek `(` bina close ke reh jaata hai, isliye `false`. Array `2, 1, 3` hai. `2` ke right mein usse bada pehla number `3` hai. `1` ke right mein bhi `3` hai. `3` ke right mein kuch nahi hai, isliye `-1`. Program teen lines deta hai: `3`, `3`, `-1`.

## Definition

Stack last in, first out hai. Push upar jodta hai. Pop upar wala hataata hai. Parentheses tab match karte hain jab har closer ko top pe same kind ka opener mile, aur ant mein stack khaali ho. Next greater un indexes ko rakhta hai jinki values abhi apne right mein badi value ka wait kar rahi hain.

:::diagram
title: Jo aakhir mein aaya, pehle nikalta hai
caption: Pehle 1 push hota hai, phir 2, phir 3. Top 3 hai. pop 3 lautata hai, aur 2 naya top ban jaata hai. 1 abhi bhi neeche hai.
lane: top 3
lane: 2
lane: bottom 1
:::

## Example

Brute force har index se peeche scan karta hai next greater ke liye, yeh O(n²) hai. Better aur optimal stack candidates ko decreasing order mein rakhta hai aur unhe pop karta hai jab current value badi ho. Har index ek baar push aur ek baar pop hota hai, isliye pass O(n) time hai aur stack ke liye O(n) extra space. Ek hi bracket kind pe counter kaam karta hai. Mixed kinds ko stack chahiye, aur wahi stack optimal tool hai.

### 1. Last in first out

Upar wali cheez pehle nikalti hai. Parentheses is rule pe baithe hain, kyunki sabse baad wala open sabse pehle close hona chahiye.

#### 1.2 Parentheses

`(())` ki walk character se chalti hai. Pehla `(` push. Stack mein ek `(`. Doosra `(` push. Stack mein do `(`, upar wala naya hai. Pehla `)` stack khali nahi hai, pop. Ab ek `(` bacha. Doosra `)` phir pop. Stack khali. Loop khatam. `return stack.isEmpty()` `true` deta hai. Har open ka close mil gaya, aur koi close aisa nahi tha jo bina open ke aa gaya ho.

`(()` ki walk do push se shuru hoti hai. Phir ek `)` ek pop karta hai. Ek `(` reh jaata hai. String khatam. `isEmpty` false hai, method `false` return karta hai. Galti end pe bachi hui plate hai. Beech mein crash nahi hua. Close mila, open bhi tha. Open zyada the.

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

Pehli line `(())` hai, `true`. Doosri line `(()` hai, `false`. `(())` valid hai kyunki do open aur do close sahi order mein hain, aur end pe stack khali hai. `(()` valid nahi hai kyunki ek `(` bina close ke reh jaata hai. `true` aur `false` quotes ke bina print hote hain.

### 2. Next greater

Agle sawal mein stack characters nahi, numbers rakhta hai. Har index ke liye right side pe pehla strictly bada number chahiye. Na mile to `-1`.

#### 2.1 Scan from the right

Array `2, 1, 3` hai. Left se dekho to `2` ka next greater `3` hai, chahe beech mein `1` pada ho, kyunki `1` `2` se bada nahi hai. `1` ka next greater bhi `3` hai. `3` ke right mein koi index nahi, isliye `-1`. Yeh teen jawab `ans` array mein likhe jaate hain, phir teen `println` unhe order mein dikhate hain.

#### 2.2 Drop smaller candidates

Jo candidates bachte hain, unka upar wala current number se bada hota hai, aur woh current ke right mein sabse paas wala aisa number hota hai. Doosre bade numbers neeche pade reh sakte hain, aur bhi right mein. `peek` wahi paas wala bada number deta hai. Phir current number khud push ho jaata hai, taaki uske left wale use candidate ki tarah dekh saken. Chhote jo pop ho chuke, woh wapas nahi aate.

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

`2` ka next greater `3` hai. `1` ka next greater `3` hai. `3` ka next greater nahi hai, isliye `-1`. Teen lines `ans[0]`, `ans[1]`, aur `ans[2]` hain. Beech ka `1` `2` ka answer nahi banta, kyunki `1` chhota hai.

## Dry run

Bracket string pe stack ke saath chalo jo program banata hai. Opener push hota hai. Closer pop karta hai aur match hona chahiye. Printed boolean true tabhi hai jab har closer match kare aur stack pe kuch na bache. Next greater left se right chalta hai, chhote waiting indexes ko pop karta hai, aur current value ko unka jawab likhta hai. Printed line wahi answer row hai. Khaali stack pe pop failure hai, zero nahi.

## Common mistakes

- Khaali stack pe pop. pop se pehle isEmpty dekho.
- Aakhri empty check bhoolna. Bacha hua opener matlab brackets valid nahi.
- Values store karna jab next-greater ko indexes chahiye, ya ulta. Baad mein jo lookup karoge, wahi rakho.
- Yahan queue use karna. Sabse naya opener wahi hai jo pehle close hona chahiye.

## Summary

- **1. Last in first out.** Parentheses is rule pe baithe hain, kyunki sabse baad wala open sabse pehle close hona chahiye.
- **2. Next greater.** Agle sawal mein stack characters nahi, numbers rakhta hai.
- parentheses mein end pe khali stack success hai, aur close aate waqt khali stack failure hai. Next greater mein khali stack ka matlab `-1` hai. `2, 1, 3` ke jawab `3`, `3`, aur `-1` hain.
- Trace dubara padho, khali input aur ek item ka case bhi.
- **5. Edge.** Khali string `true`. Ek `)` `false`, pop se pehle. Ek bacha `(` `false`. `([)]` type match ke bagair bhi `false` hai.

## Practice

1. `(())` mein push aur pop kis order mein hote hain, aur end pe stack khali kyun hai?

:::answer
**Jawab:** order push, push, pop, pop hai. End pe stack khali hai, isliye `true`. `(())`. Index `0` `(` push. Index `1` `(` push. Stack pe do open. Index `2` `)` pop, andar wala open hat-ta hai. Index `3` `)` pop, bahar wala open hat-ta hai. Size `0`.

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
**Jawab:** `false`, kyunki ek `(` reh jaata hai. Ek pop hua, do push hue the. `(()`. Push, push, pop. Size `1`. Beech mein close ka open maujood tha, isliye crash nahi. Galti end ki bachi hui plate hai. `isEmpty` `false` hai.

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
**Jawab:** `isEmpty` pehle isliye hai kyunki khali `ArrayDeque` pe `pop` exception deta hai. `)` ka jawab `false` hai, crash nahi. `)` aata hai, stack khali hai, method turant `false` return karta hai. `pop` chalta hi nahi. Bina check ke `NoSuchElementException` aata hai.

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
`push` nayi cheez upar rakhta hai. `pop` upar se hataata hai. Jo sabse baad aayi, woh sabse pehle jaati hai. Beech ki cheez tab tak nahi nikalta jab tak upar ki na hatt jaaye. Parentheses mein yahi chahiye, kyunki sabse naya `(` sabse pehle `)` se milna chahiye. Yeh files `ArrayDeque` use karti hain.
:::

:::qa
(()) valid kyun hai aur (() kyun nahi?
---
`(())` do baar push karta hai, phir do baar pop. Har close ke waqt stack pe ek `(` pada hota hai. End pe koi `(` nahi bachta. `isEmpty` true hai. Andar wala open pehle close hota hai, kyunki woh upar tha. Bahar wala baad mein close hota hai. Yahi last in first out hai.
:::

:::qa
Next greater right se kyun scan hota hai?
---
Next ka matlab us index ke right mein pehla bada number hai. Right se chalne pe woh right numbers pehle dekh liye jaate hain aur stack pe candidates ban kar rehte hain. Jab left wala number aata hai, tab uske right ka hisaab pehle se pada hota hai. `3` sabse pehle dekha jaata hai.
:::

:::qa
Chhote candidates stack se kyun hatate hain?
---
Upar wala number current se chhota ya barabar hai to woh current ka next greater nahi ban sakta. `2` ke saamne `1` pada tha. `1` chhota hai, pop. `3` bada hai, ruk jaata hai. `peek` use hataye bina answer bana deta hai. Woh chhota number left ke indexes ke liye bhi bekaar ho jaata hai.
:::

:::qa
-1 kab likhte hain?
---
Jab chhote candidates hatane ke baad stack khali ho, tab current ke right mein koi strictly bada number nahi bacha. Code `-1` likhta hai. `3` pe yahi hota hai, kyunki woh scan ki shuruaat hai aur stack khali hai. `int` mein `null` nahi jaata, isliye "nahi mila" ek number se likha jaata hai.
:::

## Problems

Ab yeh solve karo. Statement kholo, khud banao, phir tag dekho. Tag us site ki aam difficulty hai.

1. [Valid Parentheses](https://leetcode.com/problems/valid-parentheses/) — Easy
2. [Min Stack](https://leetcode.com/problems/min-stack/) — Medium
3. [Daily Temperatures](https://leetcode.com/problems/daily-temperatures/) — Medium
4. [Next Greater Element I](https://leetcode.com/problems/next-greater-element-i/) — Easy
5. [Evaluate Reverse Polish Notation](https://leetcode.com/problems/evaluate-reverse-polish-notation/) — Medium
6. [Largest Rectangle in Histogram](https://leetcode.com/problems/largest-rectangle-in-histogram/) — Hard
