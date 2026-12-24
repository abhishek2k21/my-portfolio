---
title: Operators
slug: operators
section: java-core
description: Operator woh nishaan hai jo aapke paas ki values se naya value banata hai, jaise cart ka total ya bacha hua hissa.
tags: [operators, arithmetic, remainder]
template: concept
---

## Why it matters

`int` division mein `100` ko `3` se divide karne par `33` milta hai aur baaki hissa chupchaap gir jaata hai—bina kisi exception ke bill ek rupaya kam pad jaata hai.

Discount nikalte waqt bhi yahi galti hoti hai jab `*`, `+` se pehle chal jaata hai aur aapne order control karne ke liye parentheses nahi lagaye hote.

Interview mein integer division, `%` (remainder), `=` aur `==` ka farak, short-circuiting (`&&` vs `&`), aur `i++` vs `++i` poocha jaata hai. Crash dikh jaata hai, par chupchaap galat aane wala ek rupaya asli bug hota hai.

## Definition

**Operator** woh symbol hai jo aapke paas maujood values (variables ya numbers) se ek nayi value compute karta hai. Zyadatar operators purane variable ko nahi badalte—woh bas ek naya result dete hain jise aap store ya print kar sakte ho.

Purani value apni jagah rehti hai jab tak aap naya result wapas usi slot mein assign na karo.

Chhota example: `int total = 20 * 2 + 15;` mein `55` store hota hai, kyunki `*` pehle chalta hai aur `+` baad mein.

## How it works

### Arithmetic

`+`, `-`, `*`, aur `/` basic arithmetic operators hain. Jab dono sides `int` hon, tab `/` **whole-number division** karta hai: `100 / 3` ka result `33` aata hai, `33.333` nahi—decimal hissa round nahi hota, seedha drop ho jaata hai.

`%` **remainder (modulo)** operator hai: `100 % 3` ka result `1` hai, yani woh bacha hua rupaya jo barabar nahi banta. Bill baantte waqt `/` aur `%` saath use karne se aapko hissa aur bacha hua dono mil jaate hain.

`*`, `/`, aur `%` ki priority `+` aur `-` se zyada hoti hai, isliye `20 * 2 + 15` = `55` hota hai, `20 * (2 + 15)` nahi. Jab alag order chahiye ho ya expression lamba ho, tab hamesha parentheses lagao taaki teammate bhi galat na padhe.

### Comparison aur logic, abhi bhi sirf values

`==` check karta hai ki do primitive values barabar hain ya nahi, `!=` check karta hai ki woh alag hain ya nahi, aur `<`, `>`, `<=`, `>=` ordering compare karte hain. Har comparison ek `boolean` (`true` ya `false`) deta hai jise aap store kar sakte ho ya aage `if` mein use kar sakte ho.

`&&` (logical AND) tabhi `true` hota hai jab **dono** sides `true` hon, `||` (logical OR) tab `true` hota hai jab **kam se kam ek** side `true` ho, aur `!` boolean ko ulta kar deta hai.

Numbers compare karne ke liye `int` pe `==` use karo, par paise compare karne ke liye `double` pe `==` **kabhi mat** lagao—floating-point fractions dhokha de sakte hain. Paise ko whole paise mein `int` ya `long` rakho jab tak dedicated decimal type use na karo. (`String` pe `==` ka trap Strings chapter mein aayega.)

### Operator kya nahi karta

Koi arithmetic operator apne aap variable ko nahi badalta jab tak aap result wapas assign na karo: `cups + 1` sirf naya number calculate karta hai aur `cups` ko wahi chhod deta hai, jabki `cups = cups + 1` naya number store karta hai.

Asli job mein yeh yahan dikhega: discount line mein `int` division paise gira deta hai aur invoice ka total ek rupaya kam aata hai jo kisi ne type hi nahi kiya.

### = aur ==

| | = | == |
| --- | --- | --- |
| Kya hai | Slot mein value rakhta hai | Do primitive values same hain ya nahi |
| Syntax | `roll = 18;` | `roll == 18` |
| Kab use karo | Naya number aane ke baad | Baad ke `if` mein, ya boolean store karne |
| Speed ya memory | Slot pe likhai | `int` pe compare; naya object nahi |
| Common pitfall | Sawal ki jagah store kar dena | `double` paise ya `Integer` pe use karna |

Kaun sa chunoon? Store ke liye `=`. Do `int` values ko `==` se compare karo. Object equality, boxed `Integer` samet, baad ke chapter ka kaam hai.

### / aur %

| | / | % |
| --- | --- | --- |
| Kya hai | Divisor kitni poori baar fit hota hai | Uske baad kya bachta hai |
| Syntax | `100 / 3` 33 hai | `100 % 3` 1 hai |
| Kab use karo | Hissa, page size, ints ka average | Bacha rupaya, ya even versus odd |
| Speed ya memory | Ek integer instruction | Ek remainder; percent nahi |
| Common pitfall | Do ints se 33.333 ki ummeed | `%` ko "percent" padhna |

