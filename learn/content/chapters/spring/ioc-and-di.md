---
title: Inversion of control aur dependency injection
slug: ioc-and-di
section: spring
description: "Dependency injection mein class ko object milta hai, aur inversion of control mein framework us object ko bana kar de deta hai."
tags: [ioc, di, constructor]
template: concept
code: java
---

## Why it matters

Gate mein fee pass karna dependency injection hai, aur aap yeh pehle se kar sakte ho. Jo tukda abhi gayab hai woh yeh hai ki fee ko kaun rok kar rakhta hai. Har desk `new` kare to do alag objects bante hain. Ek box fee store kare aur wahi object de, to dono desks 40 leti hain. Interviewer yeh do naam alag rakhna chahta hai. Asli job mein do desks ek fee rule share karti hain, aur 40 ka change ek baar hota hai.

## Definition

Dependency injection ka matlab yeh hai: class woh object paati hai jo use chahiye. Woh object class khud nahi banati. Inversion of control ka matlab yeh hai: aap objects construct nahi karte. Framework unhe banata hai aur aapko de deta hai. Class yeh decide nahi karti ki use kab call kiya jaaye. Ek box objects store karta hai. Poochne pe wahi object wapas deta hai. Aapki class usi pe kaam karti hai jo use diya gaya.

Chhota example: ek `Fee(40)` box mein rakho, phir wapas padho. Price 40 print hoti hai. Doosri read wahi object hai, isliye `==` true hota hai.

## How it works

### Injection parameter hai

Pehle chapter ki `Gate` constructor mein `Fee` leti thi. Woh injection hai. Dependency `Fee` hai, matlab woh object jis ke bina gate kaam nahi karti. Injection point constructor hai, matlab woh jagah jahan object andar aata hai. Setter bhi inject kar sakta hai. Setter bhoola ja sakta hai. Aap `charge` ko `setFee` se pehle call kar sakte ho. Tab gate ke paas padhne ko kuch nahi hota. Constructor bhoola nahi ja sakta. Object tab tak banta hi nahi jab tak fee na ho. Required helper constructor mein rakho. Setter tab use karo jab helper baad mein sach mein badle. Ek term ki fee beech mein nahi badalti.

`TwoDesks` ek fee banata hai aur use do gates ko deta hai. Dono prints 40 hain. `new Fee` ek baar hai, do baar nahi. Yahi sharing hai jo aap chahte ho. Number 40 ko do classes mein copy karna sharing nahi hai. Agli edit unme se ek copy chhod degi, aur do desks alag price dikhayengi.

### Box inversion hai

`TinyBox` kuch lines hain jo objects ko naam se store karti hain. `put` fee ko `"fee"` ke neeche rakhta hai. `get` use return karta hai. Gate ka code `new` nahi karta. Box yeh nahi jaanta ki fee kya hai. Woh `Object` rakhta hai. Caller cast karta hai. Cast ka matlab aap compiler ko bataate ho ki yeh object `Fee` hai. Woh cast clumsy hissa hai. Spring use hata deta hai. Yeh chapter cast rakhta hai taaki aap box ko framework ke bina dekh sako.

`SameBean` fee ko do baar get karta hai. `first == second` true hai. Box ne object copy nahi kiya. Dono variables usi ek fee ki taraf dikhate hain jo `main` ne store ki. Container ka default yahi hai: ek instance, kai poochne wale. Baad ka chapter ise singleton scope ka naam dega. Woh chapter doosra scope bhi dikhayega, jahan har pooch naya object banati hai. Sharing saabit karne ke liye identity hash mat print karo. Identity hash har run badalta hai. Do references pe `==` stable true ya false hai.

Inversion call ki disha hai. Aapka code bahar haath daal kar duniya nahi banata. Bahar koi start karta hai, store karta hai, aur de deta hai. Web app mein bahar request hai. Aap apna controller call nahi karte. Server use call karta hai. Controller ke paas woh desk pehle se hoti hai jo use di gayi. `TinyBox` server nahi hai. Woh is idea ka storage wala aadha hissa hai. Itna chhota hai ki ek screen mein padh sako.

| | constructor injection | setter injection | storage box |
| --- | --- | --- | --- |
| Kya hai | Helper constructor ka argument hai | Helper ek method se aata hai | Naam ek object se milta hai |
| Syntax | `new Gate(fee)` | `gate.setFee(fee)` phir `charge()` | `box.put("fee", fee)` phir `box.get("fee")` |
| Kab use karo | Helper zaroori ho | Helper badal sake, jo rare hai | Kai callers ko wahi helper chahiye |
| Speed ya memory | Ek field, ek baar set | Ek khidki jahan field ab bhi khali ho | Ek object, kai `get` calls |
| Common pitfall | Lambi parameter list jise aap tod do | Kaam setter se pehle call karna | `Object` pe cast aur galat naam |

