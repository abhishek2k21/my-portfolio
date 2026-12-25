---
title: Operators
slug: operators
section: java-core
description: Operators purani values se nayi values compute karte hain—integer division, remainder, precedence, short-circuiting, aur increments.
tags: [operators, arithmetic, remainder]
template: concept
---

## Why it matters

`100` ko `3` se `int` mein divide karne par `33` milta hai aur remainder silently gayab ho jaata hai—invoice bina kisi error ke kam pad jaati hai. Isi tarah `*` ke `+` se pehle chalne par parentheses bhoolne se discount calculation toot jaati hai.

Asli job mein yeh yahan dikhega: billing splits (`/` aur `%`), null-safe guard checks (`&&` short-circuiting), aur paise par silent rounding bugs se bachna.

## Definition

**Operator** existing variables ya literals se nayi value compute karta hai, bina original variables ko badle—jab tak aap result wapas assign (`=`, `+=`) na karo.

- `*`, `/`, aur `%` ki precedence `+` aur `-` se zyada hoti hai.
- Comparisons (`==`, `!=`, `<`, `>=`) aur logical operators (`&&`, `||`, `!`) `boolean` return karte hain.

## How it works

### 1. Integer Division (`/`) vs Remainder (`%`)

| | `/` (Division) | `%` (Remainder / Modulo) |
| --- | --- | --- |
| Kya karta hai | Whole-number quotient | Integer division ke baad bacha hissa |
| Example | `100 / 3` -> `33` | `100 % 3` -> `1` |
| Kab use karo | Per-person share, page counts | Bacha hua rupaya, even/odd (`n % 2 == 0`) |
| Common pitfall | Do `int`s se `33.333` ki ummeed | `%` ko "percent" samajh lena |

### 2. Assignment (`=`) vs Equality (`==`)

- `=` variable mein value store karta hai (`roll = 18;`).
- `==` do primitive values compare karta hai (`roll == 18`). Paise ke liye `double` par `==` kabhi mat lagao—currency ko whole paise (`int` ya `long`) mein rakho.

### 3. Short-Circuit (`&&` vs `&`) aur Increments (`i++` vs `++i`)

- **`&&` vs `&`:** Jab left side `false` ho to `&&` right side skip kar deta hai (`user != null && user.isActive()` ke liye zaroori). `&` hamesha dono sides chalata hai.
- **`i++` vs `++i`:** `i++` (post-increment) pehle purani value deta hai phir badhata hai; `++i` (pre-increment) pehle badhata hai phir nayi value deta hai. Clean code ke liye increments alag line par rakho.

## Example

Pehle dekho ki `/` aur `%` `100` rupaye ko `3` logon mein kaise baantte hain.

```java SplitBill.java run
public class SplitBill {
    public static void main(String[] args) {
        // int division drops the fraction; % keeps the remainder
        int rupees = 100;
        int people = 3;
        System.out.println(rupees / people);
        System.out.println(rupees % people);
    }
}
```

**Expected output**

```output
33
1
```

- Har kisi ko `33` milta hai aur `1` rupaya bachta hai (`33 * 3 + 1 = 100`).

Ab `a++` (purani value) aur `++c` (nayi value) ka farak dekho.

```java IncrementDemo.java run
public class IncrementDemo {
    public static void main(String[] args) {
        // a++ returns the old value; ++c returns the new one
        int a = 5;
        int b = a++;
        int c = 5;
        int d = ++c;
        System.out.println(b);
        System.out.println(a);
        System.out.println(d);
        System.out.println(c);
    }
}
```

**Expected output**

```output
5
6
6
6
```

- `b` ko `a` ke `6` banne se pehle `5` milta hai; `d` ko `c` ke `6` banne ke baad `6` milta hai.

Aakhir mein `&&` short-circuiting aur `&` eager evaluation check karo.

```java AndDemo.java run
public class AndDemo {
    public static void main(String[] args) {
        // && skips the right side; & does not
        int hits = 0;
        boolean lazy = false && (++hits > 0);
        System.out.println(lazy);
        System.out.println(hits);
        boolean eager = false & (++hits > 0);
        System.out.println(eager);
        System.out.println(hits);
    }
}
```

**Expected output**

```output
false
0
false
1
```

- `&&` ne `++hits` skip kiya isliye `hits` `0` raha; `&` ne right side chalayi aur `hits` `1` ho gaya.

### Khud try karo

`2 + 3 * 4` kya hoga, aur `(2 + 3) * 4` kya hoga?

:::answer
`2 + 3 * 4` `14` hoga kyunki `*` `+` se pehle chalta hai. `(2 + 3) * 4` mein parentheses lagane se addition pehle hota hai aur `20` milta hai.
:::

## Common mistakes

- **`int / int` se decimal ki ummeed:** `100 / 3` `33` ban jaata hai; fraction chahiye to ek operand ko `double` mein cast karo.
- **Wapas assign karna bhoolna:** Sirf `cups + 1;` likhne se `cups` nahi badalta; `cups += 1;` ya `cups = cups + 1;` likho.
- **`==` ki jagah `=` lagana:** `=` assignment hai, `==` primitive comparison hai.
- **`double` money ko `==` se compare karna:** Floating-point rounding se galti hoti hai—paise ko `int` ya `long` mein store karo.

## Summary

- Operators original variables ko badle bina nayi values compute karte hain jab tak aap wapas assign (`=`, `+=`) na karo.
- `*`, `/`, aur `%` `+` aur `-` se pehle chalte hain; custom order ke liye parentheses lagao.
- Integer division (`/`) zero ki taraf truncate karta hai, aur `%` remainder deta hai.
- `&&` aur `||` left side se result decide hone par short-circuit karte hain, jo null checks ko safe rakhta hai.
- `i++` badhane se pehle purani value deta hai; `++i` badhane ke baad nayi value deta hai.

Aage aap `Scanner` se keyboard input variables mein read karna seekhoge.

## Practice

1. Teen dost `int` math se 200 rupaye baantte hain. Har kisi ko kitna milega (`200 / 3`), aur kitna bachega (`200 % 3`)?

:::answer
Har kisi ko `66` rupaye milenge (`200 / 3`), aur `2` rupaye bachenge (`200 % 3`).
:::

## Interview Q&A

:::qa
Integer division fractional part ke saath kya karta hai?
---
Woh zero ki taraf truncate karta hai—`100 / 3` `33` deta hai, `33.333` ya `34` nahi. Remainder ke liye `%` use karo, ya decimal ke liye `double` mein cast karo.
:::

:::qa
Booleans par && aur & mein kya farak hai?
---
`&&` short-circuit karta hai: agar left side `false` hai to right side nahi chalti. `&` hamesha dono sides chalata hai (aur integers par `&` bitwise AND hota hai).
:::

:::qa
i++ aur ++i mein kya farak hai?
---
`i++` (post-increment) pehle `i` ki purani value deta hai phir `i` badhata hai. `++i` (pre-increment) pehle `i` badhata hai aur phir nayi value deta hai.
:::

:::qa
Kya cups + 1 likhne se cups badal jaata hai?
---
Nahi. `cups + 1` ek nayi value banata hai jo wapas assign (`cups = cups + 1;` ya `cups += 1;`) kiye bina save nahi hoti.
:::
