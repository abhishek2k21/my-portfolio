---
title: Operators
slug: operators
section: java-core
description: Operators purani values se nayi values compute karte hain—integer division, remainder, precedence, short-circuiting, aur increments.
tags: [operators, arithmetic, remainder]
template: concept
---

## Why it matters

Socho aap Java mein `int` use karke `100` rupaye ko `3` logon mein baant rahe ho. `100 / 3` karne par `33` milta hai—koi warning nahi, koi error nahi, Java chupchaap baaki hissa uda deta hai. Agar yeh kisi billing ya settlement job mein ho gaya, to aapki hisaab-kitaab ki sheet bina kisi log ke 1 rupaya kam dikhayegi. Isi tarah discount formula mein parentheses bhoolne par `*` `+` se pehle chal jaata hai aur galat amount calculate ho jaata hai.

Ek baar aap samajh jao ki Java operators ko kaise evaluate karta hai, to aap in silent rounding bugs se bach sakte ho aur `user != null && user.isActive()` jaise null-safe checks aaram se likh sakte ho.

## Definition

**Operator** existing variables ya literals se ek nayi value compute karta hai. Dhyan rakhna ki zyada-tar operators original variables ko tab tak nahi badalte jab tak aap result wapas assign (`=` ya `+=`) na karo.

Precedence ke hisaab se `*`, `/`, aur `%` hamesha `+` aur `-` se pehle chalte hain. Comparisons (`==`, `!=`, `<`, `>=`) aur logical operators (`&&`, `||`, `!`) hamesha `boolean` return karte hain.

## How it works

### Whole numbers divide karna vs remainder nikalna

Java mein do `int` values ko divide karne par result bhi `int` hi aata hai. Agar aapko bacha hua hissa chahiye, to `%` (modulo/remainder) use karo.

| | `/` (Division) | `%` (Remainder / Modulo) |
| --- | --- | --- |
| Kya karta hai | Whole-number quotient | Integer division ke baad bacha hissa |
| Example | `100 / 3` -> `33` | `100 % 3` -> `1` |
| Kab use karo | Per-person share, page counts | Bacha hua rupaya, even/odd (`n % 2 == 0`) |
| Common pitfall | Do `int`s se `33.333` ki ummeed | `%` ko "percent" samajh lena |

Ab dekho hota kya hai: agar aapko sach mein `33.333...` chahiye, to `/` ke kam se kam ek side `double` hona zaroori hai (jaise `100.0 / 3`). Warna Java zero ki taraf truncate kar deta hai.

### Assignment aur comparison alag hain

Ek single `=` variable mein value daalta hai (`roll = 18;`), jabki `==` do primitive values ko compare karta hai (`roll == 18`).

Backend projects mein ek rule hamesha yaad rakhna: paise ke liye `double` par `==` kabhi mat lagao. Floating-point numbers mein chhota-mota rounding drift hota hai, isliye currency ko whole paise (`int` ya `long`) mein rakhna safe rehta hai.

### Short-circuiting aur increment ka order

Production Java mein aapko har jagah `&&` dikhega, aur `&` ke bajaye isi ko use karne ki ek solid wajah hai. Jab `&&` ka left side `false` hota hai, to Java right side ko check hi nahi karta. Isi wajah se `user != null && user.isActive()` safe hai—agar `user` `null` hua, to `user.isActive()` chalega hi nahi aur `NullPointerException` nahi aayega. Lekin `&` hamesha dono sides evaluate karta hai.

Rahi baat `i++` vs `++i` ki, to `i++` (post-increment) pehle purani value deta hai aur phir `1` badhata hai, jabki `++i` (pre-increment) pehle `1` badhata hai aur phir nayi value deta hai. Real code mein inhein ek hi expression mein mat uljhao—clean readability ke liye increment alag line par rakho.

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

Har kisi ko `33` milta hai aur `1` rupaya bachta hai (`33 * 3 + 1 = 100`).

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

Dekho `b` ko `a` ke `6` banne se pehle `5` mila, aur `d` ko `c` ke `6` banne ke baad `6` mila.

Aakhir mein `&&` short-circuiting aur `&` eager evaluation ko test karte hain.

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

`&&` ne `++hits` skip kiya isliye `hits` `0` raha; `&` ne right side chalayi aur `hits` `1` ho gaya.

### Khud try karo

`2 + 3 * 4` kya hoga, aur `(2 + 3) * 4` kya hoga?

:::answer
`2 + 3 * 4` `14` hoga kyunki `*` `+` se pehle chalta hai. `(2 + 3) * 4` mein parentheses lagane se addition pehle hota hai aur `20` milta hai.
:::

## Common mistakes

- `int / int` se decimal ki ummeed rakhna—`100 / 3` `33` ban jaata hai; fraction chahiye to ek operand ko `double` mein cast karo.
- Sirf `cups + 1;` likh kar yeh sochna ki `cups` badal gaya. Jab tak `cups += 1;` ya `cups = cups + 1;` na likho, nayi value save nahi hoti.
- `==` ki jagah `=` lagana—`=` assignment hai, `==` primitive comparison hai.
- `double` money ko `==` se compare karna. Floating-point rounding se galti hoti hai, isliye paise ko `int` ya `long` mein store karo.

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
