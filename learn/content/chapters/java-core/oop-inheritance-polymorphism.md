---
title: OOP Inheritance & Polymorphism
slug: oop-inheritance-polymorphism
section: java-core
description: extends, method overriding, aur a parent reference to a child object.
tags: [inheritance, polymorphism, overriding]
---

## Why it matters

`BankAccount` aur `Book` alag-alag classes thi. Kabhi do classes ek family hoti hain. Bike ek tarah ki vehicle hai. Manager ek tarah ka employee hai. Inheritance us family ko code mein rakhti hai. Child class parent se methods le leti hai, aur jahan zaroorat ho wahan nayi body de deti hai.

Is chapter mein teen sawal hain. `extends` child ko parent ka behaviour kaise deta hai, aur `super` parent ki body ko kaise bulata hai? Overriding aur overloading mein farak kya hai, aur `@Override` typo ko kaise pakadta hai? Parent type ka reference child object ko point kare to kaun si method chalti hai?

Do programs hain. `Fleet` ek `Vehicle` variable mein `Bike` rakhta hai aur `fuel()` bulata hai. `Office` ek `Employee` variable mein `Manager` rakhta hai aur `role()` bulata hai. Dono mein variable ka type parent hai aur object child hai. Output parent wala word nahi hai. Output child wala word hai. Woh farak hi is chapter ka sabak hai.

## Definition

extends ek child class banata hai jo parent se shuru hoti hai. Child parent ke fields aur methods leti hai aur same signature wale method ko override kar sakti hai. Call object ki asli class use karti hai, sirf variable ka type nahi. Yahi polymorphism hai. Parent reference child object pe point kar sakta hai.

## Example

Brute force parent class ko copy karke copy edit karta hai. Better step extends hai, taaki shared behaviour ek jagah rahe. Optimal call parent reference hai jo child ko pakde, aur overridden method asli object se chune. Agar method static hai, ya signatures alag hain, woh choice nahi milti. Overriding ko same naam aur same parameter list chahiye.

#### 1.2 super briefly

Constructor mein `super(...)` parent ka constructor bulata hai. Woh call child constructor ki pehli line honi chahiye. Java khud `super()` laga deti hai jab aap kuch na likho aur parent ke paas khali constructor ho. Sketch yeh hai. Yeh poori runnable file nahi hai.

```text
class Bike extends Vehicle {
    Bike() {
        super();
    }

    @Override
    String fuel() {
        return super.fuel();
    }
}
```

Is sketch mein `fuel` parent ka `"unknown"` hi degi, kyunki body `super.fuel()` hai. Asli `Fleet` program aisa nahi karta. Asli program apna `"petrol"` return karta hai. `super` tab use karo jab parent ka kaam rakhna ho. Poori body badalni ho to `super` ki zaroorat nahi.

### 2. Overriding

Child same method ko naya matlab de sakti hai. Naam wahi, parameters wahi, body nayi. Isi ko overriding kehte hain. Overloading se iska naam milta hai. Kaam alag hai. Dono ko ek saath yaad rakho, mix mat karo.

#### 2.1 Same method new body

Return type bhi compatible rehna chahiye. Yahan dono `String` hain. Access ko chhota nahi karte. In files mein method package-visible hai, parent aur child dono mein. Rules ko poora law mat bana lena abhi. Signature same rakho, body badlo. Wahi override hai.

#### 2.2 @Override

`@Override` compiler se kehta hai: yeh method kisi parent method ko replace kar rahi hai. Parent mein wahi naam aur wahi parameters hone chahiye. Aap `fueL` likh do, ya galti se ek parameter jod do, to compile error aayega. Error accha hai. Woh aapko batata hai ki override hua nahi.

Dono programs yeh annotation lagate hain. `Bike.fuel` pe bhi, `Manager.role` pe bhi. Annotation hataoge to output nahi badlega, jab tak signature sahi hai. Annotation isliye hai taaki kal signature bigde to aaj wala khamoshi na rahe. Nayi override likho to annotation ki aadat rakho.

### 3. Polymorphism

Polymorphism ka seedha matlab yahan yeh hai: ek reference type, kai object shapes. Variable `Vehicle` hai. Object `Bike` bhi ho sakta hai, aur baad mein koi aur child bhi. Call `fuel()` same likhi rehti hai. Body object ke hisaab se badalti hai.

#### 3.1 Parent reference

