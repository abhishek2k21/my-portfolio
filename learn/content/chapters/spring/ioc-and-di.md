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

Gate mein fee pass karna dependency injection hai, aur yeh aap pehle se kar sakte ho. Jo hissa abhi missing hai woh yeh hai ki fee ko store kaun karta hai: agar har desk `new` kare to do alag objects bante hain, jabki ek box fee store karke wahi object baante to dono desks 40 charge karti hain. Interviewer yeh dono naam—injection aur inversion—alag rakhwana chahta hai. Asli job mein do desks ek hi fee rule share karti hain, isliye 40 ka change ek hi jagah hota hai.

## Definition

Ek lamp ko wall socket mein lagana socho, bajay iske ki lamp ke andar apna generator banaya jaaye: bijli bahar se aati hai aur building grid sambhalti hai. Dependency injection ka matlab yeh hai ki class apna zaroori object bahar se paati hai, khud nahi banati. Inversion of control ka matlab yeh hai ki aap objects khud construct nahi karte—framework unhe banata hai, ek box mein store karta hai, aur maangne par aapko de deta hai, aur aapki class yeh bhi decide nahi karti ki woh kab chalegi.

Chhota example: ek `Fee(40)` box mein rakhkar wapas padho to price 40 print hoti hai, aur doosri baar padhne par bhi wahi object milta hai isliye `==` true hota hai.

## How it works

### Injection parameter hai

Pehle chapter ki `Gate` constructor mein `Fee` leti thi—yahi injection hai. Yahan `Fee` dependency hai, matlab woh object jiske bina gate kaam nahi kar sakti, aur constructor injection point hai jahan object andar aata hai. Spring constructor, setter, aur field injection (`@Autowired` field par) support karta hai, par **constructor injection recommended default hai** chaar wajahon se: fields `final` (immutable) reh sakte hain, missing dependency compile ya startup par turant pakdi jaati hai, unit tests bina Spring ke `new Gate(new Fee(40))` chala sakte hain, aur saari dependencies signature mein saaf dikhti hain. Ek hi constructor hone par `@Autowired` optional hota hai—Spring khud use kar leta hai (`@Autowired` sirf tab chahiye jab multiple constructors hon). Field injection dependencies ko reflection ke peeche chhupata hai, aur setter mein `setFee()` se pehle `charge()` call hone ka risk rehta hai.

### Circular dependencies

Kya ho agar `DeskA` apne constructor mein `DeskB` maange aur `DeskB` apne constructor mein `DeskA`? Dono mein se koi pehle nahi ban sakta, isliye Spring startup par turant `BeanCurrentlyInCreationException` dekar fail ho jaata hai (Spring Boot mein circular references default se band hote hain). Setter ya field injection agar enable ho to cycle chhupa sakta hai kyunki objects pehle bante hain aur fields baad mein set hote hain, par woh design bug hai. Asli fix redesign hai: common logic ko ek teesri class `C` mein nikaalo jise `A` aur `B` dono inject karein (ya event/interface use karo), aur `@Lazy` sirf aakhri upaay ke roop mein rakho.

`TwoDesks` ek fee banata hai aur use do gates ko deta hai, isliye dono 40 print karti hain—`new Fee` ek hi baar hua hai. Yahi sharing aap chahte ho: number 40 ko do classes mein copy karna sharing nahi hai, kyunki agli edit mein ek copy chhoot jaayegi aur dono desks alag price dikhayengi.

### Box inversion hai

`TinyBox` kuch lines ka code hai jo objects ko naam se store karta hai: `put` fee ko `"fee"` ke neeche rakhta hai aur `get` use wapas deta hai, bina gate ke `new` call kiye. Box ko nahi pata ki fee kya hai kyunki woh `Object` rakhta hai, isliye caller ko cast karke compiler ko batana padta hai ki yeh `Fee` hai. Yahi cast clumsy hissa hai jise Spring hata deta hai; is chapter mein cast dikhaya gaya hai taaki aap box ko bina framework ke samajh sakein.

