---
title: Stack
slug: stack
section: dsa
description: Valid parentheses, next greater element, aur monotonic stack variants.
tags: [stack, parentheses, next-greater]
---

## Why it matters

Stack beech se nahi khulta: aap ek hi end par add karte ho aur usi end se remove karte ho.

Plates ka dher bhi yahi rule dikhata hai—nayi plate upar rakho aur plate usi upar se uthao, jabki beech ki plate tab tak nahi nikalti jab tak upar ki plates na hatt jaayein. Is rule ka naam last in, first out (LIFO) hai.

`push` upar value rakhta hai, `pop` upar se hatata hai, aur `peek` upar dekhta hai bina hataye.

Teen sawal yeh hain: mixed openers `(`, `[`, `{` push aur closers `)`, `]`, `}` top se match kyun hone chahiye, next greater right se scan kyun karta hai aur chhote candidates kyun girte hain, aur khali stack dono programs mein do alag matlab kyun rakhta hai.

`({[]})` mein har closer top opener se match hota hai aur ant mein stack khali rehta hai isliye `true` print hota hai, jabki `(]` mein `]` `(` se match nahi hota isliye `false` aata hai. Array `2, 1, 3` ke answers `3`, `3`, aur `-1` hain.

## Definition

Stack last in, first out hai. Push nayi cheez usi end pe jodta hai jahan se pop hatata hai. Beech seedha nahi nikalta.

Parentheses tab theek hain jab har closer `)`, `]`, `}` ko top par apna matching opener `(`, `[`, `{` mile, aur ant mein stack khali ho. Sirf `(` push karke kisi bhi aur character par pop karne se `(]` galat tarike se `true` de dega.

Next greater un numbers ko rakhta hai jinhe apne right mein ek bada number chahiye. Na mile to jawab `-1` hai.

:::diagram
title: Jo aakhir mein aaya, pehle nikalta hai
caption: Pehle 1 push hota hai, phir 2, phir 3. Top 3 hai. pop 3 lautata hai, aur 2 naya top ban jaata hai. 1 abhi bhi neeche hai.
lane: top 3
lane: 2
lane: bottom 1
:::

## Example

Brute matlab seedha tarika jo sahi jawab deta hai chahe slow ho ya extra jagah le—next greater ka brute har index se right ki taraf scan karta hai (`O(n²)`). Better aur optimal stack candidates ko decreasing order mein rakhta hai: current value badi ho to chhote candidates pop hote hain, isliye har index ek baar push aur ek baar pop hokar `O(n)` time aur `O(n)` extra space leta hai.

Ek hi bracket kind par counter kaam kar sakta hai, par mixed kinds ke liye opener ko stack par rakhna padta hai—isliye stack is check ka optimal tool hai.

### 1. Last in first out

Upar wali cheez pehle nikalti hai. Sabse naya opener agle closer se match hona chahiye.

#### 1.1 Parentheses

`({[]})` mein `(`, `{`, `[` push hote hain, aur har closer top opener se match hokar pop karta hai, jisse `isEmpty` `true` deta hai.

Iske ulat `(]` mein `(` push hota hai, par `]` top par `[` ki jagah `(` dekhkar turant `false` return karta hai—agar sirf `(` push karke har doosre char par pop karein to `(]` galat tarike se `true` de dega. Isi tarah `(()` mein ant mein ek `(` bach jaata hai, isliye `isEmpty` `false` aata hai.

```java ValidParens.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class ValidParens {
    static boolean ok(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '(' || c == '[' || c == '{') {
                stack.push(c);
            } else {
                if (stack.isEmpty()) return false;
                char top = stack.pop();
                if ((c == ')' && top != '(')
                        || (c == ']' && top != '[')
                        || (c == '}' && top != '{')) {
                    return false;
                }
            }
        }
        return stack.isEmpty();
    }
    public static void main(String[] args) {
        // valid mixed brackets, mismatched closer (], and leftover opener (()
        System.out.println(ok("({[]})"));
        System.out.println(ok("(]"));
        System.out.println(ok("(()"));
    }
}
```

**Expected output**

```output
true
false
false
```

Pehli line `({[]})` hai, `true`. Doosri line `(]` hai, `false`. Teesri line `(()` hai, `false`. `true` aur `false` quotes ke bina print hote hain.

Khali string pe loop chalta hi nahi. `isEmpty` `true` hai. Ek akela `)` khali stack dekhta hai aur `pop` se pehle `false` return karta hai.

### 2. Next greater

Yahan stack characters nahi rakhta. Woh numbers rakhta hai. Har index ke right pe pehla strictly bada number chahiye. Na mile to `-1`.

#### 2.1 Scan from the right

Array `2, 1, 3` hai. `2` ka next greater `3` hai. Beech ka `1` chhota hai, isliye woh `2` ka jawab nahi hai. `1` ka next greater bhi `3` hai. `3` ke right mein koi index nahi, isliye `-1`. Teen `println` yahi order dikhate hain.

#### 2.2 Drop smaller candidates

