---
title: Abstraction & Interfaces
slug: abstraction-interfaces
section: java-core
description: Abstract classes, interfaces, implements, aur interface inheritance.
tags: [abstract, interface, implements]
---

## Why it matters

Abstraction ka seedha matlab hai: jo use karega, usse kaam dikhao, tareeka chhupa do. Abhishek, jab aap UPI se paise bhejte ho, aap bank ke andar ka ledger nahi dekhte. Aap sirf itna kehte ho ki is amount ka charge ho. Java mein yeh idea do tools se likha jaata hai. Ek tool abstract class hai. Doosra tool interface hai.

Is chapter mein teen sawal hain. Abstract class kis cheez ko adhoora chhod deti hai, aur child class us adhoore method ko kaise poora karti hai? Interface ek contract kaise banata hai, aur `implements` us contract ko class se kaise jodta hai? Ek interface doosre interface ko extend kare to class pe kitne methods ka bojh aata hai?

Backend code mein yeh roz ka faisla hai. Order ka handler ko yeh pata hona chahiye ki payment charge ho sakti hai. Us handler ke andar UPI ka rule aur Card ka fee rule copy mat karo. UPI amount ko waise ka waisa charge karta hai. Card us amount pe flat fee jodta hai. Dono ko ek `Payment` type ke peeche rakhoge to naya mode aane pe purana caller nahi tutega. Yahi abstraction ki keemat hai.

## Definition

Abstract class shared code rakh sakti hai aur abstract methods jin ka body nahi hota. Child ko woh methods implement karne padte hain jab tak child bhi abstract na ho. Interface ek contract hai: implementing class methods ka promise karti hai. Class ek class extend karti hai aur kai interfaces implement kar sakti hai. Interface type ka variable kisi bhi object ko rakh sakta hai jo use implement kare.

## Example

Brute force circle ya card jaisa string tag check karke branch karta hai. Better step abstract method hai, taaki compiler har child mein body maange. Optimal contract, jab inherit karne ko koi shared field na ho, interface hai. Caller contract pe depend karta hai, ek concrete class pe nahi. Default methods baad ka ilaava hain, interface pe chhote shared body ke liye.

#### 1.2 Abstract class

```java ShapeDemo.java run
abstract class Shape {
    abstract int area();
}

class Square extends Shape {
    int side;

    Square(int side) {
        this.side = side;
    }

    int area() {
        return side * side;
    }
}

public class ShapeDemo {
    public static void main(String[] args) {
        // you cannot new Shape(); the variable can still hold a Square
        Shape shape = new Square(6);
        System.out.println(shape.area());
    }
}
```

**Expected output**

```output
36
```

`new Shape()` is file mein allowed nahi hai. Aap yeh line soch ke dekh sakte ho, compiler rok dega.

```text
Shape broken = new Shape();
```

Variable phir bhi `Shape` type ka ho sakta hai, jaise upar hai. Yeh abstract type ko ek handle ki tarah use karta hai. Handle pe `area()` likha hai. Pakad mein `Square` hai.

> Yaad rakho: abstract class ka object nahi banta. Variable us type ka ho sakta hai. Asal object us child ka hota hai jisne adhoore method ka body likha hai.

#### 2.1 Interface methods

Interface ke method pe aap `public` aur `abstract` na bhi likho, compiler unhe laga deta hai. Bina body wala method public hota hai aur abstract hota hai. Yeh default hai. Lambi likhai aur chhoti likhai ka matlab same hai.

```text
int charge(int amount);
public abstract int charge(int amount);
```

Dono lines ek hi wada hain. Is chapter ke programs chhoti likhai use karte hain. Padhte waqt aap `public abstract` ko maan ke padho, chahe woh screen pe na dikhe.

Interface ka object `new Payment()` se nahi banta. Interface ka constructor nahi hota. Woh data ka dabba nahi hai. Woh naam ka list hai jo class ko likhna hai.

#### 2.2 implements

```java Checkout.java run
interface Payment {
    int charge(int amount);
}

class Upi implements Payment {
    public int charge(int amount) {
        return amount;
    }
}

class Card implements Payment {
    public int charge(int amount) {
        return amount + 10;
    }
}

public class Checkout {
    public static void main(String[] args) {
        // UPI returns the amount, card adds a fee
        Payment method = new Upi();
        System.out.println(method.charge(200));
        method = new Card();
        System.out.println(method.charge(200));
    }
}
```

**Expected output**

```output
200
210
```

Ek class kai interfaces implement kar sakti hai. Java mein yeh allowed hai. Naam comma se likhte ho.