Right side object banati hai. `new Bike()` heap pe Bike banata hai. `parked` uska reference hai, type Vehicle hone ke bawajood. Object Bike hi rehta hai. Variable ka type object ko Vehicle mein convert nahi karta. Woh sirf aapki nazar ko Vehicle ke contract tak limit karta hai.

```java Fleet.java run
class Vehicle {
    String fuel() {
        return "unknown";
    }
}

class Bike extends Vehicle {
    @Override
    String fuel() {
        return "petrol";
    }
}

public class Fleet {
    public static void main(String[] args) {
        // the variable type is Vehicle, the object is a Bike
        Vehicle parked = new Bike();
        System.out.println(parked.fuel());
        System.out.println(parked instanceof Bike);
    }
}
```

**Expected output**

```output
petrol
true
```

`petrol` override ki body hai. `true` object ki class hai. `unknown` is run mein nahi aata, kyunki Java ne Vehicle wali body nahi chuni. Woh choice agle subsection ka topic hai.

#### 3.2 The real method that runs

Agar dispatch variable ka type dekhta, to result `"unknown"` hota, kyunki variable `Vehicle` hai. Output ulta hai. Isi se rule pakka hota hai: permission reference type se, body object ki class se. Parent ki body tab chalti hai jab child ne us method ko override kiya hi na ho.

> Yaad rakho: variable ka type batata hai kaun si method call kar sakte ho. Object ki class batati hai kaun si body chalegi. Isi ko dynamic dispatch kehte hain.

Overload ko yahan wapas mat laana. `role()` aur `role(int shift)` overload hote, aur compiler arguments se choose karta. `role()` ki do bodies, parent aur child, override hain. Unme se kaun si chalegi, yeh object decide karta hai, arguments nahi. Naam milta hai. Waqt alag hai. Overload compile time. Override run time.

```java Office.java run
class Employee {
    String role() {
        return "employee";
    }
}

class Manager extends Employee {
    @Override
    String role() {
        return "manager";
    }
}

public class Office {
    public static void main(String[] args) {
        // person is an Employee reference, the object is a Manager
        Employee person = new Manager();
        System.out.println(person.role());
    }
}
```

**Expected output**

```output
manager
```

`employee` tab print hota jab object sach mein `Employee` hota, `new Employee()`, ya jab Manager override bhool jaata. Is file mein object `Manager` hai aur `@Override` lagi hai. Body wahi chalti hai.

## Dry run

Fleet petrol print karta hai. Vehicle reference us child pe point karti hai jiska overridden method petrol lautaata hai, isliye printed word child se aata hai, copied parent method se nahi. Office manager print karta hai. Us file ke objects chalo aur bolo kaun si class ne manager diya. Agar aap parent text expect kar rahe the, variable ke type ne dhokha diya. Object ne nahi.

## Common mistakes

- Overload karke yeh samajhna ki override ho gaya. Alag parameter list naya method hai.
- Parent reference pe child-only method bina cast ke call karna. Reference type use nahi dekhta.
- super bhoolna jab child constructor ko aise parent constructor ko call karna hai jo arguments maange.
- Static method se polymorphism expect karna. Variable ka declared type static method chunta hai.

## Summary

- **1. extends.** `class Bike extends Vehicle` padho: Bike, Vehicle ki child hai.
- **2. Overriding.** Child same method ko naya matlab de sakti hai.
- **3. Polymorphism.** Polymorphism ka seedha matlab yahan yeh hai: ek reference type, kai object shapes.
- variable ka type batata hai kaun si method call kar sakte ho. Object ki class batati hai kaun si body chalegi. Isi ko dynamic dispatch kehte hain.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `Bike` agar `fuel` na likhe to `new Bike().fuel()` kya return karega, aur kyun?

:::answer
**Jawab:** `Bike` agar `fuel` na likhe to `new Bike().fuel()` `"unknown"` return karta hai, kyunki Bike ko Vehicle wali body pehle se milti hai. 1. `extends` ka matlab hai Bike, Vehicle ki child hai.

```java InhFuelAnswer.java run
public class InhFuelAnswer {
    static class Vehicle {
        String fuel() {
            return "unknown";
        }
    }

    static class Bike extends Vehicle {
    }

    public static void main(String[] args) {
        // Bike writes no fuel method, so the parent body answers
        System.out.println(new Bike().fuel());
    }
}
```

**Expected output**

```output
unknown
```
:::

2. `super.fuel()` Bike ke andar se kaun si body chalata hai?