Kaun sa chunoon? Bill baantte waqt dono print karo. Sirf `/` bacha hua chhupa deta hai. Fraction isliye girta hai kyunki `int` ke paas uske bits nahi. Isliye nahi ki Java round karta hai.

### && aur &

`null` ka matlab hai koi object nahi. Objects baad ka chapter hai. Table mein `null` isi liye hai: right side chal padi aur object nahi tha, to program ruk sakta hai.

| | && | & |
| --- | --- | --- |
| Kya hai | Logical and jo right side chhod sakta hai | Logical and jo dono sides hamesha chalata hai |
| Syntax | `paid && photo` | `paid & photo` |
| Kab use karo | Lagbhag har boolean test | Bit mask, ya jab dono sides chalni hi hon |
| Speed ya memory | Kaam chhod sakta hai, null call bhi | Right side ki keemat hamesha |
| Common pitfall | Sochna ki dono sides hamesha chalti hain | Right pe null ho to throw ab bhi hota hai |

Kaun sa chunoon? Conditions mein `&&` likho. Booleans pe `&` right side nahi chhodta. Integers pe `&` bit operation hai, alag matlab. Bit mask ka matlab hai number ke bits mein se kuch bits chunna. Woh is chapter ka hisaab nahi.

### i++ aur ++i

| | i++ | ++i |
| --- | --- | --- |
| Kya hai | Badhao, purani value wapas do | Badhao, nayi value wapas do |
| Syntax | `int b = a++;` | `int d = ++c;` |
| Kab use karo | Count jo statement ke baad padhoge | Jab expression ko naya number chahiye |
| Speed ya memory | Wahi increment | Wahi increment |
| Common pitfall | Result use karke naya number expect karna | Bade expression mein increment chhupana |

Kaun sa chunoon? Jab tak purani-versus-nayi value point na ho, `i = i + 1` ya akeli line pe `i++` rakho. `for` header mein `i++` aur `++i` same hain kyunki value fenk di jaati hai.

## Example

Maan lo cart mein 20 rupaye ke do samose aur 15 rupaye ki ek chai hai. Output dekhne se pehle total guess karo.

```java CartTotal.java run
public class CartTotal {
    public static void main(String[] args) {
        // * happens before +
        int samosa = 20;
        int chai = 15;
        int count = 2;
        int total = samosa * count + chai;
        System.out.println(total);
    }
}
```

**Expected output**

```output
55
```

`samosa * count` `40` hota hai aur `chai` jodne se `total` `55` banta hai, jabki `samosa`, `chai`, aur `count` apni jagah `20`, `15`, aur `2` hi rehte hain. Agar `count` dono items pe lagana hota, to aapko parentheses lagane padte—operator aapka matlab khud guess nahi karta.

Ab 100 rupaye ko teen doston mein barabar baanto. Dono lines guess karo: har dost ka hissa aur bacha hua rupaya.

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

Har dost ko `33` milta hai kyunki `int` division decimal hissa gira deta hai, aur `1` rupaya bachta hai (`33 * 3 + 1 = 100`). `double` division `33.333...` deta, jo rupaye baantne ka sahi tarika nahi hai—paise ke liye `int` aur `%` use karo.

### Khud try karo

`2 + 3 * 4` kitna hota hai, aur `(2 + 3) * 4` karne se kya badalta hai?

:::answer
`2 + 3 * 4` `14` hota hai kyunki `3 * 4` pehle solve hota hai. Parentheses lagane par `(2 + 3) * 4` mein pehle addition hota hai aur result `20` aata hai.
:::

Ab in char lines ka output guess karo: `a++` pehle purani value `5` wapas deta hai aur phir `a` ko `6` karta hai, jabki `++c` pehle badha kar `6` deta hai.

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

Jab `&&` ki left side `false` hoti hai, to Java right side ko chalata hi nahi isliye `hits` `0` rehta hai; lekin `&` dono sides chalata hai aur `hits` `1` ho jaata hai.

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

Dono boolean results `false` hain, bas farak itna hai ki `hits` badla ya nahi. Isi short-circuiting ki wajah se `null` checks hamesha `&&` ke left side pe rakhe jaate hain—taaki left `false` hone par right side chale hi nahi.

Do `String` values pe `+` unhe jodkar ek `String` bana deta hai, jo greeting jaise text banane mein kaam aata hai.

```java JoinName.java run
public class JoinName {
    public static void main(String[] args) {
        // + on text joins the pieces into one String
        String greet = "Hello, " + "Meera";
        System.out.println(greet);
    }
}
```

**Expected output**

```output
Hello, Meera
```

`+=` aur `%=` jaise compound operators calculation aur assignment ek saath karte hain. Dhyaan rahe: `byte cups = cups + 1;` compile nahi hota kyunki `cups + 1` `int` ban jaata hai, jabki `cups += 1;` compile ho jaata hai kyunki `+=` result ko wapas `byte` mein cast kar deta hai.