```text
class Card implements Payment, Receipt {
}
```

Java class kai classes extend nahi karti. Ek class ka ek hi parent class hota hai. Yeh line compile nahi hoti.

```text
class Card extends Upi, Audit {
}
```

`Checkout` isi rule ka chhota model hai. `main` ko `Upi` aur `Card` ka formula nahi pata. Use `Payment` pata hai. Kal ko koi `NetBank` class `Payment` implement kare, to `main` ka variable usse bhi pakad sakta hai, bas `charge` likha hona chahiye.

#### 3.1 interface extends interface

```java NoteDemo.java run
interface Readable {
    String read();
}

interface Printable extends Readable {
    String print();
}

class Note implements Printable {
    public String read() {
        return "read";
    }

    public String print() {
        return "print";
    }
}

public class NoteDemo {
    public static void main(String[] args) {
        // Printable extends Readable, so both methods exist
        Note note = new Note();
        System.out.println(note.read());
        System.out.println(note.print());
    }
}
```

**Expected output**

```output
read
print
```

Agar `Note` sirf `print` likhe aur `read` bhool jaye, to compile ruk jayega. Parent contract gayab nahi hota. Yeh bhoolne wali galti tabs aur menus wale code mein hoti hai, jahan ek interface doosre pe chadha hota hai aur class sirf sabse upar wala method likh deti hai.

Ek interface kai interfaces extend kar sakta hai. Class wali limit yahan nahi hai.

```text
interface Printable extends Readable, Sharable {
}
```

#### 3.2 Abstract class versus interface

Ek class ek saath dono kar sakti hai. Woh ek abstract ya concrete parent extend kare, aur kai interfaces implement kare.

```text
class Card extends Audit implements Payment, Receipt {
}
```

Ek aur practical rule. Interface ke method ka naam caller ki bhasha mein rakho, implementation ki bhasha mein nahi. `charge` theek hai. `chargeThroughBankSwitch` interface pe bura hai, kyunki doosra implementation bank switch use hi nahi karta. Andar ka tareeka class mein raho. Bahar sirf wada raho.
## Dry run

ShapeDemo 36 print karta hai. Yeh woh area hai jo concrete shape ne nikala, jaise 6 guna 6. Variable abstract type ya interface ho sakta hai, aur jo body chali woh child ki hai. Checkout 200 print karta hai, woh amount jab concrete payment ya total chala. NoteDemo read print karta hai, woh word jo implementing class ne promise kiya. Har printed word ko us class se milao jisne method body di.

## Common mistakes

- Abstract class ya interface pe new. Aap concrete class construct karte ho.
- Interface implement karke ek method bhoolna. Class abstract honi chahiye ya poori.
- Interface pe state ke fields rakhna aur expect karna ki har implementer ek copy share kare. Interface field public, static, aur final hoti hai.
- Sirf multiple inheritance ke liye abstract class. Class ka ek parent hota hai. Extra contracts interfaces hain.

## Summary

- **1. Abstraction.** Aap decide karte ho ki bahar wale code ko kaun sa naam dikhega, aur kaun sa hisaab andar rahega.
- **2. Interfaces in Java.** Usme aap method ka naam, parameters, aur return type likhte ho.
- **3. Inheritance in interfaces.** Interface doosre interface ko extend kar sakta hai.
- abstract class ka object nahi banta. Variable us type ka ho sakta hai. Asal object us child ka hota hai jisne adhoore method ka body likha hai.
- Trace dubara padho, khali input aur ek item ka case bhi.

## Practice

1. `ShapeDemo` mein `Shape shape = new Square(6)` allowed hai, aur `new Shape()` allowed kyun nahi hai?

:::answer
**Jawab:** `Shape shape = new Square(6)` allowed hai kyunki variable abstract type ka ho sakta hai aur object concrete Square ka hai. `new Shape()` allowed nahi, kyunki `Shape` ka `area` adhoora hai aur uska object nahi banta. 1. Abstract class ka matlab hai class adhoori hai.

```java AbsShapeAnswer.java run
public class AbsShapeAnswer {
    static abstract class Shape {
        abstract int area();
    }

    static class Square extends Shape {
        int side;

        Square(int side) {
            this.side = side;
        }

        int area() {
            return side * side;
        }
    }

    public static void main(String[] args) {
        // the variable type is Shape, but the object built with new is a Square
        Shape shape = new Square(6);
        System.out.println(shape.area());
    }
}
```

**Expected output**

```output
36
```
:::

