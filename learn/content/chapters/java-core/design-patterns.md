---
title: Design Patterns
slug: design-patterns
section: java-core
description: Strategy, Builder, and a tiny eager Singleton, plus when not to use a pattern.
tags: [patterns, strategy, builder]
---

## Why it matters

Design pattern ek likha hua naam hai kisi shape ke liye jo programmers baar baar banate hain. Naam mil jaaye to do log ek hi tasveer dekhte hain. "Yeh Strategy hai" ka matlab hai: rule alag object mein hai, aur aap use badal sakte ho. Pattern library ka magic code nahi hai. Yeh ek chhota design hai jise aap ordinary classes se likh sakte ho.

Is chapter mein teen sawal hain. Pattern ka naam useful kab hai, aur use jabardasti kab mat lagana? Strategy ek interface se rule ko kaise badalta hai? Builder bahut fields wale object ko kaise banata hai, aur eager Singleton ki keemat kya hai? Factory aur Observer ko running file nahi banaya. Unke sketches text mein hain, taaki naam pehchaan aa jaaye.

Dono programs khatam hote hain. Pehla program ek hi price pe do rules lagata hai. Doosra program pizza ka size aur cheese builder se set karta hai. Singleton ka koi alag `.java` file nahi hai, kyunki uska shape chhota hai aur uski keemat prose mein saaf dikhti hai. Pehle socho rule badal raha hai ya data badal raha hai. Phir code dekho.

## Definition

Pattern ek named shape hai us problem ke liye jo aap pehle dekh chuke ho. Strategy behaviours ka family hai ek interface ke peeche, call pe chuna hua. Builder value ko step by step jodta hai jab constructor ko bahut saare parameters chahiye. Singleton ek shared instance hai. Yeh kam hi optimal hai, kyunki chhupa global test karna mushkil hai. Factory chhupata hai kaun si concrete class bani. Observer listeners ko batata hai jab kuch badle.

## Example

Brute force string mode pe if ki chain hai. Better step Strategy hai: caller interface pakde aur aap behaviour pass karo. Optimal construction, jab kai optional fields hon, builder hai jo finished value lautaaye. Singleton brute global hai. Woh ek object pass karna behtar hai. Factory optimal hai jab caller concrete class ka naam na le.

#### 2.1 Swap the rule

Price `100` hai. Kabhi usme se `15` hatana hai. Kabhi kuch nahi hatana. Rule badalta hai, price wala method nahi badalta. Yahi Strategy ka mauka hai. Aap `discount` variable mein kabhi `FlatDiscount` rakhte ho, kabhi `NoDiscount`. Call hamesha `discount.apply(100)` rehti hai. Jo object andar hai, wahi rule chalta hai.

#### 2.2 An interface is the strategy

Strategy ka dil interface hai. `Discount` kehta hai: `apply` ek `int` lega aur `int` dega. `NoDiscount` price ko wapas de deta hai. `FlatDiscount` price mein se `15` ghata deta hai. `main` ke paas interface ka reference hai. Concrete class sirf `new` wali line pe dikhti hai. Uske baad code interface se baat karta hai.

```java StrategyDemo.java run
interface Discount {
    int apply(int price);
}

class NoDiscount implements Discount {
    public int apply(int price) {
        return price;
    }
}

class FlatDiscount implements Discount {
    public int apply(int price) {
        return price - 15;
    }
}

public class StrategyDemo {
    public static void main(String[] args) {
        // Same call, two rules. The variable holds the rule.
        Discount discount = new FlatDiscount();
        System.out.println(discount.apply(100));
        discount = new NoDiscount();
        System.out.println(discount.apply(100));
    }
}
```

**Expected output**

```output
85
100
```

Interface file ke bahar public class nahi hai. `Discount`, `NoDiscount`, aur `FlatDiscount` isi file mein hain, package-private. Public class `StrategyDemo` hai, isliye file ka naam wahi hai. Chhoti misaal mein ek file kaafi hai. Badi service mein har rule ki apni file ho sakti hai. Shape wahi rehti hai: interface, implementations, ek call site.

#### 3.1 Builder for many fields

`return this` chain banata hai. Ek hi line mein `size`, phir `cheese`, phir `build`. Har method builder ko hi return karta hai, aakhri method pizza return karta hai. Isse call padhne mein ek sentence jaisa lagta hai. Lambi chain ko tod sakte ho, alag lines pe. Result wahi rahega.

