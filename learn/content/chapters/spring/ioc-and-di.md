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

Ek manager socho jiske paas ek hi price list hai. Har desk manager se poochhti hai, isliye har desk wahi charge karti hai. Koi apni private copy nahi banata.

Gate mein fee pass karna dependency injection hai, aur yeh aap pehle se kar sakte ho. Jo hissa abhi missing hai woh yeh hai ki fee ko store kaun karta hai: agar har desk `new` kare to do alag objects bante hain, jabki ek box fee store karke wahi object baante to dono desks 40 charge karti hain. Interviewer yeh dono naam—injection aur inversion—alag rakhwana chahta hai. Asli job mein do desks ek hi fee rule share karti hain, isliye 40 ka change ek hi jagah hota hai.

## Definition

Dependency injection ka matlab yeh hai ki class apna zaroori object bahar se paati hai, khud nahi banati. Inversion of control ka matlab yeh hai ki aap objects khud construct nahi karte—framework unhe banata hai, ek box mein store karta hai, aur maangne par aapko de deta hai, aur aapki class yeh bhi decide nahi karti ki woh kab chalegi.

Chhota example: ek `Fee(40)` box mein rakhkar wapas padho to price 40 print hoti hai, aur doosri baar padhne par bhi wahi object milta hai isliye `==` true hota hai.

## How it works

### Injection parameter hai

Pehle chapter ki `Gate` constructor mein `Fee` leti thi—yahi injection hai. Yahan `Fee` dependency hai, matlab woh object jiske bina gate kaam nahi kar sakti, aur constructor injection point hai jahan object andar aata hai. Setter se bhi inject kiya ja sakta hai, par setter bhoolna aasaan hai: aap `setFee` se pehle `charge` call kar sakte ho aur gate ke paas padhne ko kuch nahi hoga. Constructor skip nahi ho sakta kyunki fee ke bina object banta hi nahi, isliye zaroori helpers constructor mein rakho aur setter tabhi use karo jab helper baad mein sach mein badle (ek term ki fee request ke beech mein nahi badalti).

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

### Field, constructor, aur @Autowired

Waiter socho. Constructor injection order slip hai: kitchen ko jo chahiye woh khana shuru hone se pehle likha hai. Field injection fridge pe chipki parchi hai: miss ho sakti hai, aur cook uske bina shuru kar sakta hai.

```java
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
class DeskService {
    private final Fee fee; // final: ek baar set, construction ke baad null nahi

    DeskService(Fee fee) { // ek constructor: Spring inject karta hai, @Autowired nahi chahiye
        this.fee = fee;
    }
}

@Service
class LazyDesk {
    @Autowired
    private Fee fee; // field injection: final nahi, chhupa hua, haath se test mushkil
}
```

Constructor injection use karo. Field `final` ho sakti hai, helper gayab ho to startup pe fail hota hai, aur test bina Spring ke `new DeskService(new Fee(40))` call kar sakta hai. Field injection dependency chhupati hai aur test mein reflection ya context maangti hai. `@Autowired` woh injection point mark karta hai jo Spring ko bharna hai; ek constructor ho to Spring pehle se jaanta hai, annotation chhod sakte ho. Kai constructors hon to `@Autowired` us par lagao jo Spring use kare.

### Ek type ke do beans: @Primary aur @Qualifier

Do `Fee` beans hon to Spring andaza nahi lagata. `@Primary` default winner mark karta hai. `@Qualifier` ek injection point pe exact bean ka naam deta hai, aur woh `@Primary` ko hara deta hai.

```java
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;

@Configuration
class FeeConfig {
    @Bean
    @Primary
    Fee messFee() { return new Fee(40); }

    @Bean
    Fee labFee() { return new Fee(50); }
}

@Service
class LabDesk {
    private final Fee fee;

    LabDesk(@Qualifier("labFee") Fee fee) { this.fee = fee; } // 50 milta hai, 40 nahi
}
```

Bina qualifier wali desk ko `@Primary` mess fee milti hai, 40. `LabDesk` naam se maangti hai, isliye use 50 milta hai.

### Circular dependencies