2. `Square` ka `area` 6 side pe 36 kyun deta hai? Formula kis class ke andar hai?

:::answer
**Jawab:** Side `6` pe `area` `36` hai kyunki Square `side * side` karta hai. Formula Square ke andar hai. `Shape` ke paas formula nahi hai. 1. `new Square(6)` field `side` mein `6` rakhta hai. `this.side = side` wahi assignment hai. 2. `shape` ka type `Shape` hai.

```java AbsAreaAnswer.java run
public class AbsAreaAnswer {
    static abstract class Shape {
        abstract int area();
    }

    static class Square extends Shape {
        int side;

        Square(int side) {
            this.side = side;
        }

        int area() {
            return side * side;
        }
    }

    public static void main(String[] args) {
        // side times side is written inside Square, not inside Shape
        Shape shape = new Square(6);
        System.out.println(shape.getClass().getSimpleName());
        System.out.println(shape.area());
    }
}
```

**Expected output**

```output
Square
36
```
:::

3. Interface ke method pe `public` aur `abstract` na likho to compiler unhe kaun sa access aur kaun sa type de deta hai?

:::answer
**Jawab:** Interface ke method pe `public` aur `abstract` na likho to compiler unhe khud laga deta hai. Bina body wala method public hota hai aur abstract hota hai. 1. Interface ek contract hai. Contract ka matlab hai method ka naam, parameters, aur return type. Body class likhegi.

```java AbsIfaceAnswer.java run
public class AbsIfaceAnswer {
    interface Payment {
        int charge(int amount);
    }

    static class Upi implements Payment {
        public int charge(int amount) {
            return amount;
        }
    }

    public static void main(String[] args) {
        // the short declaration is still a public abstract method, so main may call it
        Payment method = new Upi();
        System.out.println(method.charge(200));
    }
}
```

**Expected output**

```output
200
```
:::

## Interview Q&A

:::qa
Abstract class aur interface mein farak kya hai?
---
Abstract class ek parent class hai. Uske paas fields, constructor, ordinary methods, aur abstract methods ho sakte hain. Aap uska object seedha nahi banate. Child class abstract methods ka body likhti hai. `Square` isliye `Shape` ko extend karta hai, kyunki square ek shape hai aur area ka formula child ke paas hai. Interface ek contract hai.
:::

:::qa
Interface ke method pe class public kyun lagati hai?
---
Interface ka method public hota hai, chahe aap interface mein `public` likho ya na likho. Yeh compiler ka default hai. Class jab us method ko implement karti hai, woh visibility kam nahi kar sakti. Bina `public` ke method package-private ban jaata hai, aur woh public contract se chhota hai.
:::

:::qa
Ek class kai interfaces implement kar sakti hai. Kai classes extend kyun nahi kar sakti?
---
Java mein class ka ek hi parent hota hai. Do parent classes mein same naam ke methods aur alag fields ho sakte hain, aur language us jhanjhat ko class inheritance mein allow nahi karti. Isliye `extends` ke baad ek hi class ka naam aata hai. `Card extends Upi, Audit` compile nahi hota.
:::

:::qa
Abstract class ya interface ka object seedha kyun nahi banta?
---
Abstract class mein koi method bina body ke ho sakta hai. Us object pe woh method call ho jaye to JVM ke paas chalane ko kuch nahi hai. Isliye `new Shape()` band hai. Interface ka object isliye nahi banta kyunki interface data ka dabba nahi hai.
:::

:::qa
Checkout mein same Payment variable 200 aur 210 kyun print karta hai?
---
Pehle variable `Upi` ko pakadta hai. `Upi.charge` amount return karta hai, isliye 200 print hota hai. Phir usi variable mein `Card` daala jaata hai. `Card.charge` amount mein 10 jodta hai, isliye 210 print hota hai. Type dono baar `Payment` hai, object badal gaya hai. Yahi wajah hai ki fee ka hisaab `main` mein nahi likha.
:::

## Problems

Ab yeh padho. Yeh is chapter ke official pages hain.

1. [Abstract methods](https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html)
2. [Interfaces](https://docs.oracle.com/javase/tutorial/java/IandI/createinterface.html)
3. [Default methods](https://docs.oracle.com/javase/tutorial/java/IandI/defaultmethods.html)
4. [Interfaces and inheritance](https://docs.oracle.com/javase/tutorial/java/IandI/index.html)
5. [Implementing an interface](https://docs.oracle.com/javase/tutorial/java/IandI/usinginterface.html)
6. [Abstract classes](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/package-summary.html)