```java PizzaDemo.java run
class Pizza {
    final String size;
    final boolean cheese;

    Pizza(String size, boolean cheese) {
        this.size = size;
        this.cheese = cheese;
    }

    static class Builder {
        private String size = "small";
        private boolean cheese;

        Builder size(String size) {
            this.size = size;
            return this;
        }

        Builder cheese(boolean cheese) {
            this.cheese = cheese;
            return this;
        }

        Pizza build() {
            return new Pizza(size, cheese);
        }
    }
}

public class PizzaDemo {
    public static void main(String[] args) {
        // Builder sets size and cheese, then build returns the Pizza.
        Pizza pizza = new Pizza.Builder().size("large").cheese(true).build();
        System.out.println(pizza.size);
        System.out.println(pizza.cheese);
    }
}
```

**Expected output**

```output
large
true
```

`size` string print hoti hai. `cheese` boolean hai, isliye `true` print hota hai. Builder ne default `"small"` ko `"large"` se badal diya. `build` ne `Pizza` ka constructor bulaya. `main` fields padhta hai. Koi setter `main` mein nahi hai.

Agar aap sirf `new Pizza.Builder().build()` chalaoge, to size `small` rahega aur cheese `false` rahega, kyunki wahi defaults hain. Defaults dekh kar samajh lo: jo step aap chhodte ho, woh builder ke field initializer pe rehta hai. Isliye default ko soch kar rakho. Galat default chup chap order bana deta hai.

#### 3.2 Eager singleton and its cost

Eager Singleton ka matlab hai: object class ke load hote hi ban jaata hai, pehli `getInstance` call ka wait nahi karta. `static final` field us ek object ko pakadti hai. Constructor private hota hai, taaki bahar se doosra `new` na ho. `getInstance` wahi ek object lauta deta hai.

```text
final class Config {
    private static final Config INSTANCE = new Config();

    private Config() {}

    static Config getInstance() {
        return INSTANCE;
    }
}
```

Lazy Singleton baad mein padhna, jab pehli call pe banana ho. Double-checked locking likhte waqt galati aasaan hai. Is chapter mein woh code nahi hai. Eager shape upar wali sketch mein saaf hai. Usse pehchaan lo, aur uski keemat yaad rakho: object jaldi banta hai, aur woh global ban jaata hai.

Factory ka sketch alag sawal hai. Caller `new` nahi karta. Ek method decide karti hai kaun sa object dena hai. Notifier ki misaal:

```text
Notifier make(String kind) {
    if (kind.equals("console")) {
        return new ConsoleNotifier();
    }
    return new SilentNotifier();
}
```

Observer ka sketch notification ka hai. Order save hota hai. Mailer ko pata chalega. Audit log ko pata chalega. Order class ko mail ke detail nahi chahiye. Uske paas listeners ki list hai. Save ke waqt woh har listener ko bata deti hai.

```text
order.addListener(mailer);
order.addListener(audit);
order.save();
```

> Yaad rakho: Strategy rule badalta hai, Builder naam wale steps se object banata hai, eager Singleton ek object jaldi bana kar global rakh deta hai. Factory chunti hai, Observer batata hai. Ek hi shape ho to seedha code likho. Pattern naam hai, jabardasti nahi.

## Dry run

StrategyDemo 85 print karta hai. Ek behaviour ne 85 nikala, aur caller ke andar formula nahi tha. Strategy badlo aur number naye if ke bina badalta hai. PizzaDemo large print karta hai. Builder ya factory ne size set kiya, aur large woh field hai jo print hui. Agar constructor ke das parameters hote, builder ka step-by-step set hi us print ka point hai.

## Common mistakes

- Singleton us value ke liye jise test badalna chahe. Use pass karo.
- Strategy jiski hamesha ek hi implementation ho. Tab method kaafi tha.
- Builder jo aadha bana object bahar nikalne de. Ant mein build karo.
- Pattern ka naam lekar problem chhodna. Problem pehle aati hai.

## Summary

- **1. Why patterns.** Doosra kehta hai "wohi cheez jo price ke aakhir mein lagti hai".
- **2. Strategy.** Rule badalta hai, price wala method nahi badalta.
- **3. Builder and Singleton.** Constructor `new Pizza("large", true)` chhota hai aur is file mein samajh aa jaata hai.
- Strategy rule badalta hai, Builder naam wale steps se object banata hai, eager Singleton ek object jaldi bana kar global rakh deta hai. Factory chunti hai, Observer batata hai. Ek hi shape ho to seedha code likho. Pattern naam hai, jabardasti nahi.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. Pattern ka naam team ko kaise madad karta hai, agar JDK mein koi `Pattern` class import nahi hoti?

:::answer
**Jawab:** Pattern ka naam team ko ek design ke liye ek word deta hai, jaise `Discount` us rule ke liye jo price pe lagta hai. JDK mein is kaam ki koi `Pattern` class import karne ko nahi hai. Naam shared vocabulary hai, `java.util` ka type nahi.