`A` ko constructor mein `B` chahiye aur `B` ko `A`, to koi pehle ban hi nahi sakta. Spring Boot mein setter ya field injection wala circle bhi startup pe fail hota hai: Boot 2.6 se default `spring.main.allow-circular-references=false` hai, isliye error `BeanCurrentlyInCreationException` aata hai. Yeh fail achha hai: design ki problem jaldi dikhti hai. Asli fix redesign hai: shared kaam ek teesri class mein rakho jise dono use karein, ya ek side doosri ko event se bulaye. Circle todna hi pade to ek side `ObjectProvider<B>` le aur `getObject()` tab call kare jab kaam sach mein chahiye—creation ke time pe doosra bean nahi maanga jaata. `@Lazy` ek injection point pe proxy dekar creation taal sakta hai, par woh design chhupata hai aur asli fail pehli call pe aa sakta hai, isliye woh doosra option hai, pehla nahi. `spring.main.allow-circular-references=true` purana escape hatch hai, recommended nahi hai: use on karke circle chhupao mat.

```java
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.stereotype.Service;

@Service
class A {
    private final ObjectProvider<B> bProvider;

    A(ObjectProvider<B> bProvider) { this.bProvider = bProvider; }

    void work() {
        B b = bProvider.getObject(); // B tab milta hai jab kaam chahiye, creation pe nahi
    }
}
```

### Bean lifecycle callbacks

Bean ki ek life hoti hai: Spring use banata hai, helpers inject karta hai, phir aapka callback chalta hai. `@PostConstruct` injection ke baad chalta hai, isliye startup checks ki jagah yahi hai. `@PreDestroy` context band hone se pehle chalta hai, cleanup ke liye. `InitializingBean.afterPropertiesSet()` isi idea ka purana interface roop hai; annotation prefer karo. `BeanPostProcessor` ek hook hai jo har bean ko use se pehle wrap kar sakta hai, aur yahi wrapping proxies jodti hai.

```java
import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import org.springframework.stereotype.Service;

@Service
class DeskService2 {
    @PostConstruct
    void ready() { System.out.println("desk ready"); }

    @PreDestroy
    void close() { System.out.println("desk closed"); }
}
```

### AOP aur proxies: self-invocation ka jaal

Darwaze pe security guard socho. Har visitor guard ke paas se guzarta hai, jo room se pehle card check kar sakta hai. Proxy wahi guard hai: Spring aapke bean ko wrap karta hai, aur calls pehle wrapper se guzarti hain. Yahi AOP hai: extra kaam, jaise transaction ya cache check, aapki method ke aas-paas chalta hai (transactions baad mein, chapter 21 ke baad).

Bean koi interface implement kare to Spring JDK dynamic proxy use kar sakta hai, jo wahi interface implement karta hai. Interface na ho to Spring CGLIB use karta hai, jo aapki class ki subclass banata hai. Boot default mein CGLIB use karta hai.

Jaal self-invocation hai: ek method `this.` se usi class ki doosri method bulaye to guard skip ho jaata hai, kyunki call object se bahar hi nahi jaati. Isliye inner method pe laga `@Transactional` ya `@Cacheable` nahi chalta. Fix: woh method doosre bean mein rakho, ya apne bean ke injected reference se call karo.

```java
import org.springframework.stereotype.Service;

@Service
class ReportService {
    void outer() {
        this.inner(); // self-call: proxy skip, transaction shuru nahi hota
    }

    // @Transactional  // baad mein, chapter 21 ke baad
    void inner() { }
}
```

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

Khud try karo. Ek box pehle `put("fee", new Fee(60))` karta hai aur ek `get` karta hai, phir `put("fee", new Fee(70))` karke doosra `get` karta hai. Dono prices kya hain, aur dono objects par `==` kya dega?

:::answer
60, phir 70, aur == false. Pehla get 60 wali fee deta hai. Doosra put usi naam par nayi 70 wali fee rakh deta hai, isliye doosra get woh nayi fee deta hai. Do alag objects hain, isliye == false hai.
:::

## Common mistakes

