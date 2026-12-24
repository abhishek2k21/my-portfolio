---
title: Methods
slug: methods
section: java-core
description: Method ek naam wala block hai. Parameters aur return hote hain, aur Java value ki copy bhejti hai.
tags: [methods, overloading, pass-by-value]
template: concept
---

## Why it matters

Fee ka formula teen alag jagah copy karne se woh dheere-dheere alag ho jaata hai—ek jagah bus fee judti hai aur do jagah bhool jaati hai, jisse receipt counter se match nahi karti. Is logic ko ek naam wale **method** mein rakhne se fix sirf ek baar karna padta hai.

Interview mein `void` kya return karta hai, method overloading compile time pe kaise choose hoti hai, aur Java **strictly pass-by-value** kyun hai (yani parameter ko reassign karne se caller ka variable kyun nahi badalta)—yeh sab poocha jaata hai.

Asli job mein yeh yahan dikhega: ek hi pricing ya validation method jise kai screens call karti hain, na ki teen copy-paste kiye hue formulas.

## Definition

**Method** code ka ek naam wala reusable block hai jo **parameters** (inputs) le sakta hai aur chaho to caller ko ek value **return** kar sakta hai. `void` method sirf koi kaam (jaise print) karta hai aur koi value wapas nahi bhejta.

Chhota example: `share(200, 3)` `66` calculate karke caller ko return karta hai, jise caller print ya store kar sakta hai.

## How it works

### Signature

Method ka **signature** uske naam aur parameters ke types (order mein) se banta hai: `share(int, int)` aur `share(int)` alag signatures hain. Return type signature ka hissa **nahi** hota, isliye sirf return type badal kar do same methods likhne par code compile nahi hota.

Is chapter ke saare helper methods pe `static` laga hai (`main` ki tarah) taaki aap unhein bina objects banaye seedha `main` se call kar sako (`static` hum aage detail mein padhenge).

Jab aap `share(200, 3)` call karte ho, to Java `200` ko `rupees` mein aur `3` ko `people` mein copy karta hai—yeh parameters sirf method chalne tak zinda rehte hain. `return` value wapas bhej kar turant method khatam karta hai. `void` method kuch return nahi karta, isliye `int x = announce(66);` compile nahi hoga.

### Overloading

**Method overloading** ka matlab hai ek hi naam ke do ya zyada methods banana jinki **parameter lists alag** hon (jaise `fee(int)` aur `fee(int, int)`). Compiler arguments dekh kar **compile time** pe hi sahi method choose kar leta hai.

`fee(tuition, true)` jaisa confusing boolean flag pass karne ki jagah do saaf overloaded methods banana behtar hai. Yaad rakho: sirf return type badalna overloading *nahi* hai, aur child class mein parent ke *same* signature wale method ko replace karna **overriding** (Polymorphism chapter) kehlata hai, overloading nahi.

| | Overloading | Overriding |
| --- | --- | --- |
| Kya hai | Ek naam, alag parameter lists | Child method jo parent ki same signature replace kare |
| Syntax | `fee(int)` aur `fee(int, int)` | Polymorphism wale chapter mein aayega |
| Kab use karo | Ek hi kaam ko alag inputs se call karne | Jab child class ko parent ka behaviour badalna ho |
| Speed ya memory | Compile time pe arguments se choose hota hai | Runtime pe actual object se choose hota hai |
| Common pitfall | Sirf return type badalna compile nahi hota | Parameter types badalne se override nahi, overload banta hai |

Kaun sa chunoon? Jab tak aap inheritance nahi padhte, tab tak sirf **overloading** use hoti hai—alag signatures tab banao jab inputs sach mein alag hon.

### Pass by value

Java **hamesha pass-by-value** hai—yeh method ko hamesha ek copy bhejta hai:
- **Primitives (`int`) ke liye:** Number ki copy jaati hai. `bump(marks)` ke andar `marks = marks + 5;` sirf local copy badalta hai; caller ka `marks` `40` hi rehta hai.
- **Objects/Arrays (`int[]`, `StringBuilder`) ke liye:** **Reference ki copy** jaati hai, jo memory mein usi object pe point karti hai. Object ko mutate karna (`scores[0] += 5;` ya `name.append("ra")`) caller ko dikhta hai, jabki parameter ko reassign karna (`name = new StringBuilder("Rahul")`) sirf local copy ko naye object pe point karta hai—caller ka variable waisa hi rehta hai.
- **`String` ke liye:** Reference ki copy hi jaati hai, aur kyunki `String` immutable hai, `text = text.trim()` sirf local variable badalta hai jab tak aap naya `String` `return` na karo.

