---
title: Operators
slug: operators
section: java-core
description: Operator woh nishaan hai jo aapke paas ki values se naya value banata hai, jaise cart ka total ya bacha hua hissa.
tags: [operators, arithmetic, remainder]
template: concept
---

## Why it matters

Do samose aur ek chai ka hisaab counter pe dimaag se nahi hona chahiye jab program khada hai. Aap 20 aur 15 store karna jaante ho. Abhi woh nishaan nahi hai jo inhe guna aur jod kar naya number banaye. Woh nishaan operator hai. Nishaan ka order galat hua to bill chupchap galat hota hai, jo crash se bura hai. Crash dikhta hai. Extra dus rupaye shayad na dikhen.

## Definition

Operator woh nishaan hai jo aapke paas ki values se naya value banata hai. Values variables mein hoti hain ya number likhe hote hain. Operator un slots ka naam nahi badalta. Woh result banata hai jise aap store ya print kar sakte ho.

Canteen counter ka calculator socho. Samosa ki keemat 20 hi rehti hai. Aap multiply aur add dabate ho. Display naya number dikhati hai. Deewar ka price card nahi badla. `*` aur `+` wahi keys hain.

Chhota example: `int total = 20 * 2 + 15;` 55 store karta hai, kyunki guna plus se pehle hota hai.

## How it works

### Arithmetic

`+`, `-`, `*`, aur `/` arithmetic operators hain. `int` values pe `/` poora-number wala divide hai. `100 / 3` 33 hai, 33.333 nahi. Fraction girta hai, round nahi hota. `%` remainder hai. `100 % 3` 1 hai, woh rupaya jo barabar nahi banta. Logon mein bill baantte waqt `/` aur `%` saath use karo, taaki hissa aur bacha hua dono milen.

`*` aur `/` aur `%` , `+` aur `-` se pehle hote hain. `20 * 2 + 15` 55 hai, `20 * (2 + 15)` nahi. Parentheses tab lagao jab aap alag order chahte ho. Lambi line pe bharosa mat karo agar padhne wala alag samajh sake.

### Comparison aur logic, abhi bhi sirf values

`==` poochta hai do values same hain ya nahi. `!=` poochta hai woh alag hain ya nahi. `<`, `>`, `<=`, aur `>=` order compare karte hain. Inme se har ek `boolean` banata hai, `true` ya `false`, jise aap store kar sakte ho. Yeh raasta nahi chunte. Raasta chunna conditionals wale chapter ka kaam hai. `&&` tab true hai jab dono side true hon. `||` tab true hai jab kam se kam ek side true ho. `!` boolean ko ulta kar deta hai.

`int` pe `==` numbers compare karta hai. Paise same hain ya nahi, yeh `double` pe `==` se mat poochho. Fractions dhokha dete hain. Paise ko poore paise mein `int` ya `long` rakho jab tak library ka decimal type na ho. `String` ki equality aaj ka topic nahi. Naam ko `==` se compare karna baad ka phanda hai.

### Operator kya nahi karta

Operator variable nahi badalta jab tak aap result wapas assign na karo. `cups + 1` naya number banata hai aur `cups` ko chhod deta hai. `cups = cups + 1` naya number store karta hai. Asli job mein yeh yahan dikhega: discount line `int` division se paise gira deti hai, aur invoice ka total ek rupaya kam hota hai jo kisi ne type nahi kiya.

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

`samosa * count` 40 hai. `chai` jodne se 55. `samosa`, `chai`, aur `count` ab bhi 20, 15, aur 2 hain. `total` naya slot hai. Chai bhi count se guni jani chahiye to parentheses ya doosra multiply chahiye. Operator menu guess nahi karega.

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
`*` , `+` se pehle hota hai, isliye tax ek baar judta hai, har item pe nahi. `price * count + tax * count` likho, ya `(price + tax) * count` agar dono rashi har item ki hon. Parentheses ya doosra multiply menu ko operator se milata hai.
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
`*` , `+` se pehle bandhta hai. Pehle guna: 20 guna 2 = 40, phir 15 judta hai. Parentheses ise badal denge. Yeh precedence hai, canteen ka khaas rule nahi. Yahi order har Java method mein hai.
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
