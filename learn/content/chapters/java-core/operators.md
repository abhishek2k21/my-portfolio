---
title: Operators
slug: operators
section: java-core
description: Operator woh nishaan hai jo aapke paas ki values se naya value banata hai, jaise cart ka total ya bacha hua hissa.
tags: [operators, arithmetic, remainder]
template: concept
---

## Why it matters

`int` division 100 rupaye ko 3 se baante to 33 deta hai. Baaki gira deta hai. Bill kam padta hai. Exception nahi aata.

Jo program discount nikalta hai, wahi karta hai jab `*` , `+` se pehle chale aur aapne yeh order na manga ho.

Interviewer integer division sunta hai. `%` sunta hai. `=` aur `==` ka farak sunta hai. Compound assignment aur ternary bhi alag sawal hain. Crash aasaan hai. Chhupa rupaya bug hai.

## Definition

Operator woh nishaan hai jo aapke paas ki values se naya value banata hai. Values variables mein hoti hain, ya number likhe hote hain. Operator un slots ka naam nahi badalta. Woh result banata hai. Aap us result ko store ya print kar sakte ho.

Purani value apni jagah rehti hai jab tak aap result wapas usi slot mein na rakho. Naya number alag hai. Purana slot alag hai.

Chhota example: `int total = 20 * 2 + 15;` 55 store karta hai, kyunki guna plus se pehle hota hai.

## How it works

### Arithmetic

`+`, `-`, `*`, aur `/` arithmetic operators hain. `int` values pe `/` poora-number wala divide hai. `100 / 3` 33 hai, 33.333 nahi. Fraction girta hai. Round nahi hota.

`%` remainder hai. `100 % 3` 1 hai, woh rupaya jo barabar nahi banta. Logon mein bill baantte waqt `/` aur `%` saath use karo, taaki hissa aur bacha hua dono milen.

`*` aur `/` aur `%` , `+` aur `-` se pehle hote hain. `20 * 2 + 15` 55 hai, `20 * (2 + 15)` nahi. Parentheses tab lagao jab aap alag order chahte ho. Lambi line pe bharosa mat karo agar padhne wala alag samajh sake.

### Comparison aur logic, abhi bhi sirf values

`==` poochta hai do values same hain ya nahi. `!=` poochta hai woh alag hain ya nahi. `<`, `>`, `<=`, aur `>=` order compare karte hain. Inme se har ek `boolean` banata hai, `true` ya `false`. Aap use store kar sakte ho.

Yeh raasta nahi chunte. Raasta chunna conditionals wale chapter ka kaam hai.

`&&` tab true hai jab dono side true hon. `||` tab true hai jab kam se kam ek side true ho. `!` boolean ko ulta kar deta hai.

`int` pe `==` numbers compare karta hai. Paise same hain ya nahi, yeh `double` pe `==` se mat poochho. Fractions dhokha dete hain. Paise ko poore paise mein `int` ya `long` rakho jab tak library ka decimal type na ho. `String` ki equality aaj ka topic nahi. Naam ko `==` se compare karna baad ka phanda hai.

### Operator kya nahi karta

Operator variable nahi badalta jab tak aap result wapas assign na karo. `cups + 1` naya number banata hai aur `cups` ko chhod deta hai. `cups = cups + 1` naya number store karta hai.

Asli job mein yeh yahan dikhega. Discount ki line `int` division se paise gira deti hai. Invoice ka total ek rupaya kam hota hai jo kisi ne type nahi kiya.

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

Cart mein 20 ke do samose aur 15 ki ek chai hai. Output se pehle total guess karo.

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

`samosa * count` 40 hai. `chai` jodne se 55. `samosa`, `chai`, aur `count` ab bhi 20, 15, aur 2 hain. `total` naya slot hai. Chai bhi count se guni jani chahiye to parentheses ya doosra multiply chahiye. Operator aapka matlab guess nahi karega.

Sau rupaye teen doston mein. Dono lines guess karo: hissa, phir bacha hua.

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

Har dost ko 33 milta hai kyunki `int` division fraction gira deta hai. Ek rupaya bachta hai. `33 * 3 + 1` 100 hai. Agar aap `33.333` chahte the, type us ichha ke liye galat hai. `double` divide fraction rakhega, aur rupaye baantne ka yeh bura tarika hai. `int` aur remainder pe raho.

### Khud try karo

`2 + 3 * 4` kya hai, aur `(2 + 3) * 4` se kya badalta hai?

:::answer
`2 + 3 * 4` 14 hai, kyunki `3 * 4` pehle hota hai. `(2 + 3) * 4` 20 hai, kyunki parentheses pehle jodte hain. Numbers nahi badle. Operators ka order badla.
:::

Char lines guess karo. `a++` 5 wapas deta hai, phir `a` 6 hai. `++c` 6 wapas deta hai.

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