| | int parameter | array ya StringBuilder parameter |
| --- | --- | --- |
| Kya hai | Primitive value ki copy | Object reference ki copy |
| Syntax | `bump(marks)` | `bumpSlot(scores)` ya `grow(name)` |
| Kab use karo | Caller ki value unchanged rehni chahiye | Jab shared object ko mutate karna ho |
| Speed ya memory | Sirf primitive ke bits copy hote hain | Sirf reference copy hota hai, poora object nahi |
| Common pitfall | Ummeed rakhna ki caller ka `marks` 45 ho jaaye | `name = new StringBuilder(...)` se caller badalne ki ummeed |

Kaun sa chunoon? Jab caller ko updated value chahiye ho to naya `int` ya `String` return karo, aur array ya `StringBuilder` ko tabhi mutate karo jab object share karna intentional ho.

## Example

Yeh program `200` rupaye ko `3` logon mein baant-ta hai: `share` aur `leftOver` values return karte hain, jabki `announce` `void` hai aur sirf print karta hai.

```java ShareBill.java run
public class ShareBill {
    public static void main(String[] args) {
        // share returns the int; announce only prints
        int each = share(200, 3);
        announce(each);
        announce(leftOver(200, 3));
    }

    static int share(int rupees, int people) {
        return rupees / people;
    }

    static int leftOver(int rupees, int people) {
        return rupees % people;
    }

    static void announce(int value) {
        System.out.println(value);
    }
}
```

**Expected output**

```output
66
2
```

`share` `200` aur `3` ki copies lekar integer division karta hai aur `66` return karta hai jise `main` `each` mein store karta hai. `leftOver` `200 % 3` (`2`) return karta hai, aur `announce` dono values print karta hai bina kuch return kiye. Formula ko ek `share` method mein rakhne se har caller ko bilkul same hisaab milta hai.

Agle example mein fee desk overloaded `fee` methods ki madad se sirf tuition aur tuition-plus-bus dono handle karta hai. Guess karo kaun sa overload chalega.

```java FeeDesk.java run
public class FeeDesk {
    public static void main(String[] args) {
        // the argument count picks the method
        System.out.println(fee(40000));
        System.out.println(fee(40000, 2000));
    }

    static int fee(int tuition) {
        return tuition;
    }

    static int fee(int tuition, int bus) {
        return tuition + bus;
    }
}
```

**Expected output**

```output
40000
42000
```

Ek argument dene par `fee(int)` match hota hai aur do arguments dene par `fee(int, int)`—compiler bina kisi boolean flag ke compile time pe sahi overload choose kar leta hai.

Ab dekho ki `int`, array, aur `StringBuilder` pe pass-by-value kaise kaam karta hai. Output dekhne se pehle charon lines guess karo.

```java PassCopy.java run
public class PassCopy {
    public static void main(String[] args) {
        // int is a copy; the array slot and the builder are shared objects
        int marks = 40;
        bump(marks);
        System.out.println(marks);
        int[] scores = {40, 50};
        bumpSlot(scores);
        System.out.println(scores[0]);
        StringBuilder name = new StringBuilder("Mee");
        grow(name);
        System.out.println(name.toString());
        retitle(name);
        System.out.println(name.toString());
    }

    static void bump(int marks) {
        marks = marks + 5;
    }

    static void bumpSlot(int[] scores) {
        scores[0] = scores[0] + 5;
    }

    static void grow(StringBuilder name) {
        name.append("ra");
    }

    static void retitle(StringBuilder name) {
        name = new StringBuilder("Rahul");
    }
}
```

**Expected output**

```output
40
45
Meera
Meera
```

`bump` sirf apni local `marks` copy ko badalta hai, isliye `main` ab bhi `40` print karta hai. `bumpSlot` aur `grow` copied reference ke through shared array aur `StringBuilder` ko mutate karte hain, isliye `main` ko `45` aur `"Meera"` dikhta hai. Wahin `retitle` sirf apne local parameter ko naye `StringBuilder("Rahul")` pe point karta hai, isliye `main` ka `name` `"Meera"` hi rehta hai.

### Khud try karo

`share(100, 4)` aur `leftOver(100, 4)` kya return karte hain?

:::answer
`share(100, 4)` `25` return karta hai aur `leftOver(100, 4)` `0` return karta hai kyunki `100` `4` se poora divide hota hai. Dono methods khud kuch print nahi karte—caller decide karta hai ki return value ko store karna hai ya print.
:::