`SameBean` fee ko do baar get karta hai aur `first == second` `true` aata hai, kyunki box ne object copy nahi kiya—dono variables usi ek fee ki taraf point karte hain jo `main` ne store ki thi. Container ka default bhi yahi hai: ek instance, kai callers—jise baad ka chapter singleton scope ka naam dega (aur woh scope bhi dikhayega jahan har request par naya object banta hai). Sharing check karne ke liye identity hash mat print karo kyunki woh har run mein badalta hai, jabki do references par `==` stable `true` ya `false` deta hai.

Inversion call ki disha batata hai: aapka code bahar haath daalkar duniya nahi banata, balki bahar se koi start karta hai, store karta hai, aur cheezein de deta hai. Web app mein woh bahar wala caller incoming request hai—aap apna controller call nahi karte, server use call karta hai, aur controller ke paas apni desk pehle se hoti hai. `TinyBox` is idea ka storage wala aadha hissa hai, itna chhota ki ek screen par padh sako.

| | constructor injection | setter injection | storage box |
| --- | --- | --- | --- |
| Kya hai | Helper constructor ka argument hai | Helper ek method se aata hai | Naam ek object se milta hai |
| Syntax | `new Gate(fee)` | `gate.setFee(fee)` phir `charge()` | `box.put("fee", fee)` phir `box.get("fee")` |
| Kab use karo | Helper zaroori ho | Helper badal sake, jo rare hai | Kai callers ko wahi helper chahiye |
| Speed ya memory | Ek field, ek baar set | Ek khidki jahan field ab bhi khali ho | Ek object, kai `get` calls |
| Common pitfall | Lambi parameter list jise aap tod do | Kaam setter se pehle call karna | `Object` pe cast aur galat naam |

Kaun sa chunoon? Zaroori helpers hamesha constructor mein jaane chahiye, aur box (baad mein container) woh jagah hai jahan se woh constructors ek saath call hote hain. Setter mein zaroori fee mat chhupao, kyunki fee aane se pehle ki pehli call khali field par crash kar jaayegi.

Spring ka container yahi box hai, saath mein constructors ko khud padhkar call karne ki taakat ke saath. `TinyBox` ko ab bhi `main` se fee `put` karni padti hai, jabki agle chapter ka context class par lage ek nishaan ko dekhkar fee khud bana dega. Woh nishaan agle chapter ka hai; yahan aap control ki disha dekh rahe ho.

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

1. Maan lo aap ek `Fee(65)` banakar teen gates (`mess`, `lab`, aur `library`) ko dete ho. Teeno kya print karengi, aur memory mein kitne `Fee` objects hain?

:::answer
65, 65, aur 65. Memory mein sirf ek hi Fee object hai, kyunki new Fee(65) ek baar chala aur teeno gates usi instance ka reference rakhti hain. Constructor injection se fee final aur guaranteed rehti hai.
:::

2. Service `A` constructor mein `B` leti hai, aur `B` constructor mein `A` leti hai. Spring Boot start hone par kya hoga, aur sabse saaf fix kya hai?

:::answer
Startup turant BeanCurrentlyInCreationException ke saath fail hoga kyunki A aur B mein se koi pehle nahi ban sakta (Spring Boot mein circular references default se disabled hain). Sabse saaf fix redesign hai: shared kaam ko ek teesri bean C mein nikaalo jise A aur B dono inject karein.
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

### Interview me ye bolo:

- "Constructor injection recommended default hai kyunki fields `final` reh sakte hain, missing bean startup par fail-fast hota hai, aur unit test bina Spring ke `new` se chal jaata hai."
- "Ek hi constructor par `@Autowired` optional hota hai; field injection dependencies chhupata hai aur `final` nahi hone deta."
- "Agar `A` aur `B` circular dependency banayein to Spring Boot `BeanCurrentlyInCreationException` deta hai; asli fix teesri shared bean nikaalna hai."
