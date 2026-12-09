---
title: Inversion of control aur dependency injection
slug: ioc-and-di
section: spring
description: Dependency injection ka matlab helper pass hota hai. Inversion of control ka matlab ek box aapko call karta hai aur helper store karta hai, isliye aapki class new nahi karti.
tags: [ioc, di, constructor]
template: concept
code: java
---

## Why it matters

Gate mein fee pass karna dependency injection hai, aur aap yeh pehle se kar sakte ho. Jo tukda gayab hai woh yeh hai ki fee ko kaun rok kar rakhta hai. Agar har desk `new` call kare, do keematein milti hain. Agar ek box fee store kare aur wahi object de, dono desks 40 leti hain. Interviewer yeh do naam alag rakhna chahta hai. Asli job mein: mess desk aur lab desk ek fee rule share karti hain, aur 40 ka change ek baar hota hai.

## Definition

Dependency injection ka matlab class apna helper paati hai, use banati nahi. Inversion of control ka matlab class yeh decide nahi karti ki woh kab chale ya use kya diya jaaye. Ek box objects store karta hai aur poochne pe unhe deta hai. Aapki class uspe kaam karti hai jo use diya gaya.

Cloakroom ka token socho. Aap har student ke liye naya coat nahi silte. Kamra coat rakhta hai. Do khidkiyan usi ticket ka coat de sakti hain. Token naam hai. Coat bean hai. Box ka Spring wala naam aap agle chapter mein miloge.

Chhota example: ek `Fee(40)` box mein rakho, phir wapas padho, 40 print hota hai. Doosri read wahi object hai, isliye `==` true hai.

## How it works

### Injection parameter hai

Pehle chapter ki `Gate` constructor mein `Fee` leti thi. Woh injection hai. Dependency `Fee` hai. Injection point constructor hai. Setter bhi inject kar sakta hai, aur woh bhoola ja sakta hai: aap `charge` ko `setFee` se pehle call kar sakte ho, aur gate ke paas padhne ko kuch nahi. Constructor bhoola nahi ja sakta. Object tab tak nahi banta jab tak fee na ho. Constructor pasand karo. Setter tabhi use karo jab helper sach mein baad mein badle, aur ek term ki fee nahi badalti.

`TwoDesks` ek fee banata hai aur use do gates ko deta hai. Dono prints 40 hain. Ek `new Fee` hai, do nahi. Woh sharing hai jo aap chahte ho. Number 40 ko do classes mein copy karna sharing nahi hai. Agli edit unme se ek copy chhod degi.

### Box inversion hai

`TinyBox` kuch lines hain jo objects ko naam se store karti hain. `put` fee ko `"fee"` ke neeche rakhta hai. `get` use return karta hai. Gate ka code `new` nahi karta. Box yeh nahi jaanta ki fee kya hai. Woh `Object` rakhta hai. Caller cast karta hai. Woh cast woh clumsy hissa hai jo Spring hatata hai, aur yeh chapter use rakhta hai taaki aap box ko framework ke bina dekh sako.

`SameBean` fee ko do baar get karta hai. `first == second` true hai. Box ne object copy nahi kiya. Dono variables usi ek fee ki taraf dikhate hain jo `main` ne store ki. Container ka default yahi hai: ek instance, kai poochne wale. Baad ka chapter ise singleton scope ka naam dega aur doosra scope dikhayega, jahan har pooch naya object banati hai. Ise saabit karne ke liye identity hash mat print karo. Do references pe `==` stable true ya false hai.

Inversion call ki disha hai. Aapka code bahar haath daal kar duniya nahi banata. Bahar kuch start karta hai, store karta hai, aur de deta hai. Web app mein bahar request hai. Aap apna controller call nahi karte. Server use call karta hai, aur controller ke paas woh desk pehle se hai jo use di gayi. `TinyBox` server nahi hai. Woh is idea ka storage wala aadha hissa hai, itna chhota ki ek screen mein padh sako.