Scan right se chalta hai: pehle `3` stack par chadhta hai aur uska jawab `-1` hota hai kyunki stack khali tha. Phir `1` aata hai aur top par `3` ko bada dekhkar apna jawab `3` rakhta hai aur khud push ho jaata hai. Phir `2` aata hai: top `1` chhota hai isliye pop hota hai, aur ab top `3` bada hai isliye `2` ka jawab `peek` se `3` milta hai. Jo chhota pop ho chuka, woh wapas nahi aata.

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

### 3. Monotonic stack variants

Buildings ki line socho: ek oonchi building apne peeche ki sab chhoti buildings ko chhupa deti hai, isliye stack par sirf decreasing heights bachti hain. Comparison palat dene (`<=` ki jagah `>=`) se **next smaller element** milta hai, aur values ki jagah **indexes** rakhne se `j - i` jaisi dooriyan (Daily Temperatures) nikal aati hain.

## Dry run

`({[]})` par har opener push aur closer match hokar pop hota hai, isliye `true` aata hai; `(]` match check par aur `(()` bache hue `(` par `false` deta hai. Next greater `2, 1, 3` par right se `3`, `3`, `-1` print karta hai. Khali stack par `pop` failure hai, zero nahi.

## Common mistakes

- Khali stack pe `pop`. `pop` se pehle `isEmpty` dekho.
- Bina pair match kiye har non-`(` char ko valid closer maan lena (`(]` par `false` aana chahiye).
- Aakhri empty check bhoolna. Bacha hua opener matlab brackets valid nahi.
- Index distance (jaise Daily Temperatures) chahiye ho tab value store karna, ya monotonic stack mein chhote candidates hatane se pehle push kar dena.
- Yahan queue use karna. Sabse naya opener wahi hai jo pehle close hona chahiye.

## Summary

- **Same end.** Push aur pop ek hi upar wale end se hote hain. Beech seedha nahi nikalta.
- **Parentheses.** Openers `(`, `[`, `{` push hote hain; har closer ko top opener se match hona chahiye aur end par stack khali ho.
- **Next greater.** Right se scan hota hai. Chhota ya barabar candidate pop hota hai. Bada `peek` jawab hai.
- **Monotonic variants.** `<=` ko `>=` karne se next smaller milta hai, aur indexes rakhne se doori (`j - i`) milti hai.
- **Sample.** `({[]})` `true` hai, `(]` aur `(()` `false` hain, aur `2, 1, 3` ke jawab `3`, `3`, `-1` hain.

Agla chapter queue hai. Wahan jo pehle aaya, woh pehle nikalta hai.

## Practice

1. Naye input `"{[()]}"` aur `"(]"` mein pehla `true` aur doosra `false` kyun deta hai?

:::answer
**Jawab:** `"{[()]}"` mein `{`, `[`, `(` push hote hain aur har closer top opener se match hokar pop karta hai, jisse ant mein stack khali (`true`) rehta hai. `"(]"` mein `(` push hota hai, par `]` usse match nahi hota isliye turant `false` aata hai.

```java Dsa11Q1.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11Q1 {
    static boolean ok(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '(' || c == '[' || c == '{') stack.push(c);
            else {
                if (stack.isEmpty()) return false;
                char top = stack.pop();
                if ((c == ')' && top != '(') || (c == ']' && top != '[') || (c == '}' && top != '{')) return false;
            }
        }
        return stack.isEmpty();
    }
    public static void main(String[] args) {
        // matching mixed brackets vs mismatched (]
        System.out.println(ok("{[()]}"));
        System.out.println(ok("(]"));
    }
}
```

**Expected output**

```output
true
false
```
:::

2. Naye input `((()` par yeh end pe `false` kyun hai, jabki ek `)` ne pop kar liya?

:::answer
**Jawab:** `false`, kyunki do `(` reh jaate hain. Teen push hue the aur ek pop hua. Beech mein close ka open maujood tha, isliye crash nahi. Galti end ki bachi hui cheez hai: `isEmpty` `false` hai aur `size` `2` hai.

```java Dsa11Q2.java run
import java.util.ArrayDeque;
import java.util.Deque;
public class Dsa11Q2 {
    public static void main(String[] args) {
        // two opens remain after a single pop
        String s = "((()";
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
2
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
`push` nayi cheez usi end par rakhta hai jahan se `pop` hatata hai, isliye jo sabse baad aayi woh sabse pehle jaati hai aur beech ki cheez tab tak nahi nikalti jab tak upar ki cheezein na hatt jaayein. Parentheses mein sabse naya `(` sabse pehle `)` se milna chahiye, aur yeh files `ArrayDeque` use karti hain.
:::

:::qa
({[]}) valid kyun hai aur (] kyun nahi?
---
`({[]})` mein `(`, `{`, `[` push hote hain aur har closer top opener se match karta hai, jisse ant mein stack khali rehta hai. `(]` mein `]` `(` ko pop karta hai, mismatch milta hai, aur turant `false` return hota hai.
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