```java PatternNameAnswer.java run
public class PatternNameAnswer {
    interface Discount {
        int apply(int price);
    }

    public static void main(String[] args) {
        // The shared word is Discount. There is no java.util class named Pattern to import.
        System.out.println("Discount");
        Discount rule = price -> price - 15;
        System.out.println(rule.apply(100));
    }
}
```

```output
Discount
85
```
:::

2. Ek hi discount hamesha rehna ho to Strategy kyun zyada ho sakti hai?

:::answer
**Jawab:** Jab ek hi discount hamesha rehna ho, Strategy zyada ho sakti hai, kyunki Strategy woh slot hai jisme doosra rule object rakh sakte ho. Jo rule kabhi nahi badalta, woh method hai.

```java OneRuleAnswer.java run
public class OneRuleAnswer {
    static int alwaysFifteenOff(int price) {
        return price - 15;
    }

    public static void main(String[] args) {
        // One rule that never changes is just a method
        System.out.println(alwaysFifteenOff(100));
        System.out.println(alwaysFifteenOff(15));
    }
}
```

```output
85
0
```
:::

3. `StrategyDemo` dono baar `apply(100)` karta hai, phir output `85` aur `100` alag kyun hain?

:::answer
**Jawab:** Dono baar `apply(100)` hai, output alag isliye hain kyunki `discount` ke andar ka object badalta hai. `FlatOff` `100 - 15` deta hai, jo 85 hai. `FullPrice` price ko waise hi deta hai, jo 100 hai. Call ka text wahi rehta hai.

```java TwoRulesAnswer.java run
public class TwoRulesAnswer {
    interface Discount {
        int apply(int price);
    }

    static class FlatOff implements Discount {
        public int apply(int price) {
            return price - 15;
        }
    }

    static class FullPrice implements Discount {
        public int apply(int price) {
            return price;
        }
    }

    public static void main(String[] args) {
        Discount discount = new FlatOff();
        System.out.println(discount.apply(100));
        discount = new FullPrice();
        // Same call, second object, so 100 stays 100
        System.out.println(discount.apply(100));
    }
}
```

```output
85
100
```
:::

## Interview Q&A

:::qa
Design pattern class hoti hai ya naam?
---
Pattern ek naam hai ek shape ke liye. JDK mein `import java.util.Strategy` jaisa kuch nahi hai. Aap ordinary interface aur classes se shape likhte ho. Naam isliye hai taaki do programmers ek hi tasveer ko ek word se pukar saken. Interview mein naam ke saath shape bolo.
:::

:::qa
Strategy aur ek if mein rule rakhne ka faisla kaise karein?
---
Do rules hain aur woh usi method mein saaf dikhte hain, to `if` theek hai. Rules badhte jaayein, alag log unhe likhein, aur call site ko har naye rule pe mat chhedna ho, to Strategy sahi hai. Nayi class interface implement karti hai. Purani `apply` call reh jaati hai. `StrategyDemo` yahi dikhata hai.
:::

:::qa
Builder constructor se behtar kab hai?
---
Jab fields kai hon aur call site pe `true, false, true` ka matlab kho jaata ho. Builder har step ka naam rakhta hai: `size`, `cheese`, phir `build`. Defaults builder ke fields mein rehte hain. Jo step aap chhodte ho, woh default rehta hai. Asli object `build` ke baad milta hai.
:::

:::qa
Eager Singleton ki keemat kya hai?
---
`static final` field class ke load hote hi object bana deti hai. Pehli call ka wait nahi hota. Constructor mehnga hua to kharcha usi waqt lagta hai, chahe abhi object kaam ka na ho. Private constructor doosra `new` rokta hai. `getInstance` wahi ek reference deta hai. Doosri keemat yeh hai ki call sites parameter nahi leti.
:::

:::qa
Factory method Strategy se alag kaise hai?
---
Factory object chunti hai. `make("console")` andar decide karta hai `ConsoleNotifier` dena hai ya `SilentNotifier`. Caller `new` nahi likhta. Chunav ek method mein rehta hai. Ek hi class ho to yeh method extra mod hai. Strategy chunav ke baad rule chalati hai. `apply` ko farak nahi padta andar `FlatDiscount` hai ya `NoDiscount`.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Interfaces](https://docs.oracle.com/javase/tutorial/java/IandI/createinterface.html)
2. [Classes](https://docs.oracle.com/javase/tutorial/java/javaOO/classes.html)
3. [Nested classes](https://docs.oracle.com/javase/tutorial/java/javaOO/nested.html)
4. [Enum types](https://docs.oracle.com/javase/tutorial/java/javaOO/enum.html)
5. [Object-oriented concepts](https://docs.oracle.com/javase/tutorial/java/concepts/index.html)
6. [Inheritance](https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html)
