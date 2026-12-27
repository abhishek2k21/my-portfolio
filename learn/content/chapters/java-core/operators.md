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

**Operator** existing variables ya literals se ek nayi value compute karta hai. Dhyan rakhna ki binary arithmetic operators original variables ko tab tak nahi badalte jab tak aap result wapas `=` ya compound assignment operators (`+=`, `-=`, `*=`, `/=`, `%=`) se assign na karo.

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

Ab dekho hota kya hai: agar aapko sach mein `33.333...` chahiye, to `/` ke kam se kam ek side `double` hona zaroori hai (jaise `100.0 / 3`). Warna Java zero ki taraf truncate kar deta hai. Negative numbers ke liye `%` ka sign hamesha **dividend** (left operand) ko follow karta hai: `-7 % 3` `-1` deta hai, jabki `7 % -3` `1` deta hai.

Zero se divide karne par integers aur floating-point ka behavior bhi bilkul alag hota hai:
- **Integer division ya remainder by zero** (`10 / 0` ya `10 % 0`) runtime par seedha `ArithmeticException` throw karta hai.
- **Floating-point division by zero** exception throw karne ke bajay IEEE 754 follow karta hai: `1.0 / 0.0` `Infinity` deta hai (`-1.0 / 0.0` `-Infinity`), aur `0.0 / 0.0` `NaN` ("Not a Number") deta hai.

### Assignment, compound operators, aur comparison

Ek single `=` variable mein value daalta hai (`roll = 18;`), jabki `==` do primitive values ko compare karta hai (`roll == 18`) ya objects ke reference equality check karta hai. Kisi variable ko uski current value se update karne ke liye Java mein paanch arithmetic **compound assignment operators** hain: `+=`, `-=`, `*=`, `/=`, aur `%=` (jaise `balance += 20`, `balance -= 10`, `balance *= 2`, `balance /= 5`, `balance %= 7`). `x = x + 2.5;` (agar `x` `int` ho) ke ulat, compound assignment left-hand type mein **implicit cast** bhi kar deta hai—isliye `int x = 10; x += 2.5;` compile ho jaata hai aur `x` truncate hokar `12` ban jaata hai. Ek bada misconception yaad rakhna: akeli line mein `cups + 1;` likhna "compute karke discard" nahi karta—Java mein `cups + 1;` valid standalone statement hi nahi hai aur `error: not a statement` dekar compile fail ho jaata hai (`cups++;` ya `cups += 1;` ke ulat).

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

Ab paanchon compound operators (`+=`, `-=`, `*=`, `/=`, `%=`) aur floating-point vs caught integer division-by-zero dekho.

```java CompoundAndZero.java run
public class CompoundAndZero {
    public static void main(String[] args) {
        // Compound assignments update the variable in place
        int balance = 100;
        balance += 20;
        balance -= 10;
        balance *= 2;
        balance /= 5;
        balance %= 7;
        System.out.println(balance);

        // Compound assignment includes an implicit cast to the left-hand type
        int whole = 10;
        whole += 2.5;
        System.out.println(whole);

        // Floating-point vs integer division by zero
        System.out.println(1.0 / 0.0);
        System.out.println(0.0 / 0.0);
        System.out.println(-7 % 3);
        int zero = 0;
        try {
            System.out.println(10 / zero);
        } catch (ArithmeticException e) {
            System.out.println("int / 0 caught");
        }
    }
}
```

**Expected output**

```output
2
12
Infinity
NaN
-1
int / 0 caught
```

`balance` step by step `120 -> 110 -> 220 -> 44 -> 2` banta hai, aur `whole += 2.5` implicitly `int` mein cast hokar `12` print karta hai. Phir `1.0 / 0.0` `Infinity`, `0.0 / 0.0` `NaN`, aur `-7 % 3` `-1` (sign dividend `-7` ko follow karta hai) print karta hai, jabki `10 / zero` `ArithmeticException` throw karta hai jise `catch` block sambhal leta hai (`try/catch` ch27 me detail me hai, abhi sirf naam yaad rakho).

### Khud try karo

`2 + 3 * 4` kya hoga, aur `(2 + 3) * 4` kya hoga?

:::answer
`2 + 3 * 4` `14` hoga kyunki `*` `+` se pehle chalta hai. `(2 + 3) * 4` mein parentheses lagane se addition pehle hota hai aur `20` milta hai.
:::

## Common mistakes

- `int / int` se decimal ki ummeed rakhna—`100 / 3` `33` ban jaata hai; fraction chahiye to ek operand ko `double` mein cast karo.
- Akeli line mein `cups + 1;` likhna—`cups++;` ke ulat yeh valid Java statement nahi hai aur compile hi nahi hota (`error: not a statement`); variable update karne ke liye `cups += 1;` ya `cups = cups + 1;` likho.
- `==` ki jagah `=` lagana—`=` assignment hai, `==` primitives (aur objects par reference identity) compare karta hai.
- `double` money ko `==` se compare karna. Floating-point rounding se galti hoti hai, isliye paise ko `int` ya `long` mein store karo.

## Summary

- Binary operators original variables ko badle bina nayi values compute karte hain jab tak `=` ya compound assignments (`+=`, `-=`, `*=`, `/=`, `%=`) se assign na karo.
- `*`, `/`, aur `%` `+` aur `-` se pehle chalte hain; custom order ke liye parentheses lagao.
- Integer division (`/`) zero ki taraf truncate karta hai aur `%` remainder deta hai (sign dividend ko follow karta hai, jaise `-7 % 3 == -1`); `int / 0` `ArithmeticException` deta hai, jabki `1.0 / 0.0` `Infinity` aur `0.0 / 0.0` `NaN` deta hai.
- `&&` aur `||` left side se result decide hone par short-circuit karte hain, jo null checks ko safe rakhta hai.
- `i++` badhane se pehle purani value deta hai; `++i` badhane ke baad nayi value deta hai.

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
Agar akeli line mein cups + 1; likh dein to kya hota hai?
---
Code `error: not a statement` dekar compile hi nahi hota (`cups++;` ke ulat). Aur agar `System.out.println(cups + 1)` jaise valid call ke andar likho, tab bhi `cups` khud nahi badalta jab tak `cups = cups + 1;` ya `cups += 1;` se wapas assign na karo.
:::

### Interview me ye bolo:

- "Do `int` values ka division `7 / 2` fraction hata kar `3` deta hai, aur integer ko `0` se divide karne par `ArithmeticException` aata hai."
- "Short-circuit `&&` aur `||` mein agar left side se result tay ho jaaye, to right side evaluate hi nahi hoti."
- "Compound operators `+=`, `-=`, `*=`, `/=`, aur `%=` variable ko update karte waqt left-hand type mein implicit cast bhi laga dete hain."
