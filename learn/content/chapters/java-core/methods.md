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

Do sau rupaye, teen log. Share aur bacha hua guess karo. Method return karti hai. `announce` sirf print karti hai.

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

`share` `200` aur `3` copy karti hai. Integer division karti hai. `66` return karti hai. `main` use `each` mein rakhta hai. `leftOver` `200 % 3` return karti hai, jo `2` hai. `announce` `void` hai. Woh print karti hai. `main` call ko assign nahi kar sakta. Duplicate formula ka fix yahi ek `share` hai. Jahan bill chahiye, wahan se call karo.

Counter pe sirf tuition wali fee hai, aur tuition-plus-bus wali fee. Guess karo kaun sa overload chalta hai.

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

Ek argument `fee(int)` se milta hai. Do arguments `fee(int, int)` se milte hain. Naam same hain. Lists alag hain. Yeh overloading hai. Compiler chunta hai. Flag boolean zaroori nahi. Agar ek-argument wali method hata do, `fee(40000)` compile nahi hogi. Woh failure yahan run nahi ki.

Ek `int`, ek array, aur ek builder methods mein jaate hain. Chaar lines guess karo. Aakhri call rename jaisi dikhti hai. Hai nahi.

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

`bump` apni copy mein 5 jodta hai. Caller `40` print karta hai. `bumpSlot` usi array ke slot 0 mein likhta hai. Caller `45` print karta hai. `grow` usi builder pe append karta hai. `Mee` `Meera` ban jata hai. `retitle` sirf parameter ko naye builder pe point karta hai. Caller phir bhi `Meera` print karta hai. Fix, jab caller ko naya naam dikhna ho, builder ya `String` `return` karo. `main` mein assign karo.

Khud try karo. `share(100, 4)` aur `leftOver(100, 4)`. Woh kya return karte hain?

:::answer
share 25 return karta hai. 100 / 4 25 hai aur remainder nahi. leftOver 0 return karta hai. Integer division fraction gira deti hai. Yahan fraction pehle se zero hai. Methods print nahi karti. Caller print kare agar chahe.
:::

## Common mistakes

- Do methods likhna jo sirf return type se alag hon. Woh compile nahi hoti.
- `void` use karke call ko `int` mein store karna.
- Ummeed rakhna ki method ke andar `marks = marks + 5` caller ka `int` badal dega.
- Ummeed rakhna ki `name = new StringBuilder("Rahul")` caller ka variable badal dega.
- Do kaam ek method mein boolean flag se bhar dena jab do signatures seedha keh deti.
- Bhoolna ki method ke andar `text = text.trim()` sirf us method ki reference copy badalta hai.

## Summary

- **Naam wala block.** Method ka naam, parameters, aur return type hota hai. `return` value wapas bhejta hai.
- **void.** Void method print kar sakti hai ya shared object edit kar sakti hai. Store karne ki value nahi deti.
- **Overloading.** Wahi naam, alag parameter lists. Arguments compile time pe method chunte hain.
- **int ki copy.** Parameter ko assign karne se caller ka slot nahi badalta.
- **Reference ki copy.** Array ya builder edit karna caller ko dikhta hai. Parameter ko dubara assign karna nahi dikhta.

Agla chapter Classes aur objects hai. Wahan aap ek blueprint banayoge aur usse asli card. Overriding tab tak intezaar karegi jab tak child class na ho.

## Practice

1. `fee(40000)` aur `fee(40000, 2000)` dono maujood hain, program ki tarah. Har call kya return karti hai? Call ki kaun si line method chunti hai?

:::answer
fee(40000) 40000 return karti hai kyunki ek int fee(int) se milta hai. fee(40000, 2000) 42000 return karti hai kyunki do int fee(int, int) se milte hain. Chunav call ki argument list hai, jab code compile hota hai. Body flag nahi dekhti. Jo version sirf return type se alag ho, woh compile nahi hota, isliye woh chunne wala cheez nahi ban sakta.
:::

2. `int marks = 40;` aur `bump(marks)` apne parameter ko `marks + 5` karta hai. Caller `marks` kya print karta hai? Kya badalta hai agar aap naya number return karo aur caller assign kare?

:::answer
Caller 40 print karta hai. Parameter int ki copy hai, isliye assignment bump ke andar rehti hai. Agar bump marks + 5 return kare aur caller marks = bump(marks) likhe, caller 45 print karta hai. Return hi fix hai. Parameter edit karke caller ka slot nahi likha jata.
:::

## Interview Q&A

:::qa
Method signature mein kya aata hai, aur overloading se return type kyun bahar hai?
---
Signature naam hai aur parameter types order mein. Overloading ko alag list chahiye taaki compiler dekh sake call kaun si method hai. Return type us match ka hissa nahi. Do methods jo sirf return se alag hon compile nahi hoti, kyunki call site pe arguments dono taraf same hain. void woh return type hai jiska matlab store karne ki value nahi.
:::

:::qa
bump caller ka int 40 pe kyun chhodta hai?
---
Java value ki copy bhejti hai. bump ko apna int slot milta hai jo 40 se shuru hota hai, phir us slot pe 45 assign hota hai. Caller ka slot alag variable hai aur 40 rehta hai. Exception nahi aati. Agar caller ko 45 rakhna ho, bump naya int return kare aur caller us return ko assign kare. Parameter ki assignment peeche nahi jaati.
:::

:::qa
StringBuilder parameter pe append caller ko kyun dikhta hai, jab pass phir bhi copy hai?
---
Copy reference hai, characters nahi. append usi ek builder mein likhta hai jise dono references point karte hain, isliye caller Meera dekhta hai. Nayi assignment, name = new StringBuilder("Rahul"), sirf method ki copy ko doosre object pe le jati hai. Caller ke paas Meera rehta hai. Yahi farq array ke slot ko likhne aur array variable ko dubara assign karne mein hai.
:::

:::qa
Overloading aur overriding mein farak kya hai?
---
Overloading ek naam hai alag parameter lists ke saath, aur compiler arguments se chunta hai. Overriding child ki method hai jiski signature parent jaisi hai, aur object run time pe faisla karta hai. Child pe alag parameter list phir bhi overload hai, replacement nahi. Yeh chapter fee ko overload karta hai aur extends use nahi karta. Overriding Polymorphism chapter mein aati hai.
:::

:::qa
Method value kab return kare, print karne ki jagah?
---
Value tab return karo jab caller ko ab bhi faisla karna ho, jaise share store karna ya baad mein bus fee jodna. Method ke andar tab print karo jab kaam khud print ho, aur us method ko void mark karo. Jo method print bhi kare aur return bhi, use dubara chalana mushkil hai, kyunki har caller side effect se atka rehta hai. share int return karti hai, aur announce alag void hai jo print karti hai.
:::
