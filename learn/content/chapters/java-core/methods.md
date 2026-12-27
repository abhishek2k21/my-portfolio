---
title: Methods
slug: methods
section: java-core
description: Method parameters aur optional return value ke saath ek named reusable block hai, aur Java strictly pass-by-value hai.
tags: [methods, overloading, pass-by-value]
template: concept
---

## Why it matters

Socho aapne ek fee ya discount calculation ka formula apne program mein teen alag jagah copy-paste kar diya. Agle hafte rule badla—aapne ek jagah update kiya aur baaki do jagah bhool gaye, ab aapka program silently galat bill bana raha hai!

Us logic ko ek **method** mein nikaal dene se aap ek jagah fix karke har jagah call kar sakte ho. Saath hi, methods ke do rules lagbhag har beginner ko confuse karte hain: ek hi naam ke do methods kab valid hote hain (**overloading**), aur method ke andar `int` badalne par bhi `main` wala variable kyun nahi badalta (**pass-by-value**).

## Definition

**Method** ek named, reusable code block hai jo input ke liye **parameters** leta hai aur chaho to `return` se ek result wapas bhejta hai. Jo method `void` declare hota hai woh koi action karta hai (jaise print karna ya array update karna) aur kuch return nahi karta.

Har method ka ek **signature** hota hai, jo uske naam aur order mein parameter types se banta hai. Dhyan rakhna ki return type signature ka hissa *nahi* hota—overloading mein yeh baat bahut kaam aati hai.

## How it works

> Note: Is chapter ke examples mein `static` (ch18) aur overloading vs overriding/inheritance (ch20) ka naam aata hai—ye ch18 aur ch20 me detail me hai, abhi sirf naam yaad rakho.

### Method signature aur compile-time overloading

Java aapko ek hi class mein (ya superclass aur subclass ke beech jab subclass same naam aur alag parameter list wala method add kare) same naam ke kai methods banane deta hai, bas unki parameter list alag honi chahiye (count, type, ya order mein). Jaise `fee(int tuition)` aur `fee(int tuition, int bus)` **overloaded** hain. Compile time par hi Java arguments dekh kar decide kar leta hai ki kaun sa method call hoga.

Par sirf return type badal kar overloading kyun nahi ho sakti, jaise `int fee(int)` aur `double fee(int)`? Kyunki agar koi bina result store kiye `fee(40000);` likh de, to compiler samajh hi nahi payega ki dono mein se kise call karna hai!

| | Overloading | Overriding |
| --- | --- | --- |
| Kya hai | Same naam, alag parameter lists | Subclass parent ke same naam aur same parameter list wale method ko replace karta hai (return type subtype ho sakta hai) |
| Kab resolve hota | Compile time | Runtime (actual object type se) |
| Common pitfall | Sirf return type badalne par compile error | Parameter types badalne par override ke bajaye overload banna |

Overriding mein naam aur parameter list parent method jaisi honi chahiye, lekin return type bilkul same hona zaroori nahi: Java **covariant return type** allow karta hai, yani overriding method subtype return kar sakta hai (jaise parent `Object` return kare aur child `String`).

### Stack aur heap par pass-by-value trace karna

Log aksar poochte hain: "Java pass-by-value hai ya pass-by-reference?" Jawab bilkul seedha hai—**Java 100% strictly pass-by-value hai**, koi exception nahi. Jab bhi aap method call karte ho, Java us call ke liye stack par ek naya frame banata hai aur arguments ki **copy** parameters mein daalta hai.

Ab dekho primitives aur objects alag tarah behave karte hue kyun dikhte hain jabki dono pass-by-value hi hain:

| | Primitive (`int`) parameter | Reference (`int[]`, `StringBuilder`) parameter |
| --- | --- | --- |
| Kya copy hota hai | Asli number (jaise `40`) | Memory address (reference) ki ek copy |
| Method ke andar mutate | Caller ka variable unchanged rehta hai | Shared heap object badal jaata hai (`scores[0] += 5`) |
| Parameter reassign | Caller ka variable unchanged rehta hai | Sirf local copy repoint hoti hai (`name = new ...`) |

Ise dhyan se trace karo: jab aap `marks = 40` pass karte ho, to method ko `40` ki apni ek alag copy milti hai. Method ke andar `+ 5` karne par sirf woh local copy `45` hoti hai, jo method khatam hote hi mit jaati hai. Wahin jab aap `StringBuilder` pass karte ho, to Java uske *reference* (heap object ki taraf ishara karne wale arrow) ki copy bhejta hai. Ab `main` aur method dono ke paas ek hi object ka arrow hai, isliye `name.append("ra")` us shared object ko badal deta hai. Lekin agar method `name = new StringBuilder("Rahul")` likhe, to woh sirf apna local arrow naye object par ghumata hai—`main` wala arrow wahin rehta hai!

Isliye jab caller ko naya `int` ya `String` chahiye ho to `return` karo; array ya `StringBuilder` ko tabhi mutate karo jab shared object badalna aapka irada ho.