:::answer
**Jawab:** `super.fuel()` Bike ke andar se Vehicle wali body chalata hai. Result `"unknown"` hai, chahe call Bike ke code mein likhi ho. 1. `super` parent ko kehta hai. Yahan parent `Vehicle` hai. 2. Bike ka method `fromParent` andar `super.fuel()` likhta hai.

```java InhSuperAnswer.java run
public class InhSuperAnswer {
    static class Vehicle {
        String fuel() {
            return "unknown";
        }
    }

    static class Bike extends Vehicle {
        String fromParent() {
            return super.fuel();
        }
    }

    public static void main(String[] args) {
        // super.fuel() starts in Vehicle even though the call sits inside Bike
        System.out.println(new Bike().fromParent());
    }
}
```

**Expected output**

```output
unknown
```
:::

3. `fuel(int litres)` `fuel()` ko override kyun nahi karta?

:::answer
**Jawab:** `fuel(int litres)` `fuel()` ko override nahi karta, kyunki parameter list alag hai. Bina argument wali call parent ki body chalati hai aur `"unknown"` deti hai. 1. Override tab hota hai jab naam same ho aur parameters same hon. Signature ka matlab hai naam plus parameter list.

```java InhSigAnswer.java run
public class InhSigAnswer {
    static class Vehicle {
        String fuel() {
            return "unknown";
        }
    }

    static class Bike extends Vehicle {
        String fuel(int litres) {
            return "petrol";
        }
    }

    public static void main(String[] args) {
        // no-argument fuel() is still the parent; the int method is a different list
        Vehicle parked = new Bike();
        System.out.println(parked.fuel());
        System.out.println(new Bike().fuel(2));
    }
}
```

**Expected output**

```output
unknown
petrol
```
:::

## Interview Q&A

:::qa
extends child ko kya deta hai?
---
`extends` child ko parent ke methods de deta hai. Bike `fuel` na likhe to Vehicle wali body uske paas hai aur result `"unknown"` hai. Child khali class nahi hoti. Parent ka behaviour uski shuruaat hai. Apni body tab likho jab result alag chahiye. Ek class ek hi class extend karti hai. Do parents ek saath nahi chalenge.
:::

:::qa
super kab use hota hai?
---
Method ke andar `super.fuel()` parent ki body chalaata hai, chahe call child ke andar ho. Child jab parent ka result rakh kar apna hissa jodna chahe, tab `super` kaam aata hai. Poori body badalni ho to `super` likhne ki zaroorat nahi. `Fleet` program seedha `"petrol"` deta hai.
:::

:::qa
Overriding aur overloading ko alag kaise pehchaanen?
---
Overloading same naam aur alag parameter list hai. `area(4)` aur `area(4, 5)` isi tarah the. Compiler call ke arguments dekh kar body compile time pe choose karta hai. Overriding same naam aur same parameter list hai, child class mein nayi body ke saath. `fuel()` Vehicle mein bhi hai aur Bike mein bhi.
:::

:::qa
@Override annotation kyun lagate hain?
---
`@Override` compiler ko check karne ko kehta hai ki parent mein yahi signature maujood hai. Naam galat ho, ya extra parameter lag jaaye, to compile rukta hai. Bina annotation ke woh typo nayi method ban jaati hai. Program chalta hai aur parent wali body print ho jaati hai. Aap output ko logic ki galti samajhte ho.
:::

:::qa
Parent reference pe child ki method kyun chalti hai?
---
`Vehicle parked = new Bike()` mein reference type `Vehicle` hai aur object `Bike` hai. `parked.fuel()` compile isliye hoti hai kyunki `fuel` Vehicle pe declared hai. Chalte waqt Java object dekhti hai. Object Bike hai aur Bike ne `fuel` override ki hai, isliye body `"petrol"` deti hai. Variable ka type body ko `"unknown"` pe nahi rokta.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Inheritance](https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html)
2. [Overriding](https://docs.oracle.com/javase/tutorial/java/IandI/override.html)
3. [Polymorphism](https://docs.oracle.com/javase/tutorial/java/IandI/polymorphism.html)
4. [The Object class](https://docs.oracle.com/javase/tutorial/java/IandI/objectclass.html)
5. [Interfaces and inheritance](https://docs.oracle.com/javase/tutorial/java/IandI/index.html)
6. [Using super](https://docs.oracle.com/javase/tutorial/java/IandI/super.html)