```java CompoundDemo.java run
public class CompoundDemo {
    public static void main(String[] args) {
        // += casts the sum back to byte; %= keeps the remainder
        byte cups = 1;
        cups += 1;
        int bill = 100;
        bill %= 3;
        System.out.println(cups);
        System.out.println(bill);
    }
}
```

**Expected output**

```output
2
1
```

Ternary operator `? :` ek hi expression mein do values mein se ek chunta hai (ise hum Conditionals chapter mein `if/else` ke saath dekhenge).

```java TernaryDemo.java run
public class TernaryDemo {
    public static void main(String[] args) {
        // The test picks one of the two values
        int marks = 30;
        String result = marks >= 40 ? "pass" : "fail";
        System.out.println(result);
    }
}
```

**Expected output**

```output
fail
```

Kyunki `30 >= 40` `false` hai, colon ke baad wali value `"fail"` chuni jaati hai aur `result` mein store hoti hai.

## Common mistakes

- `100 / 3` se decimal ki ummeed karna: do `int` values ka division hamesha remainder gira kar `33` deta hai.
- `cups + 1` likh kar sochna ki `cups` badh gaya: variable update karne ke liye result ko wapas assign (`cups = cups + 1` ya `cups += 1`) karna zaroori hai.
- Compare karne ki jagah `=` lagana: `=` value store karta hai, jabki `==` comparison karta hai.
- Paise ko `double` aur `==` se compare karna: floating-point rounding bugs se bachne ke liye currency ko whole paise mein `int` ya `long` rakho.

## Summary

- **Naya value:** Operator purani values se ek naya result banata hai aur jab tak assign na karo, purane variables ko nahi badalta.
- **Arithmetic:** `+`, `-`, `*`, aur `/` basic math karte hain, aur `*`, `/`, `%` hamesha `+` aur `-` se pehle chalte hain.
- **Integer division:** `int` division decimal hissa gira deta hai, jabki `%` remainder deta hai.
- **Booleans:** Comparisons (`==`, `<`, `>=`) aur logical operators (`&&`, `||`, `!`) `true` ya `false` dete hain.
- **Assign back:** `cups = cups + 1` `cups` ko update karta hai, jabki akela `cups + 1` nahi karta.

Agle chapter mein aap `Scanner` ki madad se keyboard se naam aur numbers inhi variables mein padhoge.

## Practice

1. Teen dost 200 rupaye `int` math se baantte hain. Har kisi ko kitna milega, aur kitne rupaye bachenge?

:::answer
`200 / 3` `66` hota hai aur `200 % 3` `2` hota hai, isliye har dost ko 66 rupaye milenge aur 2 rupaye bachenge. Integer division 67 pe round nahi karta, aur `%` bacha hua hissa dikha deta hai.
:::

2. Aapne `int bill = price * count + tax;` likha jabki tax har item pe lagna tha. Bill kam kyun aaya?

:::answer
`*` ki priority `+` se zyada hoti hai, isliye `tax` sirf ek baar juda, har item pe nahi. `price * count + tax * count` ya `(price + tax) * count` likho taaki tax har item pe lage.
:::

## Interview Q&A

:::qa
Integer division fraction ka kya karti hai?
---
Yeh fractional hissa zero ki taraf truncate kar deti hai—isliye `100 / 3` ka result `33` aata hai, `33.333` ya `34` nahi. Bacha hua remainder `%` se milta hai (`100 % 3` = `1`), aur decimal chahiye to `double` use karna padta hai.
:::

:::qa
20 * 2 + 15 ka result 55 kyun aata hai, 340 kyun nahi?
---
Kyunki `*` ki precedence `+` se zyada hai, Java pehle `20 * 2` (`40`) solve karta hai aur phir `15` jodta hai. Agar addition pehle chahiye to parentheses `(2 + 15)` lagane padenge.
:::

:::qa
= aur == mein kya farak hai?
---
`=` assignment operator hai jo variable mein value store karta hai, jabki `==` equality operator hai jo do primitive values ko compare karke `boolean` deta hai. `if` condition mein `=` likhne par `int` ke saath compile error aata hai.
:::

:::qa
Kya cups + 1, cups ko badalta hai?
---
Nahi. `cups + 1` sirf ek nayi `int` value compute karta hai aur `cups` ko waisa hi chhod deta hai; variable update karne ke liye `cups = cups + 1` (ya `cups += 1` / `cups++`) likhna padta hai.
:::

:::qa
% sahi operator kab hota hai?
---
`%` (modulo) tab use karte hain jab whole-number division ke baad bacha remainder chahiye ho—jaise bill baantne ke baad bache rupaye, wrap-around indexing, ya even/odd check (`n % 2 == 0`). Yeh percentage sign nahi hai (`15 % 100` = `15`).
:::