## Example

Pehle value-returning methods (`share`, `leftOver`) aur `void` helper (`announce`) se bill split karo.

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

Dekho `share(200, 3)` `66` calculate karke `main` ko wapas deta hai, jise `main` `each` mein rakh kar `announce` ko bhejta hai. Wahin `announce` `void` hai—woh sirf print karta hai aur kuch return nahi karta.

Ab sirf tuition aur tuition-plus-bus ke liye `fee` overload karo.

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

Ek `int` pass karne par compile time mein `fee(int)` aur do `int` pass karne par `fee(int, int)` select hota hai.

Aakhir mein `int`, `int[]` array, aur `StringBuilder` par pass-by-value ko live dekho.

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

Har call ko trace karo: `bump(marks)` ne apni local copy ko `45` kiya, jisse `main` ka `marks` `40` hi raha. `bumpSlot(scores)` ne copied reference se shared array ka `scores[0]` `45` kar diya. `grow(name)` ne shared `StringBuilder` mein `"ra"` jod kar `"Meera"` bana diya. Aur `retitle(name)` ne sirf apne local `name` parameter ko `"Rahul"` par point kiya, isliye `main` ka `name` `"Meera"` par hi tika raha.

### Khud try karo

`share(100, 4)` aur `leftOver(100, 4)` kya return karte hain?

:::answer
`share(100, 4)` `25` aur `leftOver(100, 4)` `0` return karta hai. Dono khud kuch print nahi karte—caller decide karta hai ki returned `int` ko print karna hai, store karna hai, ya aage use karna hai.
:::

## Common mistakes

- Sirf return type alag rakh kar overloading ki koshish karna, jo compile nahi hota kyunki method signature same hai.
- `void` method ka result kisi variable mein assign karna (`int x = announce(66);`), jo compile-time error deta hai.
- Yeh ummeed rakhna ki method ke andar `marks = marks + 5` karne se caller ka primitive `int` badal jayega.
- Yeh ummeed rakhna ki method ke andar `name = new StringBuilder("Rahul")` likhne se caller ka object reference badal jayega.

## Summary

- Method reusable logic ko ek naam, parameters, aur return type (ya `void`) ke saath ek block mein baandhta hai.
- Method signature uske naam aur order mein parameter types se banta hai, return type usme shamil nahi hota.
- Overloading ek hi naam ke multiple methods ko alag parameter lists ke saath define karne deta hai, jise compiler compile time par resolve karta hai.
- Java strictly pass-by-value hai: primitives mein value copy hoti hai, aur objects mein reference ki copy jaati hai.
- Passed object ka content mutate karne (`scores[0]`, `name.append`) par caller ko badlav dikhta hai, lekin parameter variable reassign karne se caller par koi asar nahi padta.

## Practice

1. `main` mein `int marks = 40;` hai, aur `bump(marks)` apne parameter mein `5` jodta hai. `main` `marks` ke liye kya print karega, aur aap `marks` ko asli mein kaise update karoge?

:::answer
`main` `40` print karega, kyunki `bump` ne sirf apni local copy badli. `marks` ko update karne ke liye `bump` ka return type `int` karo (`return marks + 5;`) aur `main` mein assign karo: `marks = bump(marks);`.
:::

## Interview Q&A

:::qa
Java mein method signature kis cheez se banta hai?
---
Method ka naam aur order mein uske parameter types. Return type signature ka hissa nahi hota, isliye sirf return type badal kar ek hi class mein do methods overload nahi ho sakte.
:::

:::qa
Java pass-by-value hai ya pass-by-reference?
---
Java strictly pass-by-value hai. Primitives mein value ki copy parameter mein jaati hai, aur objects mein reference ki copy jaati hai. Isi wajah se object ki fields ya elements mutate karne par caller ko dikhta hai, par parameter reassign karne par nahi.
:::

:::qa
Overloading aur overriding mein kya farak hai?
---
Overloading ek hi class mein (ya subclass aur superclass ke beech) same naam aur alag parameter lists wale methods banata hai, jo compile time par resolve hote hain. Overriding mein subclass parent ke same naam aur same parameter list wale method ko redefine karta hai (return type same ya uska subtype ho sakta hai, jise covariant return type kehte hain), jo runtime par actual object ke hisaab se resolve hota hai.
:::

:::qa
Method ko kab value return karni chahiye aur kab void hona chahiye?
---
Jab caller ko result store, test, ya aage pass karna ho tab value return karo. `void` tab use karo jab method sirf koi action kare (jaise print karna ya passed object ko mutate karna) aur kuch return na karna ho.
:::

### Interview me ye bolo:

- "Java hamesha pass-by-value hota hai: primitives ki value copy hoti hai aur objects ke case mein reference ki copy pass hoti hai."
- "Method ke andar parameter ko naya object assign karne se caller ka variable nahi badalta, par usi object ke andar kiya gaya mutation caller ko dikhta hai."
- "Method overloading compile time par parameter list se decide hoti hai; sirf return type badal kar overload nahi kar sakte."
