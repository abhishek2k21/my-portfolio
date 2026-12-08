---
title: Methods
slug: methods
section: java-core
description: Method ek naam wala block hai, parameters aur return ke saath. Java value ki copy bhejti hai.
tags: [methods, overloading, pass-by-value]
template: concept
---

## Why it matters

Mess ka bill teen jagah copy ho to ek jagah bus fee judti hai aur do jagah bhool jati hai, receipt counter se nahi milti. Naam wala block wahi ek jagah hai jahan arithmetic hoti hai, isliye fix ek baar lagta hai. Interviewer poochta hai `void` kya return karta hai, overloading method kaise chunti hai, aur `int` parameter badalne se caller kyun nahi badalta. Asli job mein ek fee rule kai screens call karti hain, teen paste ki hui formulas nahi.

## Definition

Method ek naam wala code block hai jiski parameter list aur return type hoti hai. Aap naam call karte ho, block chalta hai, aur jo method void nahi hai woh caller ko value wapas deta hai.

Mess ki khidki socho. Aap kehte ho "yeh bill baant do" aur rupees aur logon ki ginti dete ho. Khidki divide karti hai aur ek number wapas sarkati hai. Aap counter ke us paar chad kar unka kagaz nahi badalte.

Chhota example: `share(200, 3)` `66` return karta hai. Call site use print karti hai. Method ko khud print karna zaroori nahi.

## How it works

### Signature

Signature naam hai plus parameter types, order mein. `share(int, int)` alag signature hai `share(int)` se. Return type signature ka hissa nahi. Do methods jo sirf return type se alag hon, compile nahi hote. Compiler ko pata nahi chalta call kaun si thi.

`static` is chapter ke har method pe hai, wahi shabd jo `main` pehle se leti hai. Abhi koi object nahi hai. `static` ka matlab static members wale chapter mein seekhoge. Tab tak yeh shabd sirf itna hai ki aap method ko `main` se naam se call karte ho, `new` ke bina.

Parameter naya slot hai jo argument ki copy se shuru hota hai. `share(200, 3)` `200` ko `rupees` mein aur `3` ko `people` mein copy karta hai. Woh naam sirf tab tak hain jab method chal rahi ho. `return` value wapas bhejta hai aur method khatam karta hai. Us path pe `return` ke baad ka code nahi chalta.

`void` ka matlab wapas bhejne ko kuch nahi. Method print kar sakti hai, jo side effect hai, aur caller `int x = announce(66)` nahi likh sakta kyunki `announce` ki koi value nahi. `void` tab jab kaam action ho. Return tab jab caller ko baad ke faisle ke liye number chahiye.

### Overloading

Overloading ek naam ki do ya zyada methods hain, alag parameter lists ke saath. `fee(int)` aur `fee(int, int)` dono `fee` hain. Call `fee(40000)` sirf pehli se mil sakti hai. Call `fee(40000, 2000)` sirf doosri se. Chunav compile hote waqt hota hai, jo arguments aapne likhe unse, method ke andar ki value se nahi.

Boolean flag, `fee(tuition, true)`, do kaam ek method mein chhupa deta hai. Do seedhi signatures padhne mein aasaan hain. Sirf return type badalna overloading nahi. Child class ki method jo parent ki same signature wali method ki jagah le, overriding hai, overloading nahi. Overriding polymorphism wale chapter mein seekhoge. Is chapter mein `extends` nahi hai.

| | Overloading | Overriding |
| --- | --- | --- |
| Kya hai | Ek naam, alag parameter lists | Child ki method jo parent ki same signature ki jagah leti hai |
| Syntax | `fee(int)` aur `fee(int, int)` | Yeh polymorphism wale chapter mein seekhoge |
| Kab use karo | Ek idea ke do seedhe tareeke | Child ko parent ka behaviour badalna ho |
| Speed ya memory | Compile time pe arguments se chunti hai | Run time pe object se chunti hai |
| Common pitfall | Sirf alag return type compile nahi hota | Alag parameter list replacement nahi, overload hai |

Kaun sa chunoon? Is chapter mein aap sirf overload kar sakte ho, kyunki abhi parent aur child nahi. Do signatures tab chuno jab arguments sach mein alag hon. Body badalne ke liye boolean mat jodo.

### Pass by value

Java hamesha copy bhejti hai. `int` ke liye copy number hai. `bump` apne slot pe `marks = marks + 5` karta hai. Caller ka `marks` `40` rehta hai. Isliye method caller ke `int` ko parameter assign karke "theek" nahi kar sakti.

Array ya `StringBuilder` ke liye copy reference hai, poora object nahi. `scores[0] = scores[0] + 5` usi ek array mein likhta hai jise dono references share karte hain, isliye caller `45` dekhta hai. `name.append("ra")` usi builder ko edit karta hai. `name = new StringBuilder("Rahul")` sirf method ki copy ko naye builder pe point karta hai. Caller ke paas ab bhi `Meera` hai. Parameter ko dubara assign karne se caller ka variable kabhi nahi badalta. Reference ke peeche object ko edit karna badalta hai.