`&&` left side false ho to `hits` ko nahi chhuta. `&` chhuta hai.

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

Dono results false hain. Farak yeh hai ki `hits` badla ya nahi. Isliye "object hai ya nahi" wala check `&&` ke left pe hota hai. Left false ho to right side chalti hi nahi.

Do strings pe `+` unhe jodta hai. Yeh character codes nahi jodta. Naam greet karte waqt yahi use hoga.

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

`+=` result store karta hai aur `byte` ke liye us result ko wapas `byte` mein cast karta hai. `byte cups = cups + 1` compile nahi hota, kyunki `cups + 1` `int` hai. `cups += 1` compile hota hai. `%=` remainder usi slot mein rakhta hai.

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

Ternary `? :` do values mein se ek chunta hai. Yeh expression hai, kai lines wala branch nahi. Conditionals chapter ise `if` ke saath use karega.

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

`>=` isi chapter ka comparison hai. `pass` aur `fail` text hain jo `String` slot mein jaate hain. 30, 40 se kam hai, isliye colon ke baad wali value chunti hai.

## Common mistakes

- `100 / 3` se fraction ki ummeed. `int` pe result 33 hai.
- `cups + 1` likh kar sochna ki `cups` badh gaya. Slot badalna hai to result assign karo.
- Compare karne ki jagah `=` lagana. `=` store karta hai. `==` compare karta hai.
- Paise ko `double` aur `==` se compare karna. Currency ko poori chhoti unit mein integer rakho jab tak wajah na ho.

## Summary

- **Naya value.** Operator purani values se result banata hai. Purane slots ka naam nahi badalta.
- **Arithmetic.** `+ - * /` aam kaam karte hain, aur `*` `/` `%` , `+` `-` se pehle hote hain.
- **int divide.** `int` division fraction girata hai. `%` remainder hai.
- **Booleans.** Comparisons aur `&&` `||` `!` true ya false banate hain. Abhi branch nahi karte.
- **Wapas assign.** `cups = cups + 1` naya number rakhta hai. Akela `cups + 1` nahi rakhta.

Aage aap keyboard se naam ya number inhi slots mein padhoge. Operators rehte hain. Value file se nahi, insaan se aayegi.

## Practice

1. Teen dost 200 rupaye `int` math se baantte hain. Har insaan ko kya milta hai, aur kya bachta hai?

:::answer
`200 / 3` 66 hai. `200 % 3` 2 hai. Har insaan ko 66 rupaye milte hain, aur 2 rupaye bachte hain. Fraction 67 pe round nahi hota. Bacha hua dikhana hai to remainder print karo. Use chhupane ke liye `double` pe mat jao.
:::

2. Aapne `int bill = price * count + tax` likha aur tax bhi har item pe lagna tha. Bill kam kyun hai?

:::answer
`*` , `+` se pehle hota hai, isliye tax ek baar judta hai, har item pe nahi. `price * count + tax * count` likho, ya `(price + tax) * count` agar dono rashi har item ki hon. Parentheses ya doosra multiply hisaab ko aapke matlab se milata hai.
:::

## Interview Q&A

:::qa
Integer division fraction ka kya karti hai?
---
Woh fraction gira deti hai. `int` math mein `100 / 3` 33 hai, na 33.333 na 34. Remainder `%` se milta hai, isliye `100 % 3` 1 hai. Fraction chahiye to `int` se ummeed mat rakho ki woh use rakhega. Aisa type chuno jo use rakh sake, aur paise pe sawdhan raho.
:::

:::qa
20 * 2 + 15 55 kyun hai, 340 kyun nahi?
---
`*` , `+` se pehle bandhta hai. Pehle guna: 20 guna 2 = 40, phir 15 judta hai. Parentheses ise badal denge. Yeh precedence hai. Sirf ek example ka khaas rule nahi. Yahi order har Java method mein hai.
:::

:::qa
= aur == mein farak kya hai?
---
`=` variable mein value rakhta hai. `==` do values compare karta hai aur boolean banata hai. Test ke andar `=` woh program nahi hai jo aap soch rahe ho. Comparison store nahi karta. Assignment sawal nahi poochta.
:::

:::qa
Kya cups + 1 , cups ko badalta hai?
---
Nahi. Expression naya `int` banata hai aur `cups` waisa hi rehta hai. `cups = cups + 1` woh number banata hai aur wapas rakhta hai. Log purani ginti dikhaye to aapne expression ka result print kiya, ya assignment bhool gaye.
:::

:::qa
% sahi operator kab hai?
---
`%` tab jab poore divide ke baad bacha hua chahiye: spare rupaya, ya number even hai ya nahi (`n % 2 == 0`). Yeh percentage ka nishaan nahi. `15 % 100` 15 hai, pandrah percent nahi.
:::