Kaun sa chunoon? Zaroori helpers constructor mein jaayein. Box, aur baad mein container, woh jagah hai jahan se woh constructors ek jagah se call hon. Setter se constructor mat chhupao. Khali field pe pehli call crash hoti hai, kyunki fee abhi aayi nahi.

Spring ka container yeh box hai, aur constructors ko khud call karne ki taakat. Woh taakat constructors padh kar aati hai. `TinyBox` ko ab bhi `main` se fee `put` karni padti hai. Agle chapter ka context fee isliye banata hai kyunki class pe ek nishaan use banane ko kehta hai. Woh nishaan is chapter ka nahi hai. Yahan aap control ki disha dekhte ho.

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

`TwoDesks` `new Fee` ek baar call karta hai. Dono gates woh reference rakhti hain, isliye dono charges 40 hain. Reference ka matlab variable usi object ki taraf dikhata hai. `SameBean` us idea ko naam ke neeche rakhta hai. Cast caller ka kaam hai, kyunki box `Object` store karta hai. `true` ka matlab doosri `get` ne fee construct nahi ki. Agar gets ke beech `put` nayi fee ke saath hota, `==` false hota. Yeh program ek baar put karta hai.

Khud try karo. `SameBean` ek fee put karta hai aur do baar get karta hai. Do lines kya hain?

:::answer
40, phir true. Price fee ka field hai. true ka matlab dono variables wahi object hain. Box ne use clone nahi kiya. Alag fee ke saath doosra put == ko false kar deta, aur yeh program woh nahi karta.
:::

## Common mistakes

- IoC aur DI ko ek hi sentence maan lena. Injection parameter hai. Inversion yeh hai ki object kaun rokta hai aur kaun call karta hai.
- Setter jo fee ko khali chhod de jab tak koi `setFee` yaad na kare.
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
Dependency injection ka matlab class woh object paati hai jo use chahiye, aam taur pe constructor argument ke roop mein. TwoDesks ek Fee ko do gates mein deta hai. Inversion of control ka matlab yeh hai ki aap objects construct nahi karte. Framework unhe banata hai aur de deta hai. Aapki class yeh bhi decide nahi karti ki use kab call kiya jaaye. Box, aur baad mein Spring, objects store karta hai. Injection parameter hai. Inversion box aur bahar ka caller hai. Dono naam alag rakho.
:::

:::qa
Constructor required helper ke liye kyun fit hai?
---
Constructor object usable hone se pehle chalta hai. Fee bhool jao to program compile nahi hota. Setter skip ho sakta hai, aur pehli charge phir fail hoti hai ya aisa default padhti hai jo aapne nahi chaha. Ek term ki fee request ke beech nahi badalti. Use constructor mein rakho. Setter tab use karo jab collaborator optional ho ya baad mein badla jaaye. Tab bhi yaad rakho ki setFee se pehle field khali hai.
:::

:::qa
SameBean kya saabit karta hai?
---
Woh saabit karta hai ki box stored reference return karta hai. first == second true hai, aur price 40 hai. Box ne get pe fee constructor call nahi kiya. Yahi default sharing hai jo container deta hai. Cast dikhta hai kyunki yeh box Object store karta hai. Spring ka getBean us get ka typed roop hai. Aap use agle chapter mein call karoge. Aap identity hashes nahi print karoge. Yahan == kaafi hai.
:::

:::qa
Kya TinyBox Spring hai?
---
Nahi. Woh HashMap hai put aur get ke saath, isliye likha gaya taaki idea ek page pe aaye. Spring ka ApplicationContext bhi objects store karta hai aur unhe return karta hai, aur woh aapki classes padh kar unhe construct kar sakta hai. TinyBox yeh nahi karta. main phir bhi fee banati hai aur put karti hai. Is chapter ka point control ki disha hai. Annotation baad mein aayegi. Box ka idea pehle clear hona chahiye.
:::

:::qa
Number 40 copy karna sharing kyun nahi hai?
---
Do fields jo dono 40 hon us din alag ho jaate hain jis din unme se ek 45 ban jaaye. TwoDesks ke paas ek Fee object hai. Us object ki price badlo, agar woh final na hoti, to dono desks use dekhti. Final field ek baar set hoti hai, ek constructor call mein. Ek new, do users. Yahi sharing hai jo ek fee rule chahti hai. Container ka kaam woh jagah hona hai jahan woh ek new hota hai.
:::