- IoC aur DI ko ek hi sentence maan lena. Injection parameter hai. Inversion yeh hai ki object kaun rokta hai aur kaun call karta hai.
- Setter jo fee ko khali chhod de jab tak koi `setFee` yaad na kare. Setter ya field injection ko circular dependency ka fix maan lena bhi galat hai: Boot default mein woh circle bhi startup pe fail hota hai.
- Number 40 ko do classes mein copy karke use ek rule kehna.
- Sharing saabit karne ke liye identity hash print karna. References ko `==` se compare karo.
- Private field pe `@Autowired` wali field injection. Constructor use karo, taaki field `final` rahe aur test ko Spring na chahiye.
- `this.inner()` call karke `@Transactional` chalne ki ummeed. Proxy skip ho jaata hai; method doosre bean mein rakho.

## Summary

- **Injection.** `TwoDesks` ek fee do gates ko deta hai. Dono lines 40 hain.
- **Constructor pehle.** Constructor injection field ko `final` rakhta hai aur jaldi fail karta hai. Field injection helper chhupata hai; ek constructor ko `@Autowired` nahi chahiye.
- **Bean chunna.** `@Primary` default winner hai. `@Qualifier("labFee")` exact bean ka naam deta hai aur `@Primary` ko harata hai.
- **Circle aur life.** Constructor, setter, aur field—teeno circle Boot default mein startup pe fail hote hain (`allow-circular-references=false`); redesign best hai, phir `ObjectProvider`, aur `@Lazy` caveat ke saath. `@PostConstruct` injection ke baad, `@PreDestroy` band hone se pehle chalta hai.
- **Proxies.** JDK proxy ko interface chahiye, CGLIB subclass banata hai, aur `this.` self-call proxy skip kar deti hai.

Aage `ApplicationContext` wahi box hai, aur Boot use main method se start karta hai (chapter 4).

## Practice

1. Do `Payment` beans hain: `upiPayment` pe `@Primary` hai, aur `cardPayment` hai. `Checkout` bina qualifier ke `Payment` leta hai. `RefundDesk` `@Qualifier("cardPayment") Payment` leta hai. Har ek ko kaun sa bean milega?

:::answer
Checkout ko upiPayment milega, kyunki @Primary default winner hai. RefundDesk ko cardPayment milega, kyunki @Qualifier exact bean ka naam deta hai aur @Primary ko harata hai.
:::

2. `OrderService` ko constructor mein `BillingService` chahiye, aur `BillingService` ko constructor mein `OrderService` chahiye. Team dono ko setter injection pe le jaane ka sujhaav deti hai. Startup pe kya hoga, aur saaf fix kya hai?

:::answer
Startup phir bhi fail hoga. Boot 2.6 se default spring.main.allow-circular-references=false hai, isliye setter (aur field) circle bhi BeanCurrentlyInCreationException deta hai. Shared kaam ek teesri class mein rakho jise dono use karein, ya ek side doosri ko event se bulaye. Circle todna pade to ObjectProvider se doosra bean kaam ke time maango; @Lazy proxy creation taalta hai par design chhupata hai. allow-circular-references=true purana escape hatch hai, recommended nahi.
:::

## Interview Q&A

:::qa
Dependency injection aur inversion of control mein kya farak hai?
---
Bolo: "Dependency injection ka matlab class apna helper bahar se paati hai, aam taur pe constructor mein. Inversion of control ka matlab framework objects banakar deta hai, mere new call karne ki jagah."
:::

:::qa
Constructor injection ya field injection?
---
Bolo: "Constructor injection. Field final rehti hai, bean gayab ho to startup fail hota hai, aur test haath se fake de sakta hai. Field injection dependency chhupati hai."
:::

:::qa
@Primary ya @Qualifier?
---
Bolo: "@Primary default bean mark karta hai jab ek type ke do beans hon. @Qualifier ek injection point pe exact bean ka naam deta hai, aur woh @Primary ko harata hai."
:::

:::qa
Circular dependency pe kya hota hai?
---
Bolo: "Boot default mein constructor, setter, aur field—teeno circle startup pe fail hote hain, kyunki allow-circular-references false hai. Main shared kaam teesri class mein rakhkar design fix karta hoon; zaroorat pade to ObjectProvider use karta hoon, aur @Lazy ko caveat ke saath rakhta hoon."
:::

:::qa
Self-call pe @Transactional kyun nahi chalta?
---
Bolo: "Spring bean ko proxy mein wrap karta hai, aur transaction usi proxy mein shuru hota hai. this. call object ke andar rehti hai aur proxy skip kar deti hai, isliye main method doosre bean mein rakhta hoon."
:::