| | constructor injection | setter injection | storage box |
| --- | --- | --- | --- |
| Kya hai | Helper constructor ka argument hai | Helper ek method se aata hai | Naam ek object se milta hai |
| Syntax | `new Gate(fee)` | `gate.setFee(fee)` phir `charge()` | `box.put("fee", fee)` phir `box.get("fee")` |
| Kab use karo | Helper zaroori ho | Helper badal sake, jo rare hai | Kai callers ko wahi helper chahiye |
| Speed ya memory | Ek field, ek baar set | Ek khidki jahan field ab bhi khali ho | Ek object, kai `get` calls |
| Common pitfall | Lambi parameter list jise aap tod do | Kaam setter se pehle call karna | `Object` pe cast aur galat naam |

Kaun sa chunoon? Zaroori helpers constructor mein jaayein. Box, aur baad mein container, woh jagah hai jahan se woh constructors ek jagah se call hon. Setter se constructor mat bacho. Khali khidki hi woh hai jisse null fee pehle student pe crash banti hai.

Spring ka container yeh box hai aur constructors ko khud call karne ki taakat, unhe padh kar. `TinyBox` ko ab bhi `main` se fee `put` karni padti hai. Agle chapter ka context fee isliye banata hai kyunki class pe ek nishaan use banane ko kehta hai. Woh nishaan is chapter ka nahi hai.

## Example

Do desks, ek fee. Phir box ki do reads. Lines guess karo.

```java TwoDesks.java run
public class TwoDesks {
    public static void main(String[] args) {
        // one fee object, two desks
        Fee fee = new Fee(40);
        Gate mess = new Gate(fee);
        Gate lab = new Gate(fee);
        System.out.println(mess.charge());
        System.out.println(lab.charge());
    }
}

class Fee {
    private final int price;

    Fee(int price) {
        this.price = price;
    }

    int price() {
        return price;
    }
}

class Gate {
    private final Fee fee;

    Gate(Fee fee) {
        this.fee = fee;
    }

    int charge() {
        return fee.price();
    }
}
```

**Expected output**

```output
40
40
```

```java SameBean.java run
public class SameBean {
    public static void main(String[] args) {
        // the box returns the same object on the second get
        Box box = new Box();
        box.put("fee", new Fee(40));
        Fee first = (Fee) box.get("fee");
        Fee second = (Fee) box.get("fee");
        System.out.println(first.price());
        System.out.println(first == second);
    }
}

class Box {
    private final java.util.HashMap<String, Object> beans = new java.util.HashMap<String, Object>();

    void put(String name, Object bean) {
        beans.put(name, bean);
    }

    Object get(String name) {
        return beans.get(name);
    }
}

class Fee {
    private final int price;

    Fee(int price) {
        this.price = price;
    }

    int price() {
        return price;
    }
}
```

**Expected output**

```output
40
true
```

`TwoDesks` `new Fee` ek baar call karta hai. Dono gates woh reference rakhti hain, isliye dono charges 40 hain. `SameBean` us idea ko naam ke neeche rakhta hai. Cast caller ka kaam hai kyunki box `Object` store karta hai. `true` ka matlab doosri get ne fee construct nahi ki. Agar gets ke beech `put` nayi fee ke saath hota, `==` false hota. Yeh program ek baar put karta hai.

Khud try karo. `SameBean` ek fee put karta hai aur do baar get karta hai. Do lines kya hain?

:::answer
40, phir true. Price fee ka field hai. true ka matlab dono variables wahi object hain. Box ne use clone nahi kiya. Alag fee ke saath doosra put == ko false kar deta, aur yeh program woh nahi karta.
:::

## Common mistakes

- IoC aur DI ko ek hi sentence maan lena. Injection parameter hai. Inversion yeh hai ki object kaun rokta hai aur kaun call karta hai.
- Setter jo fee ko null chhod de jab tak koi yaad na kare.
- Number 40 ko do classes mein copy karke use ek rule kehna.
- Sharing saabit karne ke liye identity hash print karna. References ko `==` se compare karo.
- Yeh ummeed ki `TinyBox` aapke liye constructors call kare. Aap phir bhi `put` karte ho.
- Galat type pe cast. Naam `"fee"` wahi hona chahiye jo aapne store kiya.