`String` bhi wahi reference copy hai, aur pichhle chapter ne kaha `String` edit nahi hota. Method ke andar `text = text.trim()` sirf method ka variable badalta hai. Caller purana `String` rakhta hai jab tak aap naya `return` na karo aur caller use store na kare.

| | int parameter | array ya StringBuilder parameter |
| --- | --- | --- |
| Kya hai | Number ki copy | Reference ki copy |
| Syntax | `bump(marks)` | `bumpSlot(scores)` ya `grow(name)` |
| Kab use karo | Caller ka slot waisa ka waisa rehna chahiye | Shared object ko edit karna hai |
| Speed ya memory | Ek int ke bits | Reference, har slot ki copy nahi |
| Common pitfall | Ummeed ki caller 45 ho jaaye | `name = new StringBuilder(...)` caller ka naam nahi badalta |

Kaun sa chunoon? Naya `int` ya `String` return karo jab caller ko result rakhna ho. Array ya builder tab edit karo jab us object ko share karna hi point ho. Parameter ki assignment se yeh ummeed mat rakho ki woh peeche leak karegi.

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

`share` `200` aur `3` copy karti hai, integer division karti hai, aur `66` return karti hai. `main` use `each` mein rakhta hai. `leftOver` `200 % 3` return karti hai, jo `2` hai. `announce` `void` hai, isliye print karti hai aur `main` call ko assign nahi kar sakta. Duplicate formula ka fix yahi ek `share` hai, jahan bill chahiye wahan se call.

Counter pe sirf tuition wali fee hai aur tuition-plus-bus wali fee. Guess karo kaun sa overload chalta hai.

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

Ek argument `fee(int)` se milta hai. Do arguments `fee(int, int)` se milte hain. Naam same hain aur lists alag, isliye yeh overloading hai. Compiler chunta hai. Flag boolean zaroori nahi. Agar ek-argument wali method hata do, `fee(40000)` compile nahi hogi. Woh failure yahan run nahi ki.

Ek `int`, ek array, aur ek builder methods mein jaate hain. Chaar lines guess karo. Aakhri call rename jaisi dikhti hai aur nahi hai.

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

`bump` apni copy mein 5 jodta hai. Caller `40` print karta hai. `bumpSlot` usi array ke slot 0 mein likhta hai, isliye caller `45` print karta hai. `grow` usi builder pe append karta hai, isliye `Mee` `Meera` ban jata hai. `retitle` sirf parameter ko naye builder pe point karta hai. Caller phir bhi `Meera` print karta hai. Fix, jab caller ko naya naam dikhna ho, builder ya `String` `return` karo aur `main` mein assign karo.

Khud try karo. `share(100, 4)` aur `leftOver(100, 4)`. Woh kya return karte hain?

:::answer
share 25 return karta hai, kyunki 100 / 4 25 hai aur remainder nahi. leftOver 0 return karta hai. Integer division fraction gira deti hai, aur yahan fraction pehle se zero hai. Methods print nahi karti. Caller print kare agar chahe.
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

Aage aap ek blueprint banayoge aur usse asli card. Woh class aur object hai. Overriding tab tak intezaar karegi jab tak child class na ho.

## Practice

1. `fee(40000)` aur `fee(40000, 2000)` dono maujood hain, program ki tarah. Har call kya return karti hai, aur call ki kaun si line method chunti hai?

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
Copy reference hai, characters nahi. append usi ek builder mein likhta hai jise dono references point karte hain, isliye caller Meera dekhta hai. Nayi assignment, name = new StringBuilder("Rahul"), sirf method ki copy ko doosre object pe le jati hai, aur caller ke paas Meera rehta hai. Yahi baant array slot aur array variable ko dubara assign karne mein hai.
:::

:::qa
Overloading aur overriding mein farak kya hai?
---
Overloading ek naam hai alag parameter lists ke saath, aur compiler arguments se chunta hai. Overriding child ki method hai jiski signature parent jaisi hai, aur object run time pe faisla karta hai. Child pe alag parameter list phir bhi overload hai, replacement nahi. Yeh chapter fee ko overload karta hai aur extends use nahi karta. Overriding polymorphism wale chapter mein aayegi.
:::

:::qa
Method value kab return kare, print karne ki jagah?
---
Value tab return karo jab caller ko ab bhi faisla karna ho, jaise share store karna ya baad mein bus fee jodna. Method ke andar tab print karo jab kaam khud print ho, aur us method ko void mark karo. Jo method print bhi kare aur return bhi, use dubara chalana mushkil hai, kyunki har caller side effect se atka rehta hai. share int return karti hai, aur announce alag void hai jo print karti hai.
:::