## Common mistakes

- Do aise methods likhna jo sirf return type mein alag hon: unka signature same hota hai isliye code compile nahi hota.
- `void` method ke result ko kisi variable mein store karne ki koshish karna.
- Yeh expect karna ki method ke andar `marks = marks + 5;` likhne se caller ka `int` badal jaayega.
- Yeh expect karna ki `name = new StringBuilder("Rahul");` caller ke variable ko badal dega.
- Saaf method overloading ke bajaye ek hi method mein boolean flag daal kar do alag kaam karwana.
- Yeh bhoolna ki method ke andar `text = text.trim();` sirf local `String` reference copy ko reassign karta hai.

## Summary

- **Named block:** Method reusable code ko ek naam, parameters, aur return type deta hai (`return` value wapas bhejta hai).
- **`void`:** `void` method koi kaam (jaise print ya shared object mutate) karta hai aur koi value return nahi karta.
- **Overloading:** Ek hi naam aur alag parameter lists; compiler compile time pe sahi match chunta hai.
- **Primitive copy:** Primitive parameter ko reassign karne se caller ka variable kabhi nahi badalta.
- **Reference copy:** Passed array ya `StringBuilder` ko mutate karna caller ko dikhta hai, jabki parameter variable ko reassign karna nahi dikhta.

Agle chapter mein aap **Classes and objects** seekhoge, jahan aap har cheez `static` rakhne ke bajaye fields aur instance methods wale blueprints banaoge.

## Practice

1. `FeeDesk` mein `fee(40000)` aur `fee(40000, 2000)` dono maujood hain. Har call kya return karti hai, aur Java kaise decide karta hai ki kaun sa chalega?

:::answer
`fee(40000)` `40000` return karta hai (`fee(int)` se match hokar) aur `fee(40000, 2000)` `42000` return karta hai (`fee(int, int)` se match hokar). Compiler compile time pe arguments dekh kar sahi method chunta hai.
:::

2. `int marks = 40;` hai aur `bump(marks)` apne parameter ko `marks + 5` karta hai. Caller `marks` ke liye kya print karega, aur agar aap `45` chahte ho to kya badloge?

:::answer
Caller `40` print karega, kyunki `bump` sirf apni local `marks` copy badalta hai. Caller ko `45` dene ke liye `bump` se `marks + 5` return karwao aur `main` mein wapas assign karo (`marks = bump(marks);`).
:::

## Interview Q&A

:::qa
Method signature mein kya hota hai, aur return type overloading ka hissa kyun nahi hai?
---
Method signature uske naam aur parameters ke types (order mein) se banta hai. Overloading mein alag parameter lists chahiye taaki compiler call site ke arguments se sahi method pehchan sake; sirf return type alag rakhne par call site bilkul same dikhti hai, isliye code compile nahi hota.
:::

:::qa
bump caller ke int ko 40 par hi kyun chhod deta hai?
---
Java strictly pass-by-value hai, isliye `bump` ko apne local parameter slot mein `40` ki copy milti hai. `marks = marks + 5` sirf us local slot ko update karta hai aur caller ka variable `40` hi rehta hai—caller ko update karne ke liye naya `int` return karke assign karna padta hai.
:::

:::qa
Agar Java pass-by-value hai, to StringBuilder parameter pe append caller ko kyun dikhta hai?
---
Kyunki yahan jo value copy hoti hai woh **object reference** hai, isliye caller aur method dono memory mein ek hi `StringBuilder` pe point karte hain. `append()` usi shared object ko mutate karta hai, jabki `name = new StringBuilder("Rahul")` sirf method ki local copy ko naye object pe point karta hai.
:::

:::qa
Overloading aur overriding mein kya farak hai?
---
**Overloading** ek hi class mein same naam aur alag parameter lists wale multiple methods banana hai, jo compile time pe resolve hota hai. **Overriding** tab hota hai jab child class parent ke *bilkul same* signature wale method ko redefine kare, jo runtime pe actual object ke hisaab se resolve hota hai.
:::

:::qa
Method ko print karne ke bajaye value kab return karni chahiye?
---
Jab caller ko result ko store, combine, ya aage kisi calculation mein use karna ho (jaise `share` `int` return karta hai) tab value return karo. Method ko `void` rakh kar andar print tabhi karo jab print karna hi uska akela kaam ho (jaise `announce`).
:::