## Summary

- **Injection.** `TwoDesks` ek fee do gates ko deta hai. Dono lines 40 hain.
- **Constructor.** Gate fee ke bina nahi ban sakti. Setter skip ho sakta hai.
- **Box.** `put` phir `get` helper ko naam se store karta hai.
- **Wahi object.** Doosri get pehli ke `==` hai, isliye line true hai.
- **Abhi Spring nahi.** Jo container aapke liye fee banaye woh agla chapter hai.

Aage `ApplicationContext` woh box hai, aur Boot use ek main method se start karta hai.

## Practice

1. `TwoDesks` ek `Fee(40)` aur do gates banata hai. Kya print hota hai?

:::answer
40, phir 40. Ek new Fee hai. Dono gates us object pe price call karti hain. Do alag new Fee(40) calls bhi 40 aur 40 print karti, par woh ek rule nahi hota. Yeh program object share karta hai.
:::

2. `SameBean` fee ko doosre `put` ke bina do baar get karta hai. Doosri line true kyun hai?

:::answer
Box woh reference store karta hai jo use diya gaya. get dono baar wohi reference return karta hai. first == second references compare karta hai, printed hash nahi, isliye jawab stable hai. true ka matlab ek object hai. Price line 40 hai kyunki wahi fee put hui thi.
:::

## Interview Q&A

:::qa
Dependency injection aur inversion of control mein farak kya hai?
---
Dependency injection helper ka bahar se aana hai, aam taur pe constructor argument ke roop mein. TwoDesks ek Fee ko do gates mein inject karta hai. Inversion of control yeh hai ki object graph ka incharge kaun hai. Aapki class apne collaborators ke liye new nahi karti aur yeh decide nahi karti ki use kab call kiya jaaye. Box, aur baad mein Spring, objects store karta hai aur unhe de deta hai. Injection parameter hai. Inversion box aur bahar ka caller hai. Log naam milate hain. Unhe alag rakho.
:::

:::qa
Constructor setter se behtar kyun hai?
---
Constructor object usable hone se pehle chalta hai. Fee bhool jao to program compile nahi hota. Setter skip ho sakta hai, aur pehli charge phir fail hoti hai ya aisa default padhti hai jo aapne nahi chaha. Ek term ki fee request ke beech nahi badalti. Use constructor mein rakho. Setter tabhi use karo jab collaborator optional ho ya badla jaaye, aur tab bhi khali khidki jaano.
:::

:::qa
SameBean kya saabit karta hai?
---
Woh saabit karta hai ki box stored reference return karta hai. first == second true hai, aur price 40 hai. Box ne get pe fee constructor call nahi kiya. Yahi default sharing hai jo container deta hai. Cast dikhta hai kyunki yeh box Object store karta hai. Spring ka getBean us get ka typed roop hai. Aap use agle chapter mein call karoge. Aap identity hashes nahi print karoge. Yahan == kaafi hai.
:::

:::qa
Kya TinyBox Spring hai?
---
Nahi. Woh HashMap hai put aur get ke saath, isliye likha gaya taaki idea ek page pe aaye. Spring ka ApplicationContext bhi objects store karta hai aur unhe return karta hai, aur woh aapki classes padh kar unhe construct kar sakta hai. TinyBox nahi kar sakta. main phir bhi fee banati hai aur put karti hai. Is chapter ka point control ki disha hai, annotation nahi. Agar box ka idea dhundhla hai, annotation use saaf nahi karega.
:::

:::qa
Number 40 copy karna sharing kyun nahi hai?
---
Do fields jo dono 40 hon us din alag ho jaate hain jis din unme se ek 45 ban jaaye. TwoDesks ke paas ek Fee object hai. Us object ki price badlo, agar woh final na hoti, to dono desks use dekhti. Final field ek baar set hoti hai, ek constructor call mein. Ek new, do users. Yahi sharing hai jo mess fee chahti hai. Container ka kaam woh jagah hona hai jahan woh ek new hota hai.
:::
